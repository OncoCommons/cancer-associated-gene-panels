# KANSL1 — evidence as a cancer driver

KANSL1 encodes a subunit of the NSL complex that regulates the histone acetyltransferase KAT8. In adult solid tumours it is listed as a tumour suppressor with five reported events: hotspot, missense, truncating, disruption and deletion. The gene pulls hard in both directions at once. It **is** nominated as a driver by the TCGA PanCancer consensus, among the chromatin histone-modifier genes in Bailey et al.'s 299-gene list ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/), tabulated at [PMID:31221981](https://pubmed.ncbi.nlm.nih.gov/31221981/)), and it **is** the recurrent 3' partner of a KAT6B::KANSL1 fusion that defines a distinct uterine sarcoma. It also sits inside the 17q21.31 inversion polymorphism, a 1.1–1.5 Mb region with eight structural haplotypes, where recurrent **partial duplications of KANSL1 itself** have risen to high frequency in Europeans and where a KANSL1-ARL17A fusion transcript is a familially inherited feature of 28.9% of the European-ancestry population. That is the disagreement: a statistical driver nomination on one side, and on the other the single worst locus in the genome in which to trust a copy-number or structural call.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

### What this re-review changed

The verdict is unchanged, and the reason for it has changed completely. The previous review stated that no cohort nominated KANSL1 as a driver, which made the file a one-sided refutation. That was a search failure: KANSL1 **is** in the TCGA PanCancer consensus driver list, and a TCGA-derived membership table records it as a tumour suppressor. The two point-mutation flags that were recorded as `untested` are therefore now `mixed` for missense, with the supporting side named rather than absent, and `truncating` has moved from `refuting` to `mixed` for the same reason. `mixed-signals` now means what the vocabulary says it should: published work pulls both ways.

Three smaller corrections. The haematological row, previously unreviewed, has been searched and closed: KANSL1-MTCP1/CMC4 from t(X;17) has now been reported in **two** myeloid entities, and recurrent KANSL1 mutations were found at relapse in a whole-genome study of 73 AML patients. The alias list has been fixed — the previous file listed **`MST1`, which is not an alias of KANSL1** but the symbol of macrophage stimulating 1 on 3p21, exactly the error the skill warns about. And a trap was found in the real alias list: `NSL1` is shared with a different human gene, so `NSL1[Title]` returns kinetochore MIS12-complex papers that are not about KANSL1 at all.

## Aliases searched

| Name searched | Source | What it returned |
| --- | --- | --- |
| `KANSL1` | HGNC symbol; NCBI GeneID:284058, 17q21.31 | The main literature: Koolen-de Vries syndrome, the KAT6B fusion sarcoma, 17q21.31 structural genomics. Paired with cancer/tumour/carcinoma/leukaemia it returns six papers, all cited here. |
| `KIAA1267` | NCBI "Also known as" | No independent cancer title hits; the pre-symbol papers it returns are the same 17q21.31 haplotype literature. |
| `NSL1` | NCBI "Also known as" | **A shared symbol, and a trap.** `NSL1[Title]` with cancer terms returns work on the kinetochore MIS12-complex protein — a Drosophila tumour-suppressor study ([PMID:24626182](https://pubmed.ncbi.nlm.nih.gov/24626182/)) about a different gene. Cited here only to mark what was excluded; none of it is evidence about KANSL1. |
| `MSL1v1`, `hMSL1v1`, `CENP-36` | NCBI "Also known as" | No PubMed title hits in a cancer context. |
| `KDVS`, `DEL17Q21.31`, `C17DELq21.31` | NCBI "Also known as" | **Disease labels**, not gene names: Koolen-de Vries syndrome and the 17q21.31 microdeletion. They return the germline developmental literature already covered below. |
| `MST1` | **recorded in the previous review and wrong** | Not an alias of KANSL1 in NCBI Gene. MST1 is macrophage stimulating 1 on 3p21.31; searching it returns hepatocyte growth factor-like protein and Hippo-pathway papers about another gene. Removed. |
| `KANSARL`, `KANSL1-ARL17A` | fusion-transcript names in the literature | The population-genetics and lung-cancer functional work discussed below. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 5 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | absent | — | not in the OncoKB cancer gene list |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in the OncoKB cancer gene list |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT Heme | absent | — | not in the OncoKB cancer gene list |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | not in the OncoKB cancer gene list |
| FoundationOne Heme | absent | — | not in the OncoKB cancer gene list |

## Gene class by cancer type

### Adult solid tumours — a real somatic role as a fusion partner, a contested driver nomination, and no support for a point-mutation TSG call

*The driver nomination, which the previous review missed.* Bailey et al. analysed 9,423 tumour exomes across all 33 TCGA projects with 26 computational tools and reported 299 driver genes ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)). KANSL1 is among them, listed with the chromatin histone-modifier drivers alongside ARID5B, CREBBP, EP300, MEN1, NCOR1, NSD1, SIN3A and ZMYM3 in a review that tabulates that list gene by gene ([PMID:31221981](https://pubmed.ncbi.nlm.nih.gov/31221981/)). A TCGA-derived membership table records KANSL1 with the role *tumour suppressor*, which is consistent with the same source. **The primary paper's supplementary gene tables were not opened in this session**, so this is reported as a nomination traced through a secondary tabulation and a membership table rather than read off the original list — a reader checking this file should check that table before relying on it. The nomination is also, by construction, a statistical inference from exome recurrence; it is exactly the kind of claim Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) says must be weighed against local mutation-rate covariates, and 17q21.31 is a locus with an unusual amount of them.

*Somatic, and mechanistic: KANSL1 as a fusion partner.* A KAT6B::KANSL1 fusion was first described in a benign retroperitoneal leiomyoma with t(10;17)(q22;q21), joining exons 1–3 of KAT6B to exons 11–15 of KANSL1 ([PMID:25621995](https://pubmed.ncbi.nlm.nih.gov/25621995/)). A comprehensive clinical, histopathological, immunohistochemical and molecular study of 16 tumours from 12 patients then established these as a distinct clinicopathological and molecular sarcoma entity: uterine, peri-menopausal, with hybrid endometrial stromal and smooth muscle features, a 33.3% relapse rate, and clinical aggressiveness despite a reassuring morphology. The fusion always occurred between exon 3 of KAT6B and exon 11 of KANSL1, no pathogenic variant was found on cDNA, and the authors state the fusion is the molecular driver alteration ([PMID:37307879](https://pubmed.ncbi.nlm.nih.gov/37307879/)). The entity has since been confirmed as clinically significant ([PMID:41309347](https://pubmed.ncbi.nlm.nih.gov/41309347/)).

In these, KANSL1 contributes a breakpoint rather than a loss of function. "Fusion partner" is not one of this repository's classes; `onco` is the closer of the available options and is what is recorded, with low confidence.

*Copy number, pointing the wrong way.* The only copy-number claim found runs opposite to the panel's deletion flag. In epithelial ovarian cancer, KANSL1 is described as amplified or rearranged, associated with lymphocyte profile, and a biomarker for response to HDAC inhibition ([PMID:33229045](https://pubmed.ncbi.nlm.nih.gov/33229045/)). That is a hypothesis-generating correlative study, not a driver demonstration, but it is the only direction the data run.

*Germline, and the reason for caution.* Haploinsufficiency of KANSL1 is sufficient to cause the 17q21.31 microdeletion syndrome (Koolen-de Vries syndrome): de novo loss-of-function mutations in KANSL1 produce the full del(17q21.31) phenotype in individuals without the deletion ([PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/), [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/)), and Kansl1^+/−^ mice reproduce neuronal and cardiac defects ([PMID:35177641](https://pubmed.ncbi.nlm.nih.gov/35177641/)). KANSL1 haploinsufficiency is an established cause of intellectual disability with hypotonia and distinctive facial features. It is not an established cause of cancer predisposition, and no increased tumour incidence is reported in these cohorts.

### Haematological — reviewed, ONCO as a promoter donor and a relapse-associated gene, low confidence

No panel in this repository lists KANSL1 in the haematological group; the literature was searched anyway, and it is not empty.

A t(X;17)(q28;q21) places the KANSL1 5'UTR upstream of MTCP1 and CMC4 and drives their overexpression, with MTCP1 overexpression increasing proliferation and partially blocking differentiation; this was described in acute monocytic leukaemia ([PMID:32167630](https://pubmed.ncbi.nlm.nih.gov/32167630/)) and has since been reported again in myelodysplastic/myeloproliferative neoplasm, unclassifiable ([PMID:35038703](https://pubmed.ncbi.nlm.nih.gov/35038703/)). Two entities, same rearrangement: the fusion is real and reproducible, and in it KANSL1 donates a promoter rather than losing a function.

Separately, whole-genome and whole-exome sequencing of longitudinal diagnosis/relapse specimens from 48 adult and 25 paediatric AML patients reported recurrent mutations in IKZF1, **KANSL1** and NIPBL at relapse, genes either never reported or reported at low frequency at diagnosis, which the authors read as roles in progression or therapy resistance ([PMID:33560403](https://pubmed.ncbi.nlm.nih.gov/33560403/)). That is one cohort, at one time point, with no functional follow-up — enough to assess the group, not enough to raise confidence above low.

The class recorded is `onco`, for the promoter-donor mechanism, which is the only one with a direction attached. No haematological result supports the TSG reading the adult solid panels use.

### Paediatric — not reviewed

No panel in this repository lists KANSL1 in the paediatric group, and no dedicated paediatric search was run. The relapsed-AML cohort above included 25 paediatric patients, but that is haematological disease and is recorded in that row rather than borrowed into this one. This row marks an open question, not a finding that KANSL1 has no paediatric role.

## The 17q21.31 problem, tested explicitly

This was the specific question for KANSL1, and it is not a theoretical concern.

The 17q21.31 inversion polymorphism exists as direct (H1) or inverted (H2) haplotypes. Characterising 2,700 individuals identified **eight structural haplotypes** arising from complex rearrangements and varying in size from 1.08 to 1.49 Mb, with evidence for a 30-kb H1-H2 double recombination event. Critically for this gene specifically: *recurrent partial duplications of the KANSL1 gene have occurred on both the H1 and H2 haplotypes and have risen to high frequency in European populations* ([PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/)). The region's architecture explains why: the inversion breakpoints correspond to core duplications of the LRRC37 gene family, and the H2 configuration has evolved more extensive sequence homology, which is why it is prone to microdeletion ([PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/)). Crossover between the arrangements is largely suppressed, with gene conversion the dominant mode of genetic exchange ([PMID:21802048](https://pubmed.ncbi.nlm.nih.gov/21802048/)).

So the commonest source of KANSL1 copy-number variation in a European patient is a germline segmental duplication of part of the gene, on a 1.1–1.5 Mb structurally polymorphic haplotype flanked by high-identity repeats.

The transcript-level consequence is documented and has already been misread once. KANSARL (KANSL1-ARL17A) fusion transcripts were reported in 30–52% of tumours from North American cancer patients but rarely in tumours from individuals in Asia or Africa; analysis of CEPH/Utah Pedigree 1463 showed KANSARL is a **familially inherited** fusion gene, and 1000 Genomes RNA-seq indicated it is present in 28.9% of the population of European ancestry origin ([PMID:28881586](https://pubmed.ncbi.nlm.nih.gov/28881586/)). The paper's own title calls this "the first cancer predisposition fusion gene"; on its own data it is a germline, ancestry-structured transcript found in nearly three in ten healthy Europeans and detected in tumour RNA because it is in the patient, not because it is in the tumour. That framing has propagated: a CML case report attributes a late relapse in part to KANSARL as "a cancer predisposition fusion gene" ([PMID:38321229](https://pubmed.ncbi.nlm.nih.gov/38321229/)), and a 2026 functional study reports chKANSARL and its circular variant as oncogenic drivers of lung cancer progression in overexpression and knockdown experiments ([PMID:41570994](https://pubmed.ncbi.nlm.nih.gov/41570994/)). The functional work may well be correct about what the transcript does when overexpressed; it does not change the fact that its presence in a given patient's sequencing data is predicted by ancestry, and that a somatic caller has no basis for calling it an acquired event.

## Events

### disruption — supporting (high)

Groups: adult_solid

**Supporting**

- KAT6B::KANSL1 fusion defines a distinct uterine sarcoma entity with hybrid endometrial stromal and smooth muscle features, 16 tumours from 12 patients, 33.3% relapse rate, fusion always between KAT6B exon 3 and KANSL1 exon 11, named by the authors as the molecular driver alteration — [PMID:37307879](https://pubmed.ncbi.nlm.nih.gov/37307879/)
- First description of KAT6B-KANSL1 by RNA-seq in a retroperitoneal leiomyoma with t(10;17)(q22;q21) — [PMID:25621995](https://pubmed.ncbi.nlm.nih.gov/25621995/)
- Confirmation of the uterine mesenchymal tumour with KAT6B::KANSL1 fusion as a clinically significant diagnostic entity — [PMID:41309347](https://pubmed.ncbi.nlm.nih.gov/41309347/)
- KANSL1-MTCP1 and KANSL1-CMC4 from t(X;17)(q28;q21), with the KANSL1 5'UTR driving MTCP1 overexpression, in acute monocytic leukaemia — [PMID:32167630](https://pubmed.ncbi.nlm.nih.gov/32167630/) — and reported again in MDS/MPN-unclassifiable — [PMID:35038703](https://pubmed.ncbi.nlm.nih.gov/35038703/)

**Refuting**

- The region's commonest structural variation is germline: eight structural haplotypes of 1.08–1.49 Mb, with recurrent partial duplications of KANSL1 on both H1 and H2 at high frequency in Europeans — [PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/)
- KANSARL (KANSL1-ARL17A) is a familially inherited fusion present in 28.9% of people of European ancestry, detected in 30–52% of North American patients' tumours — [PMID:28881586](https://pubmed.ncbi.nlm.nih.gov/28881586/)

This is the only flag on this gene with strong somatic support, and it is also the flag most exposed to the artefact. Both facts are true at once, which is why the direction is `supporting` rather than `mixed` — the uterine sarcoma fusion is a genuine, replicated, clinically actionable somatic event — but the note has to carry the caveat. A KANSL1 structural call is only interpretable once the partner is known: KAT6B is a driver, ARL17A is a haplotype.

### truncating — mixed (moderate)

Groups: adult_solid

**Supporting**

- KANSL1 appears in the TCGA PanCancer consensus 299-gene driver list, among the chromatin histone-modifier genes, from 9,423 tumour exomes analysed with 26 tools — [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/), as tabulated gene by gene in [PMID:31221981](https://pubmed.ncbi.nlm.nih.gov/31221981/)
- Recurrent KANSL1 mutations at relapse in whole-genome/whole-exome sequencing of 48 adult and 25 paediatric AML patients, in a gene reported at low frequency or not at all at diagnosis — [PMID:33560403](https://pubmed.ncbi.nlm.nih.gov/33560403/) (haematological, so it does not support the adult solid flag directly)

**Refuting**

- De novo loss-of-function mutations in KANSL1 cause the full 17q21.31 microdeletion syndrome phenotype; the syndrome is monogenic and caused by KANSL1 haploinsufficiency — [PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/)
- Haploinsufficiency of KANSL1 is sufficient to cause the 17q21.31 microdeletion syndrome: intellectual disability, hypotonia, distinctive facial features — [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/)
- Kansl1^+/−^ mice show impaired autophagic clearance and defective neuronal and cardiac function, modelling Koolen-de Vries syndrome — [PMID:35177641](https://pubmed.ncbi.nlm.nih.gov/35177641/)

This flag combination is the one that most needs attention, and the move from `refuting` to `mixed` does not soften that. `nonsense` and `splice` under `likelihoodType=TSG` assert that a KANSL1 truncating variant means loss of a tumour suppressor. There is now a named pan-cancer nomination behind that reading — but it is statistical, it was not read from the primary supplement here, and the published meaning of a germline KANSL1 truncating variant remains Koolen-de Vries syndrome. The practical consequence is unchanged: a truncating KANSL1 variant surfaced by an adult solid panel may be a germline neurodevelopmental allele, or a mapping error in a segmentally duplicated region, and the former would be an unexpected and consequential incidental finding.

### missense — mixed (low)

Groups: adult_solid

**Supporting**

- The same TCGA PanCancer consensus nomination, which rests on coding-mutation recurrence including missense — [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/), [PMID:31221981](https://pubmed.ncbi.nlm.nih.gov/31221981/)

**Refuting**

- KANSL1 lies in a region with recurrent partial duplications of the gene itself and flanking high-identity LRRC37 repeats — [PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/), [PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/) — a textbook setting for paralogous-sequence misalignment to generate apparent heterozygous substitutions
- Gene-level significance from recurrence alone is the failure mode Lawrence 2013 describes, and the covariates that matter most here are exactly the ones a segmental duplication disturbs — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

No individual KANSL1 missense residue has been characterised in cancer. The sensible test before trusting a KANSL1 missense call is whether the reads supporting it map uniquely.

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No recurrent somatic KANSL1 hotspot residue has been published in cancer. Bailey et al. nominate the gene, not a residue in it, and their >3,400 putative missense driver mutations were not examined per-gene here. Note that in the uterine sarcoma series, whole RNA sequencing and cDNA mutational profiling found *no* pathogenic variant on cDNA in any of the 16 tumours ([PMID:37307879](https://pubmed.ncbi.nlm.nih.gov/37307879/)) — a cohort that looked at KANSL1 sequence in KANSL1-rearranged tumours and found no point mutations.

### deletion — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Recurrent germline partial duplications of KANSL1 on both 17q21.31 haplotypes at high frequency in Europeans, within a region of eight structural haplotypes — [PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/)
- The H2 architecture has evolved extensive sequence homology, which is why the region undergoes microdeletion; the inversion breakpoints coincide with LRRC37 core duplications — [PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/)

No cohort reporting recurrent somatic KANSL1 deletion as a driver in cancer was found. The only copy-number observation in a tumour series runs the other way — amplification or rearrangement in epithelial ovarian cancer ([PMID:33229045](https://pubmed.ncbi.nlm.nih.gov/33229045/)). Meanwhile the locus is a known source of germline copy-number variation in exactly the direction the flag fires, on exactly the gene the flag names. Germline KANSL1 deletion does have a well-established consequence — Koolen-de Vries syndrome ([PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/), [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/)) — which is a developmental disorder diagnosed in childhood, not a tumour driver.

## Evidence against

Searched deliberately, and this is a gene where the refuting column is the substantial half of the file. The structural-variation literature for 17q21.31 was read as a direct test of the mapping and copy-number artefact hypothesis, and it names KANSL1 explicitly rather than just the region ([PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/), [PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/), [PMID:21802048](https://pubmed.ncbi.nlm.nih.gov/21802048/)). The KANSARL claim was traced to its source and the source's own numbers refute the predisposition framing ([PMID:28881586](https://pubmed.ncbi.nlm.nih.gov/28881586/)). The germline developmental literature establishes what KANSL1 loss of function actually does in humans ([PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/), [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/), [PMID:35177641](https://pubmed.ncbi.nlm.nih.gov/35177641/)).

What was *not* found is any paper explicitly testing and rejecting KANSL1 as a somatic driver — nobody appears to have written the reappraisal. Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is now directly applicable rather than hypothetical, because there is a recurrence-based nomination to test it against, and 17q21.31's segmental-duplication architecture is a covariate problem of exactly the kind it describes.

## Sources

Resolved through PubMed on 2026-12-02, with [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/), [PMID:31221981](https://pubmed.ncbi.nlm.nih.gov/31221981/), [PMID:33560403](https://pubmed.ncbi.nlm.nih.gov/33560403/), [PMID:35038703](https://pubmed.ncbi.nlm.nih.gov/35038703/) and [PMID:24626182](https://pubmed.ncbi.nlm.nih.gov/24626182/) added on 2026-12-08. Titles, journals, years and DOIs are as the API returned them. Aliases were read from NCBI Gene via E-utilities on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | The KAT6B::KANSL1 Fusion Defines a New Uterine Sarcoma With Hybrid Endometrial Stromal Tumor and Smooth Muscle Tumor Features. *Modern pathology* | 2023 | [PMID:37307879](https://pubmed.ncbi.nlm.nih.gov/37307879/) · [doi](https://doi.org/10.1016/j.modpat.2023.100243) |
| 2 | Novel KAT6B-KANSL1 fusion gene identified by RNA sequencing in retroperitoneal leiomyoma with t(10;17)(q22;q21). *PloS one* | 2015 | [PMID:25621995](https://pubmed.ncbi.nlm.nih.gov/25621995/) · [doi](https://doi.org/10.1371/journal.pone.0117010) |
| 3 | Uterine mesenchymal tumour with KAT6B::KANSL1 fusion: a new clinically significant diagnostic entity. *Pathology* | 2026 | [PMID:41309347](https://pubmed.ncbi.nlm.nih.gov/41309347/) · [doi](https://doi.org/10.1016/j.pathol.2025.08.013) |
| 4 | Identification of a t(X;17)(q28;q21) generating a KANSL1-MTCP1 gene fusion leading to dysregulated expression of MTCP1 in acute myeloid leukemia. *Genes, chromosomes & cancer* | 2020 | [PMID:32167630](https://pubmed.ncbi.nlm.nih.gov/32167630/) · [doi](https://doi.org/10.1002/gcc.22840) |
| 5 | MDS/MPN-Unclassifiable with t(X;17)(q28;q21) and KANSL1-MTCP1/CMC4 Fusion Gene. *Cytogenetic and genome research* | 2021 | [PMID:35038703](https://pubmed.ncbi.nlm.nih.gov/35038703/) · [doi](https://doi.org/10.1159/000521509) |
| 6 | Genomic characterization of relapsed acute myeloid leukemia reveals novel putative therapeutic targets. *Blood advances* | 2021 | [PMID:33560403](https://pubmed.ncbi.nlm.nih.gov/33560403/) · [doi](https://doi.org/10.1182/bloodadvances.2020003709) |
| 7 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 8 | The cancer driver genes IDH1/2, JARID1C/KDM5C, and UTX/KDM6A: crosstalk between histone demethylation and hypoxic reprogramming in cancer metabolism. *Experimental & molecular medicine* | 2019 | [PMID:31221981](https://pubmed.ncbi.nlm.nih.gov/31221981/) · [doi](https://doi.org/10.1038/s12276-019-0230-6) |
| 9 | Structural diversity and African origin of the 17q21.31 inversion polymorphism. *Nature genetics* | 2012 | [PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/) · [doi](https://doi.org/10.1038/ng.2335) |
| 10 | Evolutionary toggling of the MAPT 17q21.31 inversion region. *Nature genetics* | 2008 | [PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/) · [doi](https://doi.org/10.1038/ng.193) |
| 11 | Genetic flux between h1 and h2 haplotypes of the 17q21.31 inversion in European population. *Genomics, proteomics & bioinformatics* | 2011 | [PMID:21802048](https://pubmed.ncbi.nlm.nih.gov/21802048/) · [doi](https://doi.org/10.1016/S1672-0229(11)60014-4) |
| 12 | Identification of KANSARL as the first cancer predisposition fusion gene specific to the population of European ancestry origin. *Oncotarget* | 2017 | [PMID:28881586](https://pubmed.ncbi.nlm.nih.gov/28881586/) · [doi](https://doi.org/10.18632/oncotarget.16385) |
| 13 | Late relapse of chronic myeloid leukemia after allogeneic bone marrow transplantation points to KANSARL (KANSL1::ARL17A) alteration: a case report with insights on the molecular landscape. *Annals of hematology* | 2024 | [PMID:38321229](https://pubmed.ncbi.nlm.nih.gov/38321229/) · [doi](https://doi.org/10.1007/s00277-024-05649-4) |
| 14 | The KANSL1-ARL17A fusion gene generates oncogenic chKANSARL and F-circKA RNAs that synergistically drive lung cancer progression via a novel F-circKA/miR-6860/chKANSARL axis. *The Journal of biological chemistry* | 2026 | [PMID:41570994](https://pubmed.ncbi.nlm.nih.gov/41570994/) · [doi](https://doi.org/10.1016/j.jbc.2026.111170) |
| 15 | Analysis in epithelial ovarian cancer identifies KANSL1 as a biomarker and target gene for immune response and HDAC inhibition. *Gynecologic oncology* | 2021 | [PMID:33229045](https://pubmed.ncbi.nlm.nih.gov/33229045/) · [doi](https://doi.org/10.1016/j.ygyno.2020.11.008) |
| 16 | Mutations in KANSL1 cause the 17q21.31 microdeletion syndrome phenotype. *Nature genetics* | 2012 | [PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/) · [doi](https://doi.org/10.1038/ng.2257) |
| 17 | Mutations in the chromatin modifier gene KANSL1 cause the 17q21.31 microdeletion syndrome. *Nature genetics* | 2012 | [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/) · [doi](https://doi.org/10.1038/ng.2262) |
| 18 | Kansl1 haploinsufficiency impairs autophagosome-lysosome fusion and links autophagic dysfunction with Koolen-de Vries syndrome in mice. *Nature communications* | 2022 | [PMID:35177641](https://pubmed.ncbi.nlm.nih.gov/35177641/) · [doi](https://doi.org/10.1038/s41467-022-28613-0) |
| 19 | Tumor suppressor roles of CENP-E and Nsl1 in Drosophila epithelial tissues — **cited only to mark the alias trap; this paper is about the kinetochore MIS12-complex Nsl1, not KANSL1**. *Cell cycle* | 2014 | [PMID:24626182](https://pubmed.ncbi.nlm.nih.gov/24626182/) · [doi](https://doi.org/10.4161/cc.28417) |
| 20 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "KANSL1",
  "hgnc_id": "HGNC:29079",
  "aliases": [
    "KIAA1267",
    "NSL1",
    "MSL1v1",
    "hMSL1v1",
    "CENP-36",
    "C17DELq21.31",
    "DEL17Q21.31",
    "KDVS",
    "KANSARL"
  ],
  "aliases_source": "NCBI Gene GeneID:284058 (KANSL1, 17q21.31), 'Also known as' read via E-utilities esummary on 2026-12-08: C17DELq21.31, CENP-36, DEL17Q21.31, KDVS, KIAA1267, MSL1v1, NSL1, hMSL1v1. KDVS, DEL17Q21.31 and C17DELq21.31 are disease labels rather than symbols the literature publishes under; KANSARL is the fusion-transcript name used in the KANSL1-ARL17A papers. Two cautions: NSL1 is shared with the kinetochore MIS12-complex gene, so NSL1[Title] returns papers about a different protein (PMID:24626182), and MST1 - listed as an alias by the previous review - is NOT an alias of KANSL1 but the symbol of macrophage stimulating 1 on 3p21.31, and has been removed.",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "KANSL1 is nominated as a driver by the TCGA PanCancer consensus and is the recurrent 3' partner of a KAT6B::KANSL1 fusion that defines a distinct uterine sarcoma — and it sits inside the 17q21.31 inversion polymorphism, where recurrent germline partial duplications of KANSL1 itself are common in Europeans and a KANSL1-ARL17A fusion transcript is inherited by 28.9% of people of European ancestry. The disruption flag has real support; the point-mutation flags rest on a statistical nomination in the genome's most structurally polymorphic common locus, and the published meaning of a germline KANSL1 truncating variant is Koolen-de Vries syndrome.",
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
        "uterine sarcoma with KAT6B::KANSL1 fusion",
        "retroperitoneal leiomyoma",
        "epithelial ovarian carcinoma (correlative only)"
      ],
      "note": "The only mechanistically explicit somatic role is as a fusion partner, where KANSL1 contributes a breakpoint rather than losing a function: KAT6B::KANSL1 defines a distinct uterine sarcoma entity (PMID:37307879, PMID:25621995, PMID:41309347). \"Fusion partner\" is not a class here and onco is the closer of the available options. A pan-cancer driver nomination does exist - KANSL1 is in the TCGA consensus 299-gene list (PMID:29625053, tabulated in PMID:31221981) and a TCGA-derived table records it as a tumour suppressor - but it is a statistical inference, the primary supplement was not opened here, and the only copy-number observation in a tumour series is amplification rather than deletion (PMID:33229045). The TSG call is not supported by any functional result."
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
        "acute monocytic leukaemia",
        "MDS/MPN-unclassifiable",
        "relapsed acute myeloid leukaemia"
      ],
      "note": "Reviewed rather than carried across: t(X;17)(q28;q21) places the KANSL1 5'UTR upstream of MTCP1 and CMC4 and drives their overexpression, reported first in acute monocytic leukaemia (PMID:32167630) and again in MDS/MPN-unclassifiable (PMID:35038703), so the fusion is reproducible and KANSL1 donates a promoter rather than losing a function - hence onco. Separately, whole-genome sequencing of 48 adult and 25 paediatric AML patients found recurrent KANSL1 mutations at relapse in a gene reported at low frequency or not at all at diagnosis (PMID:33560403). One cohort, one time point and no functional follow-up, so confidence stays low; no haematological result supports a TSG reading."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists KANSL1 in the paediatric group and no dedicated paediatric search was run. The relapsed-AML cohort above included 25 paediatric patients, but that is haematological disease and is recorded in that row rather than borrowed into this one. This row marks an open question, not a finding that KANSL1 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:37307879",
        "PMID:25621995",
        "PMID:41309347",
        "PMID:32167630",
        "PMID:35038703"
      ],
      "refuting": [
        "PMID:22751100",
        "PMID:28881586"
      ],
      "note": "The KAT6B::KANSL1 uterine sarcoma is a genuine, replicated, clinically significant somatic entity, and the t(X;17) KANSL1-MTCP1/CMC4 fusion has now been reported in two myeloid entities. This is also the flag most exposed to the 17q21.31 artefact, because KANSARL is a germline fusion transcript in 28.9% of Europeans. A KANSL1 structural call is only interpretable once the partner is known: KAT6B is a driver, ARL17A is a haplotype."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:29625053",
        "PMID:31221981",
        "PMID:33560403"
      ],
      "refuting": [
        "PMID:22544367",
        "PMID:22544363",
        "PMID:35177641"
      ],
      "note": "Moved from refuting to mixed because the supporting side now has a name: KANSL1 is in the TCGA PanCancer consensus driver list, and KANSL1 mutations recur at AML relapse. Against that, the published meaning of a germline KANSL1 truncating variant is Koolen-de Vries syndrome, established by two independent 2012 papers and modelled in mice. A truncating KANSL1 call from an adult solid panel may therefore be a germline neurodevelopmental allele or a mapping error in a segmentally duplicated region."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:29625053",
        "PMID:31221981"
      ],
      "refuting": [
        "PMID:22751100",
        "PMID:19165922",
        "PMID:23770567"
      ],
      "note": "The TCGA consensus nomination rests on coding-mutation recurrence, which includes missense, but no individual KANSL1 missense residue has been characterised in cancer. KANSL1 lies among recurrent partial duplications of itself and flanking high-identity LRRC37 repeats, a textbook setting for paralogous-sequence misalignment to generate apparent heterozygous substitutions. The test before trusting such a call is whether the supporting reads map uniquely."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic KANSL1 hotspot residue has been published in cancer; the TCGA consensus nominates the gene, not a residue in it, and its per-gene missense predictions were not examined here. The uterine sarcoma series is the one cohort that looked at KANSL1 sequence in KANSL1-rearranged tumours, and found no pathogenic variant on cDNA in any of 16 tumours."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:22751100",
        "PMID:19165922",
        "PMID:22544367",
        "PMID:22544363"
      ],
      "note": "No cohort reports recurrent somatic KANSL1 deletion as a driver, and the only copy-number observation in a tumour series runs the other way, towards amplification. The locus is a known source of germline copy-number variation in exactly the direction the flag fires, on exactly the gene it names. Germline KANSL1 deletion does have a well-established consequence - Koolen-de Vries syndrome - which is a developmental disorder, not a tumour driver."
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
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 5 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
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
      "detail": "not in the OncoKB cancer gene list",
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
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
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
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:37307879",
      "type": "publication",
      "title": "The KAT6B::KANSL1 Fusion Defines a New Uterine Sarcoma With Hybrid Endometrial Stromal Tumor and Smooth Muscle Tumor Features.",
      "journal": "Modern pathology : an official journal of the United States and Canadian Academy of Pathology, Inc",
      "year": 2023,
      "pmid": "37307879",
      "doi": "10.1016/j.modpat.2023.100243",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37307879/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25621995",
      "type": "publication",
      "title": "Novel KAT6B-KANSL1 fusion gene identified by RNA sequencing in retroperitoneal leiomyoma with t(10;17)(q22;q21).",
      "journal": "PloS one",
      "year": 2015,
      "pmid": "25621995",
      "doi": "10.1371/journal.pone.0117010",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25621995/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:41309347",
      "type": "publication",
      "title": "Uterine mesenchymal tumour with KAT6B::KANSL1 fusion: a new clinically significant diagnostic entity.",
      "journal": "Pathology",
      "year": 2026,
      "pmid": "41309347",
      "doi": "10.1016/j.pathol.2025.08.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41309347/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:32167630",
      "type": "publication",
      "title": "Identification of a t(X;17)(q28;q21) generating a KANSL1-MTCP1 gene fusion leading to dysregulated expression of MTCP1 in acute myeloid leukemia.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2020,
      "pmid": "32167630",
      "doi": "10.1002/gcc.22840",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32167630/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:35038703",
      "type": "publication",
      "title": "MDS/MPN-Unclassifiable with t(X;17)(q28;q21) and KANSL1-MTCP1/CMC4 Fusion Gene.",
      "journal": "Cytogenetic and genome research",
      "year": 2021,
      "pmid": "35038703",
      "doi": "10.1159/000521509",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35038703/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33560403",
      "type": "publication",
      "title": "Genomic characterization of relapsed acute myeloid leukemia reveals novel putative therapeutic targets.",
      "journal": "Blood advances",
      "year": 2021,
      "pmid": "33560403",
      "doi": "10.1182/bloodadvances.2020003709",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33560403/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31221981",
      "type": "publication",
      "title": "The cancer driver genes IDH1/2, JARID1C/ KDM5C, and UTX/ KDM6A: crosstalk between histone demethylation and hypoxic reprogramming in cancer metabolism.",
      "journal": "Experimental & molecular medicine",
      "year": 2019,
      "pmid": "31221981",
      "doi": "10.1038/s12276-019-0230-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31221981/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22751100",
      "type": "publication",
      "title": "Structural diversity and African origin of the 17q21.31 inversion polymorphism.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "22751100",
      "doi": "10.1038/ng.2335",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22751100/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:19165922",
      "type": "publication",
      "title": "Evolutionary toggling of the MAPT 17q21.31 inversion region.",
      "journal": "Nature genetics",
      "year": 2008,
      "pmid": "19165922",
      "doi": "10.1038/ng.193",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19165922/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21802048",
      "type": "publication",
      "title": "Genetic flux between h1 and h2 haplotypes of the 17q21.31 inversion in European population.",
      "journal": "Genomics, proteomics & bioinformatics",
      "year": 2011,
      "pmid": "21802048",
      "doi": "10.1016/S1672-0229(11)60014-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21802048/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28881586",
      "type": "publication",
      "title": "Identification of KANSARL as the first cancer predisposition fusion gene specific to the population of European ancestry origin.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "28881586",
      "doi": "10.18632/oncotarget.16385",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28881586/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:38321229",
      "type": "publication",
      "title": "Late relapse of chronic myeloid leukemia after allogeneic bone marrow transplantation points to KANSARL (KANSL1::ARL17A) alteration: a case report with insights on the molecular landscape.",
      "journal": "Annals of hematology",
      "year": 2024,
      "pmid": "38321229",
      "doi": "10.1007/s00277-024-05649-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38321229/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:41570994",
      "type": "publication",
      "title": "The KANSL1-ARL17A fusion gene generates oncogenic chKANSARL and F-circKA RNAs that synergistically drive lung cancer progression via a novel F-circKA/miR-6860/chKANSARL axis.",
      "journal": "The Journal of biological chemistry",
      "year": 2026,
      "pmid": "41570994",
      "doi": "10.1016/j.jbc.2026.111170",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41570994/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33229045",
      "type": "publication",
      "title": "Analysis in epithelial ovarian cancer identifies KANSL1 as a biomarker and target gene for immune response and HDAC inhibition.",
      "journal": "Gynecologic oncology",
      "year": 2021,
      "pmid": "33229045",
      "doi": "10.1016/j.ygyno.2020.11.008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33229045/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:22544367",
      "type": "publication",
      "title": "Mutations in KANSL1 cause the 17q21.31 microdeletion syndrome phenotype.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "22544367",
      "doi": "10.1038/ng.2257",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22544367/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:22544363",
      "type": "publication",
      "title": "Mutations in the chromatin modifier gene KANSL1 cause the 17q21.31 microdeletion syndrome.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "22544363",
      "doi": "10.1038/ng.2262",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22544363/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:35177641",
      "type": "publication",
      "title": "Kansl1 haploinsufficiency impairs autophagosome-lysosome fusion and links autophagic dysfunction with Koolen-de Vries syndrome in mice.",
      "journal": "Nature communications",
      "year": 2022,
      "pmid": "35177641",
      "doi": "10.1038/s41467-022-28613-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35177641/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:24626182",
      "type": "publication",
      "title": "Tumor suppressor roles of CENP-E and Nsl1 in Drosophila epithelial tissues.",
      "journal": "Cell cycle (Georgetown, Tex.)",
      "year": 2014,
      "pmid": "24626182",
      "doi": "10.4161/cc.28417",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24626182/",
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
      "verified_on": "2026-12-02"
    }
  ]
}
```
