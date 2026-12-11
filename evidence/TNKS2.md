# TNKS2 — evidence as a cancer driver

TNKS2 encodes tankyrase 2, a PARP-family ADP-ribosyltransferase that
destabilises AXIN and so sets the tone of Wnt/β-catenin signalling. It is listed in adult solid tumours as a **TSG**. There is no evidence for that, and almost none for TNKS2
as a driver of any kind: **no cohort reports recurrent TNKS2 mutation,
amplification, deletion or rearrangement in any tumour type**, and a combined
alias query covering mutation, driver, suppressor, leukaemia, lymphoma and
paediatric terms returned **zero records**. What TNKS2 does have is a
therapeutic identity. Tankyrase inhibition has reached first-in-human trials in
advanced solid tumours, and a TNKS2-selective inhibitor has been developed to
suppress Wnt signalling in a tumour-restricted way. TNKS2 is recorded here as
class `treatment` — a drug target — and the verdict stays `insufficient`
because that therapeutic case is itself thin: the trialled compound engages
TNKS as well, and no objective responses were reported. The weakness is in
the drug evidence, not in a driver literature nobody was ever going to find.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from NCBI Gene (GeneID:80351, TNKS2 at 10q23.32) and HGNC:15677 on
2026-12-08, not recalled. TNKS2 has an unusually long alias list, so the
search was correspondingly wide.

| Query | Yield |
| --- | --- |
| `(TNKS2 OR tankyrase-2 OR PARP5B)[Title] AND (cancer OR tumor OR carcinoma OR Wnt OR inhibitor)[Title]` | 17 records. Mostly microRNA-targeting studies in which TNKS2 is the 3'UTR target of a miRNA of interest, plus structural chemistry and two therapeutic papers. |
| `(TNKS2 OR TANK2 OR TNKL OR ARTD6 OR PARP5C)[Title] AND (leukemia OR lymphoma OR pediatric OR mutation OR suppressor OR driver)[Title]` | **Zero records.** TNKS2 has no mutation literature, no suppressor literature, no driver literature and no haematological or paediatric literature under any alias. |
| `tankyrase inhibitor[Title] AND (clinical OR phase OR trial OR first-in-human)[Title]` | 3 records, including the basroparib first-in-human study. |
| `TNKS2[Title] AND (passenger OR artefact OR false positive OR reappraisal OR revisited OR no evidence)[Title]` | Checked, empty. |

**Do not read across from TNKS.** Tankyrase 1 (TNKS, 8p23.1) is the better
studied paralogue and much of the "tankyrase in cancer" literature is about it,
or about both enzymes together without distinguishing them. The claims below
name TNKS2 specifically, except where a dual inhibitor is under discussion and
the file says so.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 13 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

There is no driver evidence to weigh. The functional literature is thin and
mostly indirect: TNKS2 is reported to promote lung cancer cell malignancy
([PMID:38946832](https://pubmed.ncbi.nlm.nih.gov/38946832/)), and a series of
microRNA studies treat TNKS2 as the oncogenic 3'UTR target whose repression
inhibits migration and chemoresistance. A single candidate-gene study associates
a TNKS2 polymorphism with non-small-cell lung cancer risk in a Chinese population
([PMID:26293798](https://pubmed.ncbi.nlm.nih.gov/26293798/)); it is unreplicated.
Note that even this thin evidence runs **against** a TSG call — the direction is
"more TNKS2, worse", not "loss of TNKS2, worse".

The therapeutic case is the real one. Basroparib, a tankyrase-selective inhibitor
targeting Wnt/β-catenin, completed a first-in-human phase I dose-escalation study
in 25 patients with advanced solid tumours (23 of them colorectal; NCT04505839),
establishing a maximum tolerated dose of 360 mg with no dose-limiting toxicities
([PMID:40964966](https://pubmed.ncbi.nlm.nih.gov/40964966/)). And a TNKS2-selective
inhibitor has since been developed for tumour-restricted Wnt suppression
([PMID:42972081](https://pubmed.ncbi.nlm.nih.gov/42972081/)), which is the first
agent to separate TNKS2 from its paralogue.

Two honest limits on the `treatment` class. The trialled agent is
tankyrase-selective rather than TNKS2-selective, so it engages TNKS as well, and
the TNKS2-selective compound is preclinical. And the phase I reported no
objective responses — four of 17 evaluable patients had stable disease for up to
2.5 months. So this is `treatment` of the **target** kind, at **low** confidence:
TNKS2 is part of a drugged complex that has entered clinical testing, not a
biomarker that selects who is treated and not a gene with demonstrated clinical
benefit.

### Haematological — reviewed, no evidence found

The combined alias query covering leukaemia and lymphoma returned **zero
records** across TNKS2, TANK2, TNKL, ARTD6 and PARP5C. No panel in this
repository lists TNKS2 in this group. Checked, empty.

### Paediatric — reviewed, no evidence found

The same query covering paediatric terms returned **zero records**. No panel here
lists TNKS2 in this group. Checked, empty.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent TNKS2 codon has been reported in any tumour type, under any alias.

**Refuting**

- Nothing published argues against one because there is no TNKS2 mutation literature at all — the dedicated alias query returned zero records. Lawrence 2013 is the standing caution against treating recurrence in a single statistical analysis as a driver claim ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No cancer-associated TNKS2 missense substitution has been described or characterised.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- The loss-of-function direction the flag encodes is contradicted by the only functional and therapeutic evidence that exists: TNKS2 promotes lung cancer cell malignancy ([PMID:38946832](https://pubmed.ncbi.nlm.nih.gov/38946832/)) and the therapeutic strategy is **inhibition** of tankyrase activity, not its restoration ([PMID:40964966](https://pubmed.ncbi.nlm.nih.gov/40964966/), [PMID:42972081](https://pubmed.ncbi.nlm.nih.gov/42972081/)).

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No TNKS2 fusion or structural rearrangement has been reported in a tumour.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal gain at 10q23.32 has been attributed to TNKS2.

**Refuting**

- None found. Note 10q23.32 sits in the same chromosome arm region as PTEN (10q23.31); a copy-number call over this region should be interpreted with that neighbour in mind rather than as a TNKS2 event (map positions from NCBI Gene and HGNC, read 2026-12-08).

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- No homozygous TNKS2 deletion has been reported, and biallelic loss is the opposite of the direction the therapeutic literature supports ([PMID:42972081](https://pubmed.ncbi.nlm.nih.gov/42972081/)).

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None sufficient. One candidate-gene study associates a TNKS2 polymorphism with NSCLC risk in a Chinese population ([PMID:26293798](https://pubmed.ncbi.nlm.nih.gov/26293798/)); it is a single unreplicated association and not a predisposition claim.

**Refuting**

- None found. No per-gene germline information is carried for TNKS2.

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases and map location read
from NCBI Gene and HGNC on the same date; database content can change under a
stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Tankyrase 2 promotes lung cancer cell malignancy. *World journal of clinical oncology* | 2024 | [PMID:38946832](https://pubmed.ncbi.nlm.nih.gov/38946832/) · [doi](https://doi.org/10.5306/wjco.v15.i6.755) |
| 2 | A selective TNKS2 inhibitor for tumor-restricted WNT suppression. *Nature chemical biology* | 2026 | [PMID:42972081](https://pubmed.ncbi.nlm.nih.gov/42972081/) · [doi](https://doi.org/10.1038/s41589-026-02358-z) |
| 3 | A First-In-Human Dose-Escalation Phase I Study of Basroparib, a Tankyrase Inhibitor, in Patients with Advanced-Stage Solid Tumors. *Cancer research communications* | 2025 | [PMID:40964966](https://pubmed.ncbi.nlm.nih.gov/40964966/) · [doi](https://doi.org/10.1158/2767-9764.CRC-25-0502) |
| 4 | Tankyrase 2 (TNKS2) polymorphism associated with risk in developing non-small cell lung cancer in a Chinese population. *Pathology, research and practice* | 2015 | [PMID:26293798](https://pubmed.ncbi.nlm.nih.gov/26293798/) · [doi](https://doi.org/10.1016/j.prp.2015.07.003) |
| 5 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 6 | NCBI Gene — TNKS2 (GeneID:80351), 10q23.32, aliases ARTD6, PARP-5b, PARP-5c, PARP5B, PARP5C, TANK2, TNKL, pART6 | — | [ncbi.nlm.nih.gov/gene/80351](https://www.ncbi.nlm.nih.gov/gene/80351) |
| 7 | HGNC — TNKS2 (HGNC:15677), alias_symbol TNKL, TANK2, PARP-5b, PARP-5c, PARP5B, PARP5C, pART6, ARTD6 | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:15677) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "TNKS2",
  "hgnc_id": "HGNC:15677",
  "aliases": [
    "TANK2",
    "TNKL",
    "PARP5B",
    "PARP5C",
    "PARP-5b",
    "PARP-5c",
    "ARTD6",
    "pART6"
  ],
  "aliases_source": "NCBI Gene GeneID:80351 ('Also known as') and HGNC:15677 (alias_symbol), both read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "insufficient",
  "summary": "No cohort reports recurrent TNKS2 mutation, amplification, deletion or rearrangement, and a combined alias query covering mutation, driver, suppressor, leukaemia, lymphoma and paediatric terms returned zero records, so the panel's TSG call rests on nothing. TNKS2 is nonetheless cancer-associated as a drug target: tankyrase inhibition has completed a first-in-human phase I in advanced solid tumours and a TNKS2-selective inhibitor now exists, so the class is treatment; the verdict stays insufficient because that therapeutic case is itself thin -- the trialled compound engages TNKS as well and no objective responses were reported.",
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
        "colorectal",
        "non-small-cell lung cancer"
      ],
      "note": "Treatment of the target kind: a tankyrase-selective inhibitor completed a first-in-human phase I in advanced solid tumours and a TNKS2-selective agent exists preclinically, but the trialled compound engages TNKS as well, no objective responses were reported, and no TNKS2 driver alteration is described anywhere - the panel's TSG call is unsupported and the little functional evidence there is runs the other way."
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
      "note": "A title query combining TNKS2, TANK2, TNKL, ARTD6 and PARP5C with leukaemia and lymphoma returned zero records, so this is a checked-and-empty finding rather than an unsearched group."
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
      "note": "The same multi-alias query covering paediatric terms returned zero records, so this is a checked-and-empty finding rather than an unsearched group."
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
      "note": "No recurrent TNKS2 codon has been reported under any alias, and the dedicated mutation query returned zero records. Lawrence 2013 is the standing caution against treating single-analysis recurrence as a driver claim."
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
      "note": "No cancer-associated TNKS2 missense substitution has been described or characterised, and nothing published argues against one."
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
        "PMID:38946832",
        "PMID:40964966",
        "PMID:42972081"
      ],
      "note": "No truncating TNKS2 mutation has been reported. The loss-of-function direction the flag encodes is contradicted by the only functional and therapeutic evidence that exists, in which TNKS2 promotes malignancy and the strategy is inhibition rather than restoration."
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
      "note": "No TNKS2 fusion or structural rearrangement has been reported in a tumour, and nothing published addresses the question either way."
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
      "note": "No focal gain at 10q23.32 has been attributed to TNKS2. A copy-number call over this region should be read with PTEN at 10q23.31 in mind rather than as a TNKS2 event."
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
        "PMID:42972081"
      ],
      "note": "No homozygous TNKS2 deletion has been reported. Biallelic loss is the opposite of the direction the therapeutic literature supports, where the aim is to inhibit tankyrase activity."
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
      "note": "The only germline-adjacent report is a single unreplicated candidate-gene association between a TNKS2 polymorphism and NSCLC risk, which is not a predisposition claim. Germline reporting here was switched on indiscriminately and carries no per-gene information."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 13 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:38946832",
      "type": "publication",
      "title": "Tankyrase 2 promotes lung cancer cell malignancy.",
      "journal": "World journal of clinical oncology",
      "year": 2024,
      "pmid": "38946832",
      "doi": "10.5306/wjco.v15.i6.755",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38946832/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42972081",
      "type": "publication",
      "title": "A selective TNKS2 inhibitor for tumor-restricted WNT suppression.",
      "journal": "Nature chemical biology",
      "year": 2026,
      "pmid": "42972081",
      "doi": "10.1038/s41589-026-02358-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42972081/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40964966",
      "type": "publication",
      "title": "A First-In-Human Dose-Escalation Phase I Study of Basroparib, a Tankyrase Inhibitor, in Patients with Advanced-Stage Solid Tumors.",
      "journal": "Cancer research communications",
      "year": 2025,
      "pmid": "40964966",
      "doi": "10.1158/2767-9764.CRC-25-0502",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40964966/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26293798",
      "type": "publication",
      "title": "Tankyrase 2 (TNKS2) polymorphism associated with risk in developing non-small cell lung cancer in a Chinese population.",
      "journal": "Pathology, research and practice",
      "year": 2015,
      "pmid": "26293798",
      "doi": "10.1016/j.prp.2015.07.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26293798/",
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
      "id": "NCBIGene:80351",
      "type": "database",
      "title": "NCBI Gene - TNKS2 (GeneID:80351), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/80351",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:15677",
      "type": "database",
      "title": "HGNC - TNKS2 (HGNC:15677), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:15677",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
