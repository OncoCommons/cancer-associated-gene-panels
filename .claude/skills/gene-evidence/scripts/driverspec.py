#!/usr/bin/env python3
"""What Driverspec says about a gene, and the link-outs to prove it.

Driverspec (driverspec.org, Karolinska Institutet) specifies cancer driver
alterations on the genome and gives each one a relevance class that cites its
published source. It is the only resource this skill uses that addresses
single alterations rather than whole genes, so it is what makes a per-mutation
link-out possible at all.

Two things to hold on to while using it:

  It is derivative. Driverspec builds on CIViC, ClinVar, cancerhotspots, 3D
  Hotspots, the GDC and PubMed, several of which this skill already counts
  separately. So it is an ANNOTATION source here, not a verdict source: it
  does not count toward the qualifying/supporting quorum, because a gene would
  otherwise be voted for twice by the same underlying curation.

  It is pre-release. The site says so itself: "not reviewed and not for
  clinical or production use". Cite it for what it is, record the release, and
  never let it outrank a peer-reviewed cohort.

    python3 driverspec.py TP53
    python3 driverspec.py TP53 --json
    python3 driverspec.py MYCN --items          # every alteration, with links
"""
import argparse
import json
import os
import subprocess
import sys
import tempfile
import time

SITE = "https://driverspec.org/"
INDEX_URL = SITE + "data/index.json"
CLASSES_URL = SITE + "data/gene_classes.json"
DISEASES_URL = SITE + "data/diagnoses.json"
CACHE_TTL = 24 * 3600

# Driverspec's own `kinds`, as they appear in data/index.json, against the
# event vocabulary this skill reports on. Driverspec does not split a coding
# variant into hotspot/missense/truncating -- that distinction lives in the
# individual items -- so `variant` maps to the three of them together and the
# item list is what narrows it.
KIND_TO_EVENTS = {
    "variant": ["hotspot", "missense", "truncating"],
    "amp":     ["amplification"],
    "loss":    ["deletion"],
    "fusion":  ["disruption"],
    "partner": ["disruption"],
}

# Its relevance classes against this skill's gene classes. Most of them are
# clinical relevance rather than mode of action, and say nothing about
# ONCO/TSG -- only these three cross over.
CLASS_TO_CLASS = {
    "oncogenic":       None,          # a driver call, but not ONCO vs TSG
    "predisposition":  "germline",
    "pharmacogenomic": "pgx",
}

# Driverspec splits tumours into solid and haematological and has no
# paediatric axis at all. Saying so matters: a reviewer who reads `solid` as
# covering childhood solid tumours would be inventing a claim the resource
# never made.
SCOPE_TO_GROUPS = {
    "solid":               ["adult_solid"],
    "haematological":      ["haematological"],
    "both":                ["adult_solid", "haematological"],
    "not_tumour_specific": [],
}


def cache_path(name):
    d = os.path.join(tempfile.gettempdir(), "gene-evidence-resources")
    if not os.path.isdir(d):
        os.makedirs(d)
    return os.path.join(d, name)


def fetch(url, name, refresh=False):
    """Download with curl, cached for a day. None if it could not be read.

    curl rather than urllib, to match resource_hits.py: urllib fails with
    SSLCertVerificationError behind this environment's TLS interception.
    """
    p = cache_path(name)
    if not refresh and os.path.isfile(p) and \
            time.time() - os.path.getmtime(p) < CACHE_TTL:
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


def load(url, name, refresh=False):
    p = fetch(url, name, refresh)
    if not p:
        return None
    try:
        with open(p, encoding="utf-8") as fh:
            return json.load(fh)
    except ValueError:
        # A hash route served the SPA shell instead of JSON; a cached shell
        # would poison every later run, so drop it.
        os.remove(p)
        return None


# Item ids carry the alteration kind in a middle segment: TP53.lof.001,
# MYCN.amp.001, ABCB1.excl.001. A plain numeric id (TP53.001) is one specified
# variant, which is the hotspot/missense end of the vocabulary -- which of the
# two it is lives on the item's own page, not in the index, so it is reported
# as `variant` rather than guessed at.
ITEM_SEGMENT_TO_EVENT = {
    "lof":    "truncating",
    "amp":    "amplification",
    "homdel": "deletion",
    "sv":     "disruption",
    "excl":   "excluded",          # a carve-out, not a reportable event
}


def item_event(item_id):
    """The event an item id belongs to, from its own spelling."""
    parts = item_id.split(".")
    if len(parts) > 2:
        return ITEM_SEGMENT_TO_EVENT.get(parts[1], "other")
    return "variant"


def group_items(items):
    """Items bucketed by the event they speak to, each with its link-out."""
    out = {}
    for i in items:
        out.setdefault(item_event(i), []).append(
            {"item_id": i, "url": item_url(i)})
    return out


def gene_url(sym):
    return SITE + "#" + sym


def item_url(item_id):
    return SITE + "#" + item_id


def diagnosis_url(code):
    return SITE + "#/diagnosis/" + code


def lookup(gene, refresh=False, want_classes=True):
    idx = load(INDEX_URL, "driverspec_index.json", refresh)
    if idx is None:
        return {"error": "could not read %s" % INDEX_URL}

    gene = gene.upper()
    hit = None
    matched_on = "symbol"
    for g in idx.get("genes", []):
        if (g.get("symbol") or "").upper() == gene:
            hit = g
            break
    if hit is None:
        # Driverspec carries aliases and previous symbols, so a miss on the
        # symbol is not yet an absence.
        for g in idx.get("genes", []):
            names = [a.upper() for a in (g.get("aliases") or [])] + \
                    [p.upper() for p in (g.get("prev") or [])]
            if gene in names:
                hit = g
                matched_on = "alias"
                break

    out = {
        "resource": "driverspec",
        "gene": gene,
        "release": idx.get("release", ""),
        "site": SITE,
        "status": "listed" if hit else "absent",
        "genes_in_release": len(idx.get("genes", [])),
    }
    if not hit:
        return out

    kinds = hit.get("kinds") or []
    events = []
    for k in kinds:
        for e in KIND_TO_EVENTS.get(k, []):
            if e not in events:
                events.append(e)
    classes = hit.get("classes") or []
    mapped = [CLASS_TO_CLASS[c] for c in classes
              if CLASS_TO_CLASS.get(c)]

    out.update({
        "symbol": hit.get("symbol"),
        "matched_on": matched_on,
        "aliases": hit.get("aliases") or [],
        "prev_symbols": hit.get("prev") or [],
        "scope": hit.get("scope", ""),
        "groups": SCOPE_TO_GROUPS.get(hit.get("scope"), []),
        "kinds": kinds,
        "events": events,
        "classes": classes,
        "gene_classes": sorted(set(mapped)),
        "statements": hit.get("n_st", 0),
        "locus": "chr%s:%s-%s" % (hit.get("chr"), hit.get("start"), hit.get("end")),
        "items": hit.get("items") or [],
        "items_by_event": group_items(hit.get("items") or []),
        "url": gene_url(hit.get("symbol")),
    })

    if want_classes:
        gc = load(CLASSES_URL, "driverspec_gene_classes.json", refresh) or {}
        dx = load(DISEASES_URL, "driverspec_diagnoses.json", refresh) or {}
        # diagnoses.json is {"diagnoses": [{code, name, syn, layer, anc}, ...]}
        labels, layers = {}, {}
        for row in (dx.get("diagnoses") or []) if isinstance(dx, dict) else []:
            labels[row.get("code")] = row.get("name") or row.get("code")
            layers[row.get("code")] = row.get("layer") or ""
        entry = gc.get(hit.get("symbol")) or {}
        per = {}
        for cls, codes in (entry.get("c") or {}).items():
            per[cls] = [{"code": c,
                         "label": labels.get(c, c),
                         "layer": layers.get(c, ""),
                         "url": diagnosis_url(c)} for c in codes]
        out["class_diagnoses"] = per

        # gene_classes.json is the fuller record: index.json's `classes` misses
        # entries it carries. TP53 is the case that found this -- the index
        # omits `predisposition`, so a reviewer trusting it alone would miss
        # Li-Fraumeni, which is the single best-established germline claim in
        # the whole panel set.
        extra = [c for c in per if c != "tier"]
        merged = list(classes)
        for c in extra:
            if c not in merged:
                merged.append(c)
        if merged != classes:
            out["classes_index_only"] = classes
        out["classes"] = merged
        out["gene_classes"] = sorted({CLASS_TO_CLASS[c] for c in merged
                                      if CLASS_TO_CLASS.get(c)})
    return out


def render(d):
    L = []
    A = L.append
    if d.get("error"):
        return "Driverspec: %s\n" % d["error"]
    if d["status"] == "absent":
        A("%s is NOT in Driverspec release %s (%d genes)."
          % (d["gene"], d["release"], d["genes_in_release"]))
        A("Absent is a finding: Driverspec is variant-level and deliberately")
        A("narrower than a driver-gene catalogue. It is not evidence against.")
        A("Browse: %s" % SITE)
        return "\n".join(L) + "\n"

    A("%s in Driverspec release %s" % (d["symbol"], d["release"]))
    if d["matched_on"] == "alias":
        A("  (matched on an alias of %s)" % d["gene"])
    A("  %s" % d["url"])
    A("")
    A("  locus      %s" % d["locus"])
    A("  scope      %s -> groups: %s"
      % (d["scope"], ", ".join(d["groups"]) or "none of ours"))
    A("  kinds      %s" % ", ".join(d["kinds"]))
    A("  -> events  %s" % ", ".join(d["events"]))
    A("  classes    %s" % ", ".join(d["classes"]))
    if d["gene_classes"]:
        A("  -> ours    %s" % ", ".join(d["gene_classes"]))
    A("  statements %d" % d["statements"])
    A("  items      %d alteration(s)" % len(d["items"]))
    A("")
    grouped = d.get("items_by_event") or {}
    if grouped:
        A("  Link-outs by event")
        for ev in sorted(grouped):
            rows = grouped[ev]
            first = rows[0]["url"]
            extra = (" (+%d more)" % (len(rows) - 1)) if len(rows) > 1 else ""
            A("    %-12s %-3d %s%s" % (ev, len(rows), first, extra))
        A("")
    if d["scope"] in ("solid", "both"):
        A("  NOTE: Driverspec has no paediatric axis. \"solid\" is not a")
        A("        paediatric claim; leave the paediatric group to other sources.")
        A("")
    per = d.get("class_diagnoses") or {}
    if per:
        A("  Relevance classes, by diagnosis")
        for cls in sorted(per):
            names = [x["label"] for x in per[cls]][:6]
            more = len(per[cls]) - len(names)
            A("    %-26s %s%s" % (cls, ", ".join(names),
                                  (" (+%d more)" % more) if more > 0 else ""))
        A("")
    return "\n".join(L) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("gene", help="HGNC gene symbol")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--items", action="store_true",
                    help="list every alteration with its link-out")
    ap.add_argument("--refresh", action="store_true", help="bypass the cache")
    args = ap.parse_args()

    d = lookup(args.gene, refresh=args.refresh)
    if args.json:
        if args.items and d.get("items"):
            d["item_links"] = [{"item_id": i, "url": item_url(i)}
                               for i in d["items"]]
        print(json.dumps(d, indent=2))
    else:
        sys.stdout.write(render(d))
        if args.items and d.get("items"):
            print("  Alterations")
            for i in d["items"]:
                print("    %-22s %s" % (i, item_url(i)))
            print()
    if d.get("error"):
        return 1
    return 0 if d.get("status") == "listed" else 2


if __name__ == "__main__":
    sys.exit(main())
