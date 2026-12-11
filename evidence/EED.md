# EED — evidence as a cancer driver

EED encodes a core subunit of Polycomb repressive complex 2 (PRC2), the complex that places the repressive H3K27me3 mark. Six panels in this repository list it, all as a tumour suppressor with the same five event flags. This re-review widened the search to the gene's aliases, and the result is a **change of verdict from `likely` to `mixed-signals`** — not because EED's importance in cancer is in doubt, but because its *sign* is. PRC2 loss is the defining lesion of malignant peripheral nerve sheath tumour (MPNST), and EED loss has now also been shown to drive aggressive squamous cell carcinoma and, at haploinsufficiency, murine leukaemogenesis. In the same breath, PRC2 is a required dependency in other tumours — suppressing EED arrests MLL-AF9 leukaemia cells — EED over-expression marks poor survival in cholangiocarcinoma, and EED is the binding site of a class of allosteric PRC2 inhibitors developed *because* blocking it shrinks tumours.

The field says this itself. One of the papers already in this file opens: PRC2 "exerts oncogenic effects in many tumour types. However, loss-of-function mutations in PRC2 components occur in a subset of haematopoietic malignancies, suggesting that this complex plays a dichotomous and poorly understood role in cancer."

The practical consequence for the panels: an EED loss-of-function call means "driver" only once the tumour type is known, and the six panels assert a single sign across all adult solid tumours and all paediatric cancer.

**Re-reviewed 2026-12-08.** The verdict is unchanged, but the haematological row is no longer blank. The earlier pass marked that group "not reviewed" because no panel here lists EED in it; this pass searched it, and found the same two-sided picture — EED named among the recurrently inactivated histone-modifying genes in early T-cell precursor ALL, against an EED dependency in MLL-rearranged leukaemia and the lymphoma xenograft work the whole EED-inhibitor drug class rests on. Both MSK-IMPACT Heme and FoundationOne Heme carry EED, and no panel in this repository does.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. NCG carries it as a known cancer driver and six further sources list it. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | ONCO/TSG | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 5 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — TSG where the lesion is loss of function; ONCO on a separate axis (moderate confidence)

**The tumour-suppressor arm is strong and now broader than MPNST.** Comprehensive genomic profiling of MPNSTs found loss-of-function somatic alterations of the PRC2 components EED or SUZ12 in 92% of sporadic, 70% of NF1-associated and 90% of radiotherapy-associated tumours; those tumours showed complete loss of H3K27me3 and aberrant transcriptional activation of multiple PRC2-repressed homeobox master regulators, and introducing the lost PRC2 component into a PRC2-deficient MPNST cell line restored H3K27me3 and decreased cell growth ([PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)). That is recurrence plus functional rescue, which is as good as this kind of evidence gets.

Two independent lines support the same mechanism through EED's partner subunit: targeted and genome-wide sequencing of 50 MPNSTs found somatic SUZ12 mutations in 16 tumours and in none of the neurofibromas tested ([PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/)), and mouse and cellular modelling showed SUZ12 acting as a tumour suppressor in peripheral nerve sheath tumours, high-grade gliomas and melanomas by cooperating with NF1 mutation and amplifying Ras-driven transcription ([PMID:25119042](https://pubmed.ncbi.nlm.nih.gov/25119042/)). A zebrafish model confirmed that suz12 inactivation on an nf1/p53-deficient background accelerates MPNST onset and broadens the tumour spectrum to leukaemia, soft tissue sarcoma and pancreatic adenocarcinoma ([PMID:32651197](https://pubmed.ncbi.nlm.nih.gov/32651197/)).

**New in this pass, and specific to EED rather than to SUZ12:** in squamous cell carcinoma, EZH2 is elevated yet H3K27me3 is profoundly reduced, and the resolution is that oncogenic Ras signalling causes **degradation of EED**, destabilising PRC2 and depleting H3K27me3; loss of EED reprograms keratinocytes into an aggressive tumour-specific state and drives metastasis, and reintroducing EED suppresses tumour growth ([PMID:42443217](https://pubmed.ncbi.nlm.nih.gov/42443217/)). This matters for a panel in two ways. It extends the EED-as-suppressor argument from a rare sarcoma into a common epithelial malignancy, which is the setting a pan-solid panel actually sees. And it is a **protein-degradation** mechanism — no DNA lesion, invisible to every flag the panels set.

**The oncogenic arm is real but sits on a different axis.** Immunohistochemistry in 40 cholangiocarcinomas found combined high expression of EZH2 with SUZ12/EED associated with short overall survival ([PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/)) — over-expression, not loss, marking the bad outcome. And EED is the target of a drug class built on PRC2 dependency: EED226 binds the H3K27me3 pocket of EED, induces a conformational change that abolishes PRC2 activity, and regresses human lymphoma xenografts, including PRC2 carrying an EZH2 protein resistant to SAM-competitive inhibitors ([PMID:28135235](https://pubmed.ncbi.nlm.nih.gov/28135235/)); a second allosteric EED binder suppressed lymphoma xenografts and syngeneic colon tumours while increasing CD8+ T-cell infiltration ([PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/)). In those tumours, EED function is what the cancer needs.

So `classes` for adult solid tumours is recorded as **both** `tsg` and `onco`. The honest reading is not that the panels are wrong, but that the two labels apply to different events: `tsg` to the loss-of-function events the panels flag, in MPNST and squamous carcinoma; `onco` to an over-expression/dependency axis that no flag on these panels captures and that a reporter should not infer from an EED mutation call.

Confidence is `moderate`, not high, for the usual scope reason: outside MPNST and now SCC, nothing establishes EED as a mutational driver in the common adult carcinomas, and EED does not appear among the driver genes reported in the metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)).

### Haematological — TSG and ONCO, the same dichotomy as in solid tumours (moderate confidence)

No panel in this repository lists EED in the haematological group, so nothing here was under test. The earlier pass left this row unreviewed; that was the wrong call and this pass fixes it, because PRC2 components in T-lineage leukaemia are one of the named traps — a gene can look like a pure solid-tumour gene under its own symbol while carrying a substantial blood-cancer literature under the complex's name. EED has one, and it runs in both directions, exactly as it does in solid tumours.

**The tumour-suppressor arm is a cohort finding, not an inference.** Whole-genome sequencing of 12 early T-cell precursor acute lymphoblastic leukaemias, with the resulting mutations assessed across 94 further T-ALL cases, found inactivating lesions in histone-modifying genes in 48% of cases, and the genes named are *EZH2, EED, SUZ12, SETD2* and *EP300* — EED is listed by name among the recurrently inactivated genes ([PMID:22237106](https://pubmed.ncbi.nlm.nih.gov/22237106/)). The complex-level work points the same way: loss-of-function mutations and deletions of EZH2 and SUZ12 occur in 25% of T-ALLs, and activated NOTCH1 antagonises PRC2 to strip H3K27me3, which the authors read as a tumour-suppressor role for PRC2 in human leukaemia ([PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/)). For EED specifically there is also a dose-dependent mouse phenotype already cited in this file: *Eed* haploinsufficiency induces haematopoietic dysplasia and, with Evi1 over-expression, leukaemia ([PMID:27432459](https://pubmed.ncbi.nlm.nih.gov/27432459/)).

**The oncogenic arm is the dependency, and it is almost entirely haematological.** Suppressing *Eed* arrests MLL-AF9;Nras(G12D) leukaemia cells and forces differentiation, with little effect on non-transformed haematopoietic lines ([PMID:22469984](https://pubmed.ncbi.nlm.nih.gov/22469984/)) — PRC2 is required there, so losing EED is the opposite of what the tumour selects for. And the EED-targeted drug class was built on lymphoma: EED226 abolishes PRC2 activity through the H3K27me3 pocket and regresses human lymphoma xenografts, including PRC2 bearing an EZH2 resistant to SAM-competitive inhibitors ([PMID:28135235](https://pubmed.ncbi.nlm.nih.gov/28135235/)), a second allosteric binder suppressed lymphoma xenografts ([PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/)), and a later structure-based series reached near-complete tumour growth inhibition in a KARPAS422 lymphoma xenograft on oral dosing ([PMID:36580346](https://pubmed.ncbi.nlm.nih.gov/36580346/)).

So the haematological row carries `tsg` and `onco` together, at moderate confidence, and the disease split is informative: **loss in T-lineage ALL, dependency in MLL-rearranged AML and in germinal-centre lymphoma.** Two practical consequences. First, both MSK-IMPACT Heme and FoundationOne Heme carry EED, so other groups do report it in blood cancers — this repository has no haematological panel listing it, which is a gap worth raising rather than a deliberate exclusion. Second, `treatment` is deliberately *not* recorded here: the EED inhibitors are preclinical and the gene's status selects nobody, so this is a dependency shown in xenografts, not a therapeutic claim at the standard the class requires.

### Paediatric — TSG (low confidence), carried over rather than established

No paediatric cohort reporting recurrent EED alteration was found, under the symbol or under any alias. The paediatric pan-cancer landscape of 961 tumours separates its cases using 149 putative driver genes and does not report EED among them ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). MPNST does occur in children with NF1, so the adult mechanism plausibly applies, but plausible is not published: the paediatric entry is the adult call carried across, and should be labelled as such.

One paediatric-adjacent finding did come out of the alias pass and deserves recording even though it is not a cancer claim. **COGIS**, the NCBI alias, stands for Cohen-Gibson syndrome: germline heterozygous **partial loss-of-function** variants in EED cause overgrowth with intellectual disability, macrocephaly and advanced bone age, the EED counterpart of EZH2-associated Weaver syndrome ([PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/)). Two things follow. First, it is independent evidence that EED missense variants can be functionally consequential and that their direction is *hypofunction*, which is consistent with the TSG call. Second, nothing in that review establishes a tumour risk for Cohen-Gibson, so it is not grounds for a germline flag — it is context, and is recorded here so that a later reviewer does not mistake a constitutional EED variant for a somatic driver.

## Events

### truncating — mixed (high)

Groups: adult_solid, paediatric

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

Groups: adult_solid, paediatric

**Supporting**

- EED loss (as part of recurrent PRC2 inactivation) in the great majority of MPNSTs, with functional rescue on restoring the subunit — [PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)
- EED loss drives aggressive squamous cell carcinoma, and restoring EED suppresses it — [PMID:42443217](https://pubmed.ncbi.nlm.nih.gov/42443217/)

**Refuting**

- The same dependency evidence applies: EED is required in MLL-AF9 leukaemia — [PMID:22469984](https://pubmed.ncbi.nlm.nih.gov/22469984/) — and EED inhibition shrinks lymphoma and colon tumours — [PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/)

`mixed` at `moderate` confidence rather than high: no cohort specifically quantifies recurrent homozygous EED *deletion* as a driver event in any tumour type, so the supporting side rests on EED loss by mixed mechanisms, and the refuting side is contextual rather than deletion-specific.

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No recurrent somatic EED hotspot position has been published in any tumour type. Every somatic EED event in the literature reviewed here is loss of function distributed across the gene, or loss of the protein without a coding change at all. There is a germline hotspot signal — constitutional EED variants in Cohen-Gibson syndrome cluster, and are partial loss of function ([PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/)) — but a germline developmental-syndrome cluster is not a somatic cancer hotspot and must not be read as one. Confidence is `moderate` because the absence is informative: a gene whose only published mechanism is loss of function should not be expected to have an activating hotspot.

### missense — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way as a somatic driver class.

No cohort establishes recurrent somatic EED missense as a driver. The MPNST series describes the EED/SUZ12 events as loss-of-function alterations without isolating missense as a selected class ([PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)). The only well-characterised EED missense variants are constitutional and hypomorphic ([PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/)), which tells a curator what a damaging EED missense does but not that somatic ones are selected in tumours. Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is the relevant caution for reading any frequency-based missense signal in this gene.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No study of structural-variant breakpoints within the EED gene body was found, under the symbol or any alias. The flag is mechanistically plausible for a gene inactivated by loss of function, but nothing tests it for EED specifically.

## Evidence against

Searched deliberately, and for this gene the counter-evidence is the most important part of the file rather than an empty column. Four distinct lines argue that losing EED is not generally tumour-promoting: PRC2 is a maintenance requirement in MLL-fusion leukaemia, where suppressing Eed arrests proliferation and forces differentiation ([PMID:22469984](https://pubmed.ncbi.nlm.nih.gov/22469984/)); two independent allosteric inhibitors that bind EED's own H3K27me3 pocket regress lymphoma and colon tumours in vivo ([PMID:28135235](https://pubmed.ncbi.nlm.nih.gov/28135235/), [PMID:31395608](https://pubmed.ncbi.nlm.nih.gov/31395608/)); EED over-expression rather than loss marks poor survival in cholangiocarcinoma ([PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/)); and the field's own framing calls PRC2's role in cancer dichotomous ([PMID:25119042](https://pubmed.ncbi.nlm.nih.gov/25119042/)).

What was *not* found is any paper arguing that the MPNST finding is artefactual, or that EED recurrence there is a frequency artefact. Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not apply: the MPNST evidence is not frequency alone but recurrence at 70–92% with functional rescue in a cell line.

**Aliases searched.** NCBI lists **WAIT1** and **COGIS** for EED, and the spelled-out name is *embryonic ectoderm development*. `WAIT1[Title] OR WAIT-1[Title]` returns five records: the 1998 paper that named the protein for its interaction with β7-integrin cytoplasmic tails, three irrelevant hits on the English words "wait 1", and a PINK1/EED paper — which a check of the surrounding records showed has been **retracted**, so it was excluded rather than cited. That is worth recording: alias searching widens the net onto withdrawn work as well as useful work, and the retraction notice is only visible if you look. **COGIS** is the disease alias, Cohen-Gibson syndrome, and it is where the alias pass paid off: it leads to the germline EED overgrowth literature and the PRC2 overgrowth-syndrome review ([PMID:31724824](https://pubmed.ncbi.nlm.nih.gov/31724824/)), which no somatic-cancer query returns. The bare symbol without `[Title]` was also run — `EED` unrestricted maps broadly and, combined with oncogenic/overexpression terms and with PRC2 plus leukaemia/lymphoma, is what surfaced the squamous cell carcinoma, cholangiocarcinoma, murine haploinsufficiency and MLL-AF9 dependency papers that the previous single-symbol review did not have. Guarding against the reverse error: the three-letter string `EED` collides with "environmental enteric dysfunction" and with ordinary text, and PRC2 papers frequently discuss EZH2 or SUZ12 rather than EED; only papers making a claim about EED itself, or explicitly about PRC2 as a complex, were used, and claims resting on SUZ12 alone are labelled as such in the text.

## Sources

Resolved through PubMed on 2026-12-04 (1-14) and on 2026-12-08 (15-17, the haematological review); titles, journals, years and DOIs are as the API returned them. Row 5 was re-resolved on 2026-12-08 and confirmed. Curated resources are recorded under *Resource coverage* above rather than as cited sources.

**Aliases searched.** NCBI Gene GeneID:8726 gives `COGIS`, `HEED` and `WAIT1`.

| Alias | Query | Records | What came back |
| --- | --- | --- | --- |
| `HEED` / `WAIT1` / `COGIS` | `(HEED[Title] OR WAIT1[Title] OR COGIS[Title])` | 216 | Overwhelmingly the English word "heed". |
| same, narrowed | `... AND (cancer OR tumor OR tumour OR leukemia OR polycomb)[Title]` | 5 | Only one is about this gene — a PINK1/EED-WAIT1 interaction paper ([PMID:23959866](https://pubmed.ncbi.nlm.nih.gov/23959866/)) that was **retracted** in 2014 ([PMID:25331905](https://pubmed.ncbi.nlm.nih.gov/25331905/)). The rest are ovarian-cancer editorials using "heed" as a verb. |
| `COGIS` | — | — | Cohen-Gibson syndrome, covered in the paediatric section; a constitutional overgrowth phenotype, not a cancer literature. |

The alias pass found no EED cancer literature outside the approved symbol, and found one retracted paper that a careless reviewer could have cited.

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
| 15 | The genetic basis of early T-cell precursor acute lymphoblastic leukaemia. *Nature* | 2012 | [PMID:22237106](https://pubmed.ncbi.nlm.nih.gov/22237106/) · [doi](https://doi.org/10.1038/nature10725) |
| 16 | Genetic inactivation of the polycomb repressive complex 2 in T cell acute lymphoblastic leukemia. *Nat Med* | 2012 | [PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/) · [doi](https://doi.org/10.1038/nm.2651) |
| 17 | Structure-Based Design of the Indole-Substituted Triazolopyrimidines as New EED-H3K27me3 Inhibitors for the Treatment of Lymphoma. *J Med Chem* | 2023 | [PMID:36580346](https://pubmed.ncbi.nlm.nih.gov/36580346/) · [doi](https://doi.org/10.1021/acs.jmedchem.2c02028) |
| 18 | PINK1 regulates histone H3 trimethylation and gene expression by interaction with the polycomb protein EED/WAIT1. *Proc Natl Acad Sci U S A* — **retracted** | 2013 | [PMID:23959866](https://pubmed.ncbi.nlm.nih.gov/23959866/) · [doi](https://doi.org/10.1073/pnas.1216844110) |
| 19 | Retraction for Berthier et al., PINK1 regulates histone H3 trimethylation and gene expression by interaction with the polycomb protein EED/WAIT1. *Proc Natl Acad Sci U S A* | 2014 | [PMID:25331905](https://pubmed.ncbi.nlm.nih.gov/25331905/) · [doi](https://doi.org/10.1073/pnas.1419356111) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "EED",
  "hgnc_id": "HGNC:3188",
  "aliases": [
    "COGIS",
    "HEED",
    "hEED",
    "WAIT1",
    "WAIT-1",
    "embryonic ectoderm development"
  ],
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "EED is carried by NCG as a known cancer driver and by six further sources, so it is established as cancer-associated. It is a core PRC2 subunit whose loss is the defining lesion of malignant peripheral nerve sheath tumour and, newly, drives aggressive squamous cell carcinoma - but PRC2 is a required dependency in other tumours, EED over-expression marks poor survival in cholangiocarcinoma, and allosteric EED inhibitors shrink lymphoma and colon tumours. The gene matters; its sign depends on the tumour type, and all six panels assert a single one. That is a reporting-rule problem per cancer type, and it is what this file records.",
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
      "classes": [
        "tsg",
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "early T-cell precursor acute lymphoblastic leukaemia",
        "T-cell acute lymphoblastic leukaemia",
        "MLL-rearranged acute myeloid leukaemia",
        "germinal-centre B-cell lymphoma"
      ],
      "note": "Reviewed this pass rather than carried as a gap: EED is named among the recurrently inactivated histone-modifying genes in 48% of early T-cell precursor ALL (PMID:22237106), PRC2 loss-of-function occurs in 25% of T-ALL (PMID:22237151), and Eed haploinsufficiency drives murine leukaemogenesis (PMID:27432459) — the tsg arm. The onco arm is a dependency: suppressing Eed arrests MLL-AF9 leukaemia (PMID:22469984) and allosteric EED inhibitors regress lymphoma xenografts (PMID:28135235, PMID:36580346). `treatment` is deliberately not recorded, because those inhibitors are preclinical and no EED assay selects who is treated."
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
      "note": "No paediatric cohort establishes EED as a driver under the symbol or any alias, and EED is absent from the 149 putative driver genes of the childhood pan-cancer landscape; the paediatric entry is the adult call carried across. Germline EED hypomorphs cause Cohen-Gibson overgrowth syndrome, which is not itself a documented tumour predisposition."
    }
  ],
  "events": [
    {
      "event": "truncating",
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
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 5 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "status": "unchecked",
      "role": "",
      "detail": "the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "role": "TSG",
      "detail": "Gene Type: TSG",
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
      "role": "",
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
    },
    {
      "id": "PMID:22237106",
      "type": "publication",
      "title": "The genetic basis of early T-cell precursor acute lymphoblastic leukaemia.",
      "journal": "Nature",
      "year": 2012,
      "pmid": "22237106",
      "doi": "10.1038/nature10725",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22237106/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22237151",
      "type": "publication",
      "title": "Genetic inactivation of the polycomb repressive complex 2 in T cell acute lymphoblastic leukemia.",
      "journal": "Nature medicine",
      "year": 2012,
      "pmid": "22237151",
      "doi": "10.1038/nm.2651",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22237151/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36580346",
      "type": "publication",
      "title": "Structure-Based Design of the Indole-Substituted Triazolopyrimidines as New EED-H3K27me3 Inhibitors for the Treatment of Lymphoma.",
      "journal": "Journal of medicinal chemistry",
      "year": 2023,
      "pmid": "36580346",
      "doi": "10.1021/acs.jmedchem.2c02028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36580346/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23959866",
      "type": "publication",
      "title": "PINK1 regulates histone H3 trimethylation and gene expression by interaction with the polycomb protein EED/WAIT1.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2013,
      "pmid": "23959866",
      "doi": "10.1073/pnas.1216844110",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23959866/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25331905",
      "type": "publication",
      "title": "Retraction for Berthier et al., PINK1 regulates histone H3 trimethylation and gene expression by interaction with the polycomb protein EED/WAIT1.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2014,
      "pmid": "25331905",
      "doi": "10.1073/pnas.1419356111",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25331905/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ],
  "aliases_source": "NCBI Gene GeneID:8726, read 2026-12-08 (otheraliases: COGIS, HEED, WAIT1; other designations: polycomb protein EED, WD protein associating with integrin cytoplasmic tails 1). All were searched; see the alias table under Sources."
}
```
