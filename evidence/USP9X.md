# USP9X — evidence as a cancer driver

USP9X is an X-linked deubiquitinase at Xp11.4. Its cancer literature does not
resolve to one sign, and this file does not force it to. In solid tumours
USP9X behaves as a tumour suppressor: a Sleeping Beauty screen in a mouse
pancreatic model found *Usp9x* the most commonly mutated gene, inactivated in
over half the tumours, with conditional deletion accelerating Kras^G12D^
tumorigenesis and low USP9X in human PDA predicting poor survival
([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)). In lymphoid and
myeloid malignancy it behaves as an oncogene: USP9X stabilises MCL1, and
multiple myeloma patients overexpressing USP9X have a poor prognosis
([PMID:20023629](https://pubmed.ncbi.nlm.nih.gov/20023629/)). The Hartwig
panels (TSG, `reportNonsense` + `reportDisruption`) and ITCC (TSG, plus
hotspot, missense and amplification) both pick the suppressor sign, which is
right for the settings they cover — and ITCC then also flags amplification,
which is the other sign.

**The caveat that matters most is not about cancer.** USP9X escapes X
inactivation, and de novo loss-of-function variants cause recognisable
neurodevelopmental syndromes: a female-specific syndrome from heterozygous
truncation or copy-number loss
([PMID:26833328](https://pubmed.ncbi.nlm.nih.gov/26833328/)) and a male
disorder from partial loss of function
([PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/)). A truncating
USP9X variant surfacing from a tumour pipeline is a plausible incidental
finding of a diagnosable germline condition, and the panels set
`reportNonsense=TRUE` with no germline column enabled.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v3.0.0 | TSG | truncating (nonsense), disruption |
| paediatric | ITCC_PEAD #v1.0.0 | TSG | hotspot, missense, truncating, disruption, amplification |

The two panels agree on class — TSG — which is unusual in this set and is the
right call for both settings. They disagree on which events to report. Hartwig
is narrow and consistent with the mechanism: nonsense and disruption only,
with `reportMissense`, `reportSplice`, `reportDeletion`, `reportHetDeletion`,
`reportLoh`, `reportAmplification` and `reportSomaticHotspot` all `FALSE`, and
every germline column `NONE`. ITCC is broad: hotspot, missense and
amplification are all on, alongside the loss-of-function flags.

USP9X is the only gene in this review that survives into Hartwig v3.0.0
unchanged. It is in no haematological panel and not in TSO500.

## Gene class by cancer type

### Adult solid tumours — TSG, moderate confidence

The anchor is Pérez-Mancera 2012
([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)): Sleeping Beauty
transposon mutagenesis in a mouse model of pancreatic ductal preneoplasia
identified *Usp9x* as the most commonly mutated gene, inactivated in over 50%
of tumours; loss of Usp9x enhanced transformation and protected cells from
anoikis; conditional *Usp9x* deletion cooperated with Kras^G12D^ to accelerate
tumorigenesis; and in human PDA, low USP9X protein and mRNA correlated with
poor post-surgical survival, with USP9X levels inversely associated with
metastatic burden. The paper explicitly reverses an earlier pro-survival
reading of USP9X in human neoplasia, which is exactly the kind of sign
correction this repository cares about — and it corrects it *towards* the
suppressor call the panels make.

Supporting this in human tumours, frameshift mutations of USP9X have been
reported in colorectal cancers with downregulated expression
([PMID:27770309](https://pubmed.ncbi.nlm.nih.gov/27770309/)) — though that is
a short Letter, not a cohort paper, and it carries correspondingly little
weight.

Confidence is moderate rather than high because the strongest result is a
mouse insertional screen with human correlative data, not a human somatic
mutation cohort reaching significance on its own.

### Haematological — not reviewed

No panel in this repository lists USP9X in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that USP9X has no haematological role.

### Paediatric — TSG, moderate confidence

There is a direct paediatric result, and it is recent. In SHH medulloblastoma
— the most common malignant paediatric brain tumour — USP9X deubiquitinates
and stabilises SUFU, a negative regulator of SHH signalling; loss of USP9X
enhances proliferation in vitro and orthotopic xenograft tumorigenicity in
vivo, and low USP9X in a medulloblastoma tissue array associates with adverse
prognosis ([PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/)). The
mechanism of USP9X loss there is chaperone-mediated autophagy of the protein,
not a genomic event — which matters for which flags can see it.

USP9X does not appear among the 149 putative driver genes of the 961-tumour
childhood cancer landscape
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)), so the
paediatric case rests on functional work rather than on recurrence.

### Haematological — not on any panel here, but the sign flips

No haematological panel in this repository lists USP9X, so there is no claim
to test. Recording the finding anyway, because it is the reason the whole-gene
verdict is `contested`: USP9X stabilises MCL1 by removing K48-linked
polyubiquitin, increased USP9X correlates with increased MCL1 in human
follicular and diffuse large B-cell lymphomas, myeloma patients overexpressing
USP9X have poor prognosis, and USP9X knockdown sensitises cells to the BH3
mimetic ABT-737 ([PMID:20023629](https://pubmed.ncbi.nlm.nih.gov/20023629/)).
In that lineage USP9X is a pro-survival oncoprotein and a drug target. Anyone
extending these panels to a haematological context should not carry the TSG
call across.

## Events

### truncating — supporting (moderate)

Flags: `reportNonsense` (Hartwig), `reportNonsense` + `reportSplice` (ITCC) ·
Groups: adult_solid, paediatric

**Supporting**

- *Usp9x* inactivated in >50% of Sleeping Beauty pancreatic tumours;
  conditional deletion cooperates with Kras^G12D^; low USP9X predicts poor
  survival in human PDA
  ([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)).
- Frameshift mutations of USP9X reported in colorectal cancers with
  downregulated expression
  ([PMID:27770309](https://pubmed.ncbi.nlm.nih.gov/27770309/)).
- Loss of USP9X promotes SHH medulloblastoma growth in vivo
  ([PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/)).

**Refuting**

- Nothing refutes truncation as the right event *type* for a suppressor.
  Searched `passenger`, `false positive`, `reappraisal` and the Lawrence 2013
  artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/));
  USP9X is a long gene, which is the profile Lawrence flags, but its support
  here is functional rather than recurrence-based, so the artefact argument
  does not bite.

**Germline incidental-finding hazard — read before enabling this flag.** De
novo heterozygous truncating mutations and copy-number loss of USP9X cause a
recognisable female-specific syndrome with developmental delay, characteristic
facies, short stature, choanal atresia, anal abnormalities, polydactyly, heart
defects, cleft palate and structural brain abnormalities — 17 affected
females in the defining cohort
([PMID:26833328](https://pubmed.ncbi.nlm.nih.gov/26833328/)). In males,
partial loss of function produces a distinct neurodevelopmental and
behavioural disorder
([PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/)). USP9X is
hemizygous in males and escapes X inactivation in females, so a germline
truncating allele presents at an allele fraction that somatic filters do not
automatically reject. Hartwig's row sets every germline column to `NONE`, so
the flag is somatic-only by design — but the protection is only as good as the
tumour-normal subtraction, and in a tumour-only assay it is absent.

### disruption — supporting (moderate)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- The pancreatic evidence *is* disruption evidence: Sleeping Beauty
  insertional mutagenesis disrupts the gene body, and *Usp9x* was the most
  frequently hit gene in the screen
  ([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)).

**Refuting**

- None found.

The caveat is that a transposon insertion in mouse is not a structural variant
in a human tumour. No human cohort reporting recurrent structural disruption
of USP9X was found in these searches. The direction is right; the human
frequency is unestablished.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting** — none. **Refuting** — none.

No recurrent somatic hotspot has been described in USP9X. The flag is also
mechanistically odd on a row the same panel labels TSG: hotspot recurrence is
the signature of gain of function, and every functional result for USP9X in
solid and paediatric tumours is loss of function
([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/),
[PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/)). Recorded as
untested rather than refuting, because no one has published a test of it
either way.

### missense — refuting (moderate)

Flags: `reportMissense` · Groups: paediatric

**Supporting**

- None. No human tumour cohort reports recurrent somatic missense in USP9X.

**Refuting**

- The functionally characterised USP9X missense variants are **germline**
  developmental-disorder alleles, not somatic drivers. Two of three variants
  in the original X-linked ID families were missense, and they failed to
  rescue axonal growth and neuronal migration in a *Usp9x* knockout background
  ([PMID:24607389](https://pubmed.ncbi.nlm.nih.gov/24607389/)).
- Twelve missense variants showed strong evidence of pathogenicity for a male
  neurodevelopmental syndrome under clinical ACMG-style assessment of 44
  variants ([PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/)).
- A hemizygous USP9X missense variant has also been implicated in multiple
  epiphyseal dysplasia ([PMID:35907616](https://pubmed.ncbi.nlm.nih.gov/35907616/)).

Reporting USP9X missense as a somatic driver event in a paediatric assay is
therefore more likely to surface a germline developmental-disorder allele —
in exactly the age group where such alleles are present and clinically
relevant — than to surface a driver. Hartwig sets this flag `FALSE`. ITCC
sets it `TRUE`.

### amplification — mixed (low)

Flags: `reportAmplification` · Groups: paediatric

**Supporting**

- High USP9X is pro-tumour in a different lineage: it stabilises MCL1,
  correlates with MCL1 in follicular and diffuse large B-cell lymphoma, and
  predicts poor prognosis in multiple myeloma
  ([PMID:20023629](https://pubmed.ncbi.nlm.nih.gov/20023629/)). If a gain of
  USP9X dosage mattered anywhere, it would be there.

**Refuting**

- In the settings this panel covers, the driver direction is loss, not gain:
  USP9X suppresses pancreatic ductal adenocarcinoma
  ([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)) and SHH
  medulloblastoma ([PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/)).
  Flagging amplification on a row labelled TSG reports the opposite sign to
  the gene's own class on the same line.

No cohort reporting recurrent USP9X amplification in any tumour type was found
(`USP9X[Title] AND (mutation OR mutations OR amplification OR copy
number)[Title]` returns nine records, none of them a copy-number cohort). Note
also that in both solid settings the published mechanism of USP9X loss is
protein-level — chaperone-mediated autophagy in medulloblastoma — which no
copy-number flag can detect.

## Aliases searched

Aliases from NCBI Gene GeneID:8239 and HGNC:12632, both read 2026-12-04.

| Query | Yield |
| --- | --- |
| `USP9X[Title] AND (tumor suppressor OR tumour suppressor OR pancreatic)[Title]` | 11 — includes the Nature PDA paper |
| `USP9X[Title] AND (MCL1 OR Mcl-1)[Title]` | 18 — the oncogenic/pro-survival side |
| `USP9X[Title] AND (mutation OR mutations OR amplification OR copy number)[Title]` | 9 — no copy-number cohort; mostly germline syndromes |
| `USP9X[Title] AND (intellectual disability OR neurodevelopmental)[Title]` | 10 — the germline incidental-finding literature |
| `USP9X[Title] AND (medulloblastoma OR neuroblastoma OR paediatric OR pediatric OR childhood)[Title]` | 2 — one is the SHH-MB paper, one is unrelated pneumonia pharmacology |
| `DFFRX[Title]` | 1 — a doublecortin-interaction neuroscience paper, not cancer |
| `FAF-X[Title] OR hFAM[Title] OR MRXS99F[Title] OR XLID99[Title] OR MRX99[Title]` | 0 — PubMed dropped every term; checked, empty |

`FAF` and `FAM` were not searched as title strings: `FAF` denotes
Fas-associated factor 1 (a different gene) and `FAM` is parsed as an ordinary
English fragment, so neither returns a usable set. This is a limitation of the
query, not a statement about the literature — the MeSH-mapped searches above
cover the gene under its indexed concept regardless of the symbol used.

## Sources

Publications resolved through PubMed on 2026-12-04. The NCBI records were
fetched through E-utilities and genenames.org on the same date.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | The deubiquitinase USP9X suppresses pancreatic ductal adenocarcinoma. *Nature* | 2012 | [PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/) · [doi](https://doi.org/10.1038/nature11114) |
| 2 | Deubiquitinase USP9X stabilizes MCL1 and promotes tumour cell survival. *Nature* | 2010 | [PMID:20023629](https://pubmed.ncbi.nlm.nih.gov/20023629/) · [doi](https://doi.org/10.1038/nature08646) |
| 3 | CMA-mediated USP9X degradation promotes SHH medulloblastoma progression by facilitating SUFU ubiquitination. *Clin Transl Med* | 2026 | [PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/) · [doi](https://doi.org/10.1002/ctm2.70635) |
| 4 | USP9X, a Putative Tumor Suppressor Gene, Exhibits Frameshift Mutations in Colorectal Cancers. *Pathol Oncol Res* | 2017 | [PMID:27770309](https://pubmed.ncbi.nlm.nih.gov/27770309/) · [doi](https://doi.org/10.1007/s12253-016-0140-z) |
| 5 | De Novo Loss-of-Function Mutations in USP9X Cause a Female-Specific Recognizable Syndrome with Developmental Delay and Congenital Malformations. *Am J Hum Genet* | 2016 | [PMID:26833328](https://pubmed.ncbi.nlm.nih.gov/26833328/) · [doi](https://doi.org/10.1016/j.ajhg.2015.12.015) |
| 6 | Partial Loss of USP9X Function Leads to a Male Neurodevelopmental and Behavioral Disorder Converging on Transforming Growth Factor β Signaling. *Biol Psychiatry* | 2020 | [PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/) · [doi](https://doi.org/10.1016/j.biopsych.2019.05.028) |
| 7 | Mutations in USP9X are associated with X-linked intellectual disability and disrupt neuronal cell migration and growth. *Am J Hum Genet* | 2014 | [PMID:24607389](https://pubmed.ncbi.nlm.nih.gov/24607389/) · [doi](https://doi.org/10.1016/j.ajhg.2014.02.004) |
| 8 | Exome sequencing revealed USP9X and COL2A1 mutations in a large family with multiple epiphyseal dysplasia. *Bone* | 2022 | [PMID:35907616](https://pubmed.ncbi.nlm.nih.gov/35907616/) · [doi](https://doi.org/10.1016/j.bone.2022.116508) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | NCBI Gene — USP9X, GeneID:8239 | — | [ncbi.nlm.nih.gov/gene/8239](https://www.ncbi.nlm.nih.gov/gene/8239) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "USP9X",
  "hgnc_id": "HGNC:12632",
  "aliases": [
    "DFFRX",
    "FAF",
    "FAF-X",
    "FAM",
    "MRX99",
    "MRXS99F",
    "XLID99",
    "hFAM"
  ],
  "aliases_source": "NCBI Gene GeneID:8239, read 2026-12-04 via E-utilities esummary (otheraliases); cross-checked against HGNC:12632 via rest.genenames.org, same date (alias_symbol DFFRX, FAF, FAF-X, MRX99)",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "USP9X is a genuine cancer gene whose sign splits by lineage: a tumour suppressor in pancreatic, colorectal and SHH-medulloblastoma settings, and a pro-survival MCL1-stabilising oncoprotein in lymphoma and myeloma. The panels' TSG call with truncating and disruption flags matches the settings they cover, but ITCC also flags hotspot, missense and amplification, and truncating USP9X variants are a known cause of recognisable germline neurodevelopmental syndromes - a real incidental-finding hazard.",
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
        "pancreatic ductal adenocarcinoma",
        "colorectal"
      ],
      "note": "Usp9x was the most frequently inactivated gene in a Sleeping Beauty pancreatic screen and conditional deletion cooperated with KrasG12D; low USP9X predicts poor survival in human PDA. Confidence is moderate because the strongest genetic evidence is a mouse screen, not a human somatic cohort."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists USP9X in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that USP9X has no haematological role."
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
        "SHH medulloblastoma"
      ],
      "note": "USP9X stabilises SUFU and restrains SHH signalling; its loss enhances medulloblastoma growth in vivo and low USP9X marks adverse prognosis. The mechanism of loss published there is protein degradation, not a genomic event."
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
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22699621",
        "PMID:27770309",
        "PMID:41797322"
      ],
      "refuting": [],
      "note": "Loss of function is the established driver direction in solid and paediatric settings. Germline hazard: de novo truncating USP9X variants cause a recognisable female-specific syndrome (PMID:26833328) and a male neurodevelopmental disorder (PMID:31443933); the gene escapes X inactivation and is hemizygous in males, so germline alleles are not excluded by allele fraction alone."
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
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22699621"
      ],
      "refuting": [],
      "note": "The pancreatic evidence is insertional disruption of the gene body in mouse. No human cohort reporting recurrent structural disruption of USP9X was found, so the direction is supported but the human frequency is unestablished."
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
      "note": "No recurrent somatic hotspot described in USP9X. The flag is mechanistically odd on a TSG row: hotspot recurrence signals gain of function, and every functional result in these settings is loss of function."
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
        "PMID:24607389",
        "PMID:31443933",
        "PMID:35907616"
      ],
      "note": "The functionally characterised USP9X missense variants are germline developmental-disorder alleles, not somatic drivers; reporting missense in a paediatric assay is more likely to surface such an allele than a driver. Hartwig sets this flag FALSE; ITCC sets it TRUE."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:20023629"
      ],
      "refuting": [
        "PMID:22699621",
        "PMID:41797322"
      ],
      "note": "High USP9X is pro-survival via MCL1 stabilisation in lymphoma and myeloma, but in the solid and paediatric settings this panel covers the driver direction is loss. Flagging amplification on a TSG row asserts both signs on one line, and no cohort reports recurrent USP9X amplification in any tumour type."
    }
  ],
  "panel_claims": {
    "gene": "USP9X",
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "TRUE"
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
          "truncating",
          "disruption"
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
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:22699621",
      "type": "publication",
      "title": "The deubiquitinase USP9X suppresses pancreatic ductal adenocarcinoma.",
      "journal": "Nature",
      "year": 2012,
      "pmid": "22699621",
      "doi": "10.1038/nature11114",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22699621/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:20023629",
      "type": "publication",
      "title": "Deubiquitinase USP9X stabilizes MCL1 and promotes tumour cell survival.",
      "journal": "Nature",
      "year": 2010,
      "pmid": "20023629",
      "doi": "10.1038/nature08646",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20023629/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:41797322",
      "type": "publication",
      "title": "CMA-mediated USP9X degradation promotes SHH medulloblastoma progression by facilitating SUFU ubiquitination.",
      "journal": "Clinical and translational medicine",
      "year": 2026,
      "pmid": "41797322",
      "doi": "10.1002/ctm2.70635",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41797322/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27770309",
      "type": "publication",
      "title": "USP9X, a Putative Tumor Suppressor Gene, Exhibits Frameshift Mutations in Colorectal Cancers.",
      "journal": "Pathology oncology research : POR",
      "year": 2017,
      "pmid": "27770309",
      "doi": "10.1007/s12253-016-0140-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27770309/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26833328",
      "type": "publication",
      "title": "De Novo Loss-of-Function Mutations in USP9X Cause a Female-Specific Recognizable Syndrome with Developmental Delay and Congenital Malformations.",
      "journal": "American journal of human genetics",
      "year": 2016,
      "pmid": "26833328",
      "doi": "10.1016/j.ajhg.2015.12.015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26833328/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31443933",
      "type": "publication",
      "title": "Partial Loss of USP9X Function Leads to a Male Neurodevelopmental and Behavioral Disorder Converging on Transforming Growth Factor β Signaling.",
      "journal": "Biological psychiatry",
      "year": 2020,
      "pmid": "31443933",
      "doi": "10.1016/j.biopsych.2019.05.028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31443933/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24607389",
      "type": "publication",
      "title": "Mutations in USP9X are associated with X-linked intellectual disability and disrupt neuronal cell migration and growth.",
      "journal": "American journal of human genetics",
      "year": 2014,
      "pmid": "24607389",
      "doi": "10.1016/j.ajhg.2014.02.004",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24607389/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35907616",
      "type": "publication",
      "title": "Exome sequencing revealed USP9X and COL2A1 mutations in a large family with multiple epiphyseal dysplasia.",
      "journal": "Bone",
      "year": 2022,
      "pmid": "35907616",
      "doi": "10.1016/j.bone.2022.116508",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35907616/",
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
      "id": "NCBIGene:8239",
      "type": "database",
      "title": "NCBI Gene — USP9X (ubiquitin specific peptidase 9 X-linked), GeneID:8239, Xp11.4, chrX:41085444-41236578 (GRCh38)",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/8239",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
