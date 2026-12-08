# USP22 — evidence as a cancer driver

USP22 is the deubiquitinase module of the SAGA chromatin-remodelling complex,
at 17p11.2. It has a large and consistent cancer literature — and almost none
of it is about a genomic event. What is published is **expression**: USP22
protein and mRNA are elevated in colorectal, lung, thyroid and prostate
tumours, and high USP22 marks poor prognosis. Four Hartwig adult-solid panels
nevertheless carry USP22 as a **TSG with `reportDeletion=true`**, which is the
opposite sign to most of that literature. The honest answer is not that the
panel is simply wrong: USP22 *loss* is also tumour-promoting in two
well-controlled settings — Kras-driven myeloid leukaemia in mice
([PMID:29844011](https://pubmed.ncbi.nlm.nih.gov/29844011/)) and melanoma
escape from T-cell killing
([PMID:33601053](https://pubmed.ncbi.nlm.nih.gov/33601053/)) — so the gene
genuinely cuts both ways. What is missing on both sides is the thing a driver
panel needs: **no published cohort reports recurrent somatic mutation,
amplification or homozygous deletion of USP22 in any tumour type.** This is a
protein-level prognostic marker with no established reportable genomic driver
event.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v5.34, #v2.0.0, #v2.2.0, #v2.3.0 | TSG | deletion |
| paediatric | ITCC_PEAD #v1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification, deletion |

The panels disagree about the sign: four Hartwig versions call USP22 a TSG,
ITCC calls it ONCO. USP22 was **dropped from Hartwig v3.0.0** (2026-09-01),
the most recent panel in the repository — it is in v5.34, v2.0.0, v2.2.0 and
v2.3.0 and absent from v3.0.0. It is in no haematological panel, including the
IntOGen-derived one, and not in TSO500.

ITCC sets `reportDeletion=TRUE` *and* `reportAmplification=TRUE` on the same
row while calling the gene ONCO — both directions of copy number at once.

## Gene class by cancer type

### Adult solid tumours — ONCO and TSG, both real, moderate confidence

**For ONCO.** USP22 is upregulated in colorectal carcinoma, where knockdown
arrests cells in G1 and represses BMI-1 with derepression of p16INK4a and
p14ARF ([PMID:21928107](https://pubmed.ncbi.nlm.nih.gov/21928107/)); it
deubiquitinates and stabilises COX-2 in non-small-cell lung cancer, where
silencing inhibits proliferation
([PMID:25817787](https://pubmed.ncbi.nlm.nih.gov/25817787/)); it is an
independent predictor of poor overall survival in 156 papillary thyroid
carcinomas ([PMID:23412977](https://pubmed.ncbi.nlm.nih.gov/23412977/)); and
in prostate cancer a prostate-specific USP22-overexpression mouse is
hyperproliferative, with USP22 promoting DNA repair through deubiquitylation
of XPC ([PMID:31740444](https://pubmed.ncbi.nlm.nih.gov/31740444/)). Note what
all four share: the perturbation is *level of expression*, not a mutation, a
deletion or an amplification.

**For TSG.** USP22 loss is also pro-tumour. A genome-wide CRISPR screen found
that deleting USP22 in melanoma cells reduced sensitivity to T-cell killing in
vitro and in vivo, through destabilisation of STAT1 and impaired interferon
signalling; overexpression had the opposite effect
([PMID:33601053](https://pubmed.ncbi.nlm.nih.gov/33601053/)). USP22 is also a
barrier to somatic-cell reprogramming — suppressing it activates pluripotency
genes and represses somatic identity
([PMID:40102626](https://pubmed.ncbi.nlm.nih.gov/40102626/)), which is a
loss-of-differentiation phenotype of the kind a tumour suppressor restrains.

The two sides are not reconcilable into one sign, and this file does not force
one. Both classes are recorded.

### Haematological — not reviewed

No panel in this repository lists USP22 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that USP22 has no haematological role.

### Paediatric — no paediatric evidence (low confidence)

ITCC assigns ONCO with six event flags. Nothing in the literature tests USP22
in a paediatric tumour: `USP22 AND paediatric cancer driver` (MeSH-mapped,
no title restriction) returns zero records, and USP22 does not appear among
the 149 putative driver genes of the 961-tumour childhood cancer landscape
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). The ONCO class
is recorded here because that is the direction the bulk of the adult
expression literature points — but it is an adult call carried across, and
the confidence is low accordingly.

## Events

### deletion — mixed (low)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- Deleting USP22 in melanoma cells makes them resistant to T-cell–mediated
  killing in vitro and in vivo, via loss of STAT1 stability and impaired
  IFNγ–JAK1–STAT1 signalling
  ([PMID:33601053](https://pubmed.ncbi.nlm.nih.gov/33601053/)).
- USP22 deficiency in Kras^G12D/+^ mice shortened survival and drove
  transformation to AML through a block in myeloid differentiation, with a
  transcriptome resembling leukaemic stem cells
  ([PMID:29844011](https://pubmed.ncbi.nlm.nih.gov/29844011/)). Mouse,
  myeloid — supporting for direction, not for the adult-solid setting the
  flag is set in.

**Refuting**

- The dominant human tumour literature points the other way: USP22 is
  *elevated*, not lost, in colorectal carcinoma
  ([PMID:21928107](https://pubmed.ncbi.nlm.nih.gov/21928107/)), NSCLC
  ([PMID:25817787](https://pubmed.ncbi.nlm.nih.gov/25817787/)), papillary
  thyroid carcinoma
  ([PMID:23412977](https://pubmed.ncbi.nlm.nih.gov/23412977/)) and prostate
  cancer ([PMID:31740444](https://pubmed.ncbi.nlm.nih.gov/31740444/)), with
  high expression predicting poor outcome. A classifier reading "frequently
  altered, acts against proliferation when removed" would land on TSG; the
  experiments say the oncogenic state is overexpression.

**What neither side supplies.** No publication found in these searches reports
recurrent *homozygous deletion* of USP22 in a human tumour cohort.
`USP22[Title] AND (copy number OR mutation OR somatic OR driver OR
amplification)[Title]` returns two records, neither of them a genomic-event
cohort. The deletion flag is therefore not supported by the kind of evidence
that would normally justify it, in either direction.

**One untested caution.** USP22 sits at 17p11.2 (NCBI GeneID:23326,
chr17:20,999,595–21,043,418, GRCh38), a region where flanking repeats drive
recurrent deletions in germline disease — the HNPP/CMT1A interval
([PMID:11494267](https://pubmed.ncbi.nlm.nih.gov/11494267/)). Whether that
structural context affects somatic homozygous-deletion calling at this locus
has not been tested, and this review is not asserting that it does. It is
worth checking before the flag is relied on.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting** — none. **Refuting** — none.

No recurrent somatic hotspot has been reported in USP22 in any tumour type,
paediatric or adult.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: paediatric

**Supporting** — none. **Refuting** — none.

No missense variant of USP22 has been functionally characterised in a cancer
context. Every mechanistic study found here perturbs USP22 by knockdown,
knockout or overexpression, never by a point mutation observed in a tumour.

### truncating — untested (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting** — none. **Refuting** — none.

Complete loss of USP22 is tumour-promoting in the mouse models above, so a
truncating variant is at least directionally coherent with the TSG reading —
but no human tumour cohort reports recurrent truncation, and the ITCC row
assigns ONCO while setting the loss-of-function flags.

### disruption — untested (moderate)

Flags: `reportDisruption` · Groups: paediatric

**Supporting** — none. **Refuting** — none.

No structural-variant driver claim exists for USP22.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: paediatric

**Supporting** — none. **Refuting** — none.

This is the flag where the gap between the literature and the panel is most
visible. USP22 overexpression is the best-evidenced oncogenic state
([PMID:31740444](https://pubmed.ncbi.nlm.nih.gov/31740444/),
[PMID:21928107](https://pubmed.ncbi.nlm.nih.gov/21928107/)), and
amplification would be the genomic event that produces it — but no cohort has
reported recurrent USP22 amplification, and none of the overexpression studies
attributes the high expression to copy-number gain. The mechanism proposed in
those papers is transcriptional and post-translational, not genomic.

## Aliases searched

Aliases from NCBI Gene GeneID:23326 and HGNC:12621, both read 2026-12-04.
NCBI lists only `USP3L`; HGNC adds `KIAA1063` as an alias symbol and records
`USP3L` as a previous symbol. Both were searched.

| Query | Yield |
| --- | --- |
| `USP22[Title] AND (oncogene OR tumor suppressor OR tumour suppressor)[Title]` | 3 — all "oncogene", all expression-based |
| `USP22[Title] AND (loss OR deletion OR knockout OR deficiency)[Title]` | 8 — includes the two loss-of-function tumour-promoting studies |
| `USP22[Title] AND (copy number OR mutation OR somatic OR driver OR amplification)[Title]` | 2 — neither is a genomic-event cohort |
| `USP3L[Title] OR KIAA1063[Title]` | 0 — checked, empty |
| `USP22 AND paediatric cancer driver` (no `[Title]`, MeSH-mapped) | 0 — checked, empty |
| `17p11.2[Title] AND (low-copy repeats OR rearrangement OR deletion)[Title]` | 54 — germline rearrangement syndromes; none about USP22 |

## Sources

Publications resolved through PubMed on 2026-12-04. The NCBI records were
fetched through E-utilities and genenames.org on the same date.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | USP22 Functions as an Oncogenic Driver in Prostate Cancer by Regulating Cell Proliferation and DNA Repair. *Cancer Res* | 2020 | [PMID:31740444](https://pubmed.ncbi.nlm.nih.gov/31740444/) · [doi](https://doi.org/10.1158/0008-5472.CAN-19-1033) |
| 2 | USP22 acts as an oncogene by the activation of BMI-1-mediated INK4a/ARF pathway and Akt pathway. *Cell Biochem Biophys* | 2012 | [PMID:21928107](https://pubmed.ncbi.nlm.nih.gov/21928107/) · [doi](https://doi.org/10.1007/s12013-011-9287-0) |
| 3 | USP22 acts as an oncogene by regulating the stability of cyclooxygenase-2 in non-small cell lung cancer. *Biochem Biophys Res Commun* | 2015 | [PMID:25817787](https://pubmed.ncbi.nlm.nih.gov/25817787/) · [doi](https://doi.org/10.1016/j.bbrc.2015.03.093) |
| 4 | Prognostic significance of USP22 as an oncogene in papillary thyroid carcinoma. *Tumour Biol* | 2013 | [PMID:23412977](https://pubmed.ncbi.nlm.nih.gov/23412977/) · [doi](https://doi.org/10.1007/s13277-013-0696-0) |
| 5 | USP22 deficiency leads to myeloid leukemia upon oncogenic Kras activation through a PU.1-dependent mechanism. *Blood* | 2018 | [PMID:29844011](https://pubmed.ncbi.nlm.nih.gov/29844011/) · [doi](https://doi.org/10.1182/blood-2017-10-811760) |
| 6 | USP22 deficiency in melanoma mediates resistance to T cells through IFNγ-JAK1-STAT1 signal axis. *Mol Ther* | 2021 | [PMID:33601053](https://pubmed.ncbi.nlm.nih.gov/33601053/) · [doi](https://doi.org/10.1016/j.ymthe.2021.02.018) |
| 7 | A chromatin-focused CRISPR screen identifies USP22 as a barrier to somatic cell reprogramming. *Commun Biol* | 2025 | [PMID:40102626](https://pubmed.ncbi.nlm.nih.gov/40102626/) · [doi](https://doi.org/10.1038/s42003-025-07899-y) |
| 8 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 9 | Diagnostic strategy for familial and sporadic cases of neuropathy associated with 17p11.2 deletion. *Muscle Nerve* | 2001 | [PMID:11494267](https://pubmed.ncbi.nlm.nih.gov/11494267/) · [doi](https://doi.org/10.1002/mus.1126) |
| 10 | NCBI Gene — USP22, GeneID:23326 | — | [ncbi.nlm.nih.gov/gene/23326](https://www.ncbi.nlm.nih.gov/gene/23326) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "USP22",
  "hgnc_id": "HGNC:12621",
  "aliases": [
    "USP3L",
    "KIAA1063"
  ],
  "aliases_source": "NCBI Gene GeneID:23326, read 2026-12-04 via E-utilities esummary (otheraliases: USP3L); HGNC:12621 via rest.genenames.org, same date (alias_symbol KIAA1063, prev_symbol USP3L)",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "USP22 has substantial cancer evidence in both directions - overexpression is oncogenic in colorectal, lung, thyroid and prostate cancer, while USP22 loss promotes Kras-driven myeloid leukaemia and melanoma immune escape - but no published cohort reports recurrent somatic mutation, amplification or homozygous deletion in any tumour type. It is a protein-level prognostic marker with no established reportable genomic driver event, and the panels disagree on its sign.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "colorectal",
        "non-small-cell lung",
        "papillary thyroid",
        "prostate",
        "melanoma"
      ],
      "note": "Overexpression is oncogenic in four tumour types; loss impairs interferon signalling and T-cell killing in melanoma. Both directions have functional support, and the evidence is about expression level rather than any genomic event."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists USP22 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that USP22 has no haematological role."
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
      "note": "No paediatric evidence of any kind; the ONCO class follows the adult overexpression literature and is carried across rather than tested."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:33601053",
        "PMID:29844011"
      ],
      "refuting": [
        "PMID:31740444",
        "PMID:21928107",
        "PMID:25817787",
        "PMID:23412977"
      ],
      "note": "USP22 loss is tumour-promoting in melanoma immune escape and in Kras-driven mouse AML, but the dominant human tumour literature finds USP22 elevated and prognostically bad. No cohort reports recurrent homozygous USP22 deletion in any tumour type, so neither side supports the flag with the evidence a driver panel needs."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic hotspot reported in USP22 in any tumour type."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No USP22 missense variant has been functionally characterised in cancer; every mechanistic study perturbs the gene by knockdown, knockout or overexpression."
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
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Directionally coherent with the loss-of-function evidence, but no human tumour cohort reports recurrent truncation, and the ITCC row sets these loss-of-function flags while calling the gene ONCO."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No structural-variant driver claim exists for USP22."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Overexpression is the best-evidenced oncogenic state, but no cohort reports recurrent USP22 amplification and none of the overexpression studies attributes high USP22 to copy-number gain; the proposed mechanisms are transcriptional and post-translational."
    }
  ],
  "panel_claims": {
    "gene": "USP22",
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
      "id": "PMID:31740444",
      "type": "publication",
      "title": "USP22 Functions as an Oncogenic Driver in Prostate Cancer by Regulating Cell Proliferation and DNA Repair.",
      "journal": "Cancer research",
      "year": 2020,
      "pmid": "31740444",
      "doi": "10.1158/0008-5472.CAN-19-1033",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31740444/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:21928107",
      "type": "publication",
      "title": "USP22 acts as an oncogene by the activation of BMI-1-mediated INK4a/ARF pathway and Akt pathway.",
      "journal": "Cell biochemistry and biophysics",
      "year": 2012,
      "pmid": "21928107",
      "doi": "10.1007/s12013-011-9287-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21928107/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25817787",
      "type": "publication",
      "title": "USP22 acts as an oncogene by regulating the stability of cyclooxygenase-2 in non-small cell lung cancer.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2015,
      "pmid": "25817787",
      "doi": "10.1016/j.bbrc.2015.03.093",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25817787/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23412977",
      "type": "publication",
      "title": "Prognostic significance of USP22 as an oncogene in papillary thyroid carcinoma.",
      "journal": "Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine",
      "year": 2013,
      "pmid": "23412977",
      "doi": "10.1007/s13277-013-0696-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23412977/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29844011",
      "type": "publication",
      "title": "USP22 deficiency leads to myeloid leukemia upon oncogenic Kras activation through a PU.1-dependent mechanism.",
      "journal": "Blood",
      "year": 2018,
      "pmid": "29844011",
      "doi": "10.1182/blood-2017-10-811760",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29844011/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33601053",
      "type": "publication",
      "title": "USP22 deficiency in melanoma mediates resistance to T cells through IFNγ-JAK1-STAT1 signal axis.",
      "journal": "Molecular therapy : the journal of the American Society of Gene Therapy",
      "year": 2021,
      "pmid": "33601053",
      "doi": "10.1016/j.ymthe.2021.02.018",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33601053/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40102626",
      "type": "publication",
      "title": "A chromatin-focused CRISPR screen identifies USP22 as a barrier to somatic cell reprogramming.",
      "journal": "Communications biology",
      "year": 2025,
      "pmid": "40102626",
      "doi": "10.1038/s42003-025-07899-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40102626/",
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
      "id": "PMID:11494267",
      "type": "publication",
      "title": "Diagnostic strategy for familial and sporadic cases of neuropathy associated with 17p11.2 deletion.",
      "journal": "Muscle & nerve",
      "year": 2001,
      "pmid": "11494267",
      "doi": "10.1002/mus.1126",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11494267/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "NCBIGene:23326",
      "type": "database",
      "title": "NCBI Gene — USP22 (ubiquitin specific peptidase 22), GeneID:23326, 17p11.2, chr17:20999595-21043418 (GRCh38)",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/23326",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
