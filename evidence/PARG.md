# PARG — evidence as a cancer driver

PARG encodes poly(ADP-ribose) glycohydrolase, the enzyme that degrades the PAR chains PARP1 builds. It is listed as a TSG in adult solid tumours with every event type on. The gene is genuinely cancer-associated, but not in the way the row says. In a genome-wide screen for PARP-inhibitor resistance, selective loss of PARG restored PARylation in PARP-inhibitor-treated BRCA2-deficient cells and counteracted the synthetic lethality that the drugs depend on [PMID:29894693](https://pubmed.ncbi.nlm.nih.gov/29894693/). That makes PARG status a resistance determinant for an approved drug class. Running the other way, PARG itself is a drug target: PARP and PARG inhibitors have been reviewed together as a class [PMID:32029455](https://pubmed.ncbi.nlm.nih.gov/32029455/), PARG inhibitor sensitivity correlates with single-stranded DNA gap accumulation in ovarian cancer models [PMID:39546575](https://pubmed.ncbi.nlm.nih.gov/39546575/), and targeting PARG induces growth inhibition and an antitumour immune response in ovarian cancer [PMID:38580335](https://pubmed.ncbi.nlm.nih.gov/38580335/). None of this makes PARG a driver. No cohort reports recurrent somatic PARG mutation, focal amplification or homozygous deletion as a selected event in a tumour, and PARG is absent from the OncoKB curated gene list.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — treatment (resistance determinant and drug target), moderate confidence; no driver class

PARG's claim to a place on a cancer panel is strong and is entirely about drugs. Two directions matter and they are easy to confuse.

**As a resistance determinant.** Gogola and colleagues screened for PARP-inhibitor resistance and found that selective loss of PARG restores PARylation in PARP-inhibitor-treated, BRCA2-deficient cells, counteracting the synthetic lethality the drugs rely on [PMID:29894693](https://pubmed.ncbi.nlm.nih.gov/29894693/). A tumour that loses PARG under PARP-inhibitor pressure is a tumour whose treatment has stopped working, which is exactly the kind of fact a reporting panel exists to surface. Downstream work shows PARG-deficient tumour cells acquire new dependencies, on EXO1/FEN1-mediated repair [PMID:38360994](https://pubmed.ncbi.nlm.nih.gov/38360994/) and on Pol-theta-mediated end joining [PMID:38987289](https://pubmed.ncbi.nlm.nih.gov/38987289/), which turns the resistance state into a potential second vulnerability.

**As a target.** PARG inhibitors are a drug class in their own right, reviewed alongside PARP inhibitors [PMID:32029455](https://pubmed.ncbi.nlm.nih.gov/32029455/); sensitivity to them correlates with single-stranded DNA gap accumulation in preclinical ovarian cancer models [PMID:39546575](https://pubmed.ncbi.nlm.nih.gov/39546575/), and targeting PARG inhibits tumour growth and provokes an antitumour immune response by reducing phosphorylated STAT3 in ovarian cancer [PMID:38580335](https://pubmed.ncbi.nlm.nih.gov/38580335/).

What is absent is any driver evidence. No cohort reports PARG as recurrently mutated, amplified or deleted under selection in a tumour; the gene is not in the OncoKB curated gene list; and the mechanism by which PARG is lost in the resistance setting is drug-induced selection rather than tumour initiation. So the class recorded is `treatment` alone — of the **resistance determinant** kind primarily, and secondarily of the target kind — and the panel's TSG assignment is not supported.

### Haematological — not reviewed

Not reviewed. No panel in this repository lists PARG in the haematological group, so there was no claim to test and no dedicated search was run. This is worth marking as an open question rather than a blank, because PARP inhibitors are also used outside solid tumours and the PARG resistance mechanism would be expected to travel with them.

### Paediatric — not reviewed

Not reviewed. No panel here lists PARG for paediatric tumours and the paediatric literature was not searched. The row marks the gap.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic PARG hotspot has been reported in any tumour type.

**Refuting**

- None found. No cohort has sequenced PARG and reported an absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic PARG missense variant has been reported as recurrent or functionally characterised in a tumour.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None demonstrated in patients. Loss of PARG function is the mechanistically relevant event, since it restores PARylation and confers PARP-inhibitor resistance in BRCA2-deficient cells, but that was shown in cell models rather than by reporting truncating variants in a tumour cohort ([PMID:29894693](https://pubmed.ncbi.nlm.nih.gov/29894693/)).

**Refuting**

- None found.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural disruption of the PARG gene body has been reported in a tumour cohort.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal PARG amplification has been reported.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None demonstrated in patient tumours, though loss of PARG is the functionally important event in the PARP-inhibitor resistance literature ([PMID:29894693](https://pubmed.ncbi.nlm.nih.gov/29894693/)).

**Refuting**

- None found.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline PARG variant has been associated with cancer predisposition.

**Refuting**

- None found. `PARG[Title] AND (mutation OR germline OR deletion OR variant)` returns 31 papers, none of which is a predisposition study.

## Evidence against

Searched for refutation and found none, which here means something specific: nobody has argued PARG is a passenger because nobody has argued it is a driver. `(RBL2 OR MCPH1 OR MUS81 OR RIF1 OR PARG) AND (passenger[Title] OR false positive[Title] OR not a driver[Title])` returns nothing, and `PARG[Title] AND (mutation OR germline OR deletion OR variant)` (31 hits) contains no tumour cohort paper at all.

The substantive argument against the panel row is that it records the wrong kind of claim. The reason to know a patient's PARG status is that losing PARG makes a PARP inhibitor stop working [PMID:29894693](https://pubmed.ncbi.nlm.nih.gov/29894693/); that is a treatment fact, and a TSG label with hotspot, missense and amplification columns switched on does not express it. A `treatment` class with the loss-of-function events flagged would.

The mode-of-action check is worth stating because it cuts both ways for this gene: PARG loss is protective for the *tumour* under PARP inhibition but is also what creates the EXO1/FEN1 [PMID:38360994](https://pubmed.ncbi.nlm.nih.gov/38360994/) and Pol-theta [PMID:38987289](https://pubmed.ncbi.nlm.nih.gov/38987289/) dependencies that make PARG-deficient tumours targetable again. Reading that as plain tumour suppression would be wrong in both directions.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Selective Loss of PARG Restores PARylation and Counteracts PARP Inhibitor-Mediated Synthetic Lethality. *Cancer cell* | 2018 | [PMID:29894693](https://pubmed.ncbi.nlm.nih.gov/29894693/) · [doi](https://doi.org/10.1016/j.ccell.2018.05.008) |
| 2 | PARP and PARG inhibitors in cancer treatment. *Genes & development* | 2020 | [PMID:32029455](https://pubmed.ncbi.nlm.nih.gov/32029455/) · [doi](https://doi.org/10.1101/gad.334516.119) |
| 3 | PARG inhibitor sensitivity correlates with accumulation of single-stranded DNA gaps in preclinical models of ovarian cancer. *Proceedings of the National Academy of Sciences of the United States of America* | 2024 | [PMID:39546575](https://pubmed.ncbi.nlm.nih.gov/39546575/) · [doi](https://doi.org/10.1073/pnas.2413954121) |
| 4 | Targeting PARG induces tumor cell growth inhibition and antitumor immune response by reducing phosphorylated STAT3 in ovarian cancer. *Journal for immunotherapy of cancer* | 2024 | [PMID:38580335](https://pubmed.ncbi.nlm.nih.gov/38580335/) · [doi](https://doi.org/10.1136/jitc-2023-007716) |
| 5 | PARG-deficient tumor cells have an increased dependence on EXO1/FEN1-mediated DNA repair. *The EMBO journal* | 2024 | [PMID:38360994](https://pubmed.ncbi.nlm.nih.gov/38360994/) · [doi](https://doi.org/10.1038/s44318-024-00043-2) |
| 6 | PARG is essential for Polθ-mediated DNA end-joining by removing repressive poly-ADP-ribose marks. *Nature communications* | 2024 | [PMID:38987289](https://pubmed.ncbi.nlm.nih.gov/38987289/) · [doi](https://doi.org/10.1038/s41467-024-50158-7) |
| 7 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and PARG is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PARG",
  "hgnc_id": "HGNC:8605",
  "aliases": [
    "PARG99"
  ],
  "aliases_source": "NCBI Gene GeneID:8505 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "PARG reverses PARylation, and its cancer relevance is therapeutic rather than causal: selective loss of PARG restores PARylation in BRCA2-deficient cells and confers PARP inhibitor resistance, while PARG inhibitors are in preclinical and early development as a drug class of their own. No cohort reports PARG as a recurrently mutated, amplified or deleted driver, so the panel's TSG label and six somatic flags are unsupported even though the gene is genuinely cancer-associated.",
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
        "ovarian",
        "breast"
      ],
      "note": "PARG belongs here as a therapy gene, not a driver. Selective loss of PARG restores PARylation and counteracts PARP-inhibitor-mediated synthetic lethality in BRCA2-deficient cells, which makes it a resistance determinant for an approved drug class, and PARG inhibitors are themselves in development with ovarian cancer the lead setting. No study reports PARG as a recurrently mutated, amplified or deleted driver in any adult solid tumour, so no onco or tsg class is recorded and the panel's TSG label is unsupported."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PARG in this group and the haematological literature was not reviewed as a separate question. Given that PARP inhibitors are used in haematological contexts too, PARG-mediated resistance there is an open question rather than a negative finding."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PARG in this group and the paediatric literature was not reviewed. The row records the gap."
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
      "refuting": [],
      "note": "No recurrent somatic PARG hotspot has been reported. The cancer-relevant PARG event in the literature is loss of function under drug pressure, not an activating point mutation. The flag is untested."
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
      "note": "No somatic PARG missense variant has been reported as recurrent or functionally characterised in a tumour. The flag is untested."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Loss of PARG function is the event that matters for this gene, and it was established in cell models selected under PARP-inhibitor pressure rather than by finding truncating variants in patient tumours. No cohort reports recurrent somatic PARG truncation. The flag is untested but is the one most likely to become supported."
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
      "note": "No publication reports structural disruption of PARG in tumours. The flag is untested."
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
      "note": "No recurrent focal amplification of PARG has been reported in any tumour type. Amplification also runs against the direction of the resistance mechanism, which is loss. The flag is untested."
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
      "note": "No study reports recurrent homozygous PARG deletion in a tumour cohort. Loss of PARG is nevertheless the functionally important event for this gene, which makes this flag plausible but currently unevidenced in patients. The flag is untested."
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
      "note": "No germline PARG variant has been associated with cancer predisposition in any published study. The panel's four germline columns are ANY for all 801 of its genes and carry no per-gene information. The flag is untested."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:29894693",
      "type": "publication",
      "title": "Selective Loss of PARG Restores PARylation and Counteracts PARP Inhibitor-Mediated Synthetic Lethality.",
      "journal": "Cancer cell",
      "year": 2018,
      "pmid": "29894693",
      "doi": "10.1016/j.ccell.2018.05.008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29894693/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32029455",
      "type": "publication",
      "title": "PARP and PARG inhibitors in cancer treatment.",
      "journal": "Genes & development",
      "year": 2020,
      "pmid": "32029455",
      "doi": "10.1101/gad.334516.119",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32029455/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39546575",
      "type": "publication",
      "title": "PARG inhibitor sensitivity correlates with accumulation of single-stranded DNA gaps in preclinical models of ovarian cancer.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2024,
      "pmid": "39546575",
      "doi": "10.1073/pnas.2413954121",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39546575/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38580335",
      "type": "publication",
      "title": "Targeting PARG induces tumor cell growth inhibition and antitumor immune response by reducing phosphorylated STAT3 in ovarian cancer.",
      "journal": "Journal for immunotherapy of cancer",
      "year": 2024,
      "pmid": "38580335",
      "doi": "10.1136/jitc-2023-007716",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38580335/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38360994",
      "type": "publication",
      "title": "PARG-deficient tumor cells have an increased dependence on EXO1/FEN1-mediated DNA repair.",
      "journal": "The EMBO journal",
      "year": 2024,
      "pmid": "38360994",
      "doi": "10.1038/s44318-024-00043-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38360994/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38987289",
      "type": "publication",
      "title": "PARG is essential for Polθ-mediated DNA end-joining by removing repressive poly-ADP-ribose marks.",
      "journal": "Nature communications",
      "year": 2024,
      "pmid": "38987289",
      "doi": "10.1038/s41467-024-50158-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38987289/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and PARG is not one of them.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/api/v1/utils/allCuratedGenes",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
