#!/usr/bin/env python3
"""Which curated catalogues and clinical panels list a gene.

PubMed says what the literature found. This says who else was convinced
enough to act on it -- a different question, and most useful exactly when the
two disagree.

Three places are read, in descending order of authority:

  live  OncoKB's cancer gene list, which carries one column each for OncoKB
        itself, MSK-IMPACT, MSK-IMPACT Heme, FoundationOne, FoundationOne
        Heme and COSMIC CGC v99 -- six of the sixteen resources in
        references/sources.md, from one authoritative file.
  live  CACAO's hotspot BED, which gives the gene, the codon, and the
        cancerhotspots.org v2 q-value for that codon -- a significance
        value, NOT a mutation frequency. 1.47e-85 is a very strong hotspot
        call; 0.02 is a marginal one.
  local UMCCR's gene_panels membership table, if a checkout is on this
        machine: CancerMine, NCG, CPSR, TSO500 and PMCC, plus several
        catalogues outside the criteria list.

The local table is a snapshot of somebody else's processing run and goes
stale: it reports DLL3 as not OncoKB-annotated when the live list says
ONCOGENE. So where the two overlap the live answer wins and the
disagreement is printed, because a stale "absent" is the one wrong answer
here that looks exactly like a right one.

    python3 resource_hits.py TP53
    python3 resource_hits.py TP53 --json
    python3 resource_hits.py TP53 --offline      # local table only
    python3 resource_hits.py TP53 --dir ~/src/gene_panels

Exit codes: 0 answered something, 3 nothing could be read at all.
"""
import argparse
import csv
import json
import os
import subprocess
import sys
import tempfile
import time

ONCOKB_URL = "https://www.oncokb.org/api/v1/utils/cancerGeneList.txt"
CACAO_URL = ("https://raw.githubusercontent.com/sigven/cacao/master/"
             "data/cacao.grch38.bed")
CACHE_TTL = 24 * 3600

# OncoKB list column -> resource id in references/sources.md.
ONCOKB_COLUMNS = {
    "OncoKB Annotated": "oncokb",
    "MSK-IMPACT": "mskcc_impact",
    "MSK-HEME": "mskcc_heme",
    "FOUNDATION ONE": "foundation_one",
    "FOUNDATION ONE HEME": "foundation_heme",
}
# The CGC column gives membership but not the tier, so it can settle an
# absence outright and can only narrow a presence. Saying which is the whole
# point: "in the Census, tier unknown" is a usable answer and "listed" is not.
ONCOKB_CGC_COLUMN = "COSMIC CGC (v99)"

# The Census itself is login-walled, so the mirrors above can say a gene is in
# CGC but not which tier. A reviewer with a COSMIC account can settle it:
#   python3 ../cosmic-database/scripts/download_cosmic.py <email> \
#       --data-type gene_census -o ~/.cache/cosmic/cancer_gene_census.csv
# Drop the CSV here (or pass --census) and the tier resolves properly. It is
# licensed to the account that downloaded it, so it is cached outside the
# repository and never committed.
CENSUS_DEFAULT = os.path.expanduser("~/.cache/cosmic/cancer_gene_census.csv")

# The UMCCR table's data_source values, mapped onto the same resource ids.
SOURCE_TO_RESOURCE = {
    "cancermine": "cancermine",
    "ncg": "ncg",
    "oncokb": "oncokb",
    "cpsr": "cpsr",
    "tso500": "illumina_ts500",
    "pmcc_fcc": "pmcc_ccp",
}
# The curated resources: id, tier, display label, link-out, and
# whether the resource publishes a per-gene list anybody can fetch.
#
# references/vocabulary.json is the single declaration. It used to live here
# as four parallel literals (labels, order, URLs, the no-public-list set) with
# a fifth copy in check_evidence.py and a sixth in app.js, and they drifted:
# six of the labels differed between this file and the app, including
# `pmcc_ccp`, where the app asserted "Peter Mac CCP" -- the exact identity
# references/sources.md warns is unproven. One file, loaded by everything.
#
# Order is the file's order and it is meaningful: qualifying resources first,
# then the quorum, matching the tables in references/sources.md.
VOCABULARY = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                          "..", "references", "vocabulary.json")
with open(VOCABULARY, encoding="utf-8") as _fh:
    RESOURCES = json.load(_fh)["resources"]

ORDER = [r["id"] for r in RESOURCES]
LABELS = {r["id"]: r["label"] for r in RESOURCES}
URLS = {r["id"]: r["url"] for r in RESOURCES}


def _tier(name):
    return [r["id"] for r in RESOURCES if r["tier"] == name]


QUALIFYING = _tier("qualifying")
SUPPORTING = _tier("supporting")
# Read and linked, never counted towards the verdict. Printed in its own
# section so that a tier added to the vocabulary cannot drop out of the
# human-readable output while still appearing in --json, which is what
# happened when `annotation` arrived.
ANNOTATION = _tier("annotation")
UNTIERED = [r["id"] for r in RESOURCES
            if r["id"] not in QUALIFYING + SUPPORTING + ANNOTATION]
# No public per-gene list under a stable URL. Always unchecked from here.
NO_PUBLIC_LIST = [r["id"] for r in RESOURCES if not r["public_list"]]
# In the UMCCR table but outside the criteria list -- the catalogues a driver
# claim is usually tested against, worth printing even though they do not
# count towards anything.

EXTRA_LABELS = {
    "civic": "CIViC", "intogen": "IntOGen", "icgc": "ICGC", "tcga": "TCGA",
    "hmf": "Hartwig", "oncovar": "OncoVar", "sinkala": "Sinkala pan-cancer",
    "bushmanlab": "Bushman Lab allOnco", "oncoenrichr": "oncoEnrichR",
}

REL = os.path.join("somatic_panel", "1_panel_sources", "panel_source_data.tsv")
# The germline panel keeps its own source table, and the Peter Mac list lives
# mostly there: 86 genes, against 73 on the somatic side. Reading only the
# somatic table reported MLH3 and MSH3 as absent from a test that carries
# both -- a false absence, which is the costliest kind of wrong answer here.
REL_GERMLINE = os.path.join("germline_panel", "1_panel_sources",
                            "panel_source_data.tsv")
# CancerMine's own collated table, upstream of UMCCR's filtering, so the
# criteria threshold can be applied here rather than inherited.
REL_CANCERMINE = os.path.join("somatic_panel", "1_panel_sources",
                              "sources_dynamic", "cancermine", "data",
                              "cancermine_collated.tsv")
# "At least 2 publications with at least 3 citations." CancerMine's collated
# rows are (gene, role, cancer type) with a citation count each, so the rule
# is read as: at least 2 such rows reaching 3 citations.
CANCERMINE_MIN_ROWS = 2
CANCERMINE_MIN_CITATIONS = 3
# NCG's own annotation file, which marks its KNOWN cancer genes with a
# "Canonical Cancer Driver" row. Everything else in it is a candidate
# nominated by a screen, and the criterion asks for known genes: TP53 has
# three such rows, IGLL5 and KANSL1 have none.
REL_NCG = os.path.join("somatic_panel", "1_panel_sources", "sources_dynamic",
                       "ncg", "data",
                       "NCG_cancerdrivers_annotation_supporting_evidence.tsv")
NCG_KNOWN = "Canonical Cancer Driver"
# A second Census mirror, exported from ICGC. It disagrees with OncoKB's
# CGC v99 column -- EED is in this set and not in that column -- so neither
# alone can settle a Census absence, and a disagreement is reported as
# unchecked rather than resolved by picking a favourite.
REL_ICGC = os.path.join("somatic_panel", "1_panel_sources", "sources_static",
                        "icgc", "prepared.tsv")


# ---------------------------------------------------------------- fetching
def cache_path(name):
    d = os.path.join(tempfile.gettempdir(), "gene-evidence-resources")
    os.makedirs(d, exist_ok=True)
    return os.path.join(d, name)


def fetch(url, name):
    """Download with curl, cached for a day. None if it could not be read.

    curl rather than urllib on purpose: urllib fails with
    SSLCertVerificationError behind this environment's TLS interception.
    """
    p = cache_path(name)
    if os.path.isfile(p) and time.time() - os.path.getmtime(p) < CACHE_TTL:
        return p
    tmp = p + ".part"
    try:
        r = subprocess.run(["curl", "-sSL", "--max-time", "60", "-o", tmp, url],
                           capture_output=True, timeout=90)
    except (OSError, subprocess.TimeoutExpired):
        return None
    if r.returncode != 0 or not os.path.isfile(tmp) or os.path.getsize(tmp) == 0:
        if os.path.isfile(tmp):
            os.remove(tmp)
        return None
    os.replace(tmp, p)
    return p


def oncokb_row(gene):
    """One gene's row from the live OncoKB list, or None."""
    p = fetch(ONCOKB_URL, "oncokb_cancerGeneList.txt")
    if not p:
        return None
    with open(p, newline="", encoding="utf-8") as fh:
        for row in csv.DictReader(fh, delimiter="\t"):
            if (row.get("Hugo Symbol") or "").upper() == gene:
                return row
            aliases = {a.strip().upper()
                       for a in (row.get("Gene Aliases") or "").split(",")
                       if a.strip()}
            if gene in aliases:
                row["_matched_alias"] = row["Hugo Symbol"]
                return row
    return {}          # read the list, gene is not in it


def cacao_hits(gene):
    """CACAO entries for a gene, grouped by source. None if unreadable.

    CACAO is built from cancerhotspots, ClinVar and CIViC, and the criterion
    names all three. The BED mixes four name formats and only 1,023 of its
    27,551 lines are the `hotspot:` kind -- matching that prefix alone, as
    this script first did, ignored 96% of the file and reported every
    predisposition gene as absent. HOXB13 is in there as
    `clinvar_path:HOXB13:p.G84` and was being missed.

        hotspot:<GENE>|<CODON>|<Q-VALUE>      cancerhotspots.org v2
        clinvar_path:<GENE>:p.<CODON>         ClinVar pathogenic
        civic:EID<n>:<GENE>:p.<CODON>         CIViC evidence item
        <GENE>:<description>                  a handful of promoter entries
    """
    p = fetch(CACAO_URL, "cacao.grch38.bed")
    if not p:
        return None
    out = {"hotspot": [], "clinvar_path": [], "civic": [], "other": []}
    with open(p, encoding="utf-8") as fh:
        for line in fh:
            parts = line.rstrip("\n").split("\t")
            if len(parts) < 4:
                continue
            name = parts[3]
            if name.startswith("hotspot:"):
                bits = name[len("hotspot:"):].split("|")
                if bits and bits[0].upper() == gene:
                    out["hotspot"].append((bits[1] if len(bits) > 1 else "?",
                                           bits[2] if len(bits) > 2 else "?"))
            elif name.startswith("clinvar_path:"):
                bits = name.split(":")
                if len(bits) > 1 and bits[1].upper() == gene:
                    out["clinvar_path"].append(bits[2] if len(bits) > 2 else "?")
            elif name.startswith("civic:"):
                bits = name.split(":")
                if len(bits) > 2 and bits[2].upper() == gene:
                    out["civic"].append(bits[3] if len(bits) > 3 else "?")
            else:
                bits = name.split(":")
                if bits and bits[0].upper() == gene:
                    out["other"].append(bits[1] if len(bits) > 1 else "?")
    return out


def cacao_detail(hits):
    """(status, detail) from the grouped CACAO entries."""
    n = {k: len(v) for k, v in hits.items()}
    if not sum(n.values()):
        return "absent", "no entry in cacao.grch38.bed (all four entry kinds)"
    bits = []
    if n["hotspot"]:
        bits.append("cancerhotspots v2: "
                    + "; ".join("codon %s q=%s" % c for c in hits["hotspot"][:4])
                    + ("" if n["hotspot"] <= 4 else
                       " (+%d more)" % (n["hotspot"] - 4)))
    if n["clinvar_path"]:
        bits.append("ClinVar pathogenic: %d locus/loci (%s%s)"
                    % (n["clinvar_path"], ", ".join(hits["clinvar_path"][:4]),
                       "" if n["clinvar_path"] <= 4 else ", ..."))
    if n["civic"]:
        bits.append("CIViC: %d evidence locus/loci (%s%s)"
                    % (n["civic"], ", ".join(hits["civic"][:4]),
                       "" if n["civic"] <= 4 else ", ..."))
    if n["other"]:
        bits.append("other: " + ", ".join(hits["other"][:3]))
    return "listed", "; ".join(bits)


# ------------------------------------------------------------- local table
def find_table(explicit=None):
    if explicit:
        d = os.path.expanduser(explicit)
        p = d if d.endswith(".tsv") else os.path.join(d, REL)
        return p if os.path.isfile(p) else None
    here = os.path.abspath(os.path.dirname(__file__))
    roots, d = [], here
    while True:
        roots.append(d)
        parent = os.path.dirname(d)
        if parent == d:
            break
        d = parent
    for r in roots:
        for name in ("gene_panels", "umccr_gene_panels"):
            p = os.path.join(r, name, REL)
            if os.path.isfile(p):
                return p
    return None


def local_sources(path, gene):
    """data_source -> {...} for one gene, across both panel source tables.

    The germline table carries no role columns, so a hit there records the
    source without a role rather than silently claiming neither.
    """
    out = {}
    paths = [path]
    root = path
    for _ in range(3):
        root = os.path.dirname(root)
    g = os.path.join(root, REL_GERMLINE)
    if os.path.isfile(g):
        paths.append(g)
    for pth in paths:
        _read_source_table(pth, gene, out, germline=pth.endswith(REL_GERMLINE))
    return out


def _read_source_table(path, gene, out, germline=False):
    with open(path, newline="", encoding="utf-8") as fh:
        for row in csv.DictReader(fh, delimiter="\t"):
            symbols = {(row.get(c) or "").upper()
                       for c in ("ensembl_gene_symbol", "hgnc_symbol",
                                 "refseq_gene_symbol")}
            if gene not in symbols:
                continue
            src = row.get("data_source")
            if not src:
                continue
            rec = out.setdefault(src, {"oncogene": False, "tsgene": False,
                                       "germline": False})
            if germline:
                rec["germline"] = True
                continue
            for role in ("oncogene", "tsgene"):
                if (row.get(role) or "").upper() in ("TRUE", "T", "1"):
                    rec[role] = True


def cancermine_rows(table_path, gene):
    """Raw CancerMine rows for a gene: [(role, cancer, citations)], or None.

    Read upstream of UMCCR's own filtering on purpose. Their threshold is
    citation-based and stricter than the criteria rule, so inheriting their
    membership answers a different question from the one being asked.
    """
    if not table_path:
        return None
    # table_path is <root>/somatic_panel/1_panel_sources/panel_source_data.tsv
    root = table_path
    for _ in range(3):
        root = os.path.dirname(root)
    p = os.path.join(root, REL_CANCERMINE)
    if not os.path.isfile(p):
        return None
    out = []
    with open(p, newline="", encoding="utf-8") as fh:
        for row in csv.DictReader(fh, delimiter="\t"):
            if (row.get("gene_normalized") or "").upper() != gene:
                continue
            try:
                n = int(float(row.get("citation_count") or 0))
            except ValueError:
                n = 0
            out.append((row.get("role") or "?",
                        row.get("cancer_normalized") or "?", n))
    return out


def census_tier(path, gene):
    """(tier, detail) from a downloaded Cancer Gene Census CSV, else None.

    Returns tier None when the gene is simply not in the Census -- that is a
    real absence from the authoritative source, not a failure to look.
    """
    if not path or not os.path.isfile(path):
        return None
    try:
        with open(path, encoding="utf-8-sig", newline="") as fh:
            for row in csv.DictReader(fh):
                sym = (row.get("Gene Symbol") or row.get("GENE_SYMBOL") or "")
                if sym.strip().upper() != gene:
                    continue
                tier = (row.get("Tier") or row.get("TIER") or "").strip()
                role = (row.get("Role in Cancer")
                        or row.get("ROLE_IN_CANCER") or "").strip()
                som = (row.get("Tumour Types(Somatic)") or "").strip()
                germ = (row.get("Tumour Types(Germline)") or "").strip()
                bits = []
                if role:
                    bits.append("role: %s" % role)
                if som:
                    bits.append("somatic: %s" % som)
                if germ:
                    bits.append("germline: %s" % germ)
                return (tier or None,
                        "Cancer Gene Census tier %s%s"
                        % (tier or "?", ("; " + "; ".join(bits)) if bits else ""))
            return (None, "not in the Cancer Gene Census")
    except (OSError, csv.Error, UnicodeDecodeError):
        return None


def icgc_census(table_path, gene):
    """True/False if the ICGC Census export can be read, else None."""
    if not table_path:
        return None
    root = table_path
    for _ in range(3):
        root = os.path.dirname(root)
    p = os.path.join(root, REL_ICGC)
    if not os.path.isfile(p):
        return None
    with open(p, encoding="utf-8") as fh:
        for line in fh:
            if gene in [c.strip().upper() for c in line.split("\t")]:
                return True
    return False


def ncg_verdict(table_path, gene):
    """(status, detail) under NCG's known-versus-candidate split, or None."""
    if not table_path:
        return None
    root = table_path
    for _ in range(3):
        root = os.path.dirname(root)
    p = os.path.join(root, REL_NCG)
    if not os.path.isfile(p):
        return None
    rows, known = 0, 0
    with open(p, newline="", encoding="utf-8") as fh:
        for row in csv.DictReader(fh, delimiter="\t"):
            if (row.get("symbol") or "").upper() != gene:
                continue
            rows += 1
            if NCG_KNOWN in (row.get("type") or ""):
                known += 1
    if not rows:
        return "absent", "not in NCG"
    if known:
        return "listed", ("NCG known cancer gene: %d %s row(s) across %d "
                          "supporting entries" % (known, NCG_KNOWN, rows))
    return "absent", ("in NCG as a CANDIDATE only -- %d supporting screen(s), "
                      "no %s row, and the criterion asks for known cancer "
                      "genes" % (rows, NCG_KNOWN))


def cancermine_verdict(rows):
    """(status, detail) under the criteria threshold."""
    # "Driver" is CancerMine's third role and is not an oncogene/TSG call;
    # UMCCR drops it and so do we, for the same reason.
    scored = [r for r in rows if r[0] != "Driver"]
    strong = [r for r in scored if r[2] >= CANCERMINE_MIN_CITATIONS]
    roles = sorted({r[0] for r in strong}) or sorted({r[0] for r in scored})
    best = max([r[2] for r in scored], default=0)
    rule = ("rule: >=%d entries at >=%d citations"
            % (CANCERMINE_MIN_ROWS, CANCERMINE_MIN_CITATIONS))
    if len(strong) >= CANCERMINE_MIN_ROWS:
        return "listed", ("%s; %d of %d entries reach the threshold, best %d "
                          "citations (%s)"
                          % ("/".join(roles), len(strong), len(scored), best, rule))
    if not scored:
        return "absent", "no non-Driver entry in CancerMine (%s)" % rule
    return "absent", ("in CancerMine but BELOW the threshold: %d entries, "
                      "best %d citation(s), %d reaching %d (%s)"
                      % (len(scored), best, len(strong),
                         CANCERMINE_MIN_CITATIONS, rule))


def role_label(detail):
    """ONCO / TSG / ONCO+TSG from whatever the resource said, else "".

    The resources spell the same two roles a dozen different ways --
    CancerMine's "Oncogene/Tumor_Suppressor", OncoKB's "Gene Type:
    ONCOGENE_AND_TSG", the Census's "role: TSG, fusion", the UMCCR table's
    "tumour suppressor" -- so this normalises rather than each reader guessing.
    Returns "" when the resource carries the gene without assigning a role,
    which is most of the clinical panels: they ship a gene list, not a call.
    """
    t = (detail or "").lower()
    if "no role assigned" in t:
        return ""
    onco = "oncogene" in t
    tsg = any(k in t for k in ("tumor_suppressor", "tumour suppressor",
                               "tumor suppressor", "tsg"))
    if onco and tsg:
        return "ONCO/TSG"
    return "ONCO" if onco else ("TSG" if tsg else "")


def role_text(rec):
    roles = [r for r in ("oncogene", "tsgene") if rec.get(r)]
    text = " / ".join({"oncogene": "oncogene",
                       "tsgene": "tumour suppressor"}[r] for r in roles) \
        if roles else "listed, no role assigned"
    if rec.get("germline"):
        text += " (on the germline panel's source list)"
    return text


# -------------------------------------------------------------- assembling
def _from_oncokb(gene, use_network, res, warn):
    """OncoKB's cancer gene list: six resources from one authoritative file.

    First because it is the most authoritative of the three readable places
    and because the local table's rows are checked against what it says.
    """
    ok = oncokb_row(gene) if use_network else None
    if ok is None and use_network:
        warn.append("OncoKB list could not be fetched; six resources fall "
                    "back to the local table or stay unchecked")
    if ok is not None:
        if ok:
            if ok.get("_matched_alias"):
                warn.append("matched OncoKB under %s, an alias"
                            % ok["_matched_alias"])
            gtype = ok.get("Gene Type") or ""
            for col, rid in ONCOKB_COLUMNS.items():
                yes = (ok.get(col) or "").strip().lower() == "yes"
                detail = ""
                if yes:
                    detail = ("Gene Type: %s" % gtype) if rid == "oncokb" \
                        else "on the panel's gene list (via OncoKB list)"
                res[rid] = ("listed" if yes else "absent", detail, "oncokb-live")
            cgc = (ok.get(ONCOKB_CGC_COLUMN) or "").strip().lower() == "yes"
            if cgc:
                # Membership without the tier: narrow it, never assert it.
                for rid in ("cgc_tier1", "cgc_tier2"):
                    res[rid] = ("unchecked",
                                "in COSMIC CGC v99 per the OncoKB mirror, but "
                                "the tier is not given there -- open the "
                                "Census entry to split tier 1 from tier 2",
                                "oncokb-live")
            else:
                for rid in ("cgc_tier1", "cgc_tier2"):
                    res[rid] = ("absent", "not in COSMIC CGC v99 per the "
                                "OncoKB mirror", "oncokb-live")
        else:
            for rid in list(ONCOKB_COLUMNS.values()) + ["cgc_tier1", "cgc_tier2"]:
                res[rid] = ("absent", "not in the OncoKB cancer gene list",
                            "oncokb-live")


def _from_cacao(gene, use_network, res, warn):
    """CACAO's hotspot BED: the gene, the codon and its q-value."""
    cac = cacao_hits(gene) if use_network else None
    if cac is None and use_network:
        warn.append("CACAO BED could not be fetched; cacao stays unchecked")
    elif cac is not None:
        status, detail = cacao_detail(cac)
        res["cacao"] = (status, detail, "cacao-live")


def _from_local_table(gene, table, res, warn, extra):
    """UMCCR's gene_panels membership table, if a checkout is on this machine.

    Runs after _from_oncokb on purpose: a row here is a snapshot of somebody
    else's processing run, so where the two overlap the live answer wins and
    the disagreement becomes a warning. Fills `extra` with the catalogues
    outside the criteria list.
    """
    local = local_sources(table, gene)
    # update(), not rebind: `extra` belongs to the caller.
    extra.update({s: role_text(r) for s, r in local.items()
                  if s in EXTRA_LABELS})
    for src, rec in local.items():
        rid = SOURCE_TO_RESOURCE.get(src)
        if not rid:
            continue
        if rid in res and res[rid][2] == "oncokb-live":
            if res[rid][0] == "absent":
                warn.append("%s: local table says listed, live OncoKB says "
                            "not -- the live answer is used" % rid)
            continue
        res[rid] = ("listed", role_text(rec), "umccr-table")
    for rid in ("cancermine", "ncg", "cpsr", "illumina_ts500", "pmcc_ccp"):
        if rid not in res:
            res[rid] = ("absent", "not in the membership table",
                        "umccr-table")
    # CancerMine carries a threshold, so membership is not the answer.
    cm = cancermine_rows(table, gene)
    if cm is not None:
        status, detail = cancermine_verdict(cm)
        if res.get("cancermine", ("",))[0] == "listed" and status == "absent":
            warn.append("cancermine: the gene IS in CancerMine but does "
                        "not meet the >=%d-entries-at->=%d-citations rule, "
                        "so it is recorded absent -- membership and the "
                        "criterion are different questions"
                        % (CANCERMINE_MIN_ROWS, CANCERMINE_MIN_CITATIONS))
        res["cancermine"] = (status, detail, "cancermine-raw")
    # NCG likewise: known cancer gene, not merely present.
    icgc = icgc_census(table, gene)
    if icgc is not None:
        for rid in ("cgc_tier1", "cgc_tier2"):
            st, detail, src = res.get(rid, ("unchecked", "", "none"))
            if src != "oncokb-live":
                continue
            if st == "absent" and icgc:
                res[rid] = ("unchecked",
                            "the two Census mirrors disagree: absent from "
                            "the OncoKB CGC v99 column, present in the "
                            "ICGC Census export -- neither settles it, so "
                            "open the Census entry", "mirrors-disagree")
                warn.append("%s: Census mirrors disagree (OncoKB says no, "
                            "ICGC export says yes) -- recorded unchecked"
                            % rid)
            elif st == "unchecked" and icgc:
                res[rid] = (st, detail + " Confirmed present in the ICGC "
                            "Census export too.", src)
    ncg = ncg_verdict(table, gene)
    if ncg is not None:
        if res.get("ncg", ("",))[0] == "listed" and ncg[0] == "absent":
            warn.append("ncg: the gene is in NCG but only as a CANDIDATE, "
                        "so it is recorded absent -- the criterion asks "
                        "for known cancer genes")
        res["ncg"] = (ncg[0], ncg[1], "ncg-raw")
    # The local table does carry an OncoKB column, but it is a snapshot,
    # so a row from it is left as it stands rather than being overwritten
    # here. Only a gene no source mentioned at all needs a placeholder.
    if "oncokb" not in res:
        res["oncokb"] = ("unchecked", "", "none")
    # The staleness that prompted the live fetch in the first place.
    if ("oncokb" in res and res["oncokb"][2] == "oncokb-live"
            and res["oncokb"][0] == "listed" and "oncokb" not in local):
        warn.append("oncokb: the local UMCCR table does not carry this "
                    "gene but the live list does -- the table is a "
                    "snapshot and goes stale")


def _from_census(gene, census, res, warn):
    """A downloaded COSMIC Census export, which outranks both mirrors.

    Last because it is the thing the other two mirror: a tier read here
    replaces a tier inferred anywhere else.
    """
    cen = census_tier(census or CENSUS_DEFAULT, gene)
    if cen is not None:
        tier, detail = cen
        for rid, want in (("cgc_tier1", "1"), ("cgc_tier2", "2")):
            if tier == want:
                res[rid] = ("listed", detail, "census-csv")
            elif tier is None:
                res[rid] = ("absent", detail, "census-csv")
            else:
                # In the Census, but on the other tier. Say which, so the row
                # does not read as "the Census has never heard of this gene".
                res[rid] = ("absent",
                            "in the Cancer Gene Census, but tier %s" % tier,
                            "census-csv")


def collect(gene, use_network, table, census=None):
    """resource id -> (status, detail, source-of-answer). Plus warnings.

    Four readable places, merged in the ascending order of authority the
    module docstring describes. Each step is its own function and each may
    overwrite what an earlier one wrote; the order of these four calls is the
    policy, and it used to be 130 lines of straight-line code at up to five
    levels of indentation with that order implicit in the layout.
    """
    res, warn, extra = {}, [], {}

    _from_oncokb(gene, use_network, res, warn)
    _from_cacao(gene, use_network, res, warn)
    if table:
        _from_local_table(gene, table, res, warn, extra)
    _from_census(gene, census, res, warn)

    for rid in NO_PUBLIC_LIST:
        res.setdefault(rid, ("unchecked", "no public per-gene list under a "
                             "stable URL", "none"))
    for rid in ORDER:
        res.setdefault(rid, ("unchecked", "", "none"))
    return res, warn, extra


def main():
    ap = argparse.ArgumentParser(
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("gene", help="HGNC symbol, as the panels spell it")
    ap.add_argument("--dir", help="gene_panels checkout, or the TSV itself")
    ap.add_argument("--census", metavar="CSV",
                    help="Cancer Gene Census CSV from cosmic-database; "
                         "resolves cgc_tier1/cgc_tier2 properly. Default: "
                         + CENSUS_DEFAULT)
    ap.add_argument("--offline", action="store_true",
                    help="skip the live fetches; local table only")
    ap.add_argument("--json", action="store_true", dest="as_json",
                    help="emit resources rows ready for the evidence file")
    args = ap.parse_args()

    gene = args.gene.upper()
    table = find_table(args.dir)
    res, warn, extra = collect(gene, not args.offline, table, args.census)

    if not table:
        warn.append("no gene_panels checkout found; CancerMine, NCG, CPSR, "
                    "TSO500 and PMCC are unchecked")
    if all(v[0] == "unchecked" for v in res.values()):
        for w in warn:
            sys.stderr.write("  ! %s\n" % w)
        sys.stderr.write("nothing could be read; see references/sources.md\n")
        return 3

    today = time.strftime("%Y-%m-%d")
    if args.as_json:
        rows = [{"resource": rid,
                 "status": res[rid][0],
                 # Only a resource that carries the gene can assign it a role.
                 "role": role_label(res[rid][1]) if res[rid][0] == "listed" else "",
                 "detail": res[rid][1],
                 "url": URLS.get(rid, ""),
                 "checked_on": today if res[rid][0] != "unchecked" else ""}
                for rid in ORDER]
        json.dump({"gene": gene, "warnings": warn, "resources": rows},
                  sys.stdout, indent=2)
        sys.stdout.write("\n")
        return 0

    mark = {"listed": "yes", "absent": "no ", "unchecked": "?  "}
    print("%s   checked %s" % (gene, today))
    print("\nQualifying on its own")
    for rid in QUALIFYING:
        st, detail, _ = res[rid]
        role = role_label(detail) if st == "listed" else ""
        print("  [%s] %-36s %-9s %s"
              % (mark[st], LABELS[rid], role, detail))
    print("\nQuorum of two or more")
    for rid in SUPPORTING:
        st, detail, _ = res[rid]
        role = role_label(detail) if st == "listed" else ""
        print("  [%s] %-36s %-9s %s"
              % (mark[st], LABELS[rid], role, detail))
    for heading, group in (("Annotation only (never counts towards the verdict)",
                            ANNOTATION),
                           ("Outside every known tier -- check the vocabulary",
                            UNTIERED)):
        if not group:
            continue
        print("\n" + heading)
        for rid in group:
            st, detail, _ = res[rid]
            role = role_label(detail) if st == "listed" else ""
            print("  [%s] %-36s %-9s %s"
                  % (mark[st], LABELS[rid], role, detail))
    if extra:
        print("\nOther catalogues (UMCCR table, outside the criteria list)")
        for src, text in extra.items():
            print("  [yes] %-36s %s" % (EXTRA_LABELS[src], text))
    if warn:
        print("\nWarnings")
        for w in warn:
            print("  ! %s" % w)
    print("\nCite the resource itself, not this script, and record checked_on.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
