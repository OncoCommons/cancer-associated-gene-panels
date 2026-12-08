# FGF19 — evidence as a cancer driver

FGF19 is a secreted FGF19-subfamily ligand at 11q13.3, the hormone that signals through FGFR4/β-Klotho to repress hepatic bile acid synthesis. It sits a few hundred kilobases from CCND1, inside one of the most frequently amplified regions in human cancer, which makes the obvious question the right one: when 11q13 is amplified, is FGF19 a driver or a passenger? The answer turns out to depend entirely on the tumour type, and it is unusually well settled. In hepatocellular carcinoma FGF19 is a genuine, clinically validated driver — an RNAi screen placed it alongside CCND1 as a driver of the same amplicon, transgenic expression causes liver tumours in mice, amplification in a 989-patient cohort is independently prognostic, and an FGFR4 inhibitor produced responses in FGF19-positive patients and none at all in FGF19-negative ones. Outside the liver the picture inverts: in oral squamous cell carcinoma the 11q13 amplicon overexpresses almost every gene it contains *except* FGF3, FGF4 and FGF19. The flag that most needs attention is not the amplification call — it is TSO500_AS, which classifies FGF19 as a tumour suppressor and asks for hotspots, truncating variants and deletions. Nothing in the literature supports that.

**Verdict:** `established` · **Reviewed:** 2026-12-02 · **Panels listing it:** 6

## Panel claims

`gene_context.py` reports a class disagreement, and it is the central finding of this file.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | amplification, expression (3.0.0 only) |
| `adult_solid` | TSO500_AS 2.3.0 | **TSG** | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | amplification |

Two further facts from the panel files matter here. First, FGF19 is **absent from Hartwig_AS 5.34** and present from 2.0.0 onward, while **FGF3 is present in 5.34 and gone from 2.0.0 onward** — Hartwig swapped one 11q13 FGF ligand for the other, and (as the FGF3 file in this folder argues) swapped the unsupported one out for the supported one. CCND1 is on every panel throughout. Second, TSO500_AS and ITCC_PEAD carry CCND1, FGF3, FGF4 *and* FGF19, so a single 11q13 amplification will raise four genes on those panels.

## Gene class by cancer type

### Adult solid tumours — ONCO, high confidence (hepatocellular; weaker elsewhere)

The evidence is as direct as driver evidence gets, and all of it points one way: gain of function through increased ligand dosage.

An oncogenomic screen of 124 genes amplified in HCC, run in a mouse hepatoblast model, identified FGF19 as a tumour-promoting gene. The paper takes on the passenger question explicitly — "it is widely assumed that CCND1 is the main driving oncogene of this common amplicon (15% frequency in HCC)" — and shows by forward-transformation assays and RNAi that FGF19 is an equally important driver, with clonal growth and tumorigenicity of 11q13.3-amplified HCC cells selectively inhibited by knockdown of either CCND1 *or* FGF19, and by an anti-FGF19 antibody [PMID:21397858](https://pubmed.ncbi.nlm.nih.gov/21397858/). Ectopic FGF19 in skeletal muscle of transgenic mice produced hepatocellular carcinomas by 10 months, with β-catenin nuclear staining in 44% of tumours [PMID:12057932](https://pubmed.ncbi.nlm.nih.gov/12057932/). In 989 HCC patients assessed by FISH, FGF19 amplification was found in 51 (5.15%) and was independently associated with poor survival and higher recurrence risk, mutually exclusive with CTNNB1 mutation, with 96% concordance to copy number analysis [PMID:30815392](https://pubmed.ncbi.nlm.nih.gov/30815392/). The clinical confirmation came from the fisogatinib (BLU-554) first-in-human study: overall response rate 17% in FGF19-positive patients and 0% in FGF19-negative patients, which the authors frame as validating the oncogenic driver role of the FGFR4 pathway [PMID:31575541](https://pubmed.ncbi.nlm.nih.gov/31575541/).

There is no published support for the TSG call. No study of somatic FGF19 point mutation in cancer was found at all; the only PubMed hit for `FGF19[Title] AND mutation[Title]` is a cystic fibrosis paper about bile acid homeostasis.

### Haematological — not reviewed

No panel in this repository lists FGF19 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that FGF19 has no haematological role.

### Paediatric — ONCO, low confidence (hepatoblastoma, functional only)

There is real paediatric evidence, and it is not about amplification. Secretome mass spectrometry of a hepatoblastoma cell line identified FGF19 as a specific secreted product; silencing it with shRNA, neutralising it with antibody, or blocking FGFR kinase each inhibited hepatoblastoma growth, and FGF19 pathway activity correlated with tumour aggressiveness — an autocrine loop rather than a copy-number event [PMID:27382436](https://pubmed.ncbi.nlm.nih.gov/27382436/). Hepatoblastoma is the commonest childhood liver cancer, so the mechanism is credible in the setting, but the panel flag is `reportAmplification` and nobody has reported FGF19 amplification frequency in a paediatric cohort.

## Events

### amplification — mixed (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- FGF19 is an equally important driver of the 11q13.3 amplicon as CCND1 in HCC, by forward transformation and RNAi. *Cancer Cell* 2011 — [PMID:21397858](https://pubmed.ncbi.nlm.nih.gov/21397858/)
- FGF19 amplification in 51 of 989 HCC patients by FISH, independently associated with poor survival and recurrence. *Liver Cancer* 2019 — [PMID:30815392](https://pubmed.ncbi.nlm.nih.gov/30815392/)
- Responses to an FGFR4 inhibitor confined to FGF19-positive patients (17% vs 0%). *Cancer Discov* 2019 — [PMID:31575541](https://pubmed.ncbi.nlm.nih.gov/31575541/)

**Refuting**

- In oral squamous cell carcinoma, every gene in the 11q13 amplicon was overexpressed in amplified tumours **with the exception of FGF3, FGF4, FGF19 and MRGF** — amplified but not expressed is the definition of a passenger. *Genes Chromosomes Cancer* 2006 — [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/)
- The smallest overlapping region of 11q13 amplification across nine HNSCC cell lines (~1.61 Mb) contains CCND1, CTTN, SHANK2 and ORAOV1 — the FGF ligand cluster lies outside the minimal core. *Cytogenet Genome Res* 2006 — [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/)
- The 11q13-q14 amplicon has multiple cores and several competing candidate drivers; which gene is driving cannot be assumed from co-amplification. *Genes Chromosomes Cancer* 2013 — [PMID:23225572](https://pubmed.ncbi.nlm.nih.gov/23225572/)
- In breast cancer the amplicon resolves into three cores, with oestrogen receptor status tracking the central CCND1 core and co-amplification with 8p12 implicating S6K2 and 4EBP1 rather than the FGF ligands. *Genes Chromosomes Cancer* 2011 — [PMID:21748818](https://pubmed.ncbi.nlm.nih.gov/21748818/)

This is the entry the panel maintainers should read twice. Both sides are solid; they simply describe different tumours. A `reportAmplification=TRUE` flag applied across all adult solid tumours is correct for hepatocellular carcinoma and, on the published evidence, wrong for squamous head and neck and oral cancer, where the same amplicon raises FGF19 copy number without raising its expression.

### expression — supporting (high)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- FGF19 expression by IHC was the enrolment biomarker that separated responders from non-responders to fisogatinib. *Cancer Discov* 2019 — [PMID:31575541](https://pubmed.ncbi.nlm.nih.gov/31575541/)
- Transgenic FGF19 overexpression — in skeletal muscle, not liver — is sufficient to cause hepatocellular carcinoma in mice. *Am J Pathol* 2002 — [PMID:12057932](https://pubmed.ncbi.nlm.nih.gov/12057932/)
- Autocrine FGF19 secretion drives hepatoblastoma proliferation; blocking it inhibits growth. *Genes Cancer* 2016 — [PMID:27382436](https://pubmed.ncbi.nlm.nih.gov/27382436/)

**Refuting**

- None found.

Of all the flags on this gene across all the panels, `reportHighExpression` (Hartwig_AS 3.0.0 only) is the best match to how FGF19 is actually used clinically. The ligand acts in trans — the transgenic mouse makes FGF19 in muscle and gets liver tumours — so expression level, not copy number, is the quantity that maps to biology and to drug response.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- Neither. `FGF19[Title] AND (mutation[Title] OR mutations[Title])` returns a single paper, about cystic fibrosis. No recurrent somatic FGF19 codon has been described in cancer.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting / Refuting**

- Neither; see hotspot. No somatic missense analysis of FGF19 in tumours was found.

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting / Refuting**

- Neither. Loss-of-function FGF19 variants have not been reported as somatic events in cancer.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting / Refuting**

- Neither. No study of structural disruption of the FGF19 gene body in tumours was found.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- FGF19's driver mechanism is dosage gain: knocking FGF19 *down* suppresses growth of amplified HCC cells. *Cancer Cell* 2011 — [PMID:21397858](https://pubmed.ncbi.nlm.nih.gov/21397858/)
- Loss of FGF19 signalling is the therapeutic goal, not the oncogenic event — an FGFR4 inhibitor blocking the pathway shrank tumours. *Cancer Discov* 2019 — [PMID:31575541](https://pubmed.ncbi.nlm.nih.gov/31575541/)

Homozygous deletion of FGF19 is the opposite of the alteration the literature associates with cancer. Reporting it as a driver event inverts the gene's established mode of action.

## Evidence against

Searched deliberately. The productive query was the amplicon itself rather than the gene: `11q13[Title] AND amplicon[Title]` surfaced the oral cancer expression analysis that excludes FGF3, FGF4 and FGF19 from the overexpressed set [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/) and the HNSCC fine-mapping that puts the minimal amplicon core around CCND1 rather than the FGF cluster [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/). That is a real passenger argument, and it is why the amplification event is `mixed` rather than `supporting`.

The single-cohort significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply: FGF19's support is not a recurrence p-value but a knockdown experiment, a mouse model and a response-rate split in a clinical trial. No publication arguing that FGF19 is not a driver in liver cancer was found, and no publication supporting a tumour-suppressor reading was found in any tissue.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | A mouse model of hepatocellular carcinoma: ectopic expression of fibroblast growth factor 19 in skeletal muscle of transgenic mice *Am J Pathol* | 2002 | [PMID:12057932](https://pubmed.ncbi.nlm.nih.gov/12057932/) · [doi](https://doi.org/10.1016/S0002-9440(10)61177-7) |
| 2 | Molecular cytogenetic characterization of the 11q13 amplicon in head and neck squamous cell carcinoma *Cytogenet Genome Res* | 2006 | [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/) · [doi](https://doi.org/10.1159/000095228) |
| 3 | Comprehensive genome and transcriptome analysis of the 11q13 amplicon in human oral cancer and synteny to the 7F5 amplicon in murine oral carcinoma *Genes Chromosomes Cancer* | 2006 | [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/) · [doi](https://doi.org/10.1002/gcc.20371) |
| 4 | Identification of a therapeutic strategy targeting amplified FGF19 in liver cancer by Oncogenomic screening *Cancer Cell* | 2011 | [PMID:21397858](https://pubmed.ncbi.nlm.nih.gov/21397858/) · [doi](https://doi.org/10.1016/j.ccr.2011.01.040) |
| 5 | High-resolution genomic analysis of the 11q13 amplicon in breast cancers identifies synergy with 8p12 amplification, involving the mTOR targets S6K2 and 4EBP1 *Genes Chromosomes Cancer* | 2011 | [PMID:21748818](https://pubmed.ncbi.nlm.nih.gov/21748818/) · [doi](https://doi.org/10.1002/gcc.20900) |
| 6 | The 11q13-q14 amplicon: clinicopathological correlations and potential drivers *Genes Chromosomes Cancer* | 2013 | [PMID:23225572](https://pubmed.ncbi.nlm.nih.gov/23225572/) · [doi](https://doi.org/10.1002/gcc.22037) |
| 7 | FGF19 functions as autocrine growth factor for hepatoblastoma *Genes Cancer* | 2016 | [PMID:27382436](https://pubmed.ncbi.nlm.nih.gov/27382436/) · [doi](https://doi.org/10.18632/genesandcancer.101) |
| 8 | Characterization of Hepatocellular Carcinoma Patients with FGF19 Amplification Assessed by Fluorescence in situ Hybridization: A Large Cohort Study *Liver Cancer* | 2019 | [PMID:30815392](https://pubmed.ncbi.nlm.nih.gov/30815392/) · [doi](https://doi.org/10.1159/000488541) |
| 9 | First-in-Human Phase I Study of Fisogatinib (BLU-554) Validates Aberrant FGF19 Signaling as a Driver Event in Hepatocellular Carcinoma *Cancer Discov* | 2019 | [PMID:31575541](https://pubmed.ncbi.nlm.nih.gov/31575541/) · [doi](https://doi.org/10.1158/2159-8290.CD-19-0555) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "FGF19",
  "hgnc_id": "HGNC:3675",
  "aliases": [
    "FGF-19"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "established",
  "summary": "FGF19 is an established oncogenic driver in hepatocellular carcinoma — amplification at 11q13.3 drives FGFR4 signalling, transgenic expression causes liver tumours, and an FGFR4 inhibitor produced responses only in FGF19-positive patients. Outside the liver it behaves like a passenger of the CCND1 amplicon, and TSO500_AS's tumour-suppressor classification has no support at all.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "hepatocellular carcinoma"
      ],
      "note": "Gain-of-function ligand oncogene: RNAi and forward-transformation assays place FGF19 alongside CCND1 as a driver of the 11q13.3 amplicon in HCC, and FGFR4 inhibition gave a 17% response rate in FGF19-positive versus 0% in FGF19-negative patients. Evidence outside hepatocellular carcinoma is weak to negative."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists FGF19 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that FGF19 has no haematological role."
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
        "hepatoblastoma"
      ],
      "note": "FGF19 acts as an autocrine growth factor in hepatoblastoma cell lines, where shRNA, antibody neutralisation or FGFR inhibition all suppress growth — but no paediatric cohort has reported FGF19 amplification, which is the event the panel flags."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:21397858",
        "PMID:30815392",
        "PMID:31575541"
      ],
      "refuting": [
        "PMID:16906560",
        "PMID:17065789",
        "PMID:23225572",
        "PMID:21748818"
      ],
      "note": "Driver in hepatocellular carcinoma (5.15% of 989 patients, independently prognostic, therapeutically actionable); passenger in squamous tumours, where the 11q13 amplicon overexpresses every gene it contains except FGF3, FGF4 and FGF19 and the minimal core sits around CCND1."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:31575541",
        "PMID:12057932",
        "PMID:27382436"
      ],
      "refuting": [],
      "note": "The best-matched flag on this gene: FGF19 is a secreted ligand acting in trans, so expression rather than copy number is the quantity that maps to biology and to drug response, and FGF19 IHC positivity was the biomarker that separated responders from non-responders to fisogatinib."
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
      "note": "No recurrent somatic FGF19 codon has been described in cancer; the only title-level hit for FGF19 and mutation is a cystic fibrosis bile-acid study."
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
      "note": "No somatic missense analysis of FGF19 in human tumours was found."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Loss-of-function FGF19 variants have not been reported as somatic cancer events."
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
      "note": "No study of structural disruption of the FGF19 gene body in tumours was found."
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
        "PMID:21397858",
        "PMID:31575541"
      ],
      "note": "Homozygous deletion inverts the gene's established mode of action: knocking FGF19 down suppresses amplified HCC cells and blocking the pathway is the therapy, so loss is not the oncogenic event."
    }
  ],
  "panel_claims": {
    "gene": "FGF19",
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
        "panel": "tso500-2.3.0",
        "name": "TSO500_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "illumina",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/illumina/tso500-2.3.0.DriverGenePanel.tsv",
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
        ],
        "classes": [
          "onco",
          "tsg"
        ],
        "events": [
          "amplification",
          "expression",
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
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
      "id": "PMID:12057932",
      "type": "publication",
      "title": "A mouse model of hepatocellular carcinoma: ectopic expression of fibroblast growth factor 19 in skeletal muscle of transgenic mice.",
      "journal": "The American journal of pathology",
      "year": 2002,
      "pmid": "12057932",
      "doi": "10.1016/S0002-9440(10)61177-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12057932/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:17065789",
      "type": "publication",
      "title": "Molecular cytogenetic characterization of the 11q13 amplicon in head and neck squamous cell carcinoma.",
      "journal": "Cytogenetic and genome research",
      "year": 2006,
      "pmid": "17065789",
      "doi": "10.1159/000095228",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17065789/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16906560",
      "type": "publication",
      "title": "Comprehensive genome and transcriptome analysis of the 11q13 amplicon in human oral cancer and synteny to the 7F5 amplicon in murine oral carcinoma.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2006,
      "pmid": "16906560",
      "doi": "10.1002/gcc.20371",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16906560/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21397858",
      "type": "publication",
      "title": "Identification of a therapeutic strategy targeting amplified FGF19 in liver cancer by Oncogenomic screening.",
      "journal": "Cancer cell",
      "year": 2011,
      "pmid": "21397858",
      "doi": "10.1016/j.ccr.2011.01.040",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21397858/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21748818",
      "type": "publication",
      "title": "High-resolution genomic analysis of the 11q13 amplicon in breast cancers identifies synergy with 8p12 amplification, involving the mTOR targets S6K2 and 4EBP1.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2011,
      "pmid": "21748818",
      "doi": "10.1002/gcc.20900",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21748818/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23225572",
      "type": "publication",
      "title": "The 11q13-q14 amplicon: clinicopathological correlations and potential drivers.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2013,
      "pmid": "23225572",
      "doi": "10.1002/gcc.22037",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23225572/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27382436",
      "type": "publication",
      "title": "FGF19 functions as autocrine growth factor for hepatoblastoma.",
      "journal": "Genes & cancer",
      "year": 2016,
      "pmid": "27382436",
      "doi": "10.18632/genesandcancer.101",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27382436/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30815392",
      "type": "publication",
      "title": "Characterization of Hepatocellular Carcinoma Patients with FGF19 Amplification Assessed by Fluorescence in situ Hybridization: A Large Cohort Study.",
      "journal": "Liver cancer",
      "year": 2019,
      "pmid": "30815392",
      "doi": "10.1159/000488541",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30815392/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31575541",
      "type": "publication",
      "title": "First-in-Human Phase I Study of Fisogatinib (BLU-554) Validates Aberrant FGF19 Signaling as a Driver Event in Hepatocellular Carcinoma.",
      "journal": "Cancer discovery",
      "year": 2019,
      "pmid": "31575541",
      "doi": "10.1158/2159-8290.CD-19-0555",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31575541/",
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
