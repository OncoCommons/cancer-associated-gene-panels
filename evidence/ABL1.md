# ABL1 — evidence as a cancer driver

ABL1 encodes a non-receptor tyrosine kinase whose cancer role is almost entirely
structural and almost entirely haematological: the Philadelphia translocation fuses *BCR*
to *ABL1*, the chimera is constitutively active, and it is the defining lesion of chronic
myeloid leukaemia and of Ph-positive acute lymphoblastic leukaemia. It is also the
textbook druggable target — imatinib and the allosteric myristoyl-pocket inhibitor
asciminib are both approved against it — so the gene carries a `treatment` class as
strongly as it carries `onco`. Two cautions dominate this file. The recurrent *point*
mutations in ABL1 are kinase-domain **resistance** alleles that arise under therapy
rather than initiating events, so a hotspot call means "this patient's disease has
escaped a TKI", not "this is the driver". And germline ABL1 variation causes a
**congenital heart defect and skeletal malformation syndrome**, not a tumour syndrome,
so no `germline` class is recorded here however many inherited alleles the gene has.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 29 of 69 entries reach the threshold, best 399 citations (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 4 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | listed |  | CIViC: 265 evidence locus/loci (p.M263, p.M263, p.M263, p.M263, ...) |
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

### Adult solid tumours — no driver role found (low confidence)

Searched and empty. Title-level queries pairing ABL1 and its aliases with driver,
oncogene, tumour suppressor, mutation, amplification and expression returned CML, Ph+ ALL
and chemistry papers, and no adult solid-tumour cohort nominating ABL1 as a driver was
retrieved. The nearest solid-tumour result is paediatric and is recorded in that group.
The class is `none` on the strength of the searches run, not of a published negative.

### Haematological — ONCO + treatment, high confidence

This is where the gene lives. The BCR::ABL1 fusion is the initiating and sustaining
lesion of chronic myeloid leukaemia, and a single-cell and phylogenetic reconstruction has
now dated the acquisition of the fusion years to decades before diagnosis
([PMID:40205062](https://pubmed.ncbi.nlm.nih.gov/40205062/)). The same kinase reached the
clinic first: a specific BCR-ABL inhibitor produced complete haematological responses in
interferon-refractory CML ([PMID:11287972](https://pubmed.ncbi.nlm.nih.gov/11287972/)),
and the allosteric myristoyl-pocket inhibitor asciminib is active after failure of
ATP-site inhibitors ([PMID:31826340](https://pubmed.ncbi.nlm.nih.gov/31826340/),
[PMID:28329763](https://pubmed.ncbi.nlm.nih.gov/28329763/)). Beyond BCR, ABL-class fusions
to other 5' partners define a targetable subgroup of acute lymphoblastic leukaemia
([PMID:32611574](https://pubmed.ncbi.nlm.nih.gov/32611574/)). One counterweight worth
carrying: in AML1-ETO and NUP98-PMX1 leukaemias, ABL1 kinase activity behaves as a
**tumour suppressor** ([PMID:36959186](https://pubmed.ncbi.nlm.nih.gov/36959186/)), so the
direction is context-dependent even inside this group.

### Paediatric — ONCO + treatment, moderate confidence

Held on paediatric data rather than carried across. ABL-class fusion-positive
Ph-like ALL is a recognised childhood entity in which TKI addition changes management
([PMID:33242441](https://pubmed.ncbi.nlm.nih.gov/33242441/),
[PMID:33054045](https://pubmed.ncbi.nlm.nih.gov/33054045/)), and NUP214-ABL1 occurs in
childhood T-ALL ([PMID:35253360](https://pubmed.ncbi.nlm.nih.gov/35253360/)). The one
paediatric *solid* result is a dependency rather than a genomic event: ABL1 and ABL2
promote leptomeningeal dissemination of medulloblastoma
([PMID:37781087](https://pubmed.ncbi.nlm.nih.gov/37781087/)). Confidence is moderate
because the fusion evidence is strong and the solid-tumour evidence is one study.

## Events

### disruption — supporting (high)

Groups: haematological, paediatric

**Supporting**

- Phylogenetic reconstruction dates BCR::ABL1 acquisition years to decades before CML diagnosis. ([PMID:40205062](https://pubmed.ncbi.nlm.nih.gov/40205062/))
- ABL-class fusions to partners other than BCR define a TKI-targetable ALL subgroup. ([PMID:32611574](https://pubmed.ncbi.nlm.nih.gov/32611574/))
- NUP214-ABL1 in childhood T-ALL. ([PMID:35253360](https://pubmed.ncbi.nlm.nih.gov/35253360/))
- ABL-class Ph-like ALL in childhood, with targeted therapy. ([PMID:33054045](https://pubmed.ncbi.nlm.nih.gov/33054045/))

**Refuting**

- None found. Searched ABL1, ABL and BCR-ABL against passenger, artefact, false positive, reappraisal and revisited; nothing argues the fusion is not a driver.

### hotspot — mixed (moderate)

Groups: haematological, paediatric

**Supporting**

- T315I and relapse-associated kinase-domain mutations govern choice of next-line inhibitor in BCR::ABL1-positive ALL. ([PMID:39363594](https://pubmed.ncbi.nlm.nih.gov/39363594/))
- N-lobe mutants confer moderate to high resistance to asciminib. ([PMID:38643492](https://pubmed.ncbi.nlm.nih.gov/38643492/))

**Refuting**

- ABL1 kinase activity acts as a tumour suppressor in AML1-ETO and NUP98-PMX1 leukaemias, so an activating reading is not safe across all settings. ([PMID:36959186](https://pubmed.ncbi.nlm.nih.gov/36959186/))

### missense — mixed (moderate)

Groups: haematological

**Supporting**

- Kinase N-lobe missense variants confer resistance to asciminib. ([PMID:38643492](https://pubmed.ncbi.nlm.nih.gov/38643492/))

**Refuting**

- A tumour-suppressor role for ABL1 kinase activity in two fusion-driven leukaemias. ([PMID:36959186](https://pubmed.ncbi.nlm.nih.gov/36959186/))

### amplification — supporting (low)

Groups: haematological

**Supporting**

- Evidence for ABL amplification in multiple myeloma, with therapeutic implications. ([PMID:35342415](https://pubmed.ncbi.nlm.nih.gov/35342415/))

**Refuting**

- None found. No cohort arguing against ABL1 copy gain was retrieved; nobody appears to have tested it either way.

### deletion — supporting (low)

Groups: haematological

**Supporting**

- ABL1 deletion without BCR-ABL rearrangement in ETP-ALL. ([PMID:35365438](https://pubmed.ncbi.nlm.nih.gov/35365438/))

**Refuting**

- None found. No series testing recurrent homozygous ABL1 deletion was retrieved.

### germline — refuting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- none

**Refuting**

- Germline ABL1 mutations cause an autosomal dominant syndrome of congenital heart defects and skeletal malformations. ([PMID:28288113](https://pubmed.ncbi.nlm.nih.gov/28288113/))
- The expanding clinical phenotype of that syndrome, still without a tumour component. ([PMID:32643838](https://pubmed.ncbi.nlm.nih.gov/32643838/))
- A further CHDSKM case series. ([PMID:41416177](https://pubmed.ncbi.nlm.nih.gov/41416177/))

### expression — untested (low)

Groups: haematological

**Supporting**

- none

**Refuting**

- None found. Searched ABL1, ABL and BCR-ABL with expression, prognosis and overexpression; the hits measure fusion-transcript quantitation, not ABL1 expression as a driver event.

## Aliases searched

| Symbol | Returned |
| --- | --- |
| ABL1 | the primary literature; almost all of it BCR::ABL1 |
| ABL / BCR-ABL / bcr-abl | the same CML and Ph+ ALL literature under the older spellings; no additional gene biology |
| c-ABL / v-abl | the retroviral and proto-oncogene literature; historical, no new cohorts |
| CHDSKM | the congenital heart defect / skeletal malformation syndrome only — no cancer papers |
| JTK7, p150 | returned nothing relevant |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Timing and trajectory of BCR::ABL1-driven chronic myeloid leukaemia. *Nature* | 2025 | [PMID:40205062](https://pubmed.ncbi.nlm.nih.gov/40205062/) · [doi](https://doi.org/10.1038/s41586-025-08817-2) |
| 2 | ABL-class fusion positive acute lymphoblastic leukemia: can targeting ABL cure ALL? *Haematologica* | 2020 | [PMID:32611574](https://pubmed.ncbi.nlm.nih.gov/32611574/) · [doi](https://doi.org/10.3324/haematol.2020.252916) |
| 3 | NUP214-ABL1 fusion in childhood T-ALL. *Pediatr Blood Cancer* | 2022 | [PMID:35253360](https://pubmed.ncbi.nlm.nih.gov/35253360/) · [doi](https://doi.org/10.1002/pbc.29643) |
| 4 | BCR-ABL1-like acute lymphoblastic leukemia in childhood and targeted therapy. *Haematologica* | 2020 | [PMID:33054045](https://pubmed.ncbi.nlm.nih.gov/33054045/) · [doi](https://doi.org/10.3324/haematol.2018.207019) |
| 5 | Efficacy and safety of olverembatinib in adult BCR::ABL1-positive ALL with T315I mutation or relapsed/refractory disease. *Br J Haematol* | 2024 | [PMID:39363594](https://pubmed.ncbi.nlm.nih.gov/39363594/) · [doi](https://doi.org/10.1111/bjh.19804) |
| 6 | BCR::ABL1 kinase N-lobe mutants confer moderate to high degrees of resistance to asciminib. *Blood* | 2024 | [PMID:38643492](https://pubmed.ncbi.nlm.nih.gov/38643492/) · [doi](https://doi.org/10.1182/blood.2023022538) |
| 7 | ABL1 kinase as a tumor suppressor in AML1-ETO and NUP98-PMX1 leukemias. *Blood Cancer J* | 2023 | [PMID:36959186](https://pubmed.ncbi.nlm.nih.gov/36959186/) · [doi](https://doi.org/10.1038/s41408-023-00810-0) |
| 8 | Evidence for ABL Amplification in Multiple Myeloma and Therapeutic Implications. *J Oncol* | 2022 | [PMID:35342415](https://pubmed.ncbi.nlm.nih.gov/35342415/) · [doi](https://doi.org/10.1155/2022/4112016) |
| 9 | Detection of ABL1 deletion without BCR-ABL rearrangement in ETP-ALL. *Hematol Transfus Cell Ther* | 2024 | [PMID:35365438](https://pubmed.ncbi.nlm.nih.gov/35365438/) · [doi](https://doi.org/10.1016/j.htct.2022.01.016) |
| 10 | Germline mutations in ABL1 cause an autosomal dominant syndrome characterized by congenital heart defects and skeletal malformations. *Nat Genet* | 2017 | [PMID:28288113](https://pubmed.ncbi.nlm.nih.gov/28288113/) · [doi](https://doi.org/10.1038/ng.3815) |
| 11 | The expanding clinical phenotype of germline ABL1-associated congenital heart defects and skeletal malformations syndrome. *Hum Mutat* | 2020 | [PMID:32643838](https://pubmed.ncbi.nlm.nih.gov/32643838/) · [doi](https://doi.org/10.1002/humu.24075) |
| 12 | Congenital Heart Defects and Skeletal Malformations Syndrome (CHDSKM) Associated with the ABL1 Gene in a Peruvian patient: Case Report. *Clin Med Insights Cardiol* | 2025 | [PMID:41416177](https://pubmed.ncbi.nlm.nih.gov/41416177/) · [doi](https://doi.org/10.1177/11795468251406974) |
| 13 | Efficacy and safety of a specific inhibitor of the BCR-ABL tyrosine kinase in chronic myeloid leukemia. *N Engl J Med* | 2001 | [PMID:11287972](https://pubmed.ncbi.nlm.nih.gov/11287972/) · [doi](https://doi.org/10.1056/NEJM200104053441401) |
| 14 | Asciminib in Chronic Myeloid Leukemia after ABL Kinase Inhibitor Failure. *N Engl J Med* | 2019 | [PMID:31826340](https://pubmed.ncbi.nlm.nih.gov/31826340/) · [doi](https://doi.org/10.1056/NEJMoa1902328) |
| 15 | The allosteric inhibitor ABL001 enables dual targeting of BCR-ABL1. *Nature* | 2017 | [PMID:28329763](https://pubmed.ncbi.nlm.nih.gov/28329763/) · [doi](https://doi.org/10.1038/nature21702) |
| 16 | Targeted therapy or transplantation for paediatric ABL-class Ph-like acute lymphocytic leukaemia? *Lancet Haematol* | 2020 | [PMID:33242441](https://pubmed.ncbi.nlm.nih.gov/33242441/) · [doi](https://doi.org/10.1016/S2352-3026(20)30369-0) |
| 17 | ABL1 and ABL2 promote medulloblastoma leptomeningeal dissemination. *Neurooncol Adv* | 2023 | [PMID:37781087](https://pubmed.ncbi.nlm.nih.gov/37781087/) · [doi](https://doi.org/10.1093/noajnl/vdad095) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ABL1",
  "hgnc_id": "HGNC:76",
  "aliases": [
    "ABL",
    "BCR-ABL",
    "CHDSKM",
    "JTK7",
    "bcr/abl",
    "c-ABL",
    "c-ABL1",
    "p150",
    "v-abl"
  ],
  "aliases_source": "NCBI Gene GeneID:25, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "ABL1 is an established cancer gene whose lesion is structural and haematological: BCR::ABL1 and the other ABL-class fusions drive CML, Ph-positive and Ph-like ALL, and the gene is the target of imatinib and asciminib, so it is both onco and treatment. The recurrent point mutations are kinase-domain TKI-resistance alleles rather than initiating drivers, and germline ABL1 variants cause a congenital heart and skeletal syndrome rather than cancer predisposition, so no germline class is recorded.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Reviewed and empty: title-level searches of ABL1 and its aliases against driver, mutation, amplification and expression terms returned no adult solid-tumour cohort nominating the gene."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "chronic myeloid leukaemia",
        "Ph-positive acute lymphoblastic leukaemia"
      ],
      "note": "BCR::ABL1 is the initiating lesion of CML and Ph-positive ALL and the target of imatinib and asciminib, so the gene is both an oncogene and a treatment selector here; ABL1 kinase activity is nonetheless tumour-suppressive in AML1-ETO and NUP98-PMX1 leukaemias."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "Ph-like acute lymphoblastic leukaemia",
        "T-ALL",
        "medulloblastoma"
      ],
      "note": "Held on paediatric data: ABL-class fusion-positive Ph-like ALL and NUP214-ABL1 T-ALL are childhood entities in which TKI addition changes management, and the single paediatric solid result is an ABL1/ABL2 dependency in medulloblastoma dissemination rather than a genomic event."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:40205062",
        "PMID:32611574",
        "PMID:35253360",
        "PMID:33054045"
      ],
      "refuting": [],
      "note": "The reportable ABL1 event is a fusion, and it is the best-evidenced claim in the file: BCR::ABL1 defines CML and Ph-positive ALL, and non-BCR ABL-class fusions define a targetable Ph-like ALL subgroup in children. A structural call is the only event type that can see any of them."
    },
    {
      "event": "hotspot",
      "groups": [
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:39363594",
        "PMID:38643492"
      ],
      "refuting": [
        "PMID:36959186"
      ],
      "note": "Recurrent ABL1 kinase-domain substitutions are real and clinically acted on, but they are acquired resistance alleles — T315I against ATP-site inhibitors, N-lobe mutants against asciminib — so the call means the disease has escaped a drug rather than that the gene initiated it. Direction is mixed because the same kinase activity is tumour-suppressive in AML1-ETO and NUP98-PMX1 leukaemias."
    },
    {
      "event": "missense",
      "groups": [
        "haematological"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:38643492"
      ],
      "refuting": [
        "PMID:36959186"
      ],
      "note": "Every characterised somatic ABL1 missense class in cancer is a TKI-resistance allele in or around the kinase domain. Reporting it under an activating assumption is right for therapy selection and wrong as a statement about tumour initiation."
    },
    {
      "event": "amplification",
      "groups": [
        "haematological"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:35342415"
      ],
      "refuting": [],
      "note": "One report describes ABL amplification in multiple myeloma with therapeutic implications, and nothing replicates it. Amplification is not the mechanism by which this gene is known to act, so the claim rests on a single series."
    },
    {
      "event": "deletion",
      "groups": [
        "haematological"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:35365438"
      ],
      "refuting": [],
      "note": "ABL1 deletion without a BCR-ABL rearrangement has been reported in early T-cell precursor ALL, which is a loss event on a gene otherwise read as an oncogene. One case-level report is not a basis for routine reporting."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:28288113",
        "PMID:32643838",
        "PMID:41416177"
      ],
      "note": "Germline ABL1 variants cause an autosomal dominant congenital heart defect and skeletal malformation syndrome, and the phenotype is developmental rather than neoplastic. Germline predisposition here means predisposition to cancer, so this gene takes no germline class and germline reporting on it would surface a constitutional cardiac-skeletal allele."
    },
    {
      "event": "expression",
      "groups": [
        "haematological"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study was retrieved testing ABL1 transcript abundance as a reportable event in its own right. The prognostic signature work in Ph-like ALL measures a multi-gene expression signature rather than ABL1 levels. Untested rather than refuted."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 29 of 69 entries reach the threshold, best 399 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 4 supporting entries",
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
      "detail": "CIViC: 265 evidence locus/loci (p.M263, p.M263, p.M263, p.M263, ...)",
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
      "id": "PMID:40205062",
      "type": "publication",
      "title": "Timing and trajectory of BCR::ABL1-driven chronic myeloid leukaemia.",
      "journal": "Nature",
      "year": 2025,
      "pmid": "40205062",
      "doi": "10.1038/s41586-025-08817-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40205062/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:32611574",
      "type": "publication",
      "title": "ABL-class fusion positive acute lymphoblastic leukemia: can targeting ABL cure ALL?",
      "journal": "Haematologica",
      "year": 2020,
      "pmid": "32611574",
      "doi": "10.3324/haematol.2020.252916",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32611574/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35253360",
      "type": "publication",
      "title": "NUP214-ABL1 fusion in childhood T-ALL.",
      "journal": "Pediatr Blood Cancer",
      "year": 2022,
      "pmid": "35253360",
      "doi": "10.1002/pbc.29643",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35253360/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:33054045",
      "type": "publication",
      "title": "BCR-ABL1-like acute lymphoblastic leukemia in childhood and targeted therapy.",
      "journal": "Haematologica",
      "year": 2020,
      "pmid": "33054045",
      "doi": "10.3324/haematol.2018.207019",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33054045/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39363594",
      "type": "publication",
      "title": "Efficacy and safety of olverembatinib in adult BCR::ABL1-positive ALL with T315I mutation or relapsed/refractory disease.",
      "journal": "Br J Haematol",
      "year": 2024,
      "pmid": "39363594",
      "doi": "10.1111/bjh.19804",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39363594/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38643492",
      "type": "publication",
      "title": "BCR::ABL1 kinase N-lobe mutants confer moderate to high degrees of resistance to asciminib.",
      "journal": "Blood",
      "year": 2024,
      "pmid": "38643492",
      "doi": "10.1182/blood.2023022538",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38643492/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:36959186",
      "type": "publication",
      "title": "ABL1 kinase as a tumor suppressor in AML1-ETO and NUP98-PMX1 leukemias.",
      "journal": "Blood Cancer J",
      "year": 2023,
      "pmid": "36959186",
      "doi": "10.1038/s41408-023-00810-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36959186/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35342415",
      "type": "publication",
      "title": "Evidence for ABL Amplification in Multiple Myeloma and Therapeutic Implications.",
      "journal": "J Oncol",
      "year": 2022,
      "pmid": "35342415",
      "doi": "10.1155/2022/4112016",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35342415/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35365438",
      "type": "publication",
      "title": "Detection of ABL1 deletion without BCR-ABL rearrangement in ETP-ALL.",
      "journal": "Hematol Transfus Cell Ther",
      "year": 2024,
      "pmid": "35365438",
      "doi": "10.1016/j.htct.2022.01.016",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35365438/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:28288113",
      "type": "publication",
      "title": "Germline mutations in ABL1 cause an autosomal dominant syndrome characterized by congenital heart defects and skeletal malformations.",
      "journal": "Nat Genet",
      "year": 2017,
      "pmid": "28288113",
      "doi": "10.1038/ng.3815",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28288113/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:32643838",
      "type": "publication",
      "title": "The expanding clinical phenotype of germline ABL1-associated congenital heart defects and skeletal malformations syndrome.",
      "journal": "Hum Mutat",
      "year": 2020,
      "pmid": "32643838",
      "doi": "10.1002/humu.24075",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32643838/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:41416177",
      "type": "publication",
      "title": "Congenital Heart Defects and Skeletal Malformations Syndrome (CHDSKM) Associated with the ABL1 Gene in a Peruvian patient: Case Report.",
      "journal": "Clin Med Insights Cardiol",
      "year": 2025,
      "pmid": "41416177",
      "doi": "10.1177/11795468251406974",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41416177/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:11287972",
      "type": "publication",
      "title": "Efficacy and safety of a specific inhibitor of the BCR-ABL tyrosine kinase in chronic myeloid leukemia.",
      "journal": "N Engl J Med",
      "year": 2001,
      "pmid": "11287972",
      "doi": "10.1056/NEJM200104053441401",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11287972/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:31826340",
      "type": "publication",
      "title": "Asciminib in Chronic Myeloid Leukemia after ABL Kinase Inhibitor Failure.",
      "journal": "N Engl J Med",
      "year": 2019,
      "pmid": "31826340",
      "doi": "10.1056/NEJMoa1902328",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31826340/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:28329763",
      "type": "publication",
      "title": "The allosteric inhibitor ABL001 enables dual targeting of BCR-ABL1.",
      "journal": "Nature",
      "year": 2017,
      "pmid": "28329763",
      "doi": "10.1038/nature21702",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28329763/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:33242441",
      "type": "publication",
      "title": "Targeted therapy or transplantation for paediatric ABL-class Ph-like acute lymphocytic leukaemia?",
      "journal": "Lancet Haematol",
      "year": 2020,
      "pmid": "33242441",
      "doi": "10.1016/S2352-3026(20)30369-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33242441/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37781087",
      "type": "publication",
      "title": "ABL1 and ABL2 promote medulloblastoma leptomeningeal dissemination.",
      "journal": "Neurooncol Adv",
      "year": 2023,
      "pmid": "37781087",
      "doi": "10.1093/noajnl/vdad095",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37781087/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
