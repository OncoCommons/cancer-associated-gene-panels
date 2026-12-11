# CDK6 — evidence as a cancer driver

CDK6 (cyclin dependent kinase 6, 7q21.2, HGNC:1777) is one of the two D-cyclin-dependent kinases that phosphorylate RB1 and release E2F at the G1/S transition — the partner enzyme to CDK4 and the direct target of the INK4 inhibitors CDKN2A, CDKN2B and CDKN2C, four of which are reviewed alongside it in this batch. Eight panels list it and all eight call it ONCO. The evidence supports that, but **not through the event most of them flag first**. CDK6 is activated in cancer by copy gain, by enhancer hijacking from immunoglobulin loci, and by transcriptional upregulation downstream of MLL fusions, Hedgehog signalling and FLT3-ITD — not by point mutation. No recurrent somatic CDK6 hotspot residue has been published, so `hotspot` and `missense`, set by seven of the eight panels, are flags for an event class with no cohort behind it.

The second thing a reader needs is the therapeutic caveat, and it cuts against the intuitive reading. CDK6 is a bona fide drug target — palbociclib, ribociclib and abemaciclib are CDK4/6 inhibitors — so `treatment` is a real class here. But the one trial that tested *CDK6 amplification as the selection biomarker* for a CDK4/6 inhibitor, NCI-MATCH subprotocol Z1C, was negative: among 25 centrally confirmed CDK4- or CDK6-amplified tumours, there was one partial response, and the partial response and all stable disease occurred **only in CDK4-amplified patients** ([PMID:39437014](https://pubmed.ncbi.nlm.nih.gov/39437014/)). In the opposite direction, acquired CDK6 amplification is a demonstrated *resistance* mechanism to those same drugs ([PMID:27748766](https://pubmed.ncbi.nlm.nih.gov/27748766/)). So the treatment role is **target plus resistance determinant**, and explicitly *not* selection: a report that reads "CDK6 amplified, consider a CDK4/6 inhibitor" is not supported by the trial evidence and is arguably backwards.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 13 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 4 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon L65 q=2.89e-07 |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO + treatment, high confidence

CDK6 amplification was first described in human gliomas by two-dimensional genomic DNA separation ([PMID:9102208](https://pubmed.ncbi.nlm.nih.gov/9102208/)) and has since been mapped as the target of recurrent 7q21.2 amplification in primary myxofibrosarcoma, where CDK6 overexpression was an independent adverse prognosticator ([PMID:22476749](https://pubmed.ncbi.nlm.nih.gov/22476749/)). It is recurrently amplified in oesophageal squamous cell carcinoma, where amplification carried prognostic weight ([PMID:37023643](https://pubmed.ncbi.nlm.nih.gov/37023643/), [PMID:24423610](https://pubmed.ncbi.nlm.nih.gov/24423610/)) and in gastric cancer alongside CCNE1 and CCND1 ([PMID:27864121](https://pubmed.ncbi.nlm.nih.gov/27864121/)). The mechanism is not in doubt — CDK6 phosphorylates RB1, and the Kaposi's sarcoma herpesvirus v-cyclin works by stimulating CDK6 to do exactly that in a form resistant to INK4 inhibition ([PMID:9151805](https://pubmed.ncbi.nlm.nih.gov/9151805/)).

The `treatment` class is carried by the approved CDK4/6 inhibitors, and the two citations that matter both constrain how it should be reported. NCI-MATCH Z1C enrolled patients with ≥7 copies of CDK4 or CDK6 and found palbociclib had limited activity, with responses confined to the CDK4-amplified arm ([PMID:39437014](https://pubmed.ncbi.nlm.nih.gov/39437014/)). Acquired CDK6 amplification emerging under abemaciclib (LY2835219) conferred resistance, reduced pRb response, and lowered ER/PR expression, with CDK6 knockdown restoring sensitivity ([PMID:27748766](https://pubmed.ncbi.nlm.nih.gov/27748766/)). The honest statement of the therapeutic role is: CDK6 is the **target**, and CDK6 amplification is a **resistance determinant**; it is not an established **selection** biomarker.

The ONCO call is not in dispute here. What is in dispute is the added loss-of-function and germline reporting — searching found no cancer cohort reporting recurrent somatic CDK6 truncating variants or homozygous deletion as a driver event, and no CDK6 cancer predisposition syndrome. The one published germline CDK6 phenotype is **autosomal-recessive primary microcephaly (MCPH12)**, which is not a cancer predisposition; a copy-number and mutation screen of CDK6 in isolated growth hormone deficiency found no cancer phenotype either ([PMID:21803798](https://pubmed.ncbi.nlm.nih.gov/21803798/)). Those events are recorded below as `untested`.

### Haematological — ONCO (+ treatment), high confidence; **not claimed by any panel here**

This is the gap worth reporting. No panel in this repository lists CDK6 in the haematological group, yet the haematological literature is the strongest evidence that CDK6 is a non-redundant oncogenic dependency rather than a passenger of a 7q amplicon.

MLL-AF9-driven AML cells are "exceptionally reliant" on CDK6 but **not** on its functional homolog CDK4; CDK6 depletion induces myeloid differentiation, the essentiality holds across alternate MLL fusions and in a mouse model, and it is phenocopied by a small-molecule CDK6 inhibitor ([PMID:24764564](https://pubmed.ncbi.nlm.nih.gov/24764564/), with the accompanying commentary at [PMID:24993876](https://pubmed.ncbi.nlm.nih.gov/24993876/)). That is a paralogue-discriminating experiment, which matters in a batch where CDK6 and CDK8 and the three CDKN1/CDKN2 families are all under review: it is specifically *not* evidence about CDK4.

Structurally, CDK6 is an enhancer-hijacking target in indolent B-cell lymphoproliferative disease. Three recurrent translocations — t(7;14)(q21;q32), t(7;22)(q21;q11) and t(2;7)(p11;q21) — juxtapose immunoglobulin enhancers with CDK6 and drive its overexpression; 23 patients with IG::CDK6 juxtaposition had been reported by 2014, 20 of them IGK ([PMID:24726269](https://pubmed.ncbi.nlm.nih.gov/24726269/)). A CDK6::IL3 fusion from t(5;7)(q31;q21) has been reported in immature T-ALL with eosinophilia ([PMID:36285071](https://pubmed.ncbi.nlm.nih.gov/36285071/)). CDK6 dependency is also documented in Ph+ ALL, exploited together with BCL2 ([PMID:29233926](https://pubmed.ncbi.nlm.nih.gov/29233926/)) and in BCR::ABL1+ leukaemia ([PMID:39966356](https://pubmed.ncbi.nlm.nih.gov/39966356/)), and downstream of FLT3-ITD in AML via HCK ([PMID:27323399](https://pubmed.ncbi.nlm.nih.gov/27323399/)).

For a maintainer: if the haematological panel is ever extended, CDK6 has a better case there than in several genes already on it, and the right flags would be `disruption` (the IG translocations) and expression — not hotspot.

### Paediatric — ONCO, moderate confidence

The paediatric ONCO call is supported, chiefly from brain tumours. Matrix-CGH across 47 medulloblastomas identified a confined amplicon at 7q21.2 containing CDK6; immunohistochemistry on 169 medulloblastomas found CDK6 overexpression in 30%, and overexpression correlated with poor prognosis as an **independent** prognostic marker of overall survival on multivariate analysis ([PMID:16314645](https://pubmed.ncbi.nlm.nih.gov/16314645/)). Mechanistically, Hedgehog signalling drives medulloblastoma growth via CDK6 ([PMID:29202464](https://pubmed.ncbi.nlm.nih.gov/29202464/)). Dual CDK4/6 inhibition induces cell-cycle arrest and senescence in neuroblastoma models ([PMID:24045179](https://pubmed.ncbi.nlm.nih.gov/24045179/)), and CDK6 amplification has been reported in a childhood atypical teratoid/rhabdoid tumour ([PMID:37727617](https://pubmed.ncbi.nlm.nih.gov/37727617/), a single case report).

Confidence is `moderate` rather than `high` because the medulloblastoma evidence is prognostic and expression-based rather than a demonstration that the 7q21.2 amplicon is selected for CDK6 in children, and the neuroblastoma work is preclinical. The paediatric panel's hotspot and missense flags have the same problem as the adult ones.

## Events

### amplification — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- CDK6 amplification identified in human gliomas by two-dimensional genomic DNA separation. *Cancer Res* 1997 — [PMID:9102208](https://pubmed.ncbi.nlm.nih.gov/9102208/)
- Recurrent 7q21.2 amplification targets CDK6 in primary myxofibrosarcoma; CDK6 overexpression is an independent adverse prognosticator. *Ann Surg Oncol* 2012 — [PMID:22476749](https://pubmed.ncbi.nlm.nih.gov/22476749/)
- Confined 7q21.2 amplicon containing CDK6 in medulloblastoma; CDK6 overexpression independently predicts poor overall survival. *J Clin Oncol* 2005 — [PMID:16314645](https://pubmed.ncbi.nlm.nih.gov/16314645/)
- CDK6 amplification is prognostically significant in oesophageal squamous cell carcinoma. *Cancer Treat Res Commun* 2023 — [PMID:37023643](https://pubmed.ncbi.nlm.nih.gov/37023643/); earlier copy-number series [PMID:24423610](https://pubmed.ncbi.nlm.nih.gov/24423610/)
- CDK6 amplification detected alongside CCNE1 and CCND1 in gastric cancer by MLPA and FISH. *Hum Pathol* 2017 — [PMID:27864121](https://pubmed.ncbi.nlm.nih.gov/27864121/)

**Refuting**

- Not refuting the event, but refuting a common reading of it: in NCI-MATCH Z1C, CDK6 amplification (≥7 copies) did **not** predict benefit from palbociclib — the single partial response and all stable disease occurred in CDK4-amplified patients only. *Clin Cancer Res* 2025 — [PMID:39437014](https://pubmed.ncbi.nlm.nih.gov/39437014/)

The amplification event itself is well supported across glioma, sarcoma, oesophageal, gastric and medulloblastoma series. Nothing found argues it is a passenger of a broader 7q gain; the myxofibrosarcoma and medulloblastoma studies both narrowed the amplicon onto CDK6 specifically. The Lawrence 2013 recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not apply, since this is a copy-number rather than a mutation-significance claim.

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- CDK6 protein overexpression in 30% of 169 medulloblastomas, independently prognostic. *J Clin Oncol* 2005 — [PMID:16314645](https://pubmed.ncbi.nlm.nih.gov/16314645/)
- IG enhancer juxtaposition at 7q21 drives CDK6 overexpression in indolent B-cell lymphoproliferative malignancy without amplification. *Cancer Genet* 2014 — [PMID:24726269](https://pubmed.ncbi.nlm.nih.gov/24726269/)
- Hedgehog signalling drives medulloblastoma growth through transcriptional upregulation of CDK6. *J Clin Invest* 2018 — [PMID:29202464](https://pubmed.ncbi.nlm.nih.gov/29202464/)
- MLL fusions transcriptionally activate CDK6, creating a dependency not shared with CDK4. *Blood* 2014 — [PMID:24764564](https://pubmed.ncbi.nlm.nih.gov/24764564/)

**Refuting**

- None found.

This is the best-aimed event on the gene: CDK6 is activated by overexpression through several routes that leave copy number normal. The weakness is that none of the cited studies establishes an outlier threshold for a clinical RNA assay.

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. No published recurrent somatic CDK6 hotspot residue in any cancer cohort.

Searched `CDK6[Title] AND (mutation[Title] OR mutations[Title] OR oncogene[Title])`, which returned 28 records dominated by lncRNA/miRNA regulation studies and no mutation survey, plus the alias searches recorded below. The one activating CDK6 point mutation in the literature is a **designed** laboratory construct built to probe CDK4/CDK6 activation differences, not a tumour-derived variant ([PMID:19487459](https://pubmed.ncbi.nlm.nih.gov/19487459/)). Seven of eight panels set this flag.

### missense — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way in a cancer cohort.

Same searches as the hotspot row. Note that the gene's resistance to INK4 inhibition in the one well-characterised setting is achieved by a *viral cyclin* binding CDK6, not by mutation of CDK6 ([PMID:9151805](https://pubmed.ncbi.nlm.nih.gov/9151805/)) — the gene is activated in trans, which is consistent with the absence of a missense literature.

### disruption — supporting (moderate)

Groups: paediatric, adult_solid

**Supporting**

- Recurrent IG::CDK6 translocations — t(7;14)(q21;q32), t(7;22)(q21;q11), t(2;7)(p11;q21) — place immunoglobulin enhancers upstream of CDK6 and drive overexpression; 23 reported patients. *Cancer Genet* 2014 — [PMID:24726269](https://pubmed.ncbi.nlm.nih.gov/24726269/)
- CDK6::IL3 fusion from t(5;7)(q31;q21) in immature T-ALL with eosinophilia. *HemaSphere* 2022 — [PMID:36285071](https://pubmed.ncbi.nlm.nih.gov/36285071/)

**Refuting**

- None found.

The supporting evidence is entirely **haematological**, which is the group no panel here claims CDK6 in. For the paediatric and adult solid groups where the flag is actually set, no equivalent structural-variant evidence was found; the direction is recorded as `supporting` because the event class is real and the breakpoints are upstream-regulatory rather than gene-body-destroying, but a curator should read it as "real in lymphoproliferative disease, unproven in the groups flagged".

### truncating — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent somatic CDK6 nonsense, frameshift or splice variants was found. For a gene whose entire oncogenic literature is gain-of-function, a loss-of-function flag needs a positive reason; none was found.

### deletion — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No published evidence that homozygous CDK6 deletion is a driver event. CDK6 loss is the *desired* pharmacological state in the MLL-AML and Ph+ ALL dependency work ([PMID:24764564](https://pubmed.ncbi.nlm.nih.gov/24764564/)), which is the opposite of a tumour-suppressor claim.

### germline — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- No cancer predisposition evidence found. A dedicated germline mutation screen and copy-number analysis of CDK6 in isolated growth hormone deficiency found no cancer phenotype. *Eur J Endocrinol* 2011 — [PMID:21803798](https://pubmed.ncbi.nlm.nih.gov/21803798/)

CDK6's recognised germline disease association is autosomal-recessive primary microcephaly (NCBI Gene lists the alias **MCPH12** for this reason), which is a developmental rather than a cancer predisposition phenotype. No supporting cancer-predisposition literature was found for germline reporting on CDK6.

## Evidence against

Searched deliberately: `CDK6[Title] AND amplification[Title]` read for negative as well as positive findings, plus the mutation/oncogene sweep above. The substantive counter-evidence found is not against CDK6 being an oncogene — that is not seriously disputed — but against two specific panel-adjacent readings:

1. **CDK6 amplification as a CDK4/6-inhibitor selection biomarker fails prospectively.** NCI-MATCH Z1C is the cleanest available test and it is negative for the CDK6-amplified subgroup ([PMID:39437014](https://pubmed.ncbi.nlm.nih.gov/39437014/)).
2. **CDK6 amplification can mean the opposite of sensitivity.** Acquired CDK6 amplification is a mechanism of resistance to CDK4/6 inhibitors and co-occurs with loss of ER dependence ([PMID:27748766](https://pubmed.ncbi.nlm.nih.gov/27748766/)).

The Lawrence 2013 artefact test ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) was considered and does not bite: CDK6's support is copy-number, structural and functional rather than a mutation-recurrence *P* value — which is also why the hotspot and missense flags have nothing behind them.

**Paralogue check.** CDK4 and CDK6 are routinely treated as interchangeable in reviews, and in this file they are not. The MLL-AML dependency work explicitly found CDK6 essential and CDK4 **not** ([PMID:24764564](https://pubmed.ncbi.nlm.nih.gov/24764564/)), and the NCI-MATCH result splits the two in the opposite direction, with benefit confined to CDK4 ([PMID:39437014](https://pubmed.ncbi.nlm.nih.gov/39437014/)). No paper about CDK4, and no paper about CDK8 (reviewed separately in this batch, and an unrelated Mediator-complex kinase despite the shared "CDK" prefix), is cited here as CDK6 evidence.

## Aliases searched

NCBI Gene GeneID:1021 lists two aliases.

| Alias | Searched | Yield |
| --- | --- | --- |
| `CDK6` (HGNC symbol) | yes | the whole literature below |
| `PLSTIRE` | yes | the original cloning-era designation; returns nothing in cancer that `CDK6` does not |
| `MCPH12` | yes | autosomal-recessive primary microcephaly only — a developmental phenotype, no cancer literature |

## Sources

Resolved through PubMed on 2026-12-08; titles, journals, years and DOIs are as the API returned them. PMID:9102208 predates DOI assignment for that journal volume and the API returned none, so the PubMed link is the only identifier given.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Cyclin-dependent kinase 6 (CDK6) amplification in human gliomas identified using two-dimensional separation of genomic DNA. *Cancer Res* | 1997 | [PMID:9102208](https://pubmed.ncbi.nlm.nih.gov/9102208/) |
| 2 | Recurrent amplification at 7q21.2 Targets CDK6 gene in primary myxofibrosarcomas and identifies CDK6 overexpression as an independent adverse prognosticator. *Ann Surg Oncol* | 2012 | [PMID:22476749](https://pubmed.ncbi.nlm.nih.gov/22476749/) · [doi](https://doi.org/10.1245/s10434-012-2317-3) |
| 3 | Genomic and protein expression profiling identifies CDK6 as novel independent prognostic marker in medulloblastoma. *J Clin Oncol* | 2005 | [PMID:16314645](https://pubmed.ncbi.nlm.nih.gov/16314645/) · [doi](https://doi.org/10.1200/JCO.2005.02.8589) |
| 4 | Prognostic significance of CDK6 amplification in esophageal squamous cell carcinoma. *Cancer Treat Res Commun* | 2023 | [PMID:37023643](https://pubmed.ncbi.nlm.nih.gov/37023643/) · [doi](https://doi.org/10.1016/j.ctarc.2023.100698) |
| 5 | LINE-1 hypomethylation, DNA copy number alterations, and CDK6 amplification in esophageal squamous cell carcinoma. *Clin Cancer Res* | 2014 | [PMID:24423610](https://pubmed.ncbi.nlm.nih.gov/24423610/) · [doi](https://doi.org/10.1158/1078-0432.CCR-13-1645) |
| 6 | Gene amplification of CCNE1, CCND1, and CDK6 in gastric cancers detected by multiplex ligation-dependent probe amplification and fluorescence in situ hybridization. *Hum Pathol* | 2017 | [PMID:27864121](https://pubmed.ncbi.nlm.nih.gov/27864121/) · [doi](https://doi.org/10.1016/j.humpath.2016.10.025) |
| 7 | Phase II Study of Palbociclib in Patients with Tumors with CDK4 or CDK6 Amplification: Results from the NCI-MATCH ECOG-ACRIN Trial (EAY131) Subprotocol Z1C. *Clin Cancer Res* | 2025 | [PMID:39437014](https://pubmed.ncbi.nlm.nih.gov/39437014/) · [doi](https://doi.org/10.1158/1078-0432.CCR-24-0036) |
| 8 | Acquired CDK6 amplification promotes breast cancer resistance to CDK4/6 inhibitors and loss of ER signaling and dependence. *Oncogene* | 2017 | [PMID:27748766](https://pubmed.ncbi.nlm.nih.gov/27748766/) · [doi](https://doi.org/10.1038/onc.2016.379) |
| 9 | Requirement for CDK6 in MLL-rearranged acute myeloid leukemia. *Blood* | 2014 | [PMID:24764564](https://pubmed.ncbi.nlm.nih.gov/24764564/) · [doi](https://doi.org/10.1182/blood-2014-02-558114) |
| 10 | CDK6, a new target in MLL-driven leukemia. *Blood* | 2014 | [PMID:24993876](https://pubmed.ncbi.nlm.nih.gov/24993876/) · [doi](https://doi.org/10.1182/blood-2014-05-572917) |
| 11 | Translocation t(2;7)(p11;q21) associated with the CDK6/IGK rearrangement is a rare but recurrent abnormality in B-cell lymphoproliferative malignancies. *Cancer Genet* | 2014 | [PMID:24726269](https://pubmed.ncbi.nlm.nih.gov/24726269/) · [doi](https://doi.org/10.1016/j.cancergen.2014.02.009) |
| 12 | A Novel t(5;7)(q31;q21)/CDK6::IL3 in Immature T-cell Acute Lymphoblastic Leukemia With IL3 Expression and Eosinophilia. *HemaSphere* | 2022 | [PMID:36285071](https://pubmed.ncbi.nlm.nih.gov/36285071/) · [doi](https://doi.org/10.1097/HS9.0000000000000795) |
| 13 | Targeting CDK6 and BCL2 Exploits the "MYB Addiction" of Ph(+) Acute Lymphoblastic Leukemia. *Cancer Res* | 2018 | [PMID:29233926](https://pubmed.ncbi.nlm.nih.gov/29233926/) · [doi](https://doi.org/10.1158/0008-5472.CAN-17-2644) |
| 14 | CDK6 kinase inhibition unmasks metabolic dependencies in BCR::ABL1+ leukemia. *Cell Death Dis* | 2025 | [PMID:39966356](https://pubmed.ncbi.nlm.nih.gov/39966356/) · [doi](https://doi.org/10.1038/s41419-025-07434-1) |
| 15 | An essential pathway links FLT3-ITD, HCK and CDK6 in acute myeloid leukemia. *Oncotarget* | 2016 | [PMID:27323399](https://pubmed.ncbi.nlm.nih.gov/27323399/) · [doi](https://doi.org/10.18632/oncotarget.9965) |
| 16 | Hedgehog signaling drives medulloblastoma growth via CDK6. *J Clin Invest* | 2018 | [PMID:29202464](https://pubmed.ncbi.nlm.nih.gov/29202464/) · [doi](https://doi.org/10.1172/JCI92710) |
| 17 | Dual CDK4/CDK6 inhibition induces cell-cycle arrest and senescence in neuroblastoma. *Clin Cancer Res* | 2013 | [PMID:24045179](https://pubmed.ncbi.nlm.nih.gov/24045179/) · [doi](https://doi.org/10.1158/1078-0432.CCR-13-1675) |
| 18 | Atypical teratoid/rhabdoid tumour with CDK6 amplification in a child: a case report and literature review. *Front Pediatr* | 2023 | [PMID:37727617](https://pubmed.ncbi.nlm.nih.gov/37727617/) · [doi](https://doi.org/10.3389/fped.2023.1237572) |
| 19 | The cyclin encoded by Kaposi's sarcoma-associated herpesvirus stimulates cdk6 to phosphorylate the retinoblastoma protein and histone H1. *J Virol* | 1997 | [PMID:9151805](https://pubmed.ncbi.nlm.nih.gov/9151805/) · [doi](https://doi.org/10.1128/JVI.71.6.4193-4198.1997) |
| 20 | Differential regulation of cyclin-dependent kinase 4 (CDK4) and CDK6, evidence that CDK4 might not be activated by CDK7, and design of a CDK6 activating mutation. *Mol Cell Biol* | 2009 | [PMID:19487459](https://pubmed.ncbi.nlm.nih.gov/19487459/) · [doi](https://doi.org/10.1128/MCB.01823-08) |
| 21 | Isolated GH deficiency: mutation screening and copy number analysis of HMGA2 and CDK6 genes. *Eur J Endocrinol* | 2011 | [PMID:21803798](https://pubmed.ncbi.nlm.nih.gov/21803798/) · [doi](https://doi.org/10.1530/EJE-11-0478) |
| 22 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CDK6",
  "hgnc_id": "HGNC:1777",
  "aliases": [
    "PLSTIRE",
    "MCPH12"
  ],
  "aliases_source": "NCBI Gene GeneID:1021, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "CDK6 is an established oncogene activated by 7q21.2 amplification, immunoglobulin-enhancer hijacking and transcriptional upregulation, and it is the direct target of approved CDK4/6 inhibitors — but it is not activated by point mutation, so the hotspot and missense flags seven of eight panels set have no cohort behind them, and CDK6 amplification failed prospectively as a CDK4/6-inhibitor selection biomarker while acting as a resistance determinant.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "glioma",
        "myxofibrosarcoma",
        "oesophageal squamous cell carcinoma",
        "gastric adenocarcinoma",
        "breast (HR+)"
      ],
      "note": "Recurrent focal 7q21.2 amplification narrowed onto CDK6 in glioma and sarcoma, with RB1 phosphorylation as the mechanism; treatment class is target plus resistance determinant for CDK4/6 inhibitors, not a selection biomarker, since NCI-MATCH Z1C was negative for the CDK6-amplified subgroup."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "MLL-rearranged AML",
        "Ph+ ALL",
        "indolent B-cell lymphoproliferative disorders",
        "T-ALL"
      ],
      "note": "No panel in this repository lists CDK6 in the haematological group, but the literature here is the strongest in the file: MLL-AF9 AML is dependent on CDK6 and not on CDK4, and recurrent IG::CDK6 and CDK6::IL3 translocations drive overexpression."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "medulloblastoma",
        "neuroblastoma",
        "atypical teratoid/rhabdoid tumour"
      ],
      "note": "A confined 7q21.2 amplicon containing CDK6 and CDK6 protein overexpression are independently prognostic in medulloblastoma and Hedgehog signalling drives growth through CDK6, but the evidence is prognostic and preclinical rather than a demonstration of selection, so confidence is moderate."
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
      "confidence": "high",
      "supporting": [
        "PMID:9102208",
        "PMID:22476749",
        "PMID:16314645",
        "PMID:37023643",
        "PMID:24423610",
        "PMID:27864121"
      ],
      "refuting": [
        "PMID:39437014"
      ],
      "note": "Focal 7q21.2 amplification targeting CDK6 is reproducible across glioma, myxofibrosarcoma, oesophageal, gastric and medulloblastoma series, with the amplicon narrowed onto CDK6 in two of them. The refuting entry does not dispute the event but shows that CDK6 amplification did not predict palbociclib benefit in NCI-MATCH Z1C. Report it as a driver event, not as a CDK4/6-inhibitor indication."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:16314645",
        "PMID:24726269",
        "PMID:29202464",
        "PMID:24764564"
      ],
      "refuting": [],
      "note": "CDK6 is activated by overexpression through enhancer hijacking, Hedgehog signalling and MLL-fusion transcription, all of which leave copy number normal, so an expression flag catches events amplification misses. It is reported in only one adult solid setting. No study establishes an outlier threshold for a clinical RNA assay, hence moderate."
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
      "note": "No recurrent somatic CDK6 hotspot residue has been published in any cancer cohort, and the only activating CDK6 point mutation in the literature is a designed laboratory construct rather than a tumour-derived variant (PMID:19487459). Seven of eight panels set this flag. Searched under the HGNC symbol and both NCBI aliases."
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
      "note": "No cancer cohort reporting recurrent somatic CDK6 missense variants was found. The gene is activated in trans — by viral cyclin binding, enhancer hijacking or upstream transcription — which is consistent with the absence of a missense literature."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric",
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:24726269",
        "PMID:36285071"
      ],
      "refuting": [],
      "note": "Recurrent translocations juxtaposing immunoglobulin enhancers or IL3 with CDK6 drive its overexpression, so structural events at this locus are real drivers. All of that evidence is haematological, which is the one group no panel here flags. No equivalent structural evidence was found in the adult solid or paediatric groups where the flag is actually set."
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
      "note": "No cohort reporting recurrent somatic CDK6 nonsense, frameshift or splice variants was found. Loss-of-function reporting sits on a gene whose entire oncogenic literature is gain-of-function."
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
      "note": "No published evidence that homozygous CDK6 deletion is a driver event. CDK6 loss is the intended pharmacological state in the MLL-AML dependency work, which is the opposite of a tumour-suppressor claim."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:21803798"
      ],
      "note": "No cancer predisposition syndrome is attributed to germline CDK6; its recognised germline phenotype is autosomal-recessive primary microcephaly, a developmental disorder. A dedicated germline screen of CDK6 reported no cancer phenotype."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 13 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 4 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
    },
    {
      "resource": "cacao",
      "status": "listed",
      "role": "",
      "detail": "cancerhotspots v2: codon L65 q=2.89e-07",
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
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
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
      "id": "PMID:9102208",
      "type": "publication",
      "title": "Cyclin-dependent kinase 6 (CDK6) amplification in human gliomas identified using two-dimensional separation of genomic DNA.",
      "journal": "Cancer research",
      "year": 1997,
      "pmid": "9102208",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9102208/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22476749",
      "type": "publication",
      "title": "Recurrent amplification at 7q21.2 Targets CDK6 gene in primary myxofibrosarcomas and identifies CDK6 overexpression as an independent adverse prognosticator.",
      "journal": "Annals of surgical oncology",
      "year": 2012,
      "pmid": "22476749",
      "doi": "10.1245/s10434-012-2317-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22476749/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16314645",
      "type": "publication",
      "title": "Genomic and protein expression profiling identifies CDK6 as novel independent prognostic marker in medulloblastoma.",
      "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
      "year": 2005,
      "pmid": "16314645",
      "doi": "10.1200/JCO.2005.02.8589",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16314645/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37023643",
      "type": "publication",
      "title": "Prognostic significance of CDK6 amplification in esophageal squamous cell carcinoma.",
      "journal": "Cancer treatment and research communications",
      "year": 2023,
      "pmid": "37023643",
      "doi": "10.1016/j.ctarc.2023.100698",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37023643/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24423610",
      "type": "publication",
      "title": "LINE-1 hypomethylation, DNA copy number alterations, and CDK6 amplification in esophageal squamous cell carcinoma.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2014,
      "pmid": "24423610",
      "doi": "10.1158/1078-0432.CCR-13-1645",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24423610/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27864121",
      "type": "publication",
      "title": "Gene amplification of CCNE1, CCND1, and CDK6 in gastric cancers detected by multiplex ligation-dependent probe amplification and fluorescence in situ hybridization.",
      "journal": "Human pathology",
      "year": 2017,
      "pmid": "27864121",
      "doi": "10.1016/j.humpath.2016.10.025",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27864121/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39437014",
      "type": "publication",
      "title": "Phase II Study of Palbociclib in Patients with Tumors with CDK4 or CDK6 Amplification: Results from the NCI-MATCH ECOG-ACRIN Trial (EAY131) Subprotocol Z1C.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2025,
      "pmid": "39437014",
      "doi": "10.1158/1078-0432.CCR-24-0036",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39437014/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27748766",
      "type": "publication",
      "title": "Acquired CDK6 amplification promotes breast cancer resistance to CDK4/6 inhibitors and loss of ER signaling and dependence.",
      "journal": "Oncogene",
      "year": 2017,
      "pmid": "27748766",
      "doi": "10.1038/onc.2016.379",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27748766/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24764564",
      "type": "publication",
      "title": "Requirement for CDK6 in MLL-rearranged acute myeloid leukemia.",
      "journal": "Blood",
      "year": 2014,
      "pmid": "24764564",
      "doi": "10.1182/blood-2014-02-558114",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24764564/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24993876",
      "type": "publication",
      "title": "CDK6, a new target in MLL-driven leukemia.",
      "journal": "Blood",
      "year": 2014,
      "pmid": "24993876",
      "doi": "10.1182/blood-2014-05-572917",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24993876/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24726269",
      "type": "publication",
      "title": "Translocation t(2;7)(p11;q21) associated with the CDK6/IGK rearrangement is a rare but recurrent abnormality in B-cell lymphoproliferative malignancies.",
      "journal": "Cancer genetics",
      "year": 2014,
      "pmid": "24726269",
      "doi": "10.1016/j.cancergen.2014.02.009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24726269/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36285071",
      "type": "publication",
      "title": "A Novel t(5;7)(q31;q21)/CDK6::IL3 in Immature T-cell Acute Lymphoblastic Leukemia With IL3 Expression and Eosinophilia.",
      "journal": "HemaSphere",
      "year": 2022,
      "pmid": "36285071",
      "doi": "10.1097/HS9.0000000000000795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36285071/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29233926",
      "type": "publication",
      "title": "Targeting CDK6 and BCL2 Exploits the \"MYB Addiction\" of Ph(+) Acute Lymphoblastic Leukemia.",
      "journal": "Cancer research",
      "year": 2018,
      "pmid": "29233926",
      "doi": "10.1158/0008-5472.CAN-17-2644",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29233926/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39966356",
      "type": "publication",
      "title": "CDK6 kinase inhibition unmasks metabolic dependencies in BCR::ABL1+ leukemia.",
      "journal": "Cell death & disease",
      "year": 2025,
      "pmid": "39966356",
      "doi": "10.1038/s41419-025-07434-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39966356/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27323399",
      "type": "publication",
      "title": "An essential pathway links FLT3-ITD, HCK and CDK6 in acute myeloid leukemia.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "27323399",
      "doi": "10.18632/oncotarget.9965",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27323399/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29202464",
      "type": "publication",
      "title": "Hedgehog signaling drives medulloblastoma growth via CDK6.",
      "journal": "The Journal of clinical investigation",
      "year": 2018,
      "pmid": "29202464",
      "doi": "10.1172/JCI92710",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29202464/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24045179",
      "type": "publication",
      "title": "Dual CDK4/CDK6 inhibition induces cell-cycle arrest and senescence in neuroblastoma.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2013,
      "pmid": "24045179",
      "doi": "10.1158/1078-0432.CCR-13-1675",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24045179/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37727617",
      "type": "publication",
      "title": "Atypical teratoid/rhabdoid tumour with CDK6 amplification in a child: a case report and literature review.",
      "journal": "Frontiers in pediatrics",
      "year": 2023,
      "pmid": "37727617",
      "doi": "10.3389/fped.2023.1237572",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37727617/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:9151805",
      "type": "publication",
      "title": "The cyclin encoded by Kaposi's sarcoma-associated herpesvirus stimulates cdk6 to phosphorylate the retinoblastoma protein and histone H1.",
      "journal": "Journal of virology",
      "year": 1997,
      "pmid": "9151805",
      "doi": "10.1128/JVI.71.6.4193-4198.1997",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9151805/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19487459",
      "type": "publication",
      "title": "Differential regulation of cyclin-dependent kinase 4 (CDK4) and CDK6, evidence that CDK4 might not be activated by CDK7, and design of a CDK6 activating mutation.",
      "journal": "Molecular and cellular biology",
      "year": 2009,
      "pmid": "19487459",
      "doi": "10.1128/MCB.01823-08",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19487459/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21803798",
      "type": "publication",
      "title": "Isolated GH deficiency: mutation screening and copy number analysis of HMGA2 and CDK6 genes.",
      "journal": "European journal of endocrinology",
      "year": 2011,
      "pmid": "21803798",
      "doi": "10.1530/EJE-11-0478",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21803798/",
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
    }
  ]
}
```
