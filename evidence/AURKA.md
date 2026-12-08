# AURKA — evidence as a cancer driver

AURKA (aurora kinase A, HGNC:11393, 20q13.2) is a mitotic serine/threonine kinase that is amplified and overexpressed in a wide range of adult epithelial cancers. The oncogene reading of that amplification is backed by a genuine functional experiment: ectopic expression produces centrosome amplification, aneuploidy and transformation. Five of the six panels listing AURKA call it an oncogene and flag amplification, and that is the claim the literature supports. The sixth, TSO500_AS 2.3.0, calls it a **TSG** and asks for hotspot, missense, truncating, disruption and deletion — loss-of-function reporting for a gene whose entire evidence base is gain of dosage. No publication supporting recurrent AURKA point mutation or deletion as a driver event in human tumours was found, and that TSG call is the one finding here worth acting on. Two further caveats sit under the oncogene call itself: `Aurka`-heterozygous mice get *more* tumours, not fewer, and the phase III trial of the AURKA inhibitor alisertib was negative.

**Verdict:** `likely` · **Reviewed:** 2026-12-02 · **Panels listing it:** 6

## Panel claims

`gene_context.py` finds AURKA in two cancer type groups and reports that the panels do not agree on its class. The disagreement is not between groups — it is inside `adult_solid`, between the Hartwig panels and TSO500.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | amplification (3.0.0 also expression) |
| `adult_solid` | TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification |

Two version-level facts matter for the "added or dropped between versions" question. Hartwig_AS 5.34 does **not** list AURKA at all; the gene enters at 2.0.0 with `reportAmplification` alone. `reportHighExpression` is set only in 3.0.0.

## Gene class by cancer type

### Adult solid tumours — ONCO (moderate confidence)

The founding observation is still the best one. STK15/BTAK (the previous HGNC symbol for AURKA) was found amplified and overexpressed in multiple human tumour types, including ~12% of primary breast tumours, and ectopic expression in NIH 3T3 cells produced abnormal centrosome number and transformation in vitro, while overexpression in near-diploid human breast epithelial cells induced centrosome abnormality and aneuploidy [PMID:9771714](https://pubmed.ncbi.nlm.nih.gov/9771714/). Amplification and overexpression of AURKA was then shown to track with 20q amplification during immortalisation of human ovarian surface epithelial cells, confirmed by FISH and semi-quantitative PCR [PMID:15880741](https://pubmed.ncbi.nlm.nih.gov/15880741/). OncoKB's curated cancer gene list annotates AURKA as `ONCOGENE` ([oncokb.org/gene/AURKA](https://www.oncokb.org/gene/AURKA), read 2026-12-02).

Confidence is `moderate` rather than `high` for two reasons set out under *Evidence against*: a focal amplification peak is weak evidence that any particular gene inside it is the target, and the mouse genetics point the other way.

### Haematological — not reviewed

No panel in this repository lists AURKA in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that AURKA has no haematological role.

### Paediatric — ONCO (low confidence)

The paediatric case for AURKA is a **therapeutic dependency, not a recurrent somatic alteration**. In MYCN-amplified neuroblastoma, N-Myc forms a complex with Aurora-A that protects it from proteasomal degradation; the Aurora-A inhibitors MLN8054 and MLN8237 disrupt that complex and promote Fbxw7-mediated degradation of N-Myc, with tumour regression and prolonged survival in a mouse model of MYCN-driven neuroblastoma [PMID:23792191](https://pubmed.ncbi.nlm.nih.gov/23792191/). That is a strong reason to measure AURKA in neuroblastoma. It is not evidence that AURKA is itself altered in paediatric tumours, and it says nothing about the hotspot, missense, truncating or disruption flags the ITCC panel sets.

## Events

One subsection per event the panels flag, with the direction in the heading.

### amplification — supporting (high)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- STK15/AURKA is amplified and overexpressed in breast, ovarian, colon, prostate, neuroblastoma and cervical lines and in ~12% of primary breast tumours; ectopic expression transforms NIH 3T3 cells. *Nat Genet* 1998 — [PMID:9771714](https://pubmed.ncbi.nlm.nih.gov/9771714/)
- AURKA amplification at 20q13.2–13.3 confirmed by FISH in immortalised human ovarian surface epithelial cells, with overexpression in all four pairs examined. *Mol Carcinog* 2005 — [PMID:15880741](https://pubmed.ncbi.nlm.nih.gov/15880741/)

**Refuting**

- None specific to AURKA. See *Evidence against* for the general argument that a focal amplification peak does not identify its own target gene.

The best-supported claim any panel makes about this gene. The 2025 gastric series is small (18 patients) and is cited for clinical relevance rather than for establishing recurrence.

### expression — supporting (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- High STK15/AURKA mRNA was detected in tumour cell lines *without* gene amplification, and overexpression alone produced centrosome abnormality and aneuploidy. *Nat Genet* 1998 — [PMID:9771714](https://pubmed.ncbi.nlm.nih.gov/9771714/)
- AURKA mRNA expression was an independent predictor of poor prognosis in 132 NSCLC tumours (HR 1.81, 95% CI 1.16–2.84, P=0.009); of ten mitotic spindle genes tested, only AURKA was significantly associated with prognosis. *Oncol Lett* 2017 — [PMID:28588715](https://pubmed.ncbi.nlm.nih.gov/28588715/)

**Refuting**

- None found. Searched AURKA with `expression`+`prognosis` in the title; the hits were concordant.

Overexpression is the functionally demonstrated mechanism and can occur without amplification, so flagging it separately is justified. Moderate rather than high because the prognostic series are single-cohort.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid (TSO500 only), paediatric

**Supporting**

- None found.

**Refuting**

- None found.

A PubMed title search for AURKA with `mutation` returns four papers, none of which reports a recurrent somatic hotspot driving tumours. The literature on AURKA sequence variation is dominated by the germline F31I/V57I polymorphisms, which are a different claim from a somatic hotspot. Nobody appears to have tested whether an AURKA hotspot is worth reporting, in either group. `untested` is the honest answer; it is not evidence that the flag is wrong, only that nothing stands behind it.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid (TSO500 only), paediatric

**Supporting**

- None found.

**Refuting**

- None found.

As for hotspot. An activating AURKA missense allele has not been described in a cohort.

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid (TSO500 only), paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Truncating variants are loss-of-function events. For an oncogene they should not be reportable at all, which makes this flag a consequence of TSO500's TSG call rather than of any observation. The closest relevant work is in mouse — see *Evidence against* — and it has not been tested in human tumours.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid (TSO500 only), paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No published AURKA fusion or gene-body breakpoint driver was found.

### deletion — untested (low)

Flags: `reportDeletion` · Groups: adult_solid (TSO500 only)

**Supporting**

- None found.

**Refuting**

- None found.

Deletion of an amplified oncogene is not a coherent reporting claim. Mouse `Aurka` heterozygosity does raise tumour incidence [PMID:18801727](https://pubmed.ncbi.nlm.nih.gov/18801727/), which is the only published reason to think AURKA loss could matter at all — but that experiment is in mice and has not been followed up in human tumour cohorts, so it cannot carry this flag.

## Evidence against

Searched deliberately: AURKA and Aurora-A with `tumor suppressor`, `passenger`, `false positive` and `mutation` in the title, plus the alisertib trial literature. Three things came back.

First, the mouse and fly genetics above [PMID:18801727](https://pubmed.ncbi.nlm.nih.gov/18801727/), [PMID:17182870](https://pubmed.ncbi.nlm.nih.gov/17182870/). These do not say AURKA is not a driver; they say the direction is dose-dependent and context-dependent.

Second, the general amplicon-target problem. High-resolution analysis of 3,131 cancer specimens found 158 recurrently altered focal copy-number regions, of which **122 could not be explained by a known cancer target gene inside them** [PMID:20164920](https://pubmed.ncbi.nlm.nih.gov/20164920/). AURKA sits at 20q13.2, inside one of the most frequently gained regions in epithelial cancer, alongside ZNF217 and other candidates — the same 20q amplification that carries AURKA in the ovarian immortalisation study carries them too [PMID:15880741](https://pubmed.ncbi.nlm.nih.gov/15880741/). What rescues AURKA from this objection, and what most amplicon genes lack, is the direct functional experiment showing that AURKA overexpression alone transforms cells [PMID:9771714](https://pubmed.ncbi.nlm.nih.gov/9771714/).

Third, the standard significance-artefact argument — that long, late-replicating and highly expressed genes reach significance spuriously [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) — does not bite here, because AURKA's support is not a mutation-recurrence p-value. It would bite on any attempt to justify the TSO500 point-mutation flags from recurrence alone.

Searches were also run for AURKA against the pan-cancer consensus driver-gene analysis [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/), which is the reference a coding-driver claim is normally tested against; the AURKA case does not rest on it, because the panels' AURKA claim is about copy number and expression rather than coding mutation.

No publication arguing that AURKA is not a cancer gene was found.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Tumour amplified kinase STK15/BTAK induces centrosome amplification, aneuploidy and transformation *Nat Genet* | 1998 | [PMID:9771714](https://pubmed.ncbi.nlm.nih.gov/9771714/) · [doi](https://doi.org/10.1038/2496) |
| 2 | Amplification and overexpression of aurora kinase A (AURKA) in immortalized human ovarian epithelial (HOSE) cells *Mol Carcinog* | 2005 | [PMID:15880741](https://pubmed.ncbi.nlm.nih.gov/15880741/) · [doi](https://doi.org/10.1002/mc.20098) |
| 3 | AURKA mRNA expression is an independent predictor of poor prognosis in patients with non-small cell lung cancer *Oncol Lett* | 2017 | [PMID:28588715](https://pubmed.ncbi.nlm.nih.gov/28588715/) · [doi](https://doi.org/10.3892/ol.2017.6012) |
| 4 | Small molecule inhibitors of aurora-a induce proteasomal degradation of N-myc in childhood neuroblastoma *Cancer Cell* | 2013 | [PMID:23792191](https://pubmed.ncbi.nlm.nih.gov/23792191/) · [doi](https://doi.org/10.1016/j.ccr.2013.05.005) |
| 5 | Aurora A is essential for early embryonic development and tumor suppression *J Biol Chem* | 2008 | [PMID:18801727](https://pubmed.ncbi.nlm.nih.gov/18801727/) · [doi](https://doi.org/10.1074/jbc.M805880200) |
| 6 | Aurora-A acts as a tumor suppressor and regulates self-renewal of Drosophila neuroblasts *Genes Dev* | 2006 | [PMID:17182870](https://pubmed.ncbi.nlm.nih.gov/17182870/) · [doi](https://doi.org/10.1101/gad.1487506) |
| 7 | Randomized Phase III Study of Alisertib or Investigator's Choice (Selected Single Agent) in Patients With Relapsed or Refractory Peripheral T-Cell Lymphoma *J Clin Oncol* | 2019 | [PMID:30707661](https://pubmed.ncbi.nlm.nih.gov/30707661/) · [doi](https://doi.org/10.1200/JCO.18.00899) |
| 8 | The landscape of somatic copy-number alteration across human cancers *Nature* | 2010 | [PMID:20164920](https://pubmed.ncbi.nlm.nih.gov/20164920/) · [doi](https://doi.org/10.1038/nature08822) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | Comprehensive Characterization of Cancer Driver Genes and Mutations *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 11 | OncoKB curated cancer gene list — AURKA (`geneType: ONCOGENE`) | — | [oncokb.org/gene/AURKA](https://www.oncokb.org/gene/AURKA) |
| 12 | HGNC — AURKA, HGNC:11393, 20q13.2; previous symbols STK15, STK6 | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11393) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AURKA",
  "hgnc_id": "HGNC:11393",
  "aliases": [
    "STK15",
    "STK6",
    "BTAK",
    "AurA",
    "ARK1",
    "AIK",
    "STK7",
    "PPP1R47"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "likely",
  "summary": "AURKA is an oncogene in adult solid tumours whose evidence base is gain of dosage: amplification at 20q13.2 and overexpression, with a functional experiment showing that overexpression alone causes centrosome amplification, aneuploidy and transformation. TSO500_AS 2.3.0 calls it a TSG and flags five loss-of-function events for which no human evidence was found.",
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
        "breast",
        "ovarian",
        "gastric",
        "non-small cell lung",
        "colorectal"
      ],
      "note": "Amplified and overexpressed across epithelial cancers, and overexpression alone transforms cells in vitro; moderate rather than high because 20q13 is a broad amplicon and mouse Aurka heterozygotes get more tumours, not fewer."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists AURKA in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that AURKA has no haematological role."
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
        "neuroblastoma"
      ],
      "note": "The paediatric evidence is a therapeutic dependency rather than a recurrent alteration: Aurora-A stabilises N-Myc, and Aurora-A inhibitors degrade N-Myc and shrink MYCN-driven neuroblastoma in mice."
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
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:9771714",
        "PMID:15880741"
      ],
      "refuting": [],
      "note": "The best-supported claim any panel makes about this gene: amplification is recurrent across epithelial cancers and the amplified gene transforms cells when expressed ectopically."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:9771714",
        "PMID:28588715"
      ],
      "refuting": [],
      "note": "Overexpression occurs without amplification and is the functionally demonstrated mechanism; independently prognostic in NSCLC. Moderate because the prognostic series are single-cohort."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting a recurrent somatic AURKA hotspot as a driver was found; the sequence-variation literature concerns germline polymorphisms, which is a different claim."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No activating AURKA missense allele has been described in a cohort."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "A consequence of TSO500's TSG call rather than of any observation; truncating variants are not a coherent reporting claim for a gene whose evidence is gain of dosage."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No published AURKA fusion or gene-body breakpoint driver was found."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Set only by TSO500. Mouse Aurka heterozygosity raises tumour incidence, which is the only reason to think AURKA loss could matter, but it has not been tested in human tumour cohorts."
    }
  ],
  "panel_claims": {
    "gene": "AURKA",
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
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:9771714",
      "type": "publication",
      "title": "Tumour amplified kinase STK15/BTAK induces centrosome amplification, aneuploidy and transformation.",
      "journal": "Nature genetics",
      "year": 1998,
      "pmid": "9771714",
      "doi": "10.1038/2496",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9771714/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15880741",
      "type": "publication",
      "title": "Amplification and overexpression of aurora kinase A (AURKA) in immortalized human ovarian epithelial (HOSE) cells.",
      "journal": "Molecular carcinogenesis",
      "year": 2005,
      "pmid": "15880741",
      "doi": "10.1002/mc.20098",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15880741/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28588715",
      "type": "publication",
      "title": "AURKA mRNA expression is an independent predictor of poor prognosis in patients with non-small cell lung cancer.",
      "journal": "Oncology letters",
      "year": 2017,
      "pmid": "28588715",
      "doi": "10.3892/ol.2017.6012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28588715/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23792191",
      "type": "publication",
      "title": "Small molecule inhibitors of aurora-a induce proteasomal degradation of N-myc in childhood neuroblastoma.",
      "journal": "Cancer cell",
      "year": 2013,
      "pmid": "23792191",
      "doi": "10.1016/j.ccr.2013.05.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23792191/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18801727",
      "type": "publication",
      "title": "Aurora A is essential for early embryonic development and tumor suppression.",
      "journal": "The Journal of biological chemistry",
      "year": 2008,
      "pmid": "18801727",
      "doi": "10.1074/jbc.M805880200",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18801727/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:17182870",
      "type": "publication",
      "title": "Aurora-A acts as a tumor suppressor and regulates self-renewal of Drosophila neuroblasts.",
      "journal": "Genes & development",
      "year": 2006,
      "pmid": "17182870",
      "doi": "10.1101/gad.1487506",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17182870/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30707661",
      "type": "publication",
      "title": "Randomized Phase III Study of Alisertib or Investigator's Choice (Selected Single Agent) in Patients With Relapsed or Refractory Peripheral T-Cell Lymphoma.",
      "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
      "year": 2019,
      "pmid": "30707661",
      "doi": "10.1200/JCO.18.00899",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30707661/",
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
      "id": "DB:oncokb/AURKA",
      "type": "database",
      "title": "OncoKB curated cancer gene list — AURKA, geneType ONCOGENE, setting Somatic",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/AURKA",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:hgnc/AURKA",
      "type": "database",
      "title": "HGNC — AURKA, aurora kinase A, HGNC:11393, 20q13.2; previous symbols STK15, STK6",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11393",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
