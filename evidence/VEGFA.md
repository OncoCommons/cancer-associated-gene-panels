# VEGFA — evidence as a cancer driver

VEGFA is the gene behind a whole class of drugs, and that is exactly why it needs careful handling here.
Anti-VEGF therapy is not selected by VEGFA genotype; it is given on histology and line of treatment. The
tumour-intrinsic genomic evidence is a much smaller and more specific thing: focal VEGFA amplification in
hepatocellular carcinoma, which predicts sorafenib response, and co-amplification with TFEB in a defined
renal cell carcinoma entity.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 19 of 62 entries reach the threshold, best 20 citations (rule: >=2 entries at >=3 citations) |
| NCG (known) | absent |  | not in NCG |
| CGC tier 1 | absent |  | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO | absent |  | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR | absent |  | not in the membership table |
| CGC tier 2 | absent |  | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked |  | no public per-gene list under a stable URL |
| Familial Cancer | unchecked |  | no public per-gene list under a stable URL |
| OncoKB annotated | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed |  | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed |  | on the panel's gene list (via OncoKB list) |
| Peter Mac (pmcc_fcc list) | absent |  | not in the membership table |
| Illumina TSO500 | listed |  | listed, no role assigned |
| Tempus xT | unchecked |  | no public per-gene list under a stable URL |
| FoundationOne CDx | listed |  | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | absent |  |  |

## Gene class by cancer type

### Adult solid tumours — oncogene by focal amplification, plus a narrow treatment link

The amplification evidence is specific and convergent. Focal gains of VEGFA were proposed as predictors of
sorafenib response in hepatocellular carcinoma ([PMID:24823635](https://pubmed.ncbi.nlm.nih.gov/24823635/)), human and mouse VEGFA-amplified
hepatocellular carcinomas were shown to be highly sensitive to sorafenib ([PMID:24687604](https://pubmed.ncbi.nlm.nih.gov/24687604/)), and the
clinical framing followed ([PMID:24891362](https://pubmed.ncbi.nlm.nih.gov/24891362/)). In the kidney, TFEB-VEGFA co-amplified renal cell carcinoma
is described as a distinct entity with therapeutic implications ([PMID:28338654](https://pubmed.ncbi.nlm.nih.gov/28338654/)) ([PMID:37144078](https://pubmed.ncbi.nlm.nih.gov/37144078/)),
and VEGFA amplification with raised mRNA has been characterised in renal cell carcinoma more broadly
([PMID:30206412](https://pubmed.ncbi.nlm.nih.gov/30206412/)). In the stomach, locus amplification has been associated with a favourable prognosis
([PMID:38986362](https://pubmed.ncbi.nlm.nih.gov/38986362/)), which runs opposite to the usual expectation and is worth noting. Expression is
prognostic in gastric cancer ([PMID:31966698](https://pubmed.ncbi.nlm.nih.gov/31966698/)) and glioblastoma ([PMID:30064229](https://pubmed.ncbi.nlm.nih.gov/30064229/)). The therapeutic
literature — bevacizumab and its successors ([PMID:38565886](https://pubmed.ncbi.nlm.nih.gov/38565886/)) ([PMID:22570554](https://pubmed.ncbi.nlm.nih.gov/22570554/)) ([PMID:35969170](https://pubmed.ncbi.nlm.nih.gov/35969170/))
([PMID:38438735](https://pubmed.ncbi.nlm.nih.gov/38438735/)) — is given on histology rather than on VEGFA status.

### Haematological — reviewed, nothing reportable

Reviewed and empty of genomic events. The hits are expression and microenvironment studies: osteocyte
VEGF-A in myeloma-associated angiogenesis and microRNA-mediated regulation in leukaemia. No recurrent
somatic VEGFA lesion is reported.

### Paediatric — reviewed, nothing reportable

Reviewed and empty. The paediatric literature is expression-based, chiefly neuroblastoma angiogenesis and
anti-VEGF use in retinopathy of prematurity, which is not an oncological indication. No class is set.

## Events

### amplification — supporting (moderate)

Groups: adult_solid

**Supporting**

- Focal gains of VEGFA as candidate predictors of sorafenib response in hepatocellular carcinoma. ([PMID:24823635](https://pubmed.ncbi.nlm.nih.gov/24823635/))
- Human and mouse VEGFA-amplified hepatocellular carcinomas are highly sorafenib sensitive. ([PMID:24687604](https://pubmed.ncbi.nlm.nih.gov/24687604/))
- VEGFA genomic amplification tailors treatment of hepatocellular carcinoma with sorafenib. ([PMID:24891362](https://pubmed.ncbi.nlm.nih.gov/24891362/))
- TFEB-VEGFA co-amplified renal cell carcinoma as a distinct entity. ([PMID:28338654](https://pubmed.ncbi.nlm.nih.gov/28338654/))
- VEGFA amplification and increased mRNA expression in renal cell carcinoma. ([PMID:30206412](https://pubmed.ncbi.nlm.nih.gov/30206412/))

**Refuting**

- VEGFA locus amplification potentially predicts a favourable prognosis in gastric cancer, the opposite direction to the hepatocellular finding. ([PMID:38986362](https://pubmed.ncbi.nlm.nih.gov/38986362/))

### expression — supporting (low)

Groups: adult_solid

**Supporting**

- Correlations between VEGF-A expression and prognosis in gastric cancer. ([PMID:31966698](https://pubmed.ncbi.nlm.nih.gov/31966698/))
- VEGFA among prognostic genes in primary glioblastoma. ([PMID:30064229](https://pubmed.ncbi.nlm.nih.gov/30064229/))

**Refuting**

- None found. Searched VEGFA expression against no prognostic value; nothing decisive located.

### missense — untested (none)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- None found. Searched VEGFA and VEGF against hotspot, driver mutation and recurrent mutation; the hits were polymorphism-outcome studies.

### germline — untested (none)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- None found. Searched VEGFA, VEGF and MVCD1 against germline, predisposition and family; the hits were polymorphism panels and vascular malformation association studies.

## Aliases searched

| Symbol | Returned |
| --- | --- |
| VEGFA | Primary symbol; the amplification evidence came from here. |
| VEGF | Enormous and mostly off-target for a driver question. Returns ophthalmology, nephrology and general angiogenesis literature; used only where the paper concerns tumour VEGFA. |
| VPF | Vascular permeability factor, the historical name. Few modern hits. |
| L-VEGF / MVCD1 | Isoform and vascular-malformation naming; no driver evidence. |
| VEGFB / VEGFC / VEGFD hits | Excluded. Searches on the family return other ligands, including VEGF-C in lymphatic malformation, which belong to other genes. |
| KDR / FLT1 hits | Excluded unless the paper reports VEGFA itself; receptor and ligand are usually studied together. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Focal gains of VEGFA: candidate predictors of sorafenib response in hepatocellular carcinoma. *Cancer Cell* | 2014 | [PMID:24823635](https://pubmed.ncbi.nlm.nih.gov/24823635/) · [doi](https://doi.org/10.1016/j.ccr.2014.04.019) |
| 2 | Human and mouse VEGFA-amplified hepatocellular carcinomas are highly sensitive to sorafenib treatment. *Cancer Discov* | 2014 | [PMID:24687604](https://pubmed.ncbi.nlm.nih.gov/24687604/) · [doi](https://doi.org/10.1158/2159-8290.CD-13-0782) |
| 3 | VEGFA genomic amplification tailors treatment of HCCs with sorafenib. *Cancer Discov* | 2014 | [PMID:24891362](https://pubmed.ncbi.nlm.nih.gov/24891362/) · [doi](https://doi.org/10.1158/2159-8290.CD-14-0406) |
| 4 | TFEB-VEGFA (6p21.1) co-amplified renal cell carcinoma: a distinct entity with potential implications for clinical management. *Mod Pathol* | 2017 | [PMID:28338654](https://pubmed.ncbi.nlm.nih.gov/28338654/) · [doi](https://doi.org/10.1038/modpathol.2017.24) |
| 5 | VEGFA amplification/increased gene copy number and VEGFA mRNA expression in renal cell carcinoma with TFEB gene alterations. *Mod Pathol* | 2019 | [PMID:30206412](https://pubmed.ncbi.nlm.nih.gov/30206412/) · [doi](https://doi.org/10.1038/s41379-018-0128-1) |
| 6 | VEGFA locus amplification potentially predicts a favorable prognosis in gastric adenocarcinoma. *Pathol Res Pract* | 2024 | [PMID:38986362](https://pubmed.ncbi.nlm.nih.gov/38986362/) · [doi](https://doi.org/10.1016/j.prp.2024.155441) |
| 7 | Correlations between VEGF-A expression and prognosis in patients with gastric adenocarcinoma. *Int J Clin Exp Pathol* | 2017 | [PMID:31966698](https://pubmed.ncbi.nlm.nih.gov/31966698/) |
| 8 | LINGO1, C7orf31 and VEGFA are prognostic genes of primary glioblastoma: analysis of gene expression microarray. *Neoplasma* | 2018 | [PMID:30064229](https://pubmed.ncbi.nlm.nih.gov/30064229/) · [doi](https://doi.org/10.4149/neo_2018_170722N496) |
| 9 | TFEB-translocated and -amplified renal cell carcinoma with VEGFA co-amplification: A case of long-term control by multimodal therapy including a vascular endothelial growth factor-receptor inhibitor. *IJU Case Rep* | 2023 | [PMID:37144078](https://pubmed.ncbi.nlm.nih.gov/37144078/) · [doi](https://doi.org/10.1002/iju5.12575) |
| 10 | XELOX (capecitabine plus oxaliplatin) plus bevacizumab (anti-VEGF-A antibody) with or without adoptive cell immunotherapy in the treatment of patients with previously untreated metastatic colorectal cancer: a multicenter, open-label, randomized, controlled, phase 3 trial. *Signal Transduct Target Ther* | 2024 | [PMID:38565886](https://pubmed.ncbi.nlm.nih.gov/38565886/) · [doi](https://doi.org/10.1038/s41392-024-01788-2) |
| 11 | The effect of anti-VEGF drugs (bevacizumab and aflibercept) on the survival of patients with metastatic colorectal cancer (mCRC). *Onco Targets Ther* | 2012 | [PMID:22570554](https://pubmed.ncbi.nlm.nih.gov/22570554/) · [doi](https://doi.org/10.2147/OTT.S29719) |
| 12 | Molecular Mechanisms and Future Implications of VEGF/VEGFR in Cancer Therapy. *Clin Cancer Res* | 2023 | [PMID:35969170](https://pubmed.ncbi.nlm.nih.gov/35969170/) · [doi](https://doi.org/10.1158/1078-0432.CCR-22-1366) |
| 13 | Combined anti-PD-1, HDAC inhibitor and anti-VEGF for MSS/pMMR colorectal cancer: a randomized phase 2 trial. *Nat Med* | 2024 | [PMID:38438735](https://pubmed.ncbi.nlm.nih.gov/38438735/) · [doi](https://doi.org/10.1038/s41591-024-02813-1) |
| 14 | Germline Genetic Variants in TEK, ANGPT1, ANGPT2, MMP9, FGF2 and VEGFA Are Associated with Pathologic Complete Response to Bevacizumab in Breast Cancer Patients. *PLoS One* | 2017 | [PMID:28045923](https://pubmed.ncbi.nlm.nih.gov/28045923/) · [doi](https://doi.org/10.1371/journal.pone.0168550) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "VEGFA",
  "hgnc_id": "HGNC:12680",
  "aliases": [
    "L-VEGF",
    "MVCD1",
    "VEGF",
    "VPF"
  ],
  "aliases_source": "NCBI Gene GeneID:7422, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "VEGFA is an established cancer gene whose reportable tumour-intrinsic event is focal amplification. VEGFA-amplified hepatocellular carcinomas are highly sensitive to sorafenib, and TFEB-VEGFA co-amplification defines a distinct renal cell carcinoma entity. The large anti-VEGF therapeutic literature is not genotype-selected and does not support a treatment class keyed to the gene, and expression evidence is prognostic only.",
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
        "hepatocellular carcinoma",
        "renal cell carcinoma",
        "gastric carcinoma"
      ],
      "note": "Focal amplification is a genuine tumour-intrinsic event with a sorafenib-sensitivity link in hepatocellular carcinoma and an entity definition in kidney. No treatment class is set, because anti-VEGF therapy is not selected on VEGFA status."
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
      "note": "Reviewed and empty. Only microenvironment and expression studies were located, with no recurrent somatic lesion."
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
      "note": "Reviewed and empty. The paediatric literature is angiogenesis biology and non-oncological anti-VEGF use."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:24823635",
        "PMID:24687604",
        "PMID:24891362",
        "PMID:28338654",
        "PMID:30206412"
      ],
      "refuting": [
        "PMID:38986362"
      ],
      "note": "Focal VEGFA amplification is the one reportable tumour-intrinsic event, supported by convergent hepatocellular work linking it to sorafenib sensitivity and by a defined TFEB-VEGFA renal entity. The gastric result points the other way on prognosis, so the direction is not uniform across tissues."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:31966698",
        "PMID:30064229"
      ],
      "refuting": [],
      "note": "VEGFA expression is prognostic in gastric cancer and forms part of a glioblastoma prognostic gene set. It reflects tumour vascularity and does not identify a genomic driver event."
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
      "note": "No cohort reports recurrent somatic VEGFA point mutation. The sequence-variant literature for this gene is common polymorphism association with drug outcome."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "none",
      "supporting": [],
      "refuting": [],
      "note": "No Mendelian cancer predisposition was located. The germline literature is common-variant association with vascular phenotypes and treatment outcome."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 19 of 62 entries reach the threshold, best 20 citations (rule: >=2 entries at >=3 citations)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:24823635",
      "type": "publication",
      "title": "Focal gains of VEGFA: candidate predictors of sorafenib response in hepatocellular carcinoma.",
      "journal": "Cancer Cell",
      "year": 2014,
      "pmid": "24823635",
      "doi": "10.1016/j.ccr.2014.04.019",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24823635/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:24687604",
      "type": "publication",
      "title": "Human and mouse VEGFA-amplified hepatocellular carcinomas are highly sensitive to sorafenib treatment.",
      "journal": "Cancer Discov",
      "year": 2014,
      "pmid": "24687604",
      "doi": "10.1158/2159-8290.CD-13-0782",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24687604/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:24891362",
      "type": "publication",
      "title": "VEGFA genomic amplification tailors treatment of HCCs with sorafenib.",
      "journal": "Cancer Discov",
      "year": 2014,
      "pmid": "24891362",
      "doi": "10.1158/2159-8290.CD-14-0406",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24891362/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:28338654",
      "type": "publication",
      "title": "TFEB-VEGFA (6p21.1) co-amplified renal cell carcinoma: a distinct entity with potential implications for clinical management.",
      "journal": "Mod Pathol",
      "year": 2017,
      "pmid": "28338654",
      "doi": "10.1038/modpathol.2017.24",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28338654/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:30206412",
      "type": "publication",
      "title": "VEGFA amplification/increased gene copy number and VEGFA mRNA expression in renal cell carcinoma with TFEB gene alterations.",
      "journal": "Mod Pathol",
      "year": 2019,
      "pmid": "30206412",
      "doi": "10.1038/s41379-018-0128-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30206412/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38986362",
      "type": "publication",
      "title": "VEGFA locus amplification potentially predicts a favorable prognosis in gastric adenocarcinoma.",
      "journal": "Pathol Res Pract",
      "year": 2024,
      "pmid": "38986362",
      "doi": "10.1016/j.prp.2024.155441",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38986362/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:31966698",
      "type": "publication",
      "title": "Correlations between VEGF-A expression and prognosis in patients with gastric adenocarcinoma.",
      "journal": "Int J Clin Exp Pathol",
      "year": 2017,
      "pmid": "31966698",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31966698/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:30064229",
      "type": "publication",
      "title": "LINGO1, C7orf31 and VEGFA are prognostic genes of primary glioblastoma: analysis of gene expression microarray.",
      "journal": "Neoplasma",
      "year": 2018,
      "pmid": "30064229",
      "doi": "10.4149/neo_2018_170722N496",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30064229/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37144078",
      "type": "publication",
      "title": "TFEB-translocated and -amplified renal cell carcinoma with VEGFA co-amplification: A case of long-term control by multimodal therapy including a vascular endothelial growth factor-receptor inhibitor.",
      "journal": "IJU Case Rep",
      "year": 2023,
      "pmid": "37144078",
      "doi": "10.1002/iju5.12575",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37144078/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38565886",
      "type": "publication",
      "title": "XELOX (capecitabine plus oxaliplatin) plus bevacizumab (anti-VEGF-A antibody) with or without adoptive cell immunotherapy in the treatment of patients with previously untreated metastatic colorectal cancer: a multicenter, open-label, randomized, controlled, phase 3 trial.",
      "journal": "Signal Transduct Target Ther",
      "year": 2024,
      "pmid": "38565886",
      "doi": "10.1038/s41392-024-01788-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38565886/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:22570554",
      "type": "publication",
      "title": "The effect of anti-VEGF drugs (bevacizumab and aflibercept) on the survival of patients with metastatic colorectal cancer (mCRC).",
      "journal": "Onco Targets Ther",
      "year": 2012,
      "pmid": "22570554",
      "doi": "10.2147/OTT.S29719",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22570554/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35969170",
      "type": "publication",
      "title": "Molecular Mechanisms and Future Implications of VEGF/VEGFR in Cancer Therapy.",
      "journal": "Clin Cancer Res",
      "year": 2023,
      "pmid": "35969170",
      "doi": "10.1158/1078-0432.CCR-22-1366",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35969170/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38438735",
      "type": "publication",
      "title": "Combined anti-PD-1, HDAC inhibitor and anti-VEGF for MSS/pMMR colorectal cancer: a randomized phase 2 trial.",
      "journal": "Nat Med",
      "year": 2024,
      "pmid": "38438735",
      "doi": "10.1038/s41591-024-02813-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38438735/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:28045923",
      "type": "publication",
      "title": "Germline Genetic Variants in TEK, ANGPT1, ANGPT2, MMP9, FGF2 and VEGFA Are Associated with Pathologic Complete Response to Bevacizumab in Breast Cancer Patients.",
      "journal": "PLoS One",
      "year": 2017,
      "pmid": "28045923",
      "doi": "10.1371/journal.pone.0168550",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28045923/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
