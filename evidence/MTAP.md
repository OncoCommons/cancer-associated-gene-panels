# MTAP — evidence as a cancer driver

MTAP (methylthioadenosine phosphorylase, 9p21.3) sits about 100 kb telomeric to CDKN2A and is swept up in the same homozygous deletion — the commonest focal deletion in human cancer. It therefore poses exactly the question `evidence/CDKN2B.md` poses, and poses it harder: **is MTAP the target of the 9p21 deletion, or the neighbour that comes along with CDKN2A?** The literature answers both ways and means it. A mouse knockout makes MTAP a tumour suppressor "independent of CDKN2A and ARF"; a 16-line bladder cancer deletion-mapping study concludes CDKN2A "is the most common target" and finds MTAP inside only six of nine deletions; the two 2016 *Science* papers that made MTAP famous describe its loss in so many words as a **"passenger" genomic alteration**.

Those same two papers are the reason this gene matters most, and the reason matters is not driver status at all. MTAP loss causes intracellular methylthioadenosine to accumulate, MTA partially inhibits PRMT5, and MTAP-null cells are therefore selectively vulnerable to further PRMT5 or MAT2A inhibition. That is now a clinical reality: the MTA-cooperative PRMT5 inhibitor MRTX1719 produced objective responses in patients with MTAP-deleted melanoma, gallbladder adenocarcinoma, mesothelioma, NSCLC and MPNST. **MTAP deletion is worth reporting whether or not it drives anything.** The schema here cannot express that — `likelihoodType` offers ONCO or TSG and the class vocabulary offers onco/tsg/germline/pgx, none of which means "synthetic-lethal biomarker" — so it is said here in prose and must not be read out of the JSON.

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 5

## Panel claims

`gene_context.py` reports a class disagreement: the adult panels call MTAP TSG, and ITCC_PEAD calls it TSG **plus germline**.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG + germline | disruption, deletion, **germline** (`reportGermlineVariant`, `reportGermlineHotspot`, `reportGermlineDisruption`, `reportGermlineDeletion` all `ANY`) |

The four Hartwig entries are identical to each other. **MTAP is absent from Hartwig_AS 5.34**, the most recent Hartwig panel here — note that CDKN2A *is* retained at 5.34 while both of its 9p21 neighbours, CDKN2B and MTAP, were dropped. That pattern is consistent with a deliberate decision to report the 9p21 deletion through CDKN2A alone. If so it is a coherent position on the driver question, and it has a cost: it removes the MTAP-specific result that PRMT5/MAT2A trial eligibility is read from. MTAP is also absent from TSO500_AS 2.3.0 and from the IntOGen haematological panel.

The ITCC panel is unusual in a useful way: it is the only panel in the repository that sets germline flags for MTAP, and — uniquely among the four flags the adult panels set but it does not — it declines to flag hotspot, missense or truncating. On the evidence below, that is the better-calibrated flag set of the two.

## Gene class by cancer type

### Adult solid tumours — TSG, but contested as the *target* of its own deletion (moderate confidence)

**For MTAP being a real tumour suppressor.** Mice homozygous for an *Mtap*-null allele die around embryonic day 8; heterozygotes are born at Mendelian ratios, look normal through their first year, then die prematurely (median survival 585 days) with enlarged spleens, altered thymic histology and lymphocytic liver infiltration, and the lymphomas are primarily T-cell in origin. The authors state the conclusion plainly: *Mtap* is a tumour suppressor gene **independent of CDKN2A and ARF** [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/). Re-introducing MTAP into MTAP-null MCF-7 breast adenocarcinoma cells did not change growth in standard culture but severely inhibited colony formation in soft agar and collagen and suppressed tumour formation in SCID mice; an active-site missense mutant did **not** produce the phenotype, so the suppression depends on enzymatic activity and tracks intracellular polyamine levels [PMID:12438261](https://pubmed.ncbi.nlm.nih.gov/12438261/). MTAP activity is 2.8-fold reduced in pancreatic adenocarcinoma and 6.3-fold in pancreatic neuroendocrine tumours against control pancreas, with 43–75% of nuclei having lost at least one MTAP copy [PMID:15534104](https://pubmed.ncbi.nlm.nih.gov/15534104/).

**For MTAP being the bystander.** In 16 bladder cancer cell lines, nine carried large (30 kb to >2,000 kb) homozygous 9p21 deletions; **all nine** included at least one CDKN2A exon, eight of nine included CDKN2B, and only **six of nine** included MTAP — the authors conclude that 9p21 deletions usually inactivate all three but that CDKN2A "is the most common target" [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/). Across 92 Barrett-associated and 112 gastric adenocarcinoma cases on tissue microarray, loss of MTAP labelling occurred **exclusively** in conjunction with loss of p16 labelling [PMID:16224217](https://pubmed.ncbi.nlm.nih.gov/16224217/); the same group found concordant p16/MTAP loss in 6/73 pancreatic intraepithelial neoplasias [PMID:15832197](https://pubmed.ncbi.nlm.nih.gov/15832197/). And the framing in the two papers that put MTAP on every panel is unambiguous — MTAP "is frequently lost due to its proximity to the commonly deleted tumor suppressor gene, CDKN2A", revealing a vulnerability "augmented by a common 'passenger' genomic alteration" [PMID:26912360](https://pubmed.ncbi.nlm.nih.gov/26912360/); "the MTAP gene is frequently deleted in human cancers because of its chromosomal proximity to the tumor suppressor gene CDKN2A" [PMID:26912361](https://pubmed.ncbi.nlm.nih.gov/26912361/).

**How much daylight is there between MTAP and CDKN2A in practice?** Less than the TSG flag implies, but not none, and it is tissue-dependent. In pleural mesothelioma, MTAP immunohistochemistry showed the best concordance with 9p21 FISH among the 9p21.3-related proteins (κ = 0.69) with 100% specificity [PMID:28213009](https://pubmed.ncbi.nlm.nih.gov/28213009/) — that is, it tracks CDKN2A closely. In **peritoneal** mesothelioma the two come apart: MTAP IHC remained highly concordant with MTAP FISH (κ = 0.83) but concordance with CDKN2A FISH was poor and non-significant (κ = 0.21 for IHC, 0.33 for FISH), which the authors attribute to a lower MTAP/CDKN2A co-deletion rate at that site and read as MTAP serving as an **independent** adjunct marker [PMID:42766860](https://pubmed.ncbi.nlm.nih.gov/42766860/).

`tsg` with `moderate` confidence is the honest class: the suppressor function is demonstrated, but whether a given clinical 9p21 deletion is selected *for MTAP* is unresolved and probably varies by tissue.

### Haematological — not reviewed

No panel in this repository lists MTAP in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MTAP has no haematological role.

### Paediatric — TSG + germline; both flags have support, with a transcript trap (moderate confidence)

The somatic paediatric evidence is leukaemia. Real-time quantitative PCR for MTAP and p16 in 39 childhood T-ALL samples found homozygous MTAP deletion in 15 (38.5%) and p16 deletion in 23 (59%); in 29 adult T-cell leukaemia samples the figures were 20.7% and 27.6% [PMID:10803528](https://pubmed.ncbi.nlm.nih.gov/10803528/). Note the same gap as in the solid tumours: MTAP is deleted substantially less often than p16, which is what a co-deleted neighbour looks like.

The germline flags are the interesting part, and they are justified — with a caveat that matters operationally. Diaphyseal medullary stenosis with malignant fibrous histiocytoma (DMS-MFH) is an autosomal-dominant syndrome of bone dysplasia, myopathy and bone cancer, mapped to 9p21-22, and it is caused by mutations in MTAP. But the mutations do not lie in the eight canonical MTAP exons: they lie in **previously uncharacterised terminal exons derived from ancient retroviral integrations**, and they act by exon skipping and dysregulated alternative splicing of all MTAP isoforms [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/). A germline pipeline using the standard MTAP transcript will not have those exons in its target region and will therefore not call the one class of germline MTAP variant known to cause a cancer predisposition syndrome. ITCC_PEAD sets `reportGermlineVariant=ANY` with no `additionalReportedTranscripts` entry; whether the transcript in use covers the retroviral-derived exons is a concrete, checkable question.

Supporting the germline call from the other direction: *Mtap* heterozygous mice — germline, one allele — develop T-cell lymphoma and die early [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/), which is a germline heterozygous predisposition phenotype in an animal model.

MTAP does not appear among the 149 putative driver genes reported across 961 childhood, adolescent and young-adult tumours [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/).

## Events

### deletion — mixed (high)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- *Mtap* is a tumour suppressor gene independent of CDKN2A and ARF: homozygous null is embryonic-lethal, heterozygotes die prematurely of T-cell lymphoma. *Cancer Res* 2009 — [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/)
- Re-introducing MTAP into MTAP-null breast cancer cells suppressed anchorage-independent growth and tumour formation in SCID mice, dependent on enzymatic activity. *Cancer Res* 2002 — [PMID:12438261](https://pubmed.ncbi.nlm.nih.gov/12438261/)
- Homozygous MTAP deletion in 38.5% of childhood T-ALL and 20.7% of adult T-cell leukaemia. *Leukemia* 2000 — [PMID:10803528](https://pubmed.ncbi.nlm.nih.gov/10803528/)
- MTAP activity reduced 2.8–6.3-fold in pancreatic tumours, with MTAP-locus copy loss in 43–75% of nuclei. *Clin Cancer Res* 2004 — [PMID:15534104](https://pubmed.ncbi.nlm.nih.gov/15534104/)
- In peritoneal mesothelioma, MTAP deletion is substantially *discordant* with CDKN2A deletion (κ = 0.21–0.33), i.e. it occurs independently often enough to be an adjunct marker in its own right. *Histopathology* 2026 — [PMID:42766860](https://pubmed.ncbi.nlm.nih.gov/42766860/)

**Refuting**

- MTAP loss is described by the discovering authors as a common **"passenger" genomic alteration**, frequently lost due to proximity to CDKN2A. *Science* 2016 — [PMID:26912360](https://pubmed.ncbi.nlm.nih.gov/26912360/)
- "The MTAP gene is frequently deleted in human cancers because of its chromosomal proximity to the tumor suppressor gene CDKN2A." *Science* 2016 — [PMID:26912361](https://pubmed.ncbi.nlm.nih.gov/26912361/)
- Deletion mapping in 16 bladder cancer cell lines: all nine 9p21 deletions covered CDKN2A, only six of nine covered MTAP; CDKN2A "is the most common target". *Urol Res* 1996 — [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/)
- Across 204 gastroesophageal cases, loss of MTAP labelling occurred **exclusively** together with loss of p16 labelling — MTAP never went without CDKN2A. *Am J Surg Pathol* 2005 — [PMID:16224217](https://pubmed.ncbi.nlm.nih.gov/16224217/)
- Concordant p16/MTAP loss in pancreatic intraepithelial neoplasia, used explicitly as a surrogate for *p16* homozygous deletion rather than as an MTAP event. *Mod Pathol* 2005 — [PMID:15832197](https://pubmed.ncbi.nlm.nih.gov/15832197/)

`mixed` with `high` confidence, which may read oddly: the *event* is not in doubt — MTAP homozygous deletion is frequent, well measured and reproducible across tissues. What is in doubt is what it means. The functional work says MTAP loss is itself tumour-suppressive; the cohort and deletion-mapping work says the deletion boundary is drawn by CDKN2A and MTAP is inside it a variable fraction of the time. Both are well supported, which is the definition of `mixed`.

For a reporting panel the practical consequences are narrow and worth stating:

1. **MTAP deletion with CDKN2A also deleted** — the common case, well supported as an event, ambiguous as an MTAP-specific driver call, and *fully actionable as a PRMT5/MAT2A biomarker regardless*.
2. **MTAP deletion with CDKN2A intact** — rare, and the only configuration in which an MTAP-specific driver claim stands on its own. It is also the configuration the peritoneal mesothelioma data say is commoner than assumed [PMID:42766860](https://pubmed.ncbi.nlm.nih.gov/42766860/).
3. **CDKN2A deleted, MTAP intact** — common (three of nine bladder lines [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/)), and the case where dropping MTAP from the panel costs a patient trial eligibility, because MTAP status cannot be inferred from CDKN2A status.

### germline — supporting (moderate)

Flags: `reportGermlineVariant`, `reportGermlineHotspot`, `reportGermlineDisruption`, `reportGermlineDeletion` (all `ANY`) · Groups: paediatric

**Supporting**

- DMS-MFH, an autosomal-dominant bone dysplasia, myopathy and bone sarcoma syndrome, is caused by germline MTAP mutations acting through exon skipping and dysregulated splicing. *Am J Hum Genet* 2012 — [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/)
- Germline *Mtap* heterozygosity in mouse causes premature death from T-cell lymphoma. *Cancer Res* 2009 — [PMID:19567676](https://pubmed.ncbi.nlm.nih.gov/19567676/)

**Refuting**

- None found.

A real germline cancer-predisposition gene, and ITCC_PEAD is the only panel here that treats it as one. Two caveats. The causal mutations sit in retroviral-derived terminal exons outside the eight canonical MTAP exons [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/), so the flag is only as good as the transcript behind it. And DMS-MFH is vanishingly rare — a handful of families — so `reportGermlineVariant=ANY` on a gene of this size will return far more incidental variants than diagnoses.

### disruption — untested (moderate)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way for somatic structural disruption of the MTAP gene body as an event distinct from the surrounding 9p21 deletion.

In practice most somatic MTAP structural events will be the breakpoints of the deletion already covered above; 9p21 deletions in bladder lines ranged from 30 kb to over 2,000 kb and partially covered MTAP in some cases [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/), so partial-gene events certainly occur, but no study was found testing them as an independent class. The one place splice-level disruption of MTAP is clearly causal is germline DMS-MFH [PMID:22464254](https://pubmed.ncbi.nlm.nih.gov/22464254/), which the germline flags, not this one, cover.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting / Refuting**

- None found either way in a cancer cohort.

Worth a sentence more than a flat "nothing found", because the mechanism is not implausible: MTAP's tumour-suppressive effect in MCF-7 cells required enzymatic activity, and an **active-site missense mutant failed to suppress** anchorage-independent growth [PMID:12438261](https://pubmed.ncbi.nlm.nih.gov/12438261/). A damaging missense would therefore be expected to phenocopy deletion, including for the PRMT5 vulnerability. What is missing is any cohort reporting recurrent somatic MTAP missense in human tumours; MTAP is inactivated by deletion, and the searches run here (`MTAP[Title]` with missense / point mutations / intragenic; `methylthioadenosine phosphorylase[Title]` with mutation) returned co-deletion and IHC studies, not a mutation survey.

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent somatic MTAP nonsense, frameshift or splice variants was found. Confidence is `low` because no systematic sequencing study of MTAP in deletion-negative tumours was found either — this is an untested flag rather than a tested-and-negative one, and the distinction is the difference between "nobody looked" and "somebody looked and found nothing".

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No recurrent MTAP hotspot residue has been published in cancer. A hotspot flag on a gene whose entire inactivation literature is homozygous deletion is hard to justify, and the ITCC paediatric panel — which sets `reportDisruption` and `reportDeletion` only — does not set it.

## Evidence against

Searched deliberately, and the refuting material here is substantial and easy to find, because the field itself frames MTAP loss as a passenger. The four strongest items are cited above: the two 2016 *Science* papers' own wording [PMID:26912360](https://pubmed.ncbi.nlm.nih.gov/26912360/), [PMID:26912361](https://pubmed.ncbi.nlm.nih.gov/26912361/); the bladder-line deletion mapping showing CDKN2A is the common target [PMID:8873383](https://pubmed.ncbi.nlm.nih.gov/8873383/); and the gastroesophageal tissue microarray in which MTAP loss never occurred without p16 loss [PMID:16224217](https://pubmed.ncbi.nlm.nih.gov/16224217/).

The recurrence-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not bite here in its usual form, since MTAP's support is copy-number and functional rather than a mutation-significance test — but its underlying lesson, that statistical prominence can have a non-causal explanation, applies in the 9p21 case about as directly as it can: MTAP's prominence has a known non-causal explanation, namely its address.

**Aliases searched.** MTAP's other designations were searched separately rather than assumed equivalent: the full enzyme name `methylthioadenosine phosphorylase` (under which most of the pre-2010 literature is published, and which returns papers the bare symbol misses), `MSAP`, and the disease-based aliases `DMSFH` / `DMSMFH` — the last of which is how the germline syndrome evidence was reached, via `diaphyseal medullary stenosis` and `bone dysplasia`. Searching only `MTAP[Title]` would have missed the 1996–2005 co-deletion literature entirely, which is the half of this file that argues against the panel's call. In the other direction, `MSAP` collides with unrelated proteins and those hits were not used.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. PMID:12438261 predates DOI assignment for that journal volume and the API returned none, so the PubMed link is the only identifier given. No curated-database page is cited: none was fetched in this session.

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

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MTAP",
  "hgnc_id": "",
  "aliases": [
    "methylthioadenosine phosphorylase",
    "MSAP",
    "DMSFH",
    "DMSMFH",
    "BDMF",
    "LGMBF"
  ],
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "MTAP sits 100 kb from CDKN2A at 9p21 and is co-deleted with it in the commonest focal deletion in cancer, so whether it is the target or the bystander is genuinely unresolved: a mouse knockout makes it a tumour suppressor independent of CDKN2A and ARF, while deletion mapping puts CDKN2A at the centre of the interval and the papers that made MTAP famous call its loss a passenger. The far stronger reason to report MTAP is not a driver claim at all — MTAP-deleted tumours are selectively vulnerable to PRMT5 and MAT2A inhibition, with objective clinical responses to the MTA-cooperative PRMT5 inhibitor MRTX1719 — and the schema has no class that can express that.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "pancreatic adenocarcinoma",
        "pleural and peritoneal mesothelioma",
        "bladder carcinoma",
        "oesophageal and gastric adenocarcinoma"
      ],
      "note": "The suppressor function is demonstrated: Mtap-null is embryonic lethal, heterozygous mice die early of T-cell lymphoma and the authors call Mtap a tumour suppressor independent of CDKN2A and ARF, while re-introducing MTAP into MTAP-null breast cancer cells suppresses anchorage-independent growth and xenograft formation in an enzymatic-activity-dependent way. What is contested is whether a given clinical 9p21 deletion is selected for MTAP: deletion mapping in bladder lines put CDKN2A in all nine deletions and MTAP in only six, and in 204 gastroesophageal cases MTAP loss never occurred without p16 loss. Confidence is moderate for that reason, not because the biochemistry is doubtful."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists MTAP in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MTAP has no haematological role."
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
        "DMS-MFH bone sarcoma syndrome"
      ],
      "note": "Somatic: homozygous MTAP deletion in 38.5 percent of childhood T-ALL, against p16 deletion in 59 percent of the same samples - the same co-deleted-neighbour gap seen in solid tumours. Germline: diaphyseal medullary stenosis with malignant fibrous histiocytoma is an autosomal-dominant bone dysplasia, myopathy and bone sarcoma syndrome caused by germline MTAP mutations, and germline Mtap heterozygosity causes T-cell lymphoma in mouse. ITCC_PEAD is the only panel here that treats MTAP as a germline gene, and it is right to."
    }
  ],
  "events": [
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
      "confidence": "high",
      "supporting": [
        "PMID:19567676",
        "PMID:12438261",
        "PMID:10803528",
        "PMID:15534104",
        "PMID:42766860"
      ],
      "refuting": [
        "PMID:26912360",
        "PMID:26912361",
        "PMID:8873383",
        "PMID:16224217",
        "PMID:15832197"
      ],
      "note": "The event itself is not in doubt - MTAP homozygous deletion is frequent, reproducible and well measured across tissues; what is disputed is what it means. Functional work says MTAP loss is itself tumour-suppressive and independent of CDKN2A, while cohort and deletion-mapping work says the deletion boundary is drawn by CDKN2A and MTAP falls inside it a variable fraction of the time, with the discovering authors describing MTAP loss as a passenger alteration. Three configurations matter in practice: MTAP plus CDKN2A deleted (common, ambiguous as a driver call, fully actionable as a PRMT5/MAT2A biomarker); MTAP deleted with CDKN2A intact (rare, the only case where an MTAP-specific driver claim stands alone, and commoner in peritoneal mesothelioma than assumed); and CDKN2A deleted with MTAP intact (common, and the case where dropping MTAP from a panel costs trial eligibility, because MTAP status cannot be inferred from CDKN2A status)."
    },
    {
      "event": "germline",
      "panel_columns": [
        "reportGermlineVariant",
        "reportGermlineHotspot",
        "reportGermlineDisruption",
        "reportGermlineDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22464254",
        "PMID:19567676"
      ],
      "refuting": [],
      "note": "MTAP is a genuine germline cancer-predisposition gene: DMS-MFH is autosomal dominant and caused by MTAP mutations acting through exon skipping and dysregulated splicing, and germline Mtap heterozygosity causes T-cell lymphoma in mouse. Two caveats temper the flag: the causal human mutations lie in previously uncharacterised terminal exons derived from ancient retroviral integrations, not in the eight canonical MTAP exons, so a germline pipeline on the standard transcript will not call them, and ITCC_PEAD sets reportGermlineVariant=ANY with no additionalReportedTranscripts entry, so whether its transcript covers those exons is checkable. DMS-MFH is also vanishingly rare, so an ANY germline flag on this gene will return far more incidental variants than diagnoses."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No study was found testing somatic structural disruption of the MTAP gene body as an event distinct from the surrounding 9p21 deletion. In practice most such events will be deletion breakpoints already covered by the deletion flag; 9p21 deletions in bladder lines ranged from 30 kb to over 2,000 kb and covered MTAP only partially in some cases, so partial-gene events certainly occur but have not been characterised as a class. The one setting where splice-level disruption of MTAP is clearly causal is germline DMS-MFH, which the germline flags cover."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Nothing found either way in a cancer cohort, but the mechanism is not implausible: MTAP's suppressive effect in MCF-7 cells required enzymatic activity, and an active-site missense mutant failed to suppress anchorage-independent growth, so a damaging missense would be expected to phenocopy deletion including for the PRMT5 vulnerability. What is missing is any cohort reporting recurrent somatic MTAP missense in human tumours. Title searches for MTAP with missense, point mutations or intragenic, and for methylthioadenosine phosphorylase with mutation, returned co-deletion and immunohistochemistry studies rather than a mutation survey."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent somatic MTAP nonsense, frameshift or splice variants was found. Confidence is low because no systematic sequencing of MTAP in deletion-negative tumours was found either, so this is an untested flag rather than a tested-and-negative one."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent MTAP hotspot residue has been published in cancer. A hotspot flag on a gene whose entire inactivation literature is homozygous deletion is hard to justify, and the paediatric panel, which sets only reportDisruption and reportDeletion, does not set it."
    }
  ],
  "panel_claims": {
    "gene": "MTAP",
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
        "panel": "itcc-pedcan",
        "name": "ITCC_PEAD",
        "version": "1.0.0",
        "group": "paediatric",
        "vendor": "itcc",
        "creator": "ITCC",
        "file": "paediatric/itcc/itcc-pedcan.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "germline",
          "tsg"
        ],
        "events": [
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
          },
          {
            "event": "germline",
            "label": "Germline predisposition variant",
            "columns": {
              "reportGermlineVariant": "ANY",
              "reportGermlineHotspot": "ANY",
              "reportGermlineDisruption": "ANY",
              "reportGermlineDeletion": "ANY"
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
          "hartwig-wgts-panel-3.0.0"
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
          "germline",
          "tsg"
        ],
        "events": [
          "disruption",
          "deletion",
          "germline"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:26912360",
      "type": "publication",
      "title": "MTAP deletion confers enhanced dependency on the PRMT5 arginine methyltransferase in cancer cells.",
      "journal": "Science (New York, N.Y.)",
      "year": 2016,
      "pmid": "26912360",
      "doi": "10.1126/science.aad5214",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26912360/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26912361",
      "type": "publication",
      "title": "Disordered methionine metabolism in MTAP/CDKN2A-deleted cancers leads to dependence on PRMT5.",
      "journal": "Science (New York, N.Y.)",
      "year": 2016,
      "pmid": "26912361",
      "doi": "10.1126/science.aad5944",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26912361/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:27068473",
      "type": "publication",
      "title": "MTAP Deletions in Cancer Create Vulnerability to Targeting of the MAT2A/PRMT5/RIOK1 Axis.",
      "journal": "Cell reports",
      "year": 2016,
      "pmid": "27068473",
      "doi": "10.1016/j.celrep.2016.03.043",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27068473/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:37552839",
      "type": "publication",
      "title": "MRTX1719 Is an MTA-Cooperative PRMT5 Inhibitor That Exhibits Synthetic Lethality in Preclinical Models and Patients with MTAP-Deleted Cancer.",
      "journal": "Cancer discovery",
      "year": 2023,
      "pmid": "37552839",
      "doi": "10.1158/2159-8290.CD-23-0669",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37552839/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:35041419",
      "type": "publication",
      "title": "Fragment-Based Discovery of MRTX1719, a Synthetic Lethal Inhibitor of the PRMT5•MTA Complex for the Treatment of MTAP-Deleted Cancers.",
      "journal": "Journal of medicinal chemistry",
      "year": 2022,
      "pmid": "35041419",
      "doi": "10.1021/acs.jmedchem.1c01900",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35041419/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:19567676",
      "type": "publication",
      "title": "Mice heterozygous for germ-line mutations in methylthioadenosine phosphorylase (MTAP) die prematurely of T-cell lymphoma.",
      "journal": "Cancer research",
      "year": 2009,
      "pmid": "19567676",
      "doi": "10.1158/0008-5472.CAN-09-0145",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19567676/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12438261",
      "type": "publication",
      "title": "Methylthioadenosine phosphorylase, a gene frequently codeleted with p16(cdkN2a/ARF), acts as a tumor suppressor in a breast cancer cell line.",
      "journal": "Cancer research",
      "year": 2002,
      "pmid": "12438261",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12438261/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15534104",
      "type": "publication",
      "title": "Loss of methylthioadenosine phosphorylase and elevated ornithine decarboxylase is common in pancreatic cancer.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2004,
      "pmid": "15534104",
      "doi": "10.1158/1078-0432.CCR-04-0972",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15534104/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:22464254",
      "type": "publication",
      "title": "Primate genome gain and loss: a bone dysplasia, muscular dystrophy, and bone cancer syndrome resulting from mutated retroviral-derived MTAP transcripts.",
      "journal": "American journal of human genetics",
      "year": 2012,
      "pmid": "22464254",
      "doi": "10.1016/j.ajhg.2012.02.024",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22464254/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:8873383",
      "type": "publication",
      "title": "The 9p21 region in bladder cancer cell lines: large homozygous deletion inactivate the CDKN2, CDKN2B and MTAP genes.",
      "journal": "Urological research",
      "year": 1996,
      "pmid": "8873383",
      "doi": "10.1007/BF00295899",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8873383/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:16224217",
      "type": "publication",
      "title": "Concordant loss of MTAP and p16/CDKN2A expression in gastroesophageal carcinogenesis: evidence of homozygous deletion in esophageal noninvasive precursor lesions and therapeutic implications.",
      "journal": "The American journal of surgical pathology",
      "year": 2005,
      "pmid": "16224217",
      "doi": "10.1097/01.pas.0000170349.47680.e8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16224217/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15832197",
      "type": "publication",
      "title": "Concordant loss of MTAP and p16/CDKN2A expression in pancreatic intraepithelial neoplasia: evidence of homozygous deletion in a noninvasive precursor lesion.",
      "journal": "Modern pathology : an official journal of the United States and Canadian Academy of Pathology, Inc",
      "year": 2005,
      "pmid": "15832197",
      "doi": "10.1038/modpathol.3800377",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15832197/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28213009",
      "type": "publication",
      "title": "Immunohistochemical detection of MTAP and BAP1 protein loss for mesothelioma diagnosis: Comparison with 9p21 FISH and BAP1 immunohistochemistry.",
      "journal": "Lung cancer (Amsterdam, Netherlands)",
      "year": 2017,
      "pmid": "28213009",
      "doi": "10.1016/j.lungcan.2016.12.017",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28213009/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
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
    }
  ]
}
```
