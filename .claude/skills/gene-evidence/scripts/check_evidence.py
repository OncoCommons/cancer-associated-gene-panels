#!/usr/bin/env python3
"""Validate evidence files written by the gene-evidence skill.

The point of this check is the citations. A review that cites a paper nobody
resolved is worse than one that cites nothing, because an unverified PMID still
reads as authority. So an unverified source is an error here, not a warning.

Usage:
    python3 check_evidence.py evidence/TP53.md
    python3 check_evidence.py --all
"""
import argparse
import json
import os
import re
import sys

SCHEMA = "gene-evidence/v1"

# Ordered strongest-positive to strongest-negative, with "insufficient" as the
# neutral middle. The app draws its colour scale off this order, so it is the
# one place the ranking is written down.
VERDICT_ORDER = ["established", "likely", "emerging",
                 "insufficient", "contested", "refuted"]
VERDICTS = set(VERDICT_ORDER)
DIRECTIONS = {"supporting", "refuting", "mixed", "untested"}
# "none" is for a group that was looked at and offers no judgement: with
# assessed false it is the confidence, and with assessed true it is the class
# when the literature supports no driver role at all.
CONFIDENCE = {"high", "moderate", "low", "none"}
# The question this skill answers is "is this gene cancer-associated", which is
# wider than "is this gene a driver". A drug target earns its place on a panel
# the same way a pharmacogenomic marker does: the variant changes what you give
# the patient, whether or not the gene drives the tumour. "treatment" is that
# class -- a therapeutic target, a resistance determinant, or a biomarker that
# selects therapy.
CLASSES = {"onco", "tsg", "germline", "treatment", "none"}
# Every file carries all three, always in this order, so two genes can be read
# side by side and a silent gap cannot pass for a negative finding.
GROUP_ORDER = ["adult_solid", "haematological", "paediatric"]
GROUPS = set(GROUP_ORDER)
EVENTS = {"hotspot", "missense", "truncating", "disruption", "amplification",
          "deletion", "het_deletion", "loh", "germline", "expression",
          "splice_junction", "pgx"}

TOP_KEYS = ["schema", "gene", "generated", "verdict", "summary",
            "cancer_types", "events", "panel_claims", "sources"]

FENCE = re.compile(r"```json\s*\n(.*?)\n```", re.DOTALL)
PMID_REF = re.compile(r"^PMID:(\d+)$")


def repo_root(start=None):
    d = os.path.abspath(start or os.path.dirname(__file__))
    while True:
        if os.path.isdir(os.path.join(d, "genepanels")):
            return d
        parent = os.path.dirname(d)
        if parent == d:
            sys.exit("error: no genepanels/ directory above " + (start or __file__))
        d = parent


class Report(object):
    def __init__(self, path):
        self.path = path
        self.errors = []
        self.warnings = []

    def err(self, msg):
        self.errors.append(msg)

    def warn(self, msg):
        self.warnings.append(msg)


def extract_json(text, rep):
    """The last ```json fence is the machine-readable summary."""
    blocks = FENCE.findall(text)
    if not blocks:
        rep.err("no ```json block — the app has nothing to read")
        return None
    if len(blocks) > 1:
        # Not fatal, but it means the extraction rule is being leant on rather
        # than respected, and a future edit could silently pick the wrong one.
        rep.warn("%d ```json blocks; only the last is read" % len(blocks))
    try:
        return json.loads(blocks[-1])
    except ValueError as e:
        rep.err("the ```json block does not parse: %s" % e)
        return None


MAX_EVENT_NOTE_SENTENCES = 3

_ABBREV = re.compile(r"\b(?:e\.g|i\.e|vs|cf|Dr|et al|approx|no|Fig|ca)\.")


def count_sentences(text):
    """Roughly, and the same way every time.

    Abbreviations and decimals are masked first so "e.g." and "0.6" do not
    read as sentence ends. It only has to be consistent enough to catch a note
    that has quietly become a paragraph.
    """
    t = (text or "").strip()
    if not t:
        return 0
    t = _ABBREV.sub("X", t)
    t = re.sub(r"(?<=\d)\.(?=\d)", "X", t)
    return len([p for p in re.split(r"[.!?](?:\s|$)", t) if p.strip()])


def check_vocab(value, allowed, label, rep):
    if value not in allowed:
        rep.err("%s is %r, not one of %s"
                % (label, value, "/".join(sorted(allowed))))


def check(path, rep):
    with open(path, encoding="utf-8") as fh:
        text = fh.read()

    data = extract_json(text, rep)
    if data is None:
        return

    for k in TOP_KEYS:
        if k not in data:
            rep.err("missing key %r" % k)
    if rep.errors:
        return

    if data["schema"] != SCHEMA:
        rep.err("schema is %r, expected %r" % (data["schema"], SCHEMA))

    expected = os.path.splitext(os.path.basename(path))[0]
    if data["gene"] != expected:
        rep.err("gene is %r but the file is named %s.md" % (data["gene"], expected))

    check_vocab(data["verdict"], VERDICTS, "verdict", rep)

    # A negative verdict reached from a single-symbol search is a claim about
    # the query, not the gene: LRRN3 looks unstudied until you search NLRR3.
    # A note rather than an error, because some symbols genuinely have no
    # alias -- but then say so by recording an empty list deliberately.
    # An alias list with no stated source cannot be told apart from one written
    # from memory, and a recalled alias may belong to another gene entirely.
    if data.get("aliases") and not (data.get("aliases_source") or "").strip():
        rep.warn("aliases are recorded with no aliases_source \u2014 say where the "
                 "list came from (e.g. \"NCBI Gene GeneID:7157, read <date>\") so "
                 "a looked-up list can be told from a remembered one")

    if data["verdict"] in ("insufficient", "refuted"):
        if not data.get("aliases"):
            rep.warn("verdict is %r with no aliases recorded — confirm the "
                     "literature was searched under the gene's other names "
                     "before reading this as absence of evidence"
                     % data["verdict"])

    if not (data.get("summary") or "").strip():
        rep.err("summary is empty — it is what the app tab shows first")

    # --- cancer types -------------------------------------------------------
    # All three groups, always, in one order. A gene with no haematological row
    # used to be unreadable: it could mean "looked, found nothing" or "nobody
    # looked", and those are opposite findings. `assessed` now carries that,
    # and the row has to be there to carry it.
    if not data["cancer_types"]:
        rep.err("cancer_types is empty; a gene on a panel belongs to a group")
    seen_groups = set()
    for i, ct in enumerate(data["cancer_types"]):
        where = "cancer_types[%d]" % i
        for k in ("group", "label", "classes", "confidence", "assessed", "note"):
            if k not in ct:
                rep.err("%s: missing %r" % (where, k))
        if "group" in ct:
            check_vocab(ct["group"], GROUPS, where + ".group", rep)
            if ct["group"] in seen_groups:
                rep.err("%s: group %r appears twice" % (where, ct["group"]))
            seen_groups.add(ct.get("group"))
        if "confidence" in ct:
            check_vocab(ct["confidence"], CONFIDENCE, where + ".confidence", rep)
        for c in ct.get("classes", []):
            check_vocab(c, CLASSES, where + ".classes", rep)

        assessed = ct.get("assessed")
        if assessed is not None and not isinstance(assessed, bool):
            rep.err("%s: assessed must be true or false, not %r" % (where, assessed))
        elif assessed is True:
            if not ct.get("classes"):
                rep.err("%s: assessed is true but classes is empty — say what "
                        "the evidence supports, or \"none\" if it supports no "
                        "driver role here" % where)
            if ct.get("confidence") == "none":
                rep.err("%s: assessed is true but confidence is \"none\"" % where)
        elif assessed is False:
            if ct.get("classes"):
                rep.err("%s: assessed is false but classes is %r — an "
                        "unreviewed group cannot support a class"
                        % (where, ct["classes"]))
            if ct.get("confidence") != "none":
                rep.err("%s: assessed is false, so confidence must be \"none\"" % where)
            # Not an error: an unreviewed group is an honest state to be in.
            # It is a warning so the backlog stays countable.
            rep.warn("%s: %s was not reviewed — the row records the gap rather "
                     "than hiding it, but it is a gap"
                     % (where, ct.get("group", "?")))

    missing = [g for g in GROUP_ORDER if g not in seen_groups]
    if missing:
        rep.err("cancer_types is missing %s — every file carries all three "
                "groups so that a gap cannot pass for a negative finding"
                % ", ".join(missing))
    order = [ct.get("group") for ct in data["cancer_types"] if ct.get("group") in GROUPS]
    if order != [g for g in GROUP_ORDER if g in order]:
        rep.err("cancer_types groups are in %s order; they must read %s in "
                "every file" % (" > ".join(order), " > ".join(GROUP_ORDER)))

    # --- events -------------------------------------------------------------
    cited = set()
    if not data["events"]:
        rep.warn("events is empty — nothing was said about how the gene acts")
    seen_events = set()
    for i, ev in enumerate(data["events"]):
        where = "events[%d]" % i
        for k in ("event", "panel_columns", "groups", "direction",
                  "confidence", "supporting", "refuting", "note"):
            if k not in ev:
                rep.err("%s: missing %r" % (where, k))
        if "event" in ev:
            check_vocab(ev["event"], EVENTS, where + ".event", rep)
            if ev["event"] in seen_events:
                rep.err("%s: event %r appears twice; merge them" % (where, ev["event"]))
            seen_events.add(ev["event"])
        if "direction" in ev:
            check_vocab(ev["direction"], DIRECTIONS, where + ".direction", rep)
        if "note" in ev:
            n = count_sentences(ev["note"])
            if n > MAX_EVENT_NOTE_SENTENCES:
                rep.err("%s: note runs to %d sentences; the limit is %d. An "
                        "event note says what the evidence shows and what "
                        "undercuts it -- the argument belongs in the prose "
                        "above, not here"
                        % (where, n, MAX_EVENT_NOTE_SENTENCES))
        if "confidence" in ev:
            check_vocab(ev["confidence"], CONFIDENCE, where + ".confidence", rep)
        for g in ev.get("groups", []):
            check_vocab(g, GROUPS, where + ".groups", rep)

        sup = ev.get("supporting") or []
        ref = ev.get("refuting") or []
        for ident in list(sup) + list(ref):
            cited.add(ident)

        # A claim with a direction but no citation is the failure mode this
        # whole skill exists to prevent.
        if ev.get("direction") in ("supporting", "mixed") and not sup:
            rep.err("%s: direction %r but nothing in supporting"
                    % (where, ev["direction"]))
        if ev.get("direction") in ("refuting", "mixed") and not ref:
            rep.err("%s: direction %r but nothing in refuting"
                    % (where, ev["direction"]))

    # --- sources ------------------------------------------------------------
    by_id = {}
    for i, s in enumerate(data["sources"]):
        where = "sources[%d]" % i
        sid = s.get("id")
        if not sid:
            rep.err("%s: missing id" % where)
            continue
        if sid in by_id:
            rep.err("%s: duplicate id %r" % (where, sid))
        by_id[sid] = s

        if not (s.get("url") or "").strip():
            rep.err("%s (%s): no url — a citation has to be clickable" % (where, sid))
        if s.get("verified") == "not-verified" or not s.get("verified"):
            rep.err("%s (%s): not verified. Resolve it through PubMed or fetch "
                    "the page, or drop the claim." % (where, sid))
        if not (s.get("title") or "").strip():
            rep.err("%s (%s): no title" % (where, sid))

        m = PMID_REF.match(sid)
        if m:
            if s.get("pmid") != m.group(1):
                rep.err("%s: id %r disagrees with pmid %r"
                        % (where, sid, s.get("pmid")))
            if s.get("url") and m.group(1) not in s["url"]:
                rep.warn("%s: url does not contain the PMID" % where)

    for ident in sorted(cited):
        if ident not in by_id:
            rep.err("%s is cited in events but has no entry in sources" % ident)

    unused = sorted(set(by_id) - cited)
    if unused:
        # Narrative sections legitimately cite things the event table does not,
        # so this is information rather than a fault.
        rep.warn("cited in sources but not by any event: %s" % ", ".join(unused))


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("files", nargs="*", help="evidence files to check")
    ap.add_argument("--all", action="store_true",
                    help="check every .md in evidence/")
    args = ap.parse_args()

    paths = list(args.files)
    if args.all or not paths:
        ev = os.path.join(repo_root(), "evidence")
        paths = sorted(os.path.join(ev, f) for f in os.listdir(ev)
                       if f.endswith(".md"))
        if not paths:
            print("evidence/ holds no .md files yet.")
            return 0

    bad = 0
    for p in paths:
        rep = Report(p)
        try:
            check(p, rep)
        except Exception as e:                      # noqa: BLE001
            rep.err("could not be checked: %s" % e)
        rel = os.path.relpath(p)
        if rep.errors:
            bad += 1
            print("FAIL %s" % rel)
            for m in rep.errors:
                print("  error: %s" % m)
        else:
            print("ok   %s" % rel)
        for m in rep.warnings:
            print("  note: %s" % m)

    print("\n%d file(s) checked, %d failed" % (len(paths), bad))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
