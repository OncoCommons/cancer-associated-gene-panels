# NOTCH3 — evidence as a cancer driver

NOTCH3 is a real cancer gene whose sign depends on the tissue, and the panels in this repository have encoded both signs without saying so. Four Hartwig adult panels call it ONCO and flag hotspot, missense and amplification. TSO500_AS, in the same `adult_solid` group and from the same creator, calls it TSG and flags nonsense, splice, disruption and deletion. The literature supports both — amplification and PEST-domain mutations activate NOTCH3 in ovarian and triple-negative breast cancer, while inactivating NOTCH-family mutations occur in a quarter of small cell lung cancers and restoring Notch signalling *suppresses* SCLC. One `likelihoodType` per gene cannot be right for NOTCH3. On top of that sits the specific trap this review was asked to test, and NOTCH3 is the textbook case of it: **a truncation that removes the C-terminal PEST domain is activating, not loss of function**, so `reportNonsense=TRUE` under `likelihoodType=TSG` can invert the meaning of the variant it reports. And NOTCH3 is the CADASIL gene, whose constitutional alleles are stereotyped recurrent missense changes — exactly what a tumour-only hotspot flag will pick up.

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

`gene_context.py` reports a class disagreement, and unusually it is *within* the adult solid group.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | hotspot, missense, amplification; expression (`reportHighExpression`, 3.0.0 only) |
| `adult_solid` | TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification, deletion |

NOTCH3 is absent from Hartwig_AS 5.34 (created 2024-08-26) and present from 2.0.0 (2025-04-10) onwards, so it was **added**. It is absent from the IntOGen haematological panel — which matters, because the cleanest activating NOTCH3 evidence is in T-cell acute lymphoblastic leukaemia.

## Gene class by cancer type

### Adult solid tumours — ONCO **and** TSG (high confidence for both, by tumour type)

**Oncogenic.** SNP-array analysis of 31 high-grade ovarian serous carcinomas found an amplicon at 19p13.12 in 6 of 31 (19.5%), validated by digital karyotyping, qPCR and FISH; Notch3 was the most significantly overexpressed of the 34 genes in the minimal amplicon, DNA copy number correlated with protein across 111 high-grade tumours, and both a gamma-secretase inhibitor and Notch3-specific siRNA suppressed proliferation and induced apoptosis in the amplified lines but not in lines with minimal Notch3 [PMID:16778208](https://pubmed.ncbi.nlm.nih.gov/16778208/). In TCGA breast cancer, mutations within and upstream of the PEST domains of NOTCH1, NOTCH2 **and NOTCH3** compromise the function of that domain — described in the paper as a negative regulatory domain commonly mutated in other cancers — activating the pathway as measured by canonical target-gene expression; focal amplifications of NOTCH2 and NOTCH3 were also seen, functional mutations were significantly enriched in triple-negative breast cancer, and patient-derived xenografts carrying PEST mutations were highly sensitive to a gamma-secretase inhibitor [PMID:25564152](https://pubmed.ncbi.nlm.nih.gov/25564152/).

**Suppressive.** Sequencing 110 small cell lung cancer genomes found inactivating mutations in NOTCH family genes in 25% of tumours; activating Notch signalling in a pre-clinical SCLC mouse model strikingly reduced tumour number and extended survival, and Notch activity abrogated neuroendocrine gene expression [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/). Independently of mutation, NOTCH3 expression rises during senescence, is required for p21 induction, and its knockdown delays senescence and extends replicative lifespan; NOTCH3 expression is significantly decreased in human tumour cell lines and in primary human breast cancer and melanoma relative to normal tissue, and restoring it inhibits proliferation and activates senescence [PMID:23610446](https://pubmed.ncbi.nlm.nih.gov/23610446/). In medullary thyroid carcinoma, which lacks active Notch3 protein, inducible Notch3 intracellular domain expression dose-dependently reduced neuroendocrine markers, suppressed proliferation and induced apoptosis [PMID:25512616](https://pubmed.ncbi.nlm.nih.gov/25512616/).

That is not a weak contradiction to be averaged away. It is the same sign flip that makes NOTCH1 a tumour suppressor in squamous epithelium — nearly 40% of the NOTCH1 mutations in head and neck squamous cell carcinoma truncate the gene product, which the authors read as tumour suppressor rather than oncogene behaviour [PMID:21798897](https://pubmed.ncbi.nlm.nih.gov/21798897/) — and an oncogene in T-ALL [PMID:15472075](https://pubmed.ncbi.nlm.nih.gov/15472075/).

### Haematological — ONCO **and** TREATMENT (moderate confidence)

**NOTCH1 evidence was excluded on purpose.** More than half of T-ALLs carry activating mutations of the NOTCH1 heterodimerisation and/or PEST domains [PMID:15472075](https://pubmed.ncbi.nlm.nih.gov/15472075/), and that literature is large enough to swamp any query phrased as "NOTCH in leukaemia". None of it is evidence about NOTCH3: these are separate genes with different ligand affinities, and a NOTCH3 panel row cannot inherit NOTCH1's cohort frequencies. Every citation below was retrieved with a NOTCH3-specific query and checked to be about NOTCH3.

**Oncogenic, in T-cell disease.** Transgenic mice expressing intracellular Notch3 from the lck promoter develop early, aggressive, multicentric T-cell neoplasia with sustained NF-kappaB activation [PMID:10880446](https://pubmed.ncbi.nlm.nih.gov/10880446/), and deleting pTalpha in those mice abrogates tumour development — in the same report, every human T-ALL examined expressed Notch3, HES-1 and pTalpha transcripts, with expression dramatically reduced or absent in remission [PMID:11891328](https://pubmed.ncbi.nlm.nih.gov/11891328/). The human lesions were then characterised directly: sequencing the negative regulatory region and PEST coding regions of NOTCH3 found tumour-associated activating mutations, 2 of 40 primary T-ALL samples and 12 of 24 patient-derived orthotopic xenografts showed active NOTCH3 signalling, two of the xenografts **without** NOTCH1 activation, and NOTCH3 inhibitory antibodies were potently anti-leukaemic in those models [PMID:27157619](https://pubmed.ncbi.nlm.nih.gov/27157619/). Mechanistically the two receptors converge: ChIP-seq shows high concordance of functional NOTCH1 and NOTCH3 binding sites, and NOTCH1-dependent T-ALL cells can be rescued by activated NOTCH3 and vice versa, so activated NOTCH3 is sufficient to run the oncogenic program on its own [PMID:29023469](https://pubmed.ncbi.nlm.nih.gov/29023469/); established T-ALL cells also depend on Notch3 for growth through regulation of the unfolded protein response [PMID:33071287](https://pubmed.ncbi.nlm.nih.gov/33071287/).

**Where that stops.** Mice lacking functional Notch3 have normal thymocyte beta-selection, do not exacerbate the defect of Notch1-haploinsufficient progenitors, and show no attenuation of leukaemogenesis induced by conditional ICN1 — Notch3 binds the dominant intrathymic ligand DL4 poorly, so physiologically activated Notch3 is dispensable for both processes [PMID:21931869](https://pubmed.ncbi.nlm.nih.gov/21931869/). The honest reading is narrow: NOTCH3 is oncogenic when it is activated ligand-independently by an NRR or PEST lesion, it is not a required partner of NOTCH1, and the primary-sample frequency behind that claim is 2 of 40. That, with the single-cohort size, is why confidence here is moderate and not high.

**Treatment, and whose drug it is.** The gamma-secretase inhibitor PF-03084014 has been through a phase 1 study in T-ALL and T-lymphoblastic lymphoma [PMID:26407235](https://pubmed.ncbi.nlm.nih.gov/26407235/), but a GSI blocks the cleavage step shared by all four receptors — that is **pan-NOTCH** evidence and says nothing about NOTCH3 status selecting a patient. The NOTCH3-specific agents are antibodies against the NOTCH3 NRR and they remain preclinical, in T-ALL xenografts carrying NOTCH3 activating mutations [PMID:27157619](https://pubmed.ncbi.nlm.nih.gov/27157619/) and in myeloma, where a selective NOTCH3-neutralising antibody reduced tumour burden and eliminated coexisting dormant and bortezomib-resistant cells [PMID:41486357](https://pubmed.ncbi.nlm.nih.gov/41486357/). The `treatment` class is earned by **resistance**, not by target: NOTCH3 is upregulated in CD138+ cells from newly diagnosed myeloma relative to healthy donors and higher again at progression or relapse, newly diagnosed patients with high NOTCH3 responded worse to bortezomib-based therapy, and forced NOTCH3 activation reduced bortezomib efficacy in vivo through a CXCL12/CXCR4 axis whose inhibition restored sensitivity [PMID:38385272](https://pubmed.ncbi.nlm.nih.gov/38385272/). Bortezomib is approved; NOTCH3 expression is a candidate determinant of resistance to it. It is not a validated companion biomarker, and nothing here selects therapy today.

**The counter-signal, in B-cell disease.** In primary CLL cells the pan-NOTCH gamma-secretase inhibitor RO4929097 downregulated the NOTCH3/NR4A1 axis and *counteracted* spontaneous and gliotoxin-induced apoptosis, while nuclear NOTCH2 inhibition recovered a non-canonical tumour-suppressing NOTCH3 activity [PMID:32570839](https://pubmed.ncbi.nlm.nih.gov/32570839/) — inhibiting NOTCH3 in CLL may be the wrong direction. The rest of the B-cell evidence is descriptive rather than causal: NOTCH3 exon 16 expression separates DLBCL into molecular subtypes and associates with prognosis [PMID:30674940](https://pubmed.ncbi.nlm.nih.gov/30674940/), and NOTCH3 appears among the somatic mutations in a 16-patient mantle cell lymphoma exome series as a gene with no previously suspected functional role, with no follow-up work testing it [PMID:29755111](https://pubmed.ncbi.nlm.nih.gov/29755111/). That is not enough to add `tsg` to this row, but it is enough that a blanket pan-NOTCH inhibition argument should not be carried from T-ALL into CLL.

**No myeloid evidence, and CADASIL is not a cancer predisposition.** NOTCH3 searched against the MDS, myeloproliferative and acute myeloid leukaemia MeSH terms returns four records, none of them a NOTCH3 driver claim; the only one naming NOTCH3 in a myeloid context is a single donor-cell-leukaemia report. On the germline side, the CADASIL alleles are cysteine-altering changes in the extracellular EGF repeats [PMID:11706120](https://pubmed.ncbi.nlm.nih.gov/11706120/), [PMID:8878478](https://pubmed.ncbi.nlm.nih.gov/8878478/) and that is a cerebral small-vessel arteriopathy, not a cancer predisposition syndrome: each of the NCBI Gene aliases (`CADASIL`, `CASIL`, `IMF2`, `CARASIL1`, `FPLD1`, `LMNS`) searched against leukaemia, lymphoma, myeloma and myelodysplasia terms returned zero records, and `CADASIL` with cancer-risk, malignancy, neoplasm or predisposition terms returns seven records, none of them a cancer-incidence study. No `germline` class is warranted here.

No panel in this repository lists NOTCH3 in the haematological group — the IntOGen haematological panel omits it — so these classes describe what the literature supports rather than a claim under test. The gap is worth recording, because T-ALL is where NOTCH3 activation is best characterised structurally and the only setting with a NOTCH3-selective agent behind it.

### Paediatric — ONCO (moderate confidence), and the evidence is leukaemia evidence

Transgenic mice expressing intracellular Notch3 under the lck promoter develop aggressive multicentric T-cell lymphomas with high penetrance, with sustained NF-kappaB activation [PMID:10880446](https://pubmed.ncbi.nlm.nih.gov/10880446/). In human disease, sequencing the negative regulatory region (NRR) and PEST coding regions of NOTCH3 identified tumour-associated mutations that activate signalling; inhibitory antibodies showed potent anti-leukaemic activity in cell lines and xenografts carrying NOTCH3 activating mutations; 2 of 40 primary T-ALL samples showed active NOTCH3 signalling, as did 12 of 24 patient-derived orthotopic xenograft models, two of them with NOTCH3 activation *without* NOTCH1 activation [PMID:27157619](https://pubmed.ncbi.nlm.nih.gov/27157619/). The ITCC ONCO call is right for this setting, and the activating mutations sit in two specific regions.

NOTCH3 does not appear among the findings reported for the 961-tumour paediatric solid and brain tumour landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/); the paediatric evidence is T-ALL evidence.

## Events

### truncating — mixed (high)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid (TSO500_AS), paediatric

**Supporting (as an activating event)**

- PEST-domain mutations in NOTCH1, NOTCH2 and NOTCH3 compromise a negative regulatory domain, activate canonical Notch target genes, are enriched in triple-negative breast cancer, and make PDX models highly sensitive to a gamma-secretase inhibitor — [PMID:25564152](https://pubmed.ncbi.nlm.nih.gov/25564152/)
- NOTCH3 tumour-associated mutations in the NRR and PEST coding regions activate signalling and confer sensitivity to NOTCH3 inhibitory antibodies — [PMID:27157619](https://pubmed.ncbi.nlm.nih.gov/27157619/)

**Refuting (as a loss-of-function event, in a different tissue)**

- Inactivating mutations in NOTCH family genes in 25% of 110 small cell lung cancers; activating Notch in an SCLC mouse model reduced tumour number and extended survival — [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/)

**This is the finding the maintainers need.** A NOTCH3 truncation does not have one meaning, it has two, and which one applies is decided by *where in the gene the stop falls*:

- a stop in or just upstream of the **C-terminal PEST domain** removes the degron that limits the half-life of the cleaved intracellular domain. More signalling. Gain of function. This is the classic NOTCH lesion, first characterised in NOTCH1, where over 50% of T-ALLs carry activating mutations of the heterodimerisation and/or PEST domains [PMID:15472075](https://pubmed.ncbi.nlm.nih.gov/15472075/);
- a stop in the **extracellular EGF repeats or elsewhere upstream** destroys the receptor. Less signalling. Loss of function. This is what the SCLC and squamous literature describes.

A boolean `reportNonsense` cannot express that, and `likelihoodType=TSG` on TSO500_AS 2.3.0 asserts the second reading for every NOTCH3 truncation it reports. For a PEST-domain stop in a breast or ovarian tumour, that is the wrong sign, and it is the actionable one — PEST-mutant tumours are the ones reported as gamma-secretase-inhibitor sensitive.

### amplification — supporting (high)

Flags: `reportAmplification` · Groups: adult_solid (Hartwig_AS), paediatric

**Supporting**

- 19p13.12 amplicon in 6 of 31 high-grade ovarian serous carcinomas, Notch3 the most overexpressed gene in the minimal interval, copy number correlated with protein in 111 tumours, and amplified lines dependent on Notch3 — [PMID:16778208](https://pubmed.ncbi.nlm.nih.gov/16778208/)
- Focal amplification of NOTCH3 in TCGA breast cancer, within a Notch-altered segment that activates the pathway and responds to gamma-secretase inhibition — [PMID:25564152](https://pubmed.ncbi.nlm.nih.gov/25564152/)

**Refuting**

- None found. No publication was found arguing that the 19p13.12 amplicon is a passenger.

Well supported, with a dependency experiment behind it, and it assumes gain of function. The four Hartwig adult panels set it, as does ITCC_PEAD; TSO500_AS does not.

### hotspot — mixed (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- Recurrent activating NOTCH3 mutations cluster in two defined regions, the negative regulatory region and the PEST domain — [PMID:27157619](https://pubmed.ncbi.nlm.nih.gov/27157619/)
- The same two-region pattern was established for NOTCH1 in T-ALL, where the heterodimerisation and PEST domains carry the activating mutations — [PMID:15472075](https://pubmed.ncbi.nlm.nih.gov/15472075/)

**Refuting**

- Every CADASIL mutation identified results in the loss or gain of one cysteine residue within an EGF-like repeat, so the most recurrent NOTCH3 amino-acid changes in any database are germline alleles of a hereditary small-vessel arteriopathy — [PMID:11706120](https://pubmed.ncbi.nlm.nih.gov/11706120/), [PMID:8878478](https://pubmed.ncbi.nlm.nih.gov/8878478/)

`mixed` for a reason that is practical rather than biological. Recurrent activating NOTCH3 positions do exist and are worth reporting. But NOTCH3's *most* recurrent substitutions are the CADASIL cysteine changes in the extracellular EGF repeats, and a hotspot list built from aggregated variant frequencies can inherit them. In a tumour-only assay such as TSO500_AS, a CADASIL allele will be called somatic.

### missense — mixed (moderate)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- NRR missense mutations activate NOTCH3 signalling and are targetable with NRR-binding antibodies, with a co-crystal structure defining the epitope — [PMID:27157619](https://pubmed.ncbi.nlm.nih.gov/27157619/)
- Heterodimerisation-domain missense and extracellular-domain mutations contribute to the Notch-altered breast cancer segment — [PMID:25564152](https://pubmed.ncbi.nlm.nih.gov/25564152/)

**Refuting**

- NOTCH family mutations in SCLC are inactivating, and Notch activity suppresses that tumour type — [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/)

The sign flips by tissue, and a missense call carries no information about which tissue logic applies unless the reporting pipeline applies it.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid (Hartwig_AS 3.0.0)

**Supporting**

- Notch3 overexpression follows amplification, correlates with protein across 111 high-grade ovarian tumours, and amplified/overexpressing lines depend on it — [PMID:16778208](https://pubmed.ncbi.nlm.nih.gov/16778208/)

**Refuting**

- NOTCH3 expression is significantly *decreased* in human tumour cell lines and in primary breast cancer and melanoma relative to normal tissue, and restoring it inhibits proliferation and activates senescence — [PMID:23610446](https://pubmed.ncbi.nlm.nih.gov/23610446/)
- Medullary thyroid carcinomas lack active Notch3, and reinstating it suppresses proliferation and induces apoptosis — [PMID:25512616](https://pubmed.ncbi.nlm.nih.gov/25512616/)

High NOTCH3 means dependency in ovarian serous carcinoma and low NOTCH3 is the adverse feature in breast cancer, melanoma and medullary thyroid carcinoma. The flag is tumour-type-conditional and the panel row does not record the condition.

### deletion — untested (low)

Flags: `reportDeletion` · Groups: adult_solid (TSO500_AS), paediatric

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent somatic homozygous deletion of NOTCH3 in cancer was found. The loss-of-function NOTCH3 literature is about point mutations and about reduced expression, not about focal deletion.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid (TSO500_AS), paediatric

**Supporting / Refuting**

- None found either way.

The only structural NOTCH3 event located is a BRD4–NOTCH3 fusion, described in one lung adenocarcinoma case and then counted in 87 of 233,804 specimens (0.04%), predominantly gynaecological [PMID:33676359](https://pubmed.ncbi.nlm.nih.gov/33676359/). The breakpoint analysis in that report argues that the preserved functional domains are BRD4's, so even there NOTCH3 is not obviously the driving partner, and no functional work tests it. That is a frequency observation, not evidence that a NOTCH3 structural variant drives anything.

## Evidence against

Searched deliberately, and for this gene the refuting half is as well developed as the supporting half — which is why the verdict is `contested` rather than `established`. `NOTCH3[Title] AND tumor suppressor[Title]` returns three papers and all three are genuine suppressor claims in different diseases: senescence control in breast cancer and melanoma [PMID:23610446](https://pubmed.ncbi.nlm.nih.gov/23610446/), medullary thyroid carcinoma [PMID:25512616](https://pubmed.ncbi.nlm.nih.gov/25512616/), and a non-canonical tumour-suppressive NOTCH3 activity recovered in chronic lymphocytic leukaemia [PMID:32570839](https://pubmed.ncbi.nlm.nih.gov/32570839/). The strongest refutation of a blanket ONCO call is the SCLC genome study, where NOTCH-family mutations are inactivating in a quarter of tumours and forcing Notch activity suppresses the disease [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/).

Searched under aliases as well: NOTCH3's only widely used alternative designations are disease names (CADASIL, CASIL), and those searches return the cerebrovascular literature, which is the germline hazard recorded above rather than a cancer literature.

The gene is not a candidate for the recurrence-artefact problem [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) — its support is focal amplification with an siRNA dependency, structurally defined activating mutations with antibody and gamma-secretase-inhibitor responses, and a transgenic mouse — although it is worth noting that NOTCH3 is a long gene, so a NOTCH3 entry whose only justification was mutation recurrence in one cohort should be treated with that paper in mind. NOTCH3 is not among the 299 consensus driver genes reported from 9,423 TCGA tumour exomes [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/).

## Sources

Entries 1-16 were resolved through PubMed on 2026-12-02; entries 17-25, added by the haematological review, on 2026-12-07. Titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Notch3 gene amplification in ovarian cancer. *Cancer research* | 2006 | [PMID:16778208](https://pubmed.ncbi.nlm.nih.gov/16778208/) · [doi](https://doi.org/10.1158/0008-5472.CAN-05-3610) |
| 2 | PEST domain mutations in Notch receptors comprise an oncogenic driver segment in triple-negative breast cancer sensitive to a γ-secretase inhibitor. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2015 | [PMID:25564152](https://pubmed.ncbi.nlm.nih.gov/25564152/) · [doi](https://doi.org/10.1158/1078-0432.CCR-14-1348) |
| 3 | Characterization of activating mutations of NOTCH3 in T-cell acute lymphoblastic leukemia and anti-leukemic activity of NOTCH3 inhibitory antibodies. *Oncogene* | 2016 | [PMID:27157619](https://pubmed.ncbi.nlm.nih.gov/27157619/) · [doi](https://doi.org/10.1038/onc.2016.133) |
| 4 | Constitutive activation of NF-kappaB and T-cell leukemia/lymphoma in Notch3 transgenic mice. *The EMBO journal* | 2000 | [PMID:10880446](https://pubmed.ncbi.nlm.nih.gov/10880446/) · [doi](https://doi.org/10.1093/emboj/19.13.3337) |
| 5 | Comprehensive genomic profiles of small cell lung cancer. *Nature* | 2015 | [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/) · [doi](https://doi.org/10.1038/nature14664) |
| 6 | Notch3 functions as a tumor suppressor by controlling cellular senescence. *Cancer research* | 2013 | [PMID:23610446](https://pubmed.ncbi.nlm.nih.gov/23610446/) · [doi](https://doi.org/10.1158/0008-5472.CAN-12-3902) |
| 7 | Tumor-suppressor role of Notch3 in medullary thyroid carcinoma revealed by genetic and pharmacological induction. *Molecular cancer therapeutics* | 2015 | [PMID:25512616](https://pubmed.ncbi.nlm.nih.gov/25512616/) · [doi](https://doi.org/10.1158/1535-7163.MCT-14-0073) |
| 8 | Targeting Nuclear NOTCH2 by Gliotoxin Recovers a Tumor-Suppressor NOTCH3 Activity in CLL. *Cells* | 2020 | [PMID:32570839](https://pubmed.ncbi.nlm.nih.gov/32570839/) · [doi](https://doi.org/10.3390/cells9061484) |
| 9 | Notch3 mutations in CADASIL, a hereditary adult-onset condition causing stroke and dementia. *Nature* | 1996 | [PMID:8878478](https://pubmed.ncbi.nlm.nih.gov/8878478/) · [doi](https://doi.org/10.1038/383707a0) |
| 10 | NOTCH3 mutation involving three cysteine residues in a family with typical CADASIL. *Neurology* | 2001 | [PMID:11706120](https://pubmed.ncbi.nlm.nih.gov/11706120/) · [doi](https://doi.org/10.1212/wnl.57.9.1714) |
| 11 | Activating mutations of NOTCH1 in human T cell acute lymphoblastic leukemia. *Science (New York, N.Y.)* | 2004 | [PMID:15472075](https://pubmed.ncbi.nlm.nih.gov/15472075/) · [doi](https://doi.org/10.1126/science.1102160) |
| 12 | Exome sequencing of head and neck squamous cell carcinoma reveals inactivating mutations in NOTCH1. *Science (New York, N.Y.)* | 2011 | [PMID:21798897](https://pubmed.ncbi.nlm.nih.gov/21798897/) · [doi](https://doi.org/10.1126/science.1206923) |
| 13 | Revealing the BRD4-NOTCH3 fusion: A novel hill in the cancer landscape. *Lung cancer (Amsterdam, Netherlands)* | 2021 | [PMID:33676359](https://pubmed.ncbi.nlm.nih.gov/33676359/) · [doi](https://doi.org/10.1016/j.lungcan.2021.02.016) |
| 14 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 15 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 16 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 17 | Combined expression of pTalpha and Notch3 in T cell leukemia identifies the requirement of preTCR for leukemogenesis. *Proceedings of the National Academy of Sciences of the United States of America* | 2002 | [PMID:11891328](https://pubmed.ncbi.nlm.nih.gov/11891328/) · [doi](https://doi.org/10.1073/pnas.062050599) |
| 18 | Notch3 is dispensable for thymocyte β-selection and Notch1-induced T cell leukemogenesis. *PloS one* | 2011 | [PMID:21931869](https://pubmed.ncbi.nlm.nih.gov/21931869/) · [doi](https://doi.org/10.1371/journal.pone.0024937) |
| 19 | A Phase 1 study of the novel gamma-secretase inhibitor PF-03084014 in patients with T-cell acute lymphoblastic leukemia and T-cell lymphoblastic lymphoma. *Blood cancer journal* | 2015 | [PMID:26407235](https://pubmed.ncbi.nlm.nih.gov/26407235/) · [doi](https://doi.org/10.1038/bcj.2015.80) |
| 20 | The common oncogenomic program of NOTCH1 and NOTCH3 signaling in T-cell acute lymphoblastic leukemia. *PloS one* | 2017 | [PMID:29023469](https://pubmed.ncbi.nlm.nih.gov/29023469/) · [doi](https://doi.org/10.1371/journal.pone.0185762) |
| 21 | Genomic landscape and prognostic analysis of mantle cell lymphoma. *Cancer gene therapy* | 2018 | [PMID:29755111](https://pubmed.ncbi.nlm.nih.gov/29755111/) · [doi](https://doi.org/10.1038/s41417-018-0022-5) |
| 22 | Expression of NOTCH3 exon 16 differentiates Diffuse Large B-cell Lymphoma into molecular subtypes and is associated with prognosis. *Scientific reports* | 2019 | [PMID:30674940](https://pubmed.ncbi.nlm.nih.gov/30674940/) · [doi](https://doi.org/10.1038/s41598-018-36680-x) |
| 23 | Notch3 contributes to T-cell leukemia growth via regulation of the unfolded protein response. *Oncogenesis* | 2020 | [PMID:33071287](https://pubmed.ncbi.nlm.nih.gov/33071287/) · [doi](https://doi.org/10.1038/s41389-020-00279-7) |
| 24 | A NOTCH3-CXCL12-driven myeloma-tumor niche signaling axis promotes chemoresistance in multiple myeloma. *Haematologica* | 2024 | [PMID:38385272](https://pubmed.ncbi.nlm.nih.gov/38385272/) · [doi](https://doi.org/10.3324/haematol.2023.284443) |
| 25 | Targeting NOTCH3 to eradicate dormant and therapy-resistant multiple myeloma cells. *Journal of experimental & clinical cancer research : CR* | 2026 | [PMID:41486357](https://pubmed.ncbi.nlm.nih.gov/41486357/) · [doi](https://doi.org/10.1186/s13046-025-03630-1) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NOTCH3",
  "hgnc_id": "",
  "aliases": [
    "CADASIL",
    "CASIL",
    "IMF2",
    "Notch3",
    "NOTCH 3"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "NOTCH3 flips sign by tissue: amplification at 19p13.12 and PEST-domain mutations activate it in ovarian serous and triple-negative breast cancer, while inactivating NOTCH-family mutations occur in 25% of small cell lung cancers and forcing Notch activity suppresses that disease. No single likelihoodType can be right, and the panels encode both - Hartwig calls it ONCO, TSO500 calls it TSG in the same cancer type group. The sharpest practical problem is that a PEST-domain truncation removes a negative regulatory domain and is activating, so reportNonsense under TSG inverts the variant's meaning; CADASIL cysteine alleles are a second, germline hazard for the hotspot and missense flags.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "high-grade serous ovarian carcinoma (19p13.12 amplification)",
        "triple-negative breast cancer (PEST-domain mutations)",
        "small cell lung carcinoma (inactivating NOTCH-family mutations)",
        "medullary thyroid carcinoma (suppressive)",
        "melanoma (reduced expression)"
      ],
      "note": "Both classes are supported by primary work in different tumour types. Oncogenic: a 19p13.12 amplicon in 6 of 31 high-grade ovarian serous carcinomas with Notch3 the most overexpressed gene in the minimal interval and amplified lines dependent on it, plus PEST-domain mutations and focal NOTCH3 amplification activating the pathway in triple-negative breast cancer with gamma-secretase-inhibitor sensitivity. Suppressive: inactivating NOTCH-family mutations in 25% of 110 small cell lung cancer genomes with Notch activation reducing tumour number and extending survival in a mouse model, decreased NOTCH3 in primary breast cancer and melanoma with restoration inducing senescence, and absent active Notch3 in medullary thyroid carcinoma."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "T-cell acute lymphoblastic leukaemia",
        "T-cell lymphoblastic lymphoma",
        "multiple myeloma (bortezomib resistance)"
      ],
      "note": "ONCO in T-cell disease and TREATMENT as a resistance determinant in myeloma; NOTCH1 evidence was excluded and every citation is NOTCH3-specific. Oncogenic: lck-driven intracellular Notch3 causes aggressive multicentric T-cell neoplasia and needs pTalpha, all human T-ALLs examined expressed Notch3 and HES-1 with loss in remission, activating NRR and PEST mutations were found in 2 of 40 primary T-ALL and 12 of 24 orthotopic xenografts (two without NOTCH1 activation) and responded to NOTCH3 inhibitory antibodies, and activated NOTCH3 is interchangeable with NOTCH1 in ChIP-seq and rescue experiments. Treatment: NOTCH3 is upregulated in newly diagnosed and relapsed myeloma CD138+ cells, high NOTCH3 predicts worse response to bortezomib-based therapy, and forced NOTCH3 activation reduces bortezomib efficacy in vivo via CXCL12/CXCR4 - a resistance determinant with a candidate expression biomarker, not an approved companion test; the NOTCH3-selective antibodies are preclinical and the gamma-secretase inhibitor trialled in T-ALL is pan-NOTCH. Confidence is moderate, not high: Notch3-null mice show normal beta-selection and undiminished ICN1-driven leukaemogenesis, the primary-sample mutation frequency is low, a non-canonical tumour-suppressing NOTCH3 activity is reported in CLL, and there is no myeloid evidence. CADASIL is a cerebral small-vessel arteriopathy, not a cancer predisposition, so no germline class is warranted."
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
        "T-cell acute lymphoblastic leukaemia"
      ],
      "note": "ONCO is right here and the evidence is leukaemia evidence. Transgenic mice expressing intracellular Notch3 develop multicentric T-cell lymphoma with high penetrance, and in human T-ALL tumour-associated mutations in the NRR and PEST regions activate NOTCH3, with 2 of 40 primary samples and 12 of 24 patient-derived xenograft models showing active NOTCH3 signalling, two of the latter without NOTCH1 activation; NOTCH3 inhibitory antibodies were potent in those models. Confidence is moderate rather than high because the primary-sample frequency is low. NOTCH3 does not appear among the findings of the 961-tumour paediatric solid and brain tumour landscape."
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
        "PMID:25564152",
        "PMID:27157619",
        "PMID:15472075"
      ],
      "refuting": [
        "PMID:26168399"
      ],
      "note": "A NOTCH3 truncation has two opposite meanings decided by where the stop falls: a stop in or just upstream of the C-terminal PEST domain removes the degron limiting the half-life of the cleaved intracellular domain and activates the receptor, as in triple-negative breast cancer and in the heterodimerisation-plus-PEST pattern of NOTCH1 in T-ALL. A stop in the extracellular EGF repeats destroys the receptor, the inactivating pattern seen in a quarter of small cell lung cancers where Notch activity suppresses the disease. A boolean reportNonsense cannot express that, and TSO500_AS 2.3.0 asserts the loss-of-function reading for every NOTCH3 truncation by setting likelihoodType=TSG."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:16778208",
        "PMID:25564152"
      ],
      "refuting": [],
      "note": "Well supported and unambiguously a gain-of-function flag. A 19p13.12 amplicon was found in 6 of 31 high-grade ovarian serous carcinomas with Notch3 the most overexpressed gene in the minimal interval, copy number correlated with protein across 111 tumours, and both a gamma-secretase inhibitor and Notch3 siRNA suppressed amplified lines but not low-Notch3 lines. Focal NOTCH3 amplification was also reported in TCGA breast cancer, and the flag is set by the four Hartwig adult panels and by ITCC_PEAD but not by TSO500_AS."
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
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:27157619",
        "PMID:15472075"
      ],
      "refuting": [
        "PMID:11706120",
        "PMID:8878478"
      ],
      "note": "Recurrent activating NOTCH3 positions genuinely exist and cluster in the negative regulatory region and the PEST domain, mirroring the heterodimerisation and PEST hotspots that define activating NOTCH1 mutations in T-ALL. The refuting side is practical rather than biological: NOTCH3 is the CADASIL gene and every reported CADASIL mutation changes the number of cysteine residues within an EGF-like repeat, so the most recurrent NOTCH3 amino-acid changes in aggregate variant data are germline arteriopathy alleles. A hotspot list derived from variant frequency can inherit them, and in a tumour-only assay they are called somatic."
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
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:27157619",
        "PMID:25564152"
      ],
      "refuting": [
        "PMID:26168399"
      ],
      "note": "Missense mutations in the negative regulatory region activate NOTCH3 and are targetable with NRR-binding antibodies, with a co-crystal structure defining the epitope, and heterodimerisation and extracellular-domain mutations contribute to the Notch-altered breast cancer segment. In small cell lung cancer the NOTCH-family mutations are inactivating and Notch activity suppresses the tumour. The sign therefore depends on tumour type, and a missense call alone carries no information about which logic applies."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:16778208"
      ],
      "refuting": [
        "PMID:23610446",
        "PMID:25512616"
      ],
      "note": "Tumour-type conditional in both directions. High NOTCH3 marks the amplified, Notch3-dependent high-grade ovarian serous carcinomas in which inhibition kills the cells, while low NOTCH3 is the adverse feature elsewhere: expression is significantly decreased in primary breast cancer and melanoma with restoration inducing senescence, and medullary thyroid carcinomas lack active Notch3 with reinstatement suppressing proliferation. Only Hartwig_AS 3.0.0 sets the flag, and the panel row records no tumour-type condition."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent somatic homozygous deletion of NOTCH3 in cancer was found. The loss-of-function NOTCH3 literature concerns point mutations and reduced expression, not focal deletion, so this flag is reporting an event type nobody has shown to occur recurrently in this gene."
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
      "note": "The only structural NOTCH3 event found is a BRD4-NOTCH3 fusion, reported in one lung adenocarcinoma case and counted in 87 of 233,804 specimens (0.04%), predominantly gynaecological. The breakpoint analysis in that report argues the preserved functional domains are BRD4's, and no functional work tests NOTCH3's contribution. That is a frequency observation, not evidence that a NOTCH3 structural variant drives anything."
    }
  ],
  "panel_claims": {
    "gene": "NOTCH3",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
            }
          },
          {
            "event": "expression",
            "label": "Expression outlier",
            "columns": {
              "reportHighExpression": "TRUE"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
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
          "onco",
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "amplification",
          "expression",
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
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:16778208",
      "type": "publication",
      "title": "Notch3 gene amplification in ovarian cancer.",
      "journal": "Cancer research",
      "year": 2006,
      "pmid": "16778208",
      "doi": "10.1158/0008-5472.CAN-05-3610",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16778208/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25564152",
      "type": "publication",
      "title": "PEST domain mutations in Notch receptors comprise an oncogenic driver segment in triple-negative breast cancer sensitive to a γ-secretase inhibitor.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2015,
      "pmid": "25564152",
      "doi": "10.1158/1078-0432.CCR-14-1348",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25564152/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27157619",
      "type": "publication",
      "title": "Characterization of activating mutations of NOTCH3 in T-cell acute lymphoblastic leukemia and anti-leukemic activity of NOTCH3 inhibitory antibodies.",
      "journal": "Oncogene",
      "year": 2016,
      "pmid": "27157619",
      "doi": "10.1038/onc.2016.133",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27157619/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:10880446",
      "type": "publication",
      "title": "Constitutive activation of NF-kappaB and T-cell leukemia/lymphoma in Notch3 transgenic mice.",
      "journal": "The EMBO journal",
      "year": 2000,
      "pmid": "10880446",
      "doi": "10.1093/emboj/19.13.3337",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10880446/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26168399",
      "type": "publication",
      "title": "Comprehensive genomic profiles of small cell lung cancer.",
      "journal": "Nature",
      "year": 2015,
      "pmid": "26168399",
      "doi": "10.1038/nature14664",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26168399/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23610446",
      "type": "publication",
      "title": "Notch3 functions as a tumor suppressor by controlling cellular senescence.",
      "journal": "Cancer research",
      "year": 2013,
      "pmid": "23610446",
      "doi": "10.1158/0008-5472.CAN-12-3902",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23610446/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25512616",
      "type": "publication",
      "title": "Tumor-suppressor role of Notch3 in medullary thyroid carcinoma revealed by genetic and pharmacological induction.",
      "journal": "Molecular cancer therapeutics",
      "year": 2015,
      "pmid": "25512616",
      "doi": "10.1158/1535-7163.MCT-14-0073",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25512616/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:32570839",
      "type": "publication",
      "title": "Targeting Nuclear NOTCH2 by Gliotoxin Recovers a Tumor-Suppressor NOTCH3 Activity in CLL.",
      "journal": "Cells",
      "year": 2020,
      "pmid": "32570839",
      "doi": "10.3390/cells9061484",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32570839/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:8878478",
      "type": "publication",
      "title": "Notch3 mutations in CADASIL, a hereditary adult-onset condition causing stroke and dementia.",
      "journal": "Nature",
      "year": 1996,
      "pmid": "8878478",
      "doi": "10.1038/383707a0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8878478/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:11706120",
      "type": "publication",
      "title": "NOTCH3 mutation involving three cysteine residues in a family with typical CADASIL.",
      "journal": "Neurology",
      "year": 2001,
      "pmid": "11706120",
      "doi": "10.1212/wnl.57.9.1714",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11706120/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15472075",
      "type": "publication",
      "title": "Activating mutations of NOTCH1 in human T cell acute lymphoblastic leukemia.",
      "journal": "Science (New York, N.Y.)",
      "year": 2004,
      "pmid": "15472075",
      "doi": "10.1126/science.1102160",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15472075/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21798897",
      "type": "publication",
      "title": "Exome sequencing of head and neck squamous cell carcinoma reveals inactivating mutations in NOTCH1.",
      "journal": "Science (New York, N.Y.)",
      "year": 2011,
      "pmid": "21798897",
      "doi": "10.1126/science.1206923",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21798897/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33676359",
      "type": "publication",
      "title": "Revealing the BRD4-NOTCH3 fusion: A novel hill in the cancer landscape.",
      "journal": "Lung cancer (Amsterdam, Netherlands)",
      "year": 2021,
      "pmid": "33676359",
      "doi": "10.1016/j.lungcan.2021.02.016",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33676359/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-02"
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
      "id": "PMID:11891328",
      "type": "publication",
      "title": "Combined expression of pTalpha and Notch3 in T cell leukemia identifies the requirement of preTCR for leukemogenesis.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2002,
      "pmid": "11891328",
      "doi": "10.1073/pnas.062050599",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11891328/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:21931869",
      "type": "publication",
      "title": "Notch3 is dispensable for thymocyte β-selection and Notch1-induced T cell leukemogenesis.",
      "journal": "PloS one",
      "year": 2011,
      "pmid": "21931869",
      "doi": "10.1371/journal.pone.0024937",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21931869/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:26407235",
      "type": "publication",
      "title": "A Phase 1 study of the novel gamma-secretase inhibitor PF-03084014 in patients with T-cell acute lymphoblastic leukemia and T-cell lymphoblastic lymphoma.",
      "journal": "Blood cancer journal",
      "year": 2015,
      "pmid": "26407235",
      "doi": "10.1038/bcj.2015.80",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26407235/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:29023469",
      "type": "publication",
      "title": "The common oncogenomic program of NOTCH1 and NOTCH3 signaling in T-cell acute lymphoblastic leukemia.",
      "journal": "PloS one",
      "year": 2017,
      "pmid": "29023469",
      "doi": "10.1371/journal.pone.0185762",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29023469/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:29755111",
      "type": "publication",
      "title": "Genomic landscape and prognostic analysis of mantle cell lymphoma.",
      "journal": "Cancer gene therapy",
      "year": 2018,
      "pmid": "29755111",
      "doi": "10.1038/s41417-018-0022-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29755111/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:30674940",
      "type": "publication",
      "title": "Expression of NOTCH3 exon 16 differentiates Diffuse Large B-cell Lymphoma into molecular subtypes and is associated with prognosis.",
      "journal": "Scientific reports",
      "year": 2019,
      "pmid": "30674940",
      "doi": "10.1038/s41598-018-36680-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30674940/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:33071287",
      "type": "publication",
      "title": "Notch3 contributes to T-cell leukemia growth via regulation of the unfolded protein response.",
      "journal": "Oncogenesis",
      "year": 2020,
      "pmid": "33071287",
      "doi": "10.1038/s41389-020-00279-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33071287/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:38385272",
      "type": "publication",
      "title": "A NOTCH3-CXCL12-driven myeloma-tumor niche signaling axis promotes chemoresistance in multiple myeloma.",
      "journal": "Haematologica",
      "year": 2024,
      "pmid": "38385272",
      "doi": "10.3324/haematol.2023.284443",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38385272/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:41486357",
      "type": "publication",
      "title": "Targeting NOTCH3 to eradicate dormant and therapy-resistant multiple myeloma cells.",
      "journal": "Journal of experimental & clinical cancer research : CR",
      "year": 2026,
      "pmid": "41486357",
      "doi": "10.1186/s13046-025-03630-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41486357/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
