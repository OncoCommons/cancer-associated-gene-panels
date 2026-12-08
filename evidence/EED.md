# EED — evidence as a cancer driver

EED encodes a core subunit of Polycomb repressive complex 2 (PRC2), the complex that places the repressive H3K27me3 mark. Six panels in this repository list it, all as a tumour suppressor with the same five event flags. This re-review widened the search to the gene's aliases, and the result is a **change of verdict from `likely` to `contested`** — not because EED's importance in cancer is in doubt, but because its *sign* is. PRC2 loss is the defining lesion of malignant peripheral nerve sheath tumour (MPNST), and EED loss has now also been shown to drive aggressive squamous cell carcinoma and, at haploinsufficiency, murine leukaemogenesis. In the same breath, PRC2 is a required dependency in other tumours — suppressing EED arrests MLL-AF9 leukaemia cells — EED over-expression marks poor survival in cholangiocarcinoma, and EED is the binding site of a class of allosteric PRC2 inhibitors developed *because* blocking it shrinks tumours.

The field says this itself. One of the papers already in this file opens: PRC2 "exerts oncogenic effects in many tumour types. However, loss-of-function mutations in PRC2 components occur in a subset of haematopoietic malignancies, suggesting that this complex plays a dichotomous and poorly understood role in cancer."

The practical consequence for the panels: an EED loss-of-function call means "driver" only once the tumour type is known, and the six panels assert a single sign across all adult solid tumours and all paediatric cancer.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 6

## Panel claims

`gene_context.py` finds EED in two cancer type groups, with no disagreement between panels — all six set the same class and the same five flags. EED is absent from Hartwig_AS 5.34 and present from 2.0.0 onwards, so it is one of the genes added mid-series.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0, TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | hotspot, missense, truncating, disruption, deletion |

## Gene class by cancer type

### Adult solid tumours — TSG where the lesion is loss of function; ONCO on a separate axis (moderate confidence)

**The tumour-suppressor arm is strong and now broader than MPNST.** Comprehensive genomic profiling of MPNSTs found loss-of-function somatic alterations of the PRC2 components EED or SUZ12 in 92% of sporadic, 70% of NF1-associated and 90% of radiotherapy-associated tumours; those tumours showed complete loss of H3K27me3 and aberrant transcriptional activation of multiple PRC2-repressed homeobox master regulators, and introducing the lost PRC2 component into a PRC2-deficient MPNST cell line restored H3K27me3 and decreased cell growth ([PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)). That is recurrence plus functional rescue, which is as good as this kind of evidence gets.

Two independent lines support the same mechanism through EED's partner subunit: targeted and genome-wide sequencing of 50 MPNSTs found somatic SUZ12 mutations in 16 tumours and in none of the neurofibromas tested ([PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/)), and mouse and cellular modelling showed SUZ12 acting as a tumour suppressor in peripheral nerve sheath tumours, high-grade gliomas and melanomas by cooperating with NF1 mutation and amplifying Ras-driven transcription ([PMID:25119042](https://pubmed.ncbi.nlm.nih.gov/25119042/)). A zebrafish model confirmed that suz12 inactivation on an nf1/p53-deficient background accelerates MPNST onset and broadens the tumour spectrum to leukaemia, soft tissue sarcoma and pancreatic adenocarcinoma ([PMID:32651197](https://pubmed.ncbi.nlm.nih.gov/32651197/)).

**New in this pass, and specific to EED rather than to SUZ12:** in squamous cell carcinoma, EZH2 is elevated yet H3K27me3 is profoundly reduced, and the resolution is that oncogenic Ras signalling causes **degradation of EED**, destabilising PRC2 and depleting H3K27me3; loss of EED reprograms keratinocytes into an aggressive tumour-specific state and drives metastasis, and reintroducing EED suppresses tumour growth ([PMID:42443217](https://pubmed.ncbi.nlm.nih.gov/42443217/)). This matters for a panel in two ways. It extends the EED-as-suppressor argument from a rare sarcoma into a common epithelial malignancy, which is the setting a pan-solid panel actually sees. And it is a **protein-degradation** mechanism — no DNA lesion, invisible to every flag the panels set.

**The oncogenic arm is real but sits on a different axis.** Immunohistochemistry in 40 cholangiocarcinomas found combined high expression of EZH2 with SUZ12/EED associated with short overall survival ([PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/)) — over-expression, not loss, marking the bad outcome. And EED is the target of a drug class built on PRC2 dependency: EED226 binds the H3K27me3 pocket of EED, induces a conformational change that abolishes PRC2 activity, and regresses human lymphoma xenografts, including PRC2 carrying an EZH2 protein resistant to SAM-competitive inhibitors ([PMID:28135235](https://pubmed.ncbi.nlm.nih.gov/28135235/)); a second allosteric EED binder suppressed lymphoma xenografts and syngeneic colon tumours while increasing CD8+ T-cell infiltration ([PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/)). In those tumours, EED function is what the cancer needs.

So `classes` for adult solid tumours is recorded as **both** `tsg` and `onco`. The honest reading is not that the panels are wrong, but that the two labels apply to different events: `tsg` to the loss-of-function events the panels flag, in MPNST and squamous carcinoma; `onco` to an over-expression/dependency axis that no flag on these panels captures and that a reporter should not infer from an EED mutation call.

Confidence is `moderate`, not high, for the usual scope reason: outside MPNST and now SCC, nothing establishes EED as a mutational driver in the common adult carcinomas, and EED does not appear among the driver genes reported in the Hartwig metastatic whole-genome cohort the adult panels derive from ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)).

### Haematological — not reviewed

No panel in this repository lists EED in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that EED has no haematological role.

### Paediatric — TSG (low confidence), carried over rather than established

No paediatric cohort reporting recurrent EED alteration was found, under the symbol or under any alias. The paediatric pan-cancer landscape of 961 tumours separates its cases using 149 putative driver genes and does not report EED among them ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). MPNST does occur in children with NF1, so the adult mechanism plausibly applies, but plausible is not published: the ITCC entry is the adult call carried across, and should be labelled as such.

One paediatric-adjacent finding did come out of the alias pass and deserves recording even though it is not a cancer claim. **COGIS**, the NCBI alias, stands for Cohen-Gibson syndrome: germline heterozygous **partial loss-of-function** variants in EED cause overgrowth with intellectual disability, macrocephaly and advanced bone age, the EED counterpart of EZH2-associated Weaver syndrome ([PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/)). Two things follow. First, it is independent evidence that EED missense variants can be functionally consequential and that their direction is *hypofunction*, which is consistent with the TSG call. Second, nothing in that review establishes a tumour risk for Cohen-Gibson, so it is not grounds for a germline flag — it is context, and is recorded here so that a later reviewer does not mistake a constitutional EED variant for a somatic driver.

## Events

### truncating — mixed (high)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- Loss-of-function somatic alterations of EED or SUZ12 in 92%/70%/90% of sporadic, NF1-associated and radiotherapy-associated MPNSTs, with complete H3K27me3 loss and growth suppression on restoring the lost subunit — [PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)
- Somatic SUZ12 mutations in 16 of 50 MPNSTs and in no neurofibroma, implicating PRC2 loss in malignant transformation — [PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/)
- PRC2 loss acts as a tumour suppressor cooperating with NF1 mutation in nerve sheath tumours, high-grade gliomas and melanomas — [PMID:25119042](https://pubmed.ncbi.nlm.nih.gov/25119042/)
- suz12 inactivation accelerates MPNST onset and broadens the tumour spectrum in nf1/p53-deficient zebrafish — [PMID:32651197](https://pubmed.ncbi.nlm.nih.gov/32651197/)
- *Eed* haploinsufficiency induces haematopoietic dysplasia and, with Evi1 over-expression, leukaemia in mice — a dose-dependent tumour-suppressor phenotype for EED itself — [PMID:27432459](https://pubmed.ncbi.nlm.nih.gov/27432459/)
- Ras-driven EED degradation depletes H3K27me3 and drives aggressive, metastatic squamous cell carcinoma; reintroducing EED suppresses tumour growth — [PMID:42443217](https://pubmed.ncbi.nlm.nih.gov/42443217/)

**Refuting**

- shRNA suppression of *Eed* (or *Suz12*, or *Ezh1/Ezh2*) caused proliferation arrest and differentiation of MLL-AF9;Nras(G12D) leukaemia cells with minimal effect on non-transformed haematopoietic lines — PRC2 is *required* here, so losing EED is the opposite of what the tumour selects for — [PMID:22469984](https://pubmed.ncbi.nlm.nih.gov/22469984/)
- Allosteric inhibition of EED at its H3K27me3 pocket abolishes PRC2 activity and regresses human lymphoma xenografts — [PMID:28135235](https://pubmed.ncbi.nlm.nih.gov/28135235/)
- A second allosteric EED binder suppressed lymphoma xenografts and syngeneic colon tumours, the latter an adult solid setting — [PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/)
- Combined high EZH2 with SUZ12/EED expression — over-expression, not loss — was associated with short overall survival in cholangiocarcinoma — [PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/)

`mixed` with `high` confidence, because both sides are solid and they are not reconcilable into one sign. Note that the two arms are tested at different levels — mutation/degradation on the supporting side, RNAi/pharmacology and immunohistochemistry on the refuting side — but both speak to the same question a panel asks: does losing EED help this tumour? In MPNST and squamous carcinoma, yes. In MLL-rearranged leukaemia, lymphoma and at least some carcinomas, no. The flags cannot tell these apart, so the tumour type has to.

### deletion — mixed (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- EED loss (as part of recurrent PRC2 inactivation) in the great majority of MPNSTs, with functional rescue on restoring the subunit — [PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)
- EED loss drives aggressive squamous cell carcinoma, and restoring EED suppresses it — [PMID:42443217](https://pubmed.ncbi.nlm.nih.gov/42443217/)

**Refuting**

- The same dependency evidence applies: EED is required in MLL-AF9 leukaemia — [PMID:22469984](https://pubmed.ncbi.nlm.nih.gov/22469984/) — and EED inhibition shrinks lymphoma and colon tumours — [PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/)

`mixed` at `moderate` confidence rather than high: no cohort specifically quantifies recurrent homozygous EED *deletion* as a driver event in any tumour type, so the supporting side rests on EED loss by mixed mechanisms, and the refuting side is contextual rather than deletion-specific.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No recurrent somatic EED hotspot position has been published in any tumour type. Every somatic EED event in the literature reviewed here is loss of function distributed across the gene, or loss of the protein without a coding change at all. There is a germline hotspot signal — constitutional EED variants in Cohen-Gibson syndrome cluster, and are partial loss of function ([PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/)) — but a germline developmental-syndrome cluster is not a somatic cancer hotspot and must not be read as one. Confidence is `moderate` because the absence is informative: a gene whose only published mechanism is loss of function should not be expected to have an activating hotspot.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way as a somatic driver class.

No cohort establishes recurrent somatic EED missense as a driver. The MPNST series describes the EED/SUZ12 events as loss-of-function alterations without isolating missense as a selected class ([PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)). The only well-characterised EED missense variants are constitutional and hypomorphic ([PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/)), which tells a curator what a damaging EED missense does but not that somatic ones are selected in tumours. Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is the relevant caution for reading any frequency-based missense signal in this gene.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No study of structural-variant breakpoints within the EED gene body was found, under the symbol or any alias. The flag is mechanistically plausible for a gene inactivated by loss of function, but nothing tests it for EED specifically.

## Evidence against

Searched deliberately, and for this gene the counter-evidence is the most important part of the file rather than an empty column. Four distinct lines argue that losing EED is not generally tumour-promoting: PRC2 is a maintenance requirement in MLL-fusion leukaemia, where suppressing Eed arrests proliferation and forces differentiation ([PMID:22469984](https://pubmed.ncbi.nlm.nih.gov/22469984/)); two independent allosteric inhibitors that bind EED's own H3K27me3 pocket regress lymphoma and colon tumours in vivo ([PMID:28135235](https://pubmed.ncbi.nlm.nih.gov/28135235/), [PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/)); EED over-expression rather than loss marks poor survival in cholangiocarcinoma ([PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/)); and the field's own framing calls PRC2's role in cancer dichotomous ([PMID:25119042](https://pubmed.ncbi.nlm.nih.gov/25119042/)).

What was *not* found is any paper arguing that the MPNST finding is artefactual, or that EED recurrence there is a frequency artefact. Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not apply: the MPNST evidence is not frequency alone but recurrence at 70–92% with functional rescue in a cell line.

**Aliases searched.** NCBI lists **WAIT1** and **COGIS** for EED, and the spelled-out name is *embryonic ectoderm development*. `WAIT1[Title] OR WAIT-1[Title]` returns five records: the 1998 paper that named the protein for its interaction with β7-integrin cytoplasmic tails, three irrelevant hits on the English words "wait 1", and a PINK1/EED paper — which a check of the surrounding records showed has been **retracted**, so it was excluded rather than cited. That is worth recording: alias searching widens the net onto withdrawn work as well as useful work, and the retraction notice is only visible if you look. **COGIS** is the disease alias, Cohen-Gibson syndrome, and it is where the alias pass paid off: it leads to the germline EED overgrowth literature and the PRC2 overgrowth-syndrome review ([PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/)), which no somatic-cancer query returns. The bare symbol without `[Title]` was also run — `EED` unrestricted maps broadly and, combined with oncogenic/overexpression terms and with PRC2 plus leukaemia/lymphoma, is what surfaced the squamous cell carcinoma, cholangiocarcinoma, murine haploinsufficiency and MLL-AF9 dependency papers that the previous single-symbol review did not have. Guarding against the reverse error: the three-letter string `EED` collides with "environmental enteric dysfunction" and with ordinary text, and PRC2 papers frequently discuss EZH2 or SUZ12 rather than EED; only papers making a claim about EED itself, or explicitly about PRC2 as a complex, were used, and claims resting on SUZ12 alone are labelled as such in the text.

## Sources

Resolved through PubMed on 2026-12-04; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | PRC2 is recurrently inactivated through EED or SUZ12 loss in malignant peripheral nerve sheath tumors. *Nat Genet* | 2014 | [PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/) · [doi](https://doi.org/10.1038/ng.3095) |
| 2 | Somatic mutations of SUZ12 in malignant peripheral nerve sheath tumors. *Nat Genet* | 2014 | [PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/) · [doi](https://doi.org/10.1038/ng.3116) |
| 3 | PRC2 loss amplifies Ras-driven transcription and confers sensitivity to BRD4-based therapies. *Nature* | 2014 | [PMID:25119042](https://pubmed.ncbi.nlm.nih.gov/25119042/) · [doi](https://doi.org/10.1038/nature13561) |
| 4 | suz12 inactivation in p53- and nf1-deficient zebrafish accelerates the onset of malignant peripheral nerve sheath tumors and expands the spectrum of tumor types. *Dis Model Mech* | 2020 | [PMID:32651197](https://pubmed.ncbi.nlm.nih.gov/32651197/) · [doi](https://doi.org/10.1242/dmm.042341) |
| 5 | Oncogenic Ras drives EED degradation and PRC2 dysfunction to promote aggressive squamous cell carcinoma. *Nat Commun* | 2026 | [PMID:42443217](https://pubmed.ncbi.nlm.nih.gov/42443217/) · [doi](https://doi.org/10.1038/s41467-026-75529-0) |
| 6 | Maintenance of the functional integrity of mouse hematopoiesis by EED and promotion of leukemogenesis by EED haploinsufficiency. *Sci Rep* | 2016 | [PMID:27432459](https://pubmed.ncbi.nlm.nih.gov/27432459/) · [doi](https://doi.org/10.1038/srep29454) |
| 7 | The Polycomb complex PRC2 supports aberrant self-renewal in a mouse model of MLL-AF9;Nras(G12D) acute myeloid leukemia. *Oncogene* | 2013 | [PMID:22469984](https://pubmed.ncbi.nlm.nih.gov/22469984/) · [doi](https://doi.org/10.1038/onc.2012.110) |
| 8 | Overexpression of polycomb repressive complex 2 key components EZH2/SUZ12/EED as an unfavorable prognostic marker in cholangiocarcinoma. *Pathol Res Pract* | 2019 | [PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/) · [doi](https://doi.org/10.1016/j.prp.2019.152451) |
| 9 | An allosteric PRC2 inhibitor targeting the H3K27me3 binding pocket of EED. *Nat Chem Biol* | 2017 | [PMID:28135235](https://pubmed.ncbi.nlm.nih.gov/28135235/) · [doi](https://doi.org/10.1038/nchembio.2304) |
| 10 | An Allosteric PRC2 Inhibitor Targeting EED Suppresses Tumor Progression by Modulating the Immune Response. *Cancer Res* | 2019 | [PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/) · [doi](https://doi.org/10.1158/0008-5472.CAN-19-0428) |
| 11 | PRC2-complex related dysfunction in overgrowth syndromes: A review of EZH2, EED, and SUZ12 and their syndromic phenotypes. *Am J Med Genet C Semin Med Genet* | 2019 | [PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/) · [doi](https://doi.org/10.1002/ajmg.c.31754) |
| 12 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 13 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 14 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "EED",
  "hgnc_id": "HGNC:3188",
  "aliases": [
    "WAIT1",
    "WAIT-1",
    "COGIS",
    "embryonic ectoderm development",
    "hEED"
  ],
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "EED is a core PRC2 subunit whose loss is the defining lesion of malignant peripheral nerve sheath tumour and, newly, drives aggressive squamous cell carcinoma — but PRC2 is a required dependency in other tumours, EED over-expression marks poor survival in cholangiocarcinoma, and allosteric EED inhibitors shrink lymphoma and colon tumours. The gene matters; its sign depends on the tumour type, and all six panels assert a single one.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "malignant peripheral nerve sheath tumour",
        "squamous cell carcinoma",
        "cholangiocarcinoma"
      ],
      "note": "tsg applies to the loss-of-function events the panels flag, established in MPNST (92% PRC2 inactivation with functional rescue) and extended to squamous cell carcinoma via Ras-driven EED degradation; onco describes a separate over-expression/dependency axis that these flags do not capture and that an EED mutation call must not be read as evidence of."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists EED in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that EED has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric cohort establishes EED as a driver under the symbol or any alias, and EED is absent from the 149 putative driver genes of the childhood pan-cancer landscape; the ITCC entry is the adult call carried across. Germline EED hypomorphs cause Cohen-Gibson overgrowth syndrome, which is not itself a documented tumour predisposition."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:25240281",
        "PMID:25305755",
        "PMID:25119042",
        "PMID:32651197",
        "PMID:27432459",
        "PMID:42443217"
      ],
      "refuting": [
        "PMID:22469984",
        "PMID:28135235",
        "PMID:31395608",
        "PMID:31126817"
      ],
      "note": "EED loss of function drives MPNST, squamous cell carcinoma and (at haploinsufficiency) murine leukaemogenesis; in MLL-rearranged leukaemia, lymphoma and some carcinomas PRC2 is instead required, and EED inhibition is antitumour. Both sides are solid and the flags cannot distinguish them, so the tumour type must."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:25240281",
        "PMID:42443217"
      ],
      "refuting": [
        "PMID:22469984",
        "PMID:31395608"
      ],
      "note": "EED loss is causal in MPNST and squamous cell carcinoma with rescue on restoration, but no cohort quantifies recurrent homozygous EED deletion specifically, and the dependency evidence points the other way in other entities."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic EED hotspot has been published in any tumour type; every somatic event reported is loss of function, or loss of the protein with no coding change. The germline Cohen-Gibson variant cluster is constitutional and hypomorphic and is not a somatic hotspot."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort establishes recurrent somatic EED missense as a selected driver class; the only well-characterised EED missense variants are constitutional partial loss-of-function alleles causing overgrowth syndrome."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study of structural-variant breakpoints in the EED gene body was found under the symbol or any alias."
    }
  ],
  "panel_claims": {
    "gene": "EED",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.2.0",
        "name": "Hartwig_AS",
        "version": "2.2.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.2.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.3.0",
        "name": "Hartwig_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.3.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-3.0.0",
        "name": "Hartwig_AS",
        "version": "3.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-3.0.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "TRUE"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "TRUE",
              "reportSplice": "TRUE"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "TRUE"
            }
          }
        ]
      },
      {
        "panel": "tso500-2.3.0",
        "name": "TSO500_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "illumina",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/illumina/tso500-2.3.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "itcc-pedcan",
        "name": "ITCC_PEAD",
        "version": "1.0.0",
        "group": "paediatric",
        "vendor": "itcc",
        "creator": "ITCC",
        "file": "paediatric/itcc/itcc-pedcan.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "TRUE"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "TRUE",
              "reportSplice": "TRUE"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "TRUE"
            }
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-2.0.0",
          "hartwig-wgts-panel-2.2.0",
          "hartwig-wgts-panel-2.3.0",
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
        ],
        "classes": [
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:25240281",
      "type": "publication",
      "title": "PRC2 is recurrently inactivated through EED or SUZ12 loss in malignant peripheral nerve sheath tumors.",
      "journal": "Nat Genet",
      "year": 2014,
      "pmid": "25240281",
      "doi": "10.1038/ng.3095",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25240281/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25305755",
      "type": "publication",
      "title": "Somatic mutations of SUZ12 in malignant peripheral nerve sheath tumors.",
      "journal": "Nat Genet",
      "year": 2014,
      "pmid": "25305755",
      "doi": "10.1038/ng.3116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25305755/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25119042",
      "type": "publication",
      "title": "PRC2 loss amplifies Ras-driven transcription and confers sensitivity to BRD4-based therapies.",
      "journal": "Nature",
      "year": 2014,
      "pmid": "25119042",
      "doi": "10.1038/nature13561",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25119042/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32651197",
      "type": "publication",
      "title": "suz12 inactivation in p53- and nf1-deficient zebrafish accelerates the onset of malignant peripheral nerve sheath tumors and expands the spectrum of tumor types.",
      "journal": "Dis Model Mech",
      "year": 2020,
      "pmid": "32651197",
      "doi": "10.1242/dmm.042341",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32651197/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:42443217",
      "type": "publication",
      "title": "Oncogenic Ras drives EED degradation and PRC2 dysfunction to promote aggressive squamous cell carcinoma.",
      "journal": "Nat Commun",
      "year": 2026,
      "pmid": "42443217",
      "doi": "10.1038/s41467-026-75529-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42443217/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27432459",
      "type": "publication",
      "title": "Maintenance of the functional integrity of mouse hematopoiesis by EED and promotion of leukemogenesis by EED haploinsufficiency.",
      "journal": "Sci Rep",
      "year": 2016,
      "pmid": "27432459",
      "doi": "10.1038/srep29454",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27432459/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22469984",
      "type": "publication",
      "title": "The Polycomb complex PRC2 supports aberrant self-renewal in a mouse model of MLL-AF9;Nras(G12D) acute myeloid leukemia.",
      "journal": "Oncogene",
      "year": 2013,
      "pmid": "22469984",
      "doi": "10.1038/onc.2012.110",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22469984/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31126817",
      "type": "publication",
      "title": "Overexpression of polycomb repressive complex 2 key components EZH2/SUZ12/EED as an unfavorable prognostic marker in cholangiocarcinoma.",
      "journal": "Pathol Res Pract",
      "year": 2019,
      "pmid": "31126817",
      "doi": "10.1016/j.prp.2019.152451",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31126817/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28135235",
      "type": "publication",
      "title": "An allosteric PRC2 inhibitor targeting the H3K27me3 binding pocket of EED.",
      "journal": "Nat Chem Biol",
      "year": 2017,
      "pmid": "28135235",
      "doi": "10.1038/nchembio.2304",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28135235/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31395608",
      "type": "publication",
      "title": "An Allosteric PRC2 Inhibitor Targeting EED Suppresses Tumor Progression by Modulating the Immune Response.",
      "journal": "Cancer Res",
      "year": 2019,
      "pmid": "31395608",
      "doi": "10.1158/0008-5472.CAN-19-0428",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31395608/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31724824",
      "type": "publication",
      "title": "PRC2-complex related dysfunction in overgrowth syndromes: A review of EZH2, EED, and SUZ12 and their syndromic phenotypes.",
      "journal": "Am J Med Genet C Semin Med Genet",
      "year": 2019,
      "pmid": "31724824",
      "doi": "10.1002/ajmg.c.31754",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31724824/",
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
