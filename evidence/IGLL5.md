# IGLL5 — evidence as a cancer driver

IGLL5 (immunoglobulin lambda-like polypeptide 5) sits inside the immunoglobulin lambda locus on 22q11.22 — the stretch of the genome that every B cell rearranges by V(D)J recombination and that germinal-centre B cells then deliberately mutate ([PMID:11460166](https://pubmed.ncbi.nlm.nih.gov/11460166/), [PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/)). Four Hartwig adult solid panels and the ITCC paediatric panel call it an oncogene and flag hotspot, missense, disruption, amplification and deletion. **This review was re-run because the first pass searched `IGLL5[Title]` and little else**, which returns seven papers; the bare symbol without `[Title]` returns fifty-seven. The wider search did not overturn the verdict — it supplied the two things the first pass said were missing. One is the formal selection analysis: in whole-blood exomes from 200,618 UK Biobank participants, IGLL5 is among seventeen genes newly shown to be under positive selection, validated in 10,837 single-cell-derived haematopoietic colonies ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)). The other is the artefact result: in 1000 Genomes whole genomes sequenced from lymphoblastoid cell lines, there is a significant excess of protein-coding de novo variants **in IGLL5 specifically**, among mutation signatures matching B-cell lymphoma, reported as a cell-line artefact ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)). Both findings are about B-lineage cells. Neither is about an adult solid or paediatric tumour, which is what these five panels claim.

**Verdict:** `refuted` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

This is a verdict about the settings the panels assert. In clonal haematopoiesis and in mature B-cell and plasma-cell malignancy IGLL5 is something real, and the evidence there is now stronger than "emerging" — see the haematological section. No panel in this repository lists IGLL5 for that group.

## Aliases searched

| Alias | Source | What it added |
| --- | --- | --- |
| `IGLV` | NCBI Gene 100423062 "Also known as" | `IGLV[Title]` returns a seven-paper immunology literature about the **locus**: subgroup definition, germline gene content, RFLP and haplotypes at 22q11.2, light-chain gene usage in POEMS and AL amyloidosis, and antibody-repertoire development. No cancer-driver evidence for IGLL5 — but it settles what the alias names. IGLV is the human immunoglobulin lambda variable locus, ~1 Mb at 22q11.2 holding 73–74 germline V-lambda genes ([PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/)). The panels' "gene" is a window on the antibody locus. |
| `VL-MAR` | NCBI Gene 100423062 | `VL-MAR[Title]` returns nothing; PubMed collapses the query to IGLL5. No literature under this name. |
| "immunoglobulin lambda-like polypeptide 5", "immunoglobulin lambda-like" | NCBI Gene description and otherdesignations | Same papers as the symbol; the spelled-out name adds nothing the symbol does not. |
| bare `IGLL5` without `[Title]` | unrestricted MeSH/gene-annotation search | **The real yield.** 57 hits against 7, including the UK Biobank positive-selection analysis ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)), the 1000 Genomes artefact paper ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)), the MAG-neuropathy clonal-evolution study ([PMID:40915157](https://pubmed.ncbi.nlm.nih.gov/40915157/)), the capture Hi-C non-coding analysis ([PMID:30606723](https://pubmed.ncbi.nlm.nih.gov/30606723/)), and a long tail of DLBCL, follicular, MALT, vitreoretinal, Burkitt, CLL and myeloma cohorts that list IGLL5 among recurrently mutated genes without putting it in the title. |

NCBI's RefSeq summary adds a detail worth recording: IGLL5 "is located within the immunoglobulin lambda locus but it does not require somatic rearrangement for expression", and its second and third exons **are** the IGLJ1 and IGLC1 gene segments. So the gene model overlaps the J–C region that lambda rearrangement joins. That is the mechanistic reason a variant or breakpoint caller sees activity here in any specimen containing B cells.

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 5.34 | ONCO | hotspot, missense, disruption, amplification, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification, deletion |

In Hartwig_AS 5.34 the IGLL5 row reads `likelihoodType=ONCO` with **both** `reportAmplification=true` and `reportDeletion=true` — opposite directions of effect asserted about the same oncogene in the same row. IGLL5 is absent from Hartwig_AS 3.0.0 and from TSO500_AS 2.3.0, and it is not on the IntOGen haematological panel, which is where its evidence lives.

## Gene class by cancer type

### Adult solid tumours — not a tumour-cell driver; the signal is B-lineage

Three independent lines now say the same thing, and the third is new to this review.

Two TCGA-based analyses arrive at IGLL5 from the same direction and reach the same place. In 539 clear cell renal cell carcinomas, IGLL5 was the single overlapping gene between a protein–protein interaction network of differentially expressed genes and Cox regression, and its expression correlated with tumour-infiltrating immune cell fractions ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/)). In 1,178 breast cancers, overall survival was significantly **longer** in patients with high IGLL5 expression (HR 0.62, 95% CI 0.45–0.86), correlating positively with complement signalling, interferon response, CD8+ T cells and M1 macrophages, and negatively with M2 macrophages and resting NK cells ([PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/)).

The third line is the one the alias search added. A GPU-accelerated de novo variant caller applied to 1000 Genomes whole genomes — sequenced from EBV-transformed lymphoblastoid cell lines — found excessive de novo variants of which 30% of mutation signatures matched B-cell lymphoma, and a **significant excess of protein-coding de novo variants in IGLL5**, which the authors attribute to cell-line artefact ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)). This is published, direct evidence that coding "mutations" accumulate in IGLL5 purely because the DNA came from a B-lymphoid source, with no tumour and no selection in the tissue of interest. It is the closest thing in print to a formal artefact result for this gene, and `IGLL5[Title]` does not return it.

The direction of effect in solid tumours is protective, which an `ONCO` class asserts the opposite of. The class recorded here for adult solid tumours is `none` with `low` confidence: the panels say oncogene, and the evidence says this is not a tumour-cell gene at all — the expression signal belongs to the immune infiltrate, and the note and the verdict carry that.

### Haematological — not reviewed

No panel in this repository lists IGLL5 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that IGLL5 has no haematological role.

### Paediatric — no evidence of any kind

No paediatric cohort or functional study of IGLL5 was found, under the symbol, under `IGLV`, under `VL-MAR`, or in the unrestricted search. The only paediatric-adjacent hit is a circulating-tumour-DNA risk-stratification study in classical Hodgkin lymphoma in children, adolescents and young adults, which is a lymphoid malignancy and not a setting the ITCC panel's six flags are aimed at. The ITCC panel sets a `truncating` flag that no adult panel sets, with nothing behind it.

### Haematological (listed by no panel here) — stronger than the previous review recorded

This is where the real work is, and the unrestricted search upgraded it.

- **Positive selection, at population scale.** Gene-level positive selection inferred from whole-blood exomes of 200,618 UK Biobank individuals identifies IGLL5 as one of seventeen additional clonal-haematopoiesis driver genes, validated in 10,837 whole genomes from single-cell-derived haematopoietic colonies. Clones carrying mutations in these genes grow in frequency and size with age comparably to classical CH drivers and correlate with heightened risk of infection, death and haematological malignancy ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)).
- **Myeloma.** In 95 primary tumour–normal pairs, non-silent IGLL5 mutations were found in 18% of cases, mutually exclusive of RAS mutations and associated with increased risk of progression (p = 0.03); novel IGLL5/IGH translocations were found in two samples ([PMID:29563506](https://pubmed.ncbi.nlm.nih.gov/29563506/)). In a separate paired diagnosis/progression exome series, IGLL5 was among the few drivers whose distribution was retained across both time points ([PMID:34873486](https://pubmed.ncbi.nlm.nih.gov/34873486/)).
- **Ocular adnexal MALT lymphoma.** The recurrent S47G and A54G mutants enhance association with the CD79A/CD79B complex and sustain B-cell receptor signalling, with CXCL10/CXCL11 upregulation, CD8+ T cell recruitment and an exhaustion phenotype; BTK inhibitor plus rituximab suppressed the associated BCR activation ([PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/)).
- **Mature B-cell lymphoma.** IGLL5 is controlled by a super-enhancer (JQ1 reduces its expression) and knockdown induces cell death with reduced MYC ([PMID:38444524](https://pubmed.ncbi.nlm.nih.gov/38444524/)).
- **Non-coding.** Promoter capture Hi-C in naive B cells, applied to 117 B-cell lymphoma whole genomes, identified copy number variation at cis-regulatory elements targeting IGLL5 (alongside CD69 and MMP14) that significantly alters gene expression ([PMID:30606723](https://pubmed.ncbi.nlm.nih.gov/30606723/)).
- **Primary vitreoretinal lymphoma.** IGLL5 appears among the frequently detected pathogenic alterations in 36 cases — listed in the same breath as "aberrant somatic hypermutations", and not among the alterations that predicted CNS progression ([PMID:38841798](https://pubmed.ncbi.nlm.nih.gov/38841798/)).

## The somatic hypermutation test — now partly answered

The brief asked whether apparent IGLL5 "mutation" is somatic hypermutation of the lambda locus rather than driver selection, and noted that the lambda-variable literature is where that is settled or not. Searching that literature, the answer has moved: **it is no longer unsettled, and it resolves to "both, in different compartments".**

*The hypermutation reading, now with direct support.* The strongest evidence is a study of three patients with anti-MAG demyelinating neuropathy — a non-malignant autoantibody disease. The autoantibody-producing B-cell clones showed extensive intraclonal immunoglobulin V(D)J hypermutation, and in many sub-clonal branches the replacement:silent ratio of V-region mutations **was not different from that expected for unselected mutations**. Each clone had acquired a gain-of-function MYD88 p.L265P before diversifying, and some branches then acquired further somatic mutations in CXCR4, IGLL5 and BTG2 ([PMID:40915157](https://pubmed.ncbi.nlm.nih.gov/40915157/)). IGLL5 mutations therefore arise in benign clonally expanded B cells, as branch events during hypermutation, with no tumour present. Add the artefact result from B-lymphoid cell lines ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)) and the physiology of the locus ([PMID:11460166](https://pubmed.ncbi.nlm.nih.gov/11460166/), [PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/)), and the generative mechanism is no longer in doubt: most IGLL5 variant calls in any B-cell-containing specimen are the lineage's own machinery.

*The selection reading, also now with direct support.* Positive selection at IGLL5 was formally tested at population scale and came out positive — in blood, with colony-level validation ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)). Two specific variants have a demonstrated biochemical consequence ([PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/)), the myeloma association was mutually exclusive of RAS mutation ([PMID:29563506](https://pubmed.ncbi.nlm.nih.gov/29563506/)), and the gene is a survival dependency in mature B-cell lymphoma lines ([PMID:38444524](https://pubmed.ncbi.nlm.nih.gov/38444524/)).

So hypermutation generates these variants, and in B-lineage compartments some of what it generates is then selected. **None of that rescues the adult solid or paediatric flags.** Both mechanisms are properties of B cells. A solid tumour specimen contains infiltrating B and plasma cells, each carrying a rearranged and hypermutated lambda locus; variants and structural calls arising from those cells are a different cell's physiology read through a bulk assay. The two TCGA studies show that IGLL5 signal in these specimens tracks that infiltrate ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/), [PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/)).

## Events

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way in an adult solid or paediatric tumour.

The only IGLL5 residues with any functional characterisation — S47G and A54G — come from ocular adnexal MALT lymphoma ([PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/)), which neither panel group covers. The unrestricted search added no solid-tumour or paediatric hotspot report.

### missense — refuting (high)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- None found in these groups.

**Refuting**

- A significant excess of protein-coding de novo variants in IGLL5 was found in 1000 Genomes whole genomes sequenced from lymphoblastoid cell lines, within a callset whose mutation signatures matched B-cell lymphoma and which the authors report as cell-line artefact — coding variant calls accumulate in this gene because the DNA is B-lymphoid, not because anything was selected in a tumour — ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/))
- IGLL5 mutations arise as sub-clonal branch events during intraclonal V(D)J hypermutation in benign autoantibody-producing B-cell clones, in branches whose replacement:silent ratios are indistinguishable from unselected mutation — ([PMID:40915157](https://pubmed.ncbi.nlm.nih.gov/40915157/))
- The immunoglobulin V regions are the physiological target of somatic hypermutation in germinal-centre B cells, so base substitutions in a lambda-locus gene are the expected background in any specimen containing B-lineage cells — ([PMID:11460166](https://pubmed.ncbi.nlm.nih.gov/11460166/))
- In two independent TCGA cohorts the IGLL5 signal in solid tumours tracks tumour-infiltrating immune cells rather than tumour cells — ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/)), ([PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/))

Confidence is raised from `moderate` to `high` relative to the 2026-12-03 review, because the first two citations are direct results about IGLL5 coding variants rather than inferences from the locus's physiology.

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting / Refuting**

- None found either way, including in the unrestricted search.

Only the ITCC paediatric panel sets this flag; no adult panel does, and no publication describing a truncating IGLL5 event in any cancer was found.

### disruption — refuting (moderate)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- None found in these groups.

**Refuting**

- Next-generation RNA sequencing of sentinel lymph nodes from breast cancer patients identified ten gene fusions in the node-positive group, of which **the most frequently fused gene was IGLL5** — in lymph node tissue, i.e. the one solid-tumour specimen type guaranteed to be full of B cells rearranging this exact locus. The authors report the observation without interpreting it; the interpretation here is this review's — ([PMID:26311227](https://pubmed.ncbi.nlm.nih.gov/26311227/))
- IGLL5's second and third exons are the IGLJ1 and IGLC1 segments of a locus that spans ~1 Mb at 22q11.2 and is physiologically rearranged in every B cell, so a structural variant caller run on any B-cell-containing specimen will see breakpoints here — ([PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/))
- The IGLL5 rearrangements that are published in cancer are immunoglobulin-to-immunoglobulin events in B-lineage tumours: IGLL5/IGH translocations in two of 95 myeloma samples — ([PMID:29563506](https://pubmed.ncbi.nlm.nih.gov/29563506/))

This moves from `untested` in the previous review. The practical concern is not absence of events but their abundance: a `reportDisruption` flag on this locus turns the lineage's own recombination into a reported driver, and [PMID:26311227](https://pubmed.ncbi.nlm.nih.gov/26311227/) is what that looks like in a real solid-tumour dataset.

### amplification — untested (low)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way in an adult solid or paediatric tumour.

The unrestricted search did add one copy-number result, and it is haematological and non-coding: promoter capture Hi-C across 117 B-cell lymphoma genomes identified copy number variation at *cis*-regulatory elements targeting IGLL5 that significantly alters its expression ([PMID:30606723](https://pubmed.ncbi.nlm.nih.gov/30606723/)). That is a regulatory-element CNV in lymphoma, not amplification of IGLL5 as a driver in a solid tumour, and it does not support the flag these panels set.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- In 1,178 breast cancers, higher IGLL5 expression was associated with significantly longer overall survival (HR 0.62) and with anti-tumour immune infiltration — the direction opposite to an oncogene whose loss would be reportable, and opposite again to the `reportAmplification` flag set in the same row — ([PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/))
- IGLL5 expression in clear cell renal cell carcinoma correlates with tumour-infiltrating immune cell fractions, so a reduced IGLL5 signal most plausibly means less immune infiltrate, not loss of a driver — ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/))

## Evidence against

Searched deliberately, under the symbol, under `IGLV` and `VL-MAR`, and unrestricted. `IGLL5 AND (passenger OR artifact OR artefact OR false positive OR immunoglobulin locus)` returns four papers, and one of them is the direct artefact result ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)) — the first pass, searching only the title field, returned none and recorded the column as empty.

The recurrence-artefact argument of [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) applies here in a specific form: for a locus under physiological hypermutation, local mutation rate is exactly the covariate that must be modelled before recurrence means selection. The UK Biobank analysis ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)) is the one study that has done something of that kind for IGLL5, at scale, and it reports selection — in blood. Nothing equivalent has been done in solid tumours, where the two available expression analyses say the gene is measuring infiltrate ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/), [PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/)).

## Sources

Resolved through PubMed on 2026-12-04; titles, journals, years and DOIs are as the API returned them. Aliases were resolved through the NCBI Gene E-utilities summary for GeneID 100423062 on the same date. No curated-database gene page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Hypermutation of multiple proto-oncogenes in B-cell diffuse large-cell lymphomas. *Nature* | 2001 | [PMID:11460166](https://pubmed.ncbi.nlm.nih.gov/11460166/) · [doi](https://doi.org/10.1038/35085588) |
| 2 | Genomic EcoRI polymorphism and cosmid sequencing reveal an insertion/deletion and a new IGLV5 allele in the human immunoglobulin lambda variable locus (22q11.2/IGLV). *Immunogenetics* | 2003 | [PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/) · [doi](https://doi.org/10.1007/s00251-003-0549-x) |
| 3 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 4 | Molecular biomarkers screened by next-generation RNA sequencing for non-sentinel lymph node status prediction in breast cancer patients with metastatic sentinel lymph nodes. *World journal of surgical oncology* | 2015 | [PMID:26311227](https://pubmed.ncbi.nlm.nih.gov/26311227/) · [doi](https://doi.org/10.1186/s12957-015-0642-2) |
| 5 | A multiple myeloma-specific capture sequencing platform discovers novel translocations and frequent, risk-associated point mutations in IGLL5. *Blood cancer journal* | 2018 | [PMID:29563506](https://pubmed.ncbi.nlm.nih.gov/29563506/) · [doi](https://doi.org/10.1038/s41408-018-0062-y) |
| 6 | Identification of recurrent noncoding mutations in B-cell lymphoma using capture Hi-C. *Blood advances* | 2019 | [PMID:30606723](https://pubmed.ncbi.nlm.nih.gov/30606723/) · [doi](https://doi.org/10.1182/bloodadvances.2018026419) |
| 7 | IGLL5 is correlated with tumor-infiltrating immune cells in clear cell renal cell carcinoma. *FEBS open bio* | 2021 | [PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/) · [doi](https://doi.org/10.1002/2211-5463.13085) |
| 8 | Branching clonal evolution patterns predominate mutational landscape in multiple myeloma. *American journal of cancer research* | 2021 | [PMID:34873486](https://pubmed.ncbi.nlm.nih.gov/34873486/) |
| 9 | de novo variant calling identifies cancer mutation signatures in the 1000 Genomes Project. *Human mutation* | 2022 | [PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/) · [doi](https://doi.org/10.1002/humu.24455) |
| 10 | IGLL5 controlled by super-enhancer affects cell survival and MYC expression in mature B-cell lymphoma. *Leukemia research reports* | 2024 | [PMID:38444524](https://pubmed.ncbi.nlm.nih.gov/38444524/) · [doi](https://doi.org/10.1016/j.lrr.2024.100451) |
| 11 | Analysis of somatic mutations in whole blood from 200,618 individuals identifies pervasive positive selection and novel drivers of clonal hematopoiesis. *Nature genetics* | 2024 | [PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/) · [doi](https://doi.org/10.1038/s41588-024-01755-1) |
| 12 | Impact of genetic alterations on central nervous system progression of primary vitreoretinal lymphoma. *Haematologica* | 2024 | [PMID:38841798](https://pubmed.ncbi.nlm.nih.gov/38841798/) · [doi](https://doi.org/10.3324/haematol.2023.284953) |
| 13 | IGLL5 has potential to be a prognostic biomarker and its correlation with immune infiltrates in breast cancer. *American journal of clinical and experimental immunology* | 2025 | [PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/) · [doi](https://doi.org/10.62347/XLCY5727) |
| 14 | Lymphoma driver mutations at the root of somatic evolution of nerve-damaging autoantibodies in myelin associated glycoprotein neuropathy. *Journal of autoimmunity* | 2025 | [PMID:40915157](https://pubmed.ncbi.nlm.nih.gov/40915157/) · [doi](https://doi.org/10.1016/j.jaut.2025.103474) |
| 15 | IGLL5+ B Cells Inhibit Vasculature and Impair Tertiary Lymphoid Structures. *Cancer discovery* | 2026 | [PMID:41543493](https://pubmed.ncbi.nlm.nih.gov/41543493/) · [doi](https://doi.org/10.1158/2159-8290.CD-RW2026-007) |
| 16 | Decoding IGLL5 Mutation-Mediated BCR Signaling: A Novel Mechanism of CD8+ T Cell Exhaustion and Ocular MALT Lymphoma Progression. *Advanced science (Weinheim, Baden-Wurttemberg, Germany)* | 2026 | [PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/) · [doi](https://doi.org/10.1002/advs.202518780) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "IGLL5",
  "hgnc_id": "",
  "aliases": [
    "IGLV",
    "VL-MAR",
    "immunoglobulin lambda-like polypeptide 5",
    "immunoglobulin lambda like polypeptide 5"
  ],
  "generated": "2026-12-04",
  "verdict": "refuted",
  "summary": "Re-reviewed under the IGLV and VL-MAR aliases and with the bare symbol: the unrestricted search returns 57 papers against 7 for IGLL5[Title], and it confirmed the verdict rather than overturning it. IGLL5 lies inside the immunoglobulin lambda locus and all of its driver evidence is B-lineage: positive selection in whole-blood exomes from 200,618 individuals, recurrent mutation in myeloma and MALT lymphoma. In the adult solid tumours where four Hartwig panels call it an oncogene, two TCGA analyses show its signal is tumour-infiltrating plasma and immune cells, high expression predicts better breast cancer survival, and coding variants in this gene are documented to accumulate as an artefact of B-lymphoid DNA.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "clear cell renal cell carcinoma (immune-infiltrate marker)",
        "breast carcinoma (immune-infiltrate marker)"
      ],
      "note": "The class is `none`: the panels call IGLL5 an oncogene, and the solid-tumour evidence says it is not a tumour-cell gene at all. In 539 clear cell renal cell carcinomas its expression correlates with tumour-infiltrating immune cell fractions, and in 1,178 breast cancers high expression predicts significantly longer overall survival (HR 0.62) alongside CD8+ T cell and M1 macrophage infiltration. The alias/unrestricted pass added a direct artefact result: a significant excess of protein-coding de novo variants in IGLL5 in 1000 Genomes genomes sequenced from lymphoblastoid cell lines."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists IGLL5 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that IGLL5 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric cohort or functional study of IGLL5 was found under the symbol, under IGLV or VL-MAR, or in the unrestricted 57-paper search, so the class is `none`. The ITCC panel sets six flags including a truncating flag no adult panel sets, with nothing behind any of them."
    }
  ],
  "events": [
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
      "note": "The only IGLL5 residues with functional characterisation, S47G and A54G, come from ocular adnexal MALT lymphoma, which neither panel group covers. The unrestricted search added no solid-tumour or paediatric hotspot report."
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
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:36054329",
        "PMID:40915157",
        "PMID:11460166",
        "PMID:33449444",
        "PMID:40689316"
      ],
      "note": "Found only via the bare-symbol search: 1000 Genomes whole genomes from lymphoblastoid cell lines carry a significant excess of protein-coding de novo variants in IGLL5, in a callset whose mutation signatures match B-cell lymphoma and which the authors report as cell-line artefact. Separately, IGLL5 mutations arise as sub-clonal branch events during V(D)J hypermutation in benign autoantibody-producing B-cell clones, in branches whose replacement:silent ratios are indistinguishable from unselected mutation. Confidence raised from moderate to high because these are direct results about IGLL5 coding variants rather than inferences from the locus."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Only the ITCC paediatric panel sets this flag. No publication describing a truncating IGLL5 event in any cancer was found, including in the unrestricted search."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:26311227",
        "PMID:12679855",
        "PMID:29563506"
      ],
      "note": "Changed from untested: RNA sequencing of breast cancer sentinel lymph nodes found ten gene fusions in the node-positive group, of which the most frequently fused gene was IGLL5 - in the one solid-tumour specimen type guaranteed to be full of B cells rearranging this locus; the authors report it without interpreting it, and the interpretation is this review's. IGLL5 exons 2 and 3 are the IGLJ1 and IGLC1 segments of a 1 Mb locus rearranged in every B cell, and the published IGLL5 rearrangements in cancer are immunoglobulin-to-immunoglobulin events in B-lineage tumours. The concern is not absence of events but their abundance."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study reporting recurrent IGLL5 amplification in a solid or paediatric tumour was found. The unrestricted search added one copy-number result and it is haematological and non-coding: promoter capture Hi-C across 117 B-cell lymphoma genomes found CNV at cis-regulatory elements targeting IGLL5 that alters its expression (PMID:30606723). That does not support the flag these panels set."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:40689316",
        "PMID:33449444"
      ],
      "note": "In 1,178 breast cancers higher IGLL5 expression predicted significantly longer overall survival (HR 0.62) alongside anti-tumour immune infiltration - the direction opposite to an oncogene whose loss would be reportable, and opposite again to the reportAmplification flag set in the same panel row. In clear cell renal cell carcinoma, reduced IGLL5 signal most plausibly means less immune infiltrate."
    }
  ],
  "panel_claims": {
    "gene": "IGLL5",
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
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "panel": "hartwig-wgts-panel-5.34",
        "name": "Hartwig_AS",
        "version": "5.34",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-5.34.DriverGenePanel.tsv",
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
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
          "hartwig-wgts-panel-5.34"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "disruption",
          "amplification",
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
      "id": "PMID:11460166",
      "type": "publication",
      "title": "Hypermutation of multiple proto-oncogenes in B-cell diffuse large-cell lymphomas.",
      "journal": "Nature",
      "year": 2001,
      "pmid": "11460166",
      "doi": "10.1038/35085588",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11460166/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12679855",
      "type": "publication",
      "title": "Genomic EcoRI polymorphism and cosmid sequencing reveal an insertion/deletion and a new IGLV5 allele in the human immunoglobulin lambda variable locus (22q11.2/IGLV).",
      "journal": "Immunogenetics",
      "year": 2003,
      "pmid": "12679855",
      "doi": "10.1007/s00251-003-0549-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12679855/",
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
      "id": "PMID:26311227",
      "type": "publication",
      "title": "Molecular biomarkers screened by next-generation RNA sequencing for non-sentinel lymph node status prediction in breast cancer patients with metastatic sentinel lymph nodes.",
      "journal": "World journal of surgical oncology",
      "year": 2015,
      "pmid": "26311227",
      "doi": "10.1186/s12957-015-0642-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26311227/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29563506",
      "type": "publication",
      "title": "A multiple myeloma-specific capture sequencing platform discovers novel translocations and frequent, risk-associated point mutations in IGLL5.",
      "journal": "Blood cancer journal",
      "year": 2018,
      "pmid": "29563506",
      "doi": "10.1038/s41408-018-0062-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29563506/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30606723",
      "type": "publication",
      "title": "Identification of recurrent noncoding mutations in B-cell lymphoma using capture Hi-C.",
      "journal": "Blood advances",
      "year": 2019,
      "pmid": "30606723",
      "doi": "10.1182/bloodadvances.2018026419",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30606723/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33449444",
      "type": "publication",
      "title": "IGLL5 is correlated with tumor-infiltrating immune cells in clear cell renal cell carcinoma.",
      "journal": "FEBS open bio",
      "year": 2021,
      "pmid": "33449444",
      "doi": "10.1002/2211-5463.13085",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33449444/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34873486",
      "type": "publication",
      "title": "Branching clonal evolution patterns predominate mutational landscape in multiple myeloma.",
      "journal": "American journal of cancer research",
      "year": 2021,
      "pmid": "34873486",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34873486/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36054329",
      "type": "publication",
      "title": "de novo variant calling identifies cancer mutation signatures in the 1000 Genomes Project.",
      "journal": "Human mutation",
      "year": 2022,
      "pmid": "36054329",
      "doi": "10.1002/humu.24455",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36054329/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38444524",
      "type": "publication",
      "title": "IGLL5 controlled by super-enhancer affects cell survival and MYC expression in mature B-cell lymphoma.",
      "journal": "Leukemia research reports",
      "year": 2024,
      "pmid": "38444524",
      "doi": "10.1016/j.lrr.2024.100451",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38444524/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38744975",
      "type": "publication",
      "title": "Analysis of somatic mutations in whole blood from 200,618 individuals identifies pervasive positive selection and novel drivers of clonal hematopoiesis.",
      "journal": "Nature genetics",
      "year": 2024,
      "pmid": "38744975",
      "doi": "10.1038/s41588-024-01755-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38744975/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38841798",
      "type": "publication",
      "title": "Impact of genetic alterations on central nervous system progression of primary vitreoretinal lymphoma.",
      "journal": "Haematologica",
      "year": 2024,
      "pmid": "38841798",
      "doi": "10.3324/haematol.2023.284953",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38841798/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40689316",
      "type": "publication",
      "title": "IGLL5 has potential to be a prognostic biomarker and its correlation with immune infiltrates in breast cancer.",
      "journal": "American journal of clinical and experimental immunology",
      "year": 2025,
      "pmid": "40689316",
      "doi": "10.62347/XLCY5727",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40689316/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40915157",
      "type": "publication",
      "title": "Lymphoma driver mutations at the root of somatic evolution of nerve-damaging autoantibodies in myelin associated glycoprotein neuropathy.",
      "journal": "Journal of autoimmunity",
      "year": 2025,
      "pmid": "40915157",
      "doi": "10.1016/j.jaut.2025.103474",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40915157/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:41543493",
      "type": "publication",
      "title": "IGLL5+ B Cells Inhibit Vasculature and Impair Tertiary Lymphoid Structures.",
      "journal": "Cancer discovery",
      "year": 2026,
      "pmid": "41543493",
      "doi": "10.1158/2159-8290.CD-RW2026-007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41543493/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:42118140",
      "type": "publication",
      "title": "Decoding IGLL5 Mutation-Mediated BCR Signaling: A Novel Mechanism of CD8^+^ T Cell Exhaustion and Ocular MALT Lymphoma Progression.",
      "journal": "Advanced science (Weinheim, Baden-Wurttemberg, Germany)",
      "year": 2026,
      "pmid": "42118140",
      "doi": "10.1002/advs.202518780",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42118140/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
