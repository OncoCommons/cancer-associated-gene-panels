# CCND2 — evidence as a cancer driver

CCND2 encodes cyclin D2. It reaches the evidence bar through one very clear mechanism — enhancer
hijacking in cyclin D1-negative mantle cell lymphoma — and through a weaker amplification signal in
glioma. Its germline literature points firmly away from cancer: stabilising CCND2 variants cause a
brain overgrowth syndrome, not a tumour predisposition.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent |  | in CancerMine but BELOW the threshold: 22 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 3 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | absent |  | no entry in cacao.grch38.bed (all four entry kinds) |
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

### Adult solid tumours — oncogene by amplification, low confidence

The usable adult solid finding is copy number: CCND2 amplification is an independent adverse prognostic
factor in IDH-mutant lower-grade astrocytoma ([PMID:33560216](https://pubmed.ncbi.nlm.nih.gov/33560216/)). Expression work in lung adenocarcinoma and
squamous carcinoma adds a prognostic association ([PMID:43088534](https://pubmed.ncbi.nlm.nih.gov/43088534/)) but no genomic event. Nothing here
rises to a well-replicated driver claim, so the class is recorded at low confidence.

### Haematological — oncogene by enhancer hijacking

This is where the gene earns its verdict. In cyclin D1-negative mantle cell lymphoma, CCND2 and CCND3
are brought under immunoglobulin light-chain enhancers ([PMID:30538135](https://pubmed.ncbi.nlm.nih.gov/30538135/)); CCND2 rearrangement is the most
frequent genetic event in that subset ([PMID:23255553](https://pubmed.ncbi.nlm.nih.gov/23255553/)), and translocations targeting CCND2 were already
documented in t(11;14)-negative cases ([PMID:18391076](https://pubmed.ncbi.nlm.nih.gov/18391076/)). Point mutations are a weaker and contested
strand: frequent in adult mantle cell lymphoma ([PMID:27843138](https://pubmed.ncbi.nlm.nih.gov/27843138/)) and reported in atypical chronic myeloid
leukaemia ([PMID:37435984](https://pubmed.ncbi.nlm.nih.gov/37435984/)), but infrequent in BCR-ABL1-negative myeloproliferative neoplasms ([PMID:32414847](https://pubmed.ncbi.nlm.nih.gov/32414847/)).

### Paediatric — reviewed, nothing reportable

Reviewed and empty. A medulloblastoma variant survey lists CCND2 among many genes without nominating it
([PMID:26290144](https://pubmed.ncbi.nlm.nih.gov/26290144/)), and a childhood leukaemia association rests on a common polymorphism rather than a
somatic event ([PMID:24743557](https://pubmed.ncbi.nlm.nih.gov/24743557/)). Neither supports a paediatric driver class.

## Events

### disruption — supporting (high)

Groups: haematological

**Supporting**

- CCND2 and CCND3 hijack immunoglobulin light-chain enhancers in cyclin D1-negative mantle cell lymphoma. ([PMID:30538135](https://pubmed.ncbi.nlm.nih.gov/30538135/))
- CCND2 rearrangement is the most frequent genetic event in that subset. ([PMID:23255553](https://pubmed.ncbi.nlm.nih.gov/23255553/))
- Translocations targeting CCND2 occur in t(11;14)-negative mantle cell lymphoma. ([PMID:18391076](https://pubmed.ncbi.nlm.nih.gov/18391076/))

**Refuting**

- None found. Searched CCND2 against passenger, artefact and reappraisal; nothing contests the rearrangement as the driving lesion.

### amplification — supporting (low)

Groups: adult_solid

**Supporting**

- CCND2 amplification is an independent adverse prognostic factor in IDH-mutant lower-grade astrocytoma. ([PMID:33560216](https://pubmed.ncbi.nlm.nih.gov/33560216/))

**Refuting**

- None found. Searched CCND2 against amplification in other entities; no contradicting cohort located.

### missense — mixed (low)

Groups: haematological

**Supporting**

- CCND1 and CCND2 mutations are frequent in adult mantle cell lymphoma. ([PMID:27843138](https://pubmed.ncbi.nlm.nih.gov/27843138/))
- CCND2 mutations in atypical chronic myeloid leukaemia. ([PMID:37435984](https://pubmed.ncbi.nlm.nih.gov/37435984/))

**Refuting**

- CCND2 mutations are infrequent in BCR-ABL1-negative myeloproliferative neoplasms. ([PMID:32414847](https://pubmed.ncbi.nlm.nih.gov/32414847/))

### germline — refuting (moderate)

Groups: paediatric, adult_solid

**Supporting**

- none

**Refuting**

- De novo CCND2 mutations stabilise cyclin D2 and cause megalencephaly-polymicrogyria-polydactyly-hydrocephalus syndrome. ([PMID:24705253](https://pubmed.ncbi.nlm.nih.gov/24705253/))
- Further MPPH syndrome case attributed to CCND2. ([PMID:31957131](https://pubmed.ncbi.nlm.nih.gov/31957131/))

### expression — supporting (low)

Groups: adult_solid

**Supporting**

- CCND2 expression carries prognostic value in lung adenocarcinoma and squamous carcinoma. ([PMID:43088534](https://pubmed.ncbi.nlm.nih.gov/43088534/))

**Refuting**

- None found. Searched CCND2 against downregulation and tumour suppressor; no consistent opposing expression claim located.

## Aliases searched

| Symbol | Returned |
| --- | --- |
| CCND2 | Primary symbol; all usable evidence came from here. |
| KIAK0002 | Legacy clone name. No cancer literature returned. |
| MPPH3 | Returns the germline overgrowth syndrome only; used as counter-evidence for the germline event. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | CCND2 and CCND3 hijack immunoglobulin light-chain enhancers in cyclin D1(-) mantle cell lymphoma. *Blood* | 2019 | [PMID:30538135](https://pubmed.ncbi.nlm.nih.gov/30538135/) · [doi](https://doi.org/10.1182/blood-2018-07-862151) |
| 2 | CCND2 rearrangements are the most frequent genetic events in cyclin D1(-) mantle cell lymphoma. *Blood* | 2013 | [PMID:23255553](https://pubmed.ncbi.nlm.nih.gov/23255553/) · [doi](https://doi.org/10.1182/blood-2012-08-452284) |
| 3 | Translocations targeting CCND2, CCND3, and MYCN do occur in t(11;14)-negative mantle cell lymphomas. *Blood* | 2008 | [PMID:18391076](https://pubmed.ncbi.nlm.nih.gov/18391076/) · [doi](https://doi.org/10.1182/blood-2007-10-118794) |
| 4 | CCND2 amplification is an independent adverse prognostic factor in IDH-mutant lower-grade astrocytoma. *Clin Neuropathol* | 2021 | [PMID:33560216](https://pubmed.ncbi.nlm.nih.gov/33560216/) · [doi](https://doi.org/10.5414/NP301354) |
| 5 | Mutations in the CCND1 and CCND2 genes are frequent events in adult patients with t(8;21)(q22;q22) acute myeloid leukemia. *Leukemia* | 2017 | [PMID:27843138](https://pubmed.ncbi.nlm.nih.gov/27843138/) · [doi](https://doi.org/10.1038/leu.2016.332) |
| 6 | CCND2 mutations in atypical chronic myeloid leukemia: a report of two cases. *Leuk Lymphoma* | 2023 | [PMID:37435984](https://pubmed.ncbi.nlm.nih.gov/37435984/) · [doi](https://doi.org/10.1080/10428194.2023.2232495) |
| 7 | CCND2 mutations are infrequent events in BCR-ABL1 negative myeloproliferative neoplasm patients. *Haematologica* | 2021 | [PMID:32414847](https://pubmed.ncbi.nlm.nih.gov/32414847/) · [doi](https://doi.org/10.3324/haematol.2020.252643) |
| 8 | De novo CCND2 mutations leading to stabilization of cyclin D2 cause megalencephaly-polymicrogyria-polydactyly-hydrocephalus syndrome. *Nat Genet* | 2014 | [PMID:24705253](https://pubmed.ncbi.nlm.nih.gov/24705253/) · [doi](https://doi.org/10.1038/ng.2948) |
| 9 | MPPH syndrome with aortic coarctation and macrosomia due to CCND2 mutations. *Pediatr Int* | 2020 | [PMID:31957131](https://pubmed.ncbi.nlm.nih.gov/31957131/) · [doi](https://doi.org/10.1111/ped.14068) |
| 10 | CCND2 Expression in Lung Adenocarcinoma and Lung Squamous Cell Carcinoma: Prognostic and Transcriptomic Associations in TCGA and GEO Cohorts. *Curr Issues Mol Biol* | 2026 | [PMID:43088534](https://pubmed.ncbi.nlm.nih.gov/43088534/) · [doi](https://doi.org/10.3390/cimb48111230) |
| 11 | CCND2, CTNNB1, DDX3X, GLI2, SMARCA4, MYC, MYCN, PTCH1, TP53, and MLL2 gene variants and risk of childhood medulloblastoma. *J Neurooncol* | 2015 | [PMID:26290144](https://pubmed.ncbi.nlm.nih.gov/26290144/) · [doi](https://doi.org/10.1007/s11060-015-1891-1) |
| 12 | Association between the polymorphism rs3217927 of CCND2 and the risk of childhood acute lymphoblastic leukemia in a Chinese population. *PLoS One* | 2014 | [PMID:24743557](https://pubmed.ncbi.nlm.nih.gov/24743557/) · [doi](https://doi.org/10.1371/journal.pone.0095059) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CCND2",
  "hgnc_id": "HGNC:1583",
  "aliases": [
    "KIAK0002",
    "MPPH3"
  ],
  "aliases_source": "NCBI Gene GeneID:894, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "CCND2 is an established cancer gene whose best-evidenced lesion is structural: translocation of immunoglobulin light-chain enhancers to CCND2 drives the cyclin D1-negative subset of mantle cell lymphoma. Amplification is an independent adverse prognostic event in IDH-mutant glioma, and recurrent point mutations are reported in mantle cell lymphoma but were not confirmed in BCR-ABL1-negative myeloproliferative neoplasms. Germline CCND2 variants cause megalencephaly-polymicrogyria-polydactyly-hydrocephalus syndrome rather than cancer predisposition.",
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
        "IDH-mutant astrocytoma",
        "lung adenocarcinoma"
      ],
      "note": "Carried by a single amplification cohort in IDH-mutant glioma plus an expression association in lung carcinoma. Credible as an oncogene but thinly evidenced here."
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
        "cyclin D1-negative mantle cell lymphoma",
        "atypical chronic myeloid leukaemia"
      ],
      "note": "Enhancer hijacking of CCND2 defines the cyclin D1-negative mantle cell lymphoma subset and is replicated across three independent reports. Point mutations are a weaker, contested strand."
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
      "note": "Reviewed and empty. The paediatric hits are a gene-list survey in medulloblastoma and a germline polymorphism association, neither of which nominates CCND2 as a driver."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "haematological"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:30538135",
        "PMID:23255553",
        "PMID:18391076"
      ],
      "refuting": [],
      "note": "Enhancer hijacking is the defining CCND2 lesion and the best-evidenced claim in this file. It is a structural rearrangement, so only a fusion or breakpoint call can see it."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:33560216"
      ],
      "refuting": [],
      "note": "A single-entity prognostic result. It is credible but unreplicated in the material located here."
    },
    {
      "event": "missense",
      "groups": [
        "haematological"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:27843138",
        "PMID:37435984"
      ],
      "refuting": [
        "PMID:32414847"
      ],
      "note": "Reports of recurrent CCND2 point mutation in mantle cell lymphoma and in atypical chronic myeloid leukaemia are offset by a study finding them infrequent in BCR-ABL1-negative myeloproliferative neoplasms. The direction is genuinely unsettled."
    },
    {
      "event": "germline",
      "groups": [
        "paediatric",
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:24705253",
        "PMID:31957131"
      ],
      "note": "The germline CCND2 phenotype is a developmental overgrowth syndrome, not a cancer predisposition. Variants stabilise cyclin D2 and cause megalencephaly-polymicrogyria-polydactyly-hydrocephalus."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:43088534"
      ],
      "refuting": [],
      "note": "A prognostic expression association in lung adenocarcinoma and squamous carcinoma. It supports biological relevance but is not a genomic driver event."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 22 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 3 supporting entries",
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
      "id": "PMID:30538135",
      "type": "publication",
      "title": "CCND2 and CCND3 hijack immunoglobulin light-chain enhancers in cyclin D1(-) mantle cell lymphoma.",
      "journal": "Blood",
      "year": 2019,
      "pmid": "30538135",
      "doi": "10.1182/blood-2018-07-862151",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30538135/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:23255553",
      "type": "publication",
      "title": "CCND2 rearrangements are the most frequent genetic events in cyclin D1(-) mantle cell lymphoma.",
      "journal": "Blood",
      "year": 2013,
      "pmid": "23255553",
      "doi": "10.1182/blood-2012-08-452284",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23255553/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:18391076",
      "type": "publication",
      "title": "Translocations targeting CCND2, CCND3, and MYCN do occur in t(11;14)-negative mantle cell lymphomas.",
      "journal": "Blood",
      "year": 2008,
      "pmid": "18391076",
      "doi": "10.1182/blood-2007-10-118794",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18391076/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:33560216",
      "type": "publication",
      "title": "CCND2 amplification is an independent adverse prognostic factor in IDH-mutant lower-grade astrocytoma.",
      "journal": "Clin Neuropathol",
      "year": 2021,
      "pmid": "33560216",
      "doi": "10.5414/NP301354",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33560216/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:27843138",
      "type": "publication",
      "title": "Mutations in the CCND1 and CCND2 genes are frequent events in adult patients with t(8;21)(q22;q22) acute myeloid leukemia.",
      "journal": "Leukemia",
      "year": 2017,
      "pmid": "27843138",
      "doi": "10.1038/leu.2016.332",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27843138/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37435984",
      "type": "publication",
      "title": "CCND2 mutations in atypical chronic myeloid leukemia: a report of two cases.",
      "journal": "Leuk Lymphoma",
      "year": 2023,
      "pmid": "37435984",
      "doi": "10.1080/10428194.2023.2232495",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37435984/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:32414847",
      "type": "publication",
      "title": "CCND2 mutations are infrequent events in BCR-ABL1 negative myeloproliferative neoplasm patients.",
      "journal": "Haematologica",
      "year": 2021,
      "pmid": "32414847",
      "doi": "10.3324/haematol.2020.252643",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32414847/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:24705253",
      "type": "publication",
      "title": "De novo CCND2 mutations leading to stabilization of cyclin D2 cause megalencephaly-polymicrogyria-polydactyly-hydrocephalus syndrome.",
      "journal": "Nat Genet",
      "year": 2014,
      "pmid": "24705253",
      "doi": "10.1038/ng.2948",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24705253/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:31957131",
      "type": "publication",
      "title": "MPPH syndrome with aortic coarctation and macrosomia due to CCND2 mutations.",
      "journal": "Pediatr Int",
      "year": 2020,
      "pmid": "31957131",
      "doi": "10.1111/ped.14068",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31957131/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:43088534",
      "type": "publication",
      "title": "CCND2 Expression in Lung Adenocarcinoma and Lung Squamous Cell Carcinoma: Prognostic and Transcriptomic Associations in TCGA and GEO Cohorts.",
      "journal": "Curr Issues Mol Biol",
      "year": 2026,
      "pmid": "43088534",
      "doi": "10.3390/cimb48111230",
      "url": "https://pubmed.ncbi.nlm.nih.gov/43088534/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:26290144",
      "type": "publication",
      "title": "CCND2, CTNNB1, DDX3X, GLI2, SMARCA4, MYC, MYCN, PTCH1, TP53, and MLL2 gene variants and risk of childhood medulloblastoma.",
      "journal": "J Neurooncol",
      "year": 2015,
      "pmid": "26290144",
      "doi": "10.1007/s11060-015-1891-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26290144/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:24743557",
      "type": "publication",
      "title": "Association between the polymorphism rs3217927 of CCND2 and the risk of childhood acute lymphoblastic leukemia in a Chinese population.",
      "journal": "PLoS One",
      "year": 2014,
      "pmid": "24743557",
      "doi": "10.1371/journal.pone.0095059",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24743557/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
