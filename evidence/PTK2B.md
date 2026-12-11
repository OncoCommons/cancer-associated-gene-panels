# PTK2B — evidence as a cancer driver

PTK2B encodes PYK2 (also RAFTK, CAKbeta, FAK2), the calcium-dependent paralogue of focal adhesion kinase. Most of its cancer literature is published under PYK2, not under the HGNC symbol, which is the alias trap for this gene: `PTK2B[Title] AND (cancer OR tumor OR carcinoma OR leukemia)` returns 11 papers, while `Pyk2[Title] AND (cancer OR tumor OR glioma OR inhibitor)` returns 346. PTK2B is listed as a TSG in adult solid tumours with all seven event types on, and the literature points consistently the other way. PYK2 is described as a signalling hub in breast cancer progression [PMID:37586982](https://pubmed.ncbi.nlm.nih.gov/37586982/); it negatively regulates the Hippo pathway in triple-negative breast cancer by stabilising TAZ [PMID:30250159](https://pubmed.ncbi.nlm.nih.gov/30250159/); integrin-activated PYK2 promotes non-small cell lung cancer through a STAT3-VGF axis [PMID:38844957](https://pubmed.ncbi.nlm.nih.gov/38844957/); it is reviewed as a therapeutic target in glioblastoma progression [PMID:40867240](https://pubmed.ncbi.nlm.nih.gov/40867240/); and it governs monocyte-to-macrophage differentiation as an immunomechanical checkpoint in pancreatic cancer [PMID:40338055](https://pubmed.ncbi.nlm.nih.gov/40338055/). None of this is genomic. No study reports PTK2B as recurrently mutated, amplified or deleted in a tumour cohort, and the gene is absent from the OncoKB curated gene list. The repository already holds an evidence file for the paralogue PTK2; the two genes are not interchangeable.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 6 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO direction, low confidence; the panel's TSG call is contradicted

Read under the right name, PTK2B has a substantial and one-directional cancer literature. PYK2 negatively regulates the Hippo pathway in triple-negative breast cancer by stabilising TAZ protein [PMID:30250159](https://pubmed.ncbi.nlm.nih.gov/30250159/) and has been reviewed as a hub of signalling networks in breast cancer progression [PMID:37586982](https://pubmed.ncbi.nlm.nih.gov/37586982/). Integrin alphaVbeta1-activated PYK2 promotes non-small cell lung cancer progression through a STAT3-VGF axis [PMID:38844957](https://pubmed.ncbi.nlm.nih.gov/38844957/). In glioblastoma, PYK2 is reviewed specifically as a progression driver and therapeutic target [PMID:40867240](https://pubmed.ncbi.nlm.nih.gov/40867240/), with earlier work linking it to glioma cell migration through MAP4K4 [PMID:24163766](https://pubmed.ncbi.nlm.nih.gov/24163766/). In pancreatic cancer, PYK2 governs monocyte-to-macrophage differentiation as an immunomechanical checkpoint [PMID:40338055](https://pubmed.ncbi.nlm.nih.gov/40338055/).

Every one of these is a kinase-activity or expression study. None sequences PTK2B in a tumour cohort, none reports a recurrent somatic alteration, and the gene is absent from the OncoKB curated gene list. The class recorded is `onco` at low confidence, which says the direction is clear and the evidence type is not the kind that supports reporting a variant.

There is a therapeutic thread — PYK2 inhibition is discussed in glioblastoma [PMID:40867240](https://pubmed.ncbi.nlm.nih.gov/40867240/) and a heterobifunctional degrader approach has been applied in liver disease and MASH-driven hepatocellular carcinoma [PMID:39260704](https://pubmed.ncbi.nlm.nih.gov/39260704/) — but no approved or trialled anticancer therapy targets PYK2 and no biomarker based on it selects treatment, so no `treatment` class is recorded.

### Haematological — no class supported, low confidence

Searched as its own question rather than assumed. `PTK2B[Title] AND (myeloma OR leukemia OR lymphoma OR haematological)` returns three papers and all three are transplantation immunology: a coordinated allo-T-cell and auto-B-cell response against autosomal PTK2B after allogeneic haematopoietic stem cell transplantation [PMID:24097630](https://pubmed.ncbi.nlm.nih.gov/24097630/), and methylated PTK2B in circulating cell-free DNA as a marker of tissue damage in acute graft-versus-host disease [PMID:33082554](https://pubmed.ncbi.nlm.nih.gov/33082554/). Neither concerns a driver role. An older RAFTK/PYK2 paper on apoptosis in multiple myeloma cells now carries an Editorial Expression of Concern [PMID:39237766](https://pubmed.ncbi.nlm.nih.gov/39237766/) and is recorded here only to explain why it is not relied on. The class is `none` at low confidence: looked at, nothing of driver quality found.

### Paediatric — not reviewed

Not reviewed. No panel in this repository lists PTK2B for paediatric tumours and no paediatric search was run. The row marks the gap.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic PTK2B hotspot has been reported in any tumour type.

**Refuting**

- None found. No cohort has sequenced PTK2B and reported an absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic PTK2B missense variant has been reported as recurrent or functionally characterised in a tumour.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No truncating PTK2B variant has been reported in a tumour cohort.

**Refuting**

- Against the direction: the published work consistently shows PYK2 activity promoting tumour progression, so loss of function is not the event the biology predicts ([PMID:30250159](https://pubmed.ncbi.nlm.nih.gov/30250159/), [PMID:38844957](https://pubmed.ncbi.nlm.nih.gov/38844957/)).

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural disruption of the PTK2B gene body has been reported in cancer.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None demonstrated. This is the flag the functional literature would predict, since PYK2 activity is repeatedly pro-tumorigenic, but no copy-number study establishes recurrent focal PTK2B amplification ([PMID:37586982](https://pubmed.ncbi.nlm.nih.gov/37586982/)).

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent homozygous PTK2B deletion has been reported as a selected event.

**Refuting**

- None found.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline PTK2B variant has been associated with cancer predisposition.

**Refuting**

- None found. The gene's prominent germline literature is a common-variant association with Alzheimer's disease risk, which carries no tumour phenotype.

## Evidence against

The alias work is the main result here, and it cuts in the panel's disfavour rather than its favour. Searching the HGNC symbol alone would have suggested PTK2B is barely studied in cancer — 11 papers. Searching PYK2 returns 346, and reading them produces a consistent picture that contradicts the TSG label: PYK2 activity promotes progression in breast [PMID:30250159](https://pubmed.ncbi.nlm.nih.gov/30250159/), lung [PMID:38844957](https://pubmed.ncbi.nlm.nih.gov/38844957/), brain [PMID:40867240](https://pubmed.ncbi.nlm.nih.gov/40867240/) and pancreatic [PMID:40338055](https://pubmed.ncbi.nlm.nih.gov/40338055/) tumours.

Searches run: `PTK2B[Title] AND (cancer OR tumor OR carcinoma OR leukemia)` (11), `Pyk2[Title] AND (cancer OR tumor OR glioma OR inhibitor)` (346), `RAFTK[Title] OR CAKB[Title] OR FAK2[Title]` (29), `PTK2B[Title] AND (myeloma OR leukemia OR lymphoma OR haematological)` (3). No paper in any of these sets argues PTK2B is a passenger, because none argues it is a driver gene in the genomic sense; the `-` column is empty because the driver claim was never made in the literature, not because it was never checked.

The mode-of-action check finds a clear inversion. A TSG label on PTK2B would require that losing PYK2 helps a tumour, and the published work shows the reverse. Two further cautions for a maintainer: the paralogue PTK2 (FAK) is a different gene with its own evidence file in this repository and its own literature, and one frequently cited RAFTK/PYK2 myeloma paper now carries an Editorial Expression of Concern [PMID:39237766](https://pubmed.ncbi.nlm.nih.gov/39237766/).

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | PYK2, a hub of signaling networks in breast cancer progression. *Trends in cell biology* | 2024 | [PMID:37586982](https://pubmed.ncbi.nlm.nih.gov/37586982/) · [doi](https://doi.org/10.1016/j.tcb.2023.07.006) |
| 2 | PYK2 negatively regulates the Hippo pathway in TNBC by stabilizing TAZ protein. *Cell death & disease* | 2018 | [PMID:30250159](https://pubmed.ncbi.nlm.nih.gov/30250159/) · [doi](https://doi.org/10.1038/s41419-018-1005-z) |
| 3 | Integrin αVβ1-activated PYK2 promotes the progression of non-small-cell lung cancer via the STAT3-VGF axis. *Cell communication and signaling : CCS* | 2024 | [PMID:38844957](https://pubmed.ncbi.nlm.nih.gov/38844957/) · [doi](https://doi.org/10.1186/s12964-024-01639-1) |
| 4 | The Role of Pyk2 Kinase in Glioblastoma Progression and Therapeutic Targeting. *Cancers* | 2025 | [PMID:40867240](https://pubmed.ncbi.nlm.nih.gov/40867240/) · [doi](https://doi.org/10.3390/cancers17162611) |
| 5 | The Immunomechanical Checkpoint PYK2 Governs Monocyte-to-Macrophage Differentiation in Pancreatic Cancer. *Cancer discovery* | 2025 | [PMID:40338055](https://pubmed.ncbi.nlm.nih.gov/40338055/) · [doi](https://doi.org/10.1158/2159-8290.CD-24-1712) |
| 6 | A Novel Interaction between Pyk2 and MAP4K4 Is Integrated with Glioma Cell Migration. *Journal of signal transduction* | 2013 | [PMID:24163766](https://pubmed.ncbi.nlm.nih.gov/24163766/) · [doi](https://doi.org/10.1155/2013/956580) |
| 7 | Targeting PYK2 with heterobifunctional T6BP helps mitigate MASLD and MASH-HCC progression. *Journal of hepatology* | 2025 | [PMID:39260704](https://pubmed.ncbi.nlm.nih.gov/39260704/) · [doi](https://doi.org/10.1016/j.jhep.2024.08.029) |
| 8 | Development of a coordinated allo T cell and auto B cell response against autosomal PTK2B after allogeneic hematopoietic stem cell transplantation. *Haematologica* | 2014 | [PMID:24097630](https://pubmed.ncbi.nlm.nih.gov/24097630/) · [doi](https://doi.org/10.3324/haematol.2013.086652) |
| 9 | Colon and liver tissue damage detection using methylated SESN3 and PTK2B genes in circulating cell-free DNA in patients with acute graft-versus-host disease. *Bone marrow transplantation* | 2021 | [PMID:33082554](https://pubmed.ncbi.nlm.nih.gov/33082554/) · [doi](https://doi.org/10.1038/s41409-020-01090-z) |
| 10 | Editorial Expression of Concern: RAFTK/PYK2-dependent and -independent apoptosis in multiple myeloma cells. *Oncogene* | 2024 | [PMID:39237766](https://pubmed.ncbi.nlm.nih.gov/39237766/) · [doi](https://doi.org/10.1038/s41388-024-03152-8) |
| 11 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and PTK2B is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PTK2B",
  "hgnc_id": "HGNC:9612",
  "aliases": [
    "CADTK",
    "CAKB",
    "FADK2",
    "FAK2",
    "PKB",
    "PTK",
    "PYK2",
    "RAFTK"
  ],
  "aliases_source": "NCBI Gene GeneID:2185 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "insufficient",
  "summary": "PTK2B encodes PYK2, the FAK-family non-receptor tyrosine kinase, and almost its entire cancer literature describes it as pro-tumorigenic — promoting progression in glioblastoma, non-small cell lung cancer and triple-negative breast cancer — which is the opposite of the panel's TSG label. No cohort reports recurrent somatic PTK2B mutation, amplification or deletion, so no event flag is supported in either direction.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "glioblastoma",
        "non-small cell lung cancer",
        "triple-negative breast cancer",
        "pancreatic adenocarcinoma"
      ],
      "note": "The functional literature is consistent and consistently pro-tumorigenic: PYK2 stabilises TAZ and suppresses Hippo signalling in triple-negative breast cancer, drives NSCLC progression through STAT3-VGF, is reviewed as a therapeutic target in glioblastoma, and acts as an immunomechanical checkpoint in pancreatic cancer. The class is recorded as onco at low confidence because every study manipulates expression or activity rather than genotype and no cohort reports recurrent somatic alteration; the panel's TSG label is contradicted by the direction of this work."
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
      "note": "Searched directly. The PTK2B haematological literature is about allogeneic transplantation — an allo-T-cell and auto-B-cell response against PTK2B after stem cell transplant, and methylated PTK2B in cell-free DNA as a tissue damage marker in graft-versus-host disease — not about a malignancy driver role. One older RAFTK/PYK2 myeloma apoptosis paper now carries an Editorial Expression of Concern and is not relied on. No class is supported."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PTK2B in this group and the paediatric literature was not reviewed. The row records the gap rather than a negative finding."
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
      "note": "No recurrent somatic PTK2B hotspot has been reported, under either the HGNC symbol or the PYK2 name. For a kinase this is the flag that would be expected to carry an activating signal if one existed. The flag is untested."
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
      "note": "No somatic PTK2B missense variant has been reported as recurrent or functionally characterised in a tumour. PTK2B is best known in human genetics as a common-variant Alzheimer's disease risk locus, which is a different kind of claim entirely. The flag is untested."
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
      "note": "No truncating PTK2B variant has been reported in a tumour series. The flag follows from the panel's TSG label, and the direction of the published functional work is that PYK2 activity helps the tumour rather than restrains it. The flag is untested and its direction is doubtful."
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
      "note": "No publication reports structural disruption of PTK2B in tumours. The flag is untested."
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
      "note": "No recurrent focal amplification of PTK2B has been reported, although gain is the direction the functional work would predict. PTK2B lies at 8p21.2, a region more often lost than gained in epithelial tumours, which makes a focal amplification claim harder rather than easier. The flag is untested."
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
      "note": "No recurrent homozygous deletion of PTK2B has been reported in any tumour type. PTK2B sits at 8p21.2, within a region subject to broad arm-level loss in many epithelial cancers, so any copy-number signal here would need to be separated from background 8p loss before being attributed to this gene. The flag is untested."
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
      "note": "No germline PTK2B variant has been associated with cancer predisposition. The gene's well-known germline signal is a common-variant Alzheimer's disease association, which must not be read across. The panel's germline columns are ANY for all 801 of its genes and carry no per-gene information."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 6 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:37586982",
      "type": "publication",
      "title": "PYK2, a hub of signaling networks in breast cancer progression.",
      "journal": "Trends in cell biology",
      "year": 2024,
      "pmid": "37586982",
      "doi": "10.1016/j.tcb.2023.07.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37586982/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30250159",
      "type": "publication",
      "title": "PYK2 negatively regulates the Hippo pathway in TNBC by stabilizing TAZ protein.",
      "journal": "Cell death & disease",
      "year": 2018,
      "pmid": "30250159",
      "doi": "10.1038/s41419-018-1005-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30250159/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38844957",
      "type": "publication",
      "title": "Integrin αVβ1-activated PYK2 promotes the progression of non-small-cell lung cancer via the STAT3-VGF axis.",
      "journal": "Cell communication and signaling : CCS",
      "year": 2024,
      "pmid": "38844957",
      "doi": "10.1186/s12964-024-01639-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38844957/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40867240",
      "type": "publication",
      "title": "The Role of Pyk2 Kinase in Glioblastoma Progression and Therapeutic Targeting.",
      "journal": "Cancers",
      "year": 2025,
      "pmid": "40867240",
      "doi": "10.3390/cancers17162611",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40867240/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40338055",
      "type": "publication",
      "title": "The Immunomechanical Checkpoint PYK2 Governs Monocyte-to-Macrophage Differentiation in Pancreatic Cancer.",
      "journal": "Cancer discovery",
      "year": 2025,
      "pmid": "40338055",
      "doi": "10.1158/2159-8290.CD-24-1712",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40338055/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24163766",
      "type": "publication",
      "title": "A Novel Interaction between Pyk2 and MAP4K4 Is Integrated with Glioma Cell Migration.",
      "journal": "Journal of signal transduction",
      "year": 2013,
      "pmid": "24163766",
      "doi": "10.1155/2013/956580",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24163766/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39260704",
      "type": "publication",
      "title": "Targeting PYK2 with heterobifunctional T6BP helps mitigate MASLD and MASH-HCC progression.",
      "journal": "Journal of hepatology",
      "year": 2025,
      "pmid": "39260704",
      "doi": "10.1016/j.jhep.2024.08.029",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39260704/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24097630",
      "type": "publication",
      "title": "Development of a coordinated allo T cell and auto B cell response against autosomal PTK2B after allogeneic hematopoietic stem cell transplantation.",
      "journal": "Haematologica",
      "year": 2014,
      "pmid": "24097630",
      "doi": "10.3324/haematol.2013.086652",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24097630/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33082554",
      "type": "publication",
      "title": "Colon and liver tissue damage detection using methylated SESN3 and PTK2B genes in circulating cell-free DNA in patients with acute graft-versus-host disease.",
      "journal": "Bone marrow transplantation",
      "year": 2021,
      "pmid": "33082554",
      "doi": "10.1038/s41409-020-01090-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33082554/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39237766",
      "type": "publication",
      "title": "Editorial Expression of Concern: RAFTK/PYK2-dependent and -independent apoptosis in multiple myeloma cells.",
      "journal": "Oncogene",
      "year": 2024,
      "pmid": "39237766",
      "doi": "10.1038/s41388-024-03152-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39237766/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and PTK2B is not one of them.",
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
