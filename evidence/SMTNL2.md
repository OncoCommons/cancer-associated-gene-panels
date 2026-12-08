# SMTNL2 — evidence as a cancer driver

SMTNL2 (smoothelin-like 2) is a 9-exon, ~24 kb gene at 17p13.2 encoding an
actin-binding member of the smoothelin family. Its characterised biology is
cytoskeletal and developmental: it stabilises the apical actin cortex during
epithelial morphogenesis by inhibiting coronin-1B
([PMID:33275893](https://pubmed.ncbi.nlm.nih.gov/33275893/)). Four Hartwig
adult-solid panels call it an **ONCO** gene and switch on hotspot, missense and
amplification reporting. **After a wide, alias-aware search there is no
published evidence for any of those three claims, and none that SMTNL2 is a
cancer driver at all.** PubMed holds 19 papers mentioning the symbol; four of
them mention cancer, and not one is a driver study. SMTNL2 has no aliases in
NCBI Gene, so this is not a case of the literature hiding under another symbol
— the gene is simply unstudied in oncology. The verdict is `insufficient`:
too little published to judge, which is not the same as refuted.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04 · **Panels listing it:** 4

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v5.34 | ONCO | hotspot, missense, amplification |

Two things about the panel history are worth recording, because they are the
only trace of how the gene got here:

- SMTNL2 is **present in Hartwig v2.0.0, v2.2.0, v2.3.0 and v5.34 but absent
  from v3.0.0** — dropped at one version and present again at the next one in
  this repository. The three SWI/SNF genes reviewed alongside it (SMARCA2,
  SMARCC1, SMARCC2) show the opposite pattern: present up to v3.0.0, gone by
  v5.34.
- No other panel in this repository lists SMTNL2: not TSO500 v2.3.0, not the
  ITCC paediatric panel, not the IntOGen haematological panel. Hartwig's call
  stands alone.

## Gene class by cancer type

### Adult solid tumours — ONCO claimed, no evidential support, low confidence

Nothing found supports an oncogene classification. The gene's one substantive
functional paper describes a cytoskeletal, morphogenetic role with no tumour
phenotype reported ([PMID:33275893](https://pubmed.ncbi.nlm.nih.gov/33275893/)).
The entire cancer-adjacent literature is four papers:

| Paper | What it actually says about SMTNL2 |
| --- | --- |
| [PMID:31323891](https://pubmed.ncbi.nlm.nih.gov/31323891/) | In an EGFR-mutant NSCLC PDX made resistant to gefitinib, SMTNL2 was one of 13 genes mutated in all three resistant clones, and one of three variants "predicted as deleterious". The authors state functional studies are needed. |
| [PMID:38970690](https://pubmed.ncbi.nlm.nih.gov/38970690/) | SMTNL2 is one of six genes in a machine-learning glutamine-metabolism prognostic signature in clear cell renal cell carcinoma. It is a signature component, not a studied gene; the paper's functional work is on ALDH18A1. |
| PMID:36699376 | ImaGene, a radiogenomics software platform. SMTNL2 appears as data, not as a finding. |
| PMID:25064129 | A single case report of choroid plexus papilloma in Cornelia de Lange syndrome. |

The PDX paper is the only report of a somatic SMTNL2 variant in a tumour
anywhere in this search, and it points the *opposite* way to the panel: a
variant predicted deleterious (loss of function) arising under drug pressure,
not an activating hotspot. One PDX line, three clones derived from it, no
functional validation.

Because the evidence is absent rather than contrary, `classes` below records
`onco` — the class the panel asserts — with `confidence: low` and the note
saying plainly that the literature neither supports nor contradicts it. There
is no basis for substituting a different class.

### Haematological — not reviewed

No panel in this repository lists SMTNL2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMTNL2 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists SMTNL2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that SMTNL2 has no paediatric role.

## Aliases searched

NCBI Gene GeneID:342527 (read 2026-12-04, E-utilities esummary) returns an
**empty `otheraliases` field**. SMTNL2 has no recorded alternative symbols, so
the single-symbol search is the complete search — the condition the skill's
gate asks for before a negative verdict is accepted.

| Term | Searched | Yield |
| --- | --- | --- |
| SMTNL2 (HGNC symbol) | bare `SMTNL2` (MeSH/all-fields, not title-restricted) | 19 papers in total. Sertoli cell biology, epithelial morphogenesis, chicken and cattle transcriptomics, JNK substrate identification, muscle contractility, diabetic nephropathy methylation, heart failure hub genes, a rheumatoid arthritis GWAS, mouse stroke genetics. No cancer driver study. |
| SMTNL2 | `SMTNL2[Title]` | 2 papers, both non-cancer (Sertoli cells; coronin-1B/apical cortex). |
| SMTNL2 | `SMTNL2 AND cancer` | 4 papers, listed in the table above. None is a driver study. |
| "smoothelin like 2" | `smoothelin like 2` | 29 papers; adds nothing cancer-related beyond the above. |
| smoothelin (**not an alias — collision check**) | `smoothelin[Title] AND (cancer OR tumor OR tumour OR carcinoma)` | 28 papers, essentially all about **SMTN** (smoothelin), a smooth-muscle differentiation marker used in bladder staging. **This is a different gene and none of it is evidence about SMTNL2.** Recorded here so the next reviewer does not mistake the smoothelin literature for an SMTNL2 literature. |
| SMTNL1 (paralogue — collision check) | — | Not treated as evidence. SMTNL1 is a separate gene with its own muscle/metabolism literature. |

Curated databases could not be read in this session (IntOGen's API path
returned 404; COSMIC, OncoKB and CIViC are behind interactive pages), so none
is cited.

## Events

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None. No recurrent somatic hotspot in SMTNL2 is described anywhere in the
  searched literature.

**Refuting**

- No publication addresses SMTNL2 hotspots to argue against them either; the
  direction is `untested`, not `refuting`. The methodological caution that
  applies is Lawrence et al.
  ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)): a gene that
  reaches significance in a driver-detection run but has no supporting
  literature is exactly the profile of a statistical false positive produced by
  mutational heterogeneity. That is a reason to re-check the inclusion, not a
  demonstration that the gene is a passenger.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None directly. The one somatic SMTNL2 variant reported in a tumour model was
  **predicted deleterious**, i.e. loss of function, in gefitinib-resistant
  NSCLC PDX clones
  ([PMID:31323891](https://pubmed.ncbi.nlm.nih.gov/31323891/)). If that single
  observation were taken as evidence, it would argue for a loss-of-function
  rather than an activating mode of action, which is the opposite of the
  panel's ONCO classification. It is one PDX and the authors explicitly call
  for functional work, so it is not treated as refuting here.

### amplification — untested (low)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting**

- None. No publication reports SMTNL2 amplification in any tumour type.

**Refuting**

- None found. Note for completeness that SMTNL2 lies at **17p13.2**
  (NCBI Gene GeneID:342527), immediately telomeric to TP53 at 17p13.1. The
  dominant copy-number event in this region across adult solid tumours is
  *loss* of 17p driven by TP53, not gain, which makes a 17p13.2 amplification
  flag an unusual thing to assert without a citation. This is reasoning from
  map position, not a published finding, and is flagged as such.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed; DOIs as
returned by the API. Two of the four cancer-adjacent papers (PMID:36699376, a
radiogenomics software description, and PMID:25064129, a single case report)
are named in the prose for completeness but are not listed here, because
nothing in this file rests on them. No curated database is cited.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 2 | Induction of Acquired Resistance towards EGFR Inhibitor Gefitinib in a Patient-Derived Xenograft Model of Non-Small Cell Lung Cancer and Subsequent Molecular Characterization. *Cells* | 2019 | [PMID:31323891](https://pubmed.ncbi.nlm.nih.gov/31323891/) · [doi](https://doi.org/10.3390/cells8070740) |
| 3 | Smoothelin-like 2 Inhibits Coronin-1B to Stabilize the Apical Actin Cortex during Epithelial Morphogenesis. *Curr Biol* | 2021 | [PMID:33275893](https://pubmed.ncbi.nlm.nih.gov/33275893/) · [doi](https://doi.org/10.1016/j.cub.2020.11.010) |
| 4 | Deciphering glutamine metabolism patterns for malignancy and tumor microenvironment in clear cell renal cell carcinoma. *Clin Exp Med* | 2024 | [PMID:38970690](https://pubmed.ncbi.nlm.nih.gov/38970690/) · [doi](https://doi.org/10.1007/s10238-024-01390-4) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SMTNL2",
  "hgnc_id": "HGNC:32394",
  "aliases": [],
  "aliases_source": "NCBI Gene GeneID:342527, read 2026-12-04 (E-utilities esummary) - otheraliases is empty; SMTNL2 has no recorded alternative symbols",
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "Four Hartwig panels call SMTNL2 an oncogene and report hotspot, missense and amplification, but PubMed holds no driver study for this gene at all - 19 papers mention the symbol, four mention cancer, and none tests it as a driver; SMTNL2 has no aliases, so the search was complete.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "The onco class is recorded as the panel asserts it; no publication supports or contradicts it, and the gene's only substantive functional study describes a cytoskeletal role in epithelial morphogenesis with no tumour phenotype."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SMTNL2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMTNL2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SMTNL2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that SMTNL2 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic hotspot in SMTNL2 is described anywhere; the gene has no alias under which the literature could be hiding."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The only somatic SMTNL2 variant reported in any tumour model was predicted deleterious in gefitinib-resistant NSCLC PDX clones (PMID:31323891), which would argue for loss of function rather than the panel's activating model - one PDX, no functional validation."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports SMTNL2 amplification in any tumour type; the gene lies at 17p13.2 beside TP53, a region where the dominant copy-number event in adult solid tumours is loss rather than gain."
    }
  ],
  "panel_claims": {
    "gene": "SMTNL2",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.2.0",
        "name": "Hartwig_AS",
        "version": "2.2.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.2.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.3.0",
        "name": "Hartwig_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.3.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-5.34",
        "name": "Hartwig_AS",
        "version": "5.34",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-5.34.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-2.0.0",
          "hartwig-wgts-panel-2.2.0",
          "hartwig-wgts-panel-2.3.0",
          "hartwig-wgts-panel-5.34"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:23770567",
      "type": "publication",
      "title": "Mutational heterogeneity in cancer and the search for new cancer-associated genes.",
      "journal": "Nature",
      "year": 2013,
      "pmid": "23770567",
      "doi": "10.1038/nature12213",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23770567/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31323891",
      "type": "publication",
      "title": "Induction of Acquired Resistance towards EGFR Inhibitor Gefitinib in a Patient-Derived Xenograft Model of Non-Small Cell Lung Cancer and Subsequent Molecular Characterization.",
      "journal": "Cells",
      "year": 2019,
      "pmid": "31323891",
      "doi": "10.3390/cells8070740",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31323891/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33275893",
      "type": "publication",
      "title": "Smoothelin-like 2 Inhibits Coronin-1B to Stabilize the Apical Actin Cortex during Epithelial Morphogenesis.",
      "journal": "Current biology : CB",
      "year": 2021,
      "pmid": "33275893",
      "doi": "10.1016/j.cub.2020.11.010",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33275893/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38970690",
      "type": "publication",
      "title": "Deciphering glutamine metabolism patterns for malignancy and tumor microenvironment in clear cell renal cell carcinoma.",
      "journal": "Clinical and experimental medicine",
      "year": 2024,
      "pmid": "38970690",
      "doi": "10.1007/s10238-024-01390-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38970690/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
