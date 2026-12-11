# NFIX — evidence as a cancer driver

NFIX encodes nuclear factor I X, one of four NFI-family transcription factors. The famous cancer member of that family is NFIB, amplified in small cell lung cancer and already reviewed in this repository; NFIX is not the same gene and the evidence does not transfer. NFIX is listed as a TSG in adult solid tumours with every event type on. What the human genetics actually shows is a developmental disorder: germline NFIX haploinsufficiency causes Malan syndrome (Sotos syndrome 2) and nonsense-escaping variants cause Marshall-Smith syndrome [PMID:29897170](https://pubmed.ncbi.nlm.nih.gov/29897170/), [PMID:41282483](https://pubmed.ncbi.nlm.nih.gov/41282483/), and the published delineation cohorts describe overgrowth, intellectual disability and skeletal features with no reported tumour predisposition. The cancer literature is small and contradictory: NFIX suppresses breast cancer proliferation by downregulating CDK1 [PMID:40000619](https://pubmed.ncbi.nlm.nih.gov/40000619/) and is the target of a growth-inhibitory microRNA in osteosarcoma [PMID:39152460](https://pubmed.ncbi.nlm.nih.gov/39152460/), while an exosomal miR-210-3p axis is reported to promote triple-negative breast cancer through NFIX [PMID:39789572](https://pubmed.ncbi.nlm.nih.gov/39789572/). None of this is genomic. No cohort reports a recurrent somatic NFIX mutation, amplification or deletion in any tumour type.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in the OncoKB cancer gene list |
| CACAO hotspots | listed | — | ClinVar pathogenic: 69 locus/loci (p.E9fs, p.F42fs, p.A33fs, p.F42fs, ...) |
| CPSR superpanel | listed | — | listed, no role assigned |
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

### Adult solid tumours — no class supported, low confidence

Five publications bear on NFIX in adult solid tumours and they do not agree on a direction. NFIX suppresses breast cancer cell proliferation by delaying mitosis through downregulation of CDK1 [PMID:40000619](https://pubmed.ncbi.nlm.nih.gov/40000619/); against that, hypoxic bone-marrow-stromal exosomal miR-210-3p is reported to promote triple-negative breast cancer progression through an NFIX-Wnt/beta-catenin axis [PMID:39789572](https://pubmed.ncbi.nlm.nih.gov/39789572/). A review frames NFIX in terms of oxidative stress response and cell fate rather than as a driver [PMID:36901722](https://pubmed.ncbi.nlm.nih.gov/36901722/). Every one of these manipulates expression; none genotypes the gene.

Two further things are worth saying plainly. First, the family resemblance is a trap: NFIB is a bona fide cancer gene, amplified in small cell lung cancer, and NFIX is a different gene whose evidence must stand on its own. Second, nothing in the retrieved literature reports a recurrent somatic NFIX mutation, focal amplification or homozygous deletion in any adult solid tumour, and NFIX is absent from the OncoKB curated gene list. The class recorded is `none`: reviewed, and no driver role supported.

### Haematological — no class supported, low confidence

Searched as its own question rather than skipped. `NFIX AND (leukemia[Title] OR lymphoma[Title] OR myeloma[Title])` returns zero papers. The NFIX literature that touches blood concerns normal development — Nfix expression modulates early B lymphopoiesis and myelopoiesis in mice [PMID:25780920](https://pubmed.ncbi.nlm.nih.gov/25780920/) — which is a statement about haematopoiesis, not about leukaemogenesis. The class is `none` at low confidence: looked at, nothing found.

### Paediatric — no class supported, low confidence

This group deserved a real search because NFIX haploinsufficiency causes paediatric overgrowth syndromes, and overgrowth syndromes are the classic setting for embryonal tumour predisposition — Sotos syndrome 1, caused by NSD1 haploinsufficiency, carries a recognised tumour risk, and NFIX-related Malan syndrome is also called Sotos syndrome 2. Searching `(Malan syndrome[Title] OR Marshall-Smith[Title]) AND (tumor OR tumour OR cancer OR neoplasm)` returns six papers: phenotype comparisons, deletion case reports, a deep-phenotyping surveillance report and a further delineation of Malan syndrome [PMID:29897170](https://pubmed.ncbi.nlm.nih.gov/29897170/). None of them reports a neoplasm. Frameshift NFIX variants in Malan syndrome act by proteasomal degradation-mediated haploinsufficiency [PMID:41282483](https://pubmed.ncbi.nlm.nih.gov/41282483/), so these are genuine loss-of-function alleles in a reasonable number of patients, and no tumour phenotype has emerged from them.

The only paediatric tumour paper is a single microRNA study reporting that miR-744-5p inhibits osteosarcoma growth and angiogenesis by targeting NFIX [PMID:39152460](https://pubmed.ncbi.nlm.nih.gov/39152460/), which places NFIX downstream of a microRNA rather than identifying it as a driver. The class is `none` at low confidence.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic NFIX hotspot has been reported in any tumour type.

**Refuting**

- None found. No cohort has sequenced NFIX in tumours and reported an absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None somatic. The characterised NFIX missense and frameshift alleles are germline and cause developmental syndromes ([PMID:29897170](https://pubmed.ncbi.nlm.nih.gov/29897170/)).

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None somatic. Germline truncating NFIX variants are well described, but as the cause of Malan syndrome through proteasomal degradation-mediated haploinsufficiency rather than in tumours ([PMID:41282483](https://pubmed.ncbi.nlm.nih.gov/41282483/)).

**Refuting**

- None found in a tumour cohort.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural disruption of NFIX has been reported in a tumour.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal NFIX amplification has been reported.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None somatic. Germline 19p13.2 deletions encompassing NFIX and CACNA1A are described in Malan syndrome ([PMID:31574590](https://pubmed.ncbi.nlm.nih.gov/31574590/)), not in tumours.

**Refuting**

- None found in a tumour cohort.

### germline — untested (moderate)

Groups: adult_solid

**Supporting**

- None for cancer predisposition. Germline NFIX loss of function is established as a cause of Malan and Marshall-Smith syndromes ([PMID:29897170](https://pubmed.ncbi.nlm.nih.gov/29897170/), [PMID:41282483](https://pubmed.ncbi.nlm.nih.gov/41282483/)), but no study associates it with tumour risk.

**Refuting**

- Approaching refutation without reaching it: searching Malan and Marshall-Smith syndrome against tumour terms returns six papers, including a further delineation of Malan syndrome ([PMID:29897170](https://pubmed.ncbi.nlm.nih.gov/29897170/)) and a single-centre deep-phenotyping surveillance report, and none describes a neoplasm. These cohorts were not designed to measure cancer incidence, so this is suggestive rather than conclusive.

## Evidence against

Two deliberate searches were run against this gene and both are informative. The first asked whether the developmental cohorts carrying germline NFIX loss of function report tumours: `(Malan syndrome[Title] OR Marshall-Smith[Title]) AND (tumor OR tumour OR cancer OR neoplasm)` returns six papers, none of which describes a neoplasm. For a gene whose germline flags are switched on, a reasonably sized loss-of-function cohort with no tumour phenotype is the closest thing to counter-evidence available, even though none of those studies set out to measure cancer incidence.

The second asked whether any somatic genomic claim exists at all: `NFIX[Title] AND (prostate OR glioma OR rearrangement OR amplification OR deletion)` returns 25 papers, of which the cancer ones are microRNA-axis studies and the rest are mouse development, meiosis and skeletal dysplasia. No cohort paper exists to refute.

The mode-of-action check finds the usual sign problem for a gene called by a statistical pipeline: the adult evidence points in both directions at once, with NFIX suppressing proliferation in one breast cancer study [PMID:40000619](https://pubmed.ncbi.nlm.nih.gov/40000619/) and promoting it in another [PMID:39789572](https://pubmed.ncbi.nlm.nih.gov/39789572/). The clearest risk for a maintainer here is not the sign, though, but the family: NFIB is a real cancer gene and NFIX is not, and the two are easy to conflate.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Further delineation of Malan syndrome. *Human mutation* | 2018 | [PMID:29897170](https://pubmed.ncbi.nlm.nih.gov/29897170/) · [doi](https://doi.org/10.1002/humu.23563) |
| 2 | Mechanistic insights into NFIX frameshift mutations in Malan syndrome: proteasomal degradation-mediated haploinsufficiency. *Frontiers in genetics* | 2025 | [PMID:41282483](https://pubmed.ncbi.nlm.nih.gov/41282483/) · [doi](https://doi.org/10.3389/fgene.2025.1648420) |
| 3 | NFIX suppresses breast cancer cell proliferation by delaying mitosis through downregulation of CDK1 expression. *Cell death discovery* | 2025 | [PMID:40000619](https://pubmed.ncbi.nlm.nih.gov/40000619/) · [doi](https://doi.org/10.1038/s41420-025-02361-8) |
| 4 | Hypoxic BMSC-derived exosomal miR-210-3p promotes progression of triple-negative breast cancer cells via NFIX-Wnt/β-catenin signaling axis. *Journal of translational medicine* | 2025 | [PMID:39789572](https://pubmed.ncbi.nlm.nih.gov/39789572/) · [doi](https://doi.org/10.1186/s12967-024-05947-5) |
| 5 | mir-744-5p inhibits cell growth and angiogenesis in osteosarcoma by targeting NFIX. *Journal of orthopaedic surgery and research* | 2024 | [PMID:39152460](https://pubmed.ncbi.nlm.nih.gov/39152460/) · [doi](https://doi.org/10.1186/s13018-024-04947-x) |
| 6 | NFIXing Cancer: The Role of NFIX in Oxidative Stress Response and Cell Fate. *International journal of molecular sciences* | 2023 | [PMID:36901722](https://pubmed.ncbi.nlm.nih.gov/36901722/) · [doi](https://doi.org/10.3390/ijms24054293) |
| 7 | Nfix expression critically modulates early B lymphopoiesis and myelopoiesis. *PloS one* | 2015 | [PMID:25780920](https://pubmed.ncbi.nlm.nih.gov/25780920/) · [doi](https://doi.org/10.1371/journal.pone.0120102) |
| 8 | Malan syndrome in a patient with 19p13.2p13.12 deletion encompassing NFIX and CACNA1A genes: Case report and review of the literature. *Molecular genetics & genomic medicine* | 2019 | [PMID:31574590](https://pubmed.ncbi.nlm.nih.gov/31574590/) · [doi](https://doi.org/10.1002/mgg3.997) |
| 9 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and NFIX is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NFIX",
  "hgnc_id": "HGNC:7788",
  "aliases": [
    "CTF",
    "MALNS",
    "MRSHSS",
    "NF-I/X",
    "NF1-X",
    "NF1A",
    "SOTOS2"
  ],
  "aliases_source": "NCBI Gene GeneID:4784 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "NFIX is a nuclear factor I transcription factor whose human genetics is developmental, not oncological: germline loss of function causes Malan and Marshall-Smith syndromes, and no tumour predisposition has been reported in those cohorts. Its cancer literature is a handful of microRNA and expression studies pointing in both directions, with no somatic driver evidence of any kind, so none of the panel's seven flags is supported.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "The adult solid literature is a handful of microRNA and expression studies that disagree with each other: NFIX suppresses breast cancer proliferation through CDK1 in one, and promotes triple-negative breast cancer through a Wnt/beta-catenin axis in another. None examines NFIX genotype, no cohort reports recurrent somatic alteration, and the gene is absent from the OncoKB curated gene list, so no class is supported here."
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
      "note": "Searched directly: `NFIX AND (leukemia[Title] OR lymphoma[Title] OR myeloma[Title])` returns nothing. The only haematopoietic NFIX literature concerns normal biology, where Nfix expression modulates early B lymphopoiesis and myelopoiesis in mice. No driver role is supported."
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
      "note": "Searched through the germline syndromes rather than assumed, because NFIX haploinsufficiency causes paediatric overgrowth disorders and overgrowth syndromes sometimes carry embryonal tumour risk. Searching Malan and Marshall-Smith syndrome against tumour terms returns six papers, none reporting a neoplasm; the only paediatric tumour paper is a single microRNA study in osteosarcoma. No class is supported."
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
      "note": "No recurrent somatic NFIX hotspot has been reported. The recurrent NFIX variants in the literature are germline alleles causing Malan and Marshall-Smith syndromes, which is a different kind of claim. The flag is untested."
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
      "note": "No somatic NFIX missense variant has been reported as recurrent or functionally characterised in a tumour. The well-described NFIX variants are germline developmental alleles. The flag is untested."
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
      "note": "Truncating NFIX variants are thoroughly characterised in the germline, where they cause a neurodevelopmental overgrowth syndrome with no reported tumour predisposition. No somatic truncating NFIX variant has been reported in a tumour series. The somatic flag is untested."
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
      "note": "No publication reports structural disruption of the NFIX gene body in cancer. 19p13.2 deletions encompassing NFIX are well described but in the germline, as a cause of Malan syndrome. The somatic flag is untested."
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
      "note": "No recurrent focal amplification of NFIX has been reported in any tumour type. The NFI-family amplification story belongs to NFIB in small cell lung cancer, a different gene, and must not be read across. The flag is untested."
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
      "note": "No recurrent somatic homozygous deletion of NFIX has been reported in any tumour type. Constitutional 19p13.2 deletions containing NFIX are well described but cause a developmental syndrome, with no neoplasm reported in those patients. The somatic flag is untested."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Germline NFIX loss of function is firmly established as a developmental disorder allele and not as a cancer predisposition allele. Published Malan and Marshall-Smith cohorts describe no tumours, which argues against predisposition without formally excluding it, since none was designed to measure cancer incidence. The confidence is moderate because the germline literature is genuinely large, unlike the somatic one."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "status": "listed",
      "role": "",
      "detail": "ClinVar pathogenic: 69 locus/loci (p.E9fs, p.F42fs, p.A33fs, p.F42fs, ...)",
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
      "id": "PMID:29897170",
      "type": "publication",
      "title": "Further delineation of Malan syndrome.",
      "journal": "Human mutation",
      "year": 2018,
      "pmid": "29897170",
      "doi": "10.1002/humu.23563",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29897170/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41282483",
      "type": "publication",
      "title": "Mechanistic insights into NFIX frameshift mutations in Malan syndrome: proteasomal degradation-mediated haploinsufficiency.",
      "journal": "Frontiers in genetics",
      "year": 2025,
      "pmid": "41282483",
      "doi": "10.3389/fgene.2025.1648420",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41282483/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40000619",
      "type": "publication",
      "title": "NFIX suppresses breast cancer cell proliferation by delaying mitosis through downregulation of CDK1 expression.",
      "journal": "Cell death discovery",
      "year": 2025,
      "pmid": "40000619",
      "doi": "10.1038/s41420-025-02361-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40000619/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39789572",
      "type": "publication",
      "title": "Hypoxic BMSC-derived exosomal miR-210-3p promotes progression of triple-negative breast cancer cells via NFIX-Wnt/β-catenin signaling axis.",
      "journal": "Journal of translational medicine",
      "year": 2025,
      "pmid": "39789572",
      "doi": "10.1186/s12967-024-05947-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39789572/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39152460",
      "type": "publication",
      "title": "mir-744-5p inhibits cell growth and angiogenesis in osteosarcoma by targeting NFIX.",
      "journal": "Journal of orthopaedic surgery and research",
      "year": 2024,
      "pmid": "39152460",
      "doi": "10.1186/s13018-024-04947-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39152460/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36901722",
      "type": "publication",
      "title": "NFIXing Cancer: The Role of NFIX in Oxidative Stress Response and Cell Fate.",
      "journal": "International journal of molecular sciences",
      "year": 2023,
      "pmid": "36901722",
      "doi": "10.3390/ijms24054293",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36901722/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25780920",
      "type": "publication",
      "title": "Nfix expression critically modulates early B lymphopoiesis and myelopoiesis.",
      "journal": "PloS one",
      "year": 2015,
      "pmid": "25780920",
      "doi": "10.1371/journal.pone.0120102",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25780920/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31574590",
      "type": "publication",
      "title": "Malan syndrome in a patient with 19p13.2p13.12 deletion encompassing NFIX and CACNA1A genes: Case report and review of the literature.",
      "journal": "Molecular genetics & genomic medicine",
      "year": 2019,
      "pmid": "31574590",
      "doi": "10.1002/mgg3.997",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31574590/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and NFIX is not one of them.",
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
