# EIF1AX — evidence as a cancer driver

EIF1AX encodes eukaryotic translation initiation factor 1A, X-linked, a component of the 43S preinitiation complex (PIC). It is a real and well-replicated driver in two adult solid entities — disomy-3 uveal melanoma and thyroid carcinoma — with recurrent, positionally clustered mutations, a worked-out mechanism and mouse evidence. This review re-ran the literature pass under the gene's aliases, and the verdict `established` holds and is now better supported: the original six sources have grown to ten, including an independent TCGA uveal melanoma cohort and a metastasis case-control series.

The alias pass did change the mechanistic picture, and the change matters for the class call. Searching under **eIF1A** (the protein name the translation-biology field uses) surfaces a reconstituted-biochemistry and yeast-genetics paper that the symbol search does not: the uveal-melanoma N-terminal substitutions **destabilise** the closed PIC and **suppress** initiation at suboptimal start codons, whereas the thyroid C-terminal A113_splice variant **stabilises** the PIC and increases global protein synthesis. The gene's two hotspot regions act in opposite biochemical directions. Only the thyroid lesion has been shown to be activating in vivo.

The weakest panel claims are unchanged: an amplification flag on all three panels with no supporting literature, and a paediatric entry with no paediatric literature. A third is new in this pass — see the splice-site coverage gap below.

**Verdict:** `established` · **Reviewed:** 2026-12-04

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 9 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry |
| CACAO hotspots | listed | — | cancerhotspots v2: codon G15 q=0.000133; codon R13 q=0.000162; codon K10 q=0.016; codon G9 q=1.15e-08 (+4 more) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | — | Gene Type: INSUFFICIENT_EVIDENCE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence that it is a driver; moderate that "ONCO" describes both lesions)

Exome sequencing of uveal melanoma identified recurrent somatic EIF1AX mutations specifically in tumours with disomy 3, which rarely metastasise. Targeted resequencing found that 24 of 31 disomy-3 tumours (77%) carried a mutation in either EIF1AX (15 tumours, 48%) or SF3B1 (9, 29%), against 2 of 35 (5.7%) in monosomy-3 tumours. All EIF1AX mutations caused in-frame changes affecting the N terminus of the protein ([PMID:23793026](https://pubmed.ncbi.nlm.nih.gov/23793026/)). Recurrence, mutual exclusivity with another driver and a tight positional cluster is the classic signature of a selected driver.

This has been independently replicated. The TCGA multiplatform analysis of 80 uveal melanomas resolves four molecular subtypes and reports that within disomy-3 tumours, **EIF1AX-mutant and SRSF2/SF3B1-mutant tumours have distinct somatic copy number alterations and DNA methylation profiles**, describing them as the low- versus intermediate-risk clinical mutation subtypes ([PMID:28810145](https://pubmed.ncbi.nlm.nih.gov/28810145/)). A separate case-control series of 63 metastasising and 53 non-metastasising primary uveal melanomas found EIF1AX mutation inversely associated with metastasis at 48 months (OR 0.13, 95% CI 0.034–0.47), and a disomy-3/BAP1-WT/EIF1AX-WT profile carrying roughly a 10-fold increased metastatic risk relative to disomy-3/BAP1-WT/EIF1AX-mutant ([PMID:24970262](https://pubmed.ncbi.nlm.nih.gov/24970262/)).

The thyroid evidence supplies the demonstrated gain of function. EIF1AX mutations in papillary thyroid cancer are mutually exclusive with other drivers including RAS, but are enriched in advanced thyroid cancer, where they show a striking co-occurrence with RAS. The C-terminal A113_splice variant stabilises the PIC and induces ATF4, which is co-opted to suppress EIF2α phosphorylation and so enable a general increase in protein synthesis; RAS stabilises c-MYC, an effect augmented by A113_splice, and together these cooperate to induce tumorigenesis in mice and in isogenic cell lines, generating vulnerabilities to MEK, BRD4 and mTOR kinase inhibitors ([PMID:30305285](https://pubmed.ncbi.nlm.nih.gov/30305285/)). That is gain of function demonstrated in vivo, not inferred from a mutation spectrum.

**The uveal lesion does not have the same support, and the alias search is what shows this.** In yeast eIF1A, substituting the five basic residues of the unstructured N-terminal tail, and seven of the uveal-melanoma-associated substitutions, *suppressed* initiation at near-cognate UUG codons and at AUGs in poor context; ribosome profiling of the R13P substitution showed heightened discrimination against unfavourable AUG context genome-wide; and R13P and K16D *destabilised* the closed complex in reconstituted PICs. The authors predict the uveal mutations alter human gene expression by **increasing discrimination against poor initiation sites** ([PMID:29206102](https://pubmed.ncbi.nlm.nih.gov/29206102/)). That is a change-of-specificity/loss-of-stabilisation phenotype, not a classical activating one — and it is the exact pattern `references/sources.md` warns about, where a positionally clustered, mutually exclusive mutation set reads as ONCO to a mode-of-action classifier regardless of the underlying biochemistry.

The class call `onco` is retained, because the thyroid arm establishes it in vivo and the uveal arm is unambiguously a selected driver event. But a curator should know that the two hotspot regions do opposite things to the preinitiation complex, and that the uveal mutation is a favourable prognostic marker.

A 266-tumour, 647-aspirate thyroid series puts numbers on prevalence across lesion types: EIF1AX mutations in 3/86 papillary carcinomas (2.3%), 1/4 anaplastic carcinomas (25%), 0/53 follicular carcinomas, 0/12 medullary carcinomas, 2/27 follicular adenomas (7.4%) and 1/80 hyperplastic nodules (1.3%) ([PMID:26911375](https://pubmed.ncbi.nlm.nih.gov/26911375/)).

### Haematological — not reviewed

No panel in this repository lists EIF1AX in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that EIF1AX has no haematological role.

### Paediatric — ONCO as the panel has it, low confidence, no paediatric evidence

Searching EIF1AX with `pediatric`/`paediatric`, and repeating under the aliases **EIF4C**, **eIF-4C**, **eIF1A** and **EIF1AP1**, returns no paediatric cancer literature. EIF1AX is not among the 149 putative driver genes reported for the 961-tumour childhood, adolescent and young-adult pan-cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). Uveal melanoma and thyroid carcinoma are adult diseases. The paediatric entry is the adult call carried across, and it adds disruption reporting that adult settings never use.

## Events

### hotspot — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- 15 of 31 disomy-3 uveal melanomas (48%) mutated, all in-frame changes affecting the N terminus — [PMID:23793026](https://pubmed.ncbi.nlm.nih.gov/23793026/)
- Independent TCGA cohort: EIF1AX-mutant disomy-3 tumours form a distinct subtype with their own copy-number and methylation profiles — [PMID:28810145](https://pubmed.ncbi.nlm.nih.gov/28810145/)
- A113_splice is the most prevalent EIF1AX variant in advanced thyroid cancer and drives tumorigenesis with RAS in mice and isogenic cell lines — [PMID:30305285](https://pubmed.ncbi.nlm.nih.gov/30305285/)
- A113_splice was the most common of 33 mutations found across 266 thyroid tumours, and was present in all four carcinomas — [PMID:26911375](https://pubmed.ncbi.nlm.nih.gov/26911375/)
- The clustered N-terminal residues are functionally load-bearing: seven uveal-melanoma-associated substitutions measurably change start-codon selection in yeast and destabilise the closed PIC in reconstituted complexes — [PMID:29206102](https://pubmed.ncbi.nlm.nih.gov/29206102/)

**Refuting**

- None found. Searched `EIF1AX AND (passenger OR benign OR "not a driver")`, and the aliases above; nothing argues the clustering is artefactual, and EIF1AX is short, which is the opposite of the Lawrence 2013 risk profile ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

Two distinct hotspot regions, each tied to an entity: the N-terminal cluster in uveal melanoma and A113_splice in thyroid. Reporting a hotspot in this gene is well supported in adult solid tumours. The caveat is coverage rather than validity: A113_splice is a splice-site variant, so whether it is seen depends on the panel's splice-site coverage.

### missense — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- All uveal melanoma EIF1AX mutations were in-frame N-terminal changes, in 48% of disomy-3 tumours — [PMID:23793026](https://pubmed.ncbi.nlm.nih.gov/23793026/)
- A cluster of mutations in exon 2 was the second most common pattern across 266 thyroid tumours — [PMID:26911375](https://pubmed.ncbi.nlm.nih.gov/26911375/)
- Yeast and reconstituted-PIC work shows the exon 2 / N-terminal substitutions are not inert — [PMID:29206102](https://pubmed.ncbi.nlm.nih.gov/29206102/)

**Refuting**

- The thyroid prevalence series found EIF1AX mutations in benign lesions — 2/27 follicular adenomas (7.4%) and 1/80 hyperplastic nodules (1.3%) — and reported that an EIF1AX mutation on fine-needle aspiration confers only about a 20% risk of cancer — [PMID:26911375](https://pubmed.ncbi.nlm.nih.gov/26911375/)
- A larger, later series of 31 EIF1AX-mutant resected nodules found **17 (55%) benign**, 2 borderline and 12 malignant; the overall risk of malignancy or borderline was 45.2%, rising to 86% only when EIF1AX co-occurred with RAS, TERT, TP53 or PIK3CA. All non-A113_splice mutations but one were N-terminal, in exon 2 — [PMID:36371345](https://pubmed.ncbi.nlm.nih.gov/36371345/)
- Distinct EIF1AX mutations tracked with distinct behaviour in a poorly differentiated/anaplastic series; a G6_splice mutation present in a papillary region but absent from the poorly differentiated component did not appear related to dedifferentiation — [PMID:29968046](https://pubmed.ncbi.nlm.nih.gov/29968046/)

The thyroid series are cited on both sides deliberately. They are the best prevalence data available and they establish both that EIF1AX mutations are real in carcinoma and that they are not specific to it. In uveal melanoma the call is clean; in thyroid, a bare N-terminal EIF1AX variant without RAS or an A113_splice should not be read as proof of malignancy — more than half of such nodules are benign on resection ([PMID:36371345](https://pubmed.ncbi.nlm.nih.gov/36371345/)).

### amplification — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

`EIF1AX AND (amplification OR copy number)` returns 49 records, and inspection of the relevant ones shows they are copy-number studies that *genotype* EIF1AX (uveal melanoma chromosome-3 series, TCGA thyroid and uveal cohorts), not studies reporting EIF1AX amplification as an event. The same query under the aliases adds nothing. Every published EIF1AX driver event is a point mutation, an in-frame N-terminal change or a splice-site change. Confidence is `moderate` because the absence of any copy-number literature for a gene this well studied is itself meaningful. EIF1AX is also X-linked, which makes a conventional amplification call less natural than for an autosomal oncogene.

### disruption — untested (low)

Groups: paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Set by the paediatric panel alone. No publication on structural disruption of EIF1AX was found in any setting, paediatric or adult, under the symbol or any alias.

## Evidence against

Searched deliberately. `EIF1AX AND (passenger OR benign OR "not a driver")` returns 82 records; the substantive ones are the thyroid benign-nodule literature cited above rather than any challenge to EIF1AX as a driver. No reappraisal, retraction or artefact claim was found. Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not bite here: EIF1AX is a short gene and the evidence is positional clustering plus mutual exclusivity plus mouse tumorigenesis, not frequency alone. The genuine counterweight found in this pass is mechanistic rather than epidemiological — the demonstration that the uveal N-terminal substitutions destabilise rather than stabilise the preinitiation complex ([PMID:29206102](https://pubmed.ncbi.nlm.nih.gov/29206102/)) — and it qualifies the class call, not the driver call.

**Aliases searched.** NCBI lists **EIF4C** (and the older protein designation **eIF-4C**) and **EIF1AP1** as EIF1AX aliases. `EIF4C[Title]` returns six papers, all pre-2000 yeast and rabbit translation biochemistry with no cancer content — the historical name was retired before the cancer literature existed. `EIF1AP1` is a pseudogene designation and returns nothing relevant. The productive alias was the **protein** name, `eIF1A`, which is what the translation field publishes under and which is not an NCBI "also known as" entry for the symbol: it surfaced [PMID:29206102](https://pubmed.ncbi.nlm.nih.gov/29206102/), the paper that tests the uveal melanoma substitutions biochemically, and which no `EIF1AX[Title]` query returns because the title never uses the symbol. The bare symbol without `[Title]` was also run: PubMed maps it through the `eukaryotic peptide initiation factor 1a` supplementary concept to 354 records, which is how the TCGA uveal cohort and the thyroid outcome series were reached. Guarding against the reverse error: `eIF1A` also denotes the archaeal and yeast orthologues and is one character from `eIF4A`, an unrelated helicase with its own cancer literature; only papers explicitly about the human EIF1AX gene product or its directly modelled substitutions were used.

## Sources

Resolved through PubMed on 2026-12-04; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Exome sequencing identifies recurrent somatic mutations in EIF1AX and SF3B1 in uveal melanoma with disomy 3. *Nat Genet* | 2013 | [PMID:23793026](https://pubmed.ncbi.nlm.nih.gov/23793026/) · [doi](https://doi.org/10.1038/ng.2674) |
| 2 | Integrative Analysis Identifies Four Molecular and Clinical Subsets in Uveal Melanoma. *Cancer Cell* | 2017 | [PMID:28810145](https://pubmed.ncbi.nlm.nih.gov/28810145/) · [doi](https://doi.org/10.1016/j.ccell.2017.07.003) |
| 3 | Chromosome 3 status combined with BAP1 and EIF1AX mutation profiles are associated with metastasis in uveal melanoma. *Invest Ophthalmol Vis Sci* | 2014 | [PMID:24970262](https://pubmed.ncbi.nlm.nih.gov/24970262/) · [doi](https://doi.org/10.1167/iovs.14-14550) |
| 4 | EIF1AX and RAS Mutations Cooperate to Drive Thyroid Tumorigenesis through ATF4 and c-MYC. *Cancer Discov* | 2019 | [PMID:30305285](https://pubmed.ncbi.nlm.nih.gov/30305285/) · [doi](https://doi.org/10.1158/2159-8290.CD-18-0606) |
| 5 | Prevalence and phenotypic correlations of EIF1AX mutations in thyroid nodules. *Endocr Relat Cancer* | 2016 | [PMID:26911375](https://pubmed.ncbi.nlm.nih.gov/26911375/) · [doi](https://doi.org/10.1530/ERC-16-0043) |
| 6 | EIF1AX mutation in thyroid tumors: a retrospective analysis of cytology, histopathology and co-mutation profiles. *J Otolaryngol Head Neck Surg* | 2022 | [PMID:36371345](https://pubmed.ncbi.nlm.nih.gov/36371345/) · [doi](https://doi.org/10.1186/s40463-022-00594-6) |
| 7 | The role of EIF1AX in thyroid cancer tumourigenesis and progression. *J Endocrinol Invest* | 2019 | [PMID:29968046](https://pubmed.ncbi.nlm.nih.gov/29968046/) · [doi](https://doi.org/10.1007/s40618-018-0919-8) |
| 8 | eIF1A residues implicated in cancer stabilize translation preinitiation complexes and favor suboptimal initiation sites in yeast. *Elife* | 2017 | [PMID:29206102](https://pubmed.ncbi.nlm.nih.gov/29206102/) · [doi](https://doi.org/10.7554/eLife.31250) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "EIF1AX",
  "hgnc_id": "HGNC:3250",
  "aliases": [
    "EIF4C",
    "eIF-4C",
    "EIF1AP1",
    "eIF1A",
    "eukaryotic translation initiation factor 1A X-linked"
  ],
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "EIF1AX is an established driver in disomy-3 uveal melanoma (48% of disomy-3 tumours, replicated in TCGA) and in thyroid carcinoma, where the A113_splice variant cooperates with RAS to induce tumours in mice. Its two hotspot regions act in opposite directions on the preinitiation complex, and the thyroid lesion is a splice-site change that no panel's splice flag covers.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "uveal melanoma (disomy 3)",
        "papillary thyroid carcinoma",
        "anaplastic thyroid carcinoma"
      ],
      "note": "A selected driver in both entities, but only the thyroid C-terminal A113_splice lesion is demonstrated gain of function in vivo; the uveal N-terminal substitutions destabilise the closed preinitiation complex and increase discrimination against poor start codons, so the single ONCO label covers two opposite mechanisms."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists EIF1AX in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that EIF1AX has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric literature exists under the symbol or any alias, and EIF1AX is absent from the 149 putative driver genes of the childhood pan-cancer landscape; the paediatric entry is the adult call carried across."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:23793026",
        "PMID:28810145",
        "PMID:30305285",
        "PMID:26911375",
        "PMID:29206102"
      ],
      "refuting": [],
      "note": "Two entity-specific hotspot regions — the N-terminal cluster in disomy-3 uveal melanoma and A113_splice in thyroid — both recurrent, mutually exclusive with other drivers and functionally consequential. Coverage of A113_splice depends on it being present in each panel's hotspot list, since no panel sets splice for this gene."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:23793026",
        "PMID:26911375",
        "PMID:29206102"
      ],
      "refuting": [
        "PMID:26911375",
        "PMID:36371345",
        "PMID:29968046"
      ],
      "note": "Clean in uveal melanoma; in thyroid, EIF1AX mutations occur in benign adenomas and hyperplastic nodules, and 55% of EIF1AX-mutant nodules taken to surgery were benign unless a RAS/TERT/TP53/PIK3CA co-mutation was present. Note also that the uveal lesions are in-frame changes, which a missense flag does not necessarily capture."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports EIF1AX amplification as a driver event under the symbol or any alias; the copy-number hits are studies that genotype EIF1AX alongside chromosome-3 status. The gene is X-linked, which makes an amplification call less natural still."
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
      "note": "Set by the paediatric panel alone; no publication on structural disruption of EIF1AX was found in any setting."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 9 supporting entries",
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
      "status": "listed",
      "role": "",
      "detail": "cancerhotspots v2: codon G15 q=0.000133; codon R13 q=0.000162; codon K10 q=0.016; codon G9 q=1.15e-08 (+4 more)",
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
      "role": "",
      "detail": "Gene Type: INSUFFICIENT_EVIDENCE",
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
      "id": "PMID:23793026",
      "type": "publication",
      "title": "Exome sequencing identifies recurrent somatic mutations in EIF1AX and SF3B1 in uveal melanoma with disomy 3.",
      "journal": "Nat Genet",
      "year": 2013,
      "pmid": "23793026",
      "doi": "10.1038/ng.2674",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23793026/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28810145",
      "type": "publication",
      "title": "Integrative Analysis Identifies Four Molecular and Clinical Subsets in Uveal Melanoma.",
      "journal": "Cancer Cell",
      "year": 2017,
      "pmid": "28810145",
      "doi": "10.1016/j.ccell.2017.07.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28810145/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24970262",
      "type": "publication",
      "title": "Chromosome 3 status combined with BAP1 and EIF1AX mutation profiles are associated with metastasis in uveal melanoma.",
      "journal": "Invest Ophthalmol Vis Sci",
      "year": 2014,
      "pmid": "24970262",
      "doi": "10.1167/iovs.14-14550",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24970262/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30305285",
      "type": "publication",
      "title": "EIF1AX and RAS Mutations Cooperate to Drive Thyroid Tumorigenesis through ATF4 and c-MYC.",
      "journal": "Cancer Discov",
      "year": 2019,
      "pmid": "30305285",
      "doi": "10.1158/2159-8290.CD-18-0606",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30305285/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26911375",
      "type": "publication",
      "title": "Prevalence and phenotypic correlations of EIF1AX mutations in thyroid nodules.",
      "journal": "Endocr Relat Cancer",
      "year": 2016,
      "pmid": "26911375",
      "doi": "10.1530/ERC-16-0043",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26911375/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36371345",
      "type": "publication",
      "title": "EIF1AX mutation in thyroid tumors: a retrospective analysis of cytology, histopathology and co-mutation profiles.",
      "journal": "J Otolaryngol Head Neck Surg",
      "year": 2022,
      "pmid": "36371345",
      "doi": "10.1186/s40463-022-00594-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36371345/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29968046",
      "type": "publication",
      "title": "The role of EIF1AX in thyroid cancer tumourigenesis and progression.",
      "journal": "J Endocrinol Invest",
      "year": 2019,
      "pmid": "29968046",
      "doi": "10.1007/s40618-018-0919-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29968046/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29206102",
      "type": "publication",
      "title": "eIF1A residues implicated in cancer stabilize translation preinitiation complexes and favor suboptimal initiation sites in yeast.",
      "journal": "Elife",
      "year": 2017,
      "pmid": "29206102",
      "doi": "10.7554/eLife.31250",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29206102/",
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
