# CEACAM5 — evidence as a cancer driver

CEACAM5 (CEA cell adhesion molecule 5, HGNC:1817, 19q13.2) is carcinoembryonic antigen — the oldest serum tumour marker in clinical use and, more recently, an antibody-drug-conjugate target. It is overexpressed in most colorectal, gastric and lung adenocarcinomas and that overexpression has real functional consequences. What it is **not**, on the evidence found, is an amplified oncogene. Five panels list it as ONCO with `amplification` set, and a search of the published literature returns **no paper reporting CEACAM5 gene amplification at all** — the PubMed title search `CEACAM5[Title] AND amplification[Title]` returns zero results, and CEACAM5 is absent from the OncoKB curated cancer gene list. The expression claim is better founded but genuinely two-sided: one in-vivo screen identifies CEACAM5 as a driver of breast cancer *metastasis*, another study finds CEACAM5-expressing breast cancer cells are **less** invasive and calls its role unresolved. The verdict is `insufficient`, and the amplification flag is the part of the panel claim with nothing behind it.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-02

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO (low confidence)

"Oncogene" is the least-bad label for what the literature describes, but it is a poor fit. CEACAM5 is a GPI-anchored homotypic adhesion molecule, not a signalling node. Cell-surface CEA rises during colonic transformation: it was elevated in 30–62% of microadenomas and small adenomas from FAP patients relative to adjacent mucosa, correlated with lesion size and dysplasia, and reached up to a 20-fold increase in carcinomas, with the degree of overproduction inversely correlated with differentiation and directly correlated with stage. The authors conclude CEA can contribute to colon carcinogenesis by inhibiting colonocyte differentiation [PMID:9166289](https://pubmed.ncbi.nlm.nih.gov/9166289/). An unbiased in-vivo gain-of-function screen in a triple-negative breast cancer xenograft model then identified CEACAM5 as a metastatic driver, promoting mesenchymal-to-epithelial transition and outgrowth at metastatic sites, with confirmation in human lung metastases [PMID:29736411](https://pubmed.ncbi.nlm.nih.gov/29736411/).

Confidence is `low` because every one of those effects is a consequence of *protein level*, measured in tissue or engineered in cells. None of it is evidence that CEACAM5 is somatically altered in a tumour genome, which is what a driver gene panel asserts. CEACAM5 does not appear in the OncoKB curated cancer gene list (1,155 genes, read 2026-12-02).

### Haematological — not reviewed

No panel in this repository lists CEACAM5 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that CEACAM5 has no haematological role.

### Paediatric — ONCO (low confidence); nothing was found to support it

A PubMed search for CEACAM5 with `pediatric`, `paediatric` or `childhood` returns two papers: one on asthma, one on Crohn's disease. **No paediatric oncology literature on CEACAM5 was found at all.** The paediatric ONCO call and amplification reporting are carried over from the adult setting rather than derived from paediatric evidence. Carcinoembryonic antigen is a marker of adult epithelial adenocarcinoma, a tumour class that is essentially absent from childhood cancer.

## Events

### amplification — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

This is the main claim four of the five panels make, and the literature does not address it. `CEACAM5[Title] AND amplification[Title]` returns zero papers. Broadening to `CEACAM5[Title] AND (gene amplification OR copy number)` returns a single paper, and it is an mRNA-copies-per-18S-rRNA lymph-node assay for occult tumour cells [PMID:34192710](https://pubmed.ncbi.nlm.nih.gov/34192710/), not a DNA copy-number study. Nobody has published on CEACAM5 as a focal amplification target.

`untested` rather than `refuting`: no one has argued the flag is wrong, because no one has looked. That is itself the finding. See *Evidence against* for why a copy-number flag with no literature behind it deserves particular scepticism.

### expression — mixed (moderate)

Groups: adult_solid

**Supporting**

- Cell-surface CEA rises progressively through colonic adenoma to carcinoma, up to 20-fold, inversely with differentiation and directly with stage; the authors argue CEA contributes to carcinogenesis by blocking colonocyte differentiation. *Lab Invest* 1997 — [PMID:9166289](https://pubmed.ncbi.nlm.nih.gov/9166289/)
- An in-vivo functional-genomic screen identified CEACAM5 as a driver of breast cancer metastasis; CEACAM5 overproduction promoted MET and outgrowth at metastatic sites, and levels were elevated in human lung metastases relative to breast primaries. *NPJ Breast Cancer* 2018 — [PMID:29736411](https://pubmed.ncbi.nlm.nih.gov/29736411/)
- CEACAM5 expression level is a validated patient-selection biomarker: in a phase 1b dose-expansion study, CEACAM5-high non-squamous NSCLC had an ORR of 20.3% on tusamitamab ravtansine versus 7.1% in moderate expressors. *JTO Clin Res Rep* 2025 — [PMID:41031047](https://pubmed.ncbi.nlm.nih.gov/41031047/)

**Refuting**

- In 110 primary breast carcinomas, CEACAM5 positivity was subtype-dependent (most ER-positive and HER2-overexpressing tumours positive, most triple-negative negative), CEACAM5-expressing cell lines were **less invasive** in culture, and expression predicted different clinical outcomes depending on subtype. The authors state outright that the role of CEACAM5 in breast tumorigenesis remains unresolved and is context-dependent. *Oncotarget* 2020 — [PMID:33196697](https://pubmed.ncbi.nlm.nih.gov/33196697/)
- The phase III CARMEN-LC03 trial is described as highlighting the limitations of expression-based patient selection: tusamitamab ravtansine failed to improve ORR over docetaxel in CEACAM5-high patients, and no CEACAM5-targeted drug has regulatory approval. *Drug Des Devel Ther* 2026 — [PMID:42999607](https://pubmed.ncbi.nlm.nih.gov/42999607/)

Note that PMID:29736411 and PMID:33196697 are both breast cancer studies and they disagree in direction: the first finds CEACAM5 promotes metastatic outgrowth, the second finds CEACAM5-expressing cells are less invasive. What divides them is the endpoint — outgrowth at a metastatic site versus invasion in culture — and the model systems, and the second paper's own conclusion is that the role is context-dependent. That is `mixed` in the fullest sense.

High CEACAM5 expression is worth reporting. It is worth reporting as a tumour-type-appropriate biomarker with a specific therapeutic context, not as evidence that a driver gene has been hit.

## Evidence against

Searched deliberately: CEACAM5 with `amplification`, `copy number`, `oncogene`, `driver` and `tumorigenesis` in the title, plus the paediatric search above and the CEACAM5-targeted therapy literature.

The strongest negative is the absence itself. For a gene that five panels report on copy-number gain, a title search for amplification returning **zero** papers is a substantive finding, not a search failure — the same search shape returns six papers for AURKA and nine for CDKN2B.

The general copy-number argument then applies with full force. High-resolution analysis of 3,131 cancer specimens identified 158 recurrently altered focal regions, of which **122 could not be explained by a known cancer target gene** inside them [PMID:20164920](https://pubmed.ncbi.nlm.nih.gov/20164920/). A gene that is highly expressed in the tissue of origin and sits in a recurrently gained region is precisely the profile that produces a false amplification target. Unlike AURKA, CEACAM5 has no experiment showing that increased CEACAM5 dosage alone transforms cells.

The mutation-significance artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) — that long, late-replicating and highly expressed genes reach significance spuriously — is not directly applicable, since the claim here is copy-number rather than mutational, but its underlying caution about highly expressed genes is the relevant one.

Finally, the therapeutic evidence has turned negative at phase III. CEACAM5 remains an attractive antigen with no approved drug against it [PMID:42999607](https://pubmed.ncbi.nlm.nih.gov/42999607/).

No publication was found arguing explicitly that CEACAM5 is a passenger, which is why the verdict is `insufficient` and not `refuted`.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Cell-surface levels of human carcinoembryonic antigen are inversely correlated with colonocyte differentiation in colon carcinogenesis *Lab Invest* | 1997 | [PMID:9166289](https://pubmed.ncbi.nlm.nih.gov/9166289/) (no DOI registered) |
| 2 | A functional genomic screen in vivo identifies CEACAM5 as a clinically relevant driver of breast cancer metastasis *NPJ Breast Cancer* | 2018 | [PMID:29736411](https://pubmed.ncbi.nlm.nih.gov/29736411/) · [doi](https://doi.org/10.1038/s41523-018-0062-x) |
| 3 | Heterogeneity of CEACAM5 in breast cancer *Oncotarget* | 2020 | [PMID:33196697](https://pubmed.ncbi.nlm.nih.gov/33196697/) · [doi](https://doi.org/10.18632/oncotarget.27778) |
| 4 | Evaluation of the Safety, Pharmacokinetics, and Antitumor Activity of Tusamitamab Ravtansine in Patients With Nonsquamous NSCLC With High or Moderate Expression of CEACAM5 *JTO Clin Res Rep* | 2025 | [PMID:41031047](https://pubmed.ncbi.nlm.nih.gov/41031047/) · [doi](https://doi.org/10.1016/j.jtocrr.2025.100844) |
| 5 | CEACAM5-Targeted Therapies in Solid Tumors: Biological Barriers and Next-Generation Precision Strategies *Drug Des Devel Ther* | 2026 | [PMID:42999607](https://pubmed.ncbi.nlm.nih.gov/42999607/) · [doi](https://doi.org/10.2147/DDDT.S650566) |
| 6 | CEACAM5, KLK6, SLC35D3, POSTN, and MUC2 mRNA Analysis Improves Detection and Allows Characterization of Tumor Cells in Lymph Nodes of Patients Who Have Colon Cancer *Dis Colon Rectum* | 2021 | [PMID:34192710](https://pubmed.ncbi.nlm.nih.gov/34192710/) · [doi](https://doi.org/10.1097/DCR.0000000000002151) |
| 7 | The landscape of somatic copy-number alteration across human cancers *Nature* | 2010 | [PMID:20164920](https://pubmed.ncbi.nlm.nih.gov/20164920/) · [doi](https://doi.org/10.1038/nature08822) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | OncoKB curated cancer gene list — CEACAM5 **absent** from the 1,155-gene list | — | [oncokb.org/cancerGenes](https://www.oncokb.org/cancer-genes) |
| 10 | HGNC — CEACAM5, HGNC:1817, 19q13.2; previous symbol CEA, alias CD66e | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:1817) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CEACAM5",
  "hgnc_id": "HGNC:1817",
  "aliases": [
    "CEA",
    "CD66e",
    "carcinoembryonic antigen"
  ],
  "generated": "2026-12-02",
  "verdict": "insufficient",
  "summary": "CEACAM5 is carcinoembryonic antigen: a serum marker and antibody-drug-conjugate target that is overexpressed in most gastrointestinal and lung adenocarcinomas, but there is no published evidence that it is amplified, and no evidence at all in paediatric cancer. The amplification flag set by all five panels has nothing behind it; the expression flag is better founded but the functional literature points in both directions.",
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
        "colorectal",
        "gastric",
        "non-small cell lung",
        "breast"
      ],
      "note": "Overexpression blocks colonocyte differentiation and drives metastatic outgrowth in a breast xenograft screen, but every effect is a consequence of protein level rather than of a somatic genomic alteration, and CEACAM5 is absent from the OncoKB cancer gene list."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists CEACAM5 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that CEACAM5 has no haematological role."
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
      "note": "No paediatric oncology literature on CEACAM5 was found at all; the class and the amplification flag are carried over from the adult panel. CEA is an adult adenocarcinoma antigen."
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
      "note": "A PubMed title search for CEACAM5 with amplification returns zero papers, and the only copy-number-adjacent hit is an mRNA lymph-node assay. Nobody has published on CEACAM5 as a focal amplification target. This is the claim in this file most likely to be wrong."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:9166289",
        "PMID:29736411",
        "PMID:41031047"
      ],
      "refuting": [
        "PMID:33196697",
        "PMID:42999607"
      ],
      "note": "Two breast cancer studies disagree in direction: one finds CEACAM5 drives metastatic outgrowth, the other that CEACAM5-expressing cells are less invasive and the role is unresolved. Expression is a validated ADC patient-selection biomarker in phase 1b but failed to beat docetaxel at phase III. Worth reporting as a biomarker, not as a driver event."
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
      "id": "PMID:9166289",
      "type": "publication",
      "title": "Cell-surface levels of human carcinoembryonic antigen are inversely correlated with colonocyte differentiation in colon carcinogenesis.",
      "journal": "Laboratory investigation; a journal of technical methods and pathology",
      "year": 1997,
      "pmid": "9166289",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9166289/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29736411",
      "type": "publication",
      "title": "A functional genomic screen in vivo identifies CEACAM5 as a clinically relevant driver of breast cancer metastasis.",
      "journal": "NPJ breast cancer",
      "year": 2018,
      "pmid": "29736411",
      "doi": "10.1038/s41523-018-0062-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29736411/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33196697",
      "type": "publication",
      "title": "Heterogeneity of CEACAM5 in breast cancer.",
      "journal": "Oncotarget",
      "year": 2020,
      "pmid": "33196697",
      "doi": "10.18632/oncotarget.27778",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33196697/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:41031047",
      "type": "publication",
      "title": "Evaluation of the Safety, Pharmacokinetics, and Antitumor Activity of Tusamitamab Ravtansine in Patients With Nonsquamous NSCLC With High or Moderate Expression of Carcinoembryonic Antigen-Related Cell Adhesion Molecule 5.",
      "journal": "JTO clinical and research reports",
      "year": 2025,
      "pmid": "41031047",
      "doi": "10.1016/j.jtocrr.2025.100844",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41031047/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:42999607",
      "type": "publication",
      "title": "CEACAM5-Targeted Therapies in Solid Tumors: Biological Barriers and Next-Generation Precision Strategies.",
      "journal": "Drug design, development and therapy",
      "year": 2026,
      "pmid": "42999607",
      "doi": "10.2147/DDDT.S650566",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42999607/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:34192710",
      "type": "publication",
      "title": "CEACAM5, KLK6, SLC35D3, POSTN, and MUC2 mRNA Analysis Improves Detection and Allows Characterization of Tumor Cells in Lymph Nodes of Patients Who Have Colon Cancer.",
      "journal": "Diseases of the colon and rectum",
      "year": 2021,
      "pmid": "34192710",
      "doi": "10.1097/DCR.0000000000002151",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34192710/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20164920",
      "type": "publication",
      "title": "The landscape of somatic copy-number alteration across human cancers.",
      "journal": "Nature",
      "year": 2010,
      "pmid": "20164920",
      "doi": "10.1038/nature08822",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20164920/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:oncokb/CEACAM5",
      "type": "database",
      "title": "OncoKB curated cancer gene list — CEACAM5 is absent from the 1,155-gene list (checked by symbol and alias)",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/cancer-genes",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:hgnc/CEACAM5",
      "type": "database",
      "title": "HGNC — CEACAM5, CEA cell adhesion molecule 5, HGNC:1817, 19q13.2; previous symbol CEA, alias CD66e",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:1817",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
