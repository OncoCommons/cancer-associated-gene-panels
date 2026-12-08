# RARG — evidence as a cancer driver

RARG (retinoic acid receptor gamma, published also as **RARgamma** / **RAR-γ** and **NR1B3**) is one of three retinoic acid receptors. It has a genuine, recently defined driver role — but not the one the panels in this repository claim. **RARG rearrangement** defines a distinct subtype of acute myeloid leukaemia that looks morphologically and immunophenotypically like acute promyelocytic leukaemia, does not respond to all-trans retinoic acid or arsenic trioxide, and carries a poor prognosis. That is a haematological, gain-of-function, fusion event. The four Hartwig panel versions that list RARG place it in **adult solid tumours** as a **TSG** with hotspot, missense, nonsense, splice, disruption and deletion all switched on. In adult solid tumours the published evidence is thin and points both ways — RARgamma loss predisposed mouse keratinocytes to Ras-induced squamous carcinoma, while high RARG expression promotes ovarian cancer proliferation — and no human solid-tumour cohort reports recurrent somatic RARG mutation or deletion at all. The single most important caveat is the obvious one for this gene family: the retinoic-acid-receptor cancer literature is dominated by **RARA**, and none of the evidence below comes from a RARA paper.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 4

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0, 2.2.0, 2.3.0, 5.34 | TSG | hotspot, missense, truncating, disruption, deletion |

Identical in all four versions. No haematological entry, no paediatric entry, no germline or PGX flag.

## Aliases searched

Aliases were read from NCBI Gene **GeneID:5916** on 2026-12-04 via E-utilities `esummary`, and cross-checked against **HGNC:9866** on the same day. Every result below was checked to confirm the paper is about RARG and not about RARA.

| Alias | Query | Yield |
| --- | --- | --- |
| RARG (HGNC symbol) | `RARG[Title]` | 56 records |
| RARG | `RARG[Title] AND (leukemia OR leukaemia OR fusion OR rearrangement)[Title]` | 37 records — this is where the gene's real driver literature lives |
| RARG | `RARG[Title] AND (carcinoma OR cancer OR tumor OR hepatocellular OR breast)[Title]` | 5 records only; the solid-tumour literature is tiny |
| RARgamma, RAR-gamma, NR1B3, RARC | combined with cancer/tumor/leukemia/carcinoma/suppressor in the title | 35 records; `RARC` is a noisy string and its hits were checked individually |
| RARgamma, RAR-gamma, RARG | with suppressor/suppresses/inhibits/loss/silencing/methylation in the title | 4 records — this is the step that found the mouse keratinocyte tumour-suppressor paper |
| bare symbol, no `[Title]` | `RARG AND (passenger OR artefact OR false positive OR reappraisal OR revisited OR driver gene)` | 6 records, mapped through the `rarg protein human` supplementary concept; **no reappraisal or passenger argument found** |

OncoKB carries **RARA** in its curated gene list but **not RARG** (1155 genes read on 2026-12-04).

## Gene class by cancer type

### Haematological — ONCO, high confidence (and no panel covers it)

A global cooperative study across 29 study groups and institutions assembled 34 patients with RARG-rearranged AML ([PMID:36799929](https://pubmed.ncbi.nlm.nih.gov/36799929/)). The entity is sharply drawn: M3 or M3v morphology in all cases, CD33/CD13/MPO positive and CD38/CD11b/CD34/HLA-DR negative, normal karyotype in 38% and t(11;12) in 26%, partner genes CPSF6, NUP98, HNRNPC, HNRNPM, PML and NPM1, with WT1 and NRAS/KRAS as common co-mutations. **None of the 34 patients responded to ATRA and/or arsenic trioxide.** Ten died within 45 days of diagnosis; estimated 2-year event-free and overall survival were 26.7% and 33.5%. Unsupervised clustering of RNA sequencing from 201 AML patients put 81.8% of the RARG fusion samples together, which is what a genuine molecular subtype looks like. A separate case report describes a PML-RARG fusion in acute promyelocytic leukaemia ([PMID:28555082](https://pubmed.ncbi.nlm.nih.gov/28555082/)) — PML-**RARG**, not PML-RARA.

This is a fusion oncogene. It is also the one piece of RARG biology with direct treatment consequences, and no panel in this repository can report it.

### Adult solid tumours — contested, low confidence

Two findings, pointing opposite ways, neither from a human somatic cohort:

- **Tumour-suppressor direction.** Keratinocytes lacking RARgamma — but not those lacking RARalpha — were predisposed to v-Ha-Ras-induced squamous cell carcinoma, and RARgamma ablation abolished retinoic-acid-induced cell cycle arrest and apoptosis; reconstituting the receptor restored sensitivity and reversed tumorigenic potential ([PMID:15094780](https://pubmed.ncbi.nlm.nih.gov/15094780/)). A clean mouse genetics result, in one tissue, from 2004.
- **Oncogene direction.** In TCGA and GTEx data across 379 ovarian tumours and 88 normal ovaries, RARG was highly expressed in tumours and an independent predictor of poor overall survival; siRNA knockdown suppressed proliferation and colony formation, and knockdown reduced xenograft growth in nude mice with lower Ki-67 and PCNA ([PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/)).

Both are real. Neither is a driver-discovery cohort, and together they say the direction of RARG's effect in solid tissue is tissue-dependent and unsettled. That is what `contested` means here.

### Paediatric — not reviewed

No panel in this repository lists RARG in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that RARG has no paediatric role.

## Events

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

No recurrent somatic hotspot in RARG is described in any cancer type. Worth stating precisely, because RARG does have a famous recurrent coding variant: p.Ser427Leu (rs2229774), associated with anthracycline-induced cardiotoxicity at P = 5.9 × 10⁻⁸ and odds ratio 4.7 ([PMID:26237429](https://pubmed.ncbi.nlm.nih.gov/26237429/)). That variant is **germline**, and it is a drug-toxicity risk allele, not a tumour hotspot. A `reportSomaticHotspot` flag will not find it.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

Checked, empty for somatic missense in solid tumours. See the hotspot note: the clinically meaningful RARG missense change is germline and pharmacogenomic, and no Hartwig version sets `reportGermlineVariant` or `reportPGX` for this gene.

### truncating — mixed (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- RARgamma-null keratinocytes were predisposed to Ras-induced squamous cell carcinoma and lost retinoic-acid-induced arrest and apoptosis. *Oncogene* 2004 — [PMID:15094780](https://pubmed.ncbi.nlm.nih.gov/15094780/)

**Refuting**

- High RARG expression accelerates ovarian cancer proliferation; knockdown suppresses it. *Frontiers in oncology* 2022 — [PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/)

Mixed at low confidence. The supporting evidence is a mouse model in one tissue; the refuting evidence is human expression data in another. No human truncating RARG variant has been reported in a tumour cohort.

### disruption — mixed (moderate)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- RARG rearrangement defines a distinct AML subtype across 34 patients, with six different partner genes and a shared transcriptomic cluster. *Blood advances* 2023 — [PMID:36799929](https://pubmed.ncbi.nlm.nih.gov/36799929/)
- PML-RARG fusion in acute promyelocytic leukaemia. *Leukemia* 2017 — [PMID:28555082](https://pubmed.ncbi.nlm.nih.gov/28555082/)

**Refuting**

- Against the *sign* the flag implies rather than against the event: the ovarian data show RARG driving proliferation when present, not when lost. *Frontiers in oncology* 2022 — [PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/)

This needs reading carefully, because it is the event where the panel is closest to right and still wrong. Structural rearrangement of RARG is a well-evidenced recurrent driver — but in AML, in a group no panel assigns RARG to, and as a **fusion oncogene**, not as inactivation. A `reportDisruption` call on a gene classed TSG in an adult-solid panel would be read as loss of function. The flag might fire on the right kind of event and still be interpreted with the wrong sign, which is worse than not firing.

### deletion — mixed (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- Loss-of-function direction in mouse keratinocytes. *Oncogene* 2004 — [PMID:15094780](https://pubmed.ncbi.nlm.nih.gov/15094780/)

**Refuting**

- Overexpression, not loss, is what the ovarian data show. *Frontiers in oncology* 2022 — [PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/)

No human series reports RARG deletion as a recurrent cancer event.

## Sources

Resolved through PubMed on 2026-12-04. The OncoKB entry was read on the same date; its content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | A global study for acute myeloid leukemia with RARG rearrangement. *Blood advances* | 2023 | [PMID:36799929](https://pubmed.ncbi.nlm.nih.gov/36799929/) · [doi](https://doi.org/10.1182/bloodadvances.2022008364) |
| 2 | Identification of a novel PML-RARG fusion in acute promyelocytic leukemia. *Leukemia* | 2017 | [PMID:28555082](https://pubmed.ncbi.nlm.nih.gov/28555082/) · [doi](https://doi.org/10.1038/leu.2017.167) |
| 3 | A coding variant in RARG confers susceptibility to anthracycline-induced cardiotoxicity in childhood cancer. *Nature genetics* | 2015 | [PMID:26237429](https://pubmed.ncbi.nlm.nih.gov/26237429/) · [doi](https://doi.org/10.1038/ng.3374) |
| 4 | High expression of RARG accelerates ovarian cancer progression by regulating cell proliferation. *Frontiers in oncology* | 2022 | [PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/) · [doi](https://doi.org/10.3389/fonc.2022.1063031) |
| 5 | RARgamma acts as a tumor suppressor in mouse keratinocytes. *Oncogene* | 2004 | [PMID:15094780](https://pubmed.ncbi.nlm.nih.gov/15094780/) · [doi](https://doi.org/10.1038/sj.onc.1207682) |
| 6 | Analysis of 20 genes at chromosome band 12q13. *Genes, chromosomes & cancer* | 2013 | [PMID:23225332](https://pubmed.ncbi.nlm.nih.gov/23225332/) · [doi](https://doi.org/10.1002/gcc.22030) |
| 7 | OncoKB — RARG absent from the curated gene list (RARA present) | — | [oncokb.org](https://www.oncokb.org/gene/RARG) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "RARG",
  "hgnc_id": "HGNC:9866",
  "aliases": [
    "RARgamma",
    "RAR-gamma",
    "NR1B3",
    "RARC"
  ],
  "aliases_source": "NCBI Gene GeneID:5916, read 2026-12-04 (otheraliases via E-utilities esummary); cross-checked against HGNC:9866 via rest.genenames.org on 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "RARG has a real and recurrent driver event \u2014 RARG rearrangement defines an ATRA- and arsenic-resistant APL-like subtype of AML \u2014 but it is a fusion oncogene in a haematological setting, while the Hartwig panels list RARG only in adult solid tumours as a TSG with loss-of-function flags. In solid tumours the evidence runs both ways (tumour-suppressor in mouse keratinocytes, growth-promoting when overexpressed in ovarian cancer) and no human cohort reports recurrent somatic mutation or deletion.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "ovarian",
        "squamous skin (mouse model)"
      ],
      "note": "Genuinely bidirectional: loss of RARgamma predisposed mouse keratinocytes to Ras-induced squamous carcinoma, while high RARG expression independently predicted poor survival in ovarian cancer and knockdown suppressed proliferation and xenograft growth; no human solid-tumour cohort reports recurrent somatic RARG mutation or deletion."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia, APL-like"
      ],
      "note": "RARG rearrangement with CPSF6, NUP98, HNRNPC, HNRNPM, PML or NPM1 partners defines a distinct, ATRA- and arsenic-insensitive AML subtype with poor prognosis; this is a gain-of-function fusion and no panel in this repository lists RARG under a haematological group."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists RARG in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that RARG has no paediatric role."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic hotspot in RARG is described in any cancer. The one recurrent RARG coding variant in the literature, p.Ser427Leu (rs2229774), is a germline pharmacogenomic risk allele for anthracycline cardiotoxicity, not a somatic hotspot (PMID:26237429)."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No somatic missense evidence in solid tumours. The clinically important RARG missense variant is germline and pharmacogenomic; a somatic missense flag would not report it, and the Hartwig panels set no germline or PGX flag for this gene."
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
        "PMID:15094780"
      ],
      "refuting": [
        "PMID:36523991"
      ],
      "note": "Loss-of-function direction has support from one mouse model in one tissue: RARgamma-null keratinocytes were predisposed to v-Ha-Ras-induced squamous cell carcinoma and lost retinoic-acid-induced arrest and apoptosis. Against it, high RARG expression drives proliferation in ovarian cancer. No human truncating variant has been reported in a tumour cohort."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:36799929",
        "PMID:28555082"
      ],
      "refuting": [
        "PMID:36523991"
      ],
      "note": "Structural rearrangement of RARG is the one event with strong evidence \u2014 34 patients across 29 institutions, a distinct transcriptomic cluster, ATRA and arsenic resistance \u2014 but it is a fusion oncogene in AML, not loss of function in a solid tumour. The refuting citation is against the sign the flag implies: under a TSG class, a RARG structural call reads as inactivation, and the ovarian data show the gene driving proliferation when present rather than when lost. Right event type, wrong disease group, wrong direction."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:15094780"
      ],
      "refuting": [
        "PMID:36523991"
      ],
      "note": "Same split as truncating, and no human series reports RARG deletion as a recurrent event in any tumour type."
    }
  ],
  "panel_claims": {
    "gene": "RARG",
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
      "id": "PMID:36799929",
      "type": "publication",
      "title": "A global study for acute myeloid leukemia with RARG rearrangement.",
      "journal": "Blood advances",
      "year": 2023,
      "pmid": "36799929",
      "doi": "10.1182/bloodadvances.2022008364",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36799929/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28555082",
      "type": "publication",
      "title": "Identification of a novel PML-RARG fusion in acute promyelocytic leukemia.",
      "journal": "Leukemia",
      "year": 2017,
      "pmid": "28555082",
      "doi": "10.1038/leu.2017.167",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28555082/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26237429",
      "type": "publication",
      "title": "A coding variant in RARG confers susceptibility to anthracycline-induced cardiotoxicity in childhood cancer.",
      "journal": "Nature genetics",
      "year": 2015,
      "pmid": "26237429",
      "doi": "10.1038/ng.3374",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26237429/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36523991",
      "type": "publication",
      "title": "High expression of RARG accelerates ovarian cancer progression by regulating cell proliferation.",
      "journal": "Frontiers in oncology",
      "year": 2022,
      "pmid": "36523991",
      "doi": "10.3389/fonc.2022.1063031",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36523991/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:15094780",
      "type": "publication",
      "title": "RARgamma acts as a tumor suppressor in mouse keratinocytes.",
      "journal": "Oncogene",
      "year": 2004,
      "pmid": "15094780",
      "doi": "10.1038/sj.onc.1207682",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15094780/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23225332",
      "type": "publication",
      "title": "Analysis of 20 genes at chromosome band 12q13: RACGAP1 and MCRS1 overexpression in nonsmall-cell lung cancer.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2013,
      "pmid": "23225332",
      "doi": "10.1002/gcc.22030",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23225332/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:oncokb-RARG",
      "type": "database",
      "title": "OncoKB \u2014 RARG is absent from the curated gene list (1155 genes retrieved from allCuratedGenes on 2026-12-04), while its paralogue RARA is present. OncoKB makes no oncogene or TSG annotation for RARG.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/RARG",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
