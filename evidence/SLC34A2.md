# SLC34A2 — evidence as a cancer driver

SLC34A2 encodes **NaPi2b** (NaPi-IIb, NPTIIb, the MX35 ovarian antigen), the
type IIb sodium–phosphate cotransporter of lung, small intestine and other
epithelia. It appears in cancer genomics for one reason: it is the 5' partner in
the **SLC34A2–ROS1** fusion, where it contributes a promoter and the oncogene is
ROS1. Outside that, it is a lineage antigen and an antibody-drug-conjugate
target, not a driver. The panels here call it ONCO in adults and in blood
cancers and **TSG** in children, and ask for amplification, high expression,
hotspots, missense, truncating, disruption and deletion. None of those is
supported, two of them are the wrong sign, and the human knockout phenotype is
published and is not cancer. **The single most important caveat: inheriting a
driver call from fusion annotation attributes ROS1's oncogenicity to its
promoter donor.**

**Verdict:** `refuted` · **Reviewed:** 2026-12-04 · **Panels listing it:** 6

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v3.0.0 | ONCO | amplification; expression (3.0.0 only) |
| haematological | IntOGen haematological #v1.0.0 | ONCO | hotspot, missense, amplification |
| paediatric | ITCC_PEAD #v1.0.0 | **TSG** | hotspot, missense, truncating, disruption, deletion |

`gene_context.py` flags the ONCO/TSG disagreement. Note also that no panel
reports the one event that actually matters for this locus — the fusion.

## Aliases searched

Aliases were read from NCBI Gene GeneID:10568 via E-utilities `esummary`
(`otheraliases`) on 2026-12-04: `NAPI-3B, NAPI-IIb, NPTIIb, NaPi2b, PULAM`.
`MX35` was added after the ovarian literature kept using it for the same
protein (PMID:19300415) — an example of the second source the skill recommends.

Note that `PULAM` is not a cancer alias: it is the abbreviation for
**pulmonary alveolar microlithiasis**, the recessive disease caused by
biallelic loss of this gene. That the gene's own alias list names a
non-neoplastic knockout phenotype is itself informative.

| Query | Result |
| --- | --- |
| `SLC34A2[Title] AND ROS1[Title]` | 5 hits — the fusion literature. |
| `ROS1[Title] AND fusion[Title] AND lung[Title]` | 117 hits; the event is universally reported as a *ROS1* fusion. |
| `phosphotyrosine signaling[Title] AND oncogenic kinases[Title] AND lung cancer[Title]` | 1 hit — PMID:18083107, where SLC34A2-ROS1 was first described. |
| `SLC34A2[Title] AND (pulmonary alveolar microlithiasis OR mutations)[Title]` | 25 hits; this is where the gene's recurrent-variant literature actually lives, and it is a germline lung disease. |
| `(NaPi-IIb[Title] OR NPTIIb[Title] OR NaPi2b[Title]) AND (cancer OR carcinoma OR tumor)[Title]` | 15 hits — almost entirely ADC-target and biomarker work. **This alias step is what surfaced the drug-target literature;** `SLC34A2[Title]` alone does not reach it. |
| `SLC34A2 AND (amplification OR copy number gain)` (bare symbol) | 13 hits, none reporting SLC34A2 amplification as a driver. **Checked, empty.** |
| `SLC34A2 AND (leukemia OR lymphoma OR myeloma)` (bare) | 12 hits, and **every one is a false positive**: the queries match because ROS1 fusion papers also discuss *anaplastic lymphoma kinase*. No haematological SLC34A2 study exists. |
| `SLC34A2 AND (pediatric OR paediatric OR childhood) AND cancer` (bare) | 6 hits, none a paediatric tumour study of this gene. **Checked, empty.** |
| `NAPI-3B` | Checked, empty as a title term. |

## Gene class by cancer type

### Adult solid tumours — no class the evidence supports (recorded as ONCO, low confidence)

SLC34A2 entered the cancer literature through phosphoproteomic profiling of 41
NSCLC cell lines and over 150 NSCLC tumours, which identified novel ALK and ROS
fusion proteins ([PMID:18083107](https://pubmed.ncbi.nlm.nih.gov/18083107/)).
The same fusion has since been found in colorectal adenocarcinoma
([PMID:24296758](https://pubmed.ncbi.nlm.nih.gov/24296758/)) and is
crizotinib-responsive
([PMID:28860822](https://pubmed.ncbi.nlm.nih.gov/28860822/)). In every one of
these, the transforming element is the ROS1 kinase domain; SLC34A2 supplies a
highly expressed epithelial promoter.

Separately, NaPi2b is over-expressed in ovarian and lung carcinoma **and in the
normal tissues from which those tumours arise** — which is precisely why it was
selected as an ADC target and why target-expression biomarkers for it have been
hard to make work
([PMID:33722858](https://pubmed.ncbi.nlm.nih.gov/33722858/)).

### Haematological — no evidence of any kind

Searched and empty. The apparent hits are an artefact of ALK's full name.

### Paediatric — the TSG call is contradicted

The human loss-of-function phenotype for this gene is known and it is not
cancer. Homozygous exonic SLC34A2 mutations — three frameshifts, a chain
termination, an amino-acid substitution, and a deletion spanning the minimal
promoter and first exon — cause **pulmonary alveolar microlithiasis**, a
recessive monogenic disease with full penetrance
([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/)), and a later review
confirms no systemic or neoplastic consequence has been reported
([PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/)).

## Events

### amplification — untested (low)

Flags: `reportAmplification` · Groups: adult_solid, haematological

**Supporting** — none. **Refuting** — none.

Nobody has reported SLC34A2 amplification as a driver event. Searched under
the bare symbol with amplification and copy-number terms — 13 hits, all of
them about ROS1 or XPR1 rather than SLC34A2 itself — and under the NaPi2b,
NaPi-IIb and NPTIIb aliases: checked, empty (see *Aliases searched*). The
nearest relevant observation is a caution rather than a result: in 314 NSCLC cases,
ROS1 gains/amplifications (37.8%) and deletions (25.1%) were mostly chromosome
6 polysomy or monosomy, were heterogeneous within tumours, and had **no impact
on overall survival**
([PMID:26783962](https://pubmed.ncbi.nlm.nih.gov/26783962/)). Copy-number
change at a fusion-partner locus is usually chromosomal noise.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Frequent PAX8-dependent over-expression of SLC34A2 in ovarian and uterine tumours creates a selective dependency on the phosphate exporter XPR1, across 851 cell lines and in patient-derived samples. ([PMID:35437317](https://pubmed.ncbi.nlm.nih.gov/35437317/))

**Refuting**

- In 175 lung adenocarcinomas, high SLC34A2 was found in about two-thirds of patients and **correlated with significantly better overall survival**. ([PMID:28720066](https://pubmed.ncbi.nlm.nih.gov/28720066/))
- SLC34A2/NaPi2b is explicitly a *lineage* antigen, expressed in lung and ovarian tumours and in the normal tissues they arise from; a protein-based biomarker assay could not discern a statistically significant relationship between NaPi2b expression and response. ([PMID:33722858](https://pubmed.ncbi.nlm.nih.gov/33722858/))
- Benign as well as well-differentiated malignant papillary serous ovarian tumours over-express NaPi2b, while poorly differentiated endometrioid tumours do not. ([PMID:19300415](https://pubmed.ncbi.nlm.nih.gov/19300415/))

Note what divides them: PMID:35437317 is about expression marking a *drug
vulnerability* (in a different gene, XPR1); the refuting papers are about
expression marking *tissue of origin and differentiation state*. Neither makes
it an oncogenic driver event, and in lung adenocarcinoma reporting it as one
inverts the prognostic direction.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: haematological, paediatric

**Supporting** — none. **Refuting** — none.

No somatic hotspot exists in SLC34A2. The recurrent variants in this gene are
germline nulls causing a lung disease
([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/)), and SLC34A2 is
not among the 299 driver genes catalogued across 9,423 TCGA exomes
([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)).

### missense — untested (low)

Flags: `reportMissense` · Groups: haematological, paediatric

**Supporting** — none. **Refuting** — none.

Checked under SLC34A2, NaPi2b, NaPi-IIb and NPTIIb. No recurrent somatic
missense reported in a blood cancer or a paediatric tumour.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting** — none found.

**Refuting**

- Six homozygous inactivating mutations across seven unrelated PAM patients — three frameshifts, one chain termination, one missense and one promoter/exon-1 deletion — produce calcium-phosphate microliths in the lungs, with full penetrance. The phenotype of losing SLC34A2 is a mineralisation disease, not a cancer. ([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/))
- A review of the NaPi-IIa/NaPi-IIb clinical genetics confirms biallelic SLC34A2 inactivation gives PAM, with no evidence of disturbed systemic phosphate homeostasis and no cancer association reported. ([PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/))

This is the standard tumour-suppressor test and SLC34A2 fails it: humans who
lack the gene entirely get alveolar microlithiasis, not tumours.

### disruption — refuting (moderate)

Flags: `reportDisruption` · Groups: paediatric

**Supporting** — none found.

**Refuting**

- Structural disruption is loss of function, and loss of function has a known non-neoplastic phenotype. ([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/))
- The structural event that *does* matter here is the SLC34A2–ROS1 rearrangement, where the reportable driver is ROS1. ([PMID:18083107](https://pubmed.ncbi.nlm.nih.gov/18083107/))

A `reportDisruption` flag on SLC34A2 is the most likely route by which a fusion
breakpoint gets attributed to the wrong gene.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: paediatric

**Supporting** — none found.

**Refuting** — one of the PAM alleles is a deletion spanning the minimal
promoter and first exon, i.e. a complete null, and the consequence is
alveolar microlithiasis
([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/),
[PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/)).

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed. PMID:19300415 has no DOI in PubMed's record.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Global survey of phosphotyrosine signaling identifies oncogenic kinases in lung cancer. *Cell* | 2007 | [PMID:18083107](https://pubmed.ncbi.nlm.nih.gov/18083107/) · [doi](https://doi.org/10.1016/j.cell.2007.11.025) |
| 2 | ROS1 and ALK fusions in colorectal cancer, with evidence of intratumoral heterogeneity for molecular drivers. *Mol Cancer Res* | 2014 | [PMID:24296758](https://pubmed.ncbi.nlm.nih.gov/24296758/) · [doi](https://doi.org/10.1158/1541-7786.MCR-13-0479-T) |
| 3 | Response to crizotinib in a lung adenocarcinoma patient harboring a novel SLC34A2-ROS1 fusion variant. *Onco Targets Ther* | 2017 | [PMID:28860822](https://pubmed.ncbi.nlm.nih.gov/28860822/) · [doi](https://doi.org/10.2147/OTT.S136297) |
| 4 | ROS1 copy number alterations are frequent in non-small cell lung cancer. *Oncotarget* | 2016 | [PMID:26783962](https://pubmed.ncbi.nlm.nih.gov/26783962/) · [doi](https://doi.org/10.18632/oncotarget.6921) |
| 5 | Mutations in SLC34A2 cause pulmonary alveolar microlithiasis and are possibly associated with testicular microlithiasis. *Am J Hum Genet* | 2006 | [PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/) · [doi](https://doi.org/10.1086/508263) |
| 6 | Clinical aspects of the phosphate transporters NaPi-IIa and NaPi-IIb: mutations and disease associations. *Pflugers Arch* | 2019 | [PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/) · [doi](https://doi.org/10.1007/s00424-018-2246-5) |
| 7 | The Dolaflexin-based Antibody-Drug Conjugate XMT-1536 Targets the Solid Tumor Lineage Antigen SLC34A2/NaPi2b. *Mol Cancer Ther* | 2021 | [PMID:33722858](https://pubmed.ncbi.nlm.nih.gov/33722858/) · [doi](https://doi.org/10.1158/1535-7163.MCT-20-0183) |
| 8 | Phosphate dysregulation via the XPR1-KIDINS220 protein complex is a therapeutic vulnerability in ovarian cancer. *Nat Cancer* | 2022 | [PMID:35437317](https://pubmed.ncbi.nlm.nih.gov/35437317/) · [doi](https://doi.org/10.1038/s43018-022-00360-7) |
| 9 | The study of phosphate transporter NAPI2B expression in different histological types of epithelial ovarian cancer. *Exp Oncol* | 2009 | [PMID:19300415](https://pubmed.ncbi.nlm.nih.gov/19300415/) |
| 10 | High expression of SLC34A2 is a favorable prognostic marker in lung adenocarcinoma patients. *Tumour Biol* | 2017 | [PMID:28720066](https://pubmed.ncbi.nlm.nih.gov/28720066/) · [doi](https://doi.org/10.1177/1010428317720212) |
| 11 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 12 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 13 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SLC34A2",
  "hgnc_id": "",
  "aliases": [
    "NaPi2b",
    "NaPi-IIb",
    "NAPI-3B",
    "NPTIIb",
    "PULAM",
    "MX35 antigen"
  ],
  "aliases_source": "NCBI Gene GeneID:10568, E-utilities esummary otheraliases, read 2026-12-04 (MX35 added from the ovarian-antigen literature, PMID:19300415)",
  "generated": "2026-12-04",
  "verdict": "refuted",
  "summary": "SLC34A2 (NaPi2b) is a lineage-restricted phosphate transporter, not a cancer driver: where it appears in a driver event it is the 5' partner donating a promoter to SLC34A2-ROS1, where ROS1 is the oncogene; its high expression is a lineage antigen shared with the normal tissue of origin and predicts *better* survival in lung adenocarcinoma; and complete biallelic loss causes pulmonary alveolar microlithiasis, not cancer.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "lung adenocarcinoma",
        "colorectal adenocarcinoma",
        "ovarian carcinoma"
      ],
      "note": "The class is `treatment` of the target kind: SLC34A2/NaPi2b is an active antibody-drug-conjugate target in ovarian and lung cancer (PMID:33722858) and its over-expression marks an XPR1 dependency (PMID:35437317). The evidence supports neither onco nor tsg for SLC34A2 itself — the only oncogenic event involving this locus is the SLC34A2-ROS1 fusion, in which the oncogene is ROS1 (PMID:18083107, PMID:24296758)."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "The class is `none`: there is no haematological SLC34A2 literature at all, and searches that appear to return blood-cancer hits do so because 'ALK' expands to 'anaplastic lymphoma kinase' alongside ROS1."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "The class is `none` and the panel's TSG call is contradicted: biallelic inactivating SLC34A2 mutations cause pulmonary alveolar microlithiasis, a fully penetrant recessive non-neoplastic disease, with no reported cancer predisposition (PMID:16960801, PMID:30542787). No paediatric cancer evidence of any class exists."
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
        "haematological"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports SLC34A2 amplification as a driver event in any tumour type; searched under the bare symbol with amplification and copy-number terms (13 hits, all about ROS1 or XPR1) and under the NaPi2b, NaPi-IIb and NPTIIb aliases. Checked, empty. The related caution is PMID:26783962: copy-number change at a fusion locus is frequently chromosomal polysomy with no survival impact, and should not be mistaken for a focal driver amplification."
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
        "PMID:35437317"
      ],
      "refuting": [
        "PMID:28720066",
        "PMID:33722858",
        "PMID:19300415"
      ],
      "note": "High SLC34A2 is real and therapeutically meaningful — frequent PAX8-dependent over-expression in ovarian and uterine cancer creates a dependency on the phosphate exporter XPR1 (PMID:35437317) — but it is not a driver signal: it is a lineage antigen also expressed in the normal tissues the tumours arise from, and its protein level did not predict response in an ADC trial (PMID:33722858); benign as well as malignant serous ovarian tumours over-express it (PMID:19300415); and in 175 lung adenocarcinomas high SLC34A2 correlated with significantly *better* overall survival (PMID:28720066). A panel that reports high SLC34A2 as an oncogenic event reports it with the wrong sign in lung adenocarcinoma."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No hotspot has been described in SLC34A2 in any malignancy. The recurrent variants in this gene are the germline loss-of-function alleles of pulmonary alveolar microlithiasis (PMID:16960801), which are not somatic and not oncogenic. SLC34A2 is not among the drivers catalogued in PMID:29625053."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reports recurrent somatic SLC34A2 missense in a blood cancer or a paediatric tumour. Checked, empty under SLC34A2, NaPi2b, NaPi-IIb and NPTIIb."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16960801",
        "PMID:30542787"
      ],
      "note": "Truncating SLC34A2 variants are the best-characterised variant class in this gene and their phenotype is known: three frameshifts and a chain termination among six homozygous mutations in seven unrelated patients, causing pulmonary alveolar microlithiasis — a fully penetrant recessive lung disease, not a cancer (PMID:16960801, PMID:30542787). Complete loss of SLC34A2 function does not transform cells, so a truncating variant is not a tumour-suppressor driver event."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16960801",
        "PMID:18083107"
      ],
      "note": "Two distinct problems. Structural disruption of SLC34A2 is loss of function, and biallelic loss of function causes a non-neoplastic disease (PMID:16960801). The one structural event at this locus that does matter in cancer is the SLC34A2-ROS1 rearrangement (PMID:18083107), where the reportable driver is ROS1 — a disruption flag on SLC34A2 that fired on that breakpoint would attribute the event to the wrong gene."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16960801",
        "PMID:30542787"
      ],
      "note": "One of the six PAM-causing alleles is a deletion spanning the minimal promoter and first exon — i.e. a true null — and the resulting disease is alveolar microlithiasis, not malignancy (PMID:16960801, PMID:30542787)."
    }
  ],
  "panel_claims": {
    "gene": "SLC34A2",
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "group": "haematological",
        "panels": [
          "intogen-haematological"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "amplification"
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
      "id": "PMID:18083107",
      "type": "publication",
      "title": "Global survey of phosphotyrosine signaling identifies oncogenic kinases in lung cancer.",
      "journal": "Cell",
      "year": 2007,
      "pmid": "18083107",
      "doi": "10.1016/j.cell.2007.11.025",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18083107/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24296758",
      "type": "publication",
      "title": "ROS1 and ALK fusions in colorectal cancer, with evidence of intratumoral heterogeneity for molecular drivers.",
      "journal": "Molecular cancer research : MCR",
      "year": 2014,
      "pmid": "24296758",
      "doi": "10.1158/1541-7786.MCR-13-0479-T",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24296758/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28860822",
      "type": "publication",
      "title": "Response to crizotinib in a lung adenocarcinoma patient harboring a novel SLC34A2-ROS1 fusion variant.",
      "journal": "OncoTargets and therapy",
      "year": 2017,
      "pmid": "28860822",
      "doi": "10.2147/OTT.S136297",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28860822/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26783962",
      "type": "publication",
      "title": "ROS1 copy number alterations are frequent in non-small cell lung cancer.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "26783962",
      "doi": "10.18632/oncotarget.6921",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26783962/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:16960801",
      "type": "publication",
      "title": "Mutations in SLC34A2 cause pulmonary alveolar microlithiasis and are possibly associated with testicular microlithiasis.",
      "journal": "American journal of human genetics",
      "year": 2006,
      "pmid": "16960801",
      "doi": "10.1086/508263",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16960801/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30542787",
      "type": "publication",
      "title": "Clinical aspects of the phosphate transporters NaPi-IIa and NaPi-IIb: mutations and disease associations.",
      "journal": "Pflugers Archiv : European journal of physiology",
      "year": 2019,
      "pmid": "30542787",
      "doi": "10.1007/s00424-018-2246-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30542787/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33722858",
      "type": "publication",
      "title": "The Dolaflexin-based Antibody-Drug Conjugate XMT-1536 Targets the Solid Tumor Lineage Antigen SLC34A2/NaPi2b.",
      "journal": "Molecular cancer therapeutics",
      "year": 2021,
      "pmid": "33722858",
      "doi": "10.1158/1535-7163.MCT-20-0183",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33722858/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35437317",
      "type": "publication",
      "title": "Phosphate dysregulation via the XPR1-KIDINS220 protein complex is a therapeutic vulnerability in ovarian cancer.",
      "journal": "Nature cancer",
      "year": 2022,
      "pmid": "35437317",
      "doi": "10.1038/s43018-022-00360-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35437317/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:19300415",
      "type": "publication",
      "title": "The study of phosphate transporter NAPI2B expression in different histological types of epithelial ovarian cancer.",
      "journal": "Experimental oncology",
      "year": 2009,
      "pmid": "19300415",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19300415/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28720066",
      "type": "publication",
      "title": "High expression of SLC34A2 is a favorable prognostic marker in lung adenocarcinoma patients.",
      "journal": "Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine",
      "year": 2017,
      "pmid": "28720066",
      "doi": "10.1177/1010428317720212",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28720066/",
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
