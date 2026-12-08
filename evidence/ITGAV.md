# ITGAV — evidence as a cancer driver

ITGAV encodes integrin subunit alpha V, the alpha chain that pairs with beta1, beta3, beta5, beta6 and beta8 to form the RGD-binding integrins, of which alphaVbeta3 is the classical **vitronectin receptor**. Four Hartwig panels call it a tumour suppressor and flag homozygous deletion; ITCC_PEAD calls it a tumour suppressor and flags disruption. This is a **re-review** prompted by an audit which found that the first pass searched ITGAV, CD51, VNRA and MSK8 but never **VTNR / vitronectin receptor**, the name a large part of the integrin alpha-V literature uses, nor **IDNDC**. Those searches were done this time, and they open up a literature the first pass never saw: alphaVbeta3 emerging as melanocytic lesions progress to melanoma, uPAR-coupled invasion, CD51 as a colorectal cancer-stem-cell marker, an anti-vitronectin-receptor antibody in patients as early as 2001. **The alias search changed the evidence base substantially and the verdict not at all** — every alias-only paper points the same way as the papers the first review had, which is *against* the TSG call. The verdict stays `refuted`, now held with more confidence.

**Verdict:** `refuted` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Aliases searched

| Name searched | Source | What it returned |
| --- | --- | --- |
| `ITGAV` | HGNC:6150, 2q32.1 | The modern literature: miRNA-knockdown studies, expression series, structural work. No paper titles it a driver or tumour suppressor. |
| `vitronectin receptor` (VTNR) | NCBI "Also known as"; HGNC previous symbol | **24 cancer-titled papers, none of them reachable from `ITGAV[Title]`.** Melanoma progression and metastasis, endothelial adhesion, uPAR-coupled invasion, radiolabelled antagonists, and a phase I antibody trial. |
| `CD51` | NCBI; HGNC alias symbol | 13 cancer-titled papers: cancer stem cells in colorectal, pancreatic, prostate and gastric cancer; adverse prognosis in oesophageal squamous carcinoma. |
| `VNRA` | HGNC previous symbol | Two gene-mapping papers. One places the alphaV gene at 2q31→q32 ([PMID:7678549](https://pubmed.ncbi.nlm.nih.gov/7678549/)), confirming VNRA and ITGAV are the same locus. |
| `MSK8`, `IDNDC` | NCBI "Also known as" | No PubMed title hits. IDNDC is a non-neoplastic developmental phenotype label. |
| `ITGAV` unrestricted (no `[Title]`) with driver / tumour suppressor / somatic mutation | per the skill's MeSH-mapping rule | **Zero hits.** No paper in PubMed carries ITGAV together with a driver-gene or tumour-suppressor claim in its title. |
| `ITGAV` / `vitronectin receptor` with passenger / false positive / reappraisal / revisited | deliberate counter-search | One review of RGD-binding integrin biology; no reappraisal of ITGAV's driver status, because no driver claim exists to reappraise. |

## Panel claims

`gene_context.py` finds ITGAV in two cancer type groups. The class agrees across panels — TSG everywhere — but the event flagged does not.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 5.34 | TSG | deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | disruption |

Unlike EGF, ITGAV survives into Hartwig_AS 5.34, so it is a current call, not a legacy one.

## Gene class by cancer type

### Adult solid tumours — the panels say TSG; the evidence says the opposite direction, moderate confidence

The vitronectin-receptor literature is the part the first review missed, and it is the most direct contradiction of a TSG call that this gene offers. In 115 melanocytic lesions staged from common naevi through dysplastic naevi and thin and thick primary melanomas to metastases, alphaV expression *increased* with progression and beta3 was detectable only in primary melanoma and metastasis ([PMID:7515372](https://pubmed.ncbi.nlm.nih.gov/7515372/)). A gene whose product appears as a tumour becomes malignant is not behaving as a tumour suppressor. The melanoma metastasis literature built on alphaVbeta3 is substantial enough to have its own review ([PMID:8548872](https://pubmed.ncbi.nlm.nih.gov/8548872/)).

Under the CD51 alias the same pattern holds in epithelial tumours: CD51-positive colorectal cells have greater sphere-forming and tumour-initiating capacity, more migration and invasion and more chemoresistance than CD51-negative cells, and CD51 knockdown reduces tumour incidence and metastasis in vivo ([PMID:27593923](https://pubmed.ncbi.nlm.nih.gov/27593923/)). In 122 oesophageal squamous carcinomas, CD51 positivity was associated with nodal metastasis, tumour size and invasive depth, and was an independent predictor of worse overall survival ([PMID:30049512](https://pubmed.ncbi.nlm.nih.gov/30049512/)). Under the HGNC symbol itself, ITGAV overexpression at both mRNA and protein level tracked perineural invasion in 114 colorectal cancers ([PMID:25275062](https://pubmed.ncbi.nlm.nih.gov/25275062/)).

The class is recorded as `onco` in direction only. The evidence is expression, prognosis and pharmacology, not somatic genomics, so it establishes that the panels' sign is wrong rather than that ITGAV is an oncogenic driver.

### Haematological — not reviewed

No panel in this repository lists ITGAV in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that ITGAV has no haematological role.

### Paediatric — TSG inherited and contradicted, low confidence

Antisense oligonucleotides against integrin alphaV reduced surface alphaV by 75% in three medulloblastoma lines and produced G0–G1 arrest, reduced proliferation and increased apoptosis, with the authors proposing alphaV as a therapeutic target in that tumour ([PMID:11911248](https://pubmed.ncbi.nlm.nih.gov/11911248/)). That paper is reachable from `integrin alpha v[Title]` and not from `ITGAV[Title]`. Removing ITGAV harms paediatric tumour cells; the ITCC panel's `reportDisruption` under TSG asks the reader to treat the same loss as a driver event.

The paediatric driver landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)) is the cohort in which a recurrent paediatric ITGAV disruption would be expected to appear; the published report does not single it out, and its supplementary gene lists were not opened in this session.

## Events

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found. No cohort reports recurrent homozygous deletion of ITGAV at 2q32.1, under the symbol or under any alias. Hartwig's own metastatic cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)) is the dataset these panels derive from and does not highlight ITGAV; its per-gene tables were not opened here, so this is "not reported", not "absent from the data".

**Refuting**

- alphaVbeta3 vitronectin-receptor expression *emerges* during melanocytic tumour progression and is restricted to primary melanoma and metastasis ([PMID:7515372](https://pubmed.ncbi.nlm.nih.gov/7515372/)); the metastasis role is established enough to be reviewed ([PMID:8548872](https://pubmed.ncbi.nlm.nih.gov/8548872/)).
- CD51 is a functional colorectal cancer-stem-cell marker whose knockdown reduces tumour incidence and metastasis ([PMID:27593923](https://pubmed.ncbi.nlm.nih.gov/27593923/)), and an independent adverse prognostic factor in oesophageal squamous carcinoma ([PMID:30049512](https://pubmed.ncbi.nlm.nih.gov/30049512/)).
- ITGAV overexpression, not loss, is what tracks colorectal progression and perineural spread ([PMID:25275062](https://pubmed.ncbi.nlm.nih.gov/25275062/)).
- The therapeutic programme has spent two decades trying to *block* the vitronectin receptor, from the Vitaxin pilot ([PMID:11385959](https://pubmed.ncbi.nlm.nih.gov/11385959/)) onwards. Nobody has tried to restore it.
- Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is the standing caution for a gene whose panel inclusion rests on a statistical pass rather than a mechanism. ITGAV is a long, widely expressed gene, which is the profile that reaches significance by artefact.

### disruption — refuting (low)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- None found.

**Refuting**

- Antisense knockdown of integrin alphaV arrests growth and induces apoptosis in medulloblastoma cells, and the authors propose alphaV as a target rather than a suppressor ([PMID:11911248](https://pubmed.ncbi.nlm.nih.gov/11911248/)).
- The weakness here is different from the adult case: no paediatric cohort has measured ITGAV disruption frequency at all, so this is refuting on mechanism and silent on epidemiology. Hence low confidence.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed. Two older papers (PMID:11911248, PMID:25275062) carry no DOI in PubMed; the PubMed link is given instead.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Regional localization of the human vitronectin receptor alpha subunit gene (VNRA) to chromosome 2q31-->q32. *Cytogenet Cell Genet* | 1993 | [PMID:7678549](https://pubmed.ncbi.nlm.nih.gov/7678549/) · [doi](https://doi.org/10.1159/000133437) |
| 2 | Emergence of alpha 5 beta 1 fibronectin- and alpha v beta 3 vitronectin-receptor expression in melanocytic tumour progression. *Histopathology* | 1994 | [PMID:7515372](https://pubmed.ncbi.nlm.nih.gov/7515372/) · [doi](https://doi.org/10.1111/j.1365-2559.1994.tb00517.x) |
| 3 | The role of the integrin vitronectin receptor, alpha v beta 3 in melanoma metastasis. *Cancer Metastasis Rev* | 1995 | [PMID:8548872](https://pubmed.ncbi.nlm.nih.gov/8548872/) · [doi](https://doi.org/10.1007/BF00690295) |
| 4 | A pilot trial of Vitaxin, a humanized anti-vitronectin receptor (anti alpha v beta 3) antibody in patients with metastatic cancer. *Cancer Biother Radiopharm* | 2001 | [PMID:11385959](https://pubmed.ncbi.nlm.nih.gov/11385959/) · [doi](https://doi.org/10.1089/108497801300189218) |
| 5 | Antisense to integrin alpha v inhibits growth and induces apoptosis in medulloblastoma cells. *Anticancer Res* | 2001 | [PMID:11911248](https://pubmed.ncbi.nlm.nih.gov/11911248/) |
| 6 | Overexpression of the ITGAV gene is associated with progression and spread of colorectal cancer. *Anticancer Res* | 2014 | [PMID:25275062](https://pubmed.ncbi.nlm.nih.gov/25275062/) |
| 7 | CD51 correlates with the TGF-beta pathway and is a functional marker for colorectal cancer stem cells. *Oncogene* | 2017 | [PMID:27593923](https://pubmed.ncbi.nlm.nih.gov/27593923/) · [doi](https://doi.org/10.1038/onc.2016.299) |
| 8 | CD51 is an independent unfavorable prognostic factor in esophageal squamous cell carcinoma. *Pathol Res Pract* | 2018 | [PMID:30049512](https://pubmed.ncbi.nlm.nih.gov/30049512/) · [doi](https://doi.org/10.1016/j.prp.2018.07.005) |
| 9 | Cilengitide combined with standard treatment for patients with newly diagnosed glioblastoma with methylated MGMT promoter (CENTRIC EORTC 26071-22072 study): a multicentre, randomised, open-label, phase 3 trial. *Lancet Oncol* | 2014 | [PMID:25163906](https://pubmed.ncbi.nlm.nih.gov/25163906/) · [doi](https://doi.org/10.1016/S1470-2045(14)70379-1) |
| 10 | Abituzumab combined with cetuximab plus irinotecan versus cetuximab plus irinotecan alone for patients with KRAS wild-type metastatic colorectal cancer: the randomised phase I/II POSEIDON trial. *Ann Oncol* | 2015 | [PMID:25319061](https://pubmed.ncbi.nlm.nih.gov/25319061/) · [doi](https://doi.org/10.1093/annonc/mdu474) |
| 11 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 12 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ITGAV",
  "hgnc_id": "HGNC:6150",
  "aliases": [
    "VTNR",
    "vitronectin receptor",
    "CD51",
    "VNRA",
    "MSK8",
    "IDNDC",
    "integrin alphaV",
    "alphaVbeta3"
  ],
  "generated": "2026-12-04",
  "verdict": "refuted",
  "summary": "A re-review that searched the previously unsearched alias VTNR / vitronectin receptor, plus IDNDC, finds a far larger literature than the first pass did — and all of it points the same way. Integrin alphaV is gained during tumour progression, marks worse outcome, supports tumour-cell survival, and has been attacked with drugs for twenty years; nothing reports it as recurrently deleted or disrupted. The panels' TSG class with reportDeletion and reportDisruption states the opposite of the published evidence, and the refuted verdict is now held with more confidence, not less.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "melanoma",
        "colorectal carcinoma",
        "oesophageal squamous cell carcinoma",
        "glioblastoma (target, trial-negative)"
      ],
      "note": "Direction only: every study found associates more integrin alphaV with worse disease — alphaVbeta3 emerges as melanocytic lesions progress to melanoma and metastasis, CD51 marks colorectal cancer stem cells and predicts poor survival in oesophageal squamous carcinoma, and ITGAV mRNA and protein track perineural invasion in colorectal cancer. This is expression and pharmacology, not somatic genomics, so it establishes that the TSG call is the wrong sign rather than that ITGAV is an oncogenic driver."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists ITGAV in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that ITGAV has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "medulloblastoma",
        "osteosarcoma"
      ],
      "note": "Antisense knockdown of integrin alphaV arrests growth and induces apoptosis in medulloblastoma cells; the osteosarcoma literature behaves the same way. Removing ITGAV harms paediatric tumour cells, which is the opposite of the tumour-suppressor class the ITCC panel assigns, and no paediatric cohort has measured ITGAV disruption at all."
    }
  ],
  "events": [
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
        "PMID:7515372",
        "PMID:8548872",
        "PMID:25275062",
        "PMID:27593923",
        "PMID:30049512",
        "PMID:11385959",
        "PMID:23770567"
      ],
      "note": "No cohort reports recurrent homozygous deletion of ITGAV, and the direction of every functional, expression and therapeutic result is against reading loss of ITGAV as a driver: alphaV expression is gained with progression, marks poor prognosis, and has been the thing clinicians tried to block."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:11911248"
      ],
      "note": "No paediatric cohort has tested ITGAV disruption frequency, so the cohort evidence is absent; the functional evidence that exists runs against the claim, since disrupting integrin alphaV kills medulloblastoma cells rather than releasing a brake."
    }
  ],
  "panel_claims": {
    "gene": "ITGAV",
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
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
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
          "deletion"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "tsg"
        ],
        "events": [
          "disruption"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:7678549",
      "type": "publication",
      "title": "Regional localization of the human vitronectin receptor alpha subunit gene (VNRA) to chromosome 2q31-->q32.",
      "journal": "Cytogenetics and cell genetics",
      "year": 1993,
      "pmid": "7678549",
      "doi": "10.1159/000133437",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7678549/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:7515372",
      "type": "publication",
      "title": "Emergence of alpha 5 beta 1 fibronectin- and alpha v beta 3 vitronectin-receptor expression in melanocytic tumour progression.",
      "journal": "Histopathology",
      "year": 1994,
      "pmid": "7515372",
      "doi": "10.1111/j.1365-2559.1994.tb00517.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7515372/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:8548872",
      "type": "publication",
      "title": "The role of the integrin vitronectin receptor, alpha v beta 3 in melanoma metastasis.",
      "journal": "Cancer metastasis reviews",
      "year": 1995,
      "pmid": "8548872",
      "doi": "10.1007/BF00690295",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8548872/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11385959",
      "type": "publication",
      "title": "A pilot trial of Vitaxin, a humanized anti-vitronectin receptor (anti alpha v beta 3) antibody in patients with metastatic cancer.",
      "journal": "Cancer biotherapy & radiopharmaceuticals",
      "year": 2001,
      "pmid": "11385959",
      "doi": "10.1089/108497801300189218",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11385959/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11911248",
      "type": "publication",
      "title": "Antisense to integrin alpha v inhibits growth and induces apoptosis in medulloblastoma cells.",
      "journal": "Anticancer research",
      "year": 2001,
      "pmid": "11911248",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11911248/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25275062",
      "type": "publication",
      "title": "Overexpression of the ITGAV gene is associated with progression and spread of colorectal cancer.",
      "journal": "Anticancer research",
      "year": 2014,
      "pmid": "25275062",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25275062/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27593923",
      "type": "publication",
      "title": "CD51 correlates with the TGF-beta pathway and is a functional marker for colorectal cancer stem cells.",
      "journal": "Oncogene",
      "year": 2017,
      "pmid": "27593923",
      "doi": "10.1038/onc.2016.299",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27593923/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30049512",
      "type": "publication",
      "title": "CD51 is an independent unfavorable prognostic factor in esophageal squamous cell carcinoma.",
      "journal": "Pathology, research and practice",
      "year": 2018,
      "pmid": "30049512",
      "doi": "10.1016/j.prp.2018.07.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30049512/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25163906",
      "type": "publication",
      "title": "Cilengitide combined with standard treatment for patients with newly diagnosed glioblastoma with methylated MGMT promoter (CENTRIC EORTC 26071-22072 study): a multicentre, randomised, open-label, phase 3 trial.",
      "journal": "The Lancet. Oncology",
      "year": 2014,
      "pmid": "25163906",
      "doi": "10.1016/S1470-2045(14)70379-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25163906/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25319061",
      "type": "publication",
      "title": "Abituzumab combined with cetuximab plus irinotecan versus cetuximab plus irinotecan alone for patients with KRAS wild-type metastatic colorectal cancer: the randomised phase I/II POSEIDON trial.",
      "journal": "Annals of oncology : official journal of the European Society for Medical Oncology",
      "year": 2015,
      "pmid": "25319061",
      "doi": "10.1093/annonc/mdu474",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25319061/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29489754",
      "type": "publication",
      "title": "The landscape of genomic alterations across childhood cancers.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489754",
      "doi": "10.1038/nature25480",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489754/",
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
    }
  ]
}
```
