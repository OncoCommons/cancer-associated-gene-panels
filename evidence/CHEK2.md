# CHEK2 — evidence as a cancer driver

CHEK2 is a checkpoint kinase and a textbook moderate-penetrance cancer predisposition gene. The germline
evidence is large, quantitative and clinically actionable; the somatic evidence is much thinner. The main
curation trap is the gap between the two: a CHEK2 variant found in a tumour is usually a germline carrier
state showing through, not a somatic driver, and the therapeutic inference people draw from it has been
challenged directly.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent |  | in CancerMine but BELOW the threshold: 10 entries, best 4 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 9 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | listed |  | cancerhotspots v2: codon R346 q=0.00107; ClinVar pathogenic: 314 locus/loci (p.K563fs, p.R562, p.S559fs, p.S559fs, ...) |
| CPSR | listed |  | listed, no role assigned |
| CGC tier 2 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked |  | no public per-gene list under a stable URL |
| Familial Cancer | unchecked |  | no public per-gene list under a stable URL |
| OncoKB annotated | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed |  | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed |  | on the panel's gene list (via OncoKB list) |
| Peter Mac (pmcc_fcc list) | listed |  | listed, no role assigned (on the germline panel's source list) |
| Illumina TSO500 | listed |  | listed, no role assigned |
| Tempus xT | unchecked |  | no public per-gene list under a stable URL |
| FoundationOne CDx | listed |  | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed |  | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — tumour suppressor and germline predisposition gene

The germline case is the strongest part of the file. A systematic review and meta-analysis quantifies the
CHEK2 c.1100delC breast cancer association ([PMID:29909568](https://pubmed.ncbi.nlm.nih.gov/29909568/)), a large study puts numbers on contralateral
breast cancer risk for carriers ([PMID:36623243](https://pubmed.ncbi.nlm.nih.gov/36623243/)), and management guidance treats carriers as a defined
clinical group ([PMID:37490054](https://pubmed.ncbi.nlm.nih.gov/37490054/)). Homozygosity carries a higher risk again ([PMID:23652375](https://pubmed.ncbi.nlm.nih.gov/23652375/)), and modifiers
of carrier risk have been mapped ([PMID:27711073](https://pubmed.ncbi.nlm.nih.gov/27711073/)). Functional work now discriminates damaging from benign
missense alleles ([PMID:37449874](https://pubmed.ncbi.nlm.nih.gov/37449874/)) ([PMID:34903604](https://pubmed.ncbi.nlm.nih.gov/34903604/)), which is what makes variant-level reporting
tractable. Against the therapeutic reading, one analysis argues directly against using germline CHEK2
mutation as a PARP inhibitor sensitivity marker ([PMID:38950525](https://pubmed.ncbi.nlm.nih.gov/38950525/)).

### Haematological — germline predisposition, moderate evidence

Germline again, and reasonably recent. Deleterious germline CHEK2 variants predispose to haematopoietic
malignancies ([PMID:40335619](https://pubmed.ncbi.nlm.nih.gov/40335619/)), with a specific acute myeloid leukaemia risk estimate ([PMID:41432521](https://pubmed.ncbi.nlm.nih.gov/41432521/))
and an older chronic lymphocytic leukaemia association ([PMID:17169815](https://pubmed.ncbi.nlm.nih.gov/17169815/)). No recurrent somatic CHEK2
lesion is nominated in these series.

### Paediatric — germline predisposition, low confidence

Two single-institution series carry this group: CHEK2 alterations in paediatric malignancy broadly
([PMID:36980535](https://pubmed.ncbi.nlm.nih.gov/36980535/)) and CHEK2 mutations in paediatric brain tumours ([PMID:37207118](https://pubmed.ncbi.nlm.nih.gov/37207118/)). Both are small and
largely germline in character, so the class is germline at low confidence.

## Events

### truncating — supporting (high)

Groups: adult_solid, haematological

**Supporting**

- Meta-analysis of the CHEK2 c.1100delC breast cancer association. ([PMID:29909568](https://pubmed.ncbi.nlm.nih.gov/29909568/))
- Contralateral breast cancer risk in carriers of germline pathogenic variants. ([PMID:36623243](https://pubmed.ncbi.nlm.nih.gov/36623243/))
- c.1100delC homozygosity and breast and lung cancer risk in the Netherlands. ([PMID:23652375](https://pubmed.ncbi.nlm.nih.gov/23652375/))
- A germline deletion truncating the kinase domain in a breast cancer family. ([PMID:19768534](https://pubmed.ncbi.nlm.nih.gov/19768534/))
- Deleterious germline variants predispose to haematopoietic malignancies. ([PMID:40335619](https://pubmed.ncbi.nlm.nih.gov/40335619/))

**Refuting**

- None found. Searched CHEK2 and CHK2 against not associated, no evidence and negative study; the contrary literature concerns therapy prediction, not the risk association.

### missense — supporting (moderate)

Groups: adult_solid

**Supporting**

- The ENIGMA CHEK2gether project identifies functionally impaired variants. ([PMID:37449874](https://pubmed.ncbi.nlm.nih.gov/37449874/))
- Functional analysis identifies damaging missense variants associated with risk. ([PMID:34903604](https://pubmed.ncbi.nlm.nih.gov/34903604/))

**Refuting**

- None found. Searched CHEK2 missense against benign, neutral and overcall; the located work supports variant-level discrimination rather than blanket reporting.

### germline — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Management guidance for individuals with germline pathogenic CHEK2 variants. ([PMID:37490054](https://pubmed.ncbi.nlm.nih.gov/37490054/))
- Contralateral breast cancer risk in germline carriers. ([PMID:36623243](https://pubmed.ncbi.nlm.nih.gov/36623243/))
- Predisposition to haematopoietic malignancies. ([PMID:40335619](https://pubmed.ncbi.nlm.nih.gov/40335619/))
- Impact of germline variants on acute myeloid leukaemia risk. ([PMID:41432521](https://pubmed.ncbi.nlm.nih.gov/41432521/))
- c.1100delC and chronic lymphocytic leukaemia risk. ([PMID:17169815](https://pubmed.ncbi.nlm.nih.gov/17169815/))
- CHEK2 alterations in paediatric malignancy. ([PMID:36980535](https://pubmed.ncbi.nlm.nih.gov/36980535/))
- CHEK2 mutations in paediatric brain tumours. ([PMID:37207118](https://pubmed.ncbi.nlm.nih.gov/37207118/))

**Refuting**

- None found. Searched CHEK2 germline against not a predisposition gene and low penetrance; the qualifying literature calls it moderate penetrance rather than absent.

### disruption — supporting (low)

Groups: adult_solid

**Supporting**

- Fusion of CHEK2 to a regulatory subunit gene. ([PMID:16790090](https://pubmed.ncbi.nlm.nih.gov/16790090/))

**Refuting**

- None found. Searched CHEK2 against fusion and rearrangement in cohort studies; no recurrent structural lesion located.

## Aliases searched

| Symbol | Returned |
| --- | --- |
| CHEK2 | Primary symbol; most clinical-genetics evidence came from here. |
| CHK2 / hCds1 / CDS1 | Mechanistic and older literature, including tumour-associated mutation characterisation. Usable but mixed with Drosophila and yeast papers. |
| RAD53 | Off target. Returns the budding-yeast checkpoint kinase; discarded. |
| LFS2 | Returns Li-Fraumeni-adjacent discussion; no independent evidence used. |
| TPDS4 / PP1425 | No cancer literature returned. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Association Between CHEK2*1100delC and Breast Cancer: A Systematic Review and Meta-Analysis. *Mol Diagn Ther* | 2018 | [PMID:29909568](https://pubmed.ncbi.nlm.nih.gov/29909568/) · [doi](https://doi.org/10.1007/s40291-018-0344-x) |
| 2 | Contralateral Breast Cancer Risk Among Carriers of Germline Pathogenic Variants in ATM, BRCA1, BRCA2, CHEK2, and PALB2. *J Clin Oncol* | 2023 | [PMID:36623243](https://pubmed.ncbi.nlm.nih.gov/36623243/) · [doi](https://doi.org/10.1200/JCO.22.01239) |
| 3 | CHEK2*1100delC homozygosity in the Netherlands--prevalence and risk of breast and lung cancer. *Eur J Hum Genet* | 2014 | [PMID:23652375](https://pubmed.ncbi.nlm.nih.gov/23652375/) · [doi](https://doi.org/10.1038/ejhg.2013.85) |
| 4 | A novel germline CHEK2 deletion truncating the kinase domain identified in a French family with high-risk of breast/ovarian cancer. *Breast Cancer Res Treat* | 2010 | [PMID:19768534](https://pubmed.ncbi.nlm.nih.gov/19768534/) · [doi](https://doi.org/10.1007/s10549-009-0551-6) |
| 5 | Predisposition to hematopoietic malignancies by deleterious germline CHEK2 variants. *Leukemia* | 2025 | [PMID:40335619](https://pubmed.ncbi.nlm.nih.gov/40335619/) · [doi](https://doi.org/10.1038/s41375-025-02635-1) |
| 6 | ENIGMA CHEK2gether Project: A Comprehensive Study Identifies Functionally Impaired CHEK2 Germline Missense Variants Associated with Increased Breast Cancer Risk. *Clin Cancer Res* | 2023 | [PMID:37449874](https://pubmed.ncbi.nlm.nih.gov/37449874/) · [doi](https://doi.org/10.1158/1078-0432.CCR-23-0212) |
| 7 | Functional Analysis Identifies Damaging CHEK2 Missense Variants Associated with Increased Cancer Risk. *Cancer Res* | 2022 | [PMID:34903604](https://pubmed.ncbi.nlm.nih.gov/34903604/) · [doi](https://doi.org/10.1158/0008-5472.CAN-21-1845) |
| 8 | Management of individuals with germline pathogenic/likely pathogenic variants in CHEK2: A clinical practice resource of the American College of Medical Genetics and Genomics (ACMG). *Genet Med* | 2023 | [PMID:37490054](https://pubmed.ncbi.nlm.nih.gov/37490054/) · [doi](https://doi.org/10.1016/j.gim.2023.100870) |
| 9 | Impact of Germline CHEK2 Pathogenic Variants on the Risk of Acute Myeloid Leukemia and Myelodysplastic Syndrome. *Cancer Epidemiol Biomarkers Prev* | 2026 | [PMID:41432521](https://pubmed.ncbi.nlm.nih.gov/41432521/) · [doi](https://doi.org/10.1158/1055-9965.EPI-25-1074) |
| 10 | CHEK2*1100delC and risk of chronic lymphocytic leukemia. *Leuk Lymphoma* | 2006 | [PMID:17169815](https://pubmed.ncbi.nlm.nih.gov/17169815/) · [doi](https://doi.org/10.1080/10428190600942462) |
| 11 | CHEK2 Alterations in Pediatric Malignancy: A Single-Institution Experience. *Cancers (Basel)* | 2023 | [PMID:36980535](https://pubmed.ncbi.nlm.nih.gov/36980535/) · [doi](https://doi.org/10.3390/cancers15061649) |
| 12 | CHEK2 mutations in pediatric brain tumors. *Neurooncol Adv* | 2023 | [PMID:37207118](https://pubmed.ncbi.nlm.nih.gov/37207118/) · [doi](https://doi.org/10.1093/noajnl/vdad038) |
| 13 | Fusion of the tumor-suppressor gene CHEK2 and the gene for the regulatory subunit B of protein phosphatase 2 PPP2R2A in childhood teratoma. *Neoplasia* | 2006 | [PMID:16790090](https://pubmed.ncbi.nlm.nih.gov/16790090/) · [doi](https://doi.org/10.1593/neo.06139) |
| 14 | Rethinking the use of germline CHEK2 mutation as a marker for PARP inhibitor sensitivity. *JNCI Cancer Spectr* | 2024 | [PMID:38950525](https://pubmed.ncbi.nlm.nih.gov/38950525/) · [doi](https://doi.org/10.1093/jncics/pkae045) |
| 15 | False-Positive Circulating Tumor DNA Results Do Not Explain Lack of Efficacy for PARP Inhibitors in Patients With Castration-Resistant Prostate Cancer Harboring ATM and CHEK2 Mutations. *JCO Precis Oncol* | 2024 | [PMID:39208375](https://pubmed.ncbi.nlm.nih.gov/39208375/) · [doi](https://doi.org/10.1200/PO.24.00354) |
| 16 | Moderate penetrance genes complicate genetic testing for breast cancer diagnosis: ATM, CHEK2, BARD1 and RAD51D. *Breast* | 2022 | [PMID:35772246](https://pubmed.ncbi.nlm.nih.gov/35772246/) · [doi](https://doi.org/10.1016/j.breast.2022.06.003) |
| 17 | Genetic modifiers of CHEK2*1100delC-associated breast cancer risk. *Genet Med* | 2017 | [PMID:27711073](https://pubmed.ncbi.nlm.nih.gov/27711073/) · [doi](https://doi.org/10.1038/gim.2016.147) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CHEK2",
  "hgnc_id": "HGNC:16627",
  "aliases": [
    "CDS1",
    "CHK2",
    "HuCds1",
    "LFS2",
    "PP1425",
    "RAD53",
    "TPDS4",
    "hCds1"
  ],
  "aliases_source": "NCBI Gene GeneID:11200, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "CHEK2 is an established cancer gene, carried almost entirely by germline predisposition. Truncating variants, chiefly c.1100delC, confer moderate breast cancer risk with a well-quantified contralateral risk, and functional studies now separate damaging from benign missense alleles. Predisposition extends to haematopoietic malignancy and is reported in paediatric series, but the inference that CHEK2 loss predicts PARP inhibitor benefit has been argued against.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "breast carcinoma",
        "prostate carcinoma",
        "colorectal carcinoma"
      ],
      "note": "Moderate-penetrance predisposition with quantified risk estimates and functional variant classification. The therapeutic inference is separate and contested, so no treatment class is set."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "chronic lymphocytic leukaemia"
      ],
      "note": "Germline predisposition is supported by a recent risk study and an older CLL association. No recurrent somatic CHEK2 lesion is nominated in haematological series."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "paediatric brain tumours"
      ],
      "note": "Two small single-institution series describe CHEK2 alterations in children, largely germline. The evidence is real but too limited for a higher confidence."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "haematological"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:29909568",
        "PMID:36623243",
        "PMID:23652375",
        "PMID:19768534",
        "PMID:40335619"
      ],
      "refuting": [],
      "note": "Truncating CHEK2 alleles are the core of the gene's cancer association and are quantified across meta-analysis, contralateral-risk and homozygote studies. Almost all of this evidence is germline."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:37449874",
        "PMID:34903604"
      ],
      "refuting": [],
      "note": "Two large functional campaigns separate damaging from benign CHEK2 missense alleles and tie the damaging ones to breast cancer risk. This is what makes missense reporting defensible rather than noise-generating."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:37490054",
        "PMID:36623243",
        "PMID:40335619",
        "PMID:41432521",
        "PMID:17169815",
        "PMID:36980535",
        "PMID:37207118"
      ],
      "refuting": [],
      "note": "This is the gene's main claim and it spans all three disease groups. Management guidance treats CHEK2 as a defined moderate-penetrance predisposition gene."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:16790090"
      ],
      "refuting": [],
      "note": "A single fusion report involving CHEK2. It is a documented structural event but not a recurrent one in any cohort located here."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 10 entries, best 4 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 9 supporting entries",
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
      "detail": "cancerhotspots v2: codon R346 q=0.00107; ClinVar pathogenic: 314 locus/loci (p.K563fs, p.R562, p.S559fs, p.S559fs, ...)",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned (on the germline panel's source list)",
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
      "id": "PMID:29909568",
      "type": "publication",
      "title": "Association Between CHEK2*1100delC and Breast Cancer: A Systematic Review and Meta-Analysis.",
      "journal": "Mol Diagn Ther",
      "year": 2018,
      "pmid": "29909568",
      "doi": "10.1007/s40291-018-0344-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29909568/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:36623243",
      "type": "publication",
      "title": "Contralateral Breast Cancer Risk Among Carriers of Germline Pathogenic Variants in ATM, BRCA1, BRCA2, CHEK2, and PALB2.",
      "journal": "J Clin Oncol",
      "year": 2023,
      "pmid": "36623243",
      "doi": "10.1200/JCO.22.01239",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36623243/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:23652375",
      "type": "publication",
      "title": "CHEK2*1100delC homozygosity in the Netherlands--prevalence and risk of breast and lung cancer.",
      "journal": "Eur J Hum Genet",
      "year": 2014,
      "pmid": "23652375",
      "doi": "10.1038/ejhg.2013.85",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23652375/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:19768534",
      "type": "publication",
      "title": "A novel germline CHEK2 deletion truncating the kinase domain identified in a French family with high-risk of breast/ovarian cancer.",
      "journal": "Breast Cancer Res Treat",
      "year": 2010,
      "pmid": "19768534",
      "doi": "10.1007/s10549-009-0551-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19768534/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:40335619",
      "type": "publication",
      "title": "Predisposition to hematopoietic malignancies by deleterious germline CHEK2 variants.",
      "journal": "Leukemia",
      "year": 2025,
      "pmid": "40335619",
      "doi": "10.1038/s41375-025-02635-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40335619/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37449874",
      "type": "publication",
      "title": "ENIGMA CHEK2gether Project: A Comprehensive Study Identifies Functionally Impaired CHEK2 Germline Missense Variants Associated with Increased Breast Cancer Risk.",
      "journal": "Clin Cancer Res",
      "year": 2023,
      "pmid": "37449874",
      "doi": "10.1158/1078-0432.CCR-23-0212",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37449874/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34903604",
      "type": "publication",
      "title": "Functional Analysis Identifies Damaging CHEK2 Missense Variants Associated with Increased Cancer Risk.",
      "journal": "Cancer Res",
      "year": 2022,
      "pmid": "34903604",
      "doi": "10.1158/0008-5472.CAN-21-1845",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34903604/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37490054",
      "type": "publication",
      "title": "Management of individuals with germline pathogenic/likely pathogenic variants in CHEK2: A clinical practice resource of the American College of Medical Genetics and Genomics (ACMG).",
      "journal": "Genet Med",
      "year": 2023,
      "pmid": "37490054",
      "doi": "10.1016/j.gim.2023.100870",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37490054/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:41432521",
      "type": "publication",
      "title": "Impact of Germline CHEK2 Pathogenic Variants on the Risk of Acute Myeloid Leukemia and Myelodysplastic Syndrome.",
      "journal": "Cancer Epidemiol Biomarkers Prev",
      "year": 2026,
      "pmid": "41432521",
      "doi": "10.1158/1055-9965.EPI-25-1074",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41432521/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:17169815",
      "type": "publication",
      "title": "CHEK2*1100delC and risk of chronic lymphocytic leukemia.",
      "journal": "Leuk Lymphoma",
      "year": 2006,
      "pmid": "17169815",
      "doi": "10.1080/10428190600942462",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17169815/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:36980535",
      "type": "publication",
      "title": "CHEK2 Alterations in Pediatric Malignancy: A Single-Institution Experience.",
      "journal": "Cancers (Basel)",
      "year": 2023,
      "pmid": "36980535",
      "doi": "10.3390/cancers15061649",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36980535/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37207118",
      "type": "publication",
      "title": "CHEK2 mutations in pediatric brain tumors.",
      "journal": "Neurooncol Adv",
      "year": 2023,
      "pmid": "37207118",
      "doi": "10.1093/noajnl/vdad038",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37207118/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:16790090",
      "type": "publication",
      "title": "Fusion of the tumor-suppressor gene CHEK2 and the gene for the regulatory subunit B of protein phosphatase 2 PPP2R2A in childhood teratoma.",
      "journal": "Neoplasia",
      "year": 2006,
      "pmid": "16790090",
      "doi": "10.1593/neo.06139",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16790090/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38950525",
      "type": "publication",
      "title": "Rethinking the use of germline CHEK2 mutation as a marker for PARP inhibitor sensitivity.",
      "journal": "JNCI Cancer Spectr",
      "year": 2024,
      "pmid": "38950525",
      "doi": "10.1093/jncics/pkae045",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38950525/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39208375",
      "type": "publication",
      "title": "False-Positive Circulating Tumor DNA Results Do Not Explain Lack of Efficacy for PARP Inhibitors in Patients With Castration-Resistant Prostate Cancer Harboring ATM and CHEK2 Mutations.",
      "journal": "JCO Precis Oncol",
      "year": 2024,
      "pmid": "39208375",
      "doi": "10.1200/PO.24.00354",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39208375/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35772246",
      "type": "publication",
      "title": "Moderate penetrance genes complicate genetic testing for breast cancer diagnosis: ATM, CHEK2, BARD1 and RAD51D.",
      "journal": "Breast",
      "year": 2022,
      "pmid": "35772246",
      "doi": "10.1016/j.breast.2022.06.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35772246/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:27711073",
      "type": "publication",
      "title": "Genetic modifiers of CHEK2*1100delC-associated breast cancer risk.",
      "journal": "Genet Med",
      "year": 2017,
      "pmid": "27711073",
      "doi": "10.1038/gim.2016.147",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27711073/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
