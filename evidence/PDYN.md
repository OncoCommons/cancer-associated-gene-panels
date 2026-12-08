# PDYN — evidence as a cancer driver

PDYN encodes prodynorphin, the precursor of the dynorphin opioid peptides. It is a neuropeptide gene, and its literature is a neuroscience literature: pain, addiction, stress, memory, epilepsy, and one Mendelian disease — spinocerebellar ataxia type 23. Four Hartwig adult solid panels call it ONCO and ask for hotspot, missense and amplification. **No publication supporting any of those three claims was found, under the HGNC symbol or under any alias.** That is not the same as PDYN having been shown to be a passenger; nobody appears to have tested it either way, which is why the verdict here is `insufficient` rather than `refuted`. The most informative fact in the file is a panel fact rather than a literature fact: PDYN is present in Hartwig_AS 5.34 and 2.0.0 through 2.3.0 and **absent from 3.0.0**, so the maintainers appear to have reached the same conclusion already.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-03 · **Panels listing it:** 4

## Panel claims

`gene_context.py` reports no class disagreement — the four panels that list PDYN make an identical claim, and nothing else lists it at all.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 5.34, 2.0.0, 2.2.0, 2.3.0 | ONCO | hotspot, missense, amplification |

PDYN is absent from Hartwig_AS 3.0.0 (created 2026-09-01), from TSO500_AS 2.3.0, from ITCC_PEAD and from the IntOGen haematological panel. In release order — 5.34 (2024-08-26), 2.0.0 (2025-04-10), 2.2.0, 2.3.0 (2025-12-11), 3.0.0 (2026-09-01) — PDYN was carried through four releases and then dropped.

## Gene class by cancer type

### Adult solid tumours — ONCO claimed, nothing found either way (low confidence)

`onco` is recorded here only because it mirrors what the panels assert; the evidence supports no class at all. Prodynorphin is processed into dynorphin A, dynorphin B and α-neoendorphin, which act on the κ-opioid receptor. Its disease genetics are neurological: missense mutations in the conserved dynorphin domain cause autosomal dominant spinocerebellar ataxia type 23, and a functional screen of further variants found that two raised dynorphin peptide levels while a two-base-pair deletion terminated dynorphin synthesis ([PMID:23471613](https://pubmed.ncbi.nlm.nih.gov/23471613/)). Even within ataxia, PDYN is a minor contributor — about 0.1% of European cases ([PMID:23471613](https://pubmed.ncbi.nlm.nih.gov/23471613/)), and a Central European cohort found PDYN mutations are not a frequent cause of dominant ataxia ([PMID:22243190](https://pubmed.ncbi.nlm.nih.gov/22243190/)).

Nothing in the retrieved literature connects PDYN to tumour initiation, maintenance or progression. There is no cohort, no cell-line dependency study, no mouse tumour model, and no therapeutic rationale.

### Haematological — not reviewed

No panel in this repository lists PDYN in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PDYN has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists PDYN in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that PDYN has no paediatric role.

## Events

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No recurrent somatic PDYN residue has been published in any tumour type.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting / Refuting**

- None found either way in cancer.

PDYN missense variants are published, and well characterised — as germline causes of spinocerebellar ataxia type 23, located in the highly conserved dynorphin domain and acting by altering dynorphin peptide production ([PMID:23471613](https://pubmed.ncbi.nlm.nih.gov/23471613/)). None of that literature concerns a malignancy. A tumour-only panel flagging PDYN missense under an ONCO likelihood type is asserting an activating cancer mechanism for a class of variant whose only published consequence is a cerebellar degeneration.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No publication reporting recurrent genomic amplification of PDYN, or of the 20p13 region specifically on account of PDYN, was retrieved.

## Evidence against

Searched under aliases as well as the HGNC symbol: **PDYN**, **PENKB**, **prodynorphin**, **dynorphin**, **ADCA**, **SCA23**. PubMed does not map `PDYN` to a MeSH or supplementary concept — the unrestricted query resolves to `"PDYN"[All Fields]` only — so the alias search genuinely widens the net here rather than duplicating it, and it is the `prodynorphin`/`dynorphin` forms that return the bulk of the gene's literature.

What the searches return:

- `PDYN[Title] AND (tumor OR tumour OR carcinoma OR driver OR mutation)` — 9 records, all neurological: SCA23 case reports and cohorts, multiple system atrophy exclusion studies, temporal lobe epilepsy polymorphisms, episodic memory association, and a cis-regulatory variation study.
- `PDYN[Title] OR prodynorphin[Title] AND cancer` — 8 records, none a cancer-genetics study.
- `PDYN AND (driver mutation OR somatic mutation OR tumor suppressor OR oncogene)` unrestricted — 23 records, none establishing PDYN as a driver.
- `PDYN AND (methylation OR hypermethylation) AND cancer` — 1 record, about promoter hypermethylation of hypothalamic neuropeptide genes in narcolepsy.
- `(prodynorphin[Title] OR dynorphin[Title]) AND (tumor OR carcinoma OR neoplasm OR oncogene)[Title]` — 100 records, which on inspection are opioid-peptide pharmacology and neuroendocrine tissue studies rather than driver-gene work.

So the `−` column here is empty because the literature is empty, not because nobody looked. No paper argues PDYN is a passenger; no paper argues it is a driver. `insufficient` is the honest verdict, and it is distinct from `refuted`: PDYN has not been exonerated, it has been ignored. PDYN was not retrieved as a driver from searches around the pan-cancer driver consensus ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)) or the Hartwig metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)) from which the adult panels derive.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session. Note that every publication below is cited for what PDYN variants mean *outside* cancer — there was no cancer publication to cite.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Identification and characterization of novel PDYN mutations in dominant cerebellar ataxia cases. *Journal of neurology* | 2013 | [PMID:23471613](https://pubmed.ncbi.nlm.nih.gov/23471613/) · [doi](https://doi.org/10.1007/s00415-013-6882-6) |
| 2 | Mutations in the PDYN gene (SCA23) are not a frequent cause of dominant ataxia in Central Europe. *Clinical genetics* | 2011 | [PMID:22243190](https://pubmed.ncbi.nlm.nih.gov/22243190/) · [doi](https://doi.org/10.1111/j.1399-0004.2011.01651.x) |
| 3 | Multiple Functional Variants in cis Modulate PDYN Expression. *Molecular biology and evolution* | 2010 | [PMID:19910384](https://pubmed.ncbi.nlm.nih.gov/19910384/) · [doi](https://doi.org/10.1093/molbev/msp276) |
| 4 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 5 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 6 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PDYN",
  "hgnc_id": "",
  "aliases": [
    "PENKB",
    "prodynorphin",
    "dynorphin",
    "ADCA",
    "SCA23"
  ],
  "generated": "2026-12-03",
  "verdict": "insufficient",
  "summary": "PDYN encodes prodynorphin, a neuropeptide precursor whose entire published literature is neurological - pain, addiction, stress, epilepsy and spinocerebellar ataxia type 23 - with no study for or against it as a cancer driver under any alias searched. Four Hartwig adult solid panels nonetheless call it ONCO and flag hotspot, missense and amplification; Hartwig_AS 3.0.0 has since dropped the gene, which agrees with this review.",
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
      "note": "onco is recorded only to mirror the panels' assertion; the evidence supports no class at all. PDYN's disease genetics are neurological - missense variants in the conserved dynorphin domain cause autosomal dominant spinocerebellar ataxia type 23, and even there PDYN accounts for roughly 0.1% of European cases. No cohort, dependency study, animal tumour model or therapeutic rationale connecting PDYN to a malignancy was retrieved."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PDYN in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PDYN has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PDYN in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that PDYN has no paediatric role."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic PDYN residue has been published in any tumour type. Searched under PDYN, PENKB, prodynorphin and dynorphin, with and without a Title restriction."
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
      "note": "Untested in cancer, but not unstudied as a variant class: PDYN missense variants are well characterised as germline causes of spinocerebellar ataxia type 23, sitting in the conserved dynorphin domain and acting by altering dynorphin peptide production. Flagging PDYN missense under an ONCO likelihood type asserts an activating cancer mechanism for a variant class whose only published consequence is a cerebellar degeneration, and a tumour-only assay may be surfacing an inherited neurological allele."
    },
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
      "note": "No publication reporting recurrent genomic amplification of PDYN, or of 20p13 on account of PDYN, was retrieved."
    }
  ],
  "panel_claims": {
    "gene": "PDYN",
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
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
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
          "hotspot",
          "missense",
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:23471613",
      "type": "publication",
      "title": "Identification and characterization of novel PDYN mutations in dominant cerebellar ataxia cases.",
      "journal": "Journal of neurology",
      "year": 2013,
      "pmid": "23471613",
      "doi": "10.1007/s00415-013-6882-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23471613/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:22243190",
      "type": "publication",
      "title": "Mutations in the PDYN gene (SCA23) are not a frequent cause of dominant ataxia in Central Europe.",
      "journal": "Clinical genetics",
      "year": 2011,
      "pmid": "22243190",
      "doi": "10.1111/j.1399-0004.2011.01651.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22243190/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:19910384",
      "type": "publication",
      "title": "Multiple Functional Variants in cis Modulate PDYN Expression.",
      "journal": "Molecular biology and evolution",
      "year": 2010,
      "pmid": "19910384",
      "doi": "10.1093/molbev/msp276",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19910384/",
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
    },
    {
      "id": "PMID:29625053",
      "type": "publication",
      "title": "Comprehensive Characterization of Cancer Driver Genes and Mutations.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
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
    }
  ]
}
```
