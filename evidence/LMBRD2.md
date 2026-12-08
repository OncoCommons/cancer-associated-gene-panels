# LMBRD2 — evidence as a cancer driver

LMBRD2 encodes an evolutionarily ancient, ubiquitously expressed multi-pass transmembrane protein of the LMBR1 family. Four Hartwig adult solid panels list it as an oncogene with a single flag, `reportAmplification`. This review re-runs an earlier one under every symbol the gene carries — **DENBA, MLHNS, DKFZp434H2226**, the spelled-out *LMBR1 domain containing 2*, and the bare symbol without `[Title]` — because the first pass searched too narrowly. The widened search returned **no new cancer paper at all**: the two NCBI aliases are disease acronyms that collide with unrelated text from 2002, 2003 and later, and the HGNC clone-name alias returns nothing. What the re-review did change is the strength of the bystander explanation. LMBRD2 and SKP2 are now confirmed on the human reference to be immediate neighbours separated by 224 bp, and two further studies name SKP2 as the target of 5p amplification in glioblastoma and myxofibrosarcoma. The verdict stays `insufficient` — nobody has published positive evidence that LMBRD2 is a passenger either — but the panel call now has a well-documented alternative explanation sitting 224 bases away.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04 · **Panels listing it:** 4

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 5.34 / 2.0.0 / 2.2.0 / 2.3.0 | ONCO | amplification |

A single flag and a single class, identical across four releases. LMBRD2 is absent from TSO500_AS 2.3.0, from the ITCC paediatric panel and from the IntOGen haematological panel. Ordering the Hartwig releases by `panelCreated` — 5.34 (2024-08-26), 2.0.0 (2025-04-10), 2.2.0 (2025-08-02), 2.3.0 (2025-12-11), 3.0.0 (2026-09-01) — **LMBRD2 is absent from 3.0.0**, the most recent release. It has already been dropped, and nothing in this review argues for putting it back.

The minimal flag set is worth noticing in its own right. `reportAmplification` alone, with no point-mutation or structural flags, is the signature of a gene that entered a driver list through a copy-number analysis rather than through a mutation-significance analysis. That narrows the question considerably: the only claim to test is whether focal LMBRD2 amplification has a published consequence.

## Aliases searched

Recorded here because the verdict is negative, and a negative verdict is only worth as much as the breadth of the query behind it.

| Symbol | Source | What it returned |
| --- | --- | --- |
| `LMBRD2` | HGNC:25287, approved | 5 PubMed records in all; none is about cancer. |
| `DENBA` | NCBI Gene "Also known as" (GeneID 92255) | 2 records: a recurrent-glioblastoma vaccine trial and a gingival microcirculation study. Neither mentions the gene — `DENBA` is the acronym of the neurodevelopmental syndrome and matched unrelated text. |
| `MLHNS` | NCBI Gene "Also known as" | 2 records, published 2002 and 2003 — before LMBRD2 had any disease association at all, so the match is coincidental string overlap, not the gene. |
| `DKFZp434H2226` | HGNC alias (cDNA clone name) | 0 records. |
| `LMBR1 domain` | gene name, spelled out | 5 records, every one about the paralogues LMBR1 and LMBRD1 or a *Dictyostelium* homologue. Paralogue papers are not evidence about this gene. |
| `LMBRD2` bare, no `[Title]` | unrestricted, maps through MeSH | The same 5 records. |
| `C5orf36` | searched in the **previous** review | 2 records, about postaxial polydactyly and bile-duct methylation. **C5orf36 is not an LMBRD2 alias.** NCBI and HGNC both assign it to KIAA0825 (GeneID 285600, 5q15, alias PAPA10). The earlier review's one "alias" search was searching a different gene on a different arm of chromosome 5. |

Total new cancer-relevant yield from the alias pass: zero papers. For this gene the narrow query was not the reason the evidence looked thin; the evidence is thin.

## Gene class by cancer type

### Adult solid tumours — ONCO is recorded at low confidence and should be read as "unevidenced", not "supported"

There is no cancer literature for this gene under any symbol. The `onco` class below is recorded only because the schema requires a class and because the panel's own flag implies gain of function; nothing found supports it, and nothing found refutes it either.

What LMBRD2 is actually known for is a germline developmental phenotype. Ten unrelated individuals with developmental delay, intellectual disability, thin corpus callosum, microcephaly and seizures were found to carry rare de novo LMBRD2 missense variants, including two recurrent ones, c.1448G>A (p.Arg483His) in three cases and c.367T>C (p.Trp123Arg) in two; all were absent from population allele frequency databases. The paper states plainly that LMBRD2 had no known disease association before it, although two paralogues are involved in developmental and metabolic disorders ([PMID:32820033](https://pubmed.ncbi.nlm.nih.gov/32820033/)). This is a neurodevelopmental gene, not a cancer predisposition gene, and no malignancy is reported in that cohort.

The only molecular function attached to LMBRD2 comes from a proteomic method paper: peroxidase-catalysed proximity labelling of GPCR signalling identified LMBRD2 as a potential regulator of β2-adrenoceptor signalling ([PMID:28388415](https://pubmed.ncbi.nlm.nih.gov/28388415/)). A supporting observation comes from an unrelated field — an lncRNA study in systemic lupus erythematosus proposed that NONHSAT101022.2 enhances β2-adrenoceptor signal transduction by cis-regulating LMBRD2 ([PMID:34150746](https://pubmed.ncbi.nlm.nih.gov/34150746/)). Neither connects the gene to proliferation, survival or any cancer hallmark.

### Haematological — not reviewed

No panel in this repository lists LMBRD2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LMBRD2 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists LMBRD2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that LMBRD2 has no paediatric role.

## Events

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting / Refuting**

- None found either way, under any symbol. No publication reporting LMBRD2 amplification in a human tumour, or any functional consequence of increased LMBRD2 dosage in a cancer cell, exists.

That is the whole of the direct evidence, and `untested` is the honest direction. What the re-review adds is a much better-documented account of how the call could have arisen without LMBRD2 being the gene under selection.

**The adjacency is now confirmed on the human reference, not inferred from cattle.** On GRCh38 (NCBI Gene, read 2026-12-04), LMBRD2 occupies chr5:36,098,406–36,151,886 and SKP2 occupies chr5:36,152,110–36,193,529. They are immediate neighbours, **224 bp apart**, with no gene between them except the microRNA MIR580 inside the LMBRD2 locus. The previous review raised this adjacency from a bovine leukaemia virus integration-site paper that located a provirus in the intergenic space "between skp2 and lmbrd2 genes" and named SKP2, not LMBRD2, among the flanking genes with established oncogenic properties ([PMID:35584733](https://pubmed.ncbi.nlm.nih.gov/35584733/)), and flagged it as something a maintainer should confirm in human coordinates. It is confirmed; the bovine paper is retained only for the historical record and asserts nothing about human cancer.

**SKP2 is repeatedly named as the target of 5p amplification.** Amplification of 5p was seen in 11 of 13 HPV-positive cervical carcinoma cell lines, with increased Skp2 and reduced p27 tracking progression to an invasive phenotype, and the 5p gain arising as an isochromosome rather than a tight focal amplicon ([PMID:12717429](https://pubmed.ncbi.nlm.nih.gov/12717429/)). Array CGH across 22 glioma cell lines detected 5p gain/amplification and identified SKP2 explicitly as "a possible target of amplification within 5p", with Skp2 overexpression in 11 of 35 primary glioblastomas and shorter overall survival ([PMID:16232199](https://pubmed.ncbi.nlm.nih.gov/16232199/)). In myxofibrosarcoma, 5p gains resolved into three amplicons containing TRIO, SKP2 and AMACR; SKP2 amplification was present in 38% of 82 tumours, predicted worse outcome independently, and SKP2 knockdown suppressed proliferation, anchorage-independent growth, migration and invasion ([PMID:22322669](https://pubmed.ncbi.nlm.nih.gov/22322669/)). In oesophageal squamous cell carcinoma, SKP2 amplification and overexpression correlated with stage and nodal metastasis, and SKP2 knockdown reduced tumour growth and lung metastasis ([PMID:19147533](https://pubmed.ncbi.nlm.nih.gov/19147533/)).

So the interval containing LMBRD2 is one where recurrent copy-number gain is documented across at least four tumour types, is often broad rather than focal, and has a named, functionally validated target 224 bp away. An amplification-significance method run over a cohort with frequent 5p gain will score every gene in the gained interval. This is marked `untested` rather than `refuting` because it is a mechanism for how the call could arise, not a published demonstration that it did — no paper has analysed LMBRD2 amplification and declared it a passenger. Confidence is `moderate` for the direction itself: the absence of LMBRD2 amplification literature is now established across every symbol the gene has.

## Evidence against

Searched deliberately, and the search is short enough to report in full. `LMBRD2` as a free-text PubMed query returns five papers: the neurodevelopmental cohort ([PMID:32820033](https://pubmed.ncbi.nlm.nih.gov/32820033/)), the GPCR proximity-labelling method paper ([PMID:28388415](https://pubmed.ncbi.nlm.nih.gov/28388415/)), the lupus lncRNA study ([PMID:34150746](https://pubmed.ncbi.nlm.nih.gov/34150746/)), the bovine leukaemia virus integration study ([PMID:35584733](https://pubmed.ncbi.nlm.nih.gov/35584733/)) and a long-read sequencing benchmark in autism. The alias pass added `DENBA`, `MLHNS` and `DKFZp434H2226` (four unrelated records between them, zero gene content) and the spelled-out family name (paralogues only). `(LMBRD2 OR DENBA OR MLHNS) AND (passenger OR artefact OR "false positive" OR reappraisal OR proliferation OR knockdown OR CRISPR)` returns nothing. There is no cohort paper, no cell-line experiment, no mouse model and no clinical correlate for LMBRD2 in cancer under any name.

No publication arguing explicitly that LMBRD2 is a passenger was found either, which is why the direction above is `untested` rather than `refuting` and why the verdict is `insufficient` rather than `refuted`. The general framework for why a gene can reach a driver list without selection applies here in its copy-number form rather than its mutation-rate form ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)): a recurrent regional event scores every gene it covers, and distinguishing the target from its neighbours needs focality, not recurrence — which, at 224 bp, is not available here.

## Sources

Resolved through PubMed in this session on 2026-12-04; titles, journals, years and DOIs are as the API returned them. Alias lists and GRCh38 coordinates were read from NCBI Gene (GeneIDs 92255, 6502, 285600) and HGNC (HGNC:25287) on the same date. PMID:35584733 is a study in cattle and is cited only for the historical provenance of the SKP2–LMBRD2 adjacency, not for any human cancer claim. No curated-database gene page was fetched in this session, so none is cited.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | De novo missense variants in LMBRD2 are associated with developmental and motor delays, brain structure abnormalities and dysmorphic features. *Journal of medical genetics* | 2021 | [PMID:32820033](https://pubmed.ncbi.nlm.nih.gov/32820033/) · [doi](https://doi.org/10.1136/jmedgenet-2020-107137) |
| 2 | Multidimensional Tracking of GPCR Signaling via Peroxidase-Catalyzed Proximity Labeling. *Cell* | 2017 | [PMID:28388415](https://pubmed.ncbi.nlm.nih.gov/28388415/) · [doi](https://doi.org/10.1016/j.cell.2017.03.028) |
| 3 | Novel Long Non-coding RNA Expression Profile of Peripheral Blood Mononuclear Cells Reveals Potential Biomarkers and Regulatory Mechanisms in Systemic Lupus Erythematosus. *Frontiers in cell and developmental biology* | 2021 | [PMID:34150746](https://pubmed.ncbi.nlm.nih.gov/34150746/) · [doi](https://doi.org/10.3389/fcell.2021.639321) |
| 4 | Identification of novel integration sites for bovine leukemia virus proviral DNA in cancer driver genes in cattle with persistent lymphocytosis. *Virus research* | 2022 | [PMID:35584733](https://pubmed.ncbi.nlm.nih.gov/35584733/) · [doi](https://doi.org/10.1016/j.virusres.2022.198813) |
| 5 | Amplification of chromosome 5p correlates with increased expression of Skp2 in HPV-immortalized keratinocytes. *Oncogene* | 2003 | [PMID:12717429](https://pubmed.ncbi.nlm.nih.gov/12717429/) · [doi](https://doi.org/10.1038/sj.onc.1206296) |
| 6 | Overexpressed Skp2 within 5p amplification detected by array-based comparative genomic hybridization is associated with poor prognosis of glioblastomas. *Cancer science* | 2005 | [PMID:16232199](https://pubmed.ncbi.nlm.nih.gov/16232199/) · [doi](https://doi.org/10.1111/j.1349-7006.2005.00099.x) |
| 7 | Suppression of anoikis by SKP2 amplification and overexpression promotes metastasis of esophageal squamous cell carcinoma. *Molecular cancer research : MCR* | 2009 | [PMID:19147533](https://pubmed.ncbi.nlm.nih.gov/19147533/) · [doi](https://doi.org/10.1158/1541-7786.MCR-08-0092) |
| 8 | Characterization of gene amplification-driven SKP2 overexpression in myxofibrosarcoma: potential implications in tumor progression and therapeutics. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2012 | [PMID:22322669](https://pubmed.ncbi.nlm.nih.gov/22322669/) · [doi](https://doi.org/10.1158/1078-0432.CCR-11-3077) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "LMBRD2",
  "hgnc_id": "HGNC:25287",
  "aliases": [
    "DENBA",
    "MLHNS",
    "DKFZp434H2226"
  ],
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "Four Hartwig adult solid panels report LMBRD2 amplification as an oncogenic event, but no publication describes LMBRD2 amplification or any cancer phenotype for this gene under any of its symbols (LMBRD2, DENBA, MLHNS, DKFZp434H2226). LMBRD2 ends 224 bp before SKP2 on GRCh38, and SKP2 is the named target of 5p amplification in several tumour types, so the likeliest explanation for the call is amplicon adjacency rather than selection on LMBRD2.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "ONCO is the panels' call and is recorded here as unevidenced rather than supported: the gene's only characterised phenotype is a de novo neurodevelopmental disorder and its only molecular role a proposed regulation of beta2-adrenoceptor signalling, neither connected to any cancer hallmark."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists LMBRD2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LMBRD2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists LMBRD2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that LMBRD2 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports LMBRD2 amplification in a human tumour under any symbol. LMBRD2 ends 224 bp before SKP2 on GRCh38 (chr5:36,098,406-36,151,886 vs 36,152,110-36,193,529), and SKP2 is explicitly identified as the target of 5p amplification in glioblastoma (PMID:16232199) and myxofibrosarcoma (PMID:22322669); untested rather than refuting because no paper has analysed LMBRD2 amplification and called it a passenger."
    }
  ],
  "panel_claims": {
    "gene": "LMBRD2",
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:32820033",
      "type": "publication",
      "title": "De novo missense variants in LMBRD2 are associated with developmental and motor delays, brain structure abnormalities and dysmorphic features.",
      "journal": "Journal of medical genetics",
      "year": 2021,
      "pmid": "32820033",
      "doi": "10.1136/jmedgenet-2020-107137",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32820033/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28388415",
      "type": "publication",
      "title": "Multidimensional Tracking of GPCR Signaling via Peroxidase-Catalyzed Proximity Labeling.",
      "journal": "Cell",
      "year": 2017,
      "pmid": "28388415",
      "doi": "10.1016/j.cell.2017.03.028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28388415/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34150746",
      "type": "publication",
      "title": "Novel Long Non-coding RNA Expression Profile of Peripheral Blood Mononuclear Cells Reveals Potential Biomarkers and Regulatory Mechanisms in Systemic Lupus Erythematosus.",
      "journal": "Frontiers in cell and developmental biology",
      "year": 2021,
      "pmid": "34150746",
      "doi": "10.3389/fcell.2021.639321",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34150746/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35584733",
      "type": "publication",
      "title": "Identification of novel integration sites for bovine leukemia virus proviral DNA in cancer driver genes in cattle with persistent lymphocytosis.",
      "journal": "Virus research",
      "year": 2022,
      "pmid": "35584733",
      "doi": "10.1016/j.virusres.2022.198813",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35584733/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12717429",
      "type": "publication",
      "title": "Amplification of chromosome 5p correlates with increased expression of Skp2 in HPV-immortalized keratinocytes.",
      "journal": "Oncogene",
      "year": 2003,
      "pmid": "12717429",
      "doi": "10.1038/sj.onc.1206296",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12717429/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:16232199",
      "type": "publication",
      "title": "Overexpressed Skp2 within 5p amplification detected by array-based comparative genomic hybridization is associated with poor prognosis of glioblastomas.",
      "journal": "Cancer science",
      "year": 2005,
      "pmid": "16232199",
      "doi": "10.1111/j.1349-7006.2005.00099.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16232199/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:19147533",
      "type": "publication",
      "title": "Suppression of anoikis by SKP2 amplification and overexpression promotes metastasis of esophageal squamous cell carcinoma.",
      "journal": "Molecular cancer research : MCR",
      "year": 2009,
      "pmid": "19147533",
      "doi": "10.1158/1541-7786.MCR-08-0092",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19147533/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22322669",
      "type": "publication",
      "title": "Characterization of gene amplification-driven SKP2 overexpression in myxofibrosarcoma: potential implications in tumor progression and therapeutics.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2012,
      "pmid": "22322669",
      "doi": "10.1158/1078-0432.CCR-11-3077",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22322669/",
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
