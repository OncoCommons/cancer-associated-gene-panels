# ARID1B — evidence as a cancer driver

ARID1B encodes BAF250b, the subunit that is mutually exclusive with ARID1A in the canonical BAF complex. It is the paralogue, and most of what people know about it is not a tumour-suppressor claim at all: ARID1B is the number one gene preferentially required for survival of *ARID1A*-mutant cancer cells, which is a dependency rather than a driver role. There is nonetheless direct evidence that ARID1B is itself inactivated in cancer — 13% of microsatellite-unstable colorectal cancers, and deletions and sequence alterations in 11% of neuroblastomas (shared with ARID1A in the same cohort). The tumour-suppressor call is defensible, but at roughly a third of ARID1A's mutation frequency and with a specific wrinkle: ARID1A-deficient tumours retain at least one functional ARID1B allele, so complete ARID1B loss is not what tumours select for. The germline class is the one claim here that is positively contradicted: germline ARID1B causes Coffin–Siris syndrome, and the systematic study of cancer risk in that syndrome found support only for ARID1A.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Aliases searched

| Alias | Searched | Result |
| --- | --- | --- |
| ARID1B (HGNC) | yes | the primary cancer literature used below |
| BAF250B | yes | same papers, protein name |
| SMARCF2, OSA2, P250R, 6A3-5, ELD/OSA1, DAN15 | yes | nothing additional relevant to cancer |
| BRIGHT | yes | **trap**: this symbol is also used for ARID3A (the B-cell regulator); hits under it were checked and none is about ARID1B |
| CSS1, MRD12 | yes | the Coffin–Siris / intellectual-disability allelic series, which supplies the germline evidence below |

Alias list from NCBI Gene GeneID:57492, read 2026-12-08. One further read-across trap was caught and excluded during searching: PubMed returns papers on **JARID1B** (KDM5B, "Jumonji/Arid1b") for ARID1B queries, and those are a different gene entirely.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 8 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 15 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon G966 q=0.0223; codon Q1179 q=0.0366; codon T1652 q=0.0938 |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — TSG, moderate confidence

The direct adult evidence is a systematic survey of the ARID family in microsatellite-unstable colorectal cancer, which found ARID1B mutated in 6 of 46 tumours (13%), with mutations distributed along the entire length of the gene and the selection criterion requiring at least one nonsense or splice-site event ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/)). That is a real inactivation signal, and it is from the same cohort in which ARID1A reached 39%, which puts the two in proportion. The TCGA PanCancer consensus analysis ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)) is the natural place to look for replication, though its per-gene list was not re-derived here; the caution of Lawrence 2013 applies with some force here, because ARID1B is a long gene and 13% in a single MSI-enriched series is exactly the shape of claim that paper warns about ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

The most robust ARID1B finding in adult cancer is not a driver claim at all. A broad screen identified ARID1B as the gene most preferentially required for survival of ARID1A-mutant cancer cell lines, with ARID1B loss destabilising SWI/SNF; crucially, the authors report that ARID1A-deficient cancers retain at least one functional ARID1B allele ([PMID:24562383](https://pubmed.ncbi.nlm.nih.gov/24562383/)), and knockdown selectively radiosensitises ARID1A-mutant colorectal lines ([PMID:31796878](https://pubmed.ncbi.nlm.nih.gov/31796878/)). This is preclinical target biology, not an approved or trialled therapy, so it does **not** earn a `treatment` class here — but it does mean a curator should read "ARID1B is a cancer gene" carefully, because the dominant published role is as a dependency of tumours driven by something else.

No adult germline predisposition cohort was found. A title-restricted search for `(ARHGAP35 OR ARHGEF12 OR ARID1B)[Title] AND (germline OR predisposition OR hereditary)[Title]` returned nothing at all.

### Haematological — TSG, low confidence

A tumour-suppressor call in haematological disease, built on the usual loss-of-function events, does not fit the published evidence well. The recurrent, characterised event is an **ARID1B::ZNF384 fusion** in precursor B-cell ALL, found in 1 of 7 ZNF384-rearranged cases in a 240-patient paediatric series and confirmed by FISH and RNA sequencing ([PMID:27392123](https://pubmed.ncbi.nlm.nih.gov/27392123/)); ZNF384 rearrangements are an established oncogenic mechanism in which the partner gene supplies a transactivation domain, which is the opposite of tumour suppression. The only mutation-and-outcome study found is a 20-patient newly diagnosed myeloma cohort in which ARID1B mutations associated with progression-free survival ([PMID:39536425](https://pubmed.ncbi.nlm.nih.gov/39536425/)) — too small to carry a class on its own. The group is genuinely assessed and ARID1B is genuinely a haematological cancer gene; the disagreement is about mechanism, and the haematological reporting rule may be better built around the fusion than around loss of function.

### Paediatric — TSG, moderate confidence

Sausen and colleagues' integrated analysis of 71 neuroblastomas found chromosomal deletions and sequence alterations of ARID1A **and ARID1B** in 11% of tumours, associated with early treatment failure and decreased survival ([PMID:23202128](https://pubmed.ncbi.nlm.nih.gov/23202128/)). This is a direct ARID1B observation, not borrowed from the paralogue, and it is the strongest single piece of evidence for the gene in any group. Reporting deletion alongside the full loss-of-function set matches this cohort well.

Germline ARID1B is a different story and the panels should not read it as predisposition. De novo truncating ARID1B mutations and deletions cause Coffin–Siris syndrome and are a common cause of intellectual disability and speech impairment ([PMID:22426309](https://pubmed.ncbi.nlm.nih.gov/22426309/)). The one systematic analysis of cancer risk across Coffin–Siris genes — a literature review plus a 376-patient registry — concluded that the hepatoblastoma association holds for ARID1A and that there is insufficient evidence to support any other CSS gene–cancer association ([PMID:39669229](https://pubmed.ncbi.nlm.nih.gov/39669229/)). Reporting a germline ARID1B truncating variant as a cancer predisposition finding would, on current evidence, be wrong.

## Events

### hotspot — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- None found.

**Refuting**

- None found as a dedicated study. The closest observation is that ARID1B mutations in MSI colorectal cancer are distributed along the entire length of the gene, which is incompatible with a hotspot but was not the paper's question ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/)).

### missense — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- None found that isolates a missense contribution.

**Refuting**

- None found.

### truncating — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Inactivating ARID1B mutations in 6 of 46 (13%) microsatellite-unstable colorectal cancers. ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/))

**Refuting**

- None found. Searched for `passenger`, `false positive`, `reappraisal`, `revisited` and `controversy` in the title alongside ARID1B; no hits.

### disruption — mixed (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Structural alterations and chromosomal deletions of ARID1B in 11% of neuroblastomas. ([PMID:23202128](https://pubmed.ncbi.nlm.nih.gov/23202128/))

**Refuting**

- The recurrent structural ARID1B event in B-ALL is a ZNF384 fusion in which ARID1B is the partner gene — a gain-of-function rearrangement, not gene-body disruption of a tumour suppressor. ([PMID:27392123](https://pubmed.ncbi.nlm.nih.gov/27392123/))

### deletion — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Chromosomal deletions of ARID1B in neuroblastoma, associated with early treatment failure. ([PMID:23202128](https://pubmed.ncbi.nlm.nih.gov/23202128/))

**Refuting**

- None found, but note the countervailing observation that ARID1A-deficient cancers retain at least one functional ARID1B allele, so biallelic ARID1B loss is not generally selected for ([PMID:24562383](https://pubmed.ncbi.nlm.nih.gov/24562383/)).

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

### germline — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. The germline ARID1B literature is Coffin–Siris syndrome and intellectual disability, a neurodevelopmental phenotype ([PMID:22426309](https://pubmed.ncbi.nlm.nih.gov/22426309/)).

**Refuting**

- A literature review plus 376-patient Coffin–Siris registry concluded the cancer association holds for ARID1A and that there is insufficient evidence for any other CSS gene, ARID1B included. ([PMID:39669229](https://pubmed.ncbi.nlm.nih.gov/39669229/))

## Sources

Resolved through PubMed on 2026-12-08.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Integrated genomic analyses identify ARID1A and ARID1B alterations in the childhood cancer neuroblastoma. *Nat Genet* | 2013 | [PMID:23202128](https://pubmed.ncbi.nlm.nih.gov/23202128/) · [doi](https://doi.org/10.1038/ng.2493) |
| 2 | Exome sequencing reveals frequent inactivating mutations in ARID1A, ARID1B, ARID2 and ARID4A in microsatellite unstable colorectal cancer. *Int J Cancer* | 2014 | [PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/) · [doi](https://doi.org/10.1002/ijc.28705) |
| 3 | ARID1B is a specific vulnerability in ARID1A-mutant cancers. *Nat Med* | 2014 | [PMID:24562383](https://pubmed.ncbi.nlm.nih.gov/24562383/) · [doi](https://doi.org/10.1038/nm.3480) |
| 4 | Targeting ARID1A-mutant colorectal cancer: depletion of ARID1B increases radiosensitivity and modulates DNA damage response. *Sci Rep* | 2019 | [PMID:31796878](https://pubmed.ncbi.nlm.nih.gov/31796878/) · [doi](https://doi.org/10.1038/s41598-019-54757-z) |
| 5 | Mutations in SWI/SNF chromatin remodeling complex gene ARID1B cause Coffin-Siris syndrome. *Nat Genet* | 2012 | [PMID:22426309](https://pubmed.ncbi.nlm.nih.gov/22426309/) · [doi](https://doi.org/10.1038/ng.2217) |
| 6 | Coffin-Siris syndrome and cancer susceptibility. *Genet Med Open* | 2023 | [PMID:39669229](https://pubmed.ncbi.nlm.nih.gov/39669229/) · [doi](https://doi.org/10.1016/j.gimo.2023.100818) |
| 7 | Frequency and outcome of pediatric acute lymphoblastic leukemia with ZNF384 gene rearrangements including a novel translocation resulting in an ARID1B/ZNF384 gene fusion. *Pediatr Blood Cancer* | 2016 | [PMID:27392123](https://pubmed.ncbi.nlm.nih.gov/27392123/) · [doi](https://doi.org/10.1002/pbc.26116) |
| 8 | Mutations of ARID1B, PIK3C2B, KMT2B, and FAT1 genes influence clinical outcome in newly diagnosed myeloma. *Cancer Genet* | 2024 | [PMID:39536425](https://pubmed.ncbi.nlm.nih.gov/39536425/) · [doi](https://doi.org/10.1016/j.cancergen.2024.11.001) |
| 9 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ARID1B",
  "hgnc_id": "HGNC:18040",
  "aliases": [
    "BAF250B",
    "SMARCF2",
    "OSA2",
    "P250R",
    "BRIGHT",
    "6A3-5",
    "ELD/OSA1",
    "DAN15",
    "CSS1",
    "MRD12"
  ],
  "aliases_source": "NCBI Gene GeneID:57492, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ARID1B is a genuine but much less frequently mutated tumour suppressor than its paralogue ARID1A, with direct evidence from MSI colorectal cancer and neuroblastoma; its better-known role is as the synthetic-lethal dependency of ARID1A-mutant cells, which is the opposite of a tumour-suppressor claim. Germline ARID1B causes Coffin-Siris syndrome, but the one systematic analysis of cancer risk in that syndrome found no support for an ARID1B-cancer association.",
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
        "microsatellite-unstable colorectal carcinoma"
      ],
      "note": "Inactivating ARID1B mutations in 13% of MSI colorectal cancers support the TSG call, but the frequency is a third of ARID1A's in the same cohort and ARID1A-deficient tumours retain at least one functional ARID1B allele, so the TSG label is directionally right while being much weaker than the paralogue's; a germline class here has no supporting adult cohort."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "B-cell acute lymphoblastic leukaemia",
        "multiple myeloma"
      ],
      "note": "The clearest haematological ARID1B event is an ARID1B::ZNF384 fusion in paediatric B-ALL, which makes ARID1B a fusion partner rather than a tumour suppressor, and the only mutation cohort found is 20 myeloma patients; the haematological TSG call is therefore poorly matched to the published mechanism."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "neuroblastoma"
      ],
      "note": "Chromosomal deletions and sequence alterations of ARID1B, reported together with ARID1A in 11% of 71 neuroblastomas and associated with early treatment failure, support the paediatric TSG call; germline ARID1B causes Coffin-Siris syndrome but the systematic cancer-risk analysis of that syndrome found evidence only for ARID1A."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No published analysis nominates a recurrent ARID1B codon, and the MSI colorectal cohort describes ARID1B mutations as distributed along the entire length of the gene. The flag is carried without a gene-specific basis rather than contradicted by a dedicated study."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The cohorts that report ARID1B mutations select on inactivating events and do not separate a missense contribution. Nothing found here tests whether an isolated ARID1B missense variant is a driver."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:24382590"
      ],
      "refuting": [],
      "note": "ARID1B was inactivated in 13% of 46 microsatellite-unstable colorectal cancers, with the selection requiring at least one nonsense or splice-site event. The cohort is a single MSI-enriched series, so the claim is sound in direction but not broadly replicated."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:23202128"
      ],
      "refuting": [
        "PMID:27392123"
      ],
      "note": "Structural alterations of ARID1B are documented in neuroblastoma alongside ARID1A. In B-cell ALL the recurrent structural event is an ARID1B::ZNF384 fusion in which ARID1B acts as a rearrangement partner, which is a gain-of-function mechanism and not the loss the TSG label predicts."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:23202128"
      ],
      "refuting": [],
      "note": "Chromosomal deletions removing ARID1B were found in neuroblastoma and were associated with early treatment failure and decreased survival. The adult deletion evidence is weaker; ARID1A-mutant tumours are reported to retain a functional ARID1B allele, which argues against complete ARID1B loss being well tolerated."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study found here tests focal ARID1B amplification."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:39669229"
      ],
      "note": "De novo germline ARID1B truncating variants and deletions cause Coffin-Siris syndrome, a neurodevelopmental disorder. The one systematic study of cancer risk across Coffin-Siris genes found evidence only for ARID1A-hepatoblastoma and stated there is insufficient evidence for any other CSS gene-cancer association."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 8 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 15 supporting entries",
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
      "detail": "cancerhotspots v2: codon G966 q=0.0223; codon Q1179 q=0.0366; codon T1652 q=0.0938",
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
      "id": "PMID:23202128",
      "type": "publication",
      "title": "Integrated genomic analyses identify ARID1A and ARID1B alterations in the childhood cancer neuroblastoma.",
      "journal": "Nature genetics",
      "year": 2013,
      "pmid": "23202128",
      "doi": "10.1038/ng.2493",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23202128/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24382590",
      "type": "publication",
      "title": "Exome sequencing reveals frequent inactivating mutations in ARID1A, ARID1B, ARID2 and ARID4A in microsatellite unstable colorectal cancer.",
      "journal": "International journal of cancer",
      "year": 2014,
      "pmid": "24382590",
      "doi": "10.1002/ijc.28705",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24382590/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24562383",
      "type": "publication",
      "title": "ARID1B is a specific vulnerability in ARID1A-mutant cancers.",
      "journal": "Nature medicine",
      "year": 2014,
      "pmid": "24562383",
      "doi": "10.1038/nm.3480",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24562383/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31796878",
      "type": "publication",
      "title": "Targeting ARID1A-mutant colorectal cancer: depletion of ARID1B increases radiosensitivity and modulates DNA damage response.",
      "journal": "Scientific reports",
      "year": 2019,
      "pmid": "31796878",
      "doi": "10.1038/s41598-019-54757-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31796878/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22426309",
      "type": "publication",
      "title": "Mutations in SWI/SNF chromatin remodeling complex gene ARID1B cause Coffin-Siris syndrome.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "22426309",
      "doi": "10.1038/ng.2217",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22426309/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39669229",
      "type": "publication",
      "title": "Coffin-Siris syndrome and cancer susceptibility.",
      "journal": "Genetics in medicine open",
      "year": 2023,
      "pmid": "39669229",
      "doi": "10.1016/j.gimo.2023.100818",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39669229/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27392123",
      "type": "publication",
      "title": "Frequency and outcome of pediatric acute lymphoblastic leukemia with ZNF384 gene rearrangements including a novel translocation resulting in an ARID1B/ZNF384 gene fusion.",
      "journal": "Pediatric blood & cancer",
      "year": 2016,
      "pmid": "27392123",
      "doi": "10.1002/pbc.26116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27392123/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39536425",
      "type": "publication",
      "title": "Mutations of ARID1B, PIK3C2B, KMT2B, and FAT1 genes influence clinical outcome in newly diagnosed myeloma.",
      "journal": "Cancer genetics",
      "year": 2024,
      "pmid": "39536425",
      "doi": "10.1016/j.cancergen.2024.11.001",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39536425/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29625053",
      "type": "publication",
      "title": "Comprehensive Characterization of Cancer Driver Genes and Mutations.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    }
  ]
}
```
