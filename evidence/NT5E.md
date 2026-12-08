# NT5E — evidence as a cancer driver

NT5E encodes CD73, the ecto-5'-nucleotidase that converts extracellular AMP to adenosine. It is one of the better-validated targets in immuno-oncology — anti-CD73 antibody therapy delays tumour growth and blocks metastasis in immune-competent mice, and adding the anti-CD73 antibody oleclumab to durvalumab improved response rate and progression-free survival in a randomised phase II trial in stage III lung cancer, now in phase III. What it is *not* is a somatic driver. Four Hartwig adult solid panels and the ITCC paediatric panel call NT5E an oncogene and ask for focal amplification to be reported; no publication reporting NT5E amplification in any human cancer was found, and the only NT5E mutation literature in PubMed concerns a rare recessive vascular calcification syndrome. The newest Hartwig panel adds `reportHighExpression`, which is much closer to the right flag — but even there the direction of effect is not uniform: CD73 overexpression *reduced* tumour growth in a medulloblastoma xenograft, and CD73 in tumour-infiltrating lymphocytes was associated with better disease-free survival in HER2-positive breast cancer.

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 5

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | amplification; expression (`reportHighExpression`, 3.0.0 only) |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | amplification |

All five panels agree on the class, so the disagreement in this file is between the panels and the literature rather than between panels. NT5E is absent from Hartwig_AS 5.34, so it entered at 2.0.0. No haematological panel lists it.

## Gene class by cancer type

### Adult solid tumours — ONCO at the protein level, moderate confidence

The oncogene call is defensible as a statement about CD73 *activity*, and indefensible as a statement about NT5E *genomic alteration*. The distinction matters because the panel's flags operate on the genome.

The supporting work is functional and therapeutic. CD73 is overexpressed in various cancers and generates extracellular adenosine, which suppresses anti-tumour immunity and acts on tumour cells, endothelium and immune cells to promote growth and metastasis [PMID:23125525](https://pubmed.ncbi.nlm.nih.gov/23125525/). Monoclonal antibody therapy against CD73 significantly delayed primary 4T1.2 and E0771 tumour growth in immune-competent mice and inhibited spontaneous lung metastasis; the effect depended on adaptive anti-tumour immunity, and CD73 knockdown in tumour cells confirmed a tumour-promoting role, with CD73-derived adenosine also enhancing tumour-cell chemotaxis through A2B receptors [PMID:20080644](https://pubmed.ncbi.nlm.nih.gov/20080644/). The clinical translation is real: in the randomised phase II COAST study of 189 patients with unresectable stage III non-small-cell lung cancer, durvalumab plus oleclumab gave a confirmed objective response rate of 30.0% against 17.9% for durvalumab alone, with a progression-free survival hazard ratio of 0.44 [PMID:35452273](https://pubmed.ncbi.nlm.nih.gov/35452273/), and the combination moved into the phase III PACIFIC-9 trial [PMID:39023287](https://pubmed.ncbi.nlm.nih.gov/39023287/).

None of that is evidence of a somatic driver event in NT5E. No recurrent somatic NT5E mutation, hotspot or focal amplification is reported in any of this work; the mechanism throughout is expression of the enzyme by tumour cells and by stromal and immune cells in the microenvironment. The class recorded here is `onco` at moderate confidence, meaning *the protein promotes tumour progression*, which is a different claim from the one `reportAmplification` makes.

The counter-evidence is about direction and context. In 472 primary invasive breast cancers, CD73 expression in tumour-infiltrating lymphocytes was higher in ER/PR-negative and HER2-positive disease, and in HER2-positive patients it was associated with lower stage and better disease-free survival [PMID:40887727](https://pubmed.ncbi.nlm.nih.gov/40887727/). That is the opposite sign to the oncogene reading, and it turns on which compartment expresses the enzyme — a distinction a gene-level expression flag cannot make.

Outside oncology, the gene's established mendelian phenotype is informative for what NT5E loss means: biallelic NT5E mutations cause calcification of joints and arteries, a rare late-onset disorder of arterial and periarticular calcification [PMID:26178434](https://pubmed.ncbi.nlm.nih.gov/26178434/), which can present as intermittent claudication and chronic limb-threatening ischaemia [PMID:32522903](https://pubmed.ncbi.nlm.nih.gov/32522903/). Loss of NT5E produces a vascular disease, not a cancer predisposition.

### Haematological — not reviewed

No panel in this repository lists NT5E in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NT5E has no haematological role.

### Paediatric — ONCO not supported, low confidence

The ITCC panel carries the adult class and the adult flag into childhood cancer, and the one paediatric functional experiment points the other way. Human medulloblastoma D283 cells transfected to overexpress ecto-5'-nucleotidase formed *smaller* xenograft tumours than vector controls, with a reduced proliferative index, lower vascularisation, more differentiation and increased active caspase-3, which the authors attribute to adenosine acting through A1 receptors; they conclude the enzyme may be a favourable prognostic marker [PMID:26491983](https://pubmed.ncbi.nlm.nih.gov/26491983/). In paediatric B-cell precursor acute lymphoblastic leukaemia, CD73 is used as a flow-cytometry marker — aberrantly overexpressed relative to normal B-cell precursors in 66% of 108 patients at diagnosis and stable through early therapy, which makes it useful for minimal residual disease detection [PMID:29530508](https://pubmed.ncbi.nlm.nih.gov/29530508/). That is a surface immunophenotype, not a driver event, and no paediatric panel in this repository covers ALL in any case.

The childhood pan-cancer landscape across 961 tumours and 24 molecular cancer types emphasises how far the paediatric significantly-mutated-gene list diverges from the adult one [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/); carrying an adult call across is the error this skill exists to catch, and here the only paediatric experiment contradicts it.

## Events

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. No publication reporting focal NT5E or CD73 amplification in any human cancer was found.

This is the only flag the paediatric panel sets and one of two the adult panels set, and nothing addresses it. `(NT5E OR CD73) AND (amplification[Title] OR copy number[Title])` returns five records: a hepatocellular carcinoma study using "amplification" to mean amplification of a signalling pathway rather than of the gene, a dental pulp stem-cell isolation protocol, a porcine copy-number survey, and two unrelated records. `NT5E[Title] AND (driver[Title] OR oncogene[Title] OR mutation[Title])` returns five records, all about calcification of joints and arteries. The CD73 literature that does exist is about how much enzyme is present, not how many copies of the gene there are — and raised CD73 in tumours is driven by transcriptional and microenvironmental regulation, including hypoxia and inflammatory signalling, in all of the work cited above.

`untested` rather than `refuting`: nobody has looked at NT5E copy number and reported a negative result either. But a flag that no publication supports, on a gene whose entire mechanism operates through expression, should not be reported as a driver event.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- CD73 is overexpressed in various cancer types and CD73-generated adenosine promotes tumour growth and metastasis through paracrine and autocrine action on tumour cells, endothelium and immune cells — [PMID:23125525](https://pubmed.ncbi.nlm.nih.gov/23125525/)
- Anti-CD73 antibody therapy delayed primary tumour growth and inhibited spontaneous lung metastasis in immune-competent mice, and CD73 knockdown in tumour cells reproduced the effect — [PMID:20080644](https://pubmed.ncbi.nlm.nih.gov/20080644/)
- Blocking CD73 with oleclumab on top of durvalumab raised confirmed ORR from 17.9% to 30.0% and improved PFS (HR 0.44) in randomised phase II — the strongest available evidence that CD73 activity matters clinically in an adult solid tumour — [PMID:35452273](https://pubmed.ncbi.nlm.nih.gov/35452273/)

**Refuting**

- Ecto-5'-nucleotidase overexpression *reduced* xenograft growth of human medulloblastoma cells, with lower proliferation and vascularisation, more differentiation and increased apoptosis — [PMID:26491983](https://pubmed.ncbi.nlm.nih.gov/26491983/)
- In 472 breast cancers, CD73 expression in tumour-infiltrating lymphocytes was associated with lower stage and better disease-free survival in the HER2-positive subgroup — [PMID:40887727](https://pubmed.ncbi.nlm.nih.gov/40887727/)

What divides the columns is compartment and context, not quality. The supporting work measures CD73 on tumour cells and in the microenvironment of immune-competent adult carcinomas; the refuting work measures it in an immunodeficient paediatric brain tumour model and in lymphocytes rather than tumour cells. A single gene-level `reportHighExpression` flag cannot encode that distinction, so a high-CD73 call in an adult solid tumour is a reasonable biomarker observation and not a driver finding — and in a paediatric tumour it may mean the opposite of what the flag implies.

## Evidence against

Searched deliberately, and the counter-evidence here is substantial rather than absent. Aliases were searched, not assumed: NCBI Gene record 4907 lists CALJA, CD73, E5NT, NT, NT5, NTE, eN and eNT as aliases and places NT5E at 6q14.3 ([NCBI Gene 4907](https://www.ncbi.nlm.nih.gov/gene/4907)). The `CD73` literature is the bulk of the field and was searched directly; `ecto-5'-nucleotidase[Title] OR E5NT[Title]` combined with cancer terms returns a further 18 records, which are enzyme-activity, expression and inhibitor-chemistry studies of the same biology — including the medulloblastoma xenograft result cited above, which an `NT5E`-only search would have missed entirely. `CALJA` is the mendelian-disease name and returns the vascular calcification literature.

On the driver question specifically: `NT5E[Title] AND (driver[Title] OR oncogene[Title] OR mutation[Title])` returns five papers and every one of them is about calcification of joints and arteries, not cancer. The Lawrence 2013 artefact test [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply here in the usual way, because no recurrence claim was found to test — NT5E is not on the panel because it came out significant in a mutation analysis, as far as this review can tell, and whatever put it there is not in the literature.

On the mode-of-action question, the answer is the opposite of the usual one: the ONCO call is not masking loss of function, but the oncogenic effect is immunological and extracellular rather than cell-intrinsic and genomic, and in at least two published settings it runs the other way.

## Sources

Resolved through PubMed on 2026-12-02 and 2026-12-03; titles, journals, years and DOIs are as the API returned them. The NCBI Gene record was read through the E-utilities API on 2026-12-03; database content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Anti-CD73 antibody therapy inhibits breast tumor growth and metastasis. *Proceedings of the National Academy of Sciences of the United States of America* | 2010 | [PMID:20080644](https://pubmed.ncbi.nlm.nih.gov/20080644/) · [doi](https://doi.org/10.1073/pnas.0908801107) |
| 2 | COAST: An Open-Label, Phase II, Multidrug Platform Study of Durvalumab Alone or in Combination With Oleclumab or Monalizumab in Patients With Unresectable, Stage III Non-Small-Cell Lung Cancer. *Journal of clinical oncology* | 2022 | [PMID:35452273](https://pubmed.ncbi.nlm.nih.gov/35452273/) · [doi](https://doi.org/10.1200/JCO.22.00227) |
| 3 | PACIFIC-9: Phase III trial of durvalumab + oleclumab or monalizumab in unresectable stage III non-small-cell lung cancer. *Future oncology (London, England)* | 2024 | [PMID:39023287](https://pubmed.ncbi.nlm.nih.gov/39023287/) · [doi](https://doi.org/10.1080/14796694.2024.2354160) |
| 4 | CD73-generated adenosine: orchestrating the tumor-stroma interplay to promote cancer growth. *Journal of biomedicine & biotechnology* | 2012 | [PMID:23125525](https://pubmed.ncbi.nlm.nih.gov/23125525/) · [doi](https://doi.org/10.1155/2012/485156) |
| 5 | Ecto-5'-Nucleotidase Overexpression Reduces Tumor Growth in a Xenograph Medulloblastoma Model. *PloS one* | 2015 | [PMID:26491983](https://pubmed.ncbi.nlm.nih.gov/26491983/) · [doi](https://doi.org/10.1371/journal.pone.0140996) |
| 6 | CD39 and CD73 Expression in Breast Cancer: CD73 as a Favorable Prognostic Factor in HER2-Positive Tumors. *Journal of breast cancer* | 2025 | [PMID:40887727](https://pubmed.ncbi.nlm.nih.gov/40887727/) · [doi](https://doi.org/10.4048/jbc.2025.0040) |
| 7 | Differential expression of CD73, CD86 and CD304 in normal vs. leukemic B-cell precursors and their utility as stable minimal residual disease markers in childhood B-cell precursor acute lymphoblastic leukemia. *Journal of immunological methods* | 2019 | [PMID:29530508](https://pubmed.ncbi.nlm.nih.gov/29530508/) · [doi](https://doi.org/10.1016/j.jim.2018.03.005) |
| 8 | Calcification of joints and arteries: second report with novel NT5E mutations and expansion of the phenotype. *Journal of human genetics* | 2015 | [PMID:26178434](https://pubmed.ncbi.nlm.nih.gov/26178434/) · [doi](https://doi.org/10.1038/jhg.2015.85) |
| 9 | NT5E Genetic Mutation Is a Rare But Important Cause of Intermittent Claudication and Chronic Limb-Threatening Ischemia. *Circulation journal* | 2020 | [PMID:32522903](https://pubmed.ncbi.nlm.nih.gov/32522903/) · [doi](https://doi.org/10.1253/circj.CJ-20-0153) |
| 10 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 12 | NCBI Gene — NT5E (Gene ID 4907): aliases `CALJA`, `CD73`, `E5NT`, `NT`, `NT5`, `NTE`, `eN`, `eNT`, location 6q14.3 | — | [ncbi.nlm.nih.gov/gene/4907](https://www.ncbi.nlm.nih.gov/gene/4907) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NT5E",
  "hgnc_id": "",
  "aliases": [
    "CD73",
    "E5NT",
    "CALJA",
    "NT",
    "NT5",
    "NTE",
    "eN",
    "eNT"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "NT5E (CD73) is a validated immuno-oncology target rather than a somatic driver: blocking it with oleclumab on top of durvalumab improved response rate and progression-free survival in randomised phase II, and anti-CD73 therapy blocks metastasis in mice, but the mechanism is enzyme expression in the tumour microenvironment, not genomic alteration. No publication reporting focal NT5E amplification in any human cancer was found, which is the one event all five panels flag, and the direction of the expression effect is not uniform - CD73 overexpression reduced medulloblastoma xenograft growth and CD73 in tumour-infiltrating lymphocytes predicted better survival in HER2-positive breast cancer.",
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
        "non-small-cell lung carcinoma",
        "breast carcinoma"
      ],
      "note": "The onco class holds for CD73 protein activity, which promotes tumour growth and metastasis through adenosine-mediated immune suppression and is druggable with randomised clinical support, but not for any somatic genomic event in NT5E. Direction of effect is context-dependent: CD73 in tumour-infiltrating lymphocytes was associated with better disease-free survival in HER2-positive breast cancer."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NT5E in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NT5E has no haematological role."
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
        "medulloblastoma (evidence runs the other way)"
      ],
      "note": "The ITCC panel carries the adult class and flag into childhood cancer with no paediatric support, and the one paediatric functional experiment contradicts it: ecto-5'-nucleotidase overexpression reduced human medulloblastoma xenograft growth with lower proliferation and vascularisation and more apoptosis. CD73 in paediatric B-ALL is a flow-cytometry MRD marker, not a driver event."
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
      "note": "No publication reporting focal NT5E or CD73 amplification in any human cancer was found; searches returned only papers using 'amplification' in other senses. Raised CD73 in tumours is transcriptionally and microenvironmentally driven throughout the literature, so copy number is unlikely to be the right event for this gene."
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
        "PMID:20080644",
        "PMID:35452273",
        "PMID:23125525"
      ],
      "refuting": [
        "PMID:26491983",
        "PMID:40887727"
      ],
      "note": "CD73 overexpression promotes growth and metastasis in immune-competent adult carcinoma models and blocking it improved ORR and PFS in randomised phase II, but overexpression reduced medulloblastoma xenograft growth and lymphocyte CD73 predicted better survival in HER2-positive breast cancer. What divides the columns is compartment and context, which a gene-level expression flag cannot encode."
    }
  ],
  "sources": [
    {
      "id": "PMID:20080644",
      "type": "publication",
      "title": "Anti-CD73 antibody therapy inhibits breast tumor growth and metastasis.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2010,
      "pmid": "20080644",
      "doi": "10.1073/pnas.0908801107",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20080644/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:35452273",
      "type": "publication",
      "title": "COAST: An Open-Label, Phase II, Multidrug Platform Study of Durvalumab Alone or in Combination With Oleclumab or Monalizumab in Patients With Unresectable, Stage III Non-Small-Cell Lung Cancer.",
      "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
      "year": 2022,
      "pmid": "35452273",
      "doi": "10.1200/JCO.22.00227",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35452273/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:39023287",
      "type": "publication",
      "title": "PACIFIC-9: Phase III trial of durvalumab + oleclumab or monalizumab in unresectable stage III non-small-cell lung cancer.",
      "journal": "Future oncology (London, England)",
      "year": 2024,
      "pmid": "39023287",
      "doi": "10.1080/14796694.2024.2354160",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39023287/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:23125525",
      "type": "publication",
      "title": "CD73-generated adenosine: orchestrating the tumor-stroma interplay to promote cancer growth.",
      "journal": "Journal of biomedicine & biotechnology",
      "year": 2012,
      "pmid": "23125525",
      "doi": "10.1155/2012/485156",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23125525/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26491983",
      "type": "publication",
      "title": "Ecto-5'-Nucleotidase Overexpression Reduces Tumor Growth in a Xenograph Medulloblastoma Model.",
      "journal": "PloS one",
      "year": 2015,
      "pmid": "26491983",
      "doi": "10.1371/journal.pone.0140996",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26491983/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:40887727",
      "type": "publication",
      "title": "CD39 and CD73 Expression in Breast Cancer: CD73 as a Favorable Prognostic Factor in HER2-Positive Tumors.",
      "journal": "Journal of breast cancer",
      "year": 2025,
      "pmid": "40887727",
      "doi": "10.4048/jbc.2025.0040",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40887727/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:29530508",
      "type": "publication",
      "title": "Differential expression of CD73, CD86 and CD304 in normal vs. leukemic B-cell precursors and their utility as stable minimal residual disease markers in childhood B-cell precursor acute lymphoblastic leukemia.",
      "journal": "Journal of immunological methods",
      "year": 2019,
      "pmid": "29530508",
      "doi": "10.1016/j.jim.2018.03.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29530508/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26178434",
      "type": "publication",
      "title": "Calcification of joints and arteries: second report with novel NT5E mutations and expansion of the phenotype.",
      "journal": "Journal of human genetics",
      "year": 2015,
      "pmid": "26178434",
      "doi": "10.1038/jhg.2015.85",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26178434/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32522903",
      "type": "publication",
      "title": "NT5E Genetic Mutation Is a Rare But Important Cause of Intermittent Claudication and Chronic Limb-Threatening Ischemia.",
      "journal": "Circulation journal : official journal of the Japanese Circulation Society",
      "year": 2020,
      "pmid": "32522903",
      "doi": "10.1253/circj.CJ-20-0153",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32522903/",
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
    },
    {
      "id": "NCBI:Gene:4907",
      "type": "database",
      "title": "NCBI Gene — NT5E (Gene ID 4907): aliases CALJA, CD73, E5NT, NT, NT5, NTE, eN, eNT; location 6q14.3",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/4907",
      "verified": "fetched",
      "verified_on": "2026-12-03"
    }
  ],
  "panel_claims": {
    "gene": "NT5E",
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
  }
}
```
