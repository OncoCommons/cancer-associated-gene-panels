# AKT3 — evidence as a cancer driver

AKT3 is the third AKT serine/threonine kinase, and the panels treat it exactly as they treat AKT2 — same class, same flags, same panel versions. The evidence does not justify treating them identically. AKT3's oncogene case rests mainly on melanoma, and mainly on one laboratory: deregulated Akt3 activity in 43–60% of non-familial melanomas, through a combination of copy-number gain and PTEN loss. The one activating point mutation, E17K, was found in two melanomas from a single patient plus two cell lines out of 137 specimens and 65 lines — a real finding, but a thin one, and a parallel search in lung squamous carcinoma reported it as rare. And the most visible structural claim ever made for AKT3, the MAGI3–AKT3 fusion in triple-negative breast cancer, was published in *Nature* in 2012 and amended in *Nature* in 2015. AKT3 belongs on an adult solid panel; it belongs there with less confidence than AKT2, and the paediatric call is unsupported.

**Verdict:** `likely` · **Reviewed:** 2026-12-02 · **Panels listing it:** 6

## Panel claims

`gene_context.py` finds AKT3 in two cancer type groups, with the same six panels and the same flag pattern as AKT2.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0, TSO500_AS 2.3.0 | ONCO | missense, amplification, expression, splice_junction, hotspot |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, disruption, amplification |

AKT3 is absent from Hartwig_AS 5.34. As with AKT2, `reportSomaticHotspot` comes only from TSO500_AS 2.3.0, `reportHighExpression` and `reportNovelSpliceJunction` only from Hartwig_AS 3.0.0, and `reportDisruption` only from the paediatric panel. That the two genes carry byte-identical claims is itself worth noting: the panels are treating AKT2 and AKT3 as interchangeable, and the literature does not.

## Gene class by cancer type

### Adult solid tumours — ONCO (moderate confidence)

The core result is melanoma. Selective activation of Akt3 promotes cell survival and tumour development in 43–60% of non-familial melanomas; siRNA against AKT3, but not AKT1 or AKT2, lowered phosphorylated Akt in melanoma cells; active Akt3 increased progressively through tumour progression to a maximum in advanced metastatic melanoma; and deregulation occurred through a combination of overexpression accompanying copy-number increases of the gene and decreased PTEN protein function [PMID:15466193](https://pubmed.ncbi.nlm.nih.gov/15466193/). Mechanistically, Akt3 and mutant V600E B-Raf cooperate: Akt3 phosphorylates V600E B-Raf at Ser364 and Ser428, lowering MAPK output to a level that promotes rather than inhibits proliferation, and expression of both in melanocytes promoted a transformed phenotype [PMID:18451171](https://pubmed.ncbi.nlm.nih.gov/18451171/). An AKT3 E17K mutation was identified in two melanomas from one patient and in two melanoma cell lines, screened against 137 human melanoma specimens and 65 cell lines, and the mutation activated AKT when expressed in human melanoma cells — the first report of an AKT3 mutation in any human cancer lineage [PMID:18813315](https://pubmed.ncbi.nlm.nih.gov/18813315/). OncoKB carries AKT3 as ONCOGENE with no therapeutic level ([OncoKB, read 2026-12-02](https://www.oncokb.org/gene/AKT3)).

Moderate rather than high because of replication. The 43–60% figure, the PTEN–AKT3 model and the B-Raf cooperation all come from the same group, and the E17K finding is a single report at very low prevalence. That is the textbook definition of the `likely` verdict: good evidence, one cohort dominating.

### Haematological — not reviewed

No panel in this repository lists AKT3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that AKT3 has no haematological role.

### Paediatric — ONCO (low confidence)

No paediatric tumour study of AKT3 was found, and the generic caution applies: only 45% of the 142 driver genes identified across 1,699 paediatric leukaemias and solid tumours match those found in adult pan-cancer studies [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/). There *is* a substantial paediatric AKT3 literature, but it is developmental, not oncological. De novo germline and postzygotic activating AKT3 mutations cause megalencephaly syndromes — megalencephaly-capillary malformation and megalencephaly-polymicrogyria-polydactyly-hydrocephalus — identified by exome sequencing alongside PIK3R2 and PIK3CA mutations in the same pathway [PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/), confirmed in further patients [PMID:23745724](https://pubmed.ncbi.nlm.nih.gov/23745724/), and extended to a functionally validated novel germline missense variant (p.V183D) in a child with megalencephaly, polymicrogyria, refractory epilepsy and hypoglycaemia [PMID:25523067](https://pubmed.ncbi.nlm.nih.gov/25523067/). This is strong proof that AKT3 activation drives growth in children — brain overgrowth. It is not evidence that AKT3 is a driver in paediatric tumours, and should not be read as such.

## Events

### amplification — supporting (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- Deregulated Akt3 activity promotes development of malignant melanoma *Cancer Research* 2004 — [PMID:15466193](https://pubmed.ncbi.nlm.nih.gov/15466193/)

**Refuting**

- None found.

Copy-number increase of AKT3 with accompanying overexpression is one of the two mechanisms by which Akt3 is deregulated in melanoma, the other being PTEN loss. Moderate rather than high because this rests on a single group's series: no independent cohort reporting recurrent AKT3 amplification was found, and no pan-cancer copy-number analysis specifically supporting the AKT3 locus was located in this review. Note also that AKT3 sits at 1q43–q44, a region subject to broad chromosome-arm gain, so a copy-number call there needs a focality check before it is read as a driver amplification.

### expression — supporting (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Deregulated Akt3 activity promotes development of malignant melanoma *Cancer Research* 2004 — [PMID:15466193](https://pubmed.ncbi.nlm.nih.gov/15466193/)
- Akt3 and mutant V600E B-Raf cooperate to promote early melanoma development *Cancer Research* 2008 — [PMID:18451171](https://pubmed.ncbi.nlm.nih.gov/18451171/)

**Refuting**

- None found.

Of the two AKT paralogues on these panels, AKT3 has the better high-expression case: AKT3 is the predominant active Akt isoform in melanoma, its activity rises with stage, and targeted reduction of Akt3 increased apoptosis and inhibited melanoma tumour development. CIViC carries both `Overexpression` and `UPREGULATION` as curated AKT3 variants ([CIViC, read 2026-12-02](https://civicdb.org/features/7936)). The caveat is that most of this measures Akt3 *activity* rather than transcript abundance.

### splice_junction — supporting (moderate)

Flags: `reportNovelSpliceJunction` · Groups: adult_solid

**Supporting**

- A Novel Functional Splice Variant of AKT3 Defined by Analysis of Alternative Splice Expression in HPV-Positive Oropharyngeal Cancers *Cancer Research* 2017 — [PMID:28733453](https://pubmed.ncbi.nlm.nih.gov/28733453/)

**Refuting**

- None found.

This is the one flag where AKT3 is better supported than AKT2, and it is a genuinely specific hit for what the flag measures. RNA sequencing of 46 HPV-positive oropharyngeal squamous cell carcinomas against 25 normal tissues, with outlier statistics on splice-junction expression, identified 109 splicing events confirmed in a TCGA validation set; AKT3 was among the genes where an alternative transcriptional start site correlated negatively with promoter methylation, and silencing the novel AKT3 variant — but not wild-type AKT3 — significantly inhibited growth of multiple head and neck cell lines. A novel AKT3 splice junction in an HPV-positive oropharyngeal tumour has a published, functional interpretation.

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- A novel AKT3 mutation in melanoma tumours and cell lines *British Journal of Cancer* 2008 — [PMID:18813315](https://pubmed.ncbi.nlm.nih.gov/18813315/)
- De novo germline and postzygotic mutations in AKT3, PIK3R2 and PIK3CA cause a spectrum of related megalencephaly syndromes *Nature Genetics* 2012 — [PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/)

**Refuting**

- Rarity of AKT1 and AKT3 E17K mutations in squamous cell carcinoma of lung *Cell Cycle* 2010 — [PMID:20980808](https://pubmed.ncbi.nlm.nih.gov/20980808/)

Mixed because the activating AKT3 missense variants are proven to activate but are rare in tumours and common in a non-neoplastic developmental disorder. E17K activates AKT when expressed in melanoma cells, and the megalencephaly work establishes that AKT3 missense variants in this pathway are strongly activating in vivo. But the melanoma prevalence is 2 tumours from 1 patient in 137 specimens, and an independent group reported AKT1 and AKT3 E17K as rare in lung squamous cell carcinoma. A somatic AKT3 missense call deserves reporting; it does not deserve to be read as a likely driver without the variant being one of the few characterised ones.

### hotspot — mixed (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- A novel AKT3 mutation in melanoma tumours and cell lines *British Journal of Cancer* 2008 — [PMID:18813315](https://pubmed.ncbi.nlm.nih.gov/18813315/)

**Refuting**

- Rarity of AKT1 and AKT3 E17K mutations in squamous cell carcinoma of lung *Cell Cycle* 2010 — [PMID:20980808](https://pubmed.ncbi.nlm.nih.gov/20980808/)

AKT3 has a better hotspot case than AKT2 — E17K has at least been seen in human tumours, which is more than can be said for AKT2 E17K — but it is still a single report describing two tumours from one patient and two cell lines, and the one independent group that went looking in a different tumour type published the result as a rarity. Treat a reported AKT3 E17K as interesting and a reported AKT3 variant at any other position as uncharacterised.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

No paediatric study of structural disruption of AKT3 was found. The nearest adult analogue is instructive and cautionary rather than supportive: a recurrent MAGI3–AKT3 fusion enriched in triple-negative breast cancer, said to cause constitutive AKT activation abolished by an ATP-competitive AKT inhibitor, was reported in *Nature* in 2012 [PMID:22722202](https://pubmed.ncbi.nlm.nih.gov/22722202/) and amended in *Nature* in 2015 under the title "MAGI3-AKT3 fusion in breast cancer amended" [PMID:25877206](https://pubmed.ncbi.nlm.nih.gov/25877206/). Any AKT3 rearrangement reported by these panels should be interpreted against that history.

## Evidence against

Searched deliberately: PubMed for AKT3 with `passenger`, `artefact`, `artifact`, `reappraisal` and `revisited` in the title (no hits); AKT3 with `amplification`, `melanoma`, `glioma` and `E17K` in the title; AKT3 with `pediatric`, `paediatric`, `megalencephaly`, `fusion` and `copy number` in the title; and AKT3 with `splicing`, `splice` and `isoform` in the title.

Three genuine negatives came out of it. First, the AKT3 E17K rarity report in lung squamous carcinoma [PMID:20980808](https://pubmed.ncbi.nlm.nih.gov/20980808/), which is the only independent test of the melanoma hotspot finding in another tumour type and came back negative. Second, the amendment of the MAGI3–AKT3 breast fusion [PMID:25877206](https://pubmed.ncbi.nlm.nih.gov/25877206/). Third — not a refutation but a reframing — the megalencephaly literature shows that the phenotype of constitutive AKT3 activation in humans, when it is present from conception, is overgrowth and malformation rather than neoplasia [PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/), [PMID:25523067](https://pubmed.ncbi.nlm.nih.gov/25523067/).

AKT3 was also tested against the significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). It is not strongly exposed to it, because the support is functional (isoform-selective siRNA, PTEN interaction, B-Raf cooperation) rather than a mutation-recurrence p-value — but the replication problem is real in a different way: the dominant evidence comes from a single laboratory, which is the reason this file says `likely` rather than `established`.

No publication arguing that AKT3 is not an oncogene was found.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Deregulated Akt3 activity promotes development of malignant melanoma *Cancer Research* | 2004 | [PMID:15466193](https://pubmed.ncbi.nlm.nih.gov/15466193/) · [doi](https://doi.org/10.1158/0008-5472.CAN-04-1399) |
| 2 | Akt3 and mutant V600E B-Raf cooperate to promote early melanoma development *Cancer Research* | 2008 | [PMID:18451171](https://pubmed.ncbi.nlm.nih.gov/18451171/) · [doi](https://doi.org/10.1158/0008-5472.CAN-07-5867) |
| 3 | A novel AKT3 mutation in melanoma tumours and cell lines *British Journal of Cancer* | 2008 | [PMID:18813315](https://pubmed.ncbi.nlm.nih.gov/18813315/) · [doi](https://doi.org/10.1038/sj.bjc.6604637) |
| 4 | Rarity of AKT1 and AKT3 E17K mutations in squamous cell carcinoma of lung *Cell Cycle* | 2010 | [PMID:20980808](https://pubmed.ncbi.nlm.nih.gov/20980808/) · [doi](https://doi.org/10.4161/cc.9.21.13654) |
| 5 | A Novel Functional Splice Variant of AKT3 Defined by Analysis of Alternative Splice Expression in HPV-Positive Oropharyngeal Cancers *Cancer Research* | 2017 | [PMID:28733453](https://pubmed.ncbi.nlm.nih.gov/28733453/) · [doi](https://doi.org/10.1158/0008-5472.CAN-16-3106) |
| 6 | Sequence analysis of mutations and translocations across breast cancer subtypes *Nature* | 2012 | [PMID:22722202](https://pubmed.ncbi.nlm.nih.gov/22722202/) · [doi](https://doi.org/10.1038/nature11154) |
| 7 | MAGI3-AKT3 fusion in breast cancer amended *Nature* | 2015 | [PMID:25877206](https://pubmed.ncbi.nlm.nih.gov/25877206/) · [doi](https://doi.org/10.1038/nature14265) |
| 8 | De novo germline and postzygotic mutations in AKT3, PIK3R2 and PIK3CA cause a spectrum of related megalencephaly syndromes *Nature Genetics* | 2012 | [PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/) · [doi](https://doi.org/10.1038/ng.2331) |
| 9 | AKT3 and PIK3R2 mutations in two patients with megalencephaly-related syndromes: MCAP and MPPH *Clinical Genetics* | 2014 | [PMID:23745724](https://pubmed.ncbi.nlm.nih.gov/23745724/) · [doi](https://doi.org/10.1111/cge.12188) |
| 10 | Germline activating AKT3 mutation associated with megalencephaly, polymicrogyria, epilepsy and hypoglycemia *Molecular Genetics and Metabolism* | 2015 | [PMID:25523067](https://pubmed.ncbi.nlm.nih.gov/25523067/) · [doi](https://doi.org/10.1016/j.ymgme.2014.11.018) |
| 11 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 12 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 13 | OncoKB — AKT3, geneType ONCOGENE, no therapeutic level | — | [oncokb.org](https://www.oncokb.org/gene/AKT3) |
| 14 | CIViC — AKT3, 6 curated variants (D320H, DEPLETION, E17K, L51R, Overexpression, UPREGULATION) | — | [civicdb.org](https://civicdb.org/features/7936) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AKT3",
  "hgnc_id": "HGNC:393",
  "aliases": [
    "PKBG",
    "RAC-gamma",
    "PRKBG"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "likely",
  "summary": "AKT3 is a plausible oncogene in adult solid tumours, but the evidence is thinner than its identical panel treatment with AKT2 implies: the melanoma case (copy gain plus PTEN loss in 43-60% of tumours, E17K in two tumours from one patient) comes largely from one laboratory, and the most cited structural claim, the MAGI3-AKT3 breast fusion, was amended in Nature in 2015. The paediatric ONCO call has no paediatric tumour evidence behind it — activating AKT3 variants in children cause megalencephaly syndromes, not tumours.",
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
        "melanoma",
        "HPV-positive oropharyngeal squamous cell carcinoma"
      ],
      "note": "Akt3 is the predominant active Akt isoform in melanoma, deregulated in 43-60% of non-familial cases through copy-number gain plus PTEN loss, rising with stage, and cooperating with V600E BRAF. Moderate rather than high because the dominant evidence comes from a single laboratory and the E17K finding is one report at very low prevalence."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists AKT3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that AKT3 has no haematological role."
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
      "note": "No paediatric tumour study of AKT3 was found. The substantial paediatric AKT3 literature is developmental: de novo germline and postzygotic activating variants cause megalencephaly-capillary malformation and megalencephaly-polymicrogyria-polydactyly-hydrocephalus. That proves AKT3 activation drives growth in children, but brain overgrowth, not neoplasia."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:15466193"
      ],
      "refuting": [],
      "note": "Copy-number increase with accompanying overexpression is one of the two routes to Akt3 deregulation in melanoma. Moderate because it rests on a single group's series and no independent cohort reporting recurrent AKT3 amplification was found. AKT3 sits at 1q43-q44, so a gain call there needs a focality check before being read as a driver amplification rather than 1q gain."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:15466193",
        "PMID:18451171"
      ],
      "refuting": [],
      "note": "AKT3 has the better high-expression case of the two AKT paralogues on these panels: it is the predominant active Akt isoform in melanoma, its activity rises with stage, and reducing it increased apoptosis and inhibited tumour development. The caveat is that most of this measures Akt3 activity rather than transcript abundance."
    },
    {
      "event": "splice_junction",
      "panel_columns": [
        "reportNovelSpliceJunction"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:28733453"
      ],
      "refuting": [],
      "note": "A specific hit for what the flag measures: outlier analysis of splice-junction expression across 46 HPV-positive oropharyngeal carcinomas, validated in TCGA, found an alternative transcriptional start site in AKT3, and silencing the novel variant - but not wild-type AKT3 - inhibited growth of multiple head and neck cell lines. AKT2 has no equivalent."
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
        "PMID:18813315",
        "PMID:22729224"
      ],
      "refuting": [
        "PMID:20980808"
      ],
      "note": "The characterised AKT3 missense variants are proven activating, but they are rare in tumours and comparatively common in a non-neoplastic developmental disorder. Melanoma prevalence was two tumours from one patient among 137 specimens, and an independent group reported AKT3 E17K as rare in lung squamous carcinoma."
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
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:18813315"
      ],
      "refuting": [
        "PMID:20980808"
      ],
      "note": "Better than the AKT2 hotspot case - AKT3 E17K has at least been observed in human tumours - but still a single report of two tumours from one patient plus two cell lines, and the one independent search in another tumour type published the result as a rarity."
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
      "note": "No paediatric study of structural disruption of AKT3 was found. The nearest adult analogue is cautionary: the recurrent MAGI3-AKT3 fusion reported in triple-negative breast cancer in Nature in 2012 was amended in Nature in 2015."
    }
  ],
  "panel_claims": {
    "gene": "AKT3",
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
          },
          {
            "event": "splice_junction",
            "label": "Novel splice junction",
            "columns": {
              "reportNovelSpliceJunction": "TRUE"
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
          "missense",
          "amplification",
          "expression",
          "splice_junction",
          "hotspot"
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
      "id": "PMID:15466193",
      "type": "publication",
      "title": "Deregulated Akt3 activity promotes development of malignant melanoma.",
      "journal": "Cancer research",
      "year": 2004,
      "pmid": "15466193",
      "doi": "10.1158/0008-5472.CAN-04-1399",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15466193/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18451171",
      "type": "publication",
      "title": "Akt3 and mutant V600E B-Raf cooperate to promote early melanoma development.",
      "journal": "Cancer research",
      "year": 2008,
      "pmid": "18451171",
      "doi": "10.1158/0008-5472.CAN-07-5867",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18451171/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18813315",
      "type": "publication",
      "title": "A novel AKT3 mutation in melanoma tumours and cell lines.",
      "journal": "British journal of cancer",
      "year": 2008,
      "pmid": "18813315",
      "doi": "10.1038/sj.bjc.6604637",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18813315/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20980808",
      "type": "publication",
      "title": "Rarity of AKT1 and AKT3 E17K mutations in squamous cell carcinoma of lung.",
      "journal": "Cell cycle (Georgetown, Tex.)",
      "year": 2010,
      "pmid": "20980808",
      "doi": "10.4161/cc.9.21.13654",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20980808/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28733453",
      "type": "publication",
      "title": "A Novel Functional Splice Variant of AKT3 Defined by Analysis of Alternative Splice Expression in HPV-Positive Oropharyngeal Cancers.",
      "journal": "Cancer research",
      "year": 2017,
      "pmid": "28733453",
      "doi": "10.1158/0008-5472.CAN-16-3106",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28733453/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:22722202",
      "type": "publication",
      "title": "Sequence analysis of mutations and translocations across breast cancer subtypes.",
      "journal": "Nature",
      "year": 2012,
      "pmid": "22722202",
      "doi": "10.1038/nature11154",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22722202/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25877206",
      "type": "publication",
      "title": "MAGI3-AKT3 fusion in breast cancer amended.",
      "journal": "Nature",
      "year": 2015,
      "pmid": "25877206",
      "doi": "10.1038/nature14265",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25877206/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:22729224",
      "type": "publication",
      "title": "De novo germline and postzygotic mutations in AKT3, PIK3R2 and PIK3CA cause a spectrum of related megalencephaly syndromes.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "22729224",
      "doi": "10.1038/ng.2331",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22729224/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23745724",
      "type": "publication",
      "title": "AKT3 and PIK3R2 mutations in two patients with megalencephaly-related syndromes: MCAP and MPPH.",
      "journal": "Clinical genetics",
      "year": 2014,
      "pmid": "23745724",
      "doi": "10.1111/cge.12188",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23745724/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25523067",
      "type": "publication",
      "title": "Germline activating AKT3 mutation associated with megalencephaly, polymicrogyria, epilepsy and hypoglycemia.",
      "journal": "Molecular genetics and metabolism",
      "year": 2015,
      "pmid": "25523067",
      "doi": "10.1016/j.ymgme.2014.11.018",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25523067/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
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
    },
    {
      "id": "DB:oncokb-AKT3",
      "type": "database",
      "title": "OncoKB — AKT3, geneType ONCOGENE, highestSensitiveLevel and highestResistanceLevel both empty (read from the curated gene list on 2026-12-02).",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/AKT3",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:civic-AKT3",
      "type": "database",
      "title": "CIViC — AKT3 (entrez 10000), 6 curated variants: D320H, DEPLETION, E17K, L51R, Overexpression, UPREGULATION.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/features/7936",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
