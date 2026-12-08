# CSF1 — evidence as a cancer driver

CSF1 (colony stimulating factor 1, M-CSF) is a real driver in one adult solid tumour type, and it drives it by gain of function. In tenosynovial giant cell tumour and pigmented villonodular synovitis, a translocation at 1p13 puts CSF1 under a foreign promoter — most often COL6A3 — and removes the 3' sequence that normally restrains its expression; the resulting CSF1 overexpression recruits the non-neoplastic cells that make up the bulk of the lesion. CSF1R inhibition produces objective responses in a randomised phase 3 trial. This is the gene in the repository whose `likelihoodType` was actually reclassified between Hartwig panel versions, and the reclassification went the right way: Hartwig_AS 5.34 called CSF1 a **TSG** with the full loss-of-function flag set, and Hartwig_AS 3.0.0 calls it **ONCO** with `reportDisruption` alone. The literature supports 3.0.0 and contradicts 5.34. No publication supports CSF1 as a tumour suppressor.

**Verdict:** `established` · **Reviewed:** 2026-12-02 · **Panels listing it:** 3

## Panel claims

`gene_context.py` reports the disagreement explicitly: the panels do not agree on this gene's class.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 5.34 | **TSG** | hotspot, missense, truncating, disruption, deletion |
| `adult_solid` | Hartwig_AS 3.0.0 | **ONCO** | disruption |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | amplification |

The version history matters, so it is worth laying out by creation date: CSF1 is TSG in **5.34** (2024-08-26), **absent entirely** from 2.0.0 (2025-04-10), 2.2.0 (2025-08-02) and 2.3.0 (2025-12-11), and returns as ONCO with a single flag in **3.0.0** (2026-09-01). It is also absent from the TSO500 panel. So the reclassification was not a quiet edit of one column: the gene was dropped for three releases and re-added under the opposite class and a much narrower event set.

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence); 5.34's TSG call is not supported

The mechanism is a promoter swap, not a loss of function. Translocations involving 1p13 are present in a majority of tenosynovial giant cell tumour (TGCT) and pigmented villonodular synovitis (PVNS) cases, CSF1 is the gene at the breakpoint, and in some cases it is fused to COL6A3 at 2q35; the translocations result in **overexpression** of CSF1 [PMID:16407111](https://pubmed.ncbi.nlm.nih.gov/16407111/). Across 60 TGCT/PVNS patients, 61% carried both the translocation and high CSF1 RNA, and a further 39% had high CSF1 RNA or protein without a detectable translocation, so CSF1 upregulation is the invariant feature and the rearrangement is one route to it [PMID:17527089](https://pubmed.ncbi.nlm.nih.gov/17527089/).

Massively parallel sequencing sharpened the mechanism. In 34 TGCT samples with whole-exome sequencing and 18 with RNA sequencing, fusion transcripts involving CSF1 were found in 13 of 18 cases (72%) — CSF1-COL6A3 plus novel CSF1-VCAM1, CSF1-FN1 and CSF1-CDH1 partners — and **all** of them deleted CSF1 exon 9, previously shown to be an important negative regulator of CSF1 expression [PMID:31107544](https://pubmed.ncbi.nlm.nih.gov/31107544/). A further case report of an inversion fusing a human endogenous retroviral element to CSF1 exon 6 makes the same point: the rearrangement abrogates the regulatory element in the CSF1 3' untranslated region [PMID:36504457](https://pubmed.ncbi.nlm.nih.gov/36504457/).

That is an activating lesion by any definition — loss of a *cis* repressor inside the gene, producing more protein. Clinically it behaves like one: in ENLIVEN, a randomised phase 3 trial in advanced TGCT, the CSF1R inhibitor pexidartinib produced an overall response in 24 of 61 patients (39%) at week 25 versus 0 of 59 on placebo, in a tumour the authors describe as overexpressing CSF1 [PMID:31229240](https://pubmed.ncbi.nlm.nih.gov/31229240/). Blocking the pathway shrinks the tumour; that is not tumour-suppressor behaviour.

### Haematological — reviewed; no cancer-associated role for the CSF1 gene (moderate confidence)

No panel here lists CSF1 in this group, but the literature was searched anyway, and under the names it was actually published under: `CSF1[Title]` returns seven haematological records, while `CSF-1 / M-CSF / MCSF / "macrophage colony-stimulating factor"` paired with leukaemia, lymphoma, myeloma, MDS or myelofibrosis returns fifty-eight. No recurrent somatic mutation, fusion, amplification or deletion of CSF1 is reported in any of those diseases.

The one genomic claim ever made for CSF1 in haematology was withdrawn, and it failed in exactly the way this gene invites. In 1987 CSF-1 was mapped to 5q33.1 and proposed as one of the clustered haematopoietic growth-factor genes lost in the 5q− myeloid disorders [PMID:3495006](https://pubmed.ncbi.nlm.nih.gov/3495006/); in 1991 the same gene was reassigned to 1p13–p21 [PMID:1912583](https://pubmed.ncbi.nlm.nih.gov/1912583/), where it still sits. The gene inside the deleted 5q interval — the one del(5q) FISH probes target — is **CSF1R**, the receptor, a different gene on a different chromosome. That confusion is not only historical: CSF1R is a recurrent fusion partner in B-lineage ALL (SSBP2-CSF1R, [PMID:33197935](https://pubmed.ncbi.nlm.nih.gov/33197935/)) and MEF2D-CSF1R is imatinib-responsive [PMID:24186003](https://pubmed.ncbi.nlm.nih.gov/24186003/), and none of that is evidence about CSF1.

What the haematological literature does show is CSF1 behaving as a secreted ligand on the outside of the tumour cell. AML blasts transcribe CSF1 alongside c-fms [PMID:2832442](https://pubmed.ncbi.nlm.nih.gov/2832442/), but higher CSF1 expression went with *reduced* blast growth capacity rather than autocrine drive [PMID:3259234](https://pubmed.ncbi.nlm.nih.gov/3259234/); circulating CSF-1 is raised in myeloproliferative disease [PMID:2669997](https://pubmed.ncbi.nlm.nih.gov/2669997/); serum M-CSF predicted survival in untreated myeloma [PMID:20043215](https://pubmed.ncbi.nlm.nih.gov/20043215/) and is elevated in Hodgkin lymphoma [PMID:21717212](https://pubmed.ncbi.nlm.nih.gov/21717212/); and CSF1 released downstream of IL-32γ polarises macrophages toward chemoresistance in myeloma [PMID:35881196](https://pubmed.ncbi.nlm.nih.gov/35881196/). These are protein-level, largely stromal observations, not somatic events at the CSF1 locus. They support no tumour-suppressor reading either — nothing here is loss of CSF1, and the recurrent 3′-end truncation that makes the gene look like a TSG in TGCT is a gain of function with no haematological counterpart in either direction.

`treatment` does not apply here either, and the reason is the same gene confusion. The axis is drugged in blood cancers — JNJ-40346527 ran a phase I/II in relapsed or refractory Hodgkin lymphoma [PMID:25628399](https://pubmed.ncbi.nlm.nih.gov/25628399/), CSF1R-blocking antibodies are active in myeloma models [PMID:28626216](https://pubmed.ncbi.nlm.nih.gov/28626216/), and CSF1R inhibitors cut the paracrine support AML draws from its niche [PMID:30425048](https://pubmed.ncbi.nlm.nih.gov/30425048/) — but every one of those agents binds **CSF1R**, not the CSF1 ligand. The only ligand-directed antibody, lacnotuzumab (MCS110), has been taken into randomised trials in solid tumours, not in haematological malignancy [PMID:34615719](https://pubmed.ncbi.nlm.nih.gov/34615719/). No CSF1 genotype or expression result selects a patient for any of these drugs, so the class is `none`: looked for, and not found.

### Paediatric — ONCO claimed, untested (low confidence)

No publication indexed in PubMed studies CSF1 in paediatric cancer (`CSF1[Title] AND (pediatric OR paediatric OR childhood)[Title]` returns zero records). TGCT is overwhelmingly a disease of adults. The ITCC panel's ONCO class points in the right direction mechanistically, but its single flag — `reportAmplification` — is not the event the literature describes, and nothing has tested CSF1 amplification in children.

## Events

### disruption — supporting (high)

Flags: `reportDisruption` · Groups: adult_solid (Hartwig 5.34 and 3.0.0)

**Supporting**

- A landscape effect in tenosynovial giant-cell tumor from activation of CSF1 expression by a translocation in a minority of tumor cells *Proceedings of the National Academy of Sciences of the United States of America* 2006 — [PMID:16407111](https://pubmed.ncbi.nlm.nih.gov/16407111/)
- Translocation and expression of CSF1 in pigmented villonodular synovitis, tenosynovial giant cell tumor, rheumatoid arthritis and other reactive synovitides *The American journal of surgical pathology* 2007 — [PMID:17527089](https://pubmed.ncbi.nlm.nih.gov/17527089/)
- Massively parallel sequencing of tenosynovial giant cell tumors reveals novel CSF1 fusion transcripts and novel somatic CBL mutations *International journal of cancer* 2019 — [PMID:31107544](https://pubmed.ncbi.nlm.nih.gov/31107544/)
- A novel colony-stimulating factor 1 (CSF1) translocation involving human endogenous retroviral element in a tenosynovial giant cell tumor *Genes, chromosomes & cancer* 2023 — [PMID:36504457](https://pubmed.ncbi.nlm.nih.gov/36504457/)
- Pexidartinib versus placebo for advanced tenosynovial giant cell tumour (ENLIVEN): a randomised phase 3 trial *Lancet* 2019 — [PMID:31229240](https://pubmed.ncbi.nlm.nih.gov/31229240/)

**Refuting**

- None found.

This is the one CSF1 event the literature settles. Structural disruption of the CSF1 gene body is the defining lesion of TGCT/PVNS, it is present in the majority of cases across four independent series, the mechanism (loss of the exon 9 / 3'UTR negative regulatory element, promoter capture) is explicit, and pathway blockade works in a randomised trial. Hartwig_AS 3.0.0 setting `reportDisruption` and nothing else is the flag set that matches the published biology exactly.

### hotspot — refuting (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid (Hartwig 5.34 only)

**Supporting**

- none

**Refuting**

- Massively parallel sequencing of tenosynovial giant cell tumors reveals novel CSF1 fusion transcripts and novel somatic CBL mutations *International journal of cancer* 2019 — [PMID:31107544](https://pubmed.ncbi.nlm.nih.gov/31107544/)

Whole-exome sequencing with targeted validation across 34 TGCTs — the tumour type in which CSF1 *is* the driver — reported no recurrent somatic point mutations in CSF1. The recurrent point mutations in that cohort were in CBL (12 of 34 samples, with C404Y, L380P and R420Q recurring), not CSF1. If there were a CSF1 hotspot anywhere, this is the cohort in which it would have surfaced.

### missense — refuting (moderate)

Flags: `reportMissense` · Groups: adult_solid (Hartwig 5.34 only)

**Supporting**

- none

**Refuting**

- Massively parallel sequencing of tenosynovial giant cell tumors reveals novel CSF1 fusion transcripts and novel somatic CBL mutations *International journal of cancer* 2019 — [PMID:31107544](https://pubmed.ncbi.nlm.nih.gov/31107544/)

Same argument. The comprehensive genomic characterisation of the CSF1-driven tumour type found the CSF1 lesions to be structural, and located the recurrent missense burden in a different gene.

### truncating — mixed (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid (Hartwig 5.34 only)

**Supporting**

- Massively parallel sequencing of tenosynovial giant cell tumors reveals novel CSF1 fusion transcripts and novel somatic CBL mutations *International journal of cancer* 2019 — [PMID:31107544](https://pubmed.ncbi.nlm.nih.gov/31107544/)
- A novel colony-stimulating factor 1 (CSF1) translocation involving human endogenous retroviral element in a tenosynovial giant cell tumor *Genes, chromosomes & cancer* 2023 — [PMID:36504457](https://pubmed.ncbi.nlm.nih.gov/36504457/)

**Refuting**

- Massively parallel sequencing of tenosynovial giant cell tumors reveals novel CSF1 fusion transcripts and novel somatic CBL mutations *International journal of cancer* 2019 — [PMID:31107544](https://pubmed.ncbi.nlm.nih.gov/31107544/)

This is the interesting one, and it is probably where the TSG call came from. Loss of the 3' end of CSF1 — specifically exon 9 — is recurrent, present in every fusion in the 2019 series, and is a real, selected somatic event, which is why the supporting column is not empty. But its consequence is the **opposite** of truncating loss of function: exon 9 holds a negative regulator of CSF1 expression, so removing it raises CSF1 levels. A mode-of-action classifier that sees recurrent loss of the gene's 3' end and infers inactivation will call CSF1 a tumour suppressor from evidence that is mechanistically activating. No publication reports recurrent nonsense or splice-site point mutations in CSF1 in any tumour type.

### deletion — untested

Flags: `reportDeletion` · Groups: adult_solid (Hartwig 5.34 only)

**Supporting**

- none

**Refuting**

- none found.

No study reports recurrent homozygous deletion of CSF1 in any cancer. Searched `CSF1 amplification cancer genomic` (6 records, none a driver copy-number analysis) and `CSF1[Title] AND (mutation OR mutations OR driver OR amplification)[Title]` (14 records, none reporting CSF1 loss). The flag is a consequence of the TSG class rather than of an observation.

### amplification — untested

Flags: `reportAmplification` · Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

Set only by the ITCC paediatric panel. No publication reports CSF1 amplification as a recurrent or functional event, in children or adults. The published route to CSF1 overexpression is rearrangement, not copy gain.

## Evidence against

Searched deliberately: `CSF1[Title] AND (tumor suppressor OR tumour suppressor)[Title]` (3 records: a retracted paper, its retraction notice, and a 1997 study of p53 effects in cells transformed by oncogenes of the CSF-1 pathway); `CSF1[Title] AND (passenger OR false positive OR artefact OR reappraisal OR revisited)[Title]` (nothing for this gene); `CSF1[Title] AND (mutation OR driver OR amplification)[Title]` (14 records, reviewed). CSF1 is not vulnerable to the significance-artefact argument of Lawrence 2013, because its support is not a recurrence p-value — it is a recurrent structural rearrangement with a defined mechanism and a randomised trial behind it.

The genuine negative findings are narrower and all point the same way: CSF1 is not mutated at point level even in the tumour it drives, and the recurrent 3' truncation that looks like inactivation is not inactivating.

## Sources

Sources 1-8 were resolved through PubMed on 2026-12-02; sources 9-22, added by the haematological review, on 2026-12-07. Titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | A landscape effect in tenosynovial giant-cell tumor from activation of CSF1 expression by a translocation in a minority of tumor cells *Proceedings of the National Academy of Sciences of the United States of America* | 2006 | [PMID:16407111](https://pubmed.ncbi.nlm.nih.gov/16407111/) · [doi](https://doi.org/10.1073/pnas.0507321103) |
| 2 | Translocation and expression of CSF1 in pigmented villonodular synovitis, tenosynovial giant cell tumor, rheumatoid arthritis and other reactive synovitides *The American journal of surgical pathology* | 2007 | [PMID:17527089](https://pubmed.ncbi.nlm.nih.gov/17527089/) · [doi](https://doi.org/10.1097/PAS.0b013e31802b86f8) |
| 3 | Massively parallel sequencing of tenosynovial giant cell tumors reveals novel CSF1 fusion transcripts and novel somatic CBL mutations *International journal of cancer* | 2019 | [PMID:31107544](https://pubmed.ncbi.nlm.nih.gov/31107544/) · [doi](https://doi.org/10.1002/ijc.32421) |
| 4 | A novel colony-stimulating factor 1 (CSF1) translocation involving human endogenous retroviral element in a tenosynovial giant cell tumor *Genes, chromosomes & cancer* | 2023 | [PMID:36504457](https://pubmed.ncbi.nlm.nih.gov/36504457/) · [doi](https://doi.org/10.1002/gcc.23116) |
| 5 | Pexidartinib versus placebo for advanced tenosynovial giant cell tumour (ENLIVEN): a randomised phase 3 trial *Lancet* | 2019 | [PMID:31229240](https://pubmed.ncbi.nlm.nih.gov/31229240/) · [doi](https://doi.org/10.1016/S0140-6736(19)30764-0) |
| 6 | MiR-532-5p acts as a tumor suppressor and inhibits glioma cell proliferation by targeting CSF1 — **retracted** *European review for medical and pharmacological sciences* | 2019 | [PMID:31696484](https://pubmed.ncbi.nlm.nih.gov/31696484/) · [doi](https://doi.org/10.26355/eurrev_201910_19295) |
| 7 | MiR-532-5p acts as a tumor suppressor and inhibits glioma cell proliferation by targeting CSF1 — **retraction notice** *European review for medical and pharmacological sciences* | 2020 | [PMID:32706044](https://pubmed.ncbi.nlm.nih.gov/32706044/) · [doi](https://doi.org/10.26355/eurrev_202007_21856) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | Assignment of CSF-1 to 5q33.1: evidence for clustering of genes regulating hematopoiesis and for their involvement in the deletion of the long arm of chromosome 5 in myeloid disorders — **superseded; the mapping was withdrawn** *Proceedings of the National Academy of Sciences of the United States of America* | 1987 | [PMID:3495006](https://pubmed.ncbi.nlm.nih.gov/3495006/) · [doi](https://doi.org/10.1073/pnas.84.9.2970) |
| 10 | Reassignment of the human CSF1 gene to chromosome 1p13-p21 *Blood* | 1991 | [PMID:1912583](https://pubmed.ncbi.nlm.nih.gov/1912583/) · no DOI |
| 11 | Expression of the macrophage colony-stimulating factor and c-fms genes in human acute myeloblastic leukemia cells *The Journal of clinical investigation* | 1988 | [PMID:2832442](https://pubmed.ncbi.nlm.nih.gov/2832442/) · [doi](https://doi.org/10.1172/JCI113413) |
| 12 | Expression of the CSF-1 gene in the blast cells of acute myeloblastic leukemia: association with reduced growth capacity *Journal of cellular physiology* | 1988 | [PMID:3259234](https://pubmed.ncbi.nlm.nih.gov/3259234/) · [doi](https://doi.org/10.1002/jcp.1041350119) |
| 13 | Increased circulating CSF-1 (M-CSF) in myeloproliferative disease: association with myeloid metaplasia and peripheral bone marrow extension *Blood* | 1989 | [PMID:2669997](https://pubmed.ncbi.nlm.nih.gov/2669997/) · no DOI |
| 14 | A survey of prognostic value of serum factors in multiple myeloma patients before treatment: macrophage-colony stimulating factor (M-CSF) is a powerful predictor of survival *Medical oncology (Northwood, London, England)* | 2011 | [PMID:20043215](https://pubmed.ncbi.nlm.nih.gov/20043215/) · [doi](https://doi.org/10.1007/s12032-009-9403-9) |
| 15 | Serum macrophage colony-stimulating factor (M-CSF) in patients with Hodgkin lymphoma *Medical oncology (Northwood, London, England)* | 2012 | [PMID:21717212](https://pubmed.ncbi.nlm.nih.gov/21717212/) · [doi](https://doi.org/10.1007/s12032-011-0010-1) |
| 16 | Interleukin-32γ promotes macrophage-mediated chemoresistance by inducing CSF1-dependent M2 macrophage polarization in multiple myeloma *Cancer immunology, immunotherapy : CII* | 2023 | [PMID:35881196](https://pubmed.ncbi.nlm.nih.gov/35881196/) · [doi](https://doi.org/10.1007/s00262-022-03241-1) |
| 17 | An Open-Label, Multicenter, Phase I/II Study of JNJ-40346527, a CSF-1R Inhibitor, in Patients with Relapsed or Refractory Hodgkin Lymphoma *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2015 | [PMID:25628399](https://pubmed.ncbi.nlm.nih.gov/25628399/) · [doi](https://doi.org/10.1158/1078-0432.CCR-14-1845) |
| 18 | Therapeutic effects of CSF1R-blocking antibodies in multiple myeloma *Leukemia* | 2018 | [PMID:28626216](https://pubmed.ncbi.nlm.nih.gov/28626216/) · [doi](https://doi.org/10.1038/leu.2017.193) |
| 19 | CSF1R inhibitors exhibit antitumor activity in acute myeloid leukemia by blocking paracrine signals from support cells *Blood* | 2019 | [PMID:30425048](https://pubmed.ncbi.nlm.nih.gov/30425048/) · [doi](https://doi.org/10.1182/blood-2018-03-838946) |
| 20 | SSBP2-CSF1R is a recurrent fusion in B-lineage acute lymphoblastic leukemia with diverse genetic presentation and variable outcome *Blood* | 2021 | [PMID:33197935](https://pubmed.ncbi.nlm.nih.gov/33197935/) · [doi](https://doi.org/10.1182/blood.2020008536) |
| 21 | RNA-seq identifies clinically relevant fusion genes in leukemia including a novel MEF2D/CSF1R fusion responsive to imatinib *Leukemia* | 2014 | [PMID:24186003](https://pubmed.ncbi.nlm.nih.gov/24186003/) · [doi](https://doi.org/10.1038/leu.2013.324) |
| 22 | A Randomized Phase II Study of Anti-CSF1 Monoclonal Antibody Lacnotuzumab (MCS110) Combined with Gemcitabine and Carboplatin in Advanced Triple-Negative Breast Cancer *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2022 | [PMID:34615719](https://pubmed.ncbi.nlm.nih.gov/34615719/) · [doi](https://doi.org/10.1158/1078-0432.CCR-20-3955) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CSF1",
  "hgnc_id": "",
  "aliases": [
    "CSF-1",
    "M-CSF",
    "MCSF",
    "PG-M-CSF",
    "macrophage colony-stimulating factor"
  ],
  "aliases_source": "NCBI Gene GeneID:1435 (CSF-1, MCSF, PG-M-CSF), read 2026-12-07; M-CSF and the spelled-out \"macrophage colony-stimulating factor\" added from the titles PubMed returned, which is how the pre-1995 haematology literature names the gene.",
  "generated": "2026-12-02",
  "verdict": "established",
  "summary": "CSF1 is an established oncogene in tenosynovial giant cell tumour and pigmented villonodular synovitis, where a 1p13 rearrangement (most often to COL6A3) captures a foreign promoter and deletes the exon 9 negative regulator, raising CSF1 expression; CSF1R inhibition gave a 39% response rate versus 0% on placebo in a randomised phase 3 trial. The Hartwig_AS 5.34 TSG call with hotspot, missense, truncating and deletion flags is not supported by any publication; Hartwig_AS 3.0.0's ONCO call with reportDisruption alone matches the published mechanism exactly.",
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
        "tenosynovial giant cell tumour",
        "pigmented villonodular synovitis"
      ],
      "note": "Rearrangement at 1p13 captures a foreign promoter and removes the exon 9 / 3'UTR negative regulator, producing CSF1 overexpression in a majority of TGCT/PVNS cases across four independent series; CSF1R blockade shrinks the tumour in a randomised trial."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "multiple myeloma",
        "classical Hodgkin lymphoma",
        "myeloproliferative neoplasms"
      ],
      "note": "Reviewed under CSF1 and the aliases CSF-1, M-CSF, MCSF and \"macrophage colony-stimulating factor\", which is how this literature names the gene: no recurrent somatic mutation, fusion, amplification or deletion of CSF1 is reported in AML, MDS, MPN, lymphoma or myeloma, and the one genomic claim ever made - CSF1 among the haematopoietic genes lost in del(5q) myeloid disorders (PMID:3495006) - was withdrawn when the gene was reassigned from 5q33 to 1p13 (PMID:1912583); the gene in the deleted 5q interval is CSF1R. What remains is the secreted ligand acting on the microenvironment - serum M-CSF prognostic in myeloma and raised in Hodgkin lymphoma, CSF1-dependent macrophage polarisation - which is protein-level and not a somatic event at the CSF1 locus, and which supports neither an oncogene nor a tumour-suppressor reading here. Not classed treatment: JNJ-40346527 in Hodgkin lymphoma, CSF1R-blocking antibodies in myeloma and CSF1R inhibitors in AML all bind the receptor CSF1R at 5q32, the only ligand-directed antibody (lacnotuzumab) has been trialled in solid tumours only, and no CSF1 genotype or expression result selects anyone for treatment."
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
      "note": "No publication indexed in PubMed studies CSF1 in paediatric cancer; the class is mechanistically plausible but the flag the ITCC panel sets (amplification) is not the published event."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:16407111",
        "PMID:17527089",
        "PMID:31107544",
        "PMID:36504457",
        "PMID:31229240"
      ],
      "refuting": [],
      "note": "Structural disruption of the CSF1 gene body is the defining lesion of TGCT/PVNS: present in a majority of cases, mechanistically explicit (promoter capture plus loss of the exon 9 negative regulator), and therapeutically actionable."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:31107544"
      ],
      "note": "Whole-exome sequencing of 34 tenosynovial giant cell tumours - the tumour type CSF1 drives - found no recurrent somatic CSF1 point mutations; the recurrent missense burden in that cohort was in CBL."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:31107544"
      ],
      "note": "The comprehensive genomic characterisation of the CSF1-driven tumour type located CSF1's lesions in structural rearrangement and the recurrent missense burden in CBL, not CSF1."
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
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:31107544",
        "PMID:36504457"
      ],
      "refuting": [
        "PMID:31107544"
      ],
      "note": "Loss of the CSF1 3' end is recurrent and selected - every fusion in the 2019 series deleted exon 9 - but exon 9 carries a negative regulator of CSF1 expression, so the truncation is activating, not inactivating. No recurrent nonsense or splice point mutations in CSF1 have been reported. This is the most likely origin of the 5.34 TSG call."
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
      "note": "No study reports recurrent homozygous deletion of CSF1 in any cancer; the flag follows from the 5.34 TSG class rather than from an observation."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports CSF1 amplification as a recurrent or functional event in children or adults; the published route to CSF1 overexpression is rearrangement."
    }
  ],
  "panel_claims": {
    "gene": "CSF1",
    "panels": [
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
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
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
          "hartwig-wgts-panel-3.0.0",
          "hartwig-wgts-panel-5.34"
        ],
        "classes": [
          "onco",
          "tsg"
        ],
        "events": [
          "disruption",
          "hotspot",
          "missense",
          "truncating",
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
      "id": "PMID:16407111",
      "type": "publication",
      "title": "A landscape effect in tenosynovial giant-cell tumor from activation of CSF1 expression by a translocation in a minority of tumor cells.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2006,
      "pmid": "16407111",
      "doi": "10.1073/pnas.0507321103",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16407111/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:17527089",
      "type": "publication",
      "title": "Translocation and expression of CSF1 in pigmented villonodular synovitis, tenosynovial giant cell tumor, rheumatoid arthritis and other reactive synovitides.",
      "journal": "The American journal of surgical pathology",
      "year": 2007,
      "pmid": "17527089",
      "doi": "10.1097/PAS.0b013e31802b86f8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17527089/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31107544",
      "type": "publication",
      "title": "Massively parallel sequencing of tenosynovial giant cell tumors reveals novel CSF1 fusion transcripts and novel somatic CBL mutations.",
      "journal": "International journal of cancer",
      "year": 2019,
      "pmid": "31107544",
      "doi": "10.1002/ijc.32421",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31107544/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:36504457",
      "type": "publication",
      "title": "A novel colony-stimulating factor 1 (CSF1) translocation involving human endogenous retroviral element in a tenosynovial giant cell tumor.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2023,
      "pmid": "36504457",
      "doi": "10.1002/gcc.23116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36504457/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31229240",
      "type": "publication",
      "title": "Pexidartinib versus placebo for advanced tenosynovial giant cell tumour (ENLIVEN): a randomised phase 3 trial.",
      "journal": "Lancet (London, England)",
      "year": 2019,
      "pmid": "31229240",
      "doi": "10.1016/S0140-6736(19)30764-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31229240/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:31696484",
      "type": "publication",
      "title": "MiR-532-5p acts as a tumor suppressor and inhibits glioma cell proliferation by targeting CSF1.",
      "journal": "European review for medical and pharmacological sciences",
      "year": 2019,
      "pmid": "31696484",
      "doi": "10.26355/eurrev_201910_19295",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31696484/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:32706044",
      "type": "publication",
      "title": "MiR-532-5p acts as a tumor suppressor and inhibits glioma cell proliferation by targeting CSF1.",
      "journal": "European review for medical and pharmacological sciences",
      "year": 2020,
      "pmid": "32706044",
      "doi": "10.26355/eurrev_202007_21856",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32706044/",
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
      "id": "PMID:3495006",
      "type": "publication",
      "title": "Assignment of CSF-1 to 5q33.1: evidence for clustering of genes regulating hematopoiesis and for their involvement in the deletion of the long arm of chromosome 5 in myeloid disorders.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 1987,
      "pmid": "3495006",
      "doi": "10.1073/pnas.84.9.2970",
      "url": "https://pubmed.ncbi.nlm.nih.gov/3495006/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:1912583",
      "type": "publication",
      "title": "Reassignment of the human CSF1 gene to chromosome 1p13-p21.",
      "journal": "Blood",
      "year": 1991,
      "pmid": "1912583",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1912583/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:2832442",
      "type": "publication",
      "title": "Expression of the macrophage colony-stimulating factor and c-fms genes in human acute myeloblastic leukemia cells.",
      "journal": "The Journal of clinical investigation",
      "year": 1988,
      "pmid": "2832442",
      "doi": "10.1172/JCI113413",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2832442/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:3259234",
      "type": "publication",
      "title": "Expression of the CSF-1 gene in the blast cells of acute myeloblastic leukemia: association with reduced growth capacity.",
      "journal": "Journal of cellular physiology",
      "year": 1988,
      "pmid": "3259234",
      "doi": "10.1002/jcp.1041350119",
      "url": "https://pubmed.ncbi.nlm.nih.gov/3259234/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:2669997",
      "type": "publication",
      "title": "Increased circulating CSF-1 (M-CSF) in myeloproliferative disease: association with myeloid metaplasia and peripheral bone marrow extension.",
      "journal": "Blood",
      "year": 1989,
      "pmid": "2669997",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2669997/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:20043215",
      "type": "publication",
      "title": "A survey of prognostic value of serum factors in multiple myeloma patients before treatment: macrophage-colony stimulating factor (M-CSF) is a powerful predictor of survival.",
      "journal": "Medical oncology (Northwood, London, England)",
      "year": 2011,
      "pmid": "20043215",
      "doi": "10.1007/s12032-009-9403-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20043215/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:21717212",
      "type": "publication",
      "title": "Serum macrophage colony-stimulating factor (M-CSF) in patients with Hodgkin lymphoma.",
      "journal": "Medical oncology (Northwood, London, England)",
      "year": 2012,
      "pmid": "21717212",
      "doi": "10.1007/s12032-011-0010-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21717212/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:35881196",
      "type": "publication",
      "title": "Interleukin-32γ promotes macrophage-mediated chemoresistance by inducing CSF1-dependent M2 macrophage polarization in multiple myeloma.",
      "journal": "Cancer immunology, immunotherapy : CII",
      "year": 2023,
      "pmid": "35881196",
      "doi": "10.1007/s00262-022-03241-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35881196/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:25628399",
      "type": "publication",
      "title": "An Open-Label, Multicenter, Phase I/II Study of JNJ-40346527, a CSF-1R Inhibitor, in Patients with Relapsed or Refractory Hodgkin Lymphoma.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2015,
      "pmid": "25628399",
      "doi": "10.1158/1078-0432.CCR-14-1845",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25628399/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:28626216",
      "type": "publication",
      "title": "Therapeutic effects of CSF1R-blocking antibodies in multiple myeloma.",
      "journal": "Leukemia",
      "year": 2018,
      "pmid": "28626216",
      "doi": "10.1038/leu.2017.193",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28626216/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:30425048",
      "type": "publication",
      "title": "CSF1R inhibitors exhibit antitumor activity in acute myeloid leukemia by blocking paracrine signals from support cells.",
      "journal": "Blood",
      "year": 2019,
      "pmid": "30425048",
      "doi": "10.1182/blood-2018-03-838946",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30425048/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:33197935",
      "type": "publication",
      "title": "SSBP2-CSF1R is a recurrent fusion in B-lineage acute lymphoblastic leukemia with diverse genetic presentation and variable outcome.",
      "journal": "Blood",
      "year": 2021,
      "pmid": "33197935",
      "doi": "10.1182/blood.2020008536",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33197935/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:24186003",
      "type": "publication",
      "title": "RNA-seq identifies clinically relevant fusion genes in leukemia including a novel MEF2D/CSF1R fusion responsive to imatinib.",
      "journal": "Leukemia",
      "year": 2014,
      "pmid": "24186003",
      "doi": "10.1038/leu.2013.324",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24186003/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:34615719",
      "type": "publication",
      "title": "A Randomized Phase II Study of Anti-CSF1 Monoclonal Antibody Lacnotuzumab (MCS110) Combined with Gemcitabine and Carboplatin in Advanced Triple-Negative Breast Cancer.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2022,
      "pmid": "34615719",
      "doi": "10.1158/1078-0432.CCR-20-3955",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34615719/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
