# WDR48 — evidence as a cancer driver

WDR48 encodes UAF1, the WD40-repeat cofactor that activates the deubiquitinases
USP1, USP12 and USP46. It is called a **TSG** in adult solid tumours. There is no evidence for
that: no cohort reports recurrent WDR48 mutation, amplification, deletion or
rearrangement in any tumour type, and no study describes WDR48 as a tumour
suppressor. WDR48 is nonetheless genuinely cancer-associated, through the
therapeutic route rather than the causal one. USP1–UAF1 deubiquitinates
monoubiquitinated FANCD2 and PCNA, so inhibiting the **complex** blocks
translesion synthesis and the Fanconi-anaemia pathway; selective USP1/UAF1
inhibitors reverse cisplatin resistance in non-small-cell lung cancer cells, ML323
is the established chemical probe, and a USP1 inhibitor, KSQ-4279, has reached
clinical development. The class recorded is therefore `treatment`, with one
caveat stated plainly: the clinical-stage agent targets **USP1**, and WDR48 is
the obligate activating cofactor rather than the drugged subunit.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from NCBI Gene (GeneID:57599, WDR48 at 3p22.2) and HGNC:30914 on
2026-12-08. The alias **UAF1** is the one the field actually publishes
under, and it carries essentially the whole functional literature.

| Query | Yield |
| --- | --- |
| `(WDR48 OR UAF1)[Title] AND (cancer OR tumor OR carcinoma OR USP1 OR leukemia OR mutation)[Title]` | 21 records. Almost entirely DNA-repair biochemistry and inhibitor chemistry; **none** reports a WDR48 somatic alteration in a tumour. |
| `USP1 inhibitor[Title] AND (phase OR clinical OR first-in-human OR BRCA OR trial)[Title]` | 1 record, describing KSQ-4279 explicitly as "the clinical USP1 inhibitor". |
| `(WDR48 OR UAF1)[Title] AND (leukemia OR leukaemia OR lymphoma OR myeloma OR pediatric OR childhood)[Title]` | Checked, **empty**. |
| `P80[Title]`, `Bun62[Title]`, `SPG60[Title]`, `KIAA1449[Title]` | `P80` is unusable as a gene query (it matches p80 coilin, p80 NPM-ALK and many unrelated proteins and was discarded after inspection). `Bun62`, `SPG60` and `KIAA1449` returned nothing oncological; `SPG60` is the spastic paraplegia phenotype label. |
| `WDR48[Title] AND (passenger OR artefact OR false positive OR reappraisal OR revisited OR no evidence)[Title]` | Checked, empty. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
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

### Adult solid tumours — treatment (target), low confidence; the panel says TSG

**What is established** is biochemistry, not oncogenetics. USP1–UAF1
deubiquitinates FANCD2 ([PMID:33795880](https://pubmed.ncbi.nlm.nih.gov/33795880/))
and monoubiquitinated PCNA, placing the complex at the centre of the
Fanconi-anaemia and translesion-synthesis arms of DNA damage tolerance.

**What makes it cancer-associated** is that this complex is druggable and that
inhibiting it has a chemosensitising effect. Selective, cell-active inhibitors of
the USP1/UAF1 complex reverse cisplatin resistance in non-small-cell lung cancer
cells ([PMID:22118673](https://pubmed.ncbi.nlm.nih.gov/22118673/)); ML323 was
developed as a selective USP1–UAF1 inhibitor linking deubiquitination to DNA
damage responses ([PMID:24531842](https://pubmed.ncbi.nlm.nih.gov/24531842/));
and KSQ-4279 is described in the chemistry literature as the **clinical** USP1
inhibitor ([PMID:39190802](https://pubmed.ncbi.nlm.nih.gov/39190802/)). UAF1 has
additionally been nominated, with WDR20, as a therapeutic target in prostate
cancer through USP12 ([PMID:26462181](https://pubmed.ncbi.nlm.nih.gov/26462181/)),
and the USP1–WDR48 complex has been shown to enhance TGF-β-induced EMT in
triple-negative breast cancer cells by stabilising TAK1
([PMID:33461373](https://pubmed.ncbi.nlm.nih.gov/33461373/)).

The class is `treatment` of the **target** kind, at low confidence, and the
qualification matters. The tool compounds (ML323 and the 2011 series) are
explicitly complex inhibitors, so WDR48 is part of what they engage; but the
agent that reached the clinic is a **USP1** inhibitor, and no trial selects
patients on WDR48 status. WDR48 is not shown here to be a drug target in its own
right — it is the obligate activating partner of one.

The panel's TSG call is unsupported in both parts. There is no loss-of-function
evidence, and the one tumour-cell phenotype described runs the other way: the
USP1–WDR48 complex **promotes** EMT in TNBC
([PMID:33461373](https://pubmed.ncbi.nlm.nih.gov/33461373/)). That the
therapeutic strategy is inhibition rather than restoration is the same argument
in a different form.

### Haematological — reviewed, no evidence found

A title query combining WDR48 and UAF1 with leukaemia, lymphoma, myeloma and
paediatric terms returned **zero records**. No panel in this repository lists
WDR48 in this group. Checked, empty.

### Paediatric — reviewed, no evidence found

The same query returned nothing paediatric. The only inherited WDR48 phenotype
located is neurological rather than oncological: NCBI Gene records `SPG60`,
hereditary spastic paraplegia 60, among the gene's aliases (GeneID:57599, read
2026-12-08). No panel here lists WDR48 in this group. Checked, empty.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent WDR48 codon has been described in any tumour type, under either WDR48 or UAF1.

**Refuting**

- There is no WDR48 somatic mutation literature of any kind to weigh. Lawrence 2013 is the standing caution should single-analysis recurrence ever be offered as support ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No cancer-associated WDR48 missense substitution has been functionally characterised. The structural work defines how UAF1 activates USP1 ([PMID:33795880](https://pubmed.ncbi.nlm.nih.gov/33795880/)) but does not describe tumour-derived variants.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No cohort reports recurrent truncating WDR48 mutation.

**Refuting**

- The loss-of-function direction this flag encodes is the direction the therapeutic literature deliberately **induces**, because inhibiting USP1–UAF1 is chemosensitising ([PMID:22118673](https://pubmed.ncbi.nlm.nih.gov/22118673/), [PMID:24531842](https://pubmed.ncbi.nlm.nih.gov/24531842/)). A tumour that had inactivated WDR48 would be expected to be more, not less, sensitive to platinum — which is the opposite of what a TSG truncating call implies, and is arguably a treatment-relevant observation in its own right.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No WDR48 fusion or structural rearrangement has been reported in a tumour.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal gain at 3p22.2 has been attributed to WDR48.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- No homozygous WDR48 deletion has been reported, and the same chemosensitisation argument as for truncating applies ([PMID:22118673](https://pubmed.ncbi.nlm.nih.gov/22118673/)).

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline WDR48 variant has been associated with cancer predisposition.

**Refuting**

- The inherited WDR48 phenotype that does exist is neurological — hereditary spastic paraplegia 60, recorded as the alias `SPG60` in NCBI Gene (GeneID:57599, read 2026-12-08). No per-gene germline information is carried for WDR48.

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases and map location read
from NCBI Gene and HGNC on the same date; database content can change under a
stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Selective and cell-active inhibitors of the USP1/ UAF1 deubiquitinase complex reverse cisplatin resistance in non-small cell lung cancer cells. *Chemistry & biology* | 2011 | [PMID:22118673](https://pubmed.ncbi.nlm.nih.gov/22118673/) · [doi](https://doi.org/10.1016/j.chembiol.2011.08.014) |
| 2 | A selective USP1-UAF1 inhibitor links deubiquitination to DNA damage responses. *Nature chemical biology* | 2014 | [PMID:24531842](https://pubmed.ncbi.nlm.nih.gov/24531842/) · [doi](https://doi.org/10.1038/nchembio.1455) |
| 3 | Structural and Biochemical Insights into the Mechanism of Action of the Clinical USP1 Inhibitor, KSQ-4279. *Journal of medicinal chemistry* | 2024 | [PMID:39190802](https://pubmed.ncbi.nlm.nih.gov/39190802/) · [doi](https://doi.org/10.1021/acs.jmedchem.4c01184) |
| 4 | USP1-WDR48 deubiquitinase complex enhances TGF-β induced epithelial-mesenchymal transition of TNBC cells via stabilizing TAK1. *Cell cycle (Georgetown, Tex.)* | 2021 | [PMID:33461373](https://pubmed.ncbi.nlm.nih.gov/33461373/) · [doi](https://doi.org/10.1080/15384101.2021.1874695) |
| 5 | Ubiquitin-specific protease 12 interacting partners Uaf-1 and WDR20 are potential therapeutic targets in prostate cancer. *Oncotarget* | 2015 | [PMID:26462181](https://pubmed.ncbi.nlm.nih.gov/26462181/) · [doi](https://doi.org/10.18632/oncotarget.6075) |
| 6 | Structural basis of FANCD2 deubiquitination by USP1-UAF1. *Nature structural & molecular biology* | 2021 | [PMID:33795880](https://pubmed.ncbi.nlm.nih.gov/33795880/) · [doi](https://doi.org/10.1038/s41594-021-00576-8) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 8 | NCBI Gene — WDR48 (GeneID:57599), 3p22.2, aliases Bun62, P80, SPG60, UAF1 | — | [ncbi.nlm.nih.gov/gene/57599](https://www.ncbi.nlm.nih.gov/gene/57599) |
| 9 | HGNC — WDR48 (HGNC:30914), alias_symbol UAF1, KIAA1449, P80, SPG60, Bun62 | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:30914) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "WDR48",
  "hgnc_id": "HGNC:30914",
  "aliases": [
    "UAF1",
    "P80",
    "Bun62",
    "SPG60",
    "KIAA1449"
  ],
  "aliases_source": "NCBI Gene GeneID:57599 ('Also known as') and HGNC:30914 (alias_symbol), both read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "insufficient",
  "summary": "No cohort reports recurrent WDR48 mutation, amplification, deletion or rearrangement and no study describes WDR48 as a tumour suppressor, so the panel's TSG call rests on nothing. WDR48 is cancer-associated instead as part of the druggable USP1-UAF1 deubiquitinase complex, whose inhibition reverses cisplatin resistance and whose USP1 subunit has a clinical-stage inhibitor, so the class is treatment; the verdict stays insufficient because that therapeutic case is itself thin -- the clinical-stage inhibitor targets USP1 rather than WDR48 and no trial selects patients on WDR48 status.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "non-small-cell lung cancer",
        "triple-negative breast cancer",
        "prostate"
      ],
      "note": "Treatment of the target kind: selective USP1/UAF1 complex inhibitors reverse cisplatin resistance and a clinical-stage USP1 inhibitor exists, but the agent that reached the clinic targets USP1 with WDR48 as its obligate cofactor and no trial selects patients on WDR48 status; the panel's TSG call is unsupported, and the one tumour-cell phenotype described has the USP1-WDR48 complex promoting EMT rather than restraining it."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "A title query combining WDR48 with its UAF1 alias and the terms leukaemia, lymphoma and myeloma returned zero records, so this is a checked-and-empty finding rather than an unsearched group."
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
      "note": "The same WDR48/UAF1 query covering paediatric and childhood terms returned zero records, and the only inherited WDR48 phenotype located is hereditary spastic paraplegia 60, which is neurological rather than oncological."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:23770567"
      ],
      "note": "No recurrent WDR48 codon has been described in any tumour type, under either WDR48 or UAF1, and there is no WDR48 somatic mutation literature at all. Lawrence 2013 is the standing caution should single-analysis recurrence ever be offered as support."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:33795880"
      ],
      "note": "No cancer-associated WDR48 missense substitution has been functionally characterised. The available structural work defines how UAF1 activates USP1 but describes no tumour-derived variants."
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
        "PMID:22118673",
        "PMID:24531842"
      ],
      "note": "No cohort reports recurrent truncating WDR48 mutation. Loss of WDR48 function is the state the therapeutic literature deliberately induces because inhibiting USP1-UAF1 is chemosensitising, so a tumour that had inactivated WDR48 would be expected to be more platinum-sensitive, not more aggressive."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No WDR48 fusion or structural rearrangement has been reported in a tumour, and nothing published addresses the question either way."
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
      "note": "No focal gain at 3p22.2 has been attributed to WDR48, and nothing published addresses the question either way."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:22118673"
      ],
      "note": "No homozygous WDR48 deletion has been reported. The same chemosensitisation argument as for truncating variants applies: loss of the complex's activity is the therapeutically desired state."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No germline WDR48 variant has been associated with cancer predisposition, and the inherited phenotype that does exist is hereditary spastic paraplegia 60. Germline reporting here was switched on indiscriminately and carries no per-gene information."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:22118673",
      "type": "publication",
      "title": "Selective and cell-active inhibitors of the USP1/ UAF1 deubiquitinase complex reverse cisplatin resistance in non-small cell lung cancer cells.",
      "journal": "Chemistry & biology",
      "year": 2011,
      "pmid": "22118673",
      "doi": "10.1016/j.chembiol.2011.08.014",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22118673/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24531842",
      "type": "publication",
      "title": "A selective USP1-UAF1 inhibitor links deubiquitination to DNA damage responses.",
      "journal": "Nature chemical biology",
      "year": 2014,
      "pmid": "24531842",
      "doi": "10.1038/nchembio.1455",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24531842/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39190802",
      "type": "publication",
      "title": "Structural and Biochemical Insights into the Mechanism of Action of the Clinical USP1 Inhibitor, KSQ-4279.",
      "journal": "Journal of medicinal chemistry",
      "year": 2024,
      "pmid": "39190802",
      "doi": "10.1021/acs.jmedchem.4c01184",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39190802/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33461373",
      "type": "publication",
      "title": "USP1-WDR48 deubiquitinase complex enhances TGF-β induced epithelial-mesenchymal transition of TNBC cells via stabilizing TAK1.",
      "journal": "Cell cycle (Georgetown, Tex.)",
      "year": 2021,
      "pmid": "33461373",
      "doi": "10.1080/15384101.2021.1874695",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33461373/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26462181",
      "type": "publication",
      "title": "Ubiquitin-specific protease 12 interacting partners Uaf-1 and WDR20 are potential therapeutic targets in prostate cancer.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "26462181",
      "doi": "10.18632/oncotarget.6075",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26462181/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33795880",
      "type": "publication",
      "title": "Structural basis of FANCD2 deubiquitination by USP1-UAF1.",
      "journal": "Nature structural & molecular biology",
      "year": 2021,
      "pmid": "33795880",
      "doi": "10.1038/s41594-021-00576-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33795880/",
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
      "id": "NCBIGene:57599",
      "type": "database",
      "title": "NCBI Gene - WDR48 (GeneID:57599), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/57599",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:30914",
      "type": "database",
      "title": "HGNC - WDR48 (HGNC:30914), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:30914",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
