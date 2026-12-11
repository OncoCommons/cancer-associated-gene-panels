# NTN1 — evidence as a cancer driver

NTN1 encodes netrin-1, a secreted laminin-related protein best known as an axon guidance cue and, in cancer, as the ligand of the dependence receptors DCC and UNC5. The logic of that system is what makes the panel's TSG label a problem: an unbound dependence receptor actively triggers apoptosis, so the tumour-suppressive members of this pathway are the *receptors*, and tumours escape by **upregulating the ligand**. That is what the literature reports. Netrin-1 is upregulated in tumours undergoing epithelial-mesenchymal transition, and the netrin-1-blocking monoclonal antibody NP137, already in clinical trials (ClinicalTrials.gov NCT02977195), reduced the proportion of EMT tumour cells, reduced metastasis and increased chemosensitivity [PMID:37532929](https://pubmed.ncbi.nlm.nih.gov/37532929/). Netrin-1 blockade also depletes tumour-associated myeloid-derived suppressor cells and relieves resistance to chemotherapy and immune checkpoint inhibition [PMID:37633969](https://pubmed.ncbi.nlm.nih.gov/37633969/), and netrin-1 promotes pancreatic tumorigenesis through NEO1 [PMID:41474982](https://pubmed.ncbi.nlm.nih.gov/41474982/). The evidence is functional and pharmacological rather than genomic: no recurrent somatic NTN1 mutation, amplification or homozygous deletion has been reported, and NTN1 is absent from the OncoKB curated gene list. One alias needs care — NET1 is also the approved symbol of a different gene, neuroepithelial cell transforming 1.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 4 of 18 entries reach the threshold, best 4 citations (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO + treatment (target), moderate confidence; the panel's TSG call inverts the pathway

The mechanism matters for reading the panel row correctly. DCC and UNC5 are dependence receptors: in the absence of netrin-1 they actively induce apoptosis, and in its presence they do not. Loss of the receptor and gain of the ligand are therefore two routes to the same end, and it is the receptors, not NTN1, that behave as tumour suppressors. The published tumour biology follows that logic. Netrin-1 is upregulated in a mouse model of skin squamous cell carcinoma undergoing spontaneous EMT; NP137, a netrin-1-blocking monoclonal antibody in clinical trials under NCT02977195, reduced the proportion of EMT tumour cells, reduced metastasis and increased chemosensitivity, and knockdown of netrin-1 or UNC5B in tumour cells inhibited EMT cell-autonomously [PMID:37532929](https://pubmed.ncbi.nlm.nih.gov/37532929/). The same work drew commentary framing netrin-1 blockade as a strategy against endometrial cancer [PMID:37532846](https://pubmed.ncbi.nlm.nih.gov/37532846/) and as the first pharmacological handle on EMT [PMID:37604979](https://pubmed.ncbi.nlm.nih.gov/37604979/), [PMID:37594250](https://pubmed.ncbi.nlm.nih.gov/37594250/).

Supporting work extends the picture: netrin-1 blockade inhibits tumour-associated myeloid-derived suppressor cells and alleviates resistance to chemotherapy and immune checkpoint inhibition [PMID:37633969](https://pubmed.ncbi.nlm.nih.gov/37633969/); netrin-1 promotes pancreatic tumorigenesis and innervation through NEO1 [PMID:41474982](https://pubmed.ncbi.nlm.nih.gov/41474982/); and a Delta40 p53 isoform upregulates netrin-1/UNC5B and potentiates netrin-1's pro-oncogenic activity [PMID:34470826](https://pubmed.ncbi.nlm.nih.gov/34470826/).

Two classes are recorded. `onco` because the gene's product promotes tumour survival and EMT when overexpressed. `treatment` of the **target** kind, because NP137 blocks the protein and is in clinical trials — not of the selection kind, since no validated NTN1-based biomarker currently selects who is treated. What is *not* recorded is `tsg`, and the gap between that and the panel's TSG label is the most useful thing in this file.

### Haematological — ONCO, low confidence — and no panel here lists it

Searched as its own question. Netrin-1 expression and its targeting have been examined in multiple myeloma [PMID:34585999](https://pubmed.ncbi.nlm.nih.gov/34585999/), carrying the same ligand-blockade rationale into a haematological disease. That is one study, so `onco` is recorded at low confidence; no panel in this repository lists NTN1 in this group, and the finding is included because leaving the row unassessed would have misrepresented a literature that does exist.

### Paediatric — ONCO, low confidence — and no panel here lists it

Also searched rather than inferred. Sonic hedgehog medulloblastomas were shown to depend on netrin-1 for survival [PMID:40461501](https://pubmed.ncbi.nlm.nih.gov/40461501/), which is a dependency result in a paediatric brain tumour and the sort of finding that would motivate testing netrin-1 blockade there. One study, one tumour type, no panel in this repository listing the gene for this group: `onco` at low confidence.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic NTN1 hotspot has been reported in any tumour type.

**Refuting**

- None found. No cohort has sequenced NTN1 and reported an absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic NTN1 missense variant has been reported as recurrent or functionally characterised.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No truncating NTN1 variant has been reported in a tumour cohort.

**Refuting**

- Against the direction rather than the fact: every functional study shows tumours gaining netrin-1 rather than losing it, so a loss-of-function flag on the ligand is the wrong shape for this pathway ([PMID:37532929](https://pubmed.ncbi.nlm.nih.gov/37532929/)).

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural disruption of the NTN1 gene body has been reported in cancer.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None demonstrated. This is the flag the biology would predict, since tumours gain netrin-1, but the published mechanism of gain is transcriptional and no study establishes recurrent focal NTN1 amplification ([PMID:37532929](https://pubmed.ncbi.nlm.nih.gov/37532929/)).

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent homozygous NTN1 deletion has been reported.

**Refuting**

- Against the direction: the dependence-receptor model predicts selection for more ligand, not less, and the deleted members of this pathway in colorectal cancer are the receptors DCC and UNC5 rather than NTN1 ([PMID:37532929](https://pubmed.ncbi.nlm.nih.gov/37532929/)).

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline NTN1 variant has been associated with cancer predisposition.

**Refuting**

- None found. Germline NTN1 variants are described in congenital mirror movements, a neurological phenotype with no reported tumour risk.

## Evidence against

The deliberate counter-search produced a direction problem rather than a passenger argument, and it is the clearest finding in this file. Searching `netrin-1[Title] AND (cancer OR tumor OR carcinoma OR dependence receptor)` (607 hits), `netrin-1[Title] AND (amplification OR gain OR overexpression)` (111 hits) and `netrin-1[Title] AND (antibody OR clinical trial OR NP137)` (96 hits) returns no paper describing NTN1 as a tumour suppressor and none reporting its recurrent somatic inactivation. What the field describes is the opposite: tumours gain netrin-1 to neutralise the apoptotic signalling of unbound DCC and UNC5 receptors, and the clinical strategy is to take the ligand away [PMID:37532929](https://pubmed.ncbi.nlm.nih.gov/37532929/).

This is the classic way a TSG label lands on the wrong gene in a pathway. DCC is a textbook tumour suppressor deleted in colorectal cancer, UNC5 receptors behave similarly, and an automated mode-of-action assignment working at pathway level can carry that label onto the ligand. A curator should check whether the NTN1 TSG call derives from receptor-level evidence.

No evidence was found that netrin-1 is a passenger. The honest limitation is a different one: the entire case rests on functional and pharmacological work, with no genomic event in NTN1 established in patients, so the gene earns its place as a drug target and an overexpressed oncoprotein rather than as a gene whose mutations should be reported.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Pharmacological targeting of netrin-1 inhibits EMT in cancer. *Nature* | 2023 | [PMID:37532929](https://pubmed.ncbi.nlm.nih.gov/37532929/) · [doi](https://doi.org/10.1038/s41586-023-06372-2) |
| 2 | Netrin-1 blockade inhibits tumor associated Myeloid-derived suppressor cells, cancer stemness and alleviates resistance to chemotherapy and immune checkpoint inhibitor. *Cell death and differentiation* | 2023 | [PMID:37633969](https://pubmed.ncbi.nlm.nih.gov/37633969/) · [doi](https://doi.org/10.1038/s41418-023-01209-x) |
| 3 | Netrin-1 Promotes Pancreatic Tumorigenesis and Innervation through NEO1. *Cancer research* | 2026 | [PMID:41474982](https://pubmed.ncbi.nlm.nih.gov/41474982/) · [doi](https://doi.org/10.1158/0008-5472.CAN-25-2243) |
| 4 | Δ40p53 isoform up-regulates netrin-1/UNC5B expression and potentiates netrin-1 pro-oncogenic activity. *Proceedings of the National Academy of Sciences of the United States of America* | 2021 | [PMID:34470826](https://pubmed.ncbi.nlm.nih.gov/34470826/) · [doi](https://doi.org/10.1073/pnas.2103319118) |
| 5 | Blockade of netrin-1 is a promising strategy against endometrial cancer. *Nature* | 2023 | [PMID:37532846](https://pubmed.ncbi.nlm.nih.gov/37532846/) · [doi](https://doi.org/10.1038/d41586-023-02181-9) |
| 6 | Targeting EMT in cancer through netrin-1. *Nature reviews. Drug discovery* | 2023 | [PMID:37604979](https://pubmed.ncbi.nlm.nih.gov/37604979/) · [doi](https://doi.org/10.1038/d41573-023-00137-2) |
| 7 | Blocking Netrin-1 Slows Cancer Progression. *Cancer discovery* | 2023 | [PMID:37594250](https://pubmed.ncbi.nlm.nih.gov/37594250/) · [doi](https://doi.org/10.1158/2159-8290.CD-NB2023-0060) |
| 8 | Netrin-1 expression and targeting in multiple myeloma. *Leukemia & lymphoma* | 2022 | [PMID:34585999](https://pubmed.ncbi.nlm.nih.gov/34585999/) · [doi](https://doi.org/10.1080/10428194.2021.1984459) |
| 9 | Sonic hedgehog medulloblastomas are dependent on Netrin-1 for survival. *Nature communications* | 2025 | [PMID:40461501](https://pubmed.ncbi.nlm.nih.gov/40461501/) · [doi](https://doi.org/10.1038/s41467-025-59612-6) |
| 10 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and NTN1 is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NTN1",
  "hgnc_id": "HGNC:8029",
  "aliases": [
    "MRMV4",
    "NET1",
    "NTN1L"
  ],
  "aliases_source": "NCBI Gene GeneID:9423 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "Netrin-1 is a secreted ligand that tumours upregulate to silence the pro-apoptotic signalling of its dependence receptors, and blocking it with the monoclonal antibody NP137 is in clinical trials, which makes NTN1 cancer-associated as an oncogene and as a therapeutic target. The panel's TSG label is the wrong way round: the tumour suppressors in this pathway are the receptors DCC and UNC5, not the ligand, and no somatic NTN1 mutation, amplification or deletion has been reported.",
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
        "endometrial carcinoma",
        "skin squamous cell carcinoma",
        "pancreatic adenocarcinoma"
      ],
      "note": "Netrin-1 is upregulated by tumours to neutralise the pro-apoptotic signalling of its dependence receptors, and blocking it with the monoclonal antibody NP137 reduced EMT, metastasis and chemoresistance in models with a parallel clinical trial (NCT02977195); it also promotes pancreatic tumorigenesis through NEO1. The treatment class is of the target kind rather than the selection kind: NP137 targets the protein directly, and no validated biomarker based on NTN1 status selects patients. The panel's TSG label is contradicted, since the tumour suppressors in this pathway are the receptors DCC and UNC5 rather than the ligand."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "multiple myeloma"
      ],
      "note": "Searched rather than skipped: netrin-1 expression and its targeting have been studied in multiple myeloma, which places the same ligand-blockade logic in a haematological setting. The evidence is a single expression-and-targeting study, so the confidence is low and no panel in this repository lists NTN1 in this group."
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
        "sonic hedgehog medulloblastoma"
      ],
      "note": "Sonic hedgehog medulloblastomas were shown to depend on netrin-1 for survival, which is a genuine paediatric dependency finding and the kind of result that would justify netrin-1 blockade being tested in that disease. It is one study and no panel here lists NTN1 for paediatric tumours, so the confidence is low."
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
      "note": "No recurrent somatic NTN1 hotspot has been reported. The gene's role in cancer is played through ligand overabundance rather than through coding change. The flag is untested."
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
      "note": "No somatic NTN1 missense variant has been reported as recurrent or functionally characterised in a tumour. The flag is untested."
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
      "note": "No truncating NTN1 variant has been reported in a tumour series. The flag follows from the panel's TSG label, which inverts the pathway: tumours upregulate netrin-1 to silence dependence-receptor apoptosis rather than inactivating it. The flag is untested and its direction is wrong."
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
      "note": "No publication reports structural disruption of NTN1 in tumours. The flag is untested."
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
      "note": "Overabundance of netrin-1 is the central cancer-relevant event for this gene, so amplification is the one somatic flag whose direction matches the biology. No study, however, establishes recurrent focal NTN1 amplification as the mechanism; the published upregulation is transcriptional. The flag is untested."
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
      "note": "No recurrent homozygous deletion of NTN1 has been reported in any tumour type. The pathway member that is recurrently lost in cancer is the receptor DCC, not the ligand, so applying the receptor's tumour-suppressor behaviour to NTN1 would be a reading error. The flag is untested and points the wrong way."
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
      "note": "No germline NTN1 variant has been associated with cancer predisposition. The gene's Mendelian phenotype is congenital mirror movements, which carries no reported tumour risk. The panel's germline columns are set to ANY for all 801 of its genes and carry no per-gene information."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 4 of 18 entries reach the threshold, best 4 citations (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:37532929",
      "type": "publication",
      "title": "Pharmacological targeting of netrin-1 inhibits EMT in cancer.",
      "journal": "Nature",
      "year": 2023,
      "pmid": "37532929",
      "doi": "10.1038/s41586-023-06372-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37532929/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37633969",
      "type": "publication",
      "title": "Netrin-1 blockade inhibits tumor associated Myeloid-derived suppressor cells, cancer stemness and alleviates resistance to chemotherapy and immune checkpoint inhibitor.",
      "journal": "Cell death and differentiation",
      "year": 2023,
      "pmid": "37633969",
      "doi": "10.1038/s41418-023-01209-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37633969/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41474982",
      "type": "publication",
      "title": "Netrin-1 Promotes Pancreatic Tumorigenesis and Innervation through NEO1.",
      "journal": "Cancer research",
      "year": 2026,
      "pmid": "41474982",
      "doi": "10.1158/0008-5472.CAN-25-2243",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41474982/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34470826",
      "type": "publication",
      "title": "Δ40p53 isoform up-regulates netrin-1/UNC5B expression and potentiates netrin-1 pro-oncogenic activity.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2021,
      "pmid": "34470826",
      "doi": "10.1073/pnas.2103319118",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34470826/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37532846",
      "type": "publication",
      "title": "Blockade of netrin-1 is a promising strategy against endometrial cancer.",
      "journal": "Nature",
      "year": 2023,
      "pmid": "37532846",
      "doi": "10.1038/d41586-023-02181-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37532846/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37604979",
      "type": "publication",
      "title": "Targeting EMT in cancer through netrin-1.",
      "journal": "Nature reviews. Drug discovery",
      "year": 2023,
      "pmid": "37604979",
      "doi": "10.1038/d41573-023-00137-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37604979/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37594250",
      "type": "publication",
      "title": "Blocking Netrin-1 Slows Cancer Progression.",
      "journal": "Cancer discovery",
      "year": 2023,
      "pmid": "37594250",
      "doi": "10.1158/2159-8290.CD-NB2023-0060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37594250/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34585999",
      "type": "publication",
      "title": "Netrin-1 expression and targeting in multiple myeloma.",
      "journal": "Leukemia & lymphoma",
      "year": 2022,
      "pmid": "34585999",
      "doi": "10.1080/10428194.2021.1984459",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34585999/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40461501",
      "type": "publication",
      "title": "Sonic hedgehog medulloblastomas are dependent on Netrin-1 for survival.",
      "journal": "Nature communications",
      "year": 2025,
      "pmid": "40461501",
      "doi": "10.1038/s41467-025-59612-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40461501/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and NTN1 is not one of them.",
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
