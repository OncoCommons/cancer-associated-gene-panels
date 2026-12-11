# IGLL5 — evidence as a cancer driver

IGLL5 (immunoglobulin lambda-like polypeptide 5) sits inside the immunoglobulin lambda locus on 22q11.22 — the stretch of the genome that every B cell rearranges by V(D)J recombination and that germinal-centre B cells then deliberately mutate ([PMID:11460166](https://pubmed.ncbi.nlm.nih.gov/11460166/), [PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/)). It is called an oncogene in both adult solid tumours and paediatric cancers, with hotspot, missense, disruption, amplification and deletion reported. The gene is real and it is cancer-associated — **in B-lineage disease**, where it is under measurable positive selection and where two of its residues have a demonstrated biochemical consequence. It is not a driver in the settings those calls assert. In adult solid tumours the IGLL5 signal tracks the immune infiltrate rather than the tumour cells, and coding variants accumulate in this gene in B-lymphoid DNA as a published artefact.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

### What this re-review changed

The verdict is unchanged. The file's internal contradiction is not: the previous version carried **two** haematological sections, one saying the group was not reviewed and one three times longer presenting a detailed haematological case, with the JSON recording `assessed: false`. That is the worst of both — a reader of the prose sees the evidence and a reader of the app sees a gap. The haematological row is now `assessed: true`, class `onco` at moderate confidence, which is what the prose has argued all along.

`treatment` was considered and rejected. The ocular adnexal MALT lymphoma study reports that a BTK inhibitor with rituximab suppressed the BCR activation driven by mutant IGLL5 ([PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/)), which is a mechanism experiment rather than a selection result: no published study uses IGLL5 status to decide who is treated, and BTK inhibitors are given in these diseases regardless of it. Naming a drug is not a treatment role, so the treatment-only verdict rule does not arise here.

## Aliases searched

| Alias | Source | What it added |
| --- | --- | --- |
| `IGLV` | NCBI Gene GeneID:100423062 "Also known as" | `IGLV[Title]` returns a seven-paper immunology literature about the **locus**: subgroup definition, germline gene content, RFLP and haplotypes at 22q11.2, light-chain gene usage in POEMS and AL amyloidosis, antibody-repertoire development. No cancer-driver evidence for IGLL5 — but it settles what the alias names. IGLV is the human immunoglobulin lambda variable locus, ~1 Mb at 22q11.2 holding 73–74 germline V-lambda genes ([PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/)). The panels' "gene" is a window on the antibody locus. |
| `VL-MAR` | NCBI Gene GeneID:100423062 | `VL-MAR[Title]` returns nothing; PubMed collapses the query to IGLL5. No literature under this name. |
| "immunoglobulin lambda-like polypeptide 5" | NCBI Gene description and otherdesignations | Same papers as the symbol; the spelled-out name adds nothing the symbol does not. |
| bare `IGLL5` without `[Title]` | unrestricted MeSH/gene-annotation search | **The real yield.** 57 hits against 7, including the UK Biobank positive-selection analysis ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)), the 1000 Genomes artefact paper ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)), the MAG-neuropathy clonal-evolution study ([PMID:40915157](https://pubmed.ncbi.nlm.nih.gov/40915157/)), the capture Hi-C non-coding analysis ([PMID:30606723](https://pubmed.ncbi.nlm.nih.gov/30606723/)), and a long tail of DLBCL, follicular, MALT, vitreoretinal, Burkitt, CLL and myeloma cohorts that list IGLL5 among recurrently mutated genes without putting it in the title. |

NCBI's RefSeq summary adds a detail worth recording: IGLL5 "is located within the immunoglobulin lambda locus but it does not require somatic rearrangement for expression", and its second and third exons **are** the IGLJ1 and IGLC1 gene segments. So the gene model overlaps the J–C region that lambda rearrangement joins. That is the mechanistic reason a variant or breakpoint caller sees activity here in any specimen containing B cells.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 8 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — not a tumour-cell driver; the signal is B-lineage

Three independent lines say the same thing.

Two TCGA-based analyses arrive at IGLL5 from the same direction and reach the same place. In 539 clear cell renal cell carcinomas, IGLL5 was the single overlapping gene between a protein–protein interaction network of differentially expressed genes and Cox regression, and its expression correlated with tumour-infiltrating immune cell fractions ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/)). In 1,178 breast cancers, overall survival was significantly **longer** in patients with high IGLL5 expression (HR 0.62, 95% CI 0.45–0.86), correlating positively with complement signalling, interferon response, CD8+ T cells and M1 macrophages, and negatively with M2 macrophages and resting NK cells ([PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/)).

The third line is the decisive one. A GPU-accelerated de novo variant caller applied to 1000 Genomes whole genomes — sequenced from EBV-transformed lymphoblastoid cell lines — found excessive de novo variants of which 30% of mutation signatures matched B-cell lymphoma, and a **significant excess of protein-coding de novo variants in IGLL5**, which the authors attribute to cell-line artefact ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)). This is published, direct evidence that coding "mutations" accumulate in IGLL5 purely because the DNA came from a B-lymphoid source, with no tumour and no selection in the tissue of interest.

The direction of effect in solid tumours is protective, which an `ONCO` class asserts the opposite of. The class recorded for adult solid tumours is `none` with `low` confidence: the panels say oncogene, and the evidence says this is not a tumour-cell gene at all.

### Haematological — ONCO, moderate confidence, and the group no panel here lists

This is where the real work is, and the row now records it. No panel in this repository lists IGLL5 in the haematological group, so none of what follows is a panel claim under test — it is the wider question the repository poses, and the answer is yes.

- **Positive selection, at population scale.** Gene-level positive selection inferred from whole-blood exomes of 200,618 UK Biobank individuals identifies IGLL5 as one of seventeen additional clonal-haematopoiesis driver genes, validated in 10,837 whole genomes from single-cell-derived haematopoietic colonies. Clones carrying mutations in these genes grow in frequency and size with age comparably to classical CH drivers and correlate with heightened risk of infection, death and haematological malignancy ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)).
- **Myeloma.** In 95 primary tumour–normal pairs, non-silent IGLL5 mutations were found in 18% of cases, mutually exclusive of RAS mutations and associated with increased risk of progression (p = 0.03); novel IGLL5/IGH translocations were found in two samples ([PMID:29563506](https://pubmed.ncbi.nlm.nih.gov/29563506/)). In a separate paired diagnosis/progression exome series, IGLL5 was among the few drivers whose distribution was retained across both time points ([PMID:34873486](https://pubmed.ncbi.nlm.nih.gov/34873486/)).
- **Ocular adnexal MALT lymphoma.** The recurrent S47G and A54G mutants enhance association with the CD79A/CD79B complex and sustain B-cell receptor signalling, with CXCL10/CXCL11 upregulation, CD8+ T cell recruitment and an exhaustion phenotype ([PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/)).
- **Mature B-cell lymphoma.** IGLL5 is controlled by a super-enhancer (JQ1 reduces its expression) and knockdown induces cell death with reduced MYC ([PMID:38444524](https://pubmed.ncbi.nlm.nih.gov/38444524/)).
- **Non-coding.** Promoter capture Hi-C in naive B cells, applied to 117 B-cell lymphoma whole genomes, identified copy number variation at cis-regulatory elements targeting IGLL5 (alongside CD69 and MMP14) that significantly alters gene expression ([PMID:30606723](https://pubmed.ncbi.nlm.nih.gov/30606723/)).
- **Primary vitreoretinal lymphoma.** IGLL5 appears among the frequently detected pathogenic alterations in 36 cases — listed in the same breath as "aberrant somatic hypermutations", and not among the alterations that predicted CNS progression ([PMID:38841798](https://pubmed.ncbi.nlm.nih.gov/38841798/)).

`onco` at moderate rather than high confidence: the selection result is formal and large, the functional result is two residues in one entity, and the generative mechanism below means every frequency figure in this list carries a hypermutation caveat.

### Paediatric — no evidence of any kind

No paediatric cohort or functional study of IGLL5 was found, under the symbol, under `IGLV`, under `VL-MAR`, or in the unrestricted search. The only paediatric-adjacent hit is a circulating-tumour-DNA risk-stratification study in classical Hodgkin lymphoma in children, adolescents and young adults, which is a lymphoid malignancy and not a setting the six paediatric events are aimed at. Paediatric reporting adds a `truncating` event that no adult setting uses, with nothing behind it.

## The somatic hypermutation test

The question is whether apparent IGLL5 "mutation" is somatic hypermutation of the lambda locus rather than driver selection. It resolves to **both, in different compartments**.

*The hypermutation reading.* The strongest evidence is a study of three patients with anti-MAG demyelinating neuropathy — a non-malignant autoantibody disease. The autoantibody-producing B-cell clones showed extensive intraclonal immunoglobulin V(D)J hypermutation, and in many sub-clonal branches the replacement:silent ratio of V-region mutations **was not different from that expected for unselected mutations**. Each clone had acquired a gain-of-function MYD88 p.L265P before diversifying, and some branches then acquired further somatic mutations in CXCR4, IGLL5 and BTG2 ([PMID:40915157](https://pubmed.ncbi.nlm.nih.gov/40915157/)). IGLL5 mutations therefore arise in benign clonally expanded B cells, as branch events during hypermutation, with no tumour present. Add the artefact result from B-lymphoid cell lines ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)) and the physiology of the locus ([PMID:11460166](https://pubmed.ncbi.nlm.nih.gov/11460166/), [PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/)), and the generative mechanism is not in doubt: most IGLL5 variant calls in any B-cell-containing specimen are the lineage's own machinery.

*The selection reading.* Positive selection at IGLL5 was formally tested at population scale and came out positive — in blood, with colony-level validation ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)). Two specific variants have a demonstrated biochemical consequence ([PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/)), the myeloma association was mutually exclusive of RAS mutation ([PMID:29563506](https://pubmed.ncbi.nlm.nih.gov/29563506/)), and the gene is a survival dependency in mature B-cell lymphoma lines ([PMID:38444524](https://pubmed.ncbi.nlm.nih.gov/38444524/)).

So hypermutation generates these variants, and in B-lineage compartments some of what it generates is then selected. **None of that rescues the adult solid or paediatric flags.** Both mechanisms are properties of B cells. A solid tumour specimen contains infiltrating B and plasma cells, each carrying a rearranged and hypermutated lambda locus; variants and structural calls arising from those cells are a different cell's physiology read through a bulk assay ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/), [PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/)).

## Events

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way in an adult solid or paediatric tumour.

The only IGLL5 residues with any functional characterisation — S47G and A54G — come from ocular adnexal MALT lymphoma ([PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/)), which neither panel group covers. IGLL5 also carries no CACAO entry, so no curated actionable hotspot exists for it in ClinVar, CIViC or cancerhotspots.

### missense — refuting (high)

Groups: adult_solid, paediatric

**Supporting**

- None found in these groups.

**Refuting**

- A significant excess of protein-coding de novo variants in IGLL5 was found in 1000 Genomes whole genomes sequenced from lymphoblastoid cell lines, within a callset whose mutation signatures matched B-cell lymphoma and which the authors report as cell-line artefact — coding variant calls accumulate in this gene because the DNA is B-lymphoid, not because anything was selected in a tumour — ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/))
- IGLL5 mutations arise as sub-clonal branch events during intraclonal V(D)J hypermutation in benign autoantibody-producing B-cell clones, in branches whose replacement:silent ratios are indistinguishable from unselected mutation — ([PMID:40915157](https://pubmed.ncbi.nlm.nih.gov/40915157/))
- The immunoglobulin V regions are the physiological target of somatic hypermutation in germinal-centre B cells, so base substitutions in a lambda-locus gene are the expected background in any specimen containing B-lineage cells — ([PMID:11460166](https://pubmed.ncbi.nlm.nih.gov/11460166/))
- In two independent TCGA cohorts the IGLL5 signal in solid tumours tracks tumour-infiltrating immune cells rather than tumour cells — ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/)), ([PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/))

### truncating — untested (low)

Groups: paediatric

**Supporting / Refuting**

- None found either way, including in the unrestricted search.

This event is reported in paediatric cancers only; no adult setting uses it, and no publication describing a truncating IGLL5 event in any cancer was found.

### disruption — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found in these groups.

**Refuting**

- Next-generation RNA sequencing of sentinel lymph nodes from breast cancer patients identified ten gene fusions in the node-positive group, of which **the most frequently fused gene was IGLL5** — in lymph node tissue, i.e. the one solid-tumour specimen type guaranteed to be full of B cells rearranging this exact locus. The authors report the observation without interpreting it; the interpretation here is this review's — ([PMID:26311227](https://pubmed.ncbi.nlm.nih.gov/26311227/))
- IGLL5's second and third exons are the IGLJ1 and IGLC1 segments of a locus that spans ~1 Mb at 22q11.2 and is physiologically rearranged in every B cell, so a structural variant caller run on any B-cell-containing specimen will see breakpoints here — ([PMID:12679855](https://pubmed.ncbi.nlm.nih.gov/12679855/))
- The IGLL5 rearrangements that are published in cancer are immunoglobulin-to-immunoglobulin events in B-lineage tumours: IGLL5/IGH translocations in two of 95 myeloma samples — ([PMID:29563506](https://pubmed.ncbi.nlm.nih.gov/29563506/))

The practical concern is not absence of events but their abundance: a `disruption` flag on this locus turns the lineage's own recombination into a reported driver, and [PMID:26311227](https://pubmed.ncbi.nlm.nih.gov/26311227/) is what that looks like in a real solid-tumour dataset.

### amplification — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way in an adult solid or paediatric tumour.

The unrestricted search did add one copy-number result, and it is haematological and non-coding: promoter capture Hi-C across 117 B-cell lymphoma genomes identified copy number variation at *cis*-regulatory elements targeting IGLL5 that significantly alters its expression ([PMID:30606723](https://pubmed.ncbi.nlm.nih.gov/30606723/)). That is a regulatory-element CNV in lymphoma, not amplification of IGLL5 as a driver in a solid tumour.

### deletion — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- In 1,178 breast cancers, higher IGLL5 expression was associated with significantly longer overall survival (HR 0.62) and with anti-tumour immune infiltration — the direction opposite to an oncogene whose loss would be reportable, and opposite again to the `amplification` flag set in the same row — ([PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/))
- IGLL5 expression in clear cell renal cell carcinoma correlates with tumour-infiltrating immune cell fractions, so a reduced IGLL5 signal most plausibly means less immune infiltrate, not loss of a driver — ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/))

## Evidence against

Searched deliberately, under the symbol, under `IGLV` and `VL-MAR`, and unrestricted. `IGLL5 AND (passenger OR artifact OR artefact OR false positive OR immunoglobulin locus)` returns four papers, and one of them is the direct artefact result ([PMID:36054329](https://pubmed.ncbi.nlm.nih.gov/36054329/)) — a title-field-only search returns none.

The recurrence-artefact argument of [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) applies here in a specific form: for a locus under physiological hypermutation, local mutation rate is exactly the covariate that must be modelled before recurrence means selection. The UK Biobank analysis ([PMID:38744975](https://pubmed.ncbi.nlm.nih.gov/38744975/)) is the one study that has done something of that kind for IGLL5, at scale, and it reports selection — in blood. Nothing equivalent has been done in solid tumours, where the two available expression analyses say the gene is measuring infiltrate ([PMID:33449444](https://pubmed.ncbi.nlm.nih.gov/33449444/), [PMID:40689316](https://pubmed.ncbi.nlm.nih.gov/40689316/)).

## Sources

Resolved through PubMed on 2026-12-04; titles, journals, years and DOIs are as the API returned them. Aliases were resolved through the NCBI Gene E-utilities summary for GeneID 100423062, re-read on 2026-12-08. No curated-database gene page is cited; the resource table above was built with `resource_hits.py`.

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
| 16 | Decoding IGLL5 Mutation-Mediated BCR Signaling: A Novel Mechanism of CD8+ T Cell Exhaustion and Ocular MALT Lymphoma Progression. *Advanced science* | 2026 | [PMID:42118140](https://pubmed.ncbi.nlm.nih.gov/42118140/) · [doi](https://doi.org/10.1002/advs.202518780) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "IGLL5",
  "hgnc_id": "HGNC:38476",
  "aliases": [
    "IGLV",
    "VL-MAR",
    "immunoglobulin lambda-like polypeptide 5"
  ],
  "aliases_source": "NCBI Gene GeneID:100423062 (IGLL5, 22q11.22), 'Also known as' read via E-utilities esummary on 2026-12-08: IGLV, VL-MAR. The spelled-out name comes from the same record's description and otherdesignations fields. Note that IGLV names the whole immunoglobulin lambda variable locus rather than this gene, so hits under it are about the locus; VL-MAR returns nothing and PubMed collapses it to IGLL5.",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "IGLL5 sits inside the immunoglobulin lambda locus, which every B cell rearranges and germinal-centre B cells deliberately mutate, and that is what the five panels flagging it are mostly reporting. It is genuinely cancer-associated in B-lineage disease — under formal positive selection in 200,618 UK Biobank blood exomes, mutated in 18% of myelomas, with two functionally characterised residues in ocular MALT lymphoma — but in adult solid tumours its signal tracks the immune infiltrate and predicts longer survival, and coding variants accumulate in it in B-lymphoid DNA as a published cell-line artefact.",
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
        "clear cell renal cell carcinoma",
        "breast carcinoma"
      ],
      "note": "Reviewed, and the evidence supports no driver role: the panels say oncogene and the direction of effect is protective. In 1,178 breast cancers high IGLL5 expression predicted longer overall survival (HR 0.62) alongside CD8+ T cells and M1 macrophages (PMID:40689316), and in 539 clear cell renal cell carcinomas IGLL5 expression tracked tumour-infiltrating immune cell fractions (PMID:33449444) - the signal belongs to the infiltrate, not the tumour cell. Coding variant calls in this gene are a published artefact of B-lymphoid DNA (PMID:36054329). Low confidence because this is correlative and mechanistic argument rather than a cohort that tested IGLL5 as a solid-tumour driver and rejected it."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "clonal haematopoiesis",
        "multiple myeloma",
        "ocular adnexal MALT lymphoma",
        "mature B-cell lymphoma",
        "primary vitreoretinal lymphoma"
      ],
      "note": "Previously recorded as not reviewed while the prose carried a full haematological case; the row now says what the file argues. IGLL5 is one of seventeen additional clonal-haematopoiesis driver genes under formal positive selection in whole-blood exomes from 200,618 UK Biobank participants, validated in 10,837 single-cell-derived haematopoietic colonies (PMID:38744975); non-silent mutations occur in 18% of myelomas, mutually exclusive of RAS and associated with progression (PMID:29563506); the recurrent S47G and A54G mutants sustain BCR signalling through CD79A/B in ocular adnexal MALT lymphoma (PMID:42118140); and IGLL5 is a super-enhancer-controlled survival dependency in mature B-cell lymphoma (PMID:38444524). Moderate rather than high, because every frequency figure here carries the hypermutation caveat (PMID:40915157) and the functional work is two residues in one entity. Not classed treatment: the BTK-inhibitor experiment in PMID:42118140 is mechanism, not therapy selection on IGLL5 status."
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
      "note": "No paediatric cohort or functional study of IGLL5 was found under the symbol, under IGLV, under VL-MAR or in the unrestricted search; the only paediatric-adjacent hit is a ctDNA risk-stratification study in classical Hodgkin lymphoma, a lymphoid malignancy rather than a setting the six paediatric events are aimed at. Paediatric reporting adds a truncating event no adult setting uses, with nothing behind it."
    }
  ],
  "events": [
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
      "note": "The only IGLL5 residues with any functional characterisation, S47G and A54G, come from ocular adnexal MALT lymphoma, which neither panel group covers. No adult solid or paediatric hotspot report exists, and IGLL5 carries no CACAO entry, so no curated actionable hotspot has been drawn from ClinVar, CIViC or cancerhotspots either."
    },
    {
      "event": "missense",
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
      "note": "Coding variant calls accumulate in IGLL5 because the DNA is B-lymphoid rather than because anything was selected in a tumour: 1000 Genomes whole genomes from lymphoblastoid lines show a significant excess of protein-coding de novo variants in this gene specifically, reported as cell-line artefact. In benign autoantibody-producing clones IGLL5 mutations arise as branch events during V(D)J hypermutation, in branches whose replacement:silent ratios match unselected mutation. High confidence because these are direct results about IGLL5 coding variants, not inferences from the locus's physiology."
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
      "note": "This event is reported in paediatric cancers only; no adult setting uses it. No publication describing a truncating IGLL5 event in any cancer was found, including in the unrestricted search."
    },
    {
      "event": "disruption",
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
      "note": "The concern is not absence of events but their abundance: IGLL5's second and third exons are the IGLJ1 and IGLC1 segments that lambda rearrangement joins, so a structural caller sees breakpoints here in any B-cell-containing specimen. RNA sequencing of breast cancer sentinel lymph nodes found IGLL5 to be the most frequently fused gene in the node-positive group, which is what that looks like in a real solid-tumour dataset. The IGLL5 rearrangements published in cancer are immunoglobulin-to-immunoglobulin events in B-lineage tumours."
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
      "note": "No amplification report exists in an adult solid or paediatric tumour. The one copy-number result found is haematological and non-coding: promoter capture Hi-C across 117 B-cell lymphoma genomes identified CNV at cis-regulatory elements targeting IGLL5 that alters its expression (PMID:30606723). One adult solid revision reports this event and deletion together under a single ONCO call, asserting opposite directions of effect about one gene."
    },
    {
      "event": "deletion",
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
      "note": "Higher IGLL5 expression predicts longer overall survival in 1,178 breast cancers and correlates with anti-tumour immune infiltration, the direction opposite to an oncogene whose loss would be reportable. A reduced IGLL5 signal most plausibly means less immune infiltrate, not loss of a driver."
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
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 8 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "title": "Decoding IGLL5 Mutation-Mediated BCR Signaling: A Novel Mechanism of CD8+ T Cell Exhaustion and Ocular MALT Lymphoma Progression.",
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
