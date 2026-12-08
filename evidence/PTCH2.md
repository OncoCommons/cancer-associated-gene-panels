# PTCH2 — evidence as a cancer driver

PTCH2 is the PTCH1 paralogue, and almost everything that makes Hedgehog signalling a
cancer story belongs to PTCH1. Five panels list PTCH2 as a tumour suppressor with the
full loss-of-function event set. The strongest published statement about PTCH2 and
cancer predisposition is a negative one: a dedicated reassessment concluded that **it is
untenable that PTCH2 is a Gorlin syndrome gene and that PTCH2 should not be included in
panels** for its genetic diagnosis, because loss-of-function variants are frequent in
the general population — including **homozygous** loss-of-function carriers with no
clinical phenotype ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)).
ClinGen grades PTCH2–nevoid basal cell carcinoma syndrome as `Limited`, against
`Definitive` for PTCH1. Two further sign problems: PTCH2 is itself a **transcriptional
target** of the Hedgehog pathway ([PMID:29274272](https://pubmed.ncbi.nlm.nih.gov/29274272/)),
so raised PTCH2 marks a pathway that is already on — and the one medulloblastoma model
implicating Ptch2 does so through **amplification**, not loss
([PMID:16707443](https://pubmed.ncbi.nlm.nih.gov/16707443/)). The best tumour-suppressor
evidence for PTCH2 is murine and **haematological**
([PMID:26834157](https://pubmed.ncbi.nlm.nih.gov/26834157/)) — the one group no panel
here lists it for.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v3.0.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| paediatric | ITCC_PEAD #v1.0.0 | TSG | missense, deletion |

No panel sets `reportGermline` for PTCH2, which is the correct call given the ClinGen
grading, but the somatic loss-of-function flags rest on the same thin evidence base.

## Gene class by cancer type

### Adult solid tumours — TSG claim weakly supported at best, low confidence

The gene entered the literature explicitly as a *putative* tumour suppressor: Smyth and
colleagues cloned PTCH2, screened NBCCS patients, basal cell carcinomas and
medulloblastomas, and found **one** truncating mutation in a medulloblastoma and **one**
splice-donor change in a basal cell carcinoma
([PMID:9931336](https://pubmed.ncbi.nlm.nih.gov/9931336/)). That is the foundation, and
it has not been built on. A single NBCCS family with a functionally inactivating R719Q
missense was reported later ([PMID:18285427](https://pubmed.ncbi.nlm.nih.gov/18285427/)),
but the 2022 reassessment judged that none of the previously published PTCH2 variants in
Gorlin families or cases can be considered pathogenic or likely pathogenic under current
guidelines ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)).

Developmentally, Ptch2 is dispensable for embryogenesis and acts as a partially
redundant Shh receptor alongside Ptch1, which is the one that encodes the potent tumour
suppressor ([PMID:25448692](https://pubmed.ncbi.nlm.nih.gov/25448692/)). PTCH2 is also
long (1203 amino acids) and broadly expressed, the profile Lawrence 2013 showed reaches
statistical significance by artefact unless mutational heterogeneity is modelled
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

The one somatic recurrence claim is a 2019 ultra-deep sequencing study of 38
well-differentiated pancreatic neuroendocrine neoplasms, which reported recurrent
same-position ("hotspot") mutations in DAXX, PTCH2 and CYFIP2, many of them
low-abundance subclonal calls ([PMID:30021865](https://pubmed.ncbi.nlm.nih.gov/30021865/)).
One small cohort, no replication retrieved.

CIViC holds a gene record for PTCH2 (gene 6848) with **zero curated variants**, read
2026-12-04. For contrast, PTCH1 (gene 4645) carries eight, including Deletion, LOH and
Loss-of-function entries — the paralogue asymmetry is visible in the curation itself.

### Paediatric — TSG not supported, and the published direction is the opposite

ITCC_PEAD flags PTCH2 missense and deletion in childhood cancers. The medulloblastoma
connection runs through PTCH1, not PTCH2. The one mouse model that implicates Ptch2 in
medulloblastoma does so through **amplification of N-Myc and Ptch2** in Rb/p53-null
cerebellar precursors ([PMID:16707443](https://pubmed.ncbi.nlm.nih.gov/16707443/)) —
a copy-number *gain*, which the panel's deletion flag cannot report and whose sign is
the reverse of a TSG call. This is consistent with PTCH2 being a direct target gene of
the Hedgehog pathway, so that its level rises when the pathway is activated
([PMID:29274272](https://pubmed.ncbi.nlm.nih.gov/29274272/)): high PTCH2 in a SHH
medulloblastoma is a *readout* of pathway activation, typically caused by PTCH1 loss,
not evidence that PTCH2 is the driver.

### Haematological — the strongest tumour-suppressor evidence, and no panel claims it

Ptch2-deficient mice develop a myeloproliferative phenotype, and loss of Ptch2 in either
the niche or the haematopoietic compartment dramatically accelerated JAK2V617F-driven
disease, converting non-lethal chronic MPN into aggressive lethal leukaemia
([PMID:26834157](https://pubmed.ncbi.nlm.nih.gov/26834157/)). This is the clearest
loss-of-function tumour-suppressor result for PTCH2 anywhere in the retrieved
literature. It is murine, it is a single study, and no panel in this repository lists
PTCH2 for haematological disease — so the repository flags PTCH2 loss in the two groups
where the evidence is weakest and not in the one where it is strongest.

## Events

### hotspot — mixed (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- Recurrent same-position PTCH2 mutations reported alongside DAXX and CYFIP2 in 38
  pancreatic neuroendocrine neoplasms sequenced to ~2663× mean coverage; many calls were
  low-abundance (<10% of reads)
  ([PMID:30021865](https://pubmed.ncbi.nlm.nih.gov/30021865/)).

**Refuting**

- A single small cohort with subclonal calls is exactly the recurrence claim Lawrence
  2013 warns about, and PTCH2 is long and broadly expressed
  ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). No replication cohort
  was retrieved.

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- PTCH2 R719Q segregated in a Chinese NBCCS family, was absent from 520 controls, and
  functionally failed to inhibit cell proliferation or Hedgehog reporter activity
  ([PMID:18285427](https://pubmed.ncbi.nlm.nih.gov/18285427/)).

**Refuting**

- None of the previously published PTCH2 variants in Gorlin families or cases can be
  considered pathogenic or likely pathogenic under current guidelines, and 21
  PTCH1/SUFU-negative Gorlin families carried no pathogenic or likely pathogenic PTCH2
  variant ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)).
- ClinGen grades PTCH2–nevoid basal cell carcinoma syndrome `Limited` (SOP6, classified
  2018-10-12), against `Definitive` for PTCH1.

### truncating — mixed (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- One truncating mutation in a medulloblastoma and one splice-donor change in a basal
  cell carcinoma, in the gene's original characterisation
  ([PMID:9931336](https://pubmed.ncbi.nlm.nih.gov/9931336/)).

**Refuting**

- Loss-of-function PTCH2 variants are frequent in the general population
  ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)), so a truncating PTCH2
  call is a weak signal of anything.
- Ptch2 is dispensable for embryogenesis and functionally redundant with Ptch1
  ([PMID:25448692](https://pubmed.ncbi.nlm.nih.gov/25448692/)).

### disruption — untested (moderate)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- None. No publication retrieved reports a structural variant disrupting PTCH2 as a
  driver event.

**Refuting**

- Nothing addresses it directly. Searched `PTCH2[Title] OR PTC2[Title]` (66 hits),
  `PTCH2[Title] AND (carcinoma OR medulloblastoma OR Gorlin OR nevoid OR tumor OR
  cancer)` (20 hits) and bare `PTCH2 AND medulloblastoma` (16 hits); no structural-variant
  report appeared.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- None. No homozygous PTCH2 deletion is reported as a driver event in any retrieved
  publication.

**Refuting**

- **Homozygous loss-of-function PTCH2 carriers exist in the general population with no
  clinical phenotype** ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)).
  Complete biallelic loss of this gene is tolerated in healthy people; reporting it as a
  driver event is hard to justify.
- Ptch2 is dispensable for embryogenesis
  ([PMID:25448692](https://pubmed.ncbi.nlm.nih.gov/25448692/)).
- Where a PTCH2 copy-number event *has* been implicated in a tumour, it was
  **amplification**, in Rb/p53-null mouse medulloblastoma
  ([PMID:16707443](https://pubmed.ncbi.nlm.nih.gov/16707443/)) — the opposite direction
  to the flag, and consistent with PTCH2 being a Hedgehog target gene whose level rises
  with pathway activity ([PMID:29274272](https://pubmed.ncbi.nlm.nih.gov/29274272/)).

## Sources

Resolved through PubMed on 2026-12-04. The ClinGen and CIViC records were read the same
day; their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | PTCH2 is not a strong candidate gene for gorlin syndrome predisposition. *Fam Cancer* | 2022 | [PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/) · [doi](https://doi.org/10.1007/s10689-021-00269-7) |
| 2 | Isolation and characterization of human patched 2 (PTCH2), a putative tumour suppressor gene inbasal cell carcinoma and medulloblastoma on chromosome 1p32. *Hum Mol Genet* | 1999 | [PMID:9931336](https://pubmed.ncbi.nlm.nih.gov/9931336/) · [doi](https://doi.org/10.1093/hmg/8.2.291) |
| 3 | A missense mutation in PTCH2 underlies dominantly inherited NBCCS in a Chinese family. *J Med Genet* | 2008 | [PMID:18285427](https://pubmed.ncbi.nlm.nih.gov/18285427/) · [doi](https://doi.org/10.1136/jmg.2007.055343) |
| 4 | Ptch2 shares overlapping functions with Ptch1 in Smo regulation and limb development. *Dev Biol* | 2015 | [PMID:25448692](https://pubmed.ncbi.nlm.nih.gov/25448692/) · [doi](https://doi.org/10.1016/j.ydbio.2014.10.023) |
| 5 | Ptch2 loss drives myeloproliferation and myeloproliferative neoplasm progression. *J Exp Med* | 2016 | [PMID:26834157](https://pubmed.ncbi.nlm.nih.gov/26834157/) · [doi](https://doi.org/10.1084/jem.20150556) |
| 6 | Lack of Rb and p53 delays cerebellar development and predisposes to large cell anaplastic medulloblastoma through amplification of N-Myc and Ptch2. *Cancer Res* | 2006 | [PMID:16707443](https://pubmed.ncbi.nlm.nih.gov/16707443/) · [doi](https://doi.org/10.1158/0008-5472.CAN-05-3545) |
| 7 | Hotspot DAXX, PTCH2 and CYFIP2 mutations in pancreatic neuroendocrine neoplasms. *Endocr Relat Cancer* | 2019 | [PMID:30021865](https://pubmed.ncbi.nlm.nih.gov/30021865/) · [doi](https://doi.org/10.1530/ERC-18-0120) |
| 8 | The role of the Hedgehog signaling pathway in cancer: A comprehensive review. *Bosn J Basic Med Sci* | 2018 | [PMID:29274272](https://pubmed.ncbi.nlm.nih.gov/29274272/) · [doi](https://doi.org/10.17305/bjbms.2018.2756) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | ClinGen gene–disease validity — PTCH2 / nevoid basal cell carcinoma syndrome (MONDO:0007187), AD, SOP6: **Limited**, classified 2018-10-12 (PTCH1 on the same disease: **Definitive**) | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_d189ca00-ba80-49af-9b2e-8523c8d29a44-2018-10-12T213908.660Z) |
| 11 | CIViC — PTCH2 (gene 6848): 0 curated variants; PTCH1 (gene 4645): 8 | — | [civicdb.org](https://civicdb.org/genes/6848) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PTCH2",
  "hgnc_id": "HGNC:9586",
  "aliases": [
    "PTC2",
    "SLC65B2"
  ],
  "aliases_source": "NCBI Gene GeneID:8643 (otheraliases: PTC2, SLC65B2), read 2026-12-04; cross-checked against HGNC:9586. Caution: PTC2 as a search term returns RET/PTC2 thyroid oncogene and yeast Ptc2 phosphatase papers, not this gene.",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "A dedicated reassessment concluded it is untenable that PTCH2 is a Gorlin syndrome gene and that it should not be on diagnostic panels, because loss-of-function variants are common in the general population including homozygous carriers with no phenotype (PMID:34170463); ClinGen grades PTCH2 Limited against PTCH1 Definitive. The one medulloblastoma model implicating Ptch2 found amplification rather than loss, and the clearest tumour-suppressor result is murine and haematological — the one group no panel here lists.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Recorded as tsg to mirror the panels. The base is one truncating mutation in a medulloblastoma and one splice-donor change in a basal cell carcinoma from the 1999 characterisation, never replicated; PTCH2 is long and broadly expressed, the Lawrence 2013 artefact profile, and loss-of-function variants are common in healthy people."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "myeloproliferative neoplasm"
      ],
      "note": "Listed although no panel claims it: Ptch2-deficient mice develop a myeloproliferative phenotype and Ptch2 loss in niche or haematopoietic cells converts chronic JAK2V617F MPN into lethal leukaemia (PMID:26834157). This is the clearest loss-of-function result for PTCH2 anywhere retrieved, but it is murine and singular."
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
      "note": "A carried-over adult call with no human paediatric cohort behind it. The medulloblastoma Hedgehog story belongs to PTCH1; the one mouse model implicating Ptch2 found amplification of N-Myc and Ptch2, a copy-number gain whose sign is the reverse of the panel's deletion flag."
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
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:30021865"
      ],
      "refuting": [
        "PMID:23770567"
      ],
      "note": "Recurrent same-position PTCH2 mutations were reported alongside DAXX and CYFIP2 in 38 pancreatic neuroendocrine neoplasms, many of them low-abundance subclonal calls. One small cohort with no replication retrieved, in a long broadly expressed gene — the recurrence claim Lawrence 2013 warns about."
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
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:18285427"
      ],
      "refuting": [
        "PMID:34170463",
        "CLINGEN:PTCH2-nbccs"
      ],
      "note": "PTCH2 R719Q segregated in one Chinese NBCCS family, was absent from 520 controls and was functionally inactivating. Against that, the 2022 reassessment judged that none of the published PTCH2 variants in Gorlin families meet current pathogenicity criteria, and found none in 21 PTCH1/SUFU-negative Gorlin families; ClinGen grades the relationship Limited."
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
        "PMID:9931336"
      ],
      "refuting": [
        "PMID:34170463",
        "PMID:25448692"
      ],
      "note": "One truncating mutation in a medulloblastoma and one splice-donor change in a basal cell carcinoma, in the 1999 characterisation, never replicated. Loss-of-function PTCH2 variants are frequent in the general population, and Ptch2 is dispensable for embryogenesis and functionally redundant with Ptch1."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication retrieved reports a structural variant disrupting PTCH2 as a driver event. Searched PTCH2[Title] OR PTC2[Title] (66), the same restricted to cancer terms (20), and bare PTCH2 AND medulloblastoma (16); nothing on structural variants appeared."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:34170463",
        "PMID:25448692",
        "PMID:16707443"
      ],
      "note": "Homozygous loss-of-function PTCH2 carriers exist in the general population with no clinical phenotype, and Ptch2 is dispensable for embryogenesis — complete biallelic loss is tolerated. Where a PTCH2 copy-number event has been implicated in a tumour it was amplification, in Rb/p53-null mouse medulloblastoma, consistent with PTCH2 being a Hedgehog target gene whose level rises with pathway activity (PMID:29274272)."
    }
  ],
  "panel_claims": {
    "gene": "PTCH2",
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
        "events": [
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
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
          "hotspot",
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
        "events": [
          "missense",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:34170463",
      "type": "publication",
      "title": "PTCH2 is not a strong candidate gene for gorlin syndrome predisposition.",
      "journal": "Familial cancer",
      "year": 2022,
      "pmid": "34170463",
      "doi": "10.1007/s10689-021-00269-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34170463/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:9931336",
      "type": "publication",
      "title": "Isolation and characterization of human patched 2 (PTCH2), a putative tumour suppressor gene inbasal cell carcinoma and medulloblastoma on chromosome 1p32.",
      "journal": "Human molecular genetics",
      "year": 1999,
      "pmid": "9931336",
      "doi": "10.1093/hmg/8.2.291",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9931336/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:18285427",
      "type": "publication",
      "title": "A missense mutation in PTCH2 underlies dominantly inherited NBCCS in a Chinese family.",
      "journal": "Journal of medical genetics",
      "year": 2008,
      "pmid": "18285427",
      "doi": "10.1136/jmg.2007.055343",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18285427/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25448692",
      "type": "publication",
      "title": "Ptch2 shares overlapping functions with Ptch1 in Smo regulation and limb development.",
      "journal": "Developmental biology",
      "year": 2015,
      "pmid": "25448692",
      "doi": "10.1016/j.ydbio.2014.10.023",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25448692/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26834157",
      "type": "publication",
      "title": "Ptch2 loss drives myeloproliferation and myeloproliferative neoplasm progression.",
      "journal": "The Journal of experimental medicine",
      "year": 2016,
      "pmid": "26834157",
      "doi": "10.1084/jem.20150556",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26834157/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:16707443",
      "type": "publication",
      "title": "Lack of Rb and p53 delays cerebellar development and predisposes to large cell anaplastic medulloblastoma through amplification of N-Myc and Ptch2.",
      "journal": "Cancer research",
      "year": 2006,
      "pmid": "16707443",
      "doi": "10.1158/0008-5472.CAN-05-3545",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16707443/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30021865",
      "type": "publication",
      "title": "Hotspot DAXX, PTCH2 and CYFIP2 mutations in pancreatic neuroendocrine neoplasms.",
      "journal": "Endocrine-related cancer",
      "year": 2019,
      "pmid": "30021865",
      "doi": "10.1530/ERC-18-0120",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30021865/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29274272",
      "type": "publication",
      "title": "The role of the Hedgehog signaling pathway in cancer: A comprehensive review.",
      "journal": "Bosnian journal of basic medical sciences",
      "year": 2018,
      "pmid": "29274272",
      "doi": "10.17305/bjbms.2018.2756",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29274272/",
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
      "id": "PMID:8662982",
      "type": "publication",
      "title": "Mitogenic signaling by Ret/ptc2 requires association with enigma via a LIM domain.",
      "journal": "The Journal of biological chemistry",
      "year": 1996,
      "pmid": "8662982",
      "doi": "10.1074/jbc.271.22.12691",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8662982/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12667463",
      "type": "publication",
      "title": "PP2C phosphatases Ptc2 and Ptc3 are required for DNA checkpoint inactivation after a double-strand break.",
      "journal": "Molecular cell",
      "year": 2003,
      "pmid": "12667463",
      "doi": "10.1016/s1097-2765(03)00058-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12667463/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CLINGEN:PTCH2-nbccs",
      "type": "database",
      "title": "ClinGen gene-disease validity: PTCH2 / nevoid basal cell carcinoma syndrome (MONDO:0007187), autosomal dominant, SOP6 — Limited, classified 2018-10-12 (PTCH1 on the same disease: Definitive)",
      "journal": "ClinGen",
      "year": 2018,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_d189ca00-ba80-49af-9b2e-8523c8d29a44-2018-10-12T213908.660Z",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CIVIC:6848",
      "type": "database",
      "title": "CIViC gene record for PTCH2 (gene 6848): 0 curated variants; PTCH1 (gene 4645) carries 8, including Deletion, LOH and Loss-of-function",
      "journal": "CIViC",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/genes/6848",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
