# HOXB13 — evidence as a cancer driver

HOXB13 encodes a homeobox transcription factor required for normal prostate development, and it is one of the few genuinely established cancer predisposition genes in this batch — but only in the germline, and only for prostate cancer. The recurrent germline missense allele G84E (rs138213197) was found in four linkage families and then in 1.4% of 5,083 unrelated European-descent prostate cancer patients against 0.1% of controls ([PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/)). The panels in this repository do not encode that. The five adult solid panels set every somatic flag — hotspot, missense, nonsense, splice, disruption, deletion — with `likelihoodType=TSG`, and set `reportGermlineVariant`, `reportGermlineHotspot`, `reportGermlineDisruption` and `reportGermlineDeletion` explicitly to `NONE`. The only panel in the repository that carries germline flags for HOXB13 is the ITCC paediatric panel, where it has essentially no evidence. **The germline flags are on the wrong panel**, and the somatic TSG call on the adult panels is unsupported and probably the wrong sign.

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

`gene_context.py` reports a class disagreement between the groups, and inspecting the TSVs shows the disagreement is sharper than the summary line suggests: the adult panels are somatic-only, the paediatric panel is germline-only, and neither matches the literature's shape.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0, TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | germline + TSG | germline (`reportGermlineVariant=ANY`, `reportGermlineHotspot=ANY`, `reportGermlineDisruption=ANY`, `reportGermlineDeletion=ANY`) |

HOXB13 is present in Hartwig_AS 2.0.0 through 3.0.0 and **absent from Hartwig_AS 5.34**. Dropping it from a somatic panel is defensible on the evidence below; what should not go with it is the germline question, which no adult panel here ever covered.

## Gene class by cancer type

### Adult solid tumours — germline (prostate), with an oncogenic rather than suppressive somatic direction; moderate confidence

The germline half is not in doubt. Beyond the discovery cohort, a meta-analysis with trial sequential analysis reported an odds ratio of 3.38 (95% CI 2.45–4.66) for prostate cancer in G84E carriers, with elevated risk for early onset (OR 2.90), affected relatives (OR 2.60) and highly aggressive disease (OR 2.38), and concluded the evidence base was already sufficient ([PMID:27626483](https://pubmed.ncbi.nlm.nih.gov/27626483/)). In 460,224 UK Biobank participants of European ancestry the G84E allele was carried by 0.34% and was associated with overall cancer risk in men (OR 2.19) but not in women, with suggestive signals for rectosigmoid cancer and basal cell carcinoma after excluding prostate cancer ([PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/)).

The somatic half is where the panels go wrong. Three independent lines say HOXB13 does not behave as a tumour suppressor in prostate cancer:

- **Carrier tumours do not lose HOXB13.** In 101 G84E carriers matched to 99 wild-type controls who underwent radical prostatectomy, tumours from carriers generally expressed HOXB13 protein at a level comparable to benign and wild-type glands ([PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/)). There is no second-hit loss-of-expression signature of the kind a TSG call predicts. The same study found ETS expression in 36% of carrier tumours versus 68% of controls and PTEN loss in 11% versus 25%, concluding that genes other than ERG and PTEN drive carcinogenesis in men with germline HOXB13 mutations.
- **More HOXB13 is worse, not better.** Across two prostatectomy cohorts (Mayo n=780, JHMI n=355) and a prospective registry of 5,239, HOXB13 expression rose with tumour grade and the highest quartile had worse metastasis-free survival than the lowest (adjusted HR 1.46 and 1.80), with the effect strongest when the binding partner MEIS1/2 was low ([PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/)).
- **The one functionally characterised germline variant is gain-of-function.** HOXB13 X285K, enriched in self-reported Black patients (1.01% vs 0.01%), produced a gain of an E2F/MYC signature with elevated cyclin B1 and c-Myc, explained by enhanced binding of the mutant protein to those genes' promoters and enhancers ([PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/)). Ectopic expression of the G84E variant likewise stimulated prostate cancer cell growth and migration, and HOXB13 was shown to bind and transcriptionally promote CIP2A ([PMID:30181389](https://pubmed.ncbi.nlm.nih.gov/30181389/)).

The class recorded here is therefore `germline` plus `onco`, not `tsg`. The `onco` component rests on expression and functional work rather than on recurrent somatic mutation, which is why confidence is moderate rather than high.

### Haematological — not reviewed

No panel in this repository lists HOXB13 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that HOXB13 has no haematological role.

### Paediatric — germline, low confidence

The only paediatric evidence found is a single carrier. In 97 children with non-medullary thyroid cancer who underwent germline whole genome sequencing, 13 carried a pathogenic or likely pathogenic variant in a well-known tumour predisposition gene, and one of those 13 was HOXB13 ([PMID:38415346](https://pubmed.ncbi.nlm.nih.gov/38415346/)). One carrier in 97, in a tumour type that is not the gene's established disease, is a finding to note rather than a basis for a panel flag. No paediatric cohort establishing HOXB13 germline predisposition was found.

## Events

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- None found either way for a *somatic* hotspot.

This flag deserves a closer look than "no evidence". HOXB13 does have a recurrent residue — G84 — but it is a germline allele, present in blood as well as tumour, and the recurrence that makes it notable is population recurrence across carriers, not somatic recurrence within tumours ([PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/)). A somatic hotspot flag on a tumour-only pipeline will either miss it entirely or, in a tumour-only analysis without a matched normal, report a constitutional variant as a somatic driver. Neither is the behaviour the flag was written for.

### missense — mixed (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- G84E is a recurrent missense allele with a large and replicated prostate cancer association — ([PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/))
- X285K is a missense change with demonstrated gain-of-function behaviour: enhanced promoter/enhancer binding, a gained E2F/MYC signature, and aggressive disease features comparable to BRCA2 carriers — ([PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/))

**Refuting**

- Both recurrent HOXB13 missense alleles were tested across 81 studies of the Breast Cancer Association Consortium (68,521 invasive breast cancer cases, 54,865 controls) and neither p.G84E nor p.R217C was associated with breast cancer risk, in the overall analysis or in any high-risk subgroup or subtype — ([PMID:32546843](https://pubmed.ncbi.nlm.nih.gov/32546843/))
- Tumours from G84E carriers show HOXB13 protein at levels comparable to benign and wild-type glands, so a missense allele here is not producing the loss of function the TSG class implies — ([PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/))

Both supporting papers describe **germline** missense; the flag being tested is somatic. The honest reading is that HOXB13 missense is interpretable in prostate, uninterpretable elsewhere in solid tumours, and in neither case a tumour-suppressor event.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- None found. No cohort or functional study was found in which a truncating HOXB13 variant drives a cancer.

**Refuting**

- Carrier tumours retain HOXB13 protein expression; there is no published loss-of-function second hit for this gene — ([PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/))
- High HOXB13 expression, not low, predicts metastatic progression after prostatectomy — ([PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/))
- The one HOXB13 variant characterised functionally in detail is a gain of function — ([PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/))

**This is the sign problem.** X285K is a change at the stop codon: it replaces the terminator and *extends* the protein. A variant annotator sees a disrupted stop and a protein-length change; a mode-of-action classifier under `likelihoodType=TSG` will read anything in that family as loss of function. The published behaviour is the opposite — the mutant binds promoters and enhancers *better* and gains an E2F/MYC output ([PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/)). A HOXB13 nonsense or stop-loss call reported as "loss of a tumour suppressor" would be reported with the wrong direction of effect.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No structural rearrangement of HOXB13 has been described as a driver event in any cancer type in the literature searched.

### deletion — refuting (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- The published prognostic direction runs the other way: higher HOXB13 expression, in combination with low MEIS1/2, marks tumours with worse metastasis-free survival and high androgen receptor output — ([PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/))
- HOXB13 protein is retained, not lost, in tumours from germline carriers — ([PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/))

Confidence is `low` because neither study tested homozygous deletion directly. The point is that a deletion flag asserts a direction of effect, and both studies that bear on direction point away from it.

### germline — mixed (low)

Flags: `reportGermlineVariant`, `reportGermlineHotspot`, `reportGermlineDisruption`, `reportGermlineDeletion` · Groups: paediatric

**Supporting**

- One of 97 children with non-medullary thyroid cancer carried a germline pathogenic/likely pathogenic HOXB13 variant, among 13 carriers of variants in well-known tumour predisposition genes — ([PMID:38415346](https://pubmed.ncbi.nlm.nih.gov/38415346/))

**Refuting**

- In UK Biobank, germline G84E carriage was not associated with cancer risk in women at all, and the male signal was dominated by prostate cancer — a disease with no paediatric counterpart — ([PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/))
- The consortium-scale test in a non-prostate tumour type was flatly negative — ([PMID:32546843](https://pubmed.ncbi.nlm.nih.gov/32546843/))

The flags themselves are the right flags for this gene. They are on the wrong panel. HOXB13 germline testing is an adult prostate cancer question, and the four adult solid panels that list HOXB13 set every germline column to `NONE`.

## Evidence against

Searched deliberately. The strongest refuting material here is not an argument that HOXB13 is a passenger — it clearly is not — but that the panels' somatic tumour-suppressor framing is the wrong description of a real gene. The two consortium-scale negatives ([PMID:32546843](https://pubmed.ncbi.nlm.nih.gov/32546843/), [PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/)) bound the claim to prostate; the three mechanism papers ([PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/), [PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/), [PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/)) all point away from loss of function.

A title search for HOXB13 with `somatic` returns two papers, both cited above and neither a somatic mutation cohort; searches combining HOXB13 with `deletion`, `amplification` or `disruption` returned nothing in cancer. The recurrence-artefact argument of [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply, because no somatic recurrence claim was found to test against it — which is itself the finding for the somatic flags.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Germline mutations in HOXB13 and prostate-cancer risk. *The New England journal of medicine* | 2012 | [PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/) · [doi](https://doi.org/10.1056/NEJMoa1110000) |
| 2 | Association between germline homeobox B13 (HOXB13) G84E allele and prostate cancer susceptibility: a meta-analysis and trial sequential analysis. *Oncotarget* | 2016 | [PMID:27626483](https://pubmed.ncbi.nlm.nih.gov/27626483/) · [doi](https://doi.org/10.18632/oncotarget.11937) |
| 3 | Clinical and Functional Analyses of an African-ancestry Gain-of-function HOXB13 Variant Implicated in Aggressive Prostate Cancer. *European urology oncology* | 2024 | [PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/) · [doi](https://doi.org/10.1016/j.euo.2023.09.012) |
| 4 | Somatic molecular subtyping of prostate tumors from HOXB13 G84E carriers. *Oncotarget* | 2017 | [PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/) · [doi](https://doi.org/10.18632/oncotarget.15196) |
| 5 | Somatic HOXB13 Expression Correlates with Metastatic Progression in Men with Localized Prostate Cancer Following Radical Prostatectomy. *European urology oncology* | 2021 | [PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/) · [doi](https://doi.org/10.1016/j.euo.2020.05.001) |
| 6 | Synergistic Interaction of HOXB13 and CIP2A Predisposes to Aggressive Prostate Cancer. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2018 | [PMID:30181389](https://pubmed.ncbi.nlm.nih.gov/30181389/) · [doi](https://doi.org/10.1158/1078-0432.CCR-18-0444) |
| 7 | Germline HOXB13 G84E mutation carriers and risk to twenty common types of cancer: results from the UK Biobank. *British journal of cancer* | 2020 | [PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/) · [doi](https://doi.org/10.1038/s41416-020-01036-8) |
| 8 | Germline HOXB13 mutations p.G84E and p.R217C do not confer an increased breast cancer risk. *Scientific reports* | 2020 | [PMID:32546843](https://pubmed.ncbi.nlm.nih.gov/32546843/) · [doi](https://doi.org/10.1038/s41598-020-65665-y) |
| 9 | Clinically Relevant Germline Variants in Children With Nonmedullary Thyroid Cancer. *The Journal of clinical endocrinology and metabolism* | 2024 | [PMID:38415346](https://pubmed.ncbi.nlm.nih.gov/38415346/) · [doi](https://doi.org/10.1210/clinem/dgae107) |
| 10 | Sensitivity of HOXB13 as a Diagnostic Immunohistochemical Marker of Prostatic Origin in Prostate Cancer Metastases: Comparison to PSA, Prostein, Androgen Receptor, ERG, NKX3.1, PSAP, and PSMA. *International journal of molecular sciences* | 2017 | [PMID:28555048](https://pubmed.ncbi.nlm.nih.gov/28555048/) · [doi](https://doi.org/10.3390/ijms18061151) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "HOXB13",
  "hgnc_id": "",
  "aliases": [
    "HOX-B13",
    "Hox-B13"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "HOXB13 is an established germline prostate cancer predisposition gene — G84E carries an odds ratio of roughly 3 and is replicated across cohorts — but the panels encode the opposite shape: the five adult solid panels set every somatic flag with likelihoodType=TSG and set all four germline flags to NONE, while the only germline flags in the repository sit on the paediatric panel, where the evidence is a single carrier in 97 children. The somatic TSG call also looks like the wrong sign: carrier tumours retain HOXB13 protein, high expression predicts metastasis, and the best-characterised variant is a gain of function.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "germline",
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "prostate adenocarcinoma"
      ],
      "note": "Germline predisposition to prostate cancer is established and replicated (G84E, OR 3.38 in meta-analysis; 1.4% of 5,083 cases vs 0.1% of controls at discovery). The somatic direction is oncogenic or neutral, never suppressive: tumours from G84E carriers express HOXB13 at levels comparable to benign glands, the top expression quartile has worse metastasis-free survival, and the X285K variant gains an E2F/MYC output through enhanced promoter and enhancer binding. The onco component rests on expression and functional work rather than on recurrent somatic mutation, hence moderate confidence."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists HOXB13 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that HOXB13 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "non-medullary thyroid carcinoma (single carrier)"
      ],
      "note": "The only paediatric evidence found is one germline HOXB13 pathogenic/likely pathogenic carrier among 97 children with non-medullary thyroid cancer, in a study whose 13 carriers were spread across APC, BRCA2, CHEK2, DICER1, HOXB13 and MITF. One carrier in a tumour type that is not the gene's established disease is a note, not a basis for a panel flag."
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
      "note": "No somatic HOXB13 hotspot has been published. The gene does have a recurrent residue, G84, but it is a germline allele present in blood as well as tumour, and its recurrence is across carriers in a population rather than within tumours. A somatic hotspot flag will therefore either miss it or, in a tumour-only analysis, report a constitutional variant as a somatic driver."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22236224",
        "PMID:37806842"
      ],
      "refuting": [
        "PMID:32546843",
        "PMID:28186998"
      ],
      "note": "Both supporting lines describe germline missense while the flag is somatic. G84E is a replicated prostate risk allele and X285K is a missense change with demonstrated gain of function. Against: neither recurrent allele is associated with breast cancer across 68,521 cases and 54,865 controls in the Breast Cancer Association Consortium, so a HOXB13 missense call outside prostate is not interpretable; and carrier tumours retain HOXB13 protein, so these alleles are not producing the loss of function the TSG class implies."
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
        "PMID:28186998",
        "PMID:32540218",
        "PMID:37806842"
      ],
      "note": "No study was found in which a truncating HOXB13 variant drives a cancer, and three lines argue against the loss-of-function framing: carrier tumours retain HOXB13 protein, high rather than low expression predicts metastatic progression, and the one variant characterised in functional detail gains function. The specific hazard is that X285K is a stop-loss that extends the protein; an annotator grouping stop-codon changes with nonsense variants under likelihoodType=TSG will report an activating HOXB13 variant as loss of a tumour suppressor."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No structural rearrangement of HOXB13 has been described as a driver event in any cancer type in the literature searched."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:32540218",
        "PMID:28186998"
      ],
      "note": "No cohort reporting recurrent HOXB13 deletion in cancer was found. The two studies that bear on direction of effect both point away from a deletion flag: higher HOXB13 expression combined with low MEIS1/2 marks tumours with worse metastasis-free survival, and HOXB13 protein is retained rather than lost in tumours from germline carriers. Confidence is low because neither study tested deletion directly."
    },
    {
      "event": "germline",
      "panel_columns": [
        "reportGermlineVariant",
        "reportGermlineHotspot",
        "reportGermlineDisruption",
        "reportGermlineDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:38415346"
      ],
      "refuting": [
        "PMID:32830201",
        "PMID:32546843"
      ],
      "note": "These are the right flags for this gene on the wrong panel, and the four adult solid panels that list HOXB13 set every germline column to NONE. The single supporting observation is one germline carrier among 97 children with non-medullary thyroid cancer. Against a paediatric germline claim: in 460,224 UK Biobank participants G84E carriage was not associated with cancer risk in women at all and the male signal was dominated by prostate cancer, which has no paediatric counterpart, and a consortium-scale test in breast cancer was flatly negative."
    }
  ],
  "panel_claims": {
    "gene": "HOXB13",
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
        "panel": "tso500-2.3.0",
        "name": "TSO500_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "illumina",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/illumina/tso500-2.3.0.DriverGenePanel.tsv",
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
        "panel": "itcc-pedcan",
        "name": "ITCC_PEAD",
        "version": "1.0.0",
        "group": "paediatric",
        "vendor": "itcc",
        "creator": "ITCC",
        "file": "paediatric/itcc/itcc-pedcan.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "germline",
          "tsg"
        ],
        "events": [
          {
            "event": "germline",
            "label": "Germline predisposition variant",
            "columns": {
              "reportGermlineVariant": "ANY",
              "reportGermlineHotspot": "ANY",
              "reportGermlineDisruption": "ANY",
              "reportGermlineDeletion": "ANY"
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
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
          "germline",
          "tsg"
        ],
        "events": [
          "germline"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:22236224",
      "type": "publication",
      "title": "Germline mutations in HOXB13 and prostate-cancer risk.",
      "journal": "The New England journal of medicine",
      "year": 2012,
      "pmid": "22236224",
      "doi": "10.1056/NEJMoa1110000",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22236224/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:27626483",
      "type": "publication",
      "title": "Association between germline homeobox B13 (HOXB13) G84E allele and prostate cancer susceptibility: a meta-analysis and trial sequential analysis.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "27626483",
      "doi": "10.18632/oncotarget.11937",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27626483/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:37806842",
      "type": "publication",
      "title": "Clinical and Functional Analyses of an African-ancestry Gain-of-function HOXB13 Variant Implicated in Aggressive Prostate Cancer.",
      "journal": "European urology oncology",
      "year": 2024,
      "pmid": "37806842",
      "doi": "10.1016/j.euo.2023.09.012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37806842/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28186998",
      "type": "publication",
      "title": "Somatic molecular subtyping of prostate tumors from HOXB13 G84E carriers.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "28186998",
      "doi": "10.18632/oncotarget.15196",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28186998/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32540218",
      "type": "publication",
      "title": "Somatic HOXB13 Expression Correlates with Metastatic Progression in Men with Localized Prostate Cancer Following Radical Prostatectomy.",
      "journal": "European urology oncology",
      "year": 2021,
      "pmid": "32540218",
      "doi": "10.1016/j.euo.2020.05.001",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32540218/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30181389",
      "type": "publication",
      "title": "Synergistic Interaction of HOXB13 and CIP2A Predisposes to Aggressive Prostate Cancer.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2018,
      "pmid": "30181389",
      "doi": "10.1158/1078-0432.CCR-18-0444",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30181389/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32830201",
      "type": "publication",
      "title": "Germline HOXB13 G84E mutation carriers and risk to twenty common types of cancer: results from the UK Biobank.",
      "journal": "British journal of cancer",
      "year": 2020,
      "pmid": "32830201",
      "doi": "10.1038/s41416-020-01036-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32830201/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32546843",
      "type": "publication",
      "title": "Germline HOXB13 mutations p.G84E and p.R217C do not confer an increased breast cancer risk.",
      "journal": "Scientific reports",
      "year": 2020,
      "pmid": "32546843",
      "doi": "10.1038/s41598-020-65665-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32546843/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:38415346",
      "type": "publication",
      "title": "Clinically Relevant Germline Variants in Children With Nonmedullary Thyroid Cancer.",
      "journal": "The Journal of clinical endocrinology and metabolism",
      "year": 2024,
      "pmid": "38415346",
      "doi": "10.1210/clinem/dgae107",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38415346/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28555048",
      "type": "publication",
      "title": "Sensitivity of HOXB13 as a Diagnostic Immunohistochemical Marker of Prostatic Origin in Prostate Cancer Metastases: Comparison to PSA, Prostein, Androgen Receptor, ERG, NKX3.1, PSAP, and PSMA.",
      "journal": "International journal of molecular sciences",
      "year": 2017,
      "pmid": "28555048",
      "doi": "10.3390/ijms18061151",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28555048/",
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
