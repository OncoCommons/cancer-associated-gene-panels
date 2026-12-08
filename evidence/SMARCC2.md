# SMARCC2 — evidence as a cancer driver

SMARCC2 (BAF170) is the paralogue of SMARCC1 (BAF155) and the other invariant
core scaffold subunit of the mammalian SWI/SNF (BAF) complex. Four Hartwig
adult-solid panels (v2.0.0–v3.0.0) call it a **TSG** with missense, truncating,
disruption and deletion reporting on. The ITCC paediatric panel lists it as a
TSG with **every reporting flag set to FALSE** — an inert row that can never
produce a report. The literature is genuinely two-sided. On the suppressor
side, a SMARCB1–SMARCC2 heterotrimer is required for BAF assembly and for the
complex's tumour-suppressive function
([PMID:33024572](https://pubmed.ncbi.nlm.nih.gov/33024572/)), and SMARCC2
frameshifts have been reported in microsatellite-unstable gastric and
colorectal cancers
([PMID:23030715](https://pubmed.ncbi.nlm.nih.gov/23030715/)). Against it,
silencing SMARCC2 *suppresses* breast tumorigenesis and reduces cancer-stem-cell
features, which the authors call a pro-tumorigenic function explicitly
contrasting with other SWI/SNF subunits
([PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/)) — and in ovarian
high-grade serous carcinoma the adverse copy-number event is SMARCC2
**amplification**, not deletion
([PMID:38516682](https://pubmed.ncbi.nlm.nih.gov/38516682/)). The single most
important caveat for the panels is that last point: the Hartwig panels report
deletion and not amplification for a gene whose only published prognostic
copy-number finding runs the other way.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v3.0.0 | TSG | missense, truncating, disruption, deletion |
| paediatric | ITCC_PEAD #v1.0.0 | TSG | *(none — all report flags FALSE)* |

The paediatric row is worth stating plainly. In
`genepanels/paediatric/itcc/itcc-pedcan.DriverGenePanel.tsv`, SMARCC2 carries
`reportMissense=FALSE`, `reportNonsense=FALSE`, `reportSplice=FALSE`,
`reportDeletion=FALSE`, `reportDisruption=FALSE`, `reportAmplification=FALSE`,
`reportSomaticHotspot=FALSE` and all four germline columns `NONE`, with
`likelihoodType=TSG`. The gene is on the panel but nothing about it is
reportable. By contrast SMARCA4 on the same panel has seven flags TRUE and
`ANY` on all four germline columns.

As with SMARCA2 and SMARCC1, **Hartwig_AS #v5.34 — the newest Hartwig panel in
this repository — does not list SMARCC2**, while retaining SMARCA4 and
SMARCB1. TSO500 v2.3.0 and the IntOGen haematological panel do not list it, so
there is no second adult-solid opinion and no haematological claim to test.

## Gene class by cancer type

### Adult solid tumours — TSG, low confidence

The strongest mechanistic support is structural and complex-level rather than
gene-level: a heterotrimeric SMARCB1–SMARCC2 subcomplex is required for
assembly of the BAF complex and for its tumour-suppression function
([PMID:33024572](https://pubmed.ncbi.nlm.nih.gov/33024572/)). This places
SMARCC2 in the suppressive machinery but does not by itself show that somatic
SMARCC2 lesions drive human tumours. The broader SWI/SNF surveys put the
mutational burden on SMARCA4, ARID1A, ARID1B, PBRM1 and ARID2 rather than on
SMARCC2 ([PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/),
[PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/)).

Against the TSG class, and directly:

- Silencing SMARCC2 in breast cancer models **suppressed** tumorigenesis in
  vitro and in xenografts, reduced cancer-stem-cell features, and acted through
  reduced chromatin accessibility at PIK3CB enhancers. The authors describe a
  pro-tumorigenic function for SMARCC2 contrasting with other SWI/SNF subunits
  ([PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/)).
- In ovarian high-grade serous carcinoma, SMARCC2 **amplification** (3.1% in
  585 TCGA ovarian serous cases) was associated with significantly decreased
  overall survival, and copy-number gain or amplification was seen in 33.5% of
  203 resected tumours
  ([PMID:38516682](https://pubmed.ncbi.nlm.nih.gov/38516682/)). The same study
  found no significant protein-level difference between copy-number groups,
  so this is a prognostic association rather than a demonstrated mechanism —
  but it is the only published SMARCC2 copy-number finding with an outcome
  attached, and it points at gain rather than loss.

### Haematological — not reviewed

No panel in this repository lists SMARCC2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMARCC2 has no haematological role.

### Paediatric — TSG, low confidence

**Untested, and in practice unreported.** Searching SMARCC2 against paediatric
and childhood cancer terms returned six papers, none establishing SMARCC2 as a
paediatric cancer driver. The substantial paediatric SMARCC2 literature is
germline and neurodevelopmental: de novo heterozygous SMARCC2 variants cause a
BAF-related intellectual disability and developmental delay syndrome
(Coffin-Siris syndrome 8), with the more severe phenotypes clustering in the
SANT and SWIRM DNA-interacting domains
([PMID:30580808](https://pubmed.ncbi.nlm.nih.gov/30580808/)). That series
reports no tumours. Because every ITCC report flag is FALSE, the paediatric
TSG label has no operational consequence either way.

## Aliases searched

Aliases from NCBI Gene GeneID:6601 (read 2026-12-04, E-utilities esummary
`otheraliases`). Counts are PubMed hits run 2026-12-04.

| Alias | Searched | Yield |
| --- | --- | --- |
| SMARCC2 (HGNC symbol) | `SMARCC2[Title]`; `SMARCC2[Title] AND (cancer OR tumor OR tumour OR carcinoma)`; bare `SMARCC2 AND (pediatric OR paediatric OR childhood) AND cancer`, `SMARCC2 AND passenger` | 26 title hits, 13 with a cancer term; 6 paediatric; 0 for passenger. The bare MeSH-mapped searches are what established the paediatric blank. |
| BAF170 | `BAF170[Title]`, `BAF170[Title] AND cancer…` | 6 title hits, 2 with a cancer term — mostly developmental and subunit-stoichiometry work. Nothing on cancer driver status that the SMARCC2 search did not already return. **Checked, near-empty.** |
| CRACC2 | `CRACC2[Title] AND cancer…` | Checked, empty (0). |
| CSS8 | `CSS8[Title] AND cancer…` | Checked, empty (0). CSS8 is the Coffin-Siris syndrome 8 designation; that literature publishes under SMARCC2. |
| Rsc8 | `Rsc8[Title] AND cancer…` | 1 hit, yeast. Nothing usable. Note Rsc8 is listed by NCBI as an alias of *both* SMARCC1 and SMARCC2 — it is a yeast orthologue name and cannot discriminate between the paralogues. |

Curated databases could not be read in this session (IntOGen's API path
returned 404; COSMIC, OncoKB and CIViC are behind interactive pages), so none
is cited.

## Events

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- None. No somatic cohort was found showing recurrent SMARCC2 missense in
  cancer.

**Refuting**

- Nothing argues directly against it. For mode of action, note that the one
  well-characterised class of recurrent SMARCC2 missense variants is germline
  and clusters in the SANT and SWIRM domains, producing a neurodevelopmental
  syndrome rather than tumours
  ([PMID:30580808](https://pubmed.ncbi.nlm.nih.gov/30580808/)). A somatic
  missense in those domains should not be read as cancer evidence by analogy.

### truncating — mixed (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- Frameshift mutations in SMARCC2 have been reported in gastric and colorectal
  cancers with microsatellite instability
  ([PMID:23030715](https://pubmed.ncbi.nlm.nih.gov/23030715/)).
- SWI/SNF subunit genes as a class carry an excess of deleterious mutations
  across human tumours
  ([PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/),
  [PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/)), and the
  SMARCB1–SMARCC2 subcomplex is required for BAF's tumour-suppressive function,
  so a truncating allele plausibly disables it
  ([PMID:33024572](https://pubmed.ncbi.nlm.nih.gov/33024572/)).

**Refuting**

- The frameshift report is a two-page Letter with no abstract in PubMed, in a
  single MSI-high series. Frameshifts in MSI tumours arise in a background of
  grossly elevated indel rate, which is exactly the situation Lawrence et al.
  showed produces apparently significant but artefactual gene lists
  ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). Recurrence of
  SMARCC2 frameshifts in MSI cancers is not on its own evidence of selection.
- The breast cancer work argues the gene is pro-tumorigenic in at least one
  context, in which case a truncating allele would not be a driver event
  ([PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/)).

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- None. No publication found describes structural disruption of the SMARCC2
  gene body as a recurrent cancer event. (A de novo intronic inversion in
  SMARCC2 has been reported, but in a paediatric Coffin-Siris syndrome patient,
  not a tumour.)

**Refuting**

- None found. Checked under SMARCC2 and all four NCBI aliases.

### deletion — refuting (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None. No cohort was found reporting recurrent homozygous SMARCC2 deletion in
  any tumour type.

**Refuting**

- The only published SMARCC2 copy-number finding with an outcome attached runs
  the other way: in ovarian high-grade serous carcinoma, **amplification** of
  SMARCC2 was associated with significantly decreased overall survival, and
  gain or amplification was present in a third of 203 tumours, with deep
  deletion not reported as a feature
  ([PMID:38516682](https://pubmed.ncbi.nlm.nih.gov/38516682/)).

This is marked `refuting` rather than `untested` because the published
copy-number signal has the opposite sign to the flag. Confidence is `low`: it
is one study, in one tumour type, and it found no protein-level difference
between copy-number groups, so it does not prove SMARCC2 deletions are never
drivers — only that the evidence available points at gain.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed; DOIs as
returned by the API. No curated database is cited.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 2 | Frameshift mutations of a chromatin-remodeling gene SMARCC2 in gastric and colorectal cancers with microsatellite instability. *APMIS* | 2013 | [PMID:23030715](https://pubmed.ncbi.nlm.nih.gov/23030715/) · [doi](https://doi.org/10.1111/j.1600-0463.2012.02953.x) |
| 3 | The spectrum of SWI/SNF mutations, ubiquitous in human cancers. *PLoS One* | 2013 | [PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/) · [doi](https://doi.org/10.1371/journal.pone.0055119) |
| 4 | Proteomic and bioinformatic analysis of mammalian SWI/SNF complexes identifies extensive roles in human malignancy. *Nat Genet* | 2013 | [PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/) · [doi](https://doi.org/10.1038/ng.2628) |
| 5 | Expanding the Spectrum of BAF-Related Disorders: De Novo Variants in SMARCC2 Cause a Syndrome with Intellectual Disability and Developmental Delay. *Am J Hum Genet* | 2019 | [PMID:30580808](https://pubmed.ncbi.nlm.nih.gov/30580808/) · [doi](https://doi.org/10.1016/j.ajhg.2018.11.007) |
| 6 | A heterotrimeric SMARCB1-SMARCC2 subcomplex is required for the assembly and tumor suppression function of the BAF chromatin-remodeling complex. *Cell Discov* | 2020 | [PMID:33024572](https://pubmed.ncbi.nlm.nih.gov/33024572/) · [doi](https://doi.org/10.1038/s41421-020-00196-4) |
| 7 | Gene amplification of chromatin remodeling factor SMARCC2 and low protein expression of ACTL6A are unfavorable factors in ovarian high-grade serous carcinoma. *Oncol Lett* | 2024 | [PMID:38516682](https://pubmed.ncbi.nlm.nih.gov/38516682/) · [doi](https://doi.org/10.3892/ol.2024.14329) |
| 8 | SMARCC2 silencing suppresses oncogenic activation through modulation of chromatin accessibility in breast cancer. *Biochem Biophys Res Commun* | 2024 | [PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/) · [doi](https://doi.org/10.1016/j.bbrc.2024.150223) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SMARCC2",
  "hgnc_id": "HGNC:11105",
  "aliases": [
    "BAF170",
    "CRACC2",
    "CSS8",
    "Rsc8"
  ],
  "aliases_source": "NCBI Gene GeneID:6601, read 2026-12-04 (E-utilities esummary otheraliases)",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "SMARCC2 (BAF170) sits in a SMARCB1-SMARCC2 subcomplex required for BAF tumour suppression, but the direct cancer evidence is thin and two-sided: its truncating evidence comes from MSI-high tumours where frameshifts are expected by hypermutation, one study finds it pro-tumorigenic in breast cancer, and the only copy-number finding with an outcome is amplification - not the deletion the panels report.",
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
        "microsatellite-unstable gastric and colorectal carcinoma",
        "ovarian high-grade serous carcinoma",
        "breast carcinoma"
      ],
      "note": "Complex-level suppressor evidence is solid but gene-level somatic evidence is a single MSI frameshift letter, against which stand a pro-tumorigenic breast cancer study and an amplification-associated survival effect in ovarian HGSC."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SMARCC2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMARCC2 has no haematological role."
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
      "note": "No paediatric cancer evidence was found; the ITCC row sets every report flag FALSE, so the TSG label has no operational effect, and the paediatric SMARCC2 literature is germline Coffin-Siris syndrome 8 rather than oncological."
    }
  ],
  "events": [
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No somatic cohort shows recurrent SMARCC2 missense in cancer; the characterised recurrent missense class is germline, clusters in SANT/SWIRM and causes a neurodevelopmental syndrome (PMID:30580808)."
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
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:23030715",
        "PMID:33024572",
        "PMID:23355908",
        "PMID:23644491"
      ],
      "refuting": [
        "PMID:23770567",
        "PMID:38852505"
      ],
      "note": "The only somatic truncating report is frameshifts in MSI-high gastric and colorectal cancer, a hypermutated background in which recurrence does not establish selection; and at least one study finds the gene pro-tumorigenic, in which case loss of function would not be a driver event."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication found describes structural disruption of the SMARCC2 gene body as a recurrent cancer event; the one inversion reported is a germline Coffin-Siris syndrome variant."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:38516682"
      ],
      "note": "No cohort reports recurrent homozygous SMARCC2 deletion; the only copy-number finding with an outcome attached is amplification associated with decreased overall survival in ovarian high-grade serous carcinoma, the opposite sign to the flag. One small single-centre study, so confidence is low."
    }
  ],
  "panel_claims": {
    "gene": "SMARCC2",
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
          "tsg"
        ],
        "events": []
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
          "tsg"
        ],
        "events": []
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:23030715",
      "type": "publication",
      "title": "Frameshift mutations of a chromatin-remodeling gene SMARCC2 in gastric and colorectal cancers with microsatellite instability.",
      "journal": "APMIS : acta pathologica, microbiologica, et immunologica Scandinavica",
      "year": 2013,
      "pmid": "23030715",
      "doi": "10.1111/j.1600-0463.2012.02953.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23030715/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23355908",
      "type": "publication",
      "title": "The spectrum of SWI/SNF mutations, ubiquitous in human cancers.",
      "journal": "PloS one",
      "year": 2013,
      "pmid": "23355908",
      "doi": "10.1371/journal.pone.0055119",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23355908/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23644491",
      "type": "publication",
      "title": "Proteomic and bioinformatic analysis of mammalian SWI/SNF complexes identifies extensive roles in human malignancy.",
      "journal": "Nature genetics",
      "year": 2013,
      "pmid": "23644491",
      "doi": "10.1038/ng.2628",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23644491/",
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
      "id": "PMID:30580808",
      "type": "publication",
      "title": "Expanding the Spectrum of BAF-Related Disorders: De Novo Variants in SMARCC2 Cause a Syndrome with Intellectual Disability and Developmental Delay.",
      "journal": "American journal of human genetics",
      "year": 2019,
      "pmid": "30580808",
      "doi": "10.1016/j.ajhg.2018.11.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30580808/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33024572",
      "type": "publication",
      "title": "A heterotrimeric SMARCB1-SMARCC2 subcomplex is required for the assembly and tumor suppression function of the BAF chromatin-remodeling complex.",
      "journal": "Cell discovery",
      "year": 2020,
      "pmid": "33024572",
      "doi": "10.1038/s41421-020-00196-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33024572/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38516682",
      "type": "publication",
      "title": "Gene amplification of chromatin remodeling factor SMARCC2 and low protein expression of ACTL6A are unfavorable factors in ovarian high-grade serous carcinoma.",
      "journal": "Oncology letters",
      "year": 2024,
      "pmid": "38516682",
      "doi": "10.3892/ol.2024.14329",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38516682/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38852505",
      "type": "publication",
      "title": "SMARCC2 silencing suppresses oncogenic activation through modulation of chromatin accessibility in breast cancer.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2024,
      "pmid": "38852505",
      "doi": "10.1016/j.bbrc.2024.150223",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38852505/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
