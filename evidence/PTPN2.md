# PTPN2 — evidence as a cancer driver

PTPN2 (protein tyrosine phosphatase non-receptor type 2, published almost everywhere as **TC-PTP**) is a cytosolic phosphatase that dephosphorylates JAK1, JAK3, STAT1/5/6 and several receptor tyrosine kinases. Its cancer role is uncontested and it runs in one direction: **loss of PTPN2 releases JAK/STAT signalling, and loss is the oncogenic event.** Focal deletion of the locus was found in T-cell acute lymphoblastic leukaemia and then confirmed in a 430-patient adult and paediatric cohort at 8% incidence, co-occurring with TLX1 deregulation and gain-of-function alterations in the IL7R/JAK-STAT pathway; copy loss is also present in 15-18% of breast cancers. This is a genuine case where a tumour suppressor is doing exactly what the label says, so the usual trap in this repository — a truncation that removes a negative regulatory element and therefore *activates* a gene — does not apply here. The single most important caveat is the opposite one: the ITCC paediatric panel sets `reportAmplification=TRUE` on a gene it simultaneously classifies as a TSG, and nothing in the literature supports reporting PTPN2 copy gain.

**Verdict:** `established` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

Five panels list PTPN2 across two cancer type groups, and they agree on the class (TSG) while disagreeing sharply on which events to report.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0, 2.2.0, 2.3.0, 3.0.0 | TSG | deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | hotspot, missense, truncating, disruption, amplification, deletion |

All four Hartwig versions are identical: `reportDeletion` and nothing else. ITCC_PEAD turns on everything.

## Aliases searched

Aliases were read from NCBI Gene **GeneID:5771** on 2026-12-04 via E-utilities `esummary` (`otheraliases`), and cross-checked against **HGNC:9650** through `rest.genenames.org` the same day. What each query returned:

| Alias | Query | Yield |
| --- | --- | --- |
| PTPN2 (HGNC symbol) | `PTPN2[Title] AND deletion[Title]` | 4 records; the two load-bearing ones are Kleppe 2010 and Wiede 2020 |
| PTPN2 | `PTPN2[Title] AND (T-cell acute lymphoblastic OR pediatric OR paediatric OR childhood)[Title]` | 5 records; found the 430-patient Alcantara cohort and a childhood type 1 diabetes paper that is not cancer |
| PTPN2 | `PTPN2[Title] AND (tumor suppressor OR breast OR colorectal OR melanoma)[Title]` | 11 records |
| PTPN2 | `PTPN2[Title] AND (mutations OR inactivation OR loss)[Title]` | 3 records |
| TC-PTP | `TC-PTP[Title] AND (tumor OR cancer OR leukemia)[Title]` | 6 records, all mechanistic or drug-target; no new cohort |
| TCPTP, TC45 | `(TCPTP[Title] OR TC45[Title]) AND (tumor OR cancer OR leukemia OR lymphoma OR carcinoma)[Title]` | 10 records, same character |
| TC48, TCELLPTP, PTN2, PTPT | pooled title search with the above | TCELLPTP returned nothing (PubMed dropped the term from the translation); the rest contribute only signalling and metabolism papers |
| bare symbol, no `[Title]` | `PTPN2 AND amplification AND neoplasms[MeSH Terms]` | 5 records; this is the step that surfaced Alcantara 2019 again and confirmed there is no amplification literature |
| bare symbol, no `[Title]` | `PTPN2 AND (passenger OR false positive OR reappraisal OR revisited) AND cancer` | **checked, empty** — zero records |

The unrestricted search maps through the `ptpn2 protein human` supplementary concept, which is why the bare-symbol queries behave usefully here.

OncoKB carries PTPN2 in its curated gene list but annotates it **neither oncogene nor TSG**, with no therapeutic level — read from `allCuratedGenes` on 2026-12-04. COSMIC Cancer Gene Census and IntOGen gene pages could not be retrieved programmatically in this environment, so this review rests on the primary literature plus OncoKB.

## Gene class by cancer type

### Adult solid tumours — TSG, moderate confidence

PTPN2 behaves as a tumour suppressor in solid tissue, but the evidence is expression- and copy-number-based rather than driver-discovery-based. In a pre-menopausal breast cancer cohort, low PTPN2 protein was found in 110 of 219 tumours (50.2%) and gene copy loss in 33 of 214 (15.4%), with low protein associated with higher relapse in Luminal A and HER2-positive but not triple-negative disease; knockdown altered Met, Akt, Erk and STAT3 phosphorylation in a subtype-dependent way ([PMID:31025094](https://pubmed.ncbi.nlm.nih.gov/31025094/)). No adult solid-tumour driver-discovery cohort I could find names PTPN2 as a significantly mutated gene, which is consistent with the Hartwig panels reporting deletion alone and nothing else.

A context-dependent complication deserves recording rather than hiding: myeloid-specific PTPN2 deletion in mice *protects* from colitis-associated tumour formation through IL-1β-dependent inflammasome activation ([PMID:29444435](https://pubmed.ncbi.nlm.nih.gov/29444435/)). That is a stromal/immune-compartment effect, not a statement about tumour-cell PTPN2 copy number, and it does not change the somatic call — but it does mean "PTPN2 loss is bad" is not universally true across compartments.

### Haematological — not reviewed

No panel in this repository lists PTPN2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PTPN2 has no haematological role.

### Paediatric — TSG, moderate confidence

The paediatric evidence is T-ALL and it is good. Multiplex ligation-dependent probe amplification across 430 patients — 216 adults on GRAALL03/05 and 214 children on FRALLE2000 — found PTPN2 deletion in 8% overall, 9% of adults and 6% of children, associated with αβ lineage and TLX1 deregulation, positively correlated with gain-of-function alterations in IL7R/JAK-STAT and with PHF6 and WT1 mutations, and mutually exclusive with PTEN deletion ([PMID:31270080](https://pubmed.ncbi.nlm.nih.gov/31270080/)). The paediatric rate is measured directly in children, so this is not an adult call carried across. What *is* carried across without support is the rest of the ITCC flag set.

## Events

### deletion — supporting (high)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- Focal deletions of PTPN2 identified in human T-ALL, specifically in cases with aberrant TLX1 expression including four with NUP214-ABL1; knockdown increased proliferation and cytokine sensitivity, and PTPN2 was shown to negatively regulate NUP214-ABL1 kinase activity. *Nature genetics* 2010 — [PMID:20473312](https://pubmed.ncbi.nlm.nih.gov/20473312/)
- PTPN2 deletion cooperates with activating JAK1 mutations; Ptpn2 down-regulation sensitises lymphoid cells to JAK1-mediated transformation and reduces sensitivity to JAK inhibition. *Blood* 2011 — [PMID:21551237](https://pubmed.ncbi.nlm.nih.gov/21551237/)
- 8% deletion incidence across 430 adult and paediatric T-ALL patients, 9% adults and 6% children. *Blood advances* 2019 — [PMID:31270080](https://pubmed.ncbi.nlm.nih.gov/31270080/)
- Gene copy loss in 15.4% of 214 breast tumours, protein loss in 50.2%. *Journal of cancer research and clinical oncology* 2019 — [PMID:31025094](https://pubmed.ncbi.nlm.nih.gov/31025094/)

**Refuting**

- None found. Searched `PTPN2 AND (passenger OR false positive OR reappraisal OR revisited) AND cancer`, which returned zero records, and the alias title searches above, which returned no reappraisal of the deletion finding.

### truncating — supporting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting**

- Bi-allelic inactivation of PTPN2 by sequence change in the Hodgkin lymphoma line SUP-HD1 with associated JAK/STAT activation, and in 2 of 39 peripheral T-cell lymphomas not otherwise specified. *Haematologica* 2011 — [PMID:21791476](https://pubmed.ncbi.nlm.nih.gov/21791476/)
- The original T-ALL report establishes that inactivation of the gene, by whatever route, is the selected event. *Nature genetics* 2010 — [PMID:20473312](https://pubmed.ncbi.nlm.nih.gov/20473312/)

**Refuting**

- None found.

Truncating change is a genuine but minority route to PTPN2 loss. 2 of 39 is thin, and no paediatric series has reported the rate in children specifically.

### missense — supporting (low)

Flags: `reportMissense` · Groups: paediatric

**Supporting**

- Inactivating point mutations documented alongside truncating ones. *Haematologica* 2011 — [PMID:21791476](https://pubmed.ncbi.nlm.nih.gov/21791476/)

**Refuting**

- None found.

Low confidence on purpose. The mutations are dispersed, nobody has defined a functionally characterised missense set, and in practice this flag will return variants of uncertain significance far more often than it returns anything actionable.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting**

- none

**Refuting**

- none

No publication found describes a recurrent somatic hotspot position in PTPN2 in any cancer type. Searched the HGNC symbol and every NCBI alias with `hotspot`, `mutations`, `inactivation` and `loss` in the title, plus the unrestricted MeSH-mapped search. The lesion spectrum is whole-locus deletion plus scattered inactivating change, which is what a tumour suppressor looks like and is the opposite of a hotspot gene. This flag has no literature behind it either way.

### disruption — supporting (low)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- Focal deletion of the entire PTPN2 gene locus is the published mechanism. *Nature genetics* 2010 — [PMID:20473312](https://pubmed.ncbi.nlm.nih.gov/20473312/)
- Confirmed as a recurrent copy-number lesion in 430 patients. *Blood advances* 2019 — [PMID:31270080](https://pubmed.ncbi.nlm.nih.gov/31270080/)

**Refuting**

- None found.

Flagged as supporting but at low confidence, and the reason is worth stating plainly: this is an inference, not a tested claim. The published lesion is focal deletion; no series I found reports balanced structural variants breaking the PTPN2 gene body specifically. A structural variant that inactivates the gene is mechanistically the same thing as the deletion, so the flag is defensible, but nobody has measured how often that happens.

### amplification — refuting (moderate)

Flags: `reportAmplification` · Groups: paediatric

**Supporting**

- none

**Refuting**

- Deletion, not amplification, is the recurrent somatic event in T-ALL. *Nature genetics* 2010 — [PMID:20473312](https://pubmed.ncbi.nlm.nih.gov/20473312/)
- The 430-patient cohort measures deletion incidence; amplification is not a reported category. *Blood advances* 2019 — [PMID:31270080](https://pubmed.ncbi.nlm.nih.gov/31270080/)
- In vivo CRISPR screening identified PTPN2 as a gene whose *deletion* in tumour cells increases immunotherapy efficacy through enhanced interferon-γ-mediated antigen presentation and growth suppression — the direction of selection in tumours is loss. *Nature* 2017 — [PMID:28723893](https://pubmed.ncbi.nlm.nih.gov/28723893/)

This is a wrong-sign flag. Reporting PTPN2 amplification would surface copy gain of a gene whose cancer-relevant state is absence.

## Sources

Resolved through PubMed on 2026-12-04. The OncoKB entry was read on the same date; its content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Deletion of the protein tyrosine phosphatase gene PTPN2 in T-cell acute lymphoblastic leukemia. *Nature genetics* | 2010 | [PMID:20473312](https://pubmed.ncbi.nlm.nih.gov/20473312/) · [doi](https://doi.org/10.1038/ng.587) |
| 2 | PTPN2 negatively regulates oncogenic JAK1 in T-cell acute lymphoblastic leukemia. *Blood* | 2011 | [PMID:21551237](https://pubmed.ncbi.nlm.nih.gov/21551237/) · [doi](https://doi.org/10.1182/blood-2010-10-314286) |
| 3 | Mutation analysis of the tyrosine phosphatase PTPN2 in Hodgkin's lymphoma and T-cell non-Hodgkin's lymphoma. *Haematologica* | 2011 | [PMID:21791476](https://pubmed.ncbi.nlm.nih.gov/21791476/) · [doi](https://doi.org/10.3324/haematol.2011.041921) |
| 4 | Clinical and biological features of PTPN2-deleted adult and pediatric T-cell acute lymphoblastic leukemia. *Blood advances* | 2019 | [PMID:31270080](https://pubmed.ncbi.nlm.nih.gov/31270080/) · [doi](https://doi.org/10.1182/bloodadvances.2018028993) |
| 5 | The effects of PTPN2 loss on cell signalling and clinical outcome in relation to breast cancer subtype. *Journal of cancer research and clinical oncology* | 2019 | [PMID:31025094](https://pubmed.ncbi.nlm.nih.gov/31025094/) · [doi](https://doi.org/10.1007/s00432-019-02918-y) |
| 6 | In vivo CRISPR screening identifies Ptpn2 as a cancer immunotherapy target. *Nature* | 2017 | [PMID:28723893](https://pubmed.ncbi.nlm.nih.gov/28723893/) · [doi](https://doi.org/10.1038/nature23270) |
| 7 | PTPN2 phosphatase deletion in T cells promotes anti-tumour immunity and CAR T-cell efficacy in solid tumours. *The EMBO journal* | 2020 | [PMID:31803974](https://pubmed.ncbi.nlm.nih.gov/31803974/) · [doi](https://doi.org/10.15252/embj.2019103637) |
| 8 | PTPN2: a tumor suppressor you want deleted? *Immunology and cell biology* | 2017 | [PMID:28994418](https://pubmed.ncbi.nlm.nih.gov/28994418/) · [doi](https://doi.org/10.1038/icb.2017.70) |
| 9 | PTPN2 Regulates Inflammasome Activation and Controls Onset of Intestinal Inflammation and Colon Cancer. *Cell reports* | 2018 | [PMID:29444435](https://pubmed.ncbi.nlm.nih.gov/29444435/) · [doi](https://doi.org/10.1016/j.celrep.2018.01.052) |
| 10 | OncoKB — PTPN2 (curated, neither oncogene nor TSG) | — | [oncokb.org](https://www.oncokb.org/gene/PTPN2) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PTPN2",
  "hgnc_id": "HGNC:9650",
  "aliases": [
    "TC-PTP",
    "TCPTP",
    "TC45",
    "TC48",
    "TCELLPTP",
    "PTN2",
    "PTPT"
  ],
  "aliases_source": "NCBI Gene GeneID:5771, read 2026-12-04 (otheraliases via E-utilities esummary); cross-checked against HGNC:9650 via rest.genenames.org on 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "PTPN2 (TC-PTP) is an established tumour suppressor: focal deletion of the locus removes a negative regulator of JAK/STAT and is recurrent in T-cell malignancy (8% of 430 T-ALL patients, comparably in adults and children), with copy loss also documented in breast cancer. Loss is the oncogenic event, so the ITCC panel's reportAmplification flag is the wrong sign.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "breast",
        "melanoma (model systems)"
      ],
      "note": "Copy-number loss of PTPN2 is documented in 15-18% of breast cancers with protein loss in half, and functional work shows loss de-represses receptor tyrosine kinase signalling, but no adult solid-tumour cohort establishes PTPN2 as a significantly mutated driver on its own."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PTPN2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PTPN2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "T-cell acute lymphoblastic leukaemia"
      ],
      "note": "PTPN2 deletion occurs in 6% of 214 children with T-ALL, with the same TLX1 / IL7R-JAK-STAT co-occurrence seen in adults, so the TSG class is right; the mutation and amplification flags are not supported by that evidence."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:20473312",
        "PMID:21551237",
        "PMID:31270080",
        "PMID:31025094"
      ],
      "refuting": [],
      "note": "Focal deletion of the PTPN2 locus is the defining lesion: discovered in T-ALL, confirmed at 8% across 430 adult and paediatric patients, and present as copy loss in 15-18% of breast cancers. This is the one event every panel version agrees on and the literature backs it."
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
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:21791476",
        "PMID:20473312"
      ],
      "refuting": [],
      "note": "Bi-allelic inactivation of PTPN2 by sequence change, not only by deletion, was found in a Hodgkin lymphoma line and in 2 of 39 peripheral T-cell lymphomas; truncating variants are therefore a real if uncommon route to the same loss of function."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:21791476"
      ],
      "refuting": [],
      "note": "Inactivating point mutations exist but are rare and dispersed; no recurrent activating or inactivating missense position is described, so most missense calls in this gene will be variants of uncertain significance."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication found describes a recurrent somatic hotspot in PTPN2 in any cancer; the inactivating spectrum is whole-locus deletion plus dispersed truncating change. Searched PTPN2 and each alias with hotspot, mutations, inactivation and loss in the title."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:20473312",
        "PMID:31270080"
      ],
      "refuting": [],
      "note": "Inferred rather than directly tested: the published lesion is focal deletion of the locus, and no series reports balanced structural variants breaking PTPN2 specifically, but any structural event that inactivates the gene produces the same documented loss of function."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:20473312",
        "PMID:31270080",
        "PMID:28723893"
      ],
      "note": "Wrong sign. Every cohort and functional study points to loss of PTPN2 as the oncogenic event; gain of copy number has no published support as a driver event in any cancer, paediatric or adult."
    }
  ],
  "panel_claims": {
    "gene": "PTPN2",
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
      "id": "PMID:20473312",
      "type": "publication",
      "title": "Deletion of the protein tyrosine phosphatase gene PTPN2 in T-cell acute lymphoblastic leukemia.",
      "journal": "Nature genetics",
      "year": 2010,
      "pmid": "20473312",
      "doi": "10.1038/ng.587",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20473312/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:21551237",
      "type": "publication",
      "title": "PTPN2 negatively regulates oncogenic JAK1 in T-cell acute lymphoblastic leukemia.",
      "journal": "Blood",
      "year": 2011,
      "pmid": "21551237",
      "doi": "10.1182/blood-2010-10-314286",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21551237/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:21791476",
      "type": "publication",
      "title": "Mutation analysis of the tyrosine phosphatase PTPN2 in Hodgkin's lymphoma and T-cell non-Hodgkin's lymphoma.",
      "journal": "Haematologica",
      "year": 2011,
      "pmid": "21791476",
      "doi": "10.3324/haematol.2011.041921",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21791476/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31270080",
      "type": "publication",
      "title": "Clinical and biological features of PTPN2-deleted adult and pediatric T-cell acute lymphoblastic leukemia.",
      "journal": "Blood advances",
      "year": 2019,
      "pmid": "31270080",
      "doi": "10.1182/bloodadvances.2018028993",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31270080/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31025094",
      "type": "publication",
      "title": "The effects of PTPN2 loss on cell signalling and clinical outcome in relation to breast cancer subtype.",
      "journal": "Journal of cancer research and clinical oncology",
      "year": 2019,
      "pmid": "31025094",
      "doi": "10.1007/s00432-019-02918-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31025094/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28723893",
      "type": "publication",
      "title": "In vivo CRISPR screening identifies Ptpn2 as a cancer immunotherapy target.",
      "journal": "Nature",
      "year": 2017,
      "pmid": "28723893",
      "doi": "10.1038/nature23270",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28723893/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31803974",
      "type": "publication",
      "title": "PTPN2 phosphatase deletion in T cells promotes anti-tumour immunity and CAR T-cell efficacy in solid tumours.",
      "journal": "The EMBO journal",
      "year": 2020,
      "pmid": "31803974",
      "doi": "10.15252/embj.2019103637",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31803974/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28994418",
      "type": "publication",
      "title": "PTPN2: a tumor suppressor you want deleted?",
      "journal": "Immunology and cell biology",
      "year": 2017,
      "pmid": "28994418",
      "doi": "10.1038/icb.2017.70",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28994418/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29444435",
      "type": "publication",
      "title": "PTPN2 Regulates Inflammasome Activation and Controls Onset of Intestinal Inflammation and Colon Cancer.",
      "journal": "Cell reports",
      "year": 2018,
      "pmid": "29444435",
      "doi": "10.1016/j.celrep.2018.01.052",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29444435/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:oncokb-PTPN2",
      "type": "database",
      "title": "OncoKB \u2014 PTPN2 is in the curated gene list (entrezGeneId 5771) but is annotated neither as oncogene nor as TSG (oncogene: null, tsg: null), with no sensitive or resistance therapeutic level. Read from allCuratedGenes on 2026-12-04.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/PTPN2",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
