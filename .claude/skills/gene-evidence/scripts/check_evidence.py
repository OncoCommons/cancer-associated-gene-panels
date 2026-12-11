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
#
# "mixed-signals" is the single negative pole. It replaced a "contested" /
# "refuted" pair that drew a line nobody could hold: both said "the published
# work does not line up behind this claim", and which one a reviewer reached
# for depended on how forcefully the dissenting papers were written rather
# than on anything about the gene. One value says the useful thing, and the
# file's prose says which way the disagreement runs.
#
# references/vocabulary.json is where the order is written down, because the
# app and build_evidence_index.py need the same ranking and used to keep
# their own copies of it.
VOCABULARY = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                          "..", "references", "vocabulary.json")
with open(VOCABULARY, encoding="utf-8") as _fh:
    VOCAB = json.load(_fh)

VERDICT_ORDER = [v["id"] for v in VOCAB["verdicts"]]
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
GROUP_ORDER = [g["id"] for g in VOCAB["groups"]]
GROUPS = set(GROUP_ORDER)
EVENTS = {"hotspot", "missense", "truncating", "disruption", "amplification",
          "deletion", "het_deletion", "loh", "germline", "expression",
          "splice_junction", "pgx"}

TOP_KEYS = ["schema", "gene", "generated", "verdict", "summary",
            "cancer_types", "events", "sources"]
# "panel_claims" and events[].panel_columns were required while the skill read
# this repository's panel files. It no longer does -- the app loads panels
# dynamically, so comparing a gene against them is a separate job -- and both
# fields are now optional. Older files still carry them and stay valid.

# The curated expert sources, and whether each one lists this gene. These
# SET THE VERDICT: the question "is this gene cancer-associated" is one COSMIC,
# OncoKB, NCG and the clinical panels have already answered with more data than
# one review can assemble, so when they carry a gene the file trusts them.
# The literature's job is the narrower one of saying what to report about it.
# They are grouped the way UMCCR's panel criteria group them.
#
# "qualifying" resources each carry a gene on their own; the rest count
# towards a quorum. See references/sources.md for the thresholds and the
# link-outs.
#
# The ids, tiers, labels and link-outs all live in references/vocabulary.json,
# which resource_hits.py and build_evidence_index.py read too -- the lists
# used to be repeated in each of them and had drifted apart by six labels.
RESOURCES = VOCAB["resources"]

RESOURCES_QUALIFYING = [r["id"] for r in RESOURCES if r["tier"] == "qualifying"]
RESOURCES_SUPPORTING = [r["id"] for r in RESOURCES if r["tier"] == "supporting"]
# Annotation resources are read and linked but never counted. Driverspec is
# built on CIViC, ClinVar, cancerhotspots and the GDC, several of which are
# already counted above, so letting it vote would count one curation twice.
RESOURCES_ANNOTATION = [r["id"] for r in RESOURCES if r["tier"] == "annotation"]
RESOURCES_VERDICT = RESOURCES_QUALIFYING + RESOURCES_SUPPORTING
RESOURCE_IDS = [r["id"] for r in RESOURCES]
# Same three-state shape as cancer_types.assessed, and for the same reason: a
# resource that does not list the gene and a resource nobody opened are
# opposite findings, and a missing row cannot tell them apart.
RESOURCE_STATUS = {"listed", "absent", "unchecked"}
# The resource's OWN call, normalised. Empty is the common case: most clinical
# panels ship a gene list rather than a role.
RESOURCE_ROLES = {"ONCO", "TSG", "ONCO/TSG"}

# A finished file says what the evidence supports. It never says which panel
# flagged it: panels are loaded dynamically by the app and change under the
# file's feet, so a named panel or version dates the review the moment it is
# written, and an hmftools column name ties the prose to one schema.
# IntOGen's Compendium of Cancer Genes is one of the curated sources this
# skill reads, so the database name itself is allowed; only IntOGen used as
# the name of a gene panel in this repository is a panel reference.
PANEL_WORDS = re.compile(
    r"\bHartwig\w*|\bITCC\w*|\bTSO500\w*|\bUMCCR\w*"
    r"|\bIntOGen[\w'\u2019-]*(?:\s+\w+){0,2}\s+panels?\b"
    r"|\bintogen[-_]\w+"
    r"|\bDriverGenePanel\b|\b\w+_AS\b|\b\w+_PEAD\b"
    r"|\breport(?:Somatic|Germline|Missense|Nonsense|Splice|Deletion"
    r"|Disruption|Amplification|High|PGX|Loh|LOH|Het|Expression|Novel)\w*")
# Saying where a curated source's answer was read from is provenance, not a
# panel claim, so those phrasings stay allowed. Several of the curated
# resources ARE panels -- TSO500, Tempus, MSK-IMPACT, FoundationOne -- so the
# ban needs exemptions for them.
#
# Those exemptions are derived from the vocabulary, by id and by label, not
# written out as spellings. The hand-written version keyed three of its
# patterns on formatting rather than on meaning: `^\| Tempus xT \|` wanted a
# Markdown row with exactly that cell content and spacing, and
# `^\s*"resource": "..."` wanted the JSON laid out the way json.dumps with
# indent=2 happens to lay it out. Re-ordering a table's columns or
# reformatting the JSON block turned a correct file into a failure, and the
# natural response to a confusing checker failure is to reword honest prose
# until it passes.
#
# Longest first, so "Illumina TruSight Oncology 500" is tried before any
# shorter label it contains.
_RESOURCE_NAMES = sorted(
    {r["label"] for r in RESOURCES} | {r["id"] for r in RESOURCES},
    key=len, reverse=True)
PANEL_OK = re.compile("|".join(
    [re.escape(n) for n in _RESOURCE_NAMES]
    + [r"UMCCR's `gene_panels`", r"UMCCR's CancerMine", r"local UMCCR",
       r"UMCCR germline bundle", r"criteria UMCCR uses",
       r"IntOGen Compendium of Cancer Genes", r"intogen\.org", r"DB:intogen-",
       # The vocabulary's label is "Illumina TruSight Oncology 500"; the
       # vendor's short name is what a detail string usually quotes.
       r"Illumina TSO500", r"TruSight Oncology 500"]))


def check_no_panels(text, rep):
    """No panel names anywhere in the file -- prose or JSON."""
    for n, line in enumerate(text.split("\n"), 1):
        if PANEL_OK.search(line):
            continue
        hit = PANEL_WORDS.search(line)
        if hit:
            rep.err("line %d names a panel or panel column (%r) \u2014 evidence "
                    "files describe events and classes, never which panel "
                    "flagged them" % (n, hit.group(0)))

FENCE = re.compile(r"```json\s*\n(.*?)\n```", re.DOTALL)
PMID_REF = re.compile(r"^PMID:(\d+)$")

# The normative prose order, from references/format.md. Two genes are meant to
# be readable side by side, which only works if the headings come in the same
# sequence every time. Resource coverage leads because it is the quoted
# evidence the verdict is drawn from -- the reading of it comes after.
SECTION_ORDER = ["## Resource coverage", "## Gene class by cancer type",
                 "## Events", "## Sources", "## Machine-readable summary"]
# Mandated by SKILL.md but not by the original section order, and absent from
# the older half of the corpus, so this one is a warning rather than an error.
ALIAS_SECTION = "## Aliases searched"


def check_sections(text, rep):
    """The prose headings are present, once each, and in the normative order.

    Only the JSON was ever validated, so a file could carry the right data
    under headings in any sequence -- which is exactly what happened while the
    template disagreed with references/format.md.
    """
    heads = [ln.rstrip() for ln in text.split("\n") if ln.startswith("## ")]
    seen = []
    for want in SECTION_ORDER:
        n = heads.count(want)
        if n == 0:
            rep.err("missing section %r" % want)
        elif n > 1:
            rep.err("section %r appears %d times" % (want, n))
        else:
            seen.append((heads.index(want), want))
    if len(seen) == len(SECTION_ORDER) and seen != sorted(seen):
        rep.err("sections are out of order: %s — expected %s"
                % (" → ".join(w for _, w in seen),
                   " → ".join(SECTION_ORDER)))
    if ALIAS_SECTION not in heads:
        rep.warn("no %r table — record what each alias returned, including "
                 "the ones that returned nothing or another gene" % ALIAS_SECTION)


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


DRIVERSPEC_PREFIX = "https://driverspec.org/#"


def check_driverspec(data, rep):
    """Driverspec link-outs, if the file carries any.

    Driverspec is a pre-release resource that changes under a stable URL, so a
    link into it says nothing unless the release it was read from is recorded
    beside it. That is the one rule enforced here; everything else is shape.
    """
    ds = data.get("driverspec")
    event_links = [(i, l) for i, ev in enumerate(data.get("events") or [])
                   for l in (ev.get("driverspec") or [])]
    if ds is None and not event_links:
        return                                  # entirely optional

    release = (ds or {}).get("release") or ""
    if not release.strip():
        rep.err("driverspec link-outs are present but no driverspec.release "
                "is recorded — Driverspec is a pre-release draft that changes "
                "under the same URL, so an undated link cannot be checked "
                "later. Run scripts/driverspec.py <GENE> and record its "
                "release string")

    if ds is not None:
        check_vocab(ds.get("status"), {"listed", "absent", "unchecked"},
                    "driverspec.status", rep)
        if ds.get("status") == "listed":
            url = (ds.get("url") or "").strip()
            if not url.startswith(DRIVERSPEC_PREFIX):
                rep.err("driverspec.url is %r — a gene link is %s<GENE>"
                        % (url, DRIVERSPEC_PREFIX))
            elif url[len(DRIVERSPEC_PREFIX):] != data.get("gene"):
                rep.err("driverspec.url points at %r, not %r"
                        % (url[len(DRIVERSPEC_PREFIX):], data.get("gene")))

    gene = data.get("gene") or ""
    for i, link in event_links:
        where = "events[%d].driverspec" % i
        item = (link.get("item_id") or "").strip()
        url = (link.get("url") or "").strip()
        if not item:
            rep.err("%s: an entry with no item_id" % where)
            continue
        # Item ids are <GENE>.<nnn>, or <GENE>.<kind>.<nnn> for the CNV and
        # exclusion rows (MYCN.amp.001, ABCB1.excl.001).
        if not item.startswith(gene + "."):
            rep.err("%s: item_id %r does not belong to %s" % (where, item, gene))
        if url != DRIVERSPEC_PREFIX + item:
            rep.err("%s (%s): url should be %s%s, not %r"
                    % (where, item, DRIVERSPEC_PREFIX, item, url))


def check_vocab(value, allowed, label, rep):
    if value not in allowed:
        rep.err("%s is %r, not one of %s"
                % (label, value, "/".join(sorted(allowed))))


def check_cancer_types(data, rep):
    """The three groups and their classes. Returns every class seen.

    The return value is the point of splitting here. `classes_seen` was
    computed in this section and read again 130 lines further down, by the
    resources rule, inside one 300-line function -- a dependency between two
    parts of the file that nothing signalled.
    """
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

    # A gene whose only evidenced role is therapeutic is "established".
    #
    # This looks odd until you remember what the verdict answers: is this gene
    # cancer-associated. For a drug target, a resistance determinant or a
    # selection biomarker, the absence of driver evidence is not a weakness in
    # the case -- it IS the case, fully made. Grading such a gene down to
    # "insufficient" or "mixed-signals" reports the empty driver column as
    # though someone had failed to fill it in, which is how DLL3 and UGT1A1
    # ended up reading as doubtful genes when neither is in any doubt at all.
    # The verdict grades the treatment claim on the same citation standard as
    # any other; it just stops grading it against a question it never asked.
    # The one qualifier: the verdict still grades the TREATMENT claim on the
    # ordinary citation standard. A gene whose therapeutic case is a single
    # preclinical study is weakly evidenced on its own terms, and that is a
    # different complaint from the one this rule exists to stop. So the rule
    # bites where the treatment evidence reaches moderate confidence or
    # better; below that, the file says the case is thin and keeps a lower
    # verdict, because the weakness is in what was published about the drug,
    # not in the driver column nobody was ever going to fill.
    classes_seen = set()
    best = "low"
    for ct in data["cancer_types"]:
        if ct.get("assessed") is not True:
            continue
        classes_seen |= set(ct.get("classes") or [])
        if "treatment" in (ct.get("classes") or []):
            rank = {"low": 0, "moderate": 1, "high": 2}
            if rank.get(ct.get("confidence"), -1) > rank.get(best, -1):
                best = ct["confidence"]
    treatment_only = ("treatment" in classes_seen
                      and not (classes_seen - {"treatment", "none"}))
    if treatment_only and best in ("moderate", "high"):
        if data["verdict"] != "established":
            rep.err("verdict is %r but the only class the evidence supports "
                    "anywhere is \"treatment\", held at %s confidence — a gene "
                    "whose case is therapeutic is established on that case, "
                    "not downgraded for the driver evidence it was never going "
                    "to have; use \"established\" and let the note say which "
                    "kind of treatment role it is" % (data["verdict"], best))
    elif treatment_only and data["verdict"] != "established":
        rep.warn("treatment is the only class the evidence supports and it is "
                 "held at low confidence everywhere — the verdict is grading "
                 "the therapeutic case, which is the right thing to grade; "
                 "check the note says plainly that the weakness is in the drug "
                 "evidence, not in a missing driver literature")

    return classes_seen


def check_events(data, rep):
    """The event rows. Returns the identifiers they cite."""
    cited = set()
    if not data["events"]:
        rep.warn("events is empty — nothing was said about how the gene acts")
    seen_events = set()
    for i, ev in enumerate(data["events"]):
        where = "events[%d]" % i
        for k in ("event", "groups", "direction",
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

    return cited


def check_resources(data, classes_seen, rep):
    """The curated-source rows, and the verdict they imply.

    `classes_seen` comes from check_cancer_types: the treatment-only rule
    below needs to know what the gene was called in each group.
    """
    # Optional, because the 156 files written before this block existed are
    # still good reviews. New ones carry it; the warning below is what makes
    # the backlog countable rather than invisible.
    res = data.get("resources")
    if res is None:
        rep.warn("no resources block — the curated catalogues and clinical "
                 "panels were not checked (see references/sources.md)")
    else:
        seen_res = set()
        for i, r in enumerate(res):
            where = "resources[%d]" % i
            rid = r.get("resource")
            check_vocab(rid, set(RESOURCE_IDS), where + ".resource", rep)
            if rid in seen_res:
                rep.err("%s: resource %r appears twice" % (where, rid))
            seen_res.add(rid)
            check_vocab(r.get("status"), RESOURCE_STATUS, where + ".status", rep)
            if r.get("role"):
                check_vocab(r["role"], RESOURCE_ROLES, where + ".role", rep)
                if r.get("status") != "listed":
                    rep.err("%s (%s): role %r on a %r row — only a resource "
                            "that carries the gene can assign it one"
                            % (where, rid, r["role"], r.get("status")))
            # "listed" is a claim about an external resource, so it needs the
            # same thing every other claim here needs: somewhere to look.
            if r.get("status") == "listed" and not (r.get("detail") or "").strip():
                rep.err("%s (%s): status is \"listed\" with no detail — say "
                        "what it says about the gene (the role it assigns, the "
                        "tier, the counts), so the next reader can check it"
                        % (where, rid))
        gaps = [r for r in RESOURCES_VERDICT if r not in seen_res]
        if gaps:
            rep.warn("resources omits %s — an omitted resource reads like an "
                     "absent one; record \"unchecked\" instead"
                     % ", ".join(gaps))

        # The verdict follows the curated sources. One qualifying resource, or
        # a quorum of two or more supporting ones, means the gene is
        # cancer-associated and the verdict is `established`. A thin literature
        # does not override that -- it means the events carry `untested`.
        listed = {r.get("resource") for r in res if r.get("status") == "listed"}
        qual = sorted(listed & set(RESOURCES_QUALIFYING))
        supp = sorted(listed & set(RESOURCES_SUPPORTING))
        carried = bool(qual) or len(supp) >= 2
        if carried and data["verdict"] not in ("established", "mixed-signals"):
            rep.err("verdict is %r but the curated sources carry this gene "
                    "(%s) — one qualifying resource or two supporting ones "
                    "means `established`. The literature says what to report, "
                    "not whether the gene belongs (references/format.md)"
                    % (data["verdict"],
                       ", ".join(qual + supp) or "none"))
        if carried and data["verdict"] == "mixed-signals":
            # Still allowed, but only for a real curated conflict.
            rep.warn("verdict is `mixed-signals` while %d curated source(s) "
                     "carry the gene — that is only right when a curated "
                     "authority has REFUTED the gene-disease relationship "
                     "(ClinGen `Refuted`, say). Differing modes of action "
                     "across cancer types are not a conflict; they are a "
                     "reason for per-cancer-type reporting rules"
                     % len(listed))
        if not carried and data["verdict"] == "established":
            treat_ok = ("treatment" in classes_seen
                        and not (classes_seen - {"treatment", "none"}))
            if not treat_ok:
                rep.warn("verdict is `established` but no curated source "
                         "carries this gene (no qualifying resource, %d "
                         "supporting) — say in the prose what that rests on"
                         % len(supp))


def check_sources(data, cited, rep):
    """The sources block, measured against what the events actually cited."""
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


def check(path, rep):
    with open(path, encoding="utf-8") as fh:
        text = fh.read()

    check_no_panels(text, rep)
    check_sections(text, rep)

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

    if data["verdict"] in ("insufficient", "mixed-signals"):
        if not data.get("aliases"):
            rep.warn("verdict is %r with no aliases recorded — confirm the "
                     "literature was searched under the gene's other names "
                     "before reading this as absence of evidence"
                     % data["verdict"])

    if not (data.get("summary") or "").strip():
        rep.err("summary is empty — it is what the app tab shows first")

    classes_seen = check_cancer_types(data, rep)
    cited = check_events(data, rep)
    check_resources(data, classes_seen, rep)
    check_driverspec(data, rep)
    check_sources(data, cited, rep)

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
