# SMURF1 — evidence as a cancer driver

SMURF1 is a HECT-domain E3 ubiquitin ligase that degrades SMAD1/5, RhoA and a
series of tumour suppressors. It is called a **TSG** in adult solid tumours. The literature
says the opposite, and says it consistently: SMURF1 is amplified at 7q21.3–22.1
in pancreatic cancer, its substrates include the tumour suppressors MST1/2 and
ING2, it is described in print as "oncogenic Smurf1", and a 2025 *Nature Chemical
Biology* paper develops a small molecule to **inhibit** it in KRAS-mutant
colorectal cancer. A gene you drug by inhibition is not behaving as a tumour
suppressor. The one honest complication, and it is a real one, is that a 2023
study found Smurf1 and Smurf2 jointly **suppress** Sonic-hedgehog-group
medulloblastoma, so the direction is not universal across tissues — but that
finding is paediatric and CNS, not adult solid, and it does not rescue the
panel's adult solid TSG call.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Aliases searched

**SMURF1 has no alias in NCBI Gene** — the "Also known as" field for GeneID:57154
is empty (read 2026-12-08). HGNC:16807 records one alias_symbol, the
cloning-era identifier `KIAA1625`. The negative parts of this review therefore
rest on a symbol with essentially no alternative name, which is itself the
finding the skill's alias gate asks for.

| Query | Yield |
| --- | --- |
| `SMURF1[Title] AND (cancer OR tumor OR tumour OR carcinoma OR oncogene)[Title]` | 71 records. Overwhelmingly oncogenic in direction: promotes migration, invasion, EMT, metastasis and chemoresistance across breast, colorectal, gastric, lung, liver and glioma models. |
| `SMURF1[Title] AND (suppressor OR suppresses OR mutation OR amplification OR leukemia OR lymphoma OR myeloma OR pediatric)[Title]` | 15 records. The word "suppressor" appears because SMURF1 **degrades** tumour suppressors, or because another gene suppresses SMURF1 — not because SMURF1 is one. The exception is the Shh-medulloblastoma paper. |
| `KIAA1625[Title]` | Checked, empty. |
| Haematological terms (leukemia, lymphoma, myeloma) in the query above | Checked, **empty**. No haematological SMURF1 literature was found. |
| `SMURF1[Title] AND (passenger OR artefact OR artifact OR false positive OR reappraisal OR revisited OR no evidence)[Title]` | Checked, empty. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 16 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO, moderate confidence; the panel says TSG

Two strands of evidence support an oncogene call. The copy-number strand:
SMURF1 was identified as the likely target of a 7q21.3–22.1 amplification
detected by array CGH in a pancreatic cancer cell line
([PMID:18380791](https://pubmed.ncbi.nlm.nih.gov/18380791/)), and SMURF1
amplification was then shown to promote invasiveness in pancreatic cancer
([PMID:21887346](https://pubmed.ncbi.nlm.nih.gov/21887346/)). The mechanistic
strand: SMURF1 polyubiquitinates the Hippo-pathway kinases MST1/2 to attenuate
their tumour-suppressor functions
([PMID:37890777](https://pubmed.ncbi.nlm.nih.gov/37890777/)), and CKIP-1 acts as
a colonic tumour suppressor specifically by repressing **oncogenic Smurf1**
synthesis and promoting its autodegradation
([PMID:23995790](https://pubmed.ncbi.nlm.nih.gov/23995790/)). A 2021 review in
*Cancer Gene Therapy* puts the question in its title and answers it in the
oncogenic direction ([PMID:33204002](https://pubmed.ncbi.nlm.nih.gov/33204002/)).

The therapeutic direction is the cleanest test of class, and it points the same
way: targeting Smurf1 blocks PDK1–Akt signalling in KRAS-mutant colorectal
cancer ([PMID:39039255](https://pubmed.ncbi.nlm.nih.gov/39039255/)). You inhibit
oncogenes; you restore tumour suppressors.

Confidence is **moderate**, not high, because the amplification evidence rests on
a single locus in a single tumour type and the rest is cell-line mechanism — no
pan-cancer driver analysis identified in this review calls SMURF1 a driver, and
no recurrent SMURF1 point mutation has been reported. `treatment` is **not**
assigned: the Smurf1 inhibitor is preclinical, with no trial located, so it does
not meet the bar of an approved or trialled therapy.

The panel's `likelihoodType=TSG` is the disagreement to flag. On the published
evidence the sign is wrong, and the practical consequence is that a somatic
SMURF1 truncating variant would be reported as a candidate driver when
loss-of-function is the direction least supported by the literature.

### Haematological — reviewed, no evidence found

The combined query covering leukaemia, lymphoma and myeloma returned nothing for
SMURF1, and SMURF1 has no alias under which the search could have been missed.
No panel in this repository lists SMURF1 in this group. This is "checked, empty",
not "not looked at".

### Paediatric — TSG in one CNS context, low confidence

The only paediatric finding runs **against** the adult direction: Smurf1- and
Smurf2-mediated polyubiquitination and degradation of RNF220 suppresses
Shh-group medulloblastoma ([PMID:37537194](https://pubmed.ncbi.nlm.nih.gov/37537194/)).
Two limits matter. It is a single mechanistic study, and it treats Smurf1 and
Smurf2 together, so it does not isolate SMURF1. Taken at face value it means
SMURF1 loss could be tumour-promoting in SHH medulloblastoma while SMURF1 gain is
tumour-promoting in pancreatic and colorectal cancer — a tissue-dependent sign
flip, recorded here at low confidence rather than smoothed away. No panel in this
repository lists SMURF1 in this group.

## Events

### amplification — supporting (moderate)

Groups: adult_solid

**Supporting**

- SMURF1 identified as the probable target of a 7q21.3–22.1 amplicon in a pancreatic cancer cell line ([PMID:18380791](https://pubmed.ncbi.nlm.nih.gov/18380791/)).
- SMURF1 amplification promotes invasiveness in pancreatic cancer ([PMID:21887346](https://pubmed.ncbi.nlm.nih.gov/21887346/)).

**Refuting**

- None found. The caveat is scope rather than contradiction: the evidence is one amplicon in one tumour type, and Lawrence 2013 is the standing reminder that a single-cohort recurrence claim needs replication before it is treated as general ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent SMURF1 codon has been reported in any tumour type.

**Refuting**

- Nothing published argues against one; the question has not been asked. SMURF1's cancer literature is about abundance and activity, not sequence.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No cancer-associated SMURF1 missense substitution has been functionally characterised.

**Refuting**

- None found.

### truncating — refuting (moderate)

Groups: adult_solid

**Supporting**

- None. No cohort reports recurrent truncating SMURF1 mutation.

**Refuting**

- The loss-of-function direction this flag encodes is contradicted by the body of adult solid evidence, in which SMURF1 **gain** is the tumour-promoting event: amplification drives invasiveness ([PMID:21887346](https://pubmed.ncbi.nlm.nih.gov/21887346/)), SMURF1 degrades the MST1/2 tumour suppressors ([PMID:37890777](https://pubmed.ncbi.nlm.nih.gov/37890777/)), and a tumour suppressor acts by *repressing* SMURF1 ([PMID:23995790](https://pubmed.ncbi.nlm.nih.gov/23995790/)).
- Inhibition, not restoration, is the therapeutic strategy pursued against SMURF1 ([PMID:39039255](https://pubmed.ncbi.nlm.nih.gov/39039255/)).

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No SMURF1 fusion or structural rearrangement has been reported in a tumour.

**Refuting**

- None found.

### deletion — refuting (low)

Groups: adult_solid

**Supporting**

- None in adult solid tumours.

**Refuting**

- Homozygous SMURF1 deletion has not been reported, and the adult solid direction of effect is the opposite one, with amplification rather than loss being the event tied to invasiveness ([PMID:21887346](https://pubmed.ncbi.nlm.nih.gov/21887346/)). The one published setting in which SMURF1 loss would be tumour-promoting is Shh-group medulloblastoma ([PMID:37537194](https://pubmed.ncbi.nlm.nih.gov/37537194/)), which is a paediatric CNS tumour and outside this panel's group.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline SMURF1 variant has been associated with cancer predisposition.

**Refuting**

- None found. Germline reporting here was switched on indiscriminately and carries no per-gene information.

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases, map location and
the empty alias field read from NCBI Gene and HGNC on the same date; database
content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | SMURF1 amplification promotes invasiveness in pancreatic cancer. *PloS one* | 2011 | [PMID:21887346](https://pubmed.ncbi.nlm.nih.gov/21887346/) · [doi](https://doi.org/10.1371/journal.pone.0023924) |
| 2 | Identification of SMURF1 as a possible target for 7q21.3-22.1 amplification detected in a pancreatic cancer cell line by in-house array-based comparative genomic hybridization. *Cancer science* | 2008 | [PMID:18380791](https://pubmed.ncbi.nlm.nih.gov/18380791/) · [doi](https://doi.org/10.1111/j.1349-7006.2008.00779.x) |
| 3 | CKIP-1 acts as a colonic tumor suppressor by repressing oncogenic Smurf1 synthesis and promoting Smurf1 autodegradation. *Oncogene* | 2014 | [PMID:23995790](https://pubmed.ncbi.nlm.nih.gov/23995790/) · [doi](https://doi.org/10.1038/onc.2013.340) |
| 4 | Smurf1 polyubiquitinates on K285/K282 of the kinases Mst1/2 to attenuate their tumor-suppressor functions. *The Journal of biological chemistry* | 2023 | [PMID:37890777](https://pubmed.ncbi.nlm.nih.gov/37890777/) · [doi](https://doi.org/10.1016/j.jbc.2023.105395) |
| 5 | Targeting Smurf1 to block PDK1-Akt signaling in KRAS-mutated colorectal cancer. *Nature chemical biology* | 2025 | [PMID:39039255](https://pubmed.ncbi.nlm.nih.gov/39039255/) · [doi](https://doi.org/10.1038/s41589-024-01683-5) |
| 6 | SMURF1, a promoter of tumor cell progression? *Cancer gene therapy* | 2021 | [PMID:33204002](https://pubmed.ncbi.nlm.nih.gov/33204002/) · [doi](https://doi.org/10.1038/s41417-020-00255-8) |
| 7 | Smurf1 and Smurf2 mediated polyubiquitination and degradation of RNF220 suppresses Shh-group medulloblastoma. *Cell death & disease* | 2023 | [PMID:37537194](https://pubmed.ncbi.nlm.nih.gov/37537194/) · [doi](https://doi.org/10.1038/s41419-023-06025-2) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | NCBI Gene — SMURF1 (GeneID:57154), 7q22.1, 'Also known as' field empty | — | [ncbi.nlm.nih.gov/gene/57154](https://www.ncbi.nlm.nih.gov/gene/57154) |
| 10 | HGNC — SMURF1 (HGNC:16807), alias_symbol KIAA1625 | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:16807) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SMURF1",
  "hgnc_id": "HGNC:16807",
  "aliases": [
    "KIAA1625"
  ],
  "aliases_source": "NCBI Gene GeneID:57154 ('Also known as' field is empty) and HGNC:16807 (alias_symbol KIAA1625), both read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "likely",
  "summary": "SMURF1 is an E3 ubiquitin ligase with a consistent oncogenic literature in adult solid tumours - amplified at 7q21.3-22.1 in pancreatic cancer, degrading the MST1/2 and ING2 tumour suppressors, and pursued therapeutically by inhibition - so the panel's TSG call has the sign wrong. The one counter-direction finding is paediatric: Smurf1 with Smurf2 suppresses Sonic-hedgehog medulloblastoma.",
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
        "pancreatic",
        "colorectal",
        "breast",
        "gastric"
      ],
      "note": "Amplification at 7q21.3-22.1 drives invasiveness in pancreatic cancer and SMURF1 degrades tumour suppressors including MST1/2, with inhibition rather than restoration being the therapeutic strategy pursued; the panel's TSG call is contradicted in direction, and confidence is moderate because the copy-number evidence is one amplicon in one tumour type and the rest is cell-line mechanism."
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
      "note": "A title search covering leukaemia, lymphoma and myeloma returned no SMURF1 records, and SMURF1 has no NCBI alias under which the literature could have been published instead, so this is a checked-and-empty finding rather than an unsearched group."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "Sonic-hedgehog medulloblastoma"
      ],
      "note": "A single mechanistic study found Smurf1 and Smurf2 jointly suppress Shh-group medulloblastoma by degrading RNF220, implying a tumour-suppressive sign opposite to the adult solid one; confidence is low because it is one study and it does not separate SMURF1 from SMURF2."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:18380791",
        "PMID:21887346"
      ],
      "refuting": [],
      "note": "SMURF1 was identified as the probable target of a 7q21.3-22.1 amplicon in pancreatic cancer and its amplification promotes invasiveness. The limit is scope rather than contradiction: one amplicon in one tumour type, with no replication in a pan-cancer cohort located."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent SMURF1 codon has been reported in any tumour type. SMURF1's cancer literature concerns protein abundance and ligase activity rather than sequence, so the question has not been asked."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cancer-associated SMURF1 missense substitution has been functionally characterised, and nothing published argues against one."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:21887346",
        "PMID:37890777",
        "PMID:23995790",
        "PMID:39039255"
      ],
      "note": "No cohort reports recurrent truncating SMURF1 mutation, and the loss-of-function direction this flag encodes is contradicted by the adult solid evidence, in which SMURF1 gain is the tumour-promoting event. Inhibition rather than restoration is the therapeutic strategy pursued against SMURF1."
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
      "note": "No SMURF1 fusion or structural rearrangement has been reported in a tumour, and nothing published addresses the question either way."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:21887346",
        "PMID:37537194"
      ],
      "note": "Homozygous SMURF1 deletion has not been reported and the adult solid direction of effect is the opposite one, amplification rather than loss. The only published setting in which SMURF1 loss would be tumour-promoting is Shh-group medulloblastoma, a paediatric CNS tumour outside this panel's group."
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
      "note": "No germline SMURF1 variant has been associated with cancer predisposition. Germline reporting here was switched on indiscriminately and carries no per-gene information."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 16 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:21887346",
      "type": "publication",
      "title": "SMURF1 amplification promotes invasiveness in pancreatic cancer.",
      "journal": "PloS one",
      "year": 2011,
      "pmid": "21887346",
      "doi": "10.1371/journal.pone.0023924",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21887346/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18380791",
      "type": "publication",
      "title": "Identification of SMURF1 as a possible target for 7q21.3-22.1 amplification detected in a pancreatic cancer cell line by in-house array-based comparative genomic hybridization.",
      "journal": "Cancer science",
      "year": 2008,
      "pmid": "18380791",
      "doi": "10.1111/j.1349-7006.2008.00779.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18380791/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23995790",
      "type": "publication",
      "title": "CKIP-1 acts as a colonic tumor suppressor by repressing oncogenic Smurf1 synthesis and promoting Smurf1 autodegradation.",
      "journal": "Oncogene",
      "year": 2014,
      "pmid": "23995790",
      "doi": "10.1038/onc.2013.340",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23995790/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37890777",
      "type": "publication",
      "title": "Smurf1 polyubiquitinates on K285/K282 of the kinases Mst1/2 to attenuate their tumor-suppressor functions.",
      "journal": "The Journal of biological chemistry",
      "year": 2023,
      "pmid": "37890777",
      "doi": "10.1016/j.jbc.2023.105395",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37890777/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39039255",
      "type": "publication",
      "title": "Targeting Smurf1 to block PDK1-Akt signaling in KRAS-mutated colorectal cancer.",
      "journal": "Nature chemical biology",
      "year": 2025,
      "pmid": "39039255",
      "doi": "10.1038/s41589-024-01683-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39039255/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33204002",
      "type": "publication",
      "title": "SMURF1, a promoter of tumor cell progression?",
      "journal": "Cancer gene therapy",
      "year": 2021,
      "pmid": "33204002",
      "doi": "10.1038/s41417-020-00255-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33204002/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37537194",
      "type": "publication",
      "title": "Smurf1 and Smurf2 mediated polyubiquitination and degradation of RNF220 suppresses Shh-group medulloblastoma.",
      "journal": "Cell death & disease",
      "year": 2023,
      "pmid": "37537194",
      "doi": "10.1038/s41419-023-06025-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37537194/",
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
      "id": "NCBIGene:57154",
      "type": "database",
      "title": "NCBI Gene - SMURF1 (GeneID:57154), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/57154",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:16807",
      "type": "database",
      "title": "HGNC - SMURF1 (HGNC:16807), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:16807",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
