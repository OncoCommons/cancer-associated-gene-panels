# HDAC2 — evidence as a cancer driver

HDAC2 (HGNC:4853, histone deacetylase 2, 6q21) is a class I histone deacetylase and a core component of the Sin3, NuRD and CoREST transcriptional repressor complexes. The four Hartwig adult solid panels call it a tumour suppressor and flag missense, truncating, disruption and deletion; the ITCC paediatric panel calls it an oncogene and flags six events including both amplification and deletion. The panels disagree with each other, and the literature genuinely supports both readings — in the same tumour type. Truncating frameshifts in an exon-1 poly(A) tract inactivate HDAC2 in microsatellite-unstable colorectal and endometrial cancers, which is tumour suppressor behaviour; and HDAC2 is induced by loss of APC, over-expressed in the majority of human colon cancers, and required to keep colon cancer cells from apoptosis, which is oncogene behaviour. The honest answer is `contested`. The sharper finding is narrower: almost every event either panel flags beyond *truncating* has no published support at all, and the recurrence of the truncating event may be a consequence of mismatch-repair failure rather than selection for it.

**Verdict:** `contested` · **Reviewed:** 2026-12-02 · **Panels listing it:** 5

## Panel claims

`gene_context.py` reports the class disagreement explicitly. It is the most interesting thing on the page.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0, 2.2.0, 2.3.0, 3.0.0 | TSG | missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification, deletion |

HDAC2 was **added** at Hartwig_AS 2.0.0 — it is absent from 5.34 and from TSO500_AS 2.3.0 — and the flags have been stable since. The paediatric panel flags `reportDeletion` and `reportNonsense` while calling the gene `ONCO`, which is internally inconsistent before any literature is consulted: those are loss events.

## Gene class by cancer type

### Adult solid tumours — ONCO and TSG both supported (low confidence); the panels say TSG

The tumour-suppressor case is the better-known one and it is specific. Truncating mutations in HDAC2 were identified in sporadic carcinomas with microsatellite instability and in tumours from individuals with hereditary non-polyposis colorectal cancer; the frameshift causes loss of HDAC2 protein expression and of enzymatic activity, and renders cells resistant to the antiproliferative and proapoptotic effects of HDAC inhibitors [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/). The mutation has a transcriptional consequence: HDAC2-mutant MSI colorectal lines show a distinct expression signature with up-regulation of tyrosine kinases, cell-cycle mediators and angiogenic factors, loss of HDAC2 recruitment and gain of H4 hyperacetylation at those promoters, all reversible by transfecting wild-type HDAC2 [PMID:18264134](https://pubmed.ncbi.nlm.nih.gov/18264134/). An independent study put the frequency at 43% of MSI colon cancers versus 7% of microsatellite-stable ones, with mutation associated with complete or regional loss of HDAC2 protein, and showed the functional consequence runs through APAF1 [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/).

The oncogene case is equally concrete and sits in the same organ. HDAC2 expression is *induced* by loss of the APC tumour suppressor, in a Wnt- and c-Myc-dependent manner; HDAC2 is increased in the majority of human colon cancer explants and in the mucosa and polyps of APC-deficient mice; HDAC2 is required for, and sufficient on its own to prevent, apoptosis of colonic cancer cells; and interfering with HDAC2 using valproic acid largely diminishes adenoma formation in APC-min mice [PMID:15144953](https://pubmed.ncbi.nlm.nih.gov/15144953/). Protein-level work also finds HDAC2 among the markers distinguishing aneuploid from diploid colorectal cancers, with aneuploidy carrying the poorer prognosis [PMID:21290163](https://pubmed.ncbi.nlm.nih.gov/21290163/).

These are not irreconcilable — HDAC2 is plausibly dose-sensitive and context-dependent, and a repressor can be required in one lineage state and dispensable or constraining in another — but no publication found in this review reconciles them, so the file records both rather than choosing.

### Haematological — not reviewed

No panel in this repository lists HDAC2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that HDAC2 has no haematological role.

### Paediatric — ONCO (low confidence); matches the panel, but for the wrong kind of reason

The paediatric evidence exists and points to `ONCO`, but it is entirely functional and therapeutic, not genomic. In MYCN-amplified neuroblastoma, MYCN recruits HDAC2 to the miR-183 promoter and the two jointly repress a tumour-suppressive microRNA; HDAC2 depletion induces miR-183 and HDAC2 over-expression counteracts that induction [PMID:23625969](https://pubmed.ncbi.nlm.nih.gov/23625969/). Selective HDAC1/HDAC2 inhibition, by small molecule or by RNA interference, induces differentiation and decreases viability in neuroblastoma cell lines [PMID:23706636](https://pubmed.ncbi.nlm.nih.gov/23706636/). Both say HDAC2 is a dependency in neuroblastoma. Neither reports a recurrent somatic HDAC2 alteration in any paediatric tumour, which is what the panel's six event flags assert is worth reporting.

## Events

### truncating — mixed (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- Truncating HDAC2 mutations in MSI carcinomas and HNPCC tumours cause loss of protein and enzymatic activity, and confer resistance to HDAC inhibition. *Nature Genetics* 2006 — [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/)
- HDAC2-truncated cells derepress tyrosine kinase, cell-cycle and angiogenic genes, reversibly on wild-type transfection. *Oncogene* 2008 — [PMID:18264134](https://pubmed.ncbi.nlm.nih.gov/18264134/)
- Poly(A) frameshifts in 43% of MSI colon cancers versus 7% of MSS, with tumour-specific loss of HDAC2 protein and APAF1-mediated apoptotic resistance. *Gastroenterology* 2008 — [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/)

**Refuting**

- The same study states that HDAC2 inactivation is "a consequence of epigenetic MLH1 inactivation leading to MSI" — that is, downstream of the mismatch-repair defect rather than independently selected. *Gastroenterology* 2008 — [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/)

The one paper is cited on both sides deliberately, because it carries the strongest frequency data *and* the strongest reason to doubt the inference. A homopolymer tract in a coding exon mutates at high rate once mismatch repair fails, so a high frequency in MSI tumours is expected whether or not the loss confers any advantage; the 43% versus 7% contrast is exactly what a hypermutable tract looks like. What the truncation demonstrably does is change drug response (resistance to HDAC inhibitors, loss of APAF1 induction), which is a real reason to report it even if it turns out not to be a selected driver event. Reporting the event is defensible; reading it as proof that HDAC2 is a tumour suppressor is a step further than the data go.

### hotspot — mixed (low)

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting**

- The HDAC2 lesion is positionally recurrent: a frameshift in the exon-1 poly(A) tract, at the same place in tumour after tumour. *Nature Genetics* 2006 — [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/)

**Refuting**

- That recurrence is attributed to mismatch-repair failure at a homopolymer run rather than to selection at a functional site. *Gastroenterology* 2008 — [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/)

Both of these are adult colorectal and endometrial findings. The panel that sets `reportSomaticHotspot` for HDAC2 is the paediatric one, where microsatellite instability is uncommon, and this review found no paediatric study reporting a recurrent HDAC2 position at all. The flag is at best borrowed from an adult, MSI-specific observation.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Every published HDAC2 mutation finding this review located is a frameshift indel in the exon-1 poly(A) tract. No publication reporting recurrent or functionally characterised HDAC2 *missense* variants in any tumour type was found. The flag is set by all five panels and is supported by none of the literature behind the gene's inclusion.

### disruption — untested (moderate)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No publication describing structural disruption of the HDAC2 gene body as a driver event was found. Mechanistically it would be consistent with the truncating story — disruption removes the protein, as the frameshift does — but consistency is not evidence, and nobody appears to have reported it.

### deletion — untested (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Searches for HDAC2 with amplification, deletion or copy number in the title returned no study of HDAC2 copy number in tumours; the hits were unrelated papers that merely mention the protein. Note also that the paediatric panel sets `reportDeletion=TRUE` while calling the gene `ONCO`.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No study of focal HDAC2 amplification was found. The paediatric oncogene case rests on expression and dependency (PMID:23625969, PMID:23706636), neither of which involves a copy-number gain of HDAC2.

## Evidence against

Searched deliberately. PubMed was queried for HDAC2 with *truncating mutation*, with *mutation* and microsatellite instability, with *colorectal*, with *overexpression*/*expression*, with *amplification*, *deletion* and *copy number*, and with paediatric tumour types; the standard significance-artefact argument was also considered [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/).

Three genuine negatives came out of it. First, the strongest frequency study for the truncating event frames that event as downstream of MSI rather than independently selected (PMID:18834886) — the nearest thing in this file to a published passenger argument. Second, a substantial body of work in the same tumour type argues the opposite direction of effect entirely, with HDAC2 up-regulated and required (PMID:15144953). Third, the absence is informative: missense, disruption, deletion and amplification of HDAC2 are flagged by panels in this repository and, as far as this review can establish, have never been reported as driver events by anyone.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | A truncating mutation of HDAC2 in human cancers confers resistance to histone deacetylase inhibition *Nature Genetics* | 2006 | [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/) · [doi](https://doi.org/10.1038/ng1773) |
| 2 | Transforming pathways unleashed by a HDAC2 mutation in human cancer *Oncogene* | 2008 | [PMID:18264134](https://pubmed.ncbi.nlm.nih.gov/18264134/) · [doi](https://doi.org/10.1038/onc.2008.31) |
| 3 | An inactivating mutation in HDAC2 leads to dysregulation of apoptosis mediated by APAF1 *Gastroenterology* | 2008 | [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/) · [doi](https://doi.org/10.1053/j.gastro.2008.07.078) |
| 4 | Induction of HDAC2 expression upon loss of APC in colorectal tumorigenesis *Cancer Cell* | 2004 | [PMID:15144953](https://pubmed.ncbi.nlm.nih.gov/15144953/) · [doi](https://doi.org/10.1016/s1535-6108(04)00114-x) |
| 5 | HDAC2 and TXNL1 distinguish aneuploid from diploid colorectal cancers *Cellular and Molecular Life Sciences* | 2011 | [PMID:21290163](https://pubmed.ncbi.nlm.nih.gov/21290163/) · [doi](https://doi.org/10.1007/s00018-011-0628-3) |
| 6 | MYCN and HDAC2 cooperate to repress miR-183 signaling in neuroblastoma *Nucleic Acids Research* | 2013 | [PMID:23625969](https://pubmed.ncbi.nlm.nih.gov/23625969/) · [doi](https://doi.org/10.1093/nar/gkt346) |
| 7 | Selective HDAC1/HDAC2 inhibitors induce neuroblastoma differentiation *Chemistry & Biology* | 2013 | [PMID:23706636](https://pubmed.ncbi.nlm.nih.gov/23706636/) · [doi](https://doi.org/10.1016/j.chembiol.2013.03.020) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "HDAC2",
  "hgnc_id": "HGNC:4853",
  "aliases": [
    "RPD3",
    "YAF1",
    "KDAC2"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "contested",
  "summary": "HDAC2 has published support for both panel calls in the same tumour type: inactivating poly(A) frameshifts in microsatellite-unstable colorectal and endometrial cancer (TSG) against APC-loss-driven induction, over-expression in most colon cancers and an anti-apoptotic requirement (ONCO). The recurrent truncation may also be a consequence of mismatch-repair failure rather than selection, and the missense, disruption, deletion and amplification flags have no published support at all.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "colorectal (microsatellite-unstable)",
        "endometrial",
        "HNPCC-associated"
      ],
      "note": "Both classes have direct published support in colorectal cancer - inactivating exon-1 poly(A) frameshifts with loss of protein and activity on one side, APC-loss-driven induction with over-expression in most colon cancers and a demonstrated anti-apoptotic requirement on the other - and no publication found here reconciles them."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists HDAC2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that HDAC2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "neuroblastoma"
      ],
      "note": "The paediatric evidence is functional and therapeutic rather than genomic: HDAC2 is recruited by MYCN to repress miR-183 in neuroblastoma, and selective HDAC1/2 inhibition induces differentiation - but no recurrent somatic HDAC2 alteration has been reported in any paediatric tumour."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:16642021",
        "PMID:18264134",
        "PMID:18834886"
      ],
      "refuting": [
        "PMID:18834886"
      ],
      "note": "Exon-1 poly(A) frameshifts are frequent in MSI colorectal and endometrial cancer, abolish HDAC2 protein and activity, derepress tumour-promoting genes and change HDAC-inhibitor response - but the primary frequency study attributes the inactivation to MLH1 silencing and MSI rather than to independent selection, which is the shape of a hypermutable passenger."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:16642021"
      ],
      "refuting": [
        "PMID:18834886"
      ],
      "note": "The HDAC2 lesion is positionally recurrent (the exon-1 poly(A) tract) but the recurrence is attributed to homopolymer slippage under mismatch-repair failure; both observations are adult and MSI-specific, and no paediatric study reporting a recurrent HDAC2 position was found."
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
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Every published HDAC2 mutation finding located here is a frameshift indel; no recurrent or functionally characterised HDAC2 missense variant has been reported in any tumour type, yet all five panels set the flag."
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
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication describes structural disruption of the HDAC2 gene body as a driver event; it would be mechanistically consistent with the truncating story, but consistency is not evidence."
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
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Title searches for HDAC2 with deletion or copy number returned no study of HDAC2 copy number in tumours; the paediatric panel additionally sets this loss flag while calling the gene ONCO."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No study of focal HDAC2 amplification was found; the paediatric oncogene case rests on expression and dependency work, neither of which involves a copy-number gain."
    }
  ],
  "panel_claims": {
    "gene": "HDAC2",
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
      "id": "PMID:16642021",
      "type": "publication",
      "title": "A truncating mutation of HDAC2 in human cancers confers resistance to histone deacetylase inhibition.",
      "journal": "Nature genetics",
      "year": 2006,
      "pmid": "16642021",
      "doi": "10.1038/ng1773",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16642021/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18264134",
      "type": "publication",
      "title": "Transforming pathways unleashed by a HDAC2 mutation in human cancer.",
      "journal": "Oncogene",
      "year": 2008,
      "pmid": "18264134",
      "doi": "10.1038/onc.2008.31",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18264134/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18834886",
      "type": "publication",
      "title": "An inactivating mutation in HDAC2 leads to dysregulation of apoptosis mediated by APAF1.",
      "journal": "Gastroenterology",
      "year": 2008,
      "pmid": "18834886",
      "doi": "10.1053/j.gastro.2008.07.078",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18834886/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15144953",
      "type": "publication",
      "title": "Induction of HDAC2 expression upon loss of APC in colorectal tumorigenesis.",
      "journal": "Cancer cell",
      "year": 2004,
      "pmid": "15144953",
      "doi": "10.1016/s1535-6108(04)00114-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15144953/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21290163",
      "type": "publication",
      "title": "HDAC2 and TXNL1 distinguish aneuploid from diploid colorectal cancers.",
      "journal": "Cellular and molecular life sciences : CMLS",
      "year": 2011,
      "pmid": "21290163",
      "doi": "10.1007/s00018-011-0628-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21290163/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23625969",
      "type": "publication",
      "title": "MYCN and HDAC2 cooperate to repress miR-183 signaling in neuroblastoma.",
      "journal": "Nucleic acids research",
      "year": 2013,
      "pmid": "23625969",
      "doi": "10.1093/nar/gkt346",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23625969/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23706636",
      "type": "publication",
      "title": "Selective HDAC1/HDAC2 inhibitors induce neuroblastoma differentiation.",
      "journal": "Chemistry & biology",
      "year": 2013,
      "pmid": "23706636",
      "doi": "10.1016/j.chembiol.2013.03.020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23706636/",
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
