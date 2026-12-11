# NRAS — evidence as a cancer driver

NRAS is one of the least ambiguous genes in this set. Codon 12, 13 and 61 substitutions are
well-characterised activating alleles, they recur in melanoma and in myeloid disease, and a randomised
trial has read out against them. The only real curation decisions are where the gene stops being a driver
and starts being a resistance mechanism, and how to treat its germline RASopathy literature.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 46 of 106 entries reach the threshold, best 183 citations (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 65 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | listed |  | cancerhotspots v2: codon Q61 q=0; codon G60 q=0.000146; codon G13 q=3.6e-58; codon G12 q=3.67e-130; ClinVar pathogenic: 11 locus/loci (p.R68, p.Q61, p.G60, p.A59, ...); CIViC: 25 evidence locus/loci (p.Q179, p.Q61, p.Q61, p.Q61, ...) |
| CPSR | listed |  | listed, no role assigned |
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

Melanoma carries the strongest adult solid evidence, and it is trial-grade: binimetinib beat dacarbazine
in advanced NRAS-mutant melanoma ([PMID:28284557](https://pubmed.ncbi.nlm.nih.gov/28284557/)), with a frank account of how difficult the target
remains ([PMID:35587446](https://pubmed.ncbi.nlm.nih.gov/35587446/)). Atypical, non-canonical KRAS and NRAS alleles have been characterised
clinically and functionally ([PMID:34117033](https://pubmed.ncbi.nlm.nih.gov/34117033/)), which matters when a variant falls outside the usual
codons. Copy number is a separate, resistance-oriented story: MET or NRAS amplification emerges as an
acquired resistance mechanism to third-generation EGFR inhibitors ([PMID:29386539](https://pubmed.ncbi.nlm.nih.gov/29386539/)) ([PMID:34642436](https://pubmed.ncbi.nlm.nih.gov/34642436/)),
and KRAS/NRAS variants together with copy-number alterations stratify prognosis ([PMID:40474710](https://pubmed.ncbi.nlm.nih.gov/40474710/)).

### Haematological — oncogene, well established

Long established and still being refined. The mutational spectrum and prognostic effect of NRAS mutation
in acute myeloid leukaemia have been characterised ([PMID:32699322](https://pubmed.ncbi.nlm.nih.gov/32699322/)), a gain-of-function p53 mutant
synergises with oncogenic NRAS to promote acute myeloid leukaemia ([PMID:37847561](https://pubmed.ncbi.nlm.nih.gov/37847561/)), and trafficking of
mutant NRAS has been shown to be a targetable dependency ([PMID:37317963](https://pubmed.ncbi.nlm.nih.gov/37317963/)). Isolated KRAS and NRAS
mutations in adults with monocytosis or cytopenias are now being described as a distinct clinical problem
([PMID:41437825](https://pubmed.ncbi.nlm.nih.gov/41437825/)).

### Paediatric — oncogene, moderate evidence

Present across several childhood entities. BRAF and N-ras mutations occur in childhood acute lymphoblastic
leukaemia ([PMID:15538400](https://pubmed.ncbi.nlm.nih.gov/15538400/)), activated N-ras was shown in neuroblastoma decades ago ([PMID:2676145](https://pubmed.ncbi.nlm.nih.gov/2676145/)),
NRAS is targetable in paediatric disease via miR-1304-5p or farnesyltransferase inhibition ([PMID:38653965](https://pubmed.ncbi.nlm.nih.gov/38653965/)),
and an NRAS-associated RASopathy has been reported with embryonal rhabdomyosarcoma ([PMID:31697451](https://pubmed.ncbi.nlm.nih.gov/31697451/)).
The individual series are small, which is what holds the confidence at moderate.

## Events

### hotspot — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Binimetinib versus dacarbazine in advanced NRAS-mutant melanoma. ([PMID:28284557](https://pubmed.ncbi.nlm.nih.gov/28284557/))
- Clinical and functional characterisation of atypical KRAS and NRAS mutations. ([PMID:34117033](https://pubmed.ncbi.nlm.nih.gov/34117033/))
- Mutational spectrum and prognosis in NRAS-mutated acute myeloid leukaemia. ([PMID:32699322](https://pubmed.ncbi.nlm.nih.gov/32699322/))
- BRAF and N-ras mutations in childhood acute lymphoblastic leukaemia. ([PMID:15538400](https://pubmed.ncbi.nlm.nih.gov/15538400/))
- Activated N-ras oncogenes in human neuroblastoma. ([PMID:2676145](https://pubmed.ncbi.nlm.nih.gov/2676145/))

**Refuting**

- None found. Searched NRAS and N-ras against passenger, no mutations and revisited; the only negative located is a 1991 report of no N-ras mutations in uveal melanoma, a site where the gene is not implicated.

### missense — supporting (moderate)

Groups: adult_solid

**Supporting**

- Atypical KRAS and NRAS mutations characterised clinically and functionally. ([PMID:34117033](https://pubmed.ncbi.nlm.nih.gov/34117033/))

**Refuting**

- None found. Searched NRAS against variants of uncertain significance and benign; no study argues all non-hotspot alleles are inert.

### amplification — supporting (moderate)

Groups: adult_solid

**Supporting**

- MET or NRAS amplification as acquired resistance to third-generation EGFR inhibition. ([PMID:29386539](https://pubmed.ncbi.nlm.nih.gov/29386539/))
- Evolution of MET and NRAS gene amplification as acquired resistance mechanisms. ([PMID:34642436](https://pubmed.ncbi.nlm.nih.gov/34642436/))
- KRAS and NRAS variants and copy-number alterations stratify prognosis. ([PMID:40474710](https://pubmed.ncbi.nlm.nih.gov/40474710/))

**Refuting**

- None found. Searched NRAS amplification against incidental and not prognostic; nothing located disputes the resistance association.

### germline — supporting (low)

Groups: paediatric, haematological, adult_solid

**Supporting**

- Germline NRAS mutation may be responsible for the development of juvenile myelomonocytic leukaemia. ([PMID:19775298](https://pubmed.ncbi.nlm.nih.gov/19775298/))
- NRAS-associated RASopathy with embryonal rhabdomyosarcoma. ([PMID:31697451](https://pubmed.ncbi.nlm.nih.gov/31697451/))
- A novel MAPK/AKT-impairing germline NRAS variant in a melanoma-prone family. ([PMID:34215961](https://pubmed.ncbi.nlm.nih.gov/34215961/))

**Refuting**

- None found. Searched NRAS germline against no cancer risk; the Noonan-spectrum literature describes a developmental phenotype without quantifying a cancer excess rather than excluding one.

## Aliases searched

| Symbol | Returned |
| --- | --- |
| NRAS | Primary symbol; nearly all modern evidence came from here. |
| N-ras / N-RAS | The productive historical alias. Returns the 1980s and 1990s activation literature, including neuroblastoma and myeloid disease. |
| NRAS1 | Few hits; nothing beyond the primary symbol. |
| NS6 / CMNS / NCMS | RASopathy and congenital melanocytic naevus syndrome names. Germline developmental literature only. |
| ALPS4 | Autoimmune lymphoproliferative syndrome type 4; germline, non-malignant. |
| KRAS/HRAS hits | Excluded unless the paper reports NRAS itself. Many RAS papers cover all three genes together. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Binimetinib versus dacarbazine in patients with advanced NRAS-mutant melanoma (NEMO): a multicentre, open-label, randomised, phase 3 trial. *Lancet Oncol* | 2017 | [PMID:28284557](https://pubmed.ncbi.nlm.nih.gov/28284557/) · [doi](https://doi.org/10.1016/S1470-2045(17)30180-8) |
| 2 | Clinical and Functional Characterization of Atypical KRAS/NRAS Mutations in Metastatic Colorectal Cancer. *Clin Cancer Res* | 2021 | [PMID:34117033](https://pubmed.ncbi.nlm.nih.gov/34117033/) · [doi](https://doi.org/10.1158/1078-0432.CCR-21-0180) |
| 3 | Mutational spectrum and prognosis in NRAS-mutated acute myeloid leukemia. *Sci Rep* | 2020 | [PMID:32699322](https://pubmed.ncbi.nlm.nih.gov/32699322/) · [doi](https://doi.org/10.1038/s41598-020-69194-6) |
| 4 | Mutations in the BRAF and N-ras genes in childhood acute lymphoblastic leukaemia. *Leukemia* | 2005 | [PMID:15538400](https://pubmed.ncbi.nlm.nih.gov/15538400/) · [doi](https://doi.org/10.1038/sj.leu.2403589) |
| 5 | Activated N-ras oncogenes in human neuroblastoma. *Cancer Res* | 1989 | [PMID:2676145](https://pubmed.ncbi.nlm.nih.gov/2676145/) |
| 6 | MET or NRAS amplification is an acquired resistance mechanism to the third-generation EGFR inhibitor naquotinib. *Sci Rep* | 2018 | [PMID:29386539](https://pubmed.ncbi.nlm.nih.gov/29386539/) · [doi](https://doi.org/10.1038/s41598-018-20326-z) |
| 7 | Evolution of MET and NRAS gene amplification as acquired resistance mechanisms in EGFR mutant NSCLC. *NPJ Precis Oncol* | 2021 | [PMID:34642436](https://pubmed.ncbi.nlm.nih.gov/34642436/) · [doi](https://doi.org/10.1038/s41698-021-00231-x) |
| 8 | KRAS/NRAS variants and copy number alterations prognostically stratify patients with sinonasal melanoma. *Pathologica* | 2025 | [PMID:40474710](https://pubmed.ncbi.nlm.nih.gov/40474710/) · [doi](https://doi.org/10.32074/1591-951X-1088) |
| 9 | Germ-line mutation of the NRAS gene may be responsible for the development of juvenile myelomonocytic leukaemia. *Br J Haematol* | 2009 | [PMID:19775298](https://pubmed.ncbi.nlm.nih.gov/19775298/) · [doi](https://doi.org/10.1111/j.1365-2141.2009.07894.x) |
| 10 | NRAS associated RASopathy and embryonal rhabdomyosarcoma. *Am J Med Genet A* | 2020 | [PMID:31697451](https://pubmed.ncbi.nlm.nih.gov/31697451/) · [doi](https://doi.org/10.1002/ajmg.a.61395) |
| 11 | Novel MAPK/AKT-impairing germline NRAS variant identified in a melanoma-prone family. *Fam Cancer* | 2022 | [PMID:34215961](https://pubmed.ncbi.nlm.nih.gov/34215961/) · [doi](https://doi.org/10.1007/s10689-021-00267-9) |
| 12 | War against NRAS-Mutant Melanoma Using Targeted Therapies Remains Challenging. *Clin Cancer Res* | 2022 | [PMID:35587446](https://pubmed.ncbi.nlm.nih.gov/35587446/) · [doi](https://doi.org/10.1158/1078-0432.CCR-22-1256) |
| 13 | A gain-of-function p53 mutant synergizes with oncogenic NRAS to promote acute myeloid leukemia in mice. *J Clin Invest* | 2023 | [PMID:37847561](https://pubmed.ncbi.nlm.nih.gov/37847561/) · [doi](https://doi.org/10.1172/JCI173116) |
| 14 | RAB27B controls palmitoylation-dependent NRAS trafficking and signaling in myeloid leukemia. *J Clin Invest* | 2023 | [PMID:37317963](https://pubmed.ncbi.nlm.nih.gov/37317963/) · [doi](https://doi.org/10.1172/JCI165510) |
| 15 | Isolated KRAS and NRAS mutations in adults with monocytosis and/or cytopenia(s). *Haematologica* | 2026 | [PMID:41437825](https://pubmed.ncbi.nlm.nih.gov/41437825/) · [doi](https://doi.org/10.3324/haematol.2025.288906) |
| 16 | Targeting NRAS via miR-1304-5p or farnesyltransferase inhibition confers sensitivity to ALK inhibitors in ALK-mutant neuroblastoma. *Nat Commun* | 2024 | [PMID:38653965](https://pubmed.ncbi.nlm.nih.gov/38653965/) · [doi](https://doi.org/10.1038/s41467-024-47771-x) |
| 17 | NRAS Mutations in Noonan Syndrome. *Mol Syndromol* | 2012 | [PMID:22855653](https://pubmed.ncbi.nlm.nih.gov/22855653/) · [doi](https://doi.org/10.1159/000338467) |
| 18 | Genotype and phenotype spectrum of NRAS germline variants. *Eur J Hum Genet* | 2017 | [PMID:28594414](https://pubmed.ncbi.nlm.nih.gov/28594414/) · [doi](https://doi.org/10.1038/ejhg.2017.65) |
| 19 | No N-ras mutations in human uveal melanoma: the role of ultraviolet light revisited. *Br J Cancer* | 1991 | [PMID:1892776](https://pubmed.ncbi.nlm.nih.gov/1892776/) · [doi](https://doi.org/10.1038/bjc.1991.319) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NRAS",
  "hgnc_id": "HGNC:7989",
  "aliases": [
    "ALPS4",
    "CMNS",
    "N-ras",
    "NCMS",
    "NRAS1",
    "NS6",
    "RALD1"
  ],
  "aliases_source": "NCBI Gene GeneID:4893, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "NRAS is an established oncogene across adult solid, haematological and paediatric disease, driven by activating substitutions at codons 12, 13 and 61. Randomised data support MEK inhibition in NRAS-mutant melanoma, and NRAS amplification is a recognised acquired resistance mechanism to third-generation EGFR inhibitors. Germline NRAS variants mostly cause Noonan-spectrum RASopathy, with a smaller literature linking them to juvenile myelomonocytic leukaemia, embryonal rhabdomyosarcoma and melanoma-prone families.",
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
        "melanoma",
        "colorectal carcinoma",
        "non-small cell lung carcinoma"
      ],
      "note": "Activating hotspot substitutions are canonical and a randomised trial supports MEK inhibition in NRAS-mutant melanoma. Amplification appears chiefly as acquired resistance to EGFR inhibition."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "myelodysplastic syndrome",
        "chronic myelomonocytic leukaemia"
      ],
      "note": "NRAS mutation is a long-established myeloid driver with characterised prognostic effect. No approved NRAS-directed therapy makes it a treatment selector in this group."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute lymphoblastic leukaemia",
        "neuroblastoma",
        "rhabdomyosarcoma",
        "juvenile myelomonocytic leukaemia"
      ],
      "note": "Present across several childhood entities with consistent activating biology. The series are individually small, which holds the confidence at moderate."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:28284557",
        "PMID:34117033",
        "PMID:32699322",
        "PMID:15538400",
        "PMID:2676145"
      ],
      "refuting": [],
      "note": "Codon 12, 13 and 61 substitutions are the canonical NRAS lesions and they recur across melanoma, myeloid disease and childhood leukaemia. A randomised trial read out against them in melanoma, which is as strong as the evidence gets in this corpus."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:34117033"
      ],
      "refuting": [],
      "note": "Non-canonical NRAS substitutions outside codons 12, 13 and 61 have been functionally characterised and are not uniformly inert. Reporting them is defensible but their clinical interpretation is weaker than for the hotspots."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:29386539",
        "PMID:34642436",
        "PMID:40474710"
      ],
      "refuting": [],
      "note": "NRAS amplification is reported mainly as an acquired resistance mechanism to third-generation EGFR inhibitors rather than as an initiating lesion. That makes it worth reporting on a progression sample in particular."
    },
    {
      "event": "germline",
      "groups": [
        "paediatric",
        "haematological",
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:19775298",
        "PMID:31697451",
        "PMID:34215961"
      ],
      "refuting": [],
      "note": "A small literature links germline NRAS variants to juvenile myelomonocytic leukaemia, to embryonal rhabdomyosarcoma on a RASopathy background, and to one melanoma-prone family. The much larger germline literature is Noonan-spectrum developmental phenotype, so the cancer-specific signal is low confidence."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 46 of 106 entries reach the threshold, best 183 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 65 supporting entries",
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
      "detail": "cancerhotspots v2: codon Q61 q=0; codon G60 q=0.000146; codon G13 q=3.6e-58; codon G12 q=3.67e-130; ClinVar pathogenic: 11 locus/loci (p.R68, p.Q61, p.G60, p.A59, ...); CIViC: 25 evidence locus/loci (p.Q179, p.Q61, p.Q61, p.Q61, ...)",
      "url": "https://github.com/sigven/cacao",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cpsr",
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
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
      "id": "PMID:28284557",
      "type": "publication",
      "title": "Binimetinib versus dacarbazine in patients with advanced NRAS-mutant melanoma (NEMO): a multicentre, open-label, randomised, phase 3 trial.",
      "journal": "Lancet Oncol",
      "year": 2017,
      "pmid": "28284557",
      "doi": "10.1016/S1470-2045(17)30180-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28284557/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34117033",
      "type": "publication",
      "title": "Clinical and Functional Characterization of Atypical KRAS/NRAS Mutations in Metastatic Colorectal Cancer.",
      "journal": "Clin Cancer Res",
      "year": 2021,
      "pmid": "34117033",
      "doi": "10.1158/1078-0432.CCR-21-0180",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34117033/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:32699322",
      "type": "publication",
      "title": "Mutational spectrum and prognosis in NRAS-mutated acute myeloid leukemia.",
      "journal": "Sci Rep",
      "year": 2020,
      "pmid": "32699322",
      "doi": "10.1038/s41598-020-69194-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32699322/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:15538400",
      "type": "publication",
      "title": "Mutations in the BRAF and N-ras genes in childhood acute lymphoblastic leukaemia.",
      "journal": "Leukemia",
      "year": 2005,
      "pmid": "15538400",
      "doi": "10.1038/sj.leu.2403589",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15538400/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:2676145",
      "type": "publication",
      "title": "Activated N-ras oncogenes in human neuroblastoma.",
      "journal": "Cancer Res",
      "year": 1989,
      "pmid": "2676145",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2676145/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:29386539",
      "type": "publication",
      "title": "MET or NRAS amplification is an acquired resistance mechanism to the third-generation EGFR inhibitor naquotinib.",
      "journal": "Sci Rep",
      "year": 2018,
      "pmid": "29386539",
      "doi": "10.1038/s41598-018-20326-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29386539/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34642436",
      "type": "publication",
      "title": "Evolution of MET and NRAS gene amplification as acquired resistance mechanisms in EGFR mutant NSCLC.",
      "journal": "NPJ Precis Oncol",
      "year": 2021,
      "pmid": "34642436",
      "doi": "10.1038/s41698-021-00231-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34642436/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:40474710",
      "type": "publication",
      "title": "KRAS/NRAS variants and copy number alterations prognostically stratify patients with sinonasal melanoma.",
      "journal": "Pathologica",
      "year": 2025,
      "pmid": "40474710",
      "doi": "10.32074/1591-951X-1088",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40474710/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:19775298",
      "type": "publication",
      "title": "Germ-line mutation of the NRAS gene may be responsible for the development of juvenile myelomonocytic leukaemia.",
      "journal": "Br J Haematol",
      "year": 2009,
      "pmid": "19775298",
      "doi": "10.1111/j.1365-2141.2009.07894.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19775298/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:31697451",
      "type": "publication",
      "title": "NRAS associated RASopathy and embryonal rhabdomyosarcoma.",
      "journal": "Am J Med Genet A",
      "year": 2020,
      "pmid": "31697451",
      "doi": "10.1002/ajmg.a.61395",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31697451/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34215961",
      "type": "publication",
      "title": "Novel MAPK/AKT-impairing germline NRAS variant identified in a melanoma-prone family.",
      "journal": "Fam Cancer",
      "year": 2022,
      "pmid": "34215961",
      "doi": "10.1007/s10689-021-00267-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34215961/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35587446",
      "type": "publication",
      "title": "War against NRAS-Mutant Melanoma Using Targeted Therapies Remains Challenging.",
      "journal": "Clin Cancer Res",
      "year": 2022,
      "pmid": "35587446",
      "doi": "10.1158/1078-0432.CCR-22-1256",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35587446/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37847561",
      "type": "publication",
      "title": "A gain-of-function p53 mutant synergizes with oncogenic NRAS to promote acute myeloid leukemia in mice.",
      "journal": "J Clin Invest",
      "year": 2023,
      "pmid": "37847561",
      "doi": "10.1172/JCI173116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37847561/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37317963",
      "type": "publication",
      "title": "RAB27B controls palmitoylation-dependent NRAS trafficking and signaling in myeloid leukemia.",
      "journal": "J Clin Invest",
      "year": 2023,
      "pmid": "37317963",
      "doi": "10.1172/JCI165510",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37317963/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:41437825",
      "type": "publication",
      "title": "Isolated KRAS and NRAS mutations in adults with monocytosis and/or cytopenia(s).",
      "journal": "Haematologica",
      "year": 2026,
      "pmid": "41437825",
      "doi": "10.3324/haematol.2025.288906",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41437825/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38653965",
      "type": "publication",
      "title": "Targeting NRAS via miR-1304-5p or farnesyltransferase inhibition confers sensitivity to ALK inhibitors in ALK-mutant neuroblastoma.",
      "journal": "Nat Commun",
      "year": 2024,
      "pmid": "38653965",
      "doi": "10.1038/s41467-024-47771-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38653965/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:22855653",
      "type": "publication",
      "title": "NRAS Mutations in Noonan Syndrome.",
      "journal": "Mol Syndromol",
      "year": 2012,
      "pmid": "22855653",
      "doi": "10.1159/000338467",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22855653/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:28594414",
      "type": "publication",
      "title": "Genotype and phenotype spectrum of NRAS germline variants.",
      "journal": "Eur J Hum Genet",
      "year": 2017,
      "pmid": "28594414",
      "doi": "10.1038/ejhg.2017.65",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28594414/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:1892776",
      "type": "publication",
      "title": "No N-ras mutations in human uveal melanoma: the role of ultraviolet light revisited.",
      "journal": "Br J Cancer",
      "year": 1991,
      "pmid": "1892776",
      "doi": "10.1038/bjc.1991.319",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1892776/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
