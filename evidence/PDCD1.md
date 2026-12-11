# PDCD1 — evidence as a cancer driver

PDCD1 encodes PD-1, the inhibitory receptor on T cells that nivolumab and pembrolizumab block. It is one of the most consequential genes in modern oncology and one of the weakest entries on a *somatic driver* panel, and this re-review separates those two statements rather than averaging them. PD-1 is the direct target of approved checkpoint inhibitors in adult solid tumours and in Hodgkin lymphoma, and it is a functionally validated haploinsufficient tumour suppressor in T-cell non-Hodgkin lymphoma, where mono- and biallelic deletions recur. Either of those settles the only question the verdict asks — is this gene cancer-associated — so the verdict is `established`. What is *not* established is almost every flag the panels set: six panels list PDCD1, they disagree about whether it is ONCO or TSG, and the one event with excellent evidence, `deletion`, is switched on for the wrong disease group.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## What changed since the previous review

The previous file (2026-12-03) recorded `mixed-signals`. Three things move it:

1. **The `treatment` class now has somewhere to go.** PD-1 is the target, not merely the pathway, of pembrolizumab and nivolumab. That is a `treatment` role of the target kind, held at high confidence, and the old file had nowhere to record it except as a caveat in prose.
2. **The haematological group was reviewed and then recorded as unreviewed.** The old file discussed the T-cell lymphoma tumour-suppressor evidence at length under a `## Haematological` heading and still set `assessed: false` with no class. That was a bookkeeping error against the gene's best evidence, and it is fixed here: `tsg`, high confidence.
3. **`mixed-signals` was answering the wrong question.** Nobody argues PDCD1 is a passenger. The disagreement is about mode of action and about which panel flag is right, and those live in the event rows, where they are preserved in full.

**The germline trap, checked explicitly.** Germline reporting is switched on across the board for PDCD1, and the gene does have Mendelian disease: inherited PD-1 deficiency, reported in a child who had tuberculosis and died of pulmonary autoimmunity ([PMID:34183838](https://pubmed.ncbi.nlm.nih.gov/34183838/)). That phenotype is infectious and autoimmune, **not neoplastic** — consistent with PDCD1's NCBI aliases `SLEB2`, `ADMIO4` and `AIMTBS`, which name autoimmune syndromes. `germline` in this schema means germline predisposition to *cancer*, so it is **not** recorded as a class for PDCD1.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 2 of 24 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — treatment (target), high confidence

No cohort paper reporting recurrent somatic PDCD1 point mutation, amplification or deletion as a driver of an adult solid tumour was found by any search run here, in this review or the last. What the searches return instead is the therapeutic literature, and it is overwhelming. In previously untreated advanced NSCLC with PD-L1 expression on at least 50% of tumour cells, pembrolizumab — an anti-PD-1 antibody, so PDCD1's protein is the drug's target — gave median progression-free survival of 10.3 against 6.0 months on platinum chemotherapy and 6-month overall survival of 80.2% against 72.4% ([PMID:27718847](https://pubmed.ncbi.nlm.nih.gov/27718847/)).

Note carefully what selected those patients: **PD-L1** protein on tumour cells, measured by immunohistochemistry — the *ligand*, encoded by CD274, not PDCD1. So PDCD1's treatment role here is of the **target** kind and not of the selection kind; the validated selection biomarker in this axis is a different gene on a different chromosome, and a panel that flags PDCD1 in order to capture checkpoint-inhibitor eligibility has flagged the wrong half of the interaction.

There is also one genuine tumour-cell-intrinsic claim. Murine and human melanomas were shown to contain PD-1-expressing cancer subpopulations; inhibiting melanoma PD-1 by RNAi, blocking antibodies or mutagenesis of the signalling motifs suppressed tumour growth in immunocompetent, immunocompromised **and PD-1-deficient** recipients, while melanoma-specific PD-1 overexpression enhanced tumorigenicity, acting through mTOR effectors ([PMID:26359984](https://pubmed.ncbi.nlm.nih.gov/26359984/)). That is a real oncogenic mechanism, but it is a statement about expression in one tumour type, not about a somatic event a driver caller would find, and it has not been replicated as a recurrent genomic lesion. It is recorded in the `expression` event rather than as an `onco` class.

The competing TSG call is less supportable still in this group: the published consequence of PD-1 loss of function is unrestrained T-cell proliferation, which is a lymphoma mechanism and an immune-toxicity mechanism, not a carcinoma one.

### Haematological — tsg + treatment, high confidence

**This group is where the driver evidence lives, and no panel in this repository covers it.**

A genome-wide in vivo transposon screen in T cells identified PDCD1 as a master suppressor of oncogenic T-cell signalling. Mono- and biallelic deletions of PDCD1 recur in human T-cell lymphomas at frequencies that can exceed 30%; mechanistically PD-1 raises PTEN levels and attenuates AKT and PKC signalling, and homozygous or heterozygous deletion of PD-1 allowed unrestricted T-cell growth after an oncogenic insult and produced rapidly developing, transplantable, highly aggressive lymphomas in vivo ([PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/)). Recurrence, mechanism, animal model, dose-dependence — this is as complete a tumour suppressor case as the literature offers, and it is why the class here is `tsg` at high confidence.

It has a clinical corroboration that is hard to read any other way. In a phase II study, three patients with adult T-cell leukemia-lymphoma given a PD-1 inhibitor progressed rapidly and the trial was stopped ([PMID:29768155](https://pubmed.ncbi.nlm.nih.gov/29768155/)). Removing PD-1 function from a T-cell malignancy accelerates it.

The same group also carries a `treatment` role, of the target kind and in the opposite direction, which is the sharpest illustration available of why class and disease context cannot be collapsed. In relapsed or refractory classical Hodgkin lymphoma, nivolumab produced an objective response in 20 of 23 heavily pretreated patients (87%), with 24-week progression-free survival of 86% ([PMID:25482239](https://pubmed.ncbi.nlm.nih.gov/25482239/)). Blocking PD-1 is highly effective in one haematological malignancy and actively harmful in another.

### Paediatric — treatment, moderate confidence

Paediatric reporting lists PDCD1 as TSG and sets no event flags at all, so there is no specific driver claim to test, and none was found: no paediatric cohort implicating somatic PDCD1 was retrieved, and PDCD1 did not surface in searches of the childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). The adult T-cell-lymphoma TSG finding should not be carried across, and is not.

What the paediatric literature does support is a treatment role, with a sharp internal split. In KEYNOTE-051, a phase 1–2 trial in 154 treated children and adolescents, pembrolizumab gave an objective response in 9 of 15 patients with relapsed or refractory Hodgkin lymphoma (60.0%, 95% CI 32.3–83.7) but in only 8 of 136 patients with solid tumours and other lymphomas (5.9%), and the authors conclude that PD-L1 expression alone is not sufficient as a biomarker for selecting paediatric patients ([PMID:31812554](https://pubmed.ncbi.nlm.nih.gov/31812554/)). Confidence is `moderate`: a single-arm interim analysis, convincing in Hodgkin lymphoma and plainly negative across paediatric solid tumours.

## Events

### amplification — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. No publication reporting recurrent genomic amplification of PDCD1 itself in any tumour type was retrieved.

**Refuting**

- The recurrent, disease-specific copy-number event in this pathway is at **9p24.1**, and integrative copy-number/expression analysis identified the genes at the amplification peak as **PD-L1 and PD-L2** (with JAK2 in the extended region), in nodular sclerosing Hodgkin lymphoma and primary mediastinal large B-cell lymphoma — [PMID:20628145](https://pubmed.ncbi.nlm.nih.gov/20628145/)

PDCD1 is on 2q37.3; the ligands are on 9p24.1. `amplification` on PDCD1 looks like the PD-1 *pathway*'s amplification event attached to the wrong gene. If the intent is to flag this lesion, the genes to flag are CD274 and PDCD1LG2, and the disease is lymphoma. Four adult solid revisions report this event.

### expression — mixed (low)

Groups: adult_solid

**Supporting**

- Melanoma cell-intrinsic PD-1 promotes tumour growth, including in immunodeficient and PD-1-deficient hosts; overexpression enhances tumorigenicity — [PMID:26359984](https://pubmed.ncbi.nlm.nih.gov/26359984/)

**Refuting**

- The validated, trial-qualified expression biomarker in this axis is PD-L1 protein on tumour cells, not PD-1: KEYNOTE-024 enrolled on a PD-L1 tumour proportion score ≥50% — [PMID:27718847](https://pubmed.ncbi.nlm.nih.gov/27718847/)

Two separate problems with this flag. Mechanistically, there is one good paper for tumour-cell PD-1 in one tumour type and a very large clinical literature that uses the ligand instead. Technically, PDCD1 expression measured on a bulk tumour biopsy is dominated by tumour-infiltrating lymphocytes, so a high-expression call is as likely to be reporting an inflamed microenvironment as anything about the tumour cells — which may be useful information, but it is immune-phenotype information, not a driver event.

### deletion — mixed (high)

Groups: adult_solid

**Supporting**

- Mono- and biallelic PDCD1 deletions recur in human T-cell lymphomas at frequencies exceeding 30%; PD-1 loss permits unrestricted T-cell growth after an oncogenic insult and causes aggressive lymphoma in mice — [PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/)
- Rapid progression of adult T-cell leukemia-lymphoma on a PD-1 inhibitor, consistent with loss of PD-1 restraint accelerating a T-cell malignancy — [PMID:29768155](https://pubmed.ncbi.nlm.nih.gov/29768155/)

**Refuting**

- Nothing supports PDCD1 deletion as a driver in the group where the flag is actually set. The single tumour-cell-intrinsic solid-tumour paper argues the opposite direction — melanoma PD-1 *promotes* growth, so losing it should not help the tumour — [PMID:26359984](https://pubmed.ncbi.nlm.nih.gov/26359984/)

This is the best-supported event for PDCD1 anywhere, and the two settings that report it both do so for adult solid tumours. **The event is right; the group is wrong.** A reviewer acting on this file would ask for PDCD1 deletion to be considered in the haematological group rather than kept in the adult solid one.

### truncating — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way. The published PDCD1 loss-of-function lesion in lymphoma is a copy-number deletion, not a nonsense or splice variant; no cohort reporting recurrent somatic truncating PDCD1 variants in any cancer was retrieved.

### disruption — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way. No recurrent PDCD1 structural rearrangement or fusion in cancer was retrieved. (Contrast CTLA4, where a CTLA4-CD28 fusion is a real lesion of mature T-cell lymphomas — the analogous PDCD1 event has not been described.)

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way. There is no published recurrent somatic PDCD1 hotspot residue in cancer.

### missense — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way in the somatic setting. The PDCD1 variant literature that exists is germline association work, covered below.

### germline — mixed (low)

Groups: adult_solid

**Supporting**

- PDCD1 SNPs rs7421861 and rs10204525 were associated with NAFLD-related hepatocellular carcinoma risk across 594 NAFLD and 391 NAFLD-HCC patients — a risk-association finding, not a Mendelian predisposition gene — [PMID:33808740](https://pubmed.ncbi.nlm.nih.gov/33808740/)

**Refuting**

- The characterised Mendelian PDCD1 phenotype is **not neoplastic**: inherited PD-1 deficiency presented as tuberculosis and fatal pulmonary autoimmunity, with the patient's leukocytes failing to express PD-1 or respond to PD-1-mediated suppression — [PMID:34183838](https://pubmed.ncbi.nlm.nih.gov/34183838/)

Only one adult solid setting reports these events. This is the error the format specification calls out by name: an inherited disease that is not a tumour syndrome does not make a gene a germline cancer gene. A common-SNP association with HCC risk is a different kind of claim again, and not one a tumour-normal germline reporting flag is built to surface.

## Evidence against

Searched under aliases as well as the HGNC symbol. NCBI Gene record 5133 lists `ADMIO4`, `AIMTBS`, `CD279`, `PD-1`, `PD1`, `SLEB2`, `hPD-1`, `hPD-l` and `hSLE1`, at 2q37.3 ([NCBI Gene 5133](https://www.ncbi.nlm.nih.gov/gene/5133), re-read 2026-12-08).

| Alias searched | What it yielded |
| --- | --- |
| `PDCD1` | ~138 title records, mostly germline-association and mechanism work; essentially no somatic-genomics literature |
| `PD-1`, `PD1` | The bulk of the field: the tumour-suppressor screen, the ATL progression report, and the entire checkpoint-inhibitor literature |
| `CD279` | Flow-cytometry and immunophenotyping usage; nothing on somatic driver status |
| `SLEB2`, `ADMIO4`, `AIMTBS`, `hSLE1` | Autoimmune-disease symbols — systemic lupus and infantile-onset multisystem autoimmunity — which is the non-neoplastic germline phenotype above, and the reason `germline` is not a class here |
| `PD-L1`/`CD274`, `PD-L2`/`PDCD1LG2` | Searched deliberately **so that ligand findings would not be mistaken for receptor findings**, which is where the 9p24.1 amplification and the PD-L1 selection biomarker belong |

The alias search is what produced most of this file: the tumour-suppressor evidence is published as *PD-1* ([PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/)), the clinical signal as *PD-1 inhibitor* ([PMID:29768155](https://pubmed.ncbi.nlm.nih.gov/29768155/)) and the amplification locus as *PD-1 ligand* ([PMID:20628145](https://pubmed.ncbi.nlm.nih.gov/20628145/)). The reverse error matters just as much: searching "PD-1" pulls in a very large PD-L1 literature that is about CD274, a different gene on a different chromosome, and most of the amplification and expression claims a casual search attaches to "PD-1" belong to the ligand.

`PDCD1[Title]` combined with passenger, artefact, reappraisal, revisited or false positive returns zero records; so do title searches for PDCD1 with amplification, copy number, somatic mutation or driver. The somatic-genomics literature for this gene essentially does not exist, which is itself the finding. The recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) cannot even be applied, because no recurrence claim was found to test. PDCD1 was not retrieved as a driver from searches around the pan-cancer driver consensus ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)) or the metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)).

The empty columns in this file therefore mean "checked". What the search did turn up against the panels — the 9p24.1 locus belonging to the ligands, the T-cell-lymphoma TSG mechanism running opposite to the ONCO call, and the non-neoplastic germline phenotype — is the substance of the review.

## Sources

Resolved through PubMed: [PMID:25482239](https://pubmed.ncbi.nlm.nih.gov/25482239/), [PMID:31812554](https://pubmed.ncbi.nlm.nih.gov/31812554/) and [PMID:34183838](https://pubmed.ncbi.nlm.nih.gov/34183838/) on 2026-12-08, the remainder on 2026-12-03; titles, journals, years and DOIs are as the API returned them. The NCBI Gene record was read through the E-utilities API on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | PD-1 is a haploinsufficient suppressor of T cell lymphomagenesis. *Nature* | 2017 | [PMID:29143824](https://pubmed.ncbi.nlm.nih.gov/29143824/) · [doi](https://doi.org/10.1038/nature24649) |
| 2 | Rapid Progression of Adult T-Cell Leukemia-Lymphoma after PD-1 Inhibitor Therapy. *N Engl J Med* | 2018 | [PMID:29768155](https://pubmed.ncbi.nlm.nih.gov/29768155/) · [doi](https://doi.org/10.1056/NEJMc1803181) |
| 3 | PD-1 blockade with nivolumab in relapsed or refractory Hodgkin's lymphoma. *N Engl J Med* | 2015 | [PMID:25482239](https://pubmed.ncbi.nlm.nih.gov/25482239/) · [doi](https://doi.org/10.1056/NEJMoa1411087) |
| 4 | Pembrolizumab in paediatric patients with advanced melanoma or a PD-L1-positive, advanced, relapsed, or refractory solid tumour or lymphoma (KEYNOTE-051). *Lancet Oncol* | 2020 | [PMID:31812554](https://pubmed.ncbi.nlm.nih.gov/31812554/) · [doi](https://doi.org/10.1016/S1470-2045(19)30671-0) |
| 5 | Melanoma Cell-Intrinsic PD-1 Receptor Functions Promote Tumor Growth. *Cell* | 2015 | [PMID:26359984](https://pubmed.ncbi.nlm.nih.gov/26359984/) · [doi](https://doi.org/10.1016/j.cell.2015.08.052) |
| 6 | Integrative analysis reveals selective 9p24.1 amplification, increased PD-1 ligand expression, and further induction via JAK2 in nodular sclerosing Hodgkin lymphoma and primary mediastinal large B-cell lymphoma. *Blood* | 2010 | [PMID:20628145](https://pubmed.ncbi.nlm.nih.gov/20628145/) · [doi](https://doi.org/10.1182/blood-2010-05-282780) |
| 7 | Pembrolizumab versus Chemotherapy for PD-L1-Positive Non-Small-Cell Lung Cancer. *N Engl J Med* | 2016 | [PMID:27718847](https://pubmed.ncbi.nlm.nih.gov/27718847/) · [doi](https://doi.org/10.1056/NEJMoa1606774) |
| 8 | Inherited PD-1 deficiency underlies tuberculosis and autoimmunity in a child. *Nat Med* | 2021 | [PMID:34183838](https://pubmed.ncbi.nlm.nih.gov/34183838/) · [doi](https://doi.org/10.1038/s41591-021-01388-5) |
| 9 | A PDCD1 Role in the Genetic Predisposition to NAFLD-HCC? *Cancers* | 2021 | [PMID:33808740](https://pubmed.ncbi.nlm.nih.gov/33808740/) · [doi](https://doi.org/10.3390/cancers13061412) |
| 10 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 11 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 12 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 14 | NCBI Gene — PDCD1 (Gene ID 5133) | — | [ncbi.nlm.nih.gov/gene/5133](https://www.ncbi.nlm.nih.gov/gene/5133) |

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
    "CD279",
    "hPD-1",
    "hPD-l",
    "SLEB2",
    "ADMIO4",
    "AIMTBS",
    "hSLE1"
  ],
  "aliases_source": "NCBI Gene GeneID:5133 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "PDCD1 encodes PD-1, the direct target of pembrolizumab and nivolumab in adult solid tumours and in Hodgkin lymphoma, and it is a functionally validated haploinsufficient tumour suppressor in T-cell non-Hodgkin lymphoma where mono- and biallelic deletions recur above 30%. Either case settles that the gene is cancer-associated, so the verdict is established - but almost none of the panels' specific flags survive: PDCD1 is not amplified (the 9p24.1 amplicon belongs to the ligands CD274 and PDCD1LG2), its germline phenotype is autoimmune rather than neoplastic, and the one well-evidenced event, deletion, is switched on for adult solid tumours instead of the haematological group where it occurs.",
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
        "non-small-cell lung carcinoma",
        "melanoma"
      ],
      "note": "Treatment role of the target kind: PD-1 is what pembrolizumab and nivolumab bind, and KEYNOTE-024 showed a progression-free and overall survival benefit over chemotherapy in advanced NSCLC. No somatic PDCD1 driver event in an adult solid tumour was retrieved, so neither the ONCO nor the TSG panel call is supported here; the selection biomarker in this axis is PD-L1 protein, encoded by CD274, not PDCD1."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "T-cell non-Hodgkin lymphoma",
        "adult T-cell leukaemia-lymphoma",
        "classical Hodgkin lymphoma"
      ],
      "note": "The driver evidence is here and no panel in this repository covers it: an in vivo transposon screen identified PD-1 as a suppressor of oncogenic T-cell signalling, mono- and biallelic PDCD1 deletions recur in T-cell lymphomas above 30%, and PD-1 loss produces aggressive transplantable lymphoma in mice, with three ATL patients progressing rapidly on a PD-1 inhibitor. The treatment role runs the opposite way in a different disease: nivolumab gave an 87% objective response rate in relapsed or refractory classical Hodgkin lymphoma."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "classical Hodgkin lymphoma"
      ],
      "note": "No paediatric cohort implicating somatic PDCD1 was retrieved, so the paediatric TSG call is a carried-over adult class with no paediatric driver evidence and no event flags behind it. What is supported is a treatment role with a sharp split: in KEYNOTE-051 pembrolizumab gave a 60% objective response rate in relapsed or refractory Hodgkin lymphoma but only 5.9% across paediatric solid tumours and other lymphomas, and the authors conclude PD-L1 expression alone does not select paediatric patients."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:20628145"
      ],
      "note": "No publication reporting recurrent genomic amplification of PDCD1 itself was retrieved. The recurrent copy-number event in this pathway is 9p24.1, whose amplification peak contains PD-L1 and PD-L2 with JAK2 in the extended region, in nodular sclerosing Hodgkin lymphoma and primary mediastinal large B-cell lymphoma. PDCD1 is at 2q37.3 and is not in that amplicon, so the flag attaches a pathway event to the wrong gene."
    },
    {
      "event": "expression",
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
      "note": "Melanoma cell-intrinsic PD-1 promotes tumour growth even in PD-1-deficient hosts, and overexpression increases tumorigenicity, but that is one tumour type and has not been replicated as a genomic lesion. The trial-qualified expression biomarker in this axis is PD-L1 protein on tumour cells, which is how KEYNOTE-024 selected patients. PDCD1 expression on a bulk biopsy is largely a tumour-infiltrating-lymphocyte readout, so the call describes the microenvironment rather than the tumour cell."
    },
    {
      "event": "deletion",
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
      "note": "The best-evidenced PDCD1 event anywhere, and set for the wrong group: mono- and biallelic deletions recur above 30% in T-cell lymphomas, PD-1 loss permits unrestricted T-cell growth after an oncogenic insult and causes aggressive transplantable lymphoma, and ATL patients progressed rapidly on a PD-1 inhibitor. In the adult solid group where the event is actually reported, nothing supports it and the one tumour-cell-intrinsic paper runs the other way."
    },
    {
      "event": "truncating",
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
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "There is no published recurrent somatic PDCD1 hotspot residue in cancer. Title searches for PDCD1 with amplification, copy number, somatic mutation or driver return no records at all, against roughly 138 records for PDCD1 in the title overall."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic PDCD1 missense was retrieved. The PDCD1 variant literature is germline association work, which a tumour-only somatic missense flag will not surface."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:33808740"
      ],
      "refuting": [
        "PMID:34183838"
      ],
      "note": "Only one adult solid setting reports these events, and the one positive is a common-SNP association with NAFLD-related hepatocellular carcinoma risk rather than a Mendelian predisposition finding. The characterised inherited PDCD1 phenotype is tuberculosis and fatal pulmonary autoimmunity, which is not neoplastic, so germline is not recorded as a class for this gene."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 2 of 24 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "not in NCG",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "absent",
      "role": "",
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cacao",
      "status": "absent",
      "role": "",
      "detail": "no entry in cacao.grch38.bed (all four entry kinds)",
      "url": "https://github.com/sigven/cacao",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cpsr",
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
      "url": "https://sigven.github.io/cpsr/articles/virtual_panels.html",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier2",
      "status": "absent",
      "role": "",
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "az300",
      "status": "unchecked",
      "role": "",
      "detail": "no public per-gene list under a stable URL",
      "url": "",
      "checked_on": ""
    },
    {
      "resource": "familial_cancer",
      "status": "unchecked",
      "role": "",
      "detail": "no public per-gene list under a stable URL",
      "url": "",
      "checked_on": ""
    },
    {
      "resource": "oncokb",
      "status": "listed",
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "pmcc_ccp",
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
      "url": "https://www.petermac.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "illumina_ts500",
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
      "url": "https://emea.illumina.com/products/by-type/clinical-research-products/trusight-oncology-500.html",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "tempus",
      "status": "unchecked",
      "role": "",
      "detail": "no public per-gene list under a stable URL",
      "url": "https://www.tempus.com/oncology/genomic-profiling/",
      "checked_on": ""
    },
    {
      "resource": "foundation_one",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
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
      "id": "PMID:25482239",
      "type": "publication",
      "title": "PD-1 blockade with nivolumab in relapsed or refractory Hodgkin's lymphoma.",
      "journal": "The New England journal of medicine",
      "year": 2015,
      "pmid": "25482239",
      "doi": "10.1056/NEJMoa1411087",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25482239/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31812554",
      "type": "publication",
      "title": "Pembrolizumab in paediatric patients with advanced melanoma or a PD-L1-positive, advanced, relapsed, or refractory solid tumour or lymphoma (KEYNOTE-051): interim analysis of an open-label, single-arm, phase 1-2 trial.",
      "journal": "The Lancet. Oncology",
      "year": 2020,
      "pmid": "31812554",
      "doi": "10.1016/S1470-2045(19)30671-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31812554/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "id": "PMID:34183838",
      "type": "publication",
      "title": "Inherited PD-1 deficiency underlies tuberculosis and autoimmunity in a child.",
      "journal": "Nature medicine",
      "year": 2021,
      "pmid": "34183838",
      "doi": "10.1038/s41591-021-01388-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34183838/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
    },
    {
      "id": "NCBI:Gene:5133",
      "type": "database",
      "title": "NCBI Gene — PDCD1 (Gene ID 5133): aliases ADMIO4, AIMTBS, CD279, PD-1, PD1, SLEB2, hPD-1, hPD-l, hSLE1; location 2q37.3",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/5133",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
