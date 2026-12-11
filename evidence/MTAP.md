# MTAP — evidence as a cancer driver

MTAP (methylthioadenosine phosphorylase, 9p21.3) sits about 100 kb telomeric to CDKN2A and is swept up in the same homozygous deletion — the commonest focal deletion in human cancer. It therefore poses the question *is MTAP the target of the 9p21 deletion, or the neighbour that comes along with CDKN2A?* The literature answers both ways and means it. A mouse knockout makes MTAP a tumour suppressor "independent of CDKN2A and ARF"; a 16-line bladder cancer deletion-mapping study concludes CDKN2A "is the most common target" and finds MTAP inside only six of nine deletions; the two 2016 *Science* papers that made MTAP famous describe its loss in so many words as a **"passenger" genomic alteration**. That is what `mixed-signals` records, and the verdict has not changed.

What has changed is that the second, stronger reason to report this gene now has a class to sit in. MTAP loss causes intracellular methylthioadenosine to accumulate, MTA partially inhibits PRMT5, and MTAP-null cells are selectively vulnerable to further PRMT5 or MAT2A inhibition. That is clinical: MTA-cooperative PRMT5 inhibitors have produced objective responses in patients with MTAP-deleted tumours, and MTAP deletion is the enrolment criterion for the trials. Under the revised vocabulary that is `treatment` of the **selection-biomarker** kind, held at high confidence, and the previous version of this file was wrong to say the schema could not express it. **MTAP deletion is worth reporting whether or not it drives anything** — and this file now says so in the JSON as well as the prose.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. Four clinical panels ship it, which meets the quorum. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Aliases searched

Aliases were read from NCBI Gene GeneID:4507 on 2026-12-08 (`otheraliases`: BDMF, DMSFH, DMSMFH, HEL-249, LGMBF, MSAP, c86fus) and cross-checked against HGNC:7413 the same date (alias symbols MSAP, c86fus). MTAP maps to 9p21.3.

| Query | Yield |
| --- | --- |
| `MTAP[Title]` + deletion / CDKN2A / PRMT5 | The core literature: co-deletion mapping, IHC surrogacy, and the synthetic-lethal programme. |
| `methylthioadenosine phosphorylase` (full enzyme name) | Where most pre-2010 work is published; the bare symbol misses the 1996–2005 co-deletion papers that make the case *against* the panel's call. |
| `MTAP[Title]` + leukemia / lymphoma / myeloma | 12 records — T-ALL deletion frequencies and NHL co-deletion. This is what moved the haematological row from unreviewed to reviewed. |
| `DMSFH` / `DMSMFH`, `diaphyseal medullary stenosis`, `bone dysplasia` | How the germline syndrome evidence was reached. |
| `MSAP` | Collides with unrelated proteins; those hits were not used. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 14 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | absent | — | Not flagged in the OncoKB list's MSK-HEME column |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | absent | — | Not flagged in the OncoKB list's FOUNDATION ONE HEME column |

## Gene class by cancer type

### Adult solid tumours — TSG + TREATMENT (tsg moderate, treatment high)

**For MTAP being a real tumour suppressor.** Mice homozygous for an *Mtap*-null allele die around embryonic day 8; heterozygotes are born at Mendelian ratios, look normal through their first year, then die prematurely (median survival 585 days) with enlarged spleens, altered thymic histology and lymphocytic liver infiltration, and the lymphomas are primarily T-cell in origin. The authors state the conclusion plainly: *Mtap* is a tumour suppressor gene **independent of CDKN2A and ARF** [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/). Re-introducing MTAP into MTAP-null MCF-7 breast adenocarcinoma cells did not change growth in standard culture but severely inhibited colony formation in soft agar and collagen and suppressed tumour formation in SCID mice; an active-site missense mutant did **not** produce the phenotype, so the suppression depends on enzymatic activity [PMID:12438261](https://pubmed.ncbi.nlm.nih.gov/12438261/). MTAP activity is 2.8-fold reduced in pancreatic adenocarcinoma and 6.3-fold in pancreatic neuroendocrine tumours against control pancreas, with 43–75% of nuclei having lost at least one MTAP copy [PMID:15534104](https://pubmed.ncbi.nlm.nih.gov/15534104/).

**For MTAP being the bystander.** In 16 bladder cancer cell lines, nine carried large (30 kb to >2,000 kb) homozygous 9p21 deletions; **all nine** included at least one CDKN2A exon, eight of nine included CDKN2B, and only **six of nine** included MTAP — the authors conclude CDKN2A "is the most common target" [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/). Across 92 Barrett-associated and 112 gastric adenocarcinoma cases on tissue microarray, loss of MTAP labelling occurred **exclusively** in conjunction with loss of p16 labelling [PMID:16224217](https://pubmed.ncbi.nlm.nih.gov/16224217/); the same group found concordant p16/MTAP loss in 6/73 pancreatic intraepithelial neoplasias [PMID:15832197](https://pubmed.ncbi.nlm.nih.gov/15832197/). And the framing in the two papers that put MTAP on every panel is unambiguous — MTAP "is frequently lost due to its proximity to the commonly deleted tumor suppressor gene, CDKN2A", revealing a vulnerability "augmented by a common 'passenger' genomic alteration" [PMID:26912360](https://pubmed.ncbi.nlm.nih.gov/26912360/); "the MTAP gene is frequently deleted in human cancers because of its chromosomal proximity to the tumor suppressor gene CDKN2A" [PMID:26912361](https://pubmed.ncbi.nlm.nih.gov/26912361/).

**How much daylight is there in practice?** Less than the TSG flag implies, but not none, and it is tissue-dependent. In pleural mesothelioma, MTAP immunohistochemistry showed the best concordance with 9p21 FISH among the 9p21.3-related proteins (κ = 0.69) with 100% specificity [PMID:28213009](https://pubmed.ncbi.nlm.nih.gov/28213009/) — that is, it tracks CDKN2A closely. In **peritoneal** mesothelioma the two come apart: MTAP IHC remained highly concordant with MTAP FISH (κ = 0.83) but concordance with CDKN2A FISH was poor and non-significant (κ = 0.21 for IHC, 0.33 for FISH), which the authors read as MTAP serving as an **independent** adjunct marker [PMID:42766860](https://pubmed.ncbi.nlm.nih.gov/42766860/).

**The treatment class, and why it is the strong one.** MTAP deletion creates a druggable dependency rather than describing one: MTAP-deleted cells are selectively sensitive to PRMT5 knockdown [PMID:26912360](https://pubmed.ncbi.nlm.nih.gov/26912360/), [PMID:26912361](https://pubmed.ncbi.nlm.nih.gov/26912361/) and to inhibition of the MAT2A/PRMT5/RIOK1 axis [PMID:27068473](https://pubmed.ncbi.nlm.nih.gov/27068473/). The MTA-cooperative PRMT5 inhibitor MRTX1719 was designed against that vulnerability [PMID:35041419](https://pubmed.ncbi.nlm.nih.gov/35041419/) and produced objective responses in patients with MTAP-deleted melanoma, gallbladder adenocarcinoma, mesothelioma, NSCLC and MPNST [PMID:37552839](https://pubmed.ncbi.nlm.nih.gov/37552839/). The class is now a programme rather than a single compound: TNG456 is a brain-penetrant MTA-cooperative PRMT5 inhibitor in phase I/II in MTAP-deleted solid tumours, with the authors putting MTAP homozygous deletion at 10–15% of all human cancers and up to 50% of high-grade gliomas [PMID:42150143](https://pubmed.ncbi.nlm.nih.gov/42150143/), and GTA182 reported an objective response rate approaching 30% with intracranial tumour shrinkage in a phase I trial [PMID:43018552](https://pubmed.ncbi.nlm.nih.gov/43018552/). MTAP status **selects who is enrolled**, which is `treatment` of the selection kind, and it does not depend on resolving the driver question at all.

### Haematological — TSG, moderate confidence (reviewed this time)

This group was recorded as unreviewed in the previous version of this file, which was wrong on its own evidence: the T-ALL deletion study it already cited is haematological. Real-time quantitative PCR for MTAP and p16 in 39 childhood T-ALL samples found homozygous MTAP deletion in 15 (38.5%) and p16 deletion in 23 (59%); in 29 adult T-cell leukaemia samples the figures were 20.7% and 27.6% [PMID:10803528](https://pubmed.ncbi.nlm.nih.gov/10803528/). Interphase FISH with a 250-kb contig spanning MTAP, CDKN2A and CDKN2B found deletions in 6 of 16 diffuse large-cell lymphomas and 1 of 9 low-grade non-Hodgkin lymphomas, with the deletion associated with histologic transformation from low-grade to diffuse large-cell disease [PMID:9591637](https://pubmed.ncbi.nlm.nih.gov/9591637/). The mouse germline heterozygote dies of T-cell lymphoma [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/).

The class is `tsg` and the confidence is moderate for exactly the reason it is moderate in solid tumours: in every human series MTAP is deleted **less often than CDKN2A**, which is what a co-deleted neighbour looks like, and the lymphoma study measured a contig covering all three genes rather than MTAP alone. No panel in this repository makes a haematological MTAP claim.

### Paediatric — TSG + germline, moderate confidence, with a transcript trap

The somatic paediatric evidence is leukaemia: homozygous MTAP deletion in 38.5% of 39 childhood T-ALL samples, against 59% for p16 [PMID:10803528](https://pubmed.ncbi.nlm.nih.gov/10803528/).

The germline flags are the interesting part, and they are justified — the inherited phenotype here really is neoplastic, which is the test. Diaphyseal medullary stenosis with **malignant fibrous histiocytoma** (DMS-MFH) is an autosomal-dominant syndrome of bone dysplasia, myopathy and **bone cancer**, mapped to 9p21-22, and it is caused by mutations in MTAP. But the mutations do not lie in the eight canonical MTAP exons: they lie in **previously uncharacterised terminal exons derived from ancient retroviral integrations**, and they act by exon skipping and dysregulated alternative splicing of all MTAP isoforms [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/). A germline pipeline using the standard MTAP transcript will not have those exons in its target region and will therefore not call the one class of germline MTAP variant known to cause a cancer predisposition syndrome. Both the paediatric and adult solid settings switch germline reporting on with no alternative transcript specified; whether the transcript in use covers the retroviral-derived exons is a concrete, checkable question.

Supporting the germline call from the other direction: *Mtap* heterozygous mice — germline, one allele — develop T-cell lymphoma and die early [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/).

MTAP does not appear among the 149 putative driver genes reported across 961 childhood, adolescent and young-adult tumours [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/). No paediatric trial of a PRMT5 inhibitor was found, so `treatment` is not carried across to this row.

## Events

### deletion — mixed (high)

Groups: adult_solid, paediatric

**Supporting**

- *Mtap* is a tumour suppressor gene independent of CDKN2A and ARF: homozygous null is embryonic-lethal, heterozygotes die prematurely of T-cell lymphoma. *Cancer Res* 2009 — [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/)
- Re-introducing MTAP into MTAP-null breast cancer cells suppressed anchorage-independent growth and tumour formation in SCID mice, dependent on enzymatic activity. *Cancer Res* 2002 — [PMID:12438261](https://pubmed.ncbi.nlm.nih.gov/12438261/)
- Homozygous MTAP deletion in 38.5% of childhood T-ALL and 20.7% of adult T-cell leukaemia. *Leukemia* 2000 — [PMID:10803528](https://pubmed.ncbi.nlm.nih.gov/10803528/)
- MTAP activity reduced 2.8–6.3-fold in pancreatic tumours, with MTAP-locus copy loss in 43–75% of nuclei. *Clin Cancer Res* 2004 — [PMID:15534104](https://pubmed.ncbi.nlm.nih.gov/15534104/)
- In peritoneal mesothelioma, MTAP deletion is substantially *discordant* with CDKN2A deletion (κ = 0.21–0.33), i.e. it occurs independently often enough to be an adjunct marker in its own right. *Histopathology* 2026 — [PMID:42766860](https://pubmed.ncbi.nlm.nih.gov/42766860/)
- Whatever it means causally, the deletion is the enrolment criterion for MTA-cooperative PRMT5 inhibitors and produced objective responses. *Cancer Discov* 2023 — [PMID:37552839](https://pubmed.ncbi.nlm.nih.gov/37552839/); phase I ORR approaching 30% — [PMID:43018552](https://pubmed.ncbi.nlm.nih.gov/43018552/)

**Refuting**

- MTAP loss is described by the discovering authors as a common **"passenger" genomic alteration**, frequently lost due to proximity to CDKN2A. *Science* 2016 — [PMID:26912360](https://pubmed.ncbi.nlm.nih.gov/26912360/)
- "The MTAP gene is frequently deleted in human cancers because of its chromosomal proximity to the tumor suppressor gene CDKN2A." *Science* 2016 — [PMID:26912361](https://pubmed.ncbi.nlm.nih.gov/26912361/)
- Deletion mapping in 16 bladder cancer cell lines: all nine 9p21 deletions covered CDKN2A, only six of nine covered MTAP; CDKN2A "is the most common target". *Urol Res* 1996 — [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/)
- Across 204 gastroesophageal cases, loss of MTAP labelling occurred **exclusively** together with loss of p16 labelling — MTAP never went without CDKN2A. *Am J Surg Pathol* 2005 — [PMID:16224217](https://pubmed.ncbi.nlm.nih.gov/16224217/)
- Concordant p16/MTAP loss in pancreatic intraepithelial neoplasia, used explicitly as a surrogate for *p16* homozygous deletion rather than as an MTAP event. *Mod Pathol* 2005 — [PMID:15832197](https://pubmed.ncbi.nlm.nih.gov/15832197/)
- Co-deletion of a contig spanning MTAP, CDKN2A and CDKN2B in non-Hodgkin lymphoma, reported as targeted deletion of *the CDKN2A region*. *Genes Chromosomes Cancer* 1998 — [PMID:9591637](https://pubmed.ncbi.nlm.nih.gov/9591637/)

`mixed` with `high` confidence, which may read oddly: the *event* is not in doubt — MTAP homozygous deletion is frequent, well measured and reproducible across tissues, at 10–15% of all human cancers by one recent count [PMID:42150143](https://pubmed.ncbi.nlm.nih.gov/42150143/). What is in doubt is what it means causally. The functional work says MTAP loss is itself tumour-suppressive; the cohort and deletion-mapping work says the deletion boundary is drawn by CDKN2A and MTAP is inside it a variable fraction of the time. Both are well supported, which is the definition of `mixed` — and neither affects the therapeutic use of the call.

For a reporting panel the practical consequences are narrow and worth stating:

1. **MTAP deletion with CDKN2A also deleted** — the common case, well supported as an event, ambiguous as an MTAP-specific driver call, and *fully actionable as a PRMT5/MAT2A selection biomarker regardless*.
2. **MTAP deletion with CDKN2A intact** — rare, and the only configuration in which an MTAP-specific driver claim stands on its own. It is also the configuration the peritoneal mesothelioma data say is commoner than assumed [PMID:42766860](https://pubmed.ncbi.nlm.nih.gov/42766860/).
3. **CDKN2A deleted, MTAP intact** — common (three of nine bladder lines [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/)), and the case where dropping MTAP from the panel costs a patient trial eligibility, because MTAP status cannot be inferred from CDKN2A status.

### germline — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- DMS-MFH, an autosomal-dominant bone dysplasia, myopathy and **bone sarcoma** syndrome, is caused by germline MTAP mutations acting through exon skipping and dysregulated splicing. *Am J Hum Genet* 2012 — [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/)
- Germline *Mtap* heterozygosity in mouse causes premature death from T-cell lymphoma. *Cancer Res* 2009 — [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/)

**Refuting**

- None found.

A real germline cancer-predisposition gene — the inherited phenotype includes malignant fibrous histiocytoma of bone, so `germline` is the right class rather than a non-neoplastic inherited disease mislabelled. Two caveats. The causal mutations sit in retroviral-derived terminal exons outside the eight canonical MTAP exons [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/), so the flag is only as good as the transcript behind it. And DMS-MFH is vanishingly rare — a handful of families — so `germline` on a gene of this size will return far more incidental variants than diagnoses.

### amplification — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

**This flag is set by one panel and has no literature behind it in either direction.** The entire MTAP cancer literature concerns loss — homozygous deletion, reduced enzymatic activity, loss of IHC labelling — and the therapeutic programme built on the gene is a synthetic-lethal response to its *absence*. No cohort reporting recurrent somatic MTAP copy gain was found. Direction is `untested` rather than `refuting` because no paper argues against it; nobody has looked.

### disruption — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way for somatic structural disruption of the MTAP gene body as an event distinct from the surrounding 9p21 deletion.

In practice most somatic MTAP structural events will be the breakpoints of the deletion already covered above; 9p21 deletions in bladder lines ranged from 30 kb to over 2,000 kb and partially covered MTAP in some cases [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/), so partial-gene events certainly occur, but no study was found testing them as an independent class. The one place splice-level disruption of MTAP is clearly causal is germline DMS-MFH [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/), which the germline flags, not this one, cover.

### missense — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way in a cancer cohort.

Worth a sentence more than a flat "nothing found", because the mechanism is not implausible: MTAP's tumour-suppressive effect in MCF-7 cells required enzymatic activity, and an **active-site missense mutant failed to suppress** anchorage-independent growth [PMID:12438261](https://pubmed.ncbi.nlm.nih.gov/12438261/). A damaging missense would therefore be expected to phenocopy deletion, including for the PRMT5 vulnerability, which would make it therapeutically relevant. What is missing is any cohort reporting recurrent somatic MTAP missense in human tumours; MTAP is inactivated by deletion.

### truncating — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent somatic MTAP nonsense, frameshift or splice variants was found. Confidence is `low` because no systematic sequencing study of MTAP in deletion-negative tumours was found either — this is an untested flag rather than a tested-and-negative one, and the distinction is the difference between "nobody looked" and "somebody looked and found nothing".

### hotspot — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No recurrent MTAP hotspot residue has been published in cancer, and CACAO carries no entry for this gene under any of its four entry kinds. A hotspot flag on a gene whose entire inactivation literature is homozygous deletion is hard to justify, and paediatric reporting — which covers `disruption` and `deletion` only — does not include it.

## Evidence against

Searched deliberately, and the refuting material here is substantial and easy to find, because the field itself frames MTAP loss as a passenger. The four strongest items are cited above: the two 2016 *Science* papers' own wording [PMID:26912360](https://pubmed.ncbi.nlm.nih.gov/26912360/), [PMID:26912361](https://pubmed.ncbi.nlm.nih.gov/26912361/); the bladder-line deletion mapping showing CDKN2A is the common target [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/); and the gastroesophageal tissue microarray in which MTAP loss never occurred without p16 loss [PMID:16224217](https://pubmed.ncbi.nlm.nih.gov/16224217/).

The recurrence-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not bite here in its usual form, since MTAP's support is copy-number and functional rather than a mutation-significance test — but its underlying lesson, that statistical prominence can have a non-causal explanation, applies in the 9p21 case about as directly as it can: MTAP's prominence has a known non-causal explanation, namely its address.

Note what the passenger argument does **not** touch. Every one of the refuting papers is an argument about causation, and none of them weakens the therapeutic claim: a vulnerability created by a passenger deletion is still a vulnerability, and the 2016 papers say so themselves.

## Sources

Entries 1–18 were resolved through PubMed on 2026-12-03 and carried over from the previous review; entries 19–21 were resolved through PubMed in this session on 2026-12-08. Titles, journals, years and DOIs are as the API returned them. PMID:12438261 and PMID:9591637 predate DOI assignment for those journal volumes and the API returned none, so the PubMed link is the only identifier given. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | MTAP deletion confers enhanced dependency on the PRMT5 arginine methyltransferase in cancer cells. *Science* | 2016 | [PMID:26912360](https://pubmed.ncbi.nlm.nih.gov/26912360/) · [doi](https://doi.org/10.1126/science.aad5214) |
| 2 | Disordered methionine metabolism in MTAP/CDKN2A-deleted cancers leads to dependence on PRMT5. *Science* | 2016 | [PMID:26912361](https://pubmed.ncbi.nlm.nih.gov/26912361/) · [doi](https://doi.org/10.1126/science.aad5944) |
| 3 | MTAP Deletions in Cancer Create Vulnerability to Targeting of the MAT2A/PRMT5/RIOK1 Axis. *Cell Rep* | 2016 | [PMID:27068473](https://pubmed.ncbi.nlm.nih.gov/27068473/) · [doi](https://doi.org/10.1016/j.celrep.2016.03.043) |
| 4 | MRTX1719 Is an MTA-Cooperative PRMT5 Inhibitor That Exhibits Synthetic Lethality in Preclinical Models and Patients with MTAP-Deleted Cancer. *Cancer Discov* | 2023 | [PMID:37552839](https://pubmed.ncbi.nlm.nih.gov/37552839/) · [doi](https://doi.org/10.1158/2159-8290.CD-23-0669) |
| 5 | Fragment-Based Discovery of MRTX1719, a Synthetic Lethal Inhibitor of the PRMT5•MTA Complex for the Treatment of MTAP-Deleted Cancers. *J Med Chem* | 2022 | [PMID:35041419](https://pubmed.ncbi.nlm.nih.gov/35041419/) · [doi](https://doi.org/10.1021/acs.jmedchem.1c01900) |
| 6 | Mice heterozygous for germ-line mutations in methylthioadenosine phosphorylase (MTAP) die prematurely of T-cell lymphoma. *Cancer Res* | 2009 | [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/) · [doi](https://doi.org/10.1158/0008-5472.CAN-09-0145) |
| 7 | Methylthioadenosine phosphorylase, a gene frequently codeleted with p16(cdkN2a/ARF), acts as a tumor suppressor in a breast cancer cell line. *Cancer Res* | 2002 | [PMID:12438261](https://pubmed.ncbi.nlm.nih.gov/12438261/) |
| 8 | Loss of methylthioadenosine phosphorylase and elevated ornithine decarboxylase is common in pancreatic cancer. *Clin Cancer Res* | 2004 | [PMID:15534104](https://pubmed.ncbi.nlm.nih.gov/15534104/) · [doi](https://doi.org/10.1158/1078-0432.CCR-04-0972) |
| 9 | Detection of methylthioadenosine phosphorylase (MTAP) and p16 gene deletion in T cell acute lymphoblastic leukemia by real-time quantitative PCR assay. *Leukemia* | 2000 | [PMID:10803528](https://pubmed.ncbi.nlm.nih.gov/10803528/) · [doi](https://doi.org/10.1038/sj.leu.2401771) |
| 10 | Primate genome gain and loss: a bone dysplasia, muscular dystrophy, and bone cancer syndrome resulting from mutated retroviral-derived MTAP transcripts. *Am J Hum Genet* | 2012 | [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/) · [doi](https://doi.org/10.1016/j.ajhg.2012.02.024) |
| 11 | The 9p21 region in bladder cancer cell lines: large homozygous deletion inactivate the CDKN2, CDKN2B and MTAP genes. *Urol Res* | 1996 | [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/) · [doi](https://doi.org/10.1007/BF00295899) |
| 12 | Concordant loss of MTAP and p16/CDKN2A expression in gastroesophageal carcinogenesis: evidence of homozygous deletion in esophageal noninvasive precursor lesions and therapeutic implications. *Am J Surg Pathol* | 2005 | [PMID:16224217](https://pubmed.ncbi.nlm.nih.gov/16224217/) · [doi](https://doi.org/10.1097/01.pas.0000170349.47680.e8) |
| 13 | Concordant loss of MTAP and p16/CDKN2A expression in pancreatic intraepithelial neoplasia: evidence of homozygous deletion in a noninvasive precursor lesion. *Mod Pathol* | 2005 | [PMID:15832197](https://pubmed.ncbi.nlm.nih.gov/15832197/) · [doi](https://doi.org/10.1038/modpathol.3800377) |
| 14 | Immunohistochemical detection of MTAP and BAP1 protein loss for mesothelioma diagnosis: Comparison with 9p21 FISH and BAP1 immunohistochemistry. *Lung Cancer* | 2017 | [PMID:28213009](https://pubmed.ncbi.nlm.nih.gov/28213009/) · [doi](https://doi.org/10.1016/j.lungcan.2016.12.017) |
| 15 | Low frequency of MTAP co-deletion with CDKN2A in peritoneal mesothelioma suggests an independent diagnostic role for MTAP. *Histopathology* | 2026 | [PMID:42766860](https://pubmed.ncbi.nlm.nih.gov/42766860/) · [doi](https://doi.org/10.1111/his.70276) |
| 16 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 17 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 18 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 19 | Codeletion of CDKN2 and MTAP genes in a subset of non-Hodgkin's lymphoma may be associated with histologic transformation from low-grade to diffuse large-cell lymphoma. *Genes, chromosomes & cancer* | 1998 | [PMID:9591637](https://pubmed.ncbi.nlm.nih.gov/9591637/) |
| 20 | The Discovery of TNG456: A Highly Potent, Selective, Brain-Penetrant MTA-Cooperative PRMT5 Inhibitor for the Treatment of MTAP-Deleted Cancers. *Journal of medicinal chemistry* | 2026 | [PMID:42150143](https://pubmed.ncbi.nlm.nih.gov/42150143/) · [doi](https://doi.org/10.1021/acs.jmedchem.6c00035) |
| 21 | Discovery of GTA182, a Novel CNS-Active Tricyclic Amide MTA-Cooperative PRMT5 Inhibitor for MTAP-Deleted Cancers. *Journal of medicinal chemistry* | 2026 | [PMID:43018552](https://pubmed.ncbi.nlm.nih.gov/43018552/) · [doi](https://doi.org/10.1021/acs.jmedchem.6c02121) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MTAP",
  "hgnc_id": "HGNC:7413",
  "aliases": [
    "MSAP",
    "BDMF",
    "DMSFH",
    "DMSMFH",
    "LGMBF",
    "HEL-249",
    "c86fus",
    "methylthioadenosine phosphorylase"
  ],
  "aliases_source": "NCBI Gene GeneID:4507, read 2026-12-08 via E-utilities esummary (otheraliases BDMF, DMSFH, DMSMFH, HEL-249, LGMBF, MSAP, c86fus); cross-checked against HGNC:7413 at rest.genenames.org the same date, which lists alias symbols MSAP and c86fus.",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "Four clinical panels ship MTAP, which meets the quorum and establishes it as cancer-associated - and the strongest reason to report it is therapeutic: MTAP deletion selects patients for MTA-cooperative PRMT5 inhibitors, which have produced objective responses, so the gene carries the `treatment` class as a selection biomarker. Whether it is also a driver is genuinely unresolved and is now recorded as such rather than as a verdict: MTAP sits 100 kb from CDKN2A at 9p21 and is co-deleted with it in the commonest focal deletion in cancer, a mouse knockout makes it a tumour suppressor independent of CDKN2A and ARF, while deletion mapping puts CDKN2A at the centre of the interval and the papers that made MTAP famous call its loss a passenger.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "pancreatic adenocarcinoma",
        "pleural and peritoneal mesothelioma",
        "bladder carcinoma",
        "oesophageal and gastric adenocarcinoma",
        "glioma",
        "melanoma"
      ],
      "note": "Two classes, and they are held at different strengths. `tsg` is supported at moderate strength - Mtap-null is embryonic lethal, heterozygous mice die early of T-cell lymphoma and re-introducing MTAP suppresses anchorage-independent growth - but contested, because deletion mapping put CDKN2A in all nine bladder-line deletions and MTAP in only six, and in 204 gastroesophageal cases MTAP loss never occurred without p16 loss. `treatment` is the high-confidence class and is of the selection-biomarker kind: MTAP homozygous deletion is the enrolment criterion for MTA-cooperative PRMT5 inhibitors, with objective responses reported for MRTX1719 and a phase I response rate approaching 30% for GTA182. The overall confidence recorded here is high because it is driven by the treatment claim; the driver claim alone would be moderate."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "T-cell acute lymphoblastic leukaemia",
        "adult T-cell leukaemia",
        "diffuse large-cell lymphoma"
      ],
      "note": "Reviewed in this round, where the previous version recorded the group as unreviewed on evidence it had already cited. Homozygous MTAP deletion occurs in 38.5% of childhood and 20.7% of adult T-cell leukaemia, and a 250-kb contig spanning MTAP/CDKN2A/CDKN2B is deleted in 6 of 16 diffuse large-cell lymphomas in association with histologic transformation. Confidence is moderate for the same reason as in solid tumours: MTAP is deleted less often than CDKN2A in every series, and the lymphoma assay could not separate the three genes."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "childhood T-cell acute lymphoblastic leukaemia",
        "diaphyseal medullary stenosis with malignant fibrous histiocytoma"
      ],
      "note": "The somatic paediatric evidence is homozygous MTAP deletion in 38.5% of 39 childhood T-ALL samples, against 59% for p16 - the co-deletion pattern again. The germline class is earned rather than borrowed: DMS-MFH is an autosomal-dominant syndrome whose phenotype includes malignant fibrous histiocytoma of bone, so the inherited disease is neoplastic, but the causal mutations lie in retroviral-derived terminal exons outside the eight canonical MTAP exons and a standard transcript will not call them. No paediatric PRMT5-inhibitor trial was found, so the treatment class is not carried across to this row."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:19567676",
        "PMID:12438261",
        "PMID:10803528",
        "PMID:15534104",
        "PMID:42766860",
        "PMID:37552839",
        "PMID:43018552"
      ],
      "refuting": [
        "PMID:26912360",
        "PMID:26912361",
        "PMID:8873383",
        "PMID:16224217",
        "PMID:15832197",
        "PMID:9591637"
      ],
      "note": "The event is not in doubt - MTAP homozygous deletion is frequent, reproducible and put at 10-15% of all human cancers - but what it means causally is, because the functional work makes MTAP loss tumour-suppressive while the deletion-mapping and IHC work puts CDKN2A at the centre of the interval. Both sides are well supported, which is what `mixed` records. Neither side affects the therapeutic use of the call, since the deletion is the selection criterion for PRMT5 inhibitors whether it is a driver or a passenger."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22464254",
        "PMID:19567676"
      ],
      "refuting": [],
      "note": "Germline MTAP mutation causes DMS-MFH, whose phenotype includes malignant fibrous histiocytoma of bone, so this is a genuine cancer predisposition rather than a non-neoplastic inherited disease. Two caveats: the causal mutations sit in retroviral-derived terminal exons outside the eight canonical MTAP exons, so the flag is only as good as the transcript behind it, and the syndrome is vanishingly rare, so germline will return far more incidental variants than diagnoses."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Reported in one adult solid setting alone and supported by nothing in either direction. The entire MTAP cancer literature concerns loss - homozygous deletion, reduced enzymatic activity, loss of IHC labelling - and the therapeutic programme is a synthetic-lethal response to the gene's absence. Direction is `untested` rather than `refuting` because no paper argues against copy gain; nobody has looked."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No study was found testing somatic structural disruption of the MTAP gene body as an event distinct from the surrounding 9p21 deletion. Partial-gene events certainly occur, since 9p21 deletions in bladder lines ranged from 30 kb to over 2,000 kb and covered MTAP only partially in some cases. The one setting where splice-level disruption of MTAP is clearly causal is germline DMS-MFH, which the germline flags cover instead."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent somatic MTAP missense in human tumours was found, and MTAP is inactivated by deletion rather than by point mutation. The mechanism is not implausible, since an active-site missense mutant failed to suppress anchorage-independent growth where wild-type MTAP did, so a damaging missense would be expected to phenocopy deletion including for the PRMT5 vulnerability. What is missing is the cohort, not the mechanism."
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
      "note": "No cohort reporting recurrent somatic MTAP nonsense, frameshift or splice variants was found. Confidence is low because no systematic sequencing study of MTAP in deletion-negative tumours was found either, so this is an untested flag rather than a tested-and-negative one."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent MTAP hotspot residue has been published in cancer, and CACAO carries no entry for this gene under any of its four entry kinds. A hotspot flag on a gene whose entire inactivation literature is homozygous deletion is hard to justify. Paediatric reporting, which covers disruption and deletion only, does not include it."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 14 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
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
      "status": "absent",
      "role": "",
      "detail": "Not flagged in the OncoKB list's MSK-HEME column",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "Not flagged in the OncoKB list's FOUNDATION ONE HEME column",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:26912360",
      "type": "publication",
      "title": "MTAP deletion confers enhanced dependency on the PRMT5 arginine methyltransferase in cancer cells.",
      "journal": "Science",
      "year": 2016,
      "pmid": "26912360",
      "doi": "10.1126/science.aad5214",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26912360/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26912361",
      "type": "publication",
      "title": "Disordered methionine metabolism in MTAP/CDKN2A-deleted cancers leads to dependence on PRMT5.",
      "journal": "Science",
      "year": 2016,
      "pmid": "26912361",
      "doi": "10.1126/science.aad5944",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26912361/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27068473",
      "type": "publication",
      "title": "MTAP Deletions in Cancer Create Vulnerability to Targeting of the MAT2A/PRMT5/RIOK1 Axis.",
      "journal": "Cell Rep",
      "year": 2016,
      "pmid": "27068473",
      "doi": "10.1016/j.celrep.2016.03.043",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27068473/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37552839",
      "type": "publication",
      "title": "MRTX1719 Is an MTA-Cooperative PRMT5 Inhibitor That Exhibits Synthetic Lethality in Preclinical Models and Patients with MTAP-Deleted Cancer.",
      "journal": "Cancer Discov",
      "year": 2023,
      "pmid": "37552839",
      "doi": "10.1158/2159-8290.CD-23-0669",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37552839/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35041419",
      "type": "publication",
      "title": "Fragment-Based Discovery of MRTX1719, a Synthetic Lethal Inhibitor of the PRMT5-MTA Complex for the Treatment of MTAP-Deleted Cancers.",
      "journal": "J Med Chem",
      "year": 2022,
      "pmid": "35041419",
      "doi": "10.1021/acs.jmedchem.1c01900",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35041419/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19567676",
      "type": "publication",
      "title": "Mice heterozygous for germ-line mutations in methylthioadenosine phosphorylase (MTAP) die prematurely of T-cell lymphoma.",
      "journal": "Cancer Res",
      "year": 2009,
      "pmid": "19567676",
      "doi": "10.1158/0008-5472.CAN-09-0145",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19567676/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12438261",
      "type": "publication",
      "title": "Methylthioadenosine phosphorylase, a gene frequently codeleted with p16(cdkN2a/ARF), acts as a tumor suppressor in a breast cancer cell line.",
      "journal": "Cancer Res",
      "year": 2002,
      "pmid": "12438261",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12438261/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15534104",
      "type": "publication",
      "title": "Loss of methylthioadenosine phosphorylase and elevated ornithine decarboxylase is common in pancreatic cancer.",
      "journal": "Clin Cancer Res",
      "year": 2004,
      "pmid": "15534104",
      "doi": "10.1158/1078-0432.CCR-04-0972",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15534104/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:10803528",
      "type": "publication",
      "title": "Detection of methylthioadenosine phosphorylase (MTAP) and p16 gene deletion in T cell acute lymphoblastic leukemia by real-time quantitative PCR assay.",
      "journal": "Leukemia",
      "year": 2000,
      "pmid": "10803528",
      "doi": "10.1038/sj.leu.2401771",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10803528/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22464254",
      "type": "publication",
      "title": "Primate genome gain and loss: a bone dysplasia, muscular dystrophy, and bone cancer syndrome resulting from mutated retroviral-derived MTAP transcripts.",
      "journal": "Am J Hum Genet",
      "year": 2012,
      "pmid": "22464254",
      "doi": "10.1016/j.ajhg.2012.02.024",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22464254/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:8873383",
      "type": "publication",
      "title": "The 9p21 region in bladder cancer cell lines: large homozygous deletion inactivate the CDKN2, CDKN2B and MTAP genes.",
      "journal": "Urol Res",
      "year": 1996,
      "pmid": "8873383",
      "doi": "10.1007/BF00295899",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8873383/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16224217",
      "type": "publication",
      "title": "Concordant loss of MTAP and p16/CDKN2A expression in gastroesophageal carcinogenesis: evidence of homozygous deletion in esophageal noninvasive precursor lesions and therapeutic implications.",
      "journal": "Am J Surg Pathol",
      "year": 2005,
      "pmid": "16224217",
      "doi": "10.1097/01.pas.0000170349.47680.e8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16224217/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15832197",
      "type": "publication",
      "title": "Concordant loss of MTAP and p16/CDKN2A expression in pancreatic intraepithelial neoplasia: evidence of homozygous deletion in a noninvasive precursor lesion.",
      "journal": "Mod Pathol",
      "year": 2005,
      "pmid": "15832197",
      "doi": "10.1038/modpathol.3800377",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15832197/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28213009",
      "type": "publication",
      "title": "Immunohistochemical detection of MTAP and BAP1 protein loss for mesothelioma diagnosis: Comparison with 9p21 FISH and BAP1 immunohistochemistry.",
      "journal": "Lung Cancer",
      "year": 2017,
      "pmid": "28213009",
      "doi": "10.1016/j.lungcan.2016.12.017",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28213009/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42766860",
      "type": "publication",
      "title": "Low frequency of MTAP co-deletion with CDKN2A in peritoneal mesothelioma suggests an independent diagnostic role for MTAP.",
      "journal": "Histopathology",
      "year": 2026,
      "pmid": "42766860",
      "doi": "10.1111/his.70276",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42766860/",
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
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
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
      "id": "PMID:9591637",
      "type": "publication",
      "title": "Codeletion of CDKN2 and MTAP genes in a subset of non-Hodgkin's lymphoma may be associated with histologic transformation from low-grade to diffuse large-cell lymphoma.",
      "journal": "Genes, chromosomes & cancer",
      "year": 1998,
      "pmid": "9591637",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9591637/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42150143",
      "type": "publication",
      "title": "The Discovery of TNG456: A Highly Potent, Selective, Brain-Penetrant MTA-Cooperative PRMT5 Inhibitor for the Treatment of MTAP-Deleted Cancers.",
      "journal": "Journal of medicinal chemistry",
      "year": 2026,
      "pmid": "42150143",
      "doi": "10.1021/acs.jmedchem.6c00035",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42150143/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:43018552",
      "type": "publication",
      "title": "Discovery of GTA182, a Novel CNS-Active Tricyclic Amide MTA-Cooperative PRMT5 Inhibitor for MTAP-Deleted Cancers.",
      "journal": "Journal of medicinal chemistry",
      "year": 2026,
      "pmid": "43018552",
      "doi": "10.1021/acs.jmedchem.6c02121",
      "url": "https://pubmed.ncbi.nlm.nih.gov/43018552/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
