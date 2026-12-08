# SETDB1 — evidence as a cancer driver

SETDB1 (also **ESET**, **KMT1E**) is an H3K9 methyltransferase at 1q21.3 that
silences transposable elements and the regions around them. It is one of the
better-evidenced chromatin oncogenes: recurrently amplified in melanoma, and
the only gene in its amplicon that accelerated melanoma when tested
functionally. More recently it has become a drug target, because amplified
SETDB1 silences the retroelement-derived antigens that make a tumour visible to
T cells. The panels here mostly agree with that — four Hartwig adult panels and
ITCC_PEAD call it ONCO — but the IntOGen haematological panel calls it **TSG**
and asks for truncating, disruption and deletion events to be reported. **That
is the wrong sign: knocking SETDB1 out of AML cells kills them.**

**Verdict:** `established` · **Reviewed:** 2026-12-04 · **Panels listing it:** 6

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v3.0.0 | ONCO | amplification; expression (3.0.0 only) |
| haematological | IntOGen haematological #v1.0.0 | **TSG** | hotspot, missense, truncating, disruption, deletion |
| paediatric | ITCC_PEAD #v1.0.0 | ONCO | amplification |

`gene_context.py` flags the class disagreement itself. It is the most important
thing on this page.

## Aliases searched

Aliases were read from NCBI Gene GeneID:9869 via E-utilities `esummary`
(`otheraliases`) on 2026-12-04: `ESET, H3-K9-HMTase4, KG1T, KMT1E, TDRD21`.

| Query | Result |
| --- | --- |
| `SETDB1[Title] AND melanoma[Title]` | 8 hits, including the landmark PMID:21430779. |
| `SETDB1[Title] AND (leukemia OR lymphoma OR myeloma OR myeloid)[Title]` | 7 hits — the whole haematological literature for this gene, and none of it is a mutation cohort. |
| `(ESET[Title] OR KMT1E[Title]) AND (cancer OR tumor OR carcinoma OR leukemia)[Title]` | 2 hits. **This alias step paid off:** PMID:25477335 is published as *KMT1E/SETDB1* and reports the opposite direction of effect (metastasis suppressor in lung cancer). A SETDB1-only search does not reach it by title. |
| `ESET[Title] OR KMT1E[Title] OR TDRD21[Title]` | 44 hits, overwhelmingly mouse embryonic stem cell and imprinting biology. `TDRD21` was silently dropped by PubMed's query translation — **checked, empty**. |
| `SETDB1 AND (pediatric OR paediatric OR childhood) AND tumor` (bare symbol) | 9 hits; only PMID:34296393 is a paediatric tumour series, and it measures expression. |
| `SETDB1 AND (somatic mutation OR truncating OR loss-of-function) AND lymphoma` (bare) | **0 hits — checked, empty.** |
| `SETDB1 mutation hematologic malignancy driver` (bare) | **0 hits — checked, empty.** No publication supports SETDB1 as a mutational driver in blood cancer. |
| `KG1T`, `H3-K9-HMTase4` | Not searched separately; `KG1T` collides with the KG-1 cell line nomenclature and `H3-K9-HMTase4` returns nothing as a title term. |

The bare-symbol searches here were run on purpose and are how the two decisive
negatives above were established: PubMed maps `setdb1` through the
`setdb1 protein human` supplementary concept, so those queries are as wide as
this gene's indexing allows.

## Gene class by cancer type

### Adult solid tumours — ONCO, high confidence

SETDB1 lies in a recurrent chromosome 1 amplicon in melanoma. Ceol et al.
screened the genes in that interval in a zebrafish BRAF(V600E) melanoma model
and found SETDB1 significantly accelerated melanoma formation, with HOX genes
among the dysregulated targets
([PMID:21430779](https://pubmed.ncbi.nlm.nih.gov/21430779/)). Ten years later an
in vivo CRISPR screen across 936 chromatin regulators identified SETDB1 as a
mediator of immune escape and showed that **SETDB1 amplification (1q21.3) in
human tumours is associated with immune exclusion and resistance to immune
checkpoint blockade**, with SETDB1 loss de-repressing TE-derived regulatory
elements and retroviral antigens and triggering TE-specific cytotoxic T cell
responses ([PMID:33953401](https://pubmed.ncbi.nlm.nih.gov/33953401/)).

The counter-case is real and specific: in lung cancer, KMT1E/SETDB1 is
down-regulated in highly metastatic cells, restoring it suppresses migration and
invasion, and losing it restores metastatic capacity in vivo, acting through a
SMAD2/3–ANXA2 axis
([PMID:25477335](https://pubmed.ncbi.nlm.nih.gov/25477335/)). SETDB1 is
therefore an oncogene by amplification in melanoma and a metastasis suppressor
in lung — a context-dependence the single `onco` class cannot express.

### Haematological — ONCO, moderate confidence (the panel says TSG)

The haematological evidence runs against the panel.

- In AML lines, a CRISPR/Cas9 screen identified SETDB1 as a negative regulator
  of innate immunity; SETDB1 is over-expressed, and **its loss de-silences
  retrotransposable elements, produces dsRNA, induces type I interferon and
  causes apoptosis**
  ([PMID:28887438](https://pubmed.ncbi.nlm.nih.gov/28887438/)).
- In multiple myeloma, SETDB1 sits in the 1q21 high-risk region; increased
  SETDB1 **copy number** drives over-expression in newly diagnosed patients and
  predicts shorter overall and event-free survival independently
  ([PMID:35372573](https://pubmed.ncbi.nlm.nih.gov/35372573/)).

There is tumour-suppressive haematological biology too — SETDB1 and the PAF1
complex repress *Hoxa9* and *Meis1*, and higher SETDB1 in AML patients tracks
with lower HOXA9/MEIS1
([PMID:29774127](https://pubmed.ncbi.nlm.nih.gov/29774127/)) — but that is a
gene-regulatory observation, not evidence that SETDB1 loss-of-function drives
leukaemia.

### Paediatric — ONCO, low confidence

One series of 46 paediatric astrocytomas found SETDB1 expression higher in grade
III/IV than grade II tumours, alongside H3K9me3
([PMID:34296393](https://pubmed.ncbi.nlm.nih.gov/34296393/)). That is the whole
paediatric evidence base, and it concerns expression, not the amplification the
panel flags.

## Events

### amplification — mixed (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- SETDB1 is recurrently amplified in melanoma and, uniquely among the genes in its amplicon, accelerates melanoma onset when over-expressed. ([PMID:21430779](https://pubmed.ncbi.nlm.nih.gov/21430779/))
- 1q21.3 SETDB1 amplification in human tumours is associated with immune exclusion and checkpoint-blockade resistance. ([PMID:33953401](https://pubmed.ncbi.nlm.nih.gov/33953401/))
- Increased SETDB1 copy number underlies its over-expression in newly diagnosed multiple myeloma and predicts worse survival. ([PMID:35372573](https://pubmed.ncbi.nlm.nih.gov/35372573/))

**Refuting**

- In lung cancer the direction reverses: SETDB1 restrains metastasis, and its loss rather than its gain promotes invasion. ([PMID:25477335](https://pubmed.ncbi.nlm.nih.gov/25477335/))

For the **paediatric** group specifically there is no supporting or refuting
evidence; the ITCC_PEAD amplification flag is carried over from adult data.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Increased SETDB1 levels alone dysregulate HOX gene transcription and accelerate melanoma. ([PMID:21430779](https://pubmed.ncbi.nlm.nih.gov/21430779/))
- High SETDB1 represses broad TE-rich domains, suppressing tumour-intrinsic immunogenicity. ([PMID:33953401](https://pubmed.ncbi.nlm.nih.gov/33953401/))

**Refuting**

- Low rather than high SETDB1 marks the metastatic phenotype in lung cancer. ([PMID:25477335](https://pubmed.ncbi.nlm.nih.gov/25477335/))

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: haematological

**Supporting** — none. **Refuting** — none.

No hotspot has been described in SETDB1 in any blood cancer. Searched with
title-restricted leukaemia/lymphoma/myeloma terms and two bare-symbol queries
for mutation and driver status; all returned nothing. Checked, empty.

### missense — untested (low)

Flags: `reportMissense` · Groups: haematological

**Supporting** — none. **Refuting** — none.

No cohort reports recurrent SETDB1 missense in a haematological malignancy.
SETDB1 does not appear among the driver genes catalogued across 9,423 TCGA
exomes ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)), and any
recurrence-only claim would need background correction
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: haematological

**Supporting** — none found.

**Refuting**

- CRISPR knockout of SETDB1 in AML cells de-silences retrotransposons, generates dsRNA, induces a type I interferon response and triggers apoptosis — loss of SETDB1 is lethal to the leukaemia cell, not advantageous to it. ([PMID:28887438](https://pubmed.ncbi.nlm.nih.gov/28887438/))
- SETDB1 loss across tumour models de-represses TE-encoded retroviral antigens and provokes TE-specific cytotoxic T cell responses; SETDB1 is proposed as a target *to be inhibited*. ([PMID:33953401](https://pubmed.ncbi.nlm.nih.gov/33953401/))

This is the recurring trap in reverse. A mode-of-action classifier sees
truncating variants and infers tumour suppressor; here the experiment shows
that removing the gene suppresses the tumour. Reporting SETDB1 truncation as a
haematological driver event would hand a clinician a lesion that, if anything,
predicts a better-recognised tumour.

### disruption — refuting (moderate)

Flags: `reportDisruption` · Groups: haematological

**Supporting** — none found.

**Refuting** — structural disruption is loss of function, and the two
loss-of-function experiments above both show loss is anti-tumour
([PMID:28887438](https://pubmed.ncbi.nlm.nih.gov/28887438/),
[PMID:33953401](https://pubmed.ncbi.nlm.nih.gov/33953401/)).

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: haematological

**Supporting** — none found.

**Refuting**

- The recurrent haematological copy-number event at this locus is a **gain**: SETDB1 is in the 1q21 high-risk region of multiple myeloma and its copy gain drives over-expression and shorter survival. ([PMID:35372573](https://pubmed.ncbi.nlm.nih.gov/35372573/))
- Deletion is the state that kills AML cells. ([PMID:28887438](https://pubmed.ncbi.nlm.nih.gov/28887438/))

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | The histone methyltransferase SETDB1 is recurrently amplified in melanoma and accelerates its onset. *Nature* | 2011 | [PMID:21430779](https://pubmed.ncbi.nlm.nih.gov/21430779/) · [doi](https://doi.org/10.1038/nature09806) |
| 2 | Epigenetic silencing by SETDB1 suppresses tumour intrinsic immunogenicity. *Nature* | 2021 | [PMID:33953401](https://pubmed.ncbi.nlm.nih.gov/33953401/) · [doi](https://doi.org/10.1038/s41586-021-03520-4) |
| 3 | H3K9 histone methyltransferase, KMT1E/SETDB1, cooperates with the SMAD2/3 pathway to suppress lung cancer metastasis. *Cancer Res* | 2014 | [PMID:25477335](https://pubmed.ncbi.nlm.nih.gov/25477335/) · [doi](https://doi.org/10.1158/0008-5472.CAN-13-3572) |
| 4 | Silencing of retrotransposons by SETDB1 inhibits the interferon response in acute myeloid leukemia. *J Cell Biol* | 2017 | [PMID:28887438](https://pubmed.ncbi.nlm.nih.gov/28887438/) · [doi](https://doi.org/10.1083/jcb.201612160) |
| 5 | PAF1 complex interactions with SETDB1 mediate promoter H3K9 methylation and transcriptional repression of Hoxa9 and Meis1 in acute myeloid leukemia. *Oncotarget* | 2018 | [PMID:29774127](https://pubmed.ncbi.nlm.nih.gov/29774127/) · [doi](https://doi.org/10.18632/oncotarget.25204) |
| 6 | Increased Expression of SETDB1 Predicts Poor Prognosis in Multiple Myeloma. *Biomed Res Int* | 2022 | [PMID:35372573](https://pubmed.ncbi.nlm.nih.gov/35372573/) · [doi](https://doi.org/10.1155/2022/3307873) |
| 7 | Histone Mark Profiling in Pediatric Astrocytomas Reveals Prognostic Significance of H3K9 Trimethylation and Histone Methyltransferase SUV39H1. *Neurotherapeutics* | 2021 | [PMID:34296393](https://pubmed.ncbi.nlm.nih.gov/34296393/) · [doi](https://doi.org/10.1007/s13311-021-01090-x) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 10 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 11 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SETDB1",
  "hgnc_id": "",
  "aliases": [
    "ESET",
    "KMT1E",
    "H3-K9-HMTase4",
    "KG1T",
    "TDRD21"
  ],
  "aliases_source": "NCBI Gene GeneID:9869, E-utilities esummary otheraliases, read 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "SETDB1 is an established oncogene acting through 1q21.3 amplification and over-expression — recurrently amplified in melanoma where it accelerates tumour onset, and amplified in human tumours generally where it causes immune exclusion and checkpoint-blockade resistance. The haematological panel's TSG call with truncating and deletion flags runs against the evidence: losing SETDB1 kills AML cells.",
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
        "melanoma",
        "pan-cancer (1q21.3 amplified tumours)",
        "lung adenocarcinoma (opposing direction)"
      ],
      "note": "Recurrent 1q21.3 amplification with direct functional confirmation that raising SETDB1 accelerates melanoma (PMID:21430779) and that amplification drives immune exclusion and anti-PD-1 resistance (PMID:33953401); the one well-documented exception is lung cancer metastasis, where SETDB1 acts as a suppressor (PMID:25477335)."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "multiple myeloma"
      ],
      "note": "The evidence points to oncogene, not tumour suppressor: SETDB1 is over-expressed in AML and its loss triggers retrotransposon de-silencing, type I interferon and apoptosis (PMID:28887438), and in myeloma SETDB1 copy gain at 1q21 drives over-expression and shorter survival (PMID:35372573)."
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
        "astrocytoma"
      ],
      "note": "Only one small paediatric study exists (46 astrocytomas), and it measures expression, not copy number: SETDB1 is higher in grade III/IV than grade II (PMID:34296393)."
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
        "PMID:21430779",
        "PMID:33953401",
        "PMID:35372573"
      ],
      "refuting": [
        "PMID:25477335"
      ],
      "note": "For adult solid tumours this is as well supported as a copy-number flag gets: SETDB1 sits in a recurrent chromosome 1 amplicon, and functional testing in a zebrafish BRAF(V600E) model showed it, alone among the genes in the interval, accelerates melanoma (PMID:21430779); 1q21.3 amplification in human tumours is associated with immune exclusion and resistance to checkpoint blockade (PMID:33953401). Against that, SETDB1 is down-regulated in highly metastatic lung cancer cells and restoring it suppresses invasion (PMID:25477335), so the amplification call is not universal across solid tumours. For the paediatric group the flag is untested — no paediatric amplification data exist."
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
        "PMID:33953401",
        "PMID:21430779"
      ],
      "refuting": [
        "PMID:25477335"
      ],
      "note": "Raised SETDB1 represses transposable-element-derived regulatory elements and retroviral antigens, excluding T cells (PMID:33953401), and increased SETDB1 levels alone are sufficient to dysregulate HOX genes and accelerate melanoma (PMID:21430779). The lung metastasis work shows the opposite sign in that setting (PMID:25477335), so high expression should be read per tumour type."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "haematological"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No published hotspot in SETDB1 in any haematological malignancy. Searched SETDB1 with leukaemia/lymphoma/myeloma/myeloid title terms and bare-symbol searches for mutation and driver status; nothing returned. Checked, empty."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "haematological"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reports recurrent SETDB1 missense in a blood cancer. SETDB1 is not among the driver genes catalogued in PMID:29625053 either, and a recurrence-only claim in this gene would need the background correction of PMID:23770567."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "haematological"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:28887438",
        "PMID:33953401"
      ],
      "note": "This is the wrong-sign case. A truncating variant in SETDB1 is loss of function, and loss of SETDB1 in AML cells de-silences retrotransposons, produces double-stranded RNA, induces a type I interferon response and kills the cells (PMID:28887438); across tumour models SETDB1 loss increases immunogenicity and T-cell killing (PMID:33953401). Losing this gene does not create a tumour, it exposes one — which is why SETDB1 is being pursued as a drug target rather than reported as a tumour suppressor."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "haematological"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:28887438",
        "PMID:33953401"
      ],
      "note": "Same argument as truncating: structural disruption of SETDB1 is loss of function, and loss is anti-tumour in the haematological setting tested."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "haematological"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:35372573",
        "PMID:28887438"
      ],
      "note": "The recurrent haematological copy-number event at this locus is a gain, not a loss: SETDB1 lies in the 1q21 region whose amplification marks high-risk multiple myeloma, and increased SETDB1 copy number drives over-expression and shorter overall and event-free survival (PMID:35372573). Deletion of SETDB1 has no reported oncogenic effect and is lethal to AML cells (PMID:28887438)."
    }
  ],
  "panel_claims": {
    "gene": "SETDB1",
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
        "panel": "intogen-haematological",
        "name": "IntOGen haematological drivers",
        "version": "1.0.0",
        "group": "haematological",
        "vendor": "oncocommons",
        "creator": "OncoCommons",
        "file": "haematological/oncocommons/intogen-haematological.DriverGenePanel.tsv",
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
        "group": "haematological",
        "panels": [
          "intogen-haematological"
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
      "id": "PMID:21430779",
      "type": "publication",
      "title": "The histone methyltransferase SETDB1 is recurrently amplified in melanoma and accelerates its onset.",
      "journal": "Nature",
      "year": 2011,
      "pmid": "21430779",
      "doi": "10.1038/nature09806",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21430779/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33953401",
      "type": "publication",
      "title": "Epigenetic silencing by SETDB1 suppresses tumour intrinsic immunogenicity.",
      "journal": "Nature",
      "year": 2021,
      "pmid": "33953401",
      "doi": "10.1038/s41586-021-03520-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33953401/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25477335",
      "type": "publication",
      "title": "H3K9 histone methyltransferase, KMT1E/SETDB1, cooperates with the SMAD2/3 pathway to suppress lung cancer metastasis.",
      "journal": "Cancer research",
      "year": 2014,
      "pmid": "25477335",
      "doi": "10.1158/0008-5472.CAN-13-3572",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25477335/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28887438",
      "type": "publication",
      "title": "Silencing of retrotransposons by SETDB1 inhibits the interferon response in acute myeloid leukemia.",
      "journal": "The Journal of cell biology",
      "year": 2017,
      "pmid": "28887438",
      "doi": "10.1083/jcb.201612160",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28887438/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29774127",
      "type": "publication",
      "title": "PAF1 complex interactions with SETDB1 mediate promoter H3K9 methylation and transcriptional repression of Hoxa9 and Meis1 in acute myeloid leukemia.",
      "journal": "Oncotarget",
      "year": 2018,
      "pmid": "29774127",
      "doi": "10.18632/oncotarget.25204",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29774127/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35372573",
      "type": "publication",
      "title": "Increased Expression of SETDB1 Predicts Poor Prognosis in Multiple Myeloma.",
      "journal": "BioMed research international",
      "year": 2022,
      "pmid": "35372573",
      "doi": "10.1155/2022/3307873",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35372573/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34296393",
      "type": "publication",
      "title": "Histone Mark Profiling in Pediatric Astrocytomas Reveals Prognostic Significance of H3K9 Trimethylation and Histone Methyltransferase SUV39H1.",
      "journal": "Neurotherapeutics : the journal of the American Society for Experimental NeuroTherapeutics",
      "year": 2021,
      "pmid": "34296393",
      "doi": "10.1007/s13311-021-01090-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34296393/",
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
      "id": "PMID:29625053",
      "type": "publication",
      "title": "Comprehensive Characterization of Cancer Driver Genes and Mutations.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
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
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
