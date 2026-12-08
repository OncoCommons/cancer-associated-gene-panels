# LATS1 — evidence as a cancer driver

LATS1 is the human homologue of the Drosophila *warts* tumour suppressor and one of the two core kinases of the Hippo pathway, phosphorylating and inactivating the transcriptional co-activators YAP and TAZ. Unlike the other genes in this batch, it is a real tumour suppressor, and the panels' `likelihoodType=TSG` is the right call. The caveats are about *how* it is lost rather than *whether* it matters. In human tumours LATS1 is inactivated mostly by promoter hypermethylation and loss of expression rather than by recurrent coding mutation; a screen of 65 sporadic schwannomas found a single truncating variant; and LATS1 is functionally redundant with LATS2, so the mouse experiments that produce tumours most reliably delete both. The `reportSomaticHotspot` flag has no published hotspot behind it, and the paediatric panel's call is carried over from the adult setting with no paediatric evidence found to support it.

**Verdict:** `likely` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0, TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | truncating, disruption, deletion |

The panels agree with each other on class, which makes this the least contentious gene in the batch. Two things are still worth noting. LATS1 is **absent from Hartwig_AS 5.34** (created 2024-08-26) and present from 2.0.0 (2025-04-10) onwards, so it was *added* rather than dropped — the opposite movement to KRT5, KRTAP5-5 and LMBRD2. And the ITCC paediatric panel sensibly drops `reportSomaticHotspot` and `reportMissense`, keeping only the loss-of-function events; that is the more defensible flag set, and the adult panels would be improved by matching it.

## Gene class by cancer type

### Adult solid tumours — TSG, high confidence

The genetic evidence is old, direct and has not been overturned. `Lats1`-null mice develop soft-tissue sarcomas and ovarian stromal cell tumours, are highly sensitive to carcinogenic treatment, and additionally show pituitary hyperplasia and reproductive endocrine failure [PMID:9988269](https://pubmed.ncbi.nlm.nih.gov/9988269/). Restoring LATS1 to human cancer cells does what a tumour suppressor should: adenoviral LATS1 in MCF-7 breast cancer cells downregulated cyclin A and cyclin B, reduced CDC2 kinase activity, imposed a G2/M block, suppressed anchorage-independent growth in soft agar and tumour formation in nude mice, and induced apoptosis through BAX — all dependent on LATS1 kinase activity [PMID:11850843](https://pubmed.ncbi.nlm.nih.gov/11850843/).

In human tumours the gene is altered, but the dominant route is epigenetic. In 50 human soft tissue sarcomas, 7 had absent or reduced LATS1 expression; of those, one leiomyosarcoma carried allelic loss at 6q23-25.1 together with a missense point mutation, and the remaining six had CpG hypermethylation of the 5' promoter region [PMID:12379777](https://pubmed.ncbi.nlm.nih.gov/12379777/). In renal cell carcinoma, LATS1 expression was reduced in 14 of 30 tumours against 23 of 30 normal kidneys, the 786-O line was 97.5% methylated at the promoter, and demethylation or re-expression downregulated YAP, inhibited proliferation and induced apoptosis and G1 arrest; the same paper notes prior reports of promoter-methylation inactivation of LATS1 in colorectal cancer, head and neck squamous cell carcinoma, astrocytoma and breast cancer [PMID:25270913](https://pubmed.ncbi.nlm.nih.gov/25270913/).

The pathway-level context is a TCGA analysis of 19 Hippo core genes across 9,125 tumours and 33 cancer types, which treats Hippo as a key tumour suppressor pathway and finds its activity best captured by a YAP/TAZ target signature with prognostic power across cancer types; the headline somatic driver events it highlights are YAP and TAZ amplification in squamous cancers rather than LATS1 mutation [PMID:30380420](https://pubmed.ncbi.nlm.nih.gov/30380420/). That is the shape of the field: LATS1 is a tumour suppressor whose loss matters, but it is not a frequently point-mutated one.

The clearest modern causal experiment deletes both kinases. Ablating Lats1 and Lats2 in mature mouse renal epithelium produced metastatic renal cell carcinoma with sarcomatoid histology within three months, dependent on Yap and Taz, slowed by the YAP inhibitor verteporfin; human RCC transcriptomes contained a subset whose signature closely resembled the Lats mutants [PMID:34060480](https://pubmed.ncbi.nlm.nih.gov/34060480/). The redundancy that makes this experiment necessary is the reason a single monoallelic LATS1 event may have no phenotype at all.

### Haematological — not reviewed

No panel in this repository lists LATS1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LATS1 has no haematological role.

### Paediatric — TSG by inheritance from the adult call, low confidence

No publication was found that tests LATS1 as a driver in a paediatric cancer cohort. A title search for LATS1 with neuroblastoma, paediatric, pediatric or childhood returns nothing, and a broader free-text search returns only incidental mentions. LATS1 is not among the findings reported for the 961-tumour pan-cancer analysis of childhood cancers, which identified 149 putative driver genes and emphasised how little the paediatric driver landscape overlaps the adult one [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/).

The honest reading is that ITCC_PEAD's LATS1 entry is an adult call carried across. That is not necessarily wrong — Hippo biology is developmental and there is no positive reason to think LATS1 is irrelevant in children — but it is untested, and the file records it as such rather than borrowing the adult evidence.

There is one adjacent paediatric-relevant germline observation, in nervous system tumours rather than in a childhood cancer cohort: in a Li-Fraumeni family, two members without the TP53 germline mutation who developed peripheral schwannomas carried a germline LATS1 p.R96W variant alongside an MSH4 variant [PMID:25041856](https://pubmed.ncbi.nlm.nih.gov/25041856/).

## Events

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- None found either way. No recurrent somatic LATS1 residue has been published in any tumour type.

`LATS1[Title] AND mutations[Title]` returns exactly one paper, and it is a germline family study [PMID:25041856](https://pubmed.ncbi.nlm.nih.gov/25041856/). A hotspot flag on a kinase that acts as a tumour suppressor is mechanistically odd in any case: recurrent single-residue substitution is the signature of activation, and nothing suggests LATS1 is activated in cancer. This flag is the weakest claim on the adult panels, and the ITCC panel's decision not to set it looks right.

### missense — mixed (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- A missense point mutation in LATS1 was found in a leiomyosarcoma that also carried allelic loss at the LATS1 locus — a classic two-hit configuration [PMID:12379777](https://pubmed.ncbi.nlm.nih.gov/12379777/)
- A germline LATS1 missense variant, p.R96W, segregated with peripheral schwannomas in a Li-Fraumeni family [PMID:25041856](https://pubmed.ncbi.nlm.nih.gov/25041856/)

**Refuting**

- Screening the entire LATS1 coding sequence in 65 sporadic schwannomas, 12 neurofibroma/schwannoma hybrid tumours and 4 cases of schwannomatosis found a single variant in total, a frameshift rather than a missense; the authors conclude LATS1 mutation acts in some inherited schwannomas but "only exceptionally" in sporadic ones [PMID:25041856](https://pubmed.ncbi.nlm.nih.gov/25041856/)

`mixed` is the right word, and the division is between rare-and-real and common-and-reportable. Somatic LATS1 missense exists and can be functional, but it is uncommon enough that the same paper supplies both the supporting and the refuting datapoint. Reporting it is defensible; expecting it is not.

### truncating — supporting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- A single-base deletion at codon 827 in exon 5 of LATS1, creating a stop at codon 835, was found in a spinal schwannoma [PMID:25041856](https://pubmed.ncbi.nlm.nih.gov/25041856/)
- Loss of LATS1 function causes tumours: `Lats1`-null mice develop soft-tissue sarcomas and ovarian stromal cell tumours [PMID:9988269](https://pubmed.ncbi.nlm.nih.gov/9988269/), and conditional deletion of Lats1/2 in renal epithelium produces metastatic RCC [PMID:34060480](https://pubmed.ncbi.nlm.nih.gov/34060480/)
- Restoring LATS1 suppresses growth and tumour formation, confirming the direction of effect [PMID:11850843](https://pubmed.ncbi.nlm.nih.gov/11850843/)

**Refuting**

- None found. The caveat is frequency, not direction: in the one systematic human screen, a truncating variant appeared in 1 of 65 sporadic schwannomas [PMID:25041856](https://pubmed.ncbi.nlm.nih.gov/25041856/)

The direction of this flag is unambiguously correct — truncation of LATS1 is loss of function and loss of LATS1 is tumour-promoting. Confidence is `moderate` rather than `high` only because the human somatic frequency is low and because LATS2 redundancy means a single truncated LATS1 allele need not be sufficient.

### disruption — supporting (low)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- Allelic loss at the LATS1 locus on 6q23-25.1 was detected in a leiomyosarcoma, in combination with a point mutation [PMID:12379777](https://pubmed.ncbi.nlm.nih.gov/12379777/)
- The causal mouse experiments act by genetic ablation of the locus [PMID:9988269](https://pubmed.ncbi.nlm.nih.gov/9988269/), [PMID:34060480](https://pubmed.ncbi.nlm.nih.gov/34060480/)

**Refuting**

- None found.

`low` confidence because no cohort reporting recurrent structural rearrangement of LATS1 in human cancer was found. The support here is inferential: the gene is a tumour suppressor and ablating it causes tumours, so a structural event that disrupts it is interpretable — but nobody has published the disruption as a recurrent human event.

### deletion — supporting (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- Allelic loss of the 6q23-25.1 region containing LATS1 in a human sarcoma with reduced LATS1 expression [PMID:12379777](https://pubmed.ncbi.nlm.nih.gov/12379777/)
- Deletion of Lats1/2 in adult mouse kidney epithelium is sufficient to cause metastatic renal cell carcinoma, dependent on Yap/Taz [PMID:34060480](https://pubmed.ncbi.nlm.nih.gov/34060480/)
- Germline `Lats1` deletion causes soft-tissue sarcomas and ovarian stromal tumours [PMID:9988269](https://pubmed.ncbi.nlm.nih.gov/9988269/)

**Refuting**

- None found.

The most important practical caveat belongs here rather than in the direction: the commonest route to LATS1 inactivation in human tumours is not deletion but promoter hypermethylation and expression loss [PMID:12379777](https://pubmed.ncbi.nlm.nih.gov/12379777/), [PMID:25270913](https://pubmed.ncbi.nlm.nih.gov/25270913/). A DNA-only panel that reports LATS1 deletion will miss most of the LATS1 inactivation that actually occurs. None of the panels sets an expression flag for this gene, and for LATS1 that is a real gap.

## Evidence against

Searched deliberately. Nothing was found arguing that LATS1 is a passenger, and the Lawrence 2013 artefact argument does not apply to it — the support is functional and includes two independent mouse models, not recurrence in a single cohort [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). What the search did turn up is a genuine context-dependence that cuts against a simple "LATS1 loss is bad" reading: in three murine syngeneic tumour models (B16, SCC7 and 4T1), loss of Lats1/2 in the tumour cells **inhibited** tumour growth. The mechanism was immunological — LATS1/2-null tumour cells secrete nucleic-acid-rich extracellular vesicles that induce a type I interferon response through Toll-like receptor signalling, and tumour regression required adaptive immunity [PMID:27912060](https://pubmed.ncbi.nlm.nih.gov/27912060/).

That does not make LATS1 an oncogene. It does mean that in an immunocompetent setting the net effect of LATS1 loss is not a one-way street, and a curator writing clinical interpretation text for a LATS1 loss-of-function call should not promise that it is simply growth-promoting.

The other honest limitation is frequency: the only systematic sequencing screen of LATS1 found in this review covered 65 sporadic schwannomas and 16 related tumours, and found one variant [PMID:25041856](https://pubmed.ncbi.nlm.nih.gov/25041856/). The verdict here is `likely` rather than `established` for that reason — the tumour suppressor identity is secure, but the evidence that somatic LATS1 coding mutation is a recurrent human driver event, which is what a point-mutation flag set asserts, is thin. A reviewer who weighted the mouse genetics and the pathway-level consensus more heavily could reasonably argue for `established`.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session, so the Cancer Gene Census, IntOGen, OncoKB and CIViC entries for LATS1 remain unchecked here.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Mice deficient of Lats1 develop soft-tissue sarcomas, ovarian tumours and pituitary dysfunction. *Nature genetics* | 1999 | [PMID:9988269](https://pubmed.ncbi.nlm.nih.gov/9988269/) · [doi](https://doi.org/10.1038/5965) |
| 2 | Molecular alterations of h-warts/LATS1 tumor suppressor in human soft tissue sarcoma. *Laboratory investigation; a journal of technical methods and pathology* | 2002 | [PMID:12379777](https://pubmed.ncbi.nlm.nih.gov/12379777/) · [doi](https://doi.org/10.1097/01.lab.0000032381.68634.ca) |
| 3 | LATS1 tumor suppressor regulates G2/M transition and apoptosis. *Oncogene* | 2002 | [PMID:11850843](https://pubmed.ncbi.nlm.nih.gov/11850843/) · [doi](https://doi.org/10.1038/sj.onc.1205174) |
| 4 | TP53, MSH4, and LATS1 germline mutations in a family with clustering of nervous system tumors. *The American journal of pathology* | 2014 | [PMID:25041856](https://pubmed.ncbi.nlm.nih.gov/25041856/) · [doi](https://doi.org/10.1016/j.ajpath.2014.05.017) |
| 5 | Comprehensive Molecular Characterization of the Hippo Signaling Pathway in Cancer. *Cell reports* | 2018 | [PMID:30380420](https://pubmed.ncbi.nlm.nih.gov/30380420/) · [doi](https://doi.org/10.1016/j.celrep.2018.10.001) |
| 6 | Methylation‑associated inactivation of LATS1 and its effect on demethylation or overexpression on YAP and cell biological function in human renal cell carcinoma. *International journal of oncology* | 2014 | [PMID:25270913](https://pubmed.ncbi.nlm.nih.gov/25270913/) · [doi](https://doi.org/10.3892/ijo.2014.2687) |
| 7 | Deletion of Lats1/2 in adult kidney epithelia leads to renal cell carcinoma. *The Journal of clinical investigation* | 2021 | [PMID:34060480](https://pubmed.ncbi.nlm.nih.gov/34060480/) · [doi](https://doi.org/10.1172/JCI144108) |
| 8 | The Hippo Pathway Kinases LATS1/2 Suppress Cancer Immunity. *Cell* | 2016 | [PMID:27912060](https://pubmed.ncbi.nlm.nih.gov/27912060/) · [doi](https://doi.org/10.1016/j.cell.2016.11.005) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "LATS1",
  "hgnc_id": "",
  "aliases": [
    "WARTS",
    "h-warts",
    "wts"
  ],
  "generated": "2026-12-03",
  "verdict": "likely",
  "summary": "LATS1 is a genuine Hippo-pathway tumour suppressor and the panels' TSG call is right: Lats1-null mice develop sarcomas and ovarian stromal tumours, conditional Lats1/2 deletion in mouse kidney causes metastatic renal cell carcinoma, and restoring LATS1 suppresses tumour growth. The caveat is how it is lost \u2014 in human tumours LATS1 is inactivated mainly by promoter hypermethylation and expression loss rather than recurrent coding mutation, so the reportSomaticHotspot flag has no published hotspot behind it and no panel captures the dominant mechanism.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "soft tissue sarcoma",
        "leiomyosarcoma",
        "renal cell carcinoma",
        "schwannoma (germline)"
      ],
      "note": "Loss of LATS1 causes tumours in mice and restoring it suppresses growth, anchorage-independent colony formation and xenograft tumour formation in human cancer cells. In human tumours it is altered through allelic loss at 6q23-25.1, occasional point mutation and, most often, promoter hypermethylation with loss of expression \u2014 reported in sarcoma, renal cell carcinoma and, per the same source, colorectal, head and neck, astrocytic and breast tumours."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists LATS1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LATS1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Recorded as TSG by inheritance from the adult call, not from paediatric evidence. No publication testing LATS1 as a driver in a paediatric cancer cohort was found, and LATS1 is not among the drivers reported in the 961-tumour pan-cancer analysis of childhood cancers. The ITCC entry looks like an adult call carried across; that is plausible but untested."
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
      "note": "No recurrent somatic LATS1 residue has been published in any tumour type; a title search for LATS1 with mutations returns a single paper and it is a germline family study. A hotspot is also the wrong shape of evidence for a tumour suppressor kinase, since recurrent single-residue substitution is the signature of activation. Five adult panels set this flag and the ITCC paediatric panel does not; the paediatric choice is the better one."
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
        "PMID:12379777",
        "PMID:25041856"
      ],
      "refuting": [
        "PMID:25041856"
      ],
      "note": "Somatic LATS1 missense exists and can be functional: a leiomyosarcoma carried a missense point mutation together with allelic loss at the locus, a two-hit configuration, and a germline p.R96W variant segregated with peripheral schwannomas in a Li-Fraumeni family. But the same germline study screened the entire LATS1 coding sequence in 65 sporadic schwannomas plus 16 related tumours and found one variant in total, concluding that LATS1 mutation acts only exceptionally in sporadic tumours. Reporting it is defensible; expecting it is not."
    },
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
        "PMID:25041856",
        "PMID:9988269",
        "PMID:34060480",
        "PMID:11850843"
      ],
      "refuting": [],
      "note": "Direction unambiguously correct: truncation is loss of function and loss of LATS1 is tumour-promoting in two independent mouse models, while restoring LATS1 suppresses growth and tumour formation. A single-base deletion at codon 827 producing a stop at codon 835 was found in a spinal schwannoma. Confidence is moderate rather than high because human somatic frequency is low and LATS2 redundancy means one truncated LATS1 allele need not be sufficient."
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
      "confidence": "low",
      "supporting": [
        "PMID:12379777",
        "PMID:9988269",
        "PMID:34060480"
      ],
      "refuting": [],
      "note": "Support is inferential rather than direct: allelic loss at 6q23-25.1 was detected in a leiomyosarcoma, and the causal mouse experiments act by genetic ablation of the locus, so a structural event disrupting LATS1 is interpretable. No cohort reporting recurrent structural rearrangement of LATS1 in human cancer was found, hence low confidence."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:34060480",
        "PMID:9988269",
        "PMID:12379777"
      ],
      "refuting": [],
      "note": "Deletion of Lats1/2 in adult mouse kidney epithelium is sufficient to cause metastatic renal cell carcinoma dependent on Yap/Taz, germline Lats1 deletion causes sarcomas and ovarian stromal tumours, and allelic loss of the LATS1 region occurs in human sarcoma with reduced expression. The practical caveat is that deletion is not the commonest route to LATS1 loss in human tumours \u2014 promoter hypermethylation and expression loss are \u2014 and no panel here sets an expression flag for LATS1."
    }
  ],
  "panel_claims": {
    "gene": "LATS1",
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
          "tsg"
        ],
        "events": [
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
          "tsg"
        ],
        "events": [
          "truncating",
          "disruption",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:9988269",
      "type": "publication",
      "title": "Mice deficient of Lats1 develop soft-tissue sarcomas, ovarian tumours and pituitary dysfunction.",
      "journal": "Nature genetics",
      "year": 1999,
      "pmid": "9988269",
      "doi": "10.1038/5965",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9988269/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12379777",
      "type": "publication",
      "title": "Molecular alterations of h-warts/LATS1 tumor suppressor in human soft tissue sarcoma.",
      "journal": "Laboratory investigation; a journal of technical methods and pathology",
      "year": 2002,
      "pmid": "12379777",
      "doi": "10.1097/01.lab.0000032381.68634.ca",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12379777/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:11850843",
      "type": "publication",
      "title": "LATS1 tumor suppressor regulates G2/M transition and apoptosis.",
      "journal": "Oncogene",
      "year": 2002,
      "pmid": "11850843",
      "doi": "10.1038/sj.onc.1205174",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11850843/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:25041856",
      "type": "publication",
      "title": "TP53, MSH4, and LATS1 germline mutations in a family with clustering of nervous system tumors.",
      "journal": "The American journal of pathology",
      "year": 2014,
      "pmid": "25041856",
      "doi": "10.1016/j.ajpath.2014.05.017",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25041856/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30380420",
      "type": "publication",
      "title": "Comprehensive Molecular Characterization of the Hippo Signaling Pathway in Cancer.",
      "journal": "Cell reports",
      "year": 2018,
      "pmid": "30380420",
      "doi": "10.1016/j.celrep.2018.10.001",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30380420/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:25270913",
      "type": "publication",
      "title": "Methylation\u2011associated inactivation of LATS1 and its effect on demethylation or overexpression on YAP and cell biological function in human renal cell carcinoma.",
      "journal": "International journal of oncology",
      "year": 2014,
      "pmid": "25270913",
      "doi": "10.3892/ijo.2014.2687",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25270913/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:34060480",
      "type": "publication",
      "title": "Deletion of Lats1/2 in adult kidney epithelia leads to renal cell carcinoma.",
      "journal": "The Journal of clinical investigation",
      "year": 2021,
      "pmid": "34060480",
      "doi": "10.1172/JCI144108",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34060480/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:27912060",
      "type": "publication",
      "title": "The Hippo Pathway Kinases LATS1/2 Suppress Cancer Immunity.",
      "journal": "Cell",
      "year": 2016,
      "pmid": "27912060",
      "doi": "10.1016/j.cell.2016.11.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27912060/",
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
