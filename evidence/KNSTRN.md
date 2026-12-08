# KNSTRN — evidence as a cancer driver

KNSTRN encodes the kinetochore-localised astrin/SPAG5-binding protein, a mitotic spindle component. It carries a genuine, functionally validated, recurrent somatic hotspot — but in one place only: ultraviolet-exposed keratinocyte skin. The Stanford group found p.Ser24Phe at a UV signature hotspot in 19% of cutaneous squamous cell carcinomas, showed it disrupts chromatid cohesion, correlates with aneuploidy, and enhances tumorigenesis in vivo. Four Hartwig adult solid panels and the ITCC paediatric panel flag KNSTRN hotspot and missense pan-solid. A targeted screen of other solid tumours and leukaemias for that same mutation found none, and the authors titled the paper accordingly. The flags overreach the setting the evidence covers. Separately, `reportHighExpression` on Hartwig_AS 3.0.0 rests on a different and much weaker literature — a stack of TCGA-mining prognostic papers — which is real but is not the hotspot evidence and should not inherit its confidence.

**Verdict:** `likely` · **Reviewed:** 2026-12-03 · **Panels listing it:** 5

## Panel claims

`gene_context.py` finds KNSTRN in two groups, both calling it ONCO, with the paediatric panel adding disruption and deletion.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | hotspot, missense, amplification, expression (3.0.0 only) |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, disruption, amplification, deletion |

KNSTRN is absent from Hartwig_AS 5.34 and from TSO500_AS 2.3.0 — it was dropped between 3.0.0 and 5.34. Nothing in the literature reviewed here argues it should come back pan-solid in that form.

## Gene class by cancer type

### Adult solid tumours — ONCO (moderate confidence), but the entity matters

The class is right and the scope is not. In 19% of cutaneous SCCs, recurrent mutations concentrate at an ultraviolet signature hotspot in KNSTRN; p.Ser24Phe disrupts chromatid cohesion in normal cells, occurs in SCC precursors, correlates with increased aneuploidy in primary tumours, and enhances tumorigenesis in vivo ([PMID:25194279](https://pubmed.ncbi.nlm.nih.gov/25194279/)). That is a complete driver argument — recurrence, mechanism, precursor lesions, and an in vivo effect.

The same mutation class extends across UV-exposed keratinocyte lesions and not beyond them. KNSTRN mutations were found in basal cell carcinoma ([PMID:26348826](https://pubmed.ncbi.nlm.nih.gov/26348826/)). A separate German/Brazilian series found p.Ala40Glu in 30.0% (9/30) of invasive SCCs, 18.3% (20/109) of actinic keratoses, 16.1% of actinically damaged skin and 6.9% of healthy skin, rising with basal proliferative growth pattern ([PMID:30972880](https://pubmed.ncbi.nlm.nih.gov/30972880/)). Note what that last study also shows: the mutation is present in 2 of 29 samples of *histologically normal* skin, which is the normal-skin clonal-mutation problem and a reason to be careful reporting it as a tumour driver outside a cSCC context.

Outside UV-driven keratinocyte cancer the hotspot claim does not hold — see the Events section.

### Haematological — not reviewed

No panel in this repository lists KNSTRN in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that KNSTRN has no haematological role.

### Paediatric — ONCO (low confidence), carried over, not tested

No paediatric cohort reporting KNSTRN as a driver was found. Cutaneous SCC and actinic keratosis are diseases of cumulative UV exposure in older adults; the mechanism that generates this hotspot does not operate in paediatric tumours. KNSTRN does not appear among the findings reported for the childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). The ONCO class is plausible by inheritance from the adult work; none of the five flags has paediatric evidence behind it.

## Events

### hotspot — mixed (high)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- Recurrent mutations at a UV signature hotspot in 19% of cutaneous SCCs, most notably p.Ser24Phe; disrupts chromatid cohesion, present in SCC precursors, correlates with aneuploidy, enhances tumorigenesis in vivo — [PMID:25194279](https://pubmed.ncbi.nlm.nih.gov/25194279/)
- p.Ala40Glu in 30.0% of invasive SCCs and 18.3% of actinic keratoses, frequency rising with basal proliferative pattern — [PMID:30972880](https://pubmed.ncbi.nlm.nih.gov/30972880/)
- KNSTRN mutations also found in basal cell carcinoma — [PMID:26348826](https://pubmed.ncbi.nlm.nih.gov/26348826/)

**Refuting**

- A screen for the cutaneous-SCC-specific KNSTRN mutation in other solid tumours and leukaemias found it absent — [PMID:26433880](https://pubmed.ncbi.nlm.nih.gov/26433880/)

`mixed` is the whole finding for this gene. The hotspot is real and well characterised; the refuting paper is about scope, not about whether the hotspot exists. A panel flag that fires on a KNSTRN hotspot in a colorectal or lung tumour is making a claim that was specifically looked for and not found.

### missense — mixed (high)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- The driver events are missense substitutions (p.Ser24Phe, p.Ala40Glu) in cSCC and its precursors — [PMID:25194279](https://pubmed.ncbi.nlm.nih.gov/25194279/), [PMID:30972880](https://pubmed.ncbi.nlm.nih.gov/30972880/)

**Refuting**

- Absent in other solid tumours and leukaemias — [PMID:26433880](https://pubmed.ncbi.nlm.nih.gov/26433880/)

`reportMissense` is broader than `reportSomaticHotspot` and so overreaches further: the evidence is for two specific residues in one tissue, not for missense variants in KNSTRN generally. Note also that one of those residues was detected in 2/29 normal skin samples, so a KNSTRN missense call outside a cSCC context is as likely to be clonal field mutation as a driver.

### amplification — supporting (low)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- Copy-number analysis of pleomorphic dermal sarcoma found KNSTRN amplification among the alterations in 6 of 27 cases (and none in atypical fibroxanthoma), with the authors arguing CNVs are a progression rather than an initiating event — [PMID:29312620](https://pubmed.ncbi.nlm.nih.gov/29312620/)
- Cross-species comparison of recurrent copy number alterations in human, canine and equine mucosal melanoma names KNSTRN among the candidate drivers — [PMID:30664638](https://pubmed.ncbi.nlm.nih.gov/30664638/)

**Refuting**

- None found.

Two reports, both candidate-level, both in cutaneous or mucosal melanocytic/dermal tumours — the same UV-and-skin neighbourhood as the hotspot. `low` confidence because neither study tested KNSTRN amplification functionally, and the mucosal melanoma call is explicitly a candidate from a recurrence screen, the situation Lawrence 2013 warns about ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### expression — supporting (low)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- KNSTRN promotes bladder cancer tumorigenesis and gemcitabine resistance by activating AKT phosphorylation; effects reversed by the AKT inhibitor MK2206 — [PMID:33452459](https://pubmed.ncbi.nlm.nih.gov/33452459/)
- KNSTRN knockdown inhibits autophagy flux and bladder cancer progression in vitro and in vivo — [PMID:41704764](https://pubmed.ncbi.nlm.nih.gov/41704764/)
- Overexpression in breast cancer; knockdown inhibits proliferation, overexpression raises CDK4/CDK6/cyclin D3 and accelerates G1/S — [PMID:38198023](https://pubmed.ncbi.nlm.nih.gov/38198023/)
- Overexpressed in TNBC relative to other subtypes and normal tissue; siRNA knockdown inhibits proliferation and migration in MDA-MB-231 and BT549 — [PMID:41209020](https://pubmed.ncbi.nlm.nih.gov/41209020/)
- High expression an independent prognostic factor in lung adenocarcinoma — [PMID:33976733](https://pubmed.ncbi.nlm.nih.gov/33976733/); and mediating gemcitabine resistance via glycolysis and MLH1/MSH2 suppression — [PMID:42411952](https://pubmed.ncbi.nlm.nih.gov/42411952/)
- High expression associated with poor prognosis in hepatocellular carcinoma — [PMID:38239867](https://pubmed.ncbi.nlm.nih.gov/38239867/); and upregulated with worse prognosis across most cancers pan-cancer — [PMID:36845017](https://pubmed.ncbi.nlm.nih.gov/36845017/)

**Refuting**

- None found.

This is a large and consistent body of work and it is still only `low` confidence, for a reason worth stating. Almost all of it is the same genre: mine TCGA for a proliferation-associated transcript, find it higher in tumour than normal and correlated with worse survival, add a knockdown experiment. KNSTRN is a mitotic spindle gene, so its transcript level tracks proliferative index in essentially any tumour type; "high in tumour, bad prognosis" is close to the expected result for any cell-cycle gene and carries little evidence that KNSTRN is the driver rather than a readout. The in vitro knockdown work in bladder and breast is the strongest part and does give KNSTRN a causal role in those lines. The important point for the panels: this is a *different and weaker* evidence base than the cSCC hotspot, and the two should not be reported with the same weight.

### disruption — untested (moderate)

Flags: `reportDisruption` · Groups: paediatric

**Supporting / Refuting**

- None found either way in cancer.

No cancer cohort reporting recurrent structural disruption of KNSTRN was found. What does exist is a germline observation pointing the other way: a homozygous frameshift in KNSTRN (SKAP) ablating protein expression, together with a homozygous PIK3CD stop codon, causes Roifman-Chitayat syndrome — combined immunodeficiency with developmental defects, not cancer ([PMID:29180244](https://pubmed.ncbi.nlm.nih.gov/29180244/)). Complete loss of KNSTRN produces a developmental and immune phenotype in humans, which is hard to reconcile with a disruption flag on an oncogene.

### deletion — untested (moderate)

Flags: `reportDeletion` · Groups: paediatric

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent KNSTRN deletion in cancer was found. As with disruption, the only human loss-of-function data are the Roifman-Chitayat patients ([PMID:29180244](https://pubmed.ncbi.nlm.nih.gov/29180244/)), and a deletion flag sits awkwardly under `likelihoodType=ONCO` alongside an `amplification` flag on the same panel.

## Evidence against

Searched deliberately. `KNSTRN[Title]` returns only 14 papers in total, so the literature was reviewed exhaustively rather than sampled. The refuting result is a direct one: a letter titled for its own negative finding, reporting the absence of the cutaneous-SCC-specific KNSTRN mutation in other solid tumours and leukaemias ([PMID:26433880](https://pubmed.ncbi.nlm.nih.gov/26433880/)). `KNSTRN AND (amplification OR copy number OR deletion)` returns three papers in total, two of which are cited above and one of which is the immunodeficiency report. No paper arguing KNSTRN is a passenger in cSCC was found, and the cSCC claim does not depend on single-cohort recurrence alone, so the Lawrence 2013 artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not bite there — it is relevant instead to the mucosal melanoma copy-number candidate call ([PMID:30664638](https://pubmed.ncbi.nlm.nih.gov/30664638/)).

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session. Citation metadata from PubMed.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Recurrent point mutations in the kinetochore gene KNSTRN in cutaneous squamous cell carcinoma. *Nature genetics* | 2014 | [PMID:25194279](https://pubmed.ncbi.nlm.nih.gov/25194279/) · [doi](https://doi.org/10.1038/ng.3091) |
| 2 | Absence of KNSTRN Mutation, a Cutaneous Squamous Carcinoma-Specific Mutation, in Other Solid Tumors and Leukemias. *Pathology oncology research : POR* | 2016 | [PMID:26433880](https://pubmed.ncbi.nlm.nih.gov/26433880/) · [doi](https://doi.org/10.1007/s12253-015-9993-9) |
| 3 | Mutations in the Kinetochore Gene KNSTRN in Basal Cell Carcinoma. *The Journal of investigative dermatology* | 2015 | [PMID:26348826](https://pubmed.ncbi.nlm.nih.gov/26348826/) · [doi](https://doi.org/10.1038/jid.2015.339) |
| 4 | Somatic mutations in kinetochore gene KNSTRN are associated with basal proliferating actinic keratoses and cutaneous squamous cell carcinoma. *Journal of the European Academy of Dermatology and Venereology : JEADV* | 2019 | [PMID:30972880](https://pubmed.ncbi.nlm.nih.gov/30972880/) · [doi](https://doi.org/10.1111/jdv.15615) |
| 5 | Copy number variations in atypical fibroxanthomas and pleomorphic dermal sarcomas. *Oncotarget* | 2017 | [PMID:29312620](https://pubmed.ncbi.nlm.nih.gov/29312620/) · [doi](https://doi.org/10.18632/oncotarget.22691) |
| 6 | Cross-species genomic landscape comparison of human mucosal melanoma with canine oral and equine melanoma. *Nature communications* | 2019 | [PMID:30664638](https://pubmed.ncbi.nlm.nih.gov/30664638/) · [doi](https://doi.org/10.1038/s41467-018-08081-1) |
| 7 | KNSTRN promotes tumorigenesis and gemcitabine resistance by activating AKT in bladder cancer. *Oncogene* | 2021 | [PMID:33452459](https://pubmed.ncbi.nlm.nih.gov/33452459/) · [doi](https://doi.org/10.1038/s41388-020-01634-z) |
| 8 | KNSTRN knockdown impairs autophagy flux to inhibit bladder cancer progression. *iScience* | 2026 | [PMID:41704764](https://pubmed.ncbi.nlm.nih.gov/41704764/) · [doi](https://doi.org/10.1016/j.isci.2026.114734) |
| 9 | KNSTRN Is a Prognostic Biomarker That Is Correlated with Immune Infiltration in Breast Cancer and Promotes Cell Cycle and Proliferation. *Biochemical genetics* | 2024 | [PMID:38198023](https://pubmed.ncbi.nlm.nih.gov/38198023/) · [doi](https://doi.org/10.1007/s10528-023-10615-2) |
| 10 | Elevated KNSTRN as a potential indicator for triple-negative breast cancer progression and immune infiltration. *Frontiers in immunology* | 2025 | [PMID:41209020](https://pubmed.ncbi.nlm.nih.gov/41209020/) · [doi](https://doi.org/10.3389/fimmu.2025.1572359) |
| 11 | Increased Expression of KNSTRN in Lung Adenocarcinoma Predicts Poor Prognosis: A Bioinformatics Analysis Based on TCGA Data. *Journal of Cancer* | 2021 | [PMID:33976733](https://pubmed.ncbi.nlm.nih.gov/33976733/) · [doi](https://doi.org/10.7150/jca.51591) |
| 12 | The ATF2-KNSTRN Axis Harnesses Lactate to Modulate MLH1/MSH2 Expression and Gemcitabine Resistance in Lung Adenocarcinoma. *FASEB journal* | 2026 | [PMID:42411952](https://pubmed.ncbi.nlm.nih.gov/42411952/) · [doi](https://doi.org/10.1096/fj.202503240RR) |
| 13 | NamiRNA-mediated high expression of KNSTRN correlates with poor prognosis and immune infiltration in hepatocellular carcinoma. *Contemporary oncology (Poznan, Poland)* | 2023 | [PMID:38239867](https://pubmed.ncbi.nlm.nih.gov/38239867/) · [doi](https://doi.org/10.5114/wo.2023.133507) |
| 14 | KNSTRN, a Poor Prognostic Biomarker, Affects the Tumor Immune Microenvironment and Immunotherapy Outcomes in Pan-Cancer. *Disease markers* | 2023 | [PMID:36845017](https://pubmed.ncbi.nlm.nih.gov/36845017/) · [doi](https://doi.org/10.1155/2023/6729717) |
| 15 | Dual loss of p110δ PI3-kinase and SKAP (KNSTRN) expression leads to combined immunodeficiency and multisystem syndromic features. *The Journal of allergy and clinical immunology* | 2018 | [PMID:29180244](https://pubmed.ncbi.nlm.nih.gov/29180244/) · [doi](https://doi.org/10.1016/j.jaci.2017.10.033) |
| 16 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 17 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "KNSTRN",
  "hgnc_id": "",
  "aliases": [
    "SKAP",
    "C15orf23",
    "TRAF4AF1",
    "KINASTRIN"
  ],
  "generated": "2026-12-03",
  "verdict": "likely",
  "summary": "KNSTRN carries a genuine, functionally validated recurrent UV-signature hotspot (p.Ser24Phe, p.Ala40Glu) in cutaneous squamous cell carcinoma and its precursor lesions, but a screen of other solid tumours and leukaemias specifically reported that mutation absent — so the pan-solid hotspot and missense flags overreach the setting the evidence covers. The separate reportHighExpression claim rests on a much weaker body of TCGA-correlation work for what is, mechanistically, a proliferation gene.",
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
        "cutaneous squamous cell carcinoma",
        "actinic keratosis",
        "basal cell carcinoma",
        "pleomorphic dermal sarcoma"
      ],
      "note": "ONCO is the right class but the evidence is entity-restricted to ultraviolet-exposed keratinocyte lesions: recurrent hotspot substitutions in 19% of cutaneous SCCs that disrupt chromatid cohesion, correlate with aneuploidy and enhance tumorigenesis in vivo. Outside that setting the same mutation was specifically looked for and not found."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists KNSTRN in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that KNSTRN has no haematological role."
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
      "note": "No paediatric cohort reporting KNSTRN as a driver was found, and a UV-signature hotspot generated by cumulative sun exposure is mechanistically a poor fit for paediatric disease. The ONCO class is inherited from the adult cutaneous work rather than tested."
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
      "confidence": "high",
      "supporting": [
        "PMID:25194279",
        "PMID:30972880",
        "PMID:26348826"
      ],
      "refuting": [
        "PMID:26433880"
      ],
      "note": "Strongly supported in cutaneous squamous cell carcinoma, where p.Ser24Phe occurs at a UV signature hotspot in 19% of tumours, disrupts chromatid cohesion, is present in SCC precursors and enhances tumorigenesis in vivo; p.Ala40Glu reaches 30% of invasive SCCs in an independent series, and the mutations extend to basal cell carcinoma. Refuted outside that setting: a dedicated screen of other solid tumours and leukaemias reported the cutaneous-SCC-specific mutation absent. The mixed direction is about scope, not about whether the hotspot is real."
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
      "confidence": "high",
      "supporting": [
        "PMID:25194279",
        "PMID:30972880"
      ],
      "refuting": [
        "PMID:26433880"
      ],
      "note": "The driver events in cutaneous SCC are missense substitutions, so the flag is supported there, but reportMissense is broader than the evidence: what is established concerns two specific residues in one tissue. It overreaches further than the hotspot flag does, and one of those residues was detected in 6.9% of histologically normal skin samples, so a KNSTRN missense call outside a cutaneous context may reflect clonal field mutation rather than a driver."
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
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:29312620",
        "PMID:30664638"
      ],
      "refuting": [],
      "note": "Two candidate-level reports, both in cutaneous or mucosal melanocytic and dermal tumours: KNSTRN amplification in 6 of 27 pleomorphic dermal sarcomas, and KNSTRN named among candidate drivers from recurrent copy number alterations in a cross-species mucosal melanoma comparison. Neither tested the amplification functionally, and the mucosal melanoma call is exactly the kind of single-screen recurrence claim Lawrence 2013 cautions about."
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
        "PMID:33452459",
        "PMID:41704764",
        "PMID:38198023",
        "PMID:41209020",
        "PMID:33976733",
        "PMID:42411952",
        "PMID:38239867",
        "PMID:36845017"
      ],
      "refuting": [],
      "note": "Consistent and numerous but methodologically homogeneous: TCGA mining showing KNSTRN higher in tumour than normal and correlated with worse survival across bladder, lung adenocarcinoma, breast, TNBC, hepatocellular carcinoma and pan-cancer, with knockdown experiments in bladder and breast lines giving the causal part. KNSTRN is a mitotic spindle component, so its transcript tracks proliferative index in any tumour type and 'high in tumour, bad prognosis' is close to the expected null result for a cell-cycle gene. Confidence is low despite the volume, and this evidence base is unrelated to, and much weaker than, the cutaneous SCC hotspot."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cancer cohort reporting recurrent structural disruption of KNSTRN was found. The only human loss-of-function data point the other way: a homozygous KNSTRN frameshift ablating protein expression, alongside a homozygous PIK3CD stop codon, causes Roifman-Chitayat syndrome — combined immunodeficiency with developmental defects, not malignancy."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent KNSTRN deletion in cancer was found. A deletion flag is hard to reconcile with likelihoodType=ONCO on the same panel row that also sets reportAmplification, and the only published human consequence of complete KNSTRN loss is a non-malignant immunodeficiency and developmental syndrome."
    }
  ],
  "panel_claims": {
    "gene": "KNSTRN",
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
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:25194279",
      "type": "publication",
      "title": "Recurrent point mutations in the kinetochore gene KNSTRN in cutaneous squamous cell carcinoma.",
      "journal": "Nature genetics",
      "year": 2014,
      "pmid": "25194279",
      "doi": "10.1038/ng.3091",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25194279/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26433880",
      "type": "publication",
      "title": "Absence of KNSTRN Mutation, a Cutaneous Squamous Carcinoma-Specific Mutation, in Other Solid Tumors and Leukemias.",
      "journal": "Pathology oncology research : POR",
      "year": 2016,
      "pmid": "26433880",
      "doi": "10.1007/s12253-015-9993-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26433880/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26348826",
      "type": "publication",
      "title": "Mutations in the Kinetochore Gene KNSTRN in Basal Cell Carcinoma.",
      "journal": "The Journal of investigative dermatology",
      "year": 2015,
      "pmid": "26348826",
      "doi": "10.1038/jid.2015.339",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26348826/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30972880",
      "type": "publication",
      "title": "Somatic mutations in kinetochore gene KNSTRN are associated with basal proliferating actinic keratoses and cutaneous squamous cell carcinoma.",
      "journal": "Journal of the European Academy of Dermatology and Venereology : JEADV",
      "year": 2019,
      "pmid": "30972880",
      "doi": "10.1111/jdv.15615",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30972880/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29312620",
      "type": "publication",
      "title": "Copy number variations in atypical fibroxanthomas and pleomorphic dermal sarcomas.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "29312620",
      "doi": "10.18632/oncotarget.22691",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29312620/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30664638",
      "type": "publication",
      "title": "Cross-species genomic landscape comparison of human mucosal melanoma with canine oral and equine melanoma.",
      "journal": "Nature communications",
      "year": 2019,
      "pmid": "30664638",
      "doi": "10.1038/s41467-018-08081-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30664638/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33452459",
      "type": "publication",
      "title": "KNSTRN promotes tumorigenesis and gemcitabine resistance by activating AKT in bladder cancer.",
      "journal": "Oncogene",
      "year": 2021,
      "pmid": "33452459",
      "doi": "10.1038/s41388-020-01634-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33452459/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:41704764",
      "type": "publication",
      "title": "KNSTRN knockdown impairs autophagy flux to inhibit bladder cancer progression.",
      "journal": "iScience",
      "year": 2026,
      "pmid": "41704764",
      "doi": "10.1016/j.isci.2026.114734",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41704764/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:38198023",
      "type": "publication",
      "title": "KNSTRN Is a Prognostic Biomarker That Is Correlated with Immune Infiltration in Breast Cancer and Promotes Cell Cycle and Proliferation.",
      "journal": "Biochemical genetics",
      "year": 2024,
      "pmid": "38198023",
      "doi": "10.1007/s10528-023-10615-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38198023/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:41209020",
      "type": "publication",
      "title": "Elevated KNSTRN as a potential indicator for triple-negative breast cancer progression and immune infiltration.",
      "journal": "Frontiers in immunology",
      "year": 2025,
      "pmid": "41209020",
      "doi": "10.3389/fimmu.2025.1572359",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41209020/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33976733",
      "type": "publication",
      "title": "Increased Expression of KNSTRN in Lung Adenocarcinoma Predicts Poor Prognosis: A Bioinformatics Analysis Based on TCGA Data.",
      "journal": "Journal of Cancer",
      "year": 2021,
      "pmid": "33976733",
      "doi": "10.7150/jca.51591",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33976733/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:42411952",
      "type": "publication",
      "title": "The ATF2-KNSTRN Axis Harnesses Lactate to Modulate MLH1/MSH2 Expression and Gemcitabine Resistance in Lung Adenocarcinoma.",
      "journal": "FASEB journal : official publication of the Federation of American Societies for Experimental Biology",
      "year": 2026,
      "pmid": "42411952",
      "doi": "10.1096/fj.202503240RR",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42411952/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:38239867",
      "type": "publication",
      "title": "NamiRNA-mediated high expression of KNSTRN correlates with poor prognosis and immune infiltration in hepatocellular carcinoma.",
      "journal": "Contemporary oncology (Poznan, Poland)",
      "year": 2023,
      "pmid": "38239867",
      "doi": "10.5114/wo.2023.133507",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38239867/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:36845017",
      "type": "publication",
      "title": "KNSTRN, a Poor Prognostic Biomarker, Affects the Tumor Immune Microenvironment and Immunotherapy Outcomes in Pan-Cancer.",
      "journal": "Disease markers",
      "year": 2023,
      "pmid": "36845017",
      "doi": "10.1155/2023/6729717",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36845017/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29180244",
      "type": "publication",
      "title": "Dual loss of p110δ PI3-kinase and SKAP (KNSTRN) expression leads to combined immunodeficiency and multisystem syndromic features.",
      "journal": "The Journal of allergy and clinical immunology",
      "year": 2018,
      "pmid": "29180244",
      "doi": "10.1016/j.jaci.2017.10.033",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29180244/",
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
