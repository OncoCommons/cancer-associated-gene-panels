# RACGAP1 — evidence as a cancer driver

RACGAP1 (Rac GTPase activating protein 1, published mainly as **MgcRacGAP** or **CYK-4**) is a component of the centralspindlin complex and is required for cytokinesis. Its cancer literature is substantial but it is almost entirely an *expression* literature: RACGAP1 mRNA and protein are elevated in multiple tumour types, high expression independently predicts poor survival, and knockdown suppresses proliferation, migration and invasion. There is no published cohort reporting recurrent somatic mutation, truncation or deletion of RACGAP1 in any cancer. All four Hartwig panel versions nonetheless class it as a **TSG** and switch on hotspot, missense, nonsense, splice, disruption and deletion — six loss-of-function flags on a gene whose cancer-associated state is too much protein, not too little. The most likely cause is the gene's domain annotation: GAPs are the textbook negative regulators of Rho-family GTPases, and a mode-of-action classifier reading that would call RACGAP1 a suppressor. The published field makes the same observation and then contradicts it.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04 · **Panels listing it:** 4

## Panel claims

Four Hartwig versions, one cancer type group, and an identical flag set in every one of them.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0, 2.2.0, 2.3.0, 5.34 | TSG | hotspot, missense, truncating, disruption, deletion |

No paediatric or haematological panel lists RACGAP1, and no version sets `reportHighExpression` — which, as it turns out, is the only flag the literature would support.

## Aliases searched

Aliases were read from NCBI Gene **GeneID:29127** on 2026-12-04 via E-utilities `esummary`, and cross-checked against **HGNC:9804** on the same day.

| Alias | Query | Yield |
| --- | --- | --- |
| RACGAP1 (HGNC symbol) | `RACGAP1[Title] AND (cancer OR carcinoma OR tumor OR tumour)[Title]` | 46 records — a large, consistent overexpression and prognosis literature |
| RACGAP1 | `RACGAP1[Title] AND (overexpression OR prognostic OR prognosis OR amplification OR mutation OR deletion)[Title]` | 12 records; **none** about somatic mutation or deletion despite those terms being in the query |
| MgcRacGAP, CYK4, CYK-4 | `MgcRacGAP[Title] OR CYK4[Title] OR CYK-4[Title]` | 50 records, overwhelmingly cytokinesis and centralspindlin mechanism |
| MgcRacGAP, CYK4 | combined with cancer/tumor/leukemia/carcinoma/transformation in the title | 1 record — the v-Src transformation paper (PMID:19555392), which is the only alias-only cancer hit |
| HsCYK-4, RCGAP1, ID-GAP | pooled title search | **checked, empty** — PubMed dropped these terms from the translation; no records |
| CDAN3B | `CDAN3B OR (RACGAP1 AND dyserythropoietic)` | 4 records, all congenital dyserythropoietic anaemia; germline red-cell disease, not cancer. **Checked, not relevant.** |
| bare symbol, no `[Title]` | `RACGAP1 AND (somatic mutation OR tumor suppressor OR driver) AND neoplasms[MeSH Terms]` | 14 records; mapped through the `mgcracgap` supplementary concept, and surfaced the 2024 review that states the suppressor-versus-promoter problem outright |
| bare symbol, no `[Title]` | `RACGAP1 AND (passenger OR artefact OR false positive OR reappraisal OR revisited)` | **checked, empty** — zero records |

OncoKB does not carry RACGAP1 at all: it is absent from the 1155-gene curated list read on 2026-12-04.

## Gene class by cancer type

### Adult solid tumours — ONCO direction at best, low confidence; the TSG call is unsupported

What the literature actually shows, tumour type by tumour type:

- **Non-small-cell lung cancer.** Of 20 genes examined at chromosome band 12q13, RACGAP1 was among those with significantly higher mRNA in NSCLC than normal lung, confirmed at protein level, with nuclear labelling in 89% of tumour specimens; RNAi knockdown caused cytokinesis defects ([PMID:23225332](https://pubmed.ncbi.nlm.nih.gov/23225332/)).
- **Breast cancer.** In 314 primary tumours from 595 high-risk patients in a randomised Hellenic Cooperative Oncology Group trial, high RACGAP1 mRNA was associated with poor disease-free (p = 0.002) and overall survival (p < 0.001), and independently predicted death in multivariate analysis (p = 0.008) ([PMID:23096218](https://pubmed.ncbi.nlm.nih.gov/23096218/)).
- **Cervical cancer.** RACGAP1 is overexpressed in tumour tissue, high expression tracks poor prognosis, knockdown inhibits proliferation, migration and invasion and overexpression does the opposite, acting through miR-192 and p-JNK on AP-1 ([PMID:35831303](https://pubmed.ncbi.nlm.nih.gov/35831303/)).
- **Transformation mechanism.** In v-Src-transformed NIH3T3 cells MgcRacGAP is constitutively phosphorylated on S387 during interphase; phosphorylation levels correlate with soft-agar colony formation, and a phosphomimetic S387D mutant *enhances* colony formation ([PMID:19555392](https://pubmed.ncbi.nlm.nih.gov/19555392/)).

Every one of those is a gain-of-function observation. A 2024 review surveying the field states the problem in its own abstract — that GAP has traditionally been known as a tumour suppressor, while studies increasingly show overexpressed RACGAP1 activating Rac and RhoA in multiple cancers — and also records the one contradiction in the field, a report that RACGAP1 in gastric cancer inactivates Rac and RhoA ([PMID:39858398](https://pubmed.ncbi.nlm.nih.gov/39858398/)).

So the honest class for adult solid tumours is `onco` at **low** confidence, and the honest verdict for the gene is `insufficient`: the direction of function is reasonably clear, but driver status in the genomic sense that these panels report has never been demonstrated.

### Haematological — not reviewed

No panel in this repository lists RACGAP1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that RACGAP1 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists RACGAP1 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that RACGAP1 has no paediatric role.

## Events

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

No recurrent somatic hotspot in RACGAP1 is described anywhere I could find. The only codon with a literature is S387, and that work concerns Aurora B-mediated phosphorylation and a laboratory-made phosphomimetic, not a somatic variant observed in patients ([PMID:19555392](https://pubmed.ncbi.nlm.nih.gov/19555392/)). Searched the HGNC symbol plus MgcRacGAP, CYK4 and CYK-4, and the unrestricted MeSH-mapped query.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

A title search that explicitly included `mutation` returned twelve records, none of which concern somatic missense variation in tumours. Checked, empty.

### truncating — refuting (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- none

**Refuting**

- Overexpressed RACGAP1 promotes cancer; the review frames the GAP-equals-suppressor assumption as the thing the data contradict. *Biomolecules* 2024 — [PMID:39858398](https://pubmed.ncbi.nlm.nih.gov/39858398/)
- A phosphomimetic mutant enhances colony formation in transformed cells. *Cancer science* 2009 — [PMID:19555392](https://pubmed.ncbi.nlm.nih.gov/19555392/)
- Knockdown inhibits proliferation, migration and invasion; overexpression promotes them. *Cell death & disease* 2022 — [PMID:35831303](https://pubmed.ncbi.nlm.nih.gov/35831303/)

Worth being precise about what "refuting" means here. No paper says "truncating RACGAP1 variants are not drivers", because nobody has looked. What the literature does establish is the direction: losing RACGAP1 function suppresses tumour cell growth. A truncating variant is therefore the wrong sign to report.

### disruption — refuting (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- none

**Refuting**

- Same direction-of-function argument. *Biomolecules* 2024 — [PMID:39858398](https://pubmed.ncbi.nlm.nih.gov/39858398/); *Cell death & disease* 2022 — [PMID:35831303](https://pubmed.ncbi.nlm.nih.gov/35831303/)

No series reports structural variants involving RACGAP1 in any tumour type.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- none

**Refuting**

- RACGAP1 mRNA and protein are *up*-regulated in NSCLC relative to normal lung, with nuclear staining in 89% of tumours. *Genes, chromosomes & cancer* 2013 — [PMID:23225332](https://pubmed.ncbi.nlm.nih.gov/23225332/)
- High expression independently predicts poor overall survival in 314 breast tumours. *Cancer chemotherapy and pharmacology* 2013 — [PMID:23096218](https://pubmed.ncbi.nlm.nih.gov/23096218/)
- The cancer-promoting role depends on the protein being present and active. *Biomolecules* 2024 — [PMID:39858398](https://pubmed.ncbi.nlm.nih.gov/39858398/); *Cell death & disease* 2022 — [PMID:35831303](https://pubmed.ncbi.nlm.nih.gov/35831303/)

This is the clearest wrong-sign flag in the set. The gene is reported as gained or overexpressed, never as deleted.

## Sources

Resolved through PubMed on 2026-12-04. The OncoKB entry was read on the same date; its content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Analysis of 20 genes at chromosome band 12q13: RACGAP1 and MCRS1 overexpression in nonsmall-cell lung cancer. *Genes, chromosomes & cancer* | 2013 | [PMID:23225332](https://pubmed.ncbi.nlm.nih.gov/23225332/) · [doi](https://doi.org/10.1002/gcc.22030) |
| 2 | Prognostic significance of RACGAP1 mRNA expression in high-risk early breast cancer. *Cancer chemotherapy and pharmacology* | 2013 | [PMID:23096218](https://pubmed.ncbi.nlm.nih.gov/23096218/) · [doi](https://doi.org/10.1007/s00280-012-2002-z) |
| 3 | Constitutive phosphorylation of a Rac GAP MgcRacGAP is implicated in v-Src-induced transformation of NIH3T3 cells. *Cancer science* | 2009 | [PMID:19555392](https://pubmed.ncbi.nlm.nih.gov/19555392/) · [doi](https://doi.org/10.1111/j.1349-7006.2009.01235.x) |
| 4 | RacGAP1 promotes the malignant progression of cervical cancer by regulating AP-1 via miR-192 and p-JNK. *Cell death & disease* | 2022 | [PMID:35831303](https://pubmed.ncbi.nlm.nih.gov/35831303/) · [doi](https://doi.org/10.1038/s41419-022-05036-9) |
| 5 | The Expression Regulation and Cancer-Promoting Roles of RACGAP1. *Biomolecules* | 2024 | [PMID:39858398](https://pubmed.ncbi.nlm.nih.gov/39858398/) · [doi](https://doi.org/10.3390/biom15010003) |
| 6 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 7 | OncoKB — RACGAP1 absent from the curated gene list | — | [oncokb.org](https://www.oncokb.org/gene/RACGAP1) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "RACGAP1",
  "hgnc_id": "HGNC:9804",
  "aliases": [
    "MgcRacGAP",
    "CYK4",
    "HsCYK-4",
    "RCGAP1",
    "ID-GAP",
    "CDAN3B"
  ],
  "aliases_source": "NCBI Gene GeneID:29127, read 2026-12-04 (otheraliases via E-utilities esummary); cross-checked against HGNC:9804 via rest.genenames.org on 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "RACGAP1 (MgcRacGAP) has a large overexpression-and-prognosis literature and functional work showing it promotes proliferation and invasion, but no published cohort reports recurrent somatic mutation or deletion of it in any cancer. The Hartwig panels class it as a TSG with the full loss-of-function flag set, which is the wrong sign for a gene whose cancer-associated state is excess protein.",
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
        "breast",
        "non-small-cell lung",
        "cervical"
      ],
      "note": "Direction of function, not driver status: overexpression is associated with poor outcome and knockdown suppresses proliferation and invasion, so what evidence exists points to gain of function, but nothing establishes RACGAP1 as a somatically mutated driver gene."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists RACGAP1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that RACGAP1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists RACGAP1 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that RACGAP1 has no paediatric role."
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
      "note": "No publication found describes a recurrent somatic hotspot in RACGAP1. The one position with any functional literature is S387, an Aurora B phosphosite, and that work is about phosphorylation state, not about a somatic mutation at that codon (PMID:19555392)."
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
      "note": "No cohort reports recurrent somatic missense variation in RACGAP1. Searched the HGNC symbol and the MgcRacGAP, CYK4 and CYK-4 aliases with mutation, somatic mutation and tumor suppressor terms."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:39858398",
        "PMID:19555392",
        "PMID:35831303"
      ],
      "note": "Wrong sign. The published cancer-relevant state of RACGAP1 is excess and hyperactive protein; a phosphomimetic mutant enhances colony formation and knockdown suppresses tumour cell proliferation and invasion. Nothing reports truncating variants as a cancer event."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:39858398",
        "PMID:35831303"
      ],
      "note": "Same wrong sign as truncating, and no series reports structural variants involving RACGAP1 in any tumour type."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:23225332",
        "PMID:23096218",
        "PMID:39858398",
        "PMID:35831303"
      ],
      "note": "RACGAP1 is reported as up-regulated at 12q13 in non-small-cell lung cancer, with high mRNA independently predicting poor overall survival in 314 breast tumours; deletion of RACGAP1 has never been reported as a cancer event and knockdown impairs rather than promotes tumour cell growth."
    }
  ],
  "panel_claims": {
    "gene": "RACGAP1",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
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
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:23225332",
      "type": "publication",
      "title": "Analysis of 20 genes at chromosome band 12q13: RACGAP1 and MCRS1 overexpression in nonsmall-cell lung cancer.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2013,
      "pmid": "23225332",
      "doi": "10.1002/gcc.22030",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23225332/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23096218",
      "type": "publication",
      "title": "Prognostic significance of RACGAP1 mRNA expression in high-risk early breast cancer: a study in primary tumors of breast cancer patients participating in a randomized Hellenic Cooperative Oncology Group trial.",
      "journal": "Cancer chemotherapy and pharmacology",
      "year": 2013,
      "pmid": "23096218",
      "doi": "10.1007/s00280-012-2002-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23096218/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:19555392",
      "type": "publication",
      "title": "Constitutive phosphorylation of a Rac GAP MgcRacGAP is implicated in v-Src-induced transformation of NIH3T3 cells.",
      "journal": "Cancer science",
      "year": 2009,
      "pmid": "19555392",
      "doi": "10.1111/j.1349-7006.2009.01235.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19555392/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35831303",
      "type": "publication",
      "title": "RacGAP1 promotes the malignant progression of cervical cancer by regulating AP-1 via miR-192 and p-JNK.",
      "journal": "Cell death & disease",
      "year": 2022,
      "pmid": "35831303",
      "doi": "10.1038/s41419-022-05036-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35831303/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:39858398",
      "type": "publication",
      "title": "The Expression Regulation and Cancer-Promoting Roles of RACGAP1.",
      "journal": "Biomolecules",
      "year": 2024,
      "pmid": "39858398",
      "doi": "10.3390/biom15010003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39858398/",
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
      "id": "DB:oncokb-RACGAP1",
      "type": "database",
      "title": "OncoKB \u2014 RACGAP1 is absent from the curated gene list (1155 genes retrieved from allCuratedGenes on 2026-12-04); OncoKB makes no oncogene or TSG annotation for this gene.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/RACGAP1",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
