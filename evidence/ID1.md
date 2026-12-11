# ID1 — evidence as a cancer driver

ID1 encodes Inhibitor of DNA binding/differentiation 1, a dominant-negative helix-loop-helix protein that sequesters basic HLH transcription factors and keeps cells from differentiating. It is called an oncogene in both adult solid tumours and paediatric cancers; `amplification` is reported throughout, and the latest adult solid revision adds `expression`. These are two very different claims and they fare very differently. **No publication describing ID1 genomic amplification in any cancer was found** — re-run in this session, `ID1[Title] AND (amplification[Title] OR copy number[Title] OR 20q11[Title])` returns zero records. The expression claim has a large literature, but the most careful study of it found that in usual breast and prostate carcinomas the Id1 protein sits in the **endothelium**, not in the tumour cells, and the landmark genetic experiment knocked Id1 out of the *host* rather than the tumour. ID1 is good angiogenesis biology and a plausible drug-target concept. It is not, on anything found here, a reportable genomic event.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

### What this re-review changed

The verdict is unchanged. Two things in the file are not. The paediatric row previously recorded `onco` carried across from the adult work; the only paediatric-context study found runs the other way, so the group is now recorded as reviewed with **no driver class supported** rather than inheriting a call it has no evidence for. And the corroborating-resource check is new: it finds OncoKB annotating ID1 as an oncogene while **no clinical panel and no Cancer Gene Census tier carries the gene at all**, which is the pattern of a catalogue entry built on expression biology rather than on reportable somatic events.

The treatment rule was tested and does not apply. ID1 has no approved or trialled agent — a publication-type-restricted search in the previous session returned no interventional study targeting ID1 in any disease, and the Id1 inhibitor used in t(8;21) mice is preclinical ([PMID:26084673](https://pubmed.ncbi.nlm.nih.gov/26084673/)). ID1 expression is prognostic, not predictive. So `treatment` is not an evidenced class here and the verdict is not reached through it.

## Aliases searched

| Name searched | Source | What it returned |
| --- | --- | --- |
| `ID1` | HGNC symbol; NCBI GeneID:3397, 20q11.21 | The main literature: angiogenesis, differentiation block, expression series, the AML and myeloma work below. |
| `bHLHb24` | NCBI "Also known as" | No independent title hits; PubMed maps it to the supplementary concept *id1 protein, human*, which is what was swept instead. |
| `ID` | NCBI "Also known as" | Unusable as a literal query string and **not searched as one**; the supplementary-concept sweep stands in for it. |
| `Id1`, `Id-1`, `inhibitor of DNA binding 1`, `inhibitor of differentiation 1` | usage variants seen in PubMed titles | The pre-symbol literature, including the 1999 Nature host-vasculature paper and the prostate and mammary IHC series. |
| `ID3`, `ID2` | paralogues, **deliberately excluded** | Searched only to identify what to leave out. The Burkitt lymphoma ID3 literature and the Hodgkin/ALCL ID2 literature are about different genes and none of it is carried across. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 11 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — ONCO in the sense of a pro-tumour expressed protein, low confidence as a tumour-cell genomic driver

The foundational genetic experiment is also the one that shows where the biology lives. Targeted disruption of Id1 and Id3 in mice produced vascular malformations in the forebrain and absent branching and sprouting of blood vessels into the neuroectoderm; three different tumours then failed to grow or metastasise in Id1+/− Id3−/− **hosts**, with any growth that did occur poorly vascularised and extensively necrotic ([PMID:10537105](https://pubmed.ncbi.nlm.nih.gov/10537105/)). The authors' own conclusion was that the Id genes are attractive targets for anti-angiogenic drug design — a statement about host endothelium, not about a driver gene in tumour cells.

Tumour-cell-intrinsic work exists and points the same direction. Co-suppression of Id1 and Id3 in small cell lung cancer cells reduced proliferation, invasiveness and anchorage-independent growth, shrank xenografts, and did so through decreased angiogenesis and increased apoptosis ([PMID:25061504](https://pubmed.ncbi.nlm.nih.gov/25061504/)). In prostate biopsies Id-1 and Id-2 were reported up-regulated during progression, and constitutive Id-1 made LNCaP cells more proliferative and invasive ([PMID:15041724](https://pubmed.ncbi.nlm.nih.gov/15041724/)). A review of the field records Id-1 protein as overexpressed in over 20 types of cancer and as activating multiple pathways involved in tumour progression ([PMID:17177845](https://pubmed.ncbi.nlm.nih.gov/17177845/)).

And then the correction. Using a newly developed monospecific rabbit monoclonal anti-Id1 antibody, Id1 protein in usual types of human mammary carcinoma was found **exclusively in the endothelium**; nuclear tumour-cell Id1 appeared in 10 of 45 poorly differentiated metaplastic carcinomas, and in only 1 of 30 prostate cancer samples, where almost all cases nonetheless showed high endothelial Id1 ([PMID:17108123](https://pubmed.ncbi.nlm.nih.gov/17108123/)). Bladder transitional cell tumours did show tumour-cell Id1 in the majority. The authors concluded that the expression and role of Id1 protein in human cancer cells is controversial and that refinement of expression patterns by tumour type is necessary.

That paper is in direct conflict with the prostate IHC result above, in the same tissue with the same class of assay, and it is the one that validated its reagent. For a panel, the consequence is concrete: **a bulk `expression` call for ID1 cannot distinguish tumour cells from tumour vasculature**, and in the two commonest tumour types examined with a validated antibody, the signal was mostly vasculature.

The class recorded is `onco` at `low` confidence: pro-tumour in direction, but largely a property of the stroma and not demonstrated as a tumour-cell genomic driver.

### Haematological — ONCO as an expressed effector, low confidence, and no genomic lesion anywhere behind it

No panel in this repository lists ID1 in the haematological group, so nothing here was under review as a panel claim. The question asked was the wider one the repository poses — is ID1 cancer-associated in leukaemia, lymphoma, myeloma, MDS or MPN — and the answer is yes, but not in any form a genomic event panel would capture.

**ID3 evidence was excluded on purpose, and none of it was carried across.** The famous haematological "ID" result belongs to ID3, not ID1: recurrent somatic ID3 mutation is an established feature of Burkitt lymphoma ([PMID:23143595](https://pubmed.ncbi.nlm.nih.gov/23143595/)). ID1, ID2, ID3 and ID4 are a paralogous helix-loop-helix family with near-identical names and heavy cross-citation, so a loosely-specified query returns ID3 Burkitt papers for an ID1 question; the same trap exists for ID2 in Hodgkin and anaplastic large cell lymphoma, and that literature was excluded too. No ID3 cohort frequency appears anywhere in this section.

**The causal evidence is real and it is mouse genetics, not patient genomics.** Reconstituting mice with haematopoietic cells overexpressing Id1 produced a myeloproliferative disease in vivo and immortalised myeloid progenitors in vitro, and knocking Id1 down inhibited growth of human AML cell lines ([PMID:18542061](https://pubmed.ncbi.nlm.nih.gov/18542061/)). In the other direction, germline loss of Id1 abrogated AKT1 activation and blocked t(8;21) leukaemia initiation and progression in vivo, and an Id1 inhibitor prolonged survival of t(8;21) leukaemic mice while largely sparing normal stem/progenitor cells ([PMID:26084673](https://pubmed.ncbi.nlm.nih.gov/26084673/)). The dependency is not uniform: in MLL-AF9 AML, Id1 loss prolonged survival when the leukaemia arose from fetal liver cells but *accelerated* it when it arose from bone marrow ([PMID:26944543](https://pubmed.ncbi.nlm.nih.gov/26944543/)).

**Most of the rest is ID1 as somebody else's effector, and that is a weaker claim.** A comparative screen across BCR-ABL, TEL-ABL, TEL-PDGFβR and FLT3-ITD transformed cells identified Id1 as a *common downstream target* of all four kinases ([PMID:18559972](https://pubmed.ncbi.nlm.nih.gov/18559972/)). In t(4;14) myeloma, ID-1 is up-regulated as a target gene of MMSET/NSD2 ([PMID:16115125](https://pubmed.ncbi.nlm.nih.gov/16115125/)). In cytogenetically normal AML, ID1 expression is set by CEBPA ([PMID:22568493](https://pubmed.ncbi.nlm.nih.gov/22568493/)). In every one of these the lesion is the fusion, the ITD or the CEBPA mutation; ID1 expression moves because of it.

**The prognostic claim exists and has been directly undercut.** High Id1 expression independently predicted shorter disease-free and overall survival in 237 AML patients ([PMID:19643984](https://pubmed.ncbi.nlm.nih.gov/19643984/)). Three years later, in 269 cytogenetically normal AML patients, ID1-high was an independent negative factor — until CEBPA mutation status was added, at which point the prognostic impact disappeared, and in CEBPA-wildtype patients ID1 expression had no impact at all ([PMID:22568493](https://pubmed.ncbi.nlm.nih.gov/22568493/)). The one adult B-ALL cohort result names ID1 in a composite `ID1/ID3/IGJ` signature ([PMID:28245840](https://pubmed.ncbi.nlm.nih.gov/28245840/)), which by construction cannot separate ID1 from ID3.

**There is no ID1 genomic lesion to report in blood, and two findings point away from a simple oncogene reading.** The only dedicated ID1 mutation screen in a haematological malignancy sequenced 263 AML patients, found five variants, assessed them only in silico, and concluded that ID1 mutations are not commonly observed in AML ([PMID:25766257](https://pubmed.ncbi.nlm.nih.gov/25766257/)). ID1's most recent AML function was located *outside* the leukaemic cell, in bone marrow mesenchymal stromal cells ([PMID:37319434](https://pubmed.ncbi.nlm.nih.gov/37319434/)) — the blood equivalent of the endothelial result above. And in low-risk myelodysplasia, *ectopic* ID1 expression improved granulocyte/macrophage colony formation in patient CD34+ cells, with the authors proposing ID1 as something to restore rather than block ([PMID:19644139](https://pubmed.ncbi.nlm.nih.gov/19644139/)).

### Paediatric — reviewed, and no driver class supported

The previous review recorded `onco` here and said in its own note that the class was carried from adult work. That is the one thing the group rows exist to stop, so it has been taken out. No paediatric cohort nominating ID1 as a driver was found. The one study found in a paediatric tumour context runs against the panel's direction: in SK-N-MC neuroblastoma cells, FGF-2 induced Id-1 through ERK1/2 and EGR-1, and inhibiting Id-1 expression caused G2/M accumulation and **delayed** cell death — Id-1 induction accompanied and contributed to apoptosis rather than preventing it ([PMID:21506108](https://pubmed.ncbi.nlm.nih.gov/21506108/)). One cell line is not a TSG call, and it is certainly not support for the paediatric ONCO call, so the group is recorded as reviewed with class `none` at low confidence.

## Events

### amplification — untested (high)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. Nothing at all.

This is the flag every panel sets, and it is the one with no literature behind it. `ID1[Title] AND (amplification[Title] OR copy number[Title] OR 20q11[Title])` returns zero records, re-run on 2026-12-08. Confidence is recorded as `high` because the search was unambiguous: this is a well-studied gene with a large literature, and the absence of any amplification report is informative rather than a gap in coverage.

A plausible origin for the flag is worth stating: ID1 sits on chromosome 20q, a region of recurrent arm-level gain in several epithelial cancers. An amplification call driven by broad 20q gain would name ID1 without ID1 being the target. No publication was found either asserting or testing that.

### expression — mixed (moderate)

Groups: adult_solid

**Supporting**

- Id1/Id3 double-knockout hosts fail to vascularise three different transplanted tumours, which fail to grow or metastasise — ([PMID:10537105](https://pubmed.ncbi.nlm.nih.gov/10537105/))
- Co-suppression of Id1 and Id3 in small cell lung cancer cells reduced proliferation, invasiveness, anchorage-independent growth and xenograft size via angiogenesis and apoptosis — ([PMID:25061504](https://pubmed.ncbi.nlm.nih.gov/25061504/))
- Id-1 and Id-2 up-regulated during prostate cancer progression in 67 biopsies; constitutive Id-1 converted LNCaP cells to a more proliferative, invasive phenotype — ([PMID:15041724](https://pubmed.ncbi.nlm.nih.gov/15041724/))
- Id-1 protein reported overexpressed in over 20 types of cancer and linked to invasion, angiogenesis, androgen independence and chemoresistance — ([PMID:17177845](https://pubmed.ncbi.nlm.nih.gov/17177845/))

**Refuting**

- With a validated monospecific anti-Id1 monoclonal, Id1 protein in usual mammary carcinoma was exclusively endothelial, and tumour-cell Id1 was present in only 1 of 30 prostate cancers — directly contradicting the prostate IHC result above and showing that a bulk Id1 expression signal largely reports tumour vasculature — ([PMID:17108123](https://pubmed.ncbi.nlm.nih.gov/17108123/))
- In neuroblastoma cells, Id-1 induction accompanied FGF-2-driven apoptosis and knocking Id-1 down delayed cell death — the opposite of an oncogenic expression dependency — ([PMID:21506108](https://pubmed.ncbi.nlm.nih.gov/21506108/))

`mixed`, and the division is not subtle: the supporting work measures *whether tumours need Id1 somewhere in the tissue*, and the answer is often yes; the refuting work measures *which cells actually carry the protein*, and the answer is often the endothelium. A per-sample expression flag answers neither question, because it reports a bulk value for a mixed cell population.

## Evidence against

Searched deliberately, and for once a reagent-validation paper is the most important refuting document rather than a cohort reanalysis ([PMID:17108123](https://pubmed.ncbi.nlm.nih.gov/17108123/)). Searches pairing ID1 with `passenger`, `artefact` or `reappraisal` returned nothing; `Reassessment[Title] AND Id1[Title] AND antibody[Title]` found the paper that matters.

The recurrence-artefact argument of [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) is not directly applicable, because the panel claims here are copy-number and expression rather than point-mutation recurrence, and because there is no recurrence claim in print to test. The analogous concern for a copy-number flag — that a broad arm-level event names every gene under it — is stated above and was not found tested for ID1 in any publication.

## Sources

Rows 1-7 were resolved through PubMed on 2026-12-03; rows 8-19 on 2026-12-07; the absence searches were re-run on 2026-12-08. Titles, journals, years and DOIs are as the API returned them. Aliases were read from NCBI Gene via E-utilities on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Id1 and Id3 are required for neurogenesis, angiogenesis and vascularization of tumour xenografts. *Nature* | 1999 | [PMID:10537105](https://pubmed.ncbi.nlm.nih.gov/10537105/) · [doi](https://doi.org/10.1038/44334) |
| 2 | Reassessment of id1 protein expression in human mammary, prostate, and bladder cancers using a monospecific rabbit monoclonal anti-id1 antibody. *Cancer research* | 2006 | [PMID:17108123](https://pubmed.ncbi.nlm.nih.gov/17108123/) · [doi](https://doi.org/10.1158/0008-5472.CAN-06-2643) |
| 3 | The multiple roles of Id-1 in cancer progression. *Differentiation; research in biological diversity* | 2006 | [PMID:17177845](https://pubmed.ncbi.nlm.nih.gov/17177845/) · [doi](https://doi.org/10.1111/j.1432-0436.2006.00083.x) |
| 4 | Id-1 and Id-2 proteins as molecular markers for human prostate cancer progression. *Clinical cancer research* | 2004 | [PMID:15041724](https://pubmed.ncbi.nlm.nih.gov/15041724/) · [doi](https://doi.org/10.1158/1078-0432.ccr-03-0933) |
| 5 | Increased expression of Id1 and Id3 promotes tumorigenicity by enhancing angiogenesis and suppressing apoptosis in small cell lung cancer. *Genes & cancer* | 2014 | [PMID:25061504](https://pubmed.ncbi.nlm.nih.gov/25061504/) · [doi](https://doi.org/10.18632/genesandcancer.20) |
| 6 | Induction of Id-1 by FGF-2 involves activity of EGR-1 and sensitizes neuroblastoma cells to cell death. *Journal of cellular physiology* | 2011 | [PMID:21506108](https://pubmed.ncbi.nlm.nih.gov/21506108/) · [doi](https://doi.org/10.1002/jcp.22505) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 8 | Id1 immortalizes hematopoietic progenitors in vitro and promotes a myeloproliferative disease in vivo. *Oncogene* | 2008 | [PMID:18542061](https://pubmed.ncbi.nlm.nih.gov/18542061/) · [doi](https://doi.org/10.1038/onc.2008.175) |
| 9 | Regulation of AKT signaling by Id1 controls t(8;21) leukemia initiation and progression. *Blood* | 2015 | [PMID:26084673](https://pubmed.ncbi.nlm.nih.gov/26084673/) · [doi](https://doi.org/10.1182/blood-2015-03-635532) |
| 10 | Differential role of Id1 in MLL-AF9-driven leukemia based on cell of origin. *Blood* | 2016 | [PMID:26944543](https://pubmed.ncbi.nlm.nih.gov/26944543/) · [doi](https://doi.org/10.1182/blood-2015-11-677708) |
| 11 | Id1 is a common downstream target of oncogenic tyrosine kinases in leukemic cells. *Blood* | 2008 | [PMID:18559972](https://pubmed.ncbi.nlm.nih.gov/18559972/) · [doi](https://doi.org/10.1182/blood-2007-07-103010) |
| 12 | High Id1 expression is associated with poor prognosis in 237 patients with acute myeloid leukemia. *Blood* | 2009 | [PMID:19643984](https://pubmed.ncbi.nlm.nih.gov/19643984/) · [doi](https://doi.org/10.1182/blood-2009-05-223115) |
| 13 | ID1 expression associates with other molecular markers and is not an independent prognostic factor in cytogenetically normal acute myeloid leukaemia. *British journal of haematology* | 2012 | [PMID:22568493](https://pubmed.ncbi.nlm.nih.gov/22568493/) · [doi](https://doi.org/10.1111/j.1365-2141.2012.09144.x) |
| 14 | New Mutations of the ID1 Gene in Acute Myeloid Leukemia Patients. *Pathobiology* | 2015 | [PMID:25766257](https://pubmed.ncbi.nlm.nih.gov/25766257/) · [doi](https://doi.org/10.1159/000370243) |
| 15 | The non-cell-autonomous function of ID1 promotes AML progression via ANGPTL7 from the microenvironment. *Blood* | 2023 | [PMID:37319434](https://pubmed.ncbi.nlm.nih.gov/37319434/) · [doi](https://doi.org/10.1182/blood.2022019537) |
| 16 | Identification of ID-1 as a potential target gene of MMSET in multiple myeloma. *British journal of haematology* | 2005 | [PMID:16115125](https://pubmed.ncbi.nlm.nih.gov/16115125/) · [doi](https://doi.org/10.1111/j.1365-2141.2005.05664.x) |
| 17 | Ectopic expression of C/EBPalpha and ID1 is sufficient to restore defective neutrophil development in low-risk myelodysplasia. *Haematologica* | 2009 | [PMID:19644139](https://pubmed.ncbi.nlm.nih.gov/19644139/) · [doi](https://doi.org/10.3324/haematol.2008.000471) |
| 18 | Prognostic stratification improvement by integrating ID1/ID3/IGJ gene expression signature and immunophenotypic profile in adult patients with B-ALL. *Journal of experimental & clinical cancer research* | 2017 | [PMID:28245840](https://pubmed.ncbi.nlm.nih.gov/28245840/) · [doi](https://doi.org/10.1186/s13046-017-0506-4) |
| 19 | Recurrent mutation of the ID3 gene in Burkitt lymphoma identified by integrated genome, exome and transcriptome sequencing — **cited only to mark what was excluded; this paper is about ID3, not ID1**. *Nature genetics* | 2012 | [PMID:23143595](https://pubmed.ncbi.nlm.nih.gov/23143595/) · [doi](https://doi.org/10.1038/ng.2469) |
| 20 | OncoKB annotated cancer gene list (`cancerGeneList.txt`) — ID1, gene type ONCOGENE | — | [oncokb.org](https://www.oncokb.org/api/v1/utils/cancerGeneList.txt) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ID1",
  "hgnc_id": "HGNC:5360",
  "aliases": [
    "ID",
    "bHLHb24",
    "Id1",
    "Id-1",
    "inhibitor of DNA binding 1",
    "inhibitor of differentiation 1"
  ],
  "aliases_source": "NCBI Gene GeneID:3397 (ID1, 20q11.21), 'Also known as' read via E-utilities esummary on 2026-12-08: ID, bHLHb24. Id1/Id-1 and the spelled-out names are usage variants observed in PubMed titles. The bare alias 'ID' is unusable as a literal query string and was not searched as one; the PubMed supplementary concept \"id1 protein, human\" was swept instead.",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "Every panel listing ID1 flags amplification, and no publication describing ID1 genomic amplification in any cancer exists — a title search returns zero records. The expression claim has a large literature but is contested at its foundation: with a validated monospecific antibody, Id1 protein in usual breast carcinoma was exclusively endothelial and present in tumour cells of only 1 of 30 prostate cancers, and the decisive genetic experiment knocked Id1 out of the mouse host rather than the tumour. ID1 is angiogenesis biology and a drug-target concept, not a demonstrated reportable genomic event.",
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
        "small cell lung carcinoma",
        "bladder transitional cell carcinoma",
        "breast carcinoma (endothelial signal)",
        "prostate adenocarcinoma (contested)"
      ],
      "note": "Pro-tumour in direction but largely a property of the stroma. Id1/Id3 double-knockout hosts fail to vascularise transplanted tumours, and co-suppression of Id1 and Id3 shrinks small cell lung cancer xenografts through angiogenesis and apoptosis. Against a tumour-cell-intrinsic reading: a validated monospecific antibody found Id1 exclusively in the endothelium of usual mammary carcinomas and in tumour cells of only 1 of 30 prostate cancers, with bladder transitional cell tumours the main exception. Not demonstrated as a tumour-cell genomic driver, hence low confidence. Not classed treatment: no approved or trialled agent targets ID1 and no published result uses ID1 status to select therapy."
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
        "acute myeloid leukaemia",
        "t(8;21) AML (RUNX1::RUNX1T1)",
        "infant MLL-rearranged AML",
        "BCR-ABL1 and FLT3-ITD leukaemias (as effector)",
        "multiple myeloma with t(4;14)/MMSET-NSD2",
        "adult B-cell acute lymphoblastic leukaemia (composite signature only)",
        "low-risk myelodysplastic syndrome (opposite direction)"
      ],
      "note": "Reviewed on ID1-specific queries only; the ID3 Burkitt lymphoma literature (PMID:23143595) and the ID2 Hodgkin/ALCL literature were deliberately excluded and no paralogue cohort frequency is carried across. ID1 is cancer-associated in blood, and the causal evidence is mouse genetics rather than patient genomics: Id1 overexpression causes a myeloproliferative disease (PMID:18542061) and Id1 loss blocks t(8;21) leukaemia through AKT1 (PMID:26084673), though the dependency reverses with cell of origin in MLL-AF9 AML (PMID:26944543). Almost everything else is ID1 as someone else's effector - downstream of BCR-ABL, TEL-ABL, TEL-PDGFbetaR and FLT3-ITD (PMID:18559972), an MMSET/NSD2 target in t(4;14) myeloma (PMID:16115125), CEBPA-dependent in CN-AML - and the 237-patient prognostic association (PMID:19643984) lost independence once CEBPA status was modelled (PMID:22568493). No haematological genomic lesion exists to report: the only dedicated ID1 mutation screen found five variants in 263 AML patients and concluded mutations are uncommon (PMID:25766257); ID1's most recent AML function was located in bone marrow mesenchymal stroma rather than the leukaemic cell (PMID:37319434), and ectopic ID1 improves rather than impairs myelopoiesis in low-risk MDS (PMID:19644139)."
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
      "note": "Reviewed, and no driver class is supported. The previous review recorded onco here on the adult work's authority; that has been removed, because carrying an adult call into a paediatric row is exactly what this field exists to stop. No paediatric cohort nominating ID1 as a driver was found, and the one paediatric-context study runs the other way: in SK-N-MC neuroblastoma cells Id-1 induction accompanied FGF-2-driven apoptosis and knocking Id-1 down delayed cell death (PMID:21506108)."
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
      "confidence": "high",
      "supporting": [],
      "refuting": [],
      "note": "This is the flag every panel sets and the one with no literature at all behind it: ID1[Title] with amplification, copy number or 20q11 returns zero records, re-run 2026-12-08. Confidence is high because this is a well-studied gene with a large literature, so the absence is informative rather than a coverage gap. A plausible origin is that ID1 sits on 20q, a region of recurrent arm-level gain, so a broad gain would name ID1 without ID1 being the target."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:10537105",
        "PMID:25061504",
        "PMID:15041724",
        "PMID:17177845"
      ],
      "refuting": [
        "PMID:17108123",
        "PMID:21506108"
      ],
      "note": "The supporting work measures whether tumours need Id1 somewhere in the tissue and often finds that they do; the refuting work measures which cells carry the protein and finds the endothelium. A bulk per-sample expression flag answers neither question, because it reports one value for a mixed cell population."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 11 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "",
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
      "id": "PMID:10537105",
      "type": "publication",
      "title": "Id1 and Id3 are required for neurogenesis, angiogenesis and vascularization of tumour xenografts.",
      "journal": "Nature",
      "year": 1999,
      "pmid": "10537105",
      "doi": "10.1038/44334",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10537105/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:17108123",
      "type": "publication",
      "title": "Reassessment of id1 protein expression in human mammary, prostate, and bladder cancers using a monospecific rabbit monoclonal anti-id1 antibody.",
      "journal": "Cancer research",
      "year": 2006,
      "pmid": "17108123",
      "doi": "10.1158/0008-5472.CAN-06-2643",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17108123/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:17177845",
      "type": "publication",
      "title": "The multiple roles of Id-1 in cancer progression.",
      "journal": "Differentiation; research in biological diversity",
      "year": 2006,
      "pmid": "17177845",
      "doi": "10.1111/j.1432-0436.2006.00083.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17177845/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15041724",
      "type": "publication",
      "title": "Id-1 and Id-2 proteins as molecular markers for human prostate cancer progression.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2004,
      "pmid": "15041724",
      "doi": "10.1158/1078-0432.ccr-03-0933",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15041724/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:25061504",
      "type": "publication",
      "title": "Increased expression of Id1 and Id3 promotes tumorigenicity by enhancing angiogenesis and suppressing apoptosis in small cell lung cancer.",
      "journal": "Genes & cancer",
      "year": 2014,
      "pmid": "25061504",
      "doi": "10.18632/genesandcancer.20",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25061504/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:21506108",
      "type": "publication",
      "title": "Induction of Id-1 by FGF-2 involves activity of EGR-1 and sensitizes neuroblastoma cells to cell death.",
      "journal": "Journal of cellular physiology",
      "year": 2011,
      "pmid": "21506108",
      "doi": "10.1002/jcp.22505",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21506108/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:18542061",
      "type": "publication",
      "title": "Id1 immortalizes hematopoietic progenitors in vitro and promotes a myeloproliferative disease in vivo.",
      "journal": "Oncogene",
      "year": 2008,
      "pmid": "18542061",
      "doi": "10.1038/onc.2008.175",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18542061/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:26084673",
      "type": "publication",
      "title": "Regulation of AKT signaling by Id1 controls t(8;21) leukemia initiation and progression.",
      "journal": "Blood",
      "year": 2015,
      "pmid": "26084673",
      "doi": "10.1182/blood-2015-03-635532",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26084673/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:26944543",
      "type": "publication",
      "title": "Differential role of Id1 in MLL-AF9-driven leukemia based on cell of origin.",
      "journal": "Blood",
      "year": 2016,
      "pmid": "26944543",
      "doi": "10.1182/blood-2015-11-677708",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26944543/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:18559972",
      "type": "publication",
      "title": "Id1 is a common downstream target of oncogenic tyrosine kinases in leukemic cells.",
      "journal": "Blood",
      "year": 2008,
      "pmid": "18559972",
      "doi": "10.1182/blood-2007-07-103010",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18559972/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:19643984",
      "type": "publication",
      "title": "High Id1 expression is associated with poor prognosis in 237 patients with acute myeloid leukemia.",
      "journal": "Blood",
      "year": 2009,
      "pmid": "19643984",
      "doi": "10.1182/blood-2009-05-223115",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19643984/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:22568493",
      "type": "publication",
      "title": "ID1 expression associates with other molecular markers and is not an independent prognostic factor in cytogenetically normal acute myeloid leukaemia.",
      "journal": "British journal of haematology",
      "year": 2012,
      "pmid": "22568493",
      "doi": "10.1111/j.1365-2141.2012.09144.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22568493/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:25766257",
      "type": "publication",
      "title": "New Mutations of the ID1 Gene in Acute Myeloid Leukemia Patients.",
      "journal": "Pathobiology : journal of immunopathology, molecular and cellular biology",
      "year": 2015,
      "pmid": "25766257",
      "doi": "10.1159/000370243",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25766257/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:37319434",
      "type": "publication",
      "title": "The non-cell-autonomous function of ID1 promotes AML progression via ANGPTL7 from the microenvironment.",
      "journal": "Blood",
      "year": 2023,
      "pmid": "37319434",
      "doi": "10.1182/blood.2022019537",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37319434/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:16115125",
      "type": "publication",
      "title": "Identification of ID-1 as a potential target gene of MMSET in multiple myeloma.",
      "journal": "British journal of haematology",
      "year": 2005,
      "pmid": "16115125",
      "doi": "10.1111/j.1365-2141.2005.05664.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16115125/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:19644139",
      "type": "publication",
      "title": "Ectopic expression of C/EBPalpha and ID1 is sufficient to restore defective neutrophil development in low-risk myelodysplasia.",
      "journal": "Haematologica",
      "year": 2009,
      "pmid": "19644139",
      "doi": "10.3324/haematol.2008.000471",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19644139/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:28245840",
      "type": "publication",
      "title": "Prognostic stratification improvement by integrating ID1/ID3/IGJ gene expression signature and immunophenotypic profile in adult patients with B-ALL.",
      "journal": "Journal of experimental & clinical cancer research : CR",
      "year": 2017,
      "pmid": "28245840",
      "doi": "10.1186/s13046-017-0506-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28245840/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:23143595",
      "type": "publication",
      "title": "Recurrent mutation of the ID3 gene in Burkitt lymphoma identified by integrated genome, exome and transcriptome sequencing.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "23143595",
      "doi": "10.1038/ng.2469",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23143595/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "DB:oncokb-cancergenelist",
      "type": "database",
      "title": "OncoKB annotated cancer gene list (cancerGeneList.txt) — ID1, gene type ONCOGENE",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/api/v1/utils/cancerGeneList.txt",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
