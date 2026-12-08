# PDCD1 — evidence as a cancer driver

PDCD1 encodes PD-1, the inhibitory receptor on T cells that nivolumab and pembrolizumab block. It is one of the most consequential genes in modern oncology and one of the weakest entries on a somatic driver panel: the receptor is expressed on lymphocytes, not on the carcinoma, so in a solid tumour biopsy most of the PDCD1 signal comes from the infiltrate. Six panels in this repository list PDCD1 and they disagree about what it is — four Hartwig versions call it ONCO and ask for amplification (and, from 3.0.0, high expression), while TSO500_AS 2.3.0, from the same creator on the same day, calls it TSG and asks for the full point-mutation set. The literature supports neither call in adult solid tumours. There is one excellent, functionally validated PDCD1 driver lesion in the literature — biallelic and monoallelic **deletion** of PDCD1 in T-cell non-Hodgkin lymphoma, where PD-1 is a haploinsufficient tumour suppressor — and it sits in a disease group no panel here covers. So the honest answer to the question this batch was set is: **PDCD1 is on these panels because it is targetable, not because it drives the tumour.**

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

`gene_context.py` flags the class disagreement, and the split does not follow the group boundary — it follows the assay.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 | ONCO | amplification |
| `adult_solid` | Hartwig_AS 3.0.0 | ONCO | amplification, expression |
| `adult_solid` | TSO500_AS 2.3.0 | **TSG** | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | *(no event flags set)* |

PDCD1 is absent from Hartwig_AS 5.34 (created 2024-08-26) and was added at 2.0.0 (2025-04-10), so it is one of the genes that entered the adult solid panel in the 2.x series. It is absent from the IntOGen haematological panel, which is where the evidence actually is. Hartwig_AS 2.3.0 and TSO500_AS 2.3.0 were both created on 2025-12-11 by Hartwig Medical Foundation and assign opposite classes to the same gene.

## Gene class by cancer type

### Adult solid tumours — neither panel class is supported (low confidence)

No cohort paper reporting recurrent somatic PDCD1 point mutation, amplification or deletion as a driver of an adult solid tumour was found by any search run here. What the searches return instead is two other literatures.

The first is the therapeutic one, and it is overwhelming. In previously untreated advanced NSCLC with PD-L1 expression on at least 50% of tumour cells, pembrolizumab gave median progression-free survival of 10.3 against 6.0 months on platinum chemotherapy and a 6-month overall survival of 80.2% against 72.4% ([PMID:27718847](https://pubmed.ncbi.nlm.nih.gov/27718847/)). Note what selected those patients: **PD-L1** protein on tumour cells, measured by immunohistochemistry — the ligand, encoded by CD274, not PDCD1. The validated biomarker in this axis is a different gene from the one on the panel.

The second is a genuine tumour-cell-intrinsic claim. Murine and human melanomas were shown to contain PD-1-expressing cancer subpopulations; inhibiting melanoma PD-1 by RNAi, blocking antibodies or mutagenesis of the signalling motifs suppressed tumour growth in immunocompetent, immunocompromised **and PD-1-deficient** recipients, while melanoma-specific PD-1 overexpression enhanced tumorigenicity, acting through mTOR effectors ([PMID:26359984](https://pubmed.ncbi.nlm.nih.gov/26359984/)). That is a real oncogenic mechanism and it is why `onco` is recorded for this group — but it is a statement about expression in melanoma, not about a somatic event a driver caller would find, and it has not been replicated as a recurrent genomic lesion.

The TSG call is less supportable still in this group: the published consequence of PDCD1 loss of function is unrestrained T-cell proliferation, which is a lymphoma mechanism (below) and an immune-toxicity mechanism, not a carcinoma one.

### Haematological — not reviewed

No panel in this repository lists PDCD1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PDCD1 has no haematological role.

### Paediatric — TSG claimed, untested (low confidence)

ITCC_PEAD lists PDCD1 as TSG and sets no event flags at all, so there is no specific claim to test. `tsg` is recorded here because it is the direction the only solid functional evidence points in, but the cohort behind that evidence is adult T-cell non-Hodgkin lymphoma ([PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/)); no paediatric-specific PDCD1 finding was retrieved. PDCD1 did not come up in searches of the childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)), and paediatric solid tumours carry few coding drivers in general, so the adult call should not simply be carried across.

### Haematological — where the evidence is, and no panel here covers it

A genome-wide in vivo transposon screen in T cells identified PDCD1 as a master suppressor of oncogenic T-cell signalling. Mono- and biallelic deletions of PDCD1 recur in human T-cell lymphomas at frequencies that can exceed 30%; mechanistically PD-1 raises PTEN levels and attenuates AKT and PKC signalling, and homozygous or heterozygous deletion of PD-1 allowed unrestricted T-cell growth after an oncogenic insult and produced rapidly developing, transplantable, highly aggressive lymphomas in vivo ([PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/)). Recurrence, mechanism, animal model, dose-dependence — this is as complete a tumour suppressor case as the literature offers.

It also has a clinical corroboration that is hard to read any other way. In a phase II study, three patients with adult T-cell leukemia-lymphoma given a PD-1 inhibitor progressed rapidly, and the trial was stopped ([PMID:29768155](https://pubmed.ncbi.nlm.nih.gov/29768155/)). Removing PD-1 function from a T-cell malignancy accelerates it.

The IntOGen haematological panel in this repository does not list PDCD1.

## Events

### amplification — refuting (moderate)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting**

- None found. No publication reporting recurrent genomic amplification of PDCD1 itself in any tumour type was retrieved.

**Refuting**

- The recurrent, disease-specific copy-number event in this pathway is at **9p24.1**, and integrative copy-number/expression analysis identified the genes at the amplification peak as **PD-L1 and PD-L2** (with JAK2 in the extended region), in nodular sclerosing Hodgkin lymphoma and primary mediastinal large B-cell lymphoma — [PMID:20628145](https://pubmed.ncbi.nlm.nih.gov/20628145/)

PDCD1 is on 2q37.3; the ligands are on 9p24.1. `reportAmplification` on PDCD1 looks like the PD-1 *pathway*'s amplification event attached to the wrong gene. If the intent is to flag this lesion, the genes to flag are CD274 and PDCD1LG2, and the disease is lymphoma.

### expression — mixed (low)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Melanoma cell-intrinsic PD-1 promotes tumour growth, including in immunodeficient and PD-1-deficient hosts; overexpression enhances tumorigenicity — [PMID:26359984](https://pubmed.ncbi.nlm.nih.gov/26359984/)

**Refuting**

- The validated, trial-qualified expression biomarker in this axis is PD-L1 protein on tumour cells, not PD-1: KEYNOTE-024 enrolled on a PD-L1 tumour proportion score ≥50% — [PMID:27718847](https://pubmed.ncbi.nlm.nih.gov/27718847/)

Two separate problems with this flag. Mechanistically, there is one good paper for tumour-cell PD-1 in one tumour type and a very large clinical literature that uses the ligand instead. Technically, PDCD1 expression measured on a bulk tumour biopsy is dominated by tumour-infiltrating lymphocytes, so a high-expression call is as likely to be reporting an inflamed microenvironment as anything about the tumour cells — which may be useful information, but it is immune-phenotype information, not a driver event.

### deletion — mixed (high)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- Mono- and biallelic PDCD1 deletions recur in human T-cell lymphomas at frequencies exceeding 30%; PD-1 loss permits unrestricted T-cell growth after an oncogenic insult and causes aggressive lymphoma in mice — [PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/)
- Rapid progression of adult T-cell leukemia-lymphoma on a PD-1 inhibitor, consistent with loss of PD-1 restraint accelerating a T-cell malignancy — [PMID:29768155](https://pubmed.ncbi.nlm.nih.gov/29768155/)

**Refuting**

- Nothing supports PDCD1 deletion as a driver in the group where the flag is actually set. The single tumour-cell-intrinsic solid-tumour paper argues the opposite direction — melanoma PD-1 *promotes* growth, so losing it should not help the tumour — [PMID:26359984](https://pubmed.ncbi.nlm.nih.gov/26359984/)

This is the best-supported event for PDCD1 anywhere, and the only panel that sets it, TSO500_AS 2.3.0, sets it for adult solid tumours. The event is right; the group is wrong.

### truncating — untested (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting / Refuting**

- None found either way. The published PDCD1 loss-of-function lesion in lymphoma is a copy-number deletion, not a nonsense or splice variant; no cohort reporting recurrent somatic truncating PDCD1 variants in any cancer was retrieved.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting / Refuting**

- None found either way. No recurrent PDCD1 structural rearrangement or fusion in cancer was retrieved. (Contrast CTLA4, where CTLA4-CD28 fusion is a real lesion of mature T-cell lymphomas — the analogous PDCD1 event has not been described.)

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- None found either way. There is no published recurrent somatic PDCD1 hotspot residue in cancer. A title search for PDCD1 with amplification or copy number returns nothing at all.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting / Refuting**

- None found either way in the somatic setting.

The PDCD1 variant literature that does exist is germline association work: PDCD1 SNPs rs7421861 and rs10204525 were associated with NAFLD-related hepatocellular carcinoma risk in 594 NAFLD and 391 NAFLD-HCC patients ([PMID:33808740](https://pubmed.ncbi.nlm.nih.gov/33808740/)). That is a predisposition-association finding, not a somatic driver missense, and a tumour-only panel flagging PDCD1 missense will not be surfacing it.

## Evidence against

Searched under aliases as well as the HGNC symbol: **PDCD1**, **PD-1**, **PD1**, **CD279**, and the ligand names **PD-L1**/**CD274** and **PD-L2**/**PDCD1LG2** to make sure ligand findings were not being mistaken for receptor findings. The alias search is what produced most of this file: `PDCD1[Title]` returns 138 mostly irrelevant records, while the tumour-suppressor evidence is published as *PD-1* ([PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/)), the clinical signal as *PD-1 inhibitor* ([PMID:29768155](https://pubmed.ncbi.nlm.nih.gov/29768155/)) and the amplification locus as *PD-1 ligand* ([PMID:20628145](https://pubmed.ncbi.nlm.nih.gov/20628145/)). The reverse error matters just as much here: searching "PD-1" pulls in a very large PD-L1 literature that is about CD274, a different gene on a different chromosome, and most of the amplification and expression claims a casual search attaches to "PD-1" belong to the ligand.

Searched deliberately. `PDCD1[Title] AND (passenger OR artefact OR reappraisal OR revisited OR false positive)` returns zero records; so does `PDCD1[Title] AND amplification` and `PDCD1[Title] AND (amplification OR copy number OR somatic mutation OR driver)[Title]`, against 138 records for `PDCD1[Title]` overall — the somatic-genomics literature for this gene essentially does not exist. `PDCD1[Title] AND (deletion OR structural variation OR disruption)[Title]` returns five records, none a cancer driver cohort. `PDCD1[Title] AND (mutations OR variants)[Title] AND cancer` returns nineteen, which on inspection are germline polymorphism-association studies and splicing mechanism work ([PMID:33808740](https://pubmed.ncbi.nlm.nih.gov/33808740/)), not somatic driver reports.

The recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) cannot even be applied here, because no recurrence claim was found to test — which is itself the finding. Nor was PDCD1 retrieved as a driver from searches around the pan-cancer driver consensus ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)) or the Hartwig metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)) that the adult panels derive from.

The empty column in this file therefore means "checked", and the refuting material that does exist — the 9p24.1 locus belonging to the ligands, and the T-cell-lymphoma TSG mechanism running opposite to the ONCO call — is the substance of the review.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | PD-1 is a haploinsufficient suppressor of T cell lymphomagenesis. *Nature* | 2017 | [PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/) · [doi](https://doi.org/10.1038/nature24649) |
| 2 | Rapid Progression of Adult T-Cell Leukemia-Lymphoma after PD-1 Inhibitor Therapy. *The New England journal of medicine* | 2018 | [PMID:29768155](https://pubmed.ncbi.nlm.nih.gov/29768155/) · [doi](https://doi.org/10.1056/NEJMc1803181) |
| 3 | Melanoma Cell-Intrinsic PD-1 Receptor Functions Promote Tumor Growth. *Cell* | 2015 | [PMID:26359984](https://pubmed.ncbi.nlm.nih.gov/26359984/) · [doi](https://doi.org/10.1016/j.cell.2015.08.052) |
| 4 | Integrative analysis reveals selective 9p24.1 amplification, increased PD-1 ligand expression, and further induction via JAK2 in nodular sclerosing Hodgkin lymphoma and primary mediastinal large B-cell lymphoma. *Blood* | 2010 | [PMID:20628145](https://pubmed.ncbi.nlm.nih.gov/20628145/) · [doi](https://doi.org/10.1182/blood-2010-05-282780) |
| 5 | Pembrolizumab versus Chemotherapy for PD-L1-Positive Non-Small-Cell Lung Cancer. *The New England journal of medicine* | 2016 | [PMID:27718847](https://pubmed.ncbi.nlm.nih.gov/27718847/) · [doi](https://doi.org/10.1056/NEJMoa1606774) |
| 6 | A PDCD1 Role in the Genetic Predisposition to NAFLD-HCC? *Cancers* | 2021 | [PMID:33808740](https://pubmed.ncbi.nlm.nih.gov/33808740/) · [doi](https://doi.org/10.3390/cancers13061412) |
| 7 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 8 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PDCD1",
  "hgnc_id": "",
  "aliases": [
    "PD-1",
    "PD1",
    "CD279"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "PDCD1 encodes PD-1, the target of pembrolizumab and nivolumab, and has essentially no somatic driver evidence in adult solid tumours: the receptor sits on infiltrating lymphocytes, the validated expression biomarker is the ligand PD-L1 rather than PD-1, and the recurrent 9p24.1 amplification in this pathway targets PD-L1/PD-L2, not PDCD1 at 2q37.3. The one strong driver lesion is PDCD1 deletion in T-cell non-Hodgkin lymphoma, where PD-1 is a haploinsufficient tumour suppressor - a haematological event that no panel in this repository covers.",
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
        "melanoma (tumour-cell-intrinsic, expression-level only)"
      ],
      "note": "Neither panel class is supported by a somatic driver finding. The only tumour-cell-intrinsic evidence is that melanoma PD-1 expression promotes growth even in PD-1-deficient hosts, which points oncogenic but is an expression phenotype in one tumour type rather than a recurrent genomic lesion; the TSO500 TSG call has no support in this group at all, because PD-1 loss of function is a T-cell phenotype."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PDCD1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PDCD1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "ITCC_PEAD calls PDCD1 a TSG and sets no event flags, so there is no specific claim to test; tsg is recorded as the direction the functional evidence points, but that evidence is adult T-cell lymphoma and no paediatric-specific PDCD1 finding was retrieved."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:20628145"
      ],
      "note": "No publication reporting recurrent genomic amplification of PDCD1 itself was retrieved. The recurrent copy-number event in this pathway is 9p24.1, whose amplification peak was shown by integrative copy-number and expression analysis to contain PD-L1 and PD-L2 (with JAK2 in the extended region) in nodular sclerosing Hodgkin lymphoma and primary mediastinal large B-cell lymphoma. PDCD1 is at 2q37.3 and is not part of that amplicon, so this flag appears to attach a pathway event to the wrong gene."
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
      "confidence": "low",
      "supporting": [
        "PMID:26359984"
      ],
      "refuting": [
        "PMID:27718847"
      ],
      "note": "Supporting: melanoma cell-intrinsic PD-1 promotes tumour growth in immunocompetent, immunocompromised and PD-1-deficient recipients, and overexpression increases tumorigenicity. Refuting as a PDCD1 claim: the trial-qualified expression biomarker in this axis is PD-L1 protein on tumour cells, which is how KEYNOTE-024 selected patients, not PD-1. A further technical caveat is that PDCD1 expression measured on a bulk biopsy is largely a tumour-infiltrating-lymphocyte readout, so a high-expression call describes the microenvironment rather than the tumour cell."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:29143824",
        "PMID:29768155"
      ],
      "refuting": [
        "PMID:26359984"
      ],
      "note": "The best-evidenced PDCD1 event anywhere, and set for the wrong group. Mono- and biallelic PDCD1 deletions recur in human T-cell lymphomas at frequencies exceeding 30%; PD-1 raises PTEN and attenuates AKT and PKC signalling, and its deletion allows unrestricted T-cell growth after an oncogenic insult and causes aggressive transplantable lymphoma in mice, while clinically three patients with adult T-cell leukemia-lymphoma progressed rapidly on a PD-1 inhibitor. Refuting in the adult solid group where the flag actually sits: the only tumour-cell-intrinsic solid-tumour evidence says melanoma PD-1 promotes growth, so losing it should not help the tumour."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent somatic truncating PDCD1 variants in any cancer was retrieved. The published PDCD1 loss-of-function lesion in T-cell lymphoma is a copy-number deletion, not a nonsense or splice variant."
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
      "note": "No recurrent PDCD1 structural rearrangement or fusion in cancer was retrieved. Unlike CTLA4, which has a transforming CTLA4-CD28 fusion in mature T-cell lymphomas, no analogous PDCD1 fusion has been described."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "There is no published recurrent somatic PDCD1 hotspot residue in cancer. Title searches for PDCD1 with amplification, copy number, somatic mutation or driver return no records at all, against 138 records for PDCD1 in the title overall."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No somatic recurrent PDCD1 missense was retrieved. The PDCD1 variant literature is germline association work - for example PDCD1 SNPs rs7421861 and rs10204525 associated with NAFLD-related hepatocellular carcinoma risk - which a tumour-only panel flagging somatic missense will not surface."
    }
  ],
  "panel_claims": {
    "gene": "PDCD1",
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": []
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
          "tsg"
        ],
        "events": []
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:29143824",
      "type": "publication",
      "title": "PD-1 is a haploinsufficient suppressor of T cell lymphomagenesis.",
      "journal": "Nature",
      "year": 2017,
      "pmid": "29143824",
      "doi": "10.1038/nature24649",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29143824/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:29768155",
      "type": "publication",
      "title": "Rapid Progression of Adult T-Cell Leukemia-Lymphoma after PD-1 Inhibitor Therapy.",
      "journal": "The New England journal of medicine",
      "year": 2018,
      "pmid": "29768155",
      "doi": "10.1056/NEJMc1803181",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29768155/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26359984",
      "type": "publication",
      "title": "Melanoma Cell-Intrinsic PD-1 Receptor Functions Promote Tumor Growth.",
      "journal": "Cell",
      "year": 2015,
      "pmid": "26359984",
      "doi": "10.1016/j.cell.2015.08.052",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26359984/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:20628145",
      "type": "publication",
      "title": "Integrative analysis reveals selective 9p24.1 amplification, increased PD-1 ligand expression, and further induction via JAK2 in nodular sclerosing Hodgkin lymphoma and primary mediastinal large B-cell lymphoma.",
      "journal": "Blood",
      "year": 2010,
      "pmid": "20628145",
      "doi": "10.1182/blood-2010-05-282780",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20628145/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:27718847",
      "type": "publication",
      "title": "Pembrolizumab versus Chemotherapy for PD-L1-Positive Non-Small-Cell Lung Cancer.",
      "journal": "The New England journal of medicine",
      "year": 2016,
      "pmid": "27718847",
      "doi": "10.1056/NEJMoa1606774",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27718847/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:33808740",
      "type": "publication",
      "title": "A PDCD1 Role in the Genetic Predisposition to NAFLD-HCC?",
      "journal": "Cancers",
      "year": 2021,
      "pmid": "33808740",
      "doi": "10.3390/cancers13061412",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33808740/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
    }
  ]
}
```
