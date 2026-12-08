# FAP — evidence as a cancer driver

FAP is fibroblast activation protein alpha (seprase, 2q24.2), a cell-surface serine protease. Five panels in this repository list it as an oncogene and ask for amplification to be reported; Hartwig_AS 3.0.0 adds high expression. The literature on FAP is large, but almost none of it is about FAP as a somatic driver. What it establishes instead is that FAP is a marker of the *reactive stroma* — it is induced in cancer-associated fibroblasts and is absent from the malignant epithelial cells themselves — which means a high-FAP tumour is reporting on its fibroblasts, not on its cancer genome. No published cohort nominates FAP as a driver gene, no study of FAP amplification in human tumours was found, and the one experiment that put FAP into cancer cells and asked what it did found that it *abrogated* tumorigenicity. That is the caveat to carry into everything below.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-02 · **Panels listing it:** 5

A note on the symbol before anything else: in the clinical literature "FAP" far more often means *familial adenomatous polyposis*, the APC-driven syndrome, than this gene. Any search, and any reading of a panel row, has to disambiguate. The searches behind this file used `fibroblast activation protein`, `FAPalpha` and `seprase`, not the bare symbol.

## Panel claims

`gene_context.py` finds FAP in two cancer type groups. Every panel that lists it calls it ONCO, so there is no class disagreement to resolve — the disagreement is between the panels and the literature.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | amplification, expression |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | amplification |

FAP is **absent from Hartwig_AS 5.34** and present from 2.0.0 onwards: it was added, not inherited. `reportHighExpression` appears only in 3.0.0, which is also the first release with the wider column layout, so the expression flag may be a consequence of the schema change rather than a separate evidence decision. TSO500_AS and the IntOGen haematological panel do not list FAP at all.

## Gene class by cancer type

### Adult solid tumours — ONCO claimed, low confidence

The panels' ONCO call has one strand of positive support and one strand directly against it, and neither is cohort genomics.

For: ectopic FAP in cancer cells increases growth. Breast cancer cells engineered to express FAP formed rapidly growing tumours in SCID mice, degraded matrix more extensively and were more invasive, and a catalytically dead mutant did the same — so the effect is non-enzymatic [PMID:21604185](https://pubmed.ncbi.nlm.nih.gov/21604185/). FAPα promotes ovarian cancer cell proliferation, migration and invasion through integrin α3β1/uPAR and Rac1 signalling [PMID:23778090](https://pubmed.ncbi.nlm.nih.gov/23778090/).

Against: the same experiment in melanoma gave the opposite answer. FAP expression is *silenced* in proliferating melanocytic cells during malignant transformation, and expressing FAP — or a serine-mutant FAP — at physiological levels in mouse melanoma cells abrogated tumorigenicity. The paper's title is "FAPalpha ... is a tumor suppressor" [PMID:15133496](https://pubmed.ncbi.nlm.nih.gov/15133496/).

Underneath both is the original description, which is still the most load-bearing observation for a panel: the F19 antigen (FAP) is absent from normal *and* malignant epithelial cells and is induced in the reactive mesenchyme of epithelial tumours — present in the stroma of 18/18 colorectal, 14/14 breast, 21/21 ovarian and 13/13 lung carcinomas studied, and not in the carcinoma cells [PMID:2402505](https://pubmed.ncbi.nlm.nih.gov/2402505/). A gene the tumour cell does not express is a poor candidate for a tumour-cell oncogene.

### Haematological — not reviewed

No panel in this repository lists FAP in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that FAP has no haematological role.

### Paediatric — ONCO claimed, low confidence (no evidence either way)

No publication on FAP in paediatric cancer was found: `fibroblast activation protein[Title]` combined with `pediatric`, `paediatric` or `childhood` returns nothing. The paediatric amplification flag is an adult call carried across, and the adult call is itself unsupported. FAP does not appear in the discussion of the 961-tumour childhood cancer landscape that defines the paediatric driver set this panel works against [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/).

## Events

### amplification — mixed (low)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- Ectopic FAP expression increased tumour growth and invasion of breast cancer cells, non-enzymatically — i.e. more FAP protein can be pro-tumorigenic in a cancer cell. *Clin Exp Metastasis* 2011 — [PMID:21604185](https://pubmed.ncbi.nlm.nih.gov/21604185/)
- FAPα promotes ovarian cancer cell proliferation and invasion. *Exp Mol Pathol* 2013 — [PMID:23778090](https://pubmed.ncbi.nlm.nih.gov/23778090/)

**Refuting**

- FAP is absent from malignant epithelial cells; the signal in carcinomas comes from reactive stromal fibroblasts. *PNAS* 1990 — [PMID:2402505](https://pubmed.ncbi.nlm.nih.gov/2402505/)
- Physiological-level FAP expression abrogated tumorigenicity of melanoma cells; FAP is silenced during malignant transformation of melanocytes. *Oncogene* 2004 — [PMID:15133496](https://pubmed.ncbi.nlm.nih.gov/15133496/)

Both sides here are cell-line overexpression work, which is why the confidence is low and the supporting entries are about FAP dosage rather than about amplification. The direct claim — that *FAP amplification* recurs in human tumours and selects for anything — has no literature at all behind it: `FAP[Title] AND amplification[Title]` returns zero results, and no study of the 2q24.2 region as a recurrent amplicon surfaced. The two landmark references the Hartwig panels are built against do not nominate FAP: it is not among the 299 consensus driver genes discussed in the TCGA PanCancer driver analysis [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) and it is not reported as a driver in the metastatic whole-genome cohort [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/).

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- ⁶⁸Ga-FAPI PET/CT quantified high tumour uptake across 28 different kinds of cancer; FAP is overexpressed in a wide range of tumour entities. *J Nucl Med* 2019 — [PMID:30954939](https://pubmed.ncbi.nlm.nih.gov/30954939/)
- Pooled analysis associating high FAP-α expression with distant metastasis, lymph node metastasis and vascular and neural invasion. *Front Oncol* 2024 — [PMID:38751814](https://pubmed.ncbi.nlm.nih.gov/38751814/)

**Refuting**

- The expression is stromal, not tumour-cell: FAP is induced in reactive mesenchyme and absent from the carcinoma cells. *PNAS* 1990 — [PMID:2402505](https://pubmed.ncbi.nlm.nih.gov/2402505/)
- FAP-expressing stromal cells made up only about 2% of cells in established Lewis lung carcinomas, and ablating them — not the cancer cells — caused tumour necrosis. *Science* 2010 — [PMID:21051638](https://pubmed.ncbi.nlm.nih.gov/21051638/)

This is the one FAP claim with solid evidence behind it, and it is solid for a reason the panel does not state. High FAP expression in a bulk tumour transcriptome is real, reproducible, clinically exploited (FAPI PET, FAP-targeted radioligand therapy) and prognostically meaningful. It is also a readout of cancer-associated fibroblast content. Reported next to amplifications and hotspots under an ONCO heading, it will be read as a tumour-cell driver event, which is what the 1990 and 2010 papers say it is not.

## Evidence against

Searched on purpose, not incidentally. `FAPalpha[Title] AND tumor suppressor[Title]` found the melanoma study that is the clearest published argument against the ONCO call [PMID:15133496](https://pubmed.ncbi.nlm.nih.gov/15133496/). `FAP[Title] AND amplification[Title]` returned nothing, which is itself the finding for the main event flag. The gene was tested against the standard significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/): FAP has no published recurrence p-value to defend, so the argument cannot be answered either way — there is nothing to test. Searches for FAP in paediatric cancer returned nothing.

What the counter-search did *not* find is a paper explicitly arguing that FAP is a passenger. The case against the ONCO call is built from the stromal-localisation and functional literature, not from a reappraisal, which is why the verdict is `insufficient` rather than `refuted`.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Cell surface glycoprotein of reactive stromal fibroblasts as a potential antibody target in human epithelial cancers *PNAS* | 1990 | [PMID:2402505](https://pubmed.ncbi.nlm.nih.gov/2402505/) · [doi](https://doi.org/10.1073/pnas.87.18.7235) |
| 2 | FAPalpha, a surface peptidase expressed during wound healing, is a tumor suppressor *Oncogene* | 2004 | [PMID:15133496](https://pubmed.ncbi.nlm.nih.gov/15133496/) · [doi](https://doi.org/10.1038/sj.onc.1207730) |
| 3 | Suppression of antitumor immunity by stromal cells expressing fibroblast activation protein-alpha *Science* | 2010 | [PMID:21051638](https://pubmed.ncbi.nlm.nih.gov/21051638/) · [doi](https://doi.org/10.1126/science.1195300) |
| 4 | Fibroblast activation protein-α promotes tumor growth and invasion of breast cancer cells through non-enzymatic functions *Clin Exp Metastasis* | 2011 | [PMID:21604185](https://pubmed.ncbi.nlm.nih.gov/21604185/) · [doi](https://doi.org/10.1007/s10585-011-9392-x) |
| 5 | Fibroblast activation protein-α promotes ovarian cancer cell proliferation and invasion via extracellular and intracellular signaling mechanisms *Exp Mol Pathol* | 2013 | [PMID:23778090](https://pubmed.ncbi.nlm.nih.gov/23778090/) · [doi](https://doi.org/10.1016/j.yexmp.2013.06.007) |
| 6 | ⁶⁸Ga-FAPI PET/CT: Tracer Uptake in 28 Different Kinds of Cancer *J Nucl Med* | 2019 | [PMID:30954939](https://pubmed.ncbi.nlm.nih.gov/30954939/) · [doi](https://doi.org/10.2967/jnumed.119.227967) |
| 7 | Association of future cancer metastases with fibroblast activation protein-α: a systematic review and meta-analysis *Front Oncol* | 2024 | [PMID:38751814](https://pubmed.ncbi.nlm.nih.gov/38751814/) · [doi](https://doi.org/10.3389/fonc.2024.1339050) |
| 8 | Comprehensive Characterization of Cancer Driver Genes and Mutations *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 9 | Pan-cancer whole-genome analyses of metastatic solid tumours *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 10 | The landscape of genomic alterations across childhood cancers *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "FAP",
  "hgnc_id": "HGNC:3590",
  "aliases": [
    "FAPA",
    "SEPRASE",
    "DPPIV",
    "Fibroblast activation protein alpha"
  ],
  "generated": "2026-12-02",
  "verdict": "insufficient",
  "summary": "FAP is a marker of cancer-associated fibroblasts, not a demonstrated tumour-cell driver: it is absent from malignant epithelial cells, no published cohort nominates it as a driver gene, and no study of FAP amplification in human tumours was found. The one flag with real evidence behind it is high expression, and that expression is stromal.",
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
        "ovarian",
        "colorectal",
        "lung"
      ],
      "note": "ONCO is the only class with any positive support — ectopic FAP raised growth and invasion of breast and ovarian cancer lines — but no cohort nominates FAP as a driver, the protein is absent from malignant epithelial cells, and the one melanoma experiment found tumour suppression instead."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists FAP in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that FAP has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No publication on FAP in paediatric cancer was found; the ONCO call and the amplification flag are carried over from the adult panels, where they are themselves unsupported."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:21604185",
        "PMID:23778090"
      ],
      "refuting": [
        "PMID:2402505",
        "PMID:15133496"
      ],
      "note": "No study of FAP amplification in human tumours exists; both sides are cell-line overexpression work and they disagree. FAP is not among the consensus drivers of the TCGA PanCancer analysis or the metastatic whole-genome cohort the Hartwig panels derive from."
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
        "PMID:30954939",
        "PMID:38751814"
      ],
      "refuting": [
        "PMID:2402505",
        "PMID:21051638"
      ],
      "note": "High FAP expression in tumours is real, reproducible and clinically exploited, but it is a readout of cancer-associated fibroblast content rather than a tumour-cell event — FAP-expressing stromal cells were about 2% of cells in an established carcinoma model."
    }
  ],
  "panel_claims": {
    "gene": "FAP",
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
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:2402505",
      "type": "publication",
      "title": "Cell surface glycoprotein of reactive stromal fibroblasts as a potential antibody target in human epithelial cancers.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 1990,
      "pmid": "2402505",
      "doi": "10.1073/pnas.87.18.7235",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2402505/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15133496",
      "type": "publication",
      "title": "FAPalpha, a surface peptidase expressed during wound healing, is a tumor suppressor.",
      "journal": "Oncogene",
      "year": 2004,
      "pmid": "15133496",
      "doi": "10.1038/sj.onc.1207730",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15133496/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21051638",
      "type": "publication",
      "title": "Suppression of antitumor immunity by stromal cells expressing fibroblast activation protein-alpha.",
      "journal": "Science (New York, N.Y.)",
      "year": 2010,
      "pmid": "21051638",
      "doi": "10.1126/science.1195300",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21051638/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21604185",
      "type": "publication",
      "title": "Fibroblast activation protein-α promotes tumor growth and invasion of breast cancer cells through non-enzymatic functions.",
      "journal": "Clinical & experimental metastasis",
      "year": 2011,
      "pmid": "21604185",
      "doi": "10.1007/s10585-011-9392-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21604185/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23778090",
      "type": "publication",
      "title": "Fibroblast activation protein-α promotes ovarian cancer cell proliferation and invasion via extracellular and intracellular signaling mechanisms.",
      "journal": "Experimental and molecular pathology",
      "year": 2013,
      "pmid": "23778090",
      "doi": "10.1016/j.yexmp.2013.06.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23778090/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30954939",
      "type": "publication",
      "title": "⁶⁸Ga-FAPI PET/CT: Tracer Uptake in 28 Different Kinds of Cancer.",
      "journal": "Journal of nuclear medicine : official publication, Society of Nuclear Medicine",
      "year": 2019,
      "pmid": "30954939",
      "doi": "10.2967/jnumed.119.227967",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30954939/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:38751814",
      "type": "publication",
      "title": "Association of future cancer metastases with fibroblast activation protein-α: a systematic review and meta-analysis.",
      "journal": "Frontiers in oncology",
      "year": 2024,
      "pmid": "38751814",
      "doi": "10.3389/fonc.2024.1339050",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38751814/",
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
      "id": "PMID:29489754",
      "type": "publication",
      "title": "The landscape of genomic alterations across childhood cancers.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489754",
      "doi": "10.1038/nature25480",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489754/",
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
    }
  ]
}
```
