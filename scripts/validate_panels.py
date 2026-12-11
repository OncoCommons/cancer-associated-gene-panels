#!/usr/bin/env python3
"""Validate every DriverGenePanel TSV in genepanels/ plus genepanels/manifest.json.

Checks the same things the web app does, so a panel that passes here is one
hmftools' DriverGeneFile.read() can load, and carries the metadata this
repository requires.

Usage:
    python3 scripts/validate_panels.py [genepanels_dir | file.tsv ...] [options]

Options:
    --release-tag TAG        require each checked panel's panelVersion to equal
                             TAG. Pass the panels changed in that release rather
                             than the whole directory, so panels deliberately
                             pinned to an older version are not flagged.
    --allow-comment-header   downgrade the '#' header block error to a warning
                             (only safe once hmftools skips leading '#' lines)

Exit code 0 when clean, 1 when any error was found. Warnings do not fail.
"""
import json
import os
import re
import sys

# Column order of DriverGeneFile.Columns.
COLUMNS = [
    ("gene", "string", True),
    ("reportMissense", "bool", True),
    ("reportNonsense", "bool", True),
    ("reportSplice", "bool", True),
    ("reportDeletion", "bool", True),
    ("reportHetDeletion", "bool", False),
    ("reportLoh", "bool", False),
    ("hetDeletionThreshold", "number", False),
    ("reportDisruption", "bool", True),
    ("reportAmplification", "bool", True),
    ("amplificationRatio", "number", False),
    ("reportSomaticHotspot", "bool", True),
    ("likelihoodType", "category", True),
    ("reportGermlineVariant", "germline-lenient", True),
    ("reportGermlineHotspot", "germline-lenient", True),
    ("reportGermlineDisruption", "germline-bool", True),
    ("reportGermlineDeletion", "germline-strict", True),
    ("reportGermlineAmplification", "bool", False),
    ("additionalReportedTranscripts", "list", True),
    ("reportPGX", "bool", True),
    ("reportHighExpression", "bool", False),
    ("reportLowExpression", "bool", False),
    ("reportNovelSpliceJunction", "bool", False),
]

KNOWN = {c[0] for c in COLUMNS}
REQUIRED = [c[0] for c in COLUMNS if c[2]]
CATEGORIES = {"ONCO", "TSG"}
GERMLINE = {"NONE", "WILDTYPE_LOST", "VARIANT_NOT_LOST", "ANY"}

# key -> column name. Mirrors META_KEYS in panel.js.
META = [
    ("panel.id", "panelId"),
    # Display name and sidebar block; see panel.js for why they live in
    # the file rather than in the manifest.
    ("panel.name", "panelName"),
    ("panel.series", "panelSeries"),
    ("panel.version", "panelVersion"),
    ("panel.creator", "panelCreator"),
    ("panel.contact", "panelContact"),
    ("panel.cancerType", "panelCancerType"),
    ("panel.refGenome", "panelRefGenome"),
    ("panel.created", "panelCreated"),
    ("panel.description", "panelDescription"),
    ("panel.source", "panelSource"),
    ("panel.derivedFrom", "panelDerivedFrom"),
    ("panel.oncoanalyser", "panelOncoanalyser"),
]

# The oncoanalyser release whose DriverGenePanel layout this repository
# targets. The column set drifts between releases, so a panel is only fully
# interpretable next to the version it was written for.
SPEC_VERSION = "3.0.0"
META_BY_COLUMN = {col: key for key, col in META}
META_KEYS = {key for key, _col in META}
FORMAT_KEY = "driver-gene-panel-version"

# What a panel committed to this repository must declare.
REQUIRED_META = ["panel.id", "panel.version", "panel.creator", "panel.cancerType"]

CANCER_TYPES = {"adult_solid", "haematological", "paediatric"}

# Reference assemblies use Genome Reference Consortium naming. hmftools'
# RefGenomeVersion enum uses V37 / V38 (and accepts 37, 38, HG37, HG38), so
# those are read as legacy aliases. panelRefGenome is metadata of ours; it is
# NOT the value for hmftools' -ref_genome_version flag, which wants 37 or 38.
REF_GENOMES = ["GRCh37", "GRCh38"]
REF_GENOME_ALIASES = {
    "GRCH37": "GRCh37", "V37": "GRCh37", "HG37": "GRCh37", "37": "GRCh37",
    "GRCH38": "GRCh38", "V38": "GRCh38", "HG38": "GRCh38", "38": "GRCh38",
}


def normalise_ref_genome(raw):
    """Return (canonical, is_legacy), or (None, False) when unrecognised."""
    trimmed = (raw or "").strip()
    if not trimmed:
        return None, False
    canonical = REF_GENOME_ALIASES.get(trimmed.upper())
    if not canonical:
        return None, False
    return canonical, canonical != trimmed
TAG_RE = re.compile(r"^v?\d+(\.\d+)*([.-][0-9A-Za-z.-]+)?$")
ISO_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
ENST_RE = re.compile(r"^ENST\d+(\.\d+)?$")


class Report:
    def __init__(self, name):
        self.name = name
        self.errors = []
        self.warnings = []
        # Boolean spellings that differ only in case are a known upstream
        # dialect, not a per-row defect: a file written that way has one in
        # every boolean cell. Tally them and say it once, so the warning
        # list stays short enough for a real finding to be visible in it.
        self.bool_case = {}

    def error(self, msg):
        self.errors.append(msg)

    def warn(self, msg):
        self.warnings.append(msg)

    def note_bool_case(self, field, raw):
        self.bool_case.setdefault(raw, set()).add(field)

    def flush_bool_case(self):
        if not self.bool_case:
            return
        fields = set()
        for cols in self.bool_case.values():
            fields |= cols
        spellings = ", ".join('"%s"' % r for r in sorted(self.bool_case))
        self.warn("booleans are spelled %s rather than \"true\"/\"false\" in %d "
                  "column(s); Boolean.parseBoolean() reads them correctly, so "
                  "hmftools loads the file, but a case-sensitive reader will "
                  "not" % (spellings, len(fields)))


def check_value(rep, kind, field, raw, line_no):
    if kind == "string":
        if not raw:
            rep.error("line %d: %s is empty" % (line_no, field))
    elif kind == "bool":
        if raw in ("true", "false"):
            return
        if raw.lower() in ("true", "false"):
            rep.note_bool_case(field, raw)   # case only; summarised per file
        else:
            rep.warn('line %d: %s="%s" is not "true"/"false"; '
                     "Boolean.parseBoolean() reads it as %s"
                     % (line_no, field, raw, str(raw.lower() == "true").lower()))
    elif kind == "number":
        try:
            float(raw)
        except ValueError:
            rep.error('line %d: %s="%s" is not a number' % (line_no, field, raw))
    elif kind == "category":
        if raw not in CATEGORIES:
            rep.error('line %d: likelihoodType="%s" must be ONCO or TSG (case sensitive)'
                      % (line_no, raw))
    elif kind.startswith("germline"):
        if kind == "germline-bool" and raw.lower() in ("true", "false"):
            return  # pre-v5.32 form, still accepted by the reader
        if kind == "germline-strict":
            if raw not in GERMLINE:
                rep.error('line %d: %s="%s" must be one of %s (case sensitive — '
                          "this field is not upper-cased before valueOf())"
                          % (line_no, field, raw, ", ".join(sorted(GERMLINE))))
        else:
            if raw.upper() not in GERMLINE:
                rep.error('line %d: %s="%s" must be one of %s'
                          % (line_no, field, raw, ", ".join(sorted(GERMLINE))))
    elif kind == "list":
        for t in [x for x in raw.split(";") if x]:
            if not ENST_RE.match(t):
                rep.warn('line %d: additionalReportedTranscripts "%s" does not look '
                         "like an Ensembl transcript id" % (line_no, t))


def check_meta(rep, meta, release_tag):
    for key in REQUIRED_META:
        if not meta.get(key):
            rep.error('missing required metadata "%s" (column "%s")'
                      % (key, dict(META)[key]))

    for key, value in sorted(meta.items()):
        if key != FORMAT_KEY and key not in META_KEYS:
            rep.warn('unknown metadata key "%s"' % key)
        if "\t" in value:
            rep.error('metadata "%s" contains a tab' % key)

    oncoanalyser = meta.get("panel.oncoanalyser")
    if oncoanalyser and not TAG_RE.match(oncoanalyser):
        rep.warn('panel.oncoanalyser "%s" is not shaped like a version (e.g. 2.3.0)'
                 % oncoanalyser)

    version = meta.get("panel.version")
    if version and not TAG_RE.match(version):
        rep.warn('panel.version "%s" is not shaped like a git release tag (e.g. v1.4.0)'
                 % version)
    if release_tag and version and version != release_tag:
        rep.error('panel.version "%s" does not match the release tag "%s"'
                  % (version, release_tag))

    cancer_type = meta.get("panel.cancerType")
    if cancer_type:
        for t in [x.strip() for x in cancer_type.split(",") if x.strip()]:
            if t not in CANCER_TYPES:
                rep.error('panel.cancerType "%s" is not one of %s'
                          % (t, ", ".join(sorted(CANCER_TYPES))))

    ref_genome = meta.get("panel.refGenome")
    if ref_genome:
        canonical, is_legacy = normalise_ref_genome(ref_genome)
        if not canonical:
            # additionalReportedTranscripts are assembly-specific, so a wrong
            # assembly label is an error rather than a warning.
            rep.error('panel.refGenome "%s" is not a recognised assembly — use %s'
                      % (ref_genome, " or ".join(REF_GENOMES)))
        elif is_legacy:
            rep.error('panel.refGenome "%s" is the hmftools form; this repository uses '
                      'Genome Reference Consortium naming — write "%s"'
                      % (ref_genome, canonical))

    created = meta.get("panel.created")
    if created and not ISO_DATE_RE.match(created):
        rep.warn('panel.created "%s" is not an ISO date (YYYY-MM-DD)' % created)


def check_group_folder(rep, path, panels_root, meta):
    """The folder a panel sits in must be one of the cancer types it declares.

    The layout is <cancer type>/<vendor>/<panel>.tsv. The vendor level is
    optional, so <cancer type>/<panel>.tsv is accepted too, but nothing deeper
    is -- otherwise the group a panel belongs to stops being readable from its
    path, which is what the sidebar and this check both rely on.
    """
    rel = os.path.relpath(path, panels_root)
    parts = rel.split(os.sep)

    if len(parts) < 2:
        rep.error('sits directly in %s/ — file it under one of: %s'
                  % (os.path.basename(panels_root), ", ".join(sorted(CANCER_TYPES))))
        return None

    if len(parts) > 3:
        rep.error('is %d folders deep — the layout is '
                  "<cancer type>/<vendor>/<panel>.tsv" % (len(parts) - 1))
        return None

    folder = parts[0]
    if folder not in CANCER_TYPES:
        rep.error('is in folder "%s", which is not one of: %s'
                  % (folder, ", ".join(sorted(CANCER_TYPES))))
        return folder

    declared = [t.strip() for t in (meta.get("panel.cancerType") or "").split(",") if t.strip()]
    if declared and folder not in declared:
        rep.error('is in "%s/" but declares panelCancerType "%s" — the folder must be one '
                  "of the declared types" % (folder, meta.get("panel.cancerType")))
    return folder


def validate_file(path, release_tag, allow_comment_header, panels_root=None):
    rep = Report(os.path.basename(path))
    with open(path, encoding="utf-8") as fh:
        lines = fh.read().replace("\r\n", "\n").replace("\r", "\n").split("\n")
    while lines and lines[-1].strip() == "":
        lines.pop()

    if not lines:
        rep.error("file is empty")
        return rep

    # Leading '#' block: '##key=value' is metadata, anything else is a comment.
    meta = {}
    consumed = 0
    while consumed < len(lines) and lines[consumed].startswith("#"):
        raw = lines[consumed]
        if raw.startswith("##") and "=" in raw[2:]:
            key, _, value = raw[2:].partition("=")
            meta[key.strip()] = value.strip()
        consumed += 1

    if consumed:
        msg = ("%d line(s) of '#' header: DriverGeneFile.fromLines() reads lines.get(0) "
               "as the column header and strips no comments, so this file will not load"
               % consumed)
        if allow_comment_header:
            rep.warn(msg)
        else:
            rep.error(msg)
        lines = lines[consumed:]
        if not lines:
            rep.error("no column header or gene rows after the '#' block")
            return rep

    header = lines[0].split("\t")
    if len(set(header)) != len(header):
        rep.error("header has duplicate column names")
    for col in REQUIRED:
        if col not in header:
            rep.error('missing required column "%s" — DriverGeneFile.read() would fail' % col)
    for col in header:
        if col not in KNOWN and col not in META_BY_COLUMN:
            rep.warn('non-standard column "%s" (hmftools ignores it)' % col)

    if rep.errors:
        return rep

    idx = {c: i for i, c in enumerate(header)}
    seen = {}
    meta_values = {c: set() for c in header if c in META_BY_COLUMN}

    for n, line in enumerate(lines[1:], start=2):
        if not line.strip():
            continue
        values = line.split("\t")
        if len(values) != len(header):
            rep.error("line %d: %d fields, header has %d" % (n, len(values), len(header)))
            continue
        for field, kind, _req in COLUMNS:
            if field in idx:
                check_value(rep, kind, field, values[idx[field]], n)
        for col in meta_values:
            value = values[idx[col]].strip()
            if value:
                meta_values[col].add(value)

        gene = values[idx["gene"]]
        if gene in seen:
            rep.error('duplicate gene "%s" (lines %d and %d)' % (gene, seen[gene], n))
        else:
            seen[gene] = n
        if gene != gene.strip() or " " in gene:
            rep.error('line %d: gene "%s" has surrounding or embedded whitespace' % (n, gene))

    rep.flush_bool_case()

    # Metadata carried in columns must be constant down the file.
    for col, values in meta_values.items():
        if len(values) > 1:
            rep.error('column "%s" holds file-level metadata but has %d different values: %s'
                      % (col, len(values), ", ".join(sorted(values)[:4])))
        elif values:
            meta[META_BY_COLUMN[col]] = next(iter(values))

    if not seen:
        rep.error("no gene rows")

    check_meta(rep, meta, release_tag)
    if panels_root:
        rep.group = check_group_folder(rep, path, panels_root, meta)
    rep.gene_count = len(seen)
    rep.meta = meta
    return rep


def validate_manifest(panels_dir, files):
    rep = Report("manifest.json")
    path = os.path.join(panels_dir, "manifest.json")
    if not os.path.exists(path):
        rep.warn("no manifest.json — the app will fall back to the GitHub contents API")
        return rep
    try:
        with open(path, encoding="utf-8") as fh:
            m = json.load(fh)
    except ValueError as e:
        rep.error("not valid JSON: %s" % e)
        return rep

    groups = m.get("groups") or sorted(CANCER_TYPES)
    for g in groups:
        if g not in CANCER_TYPES:
            rep.error('groups lists "%s", which is not one of: %s'
                      % (g, ", ".join(sorted(CANCER_TYPES))))

    listed = set()
    for i, p in enumerate(m.get("panels", [])):
        where = "panels[%d]" % i
        for key in ("id", "name", "file"):
            if not p.get(key):
                rep.error('%s is missing "%s"' % (where, key))
        f = p.get("file")
        if f:
            if f in listed:
                rep.error('%s lists "%s" twice' % (where, f))
            listed.add(f)
            if not os.path.exists(os.path.join(panels_dir, f)):
                rep.error('%s points at "%s", which does not exist' % (where, f))

            # The declared group has to be the folder the file actually sits in,
            # otherwise the sidebar and the tree disagree.
            segments = f.split("/")
            folder = segments[0] if len(segments) > 1 else ""
            group = p.get("group") or folder

            # Same for the vendor level, when both the path and the entry
            # name one.
            vendor = p.get("vendor")
            path_vendor = segments[1] if len(segments) > 2 else ""
            if vendor and path_vendor and vendor != path_vendor:
                rep.error('%s has vendor "%s" but the file is in "%s/%s/"'
                          % (where, vendor, folder, path_vendor))

            if not group:
                rep.error('%s has no "group" and "%s" is not in a group folder' % (where, f))
            elif group not in groups:
                rep.error('%s has group "%s", which is not in the manifest\'s groups list'
                          % (where, group))
            elif folder and group != folder:
                rep.error('%s has group "%s" but the file is in "%s/"' % (where, group, folder))

    for f in files:
        if f not in listed:
            rep.warn('"%s" is not listed in manifest.json, so the app will not offer it' % f)
    return rep


def main(argv):
    args = [a for a in argv[1:] if not a.startswith("--")]
    release_tag = None
    if "--release-tag" in argv:
        i = argv.index("--release-tag")
        if i + 1 < len(argv):
            release_tag = argv[i + 1]
            if release_tag in args:
                args.remove(release_tag)
    allow_comment_header = "--allow-comment-header" in argv

    default_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "genepanels")
    explicit_files = [a for a in args if a.endswith(".tsv")]

    if explicit_files:
        missing = [f for f in explicit_files if not os.path.isfile(f)]
        if missing:
            print("no such file: %s" % ", ".join(missing))
            return 1
        panels_dir = os.path.abspath(os.path.dirname(explicit_files[0]) or ".")
        paths = [os.path.abspath(f) for f in explicit_files]
        check_manifest = False
    else:
        panels_dir = os.path.abspath(args[0] if args else default_dir)
        if not os.path.isdir(panels_dir):
            print("no such directory: %s" % panels_dir)
            return 1
        paths = []
        for root, dirs, names in os.walk(panels_dir):
            dirs.sort()
            for f in sorted(names):
                if f.endswith(".tsv"):
                    paths.append(os.path.join(root, f))
        check_manifest = True

    if release_tag:
        print("checking %d panel(s) declare version %s\n" % (len(paths), release_tag))

    reports = [validate_file(p, release_tag, allow_comment_header,
                             panels_dir if check_manifest else None)
               for p in paths]
    for rep, p in zip(reports, paths):
        rep.name = os.path.relpath(p, panels_dir)
    if check_manifest:
        reports.append(validate_manifest(
            panels_dir, [os.path.relpath(p, panels_dir).replace(os.sep, "/") for p in paths]))

    total_err = 0
    for rep in reports:
        mark = "FAIL" if rep.errors else ("warn" if rep.warnings else "ok  ")
        detail = ""
        if getattr(rep, "gene_count", None) is not None:
            meta = getattr(rep, "meta", {})
            detail = "  (%d genes, %s %s)" % (
                rep.gene_count,
                meta.get("panel.version", "no version"),
                meta.get("panel.cancerType", "no cancer type"))
        print("%s  %s%s" % (mark, rep.name, detail))
        for e in rep.errors:
            print("      error: %s" % e)
        for w in rep.warnings[:20]:
            print("      warn:  %s" % w)
        if len(rep.warnings) > 20:
            print("      warn:  ... and %d more" % (len(rep.warnings) - 20))
        total_err += len(rep.errors)

    print("\n%d file(s) checked, %d error(s)" % (len(reports), total_err))
    return 1 if total_err else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
