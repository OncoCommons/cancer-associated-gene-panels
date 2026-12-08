# AIP — evidence as a cancer driver

AIP encodes the aryl-hydrocarbon-receptor-interacting protein, a co-chaperone of HSP90. As a **germline** tumour suppressor it is beyond serious doubt: heterozygous loss-of-function variants cause pituitary adenoma predisposition, principally growth-hormone-secreting adenomas presenting in childhood, adolescence or early adult life, and this has been replicated in independent cohorts in Finland, France, the UK, Australia/New Zealand and China. The panels in this repository get that part right. What they also claim is harder to defend: Hartwig_AS 3.0.0 — the only panel that lists AIP in adult solid tumours, and the version in which it was added — turns on the full somatic suite, `reportSomaticHotspot`, `reportMissense`, `reportNonsense`, `reportSplice`, `reportDisruption` and `reportDeletion`. Somatic AIP events are very sparsely documented outside one unusual tumour type (hibernoma), no AIP somatic hotspot has been described, and a 766-patient study of sporadic pituitary adenomas found no biallelic AIP defects at all. The single most important caveat: the evidence here is germline evidence, and it is being used to justify somatic reporting flags.

**Verdict:** `established` · **Reviewed:** 2026-12-02 · **Panels listing it:** 2

## Panel claims

`gene_context.py` finds AIP in two cancer type groups. Both call it TSG + germline and agree on the class; they disagree sharply about how much somatic reporting that justifies.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 3.0.0 | Germline, TSG | hotspot, missense, truncating, disruption, deletion, germline |
| `paediatric` | ITCC_PEAD 1.0.0 | Germline, TSG | germline |

AIP appears in no other Hartwig version and not in TSO500_AS 2.3.0, so 3.0.0 is where it entered the adult solid panel. The ITCC paediatric panel is the more conservative of the two: germline reporting only, with `ANY` thresholds, and no somatic flags.

## Gene class by cancer type

### Adult solid tumours — TSG + germline (high confidence for germline, low for somatic)

The founding observation is a population-based series from Northern Finland in which two AIP germline mutations accounted for 16% of all patients diagnosed with growth-hormone-secreting pituitary adenomas and 40% of those diagnosed before the age of 35, with the authors describing AIP as a low-penetrance tumour susceptibility gene [PMID:16728643](https://pubmed.ncbi.nlm.nih.gov/16728643/). Independent prospective cohorts replicate it: 443 patients with apparently sporadic pituitary adenomas at a single French referral centre, screened across the entire AIP coding sequence with a subgroup also screened for large deletions and duplications [PMID:22319033](https://pubmed.ncbi.nlm.nih.gov/22319033/); 96 germline AIP-mutation carriers across 36 referral departments internationally, predominantly young and male, with first symptoms occurring in childhood or adolescence in half the cohort [PMID:20685857](https://pubmed.ncbi.nlm.nih.gov/20685857/); and 181 Han Chinese patients with sporadic acromegaly or pituitary gigantism with onset at or before 45 [PMID:38851643](https://pubmed.ncbi.nlm.nih.gov/38851643/). OncoKB carries AIP as ONCOGENE_AND_TSG ([OncoKB, read 2026-12-02](https://www.oncokb.org/gene/AIP)).

Somatic AIP evidence in adult solid tumours is confined almost entirely to hibernoma, a benign brown-fat tumour. There, translocations involving 11q13 produce concomitant somatic deletions of AIP and MEN1, which sit 3 Mb apart, with low expression of both and the authors concluding that joint loss is pathogenetically essential [PMID:21078971](https://pubmed.ncbi.nlm.nih.gov/21078971/); silencing AIP in human brown pre-adipocyte and white fat cell lines induced the brown-fat marker UCP1, and concurrent AIP loss was always accompanied by brown-fat morphology [PMID:28722204](https://pubmed.ncbi.nlm.nih.gov/28722204/). That is good evidence for somatic AIP deletion in one rare entity, and almost nothing for the rest.

### Haematological — not reviewed

No panel in this repository lists AIP in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that AIP has no haematological role.

### Paediatric — TSG + germline (high confidence)

This is the group where the germline call is strongest, and the paediatric panel's germline-only flag set matches it. AIP mutation carriers present young: in the international cohort, first symptoms occurred in childhood or adolescence in 50% of cases [PMID:20685857](https://pubmed.ncbi.nlm.nih.gov/20685857/). A dedicated paediatric screen of children and adolescents with pituitary adenomas found three AIP mutations (p.Gln307ProfsX104, p.Pro114fsX, p.Lys241X — all truncating) among the growth-hormone- or prolactin-secreting cases, plus one in 74 Cushing disease patients [PMID:20507346](https://pubmed.ncbi.nlm.nih.gov/20507346/). A large Polynesian kindred carrying germline R271W had three affected individuals who presented with or first developed symptoms of a pituitary macroadenoma in late childhood or adolescence, one a 15-year-old with incipient gigantism [PMID:19684062](https://pubmed.ncbi.nlm.nih.gov/19684062/). This is one of the relatively few genes where the paediatric evidence is as strong as the adult evidence rather than borrowed from it.

ClinGen has published no gene-disease validity curation for AIP: the page states that "ClinGen has not yet published curations for AIP (HGNC:358)" and shows zero Gene-Disease Validity Classifications, while noting the gene is in scope or under active curation ([ClinGen, read 2026-12-02](https://search.clinicalgenome.org/kb/genes/HGNC:358)). The absence is procedural, not a negative finding.

## Events

### germline — supporting (high)

Flags: `reportGermlineVariant`, `reportGermlineHotspot`, `reportGermlineDisruption`, `reportGermlineDeletion`, `reportGermlineAmplification` · Groups: adult_solid, paediatric

**Supporting**

- Pituitary adenoma predisposition caused by germline mutations in the AIP gene *Science* 2006 — [PMID:16728643](https://pubmed.ncbi.nlm.nih.gov/16728643/)
- Germline AIP mutations in apparently sporadic pituitary adenomas: prevalence in a prospective single-center cohort of 443 patients *JCEM* 2012 — [PMID:22319033](https://pubmed.ncbi.nlm.nih.gov/22319033/)
- Clinical characteristics and therapeutic responses in patients with germ-line AIP mutations and pituitary adenomas: an international collaborative study *JCEM* 2010 — [PMID:20685857](https://pubmed.ncbi.nlm.nih.gov/20685857/)
- The role of germline AIP, MEN1, PRKAR1A, CDKN1B and CDKN2C mutations in causing pituitary adenomas in a large cohort of children, adolescents, and patients with genetic syndromes *Clinical Genetics* 2010 — [PMID:20507346](https://pubmed.ncbi.nlm.nih.gov/20507346/)
- Aggressive pituitary adenomas occurring in young patients in a large Polynesian kindred with a germline R271W mutation in the AIP gene *EJE* 2009 — [PMID:19684062](https://pubmed.ncbi.nlm.nih.gov/19684062/)

**Refuting**

- None found for the germline claim itself. Prevalence in unselected sporadic series is low (see *missense* below), which bears on yield rather than on validity.

The germline flag is the best-supported claim either panel makes about this gene, in both the adult and the paediatric group. Note that `reportGermlineDeletion=WILDTYPE_LOST` in Hartwig 3.0.0 is consistent with two-hit tumour suppressor behaviour, and that large AIP deletions and duplications are real enough to have been screened for explicitly [PMID:22319033](https://pubmed.ncbi.nlm.nih.gov/22319033/).

### deletion — supporting (moderate)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- Concomitant deletions of tumor suppressor genes MEN1 and AIP are essential for the pathogenesis of the brown fat tumor hibernoma *PNAS* 2010 — [PMID:21078971](https://pubmed.ncbi.nlm.nih.gov/21078971/)
- Loss of the tumour suppressor gene AIP mediates the browning of human brown fat tumours *Journal of Pathology* 2017 — [PMID:28722204](https://pubmed.ncbi.nlm.nih.gov/28722204/)

**Refuting**

- None found.

Moderate rather than high because the evidence comes from one benign tumour type. A somatic AIP deletion is a real and interpretable event, but in practice it will arrive as part of an 11q13 loss that also takes MEN1, and the hibernoma literature says both genes matter. A pan-solid-tumour deletion flag rests on a narrower base than its scope implies.

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- Aggressive pituitary adenomas occurring in young patients in a large Polynesian kindred with a germline R271W mutation in the AIP gene *EJE* 2009 — [PMID:19684062](https://pubmed.ncbi.nlm.nih.gov/19684062/)
- Germline AIP variants in sporadic young acromegaly and pituitary gigantism: clinical and genetic insights from a Han Chinese cohort *Endocrine* 2024 — [PMID:38851643](https://pubmed.ncbi.nlm.nih.gov/38851643/)

**Refuting**

- Low rate of germline AIP mutations in patients with apparently sporadic pituitary adenomas before the age of 40: a single-centre adult cohort *EJE* 2014 — [PMID:25184284](https://pubmed.ncbi.nlm.nih.gov/25184284/)
- Very low frequency of germline GPR101 genetic variation and no biallelic defects with AIP in a large cohort of patients with sporadic pituitary adenomas *EJE* 2016 — [PMID:26792934](https://pubmed.ncbi.nlm.nih.gov/26792934/)

Mixed, and the split is not about whether AIP missense variants matter but about *which* missense variants and in which context. Pathogenic missense alleles exist and segregate with aggressive disease (R271W). But the rate in unselected sporadic adenomas under 40 is low, and in 766 unselected sporadic pituitary adenomas of all histotypes no biallelic AIP defects were found. Reporting a somatic AIP missense variant in an arbitrary adult solid tumour has no published interpretation behind it; most AIP missense variants are classified as uncertain in the germline setting, and nothing resolves them in the somatic one.

### truncating — mixed (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- The role of germline AIP, MEN1, PRKAR1A, CDKN1B and CDKN2C mutations in causing pituitary adenomas in a large cohort of children, adolescents, and patients with genetic syndromes *Clinical Genetics* 2010 — [PMID:20507346](https://pubmed.ncbi.nlm.nih.gov/20507346/)
- Pituitary adenoma predisposition caused by germline mutations in the AIP gene *Science* 2006 — [PMID:16728643](https://pubmed.ncbi.nlm.nih.gov/16728643/)

**Refuting**

- Very low frequency of germline GPR101 genetic variation and no biallelic defects with AIP in a large cohort of patients with sporadic pituitary adenomas *EJE* 2016 — [PMID:26792934](https://pubmed.ncbi.nlm.nih.gov/26792934/)

Truncating is unambiguously the right variant class for this gene: the pathogenic alleles are loss-of-function, and the paediatric screen found three frameshift or nonsense variants among its AIP-positive cases. The refutation is about the *somatic* reading of the flag, not the variant class — a cohort of 766 sporadic pituitary adenomas found no biallelic AIP defects, so somatic AIP inactivation is not a common event even in the tumour type AIP is known for.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None directly, though the absence of biallelic AIP defects in 766 sporadic pituitary adenomas [PMID:26792934](https://pubmed.ncbi.nlm.nih.gov/26792934/) argues that recurrent somatic AIP events are not there to be found.

No AIP somatic hotspot has been described in the literature. Pathogenic AIP variants are distributed loss-of-function alleles, which is the opposite of hotspot architecture; recurrent germline founder alleles (R271W, the two Finnish mutations) are recurrent by descent, not by positive somatic selection, and should not be read as hotspots.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None.

The nearest published relative is the 11q13 translocation in hibernoma, but that paper frames the event as a deletion of AIP and MEN1 rather than as breakpoint disruption of the AIP gene body [PMID:21078971](https://pubmed.ncbi.nlm.nih.gov/21078971/). No study of intragenic structural disruption of AIP in tumours was found.

## Evidence against

Searched deliberately: PubMed for AIP with `passenger`, `artefact`, `artifact`, `reappraisal` and `revisited` in the title (no hits); AIP with `somatic`, `heterozygosity`, `tumour suppressor` and `tumor suppressor` in the title (three hits, all cited above); and AIP with `colorectal`, `lymphoma` and `expression` in the title, which surfaced the "double agent" argument for AIP.

The genuine negative findings are two. First, the oncogene-direction reports summarised above, which are weak but real and which explain why a curated database disagrees with the panels. Second — and more directly relevant to what these panels do — the finding that somatic AIP inactivation is essentially absent even in pituitary adenoma: no biallelic AIP defects were detected in 766 unselected sporadic pituitary adenomas of all histotypes [PMID:26792934](https://pubmed.ncbi.nlm.nih.gov/26792934/), and the rate of germline AIP mutations in apparently sporadic adenomas before age 40 is low [PMID:25184284](https://pubmed.ncbi.nlm.nih.gov/25184284/). AIP earns its place on a panel as a germline predisposition gene. The somatic flags in Hartwig_AS 3.0.0 are not supported by anything this review could find, with the single exception of deletion in hibernoma.

No publication arguing that AIP is not a cancer gene was found; the germline evidence is not seriously disputed by anyone.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Pituitary adenoma predisposition caused by germline mutations in the AIP gene *Science* | 2006 | [PMID:16728643](https://pubmed.ncbi.nlm.nih.gov/16728643/) · [doi](https://doi.org/10.1126/science.1126100) |
| 2 | Germline AIP mutations in apparently sporadic pituitary adenomas: prevalence in a prospective single-center cohort of 443 patients *The Journal of Clinical Endocrinology and Metabolism* | 2012 | [PMID:22319033](https://pubmed.ncbi.nlm.nih.gov/22319033/) · [doi](https://doi.org/10.1210/jc.2011-2291) |
| 3 | Clinical characteristics and therapeutic responses in patients with germ-line AIP mutations and pituitary adenomas: an international collaborative study *The Journal of Clinical Endocrinology and Metabolism* | 2010 | [PMID:20685857](https://pubmed.ncbi.nlm.nih.gov/20685857/) · [doi](https://doi.org/10.1210/jc.2009-2556) |
| 4 | The role of germline AIP, MEN1, PRKAR1A, CDKN1B and CDKN2C mutations in causing pituitary adenomas in a large cohort of children, adolescents, and patients with genetic syndromes *Clinical Genetics* | 2010 | [PMID:20507346](https://pubmed.ncbi.nlm.nih.gov/20507346/) · [doi](https://doi.org/10.1111/j.1399-0004.2010.01406.x) |
| 5 | Aggressive pituitary adenomas occurring in young patients in a large Polynesian kindred with a germline R271W mutation in the AIP gene *European Journal of Endocrinology* | 2009 | [PMID:19684062](https://pubmed.ncbi.nlm.nih.gov/19684062/) · [doi](https://doi.org/10.1530/EJE-09-0406) |
| 6 | Germline AIP variants in sporadic young acromegaly and pituitary gigantism: clinical and genetic insights from a Han Chinese cohort *Endocrine* | 2024 | [PMID:38851643](https://pubmed.ncbi.nlm.nih.gov/38851643/) · [doi](https://doi.org/10.1007/s12020-024-03898-x) |
| 7 | Low rate of germline AIP mutations in patients with apparently sporadic pituitary adenomas before the age of 40: a single-centre adult cohort *European Journal of Endocrinology* | 2014 | [PMID:25184284](https://pubmed.ncbi.nlm.nih.gov/25184284/) · [doi](https://doi.org/10.1530/EJE-14-0426) |
| 8 | Very low frequency of germline GPR101 genetic variation and no biallelic defects with AIP in a large cohort of patients with sporadic pituitary adenomas *European Journal of Endocrinology* | 2016 | [PMID:26792934](https://pubmed.ncbi.nlm.nih.gov/26792934/) · [doi](https://doi.org/10.1530/EJE-15-1044) |
| 9 | Concomitant deletions of tumor suppressor genes MEN1 and AIP are essential for the pathogenesis of the brown fat tumor hibernoma *PNAS* | 2010 | [PMID:21078971](https://pubmed.ncbi.nlm.nih.gov/21078971/) · [doi](https://doi.org/10.1073/pnas.1013512107) |
| 10 | Loss of the tumour suppressor gene AIP mediates the browning of human brown fat tumours *The Journal of Pathology* | 2017 | [PMID:28722204](https://pubmed.ncbi.nlm.nih.gov/28722204/) · [doi](https://doi.org/10.1002/path.4945) |
| 11 | AIP: A double agent? The tissue-specific role of AIP as a tumour suppressor or as an oncogene *British Journal of Cancer* | 2022 | [PMID:36064587](https://pubmed.ncbi.nlm.nih.gov/36064587/) · [doi](https://doi.org/10.1038/s41416-022-01964-7) |
| 12 | DIFFERENTIAL EXPRESSION PATTERN OF AIP, UCKL1, AND PKN1 GENES IN PROSTATE CANCER PATIENTS *Experimental Oncology* | 2022 | [PMID:35548962](https://pubmed.ncbi.nlm.nih.gov/35548962/) · [doi](https://doi.org/10.32471/exp-oncology.2312-8852.vol-44-no-1.17380) |
| 13 | Differential expression patterns of AIP, UCKL1, and PKN1 genes in breast cancer of different molecular subtypes *Experimental Oncology* | 2021 | [PMID:34967537](https://pubmed.ncbi.nlm.nih.gov/34967537/) · [doi](https://doi.org/10.32471/exp-oncology.2312-8852.vol-43-no-4.17067) |
| 14 | Pathogenic Germline Variants in 10,389 Adult Cancers *Cell* | 2018 | [PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/) · [doi](https://doi.org/10.1016/j.cell.2018.03.039) |
| 15 | OncoKB — AIP, geneType ONCOGENE_AND_TSG, no therapeutic level | — | [oncokb.org](https://www.oncokb.org/gene/AIP) |
| 16 | ClinGen — AIP (HGNC:358): no published curations, 0 gene-disease validity classifications | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/genes/HGNC:358) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AIP",
  "hgnc_id": "HGNC:358",
  "aliases": [
    "XAP2",
    "ARA9",
    "FKBP16",
    "FKBP37"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "established",
  "summary": "AIP is an established germline tumour suppressor: heterozygous loss-of-function variants cause pituitary adenoma predisposition, replicated across independent cohorts and presenting in childhood or early adulthood. The somatic flags Hartwig_AS 3.0.0 adds are far less supported — somatic AIP deletion is documented only in hibernoma, no somatic hotspot exists, and 766 sporadic pituitary adenomas showed no biallelic AIP defects.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "pituitary adenoma (somatotropinoma)",
        "hibernoma"
      ],
      "note": "Germline loss-of-function AIP accounts for 16% of GH-secreting pituitary adenomas and 40% of those diagnosed before 35 in a population-based Finnish series, replicated in prospective cohorts of 443 and 766 patients. Confidence is high for the germline tumour suppressor call and low for any somatic one outside hibernoma."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists AIP in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that AIP has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "pituitary adenoma",
        "pituitary gigantism"
      ],
      "note": "One of the few genes where paediatric evidence stands on its own rather than being carried over: first symptoms occurred in childhood or adolescence in 50% of an international cohort of 96 carriers, and a dedicated paediatric screen found three truncating AIP variants among children with GH- or prolactin-secreting adenomas."
    }
  ],
  "events": [
    {
      "event": "germline",
      "panel_columns": [
        "reportGermlineVariant",
        "reportGermlineHotspot",
        "reportGermlineDisruption",
        "reportGermlineDeletion",
        "reportGermlineAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:16728643",
        "PMID:22319033",
        "PMID:20685857",
        "PMID:20507346",
        "PMID:19684062"
      ],
      "refuting": [],
      "note": "The best-supported claim either panel makes about this gene, in both groups. reportGermlineDeletion=WILDTYPE_LOST matches two-hit tumour suppressor behaviour, and large AIP deletions and duplications are real enough to have been screened for explicitly. reportGermlineAmplification=TRUE is the exception and has no published basis."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:21078971",
        "PMID:28722204"
      ],
      "refuting": [],
      "note": "Somatic AIP deletion is documented in hibernoma, where 11q13 rearrangement deletes AIP together with MEN1 and joint loss is pathogenetically essential. Moderate rather than high because the evidence comes from one rare benign entity, and the deletion will usually also take MEN1."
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
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:20507346",
        "PMID:16728643"
      ],
      "refuting": [
        "PMID:26792934"
      ],
      "note": "Truncating is the correct variant class for AIP — the pathogenic alleles are loss-of-function and frameshift and nonsense variants recur in carriers. The refutation is about the somatic reading of the flag: no biallelic AIP defects were found in 766 sporadic pituitary adenomas, so somatic AIP inactivation is uncommon even in the tumour type AIP is known for."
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
      "confidence": "low",
      "supporting": [
        "PMID:19684062",
        "PMID:38851643"
      ],
      "refuting": [
        "PMID:25184284",
        "PMID:26792934"
      ],
      "note": "Pathogenic AIP missense alleles exist and segregate with aggressive young-onset disease (R271W), but rates in unselected sporadic series are low and most AIP missense variants remain of uncertain significance. A somatic AIP missense call in an arbitrary adult solid tumour has no published interpretation."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No AIP somatic hotspot has been described. Pathogenic AIP variants are distributed loss-of-function alleles, the opposite of hotspot architecture; the recurrent founder alleles are recurrent by descent, not by somatic selection, and should not be read as hotspots."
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
      "note": "The nearest published relative is the 11q13 translocation in hibernoma, but that work frames the event as deletion of AIP and MEN1 rather than breakpoint disruption of the AIP gene body. No study of intragenic structural disruption of AIP in tumours was found."
    }
  ],
  "panel_claims": {
    "gene": "AIP",
    "panels": [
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
          "germline",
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
          },
          {
            "event": "germline",
            "label": "Germline predisposition variant",
            "columns": {
              "reportGermlineVariant": "VARIANT_NOT_LOST",
              "reportGermlineHotspot": "VARIANT_NOT_LOST",
              "reportGermlineDisruption": "VARIANT_NOT_LOST",
              "reportGermlineDeletion": "WILDTYPE_LOST",
              "reportGermlineAmplification": "TRUE"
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
          "hartwig-wgts-panel-3.0.0"
        ],
        "classes": [
          "germline",
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion",
          "germline"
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
      "id": "PMID:16728643",
      "type": "publication",
      "title": "Pituitary adenoma predisposition caused by germline mutations in the AIP gene.",
      "journal": "Science (New York, N.Y.)",
      "year": 2006,
      "pmid": "16728643",
      "doi": "10.1126/science.1126100",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16728643/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:22319033",
      "type": "publication",
      "title": "Germline AIP mutations in apparently sporadic pituitary adenomas: prevalence in a prospective single-center cohort of 443 patients.",
      "journal": "The Journal of clinical endocrinology and metabolism",
      "year": 2012,
      "pmid": "22319033",
      "doi": "10.1210/jc.2011-2291",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22319033/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20685857",
      "type": "publication",
      "title": "Clinical characteristics and therapeutic responses in patients with germ-line AIP mutations and pituitary adenomas: an international collaborative study.",
      "journal": "The Journal of clinical endocrinology and metabolism",
      "year": 2010,
      "pmid": "20685857",
      "doi": "10.1210/jc.2009-2556",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20685857/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20507346",
      "type": "publication",
      "title": "The role of germline AIP, MEN1, PRKAR1A, CDKN1B and CDKN2C mutations in causing pituitary adenomas in a large cohort of children, adolescents, and patients with genetic syndromes.",
      "journal": "Clinical genetics",
      "year": 2010,
      "pmid": "20507346",
      "doi": "10.1111/j.1399-0004.2010.01406.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20507346/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:19684062",
      "type": "publication",
      "title": "Aggressive pituitary adenomas occurring in young patients in a large Polynesian kindred with a germline R271W mutation in the AIP gene.",
      "journal": "European journal of endocrinology",
      "year": 2009,
      "pmid": "19684062",
      "doi": "10.1530/EJE-09-0406",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19684062/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:38851643",
      "type": "publication",
      "title": "Germline AIP variants in sporadic young acromegaly and pituitary gigantism: clinical and genetic insights from a Han Chinese cohort.",
      "journal": "Endocrine",
      "year": 2024,
      "pmid": "38851643",
      "doi": "10.1007/s12020-024-03898-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38851643/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25184284",
      "type": "publication",
      "title": "Low rate of germline AIP mutations in patients with apparently sporadic pituitary adenomas before the age of 40: a single-centre adult cohort.",
      "journal": "European journal of endocrinology",
      "year": 2014,
      "pmid": "25184284",
      "doi": "10.1530/EJE-14-0426",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25184284/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26792934",
      "type": "publication",
      "title": "Very low frequency of germline GPR101 genetic variation and no biallelic defects with AIP in a large cohort of patients with sporadic pituitary adenomas.",
      "journal": "European journal of endocrinology",
      "year": 2016,
      "pmid": "26792934",
      "doi": "10.1530/EJE-15-1044",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26792934/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21078971",
      "type": "publication",
      "title": "Concomitant deletions of tumor suppressor genes MEN1 and AIP are essential for the pathogenesis of the brown fat tumor hibernoma.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2010,
      "pmid": "21078971",
      "doi": "10.1073/pnas.1013512107",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21078971/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28722204",
      "type": "publication",
      "title": "Loss of the tumour suppressor gene AIP mediates the browning of human brown fat tumours.",
      "journal": "The Journal of pathology",
      "year": 2017,
      "pmid": "28722204",
      "doi": "10.1002/path.4945",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28722204/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:36064587",
      "type": "publication",
      "title": "AIP: A double agent? The tissue-specific role of AIP as a tumour suppressor or as an oncogene.",
      "journal": "British journal of cancer",
      "year": 2022,
      "pmid": "36064587",
      "doi": "10.1038/s41416-022-01964-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36064587/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:35548962",
      "type": "publication",
      "title": "DIFFERENTIAL EXPRESSION PATTERN OF AIP, UCKL1, AND PKN1 GENES IN PROSTATE CANCER PATIENTS.",
      "journal": "Experimental oncology",
      "year": 2022,
      "pmid": "35548962",
      "doi": "10.32471/exp-oncology.2312-8852.vol-44-no-1.17380",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35548962/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:34967537",
      "type": "publication",
      "title": "Differential expression patterns of AIP, UCKL1, and PKN1 genes in breast cancer of different molecular subtypes.",
      "journal": "Experimental oncology",
      "year": 2021,
      "pmid": "34967537",
      "doi": "10.32471/exp-oncology.2312-8852.vol-43-no-4.17067",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34967537/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29625052",
      "type": "publication",
      "title": "Pathogenic Germline Variants in 10,389 Adult Cancers.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625052",
      "doi": "10.1016/j.cell.2018.03.039",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625052/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:oncokb-AIP",
      "type": "database",
      "title": "OncoKB — AIP, geneType ONCOGENE_AND_TSG, highestSensitiveLevel and highestResistanceLevel both empty (read from the curated gene list on 2026-12-02).",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/AIP",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:clingen-AIP",
      "type": "database",
      "title": "ClinGen — AIP (HGNC:358): \"ClinGen has not yet published curations for AIP\"; 0 gene-disease validity classifications.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/genes/HGNC:358",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
