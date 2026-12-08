# CRNKL1 — evidence as a cancer driver

CRNKL1 (crooked neck pre-mRNA splicing factor 1) is a core component of the human spliceosome. Five Hartwig and ITCC panels call it an oncogene and ask for hotspots, missense variants, amplification, structural disruption and high expression to be reported. This review is a re-run of an earlier one, widened to every symbol the gene has ever carried — **CLF, CRN, Clf1, HCRN, MGCH, MSTP021, SYF3** and the spelled-out *crooked neck* — because the first pass searched only the HGNC symbol. The wider search did change the picture, but not the verdict: it recovered a 2026 *Molecular Cell* study, indexed under **SYF3** and invisible to a `CRNKL1` query, showing that CRNKL1 is an essential 3′ splice-site proofreading factor whose loss kills human and mouse cells. That is real functional biology, and it argues the gene is a core-essential housekeeping factor rather than an oncogene. It still contains no somatic driver evidence. The only published somatic recurrence remains a hotspot at one base in 3 of 12 basal cell carcinomas, from the paper that also reports that only PTCH1 survived its own permutation-based driver test. `insufficient` stands, now as a conclusion drawn from eight symbols rather than one.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

`gene_context.py` finds CRNKL1 in two cancer type groups. All five panels agree on the class (ONCO); they differ in which events they want reported.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | hotspot, missense, amplification, expression |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, disruption, amplification |

CRNKL1 is **not** in Hartwig_AS 5.34 (created 2024-08-26); it first appears in 2.0.0 (2025-04-10) and is carried forward unchanged to 3.0.0 (2026-09-01), which alone adds `reportHighExpression`. The paediatric panel swaps amplification-plus-disruption for the adult amplification-only set, without any paediatric evidence behind the change.

## Aliases searched

Recorded here because the verdict is negative, and a negative verdict is only worth as much as the breadth of the query behind it.

| Symbol | Source | What it returned |
| --- | --- | --- |
| `CRNKL1` | HGNC:15762, approved | 16 PubMed records in total; all read. |
| `SYF3` | NCBI "Also known as", HGNC alias | 7 records. **One new and relevant**: [PMID:42392071](https://pubmed.ncbi.nlm.nih.gov/42392071/), below. The rest are yeast and trypanosome spliceosome mechanism. |
| `Clf1` / `CLF` | NCBI, HGNC alias | 6 records under `Clf1[Title]`. Yeast *CLF1*/Clf1p splicing genetics, the *Drosophila* Prp40-FF1 structure, the unrelated mouse *clf1* cleft-lip locus, the unrelated human cytokine *CLF1* (CRLF1), and a laser-spectroscopy paper on CLF-1 steel. No cancer evidence for this gene. |
| `CRN` | NCBI, HGNC alias | Subsumed by the *crooked neck* search; also collides with crown-rump, Crohn's and *Crn* in *Drosophila*. |
| `HCRN` | NCBI "Also known as" | Collides almost completely with the Hoosier Cancer Research Network and the Hydrocephalus Clinical Research Network. 45 hits when combined with cancer terms, every one a trial or hydrocephalus paper. No CRNKL1 content. |
| `MGCH` | NCBI "Also known as" | PubMed maps it to methylglycol chitosan. No gene content. |
| `MSTP021` | NCBI "Also known as" | No records. |
| `crooked neck` | gene name, spelled out | 21 records: the avian *crooked neck dwarf* mutant (a different, non-cancer phenotype), *Drosophila crn*, and yeast orthologue biochemistry. No cancer. |
| `CRNKL1` bare, no `[Title]` | unrestricted, maps through MeSH | The 16-record set above; nothing further surfaced. |

The yield of that work is one paper, and the cost of not doing it would have been missing the only functional characterisation of the human protein that exists.

## Gene class by cancer type

### Adult solid tumours — ONCO claimed; the evidence points to an essential gene, not an oncogene (low confidence)

CRNKL1 encodes a tetratricopeptide-repeat protein stably recruited to the spliceosome with the U4/U6.U5 tri-snRNP, and extracts depleted of it fail to splice pre-mRNA ([PMID:12084575](https://pubmed.ncbi.nlm.nih.gov/12084575/)). The human gene was identified by comparative gene identification and mapped to chromosome 20 ([PMID:11342225](https://pubmed.ncbi.nlm.nih.gov/11342225/)).

The alias search adds the piece that was missing. A systematic knockdown RNA-seq screen identified AQR, SYF1 and **SYF3 — the alias for CRNKL1** — as cooperative safeguards of 3′ splice-site fidelity in human and mouse; their loss triggers pervasive mis-splicing, misfolded-protein accumulation, unfolded protein response, cell death and intestinal inflammation ([PMID:42392071](https://pubmed.ncbi.nlm.nih.gov/42392071/)). That is a loss-of-function phenotype of cell death, in normal cells. It does not make CRNKL1 a tumour suppressor and it does not make it an oncogene; it makes it a gene cells cannot do without. Genes in that category are a known source of false driver calls, because essentiality, high expression and proliferation travel together.

The remaining cancer literature is expression-level and correlative: CRNKL1 was selected as a prognostic expression biomarker in oesophageal adenocarcinoma by cross-validation over 532 candidate genes ([PMID:28363284](https://pubmed.ncbi.nlm.nih.gov/28363284/)); a later multi-omics analysis named it one of six survival-associated splicing factors in oesophageal cancer and a hub regulator of CD44 and CTTN splicing ([PMID:40282339](https://pubmed.ncbi.nlm.nih.gov/40282339/)); and an m6A-site SNP in CRNKL1 was associated with bladder cancer risk, with CRNKL1 expression raised in cases ([PMID:38270278](https://pubmed.ncbi.nlm.nih.gov/38270278/)). All association with expression level; none somatic driver evidence. `onco` is recorded at low confidence as the direction the panel asserts, not as a conclusion this review reaches.

### Haematological — not reviewed

No panel in this repository lists CRNKL1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that CRNKL1 has no haematological role.

### Paediatric — ONCO claimed; no paediatric evidence under any symbol (low confidence)

No publication indexed in PubMed studies CRNKL1, under any of its eight symbols, in any paediatric cancer. The combined query over `CRNKL1 OR SYF3` with paediatric, childhood, neuroblastoma, medulloblastoma, sarcoma and leukaemia terms returns exactly one record, and it is the neurodevelopmental disease paper ([PMID:40857589](https://pubmed.ncbi.nlm.nih.gov/40857589/)), not a cancer study. Paediatric tumours carry far fewer coding drivers than adult ones and separate into small-mutation and structural/copy-number classes ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)), so an adult call cannot be carried across by default. The ITCC call appears to be inherited rather than tested.

## Events

### hotspot — mixed (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- Mutational landscape of basal cell carcinomas by whole-exome sequencing. *The Journal of investigative dermatology* 2014 — [PMID:23774526](https://pubmed.ncbi.nlm.nih.gov/23774526/) — CRNKL1 was one of three genes (with STAT5B and NEBL) showing a mutational hotspot at a single base in 3 of 12 tumours.

**Refuting**

- Mutational landscape of basal cell carcinomas by whole-exome sequencing. *The Journal of investigative dermatology* 2014 — [PMID:23774526](https://pubmed.ncbi.nlm.nih.gov/23774526/) — the same paper reports that BCC is the most mutated type of human cancer, that 75.7% of its mutations carry the UV signature, and that after correction for multiple testing the permutation-based InVEx analysis identified **only PTCH1** as having a significant functional mutation burden.
- Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* 2013 — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) — recurrence in a small, hypermutated cohort analysed with a binomial model is exactly the setting in which implausible genes reach significance; mutation frequency varies strongly with replication timing and transcriptional activity.

The same publication is cited on both sides deliberately. It is the only source of a CRNKL1 hotspot claim anywhere — the alias search found no second one — and its own stricter analysis declined to call CRNKL1 a driver. Three tumours out of twelve, in the most heavily UV-mutated tumour type there is, is not a basis for a pan-cancer hotspot flag.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- none

**Refuting**

- none found.

No cohort or functional study has tested whether somatic missense variants in CRNKL1 are selected in any cancer. Searched under all eight symbols; the only recurrent, characterised missense positions in the human gene are germline and neurodevelopmental ([PMID:40857589](https://pubmed.ncbi.nlm.nih.gov/40857589/)), not somatic.

### amplification — untested (low)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- none

**Refuting**

- none found.

`(CRNKL1 OR SYF3) AND (amplification OR "copy number" OR driver OR passenger)` returns exactly one record, the basal cell carcinoma exome study, which is a point-mutation paper. No publication reports CRNKL1 amplification, in any tumour type, as a recurrent or functional event. Unlike LMBRD2 there is no obvious amplicon-neighbour explanation to offer either: the genes flanking CRNKL1 at 20p11.23 are NAA20, RIN2 and CFAP61, none of them an established amplified oncogene. The flag is on in all five panels and has nothing behind it either way.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- none

**Refuting**

- none found.

Set only by the paediatric panel. No structural-variant study of CRNKL1 exists under any symbol.

### expression — supporting (low)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Protein coding gene CRNKL1 as a potential prognostic biomarker in esophageal adenocarcinoma. *Artificial intelligence in medicine* 2017 — [PMID:28363284](https://pubmed.ncbi.nlm.nih.gov/28363284/)
- Multi-Omics Analysis of Survival-Related Splicing Factors and Identifies CRNKL1 as a Therapeutic Target in Esophageal Cancer. *Genes* 2025 — [PMID:40282339](https://pubmed.ncbi.nlm.nih.gov/40282339/)
- Cigarette smoking combined with genetic variation regulates the m6A methylation of CRNKL1 and is associated with bladder cancer risk. *Environmental toxicology* 2024 — [PMID:38270278](https://pubmed.ncbi.nlm.nih.gov/38270278/)

**Refuting**

- none found.

This remains the only CRNKL1 claim with any published support, and it is the newest flag — `reportHighExpression` appears in Hartwig_AS 3.0.0 only. Confidence stays low, and the alias search gives a concrete reason to keep it low: CRNKL1/SYF3 is a cooperative, essential proofreading factor for 3′ splice-site selection whose depletion is lethal ([PMID:42392071](https://pubmed.ncbi.nlm.nih.gov/42392071/)). High expression of an essential core splicing factor is precisely the signal that tracks proliferation and splicing load generally, so a prognostic association in one or two tumour types does not separate driver from correlate. The three supporting studies are all expression-correlation work in oesophageal or bladder cancer, with no replication across cohorts.

## Evidence against

Searched deliberately. `CRNKL1[Title] AND (passenger OR false positive OR artefact OR reappraisal OR revisited OR "not a driver")` returns nothing, and the free-text query `CRNKL1` returns 16 records in all of PubMed — small enough that every one was read. Of those, five are HIV/virology or veterinary work on the spliceosome, two are the original gene-characterisation papers, one is the neurodevelopmental disease paper, three are bioinformatic co-expression or miRNA-target screens that list CRNKL1 among hub genes, one is a toxicology study, and the cancer-relevant remainder are the three expression papers and the BCC exome cited above.

The alias pass added `SYF3`, `Clf1`, `CLF`, `CRN`, `HCRN`, `MGCH`, `MSTP021` and `crooked neck`, as tabulated above, plus `(CRNKL1 OR SYF3) AND (essential OR dependency OR "cell death" OR knockdown OR CRISPR)` and `(CRNKL1 OR SYF3) AND (amplification OR "copy number" OR driver OR passenger)`. Total new cancer-relevant yield: zero papers supporting any somatic event, and one paper establishing that the gene is core-essential.

So there is still no publication arguing that CRNKL1 is a passenger — but after a search across eight symbols there is also nothing arguing that it is a driver. The empty refuting column now means "checked widely", not "nobody looked".

## Sources

Resolved through PubMed in this session on 2026-12-04; titles, journals, years and DOIs are as the API returned them. Alias lists were read from NCBI Gene (GeneID 51340) and HGNC (HGNC:15762) on the same date. No curated-database gene page was fetched in this session, so none is cited.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Mutational landscape of basal cell carcinomas by whole-exome sequencing. *The Journal of investigative dermatology* | 2014 | [PMID:23774526](https://pubmed.ncbi.nlm.nih.gov/23774526/) · [doi](https://doi.org/10.1038/jid.2013.276) |
| 2 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 3 | Protein coding gene CRNKL1 as a potential prognostic biomarker in esophageal adenocarcinoma. *Artificial intelligence in medicine* | 2017 | [PMID:28363284](https://pubmed.ncbi.nlm.nih.gov/28363284/) · [doi](https://doi.org/10.1016/j.artmed.2017.01.002) |
| 4 | Multi-Omics Analysis of Survival-Related Splicing Factors and Identifies CRNKL1 as a Therapeutic Target in Esophageal Cancer. *Genes* | 2025 | [PMID:40282339](https://pubmed.ncbi.nlm.nih.gov/40282339/) · [doi](https://doi.org/10.3390/genes16040379) |
| 5 | Cigarette smoking combined with genetic variation regulates the m6A methylation of CRNKL1 and is associated with bladder cancer risk. *Environmental toxicology* | 2024 | [PMID:38270278](https://pubmed.ncbi.nlm.nih.gov/38270278/) · [doi](https://doi.org/10.1002/tox.24138) |
| 6 | Crooked neck is a component of the human spliceosome and implicated in the splicing process. *Biochimica et biophysica acta* | 2002 | [PMID:12084575](https://pubmed.ncbi.nlm.nih.gov/12084575/) · [doi](https://doi.org/10.1016/s0167-4781(02)00368-8) |
| 7 | Identification of the human crooked neck gene by comparative gene identification. *Biochimica et biophysica acta* | 2001 | [PMID:11342225](https://pubmed.ncbi.nlm.nih.gov/11342225/) · [doi](https://doi.org/10.1016/s0167-4781(00)00295-5) |
| 8 | Recurrent de novo variants in the spliceosomal factor CRNKL1 are associated with severe microcephaly and pontocerebellar hypoplasia with seizures. *American journal of human genetics* | 2025 | [PMID:40857589](https://pubmed.ncbi.nlm.nih.gov/40857589/) · [doi](https://doi.org/10.1016/j.ajhg.2025.05.013) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Spliceosomal proofreading factors safeguard 3' splice-site fidelity and prevent proteotoxicity and inflammation. *Molecular cell* | 2026 | [PMID:42392071](https://pubmed.ncbi.nlm.nih.gov/42392071/) · [doi](https://doi.org/10.1016/j.molcel.2026.06.017) |

Source 10 was found only under the alias `SYF3` and is absent from every `CRNKL1` query. Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CRNKL1",
  "hgnc_id": "HGNC:15762",
  "aliases": [
    "CLF",
    "CRN",
    "Clf1",
    "HCRN",
    "MGCH",
    "MSTP021",
    "SYF3",
    "crooked neck"
  ],
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "CRNKL1 is an essential spliceosomal 3' splice-site proofreading factor, not a demonstrated cancer driver: a literature pass across all eight of its symbols (CRNKL1, SYF3, Clf1, CLF, CRN, HCRN, MGCH, MSTP021) found no cohort or functional evidence for the hotspot, missense, amplification or disruption events five panels ask to report. The one paper the alias search recovered shows that losing CRNKL1 kills cells, which argues it is core-essential rather than oncogenic.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "oesophageal adenocarcinoma",
        "bladder",
        "basal cell carcinoma"
      ],
      "note": "ONCO is the panels' call, recorded at low confidence; the only functional study of the human protein (indexed under SYF3) shows an essential splicing-fidelity factor whose loss is lethal, and the rest of the cancer literature is prognostic expression association."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists CRNKL1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that CRNKL1 has no haematological role."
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
      "note": "No publication studies CRNKL1 in any paediatric cancer under any of its eight symbols; the ITCC ONCO call appears inherited from the adult panels rather than tested."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:23774526"
      ],
      "refuting": [
        "PMID:23774526",
        "PMID:23770567"
      ],
      "note": "The sole hotspot report anywhere, under any symbol, is one base recurrent in 3 of 12 basal cell carcinomas; the same paper's permutation-based driver analysis called only PTCH1, and Lawrence 2013 describes exactly this failure mode in a hypermutated cohort."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort or functional study tests selection on somatic CRNKL1 missense variants; the only characterised recurrent missense positions in this gene are germline and neurodevelopmental."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports CRNKL1 amplification in any tumour; the alias-wide copy-number query returns only the basal cell carcinoma point-mutation paper, and no established amplified oncogene flanks CRNKL1 at 20p11.23."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Set only by the paediatric panel; no structural-variant study of CRNKL1 exists under any symbol."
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
      "confidence": "low",
      "supporting": [
        "PMID:28363284",
        "PMID:40282339",
        "PMID:38270278"
      ],
      "refuting": [],
      "note": "Three expression-correlation studies in oesophageal and bladder cancer, unreplicated; confidence is held low because CRNKL1 is an essential core splicing factor whose expression would be expected to track proliferation (PMID:42392071)."
    }
  ],
  "panel_claims": {
    "gene": "CRNKL1",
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
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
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
          "missense",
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
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:23774526",
      "type": "publication",
      "title": "Mutational landscape of basal cell carcinomas by whole-exome sequencing.",
      "journal": "The Journal of investigative dermatology",
      "year": 2014,
      "pmid": "23774526",
      "doi": "10.1038/jid.2013.276",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23774526/",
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
      "id": "PMID:28363284",
      "type": "publication",
      "title": "Protein coding gene CRNKL1 as a potential prognostic biomarker in esophageal adenocarcinoma.",
      "journal": "Artificial intelligence in medicine",
      "year": 2017,
      "pmid": "28363284",
      "doi": "10.1016/j.artmed.2017.01.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28363284/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40282339",
      "type": "publication",
      "title": "Multi-Omics Analysis of Survival-Related Splicing Factors and Identifies CRNKL1 as a Therapeutic Target in Esophageal Cancer.",
      "journal": "Genes",
      "year": 2025,
      "pmid": "40282339",
      "doi": "10.3390/genes16040379",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40282339/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38270278",
      "type": "publication",
      "title": "Cigarette smoking combined with genetic variation regulates the m6A methylation of CRNKL1 and is associated with bladder cancer risk.",
      "journal": "Environmental toxicology",
      "year": 2024,
      "pmid": "38270278",
      "doi": "10.1002/tox.24138",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38270278/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12084575",
      "type": "publication",
      "title": "Crooked neck is a component of the human spliceosome and implicated in the splicing process.",
      "journal": "Biochimica et biophysica acta",
      "year": 2002,
      "pmid": "12084575",
      "doi": "10.1016/s0167-4781(02)00368-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12084575/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11342225",
      "type": "publication",
      "title": "Identification of the human crooked neck gene by comparative gene identification.",
      "journal": "Biochimica et biophysica acta",
      "year": 2001,
      "pmid": "11342225",
      "doi": "10.1016/s0167-4781(00)00295-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11342225/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40857589",
      "type": "publication",
      "title": "Recurrent de novo variants in the spliceosomal factor CRNKL1 are associated with severe microcephaly and pontocerebellar hypoplasia with seizures.",
      "journal": "American journal of human genetics",
      "year": 2025,
      "pmid": "40857589",
      "doi": "10.1016/j.ajhg.2025.05.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40857589/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:42392071",
      "type": "publication",
      "title": "Spliceosomal proofreading factors safeguard 3' splice-site fidelity and prevent proteotoxicity and inflammation.",
      "journal": "Molecular cell",
      "year": 2026,
      "pmid": "42392071",
      "doi": "10.1016/j.molcel.2026.06.017",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42392071/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
