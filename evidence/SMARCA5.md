# SMARCA5 — evidence as a cancer driver

SMARCA5 encodes SNF2H, the ATPase subunit of the ISWI family of chromatin
remodelling complexes (ACF, CHRAC, RSF, WICH, NoRC). It is listed in adult solid tumours as a
**TSG** with every somatic event switched on. The literature does not support that
call, and it does not merely fail to support it — **every cancer study located
points the other way**. SNF2H is reported as *overexpressed* in breast, gastric,
hepatocellular and glial tumours, and as *required* for proliferation in AML
cells, in immortalisation, and in Sonic-hedgehog medulloblastoma. No cohort
reports recurrent SMARCA5 mutation, no study reports homozygous deletion, and no
publication describes SMARCA5 as a tumour suppressor. The single most important
caveat is one of search hygiene: a large fraction of PubMed's "SMARCA5 cancer"
output is about **circ-SMARCA5**, a circular RNA transcribed from this locus,
which is a different molecular entity from the SNF2H protein and at least two of
whose papers have been retracted.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from NCBI Gene (GeneID:8467, SMARCA5 at 4q31.21) on 2026-12-08, not recalled.

| Query | Yield |
| --- | --- |
| `SMARCA5[Title] AND cancer[Title]` | 19 records. Five concern the SMARCA5 protein (breast, gastric, prostate overexpression and a primary-cell-fitness study); the remaining fourteen are **circ-SMARCA5** circular-RNA papers, two of them retracted. |
| `SNF2H[Title] OR hSNF2H[Title]` | 55 records, mostly nucleosome-sliding biochemistry and mouse development. Two cancer papers: hepatocellular carcinoma and glioma, both overexpression studies. |
| `(SMARCA5 OR SNF2H)[Title] AND (mutation OR mutations OR driver OR tumor suppressor OR tumour suppressor)[Title]` | **2 records, both the retracted circ-SMARCA5 NSCLC papers.** No paper describes a SMARCA5 mutation or a SMARCA5 tumour-suppressor role. |
| `(SMARCA5 OR SNF2H)[Title] AND leukemia[Title]` | 2 records, both dependency/expression studies in AML. |
| `(SMARCA5 OR SNF2H)[Title] AND (pediatric OR paediatric OR childhood OR medulloblastoma OR neuroblastoma OR rhabdoid OR passenger)[Title]` | 1 record: SMARCA5 required for SHH medulloblastoma growth. |
| `WCRF135[Title]`, `hISWI[Title]`, `ISWI[Title]`, `LHS[Title]` | `WCRF135` and `hISWI` returned nothing of their own. `ISWI` and `LHS` are too generic to be informative (`LHS` matches "left-hand side" and laboratory abbreviations) and surfaced no SMARCA5 cancer paper the other queries had missed. |

**Do not read across from SMARCA4.** SMARCA4/BRG1 is a SWI/SNF ATPase and a
well-established tumour suppressor with its own rhabdoid and SCCOHT literature.
SMARCA5 is an **ISWI** ATPase in a different complex family with a different
mechanism, and the two are not interchangeable. None of the SMARCA4 evidence was
carried into this file.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 2 of 3 entries reach the threshold, best 4 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in the OncoKB cancer gene list |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in the OncoKB cancer gene list |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT Heme | absent | — | not in the OncoKB cancer gene list |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | not in the OncoKB cancer gene list |
| FoundationOne Heme | absent | — | not in the OncoKB cancer gene list |

## Gene class by cancer type

### Adult solid tumours — onco direction at low confidence; the panel says TSG

The adult solid literature is small, uniform in direction, and entirely at the
level of expression. SMARCA5 overexpression correlates with proliferation and
migration in breast cancer
([PMID:25377162](https://pubmed.ncbi.nlm.nih.gov/25377162/)); SMARCA5 methylation
and expression were profiled in gastric cancer
([PMID:21261476](https://pubmed.ncbi.nlm.nih.gov/21261476/)); SNF2H promotes
hepatocellular carcinoma proliferation through Wnt/β-catenin signalling
([PMID:27446433](https://pubmed.ncbi.nlm.nih.gov/27446433/)); and hSNF2H
overexpression in glioma promotes proliferation, invasion and chemoresistance
through its interaction with Rsf-1
([PMID:26666816](https://pubmed.ncbi.nlm.nih.gov/26666816/)). A primary-cell study
found Smarca5 is required for cell fitness and immortalisation
([PMID:35269430](https://pubmed.ncbi.nlm.nih.gov/35269430/)).

Every one of those findings is "more SMARCA5 is worse" or "SMARCA5 is needed".
That is the signature of an oncogene or a dependency, not of a tumour suppressor,
and it is the opposite of the direction `likelihoodType=TSG` asserts. The class
is recorded as `onco` at **low** confidence to mark the direction rather than to
claim a driver role: none of these studies reports a somatic alteration of any
kind, so none of them establishes SMARCA5 as a driver in either direction.

The disagreement with that call is the most useful thing in this file. It is
worth reading together with the fact that those events are switched on
indiscriminately: the TSG label is the only per-gene call made about
SMARCA5, and the published work contradicts it.

### Haematological — reviewed, no driver role supported

Two papers were found and both are about dependency, not drivership. SMARCA5 was
reported as dysregulated in primitive haematopoietic cells of acute leukaemia
([PMID:10914549](https://pubmed.ncbi.nlm.nih.gov/10914549/)), and loss of the ISWI
ATPase SMARCA5 in AML cells inhibits proliferation and chromatid cohesion
([PMID:32197313](https://pubmed.ncbi.nlm.nih.gov/32197313/)). A gene whose removal
*stops* leukaemia cells growing is a candidate therapeutic dependency; it is not a
tumour suppressor, and no recurrent SMARCA5 lesion is reported in any
haematological cohort. No panel in this repository lists SMARCA5 in this group.

### Paediatric — reviewed, no driver role supported

SMARCA5 is required for the development of cerebellar granule cell neuron
precursors and for Sonic-hedgehog medulloblastoma growth
([PMID:40681754](https://pubmed.ncbi.nlm.nih.gov/40681754/)). This is again a
requirement, and in a cell lineage where SMARCA5 has a normal developmental role,
so it does not distinguish a cancer-specific dependency from general essentiality.
No paediatric cohort reports SMARCA5 alteration. No panel here lists SMARCA5 in
this group.

## Events

All seven events are blanket settings rather than per-gene assertions, so each is
tested below on its own merits.

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent SMARCA5 codon has been described in any tumour type, under either the approved symbol or the SNF2H alias.

**Refuting**

- Nothing published argues against a SMARCA5 hotspot, because no cohort has reported SMARCA5 mutations at all. Where a gene's only prospective support would be recurrence in a single statistical analysis, Lawrence 2013 is the standing caution that long, late-replicating and highly expressed genes reach significance by artefact ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)); SMARCA5 is a long, highly expressed housekeeping chromatin gene.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No functional study of any SMARCA5 missense substitution in cancer was found.

**Refuting**

- The dedicated mutation query returned only the two retracted circ-SMARCA5 papers ([PMID:41972935](https://pubmed.ncbi.nlm.nih.gov/41972935/) is the retraction notice for one of them), so there is no missense literature to weigh.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- The TSG reading that a truncating flag implies is contradicted in direction by every functional study located, all of which show SMARCA5 is required for, not protective against, proliferation ([PMID:35269430](https://pubmed.ncbi.nlm.nih.gov/35269430/), [PMID:32197313](https://pubmed.ncbi.nlm.nih.gov/32197313/), [PMID:40681754](https://pubmed.ncbi.nlm.nih.gov/40681754/)).

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No SMARCA5 fusion or structural rearrangement has been reported in a tumour.

**Refuting**

- Nothing published addresses SMARCA5 structural disruption in cancer either way.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. The overexpression studies above measure transcript or protein, not copy number, and none reports a focal gain at 4q31.21.

**Refuting**

- Nothing published argues against SMARCA5 amplification; it has not been looked for.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- Homozygous deletion of SMARCA5 is implausible on the published biology rather than merely unreported: SMARCA5 is required for AML cell proliferation and for medulloblastoma growth ([PMID:32197313](https://pubmed.ncbi.nlm.nih.gov/32197313/), [PMID:40681754](https://pubmed.ncbi.nlm.nih.gov/40681754/)), so a tumour that had lost both copies would be expected to be at a disadvantage.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline SMARCA5 variant has been linked to cancer predisposition, and SMARCA5 does not appear in the pan-cancer germline literature searched.

**Refuting**

- Nothing published argues against it either. Germline reporting here was switched on indiscriminately, so it carries no per-gene information and should not be read as a germline assessment of SMARCA5.

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases and map location read
from NCBI Gene on the same date; database content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Overexpression of SMARCA5 correlates with cell proliferation and migration in breast cancer. *Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine* | 2015 | [PMID:25377162](https://pubmed.ncbi.nlm.nih.gov/25377162/) · [doi](https://doi.org/10.1007/s13277-014-2791-2) |
| 2 | SMARCA5 methylation and expression in gastric cancer. *Cancer investigation* | 2011 | [PMID:21261476](https://pubmed.ncbi.nlm.nih.gov/21261476/) · [doi](https://doi.org/10.3109/07357907.2010.543365) |
| 3 | SNF2H promotes hepatocellular carcinoma proliferation by activating the Wnt/β-catenin signaling pathway. *Oncology letters* | 2016 | [PMID:27446433](https://pubmed.ncbi.nlm.nih.gov/27446433/) · [doi](https://doi.org/10.3892/ol.2016.4681) |
| 4 | Overexpression of hSNF2H in glioma promotes cell proliferation, invasion, and chemoresistance through its interaction with Rsf-1. *Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine* | 2016 | [PMID:26666816](https://pubmed.ncbi.nlm.nih.gov/26666816/) · [doi](https://doi.org/10.1007/s13277-015-4579-4) |
| 5 | Chromatin Remodeler Smarca5 Is Required for Cancer-Related Processes of Primary Cell Fitness and Immortalization. *Cells* | 2022 | [PMID:35269430](https://pubmed.ncbi.nlm.nih.gov/35269430/) · [doi](https://doi.org/10.3390/cells11050808) |
| 6 | Loss of ISWI ATPase SMARCA5 (SNF2H) in Acute Myeloid Leukemia Cells Inhibits Proliferation and Chromatid Cohesion. *International journal of molecular sciences* | 2020 | [PMID:32197313](https://pubmed.ncbi.nlm.nih.gov/32197313/) · [doi](https://doi.org/10.3390/ijms21062073) |
| 7 | Chromatin remodeling gene SMARCA5 is dysregulated in primitive hematopoietic cells of acute leukemia. *Leukemia* | 2000 | [PMID:10914549](https://pubmed.ncbi.nlm.nih.gov/10914549/) · [doi](https://doi.org/10.1038/sj.leu.2401807) |
| 8 | SMARCA5 is required for the development of granule cell neuron precursors and Sonic Hedgehog Medulloblastoma growth. *Scientific reports* | 2025 | [PMID:40681754](https://pubmed.ncbi.nlm.nih.gov/40681754/) · [doi](https://doi.org/10.1038/s41598-025-11857-3) |
| 9 | RETRACTION: Circular RNA SMARCA5 May Serve as a Tumor Suppressor in Non-Small Cell Lung Cancer. *Journal of clinical laboratory analysis* | 2026 | [PMID:41972935](https://pubmed.ncbi.nlm.nih.gov/41972935/) · [doi](https://doi.org/10.1002/jcla.70243) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | NCBI Gene — SMARCA5 (GeneID:8467), 4q31.21, aliases ISWI, LHS, SNF2H, WCRF135, hISWI, hSNF2H | — | [ncbi.nlm.nih.gov/gene/8467](https://www.ncbi.nlm.nih.gov/gene/8467) |
| 12 | HGNC — SMARCA5 (HGNC:11101), approved symbol and alias_symbol list | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11101) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SMARCA5",
  "hgnc_id": "HGNC:11101",
  "aliases": [
    "ISWI",
    "LHS",
    "SNF2H",
    "WCRF135",
    "hISWI",
    "hSNF2H"
  ],
  "aliases_source": "NCBI Gene GeneID:8467 ('Also known as') and HGNC:11101 (alias_symbol), both read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "No cohort reports recurrent SMARCA5 mutation, deletion or rearrangement, so the panel's TSG call rests on no published driver evidence; every cancer study located instead shows SNF2H overexpression or dependency, which is the opposite direction. Much of the apparent SMARCA5 cancer literature is about circ-SMARCA5, a circular RNA from the same locus and a different molecular entity, two of whose papers are retracted.",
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
        "breast",
        "gastric",
        "hepatocellular carcinoma",
        "glioma"
      ],
      "note": "Every adult solid finding is overexpression or dependency - SNF2H promotes proliferation in breast, gastric, hepatocellular and glial tumours - which is the opposite direction to the panel's TSG call; the class is recorded as onco at low confidence to mark that direction, not because any somatic alteration has been reported."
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
      "note": "Searched under SMARCA5 and SNF2H: the two haematological papers show SMARCA5 is required for AML cell proliferation and chromatid cohesion, a therapeutic dependency rather than a driver, and no recurrent SMARCA5 lesion is reported in any haematological cohort."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "Sonic-hedgehog medulloblastoma"
      ],
      "note": "Searched under SMARCA5 and SNF2H with paediatric terms: the single hit shows SMARCA5 is required for granule cell precursor development and SHH medulloblastoma growth, which does not separate a cancer dependency from the gene's normal developmental role, and no paediatric cohort reports SMARCA5 alteration."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:23770567"
      ],
      "note": "No recurrent SMARCA5 codon has been described under the approved symbol or the SNF2H alias. SMARCA5 is a long, highly expressed housekeeping chromatin gene, the profile Lawrence 2013 identifies as reaching significance by artefact."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:41972935"
      ],
      "note": "No functional or cohort evidence exists for any SMARCA5 missense substitution in cancer. The dedicated mutation query returned only two retracted circ-SMARCA5 papers, which are about a circular RNA from the locus rather than the SNF2H protein."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:35269430",
        "PMID:32197313",
        "PMID:40681754"
      ],
      "note": "No truncating SMARCA5 mutation has been reported in a tumour. The loss-of-function reading a truncating flag implies is contradicted in direction by every functional study located, each of which shows SMARCA5 is required for proliferation."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No SMARCA5 fusion or structural rearrangement has been reported in any tumour, and nothing published addresses the question either way."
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
      "note": "The overexpression studies measure transcript or protein, not copy number, and none reports a focal gain at 4q31.21. SMARCA5 amplification has not been looked for."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:32197313",
        "PMID:40681754"
      ],
      "note": "No homozygous SMARCA5 deletion has been reported. Published work showing SMARCA5 is required for AML cell proliferation and for medulloblastoma growth makes biallelic loss in a viable tumour unlikely."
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
      "note": "No germline SMARCA5 variant has been linked to cancer predisposition. Germline reporting here was switched on indiscriminately, so it carries no per-gene information about SMARCA5."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 2 of 3 entries reach the threshold, best 4 citations (rule: >=2 entries at >=3 citations)",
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
      "detail": "not in the OncoKB cancer gene list",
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
      "detail": "not in the OncoKB cancer gene list",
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
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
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
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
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
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:25377162",
      "type": "publication",
      "title": "Overexpression of SMARCA5 correlates with cell proliferation and migration in breast cancer.",
      "journal": "Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine",
      "year": 2015,
      "pmid": "25377162",
      "doi": "10.1007/s13277-014-2791-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25377162/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21261476",
      "type": "publication",
      "title": "SMARCA5 methylation and expression in gastric cancer.",
      "journal": "Cancer investigation",
      "year": 2011,
      "pmid": "21261476",
      "doi": "10.3109/07357907.2010.543365",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21261476/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27446433",
      "type": "publication",
      "title": "SNF2H promotes hepatocellular carcinoma proliferation by activating the Wnt/β-catenin signaling pathway.",
      "journal": "Oncology letters",
      "year": 2016,
      "pmid": "27446433",
      "doi": "10.3892/ol.2016.4681",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27446433/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26666816",
      "type": "publication",
      "title": "Overexpression of hSNF2H in glioma promotes cell proliferation, invasion, and chemoresistance through its interaction with Rsf-1.",
      "journal": "Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine",
      "year": 2016,
      "pmid": "26666816",
      "doi": "10.1007/s13277-015-4579-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26666816/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35269430",
      "type": "publication",
      "title": "Chromatin Remodeler Smarca5 Is Required for Cancer-Related Processes of Primary Cell Fitness and Immortalization.",
      "journal": "Cells",
      "year": 2022,
      "pmid": "35269430",
      "doi": "10.3390/cells11050808",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35269430/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32197313",
      "type": "publication",
      "title": "Loss of ISWI ATPase SMARCA5 (SNF2H) in Acute Myeloid Leukemia Cells Inhibits Proliferation and Chromatid Cohesion.",
      "journal": "International journal of molecular sciences",
      "year": 2020,
      "pmid": "32197313",
      "doi": "10.3390/ijms21062073",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32197313/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:10914549",
      "type": "publication",
      "title": "Chromatin remodeling gene SMARCA5 is dysregulated in primitive hematopoietic cells of acute leukemia.",
      "journal": "Leukemia",
      "year": 2000,
      "pmid": "10914549",
      "doi": "10.1038/sj.leu.2401807",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10914549/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40681754",
      "type": "publication",
      "title": "SMARCA5 is required for the development of granule cell neuron precursors and Sonic Hedgehog Medulloblastoma growth.",
      "journal": "Scientific reports",
      "year": 2025,
      "pmid": "40681754",
      "doi": "10.1038/s41598-025-11857-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40681754/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41972935",
      "type": "publication",
      "title": "RETRACTION: Circular RNA SMARCA5 May Serve as a Tumor Suppressor in Non-Small Cell Lung Cancer.",
      "journal": "Journal of clinical laboratory analysis",
      "year": 2026,
      "pmid": "41972935",
      "doi": "10.1002/jcla.70243",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41972935/",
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
      "id": "NCBIGene:8467",
      "type": "database",
      "title": "NCBI Gene - SMARCA5 (GeneID:8467), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/8467",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:11101",
      "type": "database",
      "title": "HGNC - SMARCA5 (HGNC:11101), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11101",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
