# KAT6A — evidence as a cancer driver

KAT6A (MOZ, MYST3) is a lysine acetyltransferase best known as the 8p11 partner in the t(8;16) fusion of acute monocytic leukaemia. That is a haematological claim, and no panel in this repository makes it — KAT6A is absent from the IntOGen haematological panel and is listed only on adult solid and paediatric panels as ONCO. The obvious hypothesis is that an AML gene has been carried into the wrong setting. It does not survive the literature. KAT6A sits in the 8p11-p12 amplicon, which is present in 12–15% of breast cancers; it was identified by RNAi screening as a driving oncogene in luminal breast cancer, it is amplified in 11% and overexpressed in 15% of breast tumours where it transcriptionally activates ERα, and a phase 1 trial of the selective KAT6A/KAT6B inhibitor PF-07248144 in ER+/HER2− metastatic breast cancer reported a 30.2% objective response rate in combination with fulvestrant. The adult solid ONCO call with `reportAmplification` and `reportHighExpression` is one of the better-supported entries in this batch. The weak flags are the point-mutation ones, and there is a specific hazard behind them: KAT6A has a well-described *germline* de novo missense hotspot that causes a severe neurodevelopmental syndrome, not cancer.

**Verdict:** `established` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

`gene_context.py` finds KAT6A in two groups, both ONCO, with the panels agreeing on class and differing on which events they report.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0, TSO500_AS 2.3.0 | ONCO | amplification (all), expression (3.0.0 only), hotspot + missense (TSO500 only) |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, disruption, amplification |

KAT6A is absent from Hartwig_AS 5.34 and from the IntOGen haematological panel. The second absence is the odd one: the gene's oldest and most secure cancer role is in AML.

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence)

The amplification claim has four independent legs.

*Genomic.* The chromosome 8p11-p12 amplicon is present in 12% to 15% of breast cancers, increasing copy number and expression of several chromatin modifiers including KAT6A ([PMID:25220592](https://pubmed.ncbi.nlm.nih.gov/25220592/)). In an independent integrative genomic analysis, MYST3/KAT6A was amplified in 11% and overexpressed in 15% of breast tumours, with overexpression correlating with worse clinical outcome in ER+ disease ([PMID:27893709](https://pubmed.ncbi.nlm.nih.gov/27893709/)).

*Functional, with a specificity control.* RNAi screening in SUM-52 cells, which carry the amplicon, identified KAT6A as a driving oncogene; knockdown reduced growth and caused profound loss of clonogenic capacity in monolayer and soft agar, and reduced mammosphere formation — while the non-transformed MCF10A line showed no slower growth on the same knockdown ([PMID:25220592](https://pubmed.ncbi.nlm.nih.gov/25220592/)). In the second study, MYST3 depletion drastically inhibited proliferation in MYST3-high ER+ cells but not in benign breast epithelial cells or MYST3-low cancer cells, and inducible shRNA attenuated tumour growth in mice ([PMID:27893709](https://pubmed.ncbi.nlm.nih.gov/27893709/)).

*Mechanism.* KAT6A binds the proximal promoter region of the ERα gene and activates its expression; inactivating mutations in its HAT domain abolish that regulation ([PMID:27893709](https://pubmed.ncbi.nlm.nih.gov/27893709/)).

*Clinical.* A first-in-human phase 1 study of PF-07248144, a selective catalytic KAT6A/KAT6B inhibitor, in 107 heavily pretreated ER+/HER2− metastatic breast cancer patients reported a tolerable safety profile and durable antitumour activity; in the fulvestrant combination arm (n = 43) the objective response rate was 30.2% and median progression-free survival 10.7 months. The authors state that these findings establish KAT6A and KAT6B as druggable cancer targets ([PMID:38824244](https://pubmed.ncbi.nlm.nih.gov/38824244/)). A second, structurally unrelated KAT6A/B inhibitor series has since been validated in vivo ([PMID:39450890](https://pubmed.ncbi.nlm.nih.gov/39450890/)).

The claim is not confined to breast. In endometrial serous carcinoma, somatic copy number and mRNA expression were highly correlated for KAT6A, amplification was more frequent in younger patients, and patients with KAT6A-amplified tumours had shorter progression-free and overall survival, with a hazard ratio of 2.82 for PFS and 3.87 for OS ([PMID:32877461](https://pubmed.ncbi.nlm.nih.gov/32877461/)).

### Paediatric — ONCO (low confidence), class right, events untested

No paediatric solid tumour cohort reporting KAT6A as a driver was found, and KAT6A does not appear among the findings reported for the childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). The ONCO class is almost certainly correct — nothing in the literature suggests KAT6A acts as a tumour suppressor anywhere — but it is inherited rather than demonstrated in this group. The paediatric connection that does exist is leukaemic: t(8;16) AML occurs in infants and children, and no panel in this repository covers it.

### Haematological — ONCO (high confidence), and no panel here lists it

The t(8;16)(p11;p13) translocation fuses MOZ/KAT6A to CBP/CREBBP and is associated with the M4/M5 subtypes of acute myeloblastic leukaemia, erythrophagocytosis by blast cells and poor prognosis, including as a therapy-related leukaemia ([PMID:15160929](https://pubmed.ncbi.nlm.nih.gov/15160929/)). MOZ is part of the AML1/RUNX1 complex and strongly stimulates AML1-mediated transcription; the MOZ-CBP fusion protein created by t(8;16) *inhibits* AML1-mediated transcription and blocks differentiation of M1 cells, so the fusion is thought to cause leukaemia by antagonising the AML1 complex ([PMID:11742995](https://pubmed.ncbi.nlm.nih.gov/11742995/)). MOZ-TIF2 and MOZ-CBP have differential effects on CBP-dependent and MOZ-dependent activators through altered cofactor recruitment and chromatin modification ([PMID:16613851](https://pubmed.ncbi.nlm.nih.gov/16613851/)).

This is recorded here for completeness; no panel in this repository claims it, which is itself worth raising.

## Events

### amplification — supporting (high)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- KAT6A in the 8p11-p12 amplicon (12–15% of breast cancers); identified by RNAi screen as a driving oncogene in luminal breast cancer, with knockdown reducing growth and clonogenicity in amplicon-carrying cells but not in MCF10A — [PMID:25220592](https://pubmed.ncbi.nlm.nih.gov/25220592/)
- MYST3/KAT6A amplified in 11% and overexpressed in 15% of breast tumours; depletion inhibits proliferation only in MYST3-high ER+ cells; shRNA attenuates tumour growth in mice — [PMID:27893709](https://pubmed.ncbi.nlm.nih.gov/27893709/)
- KAT6A amplification associated with shorter PFS (HR 2.82) and OS (HR 3.87) in endometrial serous carcinoma, with copy number and mRNA tightly correlated — [PMID:32877461](https://pubmed.ncbi.nlm.nih.gov/32877461/)
- KAT6A/B frequently amplified across cancer types; the 8p11-p12 amplicon figure restated in the context of inhibitor development — [PMID:39450890](https://pubmed.ncbi.nlm.nih.gov/39450890/)

**Refuting**

- None found.

The best-supported flag on this gene in this repository, and the one all five adult solid panels set. The specificity controls are what make it strong: knockdown kills amplicon-carrying and MYST3-high cells and spares benign epithelium, which is the experiment that distinguishes a driver from a bystander in a multi-gene amplicon.

### expression — supporting (high)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Overexpression in 15% of breast tumours correlating with worse outcome in ER+ disease; mechanism established — KAT6A binds the ERα proximal promoter and activates it, HAT-domain-inactivating mutations abolish the effect — [PMID:27893709](https://pubmed.ncbi.nlm.nih.gov/27893709/)
- Amplicon-driven increases in expression of chromatin modifiers including KAT6A in 8p11-p12-amplified breast cancer — [PMID:25220592](https://pubmed.ncbi.nlm.nih.gov/25220592/)
- Copy number and mRNA expression highly correlated for KAT6A in endometrial serous carcinoma — [PMID:32877461](https://pubmed.ncbi.nlm.nih.gov/32877461/)

**Refuting**

- None found.

Unusually well founded for an expression flag, because the expression here is not a correlative observation but a mechanistically explained consequence of a defined amplicon with a therapeutic readout attached. Only Hartwig_AS 3.0.0 sets it.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid (TSO500_AS only), paediatric

**Supporting / Refuting**

- None found either way in cancer.

No publication reporting a recurrent somatic KAT6A hotspot residue in cancer was found. A title search for KAT6A, MYST3 or MOZ with mutation, hotspot or missense returns 22 papers, and they are dominated by germline neurodevelopmental reports. There is a published KAT6A missense hotspot — but it is a *germline de novo* one, which is not what a somatic hotspot flag reports.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid (TSO500_AS only), paediatric

**Supporting / Refuting**

- None found either way in cancer.

The same search space returns germline disease rather than somatic cancer. Genotype-phenotype analysis of 76 patients with pathogenic KAT6A variants expanded the spectrum to missense and splicing mutations and identified a likely hotspot location for de novo missense variants — in KAT6A syndrome, a syndromic developmental disorder with intellectual disability, speech delay, microcephaly, cardiac anomalies and gastrointestinal complications ([PMID:30245513](https://pubmed.ncbi.nlm.nih.gov/30245513/)). De novo KAT6A variants were first established as a cause of neurodevelopmental disorder by trio exome sequencing in six unrelated individuals ([PMID:27133397](https://pubmed.ncbi.nlm.nih.gov/27133397/)).

### disruption — supporting (high), but in a setting no panel here covers

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- t(8;16)(p11;p13) fuses MOZ/KAT6A to CBP, defining an acute myeloblastic leukaemia entity with M4/M5 morphology, erythrophagocytosis and poor prognosis, also arising as a therapy-related leukaemia — [PMID:15160929](https://pubmed.ncbi.nlm.nih.gov/15160929/)
- MOZ-CBP inhibits AML1-mediated transcription and blocks myeloid differentiation, the proposed leukaemogenic mechanism — [PMID:11742995](https://pubmed.ncbi.nlm.nih.gov/11742995/)
- MOZ fusion proteins alter cofactor recruitment and histone modification at target promoters — [PMID:16613851](https://pubmed.ncbi.nlm.nih.gov/16613851/)

**Refuting**

- None found.

The flag is right and it is on the wrong panel. KAT6A structural disruption is a leukaemia event. The ITCC paediatric panel is the only one in this repository that sets it; the IntOGen haematological panel, where it belongs, does not list the gene at all. No report of recurrent KAT6A structural disruption in a paediatric *solid* tumour was found.

## Evidence against

Searched deliberately and found very little. No paper arguing KAT6A is a passenger in the 8p11-p12 amplicon was found; the Turner-Ivey study addresses that concern directly from the other side, by showing knockdown specificity against MCF10A, and notes explicitly that other putative oncogenes sit in the same amplicon ([PMID:25220592](https://pubmed.ncbi.nlm.nih.gov/25220592/)). The amplicon-passenger question is the right one to ask of any gene in a multi-megabase amplification, and the Lawrence 2013 recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) would apply if the only support were recurrence — it is not, since two independent labs produced knockdown and xenograft data and a clinical trial produced responses to a catalytic inhibitor. Searches combining KAT6A/MYST3 with passenger, artefact, false positive and reappraisal returned nothing specific to this gene. The empty refuting column here means checked.

What the search *did* turn up, and what belongs in the refuting column for the point-mutation flags rather than for the gene, is the germline neurodevelopmental literature: the published KAT6A missense hotspot is a de novo developmental one ([PMID:30245513](https://pubmed.ncbi.nlm.nih.gov/30245513/)).

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session. Citation metadata from PubMed.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | KAT6A, a chromatin modifier from the 8p11-p12 amplicon is a candidate oncogene in luminal breast cancer. *Neoplasia (New York, N.Y.)* | 2014 | [PMID:25220592](https://pubmed.ncbi.nlm.nih.gov/25220592/) · [doi](https://doi.org/10.1016/j.neo.2014.07.007) |
| 2 | Identification of MYST3 as a novel epigenetic activator of ERα frequently amplified in breast cancer. *Oncogene* | 2017 | [PMID:27893709](https://pubmed.ncbi.nlm.nih.gov/27893709/) · [doi](https://doi.org/10.1038/onc.2016.433) |
| 3 | Inhibition of lysine acetyltransferase KAT6 in ER+HER2− metastatic breast cancer: a phase 1 trial. *Nature medicine* | 2024 | [PMID:38824244](https://pubmed.ncbi.nlm.nih.gov/38824244/) · [doi](https://doi.org/10.1038/s41591-024-03060-0) |
| 4 | KAT6A amplifications are associated with shorter progression-free survival and overall survival in patients with endometrial serous carcinoma. *PloS one* | 2020 | [PMID:32877461](https://pubmed.ncbi.nlm.nih.gov/32877461/) · [doi](https://doi.org/10.1371/journal.pone.0238477) |
| 5 | Discovery and Characterization of BAY-184: A New Potent and Selective Acylsulfonamide-Benzofuran In Vivo-Active KAT6AB Inhibitor. *Journal of medicinal chemistry* | 2024 | [PMID:39450890](https://pubmed.ncbi.nlm.nih.gov/39450890/) · [doi](https://doi.org/10.1021/acs.jmedchem.4c01709) |
| 6 | Secondary acute monocytic leukemia with a translocation t(8;16)(p11;p13): case report and review of the literature. *Leukemia & lymphoma* | 2004 | [PMID:15160929](https://pubmed.ncbi.nlm.nih.gov/15160929/) · [doi](https://doi.org/10.1080/10428190310001593058) |
| 7 | Activation of AML1-mediated transcription by MOZ and inhibition by the MOZ-CBP fusion protein. *The EMBO journal* | 2001 | [PMID:11742995](https://pubmed.ncbi.nlm.nih.gov/11742995/) · [doi](https://doi.org/10.1093/emboj/20.24.7184) |
| 8 | MOZ-TIF2 alters cofactor recruitment and histone modification at the RARbeta2 promoter: differential effects of MOZ fusion proteins on CBP- and MOZ-dependent activators. *The Journal of biological chemistry* | 2006 | [PMID:16613851](https://pubmed.ncbi.nlm.nih.gov/16613851/) · [doi](https://doi.org/10.1074/jbc.M602633200) |
| 9 | KAT6A Syndrome: genotype-phenotype correlation in 76 patients with pathogenic KAT6A variants. *Genetics in medicine* | 2019 | [PMID:30245513](https://pubmed.ncbi.nlm.nih.gov/30245513/) · [doi](https://doi.org/10.1038/s41436-018-0259-2) |
| 10 | Whole exome sequencing reveals de novo pathogenic variants in KAT6A as a cause of a neurodevelopmental disorder. *American journal of medical genetics. Part A* | 2016 | [PMID:27133397](https://pubmed.ncbi.nlm.nih.gov/27133397/) · [doi](https://doi.org/10.1002/ajmg.a.37670) |
| 11 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 12 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "KAT6A",
  "hgnc_id": "",
  "aliases": [
    "MOZ",
    "MYST3",
    "ZNF220",
    "RUNXBP2"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "established",
  "summary": "KAT6A is an established oncogene in adult solid tumours, not only in leukaemia: it sits in the 8p11-p12 amplicon found in 12-15% of breast cancers, was identified by RNAi screening as a driving oncogene in luminal breast cancer, transcriptionally activates ERα, and a phase 1 trial of the selective KAT6A/KAT6B inhibitor PF-07248144 with fulvestrant in ER+/HER2− metastatic breast cancer reported a 30.2% objective response rate. The adult solid listing holds; the weak flags are reportSomaticHotspot and reportMissense, whose only published KAT6A hotspot is a germline de novo one causing a neurodevelopmental syndrome.",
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
        "luminal / ER-positive breast carcinoma",
        "endometrial serous carcinoma"
      ],
      "note": "Amplified within the 8p11-p12 amplicon in 12-15% of breast cancers and identified as the driving oncogene there by RNAi screening, with knockdown sparing non-transformed MCF10A and MYST3-low cells; mechanistically it binds and activates the ERα promoter, shRNA attenuates xenograft growth, and a selective catalytic KAT6A/KAT6B inhibitor produced durable responses in a phase 1 trial in ER+/HER2− metastatic breast cancer. Amplification is independently associated with shorter PFS and OS in endometrial serous carcinoma."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "t(8;16) acute myeloid leukaemia (FAB M4/M5)",
        "therapy-related AML"
      ],
      "note": "Recorded for completeness: no panel in this repository lists KAT6A as a haematological gene. The t(8;16)(p11;p13) MOZ-CBP fusion defines an AML entity with M4/M5 morphology, erythrophagocytosis and poor prognosis, and the fusion protein blocks myeloid differentiation by antagonising AML1-mediated transcription."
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
      "note": "No paediatric solid tumour cohort reporting KAT6A as a driver was found and it is not among the findings reported for the childhood cancer landscape. The ONCO class is almost certainly right — nothing suggests tumour suppressor behaviour anywhere — but it is inherited from adult and leukaemic work rather than demonstrated in paediatric solid disease."
    }
  ],
  "events": [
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
      "confidence": "high",
      "supporting": [
        "PMID:25220592",
        "PMID:27893709",
        "PMID:32877461",
        "PMID:39450890"
      ],
      "refuting": [],
      "note": "The best-supported flag on this gene: KAT6A lies in the 8p11-p12 amplicon present in 12-15% of breast cancers, is amplified in 11% of breast tumours, and was picked out of the amplicon by RNAi screening as the driving oncogene. Knockdown caused profound loss of clonogenic capacity in amplicon-carrying cells while leaving non-transformed MCF10A unaffected, depletion inhibited proliferation only in MYST3-high ER+ cells and shRNA attenuated xenograft growth, and amplification carries hazard ratios of 2.82 for PFS and 3.87 for OS in endometrial serous carcinoma. Those knockdown specificity controls are what distinguish KAT6A from a passenger in a multi-gene amplicon."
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
        "PMID:27893709",
        "PMID:25220592",
        "PMID:32877461"
      ],
      "refuting": [],
      "note": "Unusually well founded for an expression flag: overexpression occurs in 15% of breast tumours and correlates with worse outcome in ER+ disease, but the claim does not rest on that correlation. KAT6A binds the proximal promoter of the ERα gene and activates its transcription, an effect abolished by HAT-domain-inactivating mutations, so the raised expression is the mechanistic consequence of a defined amplicon, with copy number and mRNA tightly correlated in endometrial serous carcinoma. Only Hartwig_AS 3.0.0 sets this flag."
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
      "confidence": "high",
      "supporting": [
        "PMID:15160929",
        "PMID:11742995",
        "PMID:16613851"
      ],
      "refuting": [],
      "note": "Well supported as a biological claim and on the wrong panel: KAT6A structural disruption means the t(8;16)(p11;p13) MOZ-CBP fusion of acute monocytic leukaemia, which blocks differentiation by antagonising the AML1 complex. The ITCC paediatric panel is the only panel in this repository that sets the flag, while the IntOGen haematological panel, where it belongs, does not list the gene at all. No report of recurrent KAT6A structural disruption in a paediatric solid tumour was found."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting a recurrent somatic KAT6A hotspot residue in cancer was found; a title search across KAT6A, MYST3 and MOZ with mutation, hotspot or missense returns 22 papers dominated by germline neurodevelopmental reports. Only TSO500_AS 2.3.0 and the ITCC paediatric panel set this flag."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No somatic cancer evidence found. There is a published KAT6A missense hotspot, but it is a germline de novo one: genotype-phenotype analysis of 76 patients with pathogenic KAT6A variants identified a likely hotspot location for de novo missense variants in KAT6A syndrome, a developmental disorder with intellectual disability, speech delay and microcephaly. Setting reportMissense on a paediatric panel for a gene whose only described hotspot is a severe germline neurodevelopmental one is a specific incidental-finding hazard, not neutral over-inclusion."
    }
  ],
  "panel_claims": {
    "gene": "KAT6A",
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "amplification",
          "expression",
          "hotspot",
          "missense"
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
      "id": "PMID:25220592",
      "type": "publication",
      "title": "KAT6A, a chromatin modifier from the 8p11-p12 amplicon is a candidate oncogene in luminal breast cancer.",
      "journal": "Neoplasia (New York, N.Y.)",
      "year": 2014,
      "pmid": "25220592",
      "doi": "10.1016/j.neo.2014.07.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25220592/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27893709",
      "type": "publication",
      "title": "Identification of MYST3 as a novel epigenetic activator of ERα frequently amplified in breast cancer.",
      "journal": "Oncogene",
      "year": 2017,
      "pmid": "27893709",
      "doi": "10.1038/onc.2016.433",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27893709/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:38824244",
      "type": "publication",
      "title": "Inhibition of lysine acetyltransferase KAT6 in ER^+^HER2^-^ metastatic breast cancer: a phase 1 trial.",
      "journal": "Nature medicine",
      "year": 2024,
      "pmid": "38824244",
      "doi": "10.1038/s41591-024-03060-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38824244/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:32877461",
      "type": "publication",
      "title": "KAT6A amplifications are associated with shorter progression-free survival and overall survival in patients with endometrial serous carcinoma.",
      "journal": "PloS one",
      "year": 2020,
      "pmid": "32877461",
      "doi": "10.1371/journal.pone.0238477",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32877461/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:39450890",
      "type": "publication",
      "title": "Discovery and Characterization of BAY-184: A New Potent and Selective Acylsulfonamide-Benzofuran In Vivo-Active KAT6AB Inhibitor.",
      "journal": "Journal of medicinal chemistry",
      "year": 2024,
      "pmid": "39450890",
      "doi": "10.1021/acs.jmedchem.4c01709",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39450890/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15160929",
      "type": "publication",
      "title": "Secondary acute monocytic leukemia with a translocation t(8;16)(p11;p13): case report and review of the literature.",
      "journal": "Leukemia & lymphoma",
      "year": 2004,
      "pmid": "15160929",
      "doi": "10.1080/10428190310001593058",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15160929/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:11742995",
      "type": "publication",
      "title": "Activation of AML1-mediated transcription by MOZ and inhibition by the MOZ-CBP fusion protein.",
      "journal": "The EMBO journal",
      "year": 2001,
      "pmid": "11742995",
      "doi": "10.1093/emboj/20.24.7184",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11742995/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16613851",
      "type": "publication",
      "title": "MOZ-TIF2 alters cofactor recruitment and histone modification at the RARbeta2 promoter: differential effects of MOZ fusion proteins on CBP- and MOZ-dependent activators.",
      "journal": "The Journal of biological chemistry",
      "year": 2006,
      "pmid": "16613851",
      "doi": "10.1074/jbc.M602633200",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16613851/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30245513",
      "type": "publication",
      "title": "KAT6A Syndrome: genotype-phenotype correlation in 76 patients with pathogenic KAT6A variants.",
      "journal": "Genetics in medicine : official journal of the American College of Medical Genetics",
      "year": 2019,
      "pmid": "30245513",
      "doi": "10.1038/s41436-018-0259-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30245513/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27133397",
      "type": "publication",
      "title": "Whole exome sequencing reveals de novo pathogenic variants in KAT6A as a cause of a neurodevelopmental disorder.",
      "journal": "American journal of medical genetics. Part A",
      "year": 2016,
      "pmid": "27133397",
      "doi": "10.1002/ajmg.a.37670",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27133397/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
    }
  ]
}
```
