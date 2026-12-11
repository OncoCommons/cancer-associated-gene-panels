# LMO3 — evidence as a cancer driver

LMO3 (LIM domain only 3, alias RBTN3) encodes a small LIM-domain protein that has no DNA-binding domain of its own and works by bridging transcription factors. One adult solid classification lists it as a tumour suppressor with every event type switched on. The literature does not support that, and the direction is the interesting part: where LMO3 has been studied in cancer it behaves as an **oncogene**. It is overexpressed in unfavourable neuroblastoma, where it binds the neuronal transcription factor HEN2 and drives growth [PMID:15930276](https://pubmed.ncbi.nlm.nih.gov/15930276/), [PMID:21573214](https://pubmed.ncbi.nlm.nih.gov/21573214/), and it is the 5' partner of a recurrent activating LMO3-BORCS5 fusion identified in Ewing sarcoma at relapse [PMID:31488873](https://pubmed.ncbi.nlm.nih.gov/31488873/). The adult solid literature is thinner and inconsistent: LMO3 promotes invasion in gastric cancer [PMID:29436606](https://pubmed.ncbi.nlm.nih.gov/29436606/) and proliferation in papillary thyroid carcinoma [PMID:35350839](https://pubmed.ncbi.nlm.nih.gov/35350839/), while a 2024 study reports it as a suppressor of the basal-like/squamous subtype of pancreatic cancer [PMID:38366633](https://pubmed.ncbi.nlm.nih.gov/38366633/). All of this is expression biology. Not one publication reports a recurrent somatic LMO3 mutation, amplification or homozygous deletion in any tumour type, and LMO3 is absent from the OncoKB curated gene list.

**Verdict:** `emerging` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 6 entries, best 6 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO direction, low confidence; the panel's TSG call is not supported

Four adult solid studies exist and they do not agree. LMO3 promotes invasion and proliferation in gastric cancer through Akt-mTOR and Akt-GSK3beta signalling [PMID:29436606](https://pubmed.ncbi.nlm.nih.gov/29436606/), and promotes proliferation and metastasis in papillary thyroid carcinoma through LIMK1-mediated cofilin and beta-catenin [PMID:35350839](https://pubmed.ncbi.nlm.nih.gov/35350839/). Against that, a 2024 study reports LMO3 as a suppressor of the basal-like/squamous subtype of pancreatic cancer, reducing disease aggressiveness through glycerol 3-phosphate metabolism [PMID:38366633](https://pubmed.ncbi.nlm.nih.gov/38366633/). Every one of these is a knockdown or overexpression experiment plus an expression-survival correlation; none examines LMO3 genotype. The class recorded is `onco` at low confidence because that is where the weight of the adult work sits, but the honest summary is that the direction is unsettled and the panel's TSG assignment has no cohort behind it in this group.

### Haematological — not reviewed

Not reviewed. No panel in this repository lists LMO3 in the haematological group, so there was no claim to test. This is worth flagging as an open question rather than a blank: the paralogues LMO1 and LMO2 are long-established T-ALL oncogenes activated by translocation, so an absence of LMO3 haematological evidence in this file reflects the fact that nobody here looked, not a finding that none exists.

### Paediatric — ONCO, moderate confidence — and no panel here lists it

This is where LMO3's cancer literature is strongest, and none of the curated calls here covers it. LMO3 was identified as an interacting partner of the neuronal basic helix-loop-helix factor HEN2, with the pair acting as an oncogene in neuroblastoma [PMID:15930276](https://pubmed.ncbi.nlm.nih.gov/15930276/); a follow-up showed the LMO3-HEN2 complex transactivates MASH1 to enhance neuroblastoma cell growth [PMID:21573214](https://pubmed.ncbi.nlm.nih.gov/21573214/). Separately, an LMO3-BORCS5 fusion was identified in Ewing sarcoma at relapse and shown to drive tumour progression [PMID:31488873](https://pubmed.ncbi.nlm.nih.gov/31488873/). Both lines of work describe gain of function. If LMO3 is to be reported at all, it should be as an oncogene in paediatric tumours, which is neither the class nor the group the adult solid call asserts.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic LMO3 missense hotspot has been reported in any tumour type.

**Refuting**

- None. No study has sequenced LMO3 across a cohort and reported an absence of hotspots, so this is absence of investigation rather than published refutation.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No study reports recurrent or functionally characterised somatic LMO3 missense variants.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No truncating LMO3 variant has been reported in a tumour cohort.

**Refuting**

- None found.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None for an adult solid tumour.
- Context, not support: the one structural rearrangement reported at the LMO3 locus is an activating LMO3-BORCS5 fusion found in Ewing sarcoma at relapse, which creates a functional oncogene rather than disrupting the gene body, and in a paediatric tumour ([PMID:31488873](https://pubmed.ncbi.nlm.nih.gov/31488873/)).

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal LMO3 amplification has been reported.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent homozygous LMO3 deletion has been reported.

**Refuting**

- None found.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline LMO3 variant has been associated with cancer predisposition.

**Refuting**

- None found. `LMO3[Title] AND (germline OR predisposition OR variant)` returns two papers, one on adipocyte metabolism in obesity and one the Ewing sarcoma fusion; neither concerns germline predisposition.

## Evidence against

Searched deliberately and found no reappraisal, because there is no driver claim to reappraise: no publication argues that LMO3 is a cancer driver gene on genomic grounds, so none argues the opposite either. The searches run were `LMO3[Title] AND cancer` (21 papers), `LMO3[Title] AND (oncogene OR tumor suppressor OR driver)` (18), `LMO3[Title] AND neuroblastoma[Title]` (2), `LMO3[Title] AND (germline OR predisposition OR variant)` (2), and the alias searches in the table above, which returned nothing.

The one genuine conflict is internal to the literature rather than between literature and panel: the pancreatic study [PMID:38366633](https://pubmed.ncbi.nlm.nih.gov/38366633/) reports a suppressor role that the gastric [PMID:29436606](https://pubmed.ncbi.nlm.nih.gov/29436606/) and thyroid [PMID:35350839](https://pubmed.ncbi.nlm.nih.gov/35350839/) studies contradict. All three are expression-manipulation experiments in cell lines with survival correlations attached, a design that frequently produces opposite answers in different tissues, and none of them bears on whether a somatic LMO3 event should be reported.

The mode-of-action check does find an inversion, and it runs against the panel: the only mechanistically characterised LMO3 events in cancer, the HEN2 complex in neuroblastoma and the BORCS5 fusion in Ewing sarcoma, are both activating. A TSG label with `deletion` and `nonsense` set is the wrong shape for a gene whose published cancer biology is gain of function. LMO3 is also absent from the OncoKB curated gene list and has no CIViC feature record.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | LMO3 interacts with neuronal transcription factor, HEN2, and acts as an oncogene in neuroblastoma. *Cancer research* | 2005 | [PMID:15930276](https://pubmed.ncbi.nlm.nih.gov/15930276/) · [doi](https://doi.org/10.1158/0008-5472.CAN-04-4630) |
| 2 | Oncogenic LMO3 collaborates with HEN2 to enhance neuroblastoma cell growth through transactivation of Mash1. *PloS one* | 2011 | [PMID:21573214](https://pubmed.ncbi.nlm.nih.gov/21573214/) · [doi](https://doi.org/10.1371/journal.pone.0019297) |
| 3 | Newly identified LMO3-BORCS5 fusion oncogene in Ewing sarcoma at relapse is a driver of tumor progression. *Oncogene* | 2019 | [PMID:31488873](https://pubmed.ncbi.nlm.nih.gov/31488873/) · [doi](https://doi.org/10.1038/s41388-019-0914-3) |
| 4 | LMO3 is a suppressor of the basal-like/squamous subtype and reduces disease aggressiveness of pancreatic cancer through glycerol 3-phosphate metabolism. *Carcinogenesis* | 2024 | [PMID:38366633](https://pubmed.ncbi.nlm.nih.gov/38366633/) · [doi](https://doi.org/10.1093/carcin/bgae011) |
| 5 | LMO3 promotes gastric cancer cell invasion and proliferation through Akt-mTOR and Akt-GSK3β signaling. *International journal of molecular medicine* | 2018 | [PMID:29436606](https://pubmed.ncbi.nlm.nih.gov/29436606/) · [doi](https://doi.org/10.3892/ijmm.2018.3476) |
| 6 | LMO3 promotes proliferation and metastasis of papillary thyroid carcinoma cells by regulating LIMK1-mediated cofilin and the β-catenin pathway. *Open medicine (Warsaw, Poland)* | 2022 | [PMID:35350839](https://pubmed.ncbi.nlm.nih.gov/35350839/) · [doi](https://doi.org/10.1515/med-2022-0419) |
| 7 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and LMO3 is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "LMO3",
  "hgnc_id": "HGNC:6643",
  "aliases": [
    "RBTN3",
    "RBTNL2",
    "RHOM3",
    "Rhom-3"
  ],
  "aliases_source": "NCBI Gene GeneID:55885 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "emerging",
  "summary": "LMO3 is a LIM-domain transcriptional cofactor with a real but narrow cancer literature, and all of it points the opposite way from the adult solid TSG label: it acts as an oncogene with HEN2 in neuroblastoma and is the 5' partner of an activating LMO3-BORCS5 fusion in relapsed Ewing sarcoma. No study reports recurrent somatic LMO3 point mutation, amplification or deletion in any adult solid tumour, so none of the seven reported events is supported.",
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
        "gastric adenocarcinoma",
        "papillary thyroid carcinoma",
        "pancreatic ductal adenocarcinoma"
      ],
      "note": "The adult solid evidence is expression-level only and inconsistent in direction: LMO3 promotes invasion and proliferation in gastric cancer and papillary thyroid carcinoma, while one 2024 study reports it as a suppressor of the basal-like/squamous subtype of pancreatic cancer. On balance the oncogenic direction dominates, so the panel's TSG label is not supported, and no somatic driver event of any kind has been reported in an adult solid tumour."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists LMO3 in this group and the haematological literature was not reviewed. Note that the related LIM-only genes LMO1 and LMO2 are established T-ALL oncogenes, which makes this an open question worth a dedicated review rather than a negative finding."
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
        "neuroblastoma",
        "Ewing sarcoma"
      ],
      "note": "Recorded although no panel here lists LMO3 in this group, because this is where its best cancer evidence sits. LMO3 is overexpressed in unfavourable neuroblastoma and drives growth through a complex with HEN2 that transactivates MASH1, and an activating LMO3-BORCS5 fusion was identified as a driver of progression in Ewing sarcoma at relapse. Both findings are oncogenic, which is the opposite of the panel's TSG call."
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
      "refuting": [],
      "note": "No recurrent somatic LMO3 hotspot has been reported in any tumour type, and no cohort has looked and found none. The gene's cancer literature is entirely expression and fusion biology. This flag has nothing behind it either way."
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
      "note": "No somatic LMO3 missense variant has been reported as recurrent or functionally characterised in any cancer. LMO3 is a 145-residue LIM-only protein with no catalytic site, so the usual activating-missense model does not obviously apply. The flag is untested."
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
      "note": "No nonsense, frameshift or splice variant of LMO3 has been reported in a tumour series. This flag follows from the panel's TSG label rather than from data, and the published direction of effect is gain of function rather than loss."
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
      "note": "No study reports structural disruption of the LMO3 gene body in an adult solid tumour. The only rearrangement published at this locus is an activating LMO3-BORCS5 fusion in relapsed Ewing sarcoma, which is a gain-of-function event in a paediatric tumour and does not support a loss-of-function disruption flag."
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
      "note": "No recurrent focal amplification of LMO3 has been reported in any tumour type. High LMO3 expression in neuroblastoma is transcriptional rather than copy-number driven in the published work. The flag is untested."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent homozygous deletion of LMO3 has been reported in any tumour type. This is the flag that follows most directly from the panel's TSG assignment, and it is the one least supported by the gain-of-function direction of the published evidence."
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
      "note": "No germline LMO3 variant has been associated with cancer predisposition in any published study. The panel's four germline columns are set to ANY for all 801 of its genes, so this flag carries no per-gene information. It is untested, not refuted."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 6 entries, best 6 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:15930276",
      "type": "publication",
      "title": "LMO3 interacts with neuronal transcription factor, HEN2, and acts as an oncogene in neuroblastoma.",
      "journal": "Cancer research",
      "year": 2005,
      "pmid": "15930276",
      "doi": "10.1158/0008-5472.CAN-04-4630",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15930276/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21573214",
      "type": "publication",
      "title": "Oncogenic LMO3 collaborates with HEN2 to enhance neuroblastoma cell growth through transactivation of Mash1.",
      "journal": "PloS one",
      "year": 2011,
      "pmid": "21573214",
      "doi": "10.1371/journal.pone.0019297",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21573214/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31488873",
      "type": "publication",
      "title": "Newly identified LMO3-BORCS5 fusion oncogene in Ewing sarcoma at relapse is a driver of tumor progression.",
      "journal": "Oncogene",
      "year": 2019,
      "pmid": "31488873",
      "doi": "10.1038/s41388-019-0914-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31488873/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38366633",
      "type": "publication",
      "title": "LMO3 is a suppressor of the basal-like/squamous subtype and reduces disease aggressiveness of pancreatic cancer through glycerol 3-phosphate metabolism.",
      "journal": "Carcinogenesis",
      "year": 2024,
      "pmid": "38366633",
      "doi": "10.1093/carcin/bgae011",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38366633/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29436606",
      "type": "publication",
      "title": "LMO3 promotes gastric cancer cell invasion and proliferation through Akt-mTOR and Akt-GSK3β signaling.",
      "journal": "International journal of molecular medicine",
      "year": 2018,
      "pmid": "29436606",
      "doi": "10.3892/ijmm.2018.3476",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29436606/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35350839",
      "type": "publication",
      "title": "LMO3 promotes proliferation and metastasis of papillary thyroid carcinoma cells by regulating LIMK1-mediated cofilin and the β-catenin pathway.",
      "journal": "Open medicine (Warsaw, Poland)",
      "year": 2022,
      "pmid": "35350839",
      "doi": "10.1515/med-2022-0419",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35350839/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and LMO3 is not one of them.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/api/v1/utils/allCuratedGenes",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
