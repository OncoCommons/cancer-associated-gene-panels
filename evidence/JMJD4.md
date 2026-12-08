# JMJD4 — evidence as a cancer driver

JMJD4 encodes a 2-oxoglutarate- and Fe(II)-dependent oxygenase that hydroxylates the invariant lysine of the eRF1 NIKS motif, a modification required for optimal translational termination. Four Hartwig adult solid panels, including the current 5.34, list it as a tumour suppressor with five flags: hotspot, missense, truncating, disruption and deletion. The entire JMJD4 literature is 18 papers, of which 8 touch cancer at all. None reports recurrent somatic JMJD4 mutation or deletion in any tumour cohort. What does exist points the other way or nowhere: Jmjd4-knockout mice are born at a normal Mendelian ratio and the gene is dispensable for murine development; high JMJD4 expression — not loss — is associated with shorter survival in colon adenocarcinoma and in clear cell renal cell carcinoma, with overexpression promoting proliferation and invasion in vitro; and in liver, JMJD4 demethylase activity on RIG-I is protective against hepatocarcinogenesis, which is the only result in the file that runs in a tumour-suppressor direction. This is not a gene where the evidence is balanced. It is a gene where there is almost no evidence, and a TSG call with five report flags is a confident claim built on nothing published.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-03 · **Panels listing it:** 4

## Panel claims

`gene_context.py` finds JMJD4 in one group only, with all four panels making the identical claim.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 5.34 | TSG | hotspot, missense, truncating (`reportNonsense` + `reportSplice`), disruption, deletion |

The panels agree with each other, so there is no internal contradiction to adjudicate — which means the agenda for this file is simply: is any of this published? JMJD4 is absent from Hartwig_AS 3.0.0, from TSO500_AS 2.3.0, from the IntOGen haematological panel and from ITCC_PEAD. As with KANSL1, the gene went out at 3.0.0 and came back at 5.34 with the same five flags.

## Gene class by cancer type

### Adult solid tumours — the panels say TSG; the literature supports no class at all, and what there is leans the other way

*What the gene does.* JMJD4 catalyses carbon-4 lysyl hydroxylation of eRF1 at the invariant lysine of the NIKS motif, and that modification is required for optimal translational termination efficiency ([PMID:24486019](https://pubmed.ncbi.nlm.nih.gov/24486019/)). This is a housekeeping modification of the translational release factor complex, not a growth-control pathway. It is a member of a distinct subfamily of small JMJD proteins that hydroxylate proteins and RNA rather than demethylating histones; the subfamily as a whole has been reviewed in the context of cancer and oncometabolites, but that review treats these enzymes as potential drug targets rather than as established drivers ([PMID:31034925](https://pubmed.ncbi.nlm.nih.gov/31034925/)).

*The loss-of-function test has been done, in mice, and it is negative.* Jmjd4-null embryonic stem cells show normal colony morphology and maintain normal expression of pluripotency genes, and Jmjd4-knockout embryos are born at a normal Mendelian ratio; JMJD4 is dispensable in murine development ([PMID:27147518](https://pubmed.ncbi.nlm.nih.gov/27147518/)). That study was not looking for tumours, so it is not a tumour-suppressor experiment — but a germline knockout with no reported phenotype is weak ground on which to build a two-hit tumour suppressor model.

*The two cancer cohort-style studies run opposite to the panel's direction.* In colon adenocarcinoma, JMJD4 protein expression is significantly higher in tumour than in adjacent normal tissue across 59 paired samples, differs by histological grade and M-class, and higher JMJD4 mRNA or protein is significantly associated with *poor* survival on univariate and multivariate analysis ([PMID:30029884](https://pubmed.ncbi.nlm.nih.gov/30029884/)). In clear cell renal cell carcinoma, JMJD4 is higher in cancerous than normal tissue, high expression is associated with poorer overall survival (HR 1.563), and in vitro experiments showed high JMJD4 significantly promotes invasion, clonogenicity and proliferation ([PMID:34980950](https://pubmed.ncbi.nlm.nih.gov/34980950/)). Both are modest studies of the TCGA-mining and tissue-microarray genre, and neither demonstrates a driver role. But both describe an oncogene-shaped pattern — more JMJD4, worse outcome — and the panel asserts a tumour suppressor.

*One result does point the panel's way, in a narrow setting.* In mouse models of hepatocarcinogenesis, JMJD4-mediated demethylation of RIG-I suppresses IL-6-STAT3 signalling; constitutively methylated RIG-I promotes cholesterol synthesis and steatosis, and the authors conclude that JMJD4-demethylated RIG-I prevents both necroinflammation-induced and NASH-induced hepatocarcinogenesis ([PMID:36333807](https://pubmed.ncbi.nlm.nih.gov/36333807/)). Read as a claim about JMJD4, this is the one publication consistent with a tumour-suppressive function — in liver, through an indirect mechanism, in mice, with the primary subject of the paper being RIG-I rather than JMJD4. It does not support a pan-solid TSG call with a deletion flag, and it directly contradicts the colon and kidney results about the direction of effect.

The class recorded here is `tsg` with `low` confidence, meaning: this is the panel's claim, one indirect mouse study is consistent with it, two human tumour series contradict its direction, and no cohort has tested it. The honest reading is that JMJD4's role in cancer is unknown.

### Haematological — not reviewed

No panel in this repository lists JMJD4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that JMJD4 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists JMJD4 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that JMJD4 has no paediatric role.

## Events

### truncating — refuting (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Jmjd4-knockout mice are born at a normal Mendelian ratio and Jmjd4-null ESCs differentiate normally; JMJD4 is dispensable in murine development — [PMID:27147518](https://pubmed.ncbi.nlm.nih.gov/27147518/)
- Higher JMJD4 expression, not loss, is associated with poor survival in colon adenocarcinoma — [PMID:30029884](https://pubmed.ncbi.nlm.nih.gov/30029884/)
- Higher JMJD4 expression is associated with poorer overall survival in clear cell renal cell carcinoma, and overexpression promotes invasion and proliferation in vitro — [PMID:34980950](https://pubmed.ncbi.nlm.nih.gov/34980950/)

No cancer cohort reporting recurrent somatic JMJD4 nonsense, frameshift or splice variants was found. `reportNonsense` and `reportSplice` under `likelihoodType=TSG` assert that a truncating JMJD4 variant means the loss of a tumour suppressor. The evidence available describes the opposite polarity of association in the two human tumour types where JMJD4 has been measured, and a complete germline knockout that produces a normal mouse. The direction is recorded as `refuting` rather than `untested` because these publications are informative against the claim, not merely silent — but confidence is `low`, because none of them is a direct test of somatic JMJD4 truncation in a tumour cohort.

### deletion — refuting (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- JMJD4 is dispensable for murine development; germline knockout produces normal Mendelian ratios — [PMID:27147518](https://pubmed.ncbi.nlm.nih.gov/27147518/)
- Elevated rather than reduced JMJD4 marks worse outcome in colon adenocarcinoma — [PMID:30029884](https://pubmed.ncbi.nlm.nih.gov/30029884/) — and in clear cell renal cell carcinoma — [PMID:34980950](https://pubmed.ncbi.nlm.nih.gov/34980950/)

No cohort reporting recurrent somatic JMJD4 deletion in cancer was found. A homozygous-deletion flag is the strongest form of a tumour suppressor claim, and it is the one with least support here.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No recurrent somatic JMJD4 hotspot residue has been published. `JMJD4` as a free-text search returns 18 papers in total across all of PubMed; none describes a recurrent mutated residue in cancer. A hotspot flag on a TSG row is already an unusual combination; here there is nothing behind it in either sense.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No cancer cohort reporting recurrent somatic JMJD4 missense was found. The only functionally characterised residues in the gene are those of its 2-oxoglutarate/Fe(II) oxygenase active site, defined in the eRF1 hydroxylation work ([PMID:24486019](https://pubmed.ncbi.nlm.nih.gov/24486019/)), and no cancer-associated variants at them have been reported.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent structural disruption of JMJD4 in cancer was found, and no JMJD4 fusion has been described.

## Evidence against

Searched deliberately, and this gene is small enough that the search was exhaustive rather than sampled. `JMJD4` across all PubMed fields returns 18 papers in total; `JMJD4 AND (cancer OR tumor OR tumour OR carcinoma OR oncogene)` returns 8, and all of the cancer-relevant ones are cited in this file. There is therefore no hidden literature: the empty supporting column is a complete reading of the field, not a sampling failure.

No paper was found arguing explicitly that JMJD4 is a passenger, because no paper was found arguing it is a driver — there is no claim in the literature for anyone to have rebutted. The Lawrence 2013 argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is the right general frame for a gene whose only support is recurrence in a single cohort, and it is the frame to apply here, because the panel's TSG call appears to rest on exactly that kind of inference and no published cohort has replicated it. JMJD4 is not notably long, which removes one of Lawrence's covariates, but the general caution about genes reaching significance in a single large cohort without independent support applies directly.

JMJD4 does not appear among the findings reported for the Hartwig metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)), the cohort from which these panels derive, nor among the TCGA consensus driver genes ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)).

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session. Citation metadata from PubMed.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Optimal translational termination requires C4 lysyl hydroxylation of eRF1. *Molecular cell* | 2014 | [PMID:24486019](https://pubmed.ncbi.nlm.nih.gov/24486019/) · [doi](https://doi.org/10.1016/j.molcel.2013.12.028) |
| 2 | Mouse JMJD4 is dispensable for embryogenesis. *Molecular reproduction and development* | 2016 | [PMID:27147518](https://pubmed.ncbi.nlm.nih.gov/27147518/) · [doi](https://doi.org/10.1002/mrd.22654) |
| 3 | Correlation between high expression levels of jumonji domain-containing 4 and short survival in cases of colon adenocarcinoma. *Biochemical and biophysical research communications* | 2018 | [PMID:30029884](https://pubmed.ncbi.nlm.nih.gov/30029884/) · [doi](https://doi.org/10.1016/j.bbrc.2018.07.061) |
| 4 | High Expression of JMJD4 Is a Potential Diagnostic and Prognostic Marker of Renal Cell Carcinoma. *Disease markers* | 2021 | [PMID:34980950](https://pubmed.ncbi.nlm.nih.gov/34980950/) · [doi](https://doi.org/10.1155/2021/9573540) |
| 5 | JMJD4-demethylated RIG-I prevents hepatic steatosis and carcinogenesis. *Journal of hematology & oncology* | 2022 | [PMID:36333807](https://pubmed.ncbi.nlm.nih.gov/36333807/) · [doi](https://doi.org/10.1186/s13045-022-01381-6) |
| 6 | The small members of the JMJD protein family: Enzymatic jewels or jinxes? *Biochimica et biophysica acta. Reviews on cancer* | 2019 | [PMID:31034925](https://pubmed.ncbi.nlm.nih.gov/31034925/) · [doi](https://doi.org/10.1016/j.bbcan.2019.04.002) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 8 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 9 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "JMJD4",
  "hgnc_id": "",
  "aliases": [
    "jumonji domain containing 4"
  ],
  "generated": "2026-12-03",
  "verdict": "insufficient",
  "summary": "The entire JMJD4 literature is 18 papers and none reports recurrent somatic JMJD4 mutation or deletion in any tumour cohort, so the TSG call with five report flags on four Hartwig adult solid panels has no published basis. What evidence exists mostly runs the other way: Jmjd4-knockout mice are born at normal Mendelian ratios, and high rather than low JMJD4 expression marks worse survival in colon adenocarcinoma and clear cell renal cell carcinoma, with overexpression promoting proliferation and invasion.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Recorded as tsg because that is the panels' claim, but the confidence is low in the strong sense: no cohort has tested it. JMJD4 is a 2-oxoglutarate/Fe(II) oxygenase that hydroxylates the eRF1 NIKS lysine for efficient translational termination, a housekeeping function. One indirect murine study is consistent with a suppressive role in liver, where JMJD4-demethylated RIG-I prevents hepatocarcinogenesis; two human tumour series describe the opposite direction, with high JMJD4 expression marking worse outcome in colon and renal cancer; and germline Jmjd4 knockout mice are developmentally normal. The honest reading is that JMJD4's role in cancer is unknown."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists JMJD4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that JMJD4 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists JMJD4 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that JMJD4 has no paediatric role."
    }
  ],
  "events": [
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
        "PMID:27147518",
        "PMID:30029884",
        "PMID:34980950"
      ],
      "note": "No cancer cohort reporting recurrent somatic JMJD4 nonsense, frameshift or splice variants was found. reportNonsense and reportSplice under likelihoodType=TSG assert that a truncating JMJD4 variant means loss of a tumour suppressor, but the complete germline knockout produces a developmentally normal mouse born at Mendelian ratios, and in both human tumour types where JMJD4 has been measured it is elevated rather than lost in tumours and elevation marks worse survival. Recorded as refuting rather than untested because these results are informative against the claim, with low confidence because none is a direct test of somatic JMJD4 truncation in a cohort."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:27147518",
        "PMID:30029884",
        "PMID:34980950"
      ],
      "note": "No cohort reporting recurrent somatic JMJD4 deletion in cancer was found. A homozygous deletion flag is the strongest possible form of a tumour suppressor claim and it has the least support here: the gene is dispensable for murine development, and the two human studies describe elevated rather than reduced JMJD4 in tumours with elevation associated with poorer outcome."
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
      "refuting": [],
      "note": "No recurrent somatic JMJD4 hotspot residue has been published. A free-text search for JMJD4 across all of PubMed returns 18 papers in total and none describes a recurrent mutated residue in cancer. A hotspot flag on a TSG row is an unusual combination to begin with, and here there is nothing behind it either way."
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
      "note": "No cancer cohort reporting recurrent somatic JMJD4 missense was found. The only functionally characterised residues in the protein are those of its 2-oxoglutarate/Fe(II) oxygenase active site, defined in the eRF1 hydroxylation work, and no cancer-associated variants at them have been reported."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent structural disruption of JMJD4 in cancer was found, and no JMJD4 fusion has been described in any setting."
    }
  ],
  "panel_claims": {
    "gene": "JMJD4",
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
      "id": "PMID:24486019",
      "type": "publication",
      "title": "Optimal translational termination requires C4 lysyl hydroxylation of eRF1.",
      "journal": "Molecular cell",
      "year": 2014,
      "pmid": "24486019",
      "doi": "10.1016/j.molcel.2013.12.028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24486019/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27147518",
      "type": "publication",
      "title": "Mouse JMJD4 is dispensable for embryogenesis.",
      "journal": "Molecular reproduction and development",
      "year": 2016,
      "pmid": "27147518",
      "doi": "10.1002/mrd.22654",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27147518/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30029884",
      "type": "publication",
      "title": "Correlation between high expression levels of jumonji domain-containing 4 and short survival in cases of colon adenocarcinoma.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2018,
      "pmid": "30029884",
      "doi": "10.1016/j.bbrc.2018.07.061",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30029884/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:34980950",
      "type": "publication",
      "title": "High Expression of JMJD4 Is a Potential Diagnostic and Prognostic Marker of Renal Cell Carcinoma.",
      "journal": "Disease markers",
      "year": 2021,
      "pmid": "34980950",
      "doi": "10.1155/2021/9573540",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34980950/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:36333807",
      "type": "publication",
      "title": "JMJD4-demethylated RIG-I prevents hepatic steatosis and carcinogenesis.",
      "journal": "Journal of hematology & oncology",
      "year": 2022,
      "pmid": "36333807",
      "doi": "10.1186/s13045-022-01381-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36333807/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31034925",
      "type": "publication",
      "title": "The small members of the JMJD protein family: Enzymatic jewels or jinxes?",
      "journal": "Biochimica et biophysica acta. Reviews on cancer",
      "year": 2019,
      "pmid": "31034925",
      "doi": "10.1016/j.bbcan.2019.04.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31034925/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29625053",
      "type": "publication",
      "title": "Comprehensive Characterization of Cancer Driver Genes and Mutations.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    }
  ]
}
```
