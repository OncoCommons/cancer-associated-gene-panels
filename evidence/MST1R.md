# MST1R — evidence as a cancer driver

MST1R encodes RON, a MET-family receptor tyrosine kinase. Its literature is published almost entirely
under the alias, so a search on the official symbol alone finds a small fraction of it. The evidence is
real but weighted towards overexpression and alternative splicing rather than recurrent genomic lesions,
and the one clean structural finding — a RON fusion in Spitz tumours — is recent and small.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 3 of 16 entries reach the threshold, best 4 citations (rule: >=2 entries at >=3 citations) |
| NCG (known) | absent |  | in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — oncogene, mostly by overexpression and splicing

Three strands. Functionally, point mutations in the tyrosine kinase domain release the oncogenic and
metastatic potential of the receptor ([PMID:9715276](https://pubmed.ncbi.nlm.nih.gov/9715276/)) ([PMID:10528237](https://pubmed.ncbi.nlm.nih.gov/10528237/)), and RON kinase mutations have
been found in brain metastases from lung cancer ([PMID:29531956](https://pubmed.ncbi.nlm.nih.gov/29531956/)). Structurally, an oncogenic splice
variant RONΔ160 promotes growth and invasion ([PMID:25685065](https://pubmed.ncbi.nlm.nih.gov/25685065/)). Clinically, the weight of evidence is
expression-based: RON expression predicts metastatic progression in breast cancer ([PMID:32342233](https://pubmed.ncbi.nlm.nih.gov/32342233/)),
RON and MET co-expression is prognostic in node-negative disease ([PMID:15788670](https://pubmed.ncbi.nlm.nih.gov/15788670/)), and RON together with
its ligand HGFL supports breast tumorigenesis ([PMID:35626096](https://pubmed.ncbi.nlm.nih.gov/35626096/)). The therapeutic strand is active, with
isoform-directed targeting ([PMID:37926711](https://pubmed.ncbi.nlm.nih.gov/37926711/)), a multi-kinase inhibitor with RON activity ([PMID:23275061](https://pubmed.ncbi.nlm.nih.gov/23275061/))
and a gallbladder cancer programme ([PMID:39210450](https://pubmed.ncbi.nlm.nih.gov/39210450/)); RON also confers lapatinib resistance in
HER2-positive breast cancer ([PMID:23811285](https://pubmed.ncbi.nlm.nih.gov/23811285/)). A review collects the oncogenic functions and therapeutic
strategies ([PMID:35454943](https://pubmed.ncbi.nlm.nih.gov/35454943/)).

### Haematological — reviewed, prognostic only

Reviewed, and prognostic rather than genomic. A short RON isoform is expressed in acute myeloid leukaemia
and sensitises cells ([PMID:22902361](https://pubmed.ncbi.nlm.nih.gov/22902361/)); RON is proposed as a target in Burkitt lymphoma ([PMID:23360784](https://pubmed.ncbi.nlm.nih.gov/23360784/));
MET and RON are prognostic factors in diffuse large B-cell lymphoma ([PMID:23745832](https://pubmed.ncbi.nlm.nih.gov/23745832/)) and in classical
Hodgkin lymphoma ([PMID:23558571](https://pubmed.ncbi.nlm.nih.gov/23558571/)). No recurrent somatic MST1R lesion is reported, so no class is set.

### Paediatric — oncogene by fusion in Spitz tumours, thin

Thin but genuine. An MST1R/RON fusion has been described as a potential oncogenic driver in Spitz tumours
([PMID:39129072](https://pubmed.ncbi.nlm.nih.gov/39129072/)), a melanocytic entity that arises predominantly in children and young adults. A
synthetic-lethality screen also identified MST1R as a modifier of insulin-like growth factor signalling
([PMID:20959493](https://pubmed.ncbi.nlm.nih.gov/20959493/)). One fusion report is enough to record an oncogene class at low confidence, not more.

## Events

### missense — supporting (moderate)

Groups: adult_solid

**Supporting**

- Point mutations in the tyrosine kinase domain release oncogenic and metastatic potential. ([PMID:9715276](https://pubmed.ncbi.nlm.nih.gov/9715276/))
- MET(PRC)-equivalent mutations in Ron upregulate kinase activity. ([PMID:10528237](https://pubmed.ncbi.nlm.nih.gov/10528237/))
- RON tyrosine kinase mutations in brain metastases from lung cancer. ([PMID:29531956](https://pubmed.ncbi.nlm.nih.gov/29531956/))

**Refuting**

- None found. Searched MST1R and RON against passenger and overcall; nothing located argues the kinase-domain alleles are inert.

### disruption — supporting (low)

Groups: paediatric, adult_solid

**Supporting**

- MST1R/RON fusion as a potential oncogenic driver in Spitz tumours. ([PMID:39129072](https://pubmed.ncbi.nlm.nih.gov/39129072/))
- The RONdelta160 variant promotes growth and invasion. ([PMID:25685065](https://pubmed.ncbi.nlm.nih.gov/25685065/))

**Refuting**

- None found. Searched MST1R against fusion and rearrangement in larger cohorts; nothing further located.

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- RON expression predicts metastatic progression in breast cancer. ([PMID:32342233](https://pubmed.ncbi.nlm.nih.gov/32342233/))
- Co-expression of RON and MET is prognostic in node-negative breast cancer. ([PMID:15788670](https://pubmed.ncbi.nlm.nih.gov/15788670/))
- RON and HGFL co-overexpression supports breast tumorigenesis. ([PMID:35626096](https://pubmed.ncbi.nlm.nih.gov/35626096/))

**Refuting**

- None found. Searched RON expression against no prognostic value and favourable outcome; the located cohorts point the same way.

### germline — refuting (low)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- MST1R mutation as a genetic cause of Lady Windermere syndrome. ([PMID:28100548](https://pubmed.ncbi.nlm.nih.gov/28100548/))
- MST1R gene variants predispose individuals to Tetralogy of Fallot. ([PMID:40061823](https://pubmed.ncbi.nlm.nih.gov/40061823/))

## Aliases searched

| Symbol | Returned |
| --- | --- |
| MST1R | Primary symbol, but a minority of the literature. Returns the Spitz fusion and the promoter and therapy papers. |
| RON | The productive alias and the source of most evidence. Needs qualification, since bare RON also returns personal names and an unrelated analgesic brand. |
| SEA | Discarded. Too short and ambiguous to search usefully. |
| PTK8 / NPCA3 | Few hits; nothing beyond the other symbols. |
| CD136 / CDw136 | Immunophenotyping literature only; no driver evidence. |
| MST1 hits | Excluded where the paper concerns the ligand MST1 or the Hippo-pathway kinase STK4, both distinct from this receptor. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Point mutations in the tyrosine kinase domain release the oncogenic and metastatic potential of the Ron receptor. *Oncogene* | 1998 | [PMID:9715276](https://pubmed.ncbi.nlm.nih.gov/9715276/) · [doi](https://doi.org/10.1038/sj.onc.1201994) |
| 2 | MET(PRC) mutations in the Ron receptor result in upregulation of tyrosine kinase activity and acquisition of oncogenic potential. *J Cell Physiol* | 1999 | [PMID:10528237](https://pubmed.ncbi.nlm.nih.gov/10528237/) · [doi](https://doi.org/10.1002/(SICI)1097-4652(199912)181:3<507::AID-JCP15>3.0.CO;2-Q) |
| 3 | RON tyrosine kinase mutations in brain metastases from lung cancer. *ERJ Open Res* | 2018 | [PMID:29531956](https://pubmed.ncbi.nlm.nih.gov/29531956/) · [doi](https://doi.org/10.1183/23120541.00083-2017) |
| 4 | MST1R/RON fusion as a potential oncogenic driver in Spitz tumours. *Pathology* | 2024 | [PMID:39129072](https://pubmed.ncbi.nlm.nih.gov/39129072/) · [doi](https://doi.org/10.1016/j.pathol.2024.05.005) |
| 5 | Variant RONΔ160 of the RON receptor tyrosine kinase promotes the growth and invasion in vitro and in vivo in gastric cancer cell lines. *Cancer Cell Int* | 2015 | [PMID:25685065](https://pubmed.ncbi.nlm.nih.gov/25685065/) · [doi](https://doi.org/10.1186/s12935-015-0157-5) |
| 6 | MST1R (RON) expression is a novel prognostic biomarker for metastatic progression in breast cancer patients. *Breast Cancer Res Treat* | 2020 | [PMID:32342233](https://pubmed.ncbi.nlm.nih.gov/32342233/) · [doi](https://doi.org/10.1007/s10549-020-05653-y) |
| 7 | Prognostic significance of co-expression of RON and MET receptors in node-negative breast cancer patients. *Clin Cancer Res* | 2005 | [PMID:15788670](https://pubmed.ncbi.nlm.nih.gov/15788670/) · [doi](https://doi.org/10.1158/1078-0432.CCR-04-1761) |
| 8 | RON (MST1R) and HGFL (MST1) Co-Overexpression Supports Breast Tumorigenesis through Autocrine and Paracrine Cellular Crosstalk. *Cancers (Basel)* | 2022 | [PMID:35626096](https://pubmed.ncbi.nlm.nih.gov/35626096/) · [doi](https://doi.org/10.3390/cancers14102493) |
| 9 | MST1R mutation as a genetic cause of Lady Windermere syndrome. *Eur Respir J* | 2017 | [PMID:28100548](https://pubmed.ncbi.nlm.nih.gov/28100548/) · [doi](https://doi.org/10.1183/13993003.01478-2016) |
| 10 | MST1R Gene Variants Predispose Individuals to Tetralogy of Fallot. *Phenomics* | 2024 | [PMID:40061823](https://pubmed.ncbi.nlm.nih.gov/40061823/) · [doi](https://doi.org/10.1007/s43657-024-00175-9) |
| 11 | The MST1R/RON Tyrosine Kinase in Cancer: Oncogenic Functions and Therapeutic Strategies. *Cancers (Basel)* | 2022 | [PMID:35454943](https://pubmed.ncbi.nlm.nih.gov/35454943/) · [doi](https://doi.org/10.3390/cancers14082037) |
| 12 | Targeting isoforms of RON kinase (MST1R) drives antitumor efficacy. *Cell Death Differ* | 2023 | [PMID:37926711](https://pubmed.ncbi.nlm.nih.gov/37926711/) · [doi](https://doi.org/10.1038/s41418-023-01235-9) |
| 13 | LY2801653 is an orally bioavailable multi-kinase inhibitor with potent activity against MET, MST1R, and other oncoproteins, and displays anti-tumor activities in mouse xenograft models. *Invest New Drugs* | 2013 | [PMID:23275061](https://pubmed.ncbi.nlm.nih.gov/23275061/) · [doi](https://doi.org/10.1007/s10637-012-9912-9) |
| 14 | MST1R-targeted therapy in the battle against gallbladder cancer. *Cell Biosci* | 2024 | [PMID:39210450](https://pubmed.ncbi.nlm.nih.gov/39210450/) · [doi](https://doi.org/10.1186/s13578-024-01290-w) |
| 15 | RON confers lapatinib resistance in HER2-positive breast cancer cells. *Cancer Lett* | 2013 | [PMID:23811285](https://pubmed.ncbi.nlm.nih.gov/23811285/) · [doi](https://doi.org/10.1016/j.canlet.2013.06.022) |
| 16 | The short form of RON is expressed in acute myeloid leukemia and sensitizes leukemic cells to cMET inhibitors. *Leukemia* | 2013 | [PMID:22902361](https://pubmed.ncbi.nlm.nih.gov/22902361/) · [doi](https://doi.org/10.1038/leu.2012.240) |
| 17 | The RON receptor tyrosine kinase is a potential therapeutic target in Burkitt lymphoma. *Cancer Biol Ther* | 2013 | [PMID:23360784](https://pubmed.ncbi.nlm.nih.gov/23360784/) · [doi](https://doi.org/10.4161/cbt.23718) |
| 18 | Receptor tyrosine kinases MET and RON as prognostic factors in diffuse large B-cell lymphoma patients receiving R-CHOP. *Cancer Sci* | 2013 | [PMID:23745832](https://pubmed.ncbi.nlm.nih.gov/23745832/) · [doi](https://doi.org/10.1111/cas.12215) |
| 19 | MET and MST1R as prognostic factors for classical Hodgkin's lymphoma. *Mod Pathol* | 2013 | [PMID:23558571](https://pubmed.ncbi.nlm.nih.gov/23558571/) · [doi](https://doi.org/10.1038/modpathol.2013.64) |
| 20 | Synthetic lethality screens reveal RPS6 and MST1R as modifiers of insulin-like growth factor-1 receptor inhibitor activity in childhood sarcomas. *Cancer Res* | 2010 | [PMID:20959493](https://pubmed.ncbi.nlm.nih.gov/20959493/) · [doi](https://doi.org/10.1158/0008-5472.CAN-10-1093) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MST1R",
  "hgnc_id": "HGNC:7381",
  "aliases": [
    "CD136",
    "CDw136",
    "NPCA3",
    "PTK8",
    "RON",
    "SEA",
    "p185-Ron"
  ],
  "aliases_source": "NCBI Gene GeneID:4486, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "MST1R is an established cancer gene best supported as an oncogene through overexpression and alternative splicing of the RON receptor, with activating kinase-domain point mutations demonstrated functionally and a recurrent fusion reported in Spitz tumours. Most of the clinical literature is prognostic or therapeutic rather than genomic. Germline MST1R variants cause non-malignant phenotypes, so no germline predisposition class is set.",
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
        "breast carcinoma",
        "non-small cell lung carcinoma",
        "gallbladder carcinoma"
      ],
      "note": "Oncogenic function is well demonstrated for activating mutations and splice variants, and overexpression is reproducibly prognostic. No treatment class is set because the inhibitors located are preclinical or multi-kinase rather than approved selectors."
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
      "note": "Reviewed and empty of genomic events. Four independent papers report prognostic expression or therapeutic interest without nominating a recurrent lesion."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "Spitz tumours"
      ],
      "note": "One fusion report in a melanocytic entity of children and young adults. Genuine but unreplicated, so the confidence is low."
    }
  ],
  "events": [
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:9715276",
        "PMID:10528237",
        "PMID:29531956"
      ],
      "refuting": [],
      "note": "Kinase-domain substitutions were shown three decades ago to release the oncogenic and metastatic potential of RON, and comparable mutations have since been found in lung cancer brain metastases. The functional evidence is stronger than the cohort evidence."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric",
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:39129072",
        "PMID:25685065"
      ],
      "refuting": [],
      "note": "A recurrent MST1R/RON fusion has been reported in Spitz tumours, and an in-frame deletion variant RONdelta160 acts as an oncogenic isoform. Both require a structural or transcript-level call to detect, and both rest on small series."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:32342233",
        "PMID:15788670",
        "PMID:35626096"
      ],
      "refuting": [],
      "note": "Overexpression is the most replicated MST1R finding and carries prognostic weight in breast cancer in particular. It is consistent across independent cohorts but is not a genomic driver event."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:28100548",
        "PMID:40061823"
      ],
      "note": "The germline MST1R phenotypes located are non-malignant: a susceptibility to pulmonary non-tuberculous mycobacterial disease and a congenital heart malformation association. No cancer predisposition report was found."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 3 of 16 entries reach the threshold, best 4 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:9715276",
      "type": "publication",
      "title": "Point mutations in the tyrosine kinase domain release the oncogenic and metastatic potential of the Ron receptor.",
      "journal": "Oncogene",
      "year": 1998,
      "pmid": "9715276",
      "doi": "10.1038/sj.onc.1201994",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9715276/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:10528237",
      "type": "publication",
      "title": "MET(PRC) mutations in the Ron receptor result in upregulation of tyrosine kinase activity and acquisition of oncogenic potential.",
      "journal": "J Cell Physiol",
      "year": 1999,
      "pmid": "10528237",
      "doi": "10.1002/(SICI)1097-4652(199912)181:3<507::AID-JCP15>3.0.CO;2-Q",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10528237/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:29531956",
      "type": "publication",
      "title": "RON tyrosine kinase mutations in brain metastases from lung cancer.",
      "journal": "ERJ Open Res",
      "year": 2018,
      "pmid": "29531956",
      "doi": "10.1183/23120541.00083-2017",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29531956/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39129072",
      "type": "publication",
      "title": "MST1R/RON fusion as a potential oncogenic driver in Spitz tumours.",
      "journal": "Pathology",
      "year": 2024,
      "pmid": "39129072",
      "doi": "10.1016/j.pathol.2024.05.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39129072/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:25685065",
      "type": "publication",
      "title": "Variant RONΔ160 of the RON receptor tyrosine kinase promotes the growth and invasion in vitro and in vivo in gastric cancer cell lines.",
      "journal": "Cancer Cell Int",
      "year": 2015,
      "pmid": "25685065",
      "doi": "10.1186/s12935-015-0157-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25685065/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:32342233",
      "type": "publication",
      "title": "MST1R (RON) expression is a novel prognostic biomarker for metastatic progression in breast cancer patients.",
      "journal": "Breast Cancer Res Treat",
      "year": 2020,
      "pmid": "32342233",
      "doi": "10.1007/s10549-020-05653-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32342233/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:15788670",
      "type": "publication",
      "title": "Prognostic significance of co-expression of RON and MET receptors in node-negative breast cancer patients.",
      "journal": "Clin Cancer Res",
      "year": 2005,
      "pmid": "15788670",
      "doi": "10.1158/1078-0432.CCR-04-1761",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15788670/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35626096",
      "type": "publication",
      "title": "RON (MST1R) and HGFL (MST1) Co-Overexpression Supports Breast Tumorigenesis through Autocrine and Paracrine Cellular Crosstalk.",
      "journal": "Cancers (Basel)",
      "year": 2022,
      "pmid": "35626096",
      "doi": "10.3390/cancers14102493",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35626096/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:28100548",
      "type": "publication",
      "title": "MST1R mutation as a genetic cause of Lady Windermere syndrome.",
      "journal": "Eur Respir J",
      "year": 2017,
      "pmid": "28100548",
      "doi": "10.1183/13993003.01478-2016",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28100548/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:40061823",
      "type": "publication",
      "title": "MST1R Gene Variants Predispose Individuals to Tetralogy of Fallot.",
      "journal": "Phenomics",
      "year": 2024,
      "pmid": "40061823",
      "doi": "10.1007/s43657-024-00175-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40061823/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35454943",
      "type": "publication",
      "title": "The MST1R/RON Tyrosine Kinase in Cancer: Oncogenic Functions and Therapeutic Strategies.",
      "journal": "Cancers (Basel)",
      "year": 2022,
      "pmid": "35454943",
      "doi": "10.3390/cancers14082037",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35454943/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37926711",
      "type": "publication",
      "title": "Targeting isoforms of RON kinase (MST1R) drives antitumor efficacy.",
      "journal": "Cell Death Differ",
      "year": 2023,
      "pmid": "37926711",
      "doi": "10.1038/s41418-023-01235-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37926711/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:23275061",
      "type": "publication",
      "title": "LY2801653 is an orally bioavailable multi-kinase inhibitor with potent activity against MET, MST1R, and other oncoproteins, and displays anti-tumor activities in mouse xenograft models.",
      "journal": "Invest New Drugs",
      "year": 2013,
      "pmid": "23275061",
      "doi": "10.1007/s10637-012-9912-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23275061/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39210450",
      "type": "publication",
      "title": "MST1R-targeted therapy in the battle against gallbladder cancer.",
      "journal": "Cell Biosci",
      "year": 2024,
      "pmid": "39210450",
      "doi": "10.1186/s13578-024-01290-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39210450/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:23811285",
      "type": "publication",
      "title": "RON confers lapatinib resistance in HER2-positive breast cancer cells.",
      "journal": "Cancer Lett",
      "year": 2013,
      "pmid": "23811285",
      "doi": "10.1016/j.canlet.2013.06.022",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23811285/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:22902361",
      "type": "publication",
      "title": "The short form of RON is expressed in acute myeloid leukemia and sensitizes leukemic cells to cMET inhibitors.",
      "journal": "Leukemia",
      "year": 2013,
      "pmid": "22902361",
      "doi": "10.1038/leu.2012.240",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22902361/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:23360784",
      "type": "publication",
      "title": "The RON receptor tyrosine kinase is a potential therapeutic target in Burkitt lymphoma.",
      "journal": "Cancer Biol Ther",
      "year": 2013,
      "pmid": "23360784",
      "doi": "10.4161/cbt.23718",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23360784/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:23745832",
      "type": "publication",
      "title": "Receptor tyrosine kinases MET and RON as prognostic factors in diffuse large B-cell lymphoma patients receiving R-CHOP.",
      "journal": "Cancer Sci",
      "year": 2013,
      "pmid": "23745832",
      "doi": "10.1111/cas.12215",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23745832/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:23558571",
      "type": "publication",
      "title": "MET and MST1R as prognostic factors for classical Hodgkin's lymphoma.",
      "journal": "Mod Pathol",
      "year": 2013,
      "pmid": "23558571",
      "doi": "10.1038/modpathol.2013.64",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23558571/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:20959493",
      "type": "publication",
      "title": "Synthetic lethality screens reveal RPS6 and MST1R as modifiers of insulin-like growth factor-1 receptor inhibitor activity in childhood sarcomas.",
      "journal": "Cancer Res",
      "year": 2010,
      "pmid": "20959493",
      "doi": "10.1158/0008-5472.CAN-10-1093",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20959493/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
