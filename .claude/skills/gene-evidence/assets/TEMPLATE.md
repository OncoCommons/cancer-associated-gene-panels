# <GENE> — evidence as a cancer driver

<One paragraph in plain language: what the gene is, what the panels in this
repository claim about it, and whether the literature holds those claims up.
Name the single most important caveat here rather than burying it below.>

**Verdict:** `established` · **Reviewed:** YYYY-MM-DD · **Panels listing it:** N

## Panel claims

<What `gene_context.py` found, in a sentence, then the table. This is the
agenda the rest of the file works through.>

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v3.0.0, TSO500_AS #v2.3.0 | TSG, germline | hotspot, missense, truncating, disruption, deletion, germline |
| paediatric | ITCC_PEAD | TSG, germline | … |
| haematological | IntOGen haematological | ONCO | hotspot, missense, amplification |

## Gene class by cancer type

### Adult solid tumours — TSG (+ germline), high confidence

<Why this class, with citations. One short paragraph.>

### Haematological — …

### Paediatric — …

<All three sections are always present, in this order. If a group was not
reviewed, say so in one sentence and set `assessed: false` with no class —
never carry the adult call across to fill the gap.>

## Events

One subsection per event the panels flag. The heading carries the direction so
the file can be skimmed.

### hotspot — supporting (high)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- <Claim in one line.> ([PMID:00000000](https://pubmed.ncbi.nlm.nih.gov/00000000/))

**Refuting**

- <None found. Say what was searched.>

### amplification — refuting (moderate)

Flags: `reportAmplification` · Groups: haematological

**Supporting**

- <none>

**Refuting**

- <What argues against it.> ([PMID:00000000](https://pubmed.ncbi.nlm.nih.gov/00000000/))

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
      "panel_columns": ["reportSomaticHotspot"],
      "groups": ["adult_solid"],
      "direction": "supporting",
      "confidence": "high",
      "supporting": ["PMID:00000000"],
      "refuting": [],
      "note": "What the evidence shows, and what undercuts it. Three sentences at most."
    }
  ],
  "panel_claims": {},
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
a finished review. Replace `panel_claims` with the output of
`gene_context.py <GENE> --json`.
-->
