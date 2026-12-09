# ABCB1 — evidence as a cancer driver

ABCB1 encodes P-glycoprotein (MDR1), the ATP-binding-cassette efflux pump that
exports taxanes, anthracyclines, vinca alkaloids and many other cytotoxics out
of the cell. Seven panels list it, all of them as a somatic driver: the five
Hartwig adult-solid panels carry it as a **TSG** with hotspot, missense,
nonsense, splice, disruption and deletion all set, UMCCR_AS carries it as
**ONCO** with germline added, and ITCC_PEAD carries it as **ONCO**. No driver
claim survives a search — `ABCB1[Title] AND driver[Title]` returns nothing, and
nor does the symbol paired with `somatic`, `oncogene` or `tumor suppressor`.
What the literature supports, and supports strongly, is a **treatment** role of
the resistance-determinant kind: focal amplification of the ABCB1 locus and
promoter-swap fusions that drive P-glycoprotein overexpression are recurrent,
selected events in chemotherapy-resistant tumours. `treatment` is the only
class the evidence supports anywhere in this file, and it reaches moderate
confidence, so the verdict is `established` — the empty driver column is the
shape of the case, not a hole in it. The single most important caveat is one of
**direction**: the cancer-relevant ABCB1 event is gain and overexpression,
while the Hartwig rows report deletion and loss of function, which is the
opposite of what the evidence describes.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Aliases searched

The driver question is answered negatively here, so the breadth of the query matters. MDR1 is the name most of the field published under, and it was searched.

| Symbol | Source | What it returned |
| --- | --- | --- |
| `ABCB1` | HGNC:40, approved symbol | Thousands of records, overwhelmingly transporter pharmacology and chemoresistance. Zero for `driver`, `somatic`, `oncogene` or `tumor suppressor` in the title. |
| `MDR1` | NCBI Gene "Also known as" (GeneID 5243) | The dominant historical name. `MDR1[Title] AND (somatic OR driver)[Title]` returns one 1991 monoclonal-antibody paper, not a driver claim. |
| `P-GP` / `p-170` / `GP170` | NCBI Gene "Also known as" | Protein-level names; retrieve the same multidrug-resistance literature. No somatic-genetics yield. |
| `PGY1`, `ABC20`, `CD243`, `CLCS`, `ENPAT` | NCBI Gene "Also known as" | No additional cancer-genetics records. |

## Gene class by cancer type

### Adult solid tumours — treatment (resistance determinant), moderate confidence

The evidence here is about therapy, not about tumour initiation. Patch and
colleagues sequenced 92 high-grade serous ovarian cancers spanning primary
refractory, resistant, sensitive and matched acquired-resistant disease, and
found a recurrent promoter fusion associated with overexpression of the drug
efflux pump MDR1 among the mechanisms of acquired resistance
([PMID:26017449](https://pubmed.ncbi.nlm.nih.gov/26017449/)). The same
direction is seen in pancreatic cancer, where ABCB1 overexpression through
locus amplification is described as an actionable target against paclitaxel
resistance ([PMID:38163893](https://pubmed.ncbi.nlm.nih.gov/38163893/)), and
in the broader 7q21 amplicon literature
([PMID:29145976](https://pubmed.ncbi.nlm.nih.gov/29145976/)). Two recent
reviews treat P-glycoprotein as the archetypal multidrug-resistance mechanism
and as a drug target in its own right
([PMID:37654171](https://pubmed.ncbi.nlm.nih.gov/37654171/) ·
[PMID:37442207](https://pubmed.ncbi.nlm.nih.gov/37442207/)).

That is a `treatment` class of the **resistance-determinant** kind. It is not
`onco` and it is not `tsg`. The Hartwig rows, which call ABCB1 a TSG and set
`reportDeletion`, point the wrong way: the selected event is copy gain and
overexpression, and a deletion of ABCB1 would if anything predict *more* drug
sensitivity. The UMCCR_AS row calls it ONCO, which at least has the direction
right, but reaches it through hotspot and missense flags that no publication
supports.

### Haematological — treatment (resistance determinant), low confidence

No panel in this repository lists ABCB1 in the haematological group, but the
group was searched rather than skipped, because P-glycoprotein efflux has been
studied in acute leukaemia for three decades. What turns up is genotype-
association work rather than somatic genetics: a genetic study reports an
association between the common `ABCB1` C3435T (rs1045642) variant and acute
myeloid leukaemia
([PMID:41520507](https://pubmed.ncbi.nlm.nih.gov/41520507/)). That is a single
centre and a common polymorphism, so the confidence is low, and the class is
again `treatment` rather than any driver role.

### Paediatric — treatment (selection biomarker), low confidence

ITCC_PEAD lists ABCB1 as a paediatric **ONCO** entry with hotspot, missense,
nonsense, splice, disruption, amplification and deletion all set. Nothing in
the paediatric literature supports that. What does exist is pharmacogenomic: a
meta-analysis links the germline `ABCB1` C3435T polymorphism to
methotrexate-related toxicity in paediatric acute lymphoblastic leukaemia
([PMID:40029037](https://pubmed.ncbi.nlm.nih.gov/40029037/)), and a Chinese
cohort implicates the same variant, but not MTHFR C677T or A1298C, in
high-dose methotrexate toxicity
([PMID:38559593](https://pubmed.ncbi.nlm.nih.gov/38559593/)). This is
`treatment` of the **selection** kind — a dosing and toxicity marker, the same
shape of claim as UGT1A1 and irinotecan. It is a germline common variant, so
the somatic SNV flags on the ITCC row cannot report it, and `reportPGX` is not
set on any ABCB1 row in this repository.

## Events

### hotspot — untested (high)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. `ABCB1[Title]` and `MDR1[Title]` paired with `hotspot`, `somatic` and `driver` return no cohort reporting recurrent ABCB1 point mutations under selection.

### missense — untested (high)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found; the same title searches return only transporter-pharmacology work on engineered or polymorphic variants.

### truncating — untested (high)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

### disruption — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Recurrent ABCB1 promoter fusions drive MDR1 overexpression and acquired chemotherapy resistance in high-grade serous ovarian cancer. ([PMID:26017449](https://pubmed.ncbi.nlm.nih.gov/26017449/))

**Refuting**

- The same structural events raise rather than abolish P-glycoprotein, so a disruption call read as loss of function reports the opposite of the selected biology. ([PMID:29145976](https://pubmed.ncbi.nlm.nih.gov/29145976/) · [PMID:38163893](https://pubmed.ncbi.nlm.nih.gov/38163893/))

### deletion — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- The selected copy-number event at this locus is amplification driving overexpression, not deletion. ([PMID:38163893](https://pubmed.ncbi.nlm.nih.gov/38163893/) · [PMID:29145976](https://pubmed.ncbi.nlm.nih.gov/29145976/))
- Resistance arises from more P-glycoprotein, not less, in every mechanistic review of the pump. ([PMID:37654171](https://pubmed.ncbi.nlm.nih.gov/37654171/) · [PMID:37442207](https://pubmed.ncbi.nlm.nih.gov/37442207/))

### amplification — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- ABCB1 overexpression through locus amplification is an actionable driver of paclitaxel resistance in pancreatic cancer cells. ([PMID:38163893](https://pubmed.ncbi.nlm.nih.gov/38163893/))
- Amplification of the ABCB1-containing 7q21 region confers multidrug resistance through coordinated overexpression of several resistance proteins. ([PMID:29145976](https://pubmed.ncbi.nlm.nih.gov/29145976/))

**Refuting**

- The 7q21 amplicon carries other resistance genes, so ABCB1 amplification is not by itself proof that ABCB1 is the effector. ([PMID:29145976](https://pubmed.ncbi.nlm.nih.gov/29145976/))

### germline — mixed (low)

Groups: adult_solid

**Supporting**

- ABCB1 C3435T genotype is associated with methotrexate-related toxicity in paediatric ALL in a meta-analysis and an independent cohort. ([PMID:40029037](https://pubmed.ncbi.nlm.nih.gov/40029037/) · [PMID:38559593](https://pubmed.ncbi.nlm.nih.gov/38559593/))
- ABCB1 c.3435C>T is associated with platinum toxicity in a preliminary oncology study. ([PMID:30796464](https://pubmed.ncbi.nlm.nih.gov/30796464/))

**Refuting**

- A ten-year follow-up study found no association between ABCB1 G2677T/A or C3435T and breast-cancer survival. ([PMID:35627114](https://pubmed.ncbi.nlm.nih.gov/35627114/))

## Evidence against

The counter-argument was searched for deliberately and it is one-sided. Title
searches pairing `ABCB1` or `MDR1` with `driver`, `somatic`, `oncogene` and
`tumor suppressor` return nothing at all, so the absence is a checked absence
rather than an unexamined one. ABCB1 is also a plausible candidate for the
artefact Lawrence and colleagues described, in which long and highly expressed
genes reach statistical significance without being under selection
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)); ABCB1 is a
1,280-residue transporter that is strongly expressed in several normal
epithelia, and none of the panels here cites a cohort that passed a
covariate-corrected significance test for it.

The one place a counter-argument exists in the other direction is the germline
pharmacogenomic claim. Toxicity associations for C3435T replicate reasonably
well in paediatric methotrexate studies, but a ten-year Polish follow-up found
no association between ABCB1 genotypes and breast-cancer survival
([PMID:35627114](https://pubmed.ncbi.nlm.nih.gov/35627114/)), which is worth
keeping in view before treating the genotype as an outcome predictor.

## Resource coverage

Checked on 2026-12-08. The offline half came from `resource_hits.py` reading
UMCCR's `gene_panels` membership table; OncoKB's public `cancerGeneList.txt`
answered OncoKB, MSK-IMPACT, MSK-HEME and both Foundation panels in one
download; CACAO's GRCh38 hotspot, CIViC and ClinVar tables were read from the
project's GitHub repository. The pattern is consistent and it matters: ABCB1
is carried by text-mining and literature-derived catalogues and by no
clinical panel at all.

| Resource | Status | What it says |
| --- | --- | --- |
| CancerMine | listed | Role: oncogene (UMCCR's CancerMine processing) |
| NCG (known) | absent | Listed, no role assigned; known vs candidate not distinguishable from the local table |
| CGC tier 1 | absent | Not in the Cancer Gene Census gene set in either mirror checked |
| CACAO | absent | No entry in the hotspot, CIViC or ClinVar GRCh38 tables |
| CPSR | absent | — |
| CGC tier 2 | absent | — |
| AZ300 | unchecked | No public gene list; not in the local UMCCR bundle |
| Familial Cancer | unchecked | Only familial-cancer list locally is the PMCC FCC source table, which does not carry ABCB1; could not confirm it is the same list |
| OncoKB annotated | listed | OncoKB annotated cancer gene; Gene Type ONCOGENE |
| MSK-IMPACT | absent | — |
| MSK-IMPACT Heme | absent | — |
| PMCC-CCP | absent | — |
| Illumina TSO500 | absent | Not in this repository's tso500-2.3.0 driver panel either |
| Tempus xT | unchecked | Gene content published only in assay documentation |
| FoundationOne CDx | absent | — |
| FoundationOne Heme | absent | — |

The disagreement worth noting: OncoKB annotates ABCB1 as an **oncogene** and
CancerMine text-mines the same role, yet no clinical panel ships it and the
Census does not carry it. The reading in this file — resistance determinant,
not oncogene — is consistent with that pattern, since efflux-pump papers read
as "oncogene" to a text miner without any cohort behind the call.

## Sources

Resolved through PubMed on 2026-12-08; title, journal, year and DOI are copied as the API returned them.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Whole-genome characterization of chemoresistant ovarian cancer. *Nature* | 2015 | [PMID:26017449](https://pubmed.ncbi.nlm.nih.gov/26017449/) · [doi](https://doi.org/10.1038/nature14410) |
| 2 | Not only P-glycoprotein: Amplification of the ABCB1-containing chromosome region 7q21 confers multidrug resistance upon cancer cells by coordinated overexpression of an assortment of resistance-related proteins. *Drug resistance updates* | 2017 | [PMID:29145976](https://pubmed.ncbi.nlm.nih.gov/29145976/) · [doi](https://doi.org/10.1016/j.drup.2017.10.003) |
| 3 | ABCB1 overexpression through locus amplification represents an actionable target to combat paclitaxel resistance in pancreatic cancer cells. *Journal of experimental & clinical cancer research : CR* | 2024 | [PMID:38163893](https://pubmed.ncbi.nlm.nih.gov/38163893/) · [doi](https://doi.org/10.1186/s13046-023-02879-8) |
| 4 | Mechanism of multidrug resistance to chemotherapy mediated by P‑glycoprotein (Review). *International journal of oncology* | 2023 | [PMID:37654171](https://pubmed.ncbi.nlm.nih.gov/37654171/) · [doi](https://doi.org/10.3892/ijo.2023.5567) |
| 5 | Strategies to overcome cancer multidrug resistance (MDR) through targeting P-glycoprotein (ABCB1): An updated review. *Pharmacology & therapeutics* | 2023 | [PMID:37442207](https://pubmed.ncbi.nlm.nih.gov/37442207/) · [doi](https://doi.org/10.1016/j.pharmthera.2023.108488) |
| 6 | Association between ABCB1 C3435 T polymorphism- and methotrexate-related toxicity in pediatric acute lymphoblastic leukemia: a meta-analysis. *Hematology (Amsterdam, Netherlands)* | 2025 | [PMID:40029037](https://pubmed.ncbi.nlm.nih.gov/40029037/) · [doi](https://doi.org/10.1080/16078454.2025.2469373) |
| 7 | Involvement of the ABCB1 C3435T Variant but Not the MTHFR C677T or MTHFR A1298C Variant in High-Dose Methotrexate-Induced Toxicity in Pediatric Acute Lymphoblastic Leukemia Patients in China. *International journal of general medicine* | 2024 | [PMID:38559593](https://pubmed.ncbi.nlm.nih.gov/38559593/) · [doi](https://doi.org/10.2147/IJGM.S453394) |
| 8 | ABCB1 c.3435C>T polymorphism is associated with platinum toxicity: a preliminary study. *Cancer chemotherapy and pharmacology* | 2019 | [PMID:30796464](https://pubmed.ncbi.nlm.nih.gov/30796464/) · [doi](https://doi.org/10.1007/s00280-019-03794-6) |
| 9 | No Association between ABCB1 G2677T/A or C3435T Polymorphisms and Survival of Breast Cancer Patients-A 10-Year Follow-Up Study in the Polish Population. *Genes* | 2022 | [PMID:35627114](https://pubmed.ncbi.nlm.nih.gov/35627114/) · [doi](https://doi.org/10.3390/genes13050729) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | Association of the ABCB1 gene polymorphism C3435T (rs1045642) with acute myeloid leukemia: A genetic study. *Hematology, transfusion and cell therapy* | 2026 | [PMID:41520507](https://pubmed.ncbi.nlm.nih.gov/41520507/) · [doi](https://doi.org/10.1016/j.htct.2025.106239) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ABCB1",
  "hgnc_id": "HGNC:40",
  "aliases": [
    "ABC20",
    "CD243",
    "CLCS",
    "ENPAT",
    "GP170",
    "MDR1",
    "P-GP",
    "PGY1",
    "p-170"
  ],
  "aliases_source": "NCBI Gene GeneID:5243, \"Also known as\" field, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ABCB1 is not a cancer driver - no cohort or functional study reports somatic ABCB1 mutations under selection - but it is a well-evidenced treatment-resistance determinant, through locus amplification and promoter fusions that raise P-glycoprotein and pump out taxanes, anthracyclines and other substrates.",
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
        "high-grade serous ovarian",
        "pancreatic"
      ],
      "note": "Resistance determinant: promoter fusions and 7q21 amplification raise P-glycoprotein in chemoresistant disease, which is the opposite direction to the TSG and deletion flags the Hartwig panels set."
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
        "acute myeloid leukaemia"
      ],
      "note": "Searched although no panel here lists it in this group; only a single-centre C3435T genotype association with AML was found, so the treatment call is weak."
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
        "acute lymphoblastic leukaemia"
      ],
      "note": "Selection biomarker: germline C3435T is linked to methotrexate toxicity in paediatric ALL, which the ITCC row's somatic SNV flags cannot report."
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
      "confidence": "high",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports recurrent somatic ABCB1 point mutations under selection. Title searches on the symbol and on MDR1 paired with hotspot, somatic and driver return nothing. The absence is checked, not assumed."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "high",
      "supporting": [],
      "refuting": [],
      "note": "The ABCB1 missense literature is transporter pharmacology on engineered or polymorphic variants, not somatic selection. No cohort reports recurrent somatic missense."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "high",
      "supporting": [],
      "refuting": [],
      "note": "Nothing published addresses somatic truncating ABCB1 variants in tumours either way."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:26017449"
      ],
      "refuting": [
        "PMID:29145976",
        "PMID:38163893"
      ],
      "note": "Structural events at the ABCB1 locus are real and recurrent in chemoresistant ovarian cancer, so the flag fires on something genuine. But they are promoter swaps that raise P-glycoprotein, so reading a disruption call as loss of function inverts the biology."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:38163893",
        "PMID:29145976",
        "PMID:37654171",
        "PMID:37442207"
      ],
      "note": "The selected copy-number event at this locus is amplification, not deletion. Losing ABCB1 would predict greater drug sensitivity, which is why the Hartwig deletion flag points the wrong way."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:38163893",
        "PMID:29145976"
      ],
      "refuting": [
        "PMID:29145976"
      ],
      "note": "Focal gain of the ABCB1 locus drives P-glycoprotein overexpression and taxane resistance. The 7q21 amplicon carries other resistance genes, so the amplification is not by itself proof that ABCB1 is the effector."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:40029037",
        "PMID:38559593",
        "PMID:30796464"
      ],
      "refuting": [
        "PMID:35627114"
      ],
      "note": "The germline signal is pharmacogenomic, not predisposition: C3435T associates with methotrexate and platinum toxicity. A ten-year follow-up found no association with breast-cancer survival, and no study reports ABCB1 germline cancer risk."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Role: oncogene, per UMCCR's gene_panels CancerMine processing; the underlying publication and citation counts were not read",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 3 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "cgc_tier1",
      "status": "absent",
      "role": "",
      "detail": "Not in the Cancer Gene Census gene set in either mirror checked (OncoKB cancerGeneList.txt COSMIC CGC v99 column; ICGC Cancer Gene Census gene set, 717 genes)",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "cacao",
      "status": "absent",
      "role": "",
      "detail": "No ABCB1 row in the GRCh38 hotspot, CIViC or ClinVar pathogenic tables",
      "url": "https://github.com/sigven/cacao",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "cpsr",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://sigven.github.io/cpsr/articles/virtual_panels.html",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "cgc_tier2",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "az300",
      "status": "unchecked",
      "role": "",
      "detail": "No standalone public gene list and none in the local UMCCR gene_panels checkout",
      "url": "",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "familial_cancer",
      "status": "unchecked",
      "role": "",
      "detail": "The only familial-cancer source in the local UMCCR germline bundle is the PMCC FCC table, which does not carry ABCB1, but it could not be confirmed to be this list",
      "url": "",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "oncokb",
      "status": "listed",
      "role": "ONCO",
      "detail": "OncoKB annotated cancer gene; Gene Type ONCOGENE (cancerGeneList.txt, 1247 genes)",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "pmcc_ccp",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.petermac.org/",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "illumina_ts500",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://emea.illumina.com/products/by-type/clinical-research-products/trusight-oncology-500.html",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "tempus",
      "status": "unchecked",
      "role": "",
      "detail": "Gene content is published in assay documentation rather than as a fetchable list",
      "url": "https://www.tempus.com/oncology/genomic-profiling/",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "foundation_one",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-08"
    }
  ],
  "sources": [
    {
      "id": "PMID:26017449",
      "type": "publication",
      "title": "Whole-genome characterization of chemoresistant ovarian cancer.",
      "journal": "Nature",
      "year": 2015,
      "pmid": "26017449",
      "doi": "10.1038/nature14410",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26017449/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29145976",
      "type": "publication",
      "title": "Not only P-glycoprotein: Amplification of the ABCB1-containing chromosome region 7q21 confers multidrug resistance upon cancer cells by coordinated overexpression of an assortment of resistance-related proteins.",
      "journal": "Drug resistance updates : reviews and commentaries in antimicrobial and anticancer chemotherapy",
      "year": 2017,
      "pmid": "29145976",
      "doi": "10.1016/j.drup.2017.10.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29145976/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38163893",
      "type": "publication",
      "title": "ABCB1 overexpression through locus amplification represents an actionable target to combat paclitaxel resistance in pancreatic cancer cells.",
      "journal": "Journal of experimental & clinical cancer research : CR",
      "year": 2024,
      "pmid": "38163893",
      "doi": "10.1186/s13046-023-02879-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38163893/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37654171",
      "type": "publication",
      "title": "Mechanism of multidrug resistance to chemotherapy mediated by P‑glycoprotein (Review).",
      "journal": "International journal of oncology",
      "year": 2023,
      "pmid": "37654171",
      "doi": "10.3892/ijo.2023.5567",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37654171/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37442207",
      "type": "publication",
      "title": "Strategies to overcome cancer multidrug resistance (MDR) through targeting P-glycoprotein (ABCB1): An updated review.",
      "journal": "Pharmacology & therapeutics",
      "year": 2023,
      "pmid": "37442207",
      "doi": "10.1016/j.pharmthera.2023.108488",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37442207/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40029037",
      "type": "publication",
      "title": "Association between ABCB1 C3435 T polymorphism- and methotrexate-related toxicity in pediatric acute lymphoblastic leukemia: a meta-analysis.",
      "journal": "Hematology (Amsterdam, Netherlands)",
      "year": 2025,
      "pmid": "40029037",
      "doi": "10.1080/16078454.2025.2469373",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40029037/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38559593",
      "type": "publication",
      "title": "Involvement of the ABCB1 C3435T Variant but Not the MTHFR C677T or MTHFR A1298C Variant in High-Dose Methotrexate-Induced Toxicity in Pediatric Acute Lymphoblastic Leukemia Patients in China.",
      "journal": "International journal of general medicine",
      "year": 2024,
      "pmid": "38559593",
      "doi": "10.2147/IJGM.S453394",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38559593/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30796464",
      "type": "publication",
      "title": "ABCB1 c.3435C>T polymorphism is associated with platinum toxicity: a preliminary study.",
      "journal": "Cancer chemotherapy and pharmacology",
      "year": 2019,
      "pmid": "30796464",
      "doi": "10.1007/s00280-019-03794-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30796464/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35627114",
      "type": "publication",
      "title": "No Association between ABCB1 G2677T/A or C3435T Polymorphisms and Survival of Breast Cancer Patients-A 10-Year Follow-Up Study in the Polish Population.",
      "journal": "Genes",
      "year": 2022,
      "pmid": "35627114",
      "doi": "10.3390/genes13050729",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35627114/",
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
      "id": "PMID:41520507",
      "type": "publication",
      "title": "Association of the ABCB1 gene polymorphism C3435T (rs1045642) with acute myeloid leukemia: A genetic study.",
      "journal": "Hematology, transfusion and cell therapy",
      "year": 2026,
      "pmid": "41520507",
      "doi": "10.1016/j.htct.2025.106239",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41520507/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
