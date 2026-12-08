# KRT5 — evidence as a cancer driver

KRT5 encodes keratin 5, the type II intermediate filament protein of basal keratinocytes and of basal cells in stratified and glandular epithelium generally. It is one of the most useful genes in diagnostic pathology — the CK5/6 stain is a routine squamous and basal-lineage marker — and it is the site of two well-characterised germline skin diseases. None of that makes it a cancer driver. Four Hartwig adult solid panels list KRT5 as a tumour suppressor with the full point-mutation flag set, and no publication was found in which somatic KRT5 mutation drives a solid tumour. What the literature does establish cuts the other way: germline haploinsufficiency of KRT5 produces a benign pigmentary genodermatosis, not a cancer syndrome. The single most important caveat is the distinction this file is about — KRT5 marks the cell a tumour came from, it does not make it one.

**Verdict:** `refuted` · **Reviewed:** 2026-12-03 · **Panels listing it:** 4

## Panel claims

`gene_context.py` reports one cancer type group, one class and five event flags, identical across four Hartwig releases.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 5.34 / 2.0.0 / 2.2.0 / 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |

Two facts about the panel set matter more than the flags. First, KRT5 is absent from TSO500_AS 2.3.0, from the ITCC paediatric panel and from the IntOGen haematological panel — only the Hartwig whole-genome panels carry it. Second, and more useful: ordering the Hartwig releases by their `panelCreated` dates (5.34 = 2024-08-26, 2.0.0 = 2025-04-10, 2.2.0 = 2025-08-02, 2.3.0 = 2025-12-11, 3.0.0 = 2026-09-01), **KRT5 was dropped in 3.0.0**, the most recent release. This review supports that removal.

## Gene class by cancer type

### Adult solid tumours — the panels say TSG; the evidence supports no somatic driver class at all

The recorded class below is `germline`, and it needs explaining, because it does not mean what a reader of a cancer panel would assume. KRT5 is a genuine, high-confidence germline disease gene — but for skin fragility and pigmentation, not for malignancy. Dominant missense mutations clustered at the conserved ends of the α-helical rod domain and in the non-helical L1-2 linker cause epidermolysis bullosa simplex, acting by poisoning filament assembly [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/), [PMID:15827748](https://pubmed.ncbi.nlm.nih.gov/15827748/). Separately, loss-of-function mutations causing haploinsufficiency — the first described in any keratin gene — cause Dowling-Degos disease, an autosomal dominant reticulate hyperpigmentation of the flexures [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/). Neither condition is a cancer predisposition syndrome, and no excess of malignancy is reported in either paper.

That second result is the one that bears directly on the panel. `likelihoodType=TSG` with `reportNonsense`, `reportSplice` and `reportDeletion` asserts that losing one working copy of KRT5 moves a cell towards cancer. The published phenotype of exactly that genotype in humans is reticulate hyperpigmentation of the armpits.

What KRT5 actually does in cancer research is mark cells. It defines the basal versus luminal axis of bladder cancer, where low KRT5 together with high KRT20 mRNA identifies the luminal subtype and predicts recurrence and progression in stage pT1 disease [PMID:28074276](https://pubmed.ncbi.nlm.nih.gov/28074276/). CK5/6 immunohistochemistry separates spindled squamous cell carcinoma, which stained in all 10 cases, from superficial epithelioid sarcoma, which stained in 1 of 24 [PMID:12641789](https://pubmed.ncbi.nlm.nih.gov/12641789/). And in a mouse bladder carcinogenesis model, `Krt5` was used as the lineage label for the cell of origin while `Trp53` supplied the driver mutation [PMID:32339497](https://pubmed.ncbi.nlm.nih.gov/32339497/) — the clearest possible statement of the division of labour between the two genes.

The one paper found that assigns KRT5 a functional role in a cancer cell makes it a downstream effector, not a driver: FOXM1 binds and regulates KRT5 and KRT7 in ovarian cancer cells, and knocking either down reduced migration but not proliferation [PMID:32659254](https://pubmed.ncbi.nlm.nih.gov/32659254/). A gene whose depletion *reduces* a malignant phenotype is not behaving as a tumour suppressor.

### Haematological — not reviewed

No panel in this repository lists KRT5 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that KRT5 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists KRT5 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that KRT5 has no paediatric role.

## Events

### hotspot — refuting (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None found. No recurrent somatic KRT5 residue in any tumour type was found.

**Refuting**

- KRT5 does have a genuine mutational hotspot architecture — the conserved helix boundary motifs and the L1-2 linker — but it belongs to germline epidermolysis bullosa simplex, where the mutations are dominant-negative and the disease is skin blistering [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/), [PMID:15827748](https://pubmed.ncbi.nlm.nih.gov/15827748/)
- Genes that are long, highly expressed and heterogeneously mutated reach statistical significance by artefact unless mutation rate covariates are modelled; KRT5 is among the most highly expressed genes in squamous and basal epithelium, which is exactly the tissue these panels sequence [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

Marked `refuting` rather than `untested` because there is a positive argument here, not just an absence: the hotspot that exists is a germline dominant-negative one in a non-malignant disease, and reporting it as a somatic cancer hotspot would mis-assign a known benign-context mechanism.

### missense — refuting (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- None found in a somatic cancer cohort.

**Refuting**

- The characterised KRT5 missense mutations are germline and cause epidermolysis bullosa simplex by dominant-negative disruption of filament assembly; they are not loss of function and they do not cause cancer [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/), [PMID:15827748](https://pubmed.ncbi.nlm.nih.gov/15827748/)
- The expression-driven artefact argument applies to missense counts in a highly expressed gene [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

A missense call in KRT5 under `likelihoodType=TSG` is doubly wrong: the known missense mechanism is dominant-negative, which is a gain of a poisoning function rather than a loss, and the disease it produces is not neoplastic.

### truncating — refuting (high)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Loss-of-function KRT5 mutations producing haploinsufficiency cause Dowling-Degos disease, a benign reticulate pigmentary disorder, in two German families and six unrelated patients; no malignancy was reported [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/)

This is the strongest single result in the file. The human experiment the panel implicitly predicts has been done — germline KRT5 loss of function — and the answer was a pigmentation disorder, not tumours. `high` confidence because the evidence is direct human genetics on precisely the variant class the flag reports.

### disruption — refuting (moderate)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- None found. No recurrent structural rearrangement of KRT5 in cancer was found.

**Refuting**

- The same haploinsufficiency argument applies: a structural event that disrupts one KRT5 allele produces the Dowling-Degos genotype, whose phenotype is non-malignant [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/)

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Loss of one KRT5 copy is a characterised human genotype with a benign phenotype [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/)
- Where KRT5 loss has been measured in a tumour series it was loss of *expression*, and it marked the luminal subtype of bladder cancer rather than a driver event — a lineage readout, not a deletion with a consequence [PMID:28074276](https://pubmed.ncbi.nlm.nih.gov/28074276/)

KRT5 sits in the type II keratin cluster on 12q13. A deletion caller that reports KRT5 in a tumour with a broad 12q event will be reporting the cluster, not the gene.

## Evidence against

Searched deliberately. `KRT5[Title] AND cancer[Title]` returns 13 papers, all expression, prognosis or subtyping; none reports KRT5 as a mutated driver. `KRT5[Title] AND (mutation OR mutations OR somatic)[Title]` returns 42 papers dominated by epidermolysis bullosa simplex genotyping. No paper was found describing a recurrent somatic KRT5 point mutation, a KRT5 fusion, or a focal KRT5 deletion with a functional consequence in cancer.

The refuting case therefore rests on three positive findings rather than on absence: the germline loss-of-function phenotype is benign [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/); the germline missense mechanism is dominant-negative and also benign with respect to cancer [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/); and the one functional cancer experiment found makes KRT5 a FOXM1 target whose depletion reduces migration [PMID:32659254](https://pubmed.ncbi.nlm.nih.gov/32659254/). Against that, the expression-artefact framework [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) supplies a mechanism for how a highly expressed structural gene reaches a driver list without selection, and FLAGS [PMID:25466818](https://pubmed.ncbi.nlm.nih.gov/25466818/) makes the same point for genes that accumulate rare variants in healthy populations.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session, so the consensus calls of the Cancer Gene Census, IntOGen, OncoKB and CIViC for KRT5 remain unchecked here and are worth a curator's look.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Loss-of-function mutations in the keratin 5 gene lead to Dowling-Degos disease. *American journal of human genetics* | 2006 | [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/) · [doi](https://doi.org/10.1086/500850) |
| 2 | Mutations in the non-helical linker segment L1-2 of keratin 5 in patients with Weber-Cockayne epidermolysis bullosa simplex. *Journal of cell science* | 1994 | [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/) · [doi](https://doi.org/10.1242/jcs.107.4.765) |
| 3 | Novel keratin 5 and 14 gene mutations in patients with epidermolysis bullosa simplex from Poland. *Archives of dermatological research* | 2005 | [PMID:15827748](https://pubmed.ncbi.nlm.nih.gov/15827748/) · [doi](https://doi.org/10.1007/s00403-005-0560-1) |
| 4 | Trp53 Mutation in Keratin 5 (Krt5)-Expressing Basal Cells Facilitates the Development of Basal Squamous-Like Invasive Bladder Cancer in the Chemical Carcinogenesis of Mouse Bladder. *The American journal of pathology* | 2020 | [PMID:32339497](https://pubmed.ncbi.nlm.nih.gov/32339497/) · [doi](https://doi.org/10.1016/j.ajpath.2020.04.005) |
| 5 | In stage pT1 non-muscle-invasive bladder cancer (NMIBC), high KRT20 and low KRT5 mRNA expression identify the luminal subtype and predict recurrence and survival. *Virchows Archiv : an international journal of pathology* | 2017 | [PMID:28074276](https://pubmed.ncbi.nlm.nih.gov/28074276/) · [doi](https://doi.org/10.1007/s00428-017-2064-8) |
| 6 | Epithelioid sarcoma: an immunohistochemical analysis evaluating the utility of cytokeratin 5/6 in distinguishing superficial epithelioid sarcoma from spindled squamous cell carcinoma. *Journal of cutaneous pathology* | 2003 | [PMID:12641789](https://pubmed.ncbi.nlm.nih.gov/12641789/) · [doi](https://doi.org/10.1034/j.1600-0560.2002.00040.x) |
| 7 | FoxM1 promotes the migration of ovarian cancer cell through KRT5 and KRT7. *Gene* | 2020 | [PMID:32659254](https://pubmed.ncbi.nlm.nih.gov/32659254/) · [doi](https://doi.org/10.1016/j.gene.2020.144947) |
| 8 | FLAGS, frequently mutated genes in public exomes. *BMC medical genomics* | 2014 | [PMID:25466818](https://pubmed.ncbi.nlm.nih.gov/25466818/) · [doi](https://doi.org/10.1186/s12920-014-0064-y) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "KRT5",
  "hgnc_id": "",
  "aliases": [
    "K5",
    "CK5",
    "KRT5A",
    "cytokeratin 5"
  ],
  "generated": "2026-12-03",
  "verdict": "refuted",
  "summary": "KRT5 is a basal-lineage keratin and a diagnostic immunohistochemistry marker, not a cancer driver: no somatic KRT5 driver event was found in any tumour type, while germline KRT5 loss of function \u2014 exactly what the panels' TSG flags report \u2014 is an established cause of Dowling-Degos disease, a benign pigmentary genodermatosis. The newest Hartwig panel (3.0.0) has already dropped the gene, and this review supports that.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "basal/squamous carcinomas (as a lineage marker only)"
      ],
      "note": "The class recorded is germline and it is deliberately narrow: KRT5 is a high-confidence germline disease gene for epidermolysis bullosa simplex and Dowling-Degos disease, neither of which is a cancer predisposition syndrome. No somatic driver class is supported \u2014 the panels' TSG call has no publication behind it, and the one human genotype matching the TSG flags, heterozygous KRT5 loss of function, produces reticulate hyperpigmentation rather than tumours."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists KRT5 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that KRT5 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists KRT5 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that KRT5 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:7520042",
        "PMID:15827748",
        "PMID:23770567"
      ],
      "note": "No recurrent somatic KRT5 residue has been published in any tumour type. KRT5 does have a real mutational hotspot architecture, at the conserved helix boundary motifs and the L1-2 linker, but it belongs to germline epidermolysis bullosa simplex, is dominant-negative in mechanism and causes skin blistering rather than cancer. KRT5 is also among the most highly expressed genes in the squamous and basal epithelium these panels sequence, which is the expression-driven false-positive pattern Lawrence 2013 describes."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:7520042",
        "PMID:15827748",
        "PMID:23770567"
      ],
      "note": "The characterised KRT5 missense mutations are germline, cause epidermolysis bullosa simplex and act by dominant-negative poisoning of filament assembly. That is a gain of a disruptive function, not loss of a tumour suppressor, so a missense call under likelihoodType=TSG misstates the mechanism as well as the disease."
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
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:16465624"
      ],
      "note": "The experiment the flag implicitly predicts has been done in humans. Loss-of-function KRT5 mutations producing haploinsufficiency were identified in two German families and six unrelated patients, and the phenotype is Dowling-Degos disease, an autosomal dominant reticulate hyperpigmentation of the flexures with no reported excess of malignancy. This is the strongest single result against the panel call."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16465624"
      ],
      "note": "No recurrent structural rearrangement of KRT5 in cancer was found. A structural event disrupting one allele reproduces the Dowling-Degos genotype, whose phenotype is non-malignant."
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
        "PMID:16465624",
        "PMID:28074276"
      ],
      "note": "Loss of one KRT5 copy is a characterised human genotype with a benign phenotype. Where KRT5 loss has been measured in tumour series it is loss of expression, marking the luminal subtype of bladder cancer, which is a lineage readout rather than a driver deletion. KRT5 also sits in the type II keratin cluster on 12q13, so a broad copy-number event over that cluster will be reported as a KRT5 deletion."
    }
  ],
  "panel_claims": {
    "gene": "KRT5",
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
      "id": "PMID:16465624",
      "type": "publication",
      "title": "Loss-of-function mutations in the keratin 5 gene lead to Dowling-Degos disease.",
      "journal": "American journal of human genetics",
      "year": 2006,
      "pmid": "16465624",
      "doi": "10.1086/500850",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16465624/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:7520042",
      "type": "publication",
      "title": "Mutations in the non-helical linker segment L1-2 of keratin 5 in patients with Weber-Cockayne epidermolysis bullosa simplex.",
      "journal": "Journal of cell science",
      "year": 1994,
      "pmid": "7520042",
      "doi": "10.1242/jcs.107.4.765",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7520042/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15827748",
      "type": "publication",
      "title": "Novel keratin 5 and 14 gene mutations in patients with epidermolysis bullosa simplex from Poland.",
      "journal": "Archives of dermatological research",
      "year": 2005,
      "pmid": "15827748",
      "doi": "10.1007/s00403-005-0560-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15827748/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32339497",
      "type": "publication",
      "title": "Trp53 Mutation in Keratin 5 (Krt5)-Expressing Basal Cells Facilitates the Development of Basal Squamous-Like Invasive Bladder Cancer in the Chemical Carcinogenesis of Mouse Bladder.",
      "journal": "The American journal of pathology",
      "year": 2020,
      "pmid": "32339497",
      "doi": "10.1016/j.ajpath.2020.04.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32339497/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28074276",
      "type": "publication",
      "title": "In stage pT1 non-muscle-invasive bladder cancer (NMIBC), high KRT20 and low KRT5 mRNA expression identify the luminal subtype and predict recurrence and survival.",
      "journal": "Virchows Archiv : an international journal of pathology",
      "year": 2017,
      "pmid": "28074276",
      "doi": "10.1007/s00428-017-2064-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28074276/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12641789",
      "type": "publication",
      "title": "Epithelioid sarcoma: an immunohistochemical analysis evaluating the utility of cytokeratin 5/6 in distinguishing superficial epithelioid sarcoma from spindled squamous cell carcinoma.",
      "journal": "Journal of cutaneous pathology",
      "year": 2003,
      "pmid": "12641789",
      "doi": "10.1034/j.1600-0560.2002.00040.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12641789/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32659254",
      "type": "publication",
      "title": "FoxM1 promotes the migration of ovarian cancer cell through KRT5 and KRT7.",
      "journal": "Gene",
      "year": 2020,
      "pmid": "32659254",
      "doi": "10.1016/j.gene.2020.144947",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32659254/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:25466818",
      "type": "publication",
      "title": "FLAGS, frequently mutated genes in public exomes.",
      "journal": "BMC medical genomics",
      "year": 2014,
      "pmid": "25466818",
      "doi": "10.1186/s12920-014-0064-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25466818/",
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
