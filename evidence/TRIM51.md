# TRIM51 — evidence as a cancer driver

Four Hartwig adult-solid panel versions list TRIM51 as an **ONCO** gene with `reportSomaticHotspot`, `reportMissense` and `reportAmplification` set. **PubMed holds four records in total for the string "TRIM51", and exactly one of them is about cancer.** That one is a pharmacotranscriptomic analysis of public cell-line and TCGA data, finding that TRIM51-**high** melanoma cell lines are sensitive to BRAF-MEK inhibitors and that high TRIM51 expression marks worse prognosis ([PMID:35116291](https://pubmed.ncbi.nlm.nih.gov/35116291/)). It is an expression biomarker paper. It proposes no driver mechanism, no recurrent mutation, and no amplification.

There is no literature behind any of the three flags. Not contradicted — absent.

What the review did turn up is a reason for caution. TRIM51 is a member of one of ten named human **core duplicon gene families**, alongside NBPF, GOLGA8, NPIP, TBC1D3 and LRRC37 — segmental duplications found "in genome regions that are prone to rearrangements" and associated with genomic instability ([PMID:32880174](https://pubmed.ncbi.nlm.nih.gov/32880174/)). NCBI Gene confirms the shape of the problem concretely: besides TRIM51 at 11q12.1 there are **eight paralogues and pseudogenes** — TRIM51G, TRIM51CP, TRIM51DP and TRIM51FP at 11p11.12, TRIM51HP at 11q11, TRIM51BP and TRIM51EP at 11q14.3, and TRIM51JP at 2q11.1 (NCBI Gene, read 2026-12-04). Four of them sit immediately across the chromosome 11 centromere from TRIM51 itself.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04 · **Panels listing it:** 4

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 5.34 | ONCO | hotspot, missense, amplification |

No inter-panel disagreement, because only one panel family lists the gene. TRIM51 is **absent from Hartwig_AS 3.0.0** while present in 2.0.0–2.3.0 and 5.34 — the third gene in this batch (with SPTAN1 and TPTE) showing that pattern.

## Aliases searched

Aliases read from NCBI Gene on 2026-12-04, not recalled.

| Query | Yield |
| --- | --- |
| `TRIM51` (bare, no `[Title]` — the unrestricted MeSH/gene-mapped search) | **4 records in all of PubMed.** Two are unrelated genetics (a deep-vein-thrombosis polygenic risk score and a Thai haemoglobin E/β-thalassaemia exome study, where TRIM51 appears as one variant among many), one is the duplicon/intrinsic-disorder analysis, one is the melanoma biomarker paper. |
| `TRIM51[Title]` | **1** record — the melanoma biomarker paper. |
| `TRIM51 AND cancer` | **1** record — the same paper. |
| `TRIM51 AND (tumor OR tumour OR carcinoma)` | Checked, **empty** (0 records). |
| `SPRYD5` | Checked, **empty** (0 records). Note the collision hazard: `SPRYD5P` / `SPRYD5P1` are the NCBI aliases of the **pseudogene** TRIM51BP at 11q14.3, so this near-identical symbol points at a different locus. |
| `TRIM51A` | Checked, **empty** (0 records). |
| `tripartite motif 51` | 92 records, but the phrase matches the TRIM family generally; triage found no paper about TRIM51 specifically beyond the one above. This is the family-collision problem: TRIM papers are abundant, TRIM51 papers are not. |

The alias search was done precisely because a near-empty symbol result is usually a query failure rather than a fact about the gene — as the skill's own LRRN3/NLRR3 example shows. Here it is not a query failure. Every alias route converges on the same single cancer paper.

## Gene class by cancer type

### Adult solid tumours — no class supported by the evidence; the panel says ONCO

The only cancer finding is expression-level. Using drug response scores across CTRP, PRISM, GEO and TCGA, TRIM51-high cancer cell lines were highly sensitive to multiple BRAF-MEK inhibitors, with the association preserved within BRAF-mutant melanoma lines, so TRIM51 expression was proposed as a **BRAF-mutation-independent predictive biomarker** and a surrogate for BRAF-MEK inhibitor pharmacological activity; high TRIM51 expression also associated with worse prognosis and immuno-resistance features in melanoma ([PMID:35116291](https://pubmed.ncbi.nlm.nih.gov/35116291/)).

Three things follow for the panel. The direction is **high expression**, not mutation or copy-number gain. The setting is **melanoma**, not adult solid tumours generally. And the finding is a single-author computational analysis of public datasets with no independent replication located — which is exactly the profile the skill's `insufficient` verdict is for.

No functional study of TRIM51 in cancer was found. No cohort reporting recurrent TRIM51 mutation or amplification was found. No mechanism connecting TRIM51 to transformation was found.

### Paediatric and haematological — not listed, and no evidence found

No panel lists TRIM51 outside adult solid tumours. The two non-cancer genetics papers that mention TRIM51 are a venous-thrombosis polygenic risk score and a thalassaemia modifier study; neither is oncological.

### Haematological — not reviewed

No panel in this repository lists TRIM51 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that TRIM51 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists TRIM51 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that TRIM51 has no paediatric role.

## Events

### amplification — untested (low)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting**

- None. No report of TRIM51 amplification in any tumour type was found under any alias.

**Refuting**

- Not a direct refutation, but a structural reason to distrust a copy-number call at this locus: TRIM51 belongs to a core duplicon gene family, a class of segmental duplications located in genome regions prone to rearrangement and genomic instability ([PMID:32880174](https://pubmed.ncbi.nlm.nih.gov/32880174/)). Eight TRIM51 paralogues and pseudogenes exist, four of them immediately across the chromosome 11 centromere at 11p11.12 and 11q11 (NCBI Gene, read 2026-12-04). Read depth at TRIM51 is therefore shared with near-identical sequence elsewhere, and an apparent gain may be paralogue misalignment or a germline duplication rather than a somatic focal amplification.
- Lawrence 2013 is the general case: genes reach significance in cancer genome analyses for technical reasons, and a locus's technical profile must be excluded before its recurrence is believed ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None. No recurrent TRIM51 codon has been described. The flag asserts positional recurrence in a gene with one cancer publication, which reports no mutations at all.

**Refuting**

- Nothing published argues against a TRIM51 hotspot because nobody has looked. The absence here is of the field, not of the search: four PubMed records in total.
- Segmental-duplication paralogy ([PMID:32880174](https://pubmed.ncbi.nlm.nih.gov/32880174/)) is also a mechanism for *apparent* recurrent variants, since reads from a paralogous copy misaligning to TRIM51 produce the same position repeatedly across unrelated samples — which is what a hotspot looks like to a classifier.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- None. No functional or cohort evidence that any TRIM51 missense variant has a consequence in cancer.

**Refuting**

- The protein-level context argues the flag is unlikely to be interpretable even if variants are called: proteins encoded by core duplicon gene families, TRIM51 among them, were found to be largely **intrinsically disordered**, with their disordered regions serving protein-protein interaction and post-translational modification roles ([PMID:32880174](https://pubmed.ncbi.nlm.nih.gov/32880174/)). A missense substitution in an intrinsically disordered region has no structural interpretation of the kind an ONCO missense call implies.
- The same paralogy caveat applies to variant calling as to copy number.

## Sources

Resolved through PubMed on 2026-12-04. Aliases and the TRIM51 paralogue/pseudogene list read from NCBI Gene (GeneID:84767 and the TRIM51* symbol query) on the same date. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | The role of TRIM51 as a multipurpose biomarker in melanoma. *Transl Cancer Res* | 2021 | [PMID:35116291](https://pubmed.ncbi.nlm.nih.gov/35116291/) · [doi](https://doi.org/10.21037/tcr-21-1102) |
| 2 | Intrinsic Disorder in Human Proteins Encoded by Core Duplicon Gene Families. *J Phys Chem B* | 2020 | [PMID:32880174](https://pubmed.ncbi.nlm.nih.gov/32880174/) · [doi](https://doi.org/10.1021/acs.jpcb.0c07676) |
| 3 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 4 | NCBI Gene — TRIM51 (GeneID:84767) and the TRIM51 paralogue/pseudogene family (TRIM51G, TRIM51BP, TRIM51CP, TRIM51DP, TRIM51EP, TRIM51FP, TRIM51HP, TRIM51JP) | — | [ncbi.nlm.nih.gov/gene/84767](https://www.ncbi.nlm.nih.gov/gene/84767) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "TRIM51",
  "hgnc_id": "HGNC:19020",
  "aliases": [
    "SPRYD5",
    "TRIM51A"
  ],
  "aliases_source": "NCBI Gene GeneID:84767, read 2026-12-04; paralogue/pseudogene list from the TRIM51*[sym] AND human[orgn] query on the same date",
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "PubMed holds four records in total for TRIM51 and exactly one concerns cancer: a pharmacotranscriptomic analysis finding high TRIM51 expression marks BRAF-MEK inhibitor sensitivity and worse prognosis in melanoma. Nothing supports the hotspot, missense or amplification flags the panels set, and TRIM51 is a core duplicon gene with eight paralogues and pseudogenes - four of them pericentromeric on chromosome 11 - so calls at this locus are mappability-sensitive.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "melanoma"
      ],
      "note": "The only cancer finding is that high TRIM51 expression marks BRAF-MEK inhibitor sensitivity and worse prognosis in melanoma; the class is recorded as onco at low confidence to mark the direction, not because a driver mechanism is established."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists TRIM51 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that TRIM51 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists TRIM51 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that TRIM51 has no paediatric role."
    }
  ],
  "events": [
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
      "refuting": [
        "PMID:32880174",
        "PMID:23770567"
      ],
      "note": "No report of TRIM51 amplification in any tumour. TRIM51 is a core duplicon gene in a rearrangement-prone region with eight paralogues and pseudogenes, four immediately across the chromosome 11 centromere, so an apparent gain may be paralogue misalignment or germline duplication."
    },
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
      "refuting": [
        "PMID:32880174"
      ],
      "note": "No recurrent TRIM51 codon has been described; the single cancer paper reports no mutations at all. Segmental-duplication paralogy is itself a mechanism for apparent recurrent positions across unrelated samples."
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
      "refuting": [
        "PMID:32880174"
      ],
      "note": "No functional or cohort evidence for any TRIM51 missense variant. Core duplicon gene family proteins including TRIM51 are largely intrinsically disordered, so a missense substitution has no structural interpretation of the kind an ONCO missense call implies."
    }
  ],
  "panel_claims": {
    "gene": "TRIM51",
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
      "id": "PMID:35116291",
      "type": "publication",
      "title": "The role of TRIM51 as a multipurpose biomarker in melanoma.",
      "journal": "Translational cancer research",
      "year": 2021,
      "pmid": "35116291",
      "doi": "10.21037/tcr-21-1102",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35116291/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32880174",
      "type": "publication",
      "title": "Intrinsic Disorder in Human Proteins Encoded by Core Duplicon Gene Families.",
      "journal": "The journal of physical chemistry. B",
      "year": 2020,
      "pmid": "32880174",
      "doi": "10.1021/acs.jpcb.0c07676",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32880174/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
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
      "id": "NCBIGene:84767",
      "type": "database",
      "title": "NCBI Gene - TRIM51 (GeneID:84767) and the TRIM51 paralogue/pseudogene family",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/84767",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
