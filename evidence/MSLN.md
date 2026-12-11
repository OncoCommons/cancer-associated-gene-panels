# MSLN — evidence as a cancer driver

MSLN encodes mesothelin, a GPI-anchored cell-surface glycoprotein made by normal mesothelium and strongly over-expressed in mesothelioma, pancreatic and ovarian carcinoma — and, it turns out, in roughly a third of acute myeloid leukaemias. It is listed with `likelihoodType=ONCO` across the board, and in most settings exactly one event is reported, `amplification`. Nothing found in the literature supports that. There is no published cohort reporting recurrent *MSLN* amplification, point mutation or rearrangement as a driver event in any tumour type, and mesothelin-null mice are anatomically and reproductively normal. What the literature does support is something different and genuinely useful: mesothelin is a validated **therapeutic target** — the antigen for antibody–drug conjugates, bispecific T-cell engagers and CAR-T — and the `expression` event added in the latest adult solid revision is the one that actually matches that use. Under the current ruleset that is not a weak result but a complete one: `treatment` is the only class the evidence supports anywhere, it is held at moderate confidence, and the verdict is therefore `established`. The ONCO/`amplification` combination remains a driver claim the gene cannot carry.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases were read from NCBI Gene GeneID:10232 on 2026-12-08 (`otheraliases`: MPF, SMRP; `otherdesignations` additionally give CAK1 antigen, megakaryocyte potentiating factor and soluble MPF mesothelin related protein). MSLN maps to 16p13.3.

| Query | Yield |
| --- | --- |
| `MSLN[Title]` + amplification / mutation / driver | **0 records.** Checked, empty — re-run in this session. |
| `mesothelin[Title]` + amplification / mutation / driver | The therapeutic-targeting literature; no somatic copy-number or mutation cohort. |
| `mesothelin[Title]` + leukemia / leukaemia / myeloma / lymphoma | 7 records, and the important one: MSLN over-expression in 36% of 2,051 children and young adults with AML. |
| `MPF` / `megakaryocyte potentiating factor`, `SMRP` | Plasma-ELISA diagnostics for malignant pleural mesothelioma. Expression-based detection again, never a driver event. `MPF` also abbreviates maturation-promoting factor; those hits were excluded. |
| `CAK1` | The original K1-antigen designation; leads back to the 1996 cloning paper. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 5 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in the OncoKB cancer gene list |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in the OncoKB cancer gene list |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT Heme | absent | — | not in the OncoKB cancer gene list |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | not in the OncoKB cancer gene list |
| FoundationOne Heme | absent | — | not in the OncoKB cancer gene list |

## Gene class by cancer type

### Adult solid tumours — the panels say ONCO; the evidence supports a target, not an oncogene (treatment, moderate confidence)

Mesothelin was cloned in 1996 from the antigen recognised by monoclonal antibody K1, as a 69-kDa precursor processed to a 40-kDa GPI-linked cell-surface form, present on mesothelial cells, mesotheliomas and ovarian cancers, and the authors proposed a role in cellular adhesion [PMID:8552591](https://pubmed.ncbi.nlm.nih.gov/8552591/). That description — a lineage differentiation antigen with restricted normal expression — is what the gene has remained in the literature. It is the basis of every therapeutic programme built on it, and it is not a statement about transformation.

The decisive functional experiment is negative. Mice in which the mesothelin gene was replaced by a neomycin-resistance cassette produced neither mesothelin mRNA nor protein; null animals were born at Mendelian ratios, both sexes reproduced normally, and no anatomical or histological abnormality was found in any tissue where mesothelin is normally expressed. The authors concluded that mesothelin function is not essential for growth or reproduction in mice [PMID:10733593](https://pubmed.ncbi.nlm.nih.gov/10733593/). A gene whose complete loss produces no phenotype at all is an unlikely driver, and the paper is as close to a direct test as this question gets.

There is positive functional work, and it should be stated fairly. Stable MSLN over-expression in pancreatic cancer cell lines raised IL-6 production through NF-κB, elevated soluble IL-6R, and supported proliferation and anchorage-independent survival through IL-6/sIL-6R trans-signalling; silencing IL-6 reduced proliferation and induced apoptosis [PMID:21515913](https://pubmed.ncbi.nlm.nih.gov/21515913/). This is a growth-promoting effect of forced over-expression in cell lines. It is not evidence of a recurrent somatic event selected for in patient tumours, which is what a driver panel flag asserts.

The therapeutic case is clinical-stage rather than approved, and that is why the confidence is `moderate` and not `high`. A first-in-human phase I of regionally delivered, autologous mesothelin-targeted CAR T cells treated 27 patients with malignant pleural disease (25 mesothelioma); CAR T cells persisted beyond 100 days in 39% of patients, and in the 18 who also received pembrolizumab the median overall survival from infusion was 23.9 months with 2 complete metabolic responses on PET [PMID:34266984](https://pubmed.ncbi.nlm.nih.gov/34266984/). Against that sits the one randomised test, which was negative (below). **Mesothelin is reported because it is a drug target, not because MSLN alteration drives the tumour** — and the two reasons imply different flags, different evidence standards and different consequences when the call is wrong.

### Haematological — treatment, moderate confidence (reviewed this time)

This group was recorded as "not reviewed" in the previous version of this file. It has now been searched, and the result is substantial. Transcriptome comparison of 2,051 children and young adults with AML against normal marrow identified MSLN as an AML-restricted gene: highly over-expressed in **36%** of the cohort (5–1,077.6 TPM) and virtually absent from normal marrow (0.1–10.7 TPM), confirmed by RT-qPCR and by multidimensional flow cytometry of surface protein on blasts, associated with promoter hypomethylation and enriched in KMT2A-rearranged and core-binding-factor disease; soluble mesothelin was detectable in diagnostic serum, and the MSLN-directed antibody–drug conjugates anetumab ravtansine and anti-MSLN-DGN462 produced target-dependent cytotoxicity in MSLN-positive lines, xenografts and patient-derived xenografts [PMID:33938941](https://pubmed.ncbi.nlm.nih.gov/33938941/). MSLN/CD3 bispecific T-cell engagers reduced leukaemic burden in MSLN-expressing xenografts, induced complete remission in two patient-derived xenograft models, and did nothing in MSLN-negative parental cells [PMID:34885074](https://pubmed.ncbi.nlm.nih.gov/34885074/).

Note what both papers measure: **expression**, not alteration. Neither reports an MSLN mutation, copy-number gain or rearrangement in AML, so this is `treatment` of the target kind and nothing here would justify a driver flag. No panel in this repository lists MSLN in the haematological group, which is a gap worth recording: the AML evidence is the strongest expression evidence this gene has anywhere.

### Paediatric — treatment, moderate confidence

The paediatric evidence is the haematological evidence: the 2,051-patient AML cohort is explicitly children and young adults [PMID:33938941](https://pubmed.ncbi.nlm.nih.gov/33938941/), and the bispecific work is paediatric AML [PMID:34885074](https://pubmed.ncbi.nlm.nih.gov/34885074/). MSLN does not appear among the 149 putative driver genes reported for 961 childhood, adolescent and young-adult tumours across 24 molecular cancer types [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/). The single event reported for this gene in paediatric cancers is `amplification`, and nothing in the paediatric literature speaks to it.

## Events

### amplification — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

This is the event reported in nearly every setting, and it is the one with nothing behind it. A PubMed title search for `MSLN` with amplification, mutation or driver returns **zero** articles — re-run in this session; broadening to `mesothelin` with the same terms returns the therapeutic-targeting literature and no copy-number cohort. MSLN does not appear among the driver genes reported for the metastatic whole-genome cohort [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) or the childhood cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/). Direction is `untested` rather than `refuting` because the honest finding is that nobody has published on it either way — but an event carried across four successive revisions on no published basis is worth raising.

Mechanistically the flag is also a poor fit for how mesothelin is actually elevated. High mesothelin in mesothelioma, pancreatic, ovarian and AML is a property of lineage and differentiation state, measured by immunohistochemistry, flow cytometry or RNA; in AML it tracks **promoter hypomethylation** [PMID:33938941](https://pubmed.ncbi.nlm.nih.gov/33938941/), not copy number, and none of the targeting literature invokes gain of the locus.

### expression — mixed (moderate)

Groups: adult_solid

**Supporting**

- Mesothelin is a differentiation antigen with restricted normal expression, present on mesothelial cells, mesotheliomas and ovarian cancers. *PNAS* 1996 — [PMID:8552591](https://pubmed.ncbi.nlm.nih.gov/8552591/)
- MSLN over-expression drives IL-6/sIL-6R trans-signalling and supports pancreatic cancer cell proliferation and anchorage-independent survival. *Carcinogenesis* 2011 — [PMID:21515913](https://pubmed.ncbi.nlm.nih.gov/21515913/)
- MSLN is over-expressed in 36% of 2,051 paediatric and young-adult AMLs and virtually absent from normal marrow; MSLN-directed ADCs are cytotoxic in a target-dependent way. *Blood Adv* 2021 — [PMID:33938941](https://pubmed.ncbi.nlm.nih.gov/33938941/)
- Surface mesothelin expression identifies a targetable subset of paediatric AML; MSLN/CD3 bispecific antibodies cleared MSLN-positive but not MSLN-negative disease in vivo. *Cancers* 2021 — [PMID:34885074](https://pubmed.ncbi.nlm.nih.gov/34885074/)
- Regional mesothelin-targeted CAR T cells with pembrolizumab in malignant pleural disease: median OS 23.9 months from infusion in 18 mesothelioma patients. *Cancer Discov* 2021 — [PMID:34266984](https://pubmed.ncbi.nlm.nih.gov/34266984/)

**Refuting**

- In ARCS-M, 589 patients with relapsed pleural mesothelioma were prospectively screened for mesothelin over-expression by IHC (2+/3+ membrane staining in ≥30% of viable tumour cells) and 248 over-expressing patients were randomised; the mesothelin-targeted ADC anetumab ravtansine was **not** superior to vinorelbine (median PFS 4.3 vs 4.5 months, HR 1.22, 95% CI 0.85–1.74). *Lancet Oncol* 2022 — [PMID:35358455](https://pubmed.ncbi.nlm.nih.gov/35358455/)

`mixed` is the honest direction, and the split is informative. Mesothelin over-expression is real, measurable and the entry criterion for an entire class of therapeutics — that is a sound reason to report it. But the single largest randomised test of acting on a positive mesothelin IHC result was negative, so the clinical value of the report is "consider trial eligibility", not "there is an approved drug". That gap is exactly why the `treatment` class here is held at moderate rather than high confidence.

Note also that the panel flag is `expression` on RNA, whereas every clinical mesothelin result cited above was generated by protein immunohistochemistry or flow cytometry on membrane staining. The correlation between the two for this gene was not established in anything found here.

## Evidence against

Searched deliberately, and in this case the refuting material was easy to find because it is the better-developed half of the literature. The mesothelin knockout mouse [PMID:10733593](https://pubmed.ncbi.nlm.nih.gov/10733593/) is a direct, clean negative on gene function. The ARCS-M randomised trial [PMID:35358455](https://pubmed.ncbi.nlm.nih.gov/35358455/) is a direct, well-powered negative on acting clinically on mesothelin over-expression in mesothelioma.

The MPF and SMRP literature is a distinct body of work — plasma ELISA diagnostics for malignant pleural mesothelioma, for example a 166-case, 378-control study in which mesothelin, calretinin and MPF together reached an AUC of 0.944 [PMID:31267149](https://pubmed.ncbi.nlm.nih.gov/31267149/) — and it strengthens rather than changes the conclusion: every alias leads to expression-based detection and targeting, none to a somatic driver event.

The recurrence-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply to MSLN, because no recurrence claim was found to test against it: the gene reaches these panels through its status as a drug target, not through a statistical driver analysis.

## Sources

Entries 1–9 were resolved through PubMed on 2026-12-03 and carried over from the previous review; entries 10–11 were resolved through PubMed in this session on 2026-12-08. Titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Molecular cloning of mesothelin, a differentiation antigen present on mesothelium, mesotheliomas, and ovarian cancers. *Proc Natl Acad Sci U S A* | 1996 | [PMID:8552591](https://pubmed.ncbi.nlm.nih.gov/8552591/) · [doi](https://doi.org/10.1073/pnas.93.1.136) |
| 2 | Mesothelin is not required for normal mouse development or reproduction. *Mol Cell Biol* | 2000 | [PMID:10733593](https://pubmed.ncbi.nlm.nih.gov/10733593/) · [doi](https://doi.org/10.1128/MCB.20.8.2902-2906.2000) |
| 3 | Mesothelin overexpression promotes autocrine IL-6/sIL-6R trans-signaling to stimulate pancreatic cancer cell proliferation. *Carcinogenesis* | 2011 | [PMID:21515913](https://pubmed.ncbi.nlm.nih.gov/21515913/) · [doi](https://doi.org/10.1093/carcin/bgr075) |
| 4 | Anetumab ravtansine versus vinorelbine in patients with relapsed, mesothelin-positive malignant pleural mesothelioma (ARCS-M): a randomised, open-label phase 2 trial. *Lancet Oncol* | 2022 | [PMID:35358455](https://pubmed.ncbi.nlm.nih.gov/35358455/) · [doi](https://doi.org/10.1016/S1470-2045(22)00061-4) |
| 5 | Immunotherapeutic Targeting of Mesothelin Positive Pediatric AML Using Bispecific T Cell Engaging Antibodies. *Cancers (Basel)* | 2021 | [PMID:34885074](https://pubmed.ncbi.nlm.nih.gov/34885074/) · [doi](https://doi.org/10.3390/cancers13235964) |
| 6 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 7 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | Mesothelin, Calretinin, and Megakaryocyte Potentiating Factor as Biomarkers of Malignant Pleural Mesothelioma. *Lung* | 2019 | [PMID:31267149](https://pubmed.ncbi.nlm.nih.gov/31267149/) · [doi](https://doi.org/10.1007/s00408-019-00244-1) |
| 10 | A Phase I Trial of Regional Mesothelin-Targeted CAR T-cell Therapy in Patients with Malignant Pleural Disease, in Combination with the Anti-PD-1 Agent Pembrolizumab. *Cancer discovery* | 2021 | [PMID:34266984](https://pubmed.ncbi.nlm.nih.gov/34266984/) · [doi](https://doi.org/10.1158/2159-8290.CD-21-0407) |
| 11 | Mesothelin is a novel cell surface disease marker and potential therapeutic target in acute myeloid leukemia. *Blood advances* | 2021 | [PMID:33938941](https://pubmed.ncbi.nlm.nih.gov/33938941/) · [doi](https://doi.org/10.1182/bloodadvances.2021004424) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MSLN",
  "hgnc_id": "HGNC:7371",
  "aliases": [
    "MPF",
    "SMRP",
    "CAK1",
    "mesothelin",
    "megakaryocyte potentiating factor"
  ],
  "aliases_source": "NCBI Gene GeneID:10232, read 2026-12-08 via E-utilities esummary (otheraliases MPF, SMRP; otherdesignations give CAK1 antigen, megakaryocyte potentiating factor and soluble MPF mesothelin related protein).",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "MSLN encodes mesothelin, a lineage differentiation antigen over-expressed in mesothelioma, pancreatic and ovarian carcinoma and in 36% of paediatric and young-adult AML, and it is the antigen for antibody-drug conjugates, bispecific T-cell engagers and CAR-T. It is not a cancer driver - no cohort reporting recurrent MSLN amplification or mutation exists and mesothelin-null mice develop normally - so treatment is the only class the evidence supports, and a gene whose case is wholly therapeutic is established on that case.",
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
        "pleural mesothelioma",
        "pancreatic adenocarcinoma",
        "ovarian carcinoma"
      ],
      "note": "The class is `treatment` of the target kind: mesothelin is a GPI-anchored differentiation antigen with restricted normal expression, strongly over-expressed in mesothelioma, pancreatic and ovarian carcinoma, and the antigen for ADCs, bispecifics and CAR-T, with a phase I regional CAR-T study reporting 23.9-month median overall survival in mesothelioma. Confidence is moderate rather than high because no mesothelin-directed agent is approved and the one randomised test of acting on a positive mesothelin result, ARCS-M, was negative. Forced over-expression supports proliferation in pancreatic cell lines, but complete knockout in mouse gives no phenotype and no recurrent somatic MSLN alteration has been published, so the reason to report this gene is that it is a drug target, not that altering it drives the tumour."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia"
      ],
      "note": "Reviewed in this round, where the previous version recorded the group as unreviewed. MSLN is over-expressed in 36% of 2,051 children and young adults with AML and virtually absent from normal marrow, tracks promoter hypomethylation and KMT2A/core-binding-factor disease, and MSLN-directed ADCs and MSLN/CD3 bispecifics show target-dependent activity in xenografts - all of it expression, none of it an MSLN alteration, so the class is `treatment` of the target kind. No panel in this repository lists MSLN in the haematological group."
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
        "paediatric acute myeloid leukaemia"
      ],
      "note": "The paediatric evidence is the same AML evidence: the 2,051-patient transcriptome cohort is explicitly children and young adults, and MSLN/CD3 bispecific T-cell engagers cleared MSLN-positive but not MSLN-negative paediatric AML xenografts. MSLN is not among the 149 putative driver genes reported across 961 childhood tumours, and no paediatric copy-number or mutation evidence was found, so the paediatric `amplification` event has nothing behind it."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Reported in nearly every setting, and nothing published addresses it: a title search for MSLN with amplification, mutation or driver returned zero articles when re-run in this session, and the aliases return expression-based detection and plasma ELISA diagnostics rather than a copy-number cohort. MSLN appears neither among the drivers of the metastatic whole-genome cohort nor among the 149 paediatric driver genes. Mechanistically it is also the wrong measurement, since raised mesothelin is a property of lineage and differentiation state and in AML tracks promoter hypomethylation rather than copy number."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:8552591",
        "PMID:21515913",
        "PMID:33938941",
        "PMID:34885074",
        "PMID:34266984"
      ],
      "refuting": [
        "PMID:35358455"
      ],
      "note": "Mesothelin over-expression is real, restricted in normal tissue, and is the entry criterion for an entire class of therapeutics, with a phase I regional CAR-T study reporting 23.9-month median overall survival in mesothelioma and ADC activity in MSLN-positive AML models. Against that, the largest randomised test of acting on a positive mesothelin result was negative: ARCS-M screened 589 relapsed pleural mesothelioma patients by IHC, randomised 248, and found anetumab ravtansine no better than vinorelbine. A further gap is that the panel flag is RNA-based while every clinical selection cited is membrane IHC or flow cytometry, and no study correlating the two for this gene was found."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 5 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "detail": "not in the OncoKB cancer gene list",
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
      "detail": "not in the OncoKB cancer gene list",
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
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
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
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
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
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:8552591",
      "type": "publication",
      "title": "Molecular cloning of mesothelin, a differentiation antigen present on mesothelium, mesotheliomas, and ovarian cancers.",
      "journal": "Proc Natl Acad Sci U S A",
      "year": 1996,
      "pmid": "8552591",
      "doi": "10.1073/pnas.93.1.136",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8552591/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:10733593",
      "type": "publication",
      "title": "Mesothelin is not required for normal mouse development or reproduction.",
      "journal": "Mol Cell Biol",
      "year": 2000,
      "pmid": "10733593",
      "doi": "10.1128/MCB.20.8.2902-2906.2000",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10733593/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21515913",
      "type": "publication",
      "title": "Mesothelin overexpression promotes autocrine IL-6/sIL-6R trans-signaling to stimulate pancreatic cancer cell proliferation.",
      "journal": "Carcinogenesis",
      "year": 2011,
      "pmid": "21515913",
      "doi": "10.1093/carcin/bgr075",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21515913/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35358455",
      "type": "publication",
      "title": "Anetumab ravtansine versus vinorelbine in patients with relapsed, mesothelin-positive malignant pleural mesothelioma (ARCS-M): a randomised, open-label phase 2 trial.",
      "journal": "Lancet Oncol",
      "year": 2022,
      "pmid": "35358455",
      "doi": "10.1016/S1470-2045(22)00061-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35358455/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34885074",
      "type": "publication",
      "title": "Immunotherapeutic Targeting of Mesothelin Positive Pediatric AML Using Bispecific T Cell Engaging Antibodies.",
      "journal": "Cancers (Basel)",
      "year": 2021,
      "pmid": "34885074",
      "doi": "10.3390/cancers13235964",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34885074/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31267149",
      "type": "publication",
      "title": "Mesothelin, Calretinin, and Megakaryocyte Potentiating Factor as Biomarkers of Malignant Pleural Mesothelioma.",
      "journal": "Lung",
      "year": 2019,
      "pmid": "31267149",
      "doi": "10.1007/s00408-019-00244-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31267149/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34266984",
      "type": "publication",
      "title": "A Phase I Trial of Regional Mesothelin-Targeted CAR T-cell Therapy in Patients with Malignant Pleural Disease, in Combination with the Anti-PD-1 Agent Pembrolizumab.",
      "journal": "Cancer discovery",
      "year": 2021,
      "pmid": "34266984",
      "doi": "10.1158/2159-8290.CD-21-0407",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34266984/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33938941",
      "type": "publication",
      "title": "Mesothelin is a novel cell surface disease marker and potential therapeutic target in acute myeloid leukemia.",
      "journal": "Blood advances",
      "year": 2021,
      "pmid": "33938941",
      "doi": "10.1182/bloodadvances.2021004424",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33938941/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
