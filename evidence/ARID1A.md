# ARID1A — evidence as a cancer driver

ARID1A encodes BAF250a, the DNA-binding subunit that defines the canonical BAF form of the SWI/SNF chromatin-remodelling complex. It is one of the most frequently mutated tumour suppressors in human cancer: two independent 2010 cohorts found inactivating mutations in roughly half of ovarian clear cell carcinomas, and frequent inactivation followed in gastric, microsatellite-unstable colorectal, endometrioid and other carcinomas. The tumour-suppressor call is the right one. The caveats are about *which events* should be reported rather than about the gene. The mutation spectrum is dispersed loss-of-function, so hotspot reporting has nothing behind it; amplification reporting would be applied to a gene whose entire literature is loss; and germline reporting is supported, but for de novo Coffin–Siris variants causing hepatoblastoma risk **in children**, not in adults.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Aliases searched

| Alias | Searched | Result |
| --- | --- | --- |
| ARID1A (HGNC) | yes | the whole primary literature; used for every query below |
| BAF250 / BAF250a | yes | same papers, used as the protein name in immunohistochemistry work ([PMID:20942669](https://pubmed.ncbi.nlm.nih.gov/20942669/)) |
| SMARCF1 | yes | nothing additional; the symbol is historical and not used in the cancer cohorts |
| C1orf4, B120, BM029, OSA1, P270, ELD | yes | nothing relevant to cancer |
| CSS2, MRD14 | yes | the Coffin–Siris / intellectual-disability allelic series, which led to the hepatoblastoma literature below |

Alias list from NCBI Gene GeneID:8289, read 2026-12-08.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | TSG | Tumor_Suppressor; 11 of 41 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 86 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon R693 q=8.62e-10; codon Q1142 q=0.0367; codon R1276 q=1.09e-08; codon R1335 q=4.98e-06 (+6 more); CIViC: 1 evidence locus/loci (p.Q456) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — TSG, high confidence

Jones and colleagues sequenced eight ovarian clear cell carcinomas and validated in 42, finding ARID1A mutated in 57%; they state explicitly that the nature and pattern of the mutations indicate a tumour-suppressor rather than an oncogene ([PMID:20826764](https://pubmed.ncbi.nlm.nih.gov/20826764/)). In parallel, Wiegand and colleagues found mutations in 46% of 119 ovarian clear cell and 30% of 33 endometrioid carcinomas, none in high-grade serous, with concordant loss of BAF250a protein and the same loss present in contiguous atypical endometriosis ([PMID:20942669](https://pubmed.ncbi.nlm.nih.gov/20942669/)). Gastric cancer followed, with inactivating mutation or protein deficiency in 83% of MSI and 73% of EBV-positive tumours ([PMID:22037554](https://pubmed.ncbi.nlm.nih.gov/22037554/)), and MSI colorectal cancer at 39% ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/)). The panels' TSG call is correct and does not need qualifying. The TCGA PanCancer consensus driver analysis ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)) is the standard cross-check for a claim of this kind; its per-gene list was not re-derived here, so this review rests on the primary cohorts above rather than on that catalogue.

The germline class in this group is a different matter. A title-restricted PubMed search for `ARID1A[Title] AND germline[Title]` returns a single case report, not a predisposition cohort, and the one systematic treatment of germline ARID1A and cancer risk concludes the association is with hepatoblastoma in children ([PMID:39669229](https://pubmed.ncbi.nlm.nih.gov/39669229/)). Nothing found here supports reporting ARID1A as an adult predisposition gene.

### Haematological — TSG, moderate confidence

The haematological call is real but thinner and lymphoid rather than myeloid. Exome sequencing of follicular lymphoma identified ARID1A among the recurrently mutated genes at 11% of cases, and found ARID1A and EZH2 mutations largely mutually exclusive with linker-histone mutations, placing it inside the epigenetic-deregulation programme of that disease ([PMID:24435047](https://pubmed.ncbi.nlm.nih.gov/24435047/)). The TSG call is therefore supported in direction, but by one cohort in one entity; anyone reading "haematological" as covering AML should know that the AML literature found here is expression-correlation and cell-line work rather than a driver cohort.

### Paediatric — TSG and germline, moderate confidence

Sausen and colleagues sequenced 71 neuroblastomas and found chromosomal deletions and sequence alterations of ARID1A and ARID1B in 11%, associated with early treatment failure and decreased survival ([PMID:23202128](https://pubmed.ncbi.nlm.nih.gov/23202128/)). Functional work supports a causal reading: disruption of ARID1A homologues in zebrafish accelerates onset and increases penetrance of MYCN-driven neuroblastoma, and the authors describe it as a haploinsufficient tumour suppressor ([PMID:32832616](https://pubmed.ncbi.nlm.nih.gov/32832616/)). This is a genuine paediatric finding, not an adult call carried across.

The germline story belongs here rather than in the adult row. De novo monoallelic germline ARID1A variants cause Coffin–Siris syndrome, and a review of the literature plus a 376-patient registry estimated hepatoblastoma prevalence in ARID1A-CSS at 3.6% (95% CI 0.79–10.4%), above the 1% threshold usually used to justify surveillance ([PMID:39669229](https://pubmed.ncbi.nlm.nih.gov/39669229/)); an earlier case report and review made the same argument ([PMID:36049608](https://pubmed.ncbi.nlm.nih.gov/36049608/)). Leaving germline reporting off in paediatric disease looks, on this evidence, like the gap worth closing — the mirror image of setting it in adults, where the support is absent.

## Events

### hotspot — refuting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- None found.

**Refuting**

- The discovery cohort states the nature and pattern of ARID1A mutations indicate a tumour suppressor, i.e. dispersed inactivation rather than recurrent positional change. ([PMID:20826764](https://pubmed.ncbi.nlm.nih.gov/20826764/))
- In MSI colorectal cancer, ARID1A mutations are distributed along the entire length of the gene, distinguishing it from typical MSI target genes. ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/))

### missense — mixed (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Missense variants appear alongside truncating ones in the ovarian cohorts, with loss of BAF250a tracking mutation status. ([PMID:20942669](https://pubmed.ncbi.nlm.nih.gov/20942669/))
- Missense mutations are part of the inactivating spectrum reported in MSI colorectal cancer. ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/))

**Refuting**

- The interpretable, mechanism-defining class is truncating; the mutation pattern argument for tumour suppression rests on nonsense and frameshift events rather than missense. ([PMID:20826764](https://pubmed.ncbi.nlm.nih.gov/20826764/))

### truncating — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- 57% of ovarian clear cell carcinomas carry inactivating ARID1A mutations. ([PMID:20826764](https://pubmed.ncbi.nlm.nih.gov/20826764/))
- 46% of 119 ovarian clear cell and 30% of 33 endometrioid carcinomas, with concordant BAF250a loss. ([PMID:20942669](https://pubmed.ncbi.nlm.nih.gov/20942669/))
- Inactivating mutation or protein deficiency in 83% of MSI and 73% of EBV-positive gastric cancers. ([PMID:22037554](https://pubmed.ncbi.nlm.nih.gov/22037554/))
- 39% of microsatellite-unstable colorectal cancers. ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/))
- 11% of follicular lymphomas, in the haematological setting. ([PMID:24435047](https://pubmed.ncbi.nlm.nih.gov/24435047/))

**Refuting**

- None found. Searched `ARID1A[Title] AND (passenger OR reappraisal OR revisited OR amplification)[Title]`, which returned two papers neither of which disputes the driver role.

### disruption — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Whole-genome and genome-wide rearrangement analysis of neuroblastoma identified chromosomal deletions and structural alterations of ARID1A. ([PMID:23202128](https://pubmed.ncbi.nlm.nih.gov/23202128/))

**Refuting**

- None found.

### deletion — supporting (moderate)

Groups: adult_solid, haematological

**Supporting**

- Chromosomal deletions of ARID1A in 11% of neuroblastomas, with ARID1B. ([PMID:23202128](https://pubmed.ncbi.nlm.nih.gov/23202128/))

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. Searched `ARID1A[Title] AND amplification[Title]`; the two hits concern ZNF217 and SMARCE1/ERBB2 co-amplification, not ARID1A amplification. The absence is informative in context: the single-cohort recurrence caution of Lawrence 2013 does not even apply here, because no cohort has nominated ARID1A amplification in the first place ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### germline — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Hepatoblastoma prevalence in ARID1A-Coffin–Siris syndrome estimated at 3.6%, above the threshold for surveillance. ([PMID:39669229](https://pubmed.ncbi.nlm.nih.gov/39669229/))
- Case report and review arguing ARID1A-CSS belongs among hepatoblastoma predisposition syndromes. ([PMID:36049608](https://pubmed.ncbi.nlm.nih.gov/36049608/))

**Refuting**

- The same systematic analysis found no support for an adult cancer predisposition role for germline ARID1A, which is the setting in which germline reporting would apply. ([PMID:39669229](https://pubmed.ncbi.nlm.nih.gov/39669229/))

## Sources

Resolved through PubMed on 2026-12-08.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Frequent mutations of chromatin remodeling gene ARID1A in ovarian clear cell carcinoma. *Science* | 2010 | [PMID:20826764](https://pubmed.ncbi.nlm.nih.gov/20826764/) · [doi](https://doi.org/10.1126/science.1196333) |
| 2 | ARID1A mutations in endometriosis-associated ovarian carcinomas. *N Engl J Med* | 2010 | [PMID:20942669](https://pubmed.ncbi.nlm.nih.gov/20942669/) · [doi](https://doi.org/10.1056/NEJMoa1008433) |
| 3 | Exome sequencing identifies frequent mutation of ARID1A in molecular subtypes of gastric cancer. *Nat Genet* | 2011 | [PMID:22037554](https://pubmed.ncbi.nlm.nih.gov/22037554/) · [doi](https://doi.org/10.1038/ng.982) |
| 4 | Exome sequencing reveals frequent inactivating mutations in ARID1A, ARID1B, ARID2 and ARID4A in microsatellite unstable colorectal cancer. *Int J Cancer* | 2014 | [PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/) · [doi](https://doi.org/10.1002/ijc.28705) |
| 5 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 6 | Mutations in linker histone genes HIST1H1 B, C, D, and E; OCT2 (POU2F2); IRF8; and ARID1A underlying the pathogenesis of follicular lymphoma. *Blood* | 2014 | [PMID:24435047](https://pubmed.ncbi.nlm.nih.gov/24435047/) · [doi](https://doi.org/10.1182/blood-2013-05-500264) |
| 7 | Integrated genomic analyses identify ARID1A and ARID1B alterations in the childhood cancer neuroblastoma. *Nat Genet* | 2013 | [PMID:23202128](https://pubmed.ncbi.nlm.nih.gov/23202128/) · [doi](https://doi.org/10.1038/ng.2493) |
| 8 | ARID1A loss in neuroblastoma promotes the adrenergic-to-mesenchymal transition by regulating enhancer-mediated gene expression. *Sci Adv* | 2020 | [PMID:32832616](https://pubmed.ncbi.nlm.nih.gov/32832616/) · [doi](https://doi.org/10.1126/sciadv.aaz3440) |
| 9 | Coffin-Siris syndrome and cancer susceptibility. *Genet Med Open* | 2023 | [PMID:39669229](https://pubmed.ncbi.nlm.nih.gov/39669229/) · [doi](https://doi.org/10.1016/j.gimo.2023.100818) |
| 10 | "Cancer in ARID1A-Coffin-Siris syndrome: Review and report of a child with hepatoblastoma". *Eur J Med Genet* | 2022 | [PMID:36049608](https://pubmed.ncbi.nlm.nih.gov/36049608/) · [doi](https://doi.org/10.1016/j.ejmg.2022.104600) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ARID1A",
  "hgnc_id": "HGNC:11110",
  "aliases": [
    "BAF250",
    "BAF250a",
    "SMARCF1",
    "C1orf4",
    "OSA1",
    "P270",
    "B120",
    "BM029",
    "ELD",
    "CSS2",
    "MRD14"
  ],
  "aliases_source": "NCBI Gene GeneID:8289, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ARID1A is one of the most frequently mutated tumour suppressors in human cancer, inactivated by dispersed truncating mutations in ovarian clear-cell, endometrioid, gastric and MSI colorectal carcinoma, and it is also a real driver in neuroblastoma and follicular lymphoma. The panels' TSG call is right; their somatic hotspot and focal amplification flags are not supported, and the germline evidence is for de novo ARID1A-Coffin-Siris hepatoblastoma risk in children, not for adult predisposition.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "ovarian clear cell carcinoma",
        "ovarian endometrioid carcinoma",
        "gastric carcinoma",
        "microsatellite-unstable colorectal carcinoma"
      ],
      "note": "Dispersed inactivating mutations with loss of BAF250a protein in 46-57% of ovarian clear cell carcinoma, 83% of MSI gastric cancer and 39% of MSI colorectal cancer put the TSG call beyond doubt; a germline class in adult solid tumours is not supported by any adult predisposition cohort found here."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "follicular lymphoma"
      ],
      "note": "Exome sequencing of follicular lymphoma found ARID1A mutated in 11% of cases and largely mutually exclusive with linker-histone mutations, which supports the haematological TSG call, though the evidence rests on a single lymphoid cohort rather than the myeloid disease the group label might suggest."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "neuroblastoma",
        "hepatoblastoma"
      ],
      "note": "Deletions and sequence alterations of ARID1A (with ARID1B) occur in 11% of neuroblastomas and predict early treatment failure, and zebrafish work shows ARID1A is a haploinsufficient suppressor in MYCN-driven disease; separately, de novo germline ARID1A variants causing Coffin-Siris syndrome carry an estimated 3.6% hepatoblastoma risk, which paediatric germline reporting does not currently cover."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:20826764",
        "PMID:24382590"
      ],
      "note": "The discovery cohorts describe ARID1A mutations as inactivating and distributed along the whole gene, which is what led both groups to call it a tumour suppressor rather than an oncogene. No published analysis nominates a recurrent ARID1A codon. The flag is harmless if it only means \"report a hotspot if one is ever catalogued\", but there is nothing behind it today."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:20942669",
        "PMID:24382590"
      ],
      "refuting": [
        "PMID:20826764"
      ],
      "note": "Missense variants are reported alongside truncating ones in ovarian and MSI colorectal cohorts, and loss of BAF250a staining tracks with mutation generally. The dominant and interpretable class is truncating, so an isolated ARID1A missense call carries much weaker evidence than the gene's overall record suggests."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:20826764",
        "PMID:20942669",
        "PMID:22037554",
        "PMID:24382590",
        "PMID:24435047"
      ],
      "refuting": [],
      "note": "Nonsense, frameshift and splice mutations with concordant loss of BAF250a protein are the canonical ARID1A event across ovarian clear cell, gastric, MSI colorectal and follicular lymphoma. This is the best-evidenced claim any panel makes about the gene."
    },
    {
      "event": "disruption",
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
      "note": "Structural alterations and chromosomal deletions of ARID1A were found by whole-genome and rearrangement analysis in neuroblastoma. Structural disruption is a less documented route than point mutation in the adult cohorts, where the evidence is mostly exome-based."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "haematological"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:23202128"
      ],
      "refuting": [],
      "note": "Chromosomal deletions removing ARID1A are documented in neuroblastoma and are consistent with the two-hit loss the TSG model predicts. The paediatric deletion evidence is the strongest deletion evidence there is for this gene."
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
      "note": "No study found here tests focal ARID1A amplification as a driver event; the entire literature is loss-of-function."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:39669229",
        "PMID:36049608"
      ],
      "refuting": [
        "PMID:39669229"
      ],
      "note": "De novo germline ARID1A variants causing Coffin-Siris syndrome are associated with hepatoblastoma at an estimated 3.6% prevalence, enough to warrant surveillance in children. The same analysis found no evidence for an adult cancer predisposition role, so germline reporting is supported only in the paediatric setting."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "TSG",
      "detail": "Tumor_Suppressor; 11 of 41 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 86 supporting entries",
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
      "detail": "cancerhotspots v2: codon R693 q=8.62e-10; codon Q1142 q=0.0367; codon R1276 q=1.09e-08; codon R1335 q=4.98e-06 (+6 more); CIViC: 1 evidence locus/loci (p.Q456)",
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
      "id": "PMID:20826764",
      "type": "publication",
      "title": "Frequent mutations of chromatin remodeling gene ARID1A in ovarian clear cell carcinoma.",
      "journal": "Science (New York, N.Y.)",
      "year": 2010,
      "pmid": "20826764",
      "doi": "10.1126/science.1196333",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20826764/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20942669",
      "type": "publication",
      "title": "ARID1A mutations in endometriosis-associated ovarian carcinomas.",
      "journal": "The New England journal of medicine",
      "year": 2010,
      "pmid": "20942669",
      "doi": "10.1056/NEJMoa1008433",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20942669/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22037554",
      "type": "publication",
      "title": "Exome sequencing identifies frequent mutation of ARID1A in molecular subtypes of gastric cancer.",
      "journal": "Nature genetics",
      "year": 2011,
      "pmid": "22037554",
      "doi": "10.1038/ng.982",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22037554/",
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
      "id": "PMID:24435047",
      "type": "publication",
      "title": "Mutations in linker histone genes HIST1H1 B, C, D, and E; OCT2 (POU2F2); IRF8; and ARID1A underlying the pathogenesis of follicular lymphoma.",
      "journal": "Blood",
      "year": 2014,
      "pmid": "24435047",
      "doi": "10.1182/blood-2013-05-500264",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24435047/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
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
      "id": "PMID:32832616",
      "type": "publication",
      "title": "ARID1A loss in neuroblastoma promotes the adrenergic-to-mesenchymal transition by regulating enhancer-mediated gene expression.",
      "journal": "Science advances",
      "year": 2020,
      "pmid": "32832616",
      "doi": "10.1126/sciadv.aaz3440",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32832616/",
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
      "id": "PMID:36049608",
      "type": "publication",
      "title": "\"Cancer in ARID1A-Coffin-Siris syndrome: Review and report of a child with hepatoblastoma\".",
      "journal": "European journal of medical genetics",
      "year": 2022,
      "pmid": "36049608",
      "doi": "10.1016/j.ejmg.2022.104600",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36049608/",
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
