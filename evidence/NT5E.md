# NT5E — evidence as a cancer driver

NT5E encodes CD73, the ecto-5'-nucleotidase that converts extracellular AMP to adenosine and so builds the adenosine brake on anti-tumour immunity. It is one of the best-validated targets in immuno-oncology: anti-CD73 antibody therapy delays tumour growth and blocks metastasis in immune-competent mice, and adding the anti-CD73 antibody oleclumab to durvalumab raised the confirmed response rate and progression-free survival in a randomised phase II trial in stage III lung cancer, now running in phase III. What NT5E is *not* is a somatic driver. In both adult solid and paediatric settings it is called an oncogene with focal amplification reported; no publication reporting NT5E amplification in any human cancer was found, and the only NT5E mutation literature concerns a recessive vascular calcification syndrome. This re-review changes the verdict rather than the biology: under the current vocabulary the class the evidence actually supports is `treatment`, and a gene whose only evidenced class is `treatment`, held at moderate confidence or better, is `established` — the empty driver column is the shape of the case, not a hole in it. The claim that remains wrong is `amplification`.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## What changed since the previous review

The previous file (2026-12-03) recorded `mixed-signals` with class `onco`, explicitly qualified in its own prose as "ONCO at the protein level… indefensible as a statement about NT5E genomic alteration". Two things move it:

1. **`treatment` is the class that fits.** The vocabulary now carries `treatment` for a therapeutic rather than a causal role, which is exactly what the CD73 evidence is: a drug target with randomised clinical support. Stretching `onco` to mean "the protein promotes tumour progression" was the old file working around a missing value.
2. **`treatment` alone, at moderate confidence, forces `established`.** NT5E is cancer-associated beyond argument — it is the target of oleclumab. Reporting it as `mixed-signals` told the reader the gene was doubtful when what is doubtful is one panel flag.

The disagreement the old file documented is preserved below, where it belongs: in the `expression` event, which stays `mixed`.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | absent | — | Not on the panel's gene list (OncoKB list's MSK-IMPACT column) |
| MSK-IMPACT Heme | absent | — | Not on the panel's gene list (OncoKB list's MSK-HEME column) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | Not on the panel's gene list (OncoKB list's FOUNDATION ONE column) |
| FoundationOne Heme | absent | — | Not on the panel's gene list (OncoKB list's FOUNDATION ONE HEME column) |

## Gene class by cancer type

### Adult solid tumours — treatment (target), moderate confidence

The supporting work is functional and therapeutic, and it is good. CD73 is overexpressed in many cancers and generates extracellular adenosine, which suppresses anti-tumour immunity and acts on tumour cells, endothelium and immune cells to promote growth and metastasis ([PMID:23125525](https://pubmed.ncbi.nlm.nih.gov/23125525/)). Monoclonal antibody therapy against CD73 significantly delayed primary 4T1.2 and E0771 tumour growth in immune-competent mice and inhibited spontaneous lung metastasis; the effect depended on adaptive anti-tumour immunity, and CD73 knockdown in tumour cells confirmed a tumour-promoting role ([PMID:20080644](https://pubmed.ncbi.nlm.nih.gov/20080644/)). The clinical translation is real: in the randomised phase II COAST study of 189 patients with unresectable stage III non-small-cell lung cancer, durvalumab plus oleclumab gave a confirmed objective response rate of 30.0% against 17.9% for durvalumab alone, with a progression-free survival hazard ratio of 0.44 ([PMID:35452273](https://pubmed.ncbi.nlm.nih.gov/35452273/)), and the combination moved into the phase III PACIFIC-9 trial ([PMID:39023287](https://pubmed.ncbi.nlm.nih.gov/39023287/)).

That is a `treatment` class of the **target** kind. Confidence is `moderate` rather than `high` for one reason only: the strongest clinical evidence is a randomised phase II and the phase III has not reported, so the drug is trialled rather than approved. Nothing in that body of work is evidence of a somatic driver event in NT5E — no recurrent mutation, hotspot or focal amplification is reported anywhere in it, and the mechanism throughout is enzyme expression by tumour cells and by stromal and immune cells in the microenvironment. `onco` is therefore **not** recorded for this group: the old file's own argument said why.

The counter-evidence is about direction and compartment, and it belongs to the expression claim rather than to the target claim. In 472 primary invasive breast cancers, CD73 expression in tumour-infiltrating lymphocytes was higher in ER/PR-negative and HER2-positive disease, and in HER2-positive patients it was associated with lower stage and better disease-free survival ([PMID:40887727](https://pubmed.ncbi.nlm.nih.gov/40887727/)) — the opposite sign to the oncogene reading, turning on which compartment expresses the enzyme.

Outside oncology, the gene's established Mendelian phenotype says what NT5E loss means: biallelic NT5E mutations cause calcification of joints and arteries ([PMID:26178434](https://pubmed.ncbi.nlm.nih.gov/26178434/)), which can present as intermittent claudication and chronic limb-threatening ischaemia ([PMID:32522903](https://pubmed.ncbi.nlm.nih.gov/32522903/)). **That is a vascular disease, not a tumour syndrome, so `germline` is not a class for this gene** — the inherited phenotype has to be neoplastic for that class to apply, and here it is not.

### Haematological — treatment (resistance determinant), low confidence

No panel in this repository lists NT5E in the haematological group, but the literature was searched rather than assumed empty, and it is not. In chronic lymphocytic leukaemia, CD39 is widely expressed in lymph nodes while CD73 is restricted to proliferation centres and is highest on Ki-67-positive cells; CD73 expression occurs in 97 of 299 (32%) CLL patients in peripheral blood and pairs with CD38 and ZAP-70, and the CD73-generated adenosine acting on constitutively expressed A2A receptors raises cytoplasmic cAMP, inhibits chemotaxis and **limits spontaneous and drug-induced apoptosis** of CLL cells ([PMID:21998208](https://pubmed.ncbi.nlm.nih.gov/21998208/)).

Protection from drug-induced death is a `treatment` role of the **resistance-determinant** kind. Confidence is `low`: this is one ex vivo and immunohistochemical study with no trial behind it in this disease, and no haematological driver claim is made or supported.

### Paediatric — no driver role supported, low confidence

Paediatric reporting carries the adult class and the adult event into childhood cancer, and the one paediatric functional experiment points the other way. Human medulloblastoma D283 cells transfected to overexpress ecto-5'-nucleotidase formed *smaller* xenograft tumours than vector controls, with a reduced proliferative index, lower vascularisation, more differentiation and increased active caspase-3, and the authors conclude the enzyme may be a favourable prognostic marker ([PMID:26491983](https://pubmed.ncbi.nlm.nih.gov/26491983/)). In paediatric B-cell precursor acute lymphoblastic leukaemia, CD73 is a flow-cytometry marker — aberrantly overexpressed relative to normal B-cell precursors in 66% of 108 patients at diagnosis and stable through early therapy, which makes it useful for minimal residual disease detection ([PMID:29530508](https://pubmed.ncbi.nlm.nih.gov/29530508/)). That is a surface immunophenotype, not a driver event.

The class is `none`: reviewed, and the evidence supports no driver role in childhood cancer. The childhood pan-cancer landscape across 961 tumours and 24 molecular cancer types shows how far the paediatric significantly-mutated-gene list diverges from the adult one ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)); carrying an adult call across is the error this skill exists to catch, and here the only paediatric experiment contradicts it.

## Events

### amplification — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. No publication reporting focal NT5E or CD73 amplification in any human cancer was found.

This is the only flag the paediatric panel sets and one of two the adult panels set, and nothing addresses it. Re-run on 2026-12-08: `NT5E[Title] AND (amplification[Title] OR copy number[Title] OR driver[Title] OR somatic[Title])` returns **zero** records, and `CD73[Title] AND amplification[Title]` returns exactly one — a 1991 paper on amplification of *T-cell activation* by CD73 engagement, not of the gene. The CD73 literature that does exist is about how much enzyme is present, not how many copies of the gene there are, and raised CD73 is transcriptionally and microenvironmentally driven throughout the work cited above.

`untested` rather than `refuting`: nobody has looked at NT5E copy number and published a negative result either. But a flag that no publication supports, on a gene whose entire mechanism operates through expression, should not be reported as a driver event.

### expression — mixed (moderate)

Groups: adult_solid

**Supporting**

- CD73 is overexpressed in various cancer types and CD73-generated adenosine promotes tumour growth and metastasis through paracrine and autocrine action on tumour cells, endothelium and immune cells — [PMID:23125525](https://pubmed.ncbi.nlm.nih.gov/23125525/)
- Anti-CD73 antibody therapy delayed primary tumour growth and inhibited spontaneous lung metastasis in immune-competent mice, and CD73 knockdown in tumour cells reproduced the effect — [PMID:20080644](https://pubmed.ncbi.nlm.nih.gov/20080644/)
- Blocking CD73 with oleclumab on top of durvalumab raised confirmed ORR from 17.9% to 30.0% and improved PFS (HR 0.44) in randomised phase II — the strongest evidence that CD73 activity matters clinically in an adult solid tumour — [PMID:35452273](https://pubmed.ncbi.nlm.nih.gov/35452273/)

**Refuting**

- Ecto-5'-nucleotidase overexpression *reduced* xenograft growth of human medulloblastoma cells, with lower proliferation and vascularisation, more differentiation and increased apoptosis — [PMID:26491983](https://pubmed.ncbi.nlm.nih.gov/26491983/)
- In 472 breast cancers, CD73 expression in tumour-infiltrating lymphocytes was associated with lower stage and better disease-free survival in the HER2-positive subgroup — [PMID:40887727](https://pubmed.ncbi.nlm.nih.gov/40887727/)

What divides the columns is compartment and context, not quality. The supporting work measures CD73 on tumour cells and in the microenvironment of immune-competent adult carcinomas; the refuting work measures it in an immunodeficient paediatric brain tumour model and in lymphocytes rather than tumour cells. A single gene-level `expression` flag cannot encode that distinction, so a high-CD73 call in an adult solid tumour is a reasonable biomarker observation and not a driver finding — and in a paediatric tumour it may mean the opposite of what the flag implies. **This event, not the whole gene, is where the mixed signal lives.**

## Evidence against

Searched deliberately, and the counter-evidence is substantial rather than absent. Aliases were looked up, not recalled: NCBI Gene record 4907 gives CALJA, CD73, E5NT, NT, NT5, NTE, eN and eNT, and places NT5E at 6q14.3 ([NCBI Gene 4907](https://www.ncbi.nlm.nih.gov/gene/4907), re-read 2026-12-08).

| Alias searched | What it yielded |
| --- | --- |
| `NT5E` | The Mendelian calcification literature; nothing on somatic driver status |
| `CD73` | The bulk of the field — immuno-oncology, expression and inhibitor work, plus the CLL adenosine axis |
| `E5NT`, `eN`, `eNT`, `ecto-5'-nucleotidase` | Enzyme-activity, expression and inhibitor-chemistry studies of the same biology, including the medulloblastoma xenograft result an `NT5E`-only search would have missed |
| `CALJA` | The vascular calcification disease literature (non-neoplastic) |
| `NT`, `NT5`, `NTE` | Too generic to be informative; no gene-specific cancer records added |

On the driver question specifically, `NT5E[Title] AND (driver[Title] OR oncogene[Title] OR mutation[Title])` returns a handful of records and every one is about calcification of joints and arteries. The Lawrence 2013 artefact test ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) cannot be applied in the usual way because **no recurrence claim was found to test** — whatever put NT5E on these panels is not visible in the literature as a mutation analysis.

On the mode-of-action question the answer is the inverse of the usual one: the ONCO call is not masking loss of function, it is masking a therapeutic role. The oncogenic effect is immunological and extracellular rather than cell-intrinsic and genomic, and in at least two published settings it runs the other way.

## Sources

PubMed citations resolved through PubMed; [PMID:21998208](https://pubmed.ncbi.nlm.nih.gov/21998208/) was resolved on 2026-12-08 and the remainder on 2026-12-02 and 2026-12-03, with titles, journals, years and DOIs as the API returned them. The NCBI Gene record was read through the E-utilities API on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Anti-CD73 antibody therapy inhibits breast tumor growth and metastasis. *PNAS* | 2010 | [PMID:20080644](https://pubmed.ncbi.nlm.nih.gov/20080644/) · [doi](https://doi.org/10.1073/pnas.0908801107) |
| 2 | COAST: An Open-Label, Phase II, Multidrug Platform Study of Durvalumab Alone or in Combination With Oleclumab or Monalizumab in Patients With Unresectable, Stage III Non-Small-Cell Lung Cancer. *J Clin Oncol* | 2022 | [PMID:35452273](https://pubmed.ncbi.nlm.nih.gov/35452273/) · [doi](https://doi.org/10.1200/JCO.22.00227) |
| 3 | PACIFIC-9: Phase III trial of durvalumab + oleclumab or monalizumab in unresectable stage III non-small-cell lung cancer. *Future Oncol* | 2024 | [PMID:39023287](https://pubmed.ncbi.nlm.nih.gov/39023287/) · [doi](https://doi.org/10.1080/14796694.2024.2354160) |
| 4 | CD73-generated adenosine: orchestrating the tumor-stroma interplay to promote cancer growth. *J Biomed Biotechnol* | 2012 | [PMID:23125525](https://pubmed.ncbi.nlm.nih.gov/23125525/) · [doi](https://doi.org/10.1155/2012/485156) |
| 5 | CD73-generated extracellular adenosine in chronic lymphocytic leukemia creates local conditions counteracting drug-induced cell death. *Blood* | 2011 | [PMID:21998208](https://pubmed.ncbi.nlm.nih.gov/21998208/) · [doi](https://doi.org/10.1182/blood-2011-08-374728) |
| 6 | Ecto-5'-Nucleotidase Overexpression Reduces Tumor Growth in a Xenograph Medulloblastoma Model. *PLoS One* | 2015 | [PMID:26491983](https://pubmed.ncbi.nlm.nih.gov/26491983/) · [doi](https://doi.org/10.1371/journal.pone.0140996) |
| 7 | CD39 and CD73 Expression in Breast Cancer: CD73 as a Favorable Prognostic Factor in HER2-Positive Tumors. *J Breast Cancer* | 2025 | [PMID:40887727](https://pubmed.ncbi.nlm.nih.gov/40887727/) · [doi](https://doi.org/10.4048/jbc.2025.0040) |
| 8 | Differential expression of CD73, CD86 and CD304 in normal vs. leukemic B-cell precursors and their utility as stable minimal residual disease markers in childhood B-cell precursor acute lymphoblastic leukemia. *J Immunol Methods* | 2019 | [PMID:29530508](https://pubmed.ncbi.nlm.nih.gov/29530508/) · [doi](https://doi.org/10.1016/j.jim.2018.03.005) |
| 9 | Calcification of joints and arteries: second report with novel NT5E mutations and expansion of the phenotype. *J Hum Genet* | 2015 | [PMID:26178434](https://pubmed.ncbi.nlm.nih.gov/26178434/) · [doi](https://doi.org/10.1038/jhg.2015.85) |
| 10 | NT5E Genetic Mutation Is a Rare But Important Cause of Intermittent Claudication and Chronic Limb-Threatening Ischemia. *Circ J* | 2020 | [PMID:32522903](https://pubmed.ncbi.nlm.nih.gov/32522903/) · [doi](https://doi.org/10.1253/circj.CJ-20-0153) |
| 11 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 12 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 13 | NCBI Gene — NT5E (Gene ID 4907) | — | [ncbi.nlm.nih.gov/gene/4907](https://www.ncbi.nlm.nih.gov/gene/4907) |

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
  "aliases_source": "NCBI Gene GeneID:4907 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "NT5E (CD73) is cancer-associated as a therapeutic target rather than as a driver: adding the anti-CD73 antibody oleclumab to durvalumab raised confirmed ORR from 17.9% to 30.0% with a PFS hazard ratio of 0.44 in randomised phase II, and anti-CD73 therapy blocks metastasis in immune-competent mice. No publication reports focal NT5E amplification in any human cancer, which is the one event all five panels flag, and the direction of the expression effect is context-dependent, so the mixed signal sits in the expression claim rather than in whether the gene belongs on a panel.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "non-small-cell lung carcinoma",
        "breast carcinoma"
      ],
      "note": "Treatment role of the target kind: CD73 is blocked by oleclumab, which improved response rate and progression-free survival on top of durvalumab in randomised phase II and has moved into phase III, with supporting antibody and knockdown work in immune-competent mice. No somatic driver event in NT5E is reported anywhere in that literature, so onco is not recorded; confidence is moderate because the strongest clinical evidence is a randomised phase II and the phase III has not reported."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "chronic lymphocytic leukaemia"
      ],
      "note": "Treatment role of the resistance-determinant kind: CD73 is expressed in 32% of CLL patients and the adenosine it generates acts on A2A receptors to limit spontaneous and drug-induced apoptosis of CLL cells. Confidence is low because this rests on one ex vivo and immunohistochemical study with no trial behind it, and no haematological driver claim is supported."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "medulloblastoma"
      ],
      "note": "Reviewed, and no driver role is supported: paediatric reporting carries the adult ONCO class and the amplification event into childhood cancer, and the one paediatric functional experiment runs the other way, with ecto-5'-nucleotidase overexpression reducing medulloblastoma xenograft growth. CD73 in paediatric B-ALL is a flow-cytometry MRD marker, not a driver event or a therapy selector."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting focal NT5E or CD73 amplification in any human cancer was found; a re-run title search for NT5E with amplification, copy number, driver or somatic returns nothing. Raised CD73 in tumours is transcriptionally and microenvironmentally driven throughout the literature, so copy number is unlikely to be the right event for this gene."
    },
    {
      "event": "expression",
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
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "not in NCG",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "absent",
      "role": "",
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cacao",
      "status": "absent",
      "role": "",
      "detail": "no entry in cacao.grch38.bed (all four entry kinds)",
      "url": "https://github.com/sigven/cacao",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cpsr",
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
      "url": "https://sigven.github.io/cpsr/articles/virtual_panels.html",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier2",
      "status": "absent",
      "role": "",
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "az300",
      "status": "unchecked",
      "role": "",
      "detail": "no public per-gene list under a stable URL",
      "url": "",
      "checked_on": ""
    },
    {
      "resource": "familial_cancer",
      "status": "unchecked",
      "role": "",
      "detail": "no public per-gene list under a stable URL",
      "url": "",
      "checked_on": ""
    },
    {
      "resource": "oncokb",
      "status": "listed",
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "Not on the panel's gene list (OncoKB list's MSK-IMPACT column)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "Not on the panel's gene list (OncoKB list's MSK-HEME column)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "pmcc_ccp",
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
      "url": "https://www.petermac.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "illumina_ts500",
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
      "url": "https://emea.illumina.com/products/by-type/clinical-research-products/trusight-oncology-500.html",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "tempus",
      "status": "unchecked",
      "role": "",
      "detail": "no public per-gene list under a stable URL",
      "url": "https://www.tempus.com/oncology/genomic-profiling/",
      "checked_on": ""
    },
    {
      "resource": "foundation_one",
      "status": "absent",
      "role": "",
      "detail": "Not on the panel's gene list (OncoKB list's FOUNDATION ONE column)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "Not on the panel's gene list (OncoKB list's FOUNDATION ONE HEME column)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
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
      "id": "PMID:21998208",
      "type": "publication",
      "title": "CD73-generated extracellular adenosine in chronic lymphocytic leukemia creates local conditions counteracting drug-induced cell death.",
      "journal": "Blood",
      "year": 2011,
      "pmid": "21998208",
      "doi": "10.1182/blood-2011-08-374728",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21998208/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    }
  ]
}
```
