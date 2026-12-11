# <GENE> — evidence as a cancer driver

<One paragraph in plain language: what the gene is, which curated sources
carry it, and what the literature says should be reported about it. Name the
single most important caveat here rather than burying it below.>

**Verdict:** `established` · **Reviewed:** YYYY-MM-DD

## Resource coverage

<The table and nothing else — no paragraph introducing it and no reading of
what the pattern means. Quote each resource; do not interpret it. Run
`scripts/resource_hits.py <GENE> --json` and paste what it gives you: one row
per resource, in its order, with the role where the resource makes a call.
Whatever the coverage implies goes in the summary, not here.>

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 7 of 31 entries reach the threshold, best 31 citations |
| NCG (known) | absent | | not in NCG |
| CGC tier 1 | listed | TSG | Cancer Gene Census tier 1; role: TSG; somatic: colorectal, breast |
| CACAO | unchecked | | |
| OncoKB annotated | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | | on the panel's gene list (via OncoKB list) |
| … one row per resource, all sixteen … | | | |

## Gene class by cancer type

### Adult solid tumours — TSG (+ germline), high confidence

<Why this class, with citations. One short paragraph.>

### Haematological — …

### Paediatric — …

<All three sections are always present, in this order. If a group was not
reviewed, say so in one sentence and set `assessed: false` with no class —
never carry the adult call across to fill the gap.>

## Events

One subsection per event under review. The heading carries the direction so
the file can be skimmed.

### hotspot — supporting (high)

Groups: adult_solid, paediatric

<Never name a panel, a vendor or an hmftools column here or anywhere else in
the file. Write about the event and the class, not about who reports it.>

**Supporting**

- <Claim in one line.> ([PMID:00000000](https://pubmed.ncbi.nlm.nih.gov/00000000/))

**Refuting**

- <None found. Say what was searched.>

### amplification — refuting (moderate)

Groups: haematological

**Supporting**

- <none>

**Refuting**

- <What argues against it.> ([PMID:00000000](https://pubmed.ncbi.nlm.nih.gov/00000000/))

## Aliases searched

<One row per symbol in `aliases`, plus the HGNC symbol itself. An alias that
returned nothing, or returned another gene or another organism, is a result
worth recording — it stops the next reader repeating the search.>

| Symbol | Returned |
| --- | --- |
| <GENE> | Primary symbol; most usable evidence came from here. |
| <ALIAS> | Off target. Returns <what> and was discarded. |

## Sources

Resolved through PubMed on YYYY-MM-DD. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | <Title.> *Journal* | 2018 | [PMID:00000000](https://pubmed.ncbi.nlm.nih.gov/00000000/) · [doi](https://doi.org/10.0000/placeholder) |
| 2 | COSMIC Cancer Gene Census — <GENE> | — | [cancer.sanger.ac.uk](https://cancer.sanger.ac.uk/census) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "<GENE>",
  "hgnc_id": "",
  "aliases": [],
  "aliases_source": "",
  "generated": "YYYY-MM-DD",
  "verdict": "established",
  "summary": "One or two sentences. This is the first thing the evidence tab shows.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": ["tsg", "germline"],
      "confidence": "high",
      "assessed": true,
      "entities": [],
      "note": "Why this class, in one sentence."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "Say why it was not reviewed, or delete this stub and fill it in."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "Say why it was not reviewed, or delete this stub and fill it in."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": ["adult_solid"],
      "direction": "supporting",
      "confidence": "high",
      "supporting": ["PMID:00000000"],
      "refuting": [],
      "note": "What the evidence shows, and what undercuts it. Three sentences at most."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 7 of 31 entries reach the threshold, best 31 citations",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "YYYY-MM-DD"
    },
    { "resource": "ncg", "status": "absent", "role": "", "detail": "", "url": "http://network-cancer-genes.org/", "checked_on": "YYYY-MM-DD" },
    { "resource": "cgc_tier1", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "cacao", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "cpsr", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "cgc_tier2", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "az300", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "familial_cancer", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "oncokb", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "mskcc_impact", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "mskcc_heme", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "pmcc_ccp", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "illumina_ts500", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "tempus", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "foundation_one", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" },
    { "resource": "foundation_heme", "status": "unchecked", "role": "", "detail": "", "url": "", "checked_on": "" }
  ],
  "sources": [
    {
      "id": "PMID:00000000",
      "type": "publication",
      "title": "Exactly as the API returned it.",
      "journal": "",
      "year": 2018,
      "pmid": "00000000",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/00000000/",
      "verified": "not-verified",
      "verified_on": "YYYY-MM-DD"
    }
  ]
}
```

<!--
The placeholders above are deliberately invalid: `verified: "not-verified"`
makes check_evidence.py fail, so a half-filled template cannot be mistaken for
a finished review. Fill `resources` from
`scripts/resource_hits.py <GENE> --json`, unedited.

The section order above is normative and check_evidence.py enforces it; see
`references/format.md`. Nothing in this template may name a panel, a vendor or
an hmftools column -- the checker rejects that too, so a file copied from here
must stay clean.
-->
