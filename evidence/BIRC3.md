# BIRC3 — evidence as a cancer driver

BIRC3 (cIAP2, API2) is an inhibitor-of-apoptosis protein and an E3 ubiquitin ligase that restrains the **non-canonical NF-κB pathway** by targeting MAP3K14/NIK for degradation. Its cancer genetics are almost entirely haematological, and they are strong: inactivating RING-domain mutations and 11q22 deletions in chronic lymphocytic leukaemia and splenic marginal zone lymphoma, and the recurrent t(11;18)(q21;q21) that fuses the BIRC3 N-terminus to MALT1 in gastric MALT lymphoma. The haematological group is the one where that evidence lives. Hotspot, missense, truncating and disruption reporting in the adult solid and paediatric groups rests on no cohort reporting BIRC3 as a recurrently mutated driver; the solid-tumour literature found here is about BIRC3 **expression** predicting therapy resistance in glioblastoma, which is a different claim from the one a mutation event makes. The single most useful correction in this file is therefore not about the gene's direction, which is right everywhere, but about the group it has been copied into.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 10 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 4 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO/TSG | Gene Type: ONCOGENE_AND_TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — the panels say TSG; no driver evidence was found (`none`, moderate confidence)

No cohort reporting recurrent somatic BIRC3 mutation, deletion or amplification as a driver in an adult solid tumour was found. What exists is expression biology, and it points the other way from a tumour-suppressor reading: in 524 TCGA glioblastomas BIRC3 was the only IAP whose differential expression tracked long-term survival, BIRC3 expression rose with recurrence and after irradiation and temozolomide, and up-regulated BIRC3 produced apoptosis evasion and therapeutic resistance in vitro and in vivo ([PMID:26888114](https://pubmed.ncbi.nlm.nih.gov/26888114/)). A BIRC2–BIRC3 copy-number-and-expression signature is prognostic in head and neck squamous cell carcinoma, again framing the genes as oncogenic rather than suppressive ([PMID:35985688](https://pubmed.ncbi.nlm.nih.gov/35985688/)). Both are expression-level findings about abundance, not about the loss-of-function events that coding-variant reporting would catch, and expression is not among the reported events for BIRC3. The class recorded here is therefore `none` — reviewed, and the literature supports no driver role for coding BIRC3 events in adult solid tumours. Confidence is moderate rather than high because absence of a positive cohort finding is weaker than a published negative, and because 11q22 is a region whose copy-number behaviour in solid tumours has not been examined gene-by-gene in anything found here.

### Haematological — TSG plus `treatment` (resistance determinant), high confidence

This is where BIRC3 earns its place, and the evidence is multi-cohort and functional.

- In 101 splenic marginal zone lymphomas, BIRC3 was inactivated by recurrent somatic mutations disrupting the same RING domain that the t(11;18) translocation removes in extranodal marginal zone lymphoma, as part of NF-κB pathway lesions in 36% of cases ([PMID:21881048](https://pubmed.ncbi.nlm.nih.gov/21881048/)).
- In 306 CLL at diagnosis BIRC3 disruption was rare (4%) but selectively affected 24% of fludarabine-refractory cases, through inactivating mutations and/or deletions distributed mutually exclusively with TP53 abnormalities, with constitutive non-canonical NF-κB activation demonstrated biochemically ([PMID:22308293](https://pubmed.ncbi.nlm.nih.gov/22308293/)).
- CRISPR-engineered isogenic CLL lines showed that monoallelic BIRC3 deletion in a del(11q) background activates non-canonical NF-κB via RelB–p52 nuclear translocation in an allele-dose-dependent way, and that BIRC3 mutation confers clonal advantage in vitro and accelerates leukaemic progression in a xenograft ([PMID:34244476](https://pubmed.ncbi.nlm.nih.gov/34244476/)).
- The t(11;18) fusion protein is a genuine gain of function: API2–MALT1 recruits TRAF2 and ubiquitinates RIP1 to drive canonical NF-κB, and neither moiety alone suffices ([PMID:23770847](https://pubmed.ncbi.nlm.nih.gov/23770847/)); the translocation marks the MALT lymphomas that fail *Helicobacter pylori* eradication ([PMID:21568677](https://pubmed.ncbi.nlm.nih.gov/21568677/)).

The `treatment` class is of the **resistance-determinant** kind. BIRC3 disruption identifies fludarabine-refractory CLL ([PMID:22308293](https://pubmed.ncbi.nlm.nih.gov/22308293/)), and in 287 patients given first-line FCR, BIRC3 mutation was independently associated with progression (HR 2.8, 95% CI 1.4–5.6) with a median PFS of 2.2 years, comparable to TP53-mutated cases ([PMID:31371416](https://pubmed.ncbi.nlm.nih.gov/31371416/)). The flip side is also published: del(11q) cases including BIRC3 show non-canonical NF-κB activation correlating with high BCL2 and enhanced venetoclax sensitivity ([PMID:34244476](https://pubmed.ncbi.nlm.nih.gov/34244476/)), and BIRC3-mutated relapsed/refractory CLL responded to fixed-duration venetoclax and rituximab ([PMID:32611578](https://pubmed.ncbi.nlm.nih.gov/32611578/)).

What is **not** settled is whether BIRC3 lesions are independently prognostic. In 166 patients enriched for 11q deletion, BIRC3 deletion and/or mutation had no impact on overall or progression-free survival once ATM mutation was accounted for ([PMID:24584352](https://pubmed.ncbi.nlm.nih.gov/24584352/)), and in 406 untreated CLL sequenced to 0.3% allele frequency, BIRC3 mutations (4.2%) were not among the lesions predicting time to first treatment or overall survival ([PMID:26837699](https://pubmed.ncbi.nlm.nih.gov/26837699/)). The driver biology and the prognostic claim are separable, and only the first is secure.

### Paediatric — reviewed, no evidence found (`none`, low confidence)

Hotspot, missense, truncating and disruption are reported for BIRC3 in children. Searching BIRC3 and cIAP2 against paediatric, childhood, neuroblastoma and medulloblastoma returns two papers in total, neither a mutation cohort: one is about childhood asthma, and the other reports that *higher* BIRC3 expression correlates with shorter overall and progression-free survival in paediatric high-grade glioma ([PMID:41617829](https://pubmed.ncbi.nlm.nih.gov/41617829/)) — again an abundance finding, and again pointing away from a loss-of-function reading. BIRC3 is not named among the drivers reported in the abstracts of either large paediatric landscape study ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/), [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)). The class is `none` with low confidence: reviewed, nothing found, but the paediatric literature on this gene is thin enough that a future cohort could change it.

## Events

### hotspot — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Worth saying plainly: the flag is not wrong in spirit — BIRC3 mutations do cluster — but they cluster across a domain as nonsense and frameshift events, not at a codon. The `truncating` flag is the one that catches real BIRC3 biology.

### missense — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- None found in a cohort. One case report describes a BIRC3 missense variant acquired at transformation of marginal zone lymphoma to interfollicular DLBCL — a single patient, recorded here only so the next reader does not repeat the search ([PMID:27993143](https://pubmed.ncbi.nlm.nih.gov/27993143/)).

**Refuting**

- None found.

### truncating — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Recurrent somatic mutations disrupt the BIRC3 RING domain in splenic marginal zone lymphoma, the same domain removed by t(11;18) in extranodal marginal zone lymphoma — [PMID:21881048](https://pubmed.ncbi.nlm.nih.gov/21881048/)
- Inactivating BIRC3 mutations and/or deletions in 24% of fludarabine-refractory CLL, mutually exclusive with TP53 abnormalities, with constitutive non-canonical NF-κB activation — [PMID:22308293](https://pubmed.ncbi.nlm.nih.gov/22308293/)
- CRISPR-engineered BIRC3 mutation in del(11q) CLL cells gives clonal advantage in vitro and accelerates leukaemic progression in a xenograft — [PMID:34244476](https://pubmed.ncbi.nlm.nih.gov/34244476/)
- BIRC3 mutation independently predicts progression on first-line FCR in 287 patients (HR 2.8, 95% CI 1.4–5.6) — [PMID:31371416](https://pubmed.ncbi.nlm.nih.gov/31371416/)

**Refuting**

- In 166 patients enriched for 11q deletion, BIRC3 deletion and/or mutation had no impact on overall or progression-free survival; ATM mutation did — [PMID:24584352](https://pubmed.ncbi.nlm.nih.gov/24584352/)
- In 406 untreated CLL sequenced to 0.3% allele frequency, BIRC3 mutations (4.2%) were not among the lesions predicting time to first treatment or overall survival — [PMID:26837699](https://pubmed.ncbi.nlm.nih.gov/26837699/)

Direction is `supporting` rather than `mixed` because the two papers in the refuting column argue about prognosis, not about whether BIRC3 loss is a driver event; the CRISPR work settles the latter. The group mismatch stands though: this flag is set in three groups and earned in one.

### disruption — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- API2–MALT1 promotes RIP1 K377 ubiquitination through recruited TRAF2 to activate canonical NF-κB, a gain of function requiring both moieties — [PMID:23770847](https://pubmed.ncbi.nlm.nih.gov/23770847/)
- t(11;18) is associated with failure to respond to antibiotic therapy and increased dissemination in gastric MALT lymphoma — [PMID:21568677](https://pubmed.ncbi.nlm.nih.gov/21568677/)
- BIRC3 disruption by mutation and/or deletion defines a high-risk CLL subgroup devoid of TP53 abnormality — [PMID:22308293](https://pubmed.ncbi.nlm.nih.gov/22308293/)

**Refuting**

- None found.

A practical note for interpretation: a structural call on BIRC3 should be resolved to *which* structural event. BIRC3–MALT1 is an oncogenic fusion with its own therapeutic meaning; a simple intragenic break that removes the RING domain is loss of function. The panels' `likelihoodType=TSG` routes both to the same interpretation.

### deletion — supporting (high)

Groups: adult_solid, haematological

**Supporting**

- Monoallelic BIRC3 deletion in del(11q) CLL cells activates non-canonical NF-κB via RelB–p52 translocation, dose-dependently, and correlates with high BCL2 and venetoclax sensitivity in primary cells — [PMID:34244476](https://pubmed.ncbi.nlm.nih.gov/34244476/)
- Gene deletions contribute to BIRC3 disruption in fludarabine-refractory CLL — [PMID:22308293](https://pubmed.ncbi.nlm.nih.gov/22308293/)
- BIRC3 deletion occurred in 83% of 11q-deleted CLL cases and always co-existed with ATM deletion — [PMID:24584352](https://pubmed.ncbi.nlm.nih.gov/24584352/)

**Refuting**

- None found for the event itself; [PMID:24584352](https://pubmed.ncbi.nlm.nih.gov/24584352/) argues that its *prognostic* value belongs to ATM.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

BIRC3 does not appear among the genes carrying pan-cancer germline burden in 10,389 adult cancers ([PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/)), and no BIRC3 predisposition syndrome was found. The flag should be read as inherited from a panel-wide default rather than as a gene-specific claim.

## Evidence against

Searched on purpose. Two cohorts argue directly against the clinical reading of BIRC3 lesions in CLL: [PMID:24584352](https://pubmed.ncbi.nlm.nih.gov/24584352/) shows that in 11q-deleted patients the survival signal belongs to ATM mutation and BIRC3 deletion and/or mutation adds nothing, and [PMID:26837699](https://pubmed.ncbi.nlm.nih.gov/26837699/) finds BIRC3 mutations in only 4.2% of 406 untreated cases and not predictive of time to first treatment or overall survival. BIRC3 mutation frequency is population-dependent — 2% in 307 Chinese CLL patients ([PMID:25605254](https://pubmed.ncbi.nlm.nih.gov/25605254/)) — and BIRC3-mutated monoclonal B lymphocytosis has been reported without evolution to CLL ([PMID:38293748](https://pubmed.ncbi.nlm.nih.gov/38293748/)), both of which temper a frequency-based case. None of this argues that BIRC3 is a passenger in B-cell neoplasia; the functional work ([PMID:34244476](https://pubmed.ncbi.nlm.nih.gov/34244476/), [PMID:23770847](https://pubmed.ncbi.nlm.nih.gov/23770847/)) closes that question.

Against the **adult solid and paediatric** listings the argument is simply that nothing was found, and that what was found concerns the opposite direction (high BIRC3 is bad, in glioblastoma and in paediatric high-grade glioma). BIRC3 sits at 11q22 next to ATM and BIRC2 in a region that is recurrently deleted for ATM in several tumour types, which is exactly the situation in which a neighbouring gene can inherit a significance call it did not earn ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

## Aliases searched

Alias list from NCBI Gene GeneID:330, read 2026-12-08.

| Alias | Searched as | Yield |
| --- | --- | --- |
| API2 | `API2[Title] AND MALT1[Title] AND fusion[Title]` | 30 papers — the entire t(11;18) MALT lymphoma fusion literature, which `BIRC3[Title]` alone does not reach |
| cIAP2 | `(BIRC3[Title] OR cIAP2[Title]) AND (carcinoma OR solid tumor OR glioblastoma OR lung cancer)[Title]` | 35 papers, all expression or pharmacology; no mutation cohort |
| MALT2, AIP1, HIAP1, IAP-1, MIHC, RNF49, HAIP1 | covered by the API2 and cIAP2 searches | no additional cancer-genetics literature surfaced under these symbols |

## Sources

Resolved through PubMed on 2026-12-08; titles, journals, years and DOIs are as the API returned them. No curated-database page was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Disruption of BIRC3 associates with fludarabine chemorefractoriness in TP53 wild-type chronic lymphocytic leukemia. *Blood* | 2012 | [PMID:22308293](https://pubmed.ncbi.nlm.nih.gov/22308293/) · [doi](https://doi.org/10.1182/blood-2011-12-395673) |
| 2 | Alteration of BIRC3 and multiple other NF-κB pathway genes in splenic marginal zone lymphoma. *Blood* | 2011 | [PMID:21881048](https://pubmed.ncbi.nlm.nih.gov/21881048/) · [doi](https://doi.org/10.1182/blood-2011-06-359166) |
| 3 | Biological significance of monoallelic and biallelic BIRC3 loss in del(11q) chronic lymphocytic leukemia progression. *Blood cancer journal* | 2021 | [PMID:34244476](https://pubmed.ncbi.nlm.nih.gov/34244476/) · [doi](https://doi.org/10.1038/s41408-021-00520-5) |
| 4 | Biological and clinical implications of BIRC3 mutations in chronic lymphocytic leukemia. *Haematologica* | 2020 | [PMID:31371416](https://pubmed.ncbi.nlm.nih.gov/31371416/) · [doi](https://doi.org/10.3324/haematol.2019.219550) |
| 5 | ATM mutation rather than BIRC3 deletion and/or mutation predicts reduced survival in 11q-deleted chronic lymphocytic leukemia: data from the UK LRF CLL4 trial. *Haematologica* | 2014 | [PMID:24584352](https://pubmed.ncbi.nlm.nih.gov/24584352/) · [doi](https://doi.org/10.3324/haematol.2013.098574) |
| 6 | Clinical impact of clonal and subclonal TP53, SF3B1, BIRC3, NOTCH1, and ATM mutations in chronic lymphocytic leukemia. *Blood* | 2016 | [PMID:26837699](https://pubmed.ncbi.nlm.nih.gov/26837699/) · [doi](https://doi.org/10.1182/blood-2015-07-659144) |
| 7 | The API2-MALT1 fusion exploits TNFR pathway-associated RIP1 ubiquitination to promote oncogenic NF-κB signaling. *Oncogene* | 2014 | [PMID:23770847](https://pubmed.ncbi.nlm.nih.gov/23770847/) · [doi](https://doi.org/10.1038/onc.2013.195) |
| 8 | Protease activity of the API2-MALT1 fusion oncoprotein in MALT lymphoma development and treatment. *Future oncology (London, England)* | 2011 | [PMID:21568677](https://pubmed.ncbi.nlm.nih.gov/21568677/) · [doi](https://doi.org/10.2217/fon.11.35) |
| 9 | Response in patients with BIRC3-mutated relapsed/refractory chronic lymphocytic leukemia treated with fixed-duration venetoclax and rituximab. *Haematologica* | 2020 | [PMID:32611578](https://pubmed.ncbi.nlm.nih.gov/32611578/) · [doi](https://doi.org/10.3324/haematol.2020.253849) |
| 10 | BIRC3 is a novel driver of therapeutic resistance in Glioblastoma. *Scientific reports* | 2016 | [PMID:26888114](https://pubmed.ncbi.nlm.nih.gov/26888114/) · [doi](https://doi.org/10.1038/srep21710) |
| 11 | Prognostic Significance of the BIRC2-BIRC3 Gene Signature in Head and Neck Squamous Cell Carcinoma. *Cancer genomics & proteomics* | 2022 | [PMID:35985688](https://pubmed.ncbi.nlm.nih.gov/35985688/) · [doi](https://doi.org/10.21873/cgp.20344) |
| 12 | Reduced expression of BIRC2 and BIRC3 associated with longer survival in pediatric high-grade gliomas. *Scientific reports* | 2026 | [PMID:41617829](https://pubmed.ncbi.nlm.nih.gov/41617829/) · [doi](https://doi.org/10.1038/s41598-026-35887-7) |
| 13 | Frequencies of SF3B1, NOTCH1, MYD88, BIRC3 and IGHV mutations and TP53 disruptions in Chinese with chronic lymphocytic leukemia: disparities with Europeans. *Oncotarget* | 2015 | [PMID:25605254](https://pubmed.ncbi.nlm.nih.gov/25605254/) · [doi](https://doi.org/10.18632/oncotarget.3101) |
| 14 | BIRC-3 mutated monoclonal B lymphocytosis without evolution to chronic lymphocytic leukemia (CLL). *Leukemia & lymphoma* | 2024 | [PMID:38293748](https://pubmed.ncbi.nlm.nih.gov/38293748/) · [doi](https://doi.org/10.1080/10428194.2024.2308665) |
| 15 | Marginal zone lymphoma-derived interfollicular diffuse large B-cell lymphoma harboring 20q12 chromosomal deletion and missense mutation of BIRC3 gene: a case report. *Diagnostic pathology* | 2016 | [PMID:27993143](https://pubmed.ncbi.nlm.nih.gov/27993143/) · [doi](https://doi.org/10.1186/s13000-016-0588-x) |
| 16 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 17 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 18 | Pathogenic Germline Variants in 10,389 Adult Cancers. *Cell* | 2018 | [PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/) · [doi](https://doi.org/10.1016/j.cell.2018.03.039) |
| 19 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "BIRC3",
  "hgnc_id": "",
  "aliases": [
    "API2",
    "cIAP2",
    "MALT2",
    "AIP1",
    "HIAP1",
    "IAP-1",
    "MIHC",
    "RNF49",
    "HAIP1"
  ],
  "aliases_source": "NCBI Gene GeneID:330, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "BIRC3 is an established tumour suppressor in mature B-cell neoplasia: biallelic inactivation by 11q22 deletion plus truncating RING-domain mutation drives non-canonical NF-kB signalling and clonal progression in CLL and splenic marginal zone lymphoma, and the t(11;18) BIRC3-MALT1 fusion is the defining lesion of antibiotic-refractory gastric MALT lymphoma. BIRC3 mutation is also a resistance determinant for fludarabine-based chemoimmunotherapy, so the gene carries a treatment class as well. Nothing comparable exists in adult solid tumours or in paediatric cancer, where the published work is expression-level and no cohort reports BIRC3 as a recurrently mutated driver - yet eight of the nine panels here list it outside the haematological group.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [],
      "note": "Seven panels call BIRC3 TSG here and no cohort supporting that was found. The solid-tumour literature is about BIRC3 abundance, not mutation: BIRC3 expression rises after irradiation and temozolomide and mediates therapeutic resistance in glioblastoma, and a BIRC2-BIRC3 copy-number and expression signature is prognostic in head and neck squamous cell carcinoma. Both frame the gene as oncogenic rather than suppressive and neither is the event type these panels flag."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "chronic lymphocytic leukaemia",
        "splenic marginal zone lymphoma",
        "extranodal marginal zone (MALT) lymphoma"
      ],
      "note": "Inactivating RING-domain mutations and 11q22 deletions cause allele-dose-dependent non-canonical NF-kB activation and clonal advantage in CLL, the same RING domain is lost in the t(11;18) BIRC3-MALT1 fusion of MALT lymphoma, and BIRC3 is recurrently inactivated in splenic marginal zone lymphoma. The treatment class is of the resistance-determinant kind: BIRC3 disruption marks fludarabine-refractory CLL and independently predicts progression on first-line FCR, while del(11q) cases losing BIRC3 show enhanced venetoclax sensitivity. Independent prognostic value is disputed in two cohorts, but the driver biology is not."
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
      "note": "Four coding event types are reported and no paediatric mutation cohort reporting BIRC3 was found. The only paediatric cancer paper retrieved is an expression study in high-grade glioma in which higher BIRC3 correlates with shorter survival, which is both the wrong event type and the opposite direction for a TSG call. Confidence is low because the paediatric literature on this gene is very thin rather than because a negative was published."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent single-residue BIRC3 hotspot has been published in any cancer. The recurrent lesion in CLL and splenic marginal zone lymphoma is truncation of the C-terminal RING domain, which is a hotspot region rather than a hotspot codon, and a position-based hotspot caller is not the instrument for it. All nine panels set this flag."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The published BIRC3 mutation spectrum in CLL and marginal zone lymphoma is dominated by truncating RING-domain lesions, and no cohort found here reports recurrent or functionally characterised somatic BIRC3 missense variants. A single missense variant is described in a case report of marginal-zone-derived diffuse large B-cell lymphoma, which is anecdote rather than evidence. This flag is set by all nine panels."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:22308293",
        "PMID:21881048",
        "PMID:34244476",
        "PMID:31371416"
      ],
      "refuting": [
        "PMID:24584352",
        "PMID:26837699"
      ],
      "note": "Strongly supported in haematological disease: truncating RING-domain mutations inactivate BIRC3 in splenic marginal zone lymphoma and in fludarabine-refractory CLL, and CRISPR-engineered BIRC3 mutation confers clonal advantage and accelerates leukaemic progression in vivo. The entries in the refuting column dispute the prognostic claim, not the driver claim - two cohorts found no independent survival effect for BIRC3 lesions. Nothing supports this flag in adult solid tumours or in children."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:23770847",
        "PMID:21568677",
        "PMID:22308293"
      ],
      "refuting": [],
      "note": "The t(11;18)(q21;q21) that fuses BIRC3 to MALT1 is the best-characterised structural event at this locus and is the lesion that marks gastric MALT lymphomas failing Helicobacter pylori eradication. The twist a loss-of-function panel call hides is that the fusion product is a gain of function - API2-MALT1 recruits TRAF2 and ubiquitinates RIP1 to drive canonical NF-kB, and neither moiety alone does so. Support is haematological only; no structural BIRC3 event is established in adult solid or paediatric tumours."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "haematological"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:34244476",
        "PMID:22308293",
        "PMID:24584352"
      ],
      "refuting": [],
      "note": "BIRC3 is monoallelically deleted in up to 80% of del(11q) CLL, and the deletion alone activates non-canonical NF-kB in an allele-dose-dependent way, with biallelic loss enhancing the effect. Deletion also co-occurs with ATM loss, which is why its independent prognostic contribution is contested. The haematological flag is well earned; the adult solid flag is not supported by anything found."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting recurrent BIRC3 amplification as a driver event in any tumour type was found. A BIRC2-BIRC3 signature combining copy number with expression is prognostic in head and neck squamous cell carcinoma, but that study does not isolate amplification of BIRC3 as a driver. Amplifying a tumour suppressor is in any case the opposite of the mechanism the rest of the file documents."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cancer predisposition syndrome or pan-cancer germline burden attributable to BIRC3 was found. BIRC3 is not among the genes with pan-cancer germline signal in the 10,389-case analysis. This is an untested claim rather than a refuted one."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 10 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 4 supporting entries",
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
      "role": "ONCO/TSG",
      "detail": "Gene Type: ONCOGENE_AND_TSG",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:22308293",
      "type": "publication",
      "title": "Disruption of BIRC3 associates with fludarabine chemorefractoriness in TP53 wild-type chronic lymphocytic leukemia.",
      "journal": "Blood",
      "year": 2012,
      "pmid": "22308293",
      "doi": "10.1182/blood-2011-12-395673",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22308293/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21881048",
      "type": "publication",
      "title": "Alteration of BIRC3 and multiple other NF-κB pathway genes in splenic marginal zone lymphoma.",
      "journal": "Blood",
      "year": 2011,
      "pmid": "21881048",
      "doi": "10.1182/blood-2011-06-359166",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21881048/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34244476",
      "type": "publication",
      "title": "Biological significance of monoallelic and biallelic BIRC3 loss in del(11q) chronic lymphocytic leukemia progression.",
      "journal": "Blood cancer journal",
      "year": 2021,
      "pmid": "34244476",
      "doi": "10.1038/s41408-021-00520-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34244476/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31371416",
      "type": "publication",
      "title": "Biological and clinical implications of BIRC3 mutations in chronic lymphocytic leukemia.",
      "journal": "Haematologica",
      "year": 2020,
      "pmid": "31371416",
      "doi": "10.3324/haematol.2019.219550",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31371416/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24584352",
      "type": "publication",
      "title": "ATM mutation rather than BIRC3 deletion and/or mutation predicts reduced survival in 11q-deleted chronic lymphocytic leukemia: data from the UK LRF CLL4 trial.",
      "journal": "Haematologica",
      "year": 2014,
      "pmid": "24584352",
      "doi": "10.3324/haematol.2013.098574",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24584352/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26837699",
      "type": "publication",
      "title": "Clinical impact of clonal and subclonal TP53, SF3B1, BIRC3, NOTCH1, and ATM mutations in chronic lymphocytic leukemia.",
      "journal": "Blood",
      "year": 2016,
      "pmid": "26837699",
      "doi": "10.1182/blood-2015-07-659144",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26837699/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23770847",
      "type": "publication",
      "title": "The API2-MALT1 fusion exploits TNFR pathway-associated RIP1 ubiquitination to promote oncogenic NF-κB signaling.",
      "journal": "Oncogene",
      "year": 2014,
      "pmid": "23770847",
      "doi": "10.1038/onc.2013.195",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23770847/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21568677",
      "type": "publication",
      "title": "Protease activity of the API2-MALT1 fusion oncoprotein in MALT lymphoma development and treatment.",
      "journal": "Future oncology (London, England)",
      "year": 2011,
      "pmid": "21568677",
      "doi": "10.2217/fon.11.35",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21568677/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32611578",
      "type": "publication",
      "title": "Response in patients with BIRC3-mutated relapsed/refractory chronic lymphocytic leukemia treated with fixed-duration venetoclax and rituximab.",
      "journal": "Haematologica",
      "year": 2020,
      "pmid": "32611578",
      "doi": "10.3324/haematol.2020.253849",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32611578/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26888114",
      "type": "publication",
      "title": "BIRC3 is a novel driver of therapeutic resistance in Glioblastoma.",
      "journal": "Scientific reports",
      "year": 2016,
      "pmid": "26888114",
      "doi": "10.1038/srep21710",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26888114/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35985688",
      "type": "publication",
      "title": "Prognostic Significance of the BIRC2-BIRC3 Gene Signature in Head and Neck Squamous Cell Carcinoma.",
      "journal": "Cancer genomics & proteomics",
      "year": 2022,
      "pmid": "35985688",
      "doi": "10.21873/cgp.20344",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35985688/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41617829",
      "type": "publication",
      "title": "Reduced expression of BIRC2 and BIRC3 associated with longer survival in pediatric high-grade gliomas.",
      "journal": "Scientific reports",
      "year": 2026,
      "pmid": "41617829",
      "doi": "10.1038/s41598-026-35887-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41617829/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25605254",
      "type": "publication",
      "title": "Frequencies of SF3B1, NOTCH1, MYD88, BIRC3 and IGHV mutations and TP53 disruptions in Chinese with chronic lymphocytic leukemia: disparities with Europeans.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "25605254",
      "doi": "10.18632/oncotarget.3101",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25605254/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38293748",
      "type": "publication",
      "title": "BIRC-3 mutated monoclonal B lymphocytosis without evolution to chronic lymphocytic leukemia (CLL).",
      "journal": "Leukemia & lymphoma",
      "year": 2024,
      "pmid": "38293748",
      "doi": "10.1080/10428194.2024.2308665",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38293748/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27993143",
      "type": "publication",
      "title": "Marginal zone lymphoma-derived interfollicular diffuse large B-cell lymphoma harboring 20q12 chromosomal deletion and missense mutation of BIRC3 gene: a case report.",
      "journal": "Diagnostic pathology",
      "year": 2016,
      "pmid": "27993143",
      "doi": "10.1186/s13000-016-0588-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27993143/",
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
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29625052",
      "type": "publication",
      "title": "Pathogenic Germline Variants in 10,389 Adult Cancers.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625052",
      "doi": "10.1016/j.cell.2018.03.039",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625052/",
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
