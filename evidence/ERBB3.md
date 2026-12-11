# ERBB3 — evidence as a cancer driver

ERBB3 encodes HER3, a kinase-impaired member of the EGFR family that signals through heterodimerisation.
Two things make it awkward to curate. First, most of its literature is about HER3 as a drug target and as
a resistance mechanism for drugs aimed at other receptors, which is not the same as HER3 being altered.
Second, its germline literature is dominated by lethal developmental syndromes, so a germline hit is far
more likely to be a developmental allele than a cancer predisposition.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 3 of 19 entries reach the threshold, best 26 citations (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 22 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | listed |  | cancerhotspots v2: codon M60 q=0.0162; codon M91 q=5.89e-06; codon R103 q=0.0185; codon V104 q=2.9e-90 (+12 more); CIViC: 4 evidence locus/loci (p.R103, p.V104, p.G284, p.V855) |
| CPSR | absent |  | not in the membership table |
| CGC tier 2 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked |  | no public per-gene list under a stable URL |
| Familial Cancer | unchecked |  | no public per-gene list under a stable URL |
| OncoKB annotated | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed |  | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed |  | on the panel's gene list (via OncoKB list) |
| Peter Mac (pmcc_fcc list) | absent |  | not in the membership table |
| Illumina TSO500 | listed |  | listed, no role assigned |
| Tempus xT | unchecked |  | no public per-gene list under a stable URL |
| FoundationOne CDx | listed |  | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed |  | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — oncogene and treatment selector

The driver claim is mutational and well made. Oncogenic ERBB3 mutations were catalogued and functionally
validated across human cancers ([PMID:23680147](https://pubmed.ncbi.nlm.nih.gov/23680147/)), the mechanism was later resolved as trans-activation of
the pseudokinase ([PMID:38806620](https://pubmed.ncbi.nlm.nih.gov/38806620/)), and a dedicated review sets out prevalence and therapeutic
implications ([PMID:31519989](https://pubmed.ncbi.nlm.nih.gov/31519989/)). Breast-specific series identify activating HER3 mutations ([PMID:29963236](https://pubmed.ncbi.nlm.nih.gov/29963236/))
and show that they alter response to HER2-directed therapy ([PMID:34215629](https://pubmed.ncbi.nlm.nih.gov/34215629/)); individual residues such as
V104 have been characterised for signalling and drug sensitivity ([PMID:38751013](https://pubmed.ncbi.nlm.nih.gov/38751013/)). The treatment class is
carried by HER3-directed antibody-drug conjugates, which have phase II data in EGFR-mutant lung cancer
([PMID:37689979](https://pubmed.ncbi.nlm.nih.gov/37689979/)) ([PMID:34548309](https://pubmed.ncbi.nlm.nih.gov/34548309/)) ([PMID:37801674](https://pubmed.ncbi.nlm.nih.gov/37801674/)) and in breast cancer with brain metastases
([PMID:41167215](https://pubmed.ncbi.nlm.nih.gov/41167215/)). Copy number is a much weaker strand, resting on a liposarcoma series ([PMID:38760830](https://pubmed.ncbi.nlm.nih.gov/38760830/))
and on MET-amplification-driven ERBB3 activation as a resistance mechanism ([PMID:17463250](https://pubmed.ncbi.nlm.nih.gov/17463250/)).

### Haematological — reviewed, below the bar

Reviewed and below the bar. A germline ERBB3 variant has been proposed as a candidate for predisposition
to erythroid myelodysplastic syndrome and erythroleukaemia ([PMID:27416908](https://pubmed.ncbi.nlm.nih.gov/27416908/)), and older work describes
atypical ErbB3 expression in myeloma ([PMID:12789268](https://pubmed.ncbi.nlm.nih.gov/12789268/)). A single candidate report and an expression
observation are not enough to set a class.

### Paediatric — reviewed, nothing reportable

Reviewed and empty. The only paediatric-adjacent hit is an expression-profiling study nominating ErbB3 as
a candidate ([PMID:23227212](https://pubmed.ncbi.nlm.nih.gov/23227212/)), with no recurrent somatic alteration reported in any childhood series.

## Events

### missense — supporting (high)

Groups: adult_solid

**Supporting**

- Oncogenic ERBB3 mutations catalogued and functionally validated across human cancers. ([PMID:23680147](https://pubmed.ncbi.nlm.nih.gov/23680147/))
- Trans-activating mutations of the pseudokinase explain the mechanism. ([PMID:38806620](https://pubmed.ncbi.nlm.nih.gov/38806620/))
- Activating HER3 mutations in breast cancer. ([PMID:29963236](https://pubmed.ncbi.nlm.nih.gov/29963236/))
- HER3 mutations affect tumour response to HER2-targeted therapies. ([PMID:34215629](https://pubmed.ncbi.nlm.nih.gov/34215629/))
- HER3 V104 mutations regulate signalling, growth and drug sensitivity. ([PMID:38751013](https://pubmed.ncbi.nlm.nih.gov/38751013/))

**Refuting**

- None found. Searched ERBB3 and HER3 against passenger, overcall and reappraisal; nothing located argues the activating alleles are inert.

### hotspot — supporting (moderate)

Groups: adult_solid

**Supporting**

- Recurrent residues identified in the pan-cancer mutation catalogue. ([PMID:23680147](https://pubmed.ncbi.nlm.nih.gov/23680147/))
- Residue-level characterisation of V104. ([PMID:38751013](https://pubmed.ncbi.nlm.nih.gov/38751013/))

**Refuting**

- None found. Searched ERBB3 against hotspot and recurrent residue; no study disputes the clustering.

### amplification — supporting (low)

Groups: adult_solid

**Supporting**

- HER3 amplification in liposarcoma as a putative therapeutic target. ([PMID:38760830](https://pubmed.ncbi.nlm.nih.gov/38760830/))

**Refuting**

- None found. Searched ERBB3 against copy number and gain across entities; nothing else located.

### expression — supporting (low)

Groups: adult_solid

**Supporting**

- ErbB1 and ErbB3 co-overexpression as a prognostic factor in gastric cancer. ([PMID:30621788](https://pubmed.ncbi.nlm.nih.gov/30621788/))
- HER2-HER3 co-expression and p-mTOR carry prognostic value in gastric cancer. ([PMID:29233126](https://pubmed.ncbi.nlm.nih.gov/29233126/))

**Refuting**

- None found. Searched ERBB3 expression against favourable prognosis and tumour suppressive; the located associations point the same way.

### germline — mixed (low)

Groups: haematological

**Supporting**

- A germline ERBB3 variant proposed as a candidate for predisposition to erythroid MDS and erythroleukaemia. ([PMID:27416908](https://pubmed.ncbi.nlm.nih.gov/27416908/))

**Refuting**

- Lethal congenital contractural syndrome type 2 is caused by an ERBB3 mutation. ([PMID:17701904](https://pubmed.ncbi.nlm.nih.gov/17701904/))
- ERBB3 deficiency causes a multisystemic developmental syndrome. ([PMID:38009810](https://pubmed.ncbi.nlm.nih.gov/38009810/))

## Aliases searched

| Symbol | Returned |
| --- | --- |
| ERBB3 | Primary symbol; most mutation evidence came from here. |
| HER3 | The productive alias. Carries nearly all of the therapeutic literature, including the antibody-drug conjugate trials. |
| ErbB-3 / c-erbB-3 | Older expression and immunohistochemistry literature from the 1990s. Prognostic only. |
| LCCS2 | Returns lethal congenital contractural syndrome type 2; used as germline counter-evidence. |
| MDA-BF-1 / VSCN1 / FERLK | No usable cancer literature returned. |
| EBP1 hits | Excluded. Searches for ErbB3 binding protein return PA2G4/EBP1 papers, a different gene, and were not cited. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Oncogenic ERBB3 mutations in human cancers. *Cancer Cell* | 2013 | [PMID:23680147](https://pubmed.ncbi.nlm.nih.gov/23680147/) · [doi](https://doi.org/10.1016/j.ccr.2013.04.012) |
| 2 | Trans-activating mutations of the pseudokinase ERBB3. *Oncogene* | 2024 | [PMID:38806620](https://pubmed.ncbi.nlm.nih.gov/38806620/) · [doi](https://doi.org/10.1038/s41388-024-03070-9) |
| 3 | Activating HER3 mutations in breast cancer. *Oncotarget* | 2018 | [PMID:29963236](https://pubmed.ncbi.nlm.nih.gov/29963236/) · [doi](https://doi.org/10.18632/oncotarget.25576) |
| 4 | HER3 Mutations Affect Tumor Response to HER2-Targeted Therapies. *Cancer Discov* | 2021 | [PMID:34215629](https://pubmed.ncbi.nlm.nih.gov/34215629/) · [doi](https://doi.org/10.1158/2159-8290.CD-RW2021-093) |
| 5 | HER3 V104 mutations regulate cell signaling, growth, and drug sensitivity in cancer. *Mol Carcinog* | 2024 | [PMID:38751013](https://pubmed.ncbi.nlm.nih.gov/38751013/) · [doi](https://doi.org/10.1002/mc.23743) |
| 6 | HER3 (ERBB3) amplification in liposarcoma - a putative new therapeutic target? *World J Surg Oncol* | 2024 | [PMID:38760830](https://pubmed.ncbi.nlm.nih.gov/38760830/) · [doi](https://doi.org/10.1186/s12957-024-03406-5) |
| 7 | ErbB1 and ErbB3 co-over expression as a prognostic factor in gastric cancer. *Biol Res* | 2019 | [PMID:30621788](https://pubmed.ncbi.nlm.nih.gov/30621788/) · [doi](https://doi.org/10.1186/s40659-018-0208-1) |
| 8 | Positive prognostic value of HER2-HER3 co-expression and p-mTOR in gastric cancer patients. *BMC Cancer* | 2017 | [PMID:29233126](https://pubmed.ncbi.nlm.nih.gov/29233126/) · [doi](https://doi.org/10.1186/s12885-017-3851-y) |
| 9 | A germline ERBB3 variant is a candidate for predisposition to erythroid MDS/erythroleukemia. *Leukemia* | 2016 | [PMID:27416908](https://pubmed.ncbi.nlm.nih.gov/27416908/) · [doi](https://doi.org/10.1038/leu.2016.173) |
| 10 | Lethal congenital contractural syndrome type 2 (LCCS2) is caused by a mutation in ERBB3 (Her3), a modulator of the phosphatidylinositol-3-kinase/Akt pathway. *Am J Hum Genet* | 2007 | [PMID:17701904](https://pubmed.ncbi.nlm.nih.gov/17701904/) · [doi](https://doi.org/10.1086/520770) |
| 11 | ERBB3 deficiency causes a multisystemic syndrome in human patient and zebrafish. *Clin Genet* | 2024 | [PMID:38009810](https://pubmed.ncbi.nlm.nih.gov/38009810/) · [doi](https://doi.org/10.1111/cge.14462) |
| 12 | ERBB3 mutations in cancer: biological aspects, prevalence and therapeutics. *Oncogene* | 2020 | [PMID:31519989](https://pubmed.ncbi.nlm.nih.gov/31519989/) · [doi](https://doi.org/10.1038/s41388-019-1001-5) |
| 13 | HERTHENA-Lung01, a Phase II Trial of Patritumab Deruxtecan (HER3-DXd) in Epidermal Growth Factor Receptor-Mutated Non-Small-Cell Lung Cancer After Epidermal Growth Factor Receptor Tyrosine Kinase Inhibitor Therapy and Platinum-Based Chemotherapy. *J Clin Oncol* | 2023 | [PMID:37689979](https://pubmed.ncbi.nlm.nih.gov/37689979/) · [doi](https://doi.org/10.1200/JCO.23.01476) |
| 14 | Efficacy and Safety of Patritumab Deruxtecan (HER3-DXd) in EGFR Inhibitor-Resistant, EGFR-Mutated Non-Small Cell Lung Cancer. *Cancer Discov* | 2022 | [PMID:34548309](https://pubmed.ncbi.nlm.nih.gov/34548309/) · [doi](https://doi.org/10.1158/2159-8290.CD-21-0715) |
| 15 | Patritumab Deruxtecan (HER3-DXd), a Human Epidermal Growth Factor Receptor 3-Directed Antibody-Drug Conjugate, in Patients With Previously Treated Human Epidermal Growth Factor Receptor 3-Expressing Metastatic Breast Cancer: A Multicenter, Phase I/II Trial. *J Clin Oncol* | 2023 | [PMID:37801674](https://pubmed.ncbi.nlm.nih.gov/37801674/) · [doi](https://doi.org/10.1200/JCO.23.00882) |
| 16 | Patritumab deruxtecan (HER3-DXd) in patients with active brain metastases of breast cancer (TUXEDO-3): a multicentre, single-arm, phase 2 trial. *Lancet Oncol* | 2025 | [PMID:41167215](https://pubmed.ncbi.nlm.nih.gov/41167215/) · [doi](https://doi.org/10.1016/S1470-2045(25)00470-X) |
| 17 | MET amplification leads to gefitinib resistance in lung cancer by activating ERBB3 signaling. *Science* | 2007 | [PMID:17463250](https://pubmed.ncbi.nlm.nih.gov/17463250/) · [doi](https://doi.org/10.1126/science.1141478) |
| 18 | Atypical expression of ErbB3 in myeloma cells: cross-talk between ErbB3 and the interferon-alpha signaling complex. *Oncogene* | 2003 | [PMID:12789268](https://pubmed.ncbi.nlm.nih.gov/12789268/) · [doi](https://doi.org/10.1038/sj.onc.1206512) |
| 19 | Systemic analysis of gene expression profiles identifies ErbB3 as a potential drug target in pediatric alveolar rhabdomyosarcoma. *PLoS One* | 2012 | [PMID:23227212](https://pubmed.ncbi.nlm.nih.gov/23227212/) · [doi](https://doi.org/10.1371/journal.pone.0050819) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ERBB3",
  "hgnc_id": "HGNC:3431",
  "aliases": [
    "ErbB-3",
    "FERLK",
    "HER3",
    "LCCS2",
    "MDA-BF-1",
    "VSCN1",
    "c-erbB-3",
    "c-erbB3",
    "erbB3-S",
    "p180-ErbB3",
    "p45-sErbB3",
    "p85-sErbB3"
  ],
  "aliases_source": "NCBI Gene GeneID:2065, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "ERBB3 is an established cancer gene whose reportable somatic lesion is activating missense mutation in the extracellular and pseudokinase domains, concentrated in breast, gastric and colorectal carcinoma and relevant to HER2-directed therapy. A large therapeutic literature treats HER3 as a target in its own right through antibody-drug conjugates. Germline evidence is mixed: one candidate predisposition variant for erythroid myeloid neoplasia stands against well-documented lethal developmental syndromes caused by ERBB3 loss.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "breast carcinoma",
        "gastric carcinoma",
        "colorectal carcinoma",
        "non-small cell lung carcinoma"
      ],
      "note": "Activating missense mutations are replicated and mechanistically explained, and they modify response to HER2-directed therapy. HER3-directed antibody-drug conjugates add an independent treatment rationale."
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
      "note": "Reviewed and below the bar. One candidate germline predisposition variant for erythroid myeloid neoplasia and an old myeloma expression study are all that was located."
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
      "note": "Reviewed and empty. No childhood series reports recurrent somatic ERBB3 alteration."
    }
  ],
  "events": [
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:23680147",
        "PMID:38806620",
        "PMID:29963236",
        "PMID:34215629",
        "PMID:38751013"
      ],
      "refuting": [],
      "note": "Activating missense mutations are the reportable ERBB3 event, replicated across a pan-cancer catalogue, a mechanistic study and breast-specific series. They also change the response to HER2-directed therapy, so they carry clinical weight."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:23680147",
        "PMID:38751013"
      ],
      "refuting": [],
      "note": "The activating alleles cluster at a small number of extracellular and pseudokinase residues rather than being spread through the gene. That makes a hotspot call meaningful, though the residue list is shorter and less replicated than for the classic receptor oncogenes."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:38760830"
      ],
      "refuting": [],
      "note": "A single liposarcoma series proposes ERBB3 amplification as a therapeutic target. No cohort establishes it as a recurrent driver event elsewhere."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:30621788",
        "PMID:29233126"
      ],
      "refuting": [],
      "note": "Prognostic co-expression associations in gastric cancer. Consistent but prognostic rather than evidence of a genomic driver event."
    },
    {
      "event": "germline",
      "groups": [
        "haematological"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:27416908"
      ],
      "refuting": [
        "PMID:17701904",
        "PMID:38009810"
      ],
      "note": "One candidate germline variant has been proposed for predisposition to erythroid myeloid neoplasia. Against it, the established germline ERBB3 phenotypes are lethal congenital contractural syndrome type 2 and a multisystemic developmental syndrome, neither cancer-related."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 3 of 19 entries reach the threshold, best 26 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 22 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
    },
    {
      "resource": "cacao",
      "status": "listed",
      "role": "",
      "detail": "cancerhotspots v2: codon M60 q=0.0162; codon M91 q=5.89e-06; codon R103 q=0.0185; codon V104 q=2.9e-90 (+12 more); CIViC: 4 evidence locus/loci (p.R103, p.V104, p.G284, p.V855)",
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
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "id": "PMID:23680147",
      "type": "publication",
      "title": "Oncogenic ERBB3 mutations in human cancers.",
      "journal": "Cancer Cell",
      "year": 2013,
      "pmid": "23680147",
      "doi": "10.1016/j.ccr.2013.04.012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23680147/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38806620",
      "type": "publication",
      "title": "Trans-activating mutations of the pseudokinase ERBB3.",
      "journal": "Oncogene",
      "year": 2024,
      "pmid": "38806620",
      "doi": "10.1038/s41388-024-03070-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38806620/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:29963236",
      "type": "publication",
      "title": "Activating HER3 mutations in breast cancer.",
      "journal": "Oncotarget",
      "year": 2018,
      "pmid": "29963236",
      "doi": "10.18632/oncotarget.25576",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29963236/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34215629",
      "type": "publication",
      "title": "HER3 Mutations Affect Tumor Response to HER2-Targeted Therapies.",
      "journal": "Cancer Discov",
      "year": 2021,
      "pmid": "34215629",
      "doi": "10.1158/2159-8290.CD-RW2021-093",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34215629/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38751013",
      "type": "publication",
      "title": "HER3 V104 mutations regulate cell signaling, growth, and drug sensitivity in cancer.",
      "journal": "Mol Carcinog",
      "year": 2024,
      "pmid": "38751013",
      "doi": "10.1002/mc.23743",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38751013/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38760830",
      "type": "publication",
      "title": "HER3 (ERBB3) amplification in liposarcoma - a putative new therapeutic target?",
      "journal": "World J Surg Oncol",
      "year": 2024,
      "pmid": "38760830",
      "doi": "10.1186/s12957-024-03406-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38760830/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:30621788",
      "type": "publication",
      "title": "ErbB1 and ErbB3 co-over expression as a prognostic factor in gastric cancer.",
      "journal": "Biol Res",
      "year": 2019,
      "pmid": "30621788",
      "doi": "10.1186/s40659-018-0208-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30621788/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:29233126",
      "type": "publication",
      "title": "Positive prognostic value of HER2-HER3 co-expression and p-mTOR in gastric cancer patients.",
      "journal": "BMC Cancer",
      "year": 2017,
      "pmid": "29233126",
      "doi": "10.1186/s12885-017-3851-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29233126/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:27416908",
      "type": "publication",
      "title": "A germline ERBB3 variant is a candidate for predisposition to erythroid MDS/erythroleukemia.",
      "journal": "Leukemia",
      "year": 2016,
      "pmid": "27416908",
      "doi": "10.1038/leu.2016.173",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27416908/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:17701904",
      "type": "publication",
      "title": "Lethal congenital contractural syndrome type 2 (LCCS2) is caused by a mutation in ERBB3 (Her3), a modulator of the phosphatidylinositol-3-kinase/Akt pathway.",
      "journal": "Am J Hum Genet",
      "year": 2007,
      "pmid": "17701904",
      "doi": "10.1086/520770",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17701904/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38009810",
      "type": "publication",
      "title": "ERBB3 deficiency causes a multisystemic syndrome in human patient and zebrafish.",
      "journal": "Clin Genet",
      "year": 2024,
      "pmid": "38009810",
      "doi": "10.1111/cge.14462",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38009810/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:31519989",
      "type": "publication",
      "title": "ERBB3 mutations in cancer: biological aspects, prevalence and therapeutics.",
      "journal": "Oncogene",
      "year": 2020,
      "pmid": "31519989",
      "doi": "10.1038/s41388-019-1001-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31519989/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37689979",
      "type": "publication",
      "title": "HERTHENA-Lung01, a Phase II Trial of Patritumab Deruxtecan (HER3-DXd) in Epidermal Growth Factor Receptor-Mutated Non-Small-Cell Lung Cancer After Epidermal Growth Factor Receptor Tyrosine Kinase Inhibitor Therapy and Platinum-Based Chemotherapy.",
      "journal": "J Clin Oncol",
      "year": 2023,
      "pmid": "37689979",
      "doi": "10.1200/JCO.23.01476",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37689979/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34548309",
      "type": "publication",
      "title": "Efficacy and Safety of Patritumab Deruxtecan (HER3-DXd) in EGFR Inhibitor-Resistant, EGFR-Mutated Non-Small Cell Lung Cancer.",
      "journal": "Cancer Discov",
      "year": 2022,
      "pmid": "34548309",
      "doi": "10.1158/2159-8290.CD-21-0715",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34548309/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37801674",
      "type": "publication",
      "title": "Patritumab Deruxtecan (HER3-DXd), a Human Epidermal Growth Factor Receptor 3-Directed Antibody-Drug Conjugate, in Patients With Previously Treated Human Epidermal Growth Factor Receptor 3-Expressing Metastatic Breast Cancer: A Multicenter, Phase I/II Trial.",
      "journal": "J Clin Oncol",
      "year": 2023,
      "pmid": "37801674",
      "doi": "10.1200/JCO.23.00882",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37801674/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:41167215",
      "type": "publication",
      "title": "Patritumab deruxtecan (HER3-DXd) in patients with active brain metastases of breast cancer (TUXEDO-3): a multicentre, single-arm, phase 2 trial.",
      "journal": "Lancet Oncol",
      "year": 2025,
      "pmid": "41167215",
      "doi": "10.1016/S1470-2045(25)00470-X",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41167215/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:17463250",
      "type": "publication",
      "title": "MET amplification leads to gefitinib resistance in lung cancer by activating ERBB3 signaling.",
      "journal": "Science",
      "year": 2007,
      "pmid": "17463250",
      "doi": "10.1126/science.1141478",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17463250/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:12789268",
      "type": "publication",
      "title": "Atypical expression of ErbB3 in myeloma cells: cross-talk between ErbB3 and the interferon-alpha signaling complex.",
      "journal": "Oncogene",
      "year": 2003,
      "pmid": "12789268",
      "doi": "10.1038/sj.onc.1206512",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12789268/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:23227212",
      "type": "publication",
      "title": "Systemic analysis of gene expression profiles identifies ErbB3 as a potential drug target in pediatric alveolar rhabdomyosarcoma.",
      "journal": "PLoS One",
      "year": 2012,
      "pmid": "23227212",
      "doi": "10.1371/journal.pone.0050819",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23227212/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
