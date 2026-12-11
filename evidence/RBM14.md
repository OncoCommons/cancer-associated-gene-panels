# RBM14 — evidence as a cancer driver

RBM14 encodes an RRM-containing nuclear receptor coactivator that also regulates alternative splicing, and most of its early literature calls it **CoAA** [PMID:14673176](https://pubmed.ncbi.nlm.nih.gov/14673176/) or SIP/SYTIP1, the SYT-interacting protein [PMID:16227627](https://pubmed.ncbi.nlm.nih.gov/16227627/). Searching the HGNC symbol alone badly understates the gene: `RBM14[Title] AND (cancer OR tumor OR carcinoma OR amplification)` returns 11 papers and misses the result that matters. RBM14 is listed as a TSG in adult solid tumours with all seven event types on. The direction is wrong and one flag is right. CoAA is amplified at 11q13 in a subset of primary human cancers including non-small cell lung carcinoma, squamous cell skin carcinoma and lymphoma; the amplification is independent of the neighbouring CCND1 locus, the amplicons consistently retain the coding and basal promoter sequence while losing upstream silencing sequences, CoAA protein is overexpressed in amplified tumours, and CoAA has transforming activity in soft agar [PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/). The authors note the protein's homology to the EWS and TLS/FUS oncoproteins. Subsequent work is consistent in direction: RBM14 is described as an epigenetically activated oncogene reprogramming glycolysis in lung cancer [PMID:37060064](https://pubmed.ncbi.nlm.nih.gov/37060064/), it promotes radio-resistance in glioblastoma by regulating DNA repair [PMID:24811242](https://pubmed.ncbi.nlm.nih.gov/24811242/), and it drives prostate cancer metastasis by stabilising HK2 mRNA [PMID:42062247](https://pubmed.ncbi.nlm.nih.gov/42062247/). RBM14 is absent from the OncoKB curated gene list.

**Verdict:** `emerging` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO, low confidence; the panel's TSG call is contradicted and the amplification flag is the right one for the wrong reason

The key paper is published under the alias and is worth setting out in full, because it is the only direct genomic support for any event flag in this gene's row. Analysis of 42 primary tumours showed the CoAA gene amplified at the chromosome 11q13 locus in a subset of primary human cancers including non-small cell lung carcinoma and squamous cell skin carcinoma; detailed mapping of three CoAA amplicons placed the amplified gene consistently at the 5' boundary of the amplicon, retaining coding and basal promoter sequences while losing upstream silencing sequences; CoAA protein was overexpressed in amplified tumours; and CoAA showed transforming activity in soft agar [PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/). The amplification was shown to be independent of the CCND1 locus, which matters because 11q13 amplification is usually attributed to CCND1 and a neighbouring gene inside the same amplicon is the classic false positive.

Direction is consistent elsewhere. RBM14 is characterised as an epigenetically activated oncogene that reprograms glycolysis in lung cancer [PMID:37060064](https://pubmed.ncbi.nlm.nih.gov/37060064/), promotes radio-resistance in glioblastoma by regulating DNA repair and differentiation [PMID:24811242](https://pubmed.ncbi.nlm.nih.gov/24811242/), drives prostate cancer metastasis by stabilising HK2 mRNA [PMID:42062247](https://pubmed.ncbi.nlm.nih.gov/42062247/), and is upregulated through METTL3-mediated m6A methylation in hepatocellular carcinoma [PMID:36087219](https://pubmed.ncbi.nlm.nih.gov/36087219/). Mechanistically RBM14 promotes DNA end resection during homologous recombination [PMID:37559455](https://pubmed.ncbi.nlm.nih.gov/37559455/) and maintains mitotic spindle integrity [PMID:25385835](https://pubmed.ncbi.nlm.nih.gov/25385835/).

`onco` is recorded at low confidence: the amplification evidence is a single 2007 study that has not been replicated in a modern copy-number cohort, and the rest is expression biology. What is clear is that the panel's TSG label is the wrong sign, and that the four loss-of-function flags attached to it have no support.

### Haematological — ONCO, low confidence — and no panel here lists it

Searched and found a single result, inside the same paper. The CoAA 11q13 amplification study reports amplification in lymphoma alongside lung and skin carcinoma [PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/). That is a genuine haematological observation and it is reported in passing rather than as an analysed lymphoma series, so `onco` is recorded at low confidence. `COAA[Title] OR (RBM14[Title] AND (fusion OR leukemia OR mutation))` returned 20 papers and surfaced no leukaemia cohort study and no recurrent RBM14 fusion. No panel in this repository lists RBM14 in this group.

### Paediatric — not reviewed

Not reviewed as a separate question. No panel in this repository lists RBM14 for paediatric tumours. One paper surfaced in the general searches concerns RBM14-mediated promotion of proliferation, migration and invasion in osteosarcoma, a tumour with substantial paediatric incidence, which makes this a lead worth following rather than a blank — but it is a single mechanism study and no paediatric search was run, so the row is marked unassessed.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic RBM14 hotspot has been reported in any tumour type.

**Refuting**

- None found. No cohort has sequenced RBM14 and reported an absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic RBM14 missense variant has been reported as recurrent or functionally characterised in a tumour.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No truncating RBM14 variant has been reported in a tumour cohort.

**Refuting**

- Against the direction: the documented cancer event for this gene is amplification with protein overexpression and transforming activity, which is the opposite of loss of function ([PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/)).

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent structural disruption or fusion involving RBM14 has been reported in a tumour cohort.

**Refuting**

- None found. Note that the amplicon structure described at 11q13 involves loss of sequences upstream of CoAA rather than disruption of the gene body ([PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/)).

### amplification — supporting (low)

Groups: adult_solid

**Supporting**

- CoAA/RBM14 is amplified at 11q13 in a subset of primary human cancers including non-small cell lung carcinoma, squamous cell skin carcinoma and lymphoma, independently of CCND1; the amplicons retain coding and basal promoter sequences while losing upstream silencing sequences, CoAA protein is overexpressed in amplified tumours, and CoAA has transforming activity in soft agar ([PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/)).

**Refuting**

- The caution is replication: this is one 2007 study of 42 primary tumours and 100 RNA dot blots, and no modern copy-number cohort was found that reports focal RBM14 amplification as a recurrent event independent of the CCND1 amplicon.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent homozygous RBM14 deletion has been reported.

**Refuting**

- Against the direction: the only copy-number result published for this gene is amplification, not loss ([PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/)).

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline RBM14 variant has been associated with cancer predisposition.

**Refuting**

- None found.

## Evidence against

The deliberate counter-search produced the single most important caution for this gene, and it comes from inside the supporting paper. RBM14 sits at 11q13.2, a few hundred kilobases from CCND1, and 11q13 amplification in squamous carcinoma is normally attributed to CCND1. A gene inside a well-known amplicon is the textbook copy-number false positive, which is why the CoAA study's explicit demonstration that CoAA amplifies independently of CCND1, with mapped amplicon boundaries placing CoAA at the 5' edge, is what makes the claim usable at all [PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/). Without that control the finding would have to be discarded. With it, the remaining weakness is replication: no modern copy-number cohort reporting recurrent focal RBM14 amplification was found.

Searches run: `RBM14[Title] AND (cancer OR tumor OR carcinoma OR amplification)` (11 hits), `CoAA[Title] AND (amplification OR amplified OR cancer)` (6), `COAA[Title] OR (RBM14[Title] AND (fusion OR leukemia OR mutation))` (20). No paper argues that RBM14 is a passenger; the gene has simply not been revisited genomically since 2007.

The mode-of-action check finds a clear inversion against the panel. Every piece of evidence describes gain — amplification, overexpression, soft-agar transformation, homology to the EWS and TLS/FUS oncoproteins, and later work on glycolytic reprogramming and metastasis — while the panel row assigns TSG with `nonsense`, `splice` and `deletion` set. A maintainer should consider whether this row's class is simply the wrong sign.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Gene amplification and associated loss of 5' regulatory sequences of CoAA in human cancers. *Oncogene* | 2007 | [PMID:16878147](https://pubmed.ncbi.nlm.nih.gov/16878147/) · [doi](https://doi.org/10.1038/sj.onc.1209847) |
| 2 | RBM14 as a novel epigenetic-activated tumor oncogene is implicated in the reprogramming of glycolysis in lung cancer. *World journal of surgical oncology* | 2023 | [PMID:37060064](https://pubmed.ncbi.nlm.nih.gov/37060064/) · [doi](https://doi.org/10.1186/s12957-023-02928-8) |
| 3 | RNA binding protein RBM14 promotes radio-resistance in glioblastoma by regulating DNA repair and cell differentiation. *Oncotarget* | 2014 | [PMID:24811242](https://pubmed.ncbi.nlm.nih.gov/24811242/) · [doi](https://doi.org/10.18632/oncotarget.1924) |
| 4 | RBM14 drives prostate cancer metastasis via stabilizing HK2 mRNA to activate glycolysis and H3K18 lactylation. *Cell death discovery* | 2026 | [PMID:42062247](https://pubmed.ncbi.nlm.nih.gov/42062247/) · [doi](https://doi.org/10.1038/s41420-026-03131-w) |
| 5 | CoAA, a nuclear receptor coactivator protein at the interface of transcriptional coactivation and RNA splicing. *Molecular and cellular biology* | 2004 | [PMID:14673176](https://pubmed.ncbi.nlm.nih.gov/14673176/) · [doi](https://doi.org/10.1128/MCB.24.1.442-453.2004) |
| 6 | The proto-oncoprotein SYT interacts with SYT-interacting protein/co-activator activator (SIP/CoAA), a human nuclear receptor co-activator with similarity to EWS and TLS/FUS family of proteins. *The Journal of biological chemistry* | 2005 | [PMID:16227627](https://pubmed.ncbi.nlm.nih.gov/16227627/) · [doi](https://doi.org/10.1074/jbc.M502963200) |
| 7 | METTL3 promotes m6A hypermethylation of RBM14 via YTHDF1 leading to the progression of hepatocellular carcinoma. *Human cell* | 2022 | [PMID:36087219](https://pubmed.ncbi.nlm.nih.gov/36087219/) · [doi](https://doi.org/10.1007/s13577-022-00769-3) |
| 8 | RBM14 promotes DNA end resection during homologous recombination repair. *Acta biochimica et biophysica Sinica* | 2023 | [PMID:37559455](https://pubmed.ncbi.nlm.nih.gov/37559455/) · [doi](https://doi.org/10.3724/abbs.2023104) |
| 9 | RBM14 prevents assembly of centriolar protein complexes and maintains mitotic spindle integrity. *The EMBO journal* | 2015 | [PMID:25385835](https://pubmed.ncbi.nlm.nih.gov/25385835/) · [doi](https://doi.org/10.15252/embj.201488979) |
| 10 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and RBM14 is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "RBM14",
  "hgnc_id": "HGNC:14219",
  "aliases": [
    "COAA",
    "PSP2",
    "SIP",
    "SYTIP1",
    "TMEM137"
  ],
  "aliases_source": "NCBI Gene GeneID:10432 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "emerging",
  "summary": "RBM14 is published mostly under the alias CoAA, and under that name it has the one genomic result in this batch that directly supports a panel event flag: the gene is amplified at 11q13 independently of CCND1 in lung carcinoma, squamous skin carcinoma and lymphoma, with overexpression, loss of upstream silencing sequences and transforming activity in soft agar. That evidence is oncogenic, so the amplification flag is supported while the panel's TSG label and its loss-of-function flags are not.",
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
        "non-small cell lung carcinoma",
        "squamous cell skin carcinoma",
        "prostate",
        "glioblastoma"
      ],
      "note": "CoAA/RBM14 is amplified at 11q13 independently of CCND1 in a subset of primary lung and squamous skin carcinomas, with retained coding sequence, lost upstream silencing sequences, protein overexpression and transforming activity in soft agar — an oncogene pattern, not a tumour suppressor one. Later expression work agrees in direction across lung, prostate and glioblastoma. The confidence is low because the amplification study is a single 2007 paper on 42 primary tumours that has not been replicated in a modern copy-number cohort, and the panel's TSG label is contradicted."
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
        "lymphoma"
      ],
      "note": "The same 11q13 amplification study reports CoAA amplification in lymphoma alongside the solid tumour types, which is the only haematological evidence found for this gene. It is one cohort, reported in passing rather than analysed as a lymphoma series, so the class is recorded at low confidence and no panel in this repository lists RBM14 in this group."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists RBM14 in this group and the paediatric literature was not reviewed as a separate question. One osteosarcoma mechanism paper surfaced in the general searches, which is a lead rather than a finding."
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
      "note": "No recurrent somatic RBM14 hotspot has been reported under either the HGNC symbol or the CoAA alias. The gene's documented cancer mechanism is amplification and overexpression, not coding change. The flag is untested."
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
      "note": "No somatic RBM14 missense variant has been reported as recurrent or functionally characterised. The flag is untested."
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
      "note": "No truncating RBM14 variant has been reported in a tumour series. The flag follows from the panel's TSG label, and the gene's one genomic result in cancer is amplification with overexpression and transforming activity. The flag is untested and its direction is wrong."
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
      "note": "No recurrent RBM14 fusion or gene-body disruption has been reported in a tumour cohort. The structural rearrangement that is described at this locus is an amplicon boundary falling 5' of the gene, which removes upstream silencing sequences while keeping the coding sequence intact. That is a gain-of-expression mechanism rather than a disruption, so the flag is untested."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:16878147"
      ],
      "refuting": [],
      "note": "A single study establishes focal CoAA/RBM14 amplification at 11q13, explicitly separated from the CCND1 amplicon, with protein overexpression and soft-agar transformation. It has not been replicated in a modern copy-number cohort, so the confidence is low. Note that this supports an oncogene, which is at odds with the TSG label the same panel row assigns."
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
      "note": "No recurrent homozygous deletion of RBM14 has been reported in any tumour type, and the only published copy-number finding for this gene points the other way. The flag is untested and its direction is wrong."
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
      "note": "No germline RBM14 variant has been associated with cancer predisposition in any published study. The panel's four germline columns are ANY for all 801 of its genes and carry no per-gene information. The flag is untested."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:16878147",
      "type": "publication",
      "title": "Gene amplification and associated loss of 5' regulatory sequences of CoAA in human cancers.",
      "journal": "Oncogene",
      "year": 2007,
      "pmid": "16878147",
      "doi": "10.1038/sj.onc.1209847",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16878147/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37060064",
      "type": "publication",
      "title": "RBM14 as a novel epigenetic-activated tumor oncogene is implicated in the reprogramming of glycolysis in lung cancer.",
      "journal": "World journal of surgical oncology",
      "year": 2023,
      "pmid": "37060064",
      "doi": "10.1186/s12957-023-02928-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37060064/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24811242",
      "type": "publication",
      "title": "RNA binding protein RBM14 promotes radio-resistance in glioblastoma by regulating DNA repair and cell differentiation.",
      "journal": "Oncotarget",
      "year": 2014,
      "pmid": "24811242",
      "doi": "10.18632/oncotarget.1924",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24811242/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42062247",
      "type": "publication",
      "title": "RBM14 drives prostate cancer metastasis via stabilizing HK2 mRNA to activate glycolysis and H3K18 lactylation.",
      "journal": "Cell death discovery",
      "year": 2026,
      "pmid": "42062247",
      "doi": "10.1038/s41420-026-03131-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42062247/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:14673176",
      "type": "publication",
      "title": "CoAA, a nuclear receptor coactivator protein at the interface of transcriptional coactivation and RNA splicing.",
      "journal": "Molecular and cellular biology",
      "year": 2004,
      "pmid": "14673176",
      "doi": "10.1128/MCB.24.1.442-453.2004",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14673176/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16227627",
      "type": "publication",
      "title": "The proto-oncoprotein SYT interacts with SYT-interacting protein/co-activator activator (SIP/CoAA), a human nuclear receptor co-activator with similarity to EWS and TLS/FUS family of proteins.",
      "journal": "The Journal of biological chemistry",
      "year": 2005,
      "pmid": "16227627",
      "doi": "10.1074/jbc.M502963200",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16227627/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36087219",
      "type": "publication",
      "title": "METTL3 promotes m6A hypermethylation of RBM14 via YTHDF1 leading to the progression of hepatocellular carcinoma.",
      "journal": "Human cell",
      "year": 2022,
      "pmid": "36087219",
      "doi": "10.1007/s13577-022-00769-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36087219/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37559455",
      "type": "publication",
      "title": "RBM14 promotes DNA end resection during homologous recombination repair.",
      "journal": "Acta biochimica et biophysica Sinica",
      "year": 2023,
      "pmid": "37559455",
      "doi": "10.3724/abbs.2023104",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37559455/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25385835",
      "type": "publication",
      "title": "RBM14 prevents assembly of centriolar protein complexes and maintains mitotic spindle integrity.",
      "journal": "The EMBO journal",
      "year": 2015,
      "pmid": "25385835",
      "doi": "10.15252/embj.201488979",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25385835/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and RBM14 is not one of them.",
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
