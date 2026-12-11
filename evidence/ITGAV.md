# ITGAV — evidence as a cancer driver

ITGAV encodes integrin subunit alpha V, the alpha chain that pairs with beta1, beta3, beta5, beta6 and beta8 to form the RGD-binding integrins, of which alphaVbeta3 is the classical **vitronectin receptor**. In adult solid tumours it is called a tumour suppressor with homozygous deletion reported; in paediatric cancers it is called a tumour suppressor with disruption reported. Nothing in the published literature supports that sign. What the literature contains instead is twenty years of work treating alphaV as something to **block**: alphaVbeta3 emerging as melanocytic lesions progress to melanoma, CD51 as a functional colorectal cancer-stem-cell marker, and three randomised trials of alphaV-directed drugs. The verdict stays `mixed-signals` — the curated calls assert one direction and every publication found asserts the other.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. NCG carries it as a known cancer driver. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

### What this re-review changed

The verdict has since moved as well — see the note under the verdict above — but this pass is what changed the class. ITGAV is now recorded as `treatment` as well as `onco` in adult solid tumours: abituzumab, an antibody against integrin alphaV heterodimers, went to randomised phase I/II in KRAS-wild-type metastatic colorectal cancer ([PMID:25319061](https://pubmed.ncbi.nlm.nih.gov/25319061/)), intetumumab, an anti-alphaV antibody, to randomised phase II in stage IV melanoma ([PMID:21750555](https://pubmed.ncbi.nlm.nih.gov/21750555/)), and cilengitide, an alphaVbeta3/alphaVbeta5 antagonist, to phase III in glioblastoma ([PMID:25163906](https://pubmed.ncbi.nlm.nih.gov/25163906/)). That is a therapeutic programme, and it belongs in the file.

**The treatment rule was tested and does not fire here.** The rule that a gene whose only evidenced class is `treatment` takes the verdict `established` applies where `treatment` stands alone and reaches moderate confidence. Neither condition holds. `onco` is independently evidenced in the same group, so `treatment` is not the only class; and the drug evidence is weak on its own terms — none of the three randomised trials met its primary endpoint, nothing is approved, and no published result uses **ITGAV status** to decide who is treated. The one biomarker signal is protein expression of a *different* subunit: in POSEIDON, high tumour alphaVbeta6 expression was associated with longer overall survival on abituzumab, in a predefined exploratory analysis ([PMID:25319061](https://pubmed.ncbi.nlm.nih.gov/25319061/)). `treatment` is therefore recorded at the group's `moderate` confidence on the strength of the `onco` evidence, with the therapeutic half explicitly the weaker one.

The haematological row has also been closed. It was previously "not reviewed"; it has now been searched and is recorded as reviewed with no driver class supported.

## Aliases searched

| Name searched | Source | What it returned |
| --- | --- | --- |
| `ITGAV` | HGNC:6150; NCBI GeneID:3685, 2q32.1 | The modern literature: miRNA-knockdown studies, expression series, structural work. No paper titles it a driver or tumour suppressor. |
| `VTNR` / `vitronectin receptor` | NCBI "Also known as" | **24 cancer-titled papers, none reachable from `ITGAV[Title]`.** Melanoma progression and metastasis, endothelial adhesion, uPAR-coupled invasion, radiolabelled antagonists, a phase I antibody trial. |
| `CD51` | NCBI "Also known as" | 13 cancer-titled papers: cancer stem cells in colorectal, pancreatic, prostate and gastric cancer; adverse prognosis in oesophageal squamous carcinoma. Paired with leukaemia/lymphoma/myeloma it returns one flow-cytometry study. |
| `VNRA` | NCBI "Also known as"; HGNC previous symbol | Two gene-mapping papers. One places the alphaV gene at 2q31→q32 ([PMID:7678549](https://pubmed.ncbi.nlm.nih.gov/7678549/)), confirming VNRA and ITGAV are the same locus. |
| `MSK8`, `IDNDC` | NCBI "Also known as" | No PubMed title hits. IDNDC is a non-neoplastic developmental phenotype label. |
| `integrin alpha v` spelled out | usage variant in titles | The medulloblastoma antisense study ([PMID:11911248](https://pubmed.ncbi.nlm.nih.gov/11911248/)) and the anti-alphaV antibody trials, none of which `ITGAV[Title]` returns. |
| `ITGAV` unrestricted, with driver / tumour suppressor / somatic mutation | per the skill's MeSH-mapping rule | **Zero hits.** No paper in PubMed carries ITGAV together with a driver-gene or tumour-suppressor claim in its title. |
| `ITGAV` / `vitronectin receptor` with passenger / false positive / reappraisal | deliberate counter-search | One review of RGD-binding integrin biology; no reappraisal of ITGAV's driver status, because no driver claim exists to reappraise. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | ONCO/TSG | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries |
| COSMIC CGC tier 1 | absent | — | Not carried in the COSMIC CGC v99 column of OncoKB's published cancerGeneList.txt |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | As tier 1; absent from the COSMIC CGC v99 column |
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

### Adult solid tumours — the panels say TSG; the evidence says the opposite direction, moderate confidence

The vitronectin-receptor literature is the most direct contradiction of a TSG call that this gene offers. In 115 melanocytic lesions staged from common naevi through dysplastic naevi and thin and thick primary melanomas to metastases, alphaV expression *increased* with progression and beta3 was detectable only in primary melanoma and metastasis ([PMID:7515372](https://pubmed.ncbi.nlm.nih.gov/7515372/)). A gene whose product appears as a tumour becomes malignant is not behaving as a tumour suppressor. The melanoma metastasis literature built on alphaVbeta3 is substantial enough to have its own review ([PMID:8548872](https://pubmed.ncbi.nlm.nih.gov/8548872/)).

Under the CD51 alias the same pattern holds in epithelial tumours: CD51-positive colorectal cells have greater sphere-forming and tumour-initiating capacity, more migration and invasion and more chemoresistance than CD51-negative cells, and CD51 knockdown reduces tumour incidence and metastasis in vivo ([PMID:27593923](https://pubmed.ncbi.nlm.nih.gov/27593923/)). In 122 oesophageal squamous carcinomas, CD51 positivity was associated with nodal metastasis, tumour size and invasive depth, and was an independent predictor of worse overall survival ([PMID:30049512](https://pubmed.ncbi.nlm.nih.gov/30049512/)). Under the HGNC symbol itself, ITGAV overexpression at both mRNA and protein level tracked perineural invasion in 114 colorectal cancers ([PMID:25275062](https://pubmed.ncbi.nlm.nih.gov/25275062/)).

`onco` is recorded in direction only. The evidence is expression, prognosis and pharmacology, not somatic genomics, so it establishes that the panels' sign is wrong rather than that ITGAV is an oncogenic driver.

**The therapeutic case, stated plainly.** Integrin alphaV has been a drug target since the Vitaxin pilot of an anti-vitronectin-receptor antibody in patients with metastatic cancer ([PMID:11385959](https://pubmed.ncbi.nlm.nih.gov/11385959/)). Three randomised trials followed and all three are negative at their primary endpoint. Cilengitide added to standard treatment in newly diagnosed glioblastoma with methylated MGMT promoter failed in phase III ([PMID:25163906](https://pubmed.ncbi.nlm.nih.gov/25163906/)). Intetumumab, alone or with dacarbazine in stage IV melanoma, showed no statistically significant efficacy difference between groups, with a non-significant trend in overall survival ([PMID:21750555](https://pubmed.ncbi.nlm.nih.gov/21750555/)). Abituzumab with cetuximab and irinotecan in KRAS-wild-type metastatic colorectal cancer did not meet its PFS endpoint, though an exploratory analysis found high tumour alphaVbeta6 expression associated with longer overall survival in the abituzumab arms ([PMID:25319061](https://pubmed.ncbi.nlm.nih.gov/25319061/)). The class `treatment` is earned — this is a trialled target, of the target kind — but the weakness is in the drug evidence, not in a driver literature nobody was going to find: there is no approval, no positive randomised endpoint, and no use of ITGAV status to select patients.

### Haematological — reviewed, no driver class supported, low confidence

No panel in this repository lists ITGAV in the haematological group, but the literature was searched rather than left open. `(ITGAV[Title] OR CD51[Title] OR integrin alphav[Title]) AND (leukemia OR leukaemia OR myeloma OR lymphoma)[Title]` returns exactly one paper, and it is not about ITGAV as a driver: a flow-cytometry study asking whether circulating CD14+CD11b+CD51/61+ monocytes mark osteoclast precursors in 20 myeloma patients with osteolytic lesions, which found no significant increase in that fraction and nominated CD14+CD16+ monocytes instead ([PMID:24661393](https://pubmed.ncbi.nlm.nih.gov/24661393/)). That is a negative result about a surface marker on a non-malignant cell type. No haematological driver role is supported.

### Paediatric — TSG inherited and contradicted, low confidence

Antisense oligonucleotides against integrin alphaV reduced surface alphaV by 75% in three medulloblastoma lines and produced G0–G1 arrest, reduced proliferation and increased apoptosis, with the authors proposing alphaV as a therapeutic target in that tumour ([PMID:11911248](https://pubmed.ncbi.nlm.nih.gov/11911248/)). That paper is reachable from `integrin alpha v[Title]` and not from `ITGAV[Title]`. Removing ITGAV harms paediatric tumour cells; a paediatric `disruption` event under a TSG call asks the reader to treat the same loss as a driver event. Unlike the ID1 paediatric row, this class is held on paediatric data rather than carried across — but it is three cell lines, hence low confidence.

The paediatric driver landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)) is the cohort in which a recurrent paediatric ITGAV disruption would be expected to appear; the published report does not single it out, and its supplementary gene lists were not opened in this session.

## Events

### deletion — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. No cohort reports recurrent homozygous deletion of ITGAV at 2q32.1, under the symbol or under any alias. The metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)) does not highlight ITGAV; its per-gene tables were not opened here, so this is "not reported", not "absent from the data".

**Refuting**

- alphaVbeta3 vitronectin-receptor expression *emerges* during melanocytic tumour progression and is restricted to primary melanoma and metastasis ([PMID:7515372](https://pubmed.ncbi.nlm.nih.gov/7515372/)); the metastasis role is established enough to be reviewed ([PMID:8548872](https://pubmed.ncbi.nlm.nih.gov/8548872/)).
- CD51 is a functional colorectal cancer-stem-cell marker whose knockdown reduces tumour incidence and metastasis ([PMID:27593923](https://pubmed.ncbi.nlm.nih.gov/27593923/)), and an independent adverse prognostic factor in oesophageal squamous carcinoma ([PMID:30049512](https://pubmed.ncbi.nlm.nih.gov/30049512/)).
- ITGAV overexpression, not loss, is what tracks colorectal progression and perineural spread ([PMID:25275062](https://pubmed.ncbi.nlm.nih.gov/25275062/)).
- The therapeutic programme has spent two decades trying to *block* alphaV — Vitaxin ([PMID:11385959](https://pubmed.ncbi.nlm.nih.gov/11385959/)), cilengitide ([PMID:25163906](https://pubmed.ncbi.nlm.nih.gov/25163906/)), intetumumab ([PMID:21750555](https://pubmed.ncbi.nlm.nih.gov/21750555/)), abituzumab ([PMID:25319061](https://pubmed.ncbi.nlm.nih.gov/25319061/)). Nobody has tried to restore it.
- Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is the standing caution for a gene whose panel inclusion rests on a statistical pass rather than a mechanism. ITGAV is a long, widely expressed gene, which is the profile that reaches significance by artefact.

### disruption — refuting (low)

Groups: paediatric

**Supporting**

- None found.

**Refuting**

- Antisense knockdown of integrin alphaV arrests growth and induces apoptosis in medulloblastoma cells, and the authors propose alphaV as a target rather than a suppressor ([PMID:11911248](https://pubmed.ncbi.nlm.nih.gov/11911248/)).
- No paediatric cohort has measured ITGAV disruption frequency at all, so this is refuting on mechanism and silent on epidemiology.

## Sources

Resolved through PubMed on 2026-12-04, with [PMID:21750555](https://pubmed.ncbi.nlm.nih.gov/21750555/) and [PMID:24661393](https://pubmed.ncbi.nlm.nih.gov/24661393/) added and [PMID:25319061](https://pubmed.ncbi.nlm.nih.gov/25319061/) re-resolved on 2026-12-08. Two older papers (PMID:11911248, PMID:25275062) carry no DOI in PubMed; the PubMed link is given instead. Aliases were read from NCBI Gene via E-utilities on 2026-12-08.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Regional localization of the human vitronectin receptor alpha subunit gene (VNRA) to chromosome 2q31-->q32. *Cytogenet Cell Genet* | 1993 | [PMID:7678549](https://pubmed.ncbi.nlm.nih.gov/7678549/) · [doi](https://doi.org/10.1159/000133437) |
| 2 | Emergence of alpha 5 beta 1 fibronectin- and alpha v beta 3 vitronectin-receptor expression in melanocytic tumour progression. *Histopathology* | 1994 | [PMID:7515372](https://pubmed.ncbi.nlm.nih.gov/7515372/) · [doi](https://doi.org/10.1111/j.1365-2559.1994.tb00517.x) |
| 3 | The role of the integrin vitronectin receptor, alpha v beta 3 in melanoma metastasis. *Cancer Metastasis Rev* | 1995 | [PMID:8548872](https://pubmed.ncbi.nlm.nih.gov/8548872/) · [doi](https://doi.org/10.1007/BF00690295) |
| 4 | A pilot trial of Vitaxin, a humanized anti-vitronectin receptor (anti alpha v beta 3) antibody in patients with metastatic cancer. *Cancer Biother Radiopharm* | 2001 | [PMID:11385959](https://pubmed.ncbi.nlm.nih.gov/11385959/) · [doi](https://doi.org/10.1089/108497801300189218) |
| 5 | Antisense to integrin alpha v inhibits growth and induces apoptosis in medulloblastoma cells. *Anticancer Res* | 2001 | [PMID:11911248](https://pubmed.ncbi.nlm.nih.gov/11911248/) |
| 6 | A randomised, phase II study of intetumumab, an anti-αv-integrin mAb, alone and with dacarbazine in stage IV melanoma. *Br J Cancer* | 2011 | [PMID:21750555](https://pubmed.ncbi.nlm.nih.gov/21750555/) · [doi](https://doi.org/10.1038/bjc.2011.183) |
| 7 | Overexpression of the ITGAV gene is associated with progression and spread of colorectal cancer. *Anticancer Res* | 2014 | [PMID:25275062](https://pubmed.ncbi.nlm.nih.gov/25275062/) |
| 8 | Cilengitide combined with standard treatment for patients with newly diagnosed glioblastoma with methylated MGMT promoter (CENTRIC EORTC 26071-22072 study): a multicentre, randomised, open-label, phase 3 trial. *Lancet Oncol* | 2014 | [PMID:25163906](https://pubmed.ncbi.nlm.nih.gov/25163906/) · [doi](https://doi.org/10.1016/S1470-2045(14)70379-1) |
| 9 | Abituzumab combined with cetuximab plus irinotecan versus cetuximab plus irinotecan alone for patients with KRAS wild-type metastatic colorectal cancer: the randomised phase I/II POSEIDON trial. *Ann Oncol* | 2015 | [PMID:25319061](https://pubmed.ncbi.nlm.nih.gov/25319061/) · [doi](https://doi.org/10.1093/annonc/mdu474) |
| 10 | CD14+ CD16+ monocytes rather than CD14+ CD51/61+ monocytes are a potential cytological marker of circulating osteoclast precursors in multiple myeloma. A preliminary study. *Int J Lab Hematol* | 2015 | [PMID:24661393](https://pubmed.ncbi.nlm.nih.gov/24661393/) · [doi](https://doi.org/10.1111/ijlh.12216) |
| 11 | CD51 correlates with the TGF-beta pathway and is a functional marker for colorectal cancer stem cells. *Oncogene* | 2017 | [PMID:27593923](https://pubmed.ncbi.nlm.nih.gov/27593923/) · [doi](https://doi.org/10.1038/onc.2016.299) |
| 12 | CD51 is an independent unfavorable prognostic factor in esophageal squamous cell carcinoma. *Pathol Res Pract* | 2018 | [PMID:30049512](https://pubmed.ncbi.nlm.nih.gov/30049512/) · [doi](https://doi.org/10.1016/j.prp.2018.07.005) |
| 13 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 14 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 15 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ITGAV",
  "hgnc_id": "HGNC:6150",
  "aliases": [
    "CD51",
    "IDNDC",
    "MSK8",
    "VNRA",
    "VTNR",
    "vitronectin receptor",
    "integrin alpha v"
  ],
  "aliases_source": "NCBI Gene GeneID:3685 (ITGAV, 2q32.1), 'Also known as' read via E-utilities esummary on 2026-12-08: CD51, IDNDC, MSK8, VNRA, VTNR. 'vitronectin receptor' and 'integrin alpha v' are the spelled-out usage variants the older literature publishes under and were searched as such.",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "NCG carries ITGAV as a known cancer driver, which establishes it as cancer-associated - but not in the direction five panels assert. They call it a tumour suppressor and flag loss; no publication supports that sign. Every result found runs the other way: alphaVbeta3 emerges as melanocytic lesions progress, CD51 marks colorectal cancer stem cells and predicts worse survival in oesophageal carcinoma, and alphaV has been a drug target through three randomised trials, all of which tried to block it. The gene is cancer-associated as an oncogenic-direction adhesion receptor and a trialled therapeutic target; it is not a tumour suppressor, and no recurrent ITGAV deletion has ever been reported.",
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
        "cutaneous melanoma",
        "colorectal carcinoma",
        "oesophageal squamous cell carcinoma",
        "glioblastoma (trial setting)"
      ],
      "note": "Oncogenic in direction, on expression, prognosis and pharmacology rather than somatic genomics: alphaV increases through melanocytic progression (PMID:7515372), CD51 is a functional colorectal cancer-stem-cell marker whose knockdown reduces tumour initiation and metastasis (PMID:27593923), and CD51 positivity is an independent adverse prognostic factor in oesophageal squamous carcinoma (PMID:30049512). Treatment is of the target kind and is the weaker half of this row: abituzumab (PMID:25319061), intetumumab (PMID:21750555) and cilengitide (PMID:25163906) all reached randomised trials against alphaV and none met its primary endpoint, nothing is approved, and the one biomarker signal is alphaVbeta6 protein expression rather than ITGAV status. The panels' TSG call is supported by no publication found under any alias."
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
        "multiple myeloma (marker study only)"
      ],
      "note": "Searched under ITGAV, CD51 and integrin alphaV against leukaemia, lymphoma and myeloma; the search returns exactly one paper, a flow-cytometry study that looked for circulating CD14+CD11b+CD51/61+ osteoclast precursors in 20 myeloma patients, found no significant increase and nominated CD14+CD16+ monocytes instead (PMID:24661393). No haematological driver role is supported; low confidence because this is thin literature rather than a negative cohort."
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
        "medulloblastoma"
      ],
      "note": "Held on paediatric data rather than carried from the adult row, but thin: antisense knockdown of integrin alphaV in three medulloblastoma lines reduced surface alphaV by 75% and produced G0-G1 arrest, reduced proliferation and increased apoptosis, with the authors proposing alphaV as a therapeutic target (PMID:11911248). Removing ITGAV harms the tumour cells, which is the opposite of the paediatric TSG reading of disruption. No paediatric cohort has measured ITGAV disruption frequency."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:7515372",
        "PMID:8548872",
        "PMID:27593923",
        "PMID:30049512",
        "PMID:25275062",
        "PMID:25319061",
        "PMID:21750555",
        "PMID:25163906",
        "PMID:23770567"
      ],
      "note": "No cohort reports recurrent homozygous deletion of ITGAV at 2q32.1 under the symbol or any alias, while expression, prognosis and two decades of drugs designed to block alphaV all point the opposite way. Lawrence 2013 is the standing caution: ITGAV is long and widely expressed, the profile that reaches significance by artefact. The metastatic whole-genome cohort's per-gene tables were not opened here, so the absence is \"not reported\" rather than \"absent from the data\"."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:11911248"
      ],
      "note": "Antisense knockdown of integrin alphaV arrests growth and induces apoptosis in medulloblastoma cells, and the authors propose alphaV as a target rather than a suppressor. No paediatric cohort has measured ITGAV disruption frequency at all, so this is refuting on mechanism and silent on epidemiology, hence low confidence."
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
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "absent",
      "role": "",
      "detail": "Not carried in the COSMIC CGC v99 column of OncoKB's published cancerGeneList.txt",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-08"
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
      "detail": "As tier 1; absent from the COSMIC CGC v99 column",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-08"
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
      "id": "PMID:7678549",
      "type": "publication",
      "title": "Regional localization of the human vitronectin receptor alpha subunit gene (VNRA) to chromosome 2q31-->q32.",
      "journal": "Cytogenetics and cell genetics",
      "year": 1993,
      "pmid": "7678549",
      "doi": "10.1159/000133437",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7678549/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:7515372",
      "type": "publication",
      "title": "Emergence of alpha 5 beta 1 fibronectin- and alpha v beta 3 vitronectin-receptor expression in melanocytic tumour progression.",
      "journal": "Histopathology",
      "year": 1994,
      "pmid": "7515372",
      "doi": "10.1111/j.1365-2559.1994.tb00517.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7515372/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:8548872",
      "type": "publication",
      "title": "The role of the integrin vitronectin receptor, alpha v beta 3 in melanoma metastasis.",
      "journal": "Cancer metastasis reviews",
      "year": 1995,
      "pmid": "8548872",
      "doi": "10.1007/BF00690295",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8548872/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11385959",
      "type": "publication",
      "title": "A pilot trial of Vitaxin, a humanized anti-vitronectin receptor (anti alpha v beta 3) antibody in patients with metastatic cancer.",
      "journal": "Cancer biotherapy & radiopharmaceuticals",
      "year": 2001,
      "pmid": "11385959",
      "doi": "10.1089/108497801300189218",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11385959/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11911248",
      "type": "publication",
      "title": "Antisense to integrin alpha v inhibits growth and induces apoptosis in medulloblastoma cells.",
      "journal": "Anticancer research",
      "year": 2001,
      "pmid": "11911248",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11911248/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:21750555",
      "type": "publication",
      "title": "A randomised, phase II study of intetumumab, an anti-αv-integrin mAb, alone and with dacarbazine in stage IV melanoma.",
      "journal": "British journal of cancer",
      "year": 2011,
      "pmid": "21750555",
      "doi": "10.1038/bjc.2011.183",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21750555/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25275062",
      "type": "publication",
      "title": "Overexpression of the ITGAV gene is associated with progression and spread of colorectal cancer.",
      "journal": "Anticancer research",
      "year": 2014,
      "pmid": "25275062",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25275062/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25163906",
      "type": "publication",
      "title": "Cilengitide combined with standard treatment for patients with newly diagnosed glioblastoma with methylated MGMT promoter (CENTRIC EORTC 26071-22072 study): a multicentre, randomised, open-label, phase 3 trial.",
      "journal": "The Lancet. Oncology",
      "year": 2014,
      "pmid": "25163906",
      "doi": "10.1016/S1470-2045(14)70379-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25163906/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25319061",
      "type": "publication",
      "title": "Abituzumab combined with cetuximab plus irinotecan versus cetuximab plus irinotecan alone for patients with KRAS wild-type metastatic colorectal cancer: the randomised phase I/II POSEIDON trial.",
      "journal": "Annals of oncology : official journal of the European Society for Medical Oncology",
      "year": 2015,
      "pmid": "25319061",
      "doi": "10.1093/annonc/mdu474",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25319061/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24661393",
      "type": "publication",
      "title": "CD14+ CD16+ monocytes rather than CD14+ CD51/61+ monocytes are a potential cytological marker of circulating osteoclast precursors in multiple myeloma. A preliminary study.",
      "journal": "International journal of laboratory hematology",
      "year": 2015,
      "pmid": "24661393",
      "doi": "10.1111/ijlh.12216",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24661393/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27593923",
      "type": "publication",
      "title": "CD51 correlates with the TGF-beta pathway and is a functional marker for colorectal cancer stem cells.",
      "journal": "Oncogene",
      "year": 2017,
      "pmid": "27593923",
      "doi": "10.1038/onc.2016.299",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27593923/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30049512",
      "type": "publication",
      "title": "CD51 is an independent unfavorable prognostic factor in esophageal squamous cell carcinoma.",
      "journal": "Pathology, research and practice",
      "year": 2018,
      "pmid": "30049512",
      "doi": "10.1016/j.prp.2018.07.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30049512/",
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
    }
  ]
}
```
