# ACOX1 — evidence as a cancer driver

ACOX1 encodes acyl-CoA oxidase 1, the first and rate-limiting enzyme of
peroxisomal fatty-acid β-oxidation. Four Hartwig adult solid panels call it an
oncogene and report amplification (3.0.0 adds high expression and novel splice
junctions); the ITCC paediatric panel calls it a tumour suppressor and reports
missense, truncating and disruptive variants. Neither call is supported by
somatic cancer genomics: ACOX1 is absent from OncoKB's cancer gene list and
from the Cancer Gene Census, and no publication reports it as a recurrently
amplified or recurrently mutated driver. The literature that does exist pulls
in two directions, which is why the verdict is `mixed-signals` rather than
`insufficient` — in colorectal, clear-cell renal and gastric cancer ACOX1 is
consistently **down**-regulated and its loss promotes growth, while in liver
and oral squamous carcinoma raised ACOX1 activity is the tumour-promoting
state. A third strand, new to this review, sits outside the driver question
entirely: in chronic lymphocytic leukaemia, myeloma and lymphoma, ACOX1 is a
metabolic dependency and a drug target, with an orally available inhibitor
active in xenografts. The most important caveat remains the direction one —
the adult solid panels report ACOX1 gain, and most of the published evidence
is about ACOX1 loss.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Aliases searched

The verdict is negative about the driver claim, so the breadth of the query matters. The previous review of this gene recorded only one alias; the full NCBI list is five, and two of them are symbol traps.

| Symbol | Source | What it returned |
| --- | --- | --- |
| `ACOX1` | HGNC:119, approved symbol | The whole functional literature used here: colorectal, renal, gastric, liver, oral squamous, and the haematological papers. |
| `PALMCOX` | NCBI Gene "Also known as" (GeneID 51) | Nothing in cancer. |
| `SCOX`, `MITCH` | NCBI Gene "Also known as" | Two hits combined with cancer terms, neither about this gene; `MITCH` is used as a study acronym. |
| `AOX`, `ACOX` | NCBI Gene "Also known as" | A symbol trap. `AOX[Title]` with cancer terms returns an antioxidant-nanoparticle paper and a hepatocellular study about **AOX1** (aldehyde oxidase 1), a different gene. Nothing retrieved under these symbols is evidence about ACOX1. |

## Gene class by cancer type

### Adult solid tumours — TSG, not ONCO (low confidence)

The functional literature describes ACOX1 as tumour-suppressive, not oncogenic. In colorectal cancer, ACOX1 is highly downregulated, its depletion promotes cell proliferation in vitro and colorectal tumorigenesis in mouse models, and its overexpression inhibits patient-derived xenograft growth; the authors identify ACOX1 as a tumour suppressor ([PMID:36878899](https://pubmed.ncbi.nlm.nih.gov/36878899/); an author correction was published in 2023, [PMID:37012249](https://pubmed.ncbi.nlm.nih.gov/37012249/)). An independent colorectal study found ACOX1 significantly downregulated with lower expression associated with worse prognosis, and overexpression reducing proliferation and metastasis ([PMID:39849090](https://pubmed.ncbi.nlm.nih.gov/39849090/)). In gastric cancer, downregulating ACOX1 promoted proliferation, migration and invasion ([PMID:41093222](https://pubmed.ncbi.nlm.nih.gov/41093222/)). In clear cell renal cell carcinoma, both mRNA and protein were significantly downregulated and lower expression tracked worse outcome ([PMID:37724116](https://pubmed.ncbi.nlm.nih.gov/37724116/)).

Against that sit two tumour types where more ACOX1 activity is the harmful state: hepatocellular carcinoma, where SIRT5 loss raises ACOX1 activity and oxidative DNA damage ([PMID:29491006](https://pubmed.ncbi.nlm.nih.gov/29491006/)), and oral squamous cell carcinoma, where a miR-31-5p–ACOX1 axis enhances tumorigenic fitness ([PMID:29290822](https://pubmed.ncbi.nlm.nih.gov/29290822/)). The confidence is low because all of this is expression and functional work; no cohort has reported ACOX1 as a significantly mutated, deleted or amplified gene.

### Haematological — treatment (target), low confidence

No panel in this repository lists ACOX1 in the haematological group, but the group was searched on its own terms this time rather than skipped, and it is not empty. In chronic lymphocytic leukaemia, ACOX1 is overexpressed and peroxisomal fatty-acid β-oxidation is an essential metabolic feature; blocking ACOX1 caused lipid-droplet accumulation and caspase-dependent death in CLL B-cells including poor-prognosis cases, spared non-tumour blood cells, and was synergistic with BTK inhibition ([PMID:38057495](https://pubmed.ncbi.nlm.nih.gov/38057495/)). In multiple myeloma, an orally available ACOX1 inhibitor cooperated with bortezomib against bortezomib-resistant xenografts ([PMID:39885295](https://pubmed.ncbi.nlm.nih.gov/39885295/)). In lymphoma cells, ACOX1 destabilises p73 and its suppression potentiates doxorubicin-induced apoptosis ([PMID:31401980](https://pubmed.ncbi.nlm.nih.gov/31401980/)).

That is a `treatment` class of the **target** kind, and nothing here is a driver claim: ACOX1 is a dependency these tumours acquire, not a gene under mutational selection. The confidence is low because the work is preclinical — cell lines and xenografts, no clinical-stage ACOX1 inhibitor and no patient data.

### Paediatric — no driver role supported (low confidence)

No paediatric cancer study of ACOX1 was found. The paediatric ACOX1 literature is about peroxisomal acyl-CoA oxidase deficiency, a rare autosomal **recessive** neurodegenerative disorder caused by biallelic loss-of-function ACOX1 variants — frameshift and missense compound heterozygotes presenting with hypotonia, seizures, developmental delay and cerebellar white-matter disease ([PMID:33234382](https://pubmed.ncbi.nlm.nih.gov/33234382/) · [PMID:26965209](https://pubmed.ncbi.nlm.nih.gov/26965209/)). No cancer predisposition is described there, and ACOX1 is not among the drivers reported in the paediatric pan-cancer landscape ([PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)). The group is recorded as reviewed with class `none`: the ITCC panel's TSG call is the panel's, not the literature's, and this review does not carry it forward.

## Events

### amplification — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. No publication reporting recurrent ACOX1 amplification in any tumour type was located.

**Refuting**

- ACOX1 is highly downregulated in colorectal cancer and its depletion drives tumorigenesis. ([PMID:36878899](https://pubmed.ncbi.nlm.nih.gov/36878899/))
- ACOX1 is downregulated in gastric cancer, and knocking it down promotes proliferation, migration and invasion. ([PMID:41093222](https://pubmed.ncbi.nlm.nih.gov/41093222/))
- ACOX1 mRNA and protein are lost in clear cell renal cell carcinoma, and lower expression tracks worse outcome. ([PMID:37724116](https://pubmed.ncbi.nlm.nih.gov/37724116/))

Marked refuting rather than untested because the direction is actively wrong, not merely unstudied. Reporting an amplification implies that more ACOX1 is the oncogenic state; three independent studies in three tumour types report that ACOX1 is lost in tumours and that losing it is what promotes growth, invasion and poor outcome.

### expression — mixed (low)

Groups: adult_solid

**Supporting**

- SIRT5 downregulation in liver cancer raises ACOX1 activity, H₂O₂ production and oxidative DNA damage — high ACOX1 is the harmful state there. ([PMID:29491006](https://pubmed.ncbi.nlm.nih.gov/29491006/))
- A miR-31-5p–ACOX1 axis enhances tumorigenic fitness in oral squamous cell carcinoma. ([PMID:29290822](https://pubmed.ncbi.nlm.nih.gov/29290822/))

**Refuting**

- ACOX1 overexpression raises ROS, activates autophagy and suppresses colorectal proliferation and migration; low expression predicts worse survival. ([PMID:39849090](https://pubmed.ncbi.nlm.nih.gov/39849090/))
- Loss, not gain, of ACOX1 marks clear cell renal cell carcinoma. ([PMID:37724116](https://pubmed.ncbi.nlm.nih.gov/37724116/))

Genuinely tissue-dependent, which is why the direction is mixed and the confidence low. A pan-cancer `reportHighExpression=TRUE` flag will be right in liver and oral squamous disease and wrong in colon and kidney. Note also that the liver evidence is for ACOX1 *enzymatic activity* driven by a post-translational modification, which an RNA-level high-expression call does not measure.

### splice_junction — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None. Searched PubMed for ACOX1 with `splicing`, `splice` and `isoform` in the title; nothing addressing novel splice junctions in tumours was found.

### missense — untested (low)

Groups: paediatric

**Supporting**

- None.

**Refuting**

- None. The only ACOX1 missense literature is recessive peroxisomal ACOX1 deficiency, where a missense allele in trans with a frameshift causes neurodegeneration rather than cancer. ([PMID:33234382](https://pubmed.ncbi.nlm.nih.gov/33234382/))

### truncating — untested (low)

Groups: paediatric

**Supporting**

- None.

**Refuting**

- None. Truncating ACOX1 alleles are well described, but only as the recessive cause of a peroxisomal metabolic disease, with no reported tumour risk in carriers. ([PMID:26965209](https://pubmed.ncbi.nlm.nih.gov/26965209/))

### disruption — untested (low)

Groups: paediatric

**Supporting**

- None.

**Refuting**

- None. No study of structural disruption of ACOX1 in any tumour was found.

## Evidence against

Searched deliberately: PubMed for ACOX1 combined with `passenger`, `artefact`, `artifact`, `reappraisal` and `revisited` in the title (no hits); ACOX1 with `driver`, `oncogene`, `mutation` and `amplification` in the title (one hit, a case report of a peroxisomal-disease ACOX1 mutation, [PMID:26965209](https://pubmed.ncbi.nlm.nih.gov/26965209/), not a cancer paper); and ACOX1 free-text with `copy number` and `amplified`, which returned nothing about ACOX1 as an amplified cancer gene. The aliases above were searched as well, and the two ambiguous ones returned papers about different genes.

ACOX1 was also tested against the standard significance-artefact argument — that long, late-replicating and highly expressed genes reach statistical significance spuriously ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). That argument does not apply here, because ACOX1's presence on these panels does not appear to rest on a recurrence p-value from any published cohort at all. The more likely explanation is an expression- or pathway-derived inclusion rather than a driver-discovery one, and the maintainers are better placed than this review to say which.

## Resource coverage

Checked on 2026-12-08. `resource_hits.py` reports ACOX1 in **no source at all** in UMCCR's `gene_panels` membership table, and the web checks agree: it is not in OncoKB's cancer gene list, not in the Cancer Gene Census gene set in either mirror, and not in CACAO. For a gene carried by four Hartwig adult-solid panels, that is the most informative line in this file — nobody else is carrying it.

| Resource | Status | What it says |
| --- | --- | --- |
| CancerMine | absent | — |
| NCG (known) | absent | — |
| CGC tier 1 | absent | Not in the Cancer Gene Census gene set in either mirror checked |
| CACAO | absent | No entry in the hotspot, CIViC or ClinVar GRCh38 tables |
| CPSR | absent | — |
| CGC tier 2 | absent | — |
| AZ300 | unchecked | No public gene list; not in the local UMCCR bundle |
| Familial Cancer | unchecked | The PMCC FCC table in the local UMCCR germline bundle does not carry ACOX1, but it could not be confirmed to be this list |
| OncoKB annotated | absent | Not among the 1247 genes in `cancerGeneList.txt` |
| MSK-IMPACT | absent | — |
| MSK-IMPACT Heme | absent | — |
| PMCC-CCP | absent | — |
| Illumina TSO500 | absent | Not in this repository's tso500-2.3.0 driver panel either |
| Tempus xT | unchecked | Gene content published only in assay documentation |
| FoundationOne CDx | absent | — |
| FoundationOne Heme | absent | — |

## Sources

Resolved through PubMed; titles, journals, years and DOIs are as the API returned them. Entries 1–11 were resolved on 2026-12-02 and carried forward, entries 12–14 on 2026-12-08. The database entry was read on 2026-12-08 and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression *Cell Discovery* | 2023 | [PMID:36878899](https://pubmed.ncbi.nlm.nih.gov/36878899/) · [doi](https://doi.org/10.1038/s41421-022-00515-x) |
| 2 | Author Correction: Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression *Cell Discovery* | 2023 | [PMID:37012249](https://pubmed.ncbi.nlm.nih.gov/37012249/) · [doi](https://doi.org/10.1038/s41421-023-00540-4) |
| 3 | ACOX1 activates autophagy via the ROS/mTOR pathway to suppress proliferation and migration of colorectal cancer *Scientific Reports* | 2025 | [PMID:39849090](https://pubmed.ncbi.nlm.nih.gov/39849090/) · [doi](https://doi.org/10.1038/s41598-025-87728-8) |
| 4 | CLIC1 regulates cellular oxidative stress and gastric cancer progress by enhancing ACOX1 ubiquitination *International Journal of Biological Macromolecules* | 2025 | [PMID:41093222](https://pubmed.ncbi.nlm.nih.gov/41093222/) · [doi](https://doi.org/10.1016/j.ijbiomac.2025.148292) |
| 5 | Loss of ACOX1 in clear cell renal cell carcinoma and its correlation with clinical features *Open Life Sciences* | 2023 | [PMID:37724116](https://pubmed.ncbi.nlm.nih.gov/37724116/) · [doi](https://doi.org/10.1515/biol-2022-0696) |
| 6 | SIRT5 inhibits peroxisomal ACOX1 to prevent oxidative damage and is downregulated in liver cancer *EMBO Reports* | 2018 | [PMID:29491006](https://pubmed.ncbi.nlm.nih.gov/29491006/) · [doi](https://doi.org/10.15252/embr.201745124) |
| 7 | MiR-31-5p-ACOX1 Axis Enhances Tumorigenic Fitness in Oral Squamous Cell Carcinoma Via the Promigratory Prostaglandin E2 *Theranostics* | 2018 | [PMID:29290822](https://pubmed.ncbi.nlm.nih.gov/29290822/) · [doi](https://doi.org/10.7150/thno.22059) |
| 8 | Novel ACOX1 mutations in two siblings with peroxisomal acyl-CoA oxidase deficiency *Brain & Development* | 2021 | [PMID:33234382](https://pubmed.ncbi.nlm.nih.gov/33234382/) · [doi](https://doi.org/10.1016/j.braindev.2020.10.011) |
| 9 | Early white matter involvement in an infant carrying a novel mutation in ACOX1 *European Journal of Paediatric Neurology* | 2016 | [PMID:26965209](https://pubmed.ncbi.nlm.nih.gov/26965209/) · [doi](https://doi.org/10.1016/j.ejpn.2016.02.007) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 12 | ACOX1-mediated peroxisomal fatty acid oxidation contributes to metabolic reprogramming and survival in chronic lymphocytic leukemia. *Leukemia* | 2024 | [PMID:38057495](https://pubmed.ncbi.nlm.nih.gov/38057495/) · [doi](https://doi.org/10.1038/s41375-023-02103-8) |
| 13 | Targeting ABCD1-ACOX1-MET/IGF1R axis suppresses multiple myeloma. *Leukemia* | 2025 | [PMID:39885295](https://pubmed.ncbi.nlm.nih.gov/39885295/) · [doi](https://doi.org/10.1038/s41375-025-02522-9) |
| 14 | ACOX1 destabilizes p73 to suppress intrinsic apoptosis pathway and regulates sensitivity to doxorubicin in lymphoma cells. *BMB Reports* | 2019 | [PMID:31401980](https://pubmed.ncbi.nlm.nih.gov/31401980/) · [doi](https://doi.org/10.5483/BMBRep.2019.52.9.094) |
| 15 | OncoKB cancer gene list — ACOX1 absent from the 1247 genes returned | — | [oncokb.org](https://www.oncokb.org/cancer-genes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ACOX1",
  "hgnc_id": "HGNC:119",
  "aliases": [
    "ACOX",
    "AOX",
    "MITCH",
    "PALMCOX",
    "SCOX"
  ],
  "aliases_source": "NCBI Gene GeneID:51, \"Also known as\" field, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "ACOX1 has never been reported as a recurrently amplified or mutated cancer driver and no catalogue or clinical panel outside this repository carries it, yet the functional literature is not empty but divided: loss of ACOX1 promotes colorectal, renal and gastric tumours while raised ACOX1 activity is the harmful state in liver and oral squamous cancer. Either way the direction is wrong for the ONCO class and amplification flag the Hartwig adult solid panels assign.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "colorectal",
        "clear cell renal cell",
        "gastric",
        "hepatocellular",
        "oral squamous cell"
      ],
      "note": "Functional and expression work in colorectal, renal and gastric cancer makes ACOX1 tumour-suppressive, the opposite of the panels' ONCO call; liver and oral squamous disease point the other way, and no cohort reports it as a significantly altered gene."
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
        "chronic lymphocytic leukaemia",
        "multiple myeloma",
        "lymphoma"
      ],
      "note": "Searched on its own terms although no panel here lists it in this group: ACOX1 is a preclinical metabolic target in CLL, myeloma and lymphoma, which is a treatment role of the target kind rather than any driver claim."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Reviewed and empty of cancer evidence: the paediatric ACOX1 literature is recessive peroxisomal acyl-CoA oxidase deficiency, a neurodegenerative disorder with no reported tumour risk, so the ITCC panel's TSG call is not carried forward."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:36878899",
        "PMID:41093222",
        "PMID:37724116"
      ],
      "note": "No publication reports recurrent ACOX1 amplification in any tumour type. Three independent studies in colorectal, gastric and renal cancer report the opposite state - ACOX1 is lost, and losing it promotes growth. The flag therefore reports the wrong direction rather than an untested one."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:29491006",
        "PMID:29290822"
      ],
      "refuting": [
        "PMID:39849090",
        "PMID:37724116"
      ],
      "note": "High ACOX1 activity is the harmful state in liver and oral squamous cancer but the protective one in colorectal and renal cancer, so a pan-cancer high-expression flag will be right in some tissues and wrong in others. The liver evidence is also about enzymatic activity set post-translationally, which an RNA-level call does not measure."
    },
    {
      "event": "splice_junction",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The flag was introduced in Hartwig_AS 3.0.0 and nothing published addresses novel ACOX1 splice junctions in tumours either way."
    },
    {
      "event": "missense",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:33234382"
      ],
      "note": "No paediatric cancer study of ACOX1 missense variants exists. The only ACOX1 missense literature is recessive peroxisomal deficiency, where a missense allele in trans with a frameshift causes neurodegeneration, not cancer."
    },
    {
      "event": "truncating",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:26965209"
      ],
      "note": "Truncating ACOX1 alleles are well described, but only as the recessive cause of a peroxisomal metabolic disease, with no reported tumour risk in carriers."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study of structural disruption of ACOX1 in any tumour was found."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "",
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
      "detail": "No ACOX1 row in the GRCh38 hotspot, CIViC or ClinVar pathogenic tables",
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
      "detail": "The only familial-cancer source in the local UMCCR germline bundle is the PMCC FCC table, which does not carry ACOX1, but it could not be confirmed to be this list",
      "url": "",
      "checked_on": "2026-12-08"
    },
    {
      "resource": "oncokb",
      "status": "absent",
      "role": "",
      "detail": "",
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
      "id": "PMID:36878899",
      "type": "publication",
      "title": "Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression.",
      "journal": "Cell discovery",
      "year": 2023,
      "pmid": "36878899",
      "doi": "10.1038/s41421-022-00515-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36878899/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:37012249",
      "type": "publication",
      "title": "Author Correction: Reprogramming of palmitic acid induced by dephosphorylation of ACOX1 promotes β-catenin palmitoylation to drive colorectal cancer progression.",
      "journal": "Cell discovery",
      "year": 2023,
      "pmid": "37012249",
      "doi": "10.1038/s41421-023-00540-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37012249/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:39849090",
      "type": "publication",
      "title": "ACOX1 activates autophagy via the ROS/mTOR pathway to suppress proliferation and migration of colorectal cancer.",
      "journal": "Scientific reports",
      "year": 2025,
      "pmid": "39849090",
      "doi": "10.1038/s41598-025-87728-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39849090/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:41093222",
      "type": "publication",
      "title": "CLIC1 regulates cellular oxidative stress and gastric cancer progress by enhancing ACOX1 ubiquitination.",
      "journal": "International journal of biological macromolecules",
      "year": 2025,
      "pmid": "41093222",
      "doi": "10.1016/j.ijbiomac.2025.148292",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41093222/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:37724116",
      "type": "publication",
      "title": "Loss of ACOX1 in clear cell renal cell carcinoma and its correlation with clinical features.",
      "journal": "Open life sciences",
      "year": 2023,
      "pmid": "37724116",
      "doi": "10.1515/biol-2022-0696",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37724116/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29491006",
      "type": "publication",
      "title": "SIRT5 inhibits peroxisomal ACOX1 to prevent oxidative damage and is downregulated in liver cancer.",
      "journal": "EMBO reports",
      "year": 2018,
      "pmid": "29491006",
      "doi": "10.15252/embr.201745124",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29491006/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29290822",
      "type": "publication",
      "title": "MiR-31-5p-ACOX1 Axis Enhances Tumorigenic Fitness in Oral Squamous Cell Carcinoma Via the Promigratory Prostaglandin E2.",
      "journal": "Theranostics",
      "year": 2018,
      "pmid": "29290822",
      "doi": "10.7150/thno.22059",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29290822/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33234382",
      "type": "publication",
      "title": "Novel ACOX1 mutations in two siblings with peroxisomal acyl-CoA oxidase deficiency.",
      "journal": "Brain & development",
      "year": 2021,
      "pmid": "33234382",
      "doi": "10.1016/j.braindev.2020.10.011",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33234382/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26965209",
      "type": "publication",
      "title": "Early white matter involvement in an infant carrying a novel mutation in ACOX1.",
      "journal": "European journal of paediatric neurology",
      "year": 2016,
      "pmid": "26965209",
      "doi": "10.1016/j.ejpn.2016.02.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26965209/",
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
      "id": "PMID:38057495",
      "type": "publication",
      "title": "ACOX1-mediated peroxisomal fatty acid oxidation contributes to metabolic reprogramming and survival in chronic lymphocytic leukemia.",
      "journal": "Leukemia",
      "year": 2024,
      "pmid": "38057495",
      "doi": "10.1038/s41375-023-02103-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38057495/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39885295",
      "type": "publication",
      "title": "Targeting ABCD1-ACOX1-MET/IGF1R axis suppresses multiple myeloma.",
      "journal": "Leukemia",
      "year": 2025,
      "pmid": "39885295",
      "doi": "10.1038/s41375-025-02522-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39885295/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31401980",
      "type": "publication",
      "title": "ACOX1 destabilizes p73 to suppress intrinsic apoptosis pathway and regulates sensitivity to doxorubicin in lymphoma cells.",
      "journal": "BMB reports",
      "year": 2019,
      "pmid": "31401980",
      "doi": "10.5483/BMBRep.2019.52.9.094",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31401980/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-genes",
      "type": "database",
      "title": "OncoKB cancer gene list — ACOX1 is absent from the 1247 genes returned by cancerGeneList.txt on 2026-12-08.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/cancer-genes",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
