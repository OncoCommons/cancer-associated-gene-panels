# PLA2R1 — evidence as a cancer driver

PLA2R1 encodes the secretory phospholipase A2 receptor, a transmembrane receptor better known in nephrology as the dominant autoantigen in idiopathic membranous nephropathy. Its cancer literature is small, coherent and tumour-suppressive. PLA2R1 mediates tumour suppression by activating JAK2 [PMID:24008317](https://pubmed.ncbi.nlm.nih.gov/24008317/), and the PLA2R1-JAK2 pathway upregulates ERRalpha and its mitochondrial programme to exert that suppression [PMID:27041564](https://pubmed.ncbi.nlm.nih.gov/27041564/). In vivo, Pla2r1 knockout decreases cellular senescence and age-related alterations [PMID:37667516](https://pubmed.ncbi.nlm.nih.gov/37667516/), and PLA2R1 promotes DNA damage and inhibits spontaneous tumour formation during ageing [PMID:33594040](https://pubmed.ncbi.nlm.nih.gov/33594040/). In patients the gene is silenced rather than mutated: expression changes and promoter methylation of PLA2R1 have been reported in breast cancer tissue [PMID:32751713](https://pubmed.ncbi.nlm.nih.gov/32751713/), and the field's own review is framed around expression and function rather than genotype [PMID:24667060](https://pubmed.ncbi.nlm.nih.gov/24667060/). The caveat to carry through the whole file is that no cohort has reported recurrent somatic PLA2R1 mutation, amplification or homozygous deletion, and the gene is absent from the OncoKB curated gene list.

**Verdict:** `emerging` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — TSG, low confidence — direction supported, mechanism non-genomic

This is the rare gene in this batch where the panel's class assignment survives contact with the literature. PLA2R1 was shown to mediate tumour suppression through JAK2 activation [PMID:24008317](https://pubmed.ncbi.nlm.nih.gov/24008317/), with the pathway subsequently traced to upregulation of ERRalpha and its mitochondrial programme [PMID:27041564](https://pubmed.ncbi.nlm.nih.gov/27041564/). The mouse genetics agrees: loss of Pla2r1 decreases cellular senescence and age-related alterations [PMID:37667516](https://pubmed.ncbi.nlm.nih.gov/37667516/), and PLA2R1 promotes DNA damage and inhibits spontaneous tumour formation during ageing [PMID:33594040](https://pubmed.ncbi.nlm.nih.gov/33594040/) — a knockout with a tumour phenotype, which is the strongest form of evidence available for this gene.

In human tumours the gene is lost by silencing rather than by mutation. Expression changes and promoter methylation of PLA2R1 have been reported in breast cancer tissue [PMID:32751713](https://pubmed.ncbi.nlm.nih.gov/32751713/), CENPA knockdown acts partly by reducing PLA2R1 promoter methylation [PMID:38212546](https://pubmed.ncbi.nlm.nih.gov/38212546/), and PLA2R1 has been reported alongside RASSF9 as an inhibitor of Wnt/beta-catenin signalling and of malignant behaviour in thyroid cancer [PMID:36049438](https://pubmed.ncbi.nlm.nih.gov/36049438/). The field's review is titled around expression and function for exactly this reason [PMID:24667060](https://pubmed.ncbi.nlm.nih.gov/24667060/).

One observation cuts the other way and is worth recording: organelle-resolved proteomics identified PLA2R1 as a cell-surface marker *required* for chordoma growth [PMID:38454495](https://pubmed.ncbi.nlm.nih.gov/38454495/). That is a single rare-tumour dependency finding against a consistent suppressive literature elsewhere, and it is a reminder that the class recorded here is tissue-contingent. `tsg` is recorded at low confidence: direction supported by knockout and mechanism, no genomic cohort evidence, and absent from OncoKB.

### Haematological — not reviewed

Not reviewed. No panel in this repository lists PLA2R1 in the haematological group, so there was no claim to test and no dedicated search was run. The row marks the gap.

### Paediatric — not reviewed

Not reviewed. No panel here lists PLA2R1 for paediatric tumours and no paediatric search was run. The gene's published biology is replicative senescence and ageing, which makes a paediatric role unlikely on priors, but priors are not a search and this row records an open question.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic PLA2R1 hotspot has been reported in any tumour type.

**Refuting**

- None found. No cohort has sequenced PLA2R1 and reported an absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic PLA2R1 missense variant has been reported as recurrent or functionally characterised in a tumour.

**Refuting**

- None found. The PLA2R1 variants that are well characterised are germline risk alleles for membranous nephropathy, a non-neoplastic disease.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None in patients. Complete loss of Pla2r1 in mice reduces senescence and increases spontaneous tumour formation, so loss of function has a demonstrated tumour phenotype in a model ([PMID:33594040](https://pubmed.ncbi.nlm.nih.gov/33594040/)).

**Refuting**

- None found.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural disruption of the PLA2R1 gene body has been reported in cancer.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal PLA2R1 amplification has been reported.

**Refuting**

- Against the direction: the consistent finding across the suppression literature is that PLA2R1 is lost or silenced in tumours, not gained ([PMID:24008317](https://pubmed.ncbi.nlm.nih.gov/24008317/), [PMID:32751713](https://pubmed.ncbi.nlm.nih.gov/32751713/)).

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None demonstrated as copy number. Loss of PLA2R1 expression in tumours is documented, but the mechanism reported is promoter methylation rather than deletion ([PMID:32751713](https://pubmed.ncbi.nlm.nih.gov/32751713/)).

**Refuting**

- None found.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline PLA2R1 variant has been associated with cancer predisposition.

**Refuting**

- None found. The germline PLA2R1 literature concerns risk alleles for primary membranous nephropathy, including HLA-D and PLA2R1 alleles associated with recurrence after kidney transplantation — a renal autoimmune phenotype with no reported tumour risk.

## Evidence against

The deliberate counter-search found one real dissent and one methodological caution. The dissent: organelle-resolved proteomics identified PLA2R1 as a novel cell-surface marker required for chordoma growth [PMID:38454495](https://pubmed.ncbi.nlm.nih.gov/38454495/), a dependency rather than a suppression result, in a rare tumour type. One study against a consistent body of suppressive work does not overturn the class, but it does mean the class should be read as tissue-contingent.

The caution is about what kind of evidence this is. Searches run were `PLA2R1[Title] AND (cancer OR tumor OR senescence OR tumor suppressor)` (19 hits) and `PLA2R[Title] AND cancer` (nothing additional). Nothing in either set is a tumour sequencing cohort. The suppression case rests on cell biology, a mouse knockout and tissue methylation studies, all of which are good evidence that the gene matters and none of which is evidence that a somatic PLA2R1 variant should be reported in a patient.

No paper argues PLA2R1 is a passenger, and the mode-of-action check finds no inversion: the direction of the literature and the direction of the panel's TSG label agree. The gap between them is about event type, not sign — six somatic mutation and copy-number columns are switched on for a gene whose only documented inactivation mechanism in patients is promoter methylation.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | PLA2R1 mediates tumor suppression by activating JAK2. *Cancer research* | 2013 | [PMID:24008317](https://pubmed.ncbi.nlm.nih.gov/24008317/) · [doi](https://doi.org/10.1158/0008-5472.CAN-13-0318) |
| 2 | The PLA2R1-JAK2 pathway upregulates ERRα and its mitochondrial program to exert tumor-suppressive action. *Oncogene* | 2016 | [PMID:27041564](https://pubmed.ncbi.nlm.nih.gov/27041564/) · [doi](https://doi.org/10.1038/onc.2016.43) |
| 3 | PLA2R1 promotes DNA damage and inhibits spontaneous tumor formation during aging. *Cell death & disease* | 2021 | [PMID:33594040](https://pubmed.ncbi.nlm.nih.gov/33594040/) · [doi](https://doi.org/10.1038/s41419-021-03468-3) |
| 4 | Loss of Pla2r1 decreases cellular senescence and age-related alterations caused by aging and Western diets. *Aging cell* | 2023 | [PMID:37667516](https://pubmed.ncbi.nlm.nih.gov/37667516/) · [doi](https://doi.org/10.1111/acel.13971) |
| 5 | Clinical Significance of Expression Changes and Promoter Methylation of PLA2R1 in Tissues of Breast Cancer Patients. *International journal of molecular sciences* | 2020 | [PMID:32751713](https://pubmed.ncbi.nlm.nih.gov/32751713/) · [doi](https://doi.org/10.3390/ijms21155453) |
| 6 | PLA2R1: expression and function in cancer. *Biochimica et biophysica acta* | 2014 | [PMID:24667060](https://pubmed.ncbi.nlm.nih.gov/24667060/) · [doi](https://doi.org/10.1016/j.bbcan.2014.03.003) |
| 7 | CENPA knockdown restrains cell progression and tumor growth in breast cancer by reducing PLA2R1 promoter methylation and modulating PLA2R1/HHEX axis. *Cellular and molecular life sciences : CMLS* | 2024 | [PMID:38212546](https://pubmed.ncbi.nlm.nih.gov/38212546/) · [doi](https://doi.org/10.1007/s00018-023-05063-5) |
| 8 | Clinical importance of PLA2R1 and RASSF9 in thyroid cancer and their inhibitory roles on the Wnt/β-catenin pathway and thyroid cancer cell malignant behaviors. *Pathology, research and practice* | 2022 | [PMID:36049438](https://pubmed.ncbi.nlm.nih.gov/36049438/) · [doi](https://doi.org/10.1016/j.prp.2022.154092) |
| 9 | Organelle resolved proteomics uncovers PLA2R1 as a novel cell surface marker required for chordoma growth. *Acta neuropathologica communications* | 2024 | [PMID:38454495](https://pubmed.ncbi.nlm.nih.gov/38454495/) · [doi](https://doi.org/10.1186/s40478-024-01751-w) |
| 10 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and PLA2R1 is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PLA2R1",
  "hgnc_id": "HGNC:9042",
  "aliases": [
    "CLEC13C",
    "PLA2-R",
    "PLA2G1R",
    "PLA2IR",
    "PLA2R"
  ],
  "aliases_source": "NCBI Gene GeneID:22925 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "emerging",
  "summary": "PLA2R1 is one of the few genes in this batch whose published direction matches the panel's TSG label: it mediates senescence and tumour suppression through JAK2, Pla2r1-null mice show reduced senescence and increased spontaneous tumour formation, and the gene is silenced by promoter methylation in breast cancer. The evidence is expression and methylation biology, not genomics, so none of the panel's six somatic mutation and copy-number flags has a cohort behind it.",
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
        "breast",
        "thyroid"
      ],
      "note": "The direction matches the panel: PLA2R1 mediates tumour suppression by activating JAK2 and upregulating ERRalpha, Pla2r1-null mice show reduced senescence and increased spontaneous tumour formation with age, and PLA2R1 is silenced by promoter methylation in breast cancer. The confidence is low because the mechanism is expression and methylation rather than genomic: no cohort reports recurrent somatic PLA2R1 mutation or copy-number loss, so the class is supported while the panel's somatic event flags are not."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PLA2R1 in this group and the haematological literature was not reviewed. The row records the gap rather than a negative finding."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PLA2R1 in this group and the paediatric literature was not reviewed. The gene's published biology is senescence and ageing, which makes paediatric relevance a priori unlikely, but no search was run to establish that."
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
      "note": "No recurrent somatic PLA2R1 hotspot has been reported. A hotspot flag is the wrong shape for a gene whose published inactivation mechanism is promoter methylation. The flag is untested."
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
      "note": "No somatic PLA2R1 missense variant has been reported as recurrent or functionally characterised in a tumour. The gene's well-characterised variants are germline risk alleles for membranous nephropathy, which is not a cancer phenotype. The flag is untested."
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
      "note": "No truncating PLA2R1 variant has been reported in a human tumour cohort. The knockout mouse shows that complete loss of function does increase spontaneous tumour formation, which supports the direction without establishing that truncation occurs somatically in patients. The flag is untested."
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
      "note": "No publication reports structural disruption of PLA2R1 in tumours. The flag is untested."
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
      "note": "No recurrent focal amplification of PLA2R1 has been reported, and amplification runs against the direction of every other line of evidence for this gene. The one dependency finding, PLA2R1 as a surface marker required for chordoma growth, concerns protein abundance rather than copy number. The flag is untested."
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
      "note": "PLA2R1 loss in human tumours is documented, but as transcriptional silencing by promoter methylation rather than as homozygous deletion. No copy-number study establishes recurrent focal loss of this gene. The flag is untested, and a methylation-based assay rather than a copy-number call would be the way to capture the published event."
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
      "note": "No germline PLA2R1 variant has been associated with cancer predisposition. The gene's substantial germline literature is about membranous nephropathy risk, a non-neoplastic autoimmune phenotype, and must not be read across. The flag is untested."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 2 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:24008317",
      "type": "publication",
      "title": "PLA2R1 mediates tumor suppression by activating JAK2.",
      "journal": "Cancer research",
      "year": 2013,
      "pmid": "24008317",
      "doi": "10.1158/0008-5472.CAN-13-0318",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24008317/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27041564",
      "type": "publication",
      "title": "The PLA2R1-JAK2 pathway upregulates ERRα and its mitochondrial program to exert tumor-suppressive action.",
      "journal": "Oncogene",
      "year": 2016,
      "pmid": "27041564",
      "doi": "10.1038/onc.2016.43",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27041564/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33594040",
      "type": "publication",
      "title": "PLA2R1 promotes DNA damage and inhibits spontaneous tumor formation during aging.",
      "journal": "Cell death & disease",
      "year": 2021,
      "pmid": "33594040",
      "doi": "10.1038/s41419-021-03468-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33594040/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37667516",
      "type": "publication",
      "title": "Loss of Pla2r1 decreases cellular senescence and age-related alterations caused by aging and Western diets.",
      "journal": "Aging cell",
      "year": 2023,
      "pmid": "37667516",
      "doi": "10.1111/acel.13971",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37667516/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32751713",
      "type": "publication",
      "title": "Clinical Significance of Expression Changes and Promoter Methylation of PLA2R1 in Tissues of Breast Cancer Patients.",
      "journal": "International journal of molecular sciences",
      "year": 2020,
      "pmid": "32751713",
      "doi": "10.3390/ijms21155453",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32751713/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24667060",
      "type": "publication",
      "title": "PLA2R1: expression and function in cancer.",
      "journal": "Biochimica et biophysica acta",
      "year": 2014,
      "pmid": "24667060",
      "doi": "10.1016/j.bbcan.2014.03.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24667060/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38212546",
      "type": "publication",
      "title": "CENPA knockdown restrains cell progression and tumor growth in breast cancer by reducing PLA2R1 promoter methylation and modulating PLA2R1/HHEX axis.",
      "journal": "Cellular and molecular life sciences : CMLS",
      "year": 2024,
      "pmid": "38212546",
      "doi": "10.1007/s00018-023-05063-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38212546/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36049438",
      "type": "publication",
      "title": "Clinical importance of PLA2R1 and RASSF9 in thyroid cancer and their inhibitory roles on the Wnt/β-catenin pathway and thyroid cancer cell malignant behaviors.",
      "journal": "Pathology, research and practice",
      "year": 2022,
      "pmid": "36049438",
      "doi": "10.1016/j.prp.2022.154092",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36049438/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38454495",
      "type": "publication",
      "title": "Organelle resolved proteomics uncovers PLA2R1 as a novel cell surface marker required for chordoma growth.",
      "journal": "Acta neuropathologica communications",
      "year": 2024,
      "pmid": "38454495",
      "doi": "10.1186/s40478-024-01751-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38454495/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and PLA2R1 is not one of them.",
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
