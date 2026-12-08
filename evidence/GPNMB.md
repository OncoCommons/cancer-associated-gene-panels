# GPNMB — evidence as a cancer driver

GPNMB (glycoprotein NMB, osteoactivin, DC-HIL, 7p15.3) is a transmembrane glycoprotein of melanosomes, osteoclasts and macrophages, and an MITF target. In oncology it is a well-known name for one reason: it is overexpressed in melanoma and in roughly 40% of triple-negative breast cancers, which made it the target of an antibody-drug conjugate. It is not a well-known name as a driver gene. This review found no publication of any kind on GPNMB amplification or homozygous deletion in human tumours — the entire title-level literature for GPNMB with "amplification", "copy number", "driver" or "mutation" consists of two case reports of a recessive pigmentary skin disorder and one case report of a PEComa. The five panels here flag GPNMB as an oncogene whose amplification (and, in the paediatric panel, whose deletion) should be reported. The honest finding is that nobody has tested either event. What *is* well documented is high expression, and the literature on where that expression comes from is the part the panel maintainers should read: GPNMB is induced by lysosomal stress in macrophages through MITF, and its strong staining in PEComa is used as a surrogate marker for a lesion in a *different* gene, TSC1/TSC2.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-02 · **Panels listing it:** 5

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | amplification, expression (3.0.0 only) |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | amplification, deletion |

Two things stand out before any literature is read. GPNMB is **absent from Hartwig_AS 5.34** and present from 2.0.0 onward, so it was added rather than inherited. And ITCC_PEAD sets `reportAmplification=TRUE` **and** `reportDeletion=TRUE` on a gene it classifies as ONCO — asking for gain and loss of the same oncogene to be reported as driver events. That is internally inconsistent regardless of what the literature says.

## Gene class by cancer type

### Adult solid tumours — ONCO claimed, low confidence

There is genuine functional support for GPNMB behaving like an oncogene when it is overexpressed. In mammary tumour models GPNMB promotes primary tumour growth through increased neuropilin-1 expression and potentiated VEGF signalling, and promotes metastasis through its RGD motif binding integrin α5β1 and activating Src and FAK; mutating the RGD motif impaired lung metastasis specifically [PMID:25772243](https://pubmed.ncbi.nlm.nih.gov/25772243/). Clinically, GPNMB overexpression occurs in about 40% of triple-negative breast cancers and is associated with poor prognosis [PMID:34016993](https://pubmed.ncbi.nlm.nih.gov/34016993/).

What is missing is the genomic step. An ONCO classification with `reportAmplification` asserts that GPNMB copy-number gain is a selected driver event. No study of GPNMB copy number in human tumours was found, in any cancer type, supporting or refuting. The functional work above used ectopic overexpression, not amplified tumours.

It is also worth knowing how GPNMB expression is normally produced, because it is not usually a cell-autonomous oncogenic programme. Gpnmb is induced by lysosomal stress — palmitate, chloroquine, or mTORC1 inhibition — through nuclear translocation of MITF, and is a marker of macrophage infiltration in obese adipose tissue [PMID:24789918](https://pubmed.ncbi.nlm.nih.gov/24789918/). It is upregulated 15-fold after ischaemic kidney injury, more than 10-fold in macrophages, and is required for phagosome-lysosome fusion and tissue repair [PMID:20709912](https://pubmed.ncbi.nlm.nih.gov/20709912/). A bulk tumour with high GPNMB may be a tumour with many stressed macrophages.

### Haematological — not reviewed

No panel in this repository lists GPNMB in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that GPNMB has no haematological role.

### Paediatric — ONCO claimed, low confidence (no evidence, and a direct warning)

No paediatric cohort study of GPNMB was found. The one paediatric-relevant publication is a case report, and it argues against reading GPNMB as a driver: in a fibroma-like PEComa in a 6-year-old, diffuse strong GPNMB immunostaining was used as a **surrogate marker of TSC1/TSC2/mTOR pathway activation**, and sequencing found a germline TSC2 nonsense variant [PMID:41499353](https://pubmed.ncbi.nlm.nih.gov/41499353/). That is GPNMB expression reporting faithfully on a lesion in another gene — the mechanism is the MITF/TFE route that mTORC1 inhibition activates [PMID:24789918](https://pubmed.ncbi.nlm.nih.gov/24789918/). A single case report carries little weight on its own; its value here is that it is the only paediatric GPNMB publication found, and it points away from the panel's reading.

## Events

### amplification — untested (low)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- Neither. `GPNMB[Title] AND (amplification[Title] OR copy number[Title] OR driver[Title] OR mutation[Title])` returns three papers: two case reports of amyloidosis cutis dyschromica and one PEComa case report. No study of GPNMB amplification in human tumours was found, in adults or children.

This is the central finding of the file. GPNMB is a heavily studied gene — hundreds of papers on its expression, its biology and its use as a drug target — and the specific claim the panels make about it has no literature behind it either way. `untested` here means checked, not skipped.

### deletion — refuting (low)

Flags: `reportDeletion` · Groups: paediatric

**Supporting**

- None found.

**Refuting**

- Homozygous truncating GPNMB (Y131X) causes amyloidosis cutis dyschromica, a benign recessive pigmentary disorder, in a Chinese family — complete loss of GPNMB in humans produces a skin phenotype, not cancer. *Int J Dermatol* 2022 — [PMID:34628647](https://pubmed.ncbi.nlm.nih.gov/34628647/)
- Mice mutant for Gpnmb fail to repair ischaemic kidney injury and accumulate apoptotic debris; loss of function impairs repair rather than causing neoplasia. *FASEB J* 2010 — [PMID:20709912](https://pubmed.ncbi.nlm.nih.gov/20709912/)

Two problems with this flag, and they compound. First, the panel classifies GPNMB as ONCO, and a homozygous deletion flag on an oncogene asserts the opposite mode of action from the amplification flag on the same row. Second, the only characterised human GPNMB loss-of-function alleles are recessive and cause a pigmentary skin disease; a paediatric assay that reports GPNMB deletion as a driver risks surfacing a constitutional finding with an entirely different meaning.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- GPNMB overexpression promotes mammary tumour growth via neuropilin-1 and metastasis via integrin α5β1, with distinct domains required for each. *Oncogene* 2015 — [PMID:25772243](https://pubmed.ncbi.nlm.nih.gov/25772243/)
- GPNMB is overexpressed in about 40% of triple-negative breast cancers and associated with poor prognosis. *NPJ Breast Cancer* 2021 — [PMID:34016993](https://pubmed.ncbi.nlm.nih.gov/34016993/)

**Refuting**

- Gpnmb is induced by lysosomal stress and reduced mTORC1 activity through MITF nuclear translocation, and marks infiltrating macrophages rather than parenchymal cells. *Diabetes* 2014 — [PMID:24789918](https://pubmed.ncbi.nlm.nih.gov/24789918/)
- Gpnmb rises 15-fold after ischaemic injury, >10-fold in macrophages, as part of a phagocytic tissue-repair programme. *FASEB J* 2010 — [PMID:20709912](https://pubmed.ncbi.nlm.nih.gov/20709912/)
- Strong GPNMB staining is used diagnostically as a surrogate for TSC1/TSC2/mTOR pathway activation — i.e. as a readout of another gene's lesion. *Int J Surg Pathol* 2026 — [PMID:41499353](https://pubmed.ncbi.nlm.nih.gov/41499353/)

The expression flag is the only one on this gene with substantial literature, and the literature says two things at once: high GPNMB is real, frequent and prognostic, and high GPNMB is a non-specific readout of macrophage content, lysosomal stress and mTOR pathway state. One further datum belongs here. The METRIC trial randomised 327 patients with gpNMB-overexpressing TNBC to glembatumumab vedotin or capecitabine and found median PFS of 2.9 versus 2.8 months, missing its primary endpoint [PMID:34016993](https://pubmed.ncbi.nlm.nih.gov/34016993/). Overexpression of GPNMB selected the population and the population was not dependent on it. That is evidence about the biology, not just about the drug.

## Evidence against

Searched deliberately. The productive searches were not `passenger` or `false positive` — those return nothing for GPNMB — but searches aimed at where GPNMB expression comes from. `GPNMB[Title] AND MITF[Title]` returned the lysosomal-stress induction mechanism in macrophages [PMID:24789918](https://pubmed.ncbi.nlm.nih.gov/24789918/), and the copy-number search returned the recessive-skin-disease and PEComa case reports that frame GPNMB as, respectively, a non-cancer gene when lost and a marker of someone else's lesion when high.

No publication arguing explicitly that GPNMB is a passenger was found, and none arguing that it is a driver either. The gene was tested against the single-cohort significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) and, as with the amplification claim, there is no published recurrence statistic to test. The verdict is `insufficient` because the specific claims the panels make have not been examined, not because the published work refutes them.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | The melanoma-associated transmembrane glycoprotein Gpnmb controls trafficking of cellular debris for degradation and is essential for tissue repair *FASEB J* | 2010 | [PMID:20709912](https://pubmed.ncbi.nlm.nih.gov/20709912/) · [doi](https://doi.org/10.1096/fj.10-154757) |
| 2 | Lysosomal stress in obese adipose tissue macrophages contributes to MITF-dependent Gpnmb induction *Diabetes* | 2014 | [PMID:24789918](https://pubmed.ncbi.nlm.nih.gov/24789918/) · [doi](https://doi.org/10.2337/db13-1720) |
| 3 | GPNMB cooperates with neuropilin-1 to promote mammary tumor growth and engages integrin α5β1 for efficient breast cancer metastasis *Oncogene* | 2015 | [PMID:25772243](https://pubmed.ncbi.nlm.nih.gov/25772243/) · [doi](https://doi.org/10.1038/onc.2015.8) |
| 4 | Glembatumumab vedotin for patients with metastatic, gpNMB overexpressing, triple-negative breast cancer ("METRIC"): a randomized multicenter study *NPJ Breast Cancer* | 2021 | [PMID:34016993](https://pubmed.ncbi.nlm.nih.gov/34016993/) · [doi](https://doi.org/10.1038/s41523-021-00244-6) |
| 5 | A homozygous Y131X GPNMB mutation in a Chinese family with amyloidosis cutis dyschromica *Int J Dermatol* | 2022 | [PMID:34628647](https://pubmed.ncbi.nlm.nih.gov/34628647/) · [doi](https://doi.org/10.1111/ijd.15947) |
| 6 | Fibroma-Like PEComa as an Early Indicator of Tuberous Sclerosis Complex: Confirmed With Strong GPNMB Expression and TSC2 Germline Mutation *Int J Surg Pathol* | 2026 | [PMID:41499353](https://pubmed.ncbi.nlm.nih.gov/41499353/) · [doi](https://doi.org/10.1177/10668969251407227) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 8 | Comprehensive Characterization of Cancer Driver Genes and Mutations *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 9 | The landscape of genomic alterations across childhood cancers *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "GPNMB",
  "hgnc_id": "HGNC:4462",
  "aliases": [
    "NMB",
    "HGFIN",
    "osteoactivin",
    "DC-HIL"
  ],
  "generated": "2026-12-02",
  "verdict": "insufficient",
  "summary": "GPNMB is a validated expression biomarker and antibody-drug-conjugate target, not a demonstrated genomic driver: no study of GPNMB amplification or deletion in human tumours was found in any cancer type. Its high expression is frequently a readout of macrophage content, lysosomal stress or mTOR pathway activation rather than a lesion in GPNMB itself.",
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
        "triple-negative breast",
        "melanoma"
      ],
      "note": "Ectopic GPNMB overexpression promotes mammary tumour growth and metastasis and the protein is overexpressed in ~40% of TNBC with poor prognosis, but no genomic driver event has been studied and a randomised trial selecting for overexpression failed its primary endpoint."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists GPNMB in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that GPNMB has no haematological role."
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
      "note": "No paediatric cohort evidence. The only paediatric GPNMB publication found is a PEComa case report in which strong GPNMB staining served as a surrogate marker for a germline TSC2 lesion — expression reporting on another gene."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication on GPNMB amplification in human tumours was found in any cancer type; the title-level literature for GPNMB with amplification, copy number, driver or mutation consists of two recessive skin-disease case reports and one PEComa case report. Checked, not skipped."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:34628647",
        "PMID:20709912"
      ],
      "note": "Complete loss of GPNMB in humans causes amyloidosis cutis dyschromica, a benign recessive pigmentary disorder, and Gpnmb-mutant mice show impaired tissue repair rather than neoplasia. The flag also contradicts the amplification flag set on the same ONCO-classified row."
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
        "PMID:25772243",
        "PMID:34016993"
      ],
      "refuting": [
        "PMID:24789918",
        "PMID:20709912",
        "PMID:41499353"
      ],
      "note": "High GPNMB expression is real, frequent and prognostic, and promotes growth and metastasis when forced in models; it is also an MITF-driven lysosomal-stress response in macrophages, a tissue-repair gene, and a diagnostic surrogate for TSC1/TSC2/mTOR activation. The METRIC trial selected for overexpression and missed its primary endpoint."
    }
  ],
  "panel_claims": {
    "gene": "GPNMB",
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
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "TRUE"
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
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:20709912",
      "type": "publication",
      "title": "The melanoma-associated transmembrane glycoprotein Gpnmb controls trafficking of cellular debris for degradation and is essential for tissue repair.",
      "journal": "FASEB journal : official publication of the Federation of American Societies for Experimental Biology",
      "year": 2010,
      "pmid": "20709912",
      "doi": "10.1096/fj.10-154757",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20709912/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:24789918",
      "type": "publication",
      "title": "Lysosomal stress in obese adipose tissue macrophages contributes to MITF-dependent Gpnmb induction.",
      "journal": "Diabetes",
      "year": 2014,
      "pmid": "24789918",
      "doi": "10.2337/db13-1720",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24789918/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25772243",
      "type": "publication",
      "title": "GPNMB cooperates with neuropilin-1 to promote mammary tumor growth and engages integrin α5β1 for efficient breast cancer metastasis.",
      "journal": "Oncogene",
      "year": 2015,
      "pmid": "25772243",
      "doi": "10.1038/onc.2015.8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25772243/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:34016993",
      "type": "publication",
      "title": "Glembatumumab vedotin for patients with metastatic, gpNMB overexpressing, triple-negative breast cancer (\"METRIC\"): a randomized multicenter study.",
      "journal": "NPJ breast cancer",
      "year": 2021,
      "pmid": "34016993",
      "doi": "10.1038/s41523-021-00244-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34016993/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:34628647",
      "type": "publication",
      "title": "A homozygous Y131X GPNMB mutation in a Chinese family with amyloidosis cutis dyschromica.",
      "journal": "International journal of dermatology",
      "year": 2022,
      "pmid": "34628647",
      "doi": "10.1111/ijd.15947",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34628647/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:41499353",
      "type": "publication",
      "title": "Fibroma-Like PEComa as an Early Indicator of Tuberous Sclerosis Complex: Confirmed With Strong GPNMB Expression and TSC2 Germline Mutation.",
      "journal": "International journal of surgical pathology",
      "year": 2026,
      "pmid": "41499353",
      "doi": "10.1177/10668969251407227",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41499353/",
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
    }
  ]
}
```
