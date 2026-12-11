# SERPINB3 — evidence as a cancer driver

SERPINB3 is a clade-B ("ov-serpin") cysteine-protease inhibitor on 18q21.3,
published for thirty years under the name **SCCA1** / squamous cell carcinoma
antigen 1. Almost everything the field knows about it concerns the *protein*:
it is a long-standing serum tumour marker in cervical and other squamous
carcinomas, and over-expression in cell and mouse models is transforming. The
curated calls here, by contrast, claim it as a reportable *genomic*
driver — recurrent missense and high expression in adult solid tumours,
amplification and deletion in paediatric tumours. The literature supports the
mode of action (`onco`) but not the genomic events: I found no driver-discovery
cohort that calls SERPINB3 significantly mutated, and the recurrent missense
reported in adult solid tumours traces to a single anti-CTLA4 response study where the
mutations matter as neoantigens, not as drivers. **The single most important
caveat: SCCA is a protein biomarker with no established reportable genomic
driver event.**

**Verdict:** `emerging` · **Reviewed:** 2026-12-04

## Aliases searched

Aliases were read from NCBI Gene GeneID:6317 via E-utilities `esummary`
(`otheraliases`) on 2026-12-04: `HsT1196, SCC, SCCA-1, SCCA1, SCCA-PD, SSCA1,
T4-A`.

| Query | Result |
| --- | --- |
| `SERPINB3[Title] AND cancer[Title]` | 14 hits; expression/biomarker work, no driver cohort. |
| `SERPINB3[Title] AND (mutation OR driver OR oncogene OR amplification)[Title]` | **0 hits — checked, empty.** No title-level mutation or driver paper exists. |
| `SCCA1[Title]` | 31 hits; protein biochemistry, serum assays, inflammation. Nothing genomic. |
| `squamous cell carcinoma antigen[Title] AND serum[Title]` | 134 hits — the bulk of the literature, all protein/serum. |
| `SERPINB3[Title] AND hepatocellular[Title]` | 8 hits; the Padua over-expression series. |
| `SerpinB3[Title] AND (transgenic OR epithelial-mesenchymal OR invasiveness OR proliferation)[Title]` | 6 hits; the functional case. |
| `SERPINB3 AND somatic mutation` (bare symbol, no `[Title]`) | 3 hits, and this is the step that found PMID:27668655 and PMID:32087727 — neither uses "SERPINB3" in a way the title search reaches in a driver context. |
| `SERPINB3 AND driver gene` (bare) | 3 hits, none about cancer driver status; the top hit is a hidradenitis suppurativa transcriptome (PMID:31838778). |
| `SERPINB3 AND (pediatric OR paediatric OR childhood)` (bare) | 43 hits, **none** about SERPINB3 in a paediatric tumour — checked, empty. |
| `SERPINB3 AND (amplification OR copy number) AND tumor` (bare) | 12 hits; the only copy-number finding is *deletion* of the paralogue SERPINB4 (PMID:33831431). |
| `SCC`, `SCCA-PD`, `SSCA1`, `T4-A`, `HsT1196` | Not searched separately: `SCC` is uselessly generic (it matches "squamous cell carcinoma" in tens of thousands of titles) and the other four returned nothing distinct from the SCCA1 search. |

One alias caution worth recording: **NCBI lists `SCCA1` as an alias of
SERPINB4 as well as of SERPINB3**, and PubMed maps both symbols onto a single
supplementary concept, "squamous cell carcinoma related antigen". A bare-symbol
search therefore cannot tell the two paralogues apart; every result below was
checked against the paper's own text for which gene it concerns.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 14 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | — | Gene Type: INSUFFICIENT_EVIDENCE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — ONCO, moderate confidence

The mode-of-action call is right. Three independent groups show that raising
SERPINB3 is transforming rather than merely correlated with disease: expression
in mammary epithelial cells drives oncogenic transformation and EMT through a
sustained unfolded-protein response, NF-κB and autocrine IL6, and silencing it
in breast cancer lines halts proliferation
([PMID:25213322](https://pubmed.ncbi.nlm.nih.gov/25213322/)); transfection into
HepG2 produces loss of E-cadherin, vimentin gain, scattering, invasion and soft
agar colony formation, independently of its anti-protease activity
([PMID:20527027](https://pubmed.ncbi.nlm.nih.gov/20527027/)); and in pancreatic
cancer SERPINB3 inhibits calpain, stabilises MYC, and both induces the
basal-like/squamous subtype and seeds lung metastases in xenografts
([PMID:37980563](https://pubmed.ncbi.nlm.nih.gov/37980563/)).

What is missing is the step from "oncogenic when over-expressed" to "carries a
reportable somatic driver event". None of these papers reports a recurrent
somatic alteration; all of them manipulate expression.

### Haematological — not reviewed

No panel in this repository lists SERPINB3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SERPINB3 has no haematological role.

### Paediatric — ONCO, low confidence (effectively untested)

No paediatric study of SERPINB3 exists that I could find. The class here is
inherited from adult functional work. Both paediatric landmark cohorts
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/),
[PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)) emphasise how little
the paediatric driver set overlaps the adult one, which is exactly the situation
where carrying a call across is unsafe.

## Events

### missense — mixed (moderate)

Groups: adult_solid

**Supporting**

- Somatic SERPINB3 (and SERPINB4) mutations are recurrent in melanoma and are associated with survival after anti-CTLA4 therapy in two independent cohorts totalling 174 patients. ([PMID:27668655](https://pubmed.ncbi.nlm.nih.gov/27668655/))
- SERPINB3:E250K is recurrent enough in TCGA melanoma to be used as a worked example of a putative neoantigen, alongside RAC1:P29S. ([PMID:32087727](https://pubmed.ncbi.nlm.nih.gov/32087727/))

**Refuting**

- Both observations are about *immunogenicity*, not about driving the tumour. Riaz et al. frame the finding mechanistically as serpins being ovalbumin homologues and therefore good antigens — the opposite of a growth-advantage argument. ([PMID:27668655](https://pubmed.ncbi.nlm.nih.gov/27668655/))
- The recurrence has never been tested against a background mutation model. This is precisely the failure mode MutSigCV was built for, and melanoma's UV-driven hypermutation makes an uncorrected recurrence count especially weak evidence. ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/))
- SERPINB3 does not appear among the 299 driver genes catalogued across 9,423 TCGA exomes by 26 algorithms. ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/))

What divides the two sides is the question being asked: *is it mutated
recurrently and does that predict something clinically?* — yes; *does the
mutation drive the cancer?* — no published evidence either way.

### expression — mixed (moderate)

Groups: adult_solid

**Supporting**

- Over-expression is transforming and pro-invasive in independent systems. ([PMID:25213322](https://pubmed.ncbi.nlm.nih.gov/25213322/), [PMID:20527027](https://pubmed.ncbi.nlm.nih.gov/20527027/))
- SERPINB3 is consistently up-regulated in basal-like/squamous PDAC, correlates with reduced survival, and acts through MYC. ([PMID:37980563](https://pubmed.ncbi.nlm.nih.gov/37980563/))
- High SCC-Ag is associated with poor prognosis in cervical cancer across 17 studies (HR 2.22, 95% CI 1.38–3.57). ([PMID:31275450](https://pubmed.ncbi.nlm.nih.gov/31275450/))

**Refuting**

- SERPINB3/SCCA1 is physiologically expressed in normal squamous epithelium and is strongly induced by IL-4, IL-13, IL-17 and IL-22; it is high in asthma, psoriasis and atopic dermatitis, none of them neoplastic. ([PMID:29642409](https://pubmed.ncbi.nlm.nih.gov/29642409/))
- It is among the sixteen genes that characterise hidradenitis suppurativa lesional skin — a benign inflammatory disease. ([PMID:31838778](https://pubmed.ncbi.nlm.nih.gov/31838778/))
- Hypoxia induces SERPINB3 transcription through HIF-2α in liver cancer cells, so the level read out in a tumour sample partly reports oxygen tension and stromal content rather than a cell-intrinsic lesion. ([PMID:25544768](https://pubmed.ncbi.nlm.nih.gov/25544768/))

High SERPINB3 expression is a genuine prognostic and biological signal. Whether
it should be *reported as a driver event* is the open question: it has no
established threshold, no accompanying genomic lesion, and strong non-neoplastic
causes.

### amplification — untested (low)

Groups: paediatric

**Supporting** — none.

**Refuting** — none.

Searched: `SERPINB3 AND (amplification OR copy number) AND tumor`,
`SERPINB3 AND (pediatric OR paediatric OR childhood)`, `SCCA1[Title]`,
`SERPINB3[Title] AND cancer[Title]`. No report of SERPINB3 amplification in any
tumour, paediatric or adult. This is "checked, empty", not "not looked at".

### deletion — untested (low)

Groups: paediatric

**Supporting** — none.

**Refuting** — none.

The one copy-number result anywhere in this serpin cluster runs the other way
and concerns the paralogue: SERPINB4 was deleted in 6/6 adult MPNST-like
melanomas ([PMID:33831431](https://pubmed.ncbi.nlm.nih.gov/33831431/)). That is
a six-patient series in an adult rare entity, and it is about SERPINB4, so it
neither supports nor refutes a paediatric SERPINB3 deletion flag.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Recurrent SERPINB3 and SERPINB4 mutations in patients who respond to anti-CTLA4 immunotherapy. *Nat Genet* | 2016 | [PMID:27668655](https://pubmed.ncbi.nlm.nih.gov/27668655/) · [doi](https://doi.org/10.1038/ng.3677) |
| 2 | neoANT-HILL: an integrated tool for identification of potential neoantigens. *BMC Med Genomics* | 2020 | [PMID:32087727](https://pubmed.ncbi.nlm.nih.gov/32087727/) · [doi](https://doi.org/10.1186/s12920-020-0694-1) |
| 3 | SCCA1/SERPINB3 promotes oncogenesis and epithelial-mesenchymal transition via the unfolded protein response and IL6 signaling. *Cancer Res* | 2014 | [PMID:25213322](https://pubmed.ncbi.nlm.nih.gov/25213322/) · [doi](https://doi.org/10.1158/0008-5472.CAN-14-0798) |
| 4 | SERPINB3 induces epithelial-mesenchymal transition. *J Pathol* | 2010 | [PMID:20527027](https://pubmed.ncbi.nlm.nih.gov/20527027/) · [doi](https://doi.org/10.1002/path.2708) |
| 5 | SERPINB3-MYC axis induces the basal-like/squamous subtype and enhances disease progression in pancreatic cancer. *Cell Rep* | 2023 | [PMID:37980563](https://pubmed.ncbi.nlm.nih.gov/37980563/) · [doi](https://doi.org/10.1016/j.celrep.2023.113434) |
| 6 | Hypoxia up-regulates SERPINB3 through HIF-2α in human liver cancer cells. *Oncotarget* | 2015 | [PMID:25544768](https://pubmed.ncbi.nlm.nih.gov/25544768/) · [doi](https://doi.org/10.18632/oncotarget.2943) |
| 7 | Prognostic Role of Squamous Cell Carcinoma Antigen in Cervical Cancer: A Meta-analysis. *Dis Markers* | 2019 | [PMID:31275450](https://pubmed.ncbi.nlm.nih.gov/31275450/) · [doi](https://doi.org/10.1155/2019/6710352) |
| 8 | Squamous Cell Carcinoma Antigen 2 (SCCA2, SERPINB4): An Emerging Biomarker for Skin Inflammatory Diseases. *Int J Mol Sci* | 2018 | [PMID:29642409](https://pubmed.ncbi.nlm.nih.gov/29642409/) · [doi](https://doi.org/10.3390/ijms19041102) |
| 9 | Alterations in innate immunity and epithelial cell differentiation are the molecular pillars of hidradenitis suppurativa. *J Eur Acad Dermatol Venereol* | 2020 | [PMID:31838778](https://pubmed.ncbi.nlm.nih.gov/31838778/) · [doi](https://doi.org/10.1111/jdv.16147) |
| 10 | Genomic Landscape of Malignant Peripheral Nerve Sheath Tumor-Like Melanoma. *J Invest Dermatol* | 2021 | [PMID:33831431](https://pubmed.ncbi.nlm.nih.gov/33831431/) · [doi](https://doi.org/10.1016/j.jid.2021.03.016) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 12 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 13 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 14 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SERPINB3",
  "hgnc_id": "",
  "aliases": [
    "SCCA1",
    "SCCA-1",
    "SCC",
    "SCCA-PD",
    "SSCA1",
    "T4-A",
    "HsT1196",
    "squamous cell carcinoma antigen 1"
  ],
  "aliases_source": "NCBI Gene GeneID:6317, E-utilities esummary otheraliases, read 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "SERPINB3 (SCCA1) is a credible oncoprotein when over-expressed — independent groups show transformation, EMT and MYC stabilisation — but it is not an established genomic driver: no driver-discovery cohort I could find calls it significantly mutated, and the recurrent missense that the adult panels report traces to a single immunotherapy-response study, not to a driver claim.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "hepatocellular carcinoma",
        "pancreatic ductal adenocarcinoma (basal-like/squamous)",
        "cervical and other squamous carcinomas",
        "breast"
      ],
      "note": "Oncogenic behaviour is reproducible in over-expression models (PMID:25213322, PMID:20527027, PMID:37980563), so onco is the right mode of action — but it is an expression-level call, not a mutational one."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SERPINB3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SERPINB3 has no haematological role."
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
      "note": "No paediatric study of SERPINB3 was found at all; the onco class is carried over from adult functional work and should be read as untested here."
    }
  ],
  "events": [
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:27668655",
        "PMID:32087727"
      ],
      "refuting": [
        "PMID:23770567",
        "PMID:29625053"
      ],
      "note": "Recurrent SERPINB3 missense is real in melanoma and is associated with survival after anti-CTLA4 (PMID:27668655), with SERPINB3:E250K recurrent enough to be used as a worked neoantigen example (PMID:32087727) — but that is an immunogenicity/response biomarker, not evidence the mutation drives the tumour, and the recurrence has never been put through a background-mutation model (PMID:23770567); SERPINB3 is not among the drivers catalogued in PMID:29625053."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:25213322",
        "PMID:20527027",
        "PMID:37980563",
        "PMID:31275450"
      ],
      "refuting": [
        "PMID:29642409",
        "PMID:31838778",
        "PMID:25544768"
      ],
      "note": "Over-expression transforms mammary epithelium and drives EMT (PMID:25213322, PMID:20527027) and the basal-like/squamous PDAC phenotype via calpain inhibition and MYC stabilisation (PMID:37980563), and serum SCC-Ag tracks prognosis (PMID:31275450); against that, SERPINB3 is induced by type-2/type-17 cytokines and is high in non-neoplastic inflammatory skin disease (PMID:29642409, PMID:31838778) and by hypoxia via HIF-2alpha (PMID:25544768), so high expression is partly a microenvironment readout rather than a tumour-cell-autonomous driver event."
    },
    {
      "event": "amplification",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No published report of SERPINB3 amplification in any paediatric tumour was found; searches under SERPINB3, SCCA1 and squamous cell carcinoma antigen returned nothing paediatric and nothing about focal amplification of the 18q21 serpin cluster."
    },
    {
      "event": "deletion",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Nothing published on SERPINB3 deletion in paediatric cancer. The only recurrent deletion reported anywhere in this cluster is of the paralogue SERPINB4 in six adult MPNST-like melanomas (PMID:33831431), which does not transfer."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 14 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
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
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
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
      "status": "listed",
      "role": "",
      "detail": "Gene Type: INSUFFICIENT_EVIDENCE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:27668655",
      "type": "publication",
      "title": "Recurrent SERPINB3 and SERPINB4 mutations in patients who respond to anti-CTLA4 immunotherapy.",
      "journal": "Nature genetics",
      "year": 2016,
      "pmid": "27668655",
      "doi": "10.1038/ng.3677",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27668655/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32087727",
      "type": "publication",
      "title": "neoANT-HILL: an integrated tool for identification of potential neoantigens.",
      "journal": "BMC medical genomics",
      "year": 2020,
      "pmid": "32087727",
      "doi": "10.1186/s12920-020-0694-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32087727/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25213322",
      "type": "publication",
      "title": "SCCA1/SERPINB3 promotes oncogenesis and epithelial-mesenchymal transition via the unfolded protein response and IL6 signaling.",
      "journal": "Cancer research",
      "year": 2014,
      "pmid": "25213322",
      "doi": "10.1158/0008-5472.CAN-14-0798",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25213322/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:20527027",
      "type": "publication",
      "title": "SERPINB3 induces epithelial-mesenchymal transition.",
      "journal": "The Journal of pathology",
      "year": 2010,
      "pmid": "20527027",
      "doi": "10.1002/path.2708",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20527027/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37980563",
      "type": "publication",
      "title": "SERPINB3-MYC axis induces the basal-like/squamous subtype and enhances disease progression in pancreatic cancer.",
      "journal": "Cell reports",
      "year": 2023,
      "pmid": "37980563",
      "doi": "10.1016/j.celrep.2023.113434",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37980563/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25544768",
      "type": "publication",
      "title": "Hypoxia up-regulates SERPINB3 through HIF-2alpha in human liver cancer cells.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "25544768",
      "doi": "10.18632/oncotarget.2943",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25544768/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31275450",
      "type": "publication",
      "title": "Prognostic Role of Squamous Cell Carcinoma Antigen in Cervical Cancer: A Meta-analysis.",
      "journal": "Disease markers",
      "year": 2019,
      "pmid": "31275450",
      "doi": "10.1155/2019/6710352",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31275450/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29642409",
      "type": "publication",
      "title": "Squamous Cell Carcinoma Antigen 2 (SCCA2, SERPINB4): An Emerging Biomarker for Skin Inflammatory Diseases.",
      "journal": "International journal of molecular sciences",
      "year": 2018,
      "pmid": "29642409",
      "doi": "10.3390/ijms19041102",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29642409/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31838778",
      "type": "publication",
      "title": "Alterations in innate immunity and epithelial cell differentiation are the molecular pillars of hidradenitis suppurativa.",
      "journal": "Journal of the European Academy of Dermatology and Venereology : JEADV",
      "year": 2020,
      "pmid": "31838778",
      "doi": "10.1111/jdv.16147",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31838778/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33831431",
      "type": "publication",
      "title": "Genomic Landscape of Malignant Peripheral Nerve Sheath Tumor-Like Melanoma.",
      "journal": "The Journal of investigative dermatology",
      "year": 2021,
      "pmid": "33831431",
      "doi": "10.1016/j.jid.2021.03.016",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33831431/",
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
      "id": "PMID:29625053",
      "type": "publication",
      "title": "Comprehensive Characterization of Cancer Driver Genes and Mutations.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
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
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
