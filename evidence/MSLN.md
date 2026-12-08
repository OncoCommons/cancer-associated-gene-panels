# MSLN — evidence as a cancer driver

MSLN encodes mesothelin, a GPI-anchored cell-surface glycoprotein made by normal mesothelium and strongly over-expressed in mesothelioma, pancreatic and ovarian carcinoma. Five panels in this repository list it with `likelihoodType=ONCO`, and four of them flag exactly one event, `reportAmplification`. Nothing found in the literature supports that. There is no published cohort reporting recurrent *MSLN* amplification, point mutation or rearrangement as a driver event in any tumour type, and mesothelin-null mice are anatomically and reproductively normal. What the literature does support is something different and genuinely useful: mesothelin is a validated **therapeutic target** — the antigen for antibody–drug conjugates, bispecific T-cell engagers and CAR-T — and the Hartwig 3.0.0 panel's `reportHighExpression` flag is the flag that actually matches that use. The ONCO/`reportAmplification` combination is a driver claim the gene cannot carry; the expression flag is a biomarker claim it can.

**Verdict:** `refuted` · **Reviewed:** 2026-12-03 · **Panels listing it:** 5

## Panel claims

`gene_context.py` finds MSLN in two cancer type groups. Both call it ONCO and there is no class disagreement — the disagreement is between the panels and the literature, not between the panels.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | amplification; **expression** (3.0.0 only) |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | amplification |

Two facts about the panel series matter here. First, `reportHighExpression` appears only at Hartwig_AS 3.0.0 — the amplification flag has been carried unchanged since 2.0.0, and the expression flag is the recent addition. Second, **MSLN is absent from Hartwig_AS 5.34**, the most recent and smallest Hartwig panel in this repository (474 genes against 514 at 3.0.0). MSLN is also absent from TSO500_AS 2.3.0 and from the IntOGen haematological panel. The gene has been dropped, and on the evidence below that was a defensible call for the driver flag — though it also removes the expression flag, which was the one worth keeping.

## Gene class by cancer type

### Adult solid tumours — the panels say ONCO; the evidence supports a target, not an oncogene (low confidence)

Mesothelin was cloned in 1996 from the antigen recognised by monoclonal antibody K1, as a 69-kDa precursor processed to a 40-kDa GPI-linked cell-surface form, present on mesothelial cells, mesotheliomas and ovarian cancers, and the authors proposed a role in cellular adhesion [PMID:8552591](https://pubmed.ncbi.nlm.nih.gov/8552591/). That description — a lineage differentiation antigen with restricted normal expression — is what the gene has remained in the literature. It is the basis of every therapeutic programme built on it, and it is not a statement about transformation.

The decisive functional experiment is negative. Mice in which the mesothelin gene was replaced by a neomycin-resistance cassette produced neither mesothelin mRNA nor protein; null animals were born at Mendelian ratios, both sexes reproduced normally, and no anatomical or histological abnormality was found in any tissue where mesothelin is normally expressed. The authors concluded that mesothelin function is not essential for growth or reproduction in mice [PMID:10733593](https://pubmed.ncbi.nlm.nih.gov/10733593/). A gene whose complete loss produces no phenotype at all is an unlikely driver, and the paper is as close to a direct test as this question gets.

There is positive functional work, and it should be stated fairly. Stable MSLN over-expression in pancreatic cancer cell lines raised IL-6 production through NF-κB, elevated soluble IL-6R, and supported proliferation and anchorage-independent survival through IL-6/sIL-6R trans-signalling; silencing IL-6 reduced proliferation and induced apoptosis [PMID:21515913](https://pubmed.ncbi.nlm.nih.gov/21515913/). This is a growth-promoting effect of forced over-expression in cell lines. It is not evidence of a recurrent somatic event selected for in patient tumours, which is what a driver panel flag asserts.

The class recorded here for adult solid tumours is `treatment`, because the therapeutic role is the real one. The distinction matters enough to say plainly: **mesothelin is reported because it is a drug target, not because MSLN alteration drives the tumour.** The two reasons imply different flags, different evidence standards and different consequences when the call is wrong.

### Haematological — not reviewed

No panel in this repository lists MSLN in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MSLN has no haematological role.

### Paediatric — target, not driver (low confidence)

The paediatric evidence is the same kind of evidence, in a different disease. Mesothelin was found on the leukaemic cell surface in a subset of paediatric AML and absent from normal bone marrow cells, and MSLN/CD3 bispecific T-cell engagers reduced leukaemic burden in MSLN-expressing xenografts, induced complete remission in two patient-derived xenograft models, and did nothing in MSLN-negative parental cells [PMID:34885074](https://pubmed.ncbi.nlm.nih.gov/34885074/). Note what that paper measures: surface protein expression. It reports no MSLN copy-number gain, mutation or rearrangement, and it concerns AML rather than a paediatric solid tumour.

MSLN does not appear among the 149 putative driver genes reported for 961 childhood, adolescent and young-adult tumours across 24 molecular cancer types [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/). The ITCC panel's single flag for this gene is `reportAmplification`, and nothing in the paediatric literature speaks to it.

## Events

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

This is the flag four of the five panels set, and it is the one with nothing behind it. A PubMed title search for `MSLN` with gene amplification or copy number returns zero articles; broadening to `mesothelin` with amplification, mutation or driver returns the therapeutic-targeting literature and no copy-number cohort. MSLN does not appear among the driver genes reported for the Hartwig metastatic whole-genome cohort [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) or the childhood cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/). Direction is `untested` rather than `refuting` because the honest finding is that nobody has published on it either way — but a flag that has been carried across four panel versions on no published basis is worth raising.

Mechanistically the flag is also a poor fit for how mesothelin is actually elevated. High mesothelin in mesothelioma, pancreatic, ovarian and AML is a property of lineage and differentiation state, measured by immunohistochemistry or RNA; none of the targeting literature invokes copy-number gain of the locus.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Mesothelin is a differentiation antigen with restricted normal expression, present on mesothelial cells, mesotheliomas and ovarian cancers. *PNAS* 1996 — [PMID:8552591](https://pubmed.ncbi.nlm.nih.gov/8552591/)
- MSLN over-expression drives IL-6/sIL-6R trans-signalling and supports pancreatic cancer cell proliferation and anchorage-independent survival. *Carcinogenesis* 2011 — [PMID:21515913](https://pubmed.ncbi.nlm.nih.gov/21515913/)
- Surface mesothelin expression identifies a targetable subset of paediatric AML; MSLN/CD3 bispecific antibodies cleared MSLN-positive but not MSLN-negative disease in vivo. *Cancers* 2021 — [PMID:34885074](https://pubmed.ncbi.nlm.nih.gov/34885074/)

**Refuting**

- In ARCS-M, 589 patients with relapsed pleural mesothelioma were prospectively screened for mesothelin over-expression by IHC (2+/3+ membrane staining in ≥30% of viable tumour cells) and 248 over-expressing patients were randomised; the mesothelin-targeted ADC anetumab ravtansine was **not** superior to vinorelbine (median PFS 4.3 vs 4.5 months, HR 1.22, 95% CI 0.85–1.74). *Lancet Oncol* 2022 — [PMID:35358455](https://pubmed.ncbi.nlm.nih.gov/35358455/)

`mixed` is the honest direction, and the split is informative. Mesothelin over-expression is real, measurable and the entry criterion for an entire class of therapeutics — that is a sound reason to report it. But the single largest randomised test of acting on a positive mesothelin IHC result was negative, so the clinical value of the report is not established the way it is for, say, NECTIN4 and enfortumab vedotin. A panel that reports MSLN high expression should expect to be asked what the clinician does with it, and the current answer is "consider trial eligibility", not "there is an approved drug".

Note also that the panel flag is `reportHighExpression` on RNA, whereas every clinical mesothelin result cited above was generated by protein immunohistochemistry on membrane staining. The correlation between the two for this gene was not established in anything found here.

## Evidence against

Searched deliberately, and in this case the refuting material was easy to find because it is the better-developed half of the literature. The mesothelin knockout mouse [PMID:10733593](https://pubmed.ncbi.nlm.nih.gov/10733593/) is a direct, clean negative on gene function. The ARCS-M randomised trial [PMID:35358455](https://pubmed.ncbi.nlm.nih.gov/35358455/) is a direct, well-powered negative on acting clinically on mesothelin over-expression in mesothelioma.

**Aliases searched.** The HGNC symbol is a string, not a concept, so the gene's other names were searched separately: `mesothelin` (the protein name, under which almost the whole literature is published), `MPF` / `megakaryocyte potentiating factor` (the N-terminal cleavage fragment), `SMRP` (soluble mesothelin-related peptide) and `CAK1` (the original K1 antigen designation). The MPF and SMRP literature turns out to be a distinct body of work — plasma ELISA diagnostics for malignant pleural mesothelioma, for example a 166-case, 378-control study in which mesothelin, calretinin and MPF together reached an AUC of 0.944 [PMID:31267149](https://pubmed.ncbi.nlm.nih.gov/31267149/) — and it strengthens rather than changes the conclusion here: every alias leads to expression-based detection and targeting, none to a somatic driver event. Care is needed in the other direction too, since `MPF` also abbreviates maturation-promoting factor, an unrelated cell-cycle complex; those hits were excluded.

The recurrence-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply to MSLN, because no recurrence claim was found to test against it: the gene reaches these panels through its status as a drug target, not through a statistical driver analysis. Searches that returned nothing: `MSLN[Title]` with gene amplification or copy number (0 hits); `mesothelin[Title]` with amplification, mutation or driver (51 hits, none a somatic driver cohort); `mesothelin[Title] AND pediatric[Title]` (1 hit, the AML bispecific paper).

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Molecular cloning of mesothelin, a differentiation antigen present on mesothelium, mesotheliomas, and ovarian cancers. *Proc Natl Acad Sci U S A* | 1996 | [PMID:8552591](https://pubmed.ncbi.nlm.nih.gov/8552591/) · [doi](https://doi.org/10.1073/pnas.93.1.136) |
| 2 | Mesothelin is not required for normal mouse development or reproduction. *Mol Cell Biol* | 2000 | [PMID:10733593](https://pubmed.ncbi.nlm.nih.gov/10733593/) · [doi](https://doi.org/10.1128/MCB.20.8.2902-2906.2000) |
| 3 | Mesothelin overexpression promotes autocrine IL-6/sIL-6R trans-signaling to stimulate pancreatic cancer cell proliferation. *Carcinogenesis* | 2011 | [PMID:21515913](https://pubmed.ncbi.nlm.nih.gov/21515913/) · [doi](https://doi.org/10.1093/carcin/bgr075) |
| 4 | Anetumab ravtansine versus vinorelbine in patients with relapsed, mesothelin-positive malignant pleural mesothelioma (ARCS-M): a randomised, open-label phase 2 trial. *Lancet Oncol* | 2022 | [PMID:35358455](https://pubmed.ncbi.nlm.nih.gov/35358455/) · [doi](https://doi.org/10.1016/S1470-2045(22)00061-4) |
| 5 | Immunotherapeutic Targeting of Mesothelin Positive Pediatric AML Using Bispecific T Cell Engaging Antibodies. *Cancers (Basel)* | 2021 | [PMID:34885074](https://pubmed.ncbi.nlm.nih.gov/34885074/) · [doi](https://doi.org/10.3390/cancers13235964) |
| 6 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 7 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | Mesothelin, Calretinin, and Megakaryocyte Potentiating Factor as Biomarkers of Malignant Pleural Mesothelioma. *Lung* | 2019 | [PMID:31267149](https://pubmed.ncbi.nlm.nih.gov/31267149/) · [doi](https://doi.org/10.1007/s00408-019-00244-1) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MSLN",
  "hgnc_id": "",
  "aliases": [
    "mesothelin",
    "MPF",
    "SMRP",
    "CAK1"
  ],
  "generated": "2026-12-03",
  "verdict": "refuted",
  "summary": "MSLN encodes mesothelin, a lineage differentiation antigen over-expressed in mesothelioma, pancreatic, ovarian and some paediatric AML, and it is a validated antibody-drug-conjugate, bispecific and CAR-T target. It is not a cancer driver: no cohort reporting recurrent MSLN amplification or mutation was found, and mesothelin-null mice develop and reproduce normally, so the ONCO call with reportAmplification has nothing behind it while the reportHighExpression flag added at Hartwig 3.0.0 is the one that matches the evidence.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "pleural mesothelioma",
        "pancreatic adenocarcinoma",
        "ovarian carcinoma"
      ],
      "note": "The class is `treatment` of the target kind: mesothelin is a GPI-anchored differentiation antigen with restricted normal expression, strongly over-expressed in mesothelioma, pancreatic and ovarian carcinoma, and a validated antibody-drug-conjugate, bispecific and CAR-T target. Forced over-expression supports proliferation in pancreatic cell lines, but the gene's complete knockout in mouse produces no phenotype and no recurrent somatic MSLN alteration has been published. The reason to report this gene is that it is a drug target, not that altering it drives the tumour."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists MSLN in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MSLN has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "paediatric acute myeloid leukaemia (surface expression)"
      ],
      "note": "The paediatric evidence is surface protein expression in a subset of AML, used to direct MSLN/CD3 bispecific T-cell engagers that cleared MSLN-positive but not MSLN-negative xenografts, so the class is `treatment` of the target kind. MSLN is not among the 149 putative driver genes reported across 961 childhood tumours, and no paediatric copy-number or mutation evidence was found."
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
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "The flag four of the five panels set, and nothing published addresses it. A title search for MSLN with gene amplification or copy number returns zero articles, the aliases searched separately (mesothelin, MPF/megakaryocyte potentiating factor, SMRP, CAK1) return expression-based detection and plasma ELISA diagnostics rather than a copy-number or somatic-mutation cohort, and MSLN appears neither among the drivers of the Hartwig metastatic whole-genome cohort nor among the 149 paediatric driver genes. Mechanistically it is also the wrong measurement: raised mesothelin in mesothelioma, pancreatic, ovarian and AML is a property of lineage and differentiation state, assayed by immunohistochemistry or RNA, and no targeting study invokes copy-number gain of the locus."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:8552591",
        "PMID:21515913",
        "PMID:34885074"
      ],
      "refuting": [
        "PMID:35358455"
      ],
      "note": "Mesothelin over-expression is real, restricted in normal tissue, and is the entry criterion for an entire class of therapeutics, which is a sound reason to report it. Against that, the largest randomised test of acting on a positive mesothelin result was negative: ARCS-M prospectively screened 589 relapsed pleural mesothelioma patients by IHC, randomised 248 over-expressing patients, and found the mesothelin-targeted ADC anetumab ravtansine no better than vinorelbine. A further gap is that the panel flag is RNA-based while every clinical selection cited is membrane IHC, and no study correlating the two for this gene was found."
    }
  ],
  "panel_claims": {
    "gene": "MSLN",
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
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:8552591",
      "type": "publication",
      "title": "Molecular cloning of mesothelin, a differentiation antigen present on mesothelium, mesotheliomas, and ovarian cancers.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 1996,
      "pmid": "8552591",
      "doi": "10.1073/pnas.93.1.136",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8552591/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:10733593",
      "type": "publication",
      "title": "Mesothelin is not required for normal mouse development or reproduction.",
      "journal": "Molecular and cellular biology",
      "year": 2000,
      "pmid": "10733593",
      "doi": "10.1128/MCB.20.8.2902-2906.2000",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10733593/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:21515913",
      "type": "publication",
      "title": "Mesothelin overexpression promotes autocrine IL-6/sIL-6R trans-signaling to stimulate pancreatic cancer cell proliferation.",
      "journal": "Carcinogenesis",
      "year": 2011,
      "pmid": "21515913",
      "doi": "10.1093/carcin/bgr075",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21515913/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:35358455",
      "type": "publication",
      "title": "Anetumab ravtansine versus vinorelbine in patients with relapsed, mesothelin-positive malignant pleural mesothelioma (ARCS-M): a randomised, open-label phase 2 trial.",
      "journal": "The Lancet. Oncology",
      "year": 2022,
      "pmid": "35358455",
      "doi": "10.1016/S1470-2045(22)00061-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35358455/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:34885074",
      "type": "publication",
      "title": "Immunotherapeutic Targeting of Mesothelin Positive Pediatric AML Using Bispecific T Cell Engaging Antibodies.",
      "journal": "Cancers",
      "year": 2021,
      "pmid": "34885074",
      "doi": "10.3390/cancers13235964",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34885074/",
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
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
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
    },
    {
      "id": "PMID:31267149",
      "type": "publication",
      "title": "Mesothelin, Calretinin, and Megakaryocyte Potentiating Factor as Biomarkers of Malignant Pleural Mesothelioma.",
      "journal": "Lung",
      "year": 2019,
      "pmid": "31267149",
      "doi": "10.1007/s00408-019-00244-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31267149/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    }
  ]
}
```
