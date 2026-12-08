# DLL3 — evidence as a cancer driver

DLL3 is one of the best drug targets in small cell lung cancer and, on the published evidence, not a driver gene at all. It encodes an atypical, inhibitory Notch ligand that is a transcriptional target of ASCL1, the lineage factor of pulmonary neuroendocrine cells. In the comprehensive genomic analysis of 110 small cell lung cancers the drivers are TP53 and RB1 — biallelically inactivated in nearly all tumours — plus TP73 rearrangement and inactivating NOTCH-family mutations in 25%; activating Notch signalling *reduced* tumour number in a mouse model and abrogated neuroendocrine gene expression. DLL3 sits downstream of that programme, not inside it. What makes DLL3 valuable is that the protein reaches the tumour cell surface and is absent from normal adult tissue, which is why tarlatamab produced a 40% objective response rate in previously treated SCLC. Five panels list DLL3 as ONCO and ask for amplification; none of them is asking for the thing that is actually true about this gene, and the paediatric panel asks for a full set of coding and copy-number events for which there is no evidence whatsoever.

**Verdict:** `refuted` · **Reviewed:** 2026-12-02 · **Panels listing it:** 5

**This is not an argument for removing DLL3 from a clinical report.** It is an argument that its `likelihoodType=ONCO` and its amplification flags claim something the literature does not support, while the claim the literature does support — high surface expression, actionable — is only representable in the one flag that Hartwig_AS 3.0.0 added.

## Panel claims

`gene_context.py` finds no class disagreement: all five panels call DLL3 an oncogene.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 | ONCO | amplification |
| `adult_solid` | Hartwig_AS 3.0.0 | ONCO | amplification, expression |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification, deletion |

DLL3 is absent from Hartwig_AS 5.34 and from TSO500_AS 2.3.0; it enters at Hartwig_AS 2.0.0. The paediatric panel flags six events, the adult panels one or two, and the sets barely overlap.

## Gene class by cancer type

### Adult solid tumours — ONCO claimed; DLL3 is downstream of the drivers, not one of them (low confidence)

The driver landscape of the tumour where DLL3 matters is known. Across 110 sequenced small cell lung cancer genomes, nearly all tumours showed biallelic inactivation of TP53 and RB1, sometimes by complex rearrangement; the authors describe loss of these two tumour suppressors as obligatory. They also found oncogenic TP73 rearrangements and **inactivating** mutations in NOTCH family genes in 25% of tumours, and showed that activating Notch signalling in a pre-clinical SCLC mouse model strikingly reduced the number of tumours and extended survival, while abrogating neuroendocrine gene expression [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/). DLL3 is not among the drivers in that analysis, and the pathway it belongs to is tumour-suppressive in this disease.

DLL3's position is downstream and lineage-defined: it is a transcriptional target of ASCL1, the transcription factor of pulmonary neuroendocrine development, and in 95 surgically resected SCLC samples DLL3 and ASCL1 expression were positively correlated — but **neither was associated with survival** [PMID:31068386](https://pubmed.ncbi.nlm.nih.gov/31068386/). The protein is also atypical as a Notch ligand: in vivo it does not compensate for DLL1, does not activate Notch in Drosophila wing discs, shows no evidence of antagonising DLL1, and localises predominantly to the Golgi apparatus rather than the cell surface in presomitic mesoderm [PMID:17664336](https://pubmed.ncbi.nlm.nih.gov/17664336/). In SCLC the picture is different in the one respect that matters commercially — DLL3 protein is expressed on the surface of tumour cells but not in normal adult tissues [PMID:26311731](https://pubmed.ncbi.nlm.nih.gov/26311731/) — and that surface accessibility, not a signalling function, is what makes it a target.

`onco` is recorded for this group with low confidence because a class value is required, not because the evidence supports one.

### Haematological — not reviewed

No panel in this repository lists DLL3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that DLL3 has no haematological role.

### Paediatric — ONCO claimed; expression evidence only (low confidence)

DLL3 mRNA is differentially overexpressed in neuroblastoma at levels comparable to SCLC, and also in Wilms and rhabdoid tumours; protein staining of human neuroblastomas was positive in only 44% of cases, with no significant staining in a normal childhood tissue array, and rovalpituzumab tesirine produced a complete or partial response in 3 of 11 neuroblastoma PDX models [PMID:36381237](https://pubmed.ncbi.nlm.nih.gov/36381237/). A later study using flow cytometry and DLL3-targeted PET imaging found near-universal DLL3 cell surface localisation across clinical neuroblastoma samples and PDX models, including tumours scored low by immunohistochemistry, with tumour-specific uptake in four patients with relapsed neuroblastoma [PMID:42722443](https://pubmed.ncbi.nlm.nih.gov/42722443/).

That is a strong case for DLL3 as a paediatric imaging and therapeutic target. It is not evidence of a driver event, and it does not support any of the six flags the ITCC panel sets.

## Events

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid (Hartwig_AS 3.0.0 only)

**Supporting**

- A DLL3-targeted antibody-drug conjugate eradicates high-grade pulmonary neuroendocrine tumor-initiating cells in vivo *Science translational medicine* 2015 — [PMID:26311731](https://pubmed.ncbi.nlm.nih.gov/26311731/) — DLL3 protein is expressed on the surface of SCLC and LCNEC tumour cells but not in normal adult tissues, and in vivo efficacy correlated with DLL3 expression in PDX models.
- Analysis of DLL3 and ASCL1 in Surgically Resected Small Cell Lung Cancer (HOT1702) *The oncologist* 2019 — [PMID:31068386](https://pubmed.ncbi.nlm.nih.gov/31068386/) — 77 of 93 evaluable resected SCLCs (83%) were DLL3-positive and 47% DLL3-high.
- Tarlatamab for Patients with Previously Treated Small-Cell Lung Cancer *The New England journal of medicine* 2023 — [PMID:37861218](https://pubmed.ncbi.nlm.nih.gov/37861218/) — a DLL3-directed bispecific T-cell engager produced objective responses in 40% of patients at the 10 mg dose.

**Refuting**

- Analysis of DLL3 and ASCL1 in Surgically Resected Small Cell Lung Cancer (HOT1702) *The oncologist* 2019 — [PMID:31068386](https://pubmed.ncbi.nlm.nih.gov/31068386/) — DLL3 is a transcriptional target of ASCL1, and DLL3 expression was **not** associated with survival.
- Efficacy and Safety of Rovalpituzumab Tesirine in Third-Line and Beyond Patients with DLL3-Expressing, Relapsed/Refractory Small-Cell Lung Cancer: Results From the Phase II TRINITY Study *Clinical cancer research* 2019 — [PMID:31506387](https://pubmed.ncbi.nlm.nih.gov/31506387/) — across 339 patients the objective response rate was 12.4% overall, 14.3% in DLL3-high and 13.2% in DLL3-positive patients; stratifying by DLL3 level barely moved the response rate.
- Comprehensive genomic profiles of small cell lung cancer *Nature* 2015 — [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/) — the drivers of SCLC are TP53, RB1, TP73 and inactivating NOTCH-family mutations; Notch activation suppresses tumours and abrogates the neuroendocrine programme that DLL3 belongs to.

Cited both ways deliberately. High DLL3 expression is real, frequent, tumour-restricted and clinically actionable — so there is a strong case for surfacing it. It is also a lineage marker downstream of ASCL1 rather than a driver event, it carries no prognostic signal, and in the largest targeted trial the level of expression did not predict response. Reporting it under a driver gene's `likelihoodType=ONCO` makes a causal claim the data do not support.

### amplification — untested

Flags: `reportAmplification` · Groups: adult_solid (all four Hartwig versions), paediatric

**Supporting**

- none

**Refuting**

- none found.

No publication reports DLL3 amplification as a recurrent or functional event in any cancer. `DLL3[Title] AND (amplification OR mutation OR driver OR oncogene)[Title]` returns five records, every one of which concerns the pudgy mouse and spondylocostal dysostosis rather than cancer. This is the only flag all five panels share, and it has nothing behind it.

### truncating — refuting (low)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting**

- none

**Refuting**

- Axial skeletal defects caused by mutation in the spondylocostal dysplasia/pudgy gene Dll3 are associated with disruption of the segmentation clock within the presomitic mesoderm *Development* 2002 — [PMID:11923214](https://pubmed.ncbi.nlm.nih.gov/11923214/)
- The mouse pudgy mutation disrupts Delta homologue Dll3 and initiation of early somite boundaries *Nature genetics* 1998 — [PMID:9662403](https://pubmed.ncbi.nlm.nih.gov/9662403/)

The only characterised human DLL3 loss-of-function variants are germline and cause spondylocostal dysostosis, a skeletal segmentation disorder; the targeted mouse null allele is functionally equivalent and produces vertebral and rib malformations through delayed, irregular somite formation. No cancer phenotype is reported for DLL3 loss of function in any of this work, and no somatic truncating DLL3 variant has been reported as a driver. Confidence is low because this is argument from a different phenotype rather than a direct cancer-cohort test — but it is the only published evidence that bears on what DLL3 inactivation does.

### hotspot — untested

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

No recurrent somatic DLL3 hotspot has been reported in any cancer.

### missense — untested

Flags: `reportMissense` · Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

No study has tested selection on somatic DLL3 missense variants in cancer. Every DLL3 missense paper in PubMed concerns spondylocostal dysostosis or murine somitogenesis.

### disruption — untested

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

No structural-variant study of DLL3 in cancer exists.

### deletion — untested

Flags: `reportDeletion` · Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

Set by the paediatric panel only, alongside `reportAmplification` for the same gene in the same group — flags in opposite directions, neither supported.

## Evidence against

Searched deliberately: `DLL3[Title] AND (passenger OR false positive OR artefact OR reappraisal OR revisited OR "not a driver")[Title]` returned nothing for this gene; `DLL3[Title] AND (amplification OR mutation OR driver OR oncogene)[Title]` returned five records, all developmental genetics; `DLL3[Title] AND (ASCL1 OR Notch)[Title]` returned 16; `DLL3[Title] AND small cell lung[Title]` returned 65; `DLL3[Title] AND (pediatric OR paediatric OR neuroblastoma OR medulloblastoma OR childhood)[Title]` returned two.

The refuting column is not empty, and it is the substance of this file. There is no publication saying "DLL3 is a passenger" in those words, but there is a comprehensive 110-genome driver analysis that enumerates the drivers of the relevant tumour type without DLL3 among them, places DLL3's pathway on the tumour-suppressor side, and is backed by a mouse experiment in which activating that pathway suppressed tumours [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/). Together with the absence of any somatic DLL3 mutation, amplification or rearrangement literature, that is positive evidence of passenger status with respect to driver calling.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Comprehensive genomic profiles of small cell lung cancer *Nature* | 2015 | [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/) · [doi](https://doi.org/10.1038/nature14664) |
| 2 | A DLL3-targeted antibody-drug conjugate eradicates high-grade pulmonary neuroendocrine tumor-initiating cells in vivo *Science translational medicine* | 2015 | [PMID:26311731](https://pubmed.ncbi.nlm.nih.gov/26311731/) · [doi](https://doi.org/10.1126/scitranslmed.aac9459) |
| 3 | Analysis of DLL3 and ASCL1 in Surgically Resected Small Cell Lung Cancer (HOT1702) *The oncologist* | 2019 | [PMID:31068386](https://pubmed.ncbi.nlm.nih.gov/31068386/) · [doi](https://doi.org/10.1634/theoncologist.2018-0676) |
| 4 | Efficacy and Safety of Rovalpituzumab Tesirine in Third-Line and Beyond Patients with DLL3-Expressing, Relapsed/Refractory Small-Cell Lung Cancer: Results From the Phase II TRINITY Study *Clinical cancer research* | 2019 | [PMID:31506387](https://pubmed.ncbi.nlm.nih.gov/31506387/) · [doi](https://doi.org/10.1158/1078-0432.CCR-19-1133) |
| 5 | Tarlatamab for Patients with Previously Treated Small-Cell Lung Cancer *The New England journal of medicine* | 2023 | [PMID:37861218](https://pubmed.ncbi.nlm.nih.gov/37861218/) · [doi](https://doi.org/10.1056/NEJMoa2307980) |
| 6 | Evaluation of the DLL3-targeting antibody-drug conjugate rovalpituzumab tesirine in preclinical models of neuroblastoma *Cancer research communications* | 2022 | [PMID:36381237](https://pubmed.ncbi.nlm.nih.gov/36381237/) · [doi](https://doi.org/10.1158/2767-9764.crc-22-0137) |
| 7 | Cell Surface Expression and PET Imaging Establish DLL3 as a Clinically Actionable Target in Neuroblastoma *Journal of nuclear medicine* | 2026 | [PMID:42722443](https://pubmed.ncbi.nlm.nih.gov/42722443/) · [doi](https://doi.org/10.2967/jnumed.126.272770) |
| 8 | Axial skeletal defects caused by mutation in the spondylocostal dysplasia/pudgy gene Dll3 are associated with disruption of the segmentation clock within the presomitic mesoderm *Development* | 2002 | [PMID:11923214](https://pubmed.ncbi.nlm.nih.gov/11923214/) · [doi](https://doi.org/10.1242/dev.129.7.1795) |
| 9 | The mouse pudgy mutation disrupts Delta homologue Dll3 and initiation of early somite boundaries *Nature genetics* | 1998 | [PMID:9662403](https://pubmed.ncbi.nlm.nih.gov/9662403/) · [doi](https://doi.org/10.1038/961) |
| 10 | Divergent functions and distinct localization of the Notch ligands DLL1 and DLL3 in vivo *The Journal of cell biology* | 2007 | [PMID:17664336](https://pubmed.ncbi.nlm.nih.gov/17664336/) · [doi](https://doi.org/10.1083/jcb.200702009) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "DLL3",
  "hgnc_id": "",
  "aliases": [
    "delta-like ligand 3",
    "delta-like protein 3",
    "SCDO1"
  ],
  "generated": "2026-12-02",
  "verdict": "refuted",
  "summary": "DLL3 is an excellent drug target and not a cancer driver: it is a transcriptional target of ASCL1 whose protein reaches the tumour cell surface but is absent from normal adult tissue, which is what tarlatamab and rovalpituzumab tesirine exploit. In the 110-genome analysis of small cell lung cancer the drivers are TP53, RB1, TP73 and inactivating NOTCH-family mutations, with Notch activation suppressing tumours; DLL3 is downstream of that programme, carries no prognostic signal, and no somatic DLL3 mutation, amplification or rearrangement has ever been reported as a driver event.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "small cell lung cancer",
        "large cell neuroendocrine carcinoma"
      ],
      "note": "The class is `treatment` of the target kind: DLL3 protein reaches the tumour cell surface and is absent from normal adult tissue, which is what tarlatamab and rovalpituzumab tesirine exploit. It is not a driver — DLL3 is a lineage marker downstream of ASCL1 in a tumour whose drivers are TP53, RB1, TP73 and inactivating NOTCH-family mutations, and whose Notch pathway is tumour-suppressive."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists DLL3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that DLL3 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "neuroblastoma"
      ],
      "note": "Paediatric DLL3 evidence is entirely expression and surface-localisation work in neuroblastoma supporting it as an imaging and therapeutic target, which is why the class is `treatment` of the target kind. No driver event has been reported, and the panel's six flags have no published support."
    }
  ],
  "events": [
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
        "PMID:26311731",
        "PMID:31068386",
        "PMID:37861218"
      ],
      "refuting": [
        "PMID:31068386",
        "PMID:31506387",
        "PMID:26168399"
      ],
      "note": "High DLL3 expression is frequent (83% positive, 47% high in resected SCLC), tumour-restricted and clinically actionable, so it is worth surfacing. But it is a lineage readout downstream of ASCL1, it carries no survival association, and in TRINITY the response rate was 12.4% overall versus 14.3% in DLL3-high patients. Reporting it under likelihoodType=ONCO asserts causation the data do not support."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports DLL3 amplification as a recurrent or functional event in any cancer; the five DLL3 mutation/amplification records in PubMed are all developmental genetics of the pudgy mouse and spondylocostal dysostosis."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:11923214",
        "PMID:9662403"
      ],
      "note": "The only characterised human DLL3 loss-of-function variants are germline and cause spondylocostal dysostosis; the equivalent mouse null allele causes vertebral and rib malformation through a disrupted segmentation clock. No cancer phenotype is reported for DLL3 inactivation."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic DLL3 hotspot has been reported in any cancer."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Every DLL3 missense paper in PubMed concerns spondylocostal dysostosis or murine somitogenesis; somatic missense selection in cancer has not been tested."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No structural-variant study of DLL3 in cancer exists."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Set by the paediatric panel alongside reportAmplification for the same gene in the same group - flags in opposite directions, neither supported."
    }
  ],
  "panel_claims": {
    "gene": "DLL3",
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
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "TRUE"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "TRUE",
              "reportSplice": "TRUE"
            }
          },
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
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:26168399",
      "type": "publication",
      "title": "Comprehensive genomic profiles of small cell lung cancer.",
      "journal": "Nature",
      "year": 2015,
      "pmid": "26168399",
      "doi": "10.1038/nature14664",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26168399/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26311731",
      "type": "publication",
      "title": "A DLL3-targeted antibody-drug conjugate eradicates high-grade pulmonary neuroendocrine tumor-initiating cells in vivo.",
      "journal": "Science translational medicine",
      "year": 2015,
      "pmid": "26311731",
      "doi": "10.1126/scitranslmed.aac9459",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26311731/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31068386",
      "type": "publication",
      "title": "Analysis of DLL3 and ASCL1 in Surgically Resected Small Cell Lung Cancer (HOT1702).",
      "journal": "The oncologist",
      "year": 2019,
      "pmid": "31068386",
      "doi": "10.1634/theoncologist.2018-0676",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31068386/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31506387",
      "type": "publication",
      "title": "Efficacy and Safety of Rovalpituzumab Tesirine in Third-Line and Beyond Patients with DLL3-Expressing, Relapsed/Refractory Small-Cell Lung Cancer: Results From the Phase II TRINITY Study.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2019,
      "pmid": "31506387",
      "doi": "10.1158/1078-0432.CCR-19-1133",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31506387/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:37861218",
      "type": "publication",
      "title": "Tarlatamab for Patients with Previously Treated Small-Cell Lung Cancer.",
      "journal": "The New England journal of medicine",
      "year": 2023,
      "pmid": "37861218",
      "doi": "10.1056/NEJMoa2307980",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37861218/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:36381237",
      "type": "publication",
      "title": "Evaluation of the DLL3-targeting antibody-drug conjugate rovalpituzumab tesirine in preclinical models of neuroblastoma.",
      "journal": "Cancer research communications",
      "year": 2022,
      "pmid": "36381237",
      "doi": "10.1158/2767-9764.crc-22-0137",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36381237/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:42722443",
      "type": "publication",
      "title": "Cell Surface Expression and PET Imaging Establish DLL3 as a Clinically Actionable Target in Neuroblastoma.",
      "journal": "Journal of nuclear medicine : official publication, Society of Nuclear Medicine",
      "year": 2026,
      "pmid": "42722443",
      "doi": "10.2967/jnumed.126.272770",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42722443/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:11923214",
      "type": "publication",
      "title": "Axial skeletal defects caused by mutation in the spondylocostal dysplasia/pudgy gene Dll3 are associated with disruption of the segmentation clock within the presomitic mesoderm.",
      "journal": "Development (Cambridge, England)",
      "year": 2002,
      "pmid": "11923214",
      "doi": "10.1242/dev.129.7.1795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11923214/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:9662403",
      "type": "publication",
      "title": "The mouse pudgy mutation disrupts Delta homologue Dll3 and initiation of early somite boundaries.",
      "journal": "Nature genetics",
      "year": 1998,
      "pmid": "9662403",
      "doi": "10.1038/961",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9662403/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:17664336",
      "type": "publication",
      "title": "Divergent functions and distinct localization of the Notch ligands DLL1 and DLL3 in vivo.",
      "journal": "The Journal of cell biology",
      "year": 2007,
      "pmid": "17664336",
      "doi": "10.1083/jcb.200702009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17664336/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    }
  ]
}
```
