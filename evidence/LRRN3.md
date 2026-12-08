# LRRN3 — evidence as a cancer driver

LRRN3, also known as NLRR3, is a neuronal leucine-rich repeat transmembrane protein. Four Hartwig adult solid panels list it as a tumour suppressor with a single flag, `reportDeletion`. The literature does not support that, and the reason is simple: there almost is no literature. Only five publications carry LRRN3 in the title, and not one of them is about cancer — they concern autism candidate-gene mapping, rat cerebellar development and Parkinson's disease biomarkers. Searching the alias NLRR3 finds the gene's one real cancer context, and it points the opposite way from the panels' setting in an instructive sense: in neuroblastoma, NLRR3 is *high* in favourable tumours, directly repressed by MYCN, and its downregulation marks unfavourable outcome. That is tumour-suppressor-shaped, so the TSG direction is defensible — but the tumour type is paediatric, the evidence is expression biology rather than genomic, and no panel in this repository lists LRRN3 for the paediatric group at all. No publication reporting recurrent somatic LRRN3 deletion in any adult solid tumour was found.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-03 · **Panels listing it:** 4

## Panel claims

`gene_context.py` reports complete agreement across four panel versions, all in one group, all with one flag.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 5.34 | TSG | deletion (`reportDeletion` only) |

The version pattern is the inverse of most genes in this batch: LRRN3 is present in 2.0.0, 2.2.0, 2.3.0 **and** 5.34, but absent from 3.0.0. It is also absent from TSO500_AS 2.3.0, from ITCC_PEAD and from the IntOGen haematological panel. Being the sole flag on the sole group, `reportDeletion` carries the entire claim.

## Gene class by cancer type

### Adult solid tumours — TSG asserted, nothing found to test it against

No publication was found that reports LRRN3 as somatically altered, deleted, mutated, amplified or differentially expressed in any adult solid tumour. The searches run are listed under **Evidence against** below; the summary is that `LRRN3[Title]` returns five papers in total — autism candidate-gene analysis ([PMID:15128462](https://pubmed.ncbi.nlm.nih.gov/15128462/)), rat cerebellar development ([PMID:21685698](https://pubmed.ncbi.nlm.nih.gov/21685698/)), and Parkinson's disease biomarker work ([PMID:37258507](https://pubmed.ncbi.nlm.nih.gov/37258507/)) among them — and that combining LRRN3 with `deletion`, `copy number` and `7q31` returns two papers, neither of them oncological.

The class recorded here is `none`: there is no adult solid evidence either for or against. The one cancer-relevant body of work sits under the alias NLRR3 in neuroblastoma and is recorded in the paediatric row, where it does support `tsg`; reading it across to adult solid tumours would be borrowing evidence from another group.

### Haematological — not reviewed

No panel in this repository lists LRRN3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LRRN3 has no haematological role.

### Paediatric — TSG (low confidence) — and no panel lists it here

This is where LRRN3's only cancer literature lives, and it is under the alias NLRR3. Expression of NLRR3 is significantly high in favourable neuroblastomas while the paralogue NLRR1 is high in unfavourable ones. NLRR3 is a direct transcriptional target of MYCN: MYCN knockdown induced NLRR3 expression, exogenous MYCN reduced it, and MYCN complexed with Miz-1 bound the NLRR3 promoter to repress it. Across 87 primary neuroblastomas, the combination of low NLRR3 and high MYCN was highly associated with poor prognosis ([PMID:21908575](https://pubmed.ncbi.nlm.nih.gov/21908575/)). A follow-up showed that NLRR3 is proteolytically processed by secretases and that forced expression of the released intracellular domain significantly suppressed neuroblastoma cell proliferation and stimulated ATRA-dependent neurite elongation ([PMID:25256744](https://pubmed.ncbi.nlm.nih.gov/25256744/)).

Low NLRR3 goes with worse disease, and restoring its signalling fragment suppresses growth and promotes differentiation. That is consistent with the panels' TSG direction. But the mechanism is transcriptional repression downstream of MYCN, not genomic loss — nothing in either paper reports LRRN3 deletion — and the disease is paediatric, where no panel in this repository lists the gene.

## Events

### deletion — untested (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found. No cohort or case series reporting recurrent somatic LRRN3 deletion in any cancer was identified.

**Refuting**

- None found either. No study has examined LRRN3 copy number in tumours and reported a negative result, so the absence here is absence of investigation rather than published refutation.

`untested` is the honest direction and it is the whole finding for this gene. The adjacent evidence does not fill the gap: in neuroblastoma, where LRRN3/NLRR3 does have cancer literature, loss of the gene's function happens by MYCN-driven transcriptional repression, not by deletion ([PMID:21908575](https://pubmed.ncbi.nlm.nih.gov/21908575/)). A copy-number flag is therefore not supported even by analogy with the one setting where the gene is known to matter.

Two cautions for whoever maintains this entry. First, LRRN3 sits at 7q31, a region covered by broad chromosome-arm-level losses in many solid tumours; a gene inside a commonly lost segment will appear recurrently deleted without being the target of selection, and that is the standard failure mode for copy-number-derived driver calls — the mutational analogue of the problem set out in the MutSigCV work ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). The repository's own gene_context output gives no provenance for why this gene was called, so whether a focal-deletion analysis or a broad-loss signal put it there cannot be determined from the panel files alone. Second, the only literature using the symbol LRRN3 concerns neurodevelopment and neurodegeneration; anyone searching the primary symbol for cancer evidence will find nothing and may conclude the gene is unstudied, when the cancer work is published under NLRR3.

## Evidence against

Searched deliberately, and the honest report is that there is almost nothing on either side. The searches run were: `LRRN3[Title]`, which returns five papers in total — on autism candidate genes at 7q31 ([PMID:15128462](https://pubmed.ncbi.nlm.nih.gov/15128462/)), the role of LRRN3 in rat postnatal cerebellar development ([PMID:21685698](https://pubmed.ncbi.nlm.nih.gov/21685698/)), and PLOD3/LRRN3 as Parkinson's disease biomarkers ([PMID:37258507](https://pubmed.ncbi.nlm.nih.gov/37258507/)), none of them cancer papers; `LRRN3 AND (deletion OR copy number OR 7q31)`, which returns two papers, neither oncological; and `NLRR3 AND neuroblastoma`, which returns three and is where the cancer literature turns out to be.

No publication arguing that LRRN3 is a passenger was found, because no publication has argued that it is a driver. The `−` column is empty here because the field is empty, not because nobody looked.

The mode-of-action check finds no inversion to report: nothing describes LRRN3 as oncogenic, and the NLRR3 neuroblastoma data point the same way as the panels' TSG label. The problem with this entry is not the sign — it is that a reportable event type has been switched on for a cancer type group in which the gene has never been studied.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Expression of NLRR3 orphan receptor gene is negatively regulated by MYCN and Miz-1, and its downregulation is associated with unfavorable outcome in neuroblastoma. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2011 | [PMID:21908575](https://pubmed.ncbi.nlm.nih.gov/21908575/) · [doi](https://doi.org/10.1158/1078-0432.CCR-11-0313) |
| 2 | Intracellular fragment of NLRR3 (NLRR3-ICD) stimulates ATRA-dependent neuroblastoma differentiation. *Biochemical and biophysical research communications* | 2014 | [PMID:25256744](https://pubmed.ncbi.nlm.nih.gov/25256744/) · [doi](https://doi.org/10.1016/j.bbrc.2014.09.065) |
| 3 | Examination of NRCAM, LRRN3, KIAA0716, and LAMB1 as autism candidate genes. *BMC medical genetics* | 2004 | [PMID:15128462](https://pubmed.ncbi.nlm.nih.gov/15128462/) · [doi](https://doi.org/10.1186/1471-2350-5-12) |
| 4 | [Role of LRRN3 in the cerebellum postnatal development in rats]. *Zhong nan da xue xue bao. Yi xue ban = Journal of Central South University. Medical sciences* | 2011 | [PMID:21685698](https://pubmed.ncbi.nlm.nih.gov/21685698/) · [doi](https://doi.org/10.3969/j.issn.1672-7347.2011.05.009) |
| 5 | Identification of PLOD3 and LRRN3 as potential biomarkers for Parkinson's disease based on integrative analysis. *NPJ Parkinson's disease* | 2023 | [PMID:37258507](https://pubmed.ncbi.nlm.nih.gov/37258507/) · [doi](https://doi.org/10.1038/s41531-023-00527-8) |
| 6 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "LRRN3",
  "hgnc_id": "",
  "aliases": [
    "NLRR3",
    "NLRR-3",
    "FIGLER5"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "insufficient",
  "summary": "Four Hartwig adult solid panels call LRRN3 a tumour suppressor on the strength of one flag, reportDeletion, and no publication reporting recurrent somatic LRRN3 deletion in any tumour type was found. Only five papers carry LRRN3 in the title and none is about cancer; the gene's single cancer literature is published under the alias NLRR3 and concerns neuroblastoma, where it is repressed by MYCN and its downregulation marks unfavourable outcome - tumour-suppressor-shaped, but paediatric, transcriptional rather than genomic, and in a group no panel here lists.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No publication was found reporting LRRN3 as somatically altered, deleted, mutated, amplified or differentially expressed in any adult solid tumour, so the class here is `none`. The gene's one cancer literature sits under the alias NLRR3 in neuroblastoma and is recorded in the paediatric row; there is no adult solid evidence either for or against."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists LRRN3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LRRN3 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "neuroblastoma"
      ],
      "note": "Recorded although no panel in this repository lists LRRN3 for this group, because this is where its only cancer evidence sits. NLRR3 expression is high in favourable neuroblastomas, is directly repressed by a MYCN-Miz-1 complex at its promoter, and low NLRR3 with high MYCN was highly associated with poor prognosis across 87 primary tumours; the released intracellular domain suppresses neuroblastoma proliferation and promotes ATRA-dependent differentiation. The mechanism is transcriptional repression, not genomic loss."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The whole finding for this gene. No cohort or case series reporting recurrent somatic LRRN3 deletion in any cancer was identified, and no study has examined LRRN3 copy number in tumours and reported a negative result, so this is absence of investigation rather than published refutation; the adjacent neuroblastoma evidence does not fill the gap, since there loss of NLRR3 function occurs by MYCN-driven transcriptional repression rather than by deletion. Note also that LRRN3 sits at 7q31, a region subject to broad arm-level loss in many solid tumours, so a gene inside a commonly lost segment can appear recurrently deleted without being the target of selection."
    }
  ],
  "panel_claims": {
    "gene": "LRRN3",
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
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:21908575",
      "type": "publication",
      "title": "Expression of NLRR3 orphan receptor gene is negatively regulated by MYCN and Miz-1, and its downregulation is associated with unfavorable outcome in neuroblastoma.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2011,
      "pmid": "21908575",
      "doi": "10.1158/1078-0432.CCR-11-0313",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21908575/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:25256744",
      "type": "publication",
      "title": "Intracellular fragment of NLRR3 (NLRR3-ICD) stimulates ATRA-dependent neuroblastoma differentiation.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2014,
      "pmid": "25256744",
      "doi": "10.1016/j.bbrc.2014.09.065",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25256744/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15128462",
      "type": "publication",
      "title": "Examination of NRCAM, LRRN3, KIAA0716, and LAMB1 as autism candidate genes.",
      "journal": "BMC medical genetics",
      "year": 2004,
      "pmid": "15128462",
      "doi": "10.1186/1471-2350-5-12",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15128462/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:21685698",
      "type": "publication",
      "title": "[Role of LRRN3 in the cerebellum postnatal development in rats].",
      "journal": "Zhong nan da xue xue bao. Yi xue ban = Journal of Central South University. Medical sciences",
      "year": 2011,
      "pmid": "21685698",
      "doi": "10.3969/j.issn.1672-7347.2011.05.009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21685698/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:37258507",
      "type": "publication",
      "title": "Identification of PLOD3 and LRRN3 as potential biomarkers for Parkinson's disease based on integrative analysis.",
      "journal": "NPJ Parkinson's disease",
      "year": 2023,
      "pmid": "37258507",
      "doi": "10.1038/s41531-023-00527-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37258507/",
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
