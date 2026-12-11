#!/usr/bin/env python3
"""Derive genepanels/manifest.json from the panel files themselves.

Adding a panel to this repository is meant to be one step: drop a valid
DriverGenePanel TSV into genepanels/<cancer type>/<vendor>/ and run this.
Nothing here knows the name of any particular panel, so nothing here has to
change when one is added, renamed or removed.

Every field in the manifest is read off the file:

    id           panelId                       file path if absent
    name         panelName                     panelId if absent
    series       panelSeries                   panelName if absent
    version      panelVersion
    group        the <cancer type> folder      panelCancerType if flat
    vendor       the <vendor> folder           absent if the panel is flat
    refGenome    panelRefGenome
    description  panelDescription
    genes        counted
    file         the path, relative to genepanels/

Run it after adding or changing a panel:

    python3 scripts/build_manifest.py

--check writes nothing and exits non-zero if the manifest on disk is not what
this script would produce, which is what CI runs.
"""
import argparse
import io
import json
import os
import sys

import panel_tsv

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PANELS = "genepanels"
SUFFIX = ".DriverGenePanel.tsv"

# Keys the manifest takes from the panel's own metadata. Everything else in a
# panel file is gene data, which the manifest does not duplicate.
META_COLUMNS = {
    "panelId": "id",
    "panelName": "name",
    "panelSeries": "series",
    "panelVersion": "version",
    "panelCancerType": "cancerType",
    "panelRefGenome": "refGenome",
    "panelDescription": "description",
    "panelCreated": "created",
}

# The order groups are listed in, from schema/columns.json so that it is the
# same list validate_panels.py enforces. It used to be a literal here with a
# fourth value, "other", and a comment promising that an unknown group would
# be kept and sorted last -- a flexibility nothing else in the pipeline had.
# A panel filed under genepanels/other/ would have been sorted happily here
# and then failed twice by the validator, once for the folder and once for
# the manifest this script had just written. The list is closed; the
# validator is what closes it.
with open(os.path.join(HERE, "schema", "columns.json"), encoding="utf-8") as _fh:
    SCHEMA = json.load(_fh)
GROUP_ORDER = list(SCHEMA["cancerTypes"])

DESCRIPTION = ("Driver gene panels for use with hmftools. Each file carries "
               "its own provenance: panelSource names the upstream it came "
               "from, panelDerivedFrom any panel it was built out of.")


# A '##key=value' block may name a key either as it appears in the column
# header (panelId) or in the dotted form validate_panels.py documents
# (panel.id). Both are read, because a file written against the validator's
# vocabulary should not produce a manifest entry with the name missing.
# The dotted spelling of each column name, from the schema -- the same
# key/column pairs panel.js declares and validate_panels.py enforces. This
# was a hand-written second copy of that mapping for about a day.
META_DIRECTIVES = dict(META_COLUMNS)
for _m in SCHEMA["metaKeys"]:
    if _m["column"] in META_COLUMNS:
        META_DIRECTIVES[_m["key"]] = META_COLUMNS[_m["column"]]


def read_panel(path):
    """Return (metadata dict, gene count) for one panel file.

    Metadata is carried either in columns repeated on every row, or in a
    leading '##key=value' block. Both forms are read; the column form wins
    when a file somehow has both.

    The parsing itself is panel_tsv.read(); this function is only the policy
    on top of it -- which keys the manifest wants, and what to do when a
    metadata column does not hold the same value all the way down. It takes
    the first distinct value in that case; validate_panels.py is what refuses
    the file, and CI runs it alongside this.
    """
    panel = panel_tsv.read(path)
    if panel.header is None:
        raise ValueError("%s has no header row" % path)

    meta = {}
    for key, value in panel_tsv.directives(panel).items():
        column = META_DIRECTIVES.get(key)
        if column and value:
            meta[column] = value

    for column, values in panel_tsv.column_values(panel, set(META_COLUMNS)).items():
        if values:
            meta[column] = values[0]

    return meta, len(panel.rows)


def entry_for(path, root):
    rel = os.path.relpath(path, root).replace(os.sep, "/")
    meta, genes = read_panel(path)
    segments = rel.split("/")

    # <group>/<vendor>/<panel>.tsv, with the vendor level optional.
    group = segments[0] if len(segments) > 1 else meta.get("panelCancerType", "")
    vendor = segments[1] if len(segments) > 2 else ""

    name = meta.get("panelName") or meta.get("panelId") or segments[-1][:-len(SUFFIX)]
    entry = {
        "id": meta.get("panelId") or rel,
        "name": name,
        "series": meta.get("panelSeries") or name,
        "group": group,
        "version": meta.get("panelVersion", ""),
        "genes": genes,
        "file": rel,
        "refGenome": meta.get("panelRefGenome", ""),
        "created": meta.get("panelCreated", ""),
        "description": meta.get("panelDescription", ""),
    }
    if vendor:
        entry["vendor"] = vendor
    return entry


def group_key(group):
    return (GROUP_ORDER.index(group) if group in GROUP_ORDER else len(GROUP_ORDER),
            group)


def version_key(version):
    """Sort versions numerically where they look numeric, so 2.10 follows 2.9."""
    parts = []
    for piece in str(version).lstrip("vV").split("."):
        parts.append((0, int(piece)) if piece.isdigit() else (1, 0, piece))
    return parts


def build(root):
    panels = []
    for base, _dirs, files in os.walk(root):
        for name in files:
            if name.endswith(SUFFIX):
                panels.append(entry_for(os.path.join(base, name), root))

    # Within a series, oldest first -- by the date the panel states, not by
    # its version. Version numbering is not continuous across a series: the
    # oldest Hartwig panel is 5.34, from before the oncoanalyser 1.0.0
    # scheme, so sorting numerically would put the oldest file last.
    panels.sort(key=lambda e: (group_key(e["group"]), e.get("vendor", ""),
                               e["series"], e.get("created", ""),
                               version_key(e["version"]), e["id"]))

    groups = []
    for entry in panels:
        if entry["group"] and entry["group"] not in groups:
            groups.append(entry["group"])
    groups.sort(key=group_key)

    return {
        "schema": "driver-gene-panel-manifest/v1",
        "description": DESCRIPTION,
        "groups": groups,
        "panels": panels,
    }


def render(manifest):
    return json.dumps(manifest, indent=2, ensure_ascii=False) + "\n"


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(description=__doc__,
                                     formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=os.path.join(HERE, PANELS),
                        help="the genepanels directory (default: %(default)s)")
    parser.add_argument("--check", action="store_true",
                        help="verify the manifest on disk is current; write nothing")
    args = parser.parse_args(argv)

    manifest = build(args.root)
    text = render(manifest)
    path = os.path.join(args.root, "manifest.json")

    if args.check:
        current = io.open(path, encoding="utf-8").read() if os.path.exists(path) else ""
        if current != text:
            sys.stderr.write(
                "manifest.json is out of date — run: python3 scripts/build_manifest.py\n")
            return 1
        print("manifest.json is current (%d panel(s))" % len(manifest["panels"]))
        return 0

    io.open(path, "w", encoding="utf-8", newline="").write(text)
    for entry in manifest["panels"]:
        print("  %-28s %5d genes  %s" % (entry["id"], entry["genes"], entry["file"]))
    print("wrote %s (%d panel(s))" % (path, len(manifest["panels"])))
    return 0


if __name__ == "__main__":
    sys.exit(main())
