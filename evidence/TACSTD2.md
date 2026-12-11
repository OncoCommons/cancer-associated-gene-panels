# TACSTD2 — evidence as a cancer driver

TACSTD2 is TROP2, and this is the clearest example in the repository of a gene that matters enormously in oncology and has almost no reportable genomic driver event. TROP2 is the target of **sacituzumab govitecan**, an approved antibody-drug conjugate that more than doubled progression-free survival in metastatic triple-negative breast cancer ([PMID:33882206](https://pubmed.ncbi.nlm.nih.gov/33882206/)). It is a genuine driver — but, as the field puts it directly, **as a non-mutated, wild-type, over-expressed protein**: a review of exactly this question concludes that TROP2 drives cancer growth and metastatic diffusion "through overexpression as a wild-type form", and that DNA methylation and TP53 status, rather than selection on the locus, produce what amplification there is ([PMID:37456256](https://pubmed.ncbi.nlm.nih.gov/37456256/)).

TACSTD2 is called ONCO throughout, and nearly every setting reports **only** `amplification`. That is the second recurring pattern here: a real drug target and protein biomarker where a copy-number event stands in for something only measurable as protein. Say it plainly — **for TACSTD2 the amplification event is a proxy for a protein measurement it cannot make.** The one that fits, `expression`, exists in exactly one revision, the latest adult solid one, and is the right one.

Two further things a maintainer should know. First, the clinical selection biomarker in the registration trial was **Trop-2 protein by validated IHC H-score**, not any DNA event ([PMID:34116144](https://pubmed.ncbi.nlm.nih.gov/34116144/)). Second, the only TACSTD2 sequence variant with demonstrated clinical consequence is an **acquired resistance** mutation, TROP2 p.T256R, which arose under sacituzumab govitecan and blocks membrane localisation and antibody binding ([PMID:34404686](https://pubmed.ncbi.nlm.nih.gov/34404686/)) — and no panel here sets `missense` or `hotspot` on TACSTD2, so it cannot be reported.

**Verdict:** `likely` · **Reviewed:** 2026-12-04

## Aliases searched

Aliases read from NCBI Gene on 2026-12-04, not recalled. The alias search is not optional for this gene — it is the whole review.

| Query | Yield |
| --- | --- |
| `TACSTD2[Title]` | **43** records. Mostly corneal dystrophy, methylation and expression work. The symbol search alone would have made this gene look marginal. |
| **`TROP2[Title]`** | **538** records. |
| **`Trop-2[Title]`** | **202** records. Together with TROP2 this is essentially the entire clinically relevant literature, including every sacituzumab govitecan trial. |
| `M1S1[Title]` | 14 records — all gelatinous drop-like corneal dystrophy (the recessive eye disease), plus unrelated neuroimaging papers using "M1-S1" for motor/sensory cortex. No oncology. |
| `EGP-1[Title]` | 3 records, checked, no driver content. |
| `GA733-1[Title]` | Checked, **empty** (0 records). |
| `GP50[Title]` | 40 records — a **symbol collision**: these are *Taenia* and phage glycoprotein gp50 antigens, nothing to do with TACSTD2. Recorded so the next reviewer does not chase it. |
| `TROP2[Title] AND amplification` | **4** records in total. One is the Caris multi-omic study, one the SG-resistance case series, one a non-cancer aptasensor method, one an ovarian carcinosarcoma profiling paper. There is no amplification cohort. |
| `TACSTD2 AND (pediatric OR paediatric OR childhood OR neuroblastoma)` | 18 records; triage found psoriasis, oropharyngeal SCC, penile cancer, cholangiocarcinoma — **no paediatric oncology**. |
| `TROP2[Title] AND (pediatric OR paediatric OR childhood)[Title]` | Checked, **empty** (0 records). |

43 versus 740: the ratio is the finding. A review keyed on the HGNC symbol would have concluded that TACSTD2 is a thinly-studied gene, when it is the target of an approved drug.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 9 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — ONCO, high confidence as a biological driver; the mechanism is over-expression, not a genomic event

The oncogenic direction is well supported. In prostate cancer, high Trop2 predicts recurrence of localised disease, is elevated in castration-resistant and neuroendocrine prostate cancer, and **over-expression induces tumour growth and metastasis in vivo while loss of Trop2 suppresses them**, with PARP1 as the effector and PARP inhibitors reversing the phenotype ([PMID:31932422](https://pubmed.ncbi.nlm.nih.gov/31932422/)). That is gain-of-function evidence of the kind an ONCO label is meant to rest on. *JCO* frames the gene the same way in an editorial titled "Targeting Trop-2 as a Cancer Driver" ([PMID:37549340](https://pubmed.ncbi.nlm.nih.gov/37549340/)).

But the operative variable throughout is **protein abundance**. A multi-omic study of 11,246 breast, 15,425 colorectal, 5,488 pancreatic, 4,125 urothelial and 433 hepatocellular tumours stratified by *TACSTD2 gene expression* found TACSTD2-high tumours enriched for TP53, KRAS, ARID1A/FGFR3 and CTNNB1 mutations, more immune infiltration, and shorter overall survival in breast, microsatellite-stable colorectal and KRAS-mutant pancreatic cancer ([PMID:38986529](https://pubmed.ncbi.nlm.nih.gov/38986529/)). Note what that study did *not* report: TACSTD2 amplification as a recurrent event. The copy-number finding it does report runs the other way — TACSTD2-**low** breast tumours were enriched for CCND1 and FGF/FGFR amplifications.

The mechanistic review is explicit that the TROP2 pathway is non-mutational and that the amplification which does occur is downstream of genome instability caused by DNA methylation changes and TP53 status, arriving together with protein over-expression rather than causing it ([PMID:37456256](https://pubmed.ncbi.nlm.nih.gov/37456256/)). Consistent with that, TACSTD2 regulation in tumours runs through epigenetics: promoter hypermethylation of TACSTD2 associates with clinically aggressive renal cell cancer ([PMID:33882870](https://pubmed.ncbi.nlm.nih.gov/33882870/)).

**The sign is not universal.** In squamous cell carcinoma the direction inverts: TACSTD2 expression is lost in poorly differentiated SCC of cervix, oesophagus and head and neck, loss correlates with stepwise SCC progression, and silencing Tacstd2 blocks chemotherapy-induced apoptosis through TAp63 ([PMID:24651436](https://pubmed.ncbi.nlm.nih.gov/24651436/)). The same review above notes that genomic loss of TROP2 promotes carcinogenesis in squamous cell carcinomas ([PMID:37456256](https://pubmed.ncbi.nlm.nih.gov/37456256/)). An ONCO label applied uniformly across adult solid tumours is wrong for squamous histology.

Expression is also not uniformly prognostic. In primary breast cancer across I-SPY 1, METABRIC and TCGA (n = 149, 1,992, 817), TACSTD2 expression varied widely but showed **no association with chemotherapy response or recurrence-free survival** ([PMID:35789445](https://pubmed.ncbi.nlm.nih.gov/35789445/)), and in two advanced urothelial cohorts (TCGA BLCA n = 405, CCC-EMN n = 247) TROP2/TACSTD2 expression status did not correlate with survival in either ([PMID:38196202](https://pubmed.ncbi.nlm.nih.gov/38196202/)). So even the expression axis is a therapy-target readout more than a prognostic one.

### Haematological — not reviewed

No panel in this repository lists TACSTD2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that TACSTD2 has no haematological role.

### Paediatric — no evidence found

No paediatric cancer literature for TACSTD2 or TROP2 was located under any alias; `TROP2[Title] AND (pediatric OR paediatric OR childhood)[Title]` returns zero records, and the broader TACSTD2 paediatric query returns only adult and non-oncology work. The paediatric pan-cancer landscape studies do not report TACSTD2 amplification ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/), [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)). The paediatric entry — ONCO with `amplification` — is the adult call carried across, and the adult call for that event is itself unsupported.

### Germline — not a cancer predisposition gene

Biallelic TACSTD2 variants cause gelatinous drop-like corneal dystrophy, a recessive eye disease with loss of corneal epithelial barrier function and amyloid deposition ([PMID:39013858](https://pubmed.ncbi.nlm.nih.gov/39013858/)). It carries no reported tumour risk. No panel sets a germline flag, which is correct. This is worth stating because the M1S1 alias search returns almost nothing but GDLD papers, and a reviewer skimming titles could mistake a large germline literature for cancer relevance.

### Paediatric — not reviewed

The itcc paediatric panel lists TACSTD2, but this review did not test that claim: the paediatric literature was not searched. This row records the gap so it can be found and filled, and no class is recorded because none was established.

## Events

### amplification — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- A single case: in a patient with a deep, prolonged response to sacituzumab govitecan, the pretreatment tumour showed robust TROP2 expression **and focal genomic amplification of TACSTD2/TROP2** ([PMID:34404686](https://pubmed.ncbi.nlm.nih.gov/34404686/)). This is the only report of focal TACSTD2 amplification found. Note what it supports: amplification as a marker of **ADC responsiveness** in one patient, not as a tumour-driving event.

**Refuting**

- The dedicated search `TROP2[Title] AND amplification` returns **four records in total**, none of them a cohort establishing recurrent TACSTD2 amplification.
- The largest relevant study (n > 36,000 tumours across five types) stratified by TACSTD2 *expression* and did not report TACSTD2 amplification as a recurrent event; its copy-number finding points the opposite way, with CCND1/FGF-family amplification enriched in TACSTD2-**low** breast tumours ([PMID:38986529](https://pubmed.ncbi.nlm.nih.gov/38986529/)).
- The mechanistic account places TROP gene amplification downstream of DNA methylation and TP53-driven genome instability, arriving with protein over-expression rather than being the selected driver ([PMID:37456256](https://pubmed.ncbi.nlm.nih.gov/37456256/)).
- TROP2's driver activity is repeatedly demonstrated through over-expression of the **wild-type** protein ([PMID:31932422](https://pubmed.ncbi.nlm.nih.gov/31932422/), [PMID:37456256](https://pubmed.ncbi.nlm.nih.gov/37456256/)), so copy number is neither necessary nor sufficient for the phenotype the flag is standing in for.
- No paediatric report exists at all ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/), [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)).

### expression — supporting (high)

Groups: adult_solid

**Supporting**

- Trop-2 protein by validated IHC was the biomarker measured in the phase III ASCENT trial; median PFS with sacituzumab govitecan versus chemotherapy was 6.9/5.6/2.7 months against 2.5/2.2/1.6 months for high/medium/low Trop-2, with benefit established in the high and medium groups ([PMID:34116144](https://pubmed.ncbi.nlm.nih.gov/34116144/)).
- Sacituzumab govitecan is approved on the strength of that trial, which showed median PFS 5.6 versus 1.7 months (HR 0.41) in metastatic TNBC ([PMID:33882206](https://pubmed.ncbi.nlm.nih.gov/33882206/)).
- TROP2 over-expression is itself the oncogenic mechanism in prostate cancer, driving growth, metastasis and the neuroendocrine phenotype ([PMID:31932422](https://pubmed.ncbi.nlm.nih.gov/31932422/)).
- High TACSTD2 expression associates with shorter overall survival in breast, MSS colorectal and KRAS-mutant pancreatic cancer ([PMID:38986529](https://pubmed.ncbi.nlm.nih.gov/38986529/)).

**Refuting**

- Expression is not prognostic everywhere: no association with chemotherapy response or recurrence-free survival in three primary breast cancer datasets ([PMID:35789445](https://pubmed.ncbi.nlm.nih.gov/35789445/)), and no correlation with survival in two advanced urothelial cohorts ([PMID:38196202](https://pubmed.ncbi.nlm.nih.gov/38196202/)).
- In squamous cell carcinoma the direction inverts — loss of TACSTD2 marks progression ([PMID:24651436](https://pubmed.ncbi.nlm.nih.gov/24651436/)).
- The ASCENT biomarker analysis used **protein IHC H-score**, not RNA. A transcript-level `expression` call is a reasonable surrogate but is not the validated assay, and the trial could draw no conclusion in the Trop-2-low subgroup ([PMID:34116144](https://pubmed.ncbi.nlm.nih.gov/34116144/)).

## Sources

Resolved through PubMed on 2026-12-04. Aliases read from NCBI Gene (GeneID:4070) on the same date. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Sacituzumab Govitecan in Metastatic Triple-Negative Breast Cancer. *NEJM* | 2021 | [PMID:33882206](https://pubmed.ncbi.nlm.nih.gov/33882206/) · [doi](https://doi.org/10.1056/NEJMoa2028485) |
| 2 | Biomarker analyses in the phase III ASCENT study of sacituzumab govitecan versus chemotherapy in patients with metastatic triple-negative breast cancer. *Ann Oncol* | 2021 | [PMID:34116144](https://pubmed.ncbi.nlm.nih.gov/34116144/) · [doi](https://doi.org/10.1016/j.annonc.2021.06.002) |
| 3 | Parallel Genomic Alterations of Antigen and Payload Targets Mediate Polyclonal Acquired Clinical Resistance to Sacituzumab Govitecan in Triple-Negative Breast Cancer. *Cancer Discov* | 2021 | [PMID:34404686](https://pubmed.ncbi.nlm.nih.gov/34404686/) · [doi](https://doi.org/10.1158/2159-8290.CD-21-0702) |
| 4 | A non-mutated TROP2 fingerprint in cancer genetics. *Front Oncol* | 2023 | [PMID:37456256](https://pubmed.ncbi.nlm.nih.gov/37456256/) · [doi](https://doi.org/10.3389/fonc.2023.1151090) |
| 5 | Trop2 is a driver of metastatic prostate cancer with neuroendocrine phenotype via PARP1. *PNAS* | 2020 | [PMID:31932422](https://pubmed.ncbi.nlm.nih.gov/31932422/) · [doi](https://doi.org/10.1073/pnas.1905384117) |
| 6 | Loss of TACSTD2 contributed to squamous cell carcinoma progression through attenuating TAp63-dependent apoptosis. *Cell Death Dis* | 2014 | [PMID:24651436](https://pubmed.ncbi.nlm.nih.gov/24651436/) · [doi](https://doi.org/10.1038/cddis.2014.96) |
| 7 | Genomic, immunologic, and prognostic associations of TROP2 (TACSTD2) expression in solid tumors. *The Oncologist* | 2024 | [PMID:38986529](https://pubmed.ncbi.nlm.nih.gov/38986529/) · [doi](https://doi.org/10.1093/oncolo/oyae168) |
| 8 | Trophoblast Cell Surface Antigen 2 gene (TACSTD2) expression in primary breast cancer. *Breast Cancer Res Treat* | 2022 | [PMID:35789445](https://pubmed.ncbi.nlm.nih.gov/35789445/) · [doi](https://doi.org/10.1007/s10549-022-06660-x) |
| 9 | Associations of TACSTD2/TROP2 and NECTIN-4/NECTIN-4 with molecular subtypes, PD-L1 expression, and FGFR3 mutational status in two advanced urothelial bladder cancer cohorts. *Histopathology* | 2024 | [PMID:38196202](https://pubmed.ncbi.nlm.nih.gov/38196202/) · [doi](https://doi.org/10.1111/his.15130) |
| 10 | DNA methylation of tumor associated calcium signal transducer 2 (TACSTD2) loci shows association with clinically aggressive renal cell cancers. *BMC Cancer* | 2021 | [PMID:33882870](https://pubmed.ncbi.nlm.nih.gov/33882870/) · [doi](https://doi.org/10.1186/s12885-021-08172-1) |
| 11 | Targeting Trop-2 as a Cancer Driver. *J Clin Oncol* | 2023 | [PMID:37549340](https://pubmed.ncbi.nlm.nih.gov/37549340/) · [doi](https://doi.org/10.1200/JCO.23.01207) |
| 12 | TACSTD2 in gelatinous drop-like corneal dystrophy: variant functional analysis and expression in the cornea after limbal stem cell transplantation. *Hum Genome Var* | 2024 | [PMID:39013858](https://pubmed.ncbi.nlm.nih.gov/39013858/) · [doi](https://doi.org/10.1038/s41439-024-00284-x) |
| 13 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 14 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 15 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "TACSTD2",
  "hgnc_id": "HGNC:11530",
  "aliases": [
    "TROP2",
    "Trop-2",
    "M1S1",
    "EGP-1",
    "EGP1",
    "GA733-1",
    "GA7331",
    "GP50"
  ],
  "aliases_source": "NCBI Gene GeneID:4070, read 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "likely",
  "summary": "TACSTD2 is TROP2, the target of the approved antibody-drug conjugate sacituzumab govitecan, and a real driver - but as an over-expressed wild-type protein, not through any recurrent genomic event. Nearly every setting reports only amplification, for which the entire literature is a single case report; it is a proxy for a protein measurement it cannot make, and only the latest adult solid revision reports the expression event that fits.",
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
        "triple-negative breast",
        "urothelial",
        "prostate (neuroendocrine)",
        "pancreatic",
        "colorectal"
      ],
      "note": "Oncogenic through over-expression of the wild-type protein, with in vivo gain- and loss-of-function evidence in prostate cancer; the sign inverts in squamous cell carcinoma, where TACSTD2 loss promotes progression."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists TACSTD2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that TACSTD2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "The itcc paediatric panel lists TACSTD2, but this review did not test that claim: the paediatric literature was not searched. This row records the gap so it can be found and filled, and no class is recorded because none was established."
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
      "confidence": "low",
      "supporting": [
        "PMID:34404686"
      ],
      "refuting": [
        "PMID:38986529",
        "PMID:37456256",
        "PMID:31932422",
        "PMID:29489754",
        "PMID:29489755"
      ],
      "note": "The only report of focal TACSTD2 amplification is a single patient in whom it marked response to sacituzumab govitecan, not tumour drive. No cohort establishes recurrent amplification; the largest multi-omic study found copy-number amplification enriched in TACSTD2-low tumours instead, and the mechanistic account places TROP gene amplification downstream of genome instability."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:34116144",
        "PMID:33882206",
        "PMID:31932422",
        "PMID:38986529"
      ],
      "refuting": [
        "PMID:35789445",
        "PMID:38196202",
        "PMID:24651436"
      ],
      "note": "Trop-2 protein level by validated IHC is the biomarker in the registration trial and over-expression is the oncogenic mechanism; but expression is not prognostic in primary breast or advanced urothelial cohorts, the direction inverts in squamous carcinoma, and a transcript-level call is a surrogate for the validated protein assay."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 9 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "",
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
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:33882206",
      "type": "publication",
      "title": "Sacituzumab Govitecan in Metastatic Triple-Negative Breast Cancer.",
      "journal": "The New England journal of medicine",
      "year": 2021,
      "pmid": "33882206",
      "doi": "10.1056/NEJMoa2028485",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33882206/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34116144",
      "type": "publication",
      "title": "Biomarker analyses in the phase III ASCENT study of sacituzumab govitecan versus chemotherapy in patients with metastatic triple-negative breast cancer.",
      "journal": "Annals of oncology : official journal of the European Society for Medical Oncology",
      "year": 2021,
      "pmid": "34116144",
      "doi": "10.1016/j.annonc.2021.06.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34116144/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34404686",
      "type": "publication",
      "title": "Parallel Genomic Alterations of Antigen and Payload Targets Mediate Polyclonal Acquired Clinical Resistance to Sacituzumab Govitecan in Triple-Negative Breast Cancer.",
      "journal": "Cancer discovery",
      "year": 2021,
      "pmid": "34404686",
      "doi": "10.1158/2159-8290.CD-21-0702",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34404686/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37456256",
      "type": "publication",
      "title": "A non-mutated TROP2 fingerprint in cancer genetics.",
      "journal": "Frontiers in oncology",
      "year": 2023,
      "pmid": "37456256",
      "doi": "10.3389/fonc.2023.1151090",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37456256/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31932422",
      "type": "publication",
      "title": "Trop2 is a driver of metastatic prostate cancer with neuroendocrine phenotype via PARP1.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2020,
      "pmid": "31932422",
      "doi": "10.1073/pnas.1905384117",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31932422/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24651436",
      "type": "publication",
      "title": "Loss of TACSTD2 contributed to squamous cell carcinoma progression through attenuating TAp63-dependent apoptosis.",
      "journal": "Cell death & disease",
      "year": 2014,
      "pmid": "24651436",
      "doi": "10.1038/cddis.2014.96",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24651436/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38986529",
      "type": "publication",
      "title": "Genomic, immunologic, and prognostic associations of TROP2 (TACSTD2) expression in solid tumors.",
      "journal": "The oncologist",
      "year": 2024,
      "pmid": "38986529",
      "doi": "10.1093/oncolo/oyae168",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38986529/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35789445",
      "type": "publication",
      "title": "Trophoblast Cell Surface Antigen 2 gene (TACSTD2) expression in primary breast cancer.",
      "journal": "Breast cancer research and treatment",
      "year": 2022,
      "pmid": "35789445",
      "doi": "10.1007/s10549-022-06660-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35789445/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38196202",
      "type": "publication",
      "title": "Associations of TACSTD2/TROP2 and NECTIN-4/NECTIN-4 with molecular subtypes, PD-L1 expression, and FGFR3 mutational status in two advanced urothelial bladder cancer cohorts.",
      "journal": "Histopathology",
      "year": 2024,
      "pmid": "38196202",
      "doi": "10.1111/his.15130",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38196202/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33882870",
      "type": "publication",
      "title": "DNA methylation of tumor associated calcium signal transducer 2 (TACSTD2) loci shows association with clinically aggressive renal cell cancers.",
      "journal": "BMC cancer",
      "year": 2021,
      "pmid": "33882870",
      "doi": "10.1186/s12885-021-08172-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33882870/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37549340",
      "type": "publication",
      "title": "Targeting Trop-2 as a Cancer Driver.",
      "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
      "year": 2023,
      "pmid": "37549340",
      "doi": "10.1200/JCO.23.01207",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37549340/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:39013858",
      "type": "publication",
      "title": "TACSTD2 in gelatinous drop-like corneal dystrophy: variant functional analysis and expression in the cornea after limbal stem cell transplantation.",
      "journal": "Human genome variation",
      "year": 2024,
      "pmid": "39013858",
      "doi": "10.1038/s41439-024-00284-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39013858/",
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
    }
  ]
}
```
