#!/usr/bin/env python3
"""Derive evidence/index.json from the evidence files.

Same bargain as build_manifest.py: the Markdown files are the record and this
index is derived from them, so adding a review means dropping a file in and
re-running this. The app needs the index because it cannot list a directory
over HTTP, and because loading 544 Markdown files to draw one list would be
absurd -- the index carries just enough to filter and label, and the file
itself is fetched only when a gene is opened.

Usage:
    python3 scripts/build_evidence_index.py
    python3 scripts/build_evidence_index.py --check    # CI: is it current?
"""
import argparse
import datetime
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EVIDENCE = os.path.join(ROOT, "evidence")
INDEX = os.path.join(EVIDENCE, "index.json")
# The shared vocabularies: the curated resources with their tier,
# label and link-out, the three cancer-type groups, and the verdict scale.
# The skill's checker and resource_hits.py read the same file; copying the
# parts the app needs into the index is what keeps the app off its own copy
# of each of them.
VOCABULARY = os.path.join(ROOT, ".claude", "skills", "gene-evidence",
                          "references", "vocabulary.json")
with open(VOCABULARY, encoding="utf-8") as _fh:
    VOCAB = json.load(_fh)

# The format reference pins this: the last ```json fence in the file is the
# machine-readable summary. Nothing else in the file may use a json fence.
FENCE = re.compile(r"```json\s*\n(.*?)\n```", re.S)

# Strongest-positive to strongest-negative, with "insufficient" as the neutral
# middle. The app draws its filter tiles and its colour scale in this order,
# so emitting it here keeps one ranking rather than three.
VERDICT_ORDER = [v["id"] for v in VOCAB["verdicts"]]
GROUP_ORDER = [g["id"] for g in VOCAB["groups"]]


def in_order(values, order):
    """Known values in the canonical order, then anything unexpected.

    A stray value still shows up rather than vanishing -- that is how a typo
    in a verdict gets noticed instead of being silently dropped.
    """
    known = [v for v in order if v in values]
    return known + sorted(v for v in values if v not in order)


def summary_of(path):
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    blocks = FENCE.findall(text)
    if not blocks:
        return None, "no ```json block"
    try:
        return json.loads(blocks[-1]), None
    except ValueError as exc:
        return None, "the json block does not parse: %s" % exc


def entry_for(path, name):
    data, err = summary_of(path)
    if err:
        return None, err
    gene = data.get("gene") or os.path.splitext(name)[0]

    # Flattened just enough to filter on. Anything a reader would actually
    # read stays in the Markdown and is fetched when they open the gene.
    groups = []
    for ct in data.get("cancer_types", []):
        groups.append({
            "group": ct.get("group", ""),
            "classes": ct.get("classes", []),
            "confidence": ct.get("confidence", ""),
            # Carried into the index so the tab can tell "reviewed, nothing
            # found" from "nobody looked" without opening the file.
            "assessed": bool(ct.get("assessed", True)),
        })

    events = []
    for ev in data.get("events", []):
        events.append({
            "event": ev.get("event", ""),
            "direction": ev.get("direction", ""),
            "confidence": ev.get("confidence", ""),
            # Counts rather than the lists: the tab shows "3 + / 1 -" and only
            # needs the PMIDs once the gene is open.
            "supporting": len(ev.get("supporting", [])),
            "refuting": len(ev.get("refuting", [])),
        })

    return {
        "gene": gene,
        "file": name,
        "verdict": data.get("verdict", ""),
        "summary": data.get("summary", ""),
        "generated": data.get("generated", ""),
        "groups": groups,
        "events": events,
        "sources": len(data.get("sources", [])),
    }, None


def build():
    entries, problems = [], []
    if os.path.isdir(EVIDENCE):
        for name in sorted(os.listdir(EVIDENCE)):
            if not name.endswith(".md"):
                continue
            entry, err = entry_for(os.path.join(EVIDENCE, name), name)
            if err:
                problems.append("%s: %s" % (name, err))
            else:
                entries.append(entry)
    entries.sort(key=lambda e: e["gene"])

    # Collected so the app can offer them as filters without rescanning, and
    # so a typo in a verdict shows up as a stray value in one place.
    verdicts = in_order({e["verdict"] for e in entries if e["verdict"]},
                        VERDICT_ORDER)
    groups = in_order({g["group"] for e in entries for g in e["groups"] if g["group"]},
                      GROUP_ORDER)

    return {
        "schema": "gene-evidence-index/v1",
        "description": "Derived from evidence/*.md by scripts/build_evidence_index.py. "
                       "Do not edit by hand; edit the Markdown and re-run.",
        "generated": datetime.date.today().isoformat(),
        "count": len(entries),
        "verdicts": verdicts,
        "groups": groups,
        "resources": VOCAB["resources"],
        # Labels as well as ids, so the app has no reason to keep its own
        # copy of either scale.
        "verdictLabels": dict((v["id"], v["label"]) for v in VOCAB["verdicts"]),
        "groupLabels": dict((g["id"], g["label"]) for g in VOCAB["groups"]),
        "genes": entries,
    }, problems


def render(index):
    return json.dumps(index, indent=2, ensure_ascii=False) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true",
                    help="exit 1 if index.json is missing or out of date")
    args = ap.parse_args()

    index, problems = build()
    for p in problems:
        print("warning: " + p, file=sys.stderr)
    text = render(index)

    if args.check:
        if not os.path.exists(INDEX):
            print("evidence/index.json is missing — run "
                  "python3 scripts/build_evidence_index.py", file=sys.stderr)
            sys.exit(1)
        with open(INDEX, encoding="utf-8") as fh:
            current = fh.read()
        if current != text:
            print("evidence/index.json is out of date — run "
                  "python3 scripts/build_evidence_index.py", file=sys.stderr)
            sys.exit(1)
        print("evidence/index.json is current (%d gene(s))" % index["count"])
        return

    if not os.path.isdir(EVIDENCE):
        os.makedirs(EVIDENCE)
    with open(INDEX, "w", encoding="utf-8") as fh:
        fh.write(text)
    print("wrote evidence/index.json (%d gene(s))" % index["count"])
    if problems:
        sys.exit(1)


if __name__ == "__main__":
    main()
