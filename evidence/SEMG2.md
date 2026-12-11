# SEMG2 — evidence as a cancer driver

SEMG2 encodes **semenogelin II**, one of the two major gel-forming proteins of human semen, produced by the seminal vesicle and degraded by prostate-specific antigen after ejaculation. Four successive adult solid revisions list it as an **ONCO** gene with a single reported event, `amplification`. An unrestricted PubMed search for SEMG2 together with *driver*, *amplification*, *passenger* or *somatic mutation* returns **zero records**. There is no literature supporting the flag, and none refuting it either, because nobody has looked. What cancer literature SEMG2 does have treats it jointly with its paralogue SEMG1 as a **cancer-testis antigen** — a protein aberrantly expressed in tumours and measured by immunohistochemistry or RNA, not a locus with a recurrent genomic lesion. The most likely explanation for the entry is positional: SEMG2 sits at **20q13.12**, inside a band whose amplification has been known in breast cancer since 1995 and whose target gene was explicitly unidentified in the paper that defined it.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04

## Aliases searched

Aliases were read from NCBI Gene **GeneID:6407** on 2026-12-04 via E-utilities `esummary`, and cross-checked against **HGNC:10743** on the same day. SEMG2 has exactly one alias.

| Alias | Query | Yield |
| --- | --- | --- |
| SEMG2 (HGNC symbol) | `SEMG2[Title] OR semenogelin II[Title] OR "semenogelin-2"[Title]` | 7 records, all seminal-plasma biochemistry and molecular evolution; none about cancer |
| SEMG2 | `SEMG2 AND neoplasms[MeSH Terms]` | 3 records — the only route that finds any cancer literature |
| SEMG2 | `SEMG2 AND (driver OR amplification OR passenger OR somatic mutation)` | **zero records** across all of PubMed |
| SGII | `SGII[Title] AND (cancer OR tumor OR semen OR seminal)[Title]` | **checked, empty** — zero records |
| semenogelin (family term, catches SEMG1 too) | `semenogelin[Title] AND (cancer OR tumor OR carcinoma OR prostate)[Title]` | 12 records; checked individually, and the prominent cancer ones are about **semenogelin I**, not II |

The bare-symbol step is the one that mattered here. `SEMG2[Title]` finds no cancer at all; `SEMG2 AND neoplasms[MeSH Terms]` finds the three papers this review rests on. The step that would have been most misleading is the family-term search, which returns semenogelin I papers that look superficially like evidence about this gene.

OncoKB carries neither SEMG2 nor SEMG1 (1155-gene curated list read on 2026-12-04).

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — ONCO direction at best, low confidence, and not a genomic one

Three things are published that touch SEMG2 and cancer:

1. **Cancer-testis antigen behaviour, reported for SEMG1 and SEMG2 together.** Both genes are normally restricted to male germ cells, are frequently expressed in lung cancer clinical samples and in cancer cell lines of several origins, and are negatively associated with patient survival. Pull-down and mass spectrometry identified 119 interacting proteins including the glycolytic enzymes PKM2 and LDHA; the semenogelins raised the level and activity of both and increased mitochondrial membrane potential, glycolysis, respiration and ROS production in cancer cell lines ([PMID:33311447](https://pubmed.ncbi.nlm.nih.gov/33311447/)). The authors read this as oncogenic. Note carefully: the experiments treat SEMG1 and SEMG2 as a pair, so this does not isolate SEMG2, and the measurement throughout is protein and expression, never copy number.
2. **One epigenetic observation.** In a genome-wide methylation and expression integrome analysis of oesophageal cancer in a Northeast Indian population, SEMG2 was among 19 genes with promoter **hypomethylation** and corresponding upregulation ([PMID:26496483](https://pubmed.ncbi.nlm.nih.gov/26496483/)). SEMG2 was not among the genes the authors took forward as candidate biomarkers.
3. **Nothing else.** No cohort reports SEMG2 mutation, deletion, rearrangement or amplification.

What the gene normally is, for context: semenogelins I and II are the major gel-forming proteins of human semen, isolated and characterised as such, with semenogelin II recovered at 2–5 mg per ejaculate and a mass of 63.5 kDa ([PMID:8665951](https://pubmed.ncbi.nlm.nih.gov/8665951/)). This is a tissue-restricted secretory protein, not a signalling component.

So the `onco` class in the JSON is a record of direction, not of driver status, and the verdict is `insufficient`.

### Haematological — not reviewed

No panel in this repository lists SEMG2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SEMG2 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists SEMG2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that SEMG2 has no paediatric role.

## Events

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

This is the whole of the panel's claim about SEMG2, and it is untested in the strictest sense. `SEMG2 AND (driver OR amplification OR passenger OR somatic mutation)` returns zero records in all of PubMed; `SGII[Title]` with cancer terms returns zero; `SEMG2[Title]` returns seven records, none about cancer. There is no paper to cite on either side.

Two arguments bear on it indirectly, and both are reasons for caution rather than support:

- **The 20q13 bystander problem.** SEMG2 is at 20q13.12. In the original fluorescence in situ hybridisation study of the region, increased copy number of the minimal-amplicon probe was found in 38 of 132 primary breast carcinomas (29%) and high-level amplification in 9 (6.8%), associated with high histological grade, aneuploidy and short disease-free survival in node-negative disease — and the authors state plainly that the size and location of the amplified region varied from tumour to tumour and that **the target gene of the amplification remains unknown** ([PMID:9815944](https://pubmed.ncbi.nlm.nih.gov/9815944/)). Any gene sitting inside a broad, recurrently amplified band will be called recurrently amplified. That is a statement about the band, not about the gene.
- **The artefact-prone gene profile.** SEMG2 is a rapidly evolving reproductive gene under positive selection, with a substitution rate that tracks mating system across primates ([PMID:15531881](https://pubmed.ncbi.nlm.nih.gov/15531881/)), and its normal expression is confined to one tissue. Unusual mutation rate and unusual expression are precisely the properties Lawrence 2013 showed can carry a gene over a significance threshold without it being a driver ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). That paper is about mutation significance rather than copy number, so it is an analogy, not a direct refutation — but it is the right analogy.

## Sources

Resolved through PubMed on 2026-12-04. The OncoKB entry was read on the same date; its content can change under a stable URL. Source 7 is listed as **excluded evidence**: it concerns the paralogue SEMG1 and supports nothing in this file.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | SEMG1/2 augment energy metabolism of tumor cells. *Cell death & disease* | 2020 | [PMID:33311447](https://pubmed.ncbi.nlm.nih.gov/33311447/) · [doi](https://doi.org/10.1038/s41419-020-03251-w) |
| 2 | Esophageal Cancer Epigenomics and Integrome Analysis of Genome-Wide Methylation and Expression in High Risk Northeast Indian Population. *Omics* | 2015 | [PMID:26496483](https://pubmed.ncbi.nlm.nih.gov/26496483/) · [doi](https://doi.org/10.1089/omi.2015.0121) |
| 3 | Amplification of chromosomal region 20q13 in invasive breast cancer: prognostic implications. *Clinical cancer research* | 1995 | [PMID:9815944](https://pubmed.ncbi.nlm.nih.gov/9815944/) |
| 4 | Rate of molecular evolution of the seminal protein gene SEMG2 correlates with levels of female promiscuity. *Nature genetics* | 2004 | [PMID:15531881](https://pubmed.ncbi.nlm.nih.gov/15531881/) · [doi](https://doi.org/10.1038/ng1471) |
| 5 | Isolation and characterization of the major gel proteins in human semen, semenogelin I and semenogelin II. *European journal of biochemistry* | 1996 | [PMID:8665951](https://pubmed.ncbi.nlm.nih.gov/8665951/) · [doi](https://doi.org/10.1111/j.1432-1033.1996.0048q.x) |
| 6 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 7 | **Excluded (paralogue).** Seminal plasma protein in renal cell carcinoma: expression of semenogelin I is a predictor for cancer progression and prognosis. *Tumour biology* | 2014 | [PMID:25027395](https://pubmed.ncbi.nlm.nih.gov/25027395/) · [doi](https://doi.org/10.1007/s13277-014-2184-6) |
| 8 | OncoKB — SEMG2 absent from the curated gene list (SEMG1 also absent) | — | [oncokb.org](https://www.oncokb.org/gene/SEMG2) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SEMG2",
  "hgnc_id": "HGNC:10743",
  "aliases": [
    "SGII"
  ],
  "aliases_source": "NCBI Gene GeneID:6407, read 2026-12-04 (otheraliases via E-utilities esummary); cross-checked against HGNC:10743 via rest.genenames.org on 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "SEMG2 encodes semenogelin II, a seminal-vesicle gel protein. A PubMed search for SEMG2 together with amplification returns zero records, yet four successive adult solid revisions class it ONCO and report amplification. What cancer literature exists treats SEMG1 and SEMG2 together as cancer-testis antigens measured as protein or mRNA, and SEMG2 sits at 20q13.12 inside a broad, recurrently amplified band whose target gene has never been identified.",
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
        "lung",
        "prostate",
        "renal (reported for SEMG1 and SEMG2 jointly)"
      ],
      "note": "Class recorded as onco only to reflect the direction of the one functional paper, which reports SEMG1 and SEMG2 jointly as cancer-testis antigens that boost glycolysis; nothing isolates SEMG2, and no genomic driver evidence exists for it in any tumour type."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SEMG2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SEMG2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SEMG2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that SEMG2 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Literally untested: the unrestricted PubMed query SEMG2 AND (driver OR amplification OR passenger OR somatic mutation) returns zero records, as does SGII with cancer terms. No publication anywhere addresses amplification of SEMG2. The flag is on in four panel versions with no literature behind it in either direction."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:33311447",
      "type": "publication",
      "title": "SEMG1/2 augment energy metabolism of tumor cells.",
      "journal": "Cell death & disease",
      "year": 2020,
      "pmid": "33311447",
      "doi": "10.1038/s41419-020-03251-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33311447/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26496483",
      "type": "publication",
      "title": "Esophageal Cancer Epigenomics and Integrome Analysis of Genome-Wide Methylation and Expression in High Risk Northeast Indian Population.",
      "journal": "Omics : a journal of integrative biology",
      "year": 2015,
      "pmid": "26496483",
      "doi": "10.1089/omi.2015.0121",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26496483/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:9815944",
      "type": "publication",
      "title": "Amplification of chromosomal region 20q13 in invasive breast cancer: prognostic implications.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 1995,
      "pmid": "9815944",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9815944/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:15531881",
      "type": "publication",
      "title": "Rate of molecular evolution of the seminal protein gene SEMG2 correlates with levels of female promiscuity.",
      "journal": "Nature genetics",
      "year": 2004,
      "pmid": "15531881",
      "doi": "10.1038/ng1471",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15531881/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:8665951",
      "type": "publication",
      "title": "Isolation and characterization of the major gel proteins in human semen, semenogelin I and semenogelin II.",
      "journal": "European journal of biochemistry",
      "year": 1996,
      "pmid": "8665951",
      "doi": "10.1111/j.1432-1033.1996.0048q.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8665951/",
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
      "id": "PMID:25027395",
      "type": "publication",
      "title": "Seminal plasma protein in renal cell carcinoma: expression of semenogelin I is a predictor for cancer progression and prognosis.",
      "journal": "Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine",
      "year": 2014,
      "pmid": "25027395",
      "doi": "10.1007/s13277-014-2184-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25027395/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:oncokb-SEMG2",
      "type": "database",
      "title": "OncoKB — SEMG2 is absent from the curated gene list (1155 genes retrieved from allCuratedGenes on 2026-12-04), as is its paralogue SEMG1. OncoKB makes no oncogene or TSG annotation for either.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/SEMG2",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
