# CDK8 — evidence as a cancer driver

CDK8 (cyclin dependent kinase 8, 13q12.13, HGNC:1779) is **not a cell-cycle kinase**, despite the name it shares with CDK6 in this batch. It is the kinase subunit of the dissociable CDK8–cyclin C–MED12–MED13 module of the Mediator complex, a transcriptional regulator, and its paralogue is CDK19 rather than CDK4/6. The received calls do not agree: **TSG** in one adult solid setting, **ONCO** in another and in paediatric disease. That disagreement is not a curation error — it reproduces a real split in the literature, and it is the main finding of this review.

The oncogene case is the better-known one: CDK8 sits in a region of recurrent copy number gain in a substantial fraction of colon cancers, two loss-of-function screens found colon cancer cells with high CDK8 and hyperactive β-catenin depend on it, and CDK8 kinase activity is required for β-catenin-driven transformation ([PMID:18794900](https://pubmed.ncbi.nlm.nih.gov/18794900/)). The tumour-suppressor case is the one most reviews skip, and it is an *in vivo* mouse experiment rather than a correlation: conditional Cdk8 deletion in the Apc^Min intestinal tumour model **shortened survival and increased tumour burden**, with larger and faster-growing tumours, through de-repression of Polycomb-regulated genes — the authors conclude CDK8 has a tumour suppressor function in vivo and that its role is context-specific ([PMID:26235356](https://pubmed.ncbi.nlm.nih.gov/26235356/)). Both results are about the intestine. The verdict here is therefore `mixed-signals`, and the practical consequence is that a CDK8 copy-number or mutation call should not be reported with a fixed directional interpretation.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. CancerMine carries it above threshold and six further sources list it. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 6 of 17 entries reach the threshold, best 27 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | TSG | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO **and** TSG, context-specific; plus treatment, moderate confidence

**For ONCO.** Firestein and colleagues identified CDK8 by intersecting two loss-of-function screens in human colon cancer cells with copy number analysis of colon cancer specimens; CDK8 lies at 13q12.13, a region of recurrent copy number gain in a substantial fraction of colon cancers, and suppressing it inhibited proliferation specifically in cells with high CDK8 and β-catenin hyperactivity ([PMID:18794900](https://pubmed.ncbi.nlm.nih.gov/18794900/)). The companion paper showed E2F1 represses β-catenin transcription and is antagonised by both pRB and CDK8 ([PMID:18794899](https://pubmed.ncbi.nlm.nih.gov/18794899/)). Downstream work is consistent: CDK8 selectively promotes growth of colon cancer liver metastases by regulating TIMP3 and matrix metalloproteinases ([PMID:30185549](https://pubmed.ncbi.nlm.nih.gov/30185549/)), mutant KRAS activates CDK8 to drive EMT in pancreatic cancer ([PMID:25305448](https://pubmed.ncbi.nlm.nih.gov/25305448/)), and CDK8/CDK19 drive YAP1-dependent BMP4-induced EMT ([PMID:29780169](https://pubmed.ncbi.nlm.nih.gov/29780169/)).

**For TSG.** The Apc^Min experiment is the strongest single piece of evidence in this file because it is an in vivo genetic test of exactly the claim the cell-line work makes. Cdk8 deletion in the young adult mouse caused no gross or histopathological abnormality — CDK8 is largely dispensable for somatic homeostasis — but in Apc^Min animals it shortened survival, increased tumour burden, and increased intestinal tumour size and growth rate, without affecting tumour initiation; the mechanism was upregulation of Polycomb-regulated genes with reduced H3K27me3 ([PMID:26235356](https://pubmed.ncbi.nlm.nih.gov/26235356/)). CDK8 and CDK19 also act redundantly in intestinal epithelium ([PMID:36545778](https://pubmed.ncbi.nlm.nih.gov/36545778/)), which is a second reason a single-gene CDK8 loss call is hard to interpret.

**Treatment.** CDK8/19 Mediator kinase inhibitors are in clinical and preclinical development across several settings, with activity reported in HER2-targeted-therapy resistance ([PMID:35914167](https://pubmed.ncbi.nlm.nih.gov/35914167/)), ER-positive breast cancer ([PMID:28147342](https://pubmed.ncbi.nlm.nih.gov/28147342/)) and advanced prostate cancer, where a pan-cancer Mediator transcriptome analysis nominated CDK19 and CDK8 as targets ([PMID:27678455](https://pubmed.ncbi.nlm.nih.gov/27678455/)). The kind of treatment role is **target**, not selection: no published trial selects patients on CDK8 status, and the inhibitors hit CDK8 and CDK19 together.

**The verdict.** Neither the TSG call nor the ONCO call is simply wrong; each reflects one half of a genuinely split literature, and reporting a CDK8 event under either label alone will mislead. Deciding between them, note that the broad ONCO event set is at least internally consistent with "report everything and let the reader judge", whereas the TSG call sits on no published CDK8 loss-of-function cohort in human tumours at all — the TSG evidence is mouse.

### Haematological — treatment only, moderate confidence; **not claimed by any panel here**

No panel in this repository lists CDK8 in the haematological group. The literature that exists is therapeutic and, importantly, it describes CDK8 as a *restraint* on tumour suppressor genes rather than as a mutated driver. Cortistatin A, a selective Mediator kinase inhibitor, has anti-leukaemic activity in vitro and in vivo in AML and disproportionately **upregulates** super-enhancer-associated genes — including the tumour suppressor and lineage transcription factors CEBPA, IRF8, IRF1 and ETV6 ([PMID:26416749](https://pubmed.ncbi.nlm.nih.gov/26416749/)). Note the cross-reference: CEBPA is reviewed separately in this batch and its AML role is as a mutated tumour suppressor; here it appears as a gene CDK8 inhibition switches back on. CDK8 also has a **kinase-independent** role in BCR-ABL1+ leukaemia ([PMID:31628323](https://pubmed.ncbi.nlm.nih.gov/31628323/)), which matters because a kinase-independent function cannot be read off a kinase-domain mutation.

A CDK8/19 kinase inhibitor, romaciclib, has since entered clinical development for AML
([PMID:41931045](https://pubmed.ncbi.nlm.nih.gov/41931045/)), which is what lifts this
`treatment` call from preclinical to moderate confidence.

No evidence was found that CDK8 is somatically mutated, amplified or deleted as a driver in any haematological malignancy. The class is `treatment` (target), not `onco` or `tsg`.

### Paediatric — treatment only, moderate confidence; the ONCO driver call is not supported

CDK8 is reported as ONCO with six event types in children. The paediatric literature found supports a **therapeutic vulnerability** and not a driver role. CDK8 inhibition releases the muscle differentiation block in fusion-driven alveolar rhabdomyosarcoma ([PMID:42447071](https://pubmed.ncbi.nlm.nih.gov/42447071/), with commentary at [PMID:42968649](https://pubmed.ncbi.nlm.nih.gov/42968649/)), and Mediator kinase regulates protein synthesis transcriptionally in MYC-driven medulloblastoma, which the authors frame as a therapeutic vulnerability ([PMID:41402279](https://pubmed.ncbi.nlm.nih.gov/41402279/)). In both, the driver is the fusion or MYC; CDK8 is the dependency.

No paediatric cohort reporting recurrent somatic CDK8 hotspot, missense, truncating or copy-number events was found, and CDK8 does not appear among the putative drivers of the paediatric pan-cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). The honest paediatric class is `treatment`; the six ONCO event flags are `untested`.

## Events

### amplification — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- CDK8 lies at 13q12.13, a region of recurrent copy number gain in a substantial fraction of colon cancers; colon cancer cells with high CDK8 depend on it. *Nature* 2008 — [PMID:18794900](https://pubmed.ncbi.nlm.nih.gov/18794900/)
- CDK8 expression is prognostically significant in colorectal cancer alongside CDK3 and CDK5. *Int J Gen Med* 2022 — [PMID:35250301](https://pubmed.ncbi.nlm.nih.gov/35250301/)

**Refuting**

- Cdk8 deletion in Apc^Min mice **accelerated** intestinal tumour growth and shortened survival, demonstrating a tumour suppressor function in the same tissue in which the amplification claim was made. *J Pathol* 2015 — [PMID:26235356](https://pubmed.ncbi.nlm.nih.gov/26235356/)

Firestein's 13q12.13 gain is a broad regional gain rather than a tight focal amplicon, and the functional support comes from RNAi in cell lines. The mouse result does not say the copy gain is not real; it says the direction of effect is context-dependent. Amplification is reported where the gene is read as an oncogene, and not where it is read as a TSG.

### deletion — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- Conditional Cdk8 deletion in Apc^Min mice shortened survival and increased intestinal tumour burden, size and growth rate via Polycomb de-repression. *J Pathol* 2015 — [PMID:26235356](https://pubmed.ncbi.nlm.nih.gov/26235356/)

**Refuting**

- CDK8 is required for proliferation of β-catenin-hyperactive colon cancer cells, so its loss is the opposite of what a colorectal driver deletion would do. *Nature* 2008 — [PMID:18794900](https://pubmed.ncbi.nlm.nih.gov/18794900/)
- CDK8 and CDK19 act redundantly in the intestinal epithelium, so loss of CDK8 alone is buffered. *EMBO Rep* 2023 — [PMID:36545778](https://pubmed.ncbi.nlm.nih.gov/36545778/)

Confidence is `low` because no human cohort reporting recurrent somatic homozygous CDK8 deletion was found at all — the entire supporting case is one mouse model, and the redundancy with CDK19 undercuts the single-gene reading.

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. No recurrent somatic CDK8 hotspot residue has been published.

Searched the HGNC symbol with mutation, oncogene, tumour suppressor and cancer-type terms, and the NCBI aliases below. All three panels set this flag; nothing supports it. Note that CDK8's leukaemia role is partly **kinase-independent** ([PMID:31628323](https://pubmed.ncbi.nlm.nih.gov/31628323/)), so even an activating kinase-domain variant would be of uncertain consequence.

### missense — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way in a cancer cohort.

Same searches. The cancer literature on CDK8 is copy number, expression and pharmacology; no mutation survey was found.

### truncating — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way in a human cancer cohort.

The TSG call rests on this class of event and no supporting human data was found for it. The only loss-of-function evidence is the mouse conditional knockout ([PMID:26235356](https://pubmed.ncbi.nlm.nih.gov/26235356/)), which is a clean genetic deletion rather than a truncating point variant.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. No recurrent CDK8 fusion or structural rearrangement was found in any cancer.

Worth contrasting with the Mediator module's other members: structural and germline variation in MED13L causes a developmental syndrome ([PMID:25758992](https://pubmed.ncbi.nlm.nih.gov/25758992/)), but that is a different gene and is not evidence about CDK8.

### germline — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way for cancer predisposition.

CDK8's recognised germline phenotype is a neurodevelopmental disorder — NCBI Gene lists the alias **IDDHBA** (intellectual developmental disorder with hypotonia, behavioural abnormalities and brain abnormalities) — not a cancer predisposition syndrome. No family or case-control study linking germline CDK8 variants to cancer risk was found.

## Evidence against

Searched deliberately with `tumour suppressor`, `dispensable` and `intestinal tumorigenesis` terms, and the search succeeded: the counter-evidence here is strong, in vivo, and published in a mainstream pathology journal ([PMID:26235356](https://pubmed.ncbi.nlm.nih.gov/26235356/)). Two further qualifications matter for a panel:

1. **Redundancy.** CDK8 and CDK19 act redundantly in intestinal epithelium ([PMID:36545778](https://pubmed.ncbi.nlm.nih.gov/36545778/)) and the clinical inhibitors are dual CDK8/19 compounds, so single-gene CDK8 calls over- and under-state the biology in opposite directions depending on CDK19 status.
2. **Direction of the therapeutic effect.** In AML, inhibiting CDK8 *increases* expression of tumour suppressor transcription factors ([PMID:26416749](https://pubmed.ncbi.nlm.nih.gov/26416749/)) — i.e. the normal function of CDK8 there is repressive, which reads as oncogenic, and is the opposite of the intestinal in vivo result. "Angel or devil" is how one medicinal-chemistry review summarises the field ([PMID:33257171](https://pubmed.ncbi.nlm.nih.gov/33257171/)); that is a review and is cited here only as evidence that the split is acknowledged, not as primary data.

The Lawrence 2013 artefact test ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is not the relevant failure mode here, because CDK8's support is not a mutation-significance *P* value — but it is the reason the three panels' hotspot and missense flags cannot be rescued by pointing at recurrence in a single cohort either.

## Aliases searched

NCBI Gene GeneID:1024 lists two aliases, neither of which has a cancer literature of its own.

| Alias | Searched | Yield |
| --- | --- | --- |
| `CDK8` (HGNC symbol) | yes | the whole literature below |
| `K35` | yes | nothing specific; the symbol is too short and collides with unrelated terms |
| `IDDHBA` | yes | the neurodevelopmental syndrome only; no cancer literature |
| `Mediator kinase` (concept, not a symbol) | yes | the CDK8/19 pharmacology literature, including the AML and paediatric sarcoma work, which `CDK8[Title]` alone partly misses |

Searching `Mediator kinase` as well as the symbol was what surfaced the AML and rhabdomyosarcoma papers, since several are titled around the module rather than the gene.

## Sources

Resolved through PubMed on 2026-12-08; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | CDK8 is a colorectal cancer oncogene that regulates beta-catenin activity. *Nature* | 2008 | [PMID:18794900](https://pubmed.ncbi.nlm.nih.gov/18794900/) · [doi](https://doi.org/10.1038/nature07179) |
| 2 | E2F1 represses beta-catenin transcription and is antagonized by both pRB and CDK8. *Nature* | 2008 | [PMID:18794899](https://pubmed.ncbi.nlm.nih.gov/18794899/) · [doi](https://doi.org/10.1038/nature07310) |
| 3 | Cdk8 deletion in the Apc(Min) murine tumour model represses EZH2 activity and accelerates tumourigenesis. *J Pathol* | 2015 | [PMID:26235356](https://pubmed.ncbi.nlm.nih.gov/26235356/) · [doi](https://doi.org/10.1002/path.4596) |
| 4 | CDK8 and CDK19 act redundantly to control the CFTR pathway in the intestinal epithelium. *EMBO Rep* | 2023 | [PMID:36545778](https://pubmed.ncbi.nlm.nih.gov/36545778/) · [doi](https://doi.org/10.15252/embr.202154261) |
| 5 | CDK8 Selectively Promotes the Growth of Colon Cancer Metastases in the Liver by Regulating Gene Expression of TIMP3 and Matrix Metalloproteinases. *Cancer Res* | 2018 | [PMID:30185549](https://pubmed.ncbi.nlm.nih.gov/30185549/) · [doi](https://doi.org/10.1158/0008-5472.CAN-18-1583) |
| 6 | Mutated K-ras activates CDK8 to stimulate the epithelial-to-mesenchymal transition in pancreatic cancer in part via the Wnt/β-catenin signaling pathway. *Cancer Lett* | 2015 | [PMID:25305448](https://pubmed.ncbi.nlm.nih.gov/25305448/) · [doi](https://doi.org/10.1016/j.canlet.2014.10.008) |
| 7 | Mediator kinase CDK8/CDK19 drives YAP1-dependent BMP4-induced EMT in cancer. *Oncogene* | 2018 | [PMID:29780169](https://pubmed.ncbi.nlm.nih.gov/29780169/) · [doi](https://doi.org/10.1038/s41388-018-0316-y) |
| 8 | CDK3, CDK5 and CDK8 Proteins as Prognostic and Potential Biomarkers in Colorectal Cancer Patients. *Int J Gen Med* | 2022 | [PMID:35250301](https://pubmed.ncbi.nlm.nih.gov/35250301/) · [doi](https://doi.org/10.2147/IJGM.S349576) |
| 9 | Mediator kinase inhibition further activates super-enhancer-associated genes in AML. *Nature* | 2015 | [PMID:26416749](https://pubmed.ncbi.nlm.nih.gov/26416749/) · [doi](https://doi.org/10.1038/nature14904) |
| 10 | A kinase-independent role for CDK8 in BCR-ABL1(+) leukemia. *Nat Commun* | 2019 | [PMID:31628323](https://pubmed.ncbi.nlm.nih.gov/31628323/) · [doi](https://doi.org/10.1038/s41467-019-12656-x) |
| 11 | CDK8 Inhibition Releases the Muscle Differentiation Block in Fusion-Driven Alveolar Rhabdomyosarcoma. *Cancer Discov* | 2026 | [PMID:42447071](https://pubmed.ncbi.nlm.nih.gov/42447071/) · [doi](https://doi.org/10.1158/2159-8290.CD-25-1171) |
| 12 | It's a Trap! CDK8 Inhibition Reveals a Shared Vulnerability through Mediator Trapping in Fusion-Driven Pediatric Sarcomas. *Cancer Discov* | 2026 | [PMID:42968649](https://pubmed.ncbi.nlm.nih.gov/42968649/) · [doi](https://doi.org/10.1158/2159-8290.CD-26-1750) |
| 13 | Transcriptional regulation of protein synthesis by mediator kinase represents a therapeutic vulnerability in MYC-driven medulloblastoma. *Nat Commun* | 2025 | [PMID:41402279](https://pubmed.ncbi.nlm.nih.gov/41402279/) · [doi](https://doi.org/10.1038/s41467-025-64937-3) |
| 14 | Inhibition of CDK8/19 Mediator kinase potentiates HER2-targeting drugs and bypasses resistance to these agents in vitro and in vivo. *Proc Natl Acad Sci U S A* | 2022 | [PMID:35914167](https://pubmed.ncbi.nlm.nih.gov/35914167/) · [doi](https://doi.org/10.1073/pnas.2201073119) |
| 15 | Inhibition of CDK8 mediator kinase suppresses estrogen dependent transcription and the growth of estrogen receptor positive breast cancer. *Oncotarget* | 2017 | [PMID:28147342](https://pubmed.ncbi.nlm.nih.gov/28147342/) · [doi](https://doi.org/10.18632/oncotarget.14894) |
| 16 | Pan-Cancer Analysis of the Mediator Complex Transcriptome Identifies CDK19 and CDK8 as Therapeutic Targets in Advanced Prostate Cancer. *Clin Cancer Res* | 2017 | [PMID:27678455](https://pubmed.ncbi.nlm.nih.gov/27678455/) · [doi](https://doi.org/10.1158/1078-0432.CCR-16-0094) |
| 17 | Angel or Devil ? - CDK8 as the new drug target. *Eur J Med Chem* | 2021 | [PMID:33257171](https://pubmed.ncbi.nlm.nih.gov/33257171/) · [doi](https://doi.org/10.1016/j.ejmech.2020.113043) |
| 18 | Redefining the MED13L syndrome. *Eur J Hum Genet* | 2015 | [PMID:25758992](https://pubmed.ncbi.nlm.nih.gov/25758992/) · [doi](https://doi.org/10.1038/ejhg.2015.26) |
| 19 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 20 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 21 | Clinical development of a CDK8/19 kinase inhibitor for acute myeloid leukemia. *Expert Opin Investig Drugs* | 2026 | [PMID:41931045](https://pubmed.ncbi.nlm.nih.gov/41931045/) · [doi](https://doi.org/10.1080/13543784.2026.2656430) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CDK8",
  "hgnc_id": "HGNC:1779",
  "aliases": [
    "K35",
    "IDDHBA"
  ],
  "aliases_source": "NCBI Gene GeneID:1024, read 2026-12-08",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "CDK8 clears the CancerMine threshold and is listed by six further sources, so it is established as cancer-associated. It is a Mediator-complex transcriptional kinase rather than a cell-cycle kinase, and its sign depends on the tissue: it is required for beta-catenin-driven colon cancer growth and sits in a recurrently gained region at 13q12.13, yet conditional Cdk8 deletion accelerates intestinal tumorigenesis in Apc-Min mice. That is a reason for different reporting rules per cancer type, not a doubt about the gene. It is called TSG in some settings and ONCO in others - both readings are half-right - and no human cohort supports hotspot, missense or truncating reporting anywhere.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "colorectal",
        "pancreatic",
        "breast (HER2+, ER+)",
        "prostate"
      ],
      "note": "Genuinely context-specific: CDK8 is required for beta-catenin-driven colorectal proliferation and lies in a recurrently gained region, while in vivo Cdk8 deletion accelerates Apc-Min intestinal tumour growth, so the TSG call and the ONCO call each capture one half; the treatment role is as a CDK8/19 inhibitor target, not a selection biomarker."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "BCR-ABL1+ leukaemia"
      ],
      "note": "No cohort reports CDK8 mutated, amplified or deleted in a haematological malignancy; the evidence is therapeutic, with Mediator kinase inhibition active in AML and a CDK8/19 inhibitor now in clinical development, so the class is treatment of the target kind."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "fusion-driven alveolar rhabdomyosarcoma",
        "MYC-driven medulloblastoma"
      ],
      "note": "The paediatric ONCO driver call is not supported: the paediatric evidence is a therapeutic dependency downstream of a fusion or of MYC, not a recurrent somatic CDK8 alteration, and CDK8 does not appear in the paediatric pan-cancer driver landscape."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:18794900",
        "PMID:35250301"
      ],
      "refuting": [
        "PMID:26235356"
      ],
      "note": "13q12.13 is a region of recurrent copy number gain in a substantial fraction of colon cancers and high-CDK8 colon cancer cells depend on the gene. The gain is regional rather than a tight focal amplicon and the functional support is RNAi in cell lines. The refuting mouse result shows the direction of effect is context-dependent in the same tissue."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:26235356"
      ],
      "refuting": [
        "PMID:18794900",
        "PMID:36545778"
      ],
      "note": "The only evidence that CDK8 loss promotes tumours is a mouse conditional knockout in the Apc-Min background, where deletion shortened survival and increased tumour burden. Against it, CDK8 is required for proliferation of beta-catenin-hyperactive colon cancer cells, and CDK19 is redundant with it in intestinal epithelium. No human cohort reporting recurrent somatic homozygous CDK8 deletion was found."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic CDK8 hotspot residue has been published, and all three panels set this flag. CDK8's leukaemia function is partly kinase-independent, so even an activating kinase-domain variant would be of uncertain consequence. Searched under the HGNC symbol, both NCBI aliases and the term Mediator kinase."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cancer cohort reporting recurrent somatic CDK8 missense variants was found. The human cancer literature on this gene is copy number, expression and pharmacology; no mutation survey exists."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The TSG call rests on this event class and no human cohort supporting it was found. The only loss-of-function evidence is a mouse conditional knockout, which is a clean genetic deletion rather than a truncating point variant."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent CDK8 fusion or structural rearrangement was found in any cancer. Structural and germline variation in the neighbouring Mediator subunit MED13L causes a developmental syndrome, but that is a different gene and is not evidence about CDK8."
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
      "note": "No family or case-control study linking germline CDK8 variants to cancer risk was found. The gene's recognised germline phenotype is a neurodevelopmental disorder, reflected in the NCBI alias IDDHBA."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 6 of 17 entries reach the threshold, best 27 citations (rule: >=2 entries at >=3 citations)",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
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
      "status": "listed",
      "role": "TSG",
      "detail": "listed, no role assigned",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:18794900",
      "type": "publication",
      "title": "CDK8 is a colorectal cancer oncogene that regulates beta-catenin activity.",
      "journal": "Nature",
      "year": 2008,
      "pmid": "18794900",
      "doi": "10.1038/nature07179",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18794900/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18794899",
      "type": "publication",
      "title": "E2F1 represses beta-catenin transcription and is antagonized by both pRB and CDK8.",
      "journal": "Nature",
      "year": 2008,
      "pmid": "18794899",
      "doi": "10.1038/nature07310",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18794899/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26235356",
      "type": "publication",
      "title": "Cdk8 deletion in the Apc(Min) murine tumour model represses EZH2 activity and accelerates tumourigenesis.",
      "journal": "The Journal of pathology",
      "year": 2015,
      "pmid": "26235356",
      "doi": "10.1002/path.4596",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26235356/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36545778",
      "type": "publication",
      "title": "CDK8 and CDK19 act redundantly to control the CFTR pathway in the intestinal epithelium.",
      "journal": "EMBO reports",
      "year": 2023,
      "pmid": "36545778",
      "doi": "10.15252/embr.202154261",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36545778/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30185549",
      "type": "publication",
      "title": "CDK8 Selectively Promotes the Growth of Colon Cancer Metastases in the Liver by Regulating Gene Expression of TIMP3 and Matrix Metalloproteinases.",
      "journal": "Cancer research",
      "year": 2018,
      "pmid": "30185549",
      "doi": "10.1158/0008-5472.CAN-18-1583",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30185549/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25305448",
      "type": "publication",
      "title": "Mutated K-ras activates CDK8 to stimulate the epithelial-to-mesenchymal transition in pancreatic cancer in part via the Wnt/β-catenin signaling pathway.",
      "journal": "Cancer letters",
      "year": 2015,
      "pmid": "25305448",
      "doi": "10.1016/j.canlet.2014.10.008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25305448/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29780169",
      "type": "publication",
      "title": "Mediator kinase CDK8/CDK19 drives YAP1-dependent BMP4-induced EMT in cancer.",
      "journal": "Oncogene",
      "year": 2018,
      "pmid": "29780169",
      "doi": "10.1038/s41388-018-0316-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29780169/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35250301",
      "type": "publication",
      "title": "CDK3, CDK5 and CDK8 Proteins as Prognostic and Potential Biomarkers in Colorectal Cancer Patients.",
      "journal": "International journal of general medicine",
      "year": 2022,
      "pmid": "35250301",
      "doi": "10.2147/IJGM.S349576",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35250301/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26416749",
      "type": "publication",
      "title": "Mediator kinase inhibition further activates super-enhancer-associated genes in AML.",
      "journal": "Nature",
      "year": 2015,
      "pmid": "26416749",
      "doi": "10.1038/nature14904",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26416749/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31628323",
      "type": "publication",
      "title": "A kinase-independent role for CDK8 in BCR-ABL1(+) leukemia.",
      "journal": "Nature communications",
      "year": 2019,
      "pmid": "31628323",
      "doi": "10.1038/s41467-019-12656-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31628323/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42447071",
      "type": "publication",
      "title": "CDK8 Inhibition Releases the Muscle Differentiation Block in Fusion-Driven Alveolar Rhabdomyosarcoma.",
      "journal": "Cancer discovery",
      "year": 2026,
      "pmid": "42447071",
      "doi": "10.1158/2159-8290.CD-25-1171",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42447071/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42968649",
      "type": "publication",
      "title": "It's a Trap! CDK8 Inhibition Reveals a Shared Vulnerability through Mediator Trapping in Fusion-Driven Pediatric Sarcomas.",
      "journal": "Cancer discovery",
      "year": 2026,
      "pmid": "42968649",
      "doi": "10.1158/2159-8290.CD-26-1750",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42968649/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41402279",
      "type": "publication",
      "title": "Transcriptional regulation of protein synthesis by mediator kinase represents a therapeutic vulnerability in MYC-driven medulloblastoma.",
      "journal": "Nature communications",
      "year": 2025,
      "pmid": "41402279",
      "doi": "10.1038/s41467-025-64937-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41402279/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35914167",
      "type": "publication",
      "title": "Inhibition of CDK8/19 Mediator kinase potentiates HER2-targeting drugs and bypasses resistance to these agents in vitro and in vivo.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2022,
      "pmid": "35914167",
      "doi": "10.1073/pnas.2201073119",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35914167/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28147342",
      "type": "publication",
      "title": "Inhibition of CDK8 mediator kinase suppresses estrogen dependent transcription and the growth of estrogen receptor positive breast cancer.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "28147342",
      "doi": "10.18632/oncotarget.14894",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28147342/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27678455",
      "type": "publication",
      "title": "Pan-Cancer Analysis of the Mediator Complex Transcriptome Identifies CDK19 and CDK8 as Therapeutic Targets in Advanced Prostate Cancer.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2017,
      "pmid": "27678455",
      "doi": "10.1158/1078-0432.CCR-16-0094",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27678455/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33257171",
      "type": "publication",
      "title": "Angel or Devil ? - CDK8 as the new drug target.",
      "journal": "European journal of medicinal chemistry",
      "year": 2021,
      "pmid": "33257171",
      "doi": "10.1016/j.ejmech.2020.113043",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33257171/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25758992",
      "type": "publication",
      "title": "Redefining the MED13L syndrome.",
      "journal": "European journal of human genetics : EJHG",
      "year": 2015,
      "pmid": "25758992",
      "doi": "10.1038/ejhg.2015.26",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25758992/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41931045",
      "type": "publication",
      "title": "Clinical development of a CDK8/19 kinase inhibitor for acute myeloid leukemia.",
      "journal": "Expert opinion on investigational drugs",
      "year": 2026,
      "pmid": "41931045",
      "doi": "10.1080/13543784.2026.2656430",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41931045/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
