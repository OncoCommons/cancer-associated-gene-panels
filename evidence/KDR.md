# KDR — evidence as a cancer driver

KDR encodes VEGFR2. Nearly everything written about it concerns angiogenesis and anti-angiogenic drugs
aimed at the tumour vasculature, which is a property of the host endothelium rather than of the tumour
genome. The genuinely tumour-intrinsic evidence is much smaller: amplification in glioblastoma and
activating kinase-domain variants in angiosarcoma. Separating the two is the whole curation problem for
this gene.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent |  | in CancerMine but BELOW the threshold: 20 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 6 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | listed |  | cancerhotspots v2: codon S1037 q=0.00585; codon R1032 q=0.00585; codon C482 q=0.0558; ClinVar pathogenic: 1 locus/loci (p.P1147); CIViC: 3 evidence locus/loci (p.A1065, p.R961, p.D717) |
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

### Adult solid tumours — oncogene by amplification and activating mutation, plus treatment selector

Copy number is the better-replicated tumour-intrinsic event: PDGFRA, KIT and KDR amplification in
glioblastoma ([PMID:37610648](https://pubmed.ncbi.nlm.nih.gov/37610648/)) ([PMID:21382095](https://pubmed.ncbi.nlm.nih.gov/21382095/)), and KDR amplification associated with VEGF-induced
mTOR activation and invasiveness ([PMID:26578684](https://pubmed.ncbi.nlm.nih.gov/26578684/)). Angiosarcoma supplies the mutational evidence, with
targetable KDR variants in cardiac angiosarcoma ([PMID:39820259](https://pubmed.ncbi.nlm.nih.gov/39820259/)) and a documented response to apatinib
in a KIT- and KDR-amplified case ([PMID:29855279](https://pubmed.ncbi.nlm.nih.gov/29855279/)). Functional work shows that activating kinase-domain
substitutions such as R1051Q change signalling and metabolism ([PMID:33744390](https://pubmed.ncbi.nlm.nih.gov/33744390/)) and alter receptor
membrane dynamics ([PMID:39195235](https://pubmed.ncbi.nlm.nih.gov/39195235/)). Expression adds a prognostic association only ([PMID:26622771](https://pubmed.ncbi.nlm.nih.gov/26622771/)).

### Haematological — reviewed, nothing reportable

Reviewed and empty. What the searches returned were germline polymorphism associations with outcome
([PMID:37647140](https://pubmed.ncbi.nlm.nih.gov/37647140/)) and expression studies of the VEGF axis in leukaemia. Neither nominates a recurrent
somatic KDR lesion, so no class is set.

### Paediatric — reviewed, one case report only

Reviewed, and the only tumour-intrinsic finding is a single case: angiosarcoma of the pancreas in a child
with an activating KDR internal tandem duplication ([PMID:34224514](https://pubmed.ncbi.nlm.nih.gov/34224514/)). One case report does not support a
paediatric class, though it is consistent with the adult angiosarcoma picture.

## Events

### amplification — supporting (moderate)

Groups: adult_solid

**Supporting**

- PDGFRA, KIT and KDR amplification in glioblastoma, with heterogeneity described. ([PMID:37610648](https://pubmed.ncbi.nlm.nih.gov/37610648/))
- Population-based amplification frequencies for the same three genes. ([PMID:21382095](https://pubmed.ncbi.nlm.nih.gov/21382095/))
- KDR amplification associated with VEGF-induced mTOR activation and invasiveness. ([PMID:26578684](https://pubmed.ncbi.nlm.nih.gov/26578684/))
- Apatinib response in KIT- and KDR-amplified angiosarcoma. ([PMID:29855279](https://pubmed.ncbi.nlm.nih.gov/29855279/))

**Refuting**

- None found. Searched KDR amplification against co-amplification artefact and passenger; the 4q12 co-amplification caveat is noted above but no study calls the event spurious.

### missense — supporting (moderate)

Groups: adult_solid

**Supporting**

- Genomic profiling of cardiac angiosarcoma reveals targetable KDR variants. ([PMID:39820259](https://pubmed.ncbi.nlm.nih.gov/39820259/))
- Activated VEGFR2 by R1051Q alters energy metabolism. ([PMID:33744390](https://pubmed.ncbi.nlm.nih.gov/33744390/))
- A kinase-domain mutation alters VEGFR2 membrane dynamics. ([PMID:39195235](https://pubmed.ncbi.nlm.nih.gov/39195235/))

**Refuting**

- None found. Searched KDR missense against benign and polymorphism; the located polymorphism work concerns drug outcome rather than driver status.

### germline — supporting (low)

Groups: adult_solid

**Supporting**

- Identification of a novel pathogenic germline KDR variant in melanoma. ([PMID:26631613](https://pubmed.ncbi.nlm.nih.gov/26631613/))

**Refuting**

- None found. Searched KDR germline against predisposition and family; the remaining hits are common polymorphism association studies, not predisposition alleles.

### expression — supporting (low)

Groups: adult_solid

**Supporting**

- Prognostic significance of combined VEGFA, FLT1 and KDR mRNA expression in lung cancer. ([PMID:26622771](https://pubmed.ncbi.nlm.nih.gov/26622771/))

**Refuting**

- None found. Searched KDR expression against no prognostic value; nothing decisive located.

## Aliases searched

| Symbol | Returned |
| --- | --- |
| KDR | Primary symbol, but heavily contaminated. See the note on kdr below. |
| VEGFR2 / VEGFR-2 | The productive alias for therapeutic and functional work, though most of it concerns host endothelium rather than the tumour genome. |
| FLK1 | Mostly mouse developmental and stem-cell biology. Also collides with FLK-1, a follicular lymphoma cell line; discarded. |
| CD309 | Immunophenotyping only; no driver evidence. |
| VEGFR (unqualified) | Ambiguous and discarded. Returns VEGFR-1 and VEGFR-3 papers, including Milroy disease, which belong to other genes. |
| kdr (lower case) | Severe off-target collision. In entomology kdr means knockdown resistance to pyrethroids, so searches return Aedes, Anopheles and housefly insecticide-resistance papers. All discarded. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | PDGFRA, KIT, and KDR Gene Amplification in Glioblastoma: Heterogeneity and Clinical Significance. *Neuromolecular Med* | 2023 | [PMID:37610648](https://pubmed.ncbi.nlm.nih.gov/37610648/) · [doi](https://doi.org/10.1007/s12017-023-08749-y) |
| 2 | Amplification of the PDGFRA, KIT and KDR genes in glioblastoma: a population-based study. *Neuropathology* | 2011 | [PMID:21382095](https://pubmed.ncbi.nlm.nih.gov/21382095/) · [doi](https://doi.org/10.1111/j.1440-1789.2011.01204.x) |
| 3 | KDR Amplification Is Associated with VEGF-Induced Activation of the mTOR and Invasion Pathways but does not Predict Clinical Benefit to the VEGFR TKI Vandetanib. *Clin Cancer Res* | 2016 | [PMID:26578684](https://pubmed.ncbi.nlm.nih.gov/26578684/) · [doi](https://doi.org/10.1158/1078-0432.CCR-15-1994) |
| 4 | Apatinib treatment for KIT- and KDR-amplified angiosarcoma: a case report. *BMC Cancer* | 2018 | [PMID:29855279](https://pubmed.ncbi.nlm.nih.gov/29855279/) · [doi](https://doi.org/10.1186/s12885-018-4523-2) |
| 5 | Genomic Profiling of Cardiac Angiosarcoma Reveals Novel Targetable KDR Variants, Recurrent MED12 Mutations, and a High Burden of Germline POT1 Alterations. *Clin Cancer Res* | 2025 | [PMID:39820259](https://pubmed.ncbi.nlm.nih.gov/39820259/) · [doi](https://doi.org/10.1158/1078-0432.CCR-24-3277) |
| 6 | Expression of activated VEGFR2 by R1051Q mutation alters the energy metabolism of Sk-Mel-31 melanoma cells by increasing glutamine dependence. *Cancer Lett* | 2021 | [PMID:33744390](https://pubmed.ncbi.nlm.nih.gov/33744390/) · [doi](https://doi.org/10.1016/j.canlet.2021.03.007) |
| 7 | Mutation in the Kinase Domain Alters the VEGFR2 Membrane Dynamics. *Cells* | 2024 | [PMID:39195235](https://pubmed.ncbi.nlm.nih.gov/39195235/) · [doi](https://doi.org/10.3390/cells13161346) |
| 8 | Identification of a Novel Pathogenic Germline KDR Variant in Melanoma. *Clin Cancer Res* | 2016 | [PMID:26631613](https://pubmed.ncbi.nlm.nih.gov/26631613/) · [doi](https://doi.org/10.1158/1078-0432.CCR-15-1811) |
| 9 | Prognostic significance of combining VEGFA, FLT1 and KDR mRNA expression in lung cancer. *Oncol Lett* | 2015 | [PMID:26622771](https://pubmed.ncbi.nlm.nih.gov/26622771/) · [doi](https://doi.org/10.3892/ol.2015.3415) |
| 10 | Angiosarcoma of the Pancreas in a Pediatric Patient With an Activating KDR-Internal Tandem Duplication: A Case Report and Review of the Literature. *J Pediatr Hematol Oncol* | 2022 | [PMID:34224514](https://pubmed.ncbi.nlm.nih.gov/34224514/) · [doi](https://doi.org/10.1097/MPH.0000000000002248) |
| 11 | Association of single nucleotide variants in VEGFA and KDR with the risk and angiogenic features of diffuse large B-cell lymphoma. *Leuk Lymphoma* | 2023 | [PMID:37647140](https://pubmed.ncbi.nlm.nih.gov/37647140/) · [doi](https://doi.org/10.1080/10428194.2023.2248330) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "KDR",
  "hgnc_id": "HGNC:6307",
  "aliases": [
    "CD309",
    "FLK1",
    "VEGFR",
    "VEGFR2"
  ],
  "aliases_source": "NCBI Gene GeneID:3791, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "KDR is an established cancer gene, but its tumour-intrinsic evidence is narrow: amplification in glioblastoma and activating kinase-domain variants in angiosarcoma, where VEGFR2 inhibitors have produced responses. The far larger anti-angiogenic literature concerns VEGFR2 on host endothelium and is not evidence that KDR is altered in the tumour. One pathogenic germline KDR variant has been reported in melanoma, as a single finding.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "glioblastoma",
        "angiosarcoma"
      ],
      "note": "Amplification in glioblastoma and activating kinase-domain variants in angiosarcoma, the latter with documented VEGFR2 inhibitor responses. Most KDR literature is about host vasculature and was excluded from this judgement."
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
      "note": "Reviewed and empty. Only polymorphism-outcome associations and VEGF-axis expression studies were located, with no recurrent somatic lesion."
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
      "note": "Reviewed and empty. A single paediatric pancreatic angiosarcoma with an activating KDR internal tandem duplication is the only tumour-intrinsic finding."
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
        "PMID:37610648",
        "PMID:21382095",
        "PMID:26578684",
        "PMID:29855279"
      ],
      "refuting": [],
      "note": "KDR amplification recurs in glioblastoma as part of the 4q12 amplicon with PDGFRA and KIT, which means it is often co-amplified rather than independently selected. The angiosarcoma case adds a therapeutic consequence."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:39820259",
        "PMID:33744390",
        "PMID:39195235"
      ],
      "refuting": [],
      "note": "Activating kinase-domain substitutions are described in angiosarcoma and characterised functionally. The evidence is mechanistic plus a genomic profiling series rather than a large cohort."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:26631613"
      ],
      "refuting": [],
      "note": "A single report identifies a pathogenic germline KDR variant in melanoma. It is unreplicated in the material located here, so the confidence is low."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:26622771"
      ],
      "refuting": [],
      "note": "A combined VEGFA, FLT1 and KDR expression signature carries prognostic value in lung cancer. This reflects tumour vascularity rather than a tumour-intrinsic genomic event."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 20 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 6 supporting entries",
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
      "detail": "cancerhotspots v2: codon S1037 q=0.00585; codon R1032 q=0.00585; codon C482 q=0.0558; ClinVar pathogenic: 1 locus/loci (p.P1147); CIViC: 3 evidence locus/loci (p.A1065, p.R961, p.D717)",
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
      "id": "PMID:37610648",
      "type": "publication",
      "title": "PDGFRA, KIT, and KDR Gene Amplification in Glioblastoma: Heterogeneity and Clinical Significance.",
      "journal": "Neuromolecular Med",
      "year": 2023,
      "pmid": "37610648",
      "doi": "10.1007/s12017-023-08749-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37610648/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:21382095",
      "type": "publication",
      "title": "Amplification of the PDGFRA, KIT and KDR genes in glioblastoma: a population-based study.",
      "journal": "Neuropathology",
      "year": 2011,
      "pmid": "21382095",
      "doi": "10.1111/j.1440-1789.2011.01204.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21382095/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:26578684",
      "type": "publication",
      "title": "KDR Amplification Is Associated with VEGF-Induced Activation of the mTOR and Invasion Pathways but does not Predict Clinical Benefit to the VEGFR TKI Vandetanib.",
      "journal": "Clin Cancer Res",
      "year": 2016,
      "pmid": "26578684",
      "doi": "10.1158/1078-0432.CCR-15-1994",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26578684/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:29855279",
      "type": "publication",
      "title": "Apatinib treatment for KIT- and KDR-amplified angiosarcoma: a case report.",
      "journal": "BMC Cancer",
      "year": 2018,
      "pmid": "29855279",
      "doi": "10.1186/s12885-018-4523-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29855279/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39820259",
      "type": "publication",
      "title": "Genomic Profiling of Cardiac Angiosarcoma Reveals Novel Targetable KDR Variants, Recurrent MED12 Mutations, and a High Burden of Germline POT1 Alterations.",
      "journal": "Clin Cancer Res",
      "year": 2025,
      "pmid": "39820259",
      "doi": "10.1158/1078-0432.CCR-24-3277",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39820259/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:33744390",
      "type": "publication",
      "title": "Expression of activated VEGFR2 by R1051Q mutation alters the energy metabolism of Sk-Mel-31 melanoma cells by increasing glutamine dependence.",
      "journal": "Cancer Lett",
      "year": 2021,
      "pmid": "33744390",
      "doi": "10.1016/j.canlet.2021.03.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33744390/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39195235",
      "type": "publication",
      "title": "Mutation in the Kinase Domain Alters the VEGFR2 Membrane Dynamics.",
      "journal": "Cells",
      "year": 2024,
      "pmid": "39195235",
      "doi": "10.3390/cells13161346",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39195235/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:26631613",
      "type": "publication",
      "title": "Identification of a Novel Pathogenic Germline KDR Variant in Melanoma.",
      "journal": "Clin Cancer Res",
      "year": 2016,
      "pmid": "26631613",
      "doi": "10.1158/1078-0432.CCR-15-1811",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26631613/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:26622771",
      "type": "publication",
      "title": "Prognostic significance of combining VEGFA, FLT1 and KDR mRNA expression in lung cancer.",
      "journal": "Oncol Lett",
      "year": 2015,
      "pmid": "26622771",
      "doi": "10.3892/ol.2015.3415",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26622771/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34224514",
      "type": "publication",
      "title": "Angiosarcoma of the Pancreas in a Pediatric Patient With an Activating KDR-Internal Tandem Duplication: A Case Report and Review of the Literature.",
      "journal": "J Pediatr Hematol Oncol",
      "year": 2022,
      "pmid": "34224514",
      "doi": "10.1097/MPH.0000000000002248",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34224514/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37647140",
      "type": "publication",
      "title": "Association of single nucleotide variants in VEGFA and KDR with the risk and angiogenic features of diffuse large B-cell lymphoma.",
      "journal": "Leuk Lymphoma",
      "year": 2023,
      "pmid": "37647140",
      "doi": "10.1080/10428194.2023.2248330",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37647140/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
