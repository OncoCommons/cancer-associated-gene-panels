# KANSL1 — evidence as a cancer driver

KANSL1 encodes a subunit of the NSL complex that regulates the histone acetyltransferase KAT8. Four Hartwig adult solid panels, including the current 5.34, list it as a tumour suppressor with five flags: hotspot, missense, truncating, disruption and deletion. No cohort reporting recurrent somatic KANSL1 point mutation or deletion as a driver in a solid tumour was found. What the literature does contain is a real somatic disruption role — KANSL1 is the recurrent 3' partner of a KAT6B::KANSL1 fusion that defines a distinct uterine sarcoma — and a large body of germline work that is a direct hazard for this gene on a panel. KANSL1 sits inside the 17q21.31 inversion polymorphism, a 1.1–1.5 Mb region with eight structural haplotypes, where recurrent **partial duplications of KANSL1 itself** have risen to high frequency in Europeans, and where a KANSL1-ARL17A fusion transcript is a familially inherited feature of 28.9% of the European-ancestry population. A panel that flags KANSL1 copy number and structural events in a European cohort is flagging a locus whose commonest variation is germline and ancestry-structured. The TSG class is not supported, and the five flags are not individually supported either.

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 4

## Panel claims

`gene_context.py` finds KANSL1 in one group only, with all four panels making the identical claim.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 5.34 | TSG | hotspot, missense, truncating (`reportNonsense` + `reportSplice`), disruption, deletion |

The panels do not disagree with each other, so there is no internal discrepancy to resolve. The disagreement is with the literature. Note that KANSL1 is present in 5.34, the newest Hartwig_AS panel here, but absent from 3.0.0 — the gene went out and came back.

## Gene class by cancer type

### Adult solid tumours — the panels say TSG; the evidence supports neither TSG nor a point-mutation role

No publication was found in which loss of KANSL1 function drives a solid tumour. The claim has to be assembled from three separate literatures, and none of them produces a tumour suppressor.

*Somatic, and real: KANSL1 as a fusion partner.* A KAT6B::KANSL1 fusion was first described in a benign retroperitoneal leiomyoma with t(10;17)(q22;q21), joining exons 1–3 of KAT6B to exons 11–15 of KANSL1 ([PMID:25621995](https://pubmed.ncbi.nlm.nih.gov/25621995/)). A comprehensive clinical, histopathological, immunohistochemical and molecular study of 16 tumours from 12 patients then established these as a distinct clinicopathological and molecular sarcoma entity: uterine, peri-menopausal, with hybrid endometrial stromal and smooth muscle features, a 33.3% relapse rate, and clinical aggressiveness despite a reassuring morphology. The fusion always occurred between exon 3 of KAT6B and exon 11 of KANSL1, no pathogenic variant was found on cDNA, and the authors state the fusion is the molecular driver alteration ([PMID:37307879](https://pubmed.ncbi.nlm.nih.gov/37307879/)). The entity has since been confirmed as clinically significant ([PMID:41309347](https://pubmed.ncbi.nlm.nih.gov/41309347/)). A separate t(X;17)(q28;q21) in acute monocytic leukaemia places the KANSL1 5'UTR upstream of MTCP1 and CMC4, driving their overexpression, with MTCP1 overexpression increasing proliferation and partially blocking differentiation ([PMID:32167630](https://pubmed.ncbi.nlm.nih.gov/32167630/)).

In every one of these, KANSL1 contributes a breakpoint and, in the leukaemic case, a promoter. None of them involves loss of KANSL1 function. If anything, the correct class for the somatic evidence is "fusion partner", which is not one of this repository's four classes; `onco` is the closer of the available options and is what is recorded here, with low confidence.

*Copy number, pointing the wrong way.* The only copy-number claim found runs opposite to the panel's deletion flag. In epithelial ovarian cancer, KANSL1 is described as amplified or rearranged, associated with lymphocyte profile, and a biomarker for response to HDAC inhibition ([PMID:33229045](https://pubmed.ncbi.nlm.nih.gov/33229045/)). That is a hypothesis-generating correlative study, not a driver demonstration, but it is the only direction the data run.

*Germline, and the reason for caution.* Haploinsufficiency of KANSL1 is sufficient to cause the 17q21.31 microdeletion syndrome (Koolen-de Vries syndrome): de novo loss-of-function mutations in KANSL1 produce the full del(17q21.31) phenotype in individuals without the deletion ([PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/), [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/)), and Kansl1^+/−^ mice reproduce neuronal and cardiac defects ([PMID:35177641](https://pubmed.ncbi.nlm.nih.gov/35177641/)). KANSL1 haploinsufficiency is an established cause of intellectual disability with hypotonia and distinctive facial features. It is not an established cause of cancer predisposition, and no increased tumour incidence is reported in these cohorts.

### Haematological — not reviewed

No panel in this repository lists KANSL1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that KANSL1 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists KANSL1 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that KANSL1 has no paediatric role.

## The 17q21.31 problem, tested explicitly

This was the specific question for KANSL1, and it is not a theoretical concern.

The 17q21.31 inversion polymorphism exists as direct (H1) or inverted (H2) haplotypes. Characterising 2,700 individuals identified **eight structural haplotypes** arising from complex rearrangements and varying in size from 1.08 to 1.49 Mb, with evidence for a 30-kb H1-H2 double recombination event. Critically for this gene specifically: *recurrent partial duplications of the KANSL1 gene have occurred on both the H1 and H2 haplotypes and have risen to high frequency in European populations* ([PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/)). The region's architecture explains why: the inversion breakpoints correspond to core duplications of the LRRC37 gene family, and the H2 configuration has evolved more extensive sequence homology, which is why it is prone to microdeletion ([PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/)). Crossover between the arrangements is largely suppressed, with gene conversion the dominant mode of genetic exchange ([PMID:21802048](https://pubmed.ncbi.nlm.nih.gov/21802048/)).

So the commonest source of KANSL1 copy-number variation in a European patient is a germline segmental duplication of part of the gene, on a 1.1–1.5 Mb structurally polymorphic haplotype flanked by high-identity repeats.

The transcript-level consequence is documented and has already been misread once. KANSARL (KANSL1-ARL17A) fusion transcripts were reported in 30–52% of tumours from North American cancer patients but rarely in tumours from individuals in Asia or Africa; analysis of CEPH/Utah Pedigree 1463 showed KANSARL is a **familially inherited** fusion gene, and 1000 Genomes RNA-seq indicated it is present in 28.9% of the population of European ancestry origin ([PMID:28881586](https://pubmed.ncbi.nlm.nih.gov/28881586/)). The paper's own title calls this "the first cancer predisposition fusion gene"; on its own data it is a germline, ancestry-structured transcript found in nearly three in ten healthy Europeans and detected in tumour RNA because it is in the patient, not because it is in the tumour. That framing has propagated: a CML case report attributes a late relapse in part to KANSARL as "a cancer predisposition fusion gene" ([PMID:38321229](https://pubmed.ncbi.nlm.nih.gov/38321229/)), and a 2026 functional study reports chKANSARL and its circular variant as oncogenic drivers of lung cancer progression in overexpression and knockdown experiments ([PMID:41570994](https://pubmed.ncbi.nlm.nih.gov/41570994/)). The functional work may well be correct about what the transcript does when overexpressed; it does not change the fact that its presence in a given patient's sequencing data is predicted by ancestry, and that a somatic caller has no basis for calling it an acquired event.

## Events

### disruption — supporting (high)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- KAT6B::KANSL1 fusion defines a distinct uterine sarcoma entity with hybrid endometrial stromal and smooth muscle features, 16 tumours from 12 patients, 33.3% relapse rate, fusion always between KAT6B exon 3 and KANSL1 exon 11, named by the authors as the molecular driver alteration — [PMID:37307879](https://pubmed.ncbi.nlm.nih.gov/37307879/)
- First description of KAT6B-KANSL1 by RNA-seq in a retroperitoneal leiomyoma with t(10;17)(q22;q21) — [PMID:25621995](https://pubmed.ncbi.nlm.nih.gov/25621995/)
- Confirmation of the uterine mesenchymal tumour with KAT6B::KANSL1 fusion as a clinically significant diagnostic entity — [PMID:41309347](https://pubmed.ncbi.nlm.nih.gov/41309347/)
- KANSL1-MTCP1 and KANSL1-CMC4 from t(X;17)(q28;q21) in acute monocytic leukaemia, with the KANSL1 5'UTR driving MTCP1 overexpression — [PMID:32167630](https://pubmed.ncbi.nlm.nih.gov/32167630/)

**Refuting**

- The region's commonest structural variation is germline: eight structural haplotypes of 1.08–1.49 Mb, with recurrent partial duplications of KANSL1 on both H1 and H2 at high frequency in Europeans — [PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/)
- KANSARL (KANSL1-ARL17A) is a familially inherited fusion present in 28.9% of people of European ancestry, detected in 30–52% of North American patients' tumours — [PMID:28881586](https://pubmed.ncbi.nlm.nih.gov/28881586/)

This is the only flag on this gene with real somatic support, and it is also the flag most exposed to the artefact. Both facts are true at once, which is why the direction is `supporting` rather than `mixed` — the uterine sarcoma fusion is a genuine, replicated, clinically actionable somatic event — but the confidence note has to carry the caveat. A KANSL1 structural call is only interpretable once the partner is known: KAT6B is a driver, ARL17A is a haplotype.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Recurrent germline partial duplications of KANSL1 on both 17q21.31 haplotypes at high frequency in Europeans, within a region of eight structural haplotypes — [PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/)
- The H2 architecture has evolved extensive sequence homology, which is why the region undergoes microdeletion; the inversion breakpoints coincide with LRRC37 core duplications — [PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/)

No cohort reporting recurrent somatic KANSL1 deletion as a driver in cancer was found. The only copy-number observation in a tumour series runs the other way — amplification or rearrangement in epithelial ovarian cancer ([PMID:33229045](https://pubmed.ncbi.nlm.nih.gov/33229045/)). Meanwhile the locus is a known source of germline copy-number variation in exactly the direction the flag fires, on exactly the gene the flag names. Germline KANSL1 deletion does have a well-established consequence — it causes Koolen-de Vries syndrome ([PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/), [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/)) — which is a developmental disorder diagnosed in childhood, not a tumour driver.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- None found in cancer.

**Refuting**

- De novo loss-of-function mutations in KANSL1 cause the full 17q21.31 microdeletion syndrome phenotype; the syndrome is monogenic and caused by KANSL1 haploinsufficiency — [PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/)
- Haploinsufficiency of KANSL1 is sufficient to cause the 17q21.31 microdeletion syndrome: intellectual disability, hypotonia, distinctive facial features — [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/)
- Kansl1^+/−^ mice show impaired autophagic clearance and defective neuronal and cardiac function, modelling Koolen-de Vries syndrome — [PMID:35177641](https://pubmed.ncbi.nlm.nih.gov/35177641/)

This is the flag combination that most needs attention. `reportNonsense` and `reportSplice` under `likelihoodType=TSG` assert that a KANSL1 truncating variant means loss of a tumour suppressor. The published meaning of a KANSL1 truncating variant is Koolen-de Vries syndrome, a de novo germline developmental disorder. Two independent 2012 papers established that; a mouse model reproduces it. No cancer cohort was found in which somatic KANSL1 truncation drives a tumour. The practical consequence is that a truncating KANSL1 variant surfaced by an adult solid panel is more likely to be a germline neurodevelopmental allele, or a mapping error in a segmentally duplicated region, than a somatic driver — and the former would be an unexpected and consequential incidental finding.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No recurrent somatic KANSL1 hotspot residue has been published in cancer. `KANSL1[Title]` with mutation, mutations, driver, deletion or haploinsufficiency returns nine papers, all germline-disease or mechanism work. Note that in the uterine sarcoma series, whole RNA sequencing and cDNA mutational profiling found *no* pathogenic variant on cDNA in any of the 16 tumours ([PMID:37307879](https://pubmed.ncbi.nlm.nih.gov/37307879/)) — a cohort that looked at KANSL1 sequence in KANSL1-rearranged tumours and found no point mutations.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting / Refuting**

- None found either way in cancer.

As for hotspot. There is a further mapping hazard specific to this flag: KANSL1 lies in a region with recurrent partial duplications of the gene itself and flanking high-identity LRRC37 repeats ([PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/), [PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/)), which is a textbook setting for paralogous-sequence misalignment to generate apparent heterozygous substitutions. The sensible test before trusting a KANSL1 missense call is whether the reads supporting it map uniquely.

## Evidence against

Searched deliberately, and this is a gene where the refuting column is the substantial half of the file. Three lines of argument were pursued and all three produced material.

First, the structural-variation literature for 17q21.31 was read as a direct test of the mapping and copy-number artefact hypothesis, and it names KANSL1 explicitly rather than just the region ([PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/), [PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/), [PMID:21802048](https://pubmed.ncbi.nlm.nih.gov/21802048/)). Second, the KANSARL claim was traced to its source and the source's own numbers refute the predisposition framing ([PMID:28881586](https://pubmed.ncbi.nlm.nih.gov/28881586/)). Third, the germline developmental literature establishes what KANSL1 loss of function actually does in humans ([PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/), [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/), [PMID:35177641](https://pubmed.ncbi.nlm.nih.gov/35177641/)).

What was *not* found is any paper explicitly testing and rejecting KANSL1 as a somatic driver — nobody appears to have written the reappraisal. The Lawrence 2013 argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is the right general frame for a gene whose only support would be recurrence in one cohort, and here it cannot even be applied, because no recurrence claim for somatic KANSL1 point mutation or deletion was found to test. `KANSL1[Title] AND (cancer OR tumour OR tumor OR carcinoma OR leukemia)` returns six papers in total; all six are cited in this file.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session. Citation metadata from PubMed.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | The KAT6B::KANSL1 Fusion Defines a New Uterine Sarcoma With Hybrid Endometrial Stromal Tumor and Smooth Muscle Tumor Features. *Modern pathology* | 2023 | [PMID:37307879](https://pubmed.ncbi.nlm.nih.gov/37307879/) · [doi](https://doi.org/10.1016/j.modpat.2023.100243) |
| 2 | Novel KAT6B-KANSL1 fusion gene identified by RNA sequencing in retroperitoneal leiomyoma with t(10;17)(q22;q21). *PloS one* | 2015 | [PMID:25621995](https://pubmed.ncbi.nlm.nih.gov/25621995/) · [doi](https://doi.org/10.1371/journal.pone.0117010) |
| 3 | Uterine mesenchymal tumour with KAT6B::KANSL1 fusion: a new clinically significant diagnostic entity. *Pathology* | 2026 | [PMID:41309347](https://pubmed.ncbi.nlm.nih.gov/41309347/) · [doi](https://doi.org/10.1016/j.pathol.2025.08.013) |
| 4 | Identification of a t(X;17)(q28;q21) generating a KANSL1-MTCP1 gene fusion leading to dysregulated expression of MTCP1 in acute myeloid leukemia. *Genes, chromosomes & cancer* | 2020 | [PMID:32167630](https://pubmed.ncbi.nlm.nih.gov/32167630/) · [doi](https://doi.org/10.1002/gcc.22840) |
| 5 | Structural diversity and African origin of the 17q21.31 inversion polymorphism. *Nature genetics* | 2012 | [PMID:22751100](https://pubmed.ncbi.nlm.nih.gov/22751100/) · [doi](https://doi.org/10.1038/ng.2335) |
| 6 | Evolutionary toggling of the MAPT 17q21.31 inversion region. *Nature genetics* | 2008 | [PMID:19165922](https://pubmed.ncbi.nlm.nih.gov/19165922/) · [doi](https://doi.org/10.1038/ng.193) |
| 7 | Genetic flux between h1 and h2 haplotypes of the 17q21.31 inversion in European population. *Genomics, proteomics & bioinformatics* | 2011 | [PMID:21802048](https://pubmed.ncbi.nlm.nih.gov/21802048/) · [doi](https://doi.org/10.1016/S1672-0229(11)60014-4) |
| 8 | Identification of KANSARL as the first cancer predisposition fusion gene specific to the population of European ancestry origin. *Oncotarget* | 2017 | [PMID:28881586](https://pubmed.ncbi.nlm.nih.gov/28881586/) · [doi](https://doi.org/10.18632/oncotarget.16385) |
| 9 | Late relapse of chronic myeloid leukemia after allogeneic bone marrow transplantation points to KANSARL (KANSL1::ARL17A) alteration: a case report with insights on the molecular landscape. *Annals of hematology* | 2024 | [PMID:38321229](https://pubmed.ncbi.nlm.nih.gov/38321229/) · [doi](https://doi.org/10.1007/s00277-024-05649-4) |
| 10 | The KANSL1-ARL17A fusion gene generates oncogenic chKANSARL and F-circKA RNAs that synergistically drive lung cancer progression via a novel F-circKA/miR-6860/chKANSARL axis. *The Journal of biological chemistry* | 2026 | [PMID:41570994](https://pubmed.ncbi.nlm.nih.gov/41570994/) · [doi](https://doi.org/10.1016/j.jbc.2026.111170) |
| 11 | Analysis in epithelial ovarian cancer identifies KANSL1 as a biomarker and target gene for immune response and HDAC inhibition. *Gynecologic oncology* | 2021 | [PMID:33229045](https://pubmed.ncbi.nlm.nih.gov/33229045/) · [doi](https://doi.org/10.1016/j.ygyno.2020.11.008) |
| 12 | Mutations in KANSL1 cause the 17q21.31 microdeletion syndrome phenotype. *Nature genetics* | 2012 | [PMID:22544367](https://pubmed.ncbi.nlm.nih.gov/22544367/) · [doi](https://doi.org/10.1038/ng.2257) |
| 13 | Mutations in the chromatin modifier gene KANSL1 cause the 17q21.31 microdeletion syndrome. *Nature genetics* | 2012 | [PMID:22544363](https://pubmed.ncbi.nlm.nih.gov/22544363/) · [doi](https://doi.org/10.1038/ng.2262) |
| 14 | Kansl1 haploinsufficiency impairs autophagosome-lysosome fusion and links autophagic dysfunction with Koolen-de Vries syndrome in mice. *Nature communications* | 2022 | [PMID:35177641](https://pubmed.ncbi.nlm.nih.gov/35177641/) · [doi](https://doi.org/10.1038/s41467-022-28613-0) |
| 15 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "KANSL1",
  "hgnc_id": "",
  "aliases": [
    "KIAA1267",
    "NSL1",
    "CENP-36",
    "MST1"
  ],
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "KANSL1 has one replicated somatic driver role \u2014 as the 3' partner of the KAT6B::KANSL1 fusion that defines a distinct uterine sarcoma \u2014 and no published evidence that somatic point mutation or deletion of KANSL1 drives a solid tumour, so the Hartwig panels' TSG class with hotspot, missense, truncating and deletion flags is unsupported. The 17q21.31 artefact concern is confirmed and specific to this gene: recurrent partial duplications of KANSL1 itself are common germline variation in Europeans, and the KANSL1-ARL17A fusion is an inherited transcript present in 28.9% of people of European ancestry.",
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
        "uterine mesenchymal tumour with KAT6B::KANSL1 fusion",
        "endometrial stromal sarcoma (related)"
      ],
      "note": "The panels call KANSL1 a TSG and nothing found supports that. The only replicated somatic driver event is a fusion in which KANSL1 supplies the 3' partner to KAT6B, defining a distinct, clinically aggressive uterine sarcoma; the one tumour copy-number observation found runs toward amplification or rearrangement rather than deletion. The accurate class would be 'fusion partner', which this vocabulary does not offer, so onco is recorded as the closer option with low confidence. Germline KANSL1 haploinsufficiency causes Koolen-de Vries syndrome, a developmental disorder, not a cancer predisposition."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists KANSL1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that KANSL1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists KANSL1 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that KANSL1 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:37307879",
        "PMID:25621995",
        "PMID:41309347",
        "PMID:32167630"
      ],
      "refuting": [
        "PMID:22751100",
        "PMID:28881586"
      ],
      "note": "The only flag on this gene with real somatic support, and simultaneously the one most exposed to the 17q21.31 artefact. KAT6B::KANSL1, always joining KAT6B exon 3 to KANSL1 exon 11, defines a distinct uterine sarcoma entity across 16 tumours from 12 patients with a 33.3% relapse rate, and a separate t(X;17) places the KANSL1 5'UTR upstream of MTCP1 in acute monocytic leukaemia; against that, the region's commonest structural variation is germline, and KANSL1-ARL17A fusion transcripts are an inherited feature of 28.9% of people of European ancestry. A KANSL1 structural call is only interpretable once the partner is known: KAT6B is a driver, ARL17A is a haplotype."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:22751100",
        "PMID:19165922"
      ],
      "note": "No cohort reporting recurrent somatic KANSL1 deletion as a driver was found, and the only tumour copy-number observation in the literature is amplification or rearrangement in epithelial ovarian cancer, the opposite direction. Meanwhile recurrent partial duplications of KANSL1 are common germline variation on both 17q21.31 haplotypes in Europeans, the region holds eight structural haplotypes spanning 1.08-1.49 Mb, and its H2 architecture has evolved extensive sequence homology that predisposes it to microdeletion. The flag fires on the kind of event this locus produces for non-somatic reasons."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:22544367",
        "PMID:22544363",
        "PMID:35177641"
      ],
      "note": "The flag combination that most needs attention: reportNonsense and reportSplice under likelihoodType=TSG assert that a KANSL1 truncating variant means loss of a tumour suppressor. The published meaning of a KANSL1 truncating variant is Koolen-de Vries syndrome \u2014 two independent 2012 papers showed de novo loss-of-function mutations in KANSL1 reproduce the full 17q21.31 microdeletion phenotype, making it a monogenic disorder of KANSL1 haploinsufficiency, and a Kansl1 heterozygous mouse models it. No cancer cohort was found in which somatic KANSL1 truncation drives a tumour, so a truncating KANSL1 variant surfaced by this panel is more likely germline neurodevelopmental, or a mapping error in a segmentally duplicated region, than a somatic driver."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic KANSL1 hotspot residue has been published in cancer. Notably, the uterine sarcoma series performed whole RNA sequencing and cDNA mutational profiling on 16 KANSL1-rearranged tumours and found no pathogenic variant on cDNA \u2014 a cohort that looked directly at KANSL1 sequence in the one tumour type where KANSL1 is a driver, and found no point mutations."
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
      "note": "No somatic cancer evidence either way. There is an additional technical hazard specific to this flag: KANSL1 lies in a region carrying recurrent partial duplications of the gene itself and flanked by high-identity LRRC37 core duplications, which is a textbook setting for paralogous-sequence misalignment to generate apparent heterozygous substitutions. A KANSL1 missense call should be checked for unique read mapping before it is believed."
    }
  ],
  "panel_claims": {
    "gene": "KANSL1",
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
        "panel": "hartwig-wgts-panel-5.34",
        "name": "Hartwig_AS",
        "version": "5.34",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-5.34.DriverGenePanel.tsv",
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
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
        ]
      }
    ]
  },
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
