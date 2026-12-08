# PDGFB — evidence as a cancer driver

PDGFB encodes the platelet-derived growth factor B chain, the c-sis proto-oncogene. Unlike most of the genes reviewed in this series, it has a genuine, specific, functionally understood and therapeutically actionable driver lesion: the **COL1A1-PDGFB fusion** of dermatofibrosarcoma protuberans and its juvenile form, giant cell fibroblastoma. The fusion deletes PDGFB exon 1 and places exon 2 under the COL1A1 promoter, releasing the growth factor from its normal regulation; the tumour then drives itself by autocrine stimulation of the PDGF receptor, and it responds to imatinib. The question for these panels is therefore not whether PDGFB is a driver — it is — but whether the events they flag can see the event that matters. **No panel in this repository flags a fusion.** The Hartwig adult panels flag amplification and high expression; the ITCC paediatric panel flags hotspot, missense, disruption, amplification and deletion. Two of those are reasonable proxies for the fusion, two have no cancer literature behind them, and one — missense — will preferentially surface germline loss-of-function alleles that cause a neurological disease, not a tumour.

**Verdict:** `established` · **Reviewed:** 2026-12-03 · **Panels listing it:** 5

## Panel claims

`gene_context.py` reports no class disagreement: every panel calls PDGFB ONCO, which is correct. The disagreement is about events.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 | ONCO | amplification |
| `adult_solid` | Hartwig_AS 3.0.0 | ONCO | amplification, expression |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, disruption, amplification, deletion |

PDGFB is absent from Hartwig_AS 5.34 (2024-08-26) and was added at 2.0.0 (2025-04-10). It is absent from TSO500_AS 2.3.0 and from the IntOGen haematological panel.

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence)

PDGFB was identified as an oncogene before it was given this symbol. The transforming protein of the simian sarcoma virus onc gene **v-sis** was shown to derive from the same or a closely related cellular gene as human platelet-derived growth factor, and the authors proposed that v-sis transforms cells through constitutive expression of a protein functionally equivalent to a factor normally active only transiently during growth ([PMID:6304883](https://pubmed.ncbi.nlm.nih.gov/6304883/)). That 1983 prediction — transformation by failure to switch the growth factor off — is exactly the mechanism the human tumour lesion turned out to use.

Dermatofibrosarcoma protuberans carries either a reciprocal t(17;22)(q22;q13) or supernumerary ring chromosomes derived from that translocation; both fuse PDGFB to COL1A1, and the fusion deletes PDGFB exon 1, releasing the growth factor from its normal regulation ([PMID:8988177](https://pubmed.ncbi.nlm.nih.gov/8988177/)). The breakpoint in PDGFB is remarkably constant — it always places exon 2 under the COL1A1 promoter — while the COL1A1 breakpoint varies across exons 6 to 49; PDGFB is proposed to act as a mitogen in DFSP cells by autocrine stimulation of the PDGF receptor ([PMID:12661001](https://pubmed.ncbi.nlm.nih.gov/12661001/)).

The therapeutic consequence is the strongest kind of confirmation. In fifteen patients with locally advanced, inoperable or metastatic DFSP treated with imatinib, ten (67%) had partial responses, two had stable disease, 2-year progression-free survival was 60% and 2-year overall survival 78%; seven patients went on to resection of residual disease and remained disease-free ([PMID:20569296](https://pubmed.ncbi.nlm.nih.gov/20569296/)). A PDGF-receptor inhibitor shrinks tumours whose only recurrent lesion is a PDGFB fusion.

One caveat worth recording: approximately 8% of DFSP cases do not carry the COL1A1-PDGFB fusion, which suggests other genes in a subset ([PMID:12661001](https://pubmed.ncbi.nlm.nih.gov/12661001/)).

### Haematological — not reviewed

No panel in this repository lists PDGFB in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PDGFB has no haematological role.

### Paediatric — ONCO (high confidence)

Same gene, same fusion, different cytogenetic form. Giant cell fibroblastoma, the juvenile form of DFSP, carries the same COL1A1-PDGFB fusion ([PMID:8988177](https://pubmed.ncbi.nlm.nih.gov/8988177/)). The form it takes is age-dependent in a way that matters directly for which flag will fire: rings have been observed mainly in adults, whereas **translocations have been reported in all paediatric cases** ([PMID:12661001](https://pubmed.ncbi.nlm.nih.gov/12661001/)). The ITCC panel's `reportDisruption` is therefore the right flag for the paediatric presentation, and the Hartwig panels' `reportAmplification` is — probably by accident — a reasonable proxy for the adult one.

## Events

### disruption — supporting (high)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- The defining lesion of DFSP and giant cell fibroblastoma is a structural rearrangement, t(17;22)(q22;q13), fusing COL1A1 to PDGFB — [PMID:8988177](https://pubmed.ncbi.nlm.nih.gov/8988177/)
- Translocations rather than rings are reported in all paediatric cases, so in the paediatric setting this is the form the lesion takes — [PMID:12661001](https://pubmed.ncbi.nlm.nih.gov/12661001/)

**Refuting**

- None found.

The best-supported flag for this gene on any panel, and only the paediatric panel sets it.

### expression — supporting (high)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- The fusion's mechanism *is* deregulated expression: it deletes PDGFB exon 1 and releases the growth factor from its normal regulation — [PMID:8988177](https://pubmed.ncbi.nlm.nih.gov/8988177/)
- PDGFB is proposed to act as a mitogen in DFSP cells by autocrine stimulation of the PDGF receptor — [PMID:12661001](https://pubmed.ncbi.nlm.nih.gov/12661001/)
- The founding observation for the whole gene: v-sis transforms cells by constitutive expression of a PDGF-like protein — [PMID:6304883](https://pubmed.ncbi.nlm.nih.gov/6304883/)

**Refuting**

- None found.

Unusually for the `reportHighExpression` flags reviewed in this series, this one tracks the published mechanism rather than standing in for it. High PDGFB expression in a fibrohistiocytic skin lesion is the direct functional read-out of a COL1A1-PDGFB fusion. It will not tell you the fusion is there, but it is measuring the right thing.

### amplification — supporting (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- DFSP ring chromosomes are derived from chromosome 22 and contain low-level amplified sequences from 17q22-qter and 22q10-q13.1; the presence of the fusion gene is associated with gain of these chromosomal segments, probably exploiting gene dosage — [PMID:12661001](https://pubmed.ncbi.nlm.nih.gov/12661001/)
- Supernumerary ring chromosomes derived from the t(17;22) were part of the original description of the lesion — [PMID:8988177](https://pubmed.ncbi.nlm.nih.gov/8988177/)

**Refuting**

- None found, but the supporting evidence is conditional rather than independent (see note).

Moderate rather than high because the amplification is a *consequence of the fusion-bearing ring*, not a standalone driver event. No publication was retrieved reporting PDGFB amplification without a COL1A1-PDGFB fusion as a driver of any tumour. An amplification call on PDGFB in an adult skin or soft-tissue lesion is a useful hint that a ring-form DFSP is present; an amplification call on PDGFB anywhere else has no published support. The flag is doing the right job for the wrong stated reason, which is worth recording because a future panel edit that reasons from "PDGFB is amplified in cancer" would generalise it wrongly.

### missense — refuting (moderate)

Flags: `reportMissense` · Groups: paediatric

**Supporting**

- None found. No cohort reporting recurrent somatic activating PDGFB missense in any cancer was retrieved.

**Refuting**

- The substantial PDGFB point-mutation literature is a *loss-of-function* one in a non-malignant disease: nonsense and missense PDGFB mutations in six families cause idiopathic basal ganglia calcification, and mice carrying hypomorphic Pdgfb alleles develop age-expanding brain calcifications dependent on loss of endothelial PDGF-B — [PMID:23913003](https://pubmed.ncbi.nlm.nih.gov/23913003/)

This is a mode-of-action mismatch in the opposite direction from the one this series usually finds. `reportMissense=TRUE` under `likelihoodType=ONCO` asserts that a PDGFB missense variant activates the gene. The published meaning of a PDGFB missense variant is that it inactivates it and causes a pericyte and blood-brain-barrier defect. In a paediatric tumour-only assay, such an allele would most likely be germline and would be reported as a somatic-looking activating oncogene event.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: paediatric

**Supporting**

- None found.

**Refuting**

- PDGFB loss of function, whether by nonsense mutation in humans or hypomorphic allele in mice, produces brain calcification and pericyte deficiency, not a tumour — [PMID:23913003](https://pubmed.ncbi.nlm.nih.gov/23913003/)

A deletion flag cannot be reconciled with a gene whose driver mechanism is deregulated overexpression of a secreted mitogen. Nothing recurrent was found, and the direction of effect of PDGFB loss is published and is not oncogenic.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting / Refuting**

- None found either way.

There is no published recurrent somatic PDGFB hotspot residue in cancer. What is recurrent — and it is strikingly so — is the *breakpoint*: the PDGFB breakpoint is remarkably constant and always places exon 2 under the COL1A1 promoter ([PMID:12661001](https://pubmed.ncbi.nlm.nih.gov/12661001/)). That is a recurrent genomic position reached by rearrangement, not a nucleotide a hotspot caller will see.

## Evidence against

Searched under aliases as well as the HGNC symbol: **PDGFB**, **PDGF2**, **SIS**, **c-sis**, **v-sis**, **PDGF-B**, **becaplermin**. The alias search is not redundant here — the gene's founding cancer literature was published as *sis*, two decades before the PDGFB symbol, and `sis[Title] AND simian sarcoma virus[Title] AND platelet-derived growth factor[Title]` returns the paper that established the oncogene ([PMID:6304883](https://pubmed.ncbi.nlm.nih.gov/6304883/)). PubMed's own term mapping expands a bare `PDGFB` query to the c-sis and becaplermin concepts, which is how the unrestricted searches reached the older material; a `PDGFB[Title]` search alone would not have.

Searched deliberately. `PDGFB[Title] AND (mutation OR mutations OR hotspot OR amplification)[Title]` returns 71 records; inspection shows the point-mutation half of that set is dominated by primary familial / idiopathic basal ganglia calcification — a title search for `PDGFB[Title] AND brain calcification[Title]` alone returns 15 records — and not by cancer. `PDGFB amplification[Title] AND (tumor OR cancer OR glioma OR sarcoma)` returns 18 records, none of which is a cohort establishing recurrent PDGFB amplification as an independent driver.

No publication arguing that COL1A1-PDGFB is not a driver was found, which is unsurprising: the lesion has a mechanism, a constant breakpoint, a juvenile counterpart and a drug response. The recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not apply, because the support here is cytogenetic and functional rather than statistical. The refuting material in this file is aimed squarely at four of the six flags, not at the gene.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Deregulation of the platelet-derived growth factor B-chain gene via fusion with collagen gene COL1A1 in dermatofibrosarcoma protuberans and giant-cell fibroblastoma. *Nature genetics* | 1997 | [PMID:8988177](https://pubmed.ncbi.nlm.nih.gov/8988177/) · [doi](https://doi.org/10.1038/ng0197-95) |
| 2 | Genetics of dermatofibrosarcoma protuberans family of tumors: from ring chromosomes to tyrosine kinase inhibitor treatment. *Genes, chromosomes & cancer* | 2003 | [PMID:12661001](https://pubmed.ncbi.nlm.nih.gov/12661001/) · [doi](https://doi.org/10.1002/gcc.10202) |
| 3 | Treatment of advanced dermatofibrosarcoma protuberans with imatinib mesylate with or without surgical resection. *Journal of the European Academy of Dermatology and Venereology : JEADV* | 2011 | [PMID:20569296](https://pubmed.ncbi.nlm.nih.gov/20569296/) · [doi](https://doi.org/10.1111/j.1468-3083.2010.03774.x) |
| 4 | Mutations in the gene encoding PDGF-B cause brain calcifications in humans and mice. *Nature genetics* | 2013 | [PMID:23913003](https://pubmed.ncbi.nlm.nih.gov/23913003/) · [doi](https://doi.org/10.1038/ng.2723) |
| 5 | Simian sarcoma virus onc gene, v-sis, is derived from the gene (or genes) encoding a platelet-derived growth factor. *Science (New York, N.Y.)* | 1983 | [PMID:6304883](https://pubmed.ncbi.nlm.nih.gov/6304883/) · [doi](https://doi.org/10.1126/science.6304883) |
| 6 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 7 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PDGFB",
  "hgnc_id": "",
  "aliases": [
    "PDGF2",
    "SIS",
    "c-sis",
    "v-sis",
    "PDGF-B",
    "becaplermin"
  ],
  "generated": "2026-12-03",
  "verdict": "established",
  "summary": "PDGFB is a genuine driver with a specific, targetable lesion: the COL1A1-PDGFB fusion of dermatofibrosarcoma protuberans and giant cell fibroblastoma, which deletes PDGFB exon 1, releases the growth factor from normal regulation, drives autocrine PDGF-receptor signalling and responds to imatinib. The panels' problem is that none of them flags a fusion: the adult amplification flag works only because adult DFSP usually presents as a ring chromosome, and the paediatric missense and deletion flags point at a loss-of-function allele that causes brain calcification rather than cancer.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "dermatofibrosarcoma protuberans",
        "fibrosarcomatous DFSP"
      ],
      "note": "ONCO is right and well established. DFSP carries a t(17;22)(q22;q13) or supernumerary rings derived from it, both producing a COL1A1-PDGFB fusion that deletes PDGFB exon 1 and deregulates the growth factor; the tumour signals autocrine through the PDGF receptor and responds to imatinib, with 10 of 15 advanced patients achieving partial response in one series."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PDGFB in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PDGFB has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "giant cell fibroblastoma",
        "paediatric dermatofibrosarcoma protuberans"
      ],
      "note": "Giant cell fibroblastoma, the juvenile form of DFSP, carries the same COL1A1-PDGFB fusion. The cytogenetic form is age-dependent: rings are mainly an adult finding while translocations have been reported in all paediatric cases, so reportDisruption is the correct flag in this group."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:8988177",
        "PMID:12661001"
      ],
      "refuting": [],
      "note": "The defining lesion of DFSP and giant cell fibroblastoma is a structural rearrangement, t(17;22)(q22;q13), fusing COL1A1 to PDGFB, and translocations rather than rings are reported in all paediatric cases. This is the best-supported flag for PDGFB on any panel in the repository, and only the paediatric panel sets it."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:8988177",
        "PMID:12661001",
        "PMID:6304883"
      ],
      "refuting": [],
      "note": "Unusually for a reportHighExpression flag, this one tracks the published mechanism rather than standing in for it: the fusion deletes PDGFB exon 1 and releases the growth factor from its normal regulation, and PDGFB then acts as an autocrine mitogen on the PDGF receptor. The principle predates the human lesion — v-sis was shown to transform cells by constitutive expression of a PDGF-like protein. High PDGFB expression will not reveal the fusion, but it is measuring the right quantity."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:12661001",
        "PMID:8988177"
      ],
      "refuting": [],
      "note": "Conditional support rather than independent support: DFSP rings are derived from chromosome 22 and carry low-level amplified sequences from 17q22-qter and 22q10-q13.1, and the fusion is associated with gain of those segments, apparently exploiting gene dosage. So an amplification call on PDGFB in an adult skin or soft-tissue lesion is a useful hint of ring-form DFSP. No publication was retrieved reporting PDGFB amplification without a COL1A1-PDGFB fusion as a driver of anything, so the flag should not be generalised on the reasoning that PDGFB is amplified in cancer."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:23913003"
      ],
      "note": "A mode-of-action mismatch: no cohort reporting recurrent somatic activating PDGFB missense in cancer was retrieved. The substantial PDGFB point-mutation literature is a loss-of-function one in a non-malignant disease: nonsense and missense PDGFB mutations in six families cause idiopathic basal ganglia calcification, and hypomorphic Pdgfb mice develop age-expanding brain calcifications dependent on loss of endothelial PDGF-B. reportMissense under likelihoodType=ONCO asserts the opposite of what the published variants do, and in a tumour-only paediatric assay such an allele would most likely be germline."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:23913003"
      ],
      "note": "No recurrent PDGFB deletion in cancer was retrieved, and the direction of effect of PDGFB loss is published and is not oncogenic: loss of function in humans and hypomorphic alleles in mice produce pericyte and blood-brain-barrier deficiency with brain calcification. A deletion flag cannot be reconciled with a gene whose driver mechanism is deregulated overexpression of a secreted mitogen."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No published recurrent somatic PDGFB hotspot residue in cancer. What is strikingly recurrent is the breakpoint rather than a nucleotide: the PDGFB breakpoint is remarkably constant and always places exon 2 under the COL1A1 promoter, which is a genomic position reached by rearrangement and invisible to a hotspot caller."
    }
  ],
  "panel_claims": {
    "gene": "PDGFB",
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
          "onco"
        ],
        "events": [
          "amplification",
          "expression"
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
          "disruption",
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:8988177",
      "type": "publication",
      "title": "Deregulation of the platelet-derived growth factor B-chain gene via fusion with collagen gene COL1A1 in dermatofibrosarcoma protuberans and giant-cell fibroblastoma.",
      "journal": "Nature genetics",
      "year": 1997,
      "pmid": "8988177",
      "doi": "10.1038/ng0197-95",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8988177/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12661001",
      "type": "publication",
      "title": "Genetics of dermatofibrosarcoma protuberans family of tumors: from ring chromosomes to tyrosine kinase inhibitor treatment.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2003,
      "pmid": "12661001",
      "doi": "10.1002/gcc.10202",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12661001/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:20569296",
      "type": "publication",
      "title": "Treatment of advanced dermatofibrosarcoma protuberans with imatinib mesylate with or without surgical resection.",
      "journal": "Journal of the European Academy of Dermatology and Venereology : JEADV",
      "year": 2011,
      "pmid": "20569296",
      "doi": "10.1111/j.1468-3083.2010.03774.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20569296/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:23913003",
      "type": "publication",
      "title": "Mutations in the gene encoding PDGF-B cause brain calcifications in humans and mice.",
      "journal": "Nature genetics",
      "year": 2013,
      "pmid": "23913003",
      "doi": "10.1038/ng.2723",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23913003/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:6304883",
      "type": "publication",
      "title": "Simian sarcoma virus onc gene, v-sis, is derived from the gene (or genes) encoding a platelet-derived growth factor.",
      "journal": "Science (New York, N.Y.)",
      "year": 1983,
      "pmid": "6304883",
      "doi": "10.1126/science.6304883",
      "url": "https://pubmed.ncbi.nlm.nih.gov/6304883/",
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
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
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
