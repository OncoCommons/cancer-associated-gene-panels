# DKK1 — evidence as a cancer driver

DKK1 (Dickkopf WNT signalling pathway inhibitor 1) is a secreted antagonist of canonical Wnt signalling, and the received calls disagree about which way it points: ONCO in adult solid tumours, TSG in paediatric disease. Unusually, both have published support, because DKK1 does two different things depending on where you look. Inside a tumour cell it inhibits Wnt, and it is silenced by promoter hypermethylation in a subset of colorectal cancers — tumour-suppressor behaviour. Secreted into the microenvironment it suppresses osteoblasts in myeloma bone disease and reprogrammes macrophages to blunt CD8+ T-cell and NK responses in gastric cancer, where blocking it causes tumour regression — oncogene-like behaviour. What neither side supports is the event set actually reported. DKK1 acts through its expression level; there is no published evidence of DKK1 amplification, hotspot, missense, truncating or structural driver events in any cancer. This re-review adds a third class the earlier pass had no room for: DKK1 is also `treatment`, and in gastroesophageal adenocarcinoma it is a **selection** biomarker rather than only a target, because the DisTinGuish trial enrolled its second-line cohort on tumour DKK1-high status. The verdict stays `mixed-signals`: the drug case does not settle the driver question, and the driver question is genuinely two-sided.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. CancerMine carries it above threshold. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 2 of 16 entries reach the threshold, best 4 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO/TSG | Gene Type: INSUFFICIENT_EVIDENCE |
| MSK-IMPACT | absent | — | Absent from the MSK-IMPACT column of OncoKB's cancerGeneList.txt (fetched 2026-12-08). |
| MSK-IMPACT Heme | absent | — | Absent from the MSK-IMPACT Heme column of OncoKB's cancerGeneList.txt (fetched 2026-12-08). Notable, because myeloma is where DKK1's largest literature sits — and it is a secreted-protein literature, not a sequencing one. |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | Absent from the FoundationOne column of OncoKB's cancerGeneList.txt (fetched 2026-12-08). |
| FoundationOne Heme | absent | — | Absent from the FoundationOne Heme column of OncoKB's cancerGeneList.txt (fetched 2026-12-08). |

## Gene class by cancer type

### Adult solid tumours — onco and tsg both supported in different settings, plus treatment (low confidence)

The oncogene-like evidence is about secreted DKK1 acting on other cells. Tumoral DKK1 expression is associated with worse survival and a suppressive tumour immune microenvironment in gastric cancer patients; DKK1 induces macrophages to become immunosuppressive through CKAP4 and PI3K-AKT, inhibiting CD8+ T-cell and NK responses, and DKK1 blockade in syngeneic models reprogrammes tumour-associated macrophages and triggers significant tumour regression [PMID:36206576](https://pubmed.ncbi.nlm.nih.gov/36206576/). The same paracrine logic was established much earlier in myeloma: DKK1 is overexpressed by malignant plasma cells, only myeloma cells contained detectable DKK1 protein on bone marrow biopsy, elevated levels associate with focal lytic bone lesions, and recombinant DKK1 inhibits osteoblast precursor differentiation in vitro [PMID:14695408](https://pubmed.ncbi.nlm.nih.gov/14695408/). DKK1 is also described as broadly expressed by tumour cells across myeloma and other cancers while absent from most normal tissues, which is why it has been pursued as a vaccine antigen [PMID:32079700](https://pubmed.ncbi.nlm.nih.gov/32079700/).

The tumour-suppressor evidence is about the cell-autonomous Wnt function. DKK1 encodes an extracellular inhibitor of Wnt signalling and is silenced by promoter hypermethylation in colorectal cancer; in a population-based cohort of 549 cases from Ontario, DKK1 methylation was present in 13% and was strongly associated with the microsatellite-unstable subtype (OR 13.7, 95% CI 7.8-24.2) after adjustment, with similar results in a second cohort of 696 from Newfoundland [PMID:21304055](https://pubmed.ncbi.nlm.nih.gov/21304055/). Aberrant activation of canonical Wnt signalling is a hallmark of colorectal carcinogenesis, so losing a Wnt antagonist is the tumour-suppressor pattern.

Both classes are recorded because both are real. What divides them is whether DKK1 is being read as a cell-autonomous Wnt brake (tsg) or as a secreted modifier of bone and immune cells (onco), and the panels' single `likelihoodType` column cannot express that.

**A third class is recorded this pass: `treatment`, and in adult solid tumours it is of the selection kind rather than only the target kind.** The haematological section below records DKN-01's predecessor BHQ880 as a pure target claim — the antibody binds secreted DKK1 whatever the patient's DKK1 status. In gastroesophageal adenocarcinoma that is no longer true, because tumour DKK1 expression is being used to choose patients. In DisTinGuish part A, 25 untreated HER2-negative patients received DKN-01 with tislelizumab and chemotherapy; the objective response rate was 73% overall, **90% in DKK1-high tumours against 67% in DKK1-low** ([PMID:39432867](https://pubmed.ncbi.nlm.nih.gov/39432867/)). Part B then enrolled on that basis: a 52-patient second-line cohort restricted to **elevated tumour DKK1 expression**, which the authors name as a putative predictive biomarker for DKN-01, with an ORR of 21.7% and median OS 8.2 months ([PMID:40640119](https://pubmed.ncbi.nlm.nih.gov/40640119/)). This is phase II and the biomarker is exploratory, so the confidence is moderate rather than high — but it is a DKK1 readout deciding who is treated, which is precisely what `treatment` of the selection kind means, and it makes `expression` the one flag on these panels pointing at something clinically live.

### Haematological — treatment, not driver (moderate confidence)

No panel in this repository lists DKK1 in the haematological group, so nothing here was under test — but the group was reviewed on its own terms, and it is where DKK1 has its largest cancer literature. `DKK1[Title] AND myeloma[Title]` returns 43 records, and the alias search (`dickkopf[Title]`, which catches the Dkk-1 and Dickkopf-1 spellings the panels never record) returns nineteen of its own across myeloma, leukaemia and lymphoma — overlapping, but not the same set. It is a literature about a secreted protein, not about an altered gene. Myeloma plasma cells overexpress DKK1, elevated levels track with focal lytic lesions, and recombinant DKK1 blocks osteoblast precursor differentiation [PMID:14695408](https://pubmed.ncbi.nlm.nih.gov/14695408/); neutralising DKK1 in myelomatous SCID-rab mice raises bone mineral density, restores osteocalcin-expressing osteoblasts and reduces myeloma burden [PMID:17068150](https://pubmed.ncbi.nlm.nih.gov/17068150/), the clinical-grade antibody BHQ880 followed from that work [PMID:19417213](https://pubmed.ncbi.nlm.nih.gov/19417213/), and the field's own review frames DKK1 as the regulator of myeloma *bone disease* rather than as a myeloma driver [PMID:24054128](https://pubmed.ncbi.nlm.nih.gov/24054128/).

The lesion behind that overexpression is not in DKK1, and often not in the tumour cell. DKK1 transcription is driven in trans: hypoxia-activated CREB recruits MMSET — the histone methyltransferase deregulated by t(4;14) — to deposit H3K36me2 on the DKK1 promoter, and high DKK1 marks t(4;14) patients with focal bone lesions [PMID:33420361](https://pubmed.ncbi.nlm.nih.gov/33420361/). Much of the marrow Dkk1 is stromal rather than malignant: bone marrow stromal cells express it highly, and knocking Dkk1 down in a stromal line alone removes that line's ability to make otherwise non-permissive mice permissive to myeloma [PMID:22374979](https://pubmed.ncbi.nlm.nih.gov/22374979/), while platelets are a major contributor to circulating DKK1 [PMID:19210508](https://pubmed.ncbi.nlm.nih.gov/19210508/). Nor is there a recurrent somatic DKK1 lesion to report: the integrated genomic analysis of 1273 newly diagnosed myeloma patients identifies 63 driver genes and DKK1 is not among them [PMID:29884741](https://pubmed.ncbi.nlm.nih.gov/29884741/), and `DKK1[Title] AND (mutation OR somatic OR driver)[Title]` returns seven records, none reporting a somatic DKK1 variant in any haematological malignancy.

Where DKK1 does carry a somatic mark in blood cancer it is epigenetic, and it points the tumour-suppressor way. DKK1 is silenced by promoter CpG island methylation in a subset of advanced myeloma and in myeloma cell lines, with nuclear β-catenin accumulation that restoring DKK1 reverses [PMID:22363428](https://pubmed.ncbi.nlm.nih.gov/22363428/) — the opposite direction to the osteolytic overexpression, in the same disease. In AML, DKK1 promoter methylation was found in 14 of 47 patients and was concentrated in core-binding factor leukaemia (6 of 12) [PMID:17686056](https://pubmed.ncbi.nlm.nih.gov/17686056/); in 269 AML patients DKK1 hypermethylation associated specifically with t(8;21) and with ASXL1 mutation [PMID:22095226](https://pubmed.ncbi.nlm.nih.gov/22095226/), as part of a wider Wnt-antagonist methylation programme that 5-aza-2'-deoxycytidine reverses, re-expressing the antagonists and shutting canonical Wnt down [PMID:19387464](https://pubmed.ncbi.nlm.nih.gov/19387464/). These are secondary events anchored to other drivers, and like the colorectal methylation in the adult section they are invisible to every panel here.

Outside myeloma and AML the signal thins or reverses. Recombinant DKK1 fails to inactivate Wnt in CLL cells, which carry LRP6 lacking the extracellular DKK1-binding domain [PMID:20618428](https://pubmed.ncbi.nlm.nih.gov/20618428/), and a CLL case with osteolytic Richter's transformation mimicking myeloma bone disease showed no DKK1 over-expression [PMID:17065022](https://pubmed.ncbi.nlm.nih.gov/17065022/). In BCR-ABL1-negative myeloproliferative neoplasms, plasma Dkk-1 was the top discriminator among 105 screened analytes and separated essential thrombocythaemia from pre-fibrotic primary myelofibrosis [PMID:29975001](https://pubmed.ncbi.nlm.nih.gov/29975001/) — a plasma biomarker, and one whose cellular provenance is unsettled given the platelet contribution above.

Two things are therefore true at once, and they answer different questions. The driver-negative argument above stands unchanged: nothing in this literature would justify reporting a somatic DKK1 hotspot, missense, truncating, amplification or disruption event in a leukaemia, lymphoma, myeloma, MDS or MPN. But DKK1 is still cancer-associated here, because it is what a therapy aims at. Myeloma-secreted DKK1 is what the neutralising antibody BHQ880 binds, and BHQ880 was carried forward as a therapeutic candidate in myeloma on that basis [PMID:19417213](https://pubmed.ncbi.nlm.nih.gov/19417213/), on the strength of in vivo work showing that blocking it restores osteocalcin-expressing osteoblasts, raises bone mineral density and reduces myeloma burden [PMID:17068150](https://pubmed.ncbi.nlm.nih.gov/17068150/), and the same protein is the target of the myeloma vaccine work [PMID:32079700](https://pubmed.ncbi.nlm.nih.gov/32079700/). That is a therapeutic *target* role and only that: BHQ880 binds the secreted protein whatever the patient's DKK1 sequence, no DKK1 assay selects who is treated, and no DKK1 status has been shown to determine resistance to anything. So the class recorded here is `treatment` of the target kind, not a selection biomarker — and the distinction is the point, because a target that no DNA-level event in the gene reports on is precisely the kind of claim a driver-gene panel cannot carry.

### Paediatric — TSG (low confidence)

The paediatric evidence, such as it is, points the tumour-suppressor way. In neuroblastoma, MSX1 induces DKK1, DKK2, DKK3 and SFRP1, and high expression of two of these Wnt-pathway inhibitors correlates with **good** prognosis [PMID:19815336](https://pubmed.ncbi.nlm.nih.gov/19815336/) — the opposite direction to the adult gastric result. In paediatric B-cell acute lymphoblastic leukaemia, DKK1 promoter methylation was found in 33% of 90 patients, on the stated rationale that DKK1 activation leads to apoptosis and growth suppression while silencing by promoter hypermethylation results in abnormal Wnt activation; the authors concluded that methylation alone is not sufficient for Wnt activation in that disease [PMID:28263515](https://pubmed.ncbi.nlm.nih.gov/28263515/). So the paediatric TSG call is the better-supported of the two class assignments — but it is supported by epigenetic silencing and expression correlation, not by any of the five events reported.

## Events

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- DKK1 Promotes Tumor Immune Evasion and Impedes Anti-PD-1 Treatment by Inducing Immunosuppressive Macrophages in Gastric Cancer *Cancer immunology research* 2022 — [PMID:36206576](https://pubmed.ncbi.nlm.nih.gov/36206576/)
- The role of the Wnt-signaling antagonist DKK1 in the development of osteolytic lesions in multiple myeloma *The New England journal of medicine* 2003 — [PMID:14695408](https://pubmed.ncbi.nlm.nih.gov/14695408/)
- Identification of an immunogenic DKK1 long peptide for immunotherapy of human multiple myeloma *Haematologica* 2021 — [PMID:32079700](https://pubmed.ncbi.nlm.nih.gov/32079700/)
- DKN-01 in Combination With Tislelizumab and Chemotherapy as First-Line Therapy in Advanced Gastric or Gastroesophageal Junction Adenocarcinoma: DisTinGuish *J Clin Oncol* 2025 — [PMID:39432867](https://pubmed.ncbi.nlm.nih.gov/39432867/) — ORR 90% in DKK1-high versus 67% in DKK1-low tumours.
- DKN-01 and tislelizumab as second-line therapy in DKK1-high gastroesophageal adenocarcinoma: DisTinGuish trial part B *Nat Commun* 2025 — [PMID:40640119](https://pubmed.ncbi.nlm.nih.gov/40640119/) — a 52-patient cohort enrolled on elevated tumour DKK1 expression as a putative predictive biomarker.

**Refuting**

- none found for adult solid tumours.

This is the only DKK1 claim the literature actually addresses, it is the newest flag, and it is now also the flag a trial reads: DisTinGuish part B enrolled patients on elevated tumour DKK1 expression as a putative predictive biomarker for DKN-01 ([PMID:40640119](https://pubmed.ncbi.nlm.nih.gov/40640119/)), after part A reported a 90% response rate in DKK1-high against 67% in DKK1-low tumours ([PMID:39432867](https://pubmed.ncbi.nlm.nih.gov/39432867/)). High DKK1 expression is associated with worse survival in gastric cancer, is mechanistically linked to an immunosuppressive microenvironment, and is reversible — blockade causes regression in vivo. Confidence is moderate rather than high because the strongest causal work is in one tumour type and in mouse models, and because the direction is not universal: in paediatric neuroblastoma high DKK1-family expression tracks with *better* outcome [PMID:19815336](https://pubmed.ncbi.nlm.nih.gov/19815336/). A curator reading a high-DKK1 call should know which tumour type they are in.

### amplification — untested

Groups: adult_solid, paediatric

**Supporting**

- none

**Refuting**

- none found.

`DKK1[Title] AND (amplification OR copy number OR driver)[Title]` returns **zero** records in PubMed. No publication reports DKK1 amplification in any cancer, as a recurrent event or a functional one. This flag is set by every panel listing the gene and has nothing behind it either way. It is also the wrong mechanism: the documented route to high DKK1 is transcriptional upregulation and the documented route to low DKK1 is promoter hypermethylation, neither of which is a copy-number event.

### hotspot — untested

Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

No recurrent somatic DKK1 hotspot has been reported in any cancer, paediatric or adult.

### missense — untested

Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

No study has tested selection on somatic DKK1 missense variants.

### truncating — untested

Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

DKK1 is lost in cancer by promoter hypermethylation [PMID:21304055](https://pubmed.ncbi.nlm.nih.gov/21304055/), [PMID:28263515](https://pubmed.ncbi.nlm.nih.gov/28263515/), not by truncating mutation. A panel that infers TSG status and then flags nonsense and splice variants is looking for the loss-of-function mechanism that does not apply to this gene — and neither panel can see the one that does.

### disruption — untested

Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

No structural-variant study of DKK1 exists.

## Evidence against

Searched deliberately: `DKK1[Title] AND (passenger OR false positive OR artefact OR reappraisal OR revisited OR "not a driver")[Title]` returned nothing for this gene; `DKK1[Title] AND (amplification OR copy number OR driver)[Title]` returned nothing at all; `DKK1[Title] AND (tumor suppressor OR methylation OR silencing)[Title]` returned 31 records, of which the colorectal and paediatric B-ALL cohorts above are the substantive ones; `DKK1[Title] AND (immune evasion OR immunotherapy OR blockade)[Title]` returned 15.

The genuine counter-evidence is not that DKK1 is a passenger — it is that DKK1 is a tumour suppressor in exactly the settings where the adult panels call it an oncogene, and that none of the DNA-level events the panels flag has ever been observed to be a DKK1 driver event. Both directions of the expression finding are recorded above rather than one.

## Sources

Resolved through PubMed on 2026-12-02 (1-7), on 2026-12-07 (8-21, the haematological review) and on 2026-12-08 (22-23, the DKN-01 trials); titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | The role of the Wnt-signaling antagonist DKK1 in the development of osteolytic lesions in multiple myeloma *The New England journal of medicine* | 2003 | [PMID:14695408](https://pubmed.ncbi.nlm.nih.gov/14695408/) · [doi](https://doi.org/10.1056/NEJMoa030847) |
| 2 | Promoter methylation of Wnt antagonists DKK1 and SFRP1 is associated with opposing tumor subtypes in two large populations of colorectal cancer patients *Carcinogenesis* | 2011 | [PMID:21304055](https://pubmed.ncbi.nlm.nih.gov/21304055/) · [doi](https://doi.org/10.1093/carcin/bgr020) |
| 3 | DKK1 Promotes Tumor Immune Evasion and Impedes Anti-PD-1 Treatment by Inducing Immunosuppressive Macrophages in Gastric Cancer *Cancer immunology research* | 2022 | [PMID:36206576](https://pubmed.ncbi.nlm.nih.gov/36206576/) · [doi](https://doi.org/10.1158/2326-6066.CIR-22-0218) |
| 4 | MSX1 induces the Wnt pathway antagonist genes DKK1, DKK2, DKK3, and SFRP1 in neuroblastoma cells, but does not block Wnt3 and Wnt5A signalling to DVL3 *Cancer letters* | 2010 | [PMID:19815336](https://pubmed.ncbi.nlm.nih.gov/19815336/) · [doi](https://doi.org/10.1016/j.canlet.2009.08.019) |
| 5 | Dysregulation of the DKK1 gene in pediatric B-cell acute lymphoblastic leukemia *Turkish journal of medical sciences* | 2017 | [PMID:28263515](https://pubmed.ncbi.nlm.nih.gov/28263515/) · [doi](https://doi.org/10.3906/sag-1507-106) |
| 6 | Identification of an immunogenic DKK1 long peptide for immunotherapy of human multiple myeloma *Haematologica* | 2021 | [PMID:32079700](https://pubmed.ncbi.nlm.nih.gov/32079700/) · [doi](https://doi.org/10.3324/haematol.2019.236836) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 8 | Antibody-based inhibition of DKK1 suppresses tumor-induced bone resorption and multiple myeloma growth in vivo *Blood* | 2007 | [PMID:17068150](https://pubmed.ncbi.nlm.nih.gov/17068150/) · [doi](https://doi.org/10.1182/blood-2006-09-047712) |
| 9 | Anti-DKK1 mAb (BHQ880) as a potential therapeutic agent for multiple myeloma *Blood* | 2009 | [PMID:19417213](https://pubmed.ncbi.nlm.nih.gov/19417213/) · [doi](https://doi.org/10.1182/blood-2008-11-191577) |
| 10 | Dickkopf-1 is a key regulator of myeloma bone disease: opportunities and challenges for therapeutic intervention *Blood reviews* | 2013 | [PMID:24054128](https://pubmed.ncbi.nlm.nih.gov/24054128/) · [doi](https://doi.org/10.1016/j.blre.2013.08.002) |
| 11 | Hypoxia-induced CREB cooperates MMSET to modify chromatin and promote DKK1 expression in multiple myeloma *Oncogene* | 2021 | [PMID:33420361](https://pubmed.ncbi.nlm.nih.gov/33420361/) · [doi](https://doi.org/10.1038/s41388-020-01590-8) |
| 12 | Bone marrow stromal cells create a permissive microenvironment for myeloma development: a new stromal role for Wnt inhibitor Dkk1 *Cancer research* | 2012 | [PMID:22374979](https://pubmed.ncbi.nlm.nih.gov/22374979/) · [doi](https://doi.org/10.1158/0008-5472.CAN-11-2067) |
| 13 | Platelet is a major contributor to circulating levels of Dickkopf-1: clinical implications in patients with multiple myeloma *British journal of haematology* | 2009 | [PMID:19210508](https://pubmed.ncbi.nlm.nih.gov/19210508/) · [doi](https://doi.org/10.1111/j.1365-2141.2009.07587.x) |
| 14 | Identification of novel mutational drivers reveals oncogene dependencies in multiple myeloma *Blood* | 2018 | [PMID:29884741](https://pubmed.ncbi.nlm.nih.gov/29884741/) · [doi](https://doi.org/10.1182/blood-2018-03-840132) |
| 15 | Transcriptional silencing of the Wnt-antagonist DKK1 by promoter methylation is associated with enhanced Wnt signaling in advanced multiple myeloma *PloS one* | 2012 | [PMID:22363428](https://pubmed.ncbi.nlm.nih.gov/22363428/) · [doi](https://doi.org/10.1371/journal.pone.0030359) |
| 16 | Preferential hypermethylation of the Dickkopf-1 promoter in core-binding factor leukaemia *British journal of haematology* | 2007 | [PMID:17686056](https://pubmed.ncbi.nlm.nih.gov/17686056/) · [doi](https://doi.org/10.1111/j.1365-2141.2007.06702.x) |
| 17 | Distinct association between aberrant methylation of Wnt inhibitors and genetic alterations in acute myeloid leukaemia *British journal of cancer* | 2011 | [PMID:22095226](https://pubmed.ncbi.nlm.nih.gov/22095226/) · [doi](https://doi.org/10.1038/bjc.2011.471) |
| 18 | Wnt signaling pathway is epigenetically regulated by methylation of Wnt antagonists in acute myeloid leukemia *Leukemia* | 2009 | [PMID:19387464](https://pubmed.ncbi.nlm.nih.gov/19387464/) · [doi](https://doi.org/10.1038/leu.2009.86) |
| 19 | Evidence for non-functional Dickkopf-1 (DKK-1) signaling in chronic lymphocytic leukemia (CLL) *European journal of haematology* | 2010 | [PMID:20618428](https://pubmed.ncbi.nlm.nih.gov/20618428/) · [doi](https://doi.org/10.1111/j.1600-0609.2010.01494.x) |
| 20 | Chronic lymphocytic leukemia with osteolytic Richter's syndrome mimicking myeloma bone disease shows no over-expression of DKK1 *Leukemia & lymphoma* | 2006 | [PMID:17065022](https://pubmed.ncbi.nlm.nih.gov/17065022/) · [doi](https://doi.org/10.1080/10428190600687539) |
| 21 | Increased Dkk-1 plasma levels may discriminate disease subtypes in myeloproliferative neoplasms *Journal of cellular and molecular medicine* | 2018 | [PMID:29975001](https://pubmed.ncbi.nlm.nih.gov/29975001/) · [doi](https://doi.org/10.1111/jcmm.13753) |
| 22 | DKN-01 in Combination With Tislelizumab and Chemotherapy as First-Line Therapy in Advanced Gastric or Gastroesophageal Junction Adenocarcinoma: DisTinGuish *Journal of clinical oncology* | 2025 | [PMID:39432867](https://pubmed.ncbi.nlm.nih.gov/39432867/) · [doi](https://doi.org/10.1200/JCO.24.00410) |
| 23 | DKN-01 and tislelizumab as second-line therapy in DKK1-high gastroesophageal adenocarcinoma: DisTinGuish trial part B *Nature communications* | 2025 | [PMID:40640119](https://pubmed.ncbi.nlm.nih.gov/40640119/) · [doi](https://doi.org/10.1038/s41467-025-61420-x) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "DKK1",
  "hgnc_id": "",
  "aliases": [
    "Dickkopf-1",
    "DKK-1",
    "Dickkopf WNT signalling pathway inhibitor 1"
  ],
  "aliases_source": "NCBI Gene GeneID:22943 (official symbol DKK1; \"Also known as\": DKK-1, SK), read 2026-12-07 via E-utilities esummary",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "DKK1 clears the CancerMine threshold, which establishes it as cancer-associated. Its direction depends on where it acts: cell-autonomously it behaves as a tumour suppressor (silenced by promoter hypermethylation in 13% of colorectal cancers and 33% of paediatric B-ALL), while on the microenvironment it promotes tumours (suppressing osteoblasts in myeloma bone disease and reprogramming macrophages in gastric cancer, where blockade causes regression). The adult ONCO and paediatric TSG calls are therefore both defensible and belong as per-cancer-type rules. The panels' DNA-level flags are the part that does not survive: DKK1 amplification, hotspot, missense, truncating and disruption have never been reported as driver events, and zero PubMed records pair DKK1 with amplification or copy number. DKK1 is also `treatment` of the selection kind in gastroesophageal adenocarcinoma, where the DisTinGuish trial enrolled its second-line cohort on tumour DKK1-high status.",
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
        "gastric",
        "colorectal"
      ],
      "note": "Both driver classes are genuinely supported and in different settings: secreted DKK1 reprograms macrophages and blockade causes regression in gastric cancer models (onco), while promoter hypermethylation silences DKK1 in 13% of colorectal cancers, strongly enriched in the MSI subtype (tsg) — a split the panels' single likelihoodType cannot express. `treatment` is recorded alongside them, of the selection kind: DisTinGuish part A reported 90% response in DKK1-high versus 67% in DKK1-low tumours and part B enrolled a 52-patient cohort on elevated tumour DKK1 expression as a predictive biomarker for DKN-01. Confidence is moderate — the driver arms are each single-setting, and the treatment arm is phase II with an exploratory biomarker."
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
        "multiple myeloma",
        "core-binding factor acute myeloid leukaemia",
        "chronic lymphocytic leukaemia",
        "myeloproliferative neoplasms"
      ],
      "note": "Reviewed: DKK1 is cancer-associated in blood cancer as a therapeutic target rather than as a driver — myeloma-secreted DKK1 is what the clinical-grade neutralising antibody BHQ880 binds (PMID:19417213), on in vivo work showing that blocking it restores osteoblasts and reduces myeloma burden (PMID:17068150), while no recurrent somatic DKK1 mutation, copy-number or structural event is reported in any haematological malignancy, DKK1 is absent from the 63 driver genes called in 1273 newly diagnosed myelomas (PMID:29884741), its overexpression is driven in trans with a substantial stromal and platelet contribution, and its only somatic marks — promoter hypermethylation in advanced myeloma and in core-binding factor AML — are secondary to other drivers and invisible to every panel here. The role is specifically target, not selection biomarker and not resistance determinant: BHQ880 binds the secreted protein irrespective of any DKK1 genotype and no DKK1 test selects who is treated."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "neuroblastoma",
        "B-cell acute lymphoblastic leukaemia"
      ],
      "note": "High DKK1-family expression correlates with good prognosis in neuroblastoma, and DKK1 promoter methylation occurs in 33% of paediatric B-ALL on the rationale that DKK1 activation causes growth suppression; the TSG class is the better-supported call, but it rests on epigenetic silencing, not on any event the panel flags."
    }
  ],
  "events": [
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:36206576",
        "PMID:14695408",
        "PMID:32079700",
        "PMID:39432867",
        "PMID:40640119"
      ],
      "refuting": [],
      "note": "High DKK1 expression is associated with worse survival in gastric cancer, is mechanistically tied to an immunosuppressive macrophage programme, and is reversible — blockade causes regression in vivo. It is also now the readout a trial enrols on: DisTinGuish part B restricted its second-line cohort to DKK1-high tumours, after part A reported 90% versus 67% response by DKK1 level. The direction is not universal, though, because high DKK1-family expression tracks with better outcome in paediatric neuroblastoma."
    },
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
      "note": "Zero PubMed records pair DKK1 with amplification, copy number or driver in the title. Every panel listing DKK1 sets this flag and nothing supports it; the documented routes to altered DKK1 are transcriptional upregulation and promoter hypermethylation, neither of which is a copy-number event."
    },
    {
      "event": "hotspot",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic DKK1 hotspot has been reported in any cancer."
    },
    {
      "event": "missense",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study has tested selection on somatic DKK1 missense variants."
    },
    {
      "event": "truncating",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "DKK1 is lost in cancer by promoter hypermethylation, not by truncating mutation; the panel flags the loss-of-function mechanism that does not apply and cannot see the one that does."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No structural-variant study of DKK1 exists in any setting."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 2 of 16 entries reach the threshold, best 4 citations (rule: >=2 entries at >=3 citations)",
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
      "role": "ONCO/TSG",
      "detail": "Gene Type: INSUFFICIENT_EVIDENCE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "Absent from the MSK-IMPACT column of OncoKB's cancerGeneList.txt (fetched 2026-12-08).",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "Absent from the MSK-IMPACT Heme column of OncoKB's cancerGeneList.txt (fetched 2026-12-08). Notable, because myeloma is where DKK1's largest literature sits — and it is a secreted-protein literature, not a sequencing one.",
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
      "detail": "Absent from the FoundationOne column of OncoKB's cancerGeneList.txt (fetched 2026-12-08).",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "Absent from the FoundationOne Heme column of OncoKB's cancerGeneList.txt (fetched 2026-12-08).",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:14695408",
      "type": "publication",
      "title": "The role of the Wnt-signaling antagonist DKK1 in the development of osteolytic lesions in multiple myeloma.",
      "journal": "The New England journal of medicine",
      "year": 2003,
      "pmid": "14695408",
      "doi": "10.1056/NEJMoa030847",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14695408/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21304055",
      "type": "publication",
      "title": "Promoter methylation of Wnt antagonists DKK1 and SFRP1 is associated with opposing tumor subtypes in two large populations of colorectal cancer patients.",
      "journal": "Carcinogenesis",
      "year": 2011,
      "pmid": "21304055",
      "doi": "10.1093/carcin/bgr020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21304055/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:36206576",
      "type": "publication",
      "title": "DKK1 Promotes Tumor Immune Evasion and Impedes Anti-PD-1 Treatment by Inducing Immunosuppressive Macrophages in Gastric Cancer.",
      "journal": "Cancer immunology research",
      "year": 2022,
      "pmid": "36206576",
      "doi": "10.1158/2326-6066.CIR-22-0218",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36206576/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:19815336",
      "type": "publication",
      "title": "MSX1 induces the Wnt pathway antagonist genes DKK1, DKK2, DKK3, and SFRP1 in neuroblastoma cells, but does not block Wnt3 and Wnt5A signalling to DVL3.",
      "journal": "Cancer letters",
      "year": 2010,
      "pmid": "19815336",
      "doi": "10.1016/j.canlet.2009.08.019",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19815336/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28263515",
      "type": "publication",
      "title": "Dysregulation of the DKK1 gene in pediatric B-cell acute lymphoblastic leukemia.",
      "journal": "Turkish journal of medical sciences",
      "year": 2017,
      "pmid": "28263515",
      "doi": "10.3906/sag-1507-106",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28263515/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:32079700",
      "type": "publication",
      "title": "Identification of an immunogenic DKK1 long peptide for immunotherapy of human multiple myeloma.",
      "journal": "Haematologica",
      "year": 2021,
      "pmid": "32079700",
      "doi": "10.3324/haematol.2019.236836",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32079700/",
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
      "id": "PMID:17068150",
      "type": "publication",
      "title": "Antibody-based inhibition of DKK1 suppresses tumor-induced bone resorption and multiple myeloma growth in vivo.",
      "journal": "Blood",
      "year": 2007,
      "pmid": "17068150",
      "doi": "10.1182/blood-2006-09-047712",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17068150/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:19417213",
      "type": "publication",
      "title": "Anti-DKK1 mAb (BHQ880) as a potential therapeutic agent for multiple myeloma.",
      "journal": "Blood",
      "year": 2009,
      "pmid": "19417213",
      "doi": "10.1182/blood-2008-11-191577",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19417213/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:24054128",
      "type": "publication",
      "title": "Dickkopf-1 is a key regulator of myeloma bone disease: opportunities and challenges for therapeutic intervention.",
      "journal": "Blood reviews",
      "year": 2013,
      "pmid": "24054128",
      "doi": "10.1016/j.blre.2013.08.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24054128/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:33420361",
      "type": "publication",
      "title": "Hypoxia-induced CREB cooperates MMSET to modify chromatin and promote DKK1 expression in multiple myeloma.",
      "journal": "Oncogene",
      "year": 2021,
      "pmid": "33420361",
      "doi": "10.1038/s41388-020-01590-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33420361/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:22374979",
      "type": "publication",
      "title": "Bone marrow stromal cells create a permissive microenvironment for myeloma development: a new stromal role for Wnt inhibitor Dkk1.",
      "journal": "Cancer research",
      "year": 2012,
      "pmid": "22374979",
      "doi": "10.1158/0008-5472.CAN-11-2067",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22374979/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:19210508",
      "type": "publication",
      "title": "Platelet is a major contributor to circulating levels of Dickkopf-1: clinical implications in patients with multiple myeloma.",
      "journal": "British journal of haematology",
      "year": 2009,
      "pmid": "19210508",
      "doi": "10.1111/j.1365-2141.2009.07587.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19210508/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:29884741",
      "type": "publication",
      "title": "Identification of novel mutational drivers reveals oncogene dependencies in multiple myeloma.",
      "journal": "Blood",
      "year": 2018,
      "pmid": "29884741",
      "doi": "10.1182/blood-2018-03-840132",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29884741/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:22363428",
      "type": "publication",
      "title": "Transcriptional silencing of the Wnt-antagonist DKK1 by promoter methylation is associated with enhanced Wnt signaling in advanced multiple myeloma.",
      "journal": "PloS one",
      "year": 2012,
      "pmid": "22363428",
      "doi": "10.1371/journal.pone.0030359",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22363428/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:17686056",
      "type": "publication",
      "title": "Preferential hypermethylation of the Dickkopf-1 promoter in core-binding factor leukaemia.",
      "journal": "British journal of haematology",
      "year": 2007,
      "pmid": "17686056",
      "doi": "10.1111/j.1365-2141.2007.06702.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17686056/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:22095226",
      "type": "publication",
      "title": "Distinct association between aberrant methylation of Wnt inhibitors and genetic alterations in acute myeloid leukaemia.",
      "journal": "British journal of cancer",
      "year": 2011,
      "pmid": "22095226",
      "doi": "10.1038/bjc.2011.471",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22095226/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:19387464",
      "type": "publication",
      "title": "Wnt signaling pathway is epigenetically regulated by methylation of Wnt antagonists in acute myeloid leukemia.",
      "journal": "Leukemia",
      "year": 2009,
      "pmid": "19387464",
      "doi": "10.1038/leu.2009.86",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19387464/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:20618428",
      "type": "publication",
      "title": "Evidence for non-functional Dickkopf-1 (DKK-1) signaling in chronic lymphocytic leukemia (CLL).",
      "journal": "European journal of haematology",
      "year": 2010,
      "pmid": "20618428",
      "doi": "10.1111/j.1600-0609.2010.01494.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20618428/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:17065022",
      "type": "publication",
      "title": "Chronic lymphocytic leukemia with osteolytic Richter's syndrome mimicking myeloma bone disease shows no over-expression of DKK1.",
      "journal": "Leukemia & lymphoma",
      "year": 2006,
      "pmid": "17065022",
      "doi": "10.1080/10428190600687539",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17065022/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:29975001",
      "type": "publication",
      "title": "Increased Dkk-1 plasma levels may discriminate disease subtypes in myeloproliferative neoplasms.",
      "journal": "Journal of cellular and molecular medicine",
      "year": 2018,
      "pmid": "29975001",
      "doi": "10.1111/jcmm.13753",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29975001/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:39432867",
      "type": "publication",
      "title": "DKN-01 in Combination With Tislelizumab and Chemotherapy as First-Line Therapy in Advanced Gastric or Gastroesophageal Junction Adenocarcinoma: DisTinGuish.",
      "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
      "year": 2025,
      "pmid": "39432867",
      "doi": "10.1200/JCO.24.00410",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39432867/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40640119",
      "type": "publication",
      "title": "DKN-01 and tislelizumab as second-line therapy in DKK1-high gastroesophageal adenocarcinoma: DisTinGuish trial part B.",
      "journal": "Nature communications",
      "year": 2025,
      "pmid": "40640119",
      "doi": "10.1038/s41467-025-61420-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40640119/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
