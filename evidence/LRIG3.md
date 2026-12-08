# LRIG3 — evidence as a cancer driver

LRIG3 is a transmembrane leucine-rich-repeat and immunoglobulin-domain protein that acts as a **negative regulator of EGFR signalling**. Everything published about it in cancer points the same way: knocking it down makes glioma cells proliferate faster, putting it back arrests them in G0/G1 and kills them, its soluble ectodomain blocks the M2 polarisation of tumour-associated macrophages and suppresses tumour growth, and high LRIG3 expression predicts *good* prognosis in glioma. Four Hartwig adult solid panels nonetheless call LRIG3 **ONCO**, and version 3.0.0 adds `reportHighExpression=TRUE` — a flag whose plain reading is "a lot of this gene is bad news". The literature says the opposite. The ITCC paediatric panel calls it TSG, which is the direction the evidence supports, and attaches four flags that nothing supports. The one genuinely oncogenic context for the locus is that LRIG3 is a 5' fusion partner of ROS1 in non-small-cell lung cancer — and in that event the oncogene is ROS1, not LRIG3, and no adult panel here sets a flag that would catch it.

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 5

## Panel claims

`gene_context.py` reports that the panels do not agree on this gene's class, and the split runs along the group boundary — the same shape as EPOR, and with the same kind of problem underneath.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | hotspot; plus expression on 3.0.0 only |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | hotspot, missense, truncating, disruption |

LRIG3 is absent from Hartwig_AS 5.34, from TSO500_AS 2.3.0 and from the IntOGen haematological panel. So in the Hartwig adult solid line it persisted across four versions — gaining a flag at 3.0.0 — and was then dropped.

## Gene class by cancer type

### Adult solid tumours — the panels say ONCO; the evidence says TSG

No publication was found in which LRIG3 acts as an oncogene. What was found is a consistent body of loss-of-function-is-worse work, concentrated in glioma:

- Transducing LRIG3 into glioblastoma cells inhibited growth in vitro and in vivo, promoted apoptosis, and restrained invasion and migration; LRIG3 negatively regulated the EGFR signalling pathway, and inhibiting EGFR reduced the effects of LRIG3 knockdown on proliferation. The paper's title states the conclusion: LRIG3 is "a potent tumor suppressor" ([PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/)). The same paper notes that LRIG3 maps to 12q13.2, "a region that is frequently deleted in a subset of glioblastoma multiforme".
- Overexpressing LRIG3 in U87 and U251 glioma cells arrested the cell cycle in G0/G1 and significantly promoted apoptosis ([PMID:22038358](https://pubmed.ncbi.nlm.nih.gov/22038358/)).
- Silencing LRIG3 by RNAi in GL15 glioma cells raised the proliferation rate and suppressed apoptosis ([PMID:19224171](https://pubmed.ncbi.nlm.nih.gov/19224171/)).
- Glioma-derived soluble LRIG3 blocks the M2 polarisation of tumour-associated macrophages via NETO2 and inhibits tumour growth, and **high expression of LRIG3 predicts a good prognosis in patients with glioma** ([PMID:36639372](https://pubmed.ncbi.nlm.nih.gov/36639372/)).

The one counterweight found is indirect and concerns a circular RNA rather than the protein: circ_LRIG3 is upregulated in hepatocellular carcinoma tissues and cells, and knocking it down suppressed proliferation, migration and invasion and blocked xenograft growth — acting by sponging miR-449a to raise RNF38 ([PMID:33880997](https://pubmed.ncbi.nlm.nih.gov/33880997/)). A circRNA derived from a locus is not the same entity as the gene's protein product, and nothing in a DNA-level driver panel distinguishes the two; this does not support an ONCO call on LRIG3 coding events.

The class recorded here for adult solid tumours is therefore `tsg`, with `low` confidence — low because the supporting work is small-scale cell-line and xenograft biology rather than cohort genomics, and because a striking proportion of it comes from one group at Tongji Hospital, Wuhan (Lei, Guo, Wang and colleagues appear on [PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/), [PMID:22038358](https://pubmed.ncbi.nlm.nih.gov/22038358/), [PMID:19224171](https://pubmed.ncbi.nlm.nih.gov/19224171/) and [PMID:36639372](https://pubmed.ncbi.nlm.nih.gov/36639372/)). The direction is consistent; the independence is not what four papers would normally imply.

### Haematological — not reviewed

No panel in this repository lists LRIG3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LRIG3 has no haematological role.

### Paediatric — TSG (low confidence), but no paediatric evidence

ITCC_PEAD has the direction right and the evidence absent. No paediatric cancer cohort or paediatric functional study of LRIG3 was found; the entire tumour-suppressor literature is adult glioma cell-line and xenograft work. LRIG3 is not named among the findings reported in the abstract of the 961-tumour childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). Every paediatric flag below is therefore `untested` in that group even where the adult direction is clear.

## Events

### expression — refuting (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- High expression of LRIG3 predicts a good prognosis in patients with glioma; soluble LRIG3 blocks M2 polarisation of tumour-associated macrophages and inhibits tumour growth — [PMID:36639372](https://pubmed.ncbi.nlm.nih.gov/36639372/)
- Overexpressing LRIG3 in two glioma cell lines arrested the cell cycle in G0/G1 and significantly promoted apoptosis — [PMID:22038358](https://pubmed.ncbi.nlm.nih.gov/22038358/)
- Transduced LRIG3 inhibited glioblastoma growth in vitro and in vivo and restrained invasion and migration, acting by attenuating EGFR signalling — [PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/)

**This is the sign error in this file.** `reportHighExpression=TRUE` under `likelihoodType=ONCO` asserts that abundant LRIG3 is a driver event. Three publications — including one with explicit survival data — report that abundant LRIG3 restrains growth, suppresses invasion, promotes apoptosis and goes with better outcome. If anything about LRIG3 expression were worth reporting, it would be *low* expression, not high. Hartwig_AS 3.0.0 is the only panel that sets this flag, and it was added at 3.0.0 rather than inherited.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No recurrent somatic LRIG3 hotspot residue has been published in any cancer. Searching LRIG3 against `cancer`, `tumor`, `carcinoma`, `glioma` and `suppressor` returns sixteen papers in total, none of them a mutation cohort. This is the only flag the Hartwig adult panels set for versions 2.0.0 to 2.3.0, and it has nothing behind it. LRIG3 is a long, broadly expressed cell-surface gene, which is the profile most likely to reach significance by artefact in a frequency-based driver analysis ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Flags: `reportMissense` · Groups: paediatric

**Supporting / Refuting**

- None found either way.

No study reporting recurrent or functionally characterised somatic LRIG3 missense variants in cancer was found.

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting / Refuting**

- None found either way in cancer cohorts.

Mechanistically a truncating LRIG3 allele is the event the functional literature would predict to matter — losing a negative regulator of EGFR is exactly what the knockdown experiments model ([PMID:19224171](https://pubmed.ncbi.nlm.nih.gov/19224171/), [PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/)). But no cohort reporting recurrent truncating LRIG3 mutations in tumours was found, so this is coherent-but-untested rather than supported. Note that ITCC_PEAD, the panel that calls LRIG3 TSG, is the only one that sets it.

### disruption — mixed (low)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- LRIG3 is one of the recurrent 5' fusion partners of ROS1 in non-small-cell lung cancer, in a fusion class that drives roughly 1–2% of NSCLC and is treatable with crizotinib and other ROS1 inhibitors — [PMID:28465216](https://pubmed.ncbi.nlm.nih.gov/28465216/)

**Refuting**

- The same source makes clear the oncogenic activity belongs to the ROS1 kinase domain; the 5' partner contributes promoter and, for some partners, dimerisation — LRIG3 is not the driver in a LRIG3-ROS1 fusion — [PMID:28465216](https://pubmed.ncbi.nlm.nih.gov/28465216/)

`mixed` for a specific reason: a structural event disrupting LRIG3 is genuinely clinically important when it is a LRIG3–ROS1 fusion, and genuinely uninformative about LRIG3 itself. The citation is a review rather than a primary cohort; the primary NSCLC fusion-screening literature was searched and the ROS1 partner list was not recoverable from the abstracts available, so this rests on review-level evidence and should be treated accordingly.

The practical point for the panels is the inverse of the usual one: **the only LRIG3 event with established clinical consequence is a structural rearrangement, and the four adult solid panels do not flag disruption at all.** Only the paediatric panel does, under a TSG label, which would route the finding to loss-of-function interpretation rather than to a ROS1 fusion call.

## Evidence against

Searched deliberately, and the result is unusual: the refuting evidence here argues against the *panels*, not against the gene. `LRIG3[Title]` returns 32 papers in total — a small literature — of which 16 touch cancer at all. None describes LRIG3 as an oncogene. Searches combining LRIG3 with `fusion`, `NTRK1` and `rearrangement` returned five papers, of which the material one is the ROS1 fusion-partner review ([PMID:28465216](https://pubmed.ncbi.nlm.nih.gov/28465216/)).

No publication arguing that LRIG3 is *not* a tumour suppressor was found, with the single qualification of the hepatocellular circRNA work ([PMID:33880997](https://pubmed.ncbi.nlm.nih.gov/33880997/)), which concerns a different molecular species.

For the adult `reportSomaticHotspot` claim the artefact argument applies with full force ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)): no recurrence claim for LRIG3 appears anywhere in the published literature, so whatever placed this gene on the adult panel was not a published cohort finding, and a long broadly-expressed gene reaching significance in a frequency-based scan is the textbook false positive that paper was written about.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | LRIG3 modulates proliferation, apoptosis and invasion of glioblastoma cells as a potent tumor suppressor. *Journal of the neurological sciences* | 2015 | [PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/) · [doi](https://doi.org/10.1016/j.jns.2015.02.015) |
| 2 | Glioma-derived LRIG3 interacts with NETO2 in tumor-associated macrophages to modulate microenvironment and suppress tumor growth. *Cell death & disease* | 2023 | [PMID:36639372](https://pubmed.ncbi.nlm.nih.gov/36639372/) · [doi](https://doi.org/10.1038/s41419-023-05555-z) |
| 3 | Effect of over-expressed LRIG3 on cell cycle and survival of glioma cells. *Journal of Huazhong University of Science and Technology. Medical sciences* | 2011 | [PMID:22038358](https://pubmed.ncbi.nlm.nih.gov/22038358/) · [doi](https://doi.org/10.1007/s11596-011-0579-9) |
| 4 | Effects of RNAi-mediated gene silencing of LRIG3 expression on cell cycle and survival of glioma cells. *Journal of Huazhong University of Science and Technology. Medical sciences* | 2009 | [PMID:19224171](https://pubmed.ncbi.nlm.nih.gov/19224171/) · [doi](https://doi.org/10.1007/s11596-009-0119-z) |
| 5 | ROS1 protein-tyrosine kinase inhibitors in the treatment of ROS1 fusion protein-driven non-small cell lung cancers. *Pharmacological research* | 2017 | [PMID:28465216](https://pubmed.ncbi.nlm.nih.gov/28465216/) · [doi](https://doi.org/10.1016/j.phrs.2017.04.022) |
| 6 | circ_LRIG3 contributes to the progression of hepatocellular carcinoma by elevating RNF38 via sponging miR-449a. *General physiology and biophysics* | 2021 | [PMID:33880997](https://pubmed.ncbi.nlm.nih.gov/33880997/) · [doi](https://doi.org/10.4149/gpb_2020044) |
| 7 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "LRIG3",
  "hgnc_id": "",
  "aliases": [
    "LIG3"
  ],
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "Every functional publication found describes LRIG3 as a tumour suppressor that attenuates EGFR signalling: knockdown accelerates glioma proliferation, enforced expression causes G0/G1 arrest and apoptosis, soluble LRIG3 suppresses tumour growth, and high LRIG3 expression predicts good prognosis in glioma. Four Hartwig adult solid panels nonetheless call it ONCO, and 3.0.0 adds reportHighExpression - a flag whose sign is the opposite of the published association. The paediatric panel's TSG call is the right direction; the one clinically important LRIG3 event, a LRIG3-ROS1 fusion, is flagged by no adult panel and is driven by ROS1, not LRIG3.",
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
        "glioblastoma",
        "glioma",
        "non-small-cell lung cancer (as ROS1 fusion partner only)"
      ],
      "note": "The panels call LRIG3 ONCO; no publication supporting that was found. Transduced LRIG3 inhibits glioblastoma growth in vitro and in vivo by attenuating EGFR signalling, overexpression arrests the cell cycle and promotes apoptosis, RNAi knockdown raises proliferation, and high LRIG3 goes with better glioma survival. Confidence is low because the work is small-scale cell-line and xenograft biology rather than cohort genomics, and because four of the key papers share authors from one Wuhan neurosurgery group."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists LRIG3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LRIG3 has no haematological role."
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
      "note": "ITCC_PEAD has the direction right and the evidence absent. No paediatric cancer cohort or paediatric functional study of LRIG3 was found; the entire tumour-suppressor literature is adult glioma cell-line and xenograft work, and LRIG3 is not named among the findings reported in the abstract of the 961-tumour childhood cancer landscape."
    }
  ],
  "events": [
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:36639372",
        "PMID:22038358",
        "PMID:25708990"
      ],
      "note": "The sign error: reportHighExpression=TRUE under likelihoodType=ONCO asserts that abundant LRIG3 is a driver event, but high LRIG3 expression predicts good prognosis in glioma, enforced overexpression arrests glioma cells in G0/G1 and promotes apoptosis, and transduced LRIG3 inhibits glioblastoma growth in vivo. If any LRIG3 expression state were worth reporting it would be low expression. This flag was added at Hartwig_AS 3.0.0 and is the most actionable single finding for this gene."
    },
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
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic LRIG3 hotspot residue has been published in any cancer. LRIG3 combined with cancer, tumor, carcinoma, glioma and suppressor returns sixteen papers in total and none is a mutation cohort. This is the only flag the Hartwig adult panels set for versions 2.0.0 to 2.3.0, and it has nothing behind it; a long, broadly expressed cell-surface gene is the profile most likely to reach significance by artefact in a frequency-based driver scan."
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
      "note": "No study reporting recurrent or functionally characterised somatic LRIG3 missense variants in cancer was found."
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
      "note": "Mechanistically the event the functional literature would predict to matter - losing a negative regulator of EGFR is what the knockdown experiments model - but no cohort reporting recurrent truncating LRIG3 mutations in tumours was found, so this is coherent but untested. ITCC_PEAD, the panel that calls LRIG3 TSG, is the only one that sets it."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:28465216"
      ],
      "refuting": [
        "PMID:28465216"
      ],
      "note": "Mixed for a specific reason: LRIG3 is one of the recurrent 5' fusion partners of ROS1 in non-small-cell lung cancer, a directly actionable fusion class, but the oncogenic activity belongs to the ROS1 kinase domain and LRIG3 is not the driver. The citation is a review rather than a primary cohort; the primary fusion-screening literature was searched and the partner list was not recoverable from available abstracts. The practical point is inverted from the usual one: the only LRIG3 event with established clinical consequence is a structural rearrangement, and the four adult solid panels do not flag disruption at all."
    }
  ],
  "panel_claims": {
    "gene": "LRIG3",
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
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "TRUE"
            }
          },
          {
            "event": "expression",
            "label": "Expression outlier",
            "columns": {
              "reportHighExpression": "TRUE"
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
          "hotspot",
          "expression"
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
          "hotspot",
          "missense",
          "truncating",
          "disruption"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:25708990",
      "type": "publication",
      "title": "LRIG3 modulates proliferation, apoptosis and invasion of glioblastoma cells as a potent tumor suppressor.",
      "journal": "Journal of the neurological sciences",
      "year": 2015,
      "pmid": "25708990",
      "doi": "10.1016/j.jns.2015.02.015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25708990/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:36639372",
      "type": "publication",
      "title": "Glioma-derived LRIG3 interacts with NETO2 in tumor-associated macrophages to modulate microenvironment and suppress tumor growth.",
      "journal": "Cell death & disease",
      "year": 2023,
      "pmid": "36639372",
      "doi": "10.1038/s41419-023-05555-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36639372/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:22038358",
      "type": "publication",
      "title": "Effect of over-expressed LRIG3 on cell cycle and survival of glioma cells.",
      "journal": "Journal of Huazhong University of Science and Technology. Medical sciences = Hua zhong ke ji da xue xue bao. Yi xue Ying De wen ban = Huazhong keji daxue xuebao. Yixue Yingdewen ban",
      "year": 2011,
      "pmid": "22038358",
      "doi": "10.1007/s11596-011-0579-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22038358/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:19224171",
      "type": "publication",
      "title": "Effects of RNAi-mediated gene silencing of LRIG3 expression on cell cycle and survival of glioma cells.",
      "journal": "Journal of Huazhong University of Science and Technology. Medical sciences = Hua zhong ke ji da xue xue bao. Yi xue Ying De wen ban = Huazhong keji daxue xuebao. Yixue Yingdewen ban",
      "year": 2009,
      "pmid": "19224171",
      "doi": "10.1007/s11596-009-0119-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19224171/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28465216",
      "type": "publication",
      "title": "ROS1 protein-tyrosine kinase inhibitors in the treatment of ROS1 fusion protein-driven non-small cell lung cancers.",
      "journal": "Pharmacological research",
      "year": 2017,
      "pmid": "28465216",
      "doi": "10.1016/j.phrs.2017.04.022",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28465216/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:33880997",
      "type": "publication",
      "title": "circ_LRIG3 contributes to the progression of hepatocellular carcinoma by elevating RNF38 via sponging miR-449a.",
      "journal": "General physiology and biophysics",
      "year": 2021,
      "pmid": "33880997",
      "doi": "10.4149/gpb_2020044",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33880997/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
