# ACOX1 — evidence as a cancer driver

ACOX1 encodes acyl-CoA oxidase 1, the first and rate-limiting enzyme of peroxisomal fatty-acid β-oxidation. Four Hartwig adult solid panels call it an oncogene and report amplification (3.0.0 adds high expression and novel splice junctions); the ITCC paediatric panel calls it a tumour suppressor and reports missense, truncating and disruptive variants. Neither call is supported by somatic cancer genomics. ACOX1 is not in the OncoKB curated gene list and has no CIViC gene record, and no publication describing ACOX1 as a recurrently amplified or recurrently mutated driver gene could be found. What the literature does contain points the opposite way from the Hartwig call: in colorectal, clear-cell renal and gastric cancer ACOX1 is consistently **down**-regulated, and loss of it promotes tumour growth. The single exception is liver, where increased ACOX1 activity causes oxidative DNA damage. The most important caveat is therefore this: the adult solid panels report ACOX1 gain, and the published evidence is about ACOX1 loss.

**Verdict:** `contested` · **Reviewed:** 2026-12-02 · **Panels listing it:** 5

## Panel claims

`gene_context.py` finds ACOX1 in two cancer type groups, and the two groups disagree about the gene's class — the single most interesting thing on the page.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | amplification, expression, splice_junction |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | missense, truncating, disruption |

ACOX1 is absent from Hartwig_AS 5.34 and from TSO500_AS 2.3.0. Within `adult_solid` the four Hartwig versions are not identical: 2.0.0–2.3.0 set only `reportAmplification`, while 3.0.0 adds `reportHighExpression` and `reportNovelSpliceJunction`.

## Gene class by cancer type

### Adult solid tumours — TSG, not ONCO (low confidence)

The functional literature describes ACOX1 as tumour-suppressive, not oncogenic. In colorectal cancer, ACOX1 is highly downregulated, its depletion promotes cell proliferation in vitro and colorectal tumorigenesis in mouse models, and its overexpression inhibits patient-derived xenograft growth; the authors identify ACOX1 as a tumour suppressor [PMID:36878899](https://pubmed.ncbi.nlm.nih.gov/36878899/) (an author correction was published in 2023, [PMID:37012249](https://pubmed.ncbi.nlm.nih.gov/37012249/)). An independent colorectal study found ACOX1 significantly downregulated with lower expression associated with worse prognosis, and overexpression reducing proliferation and metastasis [PMID:39849090](https://pubmed.ncbi.nlm.nih.gov/39849090/). In gastric cancer, downregulating ACOX1 promoted proliferation, migration and invasion, and ACOX1 was significantly downregulated with poor clinical prognosis [PMID:41093222](https://pubmed.ncbi.nlm.nih.gov/41093222/). In clear cell renal cell carcinoma, both mRNA and protein were significantly downregulated and lower expression tracked worse outcome [PMID:37724116](https://pubmed.ncbi.nlm.nih.gov/37724116/).

The confidence is low rather than moderate because all of this is expression and functional work. No cohort has reported ACOX1 as a significantly mutated, deleted or amplified gene, and ACOX1 does not appear in the OncoKB curated gene list of 1155 genes ([OncoKB, read 2026-12-02](https://www.oncokb.org/api/v1/utils/allCuratedGenes)).

### Haematological — not reviewed

No panel in this repository lists ACOX1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that ACOX1 has no haematological role.

### Paediatric — no evidence either way (low confidence)

No paediatric cancer study of ACOX1 was found. The paediatric ACOX1 literature is about peroxisomal acyl-CoA oxidase deficiency, a rare autosomal **recessive** neurodegenerative disorder caused by biallelic loss-of-function ACOX1 variants — frameshift and missense compound heterozygotes presenting with hypotonia, seizures, developmental delay and cerebellar white-matter disease [PMID:33234382](https://pubmed.ncbi.nlm.nih.gov/33234382/). No cancer predisposition is described in that literature. The `tsg` class recorded below for the paediatric group is the panel's call carried forward, not a call the literature supports; it is recorded so that the gap is visible rather than hidden.

## Events

### amplification — refuting (moderate)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting**

- None found. No publication reporting recurrent ACOX1 amplification in any tumour type was located.

**Refuting**

- Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression *Cell Discovery* 2023 — [PMID:36878899](https://pubmed.ncbi.nlm.nih.gov/36878899/)
- CLIC1 regulates cellular oxidative stress and gastric cancer progress by enhancing ACOX1 ubiquitination *International Journal of Biological Macromolecules* 2025 — [PMID:41093222](https://pubmed.ncbi.nlm.nih.gov/41093222/)
- Loss of ACOX1 in clear cell renal cell carcinoma and its correlation with clinical features *Open Life Sciences* 2023 — [PMID:37724116](https://pubmed.ncbi.nlm.nih.gov/37724116/)

Marked refuting rather than untested because the direction is actively wrong, not merely unstudied. Reporting an amplification implies that more ACOX1 is the oncogenic state; three independent studies in three tumour types report that ACOX1 is lost in tumours and that losing it is what promotes growth, invasion and poor outcome.

### expression — mixed (low)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- SIRT5 inhibits peroxisomal ACOX1 to prevent oxidative damage and is downregulated in liver cancer *EMBO Reports* 2018 — [PMID:29491006](https://pubmed.ncbi.nlm.nih.gov/29491006/)

**Refuting**

- ACOX1 activates autophagy via the ROS/mTOR pathway to suppress proliferation and migration of colorectal cancer *Scientific Reports* 2025 — [PMID:39849090](https://pubmed.ncbi.nlm.nih.gov/39849090/)
- Loss of ACOX1 in clear cell renal cell carcinoma and its correlation with clinical features *Open Life Sciences* 2023 — [PMID:37724116](https://pubmed.ncbi.nlm.nih.gov/37724116/)

Genuinely tissue-dependent, which is why the direction is mixed and the confidence low. In liver, SIRT5 downregulation in hepatocellular carcinoma is associated with increased ACOX1 succinylation and activity, increased H₂O₂ production and oxidative DNA damage — high ACOX1 activity is the oncogenic state there. In colorectal and renal tumours the opposite holds: ACOX1 overexpression raises ROS, activates autophagy and suppresses proliferation and metastasis, and low expression predicts worse survival. A pan-cancer `reportHighExpression=TRUE` flag will be right in liver and wrong in colon and kidney. Note also that the liver evidence is for ACOX1 *enzymatic activity* driven by a post-translational modification, which an RNA-level high-expression call does not measure.

### splice_junction — untested (low)

Flags: `reportNovelSpliceJunction` · Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None. Searched PubMed for ACOX1 with `splicing`, `splice` and `isoform` in the title; nothing addressing novel splice junctions in tumours was found.

The flag was introduced in Hartwig_AS 3.0.0 and the literature does not speak to it one way or the other.

### missense — untested (low)

Flags: `reportMissense` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

No paediatric cancer study of ACOX1 missense variants exists. The only ACOX1 missense literature is recessive peroxisomal ACOX1 deficiency, where a missense allele in trans with a frameshift causes neurodegeneration rather than cancer [PMID:33234382](https://pubmed.ncbi.nlm.nih.gov/33234382/). A heterozygous somatic ACOX1 missense call in a paediatric tumour has no published interpretation.

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

Same position as missense. Truncating ACOX1 alleles are well described, but only as the recessive cause of a peroxisomal metabolic disease, with no reported tumour risk in carriers.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

No study of structural disruption of ACOX1 in any tumour was found.

## Evidence against

Searched deliberately: PubMed for ACOX1 combined with `passenger`, `artefact`, `artifact`, `reappraisal` and `revisited` in the title (no hits for any gene in this batch); ACOX1 with `driver`, `oncogene`, `mutation` and `amplification` in the title (one hit, a case report of a peroxisomal-disease ACOX1 mutation, [PMID:26965209](https://pubmed.ncbi.nlm.nih.gov/26965209/), not a cancer paper); and ACOX1 free-text with `copy number` and `amplified`, which returned nothing about ACOX1 as an amplified cancer gene.

ACOX1 was also tested against the standard significance-artefact argument — that long, late-replicating and highly expressed genes reach statistical significance spuriously [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). That argument does not apply here, because ACOX1's presence on these panels does not appear to rest on a recurrence p-value from any published cohort at all. The more likely explanation is an expression- or pathway-derived inclusion rather than a driver-discovery one, and the maintainers are better placed than this review to say which.

No publication arguing that ACOX1 *is* a cancer driver in the somatic-genomics sense was found either. The honest summary is that the question has not been asked in print.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression *Cell Discovery* | 2023 | [PMID:36878899](https://pubmed.ncbi.nlm.nih.gov/36878899/) · [doi](https://doi.org/10.1038/s41421-022-00515-x) |
| 2 | Author Correction: Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression *Cell Discovery* | 2023 | [PMID:37012249](https://pubmed.ncbi.nlm.nih.gov/37012249/) · [doi](https://doi.org/10.1038/s41421-023-00540-4) |
| 3 | ACOX1 activates autophagy via the ROS/mTOR pathway to suppress proliferation and migration of colorectal cancer *Scientific Reports* | 2025 | [PMID:39849090](https://pubmed.ncbi.nlm.nih.gov/39849090/) · [doi](https://doi.org/10.1038/s41598-025-87728-8) |
| 4 | CLIC1 regulates cellular oxidative stress and gastric cancer progress by enhancing ACOX1 ubiquitination *International Journal of Biological Macromolecules* | 2025 | [PMID:41093222](https://pubmed.ncbi.nlm.nih.gov/41093222/) · [doi](https://doi.org/10.1016/j.ijbiomac.2025.148292) |
| 5 | Loss of ACOX1 in clear cell renal cell carcinoma and its correlation with clinical features *Open Life Sciences* | 2023 | [PMID:37724116](https://pubmed.ncbi.nlm.nih.gov/37724116/) · [doi](https://doi.org/10.1515/biol-2022-0696) |
| 6 | SIRT5 inhibits peroxisomal ACOX1 to prevent oxidative damage and is downregulated in liver cancer *EMBO Reports* | 2018 | [PMID:29491006](https://pubmed.ncbi.nlm.nih.gov/29491006/) · [doi](https://doi.org/10.15252/embr.201745124) |
| 7 | MiR-31-5p-ACOX1 Axis Enhances Tumorigenic Fitness in Oral Squamous Cell Carcinoma Via the Promigratory Prostaglandin E2 *Theranostics* | 2018 | [PMID:29290822](https://pubmed.ncbi.nlm.nih.gov/29290822/) · [doi](https://doi.org/10.7150/thno.22059) |
| 8 | Novel ACOX1 mutations in two siblings with peroxisomal acyl-CoA oxidase deficiency *Brain & Development* | 2021 | [PMID:33234382](https://pubmed.ncbi.nlm.nih.gov/33234382/) · [doi](https://doi.org/10.1016/j.braindev.2020.10.011) |
| 9 | Early white matter involvement in an infant carrying a novel mutation in ACOX1 *European Journal of Paediatric Neurology* | 2016 | [PMID:26965209](https://pubmed.ncbi.nlm.nih.gov/26965209/) · [doi](https://doi.org/10.1016/j.ejpn.2016.02.007) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 12 | OncoKB curated gene list — ACOX1 absent from 1155 curated genes | — | [oncokb.org](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |
| 13 | CIViC — no gene record returned for ACOX1 | — | [civicdb.org](https://civicdb.org/api/graphql) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ACOX1",
  "hgnc_id": "HGNC:119",
  "aliases": [
    "PALMCOX"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "contested",
  "summary": "ACOX1 is a peroxisomal beta-oxidation enzyme with no published evidence of being a recurrently amplified or mutated cancer driver, and it is absent from both OncoKB and CIViC. The functional literature in colorectal, renal and gastric cancer describes it as tumour-suppressive, which is the opposite direction from the ONCO class and amplification flag the Hartwig adult solid panels assign.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "colorectal",
        "clear cell renal cell carcinoma",
        "gastric",
        "hepatocellular"
      ],
      "note": "Expression and functional work in colorectal, renal and gastric cancer consistently shows ACOX1 downregulated with loss promoting growth, invasion and poor outcome; liver is the exception, where raised ACOX1 activity causes oxidative DNA damage. Confidence is low because none of this is somatic driver genomics."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists ACOX1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that ACOX1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric cancer study of ACOX1 was found; the TSG class recorded here is the ITCC panel's call carried forward, not one the literature supports. The only paediatric ACOX1 literature is recessive peroxisomal acyl-CoA oxidase deficiency, a neurodegenerative disorder with no reported cancer risk."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:36878899",
        "PMID:41093222",
        "PMID:37724116"
      ],
      "note": "No publication reporting recurrent ACOX1 amplification in any tumour type was found, and three independent studies in three tumour types report that ACOX1 is lost in tumours and that loss is what promotes growth. The flag asserts the opposite direction to the published effect."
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
      "confidence": "low",
      "supporting": [
        "PMID:29491006"
      ],
      "refuting": [
        "PMID:39849090",
        "PMID:37724116"
      ],
      "note": "Tissue-dependent. High ACOX1 activity drives oxidative DNA damage in hepatocellular carcinoma, but in colorectal and renal tumours high ACOX1 suppresses proliferation and low expression predicts worse survival. The liver evidence concerns succinylation-driven enzyme activity, which a transcript-level high-expression call does not measure."
    },
    {
      "event": "splice_junction",
      "panel_columns": [
        "reportNovelSpliceJunction"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Searched PubMed for ACOX1 with splicing, splice and isoform in the title; nothing addressing novel splice junctions in tumours was found. The flag appears only in Hartwig_AS 3.0.0."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No paediatric cancer study of ACOX1 missense variants exists. The only ACOX1 missense literature is recessive peroxisomal ACOX1 deficiency, where the phenotype is neurodegenerative rather than neoplastic."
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
      "note": "Truncating ACOX1 alleles are well described, but only as the recessive cause of a peroxisomal metabolic disease; no tumour risk is reported in carriers and no paediatric tumour cohort has tested the event."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study of structural disruption of ACOX1 in any tumour was found."
    }
  ],
  "panel_claims": {
    "gene": "ACOX1",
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
          },
          {
            "event": "splice_junction",
            "label": "Novel splice junction",
            "columns": {
              "reportNovelSpliceJunction": "TRUE"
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
          "tsg"
        ],
        "events": [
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
          "onco"
        ],
        "events": [
          "amplification",
          "expression",
          "splice_junction"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "tsg"
        ],
        "events": [
          "missense",
          "truncating",
          "disruption"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:36878899",
      "type": "publication",
      "title": "Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression.",
      "journal": "Cell discovery",
      "year": 2023,
      "pmid": "36878899",
      "doi": "10.1038/s41421-022-00515-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36878899/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:37012249",
      "type": "publication",
      "title": "Author Correction: Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression.",
      "journal": "Cell discovery",
      "year": 2023,
      "pmid": "37012249",
      "doi": "10.1038/s41421-023-00540-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37012249/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:39849090",
      "type": "publication",
      "title": "ACOX1 activates autophagy via the ROS/mTOR pathway to suppress proliferation and migration of colorectal cancer.",
      "journal": "Scientific reports",
      "year": 2025,
      "pmid": "39849090",
      "doi": "10.1038/s41598-025-87728-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39849090/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:41093222",
      "type": "publication",
      "title": "CLIC1 regulates cellular oxidative stress and gastric cancer progress by enhancing ACOX1 ubiquitination.",
      "journal": "International journal of biological macromolecules",
      "year": 2025,
      "pmid": "41093222",
      "doi": "10.1016/j.ijbiomac.2025.148292",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41093222/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:37724116",
      "type": "publication",
      "title": "Loss of ACOX1 in clear cell renal cell carcinoma and its correlation with clinical features.",
      "journal": "Open life sciences",
      "year": 2023,
      "pmid": "37724116",
      "doi": "10.1515/biol-2022-0696",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37724116/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29491006",
      "type": "publication",
      "title": "SIRT5 inhibits peroxisomal ACOX1 to prevent oxidative damage and is downregulated in liver cancer.",
      "journal": "EMBO reports",
      "year": 2018,
      "pmid": "29491006",
      "doi": "10.15252/embr.201745124",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29491006/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29290822",
      "type": "publication",
      "title": "MiR-31-5p-ACOX1 Axis Enhances Tumorigenic Fitness in Oral Squamous Cell Carcinoma Via the Promigratory Prostaglandin E2.",
      "journal": "Theranostics",
      "year": 2018,
      "pmid": "29290822",
      "doi": "10.7150/thno.22059",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29290822/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33234382",
      "type": "publication",
      "title": "Novel ACOX1 mutations in two siblings with peroxisomal acyl-CoA oxidase deficiency.",
      "journal": "Brain & development",
      "year": 2021,
      "pmid": "33234382",
      "doi": "10.1016/j.braindev.2020.10.011",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33234382/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26965209",
      "type": "publication",
      "title": "Early white matter involvement in an infant carrying a novel mutation in ACOX1.",
      "journal": "European journal of paediatric neurology : EJPN : official journal of the European Paediatric Neurology Society",
      "year": 2016,
      "pmid": "26965209",
      "doi": "10.1016/j.ejpn.2016.02.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26965209/",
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
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:oncokb-curated-genes",
      "type": "database",
      "title": "OncoKB curated gene list — ACOX1 is absent from the 1155 curated genes returned on 2026-12-02.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/api/v1/utils/allCuratedGenes",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:civic-genes",
      "type": "database",
      "title": "CIViC GraphQL gene query — no gene record returned for ACOX1 on 2026-12-02.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/api/graphql",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
