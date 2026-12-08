# PTK2 — evidence as a cancer driver

PTK2 is focal adhesion kinase (FAK), and the panels' ONCO call is right — but only for
two of the event types they flag. FAK is a cytoplasmic tyrosine kinase that is
**overexpressed and activated** in several advanced-stage solid cancers, promoting
invasion, survival and stem-cell self-renewal, and it is an active small-molecule drug
target ([PMID:25098269](https://pubmed.ncbi.nlm.nih.gov/25098269/)). The genomic event
with real cohort support is **amplification**: PTK2 at 8q24.3 is a distinct amplification
target in hepatocellular carcinoma — and notably MYC at 8q24.1 did *not* show the
copy-number/expression correlation in the same tumours, so PTK2 is not simply riding the
8q24 MYC amplicon ([PMID:14578863](https://pubmed.ncbi.nlm.nih.gov/14578863/)). PTK2 is
amplified in 35% of castration-resistant prostate cancers against 1% of localised
disease ([PMID:24114522](https://pubmed.ncbi.nlm.nih.gov/24114522/)), and PTK2/FAK
amplification predicts poorer disease-free survival in two independent HPV-negative
head-and-neck cohorts plus TCGA
([PMID:27036135](https://pubmed.ncbi.nlm.nih.gov/27036135/)). What has **no** support is
a point-mutation driver: no recurrent PTK2 hotspot or somatic missense driver appears in
any publication retrieved here. And the paediatric panel's truncating and disruption
flags are mechanistically backwards — the naturally occurring C-terminal fragment of FAK,
FRNK, is an **inhibitor** of FAK ([PMID:9164850](https://pubmed.ncbi.nlm.nih.gov/9164850/)).

**Verdict:** `established` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

All five panels agree PTK2 is ONCO, which matches the literature. They disagree with
each other about which events to report, and the paediatric panel adds two
loss-of-function flags to an oncogene.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v3.0.0 | ONCO | hotspot, missense, amplification; **expression** (`reportHighExpression`, v3.0.0 only) |
| paediatric | ITCC_PEAD #v1.0.0 | ONCO | hotspot, missense, **truncating**, **disruption**, amplification |

Two within-repository inconsistencies are visible before any literature is read:
`reportHighExpression` appears only in Hartwig_AS v3.0.0 and in no earlier version, and
ITCC_PEAD sets `reportNonsense`, `reportSplice` and `reportDisruption` on a gene it
types ONCO while the Hartwig panels do not.

## Gene class by cancer type

### Adult solid tumours — ONCO, high confidence, but the mechanism is dosage, not mutation

The consensus mechanism is over-expression and activation rather than mutation: FAK is
"overexpressed and activated in several advanced-stage solid cancers" and acts through
both kinase-dependent and kinase-independent functions on cell movement, invasion,
survival and cancer stem cell self-renewal; small-molecule FAK inhibitors reduce tumour
growth and metastasis preclinically and have shown clinical activity
([PMID:25098269](https://pubmed.ncbi.nlm.nih.gov/25098269/)).

The copy-number evidence is unusually clean for a gene in an amplicon-dense region.
Okamoto and colleagues profiled 39 hepatocellular carcinomas by CGH, found high-level
8q23–q24 gains, and then tested 14 candidate genes in that interval for
copy-number-to-expression correlation. PTK2 (8q24.3) and EIF3S3 (8q23.3) correlated;
**MYC (8q24.1) did not**, and Southern blotting confirmed PTK2 amplification in 19% of
the 27 tumours examined ([PMID:14578863](https://pubmed.ncbi.nlm.nih.gov/14578863/)).
That is a direct answer to the obvious objection — that a PTK2 gain is a passenger of
the MYC amplicon — and it goes against the objection.

Two further cohorts support the amplification claim with clinical correlates: PTK2 was
amplified in 35% of castration-resistant prostate cancers versus 1% of localised
disease, with FAK inhibition reducing proliferation and migration in PC3 cells
([PMID:24114522](https://pubmed.ncbi.nlm.nih.gov/24114522/)); and in HPV-negative head
and neck squamous cell carcinoma, PTK2/FAK amplification was associated with poorer
disease-free survival in two independent cohorts (p = 0.012 and 0.034), with mRNA
expression also associated (p = 0.03) and both reproduced in TCGA
([PMID:27036135](https://pubmed.ncbi.nlm.nih.gov/27036135/)).

CIViC holds a gene record for PTK2 (gene 4663) with **zero curated variants**, read
2026-12-04 — consistent with a gene whose oncogenic contribution is dosage rather than a
specific reportable allele. ClinGen holds no PTK2 gene–disease entry at all (full
gene-validity table downloaded 2026-12-04).

### Haematological — not reviewed

No panel in this repository lists PTK2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PTK2 has no haematological role.

### Paediatric — ONCO by extension only; the paediatric evidence is expression and drug response, not genomic events

FAK is "often dysregulated in cancer, being upregulated and/or overactivated in several
adult and **pediatric** tumor types", and in rhabdomyosarcoma both in vitro and
preclinical work supports a role in motility, invasion and proliferation that FAK
inhibitors block ([PMID:33182556](https://pubmed.ncbi.nlm.nih.gov/33182556/)). In
neuroblastoma, FAK is required for α5β1-integrin-stimulated motility and FAK inhibition
is proposed for controlling tumour progression
([PMID:17828307](https://pubmed.ncbi.nlm.nih.gov/17828307/)).

None of that is a reportable genomic event. No paediatric cohort retrieved reports PTK2
amplification, a PTK2 hotspot, or a recurrent somatic PTK2 mutation in a childhood
tumour. **This is the pattern where a gene is a genuine drug target and protein
biomarker but has no genomic driver event a sequencing panel can report** — the
paediatric PTK2 entry flags five event classes and the literature supports none of them
in that setting.

### Haematological — not claimed by any panel

No panel lists PTK2 haematologically, and nothing retrieved argues it should.

## Events

### amplification — supporting (high)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- PTK2 (8q24.3) identified as a probable amplification target at 8q23–q24 in
  hepatocellular carcinoma, confirmed by Southern blot in 19% of 27 tumours, with
  expression correlating with copy number — while MYC at 8q24.1 did not correlate
  ([PMID:14578863](https://pubmed.ncbi.nlm.nih.gov/14578863/)).
- Amplified in 35% of castration-resistant prostate cancers versus 1% of localised
  prostate cancer, validated by FISH in a progression cohort
  ([PMID:24114522](https://pubmed.ncbi.nlm.nih.gov/24114522/)).
- Associated with poorer disease-free survival in two independent HPV-negative HNSCC
  cohorts and reproduced in TCGA
  ([PMID:27036135](https://pubmed.ncbi.nlm.nih.gov/27036135/)).

**Refuting**

- The standing objection — that 8q24.3 gain is a passenger of the MYC amplicon — was
  tested directly in the HCC cohort and did not hold
  ([PMID:14578863](https://pubmed.ncbi.nlm.nih.gov/14578863/)). Searched for an explicit
  counter-argument with `(PTK2 OR FAK) AND (passenger OR "not a driver" OR reappraisal OR
  "false positive")`; the 168 hits were FAK mechanism and inhibitor papers, with no
  reappraisal of PTK2's driver status among them.

**Paediatric caveat:** every cohort above is adult. The ITCC_PEAD amplification flag has
no paediatric cohort behind it in anything retrieved.

### expression — supporting (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- FAK is overexpressed and activated in several advanced-stage solid cancers, and this
  is the dominant mechanism by which it contributes to tumour progression
  ([PMID:25098269](https://pubmed.ncbi.nlm.nih.gov/25098269/)).
- PTK2/FAK mRNA expression was associated with worse disease-free survival in
  HPV-negative HNSCC (p = 0.03), and proteomic profiling identified FAK over-expression
  as a biomarker of radioresistance that FAK inhibition reverses
  ([PMID:27036135](https://pubmed.ncbi.nlm.nih.gov/27036135/)).
- Elevated PTK2 expression tracked copy number and associated with large tumour size in
  HCC ([PMID:14578863](https://pubmed.ncbi.nlm.nih.gov/14578863/)).

**Refuting**

- Nothing found against it.

This is the flag that best matches the biology, and it is set by **only one of the five
panels** (Hartwig_AS v3.0.0). It is also the only flag that could capture PTK2's role in
paediatric tumours, and the paediatric panel does not set it.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- None. No recurrent somatic PTK2 codon is reported in any retrieved publication.

**Refuting**

- No paper argues against it directly. The FAK consensus review describes the oncogenic
  mechanism as over-expression and activation and does not describe recurrent activating
  mutations ([PMID:25098269](https://pubmed.ncbi.nlm.nih.gov/25098269/)).

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- None. `(PTK2[Title] OR FAK[Title]) AND (mutation OR hotspot)` returns 215 papers, but
  the ones inspected are engineered mutagenesis of phosphorylation sites and kinase
  residues in mechanistic studies, not somatic variants from tumour cohorts.

**Refuting**

- Nothing addresses it directly; see the note on the consensus mechanism above.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- **The sign is wrong, and this gene has a published demonstration of it.** The
  C-terminal non-catalytic domain of FAK is expressed in some cells as a separate
  protein, FRNK (FAK-related non-kinase); overexpressing FRNK **inhibits** tyrosine
  phosphorylation of pp125FAK and its substrates and inhibits cell spreading on
  fibronectin ([PMID:9164850](https://pubmed.ncbi.nlm.nih.gov/9164850/)). A truncating
  PTK2 event that removes the kinase domain produces a FRNK-like species, which
  antagonises FAK rather than activating it. Truncation of an oncogene whose own
  truncated product is its endogenous inhibitor is not a gain-of-function event.

### disruption — refuting (moderate)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- None. No publication retrieved reports a structural variant disrupting PTK2 as a
  driver event in any tumour, paediatric or adult.

**Refuting**

- Same argument as truncating: a structural break in the gene body that separates the
  C-terminal domain from the kinase domain is the FRNK configuration, which inhibits FAK
  ([PMID:9164850](https://pubmed.ncbi.nlm.nih.gov/9164850/)).

## Sources

Resolved through PubMed on 2026-12-04. The ClinGen and CIViC records were read the same
day; their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | FAK in cancer: mechanistic findings and clinical applications. *Nat Rev Cancer* | 2014 | [PMID:25098269](https://pubmed.ncbi.nlm.nih.gov/25098269/) · [doi](https://doi.org/10.1038/nrc3792) |
| 2 | PTK2 and EIF3S3 genes may be amplification targets at 8q23-q24 and are associated with large hepatocellular carcinomas. *Hepatology* | 2003 | [PMID:14578863](https://pubmed.ncbi.nlm.nih.gov/14578863/) · [doi](https://doi.org/10.1053/jhep.2003.50457) |
| 3 | Somatic copy number alterations by whole-exome sequencing implicates YWHAZ and PTK2 in castration-resistant prostate cancer. *J Pathol* | 2013 | [PMID:24114522](https://pubmed.ncbi.nlm.nih.gov/24114522/) · [doi](https://doi.org/10.1002/path.4274) |
| 4 | Proteomic Profiling Identifies PTK2/FAK as a Driver of Radioresistance in HPV-negative Head and Neck Cancer. *Clin Cancer Res* | 2016 | [PMID:27036135](https://pubmed.ncbi.nlm.nih.gov/27036135/) · [doi](https://doi.org/10.1158/1078-0432.CCR-15-2785) |
| 5 | Identification of integrin-stimulated sites of serine phosphorylation in FRNK, the separately expressed C-terminal domain of focal adhesion kinase: a potential role for protein kinase A. *Biochem J* | 1997 | [PMID:9164850](https://pubmed.ncbi.nlm.nih.gov/9164850/) · [doi](https://doi.org/10.1042/bj3240141) |
| 6 | FAK Signaling in Rhabdomyosarcoma. *Int J Mol Sci* | 2020 | [PMID:33182556](https://pubmed.ncbi.nlm.nih.gov/33182556/) · [doi](https://doi.org/10.3390/ijms21228422) |
| 7 | Distinct FAK-Src activation events promote alpha5beta1 and alpha4beta1 integrin-stimulated neuroblastoma cell motility. *Oncogene* | 2008 | [PMID:17828307](https://pubmed.ncbi.nlm.nih.gov/17828307/) · [doi](https://doi.org/10.1038/sj.onc.1210770) |
| 8 | CIViC — PTK2 (gene 4663): 0 curated variants | — | [civicdb.org](https://civicdb.org/genes/4663) |
| 9 | ClinGen gene–disease validity — no PTK2 entry (full curation table downloaded and searched 2026-12-04) | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PTK2",
  "hgnc_id": "HGNC:9611",
  "aliases": [
    "FAK",
    "FAK1",
    "FADK",
    "FADK 1",
    "FRNK",
    "p125FAK",
    "pp125FAK",
    "PPP1R71"
  ],
  "aliases_source": "NCBI Gene GeneID:5747 (otheraliases), read 2026-12-04; cross-checked against HGNC:9611 alias_symbol (FAK, FADK, FAK1, PPP1R71)",
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "PTK2/FAK is an established oncogene, but by dosage rather than by mutation: amplification at 8q24.3 is supported in hepatocellular, castration-resistant prostate and HPV-negative head-and-neck cancer, and the HCC study showed PTK2 is a distinct amplification target rather than a MYC-amplicon passenger. No recurrent hotspot or somatic missense driver exists in the retrieved literature, the paediatric panel's truncating and disruption flags are the wrong sign because FAK's own C-terminal fragment FRNK inhibits FAK, and the flag that matches the biology, reportHighExpression, is set by only one panel of five.",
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
        "hepatocellular carcinoma",
        "castration-resistant prostate cancer",
        "HPV-negative head and neck squamous cell carcinoma"
      ],
      "note": "Oncogene by over-expression, activation and gene amplification rather than by point mutation; the 8q24.3 amplification is supported in three independent tumour types and was shown not to track MYC in the cohort that tested both."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PTK2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PTK2 has no haematological role."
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
        "rhabdomyosarcoma",
        "neuroblastoma"
      ],
      "note": "FAK is upregulated and overactivated in paediatric tumours and is an active drug target there, but every retrieved paediatric result is protein- or activity-level. No paediatric cohort reports PTK2 amplification, a hotspot or a recurrent somatic mutation, so none of the five flags ITCC_PEAD sets can report what is actually measurable."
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
        "PMID:14578863",
        "PMID:24114522",
        "PMID:27036135"
      ],
      "refuting": [],
      "note": "PTK2 (8q24.3) confirmed as an amplification target in 19% of HCCs with expression tracking copy number while MYC at 8q24.1 did not correlate; amplified in 35% of CRPC against 1% of localised prostate cancer; associated with poorer disease-free survival in two independent HPV-negative HNSCC cohorts and in TCGA. The 8q24 passenger objection was tested directly and did not hold. All cohorts are adult — the ITCC_PEAD amplification flag has no paediatric cohort behind it."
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
        "PMID:25098269",
        "PMID:27036135",
        "PMID:14578863"
      ],
      "refuting": [],
      "note": "Over-expression and activation is the consensus oncogenic mechanism for FAK; PTK2 mRNA expression was associated with worse disease-free survival in HPV-negative HNSCC and FAK over-expression is a biomarker of radioresistance that FAK inhibition reverses. This is the flag that best matches the biology and it is set by only one of the five panels (Hartwig_AS v3.0.0); the paediatric panel, where expression is the only measurable signal, does not set it."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic PTK2 codon is reported in any retrieved publication, and the consensus review describes the oncogenic mechanism as over-expression and activation rather than recurrent activating mutation (PMID:25098269). Set by all five panels."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "(PTK2[Title] OR FAK[Title]) AND (mutation OR hotspot) returns 215 papers, but those inspected are engineered mutagenesis of phosphorylation sites and kinase residues in mechanistic studies, not somatic variants from tumour cohorts. No somatic PTK2 missense driver was found."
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
        "PMID:9164850"
      ],
      "note": "Wrong sign for an oncogene, with a published demonstration specific to this gene: FRNK, the separately expressed C-terminal non-catalytic domain of FAK, INHIBITS pp125FAK tyrosine phosphorylation and cell spreading when overexpressed. A truncating PTK2 event that removes the kinase domain produces a FRNK-like antagonist, not an activated kinase. Set by ITCC_PEAD only; the Hartwig panels correctly leave it off."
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
        "PMID:9164850"
      ],
      "note": "No structural variant disrupting PTK2 is reported as a driver in any tumour. The same FRNK argument applies: a break separating the C-terminal domain from the kinase domain is the inhibitory configuration. Set by ITCC_PEAD only."
    }
  ],
  "panel_claims": {
    "gene": "PTK2",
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
          "hotspot",
          "missense",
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
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:25098269",
      "type": "publication",
      "title": "FAK in cancer: mechanistic findings and clinical applications.",
      "journal": "Nature reviews. Cancer",
      "year": 2014,
      "pmid": "25098269",
      "doi": "10.1038/nrc3792",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25098269/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:14578863",
      "type": "publication",
      "title": "PTK2 and EIF3S3 genes may be amplification targets at 8q23-q24 and are associated with large hepatocellular carcinomas.",
      "journal": "Hepatology (Baltimore, Md.)",
      "year": 2003,
      "pmid": "14578863",
      "doi": "10.1053/jhep.2003.50457",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14578863/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24114522",
      "type": "publication",
      "title": "Somatic copy number alterations by whole-exome sequencing implicates YWHAZ and PTK2 in castration-resistant prostate cancer.",
      "journal": "The Journal of pathology",
      "year": 2013,
      "pmid": "24114522",
      "doi": "10.1002/path.4274",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24114522/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27036135",
      "type": "publication",
      "title": "Proteomic Profiling Identifies PTK2/FAK as a Driver of Radioresistance in HPV-negative Head and Neck Cancer.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2016,
      "pmid": "27036135",
      "doi": "10.1158/1078-0432.CCR-15-2785",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27036135/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:9164850",
      "type": "publication",
      "title": "Identification of integrin-stimulated sites of serine phosphorylation in FRNK, the separately expressed C-terminal domain of focal adhesion kinase: a potential role for protein kinase A.",
      "journal": "The Biochemical journal",
      "year": 1997,
      "pmid": "9164850",
      "doi": "10.1042/bj3240141",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9164850/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33182556",
      "type": "publication",
      "title": "FAK Signaling in Rhabdomyosarcoma.",
      "journal": "International journal of molecular sciences",
      "year": 2020,
      "pmid": "33182556",
      "doi": "10.3390/ijms21228422",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33182556/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:17828307",
      "type": "publication",
      "title": "Distinct FAK-Src activation events promote alpha5beta1 and alpha4beta1 integrin-stimulated neuroblastoma cell motility.",
      "journal": "Oncogene",
      "year": 2008,
      "pmid": "17828307",
      "doi": "10.1038/sj.onc.1210770",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17828307/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CIVIC:4663",
      "type": "database",
      "title": "CIViC gene record for PTK2 (gene 4663): 0 curated variants",
      "journal": "CIViC",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/genes/4663",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CLINGEN:PTK2-none",
      "type": "database",
      "title": "ClinGen gene-disease validity: no PTK2 entry in the full curation table (downloaded and searched 2026-12-04)",
      "journal": "ClinGen",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/gene-validity",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
