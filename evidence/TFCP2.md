# TFCP2 — evidence as a cancer driver

TFCP2 encodes LSF (Late SV40 Factor / LBP-1c), a CP2-family transcription
factor. It is listed in adult solid tumours as **ONCO**, and that sign is right — but the event
that makes TFCP2 a cancer gene is not one the per-gene settings were made
for. `FUS::TFCP2` and `EWSR1::TFCP2` fusions define **epithelioid and spindle
cell rhabdomyosarcoma**, an aggressive bone-predominant sarcoma with a striking
predilection for the gnathic and craniofacial skeleton, now an established
diagnostic entity with a decade of case series behind it. Separately and
independently, LSF is an oncogene in hepatocellular carcinoma with demonstrated
oncogene addiction. What there is **no** evidence for is recurrent TFCP2 point
mutation, hotspot, amplification or deletion. The practical reading: the one
TFCP2 event worth reporting is a structural rearrangement, and that is the flag
(`disruption`) a reader should weight.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from NCBI Gene (GeneID:7024, TFCP2 at 12q13.12-q13.13) and
HGNC:11748 on 2026-12-08, not recalled.

| Query | Yield |
| --- | --- |
| `TFCP2[Title] AND (rhabdomyosarcoma OR sarcoma OR fusion OR rearrangement)[Title]` | 36 records, a coherent clinicopathological literature on TFCP2-rearranged rhabdomyosarcoma from 2018 onward. |
| `(LSF OR TFCP2)[Title] AND (hepatocellular OR oncogene OR angiogenesis OR metastasis)[Title]` | 13 records. The alias is essential: the hepatocellular oncogene work is published under **LSF**, not TFCP2. `LSF` also collides with "lung shunt fraction" and with "least significant difference", so hits were checked individually. |
| `(TFCP2 OR LSF OR LBP-1c)[Title] AND (leukemia OR lymphoma OR myeloma OR erythroid OR hematopoietic)[Title]` | Checked, **empty** (0 records). |
| `SEF[Title]`, `TFCP2C[Title]`, `LSF1D[Title]`, `CP2[Title]` | `SEF` collides with "similar expression to FGF" (a different gene, IL17RD) and with sun protection terminology; `TFCP2C` is the mouse paralogue symbol (TFCP2L1 in human); `LSF1D` and `CP2` returned nothing specific to this gene. None surfaced a TFCP2 cancer paper the other queries had missed. |
| `TFCP2[Title] AND (passenger OR artefact OR false positive OR reappraisal OR revisited OR no evidence)[Title]` | Checked, empty. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 4 of 6 entries reach the threshold, best 16 citations (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO, high confidence, on fusion evidence

**The fusion entity.** Spindle cell rhabdomyosarcoma of bone with a `FUS-TFCP2`
fusion was described as a new subtype in 2018
([PMID:29758589](https://pubmed.ncbi.nlm.nih.gov/29758589/)). The largest early
series analysed 11 head-and-neck rhabdomyosarcomas: seven had `FUS-TFCP2`
fusions and four had `EWSR1-TFCP2`, all but one intraosseous, affecting the
mandible, maxilla and skull, with mixed epithelioid and spindle morphology,
coexpression of desmin, myogenin, MyoD1, ALK and cytokeratin, an intragenic ALK
deletion in 43%, median age 29 years (range 16–74), and two disease-related
deaths ([PMID:33382123](https://pubmed.ncbi.nlm.nih.gov/33382123/)). A 2025
series of 10 further cases with a literature review confirms the entity
([PMID:40361368](https://pubmed.ncbi.nlm.nih.gov/40361368/)).

Two things follow. The age range places this squarely in adult and
adolescent/young-adult solid oncology as well as paediatric practice. And the
constant ALK overexpression gives the fusion a therapeutic handle: radiotherapy
combined with ALK inhibitors has been reported as effective in intraosseous
rhabdomyosarcoma carrying the `FUS-TFCP2` transcript
([PMID:31965718](https://pubmed.ncbi.nlm.nih.gov/31965718/)). A `treatment`
class is **not** assigned here, because the therapeutic target is ALK rather
than TFCP2 and the evidence is case reports rather than a trial — but a
maintainer deciding how to weight this gene should know that the association
exists.

**The hepatocellular strand.** Independently of the sarcoma work, LSF was shown
to function as an oncogene in hepatocellular carcinoma
([PMID:20404171](https://pubmed.ncbi.nlm.nih.gov/20404171/)), and antiproliferative
small-molecule LSF inhibitors revealed **oncogene addiction** to LSF in HCC
([PMID:22396589](https://pubmed.ncbi.nlm.nih.gov/22396589/)). Those inhibitors
are preclinical; no trial was located.

Both strands support ONCO, which is what the panel says. The disagreement with
the panel is not about sign but about **which event**: six of the seven flags
encode small-variant or copy-number events for which no TFCP2 evidence exists.

### Haematological — reviewed, no evidence found

A title search combining TFCP2 and its LSF/LBP-1c aliases with leukaemia,
lymphoma, myeloma, erythroid and haematopoietic returned **zero records**. No
panel in this repository lists TFCP2 in this group. Checked, empty.

### Paediatric — ONCO, moderate confidence

TFCP2-rearranged rhabdomyosarcoma occurs in children as well as adults — a
reported case in the bladder of an 8-year-old
([PMID:36031724](https://pubmed.ncbi.nlm.nih.gov/36031724/)), and the ALK-inhibitor
report appeared in *Pediatric Blood & Cancer*
([PMID:31965718](https://pubmed.ncbi.nlm.nih.gov/31965718/)). Confidence is
moderate rather than high because the published series skew to adolescents and
young adults (median 29 years in the largest series), so the paediatric evidence
is a set of case reports rather than a paediatric cohort. No panel in this
repository lists TFCP2 in the paediatric group, which on this evidence is an
omission worth considering.

## Events

### disruption — supporting (high)

Groups: adult_solid

**Supporting**

- `FUS-TFCP2` fusion defines spindle cell rhabdomyosarcoma of bone ([PMID:29758589](https://pubmed.ncbi.nlm.nih.gov/29758589/)).
- Series of 11 head-and-neck rhabdomyosarcomas: 7 `FUS-TFCP2`, 4 `EWSR1-TFCP2`, with consistent morphology, ALK coexpression and aggressive behaviour ([PMID:33382123](https://pubmed.ncbi.nlm.nih.gov/33382123/)).
- A further 10 cases with literature review, confirming the entity ([PMID:40361368](https://pubmed.ncbi.nlm.nih.gov/40361368/)).
- Paediatric occurrence ([PMID:36031724](https://pubmed.ncbi.nlm.nih.gov/36031724/)) and ALK-inhibitor responsiveness ([PMID:31965718](https://pubmed.ncbi.nlm.nih.gov/31965718/)).

**Refuting**

- None found. The searched counter-terms returned nothing, and the entity has been independently replicated by multiple pathology groups across continents.

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent TFCP2 codon has been described in any tumour type.

**Refuting**

- Nothing published argues against one; the question has not been asked. Where recurrence in a single analysis would be the only support, Lawrence 2013 is the standing caution ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No cancer-associated TFCP2 missense substitution has been functionally characterised.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- The direction is wrong for the gene as the panel itself classifies it: TFCP2 is an ONCO call, HCC shows oncogene **addiction** to LSF ([PMID:22396589](https://pubmed.ncbi.nlm.nih.gov/22396589/)), and the sarcoma lesion is a gain-of-function fusion rather than gene inactivation.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. The HCC work measures LSF protein and activity, not copy number, and no focal gain at 12q13 has been attributed to TFCP2.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- As for truncating: homozygous loss is the opposite of the direction supported for an ONCO-classified gene with demonstrated oncogene addiction ([PMID:22396589](https://pubmed.ncbi.nlm.nih.gov/22396589/)).

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None sufficient. One candidate-gene study reports a TFCP2 polymorphism associated with predisposition to, and transplant prognosis of, hepatocellular carcinoma ([PMID:28348581](https://pubmed.ncbi.nlm.nih.gov/28348581/)). A single underpowered SNP association is not a germline predisposition claim, and no replication was found.

**Refuting**

- None found. No per-gene germline information is carried for TFCP2.

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases and map location read
from NCBI Gene and HGNC on the same date; database content can change under a
stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Spindle cell rhabdomyosarcoma of bone with FUS-TFCP2 fusion: confirmation of a very recently described rhabdomyosarcoma subtype. *Histopathology* | 2018 | [PMID:29758589](https://pubmed.ncbi.nlm.nih.gov/29758589/) · [doi](https://doi.org/10.1111/his.13649) |
| 2 | Head and neck rhabdomyosarcoma with TFCP2 fusions and ALK overexpression: a clinicopathological and molecular analysis of 11 cases. *Histopathology* | 2021 | [PMID:33382123](https://pubmed.ncbi.nlm.nih.gov/33382123/) · [doi](https://doi.org/10.1111/his.14323) |
| 3 | TFCP2 Fusion-Positive Rhabdomyosarcomas: A Report of 10 Cases and a Review of the Literature. *Cancers* | 2025 | [PMID:40361368](https://pubmed.ncbi.nlm.nih.gov/40361368/) · [doi](https://doi.org/10.3390/cancers17091441) |
| 4 | The combination of radiotherapy and ALK inhibitors is effective in the treatment of intraosseous rhabdomyosarcoma with FUS-TFCP2 fusion transcript. *Pediatric blood & cancer* | 2020 | [PMID:31965718](https://pubmed.ncbi.nlm.nih.gov/31965718/) · [doi](https://doi.org/10.1002/pbc.28185) |
| 5 | TFCP2-rearranged epithelioid and spindle cell rhabdomyosarcoma in the bladder: A rare case in an 8-year-old female child. *Pediatric blood & cancer* | 2023 | [PMID:36031724](https://pubmed.ncbi.nlm.nih.gov/36031724/) · [doi](https://doi.org/10.1002/pbc.29935) |
| 6 | Transcription factor Late SV40 Factor (LSF) functions as an oncogene in hepatocellular carcinoma. *Proceedings of the National Academy of Sciences of the United States of America* | 2010 | [PMID:20404171](https://pubmed.ncbi.nlm.nih.gov/20404171/) · [doi](https://doi.org/10.1073/pnas.1000374107) |
| 7 | Antiproliferative small-molecule inhibitors of transcription factor LSF reveal oncogene addiction to LSF in hepatocellular carcinoma. *Proceedings of the National Academy of Sciences of the United States of America* | 2012 | [PMID:22396589](https://pubmed.ncbi.nlm.nih.gov/22396589/) · [doi](https://doi.org/10.1073/pnas.1121601109) |
| 8 | TFCP2 Genetic Polymorphism Is Associated with Predisposition to and Transplant Prognosis of Hepatocellular Carcinoma. *Gastroenterology research and practice* | 2017 | [PMID:28348581](https://pubmed.ncbi.nlm.nih.gov/28348581/) · [doi](https://doi.org/10.1155/2017/6353248) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | NCBI Gene — TFCP2 (GeneID:7024), 12q13.12-q13.13, aliases LBP1C, LSF, LSF1D, SEF, TFCP2C | — | [ncbi.nlm.nih.gov/gene/7024](https://www.ncbi.nlm.nih.gov/gene/7024) |
| 11 | HGNC — TFCP2 (HGNC:11748), alias_symbol SEF, CP2, LSF, LBP-1C, TFCP2C | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11748) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "TFCP2",
  "hgnc_id": "HGNC:11748",
  "aliases": [
    "LSF",
    "LBP1C",
    "LBP-1C",
    "CP2",
    "SEF",
    "LSF1D",
    "TFCP2C"
  ],
  "aliases_source": "NCBI Gene GeneID:7024 ('Also known as') and HGNC:11748 (alias_symbol), both read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "TFCP2 is an established cancer gene through a single event type: FUS::TFCP2 and EWSR1::TFCP2 fusions define epithelioid and spindle cell rhabdomyosarcoma, a bone-predominant entity replicated across many series, and independently LSF is an oncogene with demonstrated oncogene addiction in hepatocellular carcinoma. Nothing supports recurrent TFCP2 point mutation, hotspot, amplification or deletion, so disruption is the only one of the panel's seven flags with evidence behind it.",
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
        "epithelioid and spindle cell rhabdomyosarcoma",
        "hepatocellular carcinoma"
      ],
      "note": "The panel's ONCO sign is correct but is carried entirely by fusions: FUS::TFCP2 and EWSR1::TFCP2 define an aggressive bone-predominant rhabdomyosarcoma replicated across multiple series, with an independent oncogene-addiction case for LSF in hepatocellular carcinoma, while six of the panel's seven flags encode small-variant or copy-number events for which no TFCP2 evidence exists."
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
      "note": "A title search combining TFCP2 with its LSF and LBP-1c aliases and the terms leukaemia, lymphoma, myeloma, erythroid and haematopoietic returned zero records, so this is a checked-and-empty finding rather than an unsearched group."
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
        "TFCP2-rearranged rhabdomyosarcoma"
      ],
      "note": "TFCP2-rearranged rhabdomyosarcoma is reported in children, including a bladder case in an 8-year-old and an ALK-inhibitor response reported in a paediatric oncology journal, but the published series skew to adolescents and young adults with a median age of 29, so the paediatric evidence is case reports rather than a cohort."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:29758589",
        "PMID:33382123",
        "PMID:40361368",
        "PMID:36031724",
        "PMID:31965718"
      ],
      "refuting": [],
      "note": "FUS::TFCP2 and EWSR1::TFCP2 fusions define epithelioid and spindle cell rhabdomyosarcoma, replicated independently by multiple pathology groups and accompanied by constant ALK overexpression with reported ALK-inhibitor responses. The counter-evidence search returned nothing against the entity."
    },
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
      "note": "No recurrent TFCP2 codon has been described in any tumour type and the question has not been asked. Where recurrence in a single analysis would be the only support, Lawrence 2013 is the standing caution."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cancer-associated TFCP2 missense substitution has been functionally characterised, and nothing published argues against one."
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
        "PMID:22396589"
      ],
      "note": "No truncating TFCP2 mutation has been reported in a tumour. The loss-of-function direction is wrong for a gene the panel itself calls ONCO and to which hepatocellular carcinoma shows oncogene addiction."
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
      "note": "The hepatocellular work measures LSF protein and activity rather than copy number, and no focal gain at 12q13 has been attributed to TFCP2. Nothing published addresses TFCP2 amplification either way."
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
        "PMID:22396589"
      ],
      "note": "No homozygous TFCP2 deletion has been reported. Biallelic loss is the opposite of the direction supported for an ONCO-classified gene with demonstrated oncogene addiction."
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
      "note": "The only germline-adjacent report is a single candidate-gene study associating a TFCP2 polymorphism with hepatocellular carcinoma predisposition, which is underpowered and unreplicated. Germline reporting here was switched on indiscriminately and carries no per-gene information."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 4 of 6 entries reach the threshold, best 16 citations (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:29758589",
      "type": "publication",
      "title": "Spindle cell rhabdomyosarcoma of bone with FUS-TFCP2 fusion: confirmation of a very recently described rhabdomyosarcoma subtype.",
      "journal": "Histopathology",
      "year": 2018,
      "pmid": "29758589",
      "doi": "10.1111/his.13649",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29758589/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33382123",
      "type": "publication",
      "title": "Head and neck rhabdomyosarcoma with TFCP2 fusions and ALK overexpression: a clinicopathological and molecular analysis of 11 cases.",
      "journal": "Histopathology",
      "year": 2021,
      "pmid": "33382123",
      "doi": "10.1111/his.14323",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33382123/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40361368",
      "type": "publication",
      "title": "TFCP2 Fusion-Positive Rhabdomyosarcomas: A Report of 10 Cases and a Review of the Literature.",
      "journal": "Cancers",
      "year": 2025,
      "pmid": "40361368",
      "doi": "10.3390/cancers17091441",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40361368/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31965718",
      "type": "publication",
      "title": "The combination of radiotherapy and ALK inhibitors is effective in the treatment of intraosseous rhabdomyosarcoma with FUS-TFCP2 fusion transcript.",
      "journal": "Pediatric blood & cancer",
      "year": 2020,
      "pmid": "31965718",
      "doi": "10.1002/pbc.28185",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31965718/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36031724",
      "type": "publication",
      "title": "TFCP2-rearranged epithelioid and spindle cell rhabdomyosarcoma in the bladder: A rare case in an 8-year-old female child.",
      "journal": "Pediatric blood & cancer",
      "year": 2023,
      "pmid": "36031724",
      "doi": "10.1002/pbc.29935",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36031724/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20404171",
      "type": "publication",
      "title": "Transcription factor Late SV40 Factor (LSF) functions as an oncogene in hepatocellular carcinoma.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2010,
      "pmid": "20404171",
      "doi": "10.1073/pnas.1000374107",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20404171/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22396589",
      "type": "publication",
      "title": "Antiproliferative small-molecule inhibitors of transcription factor LSF reveal oncogene addiction to LSF in hepatocellular carcinoma.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2012,
      "pmid": "22396589",
      "doi": "10.1073/pnas.1121601109",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22396589/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28348581",
      "type": "publication",
      "title": "TFCP2 Genetic Polymorphism Is Associated with Predisposition to and Transplant Prognosis of Hepatocellular Carcinoma.",
      "journal": "Gastroenterology research and practice",
      "year": 2017,
      "pmid": "28348581",
      "doi": "10.1155/2017/6353248",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28348581/",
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
      "id": "NCBIGene:7024",
      "type": "database",
      "title": "NCBI Gene - TFCP2 (GeneID:7024), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/7024",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:11748",
      "type": "database",
      "title": "HGNC - TFCP2 (HGNC:11748), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11748",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
