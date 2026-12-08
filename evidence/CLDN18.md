# CLDN18 — evidence as a cancer driver

CLDN18 (claudin 18, HGNC:2039, 3q22.3) is a tight-junction protein whose stomach-specific isoform CLDN18.2 is the target of zolbetuximab, an approved first-line therapy in gastric cancer. It is unquestionably a cancer-relevant gene. The problem is that the panels describe it wrongly. All five call it **ONCO** and report it through `reportAmplification` (plus `reportHighExpression` in Hartwig_AS 3.0.0), and the literature supports neither: no study of CLDN18 gene amplification was found, while `Cldn18`-knockout mice develop intraepithelial neoplasia and then invasive gastric tumours **in the absence of Helicobacter infection**, and CLDN18 loss occurs early in human gastric cancer and associates with shorter survival. The one CLDN18 event that is a well-replicated driver — the CLDN18-ARHGAP26/6 fusion in diffuse and signet-ring gastric cancer, reported in three independent cohorts — is flagged only by the ITCC **paediatric** panel, where childhood gastric cancer is vanishingly rare. The panels have the right gene, the wrong class, and the right event in the wrong group.

**Verdict:** `contested` · **Reviewed:** 2026-12-02 · **Panels listing it:** 5

## Panel claims

`gene_context.py` finds CLDN18 in two cancer type groups. All five panels agree on the class, so there is no internal disagreement — the conflict is with the published literature, and with where the one well-evidenced event sits.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 | ONCO | amplification |
| `adult_solid` | Hartwig_AS 3.0.0 | ONCO | amplification, expression |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | **disruption**, amplification |

Hartwig_AS 5.34 does not list CLDN18; it enters at 2.0.0 with `reportAmplification`, and `reportHighExpression` is added in 3.0.0. No adult panel sets `reportDisruption`.

## Gene class by cancer type

### Adult solid tumours — TSG (moderate confidence); the panels say ONCO

CLDN18 is a tight-junction protein, and the genetics say that losing it is what matters. In `CLDN18`-knockout mice, gastric tissue showed increased cell proliferation, markers of intestinalised spasmolytic polypeptide-expressing metaplasia and defects in p53 and STAT signalling by seven weeks; by 20–30 weeks the uninfected knockouts had developed intraepithelial neoplasia invading the submucosa, and by two years large, focally dysplastic polypoid tumours invading the serosa. In parallel, *H. pylori*-infected wild-type mice lost CLDN18 progressively as they developed intraepithelial neoplasia, mirroring human gastric tissue, and the paper opens by noting that CLDN18 loss occurs early in human gastric cancer and associates with shorter survival [PMID:30195448](https://pubmed.ncbi.nlm.nih.gov/30195448/). A review of claudin knockouts places CLDN18 among the claudins whose deletion causes carcinoma — in lung as well as stomach — and describes the CLDN18-ARHGAP26 fusion as a driver aberration in diffuse-type gastric cancer acting through RhoA, while noting the dichotomy that claudins are simultaneously pursued as therapeutic targets [PMID:31332482](https://pubmed.ncbi.nlm.nih.gov/31332482/).

The fusion is consistent with this reading rather than against it: CLDN18-ARHGAP26 replaces the claudin's cytoplasmic tail with a RHOA inhibitor, and the functional consequence reported is loss of epithelial integrity — impaired barrier properties, reduced adhesion, EMT [PMID:26146084](https://pubmed.ncbi.nlm.nih.gov/26146084/). Both mechanisms destroy CLDN18 function.

CLDN18 is absent from the OncoKB curated cancer gene list (1,155 genes, read 2026-12-02).

### Haematological — not reviewed

No panel in this repository lists CLDN18 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that CLDN18 has no haematological role.

### Paediatric — TSG (low confidence)

There is no childhood-cancer evidence for CLDN18. The nearest thing is a Japanese series of 146 gastric cancers diagnosed at age 40 or younger, in which CLDN18-ARHGAP fusion was found in 22 cases (15.1%) and was associated with aggressive disease and poor prognosis even within clinical stage [PMID:30771244](https://pubmed.ncbi.nlm.nih.gov/30771244/). "Young adult" is not "paediatric", and gastric adenocarcinoma is not a childhood tumour type, so this is the honest limit of what can be said: the ITCC panel's `reportDisruption` flag is the right event for the wrong age group.

## Events

### disruption — supporting (high)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- Whole-genome paired-end-tag sequencing of gastric cancers identified recurrent CLDN18-ARHGAP26 fusions in 3 of 100 cases; cell lines expressing the fusion lost epithelial phenotype, showed impaired barrier properties, reduced cell-cell and cell-matrix adhesion, RHOA inhibition and gain of invasion. *Cell Rep* 2015 — [PMID:26146084](https://pubmed.ncbi.nlm.nih.gov/26146084/)
- Whole-genome sequencing of 32 signet-ring-cell gastric cancers plus validation in 797 further patients found CLDN18-ARHGAP26/6 fusion in 25% of SRCC; fusion-positive patients had worse survival and derived no benefit from oxaliplatin/fluoropyrimidine chemotherapy, consistent with chemoresistance in fusion-transduced cell lines. *Nat Commun* 2018 — [PMID:29961079](https://pubmed.ncbi.nlm.nih.gov/29961079/)
- CLDN18-ARHGAP fusion in 22 of 146 (15.1%) gastric cancers diagnosed at age ≤40, associated with aggressive disease and poor prognosis independent of stage; two novel fusion types identified by RNA sequencing. *Cancer Sci* 2019 — [PMID:30771244](https://pubmed.ncbi.nlm.nih.gov/30771244/)

**Refuting**

- None found.

Three independent cohorts across Singapore, China and Japan, with functional validation and a clinical correlate (chemoresistance). This is the best-evidenced CLDN18 event by a wide margin — and it is the only one no adult panel flags.

### amplification — refuting (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- None found. A PubMed title search for CLDN18 with amplification or copy number returns two papers, one of which is the young-adult fusion cohort and the other a therapeutic review; neither reports CLDN18 as an amplified driver.

**Refuting**

- `CLDN18`-knockout mice develop intraepithelial neoplasia and invasive gastric tumours without *H. pylori*; CLDN18 is lost early in human gastric carcinogenesis. Increased CLDN18 dosage is the opposite of the direction in which this gene causes disease. *Gastroenterology* 2018 — [PMID:30195448](https://pubmed.ncbi.nlm.nih.gov/30195448/)
- Claudin-18 knockout mice develop carcinomas in lung and stomach; the review's framing is explicitly that several claudins, CLDN18 among them, suppress tumour initiation. *Cell Mol Life Sci* 2019 — [PMID:31332482](https://pubmed.ncbi.nlm.nih.gov/31332482/)

The claim being tested is that CLDN18 amplification is a reportable oncogenic driver event. No cohort reports CLDN18 amplification, and the mouse genetics argue that *loss*, not gain, is pathogenic. This flag is set by all five panels and should be reviewed.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- In SPOTLIGHT, a 565-patient randomised double-blind phase III trial, patients whose tumours showed moderate-to-strong membranous CLDN18 staining in ≥75% of tumour cells gained significant PFS and OS benefit from zolbetuximab plus mFOLFOX6 (PFS HR 0.75, 95% CI 0.60–0.94, p=0.0066; OS HR 0.75, p=0.0053). CLDN18.2 positivity is a validated, clinically actionable expression biomarker. *Lancet* 2023 — [PMID:37068504](https://pubmed.ncbi.nlm.nih.gov/37068504/)

**Refuting**

- High CLDN18 is the *normal* state of gastric epithelium; it is loss of CLDN18, not gain, that promotes neoplasia in mice and marks early human gastric cancer. High expression therefore is not evidence of an oncogenic driver event. *Gastroenterology* 2018 — [PMID:30195448](https://pubmed.ncbi.nlm.nih.gov/30195448/)
- Same argument from the knockout review. *Cell Mol Life Sci* 2019 — [PMID:31332482](https://pubmed.ncbi.nlm.nih.gov/31332482/)

`mixed` because both sides are solid and they answer different questions. CLDN18.2-high is one of the most actionable expression readouts in gastric cancer and absolutely belongs in a report. It is not a driver event, and labelling it one under `likelihoodType=ONCO` invites exactly the wrong inference — that high CLDN18 caused the tumour rather than that it marks a treatable one. A reader also needs to know which isoform is meant: the trial biomarker is CLDN18.2 by immunohistochemistry, not total CLDN18 transcript.

## Evidence against

Searched deliberately: CLDN18 and claudin-18 with `tumor suppressor`, `knockout`, `deficient`, `amplification` and `copy number` in the title, plus the knockout-mouse and claudin-review literature and the zolbetuximab trial record.

This search is what overturned the panels' class call rather than confirming it. The decisive papers are [PMID:30195448](https://pubmed.ncbi.nlm.nih.gov/30195448/) and [PMID:31332482](https://pubmed.ncbi.nlm.nih.gov/31332482/); the second's title — claudins have "dichotomous roles as tumour promoters or suppressors" — is a fair summary of the field, and the reason the verdict here is `contested` rather than a flat reversal. CLDN18 is a real cancer gene; its direction depends on which event you are looking at, and the panels have collapsed that into a single wrong label.

The copy-number caution applies to the amplification flag: of 158 recurrent focal copy-number regions across 3,131 cancers, 122 could not be explained by a known target gene inside them [PMID:20164920](https://pubmed.ncbi.nlm.nih.gov/20164920/). A highly expressed tissue-specific gene inside a gained region is the standard false-positive shape, and here there is no CLDN18 amplification literature at all to weigh against it.

No publication was found arguing that CLDN18 is irrelevant to cancer — the opposite, if anything. What was not found is any publication supporting the specific claims the panels make.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Recurrent Fusion Genes in Gastric Cancer: CLDN18-ARHGAP26 Induces Loss of Epithelial Integrity *Cell Rep* | 2015 | [PMID:26146084](https://pubmed.ncbi.nlm.nih.gov/26146084/) · [doi](https://doi.org/10.1016/j.celrep.2015.06.020) |
| 2 | Prognostic significance of frequent CLDN18-ARHGAP26/6 fusion in gastric signet-ring cell cancer *Nat Commun* | 2018 | [PMID:29961079](https://pubmed.ncbi.nlm.nih.gov/29961079/) · [doi](https://doi.org/10.1038/s41467-018-04907-0) |
| 3 | Enrichment of CLDN18-ARHGAP fusion gene in gastric cancers in young adults *Cancer Sci* | 2019 | [PMID:30771244](https://pubmed.ncbi.nlm.nih.gov/30771244/) · [doi](https://doi.org/10.1111/cas.13967) |
| 4 | Loss of Tight Junction Protein Claudin 18 Promotes Progressive Neoplasia Development in Mouse Stomach *Gastroenterology* | 2018 | [PMID:30195448](https://pubmed.ncbi.nlm.nih.gov/30195448/) · [doi](https://doi.org/10.1053/j.gastro.2018.08.041) |
| 5 | Dichotomous roles of claudins as tumor promoters or suppressors: lessons from knockout mice *Cell Mol Life Sci* | 2019 | [PMID:31332482](https://pubmed.ncbi.nlm.nih.gov/31332482/) · [doi](https://doi.org/10.1007/s00018-019-03238-7) |
| 6 | Zolbetuximab plus mFOLFOX6 in patients with CLDN18.2-positive, HER2-negative, untreated, locally advanced unresectable or metastatic gastric or gastro-oesophageal junction adenocarcinoma (SPOTLIGHT): a multicentre, randomised, double-blind, phase 3 trial *Lancet* | 2023 | [PMID:37068504](https://pubmed.ncbi.nlm.nih.gov/37068504/) · [doi](https://doi.org/10.1016/S0140-6736(23)00620-7) |
| 7 | The landscape of somatic copy-number alteration across human cancers *Nature* | 2010 | [PMID:20164920](https://pubmed.ncbi.nlm.nih.gov/20164920/) · [doi](https://doi.org/10.1038/nature08822) |
| 8 | OncoKB curated cancer gene list — CLDN18 **absent** from the 1,155-gene list | — | [oncokb.org/cancerGenes](https://www.oncokb.org/cancer-genes) |
| 9 | HGNC — CLDN18, HGNC:2039, 3q22.3; previous symbol SFTPJ | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:2039) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CLDN18",
  "hgnc_id": "HGNC:2039",
  "aliases": [
    "SFTPJ",
    "CLDN18.1",
    "CLDN18.2"
  ],
  "generated": "2026-12-02",
  "verdict": "contested",
  "summary": "CLDN18 is a real gastric cancer gene, but the panels describe it backwards: all five call it an oncogene reported through amplification and high expression, while knockout mice develop invasive gastric tumours and the gene's best-evidenced somatic event — the CLDN18-ARHGAP26/6 fusion, replicated in three cohorts — destroys CLDN18 function. That fusion is flagged only by the paediatric panel, not by any adult one.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "gastric adenocarcinoma",
        "gastro-oesophageal junction adenocarcinoma",
        "signet-ring cell carcinoma"
      ],
      "note": "CLDN18-knockout mice develop intraepithelial neoplasia and then invasive gastric tumours without H. pylori, CLDN18 is lost early in human gastric carcinogenesis, and the recurrent fusion replaces the claudin tail with a RHOA inhibitor — all loss-of-function mechanisms. The panels say ONCO."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists CLDN18 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that CLDN18 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No childhood-cancer evidence exists. The nearest data are gastric cancers diagnosed at age 40 or younger, where CLDN18-ARHGAP fusion reaches 15.1%; young-adult gastric adenocarcinoma is not a paediatric tumour type."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:26146084",
        "PMID:29961079",
        "PMID:30771244"
      ],
      "refuting": [],
      "note": "The CLDN18-ARHGAP26/6 fusion is replicated across three independent cohorts in Singapore, China and Japan, with functional validation (loss of epithelial integrity, RHOA inhibition, gain of invasion) and a clinical correlate (worse survival, no benefit from oxaliplatin/fluoropyrimidine). The best-evidenced CLDN18 event — and the only one no adult panel flags."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:30195448",
        "PMID:31332482"
      ],
      "note": "No cohort reporting CLDN18 amplification as a driver was found, and the mouse genetics say loss rather than gain is pathogenic: knockouts develop invasive gastric tumours in the absence of infection. Set by all five panels and should be reviewed."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:37068504"
      ],
      "refuting": [
        "PMID:30195448",
        "PMID:31332482"
      ],
      "note": "CLDN18.2 positivity is a validated phase III biomarker for zolbetuximab (PFS and OS HR 0.75) and belongs in a report. It is not a driver event: high CLDN18 is the normal gastric state and loss is what promotes neoplasia. The trial biomarker is the CLDN18.2 isoform by IHC, which a gene-level expression flag cannot distinguish from CLDN18.1."
    }
  ],
  "panel_claims": {
    "gene": "CLDN18",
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-3.0.0",
        "name": "Hartwig_AS",
        "version": "3.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-3.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
            }
          },
          {
            "event": "expression",
            "label": "Expression outlier",
            "columns": {
              "reportHighExpression": "TRUE"
            }
          }
        ]
      },
      {
        "panel": "itcc-pedcan",
        "name": "ITCC_PEAD",
        "version": "1.0.0",
        "group": "paediatric",
        "vendor": "itcc",
        "creator": "ITCC",
        "file": "paediatric/itcc/itcc-pedcan.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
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
          "hartwig-wgts-panel-3.0.0"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "amplification",
          "expression"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "disruption",
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:26146084",
      "type": "publication",
      "title": "Recurrent Fusion Genes in Gastric Cancer: CLDN18-ARHGAP26 Induces Loss of Epithelial Integrity.",
      "journal": "Cell reports",
      "year": 2015,
      "pmid": "26146084",
      "doi": "10.1016/j.celrep.2015.06.020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26146084/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29961079",
      "type": "publication",
      "title": "Prognostic significance of frequent CLDN18-ARHGAP26/6 fusion in gastric signet-ring cell cancer.",
      "journal": "Nature communications",
      "year": 2018,
      "pmid": "29961079",
      "doi": "10.1038/s41467-018-04907-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29961079/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30771244",
      "type": "publication",
      "title": "Enrichment of CLDN18-ARHGAP fusion gene in gastric cancers in young adults.",
      "journal": "Cancer science",
      "year": 2019,
      "pmid": "30771244",
      "doi": "10.1111/cas.13967",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30771244/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30195448",
      "type": "publication",
      "title": "Loss of Tight Junction Protein Claudin 18 Promotes Progressive Neoplasia Development in Mouse Stomach.",
      "journal": "Gastroenterology",
      "year": 2018,
      "pmid": "30195448",
      "doi": "10.1053/j.gastro.2018.08.041",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30195448/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31332482",
      "type": "publication",
      "title": "Dichotomous roles of claudins as tumor promoters or suppressors: lessons from knockout mice.",
      "journal": "Cellular and molecular life sciences : CMLS",
      "year": 2019,
      "pmid": "31332482",
      "doi": "10.1007/s00018-019-03238-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31332482/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:37068504",
      "type": "publication",
      "title": "Zolbetuximab plus mFOLFOX6 in patients with CLDN18.2-positive, HER2-negative, untreated, locally advanced unresectable or metastatic gastric or gastro-oesophageal junction adenocarcinoma (SPOTLIGHT): a multicentre, randomised, double-blind, phase 3 trial.",
      "journal": "Lancet (London, England)",
      "year": 2023,
      "pmid": "37068504",
      "doi": "10.1016/S0140-6736(23)00620-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37068504/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20164920",
      "type": "publication",
      "title": "The landscape of somatic copy-number alteration across human cancers.",
      "journal": "Nature",
      "year": 2010,
      "pmid": "20164920",
      "doi": "10.1038/nature08822",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20164920/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:oncokb/CLDN18",
      "type": "database",
      "title": "OncoKB curated cancer gene list — CLDN18 is absent from the 1,155-gene list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/cancer-genes",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:hgnc/CLDN18",
      "type": "database",
      "title": "HGNC — CLDN18, claudin 18, HGNC:2039, 3q22.3; previous symbol SFTPJ",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:2039",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
