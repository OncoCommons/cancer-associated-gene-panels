# PRKD1 — evidence as a cancer driver

PRKD1 is a real, well-replicated cancer driver and the panels have it upside down.
Five panels type it `TSG`. The primary literature establishes the opposite: the
recurrent **E710D hotspot is kinase-activating**, found in 72.9% of polymorphous
low-grade adenocarcinomas of the salivary glands and shown functionally to drive the
tumour ([PMID:25240283](https://pubmed.ncbi.nlm.nih.gov/25240283/)), replicated by an
independent group at 100% specificity against adenoid cystic carcinoma and pleomorphic
adenoma ([PMID:29266837](https://pubmed.ncbi.nlm.nih.gov/29266837/)) and consolidated
in the salivary pathology consensus
([PMID:33526217](https://pubmed.ncbi.nlm.nih.gov/33526217/)). The structural events are
activating fusions, not gene-body disruption. There *is* tumour-suppressor-like biology
for PRKD1 — it maintains the epithelial phenotype in breast and its promoter is
progressively methylated with tumour invasiveness
([PMID:23971832](https://pubmed.ncbi.nlm.nih.gov/23971832/)) — but that is **epigenetic
silencing, not a genomic loss-of-function event**, and no flag on any of these panels
can report it. A separate caution: PRKD1 mutation is salivary-tumour-specific and was
not found in other solid tumours or leukaemias
([PMID:26518775](https://pubmed.ncbi.nlm.nih.gov/26518775/)).

**Verdict:** `established` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

Four Hartwig_AS versions carry PRKD1 as an adult-solid TSG with the full loss-of-function
event set plus a hotspot flag; ITCC_PEAD carries it as a paediatric TSG with missense and
deletion. All five agree on the class, and all five disagree with the literature.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v3.0.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| paediatric | ITCC_PEAD #v1.0.0 | TSG | missense, deletion |

## Gene class by cancer type

### Adult solid tumours — ONCO, not TSG, high confidence

PRKD1 encodes protein kinase D1, a serine/threonine kinase. The E710D substitution is
**kinase-activating**, and the original study demonstrated functionally that this
alteration likely constitutes the driver of polymorphous low-grade adenocarcinoma
([PMID:25240283](https://pubmed.ncbi.nlm.nih.gov/25240283/)). PLGAs that lack E710D
instead carry PRKD1, PRKD2 or PRKD3 *rearrangements* — again gain-of-function events
producing a fusion kinase — and were shown not to be driven by kinase-domain mutations
in the paralogues ([PMID:26426580](https://pubmed.ncbi.nlm.nih.gov/26426580/)).
Cribriform adenocarcinoma of the salivary gland shows a high frequency of PRKD1/2/3
fusion ([PMID:33526217](https://pubmed.ncbi.nlm.nih.gov/33526217/)), with new partners
still being reported ([PMID:37278437](https://pubmed.ncbi.nlm.nih.gov/37278437/)).

The counter-evidence is real but is of a different kind. In breast, PKD1 prevents
epithelial-to-mesenchymal transition, the PRKD1 promoter is aberrantly methylated and
silenced with increasing tumour aggressiveness, and reversing that methylation with
decitabine blocks invasion and lung metastasis in a PKD1-dependent fashion
([PMID:23971832](https://pubmed.ncbi.nlm.nih.gov/23971832/)). In pancreatic ductal
adenocarcinoma the sign flips back: PRKD1 expression is *raised* by oncogenic
KRas–NF-κB signalling and linked to oncogenic signalling
([PMID:27649783](https://pubmed.ncbi.nlm.nih.gov/27649783/)). Both of these are
expression-level phenomena. Neither is a mutation, a deletion or a rearrangement, so
neither is reportable by any flag these panels set.

Entity matters: PRKD1 mutation was sought and **not found** in a survey of other solid
tumours and leukaemias, the authors describing it as a salivary-tumour-specific mutation
([PMID:26518775](https://pubmed.ncbi.nlm.nih.gov/26518775/)). A pan-adult-solid PRKD1
call is wider than the evidence.

CIViC holds a gene record for PRKD1 (gene 4525) with **zero curated variants**, read
2026-12-04, so the salivary hotspot has no curated clinical interpretation there either.

### Haematological — not reviewed

No panel in this repository lists PRKD1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PRKD1 has no haematological role.

### Paediatric — no cancer evidence; the paediatric PRKD1 literature is a germline developmental syndrome

ITCC_PEAD flags PRKD1 missense and deletion in childhood cancers. No paediatric tumour
cohort retrieved in this review implicates PRKD1 in any childhood malignancy. What the
paediatric PRKD1 literature does contain is **TEBC / CHDED syndrome** — an autosomal
dominant telangiectasia–ectodermal dysplasia–brachydactyly–cardiac anomaly disorder
caused by germline PRKD1 variants, most of them missense
([PMID:38677542](https://pubmed.ncbi.nlm.nih.gov/38677542/)), including splice variants
causing exon skipping ([PMID:41136760](https://pubmed.ncbi.nlm.nih.gov/41136760/)).
ClinGen's only PRKD1 gene–disease entries are for congenital heart disease (`Limited`,
both AD and AR, classified 2024-04-30); it holds no PRKD1 cancer entry at all. A PRKD1
missense found in a child is substantially more likely to be a TEBC/CHDED variant than
a somatic cancer driver, and reporting it under a TSG heading would be doubly wrong.

### Haematological — not claimed, and specifically looked for and not found

No panel lists PRKD1 for haematological disease, which is consistent with
[PMID:26518775](https://pubmed.ncbi.nlm.nih.gov/26518775/) reporting absence of PRKD1
mutation in leukaemias.

## Events

### hotspot — supporting (high)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- PRKD1 hotspot mutations encoding p.Glu710Asp in 72.9% of polymorphous low-grade
  adenocarcinomas and in no other salivary gland tumour type; functional studies showed
  the alteration is kinase-activating and likely the driver
  ([PMID:25240283](https://pubmed.ncbi.nlm.nih.gov/25240283/)).
- Independent replication: E710D was 100% specific for polymorphous adenocarcinoma
  against adenoid cystic carcinoma and pleomorphic adenoma on paired FNA and surgical
  specimens, with 50% sensitivity
  ([PMID:29266837](https://pubmed.ncbi.nlm.nih.gov/29266837/)).
- Consensus restatement in the salivary pathology literature
  ([PMID:33526217](https://pubmed.ncbi.nlm.nih.gov/33526217/)).

**Refuting**

- Nothing argues against the hotspot itself. The caveat is scope, not existence: PRKD1
  mutation was not found in other solid tumours or leukaemias
  ([PMID:26518775](https://pubmed.ncbi.nlm.nih.gov/26518775/)), so the flag is right for
  salivary gland carcinoma and unsupported elsewhere.

**This flag is correct and its class label is not.** A hotspot under `likelihoodType=TSG`
invites the reader to interpret an activating kinase mutation as loss of function.

### missense — mixed (moderate)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- E710D is a missense change, so adult-solid missense reporting is what makes the
  established driver visible ([PMID:25240283](https://pubmed.ncbi.nlm.nih.gov/25240283/),
  [PMID:29266837](https://pubmed.ncbi.nlm.nih.gov/29266837/)).

**Refuting**

- Non-salivary: PRKD1 mutations were absent from a survey of other solid tumours and
  leukaemias ([PMID:26518775](https://pubmed.ncbi.nlm.nih.gov/26518775/)). Note also
  that in the FNA study, PRKD1 point mutations *outside* the hotspot were found in
  adenoid cystic carcinoma and argued against a PLGA diagnosis
  ([PMID:29266837](https://pubmed.ncbi.nlm.nih.gov/29266837/)) — generic missense
  reporting therefore carries a different meaning from hotspot reporting here.
- Paediatric: germline PRKD1 missense variants cause TEBC/CHDED syndrome
  ([PMID:38677542](https://pubmed.ncbi.nlm.nih.gov/38677542/)), so a paediatric PRKD1
  missense call is more likely developmental than oncogenic.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- None. No nonsense, frameshift or splice PRKD1 variant is reported as a somatic cancer
  driver in any retrieved publication.

**Refuting**

- The established mechanism is kinase **activation**
  ([PMID:25240283](https://pubmed.ncbi.nlm.nih.gov/25240283/)); truncating the kinase is
  the wrong sign for a gain-of-function driver.
- The one PRKD1 splice variant characterised in the literature — c.1906-1G>T, causing
  complete skipping of exon 14 — is a **germline CHDED syndrome** variant, not a tumour
  event ([PMID:41136760](https://pubmed.ncbi.nlm.nih.gov/41136760/)).
- PRKD1 mutations absent outside salivary tumours
  ([PMID:26518775](https://pubmed.ncbi.nlm.nih.gov/26518775/)).

### disruption — supporting (moderate)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- PLGAs lacking E710D carry somatic rearrangements of PRKD1, PRKD2 or PRKD3
  ([PMID:26426580](https://pubmed.ncbi.nlm.nih.gov/26426580/)), and cribriform
  adenocarcinoma of salivary gland shows a high frequency of PRKD1/2/3 fusion
  ([PMID:33526217](https://pubmed.ncbi.nlm.nih.gov/33526217/)); a novel STRN3::PRKD1
  fusion has been reported in CASG with high-grade transformation
  ([PMID:37278437](https://pubmed.ncbi.nlm.nih.gov/37278437/)).

**Refuting**

- Nothing refutes the events. What is wrong is the reading: these are **activating
  fusions**, the counterpart of the E710D hotspot, not disruption of a tumour
  suppressor's gene body. Under a TSG label the same call means the opposite thing.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- None. No homozygous PRKD1 deletion is reported as a driver in any retrieved paper.

**Refuting**

- The driver mechanism is activating ([PMID:25240283](https://pubmed.ncbi.nlm.nih.gov/25240283/))
  and PRKD1 mutation is salivary-specific
  ([PMID:26518775](https://pubmed.ncbi.nlm.nih.gov/26518775/)).

**The event that actually matters here is not reportable.** The genuine
tumour-suppressor-like behaviour of PRKD1 is in breast, and it operates by **promoter
hypermethylation and transcriptional silencing**, which increases with tumour
aggressiveness and is pharmacologically reversible
([PMID:23971832](https://pubmed.ncbi.nlm.nih.gov/23971832/)). A copy-number flag will
never see it. If the maintainers want PRKD1's tumour-suppressor biology represented,
the mechanism is methylation/expression, not deletion — and none of the five panels
sets an expression flag for this gene.

## Sources

Resolved through PubMed on 2026-12-04. The ClinGen and CIViC records were read the same
day; their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Hotspot activating PRKD1 somatic mutations in polymorphous low-grade adenocarcinomas of the salivary glands. *Nat Genet* | 2014 | [PMID:25240283](https://pubmed.ncbi.nlm.nih.gov/25240283/) · [doi](https://doi.org/10.1038/ng.3096) |
| 2 | The PRKD1 E710D hotspot mutation is highly specific in separating polymorphous adenocarcinoma of the palate from adenoid cystic carcinoma and pleomorphic adenoma on FNA. *Cancer Cytopathol* | 2018 | [PMID:29266837](https://pubmed.ncbi.nlm.nih.gov/29266837/) · [doi](https://doi.org/10.1002/cncy.21959) |
| 3 | Polymorphous Adenocarcinoma. *Surg Pathol Clin* | 2021 | [PMID:33526217](https://pubmed.ncbi.nlm.nih.gov/33526217/) · [doi](https://doi.org/10.1016/j.path.2020.09.011) |
| 4 | Lack of PRKD2 and PRKD3 kinase domain somatic mutations in PRKD1 wild-type classic polymorphous low-grade adenocarcinomas of the salivary gland. *Histopathology* | 2016 | [PMID:26426580](https://pubmed.ncbi.nlm.nih.gov/26426580/) · [doi](https://doi.org/10.1111/his.12883) |
| 5 | A novel STRN3::PRKD1 fusion in a cribriform adenocarcinoma of salivary gland with high-grade transformation. *Genes Chromosomes Cancer* | 2023 | [PMID:37278437](https://pubmed.ncbi.nlm.nih.gov/37278437/) · [doi](https://doi.org/10.1002/gcc.23181) |
| 6 | Absence of PRKD1 Mutation, a Salivary Tumor-Specific Mutation, in Solid Tumors and Leukemias. *Pathol Oncol Res* | 2016 | [PMID:26518775](https://pubmed.ncbi.nlm.nih.gov/26518775/) · [doi](https://doi.org/10.1007/s12253-015-0001-1) |
| 7 | Pharmacologic reversion of epigenetic silencing of the PRKD1 promoter blocks breast tumor cell invasion and metastasis. *Breast Cancer Res* | 2013 | [PMID:23971832](https://pubmed.ncbi.nlm.nih.gov/23971832/) · [doi](https://doi.org/10.1186/bcr3460) |
| 8 | The PRKD1 promoter is a target of the KRas-NF-κB pathway in pancreatic cancer. *Sci Rep* | 2016 | [PMID:27649783](https://pubmed.ncbi.nlm.nih.gov/27649783/) · [doi](https://doi.org/10.1038/srep33758) |
| 9 | PRKD1-related telangiectasia-ectodermal dysplasia-brachydactyly-cardiac anomaly syndrome: Case report and review of the literature. *Eur J Med Genet* | 2024 | [PMID:38677542](https://pubmed.ncbi.nlm.nih.gov/38677542/) · [doi](https://doi.org/10.1016/j.ejmg.2024.104942) |
| 10 | Tetralogy of Fallot and craniosynostosis - differential manifestation in a familial case of CHDED syndrome caused by novel pathogenic PRKD1 variant. *J Hum Genet* | 2026 | [PMID:41136760](https://pubmed.ncbi.nlm.nih.gov/41136760/) · [doi](https://doi.org/10.1038/s10038-025-01415-0) |
| 11 | ClinGen gene–disease validity — PRKD1 / congenital heart disease (MONDO:0005453), AD and AR, SOP10: **Limited**, classified 2024-04-30. No PRKD1 cancer entry. | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_1dc39882-3a53-46eb-aa2f-0d92ed03605b-2024-04-30T050000.000Z) |
| 12 | CIViC — PRKD1 (gene 4525): 0 curated variants | — | [civicdb.org](https://civicdb.org/genes/4525) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PRKD1",
  "hgnc_id": "HGNC:9407",
  "aliases": [
    "PKD1",
    "PRKCM",
    "PKCM",
    "PKC-mu",
    "PKD",
    "CHDED"
  ],
  "aliases_source": "NCBI Gene GeneID:5587 (otheraliases: CHDED, PKC-MU, PKCM, PKD, PKD1, PRKCM), read 2026-12-04; cross-checked against HGNC:9407 (prev_symbol PRKCM). Note PKD1 is also the HGNC symbol of polycystic kidney disease 1 on 16p13.3 — a different gene.",
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "PRKD1 is an established driver and the panels have the sign inverted: the recurrent E710D hotspot is kinase-ACTIVATING, present in 72.9% of polymorphous low-grade adenocarcinoma of the salivary glands and independently replicated, yet all five panels type the gene TSG. The genuine tumour-suppressor-like biology (promoter methylation silencing PRKD1 in invasive breast cancer) is epigenetic and cannot be reported by any flag these panels set.",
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
        "polymorphous adenocarcinoma of salivary gland",
        "cribriform adenocarcinoma of salivary gland"
      ],
      "note": "The driver event is an activating kinase mutation (E710D) or an activating PRKD1/2/3 fusion, both restricted to salivary gland carcinoma; PRKD1 mutation was sought and not found in other solid tumours or leukaemias (PMID:26518775), so even the ONCO call should be entity-restricted rather than pan-adult-solid."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PRKD1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PRKD1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric tumour cohort retrieved implicates PRKD1 in any childhood malignancy; the class is carried from the adult mechanism purely for consistency of sign. The actual paediatric PRKD1 literature is germline TEBC/CHDED developmental syndrome (PMID:38677542, PMID:41136760), so a paediatric PRKD1 missense is more likely developmental than oncogenic."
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
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:25240283",
        "PMID:29266837",
        "PMID:33526217"
      ],
      "refuting": [
        "PMID:26518775"
      ],
      "note": "E710D in 72.9% of PLGA, functionally shown to be kinase-activating, and 100% specific for polymorphous adenocarcinoma against ACC and pleomorphic adenoma on FNA. The flag is correct; the TSG class label attached to it is not, because it invites reading an activating kinase mutation as loss of function. Scope caveat: not found outside salivary tumours."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:25240283",
        "PMID:29266837"
      ],
      "refuting": [
        "PMID:26518775",
        "PMID:38677542"
      ],
      "note": "E710D is a missense change, so adult-solid missense reporting is how the established driver becomes visible. Against that: PRKD1 missense was absent from non-salivary solid tumours and leukaemias, non-hotspot PRKD1 point mutations in the FNA study argued against rather than for a PLGA diagnosis, and germline PRKD1 missense causes TEBC/CHDED syndrome, which dominates the paediatric setting."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:25240283",
        "PMID:41136760",
        "PMID:26518775"
      ],
      "note": "No somatic truncating PRKD1 variant is reported as a cancer driver. The established mechanism is kinase activation, so truncation is the wrong sign, and the one characterised PRKD1 splice variant (c.1906-1G>T, exon 14 skipping) is a germline CHDED syndrome variant."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:26426580",
        "PMID:33526217",
        "PMID:37278437"
      ],
      "refuting": [],
      "note": "PRKD1 rearrangements are real and recurrent in PLGA and cribriform adenocarcinoma of salivary gland. But they are ACTIVATING fusions, the structural counterpart of E710D, not disruption of a tumour suppressor's gene body; under a TSG label the same call carries the opposite meaning."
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
        "PMID:25240283",
        "PMID:26518775"
      ],
      "note": "No homozygous PRKD1 deletion is reported as a driver anywhere. Separately, the event that would actually matter is not reportable: PRKD1's tumour-suppressor-like role in breast works through promoter hypermethylation and transcriptional silencing (PMID:23971832), which no copy-number flag can see, and none of the five panels sets an expression flag for this gene."
    }
  ],
  "panel_claims": {
    "gene": "PRKD1",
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
      "id": "PMID:25240283",
      "type": "publication",
      "title": "Hotspot activating PRKD1 somatic mutations in polymorphous low-grade adenocarcinomas of the salivary glands.",
      "journal": "Nature genetics",
      "year": 2014,
      "pmid": "25240283",
      "doi": "10.1038/ng.3096",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25240283/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29266837",
      "type": "publication",
      "title": "The PRKD1 E710D hotspot mutation is highly specific in separating polymorphous adenocarcinoma of the palate from adenoid cystic carcinoma and pleomorphic adenoma on FNA.",
      "journal": "Cancer cytopathology",
      "year": 2018,
      "pmid": "29266837",
      "doi": "10.1002/cncy.21959",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29266837/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33526217",
      "type": "publication",
      "title": "Polymorphous Adenocarcinoma.",
      "journal": "Surgical pathology clinics",
      "year": 2021,
      "pmid": "33526217",
      "doi": "10.1016/j.path.2020.09.011",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33526217/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26426580",
      "type": "publication",
      "title": "Lack of PRKD2 and PRKD3 kinase domain somatic mutations in PRKD1 wild-type classic polymorphous low-grade adenocarcinomas of the salivary gland.",
      "journal": "Histopathology",
      "year": 2016,
      "pmid": "26426580",
      "doi": "10.1111/his.12883",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26426580/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37278437",
      "type": "publication",
      "title": "A novel STRN3::PRKD1 fusion in a cribriform adenocarcinoma of salivary gland with high-grade transformation.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2023,
      "pmid": "37278437",
      "doi": "10.1002/gcc.23181",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37278437/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26518775",
      "type": "publication",
      "title": "Absence of PRKD1 Mutation, a Salivary Tumor-Specific Mutation, in Solid Tumors and Leukemias.",
      "journal": "Pathology oncology research : POR",
      "year": 2016,
      "pmid": "26518775",
      "doi": "10.1007/s12253-015-0001-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26518775/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23971832",
      "type": "publication",
      "title": "Pharmacologic reversion of epigenetic silencing of the PRKD1 promoter blocks breast tumor cell invasion and metastasis.",
      "journal": "Breast cancer research : BCR",
      "year": 2013,
      "pmid": "23971832",
      "doi": "10.1186/bcr3460",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23971832/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27649783",
      "type": "publication",
      "title": "The PRKD1 promoter is a target of the KRas-NF-κB pathway in pancreatic cancer.",
      "journal": "Scientific reports",
      "year": 2016,
      "pmid": "27649783",
      "doi": "10.1038/srep33758",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27649783/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38677542",
      "type": "publication",
      "title": "PRKD1-related telangiectasia-ectodermal dysplasia-brachydactyly-cardiac anomaly syndrome: Case report and review of the literature.",
      "journal": "European journal of medical genetics",
      "year": 2024,
      "pmid": "38677542",
      "doi": "10.1016/j.ejmg.2024.104942",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38677542/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:41136760",
      "type": "publication",
      "title": "Tetralogy of Fallot and craniosynostosis - differential manifestation in a familial case of CHDED syndrome caused by novel pathogenic PRKD1 variant.",
      "journal": "Journal of human genetics",
      "year": 2026,
      "pmid": "41136760",
      "doi": "10.1038/s10038-025-01415-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41136760/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CLINGEN:PRKD1-chd",
      "type": "database",
      "title": "ClinGen gene-disease validity: PRKD1 / congenital heart disease (MONDO:0005453), SOP10 — Limited (autosomal dominant and autosomal recessive entries), classified 2024-04-30; no PRKD1 cancer entry",
      "journal": "ClinGen",
      "year": 2024,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_1dc39882-3a53-46eb-aa2f-0d92ed03605b-2024-04-30T050000.000Z",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CIVIC:4525",
      "type": "database",
      "title": "CIViC gene record for PRKD1 (gene 4525): 0 curated variants",
      "journal": "CIViC",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/genes/4525",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
