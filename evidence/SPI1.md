# SPI1 — evidence as a cancer driver

SPI1 encodes PU.1, the ETS-family master regulator of myeloid and B-lymphoid
development. It is beyond doubt a cancer gene — but it is a **haematological**
cancer gene, and it is listed here only in `adult_solid`, as a **TSG**. The two
halves of this file therefore say different things, and that gap is the point.
In the haematological setting the evidence is strong and runs in both class
directions at once: recurrent `STMN1::SPI1` and `TCF7::SPI1` fusions define a
high-risk subset of paediatric T-ALL with uniformly poor survival, which is an
oncogenic gain-of-function lesion, while reduced PU.1 activity promotes
myeloid-leukaemia stem cell formation, which is tumour-suppressor behaviour. In
the adult solid setting there is no mutational driver evidence at all, the
published associations point in contradictory directions, and the biggest
confounder is structural: PU.1 is a myeloid master regulator, so SPI1 signal in
a bulk tumour sample can come from tumour-infiltrating macrophages rather than
from the tumour cells.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from NCBI Gene (GeneID:6688, SPI1 at 11p11.2) and HGNC:11241 on
2026-12-08, not recalled.

| Query | Yield |
| --- | --- |
| `(SPI1 OR PU.1)[Title] AND (leukemia OR leukaemia OR lymphoma OR myeloid)[Title]` | 201 records. The alias matters enormously here: most of the mechanistic haematology is published under **PU.1**, not SPI1. |
| `recurrent SPI1 fusion genes acute lymphoblastic leukemia` | 3 records, including the Nature Genetics paediatric T-ALL cohort. |
| `PU.1[Title] AND (mutations OR mutation)[Title] AND (rare OR absence OR infrequent OR acute myeloid leukemia)[Title]` | 5 records — **the refuting literature for the AML point-mutation claim**, two independent negative studies against one positive. |
| `(SPI1 OR PU.1)[Title] AND (carcinoma OR solid tumor OR melanoma OR glioma OR breast cancer OR lung cancer OR colorectal OR prostate)[Title]` | 29 records, almost all expression or microenvironment studies, with directions that contradict one another. |
| `SPI1[Title] AND (germline OR agammaglobulinemia OR haploinsufficiency)[Title]` | 3 records: two agammaglobulinaemia case reports and one negative familial-CLL study. |
| `SFPI1[Title]`, `SPI-A[Title]`, `AGM10[Title]`, `OF[Title]` | `SFPI1` and `SPI-A` are the mouse-era and early symbols and surfaced nothing the PU.1 query had not. `AGM10` is the OMIM phenotype label for autosomal dominant agammaglobulinaemia 10, not a literature symbol. `OF` is unusable as a query string. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 4 of 21 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | absent | — | not in the OncoKB cancer gene list |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in the OncoKB cancer gene list |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT Heme | absent | — | not in the OncoKB cancer gene list |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | not in the OncoKB cancer gene list |
| FoundationOne Heme | absent | — | not in the OncoKB cancer gene list |

## Gene class by cancer type

### Adult solid tumours — no driver class supported; the panel says TSG

There is a substantial SPI1/PU.1 solid-tumour literature and none of it is
driver evidence. It divides into three kinds, and all three are weak for panel
purposes.

*Contradictory directions.* PU.1 is reported to **promote** glioma through
SPI1-driven MIR222HG transcription and immunosuppressive macrophage polarisation
([PMID:37351164](https://pubmed.ncbi.nlm.nih.gov/37351164/)), and to **suppress**
tumorigenesis in non-small-cell lung cancer
([PMID:36648591](https://pubmed.ncbi.nlm.nih.gov/36648591/)) and metastasis in
hepatocellular carcinoma
([PMID:25987019](https://pubmed.ncbi.nlm.nih.gov/25987019/)). A gene cannot be
read as a TSG on evidence that also calls it tumour-promoting.

*Compartment confounding.* PU.1 is the master regulator of the myeloid lineage.
The glioma paper's mechanism runs through macrophage polarisation, and a 2026
study positions PU.1 as a mediator of the **reactive stromal** response in
castration-resistant prostate cancer
([PMID:42215676](https://pubmed.ncbi.nlm.nih.gov/42215676/)). SPI1 transcript
measured in a bulk tumour is substantially a measure of myeloid infiltration, so
expression associations in solid tumours are not straightforwardly statements
about the malignant cells.

*No somatic alterations.* No adult solid cohort reports recurrent SPI1 mutation,
amplification, deletion or rearrangement. Where a gene's only candidate support
would be statistical recurrence, Lawrence 2013 applies
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

The class is therefore `none`: reviewed, and the evidence supports no driver
role in this group. This is the disagreement a maintainer should look at, because
`adult_solid` is the only group in which this repository's panels claim SPI1 at
all, and it is the one group where the gene's case is weakest.

### Haematological — ONCO and TSG, high confidence

This is where SPI1 earns the word "established", and it does so twice over in
opposite directions.

**Gain-of-function.** Comprehensive profiling of 121 paediatric T-ALL cases
identified new recurrent fusions involving SPI1 — `STMN1::SPI1` and
`TCF7::SPI1` — in 3.9% (7/181) of examined cases, forming a distinct subset with
a double-negative or CD8 single-positive phenotype and uniformly poor overall
survival; the PU.1 fusion proteins retained transcriptional activity and, when
expressed in mouse stem/progenitor cells, induced proliferation and a maturation
block ([PMID:28671687](https://pubmed.ncbi.nlm.nih.gov/28671687/)). A follow-up
study showed `TCF7-SPI1` cooperates with NRAS(G12D) and requires β-catenin
activity to drive T-ALL
([PMID:34230493](https://pubmed.ncbi.nlm.nih.gov/34230493/)). That is cohort
recurrence plus functional confirmation plus a cooperation model — the full
driver case.

**Loss-of-function.** PU.1 and JunB suppress the formation of acute myeloid
leukaemia stem cells ([PMID:17157786](https://pubmed.ncbi.nlm.nih.gov/17157786/)),
which is tumour-suppressor behaviour for the same gene in a different lineage.
Both classes are recorded.

**The point-mutation claim is contested and should not be carried forward.**
Heterozygous PU.1 mutations were reported as associated with AML in 2002
([PMID:12130514](https://pubmed.ncbi.nlm.nih.gov/12130514/)). In the same year a
second group asked in print whether PU.1 mutations are frequent genetic events in
AML ([PMID:12453885](https://pubmed.ncbi.nlm.nih.gov/12453885/)), and the AML
Study Group Ulm's mutation analysis of younger adults followed in 2003
([PMID:14597609](https://pubmed.ncbi.nlm.nih.gov/14597609/)). The recurrent
*structural* lesion replicated; the recurrent *point mutation* did not.

No panel in this repository lists SPI1 in the haematological group — which, given
the above, is the more notable absence.

### Paediatric — ONCO, high confidence

The SPI1 fusion subset is defined in **paediatric** T-ALL
([PMID:28671687](https://pubmed.ncbi.nlm.nih.gov/28671687/),
[PMID:34230493](https://pubmed.ncbi.nlm.nih.gov/34230493/)). This is a paediatric
haematological finding, so it sits in both this row and the one above; it is not
a paediatric *solid* tumour finding, and no paediatric solid cohort reports SPI1
alteration. No panel in this repository lists SPI1 in the paediatric group.

## Events

### disruption — untested (moderate)

Groups: adult_solid

**Supporting**

- None **in adult solid tumours**, which is the group this flag is set in.

**Refuting**

- Not refuted, but mislocated. The well-replicated SPI1 structural lesions — `STMN1::SPI1` and `TCF7::SPI1` — occur in paediatric T-ALL, not in adult solid tumours ([PMID:28671687](https://pubmed.ncbi.nlm.nih.gov/28671687/), [PMID:34230493](https://pubmed.ncbi.nlm.nih.gov/34230493/)). Reporting SPI1 disruption in an adult solid tumour assay is supported by no publication located in this review.

### missense — mixed (moderate)

Groups: adult_solid

**Supporting**

- Heterozygous PU.1 mutations reported as associated with AML ([PMID:12130514](https://pubmed.ncbi.nlm.nih.gov/12130514/)) — a haematological finding, not an adult solid one.

**Refuting**

- A contemporaneous study questioned whether PU.1 mutations are frequent genetic events in AML ([PMID:12453885](https://pubmed.ncbi.nlm.nih.gov/12453885/)).
- The AML Study Group Ulm's mutation analysis of PU.1 in younger adults with AML ([PMID:14597609](https://pubmed.ncbi.nlm.nih.gov/14597609/)).

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent SPI1 codon has been established in any tumour type; the 2002 AML variants were scattered and did not replicate as a hotspot.

**Refuting**

- The negative AML mutation studies are the nearest evidence against ([PMID:12453885](https://pubmed.ncbi.nlm.nih.gov/12453885/), [PMID:14597609](https://pubmed.ncbi.nlm.nih.gov/14597609/)).

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None in adult solid tumours.

**Refuting**

- The tumour-suppressive arm of SPI1 biology — PU.1 and JunB suppressing AML stem cell formation ([PMID:17157786](https://pubmed.ncbi.nlm.nih.gov/17157786/)) — is myeloid, so it does not transfer to the group this flag is set in.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No SPI1 amplification has been reported in any tumour type.

**Refuting**

- None found; the question has not been asked.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No homozygous SPI1 deletion has been reported in an adult solid tumour.

**Refuting**

- None found. Note that this flag and `missense` encode opposite directions of effect for the same gene, which is coherent for SPI1 only across different lineages, not within adult solid tumours.

### germline — refuting (moderate)

Groups: adult_solid

**Supporting**

- None. No germline SPI1 variant has been linked to cancer predisposition.

**Refuting**

- Germline mutations in SPI1 and MADD were explicitly shown **not** to contribute to familial chronic lymphocytic leukaemia ([PMID:17410194](https://pubmed.ncbi.nlm.nih.gov/17410194/)). That is a direct negative test of the only germline-cancer hypothesis SPI1 has attracted.
- The germline SPI1 phenotype that does exist is immunological, not oncological: NCBI Gene records `AGM10`, autosomal dominant agammaglobulinaemia 10, as a SPI1 phenotype (GeneID:6688, read 2026-12-08).

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases and map location read
from NCBI Gene and HGNC on the same date; database content can change under a
stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Recurrent SPI1 (PU.1) fusions in high-risk pediatric T cell acute lymphoblastic leukemia. *Nature genetics* | 2017 | [PMID:28671687](https://pubmed.ncbi.nlm.nih.gov/28671687/) · [doi](https://doi.org/10.1038/ng.3900) |
| 2 | Oncogenic cooperation between TCF7-SPI1 and NRAS(G12D) requires β-catenin activity to drive T-cell acute lymphoblastic leukemia. *Nature communications* | 2021 | [PMID:34230493](https://pubmed.ncbi.nlm.nih.gov/34230493/) · [doi](https://doi.org/10.1038/s41467-021-24442-9) |
| 3 | Heterozygous PU.1 mutations are associated with acute myeloid leukemia. *Blood* | 2002 | [PMID:12130514](https://pubmed.ncbi.nlm.nih.gov/12130514/) · [doi](https://doi.org/10.1182/blood.v100.3.998) |
| 4 | Are PU.1 mutations frequent genetic events in acute myeloid leukemia (AML)? *Blood* | 2002 | [PMID:12453885](https://pubmed.ncbi.nlm.nih.gov/12453885/) · [doi](https://doi.org/10.1182/blood-2002-08-2563) |
| 5 | Mutation analysis of the transcription factor PU.1 in younger adults (16 to 60 years) with acute myeloid leukemia: a study of the AML Study Group Ulm (AMLSG ULM). *Blood* | 2003 | [PMID:14597609](https://pubmed.ncbi.nlm.nih.gov/14597609/) · [doi](https://doi.org/10.1182/blood-2003-08-2654) |
| 6 | PU.1 and Junb: suppressing the formation of acute myeloid leukemia stem cells. *Cancer cell* | 2006 | [PMID:17157786](https://pubmed.ncbi.nlm.nih.gov/17157786/) · [doi](https://doi.org/10.1016/j.ccr.2006.11.009) |
| 7 | Germline mutations in SPI1 and MADD do not contribute to familial chronic lymphocytic leukaemia. *Leukemia* | 2007 | [PMID:17410194](https://pubmed.ncbi.nlm.nih.gov/17410194/) · [doi](https://doi.org/10.1038/sj.leu.2404646) |
| 8 | PU.1 negatively regulates tumorigenesis in non-small-cell lung cancer. *Medical oncology (Northwood, London, England)* | 2023 | [PMID:36648591](https://pubmed.ncbi.nlm.nih.gov/36648591/) · [doi](https://doi.org/10.1007/s12032-023-01946-6) |
| 9 | PU.1 Is Identified as a Novel Metastasis Suppressor in Hepatocellular Carcinoma Regulating the miR-615-5p/IGF2 Axis. *Asian Pacific journal of cancer prevention : APJCP* | 2015 | [PMID:25987019](https://pubmed.ncbi.nlm.nih.gov/25987019/) · [doi](https://doi.org/10.7314/apjcp.2015.16.9.3667) |
| 10 | SPI1-mediated MIR222HG transcription promotes proneural-to-mesenchymal transition of glioma stem cells and immunosuppressive polarization of macrophages. *Theranostics* | 2023 | [PMID:37351164](https://pubmed.ncbi.nlm.nih.gov/37351164/) · [doi](https://doi.org/10.7150/thno.82590) |
| 11 | PU.1 is a mediator of the reactive stromal response associated with castration-resistant prostate cancer. *Communications biology* | 2026 | [PMID:42215676](https://pubmed.ncbi.nlm.nih.gov/42215676/) · [doi](https://doi.org/10.1038/s42003-026-10297-7) |
| 12 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 13 | NCBI Gene — SPI1 (GeneID:6688), 11p11.2, aliases AGM10, OF, PU.1, SFPI1, SPI-1, SPI-A | — | [ncbi.nlm.nih.gov/gene/6688](https://www.ncbi.nlm.nih.gov/gene/6688) |
| 14 | HGNC — SPI1 (HGNC:11241), alias_symbol PU.1, SPI-A, OF, SFPI1, SPI-1 | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11241) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SPI1",
  "hgnc_id": "HGNC:11241",
  "aliases": [
    "PU.1",
    "SPI-1",
    "SPI-A",
    "SFPI1",
    "OF",
    "AGM10"
  ],
  "aliases_source": "NCBI Gene GeneID:6688 ('Also known as') and HGNC:11241 (alias_symbol), both read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "SPI1 (PU.1) is an established cancer gene in the haematological setting, where recurrent STMN1::SPI1 and TCF7::SPI1 fusions define a high-risk paediatric T-ALL subset and reduced PU.1 activity promotes AML stem cell formation. The adult solid claim this repository's only panel makes is a different matter: no somatic SPI1 alteration is reported there, the expression associations contradict one another, and PU.1 signal in bulk tumour largely reflects myeloid infiltration.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "glioma",
        "non-small-cell lung cancer",
        "hepatocellular carcinoma",
        "prostate"
      ],
      "note": "Reviewed and no driver role supported: no adult solid cohort reports recurrent SPI1 mutation or copy-number change, published expression associations run in opposite directions across glioma, lung and liver, and because PU.1 is the myeloid master regulator the SPI1 signal in a bulk tumour largely reports macrophage and stromal infiltration rather than the malignant cells."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "T-cell acute lymphoblastic leukaemia",
        "acute myeloid leukaemia"
      ],
      "note": "Both classes are supported in different lineages: recurrent SPI1 fusions are transforming gain-of-function lesions in T-ALL with functional confirmation and a cooperation model, while PU.1 with JunB suppresses AML stem cell formation; the separate claim that PU.1 point mutations recur in AML is contested, with two negative studies against the original report."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "paediatric T-cell acute lymphoblastic leukaemia"
      ],
      "note": "The SPI1 fusion subset was defined in paediatric T-ALL, at 3.9% of cases and with uniformly poor survival, so this is a paediatric haematological finding; no paediatric solid tumour cohort reports SPI1 alteration."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:28671687",
        "PMID:34230493"
      ],
      "note": "SPI1's well-replicated structural lesions, STMN1::SPI1 and TCF7::SPI1, occur in paediatric T-ALL and not in adult solid tumours. No publication located supports reporting SPI1 disruption in the group where this flag is set."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:12130514"
      ],
      "refuting": [
        "PMID:12453885",
        "PMID:14597609"
      ],
      "note": "Heterozygous PU.1 mutations were reported as associated with AML in 2002, but two independent studies in 2002 and 2003 found them to be infrequent. All of this evidence is haematological; no adult solid cohort reports SPI1 missense recurrence."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:12453885",
        "PMID:14597609"
      ],
      "note": "No recurrent SPI1 codon has been established in any tumour type; the 2002 AML variants were scattered and did not replicate. The negative AML mutation studies are the nearest published evidence against a hotspot."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:17157786"
      ],
      "note": "No adult solid cohort reports truncating SPI1 mutation. The tumour-suppressive arm of SPI1 biology that would justify this flag is myeloid, so it does not transfer to the group where the flag is set."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No SPI1 amplification has been reported in any tumour type, and nothing published addresses the question either way."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No homozygous SPI1 deletion has been reported in an adult solid tumour. Note that this flag and missense encode opposite directions of effect, which is coherent for SPI1 only across different lineages."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:17410194"
      ],
      "note": "Germline SPI1 mutations were explicitly shown not to contribute to familial chronic lymphocytic leukaemia, the only germline-cancer hypothesis this gene has attracted. The germline SPI1 phenotype that does exist is immunological rather than oncological, autosomal dominant agammaglobulinaemia 10."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 4 of 21 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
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
      "detail": "not in the OncoKB cancer gene list",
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
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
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
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:28671687",
      "type": "publication",
      "title": "Recurrent SPI1 (PU.1) fusions in high-risk pediatric T cell acute lymphoblastic leukemia.",
      "journal": "Nature genetics",
      "year": 2017,
      "pmid": "28671687",
      "doi": "10.1038/ng.3900",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28671687/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34230493",
      "type": "publication",
      "title": "Oncogenic cooperation between TCF7-SPI1 and NRAS(G12D) requires β-catenin activity to drive T-cell acute lymphoblastic leukemia.",
      "journal": "Nature communications",
      "year": 2021,
      "pmid": "34230493",
      "doi": "10.1038/s41467-021-24442-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34230493/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12130514",
      "type": "publication",
      "title": "Heterozygous PU.1 mutations are associated with acute myeloid leukemia.",
      "journal": "Blood",
      "year": 2002,
      "pmid": "12130514",
      "doi": "10.1182/blood.v100.3.998",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12130514/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12453885",
      "type": "publication",
      "title": "Are PU.1 mutations frequent genetic events in acute myeloid leukemia (AML)?",
      "journal": "Blood",
      "year": 2002,
      "pmid": "12453885",
      "doi": "10.1182/blood-2002-08-2563",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12453885/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:14597609",
      "type": "publication",
      "title": "Mutation analysis of the transcription factor PU.1 in younger adults (16 to 60 years) with acute myeloid leukemia: a study of the AML Study Group Ulm (AMLSG ULM).",
      "journal": "Blood",
      "year": 2003,
      "pmid": "14597609",
      "doi": "10.1182/blood-2003-08-2654",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14597609/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:17157786",
      "type": "publication",
      "title": "PU.1 and Junb: suppressing the formation of acute myeloid leukemia stem cells.",
      "journal": "Cancer cell",
      "year": 2006,
      "pmid": "17157786",
      "doi": "10.1016/j.ccr.2006.11.009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17157786/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:17410194",
      "type": "publication",
      "title": "Germline mutations in SPI1 and MADD do not contribute to familial chronic lymphocytic leukaemia.",
      "journal": "Leukemia",
      "year": 2007,
      "pmid": "17410194",
      "doi": "10.1038/sj.leu.2404646",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17410194/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36648591",
      "type": "publication",
      "title": "PU.1 negatively regulates tumorigenesis in non-small-cell lung cancer.",
      "journal": "Medical oncology (Northwood, London, England)",
      "year": 2023,
      "pmid": "36648591",
      "doi": "10.1007/s12032-023-01946-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36648591/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25987019",
      "type": "publication",
      "title": "PU.1 Is Identified as a Novel Metastasis Suppressor in Hepatocellular Carcinoma Regulating the miR-615-5p/IGF2 Axis.",
      "journal": "Asian Pacific journal of cancer prevention : APJCP",
      "year": 2015,
      "pmid": "25987019",
      "doi": "10.7314/apjcp.2015.16.9.3667",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25987019/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37351164",
      "type": "publication",
      "title": "SPI1-mediated MIR222HG transcription promotes proneural-to-mesenchymal transition of glioma stem cells and immunosuppressive polarization of macrophages.",
      "journal": "Theranostics",
      "year": 2023,
      "pmid": "37351164",
      "doi": "10.7150/thno.82590",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37351164/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42215676",
      "type": "publication",
      "title": "PU.1 is a mediator of the reactive stromal response associated with castration-resistant prostate cancer.",
      "journal": "Communications biology",
      "year": 2026,
      "pmid": "42215676",
      "doi": "10.1038/s42003-026-10297-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42215676/",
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
    },
    {
      "id": "NCBIGene:6688",
      "type": "database",
      "title": "NCBI Gene - SPI1 (GeneID:6688), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/6688",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:11241",
      "type": "database",
      "title": "HGNC - SPI1 (HGNC:11241), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11241",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
