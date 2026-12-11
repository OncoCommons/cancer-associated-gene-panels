# AMER1 — evidence as a cancer driver

AMER1 (published for most of its cancer career as **WTX**) is an X-linked negative regulator of WNT/β-catenin signalling that scaffolds the β-catenin destruction complex alongside AXIN1 and APC. It is a genuine tumour suppressor, and `tsg` is the right call in both groups reviewed here. Two things qualify that. The gene's strongest evidence is **paediatric** — Wilms tumour, where it is inactivated in roughly a third of cases by a single-hit event on the active X — and its adult solid evidence rests almost entirely on colorectal cancer, where candidate-gene screening had found it rare before exome-wide analysis found it significantly mutated. The germline class is the weakest claim in the file: germline AMER1 loss causes osteopathia striata with cranial sclerosis, a skeletal dysplasia, and the tumours reported in those patients are single case reports, not an established predisposition syndrome.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 7 entries, best 15 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 8 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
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

### Adult solid tumours — TSG, moderate confidence

The adult solid case is colorectal cancer and it is not as old or as uniform as the Wilms tumour case. Early candidate-gene work went looking for WTX mutations outside Wilms tumour and largely did not find them: a single-strand conformation polymorphism screen of 141 carcinomas — 47 gastric, 47 colorectal, 47 hepatocellular — turned up exactly one WTX mutation, a missense change in one colorectal carcinoma, and the authors concluded that WTX mutation is rare in these cancers and that WTX-mediated deregulation of WNT signalling is probably a rare event in their pathogenesis ([PMID:18720004](https://pubmed.ncbi.nlm.nih.gov/18720004/)).

Exome-scale analysis reversed that reading. The TCGA genome-scale analysis of 276 colorectal carcinomas named **FAM123B** — the symbol AMER1 carried at the time — among the twenty-four significantly mutated genes, alongside APC, TP53, SMAD4, PIK3CA, KRAS, ARID1A and SOX9 ([PMID:22810696](https://pubmed.ncbi.nlm.nih.gov/22810696/)). The pan-cancer consensus driver analysis across 9,423 TCGA exomes, which applied 26 computational tools and was explicitly built to suppress the artefacts that inflate single-cohort gene lists, likewise carries it in its 299-gene driver catalogue ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)). That matters because the obvious objection to a long X-linked gene appearing in one cohort is the Lawrence artefact — gene length, late replication timing and expression driving apparent significance ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) — and AMER1's significance survives methods designed to correct for exactly that.

The mechanism is also not in dispute, which is what separates AMER1 from a statistical artefact. Tandem-affinity purification of the β-catenin destruction complex placed WTX in a complex with β-catenin, AXIN1, β-TrCP2 and APC, and functional work in cultured cells, *Xenopus* and zebrafish showed that WTX promotes β-catenin ubiquitination and degradation ([PMID:17510365](https://pubmed.ncbi.nlm.nih.gov/17510365/)). Loss of AMER1 therefore does in colorectal epithelium what loss of APC does, in the same pathway, and more recent work finds AMER1-deficient colorectal cells resistant to ferroptosis and preferentially forming distant rather than nodal metastases ([PMID:37682704](https://pubmed.ncbi.nlm.nih.gov/37682704/)).

**On the germline class, the evidence does not support a germline predisposition class in adult solid tumours.** Germline loss-of-function in AMER1 causes osteopathia striata with cranial sclerosis (OSCS), an X-linked dominant sclerosing bone dysplasia — macrocephaly, cleft palate, long-bone striations, usually lethal in males — and the molecular spectrum is truncating variants in the single coding exon, whole-gene deletions, and deletions of the non-coding exon 1 ([PMID:33265914](https://pubmed.ncbi.nlm.nih.gov/33265914/)). Tumours in OSCS patients exist but as isolated reports: one female with OSCS and hepatoblastoma, whose authors note that two other OSCS patients had been reported with colorectal or ovarian cancer and that Wilms tumour had never been reported in the disorder ([PMID:24459086](https://pubmed.ncbi.nlm.nih.gov/24459086/)), and a later single case of OSCS with Wilms tumour published under the title "Coincidence or consequence?" ([PMID:29120061](https://pubmed.ncbi.nlm.nih.gov/29120061/)). That is a lead, not a predisposition gene. The class recorded here for adult solid tumours is `tsg` alone.

### Haematological — reviewed, no driver role (low confidence)

No panel in this repository lists AMER1 in the haematological group, and the one published test of the question is negative: a survey of acute myeloid leukaemia reported under the plain title "WTX is rarely mutated in acute myeloid leukemia" ([PMID:18460646](https://pubmed.ncbi.nlm.nih.gov/18460646/)). Searching the symbol and its aliases against leukaemia, lymphoma, myeloid and myeloma terms returned that letter and nothing else. Confidence is low because the only evidence is one targeted screen in one disease rather than a modern cohort, but the direction of what exists is clear and the group is recorded as reviewed rather than skipped.

### Paediatric — TSG, high confidence

This is the gene's founding literature and the strongest evidence in the file. A high-resolution copy-number screen of Wilms tumour identified somatic deletions targeting a previously uncharacterised X-chromosome gene, named WTX, inactivated in **15 of 51** Wilms tumours; tumours with WTX mutations lacked WT1 mutations, and the two genes share a restricted expression pattern in normal renal precursors ([PMID:17204608](https://pubmed.ncbi.nlm.nih.gov/17204608/)). That paper also established the unusual genetics that the panels' flag set has to accommodate: inactivation is a **monoallelic "single-hit" event**, targeting the single X in male tumours and the active X in female tumours, rather than the biallelic hit a classical autosomal tumour suppressor needs.

Independent sequencing of sporadic Wilms tumour confirms the mutation spectrum: screening 43 patients for WT1, WTX and CTNNB1 found five WTX sequence variations including a frameshift and a novel missense change ([PMID:23117548](https://pubmed.ncbi.nlm.nih.gov/23117548/)). Functional work supports loss of function as the relevant direction — inducible WTX expression inhibited growth and caused G1/G0 arrest through p21, while a short tumour-associated truncation mutant did not ([PMID:20956941](https://pubmed.ncbi.nlm.nih.gov/20956941/)).

The `tsg` call in paediatric disease is therefore correct and well supported. Leaving germline reporting off is the defensible position given that the OSCS tumour reports above are single cases; the germline question in paediatric disease is left open rather than recorded as a class.

## Aliases searched

Aliases from NCBI Gene GeneID:139285, read 2026-12-08.

| Alias | Searched | Yield |
| --- | --- | --- |
| `AMER1` (HGNC symbol) | yes | 28 titles with FAM123B; colorectal functional work, gastric interaction work, OSCS reports |
| `WTX` | yes | **the main cancer literature** — Wilms tumour discovery, WNT mechanism, AML screen, OSCS tumour reports |
| `FAM123B` | yes | the symbol under which TCGA colorectal reported it; searched jointly with AMER1 |
| `OSCS` | not searched as a gene symbol | it is the disease acronym (osteopathia striata with cranial sclerosis); searched as a disease term instead, which returned the OSCS–tumour case reports cited above |

Searching the HGNC symbol alone would have missed the Wilms tumour discovery entirely: `WTX` is where the gene's cancer literature lives.

## Events

### truncating — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- WTX inactivated in 15 of 51 Wilms tumours by deletion and point mutation, as a monoallelic single-hit event — [PMID:17204608](https://pubmed.ncbi.nlm.nih.gov/17204608/)
- A frameshift and further sequence variants in sporadic Wilms tumour — [PMID:23117548](https://pubmed.ncbi.nlm.nih.gov/23117548/)
- Tumour-associated truncation abolishes the growth-arrest function of wild-type WTX — [PMID:20956941](https://pubmed.ncbi.nlm.nih.gov/20956941/)
- FAM123B among 24 significantly mutated genes in 276 colorectal carcinomas — [PMID:22810696](https://pubmed.ncbi.nlm.nih.gov/22810696/)

**Refuting**

- None found. Searched for `passenger`, `reappraisal` and `revisited` against WTX, AMER1 and FAM123B; nothing argues the loss-of-function events are passengers.

### deletion — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Somatic deletions were how the gene was found: the Wilms tumour screen was a copy-number screen — [PMID:17204608](https://pubmed.ncbi.nlm.nih.gov/17204608/)
- Whole-gene deletions are an established mechanism of AMER1 loss in the germline disorder, confirming deletion as a functional null — [PMID:33265914](https://pubmed.ncbi.nlm.nih.gov/33265914/)

**Refuting**

- None found.

### missense — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Novel missense variants reported in sporadic Wilms tumour — [PMID:23117548](https://pubmed.ncbi.nlm.nih.gov/23117548/)
- Pan-cancer driver analysis assigns missense driver mutations across its 299-gene catalogue, which includes this gene — [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)

**Refuting**

- A 141-carcinoma screen found one missense change in one colorectal case and none in gastric or hepatocellular cancer, concluding WTX mutation is rare outside Wilms tumour — [PMID:18720004](https://pubmed.ncbi.nlm.nih.gov/18720004/)

Missense is the weakest of the loss-of-function flags here; the gene's established spectrum is truncating and deletional. Reporting missense is defensible but should not be read as equivalent evidence.

### disruption — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Structural loss of the gene body is the discovery mechanism in Wilms tumour, where the lesions were somatic deletions — [PMID:17204608](https://pubmed.ncbi.nlm.nih.gov/17204608/)
- Whole-gene and exon-1 deletions produce the null phenotype in the germline — [PMID:33265914](https://pubmed.ncbi.nlm.nih.gov/33265914/)

**Refuting**

- None found.

Confidence is moderate rather than high because no cohort has reported recurrent somatic *rearrangement* of AMER1 specifically; the support is that the gene tolerates structural loss as a driver event, not that breakpoints are recurrent.

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None. No publication describing a recurrent AMER1 residue hotspot was found.

**Refuting**

- None found.

The mutation spectrum reported in Wilms tumour and colorectal cancer is dispersed truncating change and deletion, which is what a tumour suppressor looks like and the opposite of what a hotspot flag is for. Nothing in the literature addresses the flag either way, so this is `untested` rather than refuted.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None found.

No publication describes focal AMER1 amplification as a driver event, and amplifying a negative regulator of WNT signalling has no obvious mechanism behind it.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None at predisposition-gene level. Germline AMER1 loss causes a skeletal dysplasia ([PMID:33265914](https://pubmed.ncbi.nlm.nih.gov/33265914/)), with tumours reported only as single cases — hepatoblastoma ([PMID:24459086](https://pubmed.ncbi.nlm.nih.gov/24459086/)) and Wilms tumour, published as "Coincidence or consequence?" ([PMID:29120061](https://pubmed.ncbi.nlm.nih.gov/29120061/)).

**Refuting**

- None found; the question has not been tested at cohort scale.

Recorded as `untested` rather than `supporting`: the germline variants are real and the gene is a real tumour suppressor, but no cohort has established a cancer risk for OSCS carriers, and the case reports are explicit that the association is unproven. A maintainer who wants germline AMER1 reported should do so as a developmental-disorder finding with an incidental tumour caveat, not as a cancer predisposition call.

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed; DOIs as returned by the API.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | An X chromosome gene, WTX, is commonly inactivated in Wilms tumor. *Science* | 2007 | [PMID:17204608](https://pubmed.ncbi.nlm.nih.gov/17204608/) · [doi](https://doi.org/10.1126/science.1137509) |
| 2 | Wilms tumor suppressor WTX negatively regulates WNT/beta-catenin signaling. *Science* | 2007 | [PMID:17510365](https://pubmed.ncbi.nlm.nih.gov/17510365/) · [doi](https://doi.org/10.1126/science/1141515) |
| 3 | Mutational analysis of WTX gene in Wnt/ beta-catenin pathway in gastric, colorectal, and hepatocellular carcinomas. *Dig Dis Sci* | 2009 | [PMID:18720004](https://pubmed.ncbi.nlm.nih.gov/18720004/) · [doi](https://doi.org/10.1007/s10620-008-0458-9) |
| 4 | WTX is rarely mutated in acute myeloid leukemia. *Haematologica* | 2008 | [PMID:18460646](https://pubmed.ncbi.nlm.nih.gov/18460646/) · [doi](https://doi.org/10.3324/haematol.12509) |
| 5 | Functional characterization of Wilms tumor-suppressor WTX and tumor-associated mutants. *Oncogene* | 2011 | [PMID:20956941](https://pubmed.ncbi.nlm.nih.gov/20956941/) · [doi](https://doi.org/10.1038/onc.2010.452) |
| 6 | Comprehensive molecular characterization of human colon and rectal cancer. *Nature* | 2012 | [PMID:22810696](https://pubmed.ncbi.nlm.nih.gov/22810696/) · [doi](https://doi.org/10.1038/nature11252) |
| 7 | WT1, WTX and CTNNB1 mutation analysis in 43 patients with sporadic Wilms' tumor. *Oncol Rep* | 2013 | [PMID:23117548](https://pubmed.ncbi.nlm.nih.gov/23117548/) · [doi](https://doi.org/10.3892/or.2012.2096) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | A novel WTX mutation in a female patient with osteopathia striata with cranial sclerosis and hepatoblastoma. *Am J Med Genet A* | 2014 | [PMID:24459086](https://pubmed.ncbi.nlm.nih.gov/24459086/) · [doi](https://doi.org/10.1002/ajmg.a.36369) |
| 10 | Osteopathia striata with cranial sclerosis and Wilms tumor: Coincidence or consequence? *Clin Genet* | 2017 | [PMID:29120061](https://pubmed.ncbi.nlm.nih.gov/29120061/) · [doi](https://doi.org/10.1111/cge.13082) |
| 11 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 12 | Deletion of Exon 1 in AMER1 in Osteopathia Striata with Cranial Sclerosis. *Genes (Basel)* | 2020 | [PMID:33265914](https://pubmed.ncbi.nlm.nih.gov/33265914/) · [doi](https://doi.org/10.3390/genes11121439) |
| 13 | AMER1 deficiency promotes the distant metastasis of colorectal cancer by inhibiting SLC7A11- and FTL-mediated ferroptosis. *Cell Rep* | 2023 | [PMID:37682704](https://pubmed.ncbi.nlm.nih.gov/37682704/) · [doi](https://doi.org/10.1016/j.celrep.2023.113110) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AMER1",
  "hgnc_id": "HGNC:26837",
  "aliases": [
    "WTX",
    "FAM123B",
    "OSCS"
  ],
  "aliases_source": "NCBI Gene GeneID:139285, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "AMER1 (published as WTX) is an established tumour suppressor: inactivated in about a third of Wilms tumours by a monoallelic single-hit event, and significantly mutated in colorectal cancer. Germline reporting is not supported — germline loss causes a skeletal dysplasia, with tumours reported only as isolated cases.",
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
        "colorectal"
      ],
      "note": "Significantly mutated in TCGA colorectal cancer and retained in the pan-cancer consensus driver catalogue, with a mechanism in the beta-catenin destruction complex; a germline class is not supported, because germline AMER1 loss causes osteopathia striata with cranial sclerosis and the associated tumours are single case reports."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia"
      ],
      "note": "No panel here lists AMER1 in this group and the only published test is negative — WTX is rarely mutated in AML — so the evidence supports no driver role, at low confidence because that is one targeted screen rather than a modern cohort."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "Wilms tumour"
      ],
      "note": "Inactivated in 15 of 51 Wilms tumours by somatic deletion and point mutation in a monoallelic single-hit pattern, mutually exclusive with WT1, and confirmed in independent sporadic series; The paediatric TSG call is correct, and leaving germline reporting off is right."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:17204608",
        "PMID:23117548",
        "PMID:20956941",
        "PMID:22810696"
      ],
      "refuting": [],
      "note": "Truncating loss of function is the gene's established driver mechanism in Wilms tumour and colorectal cancer. Functional work shows a tumour-associated truncation abolishes the growth-arrest activity of the wild-type protein. Nothing was found arguing these events are passengers."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:17204608",
        "PMID:33265914"
      ],
      "refuting": [],
      "note": "The gene was discovered through somatic deletions in a Wilms tumour copy-number screen, so deletion is the founding evidence rather than an inference. Whole-gene deletion is an established functional null in the germline disorder. Note that inactivation is monoallelic on the active X, not the biallelic loss a classical autosomal suppressor needs."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:23117548",
        "PMID:29625053"
      ],
      "refuting": [
        "PMID:18720004"
      ],
      "note": "Missense variants are reported in sporadic Wilms tumour and the gene sits in the pan-cancer consensus driver catalogue. Against that, a 141-carcinoma screen found a single missense change in one colorectal case and none in gastric or hepatocellular cancer. Missense is the weakest of this gene's loss-of-function flags."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:17204608",
        "PMID:33265914"
      ],
      "refuting": [],
      "note": "Structural loss of the gene body is a documented inactivating mechanism, in tumours and in the germline disorder. Confidence is moderate because no cohort reports recurrent somatic rearrangement breakpoints in AMER1 specifically."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication describing a recurrent AMER1 residue hotspot was found. The reported spectrum is dispersed truncating change and deletion, which is what a tumour suppressor looks like. The flag is untested rather than refuted because nobody has addressed it either way."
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
      "note": "No publication describes focal AMER1 amplification as a driver event. Amplifying a negative regulator of WNT signalling has no proposed mechanism behind it."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Germline AMER1 loss causes osteopathia striata with cranial sclerosis, a skeletal dysplasia, and the tumours reported in carriers are isolated cases of hepatoblastoma and Wilms tumour that the authors themselves call possible coincidence. No cohort has established a cancer risk for carriers, so this is untested rather than supported. Reporting it as a cancer predisposition call would overstate what has been published."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 7 entries, best 15 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 8 supporting entries",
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
      "id": "PMID:17204608",
      "type": "publication",
      "title": "An X chromosome gene, WTX, is commonly inactivated in Wilms tumor.",
      "journal": "Science (New York, N.Y.)",
      "year": 2007,
      "pmid": "17204608",
      "doi": "10.1126/science.1137509",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17204608/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:17510365",
      "type": "publication",
      "title": "Wilms tumor suppressor WTX negatively regulates WNT/beta-catenin signaling.",
      "journal": "Science (New York, N.Y.)",
      "year": 2007,
      "pmid": "17510365",
      "doi": "10.1126/science/1141515",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17510365/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18460646",
      "type": "publication",
      "title": "WTX is rarely mutated in acute myeloid leukemia.",
      "journal": "Haematologica",
      "year": 2008,
      "pmid": "18460646",
      "doi": "10.3324/haematol.12509",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18460646/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18720004",
      "type": "publication",
      "title": "Mutational analysis of WTX gene in Wnt/ beta-catenin pathway in gastric, colorectal, and hepatocellular carcinomas.",
      "journal": "Dig Dis Sci",
      "year": 2009,
      "pmid": "18720004",
      "doi": "10.1007/s10620-008-0458-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18720004/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20956941",
      "type": "publication",
      "title": "Functional characterization of Wilms tumor-suppressor WTX and tumor-associated mutants.",
      "journal": "Oncogene",
      "year": 2011,
      "pmid": "20956941",
      "doi": "10.1038/onc.2010.452",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20956941/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22810696",
      "type": "publication",
      "title": "Comprehensive molecular characterization of human colon and rectal cancer.",
      "journal": "Nature",
      "year": 2012,
      "pmid": "22810696",
      "doi": "10.1038/nature11252",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22810696/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23117548",
      "type": "publication",
      "title": "WT1, WTX and CTNNB1 mutation analysis in 43 patients with sporadic Wilms' tumor.",
      "journal": "Oncol Rep",
      "year": 2013,
      "pmid": "23117548",
      "doi": "10.3892/or.2012.2096",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23117548/",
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
    },
    {
      "id": "PMID:24459086",
      "type": "publication",
      "title": "A novel WTX mutation in a female patient with osteopathia striata with cranial sclerosis and hepatoblastoma.",
      "journal": "Am J Med Genet A",
      "year": 2014,
      "pmid": "24459086",
      "doi": "10.1002/ajmg.a.36369",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24459086/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29120061",
      "type": "publication",
      "title": "Osteopathia striata with cranial sclerosis and Wilms tumor: Coincidence or consequence?",
      "journal": "Clin Genet",
      "year": 2017,
      "pmid": "29120061",
      "doi": "10.1111/cge.13082",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29120061/",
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
      "id": "PMID:33265914",
      "type": "publication",
      "title": "Deletion of Exon 1 in AMER1 in Osteopathia Striata with Cranial Sclerosis.",
      "journal": "Genes (Basel)",
      "year": 2020,
      "pmid": "33265914",
      "doi": "10.3390/genes11121439",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33265914/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37682704",
      "type": "publication",
      "title": "AMER1 deficiency promotes the distant metastasis of colorectal cancer by inhibiting SLC7A11- and FTL-mediated ferroptosis.",
      "journal": "Cell Rep",
      "year": 2023,
      "pmid": "37682704",
      "doi": "10.1016/j.celrep.2023.113110",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37682704/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
