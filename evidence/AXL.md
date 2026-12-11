# AXL — evidence as a cancer driver

AXL (AXL receptor tyrosine kinase, also anexelekto, HGNC:905, 19q13.2) is a
TAM-family receptor activated by GAS6. It was isolated in 1991 as a transforming
gene from the DNA of two patients with chronic myelogenous leukaemia, and
overexpressing the cDNA transformed NIH 3T3 cells
([PMID:1656220](https://pubmed.ncbi.nlm.nih.gov/1656220/)) — so the oncogene
label is not unfounded. But the
cancer evidence for AXL is almost entirely about **how much** of it there is,
not about mutating it. Overexpression predicts poor survival in lung
adenocarcinoma, hepatocellular carcinoma and renal cell carcinoma, and AXL
upregulation is a reproducible mechanism of acquired resistance to EGFR
inhibitors ([PMID:22836088](https://pubmed.ncbi.nlm.nih.gov/22836088/)) and to
anti-EGFR antibody therapy in RAS-wild-type colorectal cancer
([PMID:32818762](https://pubmed.ncbi.nlm.nih.gov/32818762/)). Against that, a
2025 series integrating TCGA and Foundation Medicine data across more than 3,300
clear cell and 850 papillary renal carcinomas found AXL gene alterations
**extremely rare (<2%) or absent**
([PMID:40260977](https://pubmed.ncbi.nlm.nih.gov/40260977/)). The honest reading:
`expression` is the one event the literature supports, AXL is a real `treatment`
gene of both the target and resistance-determinant kinds, and a paediatric
**TSG** call is unsupported in direction as well as in degree.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 6 of 30 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | listed | — | cancerhotspots v2: codon A273 q=0.00576; codon T443 q=0.0401 |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — onco + treatment, moderate confidence

The oncogene call rests on function and dosage, not on recurrence. AXL was cloned
by transfection-tumorigenicity assay from CML patient DNA and its overexpression
neoplastically transforms NIH 3T3 cells ([PMID:1656220](https://pubmed.ncbi.nlm.nih.gov/1656220/)); higher AXL expression
predicts shorter survival in resected lung adenocarcinoma ([PMID:23242819](https://pubmed.ncbi.nlm.nih.gov/23242819/)), after
hepatectomy for hepatocellular carcinoma ([PMID:27182739](https://pubmed.ncbi.nlm.nih.gov/27182739/)), and in clear cell renal
cell carcinoma, where it is an independent prognostic parameter on multivariate
analysis ([PMID:40260977](https://pubmed.ncbi.nlm.nih.gov/40260977/)). That is a consistent, replicated expression phenotype
across unrelated tumour types, and it is why high expression is the right
event to report for this gene.

The `treatment` class is the other half, and it comes in both kinds the format
distinguishes. As a **resistance determinant**: AXL upregulation is an
established route to acquired resistance to EGFR inhibitors in lung cancer
([PMID:22836088](https://pubmed.ncbi.nlm.nih.gov/22836088/)), and high AXL predicted both poor survival and resistance to
anti-EGFR therapy in RAS-wild-type metastatic colorectal cancer ([PMID:32818762](https://pubmed.ncbi.nlm.nih.gov/32818762/)) —
that second one is close to a **selection biomarker**. As a **target**:
bemcentinib, a selective AXL inhibitor, reached phase 1 with docetaxel in
previously treated advanced NSCLC, with partial responses in 6 of 17 evaluable
patients ([PMID:37423058](https://pubmed.ncbi.nlm.nih.gov/37423058/)).

Confidence is moderate rather than high for a specific reason, and it is a
refuting one. When AXL was knocked out with CRISPR in rhabdomyosarcoma models,
bemcentinib still killed the cells — the inhibitors act partly
**AXL-independently** ([PMID:38471796](https://pubmed.ncbi.nlm.nih.gov/38471796/)), and a dedicated study found bemcentinib and
gilteritinib impair the endo-lysosomal and autophagy systems in an AXL-independent
manner ([PMID:34782372](https://pubmed.ncbi.nlm.nih.gov/34782372/)). Clinical benefit from an "AXL inhibitor" is therefore not
proof that AXL was the target.

### Haematological — treatment (target and resistance determinant), moderate confidence

No panel in this repository lists AXL in the haematological group, but the group
was reviewed, and it is where the gene was first found. AXL was isolated from the
DNA of two CML patients ([PMID:1656220](https://pubmed.ncbi.nlm.nih.gov/1656220/)), and AXL expression is associated with
adverse prognosis, and with Bcl-2 and CD34 expression, in de novo AML in a
multicentre Swiss Group trial ([PMID:10482985](https://pubmed.ncbi.nlm.nih.gov/10482985/)).

The modern evidence is therapeutic. Bemcentinib ran a phase 1b/2a trial as
monotherapy and with low-dose cytarabine in AML patients unfit for intensive
chemotherapy, establishing a 400/200 mg schedule and an acceptable safety profile
([PMID:40122885](https://pubmed.ncbi.nlm.nih.gov/40122885/)), and a phase II trial in advanced myelodysplastic neoplasms or AML
failing hypomethylating agents ([PMID:37735558](https://pubmed.ncbi.nlm.nih.gov/37735558/)). Separately, AXL is one of the two
kinases gilteritinib inhibits, and dual FLT3/AXL inhibition is what lets
gilteritinib overcome hematopoietic-niche-driven resistance in FLT3-ITD AML
([PMID:34400415](https://pubmed.ncbi.nlm.nih.gov/34400415/)) — a resistance-determinant role in a disease where the selecting
biomarker is FLT3, not AXL. No recurrent somatic AXL mutation, amplification or
deletion is reported in any haematological malignancy, so the class is
`treatment` alone.

### Paediatric — treatment (target), low confidence — a TSG call is contradicted

The paediatric literature consistently treats AXL as something to inhibit, which
is the opposite of a tumour suppressor. In fusion-positive rhabdomyosarcoma, AXL
marks the stem-cell-like subpopulation enriched after treatment, and bemcentinib
combined with vincristine strongly reduced tumour burden in a PDX model
([PMID:38471796](https://pubmed.ncbi.nlm.nih.gov/38471796/)); AXL is expressed in Ewing sarcoma, where BGB324 has in vitro
activity ([PMID:25528764](https://pubmed.ncbi.nlm.nih.gov/25528764/)); and ALK-inhibitor resistance in ALK(F1174L)-driven
neuroblastoma is associated with AXL activation and EMT ([PMID:26616860](https://pubmed.ncbi.nlm.nih.gov/26616860/)).

Nothing in that supports `likelihoodType=TSG` or the truncating, disruption and
deletion flags that follow from it. No paediatric study reports loss-of-function
AXL alterations, and the one experiment that removed AXL outright — CRISPR
knockout in rhabdomyosarcoma — reduced migration and did **not** make the cells
chemoresistant ([PMID:38471796](https://pubmed.ncbi.nlm.nih.gov/38471796/)), which is the result a tumour suppressor would not
give. Confidence is low because the paediatric evidence is preclinical
throughout, and because the same study showed the inhibitors work partly
independently of AXL.

## Events

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

### missense — refuting (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- AXL gene alterations were extremely rare (<2%) or absent across 531 + 2,781 ccRCC and 290 + 566 pRCC, in contrast to MET, mutated or amplified in ~10% of pRCC in the same data — [PMID:40260977](https://pubmed.ncbi.nlm.nih.gov/40260977/)

The same study is the clearest statement of what AXL actually is in tumours:
protein expression associated with stage, grade and survival, with pathway
interactions "independent of c-MET, AXL, and SRC mutations" ([PMID:40260977](https://pubmed.ncbi.nlm.nih.gov/40260977/)).

### amplification — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Mechanisms reported for AXL overexpression include YAP-dependent
transcription, integrin-β3/YAP signalling and palmitoylation — none of them a
copy-number event. A pipeline that only looks for amplification will miss the
AXL biology entirely; high-expression reporting is what catches it.

### expression — supporting (high)

Groups: adult_solid

**Supporting**

- Higher Axl expression predicts poor survival in lung adenocarcinoma — [PMID:23242819](https://pubmed.ncbi.nlm.nih.gov/23242819/)
- Axl expression stratifies poor prognosis after hepatectomy for hepatocellular carcinoma — [PMID:27182739](https://pubmed.ncbi.nlm.nih.gov/27182739/)
- AXL protein expression correlates with stage and grade and is an independent prognostic parameter in clear cell renal cell carcinoma — [PMID:40260977](https://pubmed.ncbi.nlm.nih.gov/40260977/)
- AXL upregulation causes acquired resistance to EGFR inhibitors in lung cancer — [PMID:22836088](https://pubmed.ncbi.nlm.nih.gov/22836088/)
- AXL predicts poor survival and resistance to anti-EGFR therapy in RAS-wild-type metastatic colorectal cancer — [PMID:32818762](https://pubmed.ncbi.nlm.nih.gov/32818762/)

**Refuting**

- None found.

If one event for this gene had to be reported, it is this one: it is the only
one that captures the AXL evidence base.

### truncating — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Reported in [PMID:38471796](https://pubmed.ncbi.nlm.nih.gov/38471796/): AXL knock-out models "contribute to the migratory
phenotype of RMS, but not to chemotherapy resistance". Loss of AXL makes a tumour
cell less aggressive in that system, not more.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

### deletion — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

### germline — untested (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

## Evidence against

Searched deliberately, and for AXL the counter-evidence is unusually strong and
unusually specific — not against AXL being cancer-associated, but against the way
these panels claim it is.

First, the mutational claims. A 2025 integrated analysis of TCGA and Foundation
Medicine data found AXL gene alterations extremely rare or absent across more
than 4,100 renal carcinomas, while the comparator gene MET was altered in about
10% of papillary tumours in the same data ([PMID:40260977](https://pubmed.ncbi.nlm.nih.gov/40260977/)). That is a direct
negative result for hotspot, missense, amplification and deletion reporting in
at least one major tumour type.

Second, the target claim. Two independent studies show that the AXL inhibitors
used to argue for AXL's importance act partly independently of AXL: CRISPR
knockout of AXL in rhabdomyosarcoma did not abolish bemcentinib's killing
([PMID:38471796](https://pubmed.ncbi.nlm.nih.gov/38471796/)), and bemcentinib and gilteritinib impair the endo-lysosomal and
autophagy systems in an AXL-independent manner ([PMID:34782372](https://pubmed.ncbi.nlm.nih.gov/34782372/)). A reader should
discount pharmacological evidence for AXL's role accordingly, which is why the
`treatment` confidence here is moderate rather than high.

Third, the TSG claim. Nothing was found anywhere supporting loss of AXL as
tumour-promoting; the knockout experiment points the other way ([PMID:38471796](https://pubmed.ncbi.nlm.nih.gov/38471796/)).

Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not bite, because AXL has no recurrence claim to
test — which is itself the point.

**Aliases searched.** NCBI Gene GeneID:558 lists ARK, AXL3, JTK11, Tyro7 and UFO; **anexelekto** (the
name the gene was given at cloning, from the Greek for "uncontrolled") was added
from the titles PubMed returned and does appear in current trial literature. UFO
is the alias most likely to pull in irrelevant records and was checked
accordingly.

| Alias | Searched | Yield |
| --- | --- | --- |
| anexelekto | `anexelekto[Title]` | Current trial and review literature, including AML inhibitor studies; consistent with the records found under AXL. |
| UFO | `UFO[Title]` | Almost entirely irrelevant (the acronym is reused widely). Nothing cited from this search. |
| Tyro7 / ARK / JTK11 / AXL3 | searched | Nothing beyond what AXL and anexelekto already return; ARK also matches unrelated kinase names and was checked. |
| GAS6 | `GAS6[Title] AND AXL[Title]` | The ligand, not the gene under review; used only to confirm pathway context, nothing cited as AXL evidence. |

## Sources

Every publication below was resolved through PubMed E-utilities on 2026-12-08 and its title, journal, year and DOI copied from the API response.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | axl, a transforming gene isolated from primary human myeloid leukemia cells, encodes a novel receptor tyrosine kinase. *Molecular and cellular biology* | 1991 | [PMID:1656220](https://pubmed.ncbi.nlm.nih.gov/1656220/) · [doi](https://doi.org/10.1128/mcb.11.10.5016-5031.1991) |
| 2 | AXL and acquired resistance to EGFR inhibitors. *Nature genetics* | 2012 | [PMID:22836088](https://pubmed.ncbi.nlm.nih.gov/22836088/) · [doi](https://doi.org/10.1038/ng.2362) |
| 3 | Higher expression of receptor tyrosine kinase Axl, and differential expression of its ligand, Gas6, predict poor survival in lung adenocarcinoma patients. *Annals of surgical oncology* | 2013 | [PMID:23242819](https://pubmed.ncbi.nlm.nih.gov/23242819/) · [doi](https://doi.org/10.1245/s10434-012-2795-3) |
| 4 | Axl Expression Stratifies Patients with Poor Prognosis after Hepatectomy for Hepatocellular Carcinoma. *PloS one* | 2016 | [PMID:27182739](https://pubmed.ncbi.nlm.nih.gov/27182739/) · [doi](https://doi.org/10.1371/journal.pone.0154767) |
| 5 | AXL and SRC in clear cell renal cell carcinoma: absence of mutations, rare alternative splicing events, but association of protein expression with poor prognosis. *The journal of pathology. Clinical research* | 2025 | [PMID:40260977](https://pubmed.ncbi.nlm.nih.gov/40260977/) · [doi](https://doi.org/10.1002/2056-4538.70028) |
| 6 | Axl expression is associated with adverse prognosis and with expression of Bcl-2 and CD34 in de novo acute myeloid leukemia (AML): results from a multicenter trial of the Swiss Group for Clinical Cancer Research (SAKK). *Leukemia* | 1999 | [PMID:10482985](https://pubmed.ncbi.nlm.nih.gov/10482985/) · [doi](https://doi.org/10.1038/sj.leu.2401484) |
| 7 | AXL is a predictor of poor survival and of resistance to anti-EGFR therapy in RAS wild-type metastatic colorectal cancer. *European journal of cancer (Oxford, England : 1990)* | 2020 | [PMID:32818762](https://pubmed.ncbi.nlm.nih.gov/32818762/) · [doi](https://doi.org/10.1016/j.ejca.2020.07.010) |
| 8 | Phase 1 trial of bemcentinib (BGB324), a first-in-class, selective AXL inhibitor, with docetaxel in patients with previously treated advanced non-small cell lung cancer. *Lung cancer (Amsterdam, Netherlands)* | 2023 | [PMID:37423058](https://pubmed.ncbi.nlm.nih.gov/37423058/) · [doi](https://doi.org/10.1016/j.lungcan.2023.107291) |
| 9 | Bemcentinib as monotherapy and in combination with low-dose cytarabine in acute myeloid leukemia patients unfit for intensive chemotherapy: a phase 1b/2a trial. *Nature communications* | 2025 | [PMID:40122885](https://pubmed.ncbi.nlm.nih.gov/40122885/) · [doi](https://doi.org/10.1038/s41467-025-58179-6) |
| 10 | Efficacy and safety of bemcentinib in patients with advanced myelodysplastic neoplasms or acute myeloid leukemia failing hypomethylating agents- the EMSCO phase II BERGAMO trial. *Leukemia* | 2023 | [PMID:37735558](https://pubmed.ncbi.nlm.nih.gov/37735558/) · [doi](https://doi.org/10.1038/s41375-023-02029-1) |
| 11 | Evaluation of the Role of AXL in Fusion-positive Pediatric Rhabdomyosarcoma Identifies the Small-molecule Inhibitor Bemcentinib (BGB324) as Potent Chemosensitizer. *Molecular cancer therapeutics* | 2024 | [PMID:38471796](https://pubmed.ncbi.nlm.nih.gov/38471796/) · [doi](https://doi.org/10.1158/1535-7163.MCT-23-0285) |
| 12 | The role of AXL and the in vitro activity of the receptor tyrosine kinase inhibitor BGB324 in Ewing sarcoma. *Oncotarget* | 2014 | [PMID:25528764](https://pubmed.ncbi.nlm.nih.gov/25528764/) · [doi](https://doi.org/10.18632/oncotarget.2648) |
| 13 | ALK inhibitor resistance in ALK(F1174L)-driven neuroblastoma is associated with AXL activation and induction of EMT. *Oncogene* | 2016 | [PMID:26616860](https://pubmed.ncbi.nlm.nih.gov/26616860/) · [doi](https://doi.org/10.1038/onc.2015.434) |
| 14 | Bemcentinib and Gilteritinib Inhibit Cell Growth and Impair the Endo-Lysosomal and Autophagy Systems in an AXL-Independent Manner. *Molecular cancer research : MCR* | 2022 | [PMID:34782372](https://pubmed.ncbi.nlm.nih.gov/34782372/) · [doi](https://doi.org/10.1158/1541-7786.MCR-21-0444) |
| 15 | Dual Inhibition of FLT3 and AXL by Gilteritinib Overcomes Hematopoietic Niche-Driven Resistance Mechanisms in FLT3-ITD Acute Myeloid Leukemia. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2021 | [PMID:34400415](https://pubmed.ncbi.nlm.nih.gov/34400415/) · [doi](https://doi.org/10.1158/1078-0432.CCR-20-3114) |
| 16 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AXL",
  "hgnc_id": "HGNC:905",
  "aliases": [
    "ARK",
    "AXL3",
    "JTK11",
    "Tyro7",
    "UFO",
    "axl",
    "anexelekto"
  ],
  "aliases_source": "NCBI Gene GeneID:558, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "AXL is cancer-associated through expression rather than mutation: it transforms cells when overexpressed, its overexpression predicts poor survival across lung, liver, renal, colorectal and myeloid cancers, and it is a well-replicated determinant of acquired resistance to EGFR-targeted therapy. Mutational reporting is unsupported — one large renal series found AXL gene alterations absent or under 2% — and a paediatric TSG call is the opposite of what the literature shows.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "lung adenocarcinoma",
        "hepatocellular carcinoma",
        "clear cell renal cell carcinoma",
        "RAS-wild-type metastatic colorectal cancer"
      ],
      "note": "Oncogenic by overexpression — transforming in a 1991 transfection assay and independently prognostic across several tumour types — and therapeutically relevant as both a resistance determinant for EGFR-targeted therapy and a trialled drug target; the mutational, copy-number and germline flags are not supported, with one large renal series finding AXL alterations absent or under 2%."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "myelodysplastic neoplasms",
        "chronic myeloid leukaemia"
      ],
      "note": "Reviewed although no panel here lists this group: bemcentinib has completed phase 1b/2a and phase II trials in AML and MDS, and AXL is the second target of gilteritinib in FLT3-ITD AML, while no recurrent somatic AXL alteration is reported in any blood cancer."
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
        "fusion-positive rhabdomyosarcoma",
        "Ewing sarcoma",
        "ALK-driven neuroblastoma"
      ],
      "note": "Preclinical target-kind evidence only, and it runs directly against a paediatric TSG call — CRISPR knockout of AXL in rhabdomyosarcoma reduced migration rather than causing resistance, so truncating, disruption and deletion reporting describes the wrong direction of effect."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic AXL hotspot has been described in any tumour type. `AXL[Title] AND (amplification OR mutation OR fusion OR driver)[Title]` returns 14 records, none of which reports a hotspot in human tumours. Flagged by all four panels and tested by none."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:40260977"
      ],
      "note": "In the largest dedicated look at AXL alterations found, covering 531 and 2,781 clear cell and 290 and 566 papillary renal carcinomas from TCGA and Foundation Medicine, AXL gene alterations were extremely rare (under 2%) or absent, while MET was mutated or amplified in around 10% of papillary tumours in the same datasets. Confidence is low because this is one tumour type rather than a pan-cancer survey."
    },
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
      "note": "No cohort reporting recurrent focal AXL amplification as a driver event was found. The renal series that looked specifically for AXL gene alterations, amplification included, found them absent or under 2%. The mechanism by which AXL is raised in tumours is transcriptional and post-translational, not copy-number."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:23242819",
        "PMID:27182739",
        "PMID:40260977",
        "PMID:22836088",
        "PMID:32818762"
      ],
      "refuting": [],
      "note": "High AXL expression predicts shorter survival in resected lung adenocarcinoma, after hepatectomy for hepatocellular carcinoma, and independently on multivariate analysis in clear cell renal cell carcinoma. It is also the mechanism of acquired resistance to EGFR inhibitors in lung cancer and predicts resistance to anti-EGFR therapy in RAS-wild-type metastatic colorectal cancer. This is the only flag on any AXL panel row that the literature directly supports."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports truncating AXL variants as cancer drivers, and the event follows from a tumour-suppressor classification and a broad default event set rather than from evidence. The one experiment that removed AXL entirely — CRISPR knockout in rhabdomyosarcoma — reduced migration and did not confer chemoresistance, which is not tumour-suppressor behaviour."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No structural AXL rearrangement is reported as recurrent in human tumours. The only AXL fusion in the literature is the engineered Gag-Axl retroviral construct used to demonstrate kinase transforming activity, which is a laboratory reagent rather than a tumour event. Alternative splicing events for AXL have been catalogued in papillary renal carcinoma but not tied to outcome or to driver status."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No study reports homozygous deletion of AXL as a cancer event, and the dedicated renal survey found AXL gene alterations of any kind absent or under 2%. The direction of the published biology is uniformly gain of AXL signalling, not loss, so deletion reporting has no support."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cancer predisposition syndrome, family study or case-control germline association has been published for AXL. Searching the symbol and all aliases with germline terms returns nothing in a cancer context, so the claim is unsupported."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 6 of 30 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations)",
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
      "status": "listed",
      "role": "",
      "detail": "cancerhotspots v2: codon A273 q=0.00576; codon T443 q=0.0401",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:1656220",
      "type": "publication",
      "title": "axl, a transforming gene isolated from primary human myeloid leukemia cells, encodes a novel receptor tyrosine kinase.",
      "journal": "Molecular and cellular biology",
      "year": 1991,
      "pmid": "1656220",
      "doi": "10.1128/mcb.11.10.5016-5031.1991",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1656220/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22836088",
      "type": "publication",
      "title": "AXL and acquired resistance to EGFR inhibitors.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "22836088",
      "doi": "10.1038/ng.2362",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22836088/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23242819",
      "type": "publication",
      "title": "Higher expression of receptor tyrosine kinase Axl, and differential expression of its ligand, Gas6, predict poor survival in lung adenocarcinoma patients.",
      "journal": "Annals of surgical oncology",
      "year": 2013,
      "pmid": "23242819",
      "doi": "10.1245/s10434-012-2795-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23242819/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27182739",
      "type": "publication",
      "title": "Axl Expression Stratifies Patients with Poor Prognosis after Hepatectomy for Hepatocellular Carcinoma.",
      "journal": "PloS one",
      "year": 2016,
      "pmid": "27182739",
      "doi": "10.1371/journal.pone.0154767",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27182739/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40260977",
      "type": "publication",
      "title": "AXL and SRC in clear cell renal cell carcinoma: absence of mutations, rare alternative splicing events, but association of protein expression with poor prognosis.",
      "journal": "The journal of pathology. Clinical research",
      "year": 2025,
      "pmid": "40260977",
      "doi": "10.1002/2056-4538.70028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40260977/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:10482985",
      "type": "publication",
      "title": "Axl expression is associated with adverse prognosis and with expression of Bcl-2 and CD34 in de novo acute myeloid leukemia (AML): results from a multicenter trial of the Swiss Group for Clinical Cancer Research (SAKK).",
      "journal": "Leukemia",
      "year": 1999,
      "pmid": "10482985",
      "doi": "10.1038/sj.leu.2401484",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10482985/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32818762",
      "type": "publication",
      "title": "AXL is a predictor of poor survival and of resistance to anti-EGFR therapy in RAS wild-type metastatic colorectal cancer.",
      "journal": "European journal of cancer (Oxford, England : 1990)",
      "year": 2020,
      "pmid": "32818762",
      "doi": "10.1016/j.ejca.2020.07.010",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32818762/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37423058",
      "type": "publication",
      "title": "Phase 1 trial of bemcentinib (BGB324), a first-in-class, selective AXL inhibitor, with docetaxel in patients with previously treated advanced non-small cell lung cancer.",
      "journal": "Lung cancer (Amsterdam, Netherlands)",
      "year": 2023,
      "pmid": "37423058",
      "doi": "10.1016/j.lungcan.2023.107291",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37423058/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40122885",
      "type": "publication",
      "title": "Bemcentinib as monotherapy and in combination with low-dose cytarabine in acute myeloid leukemia patients unfit for intensive chemotherapy: a phase 1b/2a trial.",
      "journal": "Nature communications",
      "year": 2025,
      "pmid": "40122885",
      "doi": "10.1038/s41467-025-58179-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40122885/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37735558",
      "type": "publication",
      "title": "Efficacy and safety of bemcentinib in patients with advanced myelodysplastic neoplasms or acute myeloid leukemia failing hypomethylating agents- the EMSCO phase II BERGAMO trial.",
      "journal": "Leukemia",
      "year": 2023,
      "pmid": "37735558",
      "doi": "10.1038/s41375-023-02029-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37735558/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38471796",
      "type": "publication",
      "title": "Evaluation of the Role of AXL in Fusion-positive Pediatric Rhabdomyosarcoma Identifies the Small-molecule Inhibitor Bemcentinib (BGB324) as Potent Chemosensitizer.",
      "journal": "Molecular cancer therapeutics",
      "year": 2024,
      "pmid": "38471796",
      "doi": "10.1158/1535-7163.MCT-23-0285",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38471796/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25528764",
      "type": "publication",
      "title": "The role of AXL and the in vitro activity of the receptor tyrosine kinase inhibitor BGB324 in Ewing sarcoma.",
      "journal": "Oncotarget",
      "year": 2014,
      "pmid": "25528764",
      "doi": "10.18632/oncotarget.2648",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25528764/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26616860",
      "type": "publication",
      "title": "ALK inhibitor resistance in ALK(F1174L)-driven neuroblastoma is associated with AXL activation and induction of EMT.",
      "journal": "Oncogene",
      "year": 2016,
      "pmid": "26616860",
      "doi": "10.1038/onc.2015.434",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26616860/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34782372",
      "type": "publication",
      "title": "Bemcentinib and Gilteritinib Inhibit Cell Growth and Impair the Endo-Lysosomal and Autophagy Systems in an AXL-Independent Manner.",
      "journal": "Molecular cancer research : MCR",
      "year": 2022,
      "pmid": "34782372",
      "doi": "10.1158/1541-7786.MCR-21-0444",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34782372/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34400415",
      "type": "publication",
      "title": "Dual Inhibition of FLT3 and AXL by Gilteritinib Overcomes Hematopoietic Niche-Driven Resistance Mechanisms in FLT3-ITD Acute Myeloid Leukemia.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2021,
      "pmid": "34400415",
      "doi": "10.1158/1078-0432.CCR-20-3114",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34400415/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    }
  ]
}
```
