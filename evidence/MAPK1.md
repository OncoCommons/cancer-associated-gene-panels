# MAPK1 — evidence as a cancer driver

MAPK1 encodes ERK2, the terminal kinase of the RAS–RAF–MEK–ERK cascade and the effector through which most RAS and RAF oncogenes do their work. Being a core signalling node is not the same as being a driver gene, and MAPK1's own driver status rests on a short and specific list: recurrent E322K substitutions in 8% of cervical squamous cell carcinomas, the neighbouring D321N, and acquired ERK2 mutations and amplification that confer resistance to MAPK-pathway inhibitors. Both recurrent residues sit in the common docking (CD) site — the surface through which DUSP phosphatases dock to switch ERK2 off — so the driver mechanism is **loss of a negative regulatory interaction producing a hyperactive kinase**. That makes the panels' ONCO call correct, and makes it worth stating explicitly, because the same shape of evidence has been read backwards for other genes. The caveat to put first is that the field's own comprehensive mutational scan found gain- and loss-of-function ERK2 mutants clustered in the *same* domains, and concluded that mutational frequency alone cannot identify functionally impactful mutants — so `reportMissense`, which reports any missense, is on much weaker ground than `reportSomaticHotspot`.

**Verdict:** `likely` · **Reviewed:** 2026-12-03 · **Panels listing it:** 4

## Panel claims

`gene_context.py` reports unanimous agreement on class across all three cancer type groups — ONCO everywhere — with the flag set varying.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 3.0.0, TSO500_AS 2.3.0 | ONCO | hotspot, missense, amplification, expression (3.0.0 only) |
| `haematological` | IntOGen haematological 1.0.0 | ONCO | hotspot, missense, amplification |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, disruption, amplification |

MAPK1 is present only in Hartwig_AS 3.0.0 among the Hartwig adult solid versions — absent from 2.0.0, 2.2.0, 2.3.0 and 5.34 — so it was added at 3.0.0 and dropped again by 5.34. No panel sets a germline flag, which is correct: no germline MAPK1 cancer predisposition has been reported, and the published germline MAPK-pathway syndromes involve other nodes.

## Gene class by cancer type

### Adult solid tumours — ONCO (moderate confidence)

The anchoring cohort is cervical carcinoma. Whole-exome sequencing of 115 cervical carcinoma–normal pairs, with transcriptome sequencing of 79 cases and whole-genome sequencing of 14 pairs, identified recurrent E322K substitutions in MAPK1 in 8% of 79 primary squamous cell carcinomas, alongside HLA-B, EP300, FBXW7, NFE2L2, TP53 and ERBB2 ([PMID:24390348](https://pubmed.ncbi.nlm.nih.gov/24390348/)). That is one well-powered cohort, in one tumour type, at one residue.

The mechanism was then worked out. E322K is the most frequent ERK2 mutation in cancer; it reverses a buried charge in the ERK2 common docking site, the region that binds activators, inhibitors and substrates. Like the neighbouring D321N — the classic *sevenmaker* mutation — it causes increased activity in cells and **evades inactivation by dual-specificity phosphatases** ([PMID:31296562](https://pubmed.ncbi.nlm.nih.gov/31296562/)). This is the point to be precise about: the gain of function comes from escaping negative regulation, not from a classical kinase-activating substitution. A classifier that reasons "this mutation damages a protein-interaction surface, therefore loss of function" would get the sign wrong here. The panels do not — ONCO is right — but the reasoning should be on record.

The same paper also supplies the main caution. In Drosophila developmental assays only D321N displayed a significant gain of function; and crystallography showed D321N structurally indistinguishable from wild type with increased thermal stability, while E322K produced profound structural changes including disorder in the CD site and decreased thermal stability ([PMID:31296562](https://pubmed.ncbi.nlm.nih.gov/31296562/)). Two adjacent residues, both required for docking, with unpredictably different functional outcomes.

A second, much smaller cohort found MAPK1 p.D321N in 2 of 18 (11.1%) ovarian mixed germ cell tumours in a screen of 263 ovarian carcinomas, with no other MAPK1 or MAPK3 mutation detected anywhere in the series ([PMID:26548627](https://pubmed.ncbi.nlm.nih.gov/26548627/)). Two cases in eighteen is a lead, not a cohort.

Confidence `moderate`: one strong cohort, a worked mechanism, and a therapeutic context, against a very narrow mutational footprint.

### Haematological — ONCO (low confidence)

The IntOGen haematological panel's ONCO call is a statistical inference, and no haematological cohort establishing MAPK1 as a driver was found. The nearest real evidence is in the histiocytic neoplasms, which are clonal haematopoietic disorders: a case of atypical, aggressive disseminated juvenile xanthogranuloma carried a novel MAPK1 mutation producing constitutive ERK activation that was resistant to BRAF and MEK inhibitors but susceptible to an ERK inhibitor ([PMID:28512266](https://pubmed.ncbi.nlm.nih.gov/28512266/)). That is one patient, and it is a striking one — the resistance profile is exactly what a downstream-node mutation predicts — but it is a case report.

Against that, the systematic study of the same disease family is informative by omission. Combined whole-exome and transcriptome sequencing of BRAF(V600E)-wild-type non-Langerhans histiocytosis identified recurrent kinase fusions involving BRAF, ALK and NTRK1 and recurrent activating MAP2K1 and ARAF mutations; MAPK1 is not among the recurrent drivers named ([PMID:26566875](https://pubmed.ncbi.nlm.nih.gov/26566875/)). In the disease group where a MAPK1 mutation has actually been reported, the systematic survey found the recurrent lesions one level upstream.

Class `onco` with `low` confidence, meaning: direction certainly right if it is a driver at all, existence in this setting not established by any cohort.

### Paediatric — ONCO (low confidence)

The single most relevant published case is paediatric — the juvenile xanthogranuloma patient was a child ([PMID:28512266](https://pubmed.ncbi.nlm.nih.gov/28512266/)) — which gives the ITCC_PEAD listing a concrete anchor that the haematological listing lacks. Beyond that, no paediatric cohort evidence for MAPK1 was found, and MAPK1 is not named among the findings reported in the abstract of the 961-tumour childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). Paediatric tumours carry markedly fewer coding drivers than adult ones, so the absence is not surprising; it is also not evidence of presence.

## Events

### hotspot — supporting (high)

Flags: `reportSomaticHotspot` · Groups: adult_solid, haematological, paediatric

**Supporting**

- Recurrent E322K substitutions in MAPK1 in 8% of 79 primary cervical squamous cell carcinomas, from whole-exome sequencing of 115 tumour–normal pairs — [PMID:24390348](https://pubmed.ncbi.nlm.nih.gov/24390348/)
- E322K is the most frequent ERK2 mutation in cancer; it and D321N increase activity in cells and evade inactivation by dual-specificity phosphatases — [PMID:31296562](https://pubmed.ncbi.nlm.nih.gov/31296562/)
- A previously unreported MAPK1 p.D321N in 2 of 18 ovarian mixed germ cell tumours, with no other MAPK1 or MAPK3 mutation found across 263 ovarian carcinomas — [PMID:26548627](https://pubmed.ncbi.nlm.nih.gov/26548627/)
- Gain-of-function ERK2 mutants were confirmed in a near-complete (99.84%) functional scan of MAPK1 missense mutants, and induced variable responses to RAF-, MEK- and ERK-directed therapies — [PMID:27760319](https://pubmed.ncbi.nlm.nih.gov/27760319/)

**Refuting**

- None found. `MAPK1[Title] AND mutation[Title]` returns six papers and none argues that the cervical E322K recurrence is artefactual.

This is the best-supported flag on the gene and the one the ONCO call rests on. Two residues, D321 and E322, both in the CD site. Be precise about the mechanism when reporting: **these mutations activate ERK2 by removing a negative regulatory docking interaction**, so a hotspot call here is a gain-of-function call, and anything in the pipeline that infers loss of function from "damaging substitution in a protein-interaction domain" will have the sign inverted.

Tested against the recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)): the cervical finding survives it. MAPK1 is a short gene, the recurrence is at a single residue rather than spread across the coding sequence, the cohort used matched tumour–normal pairs, and the mechanism was independently established by structural and cellular work.

### missense — mixed (moderate)

Flags: `reportMissense` · Groups: adult_solid, haematological, paediatric

**Supporting**

- Rare gain-of-function ERK2 mutants found in human tumours were identified by functional characterisation of 99.84% of MAPK1 missense mutants — [PMID:27760319](https://pubmed.ncbi.nlm.nih.gov/27760319/)
- A novel MAPK1 missense mutation in disseminated juvenile xanthogranuloma produced constitutive ERK activation, resistant to BRAF and MEK inhibitors but susceptible to an ERK inhibitor — [PMID:28512266](https://pubmed.ncbi.nlm.nih.gov/28512266/)

**Refuting**

- The same comprehensive scan found rare **loss-of-function** ERK2 mutants in human tumours, and tumour-associated mutations clustered in two ERK2 effector-recruitment domains "yet produced mutants with opposite phenotypes"; the authors conclude that in that assay mutational frequency alone cannot identify all functionally impactful mutants — [PMID:27760319](https://pubmed.ncbi.nlm.nih.gov/27760319/)
- Two adjacent CD-site residues required for the same docking interaction gave unpredictably different functional outcomes, with E322K destabilising the protein while D321N stabilised it — [PMID:31296562](https://pubmed.ncbi.nlm.nih.gov/31296562/)

`mixed`, and the refuting half comes from the most thorough study of the question. A reported MAPK1 missense variant outside D321/E322 cannot be assumed activating; in the same spatial cluster, mutants with opposite phenotypes occur. The practical consequence is that `reportMissense` under an ONCO label will sometimes report a loss-of-function allele as though it were a driver gain.

### amplification — mixed (low)

Flags: `reportAmplification` · Groups: adult_solid, haematological, paediatric

**Supporting**

- Amplification and overexpression of ERK2 was identified as a mechanism of acquired resistance across BRAF/RAS-mutant cancer cell lines treated with five structurally distinct ERK inhibitors — [PMID:29760222](https://pubmed.ncbi.nlm.nih.gov/29760222/)

**Refuting**

- The cervical carcinoma cohort that established MAPK1 as a driver reported copy-number alterations in cervical carcinoma but identified MAPK1 through recurrent point substitution, not amplification — [PMID:24390348](https://pubmed.ncbi.nlm.nih.gov/24390348/)

The supporting evidence is real but is about *acquired resistance in cell lines under drug pressure*, not primary tumorigenesis. No cohort reporting recurrent MAPK1 amplification as a primary driver event in untreated tumours was found, in any of the three cancer type groups. That distinction matters clinically rather than academically: MAPK1 amplification in a patient previously treated with a MAPK-pathway inhibitor is an interpretable resistance finding; the same call in a treatment-naive tumour has nothing behind it.

### expression — mixed (low)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Overexpression of ERK2, alongside amplification and overexpression of EGFR/ERBB2, conferred acquired resistance to ERK inhibitors — [PMID:29760222](https://pubmed.ncbi.nlm.nih.gov/29760222/)

**Refuting**

- ERK2 is the terminal effector of a pathway whose activity is set by upstream RAS/RAF/MEK mutation and by phosphatase-mediated dephosphorylation rather than by ERK2 abundance; the activating cancer mutations act by escaping dephosphorylation, not by raising expression — [PMID:31296562](https://pubmed.ncbi.nlm.nih.gov/31296562/)

Set only on Hartwig_AS 3.0.0. The one publication behind it is again an acquired-resistance study in cell lines. The deeper problem is that ERK2 protein abundance is a poor proxy for ERK2 pathway activity: what matters is the phosphorylated fraction, which is governed upstream and by DUSPs. A high-expression call on MAPK1 is likely to be read as "MAPK pathway active" when it does not establish that.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: paediatric

**Supporting / Refuting**

- None found either way.

No publication reporting a structural rearrangement or fusion involving MAPK1 as a driver was found. Set only by ITCC_PEAD. Note that in the one disease family where MAPK1 point mutation is reported, the recurrent structural lesions found by systematic sequencing involved BRAF, ALK and NTRK1 rather than MAPK1 ([PMID:26566875](https://pubmed.ncbi.nlm.nih.gov/26566875/)) — so the flag is pointing at a real class of event in the right pathway, at the wrong gene.

## Evidence against

Searched deliberately. `MAPK1[Title] AND (mutation OR mutations OR E322K)[Title]` returns only six papers, none arguing against driver status; `ERK2[Title]` with `missense mutants`, `hotspot` and `variants` returns four, of which the comprehensive functional scan is the substantive counterweight ([PMID:27760319](https://pubmed.ncbi.nlm.nih.gov/27760319/)). That paper is the strongest piece of evidence against the *breadth* of the panels' claim while supporting its core: it found both gain- and loss-of-function ERK2 mutants in human tumours, spatially clustered in the same two effector-recruitment domains, and stated plainly that mutational frequency alone cannot identify functionally impactful mutants.

The recurrence-artefact test ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) was applied to the cervical finding and it passes: single-residue recurrence in a short gene from matched tumour–normal exomes, corroborated by structural and cellular mechanism. It is not the kind of long-gene, spread-out recurrence that MutSigCV was built to discard.

The mode-of-action question was asked in the direction the skill prescribes and answered in the panels' favour: what looks like damage to a docking surface is, in this gene, activation. The classifier error to watch for with MAPK1 is the opposite of the usual one — not an activating event mislabelled as loss, but a correctly-labelled gain whose *reason* is loss of a regulatory interaction, which makes it vulnerable to being re-derived wrongly.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Landscape of genomic alterations in cervical carcinomas. *Nature* | 2014 | [PMID:24390348](https://pubmed.ncbi.nlm.nih.gov/24390348/) · [doi](https://doi.org/10.1038/nature12881) |
| 2 | Functional divergence caused by mutations in an energetic hotspot in ERK2. *Proceedings of the National Academy of Sciences of the United States of America* | 2019 | [PMID:31296562](https://pubmed.ncbi.nlm.nih.gov/31296562/) · [doi](https://doi.org/10.1073/pnas.1905015116) |
| 3 | Phenotypic Characterization of a Comprehensive Set of MAPK1/ERK2 Missense Mutants. *Cell reports* | 2016 | [PMID:27760319](https://pubmed.ncbi.nlm.nih.gov/27760319/) · [doi](https://doi.org/10.1016/j.celrep.2016.09.061) |
| 4 | A novel somatic MAPK1 mutation in primary ovarian mixed germ cell tumors. *Oncology reports* | 2016 | [PMID:26548627](https://pubmed.ncbi.nlm.nih.gov/26548627/) · [doi](https://doi.org/10.3892/or.2015.4402) |
| 5 | ERK Mutations and Amplification Confer Resistance to ERK-Inhibitor Therapy. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2018 | [PMID:29760222](https://pubmed.ncbi.nlm.nih.gov/29760222/) · [doi](https://doi.org/10.1158/1078-0432.CCR-17-3674) |
| 6 | ERK mutations confer resistance to mitogen-activated protein kinase pathway inhibitors. *Cancer research* | 2014 | [PMID:25320010](https://pubmed.ncbi.nlm.nih.gov/25320010/) · [doi](https://doi.org/10.1158/0008-5472.CAN-14-2073) |
| 7 | Activating MAPK1 (ERK2) mutation in an aggressive case of disseminated juvenile xanthogranuloma. *Oncotarget* | 2017 | [PMID:28512266](https://pubmed.ncbi.nlm.nih.gov/28512266/) · [doi](https://doi.org/10.18632/oncotarget.17521) |
| 8 | Diverse and Targetable Kinase Alterations Drive Histiocytic Neoplasms. *Cancer discovery* | 2016 | [PMID:26566875](https://pubmed.ncbi.nlm.nih.gov/26566875/) · [doi](https://doi.org/10.1158/2159-8290.CD-15-0913) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MAPK1",
  "hgnc_id": "",
  "aliases": [
    "ERK2",
    "ERK-2",
    "p42MAPK",
    "PRKM1",
    "PRKM2"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "likely",
  "summary": "MAPK1 (ERK2) is a core MAPK signalling node whose own driver status rests on a narrow footprint: recurrent E322K in 8% of cervical squamous cell carcinomas and the neighbouring D321N, both in the common docking site, where they activate ERK2 by escaping inactivation by dual-specificity phosphatases. The ONCO call is right, and the mechanism is loss of a negative regulatory interaction, which is easy to misread as loss of function. The hotspot flag is well supported; missense, amplification and high-expression are not, and the comprehensive functional scan found loss-of-function ERK2 mutants in the same spatial cluster as the gain-of-function ones.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "cervical squamous cell carcinoma",
        "ovarian mixed germ cell tumour"
      ],
      "note": "One well-powered cohort anchors the call: whole-exome sequencing of 115 cervical carcinoma-normal pairs found recurrent E322K in 8% of 79 squamous cell carcinomas. Structural and cellular work then showed E322K and the neighbouring D321N reverse a buried charge in the common docking site, increase activity in cells and evade inactivation by dual-specificity phosphatases. Against that, the mutational footprint is two residues, and a second cohort reporting D321N in ovarian mixed germ cell tumours found it in only 2 of 18 cases."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "juvenile xanthogranuloma (single case)"
      ],
      "note": "The IntOGen ONCO call is a statistical inference and no haematological cohort establishing MAPK1 as a driver was found. The nearest evidence is one case of disseminated juvenile xanthogranuloma - a clonal haematopoietic histiocytic disorder - with an activating MAPK1 mutation causing constitutive ERK activation resistant to BRAF and MEK inhibitors but susceptible to an ERK inhibitor. The systematic survey of that same disease family found the recurrent drivers at BRAF, MAP2K1, ARAF and kinase fusions, not at MAPK1."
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
        "juvenile xanthogranuloma (single case)"
      ],
      "note": "The one directly relevant published case is paediatric, which gives the ITCC_PEAD listing a concrete anchor the haematological listing lacks. Beyond it, no paediatric cohort evidence for MAPK1 was found, and MAPK1 is not named among the findings reported in the abstract of the 961-tumour childhood cancer landscape."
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
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:24390348",
        "PMID:31296562",
        "PMID:26548627",
        "PMID:27760319"
      ],
      "refuting": [],
      "note": "The flag the ONCO call rests on, and it holds: two residues, D321 and E322, both in the common docking site. The crucial point for anyone re-deriving this call is that these mutations activate ERK2 by removing a negative regulatory docking interaction - they evade inactivation by dual-specificity phosphatases - so any annotation step that infers loss of function from a damaging substitution in a protein-interaction domain will get the sign inverted. The cervical finding survives the recurrence-artefact test: single-residue recurrence in a short gene from matched tumour-normal exomes, with independent structural and cellular mechanism."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:27760319",
        "PMID:28512266"
      ],
      "refuting": [
        "PMID:27760319",
        "PMID:31296562"
      ],
      "note": "The refuting half comes from the most thorough study of the question: a near-complete functional scan of MAPK1 missense mutants found both rare gain-of-function and rare loss-of-function ERK2 mutants in human tumours, spatially clustered in the same two effector-recruitment domains yet with opposite phenotypes, and concluded that mutational frequency alone cannot identify functionally impactful mutants. Two adjacent CD-site residues gave unpredictably different outcomes. A MAPK1 missense variant outside D321/E322 cannot be assumed activating, so reportMissense under an ONCO label will sometimes report a loss-of-function allele as a driver gain."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:29760222"
      ],
      "refuting": [
        "PMID:24390348"
      ],
      "note": "The supporting evidence is about acquired resistance in cell lines under ERK-inhibitor pressure, not primary tumorigenesis: amplification and overexpression of ERK2 emerged as a resistance mechanism across BRAF/RAS-mutant lines treated with five structurally distinct ERK inhibitors. No cohort reporting recurrent MAPK1 amplification as a primary driver in untreated tumours was found in any group; the cervical cohort identified MAPK1 by point substitution. MAPK1 amplification after MAPK-pathway inhibitor therapy is interpretable; the same call in a treatment-naive tumour is not."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:29760222"
      ],
      "refuting": [
        "PMID:31296562"
      ],
      "note": "Set only on Hartwig_AS 3.0.0, and supported only by the same acquired-resistance cell-line study. The deeper objection is that ERK2 protein abundance is a poor proxy for ERK2 pathway activity: activity is set by upstream RAS/RAF/MEK mutation and by phosphatase-mediated dephosphorylation, and the activating cancer mutations work by escaping dephosphorylation rather than by raising expression. A high-expression call risks being read as MAPK pathway active when it does not establish that."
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
      "note": "No publication reporting a structural rearrangement or fusion involving MAPK1 as a driver was found. Set only by ITCC_PEAD. In the one disease family where MAPK1 point mutation is reported, the recurrent structural lesions found by systematic sequencing involved BRAF, ALK and NTRK1 - the right class of event in the right pathway, at the wrong gene."
    }
  ],
  "panel_claims": {
    "gene": "MAPK1",
    "panels": [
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
        "panel": "tso500-2.3.0",
        "name": "TSO500_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "illumina",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/illumina/tso500-2.3.0.DriverGenePanel.tsv",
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
        "panel": "intogen-haematological",
        "name": "IntOGen haematological drivers",
        "version": "1.0.0",
        "group": "haematological",
        "vendor": "oncocommons",
        "creator": "OncoCommons",
        "file": "haematological/oncocommons/intogen-haematological.DriverGenePanel.tsv",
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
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
        "group": "haematological",
        "panels": [
          "intogen-haematological"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "amplification"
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
      "id": "PMID:24390348",
      "type": "publication",
      "title": "Landscape of genomic alterations in cervical carcinomas.",
      "journal": "Nature",
      "year": 2014,
      "pmid": "24390348",
      "doi": "10.1038/nature12881",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24390348/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:31296562",
      "type": "publication",
      "title": "Functional divergence caused by mutations in an energetic hotspot in ERK2.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2019,
      "pmid": "31296562",
      "doi": "10.1073/pnas.1905015116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31296562/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:27760319",
      "type": "publication",
      "title": "Phenotypic Characterization of a Comprehensive Set of MAPK1/ERK2 Missense Mutants.",
      "journal": "Cell reports",
      "year": 2016,
      "pmid": "27760319",
      "doi": "10.1016/j.celrep.2016.09.061",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27760319/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26548627",
      "type": "publication",
      "title": "A novel somatic MAPK1 mutation in primary ovarian mixed germ cell tumors.",
      "journal": "Oncology reports",
      "year": 2016,
      "pmid": "26548627",
      "doi": "10.3892/or.2015.4402",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26548627/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:29760222",
      "type": "publication",
      "title": "ERK Mutations and Amplification Confer Resistance to ERK-Inhibitor Therapy.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2018,
      "pmid": "29760222",
      "doi": "10.1158/1078-0432.CCR-17-3674",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29760222/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:25320010",
      "type": "publication",
      "title": "ERK mutations confer resistance to mitogen-activated protein kinase pathway inhibitors.",
      "journal": "Cancer research",
      "year": 2014,
      "pmid": "25320010",
      "doi": "10.1158/0008-5472.CAN-14-2073",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25320010/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28512266",
      "type": "publication",
      "title": "Activating MAPK1 (ERK2) mutation in an aggressive case of disseminated juvenile xanthogranuloma.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "28512266",
      "doi": "10.18632/oncotarget.17521",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28512266/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26566875",
      "type": "publication",
      "title": "Diverse and Targetable Kinase Alterations Drive Histiocytic Neoplasms.",
      "journal": "Cancer discovery",
      "year": 2016,
      "pmid": "26566875",
      "doi": "10.1158/2159-8290.CD-15-0913",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26566875/",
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
