# EGF — evidence as a cancer driver

EGF encodes epidermal growth factor, the secreted ligand of EGFR. The distinction is the single most important thing in this file: EGFR is one of the best-established oncogenes in human cancer, and EGF is not EGFR. EGF is called an oncogene with amplification reporting, and in some settings high expression. This is a **re-review** prompted by an audit which found that the first pass searched only the HGNC symbol, missing **URG / urogastrone**, the name under which most early EGF work was published, and **HOMG4**. Those aliases were searched this time. They turn up a large literature — 196 papers carry *urogastrone* in the title — but it is entirely pre-genomic physiology and peptide chemistry: gastric acid secretion, ulcer healing, receptor binding, recombinant production. None of it is cancer genomics, and **the alias search did not change the verdict**. What the wider search did add is the EGF +61A>G (rs4444903) germline risk literature, which the first pass missed and which is not currently reported. The verdict stays `insufficient`: not refuted, but unsupported — and now unsupported as a conclusion rather than as an artefact of a narrow query.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04

## Aliases searched

| Name searched | Source | What it returned |
| --- | --- | --- |
| `EGF` | HGNC:3229, 4q25 | Tens of thousands of papers, overwhelmingly EGFR signalling and EGF-as-a-reagent. |
| `urogastrone`, `beta-urogastrone` (URG) | NCBI Gene "Also known as"; designation *beta-urogastrone* | 196 title hits, 1940–2014. Gut physiology, antisecretory assays, ulcer and wound healing, recombinant expression. One title intersects cancer at all, a 1984 somatomedin cell-culture study. Zero genomics. |
| `HOMG4` | NCBI Gene | No PubMed title hits; the phenotype behind the alias is isolated recessive renal hypomagnesemia ([PMID:17671655](https://pubmed.ncbi.nlm.nih.gov/17671655/)). |
| `pro-epidermal growth factor` | NCBI designation | Protein-trafficking work, same hypomagnesemia paper. |
| `EGF` unrestricted (no `[Title]`), with driver / amplification / oncogene terms | per the skill's MeSH-mapping rule | Two hits, both about other genes (PBX1, Brachyury). |
| `EGF gene[Title]` + polymorphism/variant/mutation | widened query shape | 15 hits — the rs4444903 germline risk-association literature. This is the only coherent EGF-specific cancer literature that exists. |

The identity of urogastrone and EGF was settled in 1975 ([PMID:1161035](https://pubmed.ncbi.nlm.nih.gov/1161035/)), so the alias is unambiguously the same molecule; it is simply that the field stopped using it before cancer genome sequencing began.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 9 of 29 entries reach the threshold, best 13 citations (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO as the panels have it, low confidence

A mitogenic secreted ligand could in principle act as an oncogene if its gene were amplified or its transcript grossly overexpressed, and that is presumably the reasoning behind the ONCO call. No resolved publication demonstrates it for EGF. The mechanistic literature that looks superficially relevant — autocrine ligand loops, EGF-induced transformation of JB6 and NRK cells, EGF-driven FOXO4 degradation — is all about *stimulating cells with EGF protein*, which is an experiment about EGFR, not an observation about the EGF gene in a tumour. Several of the near-miss hits are about a different gene entirely: HB-EGF is *HBEGF*, and TGF-alpha is *TGFA*.

### Haematological — reviewed, no cancer-associated role found, moderate confidence

No panel here lists EGF in the haematological group, but the literature was searched on its own terms rather than skipped: the symbol against leukaemia, lymphoma, myeloma, MDS and MPN by title and by MeSH, and each of *urogastrone*, *beta-urogastrone*, *HOMG4* and *pro-epidermal growth factor* against the same disease terms, which returned nothing at all. **EGFR evidence was excluded throughout.** EGFR is a different gene on 7p11; its mutations, amplifications, TKIs and antibodies are observations about the receptor, not about the ligand gene at 4q25, and admitting them would manufacture a haematological case out of material that has never concerned EGF. The same exclusion removes most of what the search returned: the multiple myeloma "EGF-family" growth-factor literature is about *HBEGF* ([PMID:14576062](https://pubmed.ncbi.nlm.nih.gov/14576062/)) and *AREG* ([PMID:15735670](https://pubmed.ncbi.nlm.nih.gov/15735670/)), the AML "EGF-TM7" literature is about the adhesion GPCR CD97/*ADGRE5* ([PMID:26462154](https://pubmed.ncbi.nlm.nih.gov/26462154/)), and several leukaemia papers simply stimulate cells with EGF protein. Two EGF-specific observations survive. One AML case carries a novel t(4;16)(q25;q23.1) that activates EGF and ELOVL6 without creating a fusion gene ([PMID:23933272](https://pubmed.ncbi.nlm.nih.gov/23933272/)); it is a single patient, has not been reported again, and the follow-up work went to the partner gene, where Elovl6 proved necessary for haematopoietic stem cell engraftment and leukaemia propagation ([PMID:36890291](https://pubmed.ncbi.nlm.nih.gov/36890291/)) while EGF was not pursued. The other is platelet expression of EGF transcript in myeloproliferative neoplasms ([PMID:33134870](https://pubmed.ncbi.nlm.nih.gov/33134870/)), which is alpha-granule biology in a reactive compartment rather than a claim about the malignant clone. Against that, EGF is not among the genes reported in the AML genomic classification ([PMID:27276561](https://pubmed.ncbi.nlm.nih.gov/27276561/)), none of the 63 rs4444903 papers concerns a blood cancer, and no approved or trialled agent targets EGF in haematological disease — CIMAvax-EGF, the one vaccine that does target the ligand, is a non-small-cell lung cancer product. The class is therefore `none`: searched, and empty.

### Paediatric — ONCO inherited, not tested, low confidence

Nothing in the paediatric literature, under the symbol or any alias, addresses EGF amplification. The paediatric driver landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)) separates 961 childhood tumours into small-mutation and structural/copy-number classes across 149 putative driver genes and does not single EGF out. Carrying an untested adult ONCO call into a paediatric panel is exactly the pattern the skill warns about.

## Events

### amplification — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found. `EGF[Title] AND amplification[Title]` returns 21 papers; all 21 are about *EGFR* amplification (glioblastoma, oesophageal, gastric, head and neck). Not one concerns the ligand gene at 4q25. The alias queries add nothing, because the urogastrone era ended before copy-number analysis began.

**Refuting**

- None found either; this is an absence, not a refutation. The relevant caution is Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)): a gene that reaches significance in one statistical pass without mechanistic support is the standard shape of a false positive. EGF has not even that — there is no single-cohort recurrence claim to test.
- The metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)) is the place where a recurrent EGF amplification would be expected to surface. The published report does not highlight EGF; its per-gene driver tables were not opened in this session, so this is stated as "not reported in the paper", not as "absent from the data".

### expression — untested (low)

Groups: adult_solid

**Supporting**

- The closest thing to support is immunohistochemistry: in 63 gastric and colorectal carcinomas, tumours staining for both EGF and EGFR had higher rates of nodal spread and serosal invasion than tumours staining for one or neither ([PMID:8321742](https://pubmed.ncbi.nlm.nih.gov/8321742/)). That is a 1993 protein-level prognostic association in a small series, and the effect is attributed to an autocrine EGF–EGFR loop rather than to EGF as an independent driver. It does not support reporting high EGF expression as a driver event.

**Refuting**

- None found. Searched `EGF[Title]` against overexpression, expression, prognosis, gastric, colorectal and hepatocellular; the 50 hits are dominated by EGFR, HB-EGF (*HBEGF*) and EGF-stimulation experiments.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Isolation and structure of urogastrone and its relationship to epidermal growth factor. *Nature* | 1975 | [PMID:1161035](https://pubmed.ncbi.nlm.nih.gov/1161035/) · [doi](https://doi.org/10.1038/257325a0) |
| 2 | Impaired basolateral sorting of pro-EGF causes isolated recessive renal hypomagnesemia. *J Clin Invest* | 2007 | [PMID:17671655](https://pubmed.ncbi.nlm.nih.gov/17671655/) · [doi](https://doi.org/10.1172/JCI31680) |
| 3 | Association between functional polymorphism in EGF gene and malignant melanoma. *Lancet* | 2002 | [PMID:11844511](https://pubmed.ncbi.nlm.nih.gov/11844511/) · [doi](https://doi.org/10.1016/S0140-6736(02)07600-6) |
| 4 | A functional polymorphism in the EGF gene is found with increased frequency in glioblastoma multiforme patients and is associated with more aggressive disease. *Cancer Res* | 2004 | [PMID:14973082](https://pubmed.ncbi.nlm.nih.gov/14973082/) · [doi](https://doi.org/10.1158/0008-5472.can-03-3137) |
| 5 | No association between EGF gene polymorphism and gastric cancer. *Cancer Epidemiol Biomarkers Prev* | 2005 | [PMID:16214932](https://pubmed.ncbi.nlm.nih.gov/16214932/) · [doi](https://doi.org/10.1158/1055-9965.EPI-05-0401) |
| 6 | Association between +61G polymorphism of the EGF gene and glioma risk in different ethnicities: a meta-analysis. *Tohoku J Exp Med* | 2010 | [PMID:21123997](https://pubmed.ncbi.nlm.nih.gov/21123997/) · [doi](https://doi.org/10.1620/tjem.222.229) |
| 7 | Expression of epidermal growth factor (EGF) and epidermal growth factor receptor (EGFR) in gastric and colorectal carcinomas. An immunohistological study of 63 cases. *Pathol Res Pract* | 1993 | [PMID:8321742](https://pubmed.ncbi.nlm.nih.gov/8321742/) · [doi](https://doi.org/10.1016/s0344-0338(11)80082-8) |
| 8 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | A novel t(4;16)(q25;q23.1) associated with EGF and ELOVL6 deregulation in acute myeloid leukemia. *Gene* | 2013 | [PMID:23933272](https://pubmed.ncbi.nlm.nih.gov/23933272/) · [doi](https://doi.org/10.1016/j.gene.2013.07.105) |
| 12 | The fatty acid elongase Elovl6 is crucial for hematopoietic stem cell engraftment and leukemia propagation. *Leukemia* | 2023 | [PMID:36890291](https://pubmed.ncbi.nlm.nih.gov/36890291/) · [doi](https://doi.org/10.1038/s41375-023-01842-y) |
| 13 | Gene Expression of CXCL1 (GRO-α) and EGF by Platelets in Myeloproliferative Neoplasms. *HemaSphere* | 2020 | [PMID:33134870](https://pubmed.ncbi.nlm.nih.gov/33134870/) · [doi](https://doi.org/10.1097/HS9.0000000000000490) |
| 14 | Genomic Classification and Prognosis in Acute Myeloid Leukemia. *N Engl J Med* | 2016 | [PMID:27276561](https://pubmed.ncbi.nlm.nih.gov/27276561/) · [doi](https://doi.org/10.1056/NEJMoa1516192) |
| 15 | An inhibitor of the EGF receptor family blocks myeloma cell growth factor activity of HB-EGF and potentiates dexamethasone or anti-IL-6 antibody-induced apoptosis. *Blood* | 2004 | [PMID:14576062](https://pubmed.ncbi.nlm.nih.gov/14576062/) · [doi](https://doi.org/10.1182/blood-2003-05-1510) |
| 16 | Expression of EGF-family receptors and amphiregulin in multiple myeloma. Amphiregulin is a growth factor for myeloma cells. *Oncogene* | 2005 | [PMID:15735670](https://pubmed.ncbi.nlm.nih.gov/15735670/) · [doi](https://doi.org/10.1038/sj.onc.1208536) |
| 17 | Association of the EGF-TM7 receptor CD97 expression with FLT3-ITD in acute myeloid leukemia. *Oncotarget* | 2015 | [PMID:26462154](https://pubmed.ncbi.nlm.nih.gov/26462154/) · [doi](https://doi.org/10.18632/oncotarget.5661) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "EGF",
  "hgnc_id": "HGNC:3229",
  "aliases": [
    "URG",
    "urogastrone",
    "beta-urogastrone",
    "HOMG4",
    "pro-epidermal growth factor"
  ],
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "EGF encodes the secreted ligand of EGFR and is not EGFR. A re-review that searched the historical alias urogastrone/URG as well as HOMG4 and the spelled-out protein name found a large pre-genomic physiology literature but still no cohort or functional study establishing somatic amplification or overexpression of the EGF ligand gene as a driver event; the only substantial cancer literature on EGF itself is a contested germline risk polymorphism (rs4444903, +61A>G) that no panel flags.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "ONCO is the only class that would make mechanistic sense for a mitogenic ligand, but no resolved publication establishes EGF itself as a somatic oncogenic driver in adult solid tumours; the class is carried on plausibility, not evidence."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "acute lymphoblastic leukaemia",
        "lymphoma",
        "multiple myeloma",
        "myelodysplastic syndrome",
        "myeloproliferative neoplasm"
      ],
      "note": "Searched on its own terms under the symbol and under urogastrone, beta-urogastrone, HOMG4 and pro-epidermal growth factor across AML, ALL, lymphoma, myeloma, MDS and MPN; no cohort, functional study or therapeutic claim supports a role for the EGF ligand gene, the apparent hits being EGFR, HBEGF, AREG, the EGF-TM7 adhesion GPCRs or EGF-stimulation experiments. The only EGF-specific findings are an unreplicated single AML case with t(4;16)(q25;q23.1) deregulating EGF and ELOVL6 (PMID:23933272) and platelet EGF expression in myeloproliferative neoplasms (PMID:33134870), neither a driver or treatment claim; the entities listed are the diseases searched, not diseases where EGF has a role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric study addressing EGF amplification was found under the symbol or any alias; the ONCO call appears to be inherited from the adult panels rather than tested in children."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "EGF[Title] AND amplification[Title] returns 21 papers, every one of them about EGFR, not EGF; urogastrone, beta-urogastrone, HOMG4 and unrestricted EGF queries add nothing. No published cohort reports recurrent somatic amplification of EGF at 4q25 as a driver."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The EGF overexpression literature is immunohistochemical and correlative (e.g. PMID:8321742, 63 gastrointestinal carcinomas) and tests prognosis, not driver status; nothing tests whether high EGF transcript expression is a reportable driver event."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 9 of 29 entries reach the threshold, best 13 citations (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:1161035",
      "type": "publication",
      "title": "Isolation and structure of urogastrone and its relationship to epidermal growth factor.",
      "journal": "Nature",
      "year": 1975,
      "pmid": "1161035",
      "doi": "10.1038/257325a0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1161035/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:17671655",
      "type": "publication",
      "title": "Impaired basolateral sorting of pro-EGF causes isolated recessive renal hypomagnesemia.",
      "journal": "The Journal of clinical investigation",
      "year": 2007,
      "pmid": "17671655",
      "doi": "10.1172/JCI31680",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17671655/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11844511",
      "type": "publication",
      "title": "Association between functional polymorphism in EGF gene and malignant melanoma.",
      "journal": "Lancet (London, England)",
      "year": 2002,
      "pmid": "11844511",
      "doi": "10.1016/S0140-6736(02)07600-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11844511/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:14973082",
      "type": "publication",
      "title": "A functional polymorphism in the EGF gene is found with increased frequency in glioblastoma multiforme patients and is associated with more aggressive disease.",
      "journal": "Cancer research",
      "year": 2004,
      "pmid": "14973082",
      "doi": "10.1158/0008-5472.can-03-3137",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14973082/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:16214932",
      "type": "publication",
      "title": "No association between EGF gene polymorphism and gastric cancer.",
      "journal": "Cancer epidemiology, biomarkers & prevention : a publication of the American Association for Cancer Research, cosponsored by the American Society of Preventive Oncology",
      "year": 2005,
      "pmid": "16214932",
      "doi": "10.1158/1055-9965.EPI-05-0401",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16214932/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:21123997",
      "type": "publication",
      "title": "Association between +61G polymorphism of the EGF gene and glioma risk in different ethnicities: a meta-analysis.",
      "journal": "The Tohoku journal of experimental medicine",
      "year": 2010,
      "pmid": "21123997",
      "doi": "10.1620/tjem.222.229",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21123997/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:8321742",
      "type": "publication",
      "title": "Expression of epidermal growth factor (EGF) and epidermal growth factor receptor (EGFR) in gastric and colorectal carcinomas. An immunohistological study of 63 cases.",
      "journal": "Pathology, research and practice",
      "year": 1993,
      "pmid": "8321742",
      "doi": "10.1016/s0344-0338(11)80082-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8321742/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29489754",
      "type": "publication",
      "title": "The landscape of genomic alterations across childhood cancers.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489754",
      "doi": "10.1038/nature25480",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489754/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23933272",
      "type": "publication",
      "title": "A novel t(4;16)(q25;q23.1) associated with EGF and ELOVL6 deregulation in acute myeloid leukemia.",
      "journal": "Gene",
      "year": 2013,
      "pmid": "23933272",
      "doi": "10.1016/j.gene.2013.07.105",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23933272/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:36890291",
      "type": "publication",
      "title": "The fatty acid elongase Elovl6 is crucial for hematopoietic stem cell engraftment and leukemia propagation.",
      "journal": "Leukemia",
      "year": 2023,
      "pmid": "36890291",
      "doi": "10.1038/s41375-023-01842-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36890291/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:33134870",
      "type": "publication",
      "title": "Gene Expression of CXCL1 (GRO-α) and EGF by Platelets in Myeloproliferative Neoplasms.",
      "journal": "HemaSphere",
      "year": 2020,
      "pmid": "33134870",
      "doi": "10.1097/HS9.0000000000000490",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33134870/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:27276561",
      "type": "publication",
      "title": "Genomic Classification and Prognosis in Acute Myeloid Leukemia.",
      "journal": "The New England journal of medicine",
      "year": 2016,
      "pmid": "27276561",
      "doi": "10.1056/NEJMoa1516192",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27276561/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:14576062",
      "type": "publication",
      "title": "An inhibitor of the EGF receptor family blocks myeloma cell growth factor activity of HB-EGF and potentiates dexamethasone or anti-IL-6 antibody-induced apoptosis.",
      "journal": "Blood",
      "year": 2004,
      "pmid": "14576062",
      "doi": "10.1182/blood-2003-05-1510",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14576062/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:15735670",
      "type": "publication",
      "title": "Expression of EGF-family receptors and amphiregulin in multiple myeloma. Amphiregulin is a growth factor for myeloma cells.",
      "journal": "Oncogene",
      "year": 2005,
      "pmid": "15735670",
      "doi": "10.1038/sj.onc.1208536",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15735670/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:26462154",
      "type": "publication",
      "title": "Association of the EGF-TM7 receptor CD97 expression with FLT3-ITD in acute myeloid leukemia.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "26462154",
      "doi": "10.18632/oncotarget.5661",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26462154/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
