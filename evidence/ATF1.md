# ATF1 — evidence as a cancer driver

ATF1 encodes a bZIP transcription factor of the CREB/ATF family, normally
activated downstream of cAMP. Its cancer role is almost entirely one of being
broken open and fused: the t(12;22) that creates **EWSR1::ATF1** defines clear
cell sarcoma of soft parts, and the same ATF1 bZIP domain is recruited by FUS
in angiomatoid fibrous histiocytoma, by EWSR1 in hyalinizing clear cell
carcinoma of salivary gland, and by EWSR1 in the recently described
inflammatory and nested testicular sex cord tumour. That makes ATF1 a genuine
oncogene by any reasonable standard, and the `onco` call is right.
The important caveat is that **the evidence is fusion-evidence only**. A
targeted search for ATF1 point mutations returned a single paper, and that
paper reports an EWSR1-ATF1 *fusion* alongside a mutation in a different gene.
So of the seven events under review, only `disruption` — the one that
can catch a breakpoint in the gene — is actually supported; `hotspot`,
`missense`, `truncating`, `deletion` and `germline` have no published basis in
this gene that this review could find, and `amplification` rests on one case.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 8 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO, high confidence

The founding observation is Zucman and colleagues' characterisation of the
t(12;22)(q13;q12) in malignant melanoma of soft parts, which fuses the
N-terminal domain of EWS to the bZIP domain of ATF-1 and which that paper notes
had not previously implicated ATF-1 in oncogenesis
([PMID:8401579](https://pubmed.ncbi.nlm.nih.gov/8401579/)). Antonescu's series
found the fusion transcript in 11 of 12 histologically confirmed clear cell
sarcomas, all with the identical EWS exon 8 to ATF1 codon 65 junction
([PMID:11826187](https://pubmed.ncbi.nlm.nih.gov/11826187/)) — recurrence with
a fixed breakpoint, which is the signature of selection rather than noise. The
same fusion was then found in 13 of 14 EWSR1-rearranged hyalinizing clear cell
carcinomas of salivary gland and in none of the histological mimics tested
([PMID:21484932](https://pubmed.ncbi.nlm.nih.gov/21484932/)), in angiomatoid
fibrous histiocytoma via FUS::ATF1
([PMID:12218455](https://pubmed.ncbi.nlm.nih.gov/12218455/)), and in 10 of 13
inflammatory and nested testicular sex cord tumours
([PMID:36791251](https://pubmed.ncbi.nlm.nih.gov/36791251/)). Crucially the
evidence is not only correlative: inducible expression of EWS/ATF1 in mice
produces sarcomas that resemble clear cell sarcoma and express its markers, and
the tumours remain EWS/ATF1-dependent
([PMID:23281395](https://pubmed.ncbi.nlm.nih.gov/23281395/)). That is a
functional demonstration of oncogenicity, so `ONCO` is well founded.

Where the received calls and the literature part company is on **mechanism**,
and it matters for reporting. Germline reporting for ATF1 has no basis: this
review found no germline ATF1 predisposition literature at all, and the
evidence recorded here supports no germline class. Hotspot, missense and
nonsense reporting is likewise unsupported — ATF1's oncogenic unit is a
chimeric protein, not a residue. The single amplification
observation is one fusion-negative testicular sex cord tumour carrying ATF1
amplification in a 13-case series
([PMID:36791251](https://pubmed.ncbi.nlm.nih.gov/36791251/)); that is a real,
resolved observation but it is n=1 and should not be read as establishing
amplification as a reportable ATF1 event.

### Haematological — no driver role found, low confidence

Reviewed and negative. `ATF1[Title] AND leukemia OR ATF1[Title] AND lymphoma`
returned a single record, which on inspection is a testicular sex cord tumour
whose CD30 and ALK immunoreactivity *mimics* anaplastic large cell lymphoma
rather than a haematological neoplasm
([PMID:42739277](https://pubmed.ncbi.nlm.nih.gov/42739277/)). No panel in this
repository lists ATF1 in the haematological group, and nothing found here
suggests one should. Confidence is `low` rather than `high` because this is an
absence established by a small number of targeted searches, not by a
haematological cohort that looked for ATF1 and reported it clean.

### Paediatric — ONCO, moderate confidence

The paediatric call is supported in its own right rather than carried across
from the adult row, which is the usual failure mode for this group. Angiomatoid
fibrous histiocytoma arises characteristically in children and young adults,
and a series of six children aged 4 to 16 found the EWSR1-ATF1 fusion in all
three cases in which molecular testing was performed
([PMID:26363999](https://pubmed.ncbi.nlm.nih.gov/26363999/)); a Chinese
children's-hospital series examined the clinicopathological and molecular
characteristics of paediatric AFH on the same basis
([PMID:38678331](https://pubmed.ncbi.nlm.nih.gov/38678331/)). An EWSR1-ATF1
fusion has also been reported in a 13-year-old with an atypical central
neurocytoma, though that is a single case and the authors themselves say the
role of the fusion in CNS tumours is not established
([PMID:30642852](https://pubmed.ncbi.nlm.nih.gov/30642852/)). Confidence is
`moderate`, not `high`, because the paediatric evidence is case series and case
reports rather than a systematic paediatric cohort. The paediatric `onco` call
is right; hotspot, missense and deletion reporting is not supported by anything
found here.

## Events

### disruption — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- The t(12;22) breakpoint fuses EWS to the ATF-1 bZIP domain — the defining event of clear cell sarcoma. ([PMID:8401579](https://pubmed.ncbi.nlm.nih.gov/8401579/))
- Fusion transcript present in 11/12 clear cell sarcomas with an identical breakpoint. ([PMID:11826187](https://pubmed.ncbi.nlm.nih.gov/11826187/))
- EWSR1-ATF1 in 13/14 EWSR1-rearranged hyalinizing clear cell carcinomas, absent from mimics. ([PMID:21484932](https://pubmed.ncbi.nlm.nih.gov/21484932/))
- FUS::ATF1 in angiomatoid fibrous histiocytoma. ([PMID:12218455](https://pubmed.ncbi.nlm.nih.gov/12218455/))
- Inducible EWS/ATF1 produces clear-cell-sarcoma-like tumours in mice; tumours stay fusion-dependent. ([PMID:23281395](https://pubmed.ncbi.nlm.nih.gov/23281395/))
- Paediatric AFH: fusion found in all tested cases in a series of six children aged 4–16. ([PMID:26363999](https://pubmed.ncbi.nlm.nih.gov/26363999/))

**Refuting**

- None found. Searched `ATF1[Title] AND mutation[Title]`, and checked whether the fusion claim rests on one cohort — it does not, it replicates across four distinct tumour types and a mouse model, so the Lawrence 2013 single-cohort-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not apply here.

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Nobody appears to have tested recurrent ATF1 point mutation. `ATF1[Title] AND
mutation[Title]` returns exactly one record, a case report of an EWSR1-ATF1
fusion with a MUTYH mutation — a mutation in a different gene
([PMID:30642852](https://pubmed.ncbi.nlm.nih.gov/30642852/)). This is `untested`
rather than `refuting`: the absence of a hotspot paper is not a published
argument that no hotspot exists.

### missense — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. Same search as for `hotspot`; no missense-level analysis of ATF1 in tumours was located.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. ATF1's oncogenic mechanism is gain-of-function through a chimeric protein, so a truncating-variant claim is mechanistically odd, but no paper tests it either way.

### amplification — supporting (low)

Groups: adult_solid, paediatric

**Supporting**

- One of three fusion-negative inflammatory and nested testicular sex cord tumours harboured ATF1 amplification. ([PMID:36791251](https://pubmed.ncbi.nlm.nih.gov/36791251/))

**Refuting**

- None found, but note the weight: this is a single case within a 13-case series of a newly described entity, reported as an aside. It is evidence that ATF1 amplification can occur in a tumour of the ATF1-fusion family, not evidence that amplification is a reportable recurrent event.

### deletion — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. No study located addresses ATF1 homozygous deletion; the flag is also at odds with the gene's `ONCO` class, since deletion is a loss-of-function event.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. No ATF1 germline predisposition syndrome or cohort-level germline burden was located; the flag appears to be a panel-wide default rather than an ATF1-specific claim.

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | EWS and ATF-1 gene fusion induced by t(12;22) translocation in malignant melanoma of soft parts. *Nat Genet* | 1993 | [PMID:8401579](https://pubmed.ncbi.nlm.nih.gov/8401579/) · [doi](https://doi.org/10.1038/ng0893-341) |
| 2 | Molecular diagnosis of clear cell sarcoma: detection of EWS-ATF1 and MITF-M transcripts… *J Mol Diagn* | 2002 | [PMID:11826187](https://pubmed.ncbi.nlm.nih.gov/11826187/) · [doi](https://doi.org/10.1016/S1525-1578(10)60679-4) |
| 3 | Fusion of the FUS and ATF1 genes in a large, deep-seated angiomatoid fibrous histiocytoma. *Diagn Mol Pathol* | 2002 | [PMID:12218455](https://pubmed.ncbi.nlm.nih.gov/12218455/) · [doi](https://doi.org/10.1097/00019606-200209000-00006) |
| 4 | EWSR1-ATF1 fusion is a novel and consistent finding in hyalinizing clear-cell carcinoma of salivary gland. *Genes Chromosomes Cancer* | 2011 | [PMID:21484932](https://pubmed.ncbi.nlm.nih.gov/21484932/) · [doi](https://doi.org/10.1002/gcc.20881) |
| 5 | EWS/ATF1 expression induces sarcomas from neural crest-derived cells in mice. *J Clin Invest* | 2013 | [PMID:23281395](https://pubmed.ncbi.nlm.nih.gov/23281395/) · [doi](https://doi.org/10.1172/JCI63572) |
| 6 | [Angiomatoid fibrous histiocytoma in children: 6 cases]. *Ann Dermatol Venereol* | 2015 | [PMID:26363999](https://pubmed.ncbi.nlm.nih.gov/26363999/) · [doi](https://doi.org/10.1016/j.annder.2015.07.007) |
| 7 | Atypical central neurocytoma with novel EWSR1-ATF1 fusion and MUTYH mutation detected by next-generation sequencing. *BMJ Case Rep* | 2019 | [PMID:30642852](https://pubmed.ncbi.nlm.nih.gov/30642852/) · [doi](https://doi.org/10.1136/bcr-2018-226455) |
| 8 | Inflammatory and Nested Testicular Sex Cord Tumor: A Novel Neoplasm With Aggressive Clinical Behavior and Frequent EWSR1::ATF1 Gene Fusions. *Am J Surg Pathol* | 2023 | [PMID:36791251](https://pubmed.ncbi.nlm.nih.gov/36791251/) · [doi](https://doi.org/10.1097/PAS.0000000000002022) |
| 9 | [Clinicopathological and molecular characteristics of angiomatoid fibrous histiocytoma in children]. *Zhonghua Bing Li Xue Za Zhi* | 2024 | [PMID:38678331](https://pubmed.ncbi.nlm.nih.gov/38678331/) · [doi](https://doi.org/10.3760/cma.j.cn112151-20231026-00316) |
| 10 | ALK Expression Without ALK Rearrangement in EWSR1::ATF1-Fused Inflammatory and Nested Testicular Sex Cord Tumor. *Diagnostics (Basel)* | 2026 | [PMID:42739277](https://pubmed.ncbi.nlm.nih.gov/42739277/) · [doi](https://doi.org/10.3390/diagnostics16172847) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ATF1",
  "hgnc_id": "HGNC:783",
  "aliases": [
    "EWS-ATF1",
    "FUS/ATF-1",
    "TREB36"
  ],
  "aliases_source": "NCBI Gene GeneID:466, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ATF1 is an established oncogene, but only as a fusion partner: EWSR1::ATF1 and FUS::ATF1 define clear cell sarcoma, angiomatoid fibrous histiocytoma, hyalinizing clear cell carcinoma and inflammatory and nested testicular sex cord tumour, and inducible EWS/ATF1 makes sarcomas in mice. The hotspot, missense, truncating, deletion and germline flags the panels set have no published ATF1 evidence behind them.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "clear cell sarcoma of soft parts",
        "angiomatoid fibrous histiocytoma",
        "hyalinizing clear cell carcinoma of salivary gland",
        "inflammatory and nested testicular sex cord tumour"
      ],
      "note": "Recurrent EWSR1::ATF1 and FUS::ATF1 fusions across four tumour types plus a fusion-dependent mouse model support ONCO; germline, hotspot, missense and truncating reporting is not supported by any ATF1 literature found here."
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
      "note": "Searched and found nothing: the only haematology-adjacent hit is a testicular sex cord tumour that mimics anaplastic large cell lymphoma immunophenotypically, and no panel in this repository lists ATF1 in this group."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "angiomatoid fibrous histiocytoma",
        "clear cell sarcoma"
      ],
      "note": "Supported in its own right by paediatric angiomatoid fibrous histiocytoma series carrying EWSR1-ATF1, not carried over from the adult row; confidence is moderate because the evidence is case series rather than a systematic paediatric cohort."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:8401579",
        "PMID:11826187",
        "PMID:21484932",
        "PMID:12218455",
        "PMID:23281395",
        "PMID:26363999"
      ],
      "refuting": [],
      "note": "A breakpoint in ATF1 is the gene's one well-evidenced cancer event, recurring with a fixed EWS exon 8 to ATF1 codon 65 junction across clear cell sarcoma, AFH, hyalinizing clear cell carcinoma and testicular sex cord tumour. An inducible mouse model shows the fusion is sufficient to make the tumour and that the tumour stays dependent on it. Replication across four tumour types and a model rules out the single-cohort artefact explanation."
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
      "note": "No study located tests recurrent ATF1 point mutation in tumours. The only title-level mutation hit is a case report of an EWSR1-ATF1 fusion alongside a MUTYH mutation, which is a mutation in a different gene. Absence of a hotspot paper is not a published argument against a hotspot, so this is untested rather than refuting."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No missense-level analysis of ATF1 in tumours was located. The gene's oncogenic unit is a chimeric protein rather than a substituted residue, which makes a missense claim mechanistically unmotivated, but nobody has published either way."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Nothing found testing nonsense or splice variants in ATF1. A loss-of-function claim also sits oddly against the panel's own ONCO call for the gene."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:36791251"
      ],
      "refuting": [],
      "note": "One fusion-negative inflammatory and nested testicular sex cord tumour in a 13-case series carried ATF1 amplification, reported as an aside. That is a real resolved observation but n equals one, so it shows amplification can occur rather than that it is a recurrent reportable event."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study located addresses ATF1 homozygous deletion in any tumour type. The flag is also inconsistent with the panels' own ONCO class for the gene."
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
      "note": "No ATF1 germline predisposition syndrome or cohort-level germline burden was found. Germline reporting here rests on no ATF1-specific claim."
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
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries",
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
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "",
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
      "detail": "",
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
      "id": "PMID:8401579",
      "type": "publication",
      "title": "EWS and ATF-1 gene fusion induced by t(12;22) translocation in malignant melanoma of soft parts.",
      "journal": "Nature genetics",
      "year": 1993,
      "pmid": "8401579",
      "doi": "10.1038/ng0893-341",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8401579/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11826187",
      "type": "publication",
      "title": "Molecular diagnosis of clear cell sarcoma: detection of EWS-ATF1 and MITF-M transcripts and histopathological and ultrastructural analysis of 12 cases.",
      "journal": "The Journal of molecular diagnostics : JMD",
      "year": 2002,
      "pmid": "11826187",
      "doi": "10.1016/S1525-1578(10)60679-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11826187/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12218455",
      "type": "publication",
      "title": "Fusion of the FUS and ATF1 genes in a large, deep-seated angiomatoid fibrous histiocytoma.",
      "journal": "Diagnostic molecular pathology : the American journal of surgical pathology, part B",
      "year": 2002,
      "pmid": "12218455",
      "doi": "10.1097/00019606-200209000-00006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12218455/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21484932",
      "type": "publication",
      "title": "EWSR1-ATF1 fusion is a novel and consistent finding in hyalinizing clear-cell carcinoma of salivary gland.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2011,
      "pmid": "21484932",
      "doi": "10.1002/gcc.20881",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21484932/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23281395",
      "type": "publication",
      "title": "EWS/ATF1 expression induces sarcomas from neural crest-derived cells in mice.",
      "journal": "The Journal of clinical investigation",
      "year": 2013,
      "pmid": "23281395",
      "doi": "10.1172/JCI63572",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23281395/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26363999",
      "type": "publication",
      "title": "[Angiomatoid fibrous histiocytoma in children: 6 cases].",
      "journal": "Annales de dermatologie et de venereologie",
      "year": 2015,
      "pmid": "26363999",
      "doi": "10.1016/j.annder.2015.07.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26363999/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30642852",
      "type": "publication",
      "title": "Atypical central neurocytoma with novel EWSR1-ATF1 fusion and MUTYH mutation detected by next-generation sequencing.",
      "journal": "BMJ case reports",
      "year": 2019,
      "pmid": "30642852",
      "doi": "10.1136/bcr-2018-226455",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30642852/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36791251",
      "type": "publication",
      "title": "Inflammatory and Nested Testicular Sex Cord Tumor: A Novel Neoplasm With Aggressive Clinical Behavior and Frequent EWSR1::ATF1 Gene Fusions.",
      "journal": "The American journal of surgical pathology",
      "year": 2023,
      "pmid": "36791251",
      "doi": "10.1097/PAS.0000000000002022",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36791251/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38678331",
      "type": "publication",
      "title": "[Clinicopathological and molecular characteristics of angiomatoid fibrous histiocytoma in children].",
      "journal": "Zhonghua bing li xue za zhi = Chinese journal of pathology",
      "year": 2024,
      "pmid": "38678331",
      "doi": "10.3760/cma.j.cn112151-20231026-00316",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38678331/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42739277",
      "type": "publication",
      "title": "ALK Expression Without ALK Rearrangement in EWSR1::ATF1-Fused Inflammatory and Nested Testicular Sex Cord Tumor.",
      "journal": "Diagnostics (Basel, Switzerland)",
      "year": 2026,
      "pmid": "42739277",
      "doi": "10.3390/diagnostics16172847",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42739277/",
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
