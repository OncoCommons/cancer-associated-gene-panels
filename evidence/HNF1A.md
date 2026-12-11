# HNF1A — evidence as a cancer driver

HNF1A is a hepatocyte and pancreatic transcription factor whose cancer role is tumour-suppressive and
tissue-restricted. The curation difficulty is that the overwhelming majority of its literature is about
diabetes, not cancer: germline HNF1A variants cause MODY3, and searches on the gene or any of its aliases
return diabetes genetics by default. The cancer signal has to be pulled out of that, and it sits in two
places — pancreatic ductal adenocarcinoma and HNF1A-inactivated hepatocellular adenoma.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 3 of 13 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 3 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | listed |  | cancerhotspots v2: codon I27 q=0.0328; codon R114 q=0.0496; codon G288 q=0.00101; codon G338 q=0.0515 (+1 more); ClinVar pathogenic: 79 locus/loci (p.Q7, p.A15, p.E18, p.S19, ...) |
| CPSR | listed |  | listed, no role assigned |
| CGC tier 2 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked |  | no public per-gene list under a stable URL |
| Familial Cancer | unchecked |  | no public per-gene list under a stable URL |
| OncoKB annotated | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed |  | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed |  | on the panel's gene list (via OncoKB list) |
| Peter Mac (pmcc_fcc list) | absent |  | not in the membership table |
| Illumina TSO500 | listed |  | listed, no role assigned |
| Tempus xT | unchecked |  | no public per-gene list under a stable URL |
| FoundationOne CDx | listed |  | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed |  | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — tumour suppressor in liver and pancreas

Two tissues carry the claim. In the liver, somatic biallelic HNF1A inactivation defines a recognised
hepatocellular adenoma subtype whose somatic mutation spectrum differs from the MODY spectrum
([PMID:20393147](https://pubmed.ncbi.nlm.nih.gov/20393147/)); these lesions are diagnosed on inactivation status ([PMID:40902854](https://pubmed.ncbi.nlm.nih.gov/40902854/)) and can
transform to hepatocellular carcinoma ([PMID:33250700](https://pubmed.ncbi.nlm.nih.gov/33250700/)). In the pancreas, transcriptome analysis supports
a tumour-suppressor function ([PMID:25233928](https://pubmed.ncbi.nlm.nih.gov/25233928/)), a second study reaches the same conclusion
([PMID:25793983](https://pubmed.ncbi.nlm.nih.gov/25793983/)), and concurrent inactivating mutations with expression loss have been described
alongside other suppressors ([PMID:36566600](https://pubmed.ncbi.nlm.nih.gov/36566600/)). A countervailing strand reports HNF1A promoting pancreatic
cancer growth and apoptosis resistance ([PMID:32072180](https://pubmed.ncbi.nlm.nih.gov/32072180/)), and HNF1A is a BRD4 target determining BET
inhibitor response ([PMID:43052322](https://pubmed.ncbi.nlm.nih.gov/43052322/)), so the directionality in pancreas is not entirely settled.

### Haematological — reviewed, nothing reportable

Reviewed and empty. No haematological series nominating somatic or germline HNF1A alteration was located;
the alias searches returned diabetes genetics and hepatology throughout.

### Paediatric — reviewed, diabetes only

Reviewed, and what exists is diabetes rather than cancer. Paediatric HNF1A literature characterises MODY
variants functionally ([PMID:37798422](https://pubmed.ncbi.nlm.nih.gov/37798422/)) and reports childhood-onset diabetes presentations. No paediatric
tumour series nominates HNF1A, so no class is set.

## Events

### truncating — supporting (moderate)

Groups: adult_solid

**Supporting**

- The somatic HNF1A mutation spectrum in hepatocellular adenoma differs from the MODY spectrum. ([PMID:20393147](https://pubmed.ncbi.nlm.nih.gov/20393147/))
- HNF1A-inactivated hepatocellular adenomas as a diagnostic category. ([PMID:40902854](https://pubmed.ncbi.nlm.nih.gov/40902854/))
- Malignant transformation of an HNF1A-inactivated adenoma to hepatocellular carcinoma. ([PMID:33250700](https://pubmed.ncbi.nlm.nih.gov/33250700/))
- Transcriptome analysis supports a tumour-suppressor function in pancreatic cancer. ([PMID:25233928](https://pubmed.ncbi.nlm.nih.gov/25233928/))
- HNF1A as a possible tumour suppressor in pancreatic cancer. ([PMID:25793983](https://pubmed.ncbi.nlm.nih.gov/25793983/))

**Refuting**

- None found. Searched HNF1A against oncogene and tumour promoting; one pancreatic study argues the opposite direction and is recorded under expression.

### missense — untested (none)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- None found. Searched HNF1A, HNF1 and TCF1 against hotspot and recurrent missense in tumours; the hits were MODY variant studies.

### germline — mixed (moderate)

Groups: adult_solid

**Supporting**

- Double heterozygous germline HNF1A mutations in a patient with liver adenomatosis. ([PMID:22517943](https://pubmed.ncbi.nlm.nih.gov/22517943/))
- Hepatocellular adenoma diagnosed in men before the onset of diabetes in HNF1A-MODY. ([PMID:31483937](https://pubmed.ncbi.nlm.nih.gov/31483937/))

**Refuting**

- MODY-associated HNF1A variants show reduced penetrance in clinically unselected populations. ([PMID:36257325](https://pubmed.ncbi.nlm.nih.gov/36257325/))
- The genetics and clinical picture of HNF1A-MODY is a diabetes phenotype. ([PMID:31517624](https://pubmed.ncbi.nlm.nih.gov/31517624/))

### expression — mixed (low)

Groups: adult_solid

**Supporting**

- KRT81 and HNF1A expression used for subtyping pancreatic ductal adenocarcinoma. ([PMID:38750616](https://pubmed.ncbi.nlm.nih.gov/38750616/))

**Refuting**

- HNF1A promotes pancreatic cancer growth and apoptosis resistance. ([PMID:32072180](https://pubmed.ncbi.nlm.nih.gov/32072180/))

## Aliases searched

| Symbol | Returned |
| --- | --- |
| HNF1A | Primary symbol; nearly all cancer evidence came from here, mixed with a much larger diabetes literature. |
| MODY3 | Returns diabetes genetics almost exclusively. Used only as germline counter-evidence. |
| TCF1 | Ambiguous and discarded for cancer claims. Collides with the T-cell factor 1 transcription factor encoded by TCF7, which has its own leukaemia literature. |
| HNF1 / HNF-1-alpha / HNF-1A / LFB1 | Older nomenclature. Returns a mixture of HNF1A and HNF1B papers, so hits were checked individually. |
| IDDM20 | Diabetes locus name; no cancer literature. |
| HNF1B hits | Excluded. Several searches returned HNF1B, a different gene with its own renal and ovarian cancer literature, and these were not cited. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Spectrum of HNF1A somatic mutations in hepatocellular adenoma differs from that in patients with MODY3 and suggests genotoxic damage. *Diabetes* | 2010 | [PMID:20393147](https://pubmed.ncbi.nlm.nih.gov/20393147/) · [doi](https://doi.org/10.2337/db09-1819) |
| 2 | HNF1A-inactived Hepatocellular Adenomas in Fibropolycystic Kidney and Liver Disease Are Associated With Germline HNF1B Variant. *Mod Pathol* | 2025 | [PMID:40902854](https://pubmed.ncbi.nlm.nih.gov/40902854/) · [doi](https://doi.org/10.1016/j.modpat.2025.100880) |
| 3 | Malignant Transformation of an HNF1a-Inactivated Hepatocellular Adenoma to Hepatocellular Carcinoma. *Case Rep Gastroenterol* | 2020 | [PMID:33250700](https://pubmed.ncbi.nlm.nih.gov/33250700/) · [doi](https://doi.org/10.1159/000510215) |
| 4 | Transcriptome analysis of pancreatic cancer reveals a tumor suppressor function for HNF1A. *Carcinogenesis* | 2014 | [PMID:25233928](https://pubmed.ncbi.nlm.nih.gov/25233928/) · [doi](https://doi.org/10.1093/carcin/bgu193) |
| 5 | Hepatocyte nuclear factor 1A (HNF1A) as a possible tumor suppressor in pancreatic cancer. *PLoS One* | 2015 | [PMID:25793983](https://pubmed.ncbi.nlm.nih.gov/25793983/) · [doi](https://doi.org/10.1371/journal.pone.0121082) |
| 6 | Double heterozygous germline HNF1A mutations in a patient with liver adenomatosis. *Diabetes Care* | 2012 | [PMID:22517943](https://pubmed.ncbi.nlm.nih.gov/22517943/) · [doi](https://doi.org/10.2337/dc12-0030) |
| 7 | Diagnosis of hepatocellular adenoma in men before onset of diabetes in HNF1A-MODY: Watch out for winkers. *Liver Int* | 2019 | [PMID:31483937](https://pubmed.ncbi.nlm.nih.gov/31483937/) · [doi](https://doi.org/10.1111/liv.14235) |
| 8 | Reduced penetrance of MODY-associated HNF1A/HNF4A variants but not GCK variants in clinically unselected cohorts. *Am J Hum Genet* | 2022 | [PMID:36257325](https://pubmed.ncbi.nlm.nih.gov/36257325/) · [doi](https://doi.org/10.1016/j.ajhg.2022.09.014) |
| 9 | Novel insights into genetics and clinics of the HNF1A-MODY. *Endocr Regul* | 2019 | [PMID:31517624](https://pubmed.ncbi.nlm.nih.gov/31517624/) · [doi](https://doi.org/10.2478/enr-2019-0013) |
| 10 | KRT81 and HNF1A expression in pancreatic ductal adenocarcinoma: investigation of predictive and prognostic value of immunohistochemistry-based subtyping. *J Pathol Clin Res* | 2024 | [PMID:38750616](https://pubmed.ncbi.nlm.nih.gov/38750616/) · [doi](https://doi.org/10.1002/2056-4538.12377) |
| 11 | HNF-1a promotes pancreatic cancer growth and apoptosis resistance via its target gene PKLR. *Acta Biochim Biophys Sin (Shanghai)* | 2020 | [PMID:32072180](https://pubmed.ncbi.nlm.nih.gov/32072180/) · [doi](https://doi.org/10.1093/abbs/gmz169) |
| 12 | Concurrent inactivating mutations and expression losses of RGS2, HNF1A, and CAPN12 candidate tumor suppressor genes in colon cancers. *Pathol Res Pract* | 2023 | [PMID:36566600](https://pubmed.ncbi.nlm.nih.gov/36566600/) · [doi](https://doi.org/10.1016/j.prp.2022.154288) |
| 13 | HNF1A is a novel BRD4 target and critical for BET-inhibitor response in pancreatic ductal adenocarcinoma. *Commun Biol* | 2026 | [PMID:43052322](https://pubmed.ncbi.nlm.nih.gov/43052322/) · [doi](https://doi.org/10.1038/s42003-026-10685-z) |
| 14 | Characterisation of HNF1A variants in paediatric diabetes in Norway using functional and clinical investigations to unmask phenotype and monogenic diabetes. *Diabetologia* | 2023 | [PMID:37798422](https://pubmed.ncbi.nlm.nih.gov/37798422/) · [doi](https://doi.org/10.1007/s00125-023-06012-4) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "HNF1A",
  "hgnc_id": "HGNC:11621",
  "aliases": [
    "HNF-1-alpha",
    "HNF-1A",
    "HNF1",
    "HNF1alpha",
    "IDDM20",
    "LFB1",
    "MODY3",
    "TCF-1",
    "TCF1"
  ],
  "aliases_source": "NCBI Gene GeneID:6927, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "HNF1A is an established cancer gene acting as a tissue-restricted tumour suppressor. Biallelic inactivation defines the HNF1A-inactivated subtype of hepatocellular adenoma, which can transform to hepatocellular carcinoma, and loss-of-function has a supported tumour-suppressor role in pancreatic ductal adenocarcinoma. Germline evidence is mixed: carriers of MODY3 variants develop liver adenomatosis, but the dominant germline phenotype is diabetes with no general cancer excess.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "hepatocellular adenoma",
        "hepatocellular carcinoma",
        "pancreatic ductal adenocarcinoma"
      ],
      "note": "Biallelic inactivation defines a hepatocellular adenoma subtype with malignant potential and supports a pancreatic tumour-suppressor role. One pancreatic study reports the opposite direction, so the confidence is held at moderate."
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
      "note": "Reviewed and empty. Alias searches returned diabetes genetics and hepatology only."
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
      "note": "Reviewed and empty of cancer evidence. The paediatric HNF1A literature is about childhood-onset diabetes."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:20393147",
        "PMID:40902854",
        "PMID:33250700",
        "PMID:25233928",
        "PMID:25793983"
      ],
      "refuting": [],
      "note": "Biallelic inactivation defines the HNF1A-inactivated hepatocellular adenoma subtype and underpins the pancreatic tumour-suppressor claim. The somatic spectrum is distinct from the germline MODY spectrum, which matters when interpreting a variant."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "none",
      "supporting": [],
      "refuting": [],
      "note": "No cancer cohort was located that separates recurrent somatic HNF1A missense alleles from the very large MODY variant literature. Missense interpretation here is dominated by diabetes classification work."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22517943",
        "PMID:31483937"
      ],
      "refuting": [
        "PMID:36257325",
        "PMID:31517624"
      ],
      "note": "Germline HNF1A carriers develop liver adenomatosis, which is a real tumour phenotype with malignant potential. Against a general predisposition class, the dominant germline phenotype is MODY3 with reduced penetrance and no broad cancer excess."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:38750616"
      ],
      "refuting": [
        "PMID:32072180"
      ],
      "note": "Expression work in pancreatic ductal adenocarcinoma points both ways: HNF1A is used as a subtype marker, but one study reports it promoting growth and apoptosis resistance. The tumour-suppressor direction should not be assumed from expression alone."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 3 of 13 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 3 supporting entries",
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
      "detail": "cancerhotspots v2: codon I27 q=0.0328; codon R114 q=0.0496; codon G288 q=0.00101; codon G338 q=0.0515 (+1 more); ClinVar pathogenic: 79 locus/loci (p.Q7, p.A15, p.E18, p.S19, ...)",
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
      "role": "TSG",
      "detail": "Gene Type: TSG",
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
      "id": "PMID:20393147",
      "type": "publication",
      "title": "Spectrum of HNF1A somatic mutations in hepatocellular adenoma differs from that in patients with MODY3 and suggests genotoxic damage.",
      "journal": "Diabetes",
      "year": 2010,
      "pmid": "20393147",
      "doi": "10.2337/db09-1819",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20393147/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:40902854",
      "type": "publication",
      "title": "HNF1A-inactived Hepatocellular Adenomas in Fibropolycystic Kidney and Liver Disease Are Associated With Germline HNF1B Variant.",
      "journal": "Mod Pathol",
      "year": 2025,
      "pmid": "40902854",
      "doi": "10.1016/j.modpat.2025.100880",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40902854/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:33250700",
      "type": "publication",
      "title": "Malignant Transformation of an HNF1a-Inactivated Hepatocellular Adenoma to Hepatocellular Carcinoma.",
      "journal": "Case Rep Gastroenterol",
      "year": 2020,
      "pmid": "33250700",
      "doi": "10.1159/000510215",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33250700/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:25233928",
      "type": "publication",
      "title": "Transcriptome analysis of pancreatic cancer reveals a tumor suppressor function for HNF1A.",
      "journal": "Carcinogenesis",
      "year": 2014,
      "pmid": "25233928",
      "doi": "10.1093/carcin/bgu193",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25233928/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:25793983",
      "type": "publication",
      "title": "Hepatocyte nuclear factor 1A (HNF1A) as a possible tumor suppressor in pancreatic cancer.",
      "journal": "PLoS One",
      "year": 2015,
      "pmid": "25793983",
      "doi": "10.1371/journal.pone.0121082",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25793983/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:22517943",
      "type": "publication",
      "title": "Double heterozygous germline HNF1A mutations in a patient with liver adenomatosis.",
      "journal": "Diabetes Care",
      "year": 2012,
      "pmid": "22517943",
      "doi": "10.2337/dc12-0030",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22517943/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:31483937",
      "type": "publication",
      "title": "Diagnosis of hepatocellular adenoma in men before onset of diabetes in HNF1A-MODY: Watch out for winkers.",
      "journal": "Liver Int",
      "year": 2019,
      "pmid": "31483937",
      "doi": "10.1111/liv.14235",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31483937/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:36257325",
      "type": "publication",
      "title": "Reduced penetrance of MODY-associated HNF1A/HNF4A variants but not GCK variants in clinically unselected cohorts.",
      "journal": "Am J Hum Genet",
      "year": 2022,
      "pmid": "36257325",
      "doi": "10.1016/j.ajhg.2022.09.014",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36257325/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:31517624",
      "type": "publication",
      "title": "Novel insights into genetics and clinics of the HNF1A-MODY.",
      "journal": "Endocr Regul",
      "year": 2019,
      "pmid": "31517624",
      "doi": "10.2478/enr-2019-0013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31517624/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38750616",
      "type": "publication",
      "title": "KRT81 and HNF1A expression in pancreatic ductal adenocarcinoma: investigation of predictive and prognostic value of immunohistochemistry-based subtyping.",
      "journal": "J Pathol Clin Res",
      "year": 2024,
      "pmid": "38750616",
      "doi": "10.1002/2056-4538.12377",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38750616/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:32072180",
      "type": "publication",
      "title": "HNF-1a promotes pancreatic cancer growth and apoptosis resistance via its target gene PKLR.",
      "journal": "Acta Biochim Biophys Sin (Shanghai)",
      "year": 2020,
      "pmid": "32072180",
      "doi": "10.1093/abbs/gmz169",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32072180/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:36566600",
      "type": "publication",
      "title": "Concurrent inactivating mutations and expression losses of RGS2, HNF1A, and CAPN12 candidate tumor suppressor genes in colon cancers.",
      "journal": "Pathol Res Pract",
      "year": 2023,
      "pmid": "36566600",
      "doi": "10.1016/j.prp.2022.154288",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36566600/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:43052322",
      "type": "publication",
      "title": "HNF1A is a novel BRD4 target and critical for BET-inhibitor response in pancreatic ductal adenocarcinoma.",
      "journal": "Commun Biol",
      "year": 2026,
      "pmid": "43052322",
      "doi": "10.1038/s42003-026-10685-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/43052322/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37798422",
      "type": "publication",
      "title": "Characterisation of HNF1A variants in paediatric diabetes in Norway using functional and clinical investigations to unmask phenotype and monogenic diabetes.",
      "journal": "Diabetologia",
      "year": 2023,
      "pmid": "37798422",
      "doi": "10.1007/s00125-023-06012-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37798422/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
