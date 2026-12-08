#!/usr/bin/env python3
"""What the panels in this repository claim about one gene.

The evidence review starts here rather than with a literature search, because
the panels are what is being tested: each TRUE flag is a claim that this gene,
in this cancer type, is worth reporting when that kind of event is seen. The
review's job is to find out whether the published literature backs each claim.

Usage:
    python3 gene_context.py TP53
    python3 gene_context.py TP53 --json
    python3 gene_context.py --list-genes            # every gene in the repo
    python3 gene_context.py --list-genes adult_solid
"""
import argparse
import csv
import json
import os
import sys

# Column -> the event a reader would name. Several columns can speak to one
# event (nonsense and splice are both loss of function), so the event is what
# the evidence file reports on and the columns are kept for traceability.
EVENTS = [
    ("hotspot",        ["reportSomaticHotspot"],                    "Recurrent somatic hotspot"),
    ("missense",       ["reportMissense"],                          "Missense variant"),
    ("truncating",     ["reportNonsense", "reportSplice"],          "Nonsense / frameshift / splice (loss of function)"),
    ("disruption",     ["reportDisruption"],                        "Structural disruption of the gene body"),
    ("amplification",  ["reportAmplification"],                     "Focal amplification"),
    ("deletion",       ["reportDeletion"],                          "Homozygous deletion"),
    ("het_deletion",   ["reportHetDeletion"],                       "Heterozygous deletion"),
    ("loh",            ["reportLoh"],                               "Loss of heterozygosity"),
    ("germline",       ["reportGermlineVariant", "reportGermlineHotspot",
                        "reportGermlineDisruption", "reportGermlineDeletion",
                        "reportGermlineAmplification"],             "Germline predisposition variant"),
    ("expression",     ["reportHighExpression", "reportLowExpression"], "Expression outlier"),
    ("splice_junction",["reportNovelSpliceJunction"],               "Novel splice junction"),
    ("pgx",            ["reportPGX"],                               "Pharmacogenomic variant"),
]

GERMLINE_COLUMNS = {
    "reportGermlineVariant", "reportGermlineHotspot",
    "reportGermlineDisruption", "reportGermlineDeletion",
}


def repo_root(start=None):
    d = os.path.abspath(start or os.path.dirname(__file__))
    while True:
        if os.path.isdir(os.path.join(d, "genepanels")):
            return d
        parent = os.path.dirname(d)
        if parent == d:
            sys.exit("error: no genepanels/ directory above " + (start or __file__))
        d = parent


def panel_files(root):
    out = []
    for dirpath, _dirnames, filenames in os.walk(os.path.join(root, "genepanels")):
        for fn in sorted(filenames):
            if fn.endswith(".DriverGenePanel.tsv"):
                out.append(os.path.join(dirpath, fn))
    return sorted(out)


def is_set(column, value):
    """Is this column asserting something?

    Booleans read as TRUE/true. The germline columns are the
    NONE/WILDTYPE_LOST/VARIANT_NOT_LOST/ANY enum, whose "off" value is NONE --
    but coerce() in panel.js also accepts a plain TRUE/FALSE there for
    pre-v5.32 files and maps FALSE to NONE. TSO500 writes "false" in every
    row of reportGermlineDisruption, so reading that as a claim would label
    all 523 of its genes germline-reported. Match panel.js instead.
    """
    v = (value or "").strip()
    if not v:
        return False
    if column in GERMLINE_COLUMNS:
        return v.upper() not in ("NONE", "FALSE")
    return v.lower() == "true"


def read_panel(path, root):
    rel = os.path.relpath(path, os.path.join(root, "genepanels")).replace(os.sep, "/")
    with open(path, newline="", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh, delimiter="\t"))
    meta = {}
    if rows:
        for k, v in rows[0].items():
            if k and k.startswith("panel") and v:
                meta[k] = v
    return {
        "file": rel,
        "group": rel.split("/")[0],
        "vendor": rel.split("/")[1] if rel.count("/") > 1 else "",
        "id": meta.get("panelId", os.path.basename(path)),
        "name": meta.get("panelName", meta.get("panelId", "")),
        "version": meta.get("panelVersion", ""),
        "creator": meta.get("panelCreator", ""),
        "source": meta.get("panelSource", ""),
        "rows": rows,
    }


def classes_for(row):
    """The categories this row puts the gene in, widest first.

    Mirrors geneCategories() in panel.js: a gene can be several things at once,
    and the display colour takes the first of these. Keeping the order the same
    means the evidence file and the app agree about what a gene "is".
    """
    out = []
    if is_set("reportPGX", row.get("reportPGX")):
        out.append("pgx")
    if any(is_set(c, row.get(c)) for c in GERMLINE_COLUMNS) or \
            is_set("reportGermlineAmplification", row.get("reportGermlineAmplification")):
        out.append("germline")
    out.append("onco" if (row.get("likelihoodType") or "").strip().upper() == "ONCO" else "tsg")
    return out


def context(gene, root):
    found = []
    for path in panel_files(root):
        panel = read_panel(path, root)
        for row in panel["rows"]:
            if (row.get("gene") or "").strip().upper() != gene.upper():
                continue
            events = []
            for name, cols, label in EVENTS:
                on = [c for c in cols if is_set(c, row.get(c))]
                if on:
                    events.append({
                        "event": name,
                        "label": label,
                        "columns": {c: (row.get(c) or "").strip() for c in on},
                    })
            found.append({
                "panel": panel["id"],
                "name": panel["name"],
                "version": panel["version"],
                "group": panel["group"],
                "vendor": panel["vendor"],
                "creator": panel["creator"],
                "file": panel["file"],
                "likelihoodType": (row.get("likelihoodType") or "").strip(),
                "classes": classes_for(row),
                "events": events,
            })
            break

    groups = {}
    for entry in found:
        g = groups.setdefault(entry["group"], {"group": entry["group"], "panels": [],
                                               "classes": [], "events": []})
        g["panels"].append(entry["panel"])
        for c in entry["classes"]:
            if c not in g["classes"]:
                g["classes"].append(c)
        for e in entry["events"]:
            if e["event"] not in g["events"]:
                g["events"].append(e["event"])

    return {"gene": gene.upper(), "panels": found, "by_group": list(groups.values())}


def render(ctx):
    lines = []
    gene = ctx["gene"]
    if not ctx["panels"]:
        return ("%s is not in any panel in this repository.\n"
                "Check the spelling, or an alias: the panels use HGNC symbols.\n" % gene)

    lines.append("%s is listed by %d panel(s) across %d cancer type group(s).\n"
                 % (gene, len(ctx["panels"]), len(ctx["by_group"])))

    lines.append("Claims to test, by cancer type group")
    lines.append("-" * 60)
    for g in ctx["by_group"]:
        lines.append("  %s" % g["group"])
        lines.append("    classes: %s" % ", ".join(g["classes"]))
        lines.append("    events : %s" % ", ".join(g["events"]))
        lines.append("    panels : %s" % ", ".join(g["panels"]))
    lines.append("")

    lines.append("Per panel")
    lines.append("-" * 60)
    for p in ctx["panels"]:
        head = "  %s" % p["panel"]
        if p["version"]:
            head += " (%s #v%s)" % (p["name"], p["version"])
        lines.append(head)
        lines.append("    group   : %s   creator: %s" % (p["group"], p["creator"] or "-"))
        lines.append("    classes : %s   likelihoodType: %s"
                     % (", ".join(p["classes"]), p["likelihoodType"] or "-"))
        for e in p["events"]:
            cols = ", ".join("%s=%s" % (k, v) for k, v in e["columns"].items())
            lines.append("    %-16s %s" % (e["event"], cols))
        lines.append("")

    # A gene the panels disagree about is the most interesting kind, so say so
    # rather than leaving it to be noticed.
    all_classes = {tuple(p["classes"]) for p in ctx["panels"]}
    if len(all_classes) > 1:
        lines.append("NOTE: the panels do not agree on this gene's class.")
        for p in ctx["panels"]:
            lines.append("  %-34s %s" % (p["panel"], ", ".join(p["classes"])))
        lines.append("")
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("gene", nargs="?", help="HGNC gene symbol, e.g. TP53")
    ap.add_argument("--json", action="store_true", help="machine-readable output")
    ap.add_argument("--list-genes", nargs="?", const="", metavar="GROUP",
                    help="list every gene, optionally in one cancer type group")
    args = ap.parse_args()

    root = repo_root()

    if args.list_genes is not None:
        seen = set()
        for path in panel_files(root):
            panel = read_panel(path, root)
            if args.list_genes and panel["group"] != args.list_genes:
                continue
            for row in panel["rows"]:
                g = (row.get("gene") or "").strip()
                if g:
                    seen.add(g)
        for g in sorted(seen):
            print(g)
        return

    if not args.gene:
        ap.error("give a gene symbol, or --list-genes")

    ctx = context(args.gene, root)
    if args.json:
        print(json.dumps(ctx, indent=2))
    else:
        sys.stdout.write(render(ctx))
    # A gene nobody lists is worth a non-zero exit so a caller notices.
    sys.exit(0 if ctx["panels"] else 2)


if __name__ == "__main__":
    main()
