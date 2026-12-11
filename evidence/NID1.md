# NID1 — evidence as a cancer driver

NID1 encodes nidogen-1, a glycoprotein that cross-links laminin and collagen IV in the basement membrane. It is listed as a TSG in adult solid tumours with all seven event types on, and the literature points the other way. NID1 is a regulator of epithelial-mesenchymal transition required for metastasis and chemoresistance in ovarian cancer cells [PMID:28416770](https://pubmed.ncbi.nlm.nih.gov/28416770/); it is epigenetically activated downstream of ETV4 and LOXL2 during colorectal cancer progression [PMID:41281746](https://pubmed.ncbi.nlm.nih.gov/41281746/) and has been reviewed specifically as a driver of colorectal progression and metastasis [PMID:38001576](https://pubmed.ncbi.nlm.nih.gov/38001576/); it promotes laryngeal cancer stemness through WNT [PMID:39538332](https://pubmed.ncbi.nlm.nih.gov/39538332/); and HIF-1alpha-induced NID1 promotes pulmonary metastases in salivary adenoid cystic carcinoma [PMID:35689951](https://pubmed.ncbi.nlm.nih.gov/35689951/). The therapeutic work runs the same way: a neutralising antibody against nidogen-1 inhibits tumour growth and metastasis in preclinical models [PMID:40115036](https://pubmed.ncbi.nlm.nih.gov/40115036/). Every one of these studies measures or manipulates protein abundance. No publication reports a recurrent somatic NID1 mutation, focal amplification or homozygous deletion in any tumour type, and NID1 is absent from the OncoKB curated gene list.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — no class supported, moderate confidence; the panel's TSG direction is contradicted

The evidence is unusually consistent for a gene with this little genomic work behind it, and it all points away from tumour suppression. NID1 was identified as a new regulator of EMT required for metastasis and chemoresistance in ovarian cancer cells [PMID:28416770](https://pubmed.ncbi.nlm.nih.gov/28416770/). In colorectal cancer, ETV4 and LOXL2 epigenetically activate NID1 during progression [PMID:41281746](https://pubmed.ncbi.nlm.nih.gov/41281746/), and the gene's role in progression and metastasis has been reviewed in its own right [PMID:38001576](https://pubmed.ncbi.nlm.nih.gov/38001576/). NID1 promotes laryngeal cancer stemness by activating WNT [PMID:39538332](https://pubmed.ncbi.nlm.nih.gov/39538332/), and HIF-1alpha-induced NID1 drives pulmonary metastasis in salivary adenoid cystic carcinoma through PI3K-AKT [PMID:35689951](https://pubmed.ncbi.nlm.nih.gov/35689951/).

There is a genuine complication worth recording rather than smoothing over: loss of nidogen-1 causes lung basement membrane defects and *increased* metastasis in mice [PMID:41181108](https://pubmed.ncbi.nlm.nih.gov/41181108/), so the protein's structural role in the basement membrane and its signalling role in tumour cells can oppose each other. That is a reason to treat the gene as context-dependent, not a reason to call it a tumour suppressor in the sense the panel's TSG label and `deletion` flag mean.

There is also a therapeutic thread: a broadly potent neutralising antibody against nidogen-1 inhibits cancer growth and metastasis in preclinical tumour models [PMID:40115036](https://pubmed.ncbi.nlm.nih.gov/40115036/). That is preclinical, with no trial and no biomarker selecting treatment, so no `treatment` class is recorded. The class for this group is `none`: reviewed, and no driver role of either sign supported.

### Haematological — not reviewed

Not reviewed. No panel in this repository lists NID1 in the haematological group, so there was no claim to test and no dedicated search was run. The row marks the gap.

### Paediatric — not reviewed

Not reviewed. No panel here lists NID1 for paediatric tumours and the paediatric literature was not searched. The row marks the gap rather than a negative finding.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic NID1 hotspot has been reported in any tumour type.

**Refuting**

- None found. No cohort has sequenced NID1 in tumours and reported an absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic NID1 missense variant has been reported as recurrent or functionally characterised.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No truncating NID1 variant has been reported in a tumour cohort.

**Refuting**

- None found.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural disruption of the NID1 gene body has been reported in cancer.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal NID1 amplification has been reported, despite the literature's consistent finding that high NID1 is pro-tumorigenic.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent homozygous NID1 deletion has been reported in a tumour cohort.

**Refuting**

- Context against the flag's direction: nidogen-1 loss in mice produces basement-membrane defects and increased metastasis ([PMID:41181108](https://pubmed.ncbi.nlm.nih.gov/41181108/)), so even the one loss-of-function model published argues that losing NID1 helps the tumour rather than that the tumour selects for losing it.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline NID1 variant has been associated with cancer predisposition.

**Refuting**

- None found.

## Evidence against

The refuting search here produced something more useful than a null result: the literature does not argue that NID1 is a passenger, it argues that NID1 does the opposite of what the panel says. Across ovarian [PMID:28416770](https://pubmed.ncbi.nlm.nih.gov/28416770/), colorectal [PMID:38001576](https://pubmed.ncbi.nlm.nih.gov/38001576/), laryngeal [PMID:39538332](https://pubmed.ncbi.nlm.nih.gov/39538332/) and salivary [PMID:35689951](https://pubmed.ncbi.nlm.nih.gov/35689951/) carcinomas the consistent finding is that high NID1 promotes EMT, stemness, invasion and metastasis. A gene whose elevated expression is bad for the patient does not fit a TSG label with `nonsense` and `deletion` switched on.

Searches run: `NID1[Title] AND (cancer OR tumor OR carcinoma OR ovarian OR metastasis)` (16 hits) and `nidogen-1[Title] AND (cancer OR tumor OR carcinoma)` (31 hits). No paper in either set reports NID1 genotype in a tumour cohort, so there is no driver claim to refute and no refutation to find.

Two cautions for a maintainer. First, NID1 is a large, highly expressed gene, which is the exact profile that the background-rate work shows will reach statistical significance as an artefact in mutation-recurrence analyses [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/); if a statistical pipeline put NID1 on this panel, that is the first explanation to rule out. Second, the one mouse loss-of-function study reports that losing nidogen-1 increases metastasis [PMID:41181108](https://pubmed.ncbi.nlm.nih.gov/41181108/), which complicates the direction further without rescuing the TSG call.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | NID1, a new regulator of EMT required for metastasis and chemoresistance of ovarian cancer cells. *Oncotarget* | 2017 | [PMID:28416770](https://pubmed.ncbi.nlm.nih.gov/28416770/) · [doi](https://doi.org/10.18632/oncotarget.16145) |
| 2 | Nidogen-1/NID1 Function and Regulation during Progression and Metastasis of Colorectal Cancer. *Cancers* | 2023 | [PMID:38001576](https://pubmed.ncbi.nlm.nih.gov/38001576/) · [doi](https://doi.org/10.3390/cancers15225316) |
| 3 | NID1 promotes laryngeal cancer stemness via activating WNT pathway. *Biology direct* | 2024 | [PMID:39538332](https://pubmed.ncbi.nlm.nih.gov/39538332/) · [doi](https://doi.org/10.1186/s13062-024-00548-0) |
| 4 | ETV4 interacts with LOXL2 to induce epigenetic activation of NID1 during colorectal cancer progression. *International journal of biological sciences* | 2025 | [PMID:41281746](https://pubmed.ncbi.nlm.nih.gov/41281746/) · [doi](https://doi.org/10.7150/ijbs.116383) |
| 5 | HIF-1α induced NID1 expression promotes pulmonary metastases via the PI3K-AKT pathway in salivary gland adenoid cystic carcinoma. *Oral oncology* | 2022 | [PMID:35689951](https://pubmed.ncbi.nlm.nih.gov/35689951/) · [doi](https://doi.org/10.1016/j.oraloncology.2022.105940) |
| 6 | Loss of nidogen-1 causes lung basement membrane defects and increased metastasis. *Frontiers in immunology* | 2025 | [PMID:41181108](https://pubmed.ncbi.nlm.nih.gov/41181108/) · [doi](https://doi.org/10.3389/fimmu.2025.1598547) |
| 7 | Development of a broadly potent neutralizing antibody targeting Nidogen 1 effectively inhibits cancer growth and metastasis in preclinical tumor models. *Journal of translational internal medicine* | 2025 | [PMID:40115036](https://pubmed.ncbi.nlm.nih.gov/40115036/) · [doi](https://doi.org/10.1515/jtim-2025-0008) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and NID1 is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NID1",
  "hgnc_id": "HGNC:7821",
  "aliases": [
    "NID"
  ],
  "aliases_source": "NCBI Gene GeneID:4811 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "insufficient",
  "summary": "NID1 encodes nidogen-1, a basement-membrane glycoprotein, and its cancer literature is about secreted protein levels rather than genotype: high NID1 drives EMT, invasion and metastasis in ovarian, colorectal, laryngeal and salivary carcinomas. That is the opposite direction from the panel's TSG label, and no study reports recurrent somatic NID1 mutation, amplification or deletion, so none of the seven flags is supported.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [],
      "note": "The adult solid evidence is consistent in direction and consistently non-genomic: high NID1 drives EMT, invasion, stemness and metastasis across ovarian, colorectal, laryngeal and salivary carcinomas, and loss of nidogen-1 causes basement-membrane defects with increased metastasis in mouse lung. That is a pro-tumour secreted-protein role, not a tumour suppressor, and no cohort reports recurrent somatic NID1 mutation, amplification or deletion, so no driver class is recorded and the panel's TSG label is contradicted by the direction of the literature."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NID1 in this group and the haematological literature was not reviewed. Nothing haematological surfaced in the general searches, but that is incidental rather than a search result."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NID1 in this group and the paediatric literature was not reviewed. This row records an unreviewed group rather than a negative finding."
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
      "note": "No recurrent somatic NID1 hotspot has been reported. The gene's cancer literature measures secreted protein abundance, not genotype. The flag is untested."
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
      "note": "No somatic NID1 missense variant has been reported as recurrent or functionally characterised in a tumour. NID1 is a long, highly expressed extracellular matrix gene, which is exactly the profile that accumulates passenger missense variants in proportion to its size. The flag is untested."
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
      "note": "No nonsense, frameshift or splice variant of NID1 has been reported in a tumour series. The flag follows from the panel's TSG label rather than from data, and the published direction of effect is that more NID1 is worse for the patient, not less."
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
      "note": "No publication reports structural disruption of NID1 in tumours. The flag is untested."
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
      "note": "No recurrent focal amplification of NID1 has been reported. This is the flag that would best fit the direction of the published biology, since the recurring finding is that high NID1 drives invasion, and yet no copy-number study supports it. The flag is untested."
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
      "note": "No recurrent homozygous deletion of NID1 has been reported in any tumour type. The flag follows from the TSG label, and the only published loss-of-function model shows increased metastasis without implying somatic selection. The flag is untested."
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
      "note": "No germline NID1 variant has been associated with cancer predisposition in any published study. The panel's four germline columns are set to ANY for all 801 of its genes and carry no per-gene information. The flag is untested."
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
      "id": "PMID:28416770",
      "type": "publication",
      "title": "NID1, a new regulator of EMT required for metastasis and chemoresistance of ovarian cancer cells.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "28416770",
      "doi": "10.18632/oncotarget.16145",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28416770/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38001576",
      "type": "publication",
      "title": "Nidogen-1/NID1 Function and Regulation during Progression and Metastasis of Colorectal Cancer.",
      "journal": "Cancers",
      "year": 2023,
      "pmid": "38001576",
      "doi": "10.3390/cancers15225316",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38001576/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39538332",
      "type": "publication",
      "title": "NID1 promotes laryngeal cancer stemness via activating WNT pathway.",
      "journal": "Biology direct",
      "year": 2024,
      "pmid": "39538332",
      "doi": "10.1186/s13062-024-00548-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39538332/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41281746",
      "type": "publication",
      "title": "ETV4 interacts with LOXL2 to induce epigenetic activation of NID1 during colorectal cancer progression.",
      "journal": "International journal of biological sciences",
      "year": 2025,
      "pmid": "41281746",
      "doi": "10.7150/ijbs.116383",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41281746/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35689951",
      "type": "publication",
      "title": "HIF-1α induced NID1 expression promotes pulmonary metastases via the PI3K-AKT pathway in salivary gland adenoid cystic carcinoma.",
      "journal": "Oral oncology",
      "year": 2022,
      "pmid": "35689951",
      "doi": "10.1016/j.oraloncology.2022.105940",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35689951/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41181108",
      "type": "publication",
      "title": "Loss of nidogen-1 causes lung basement membrane defects and increased metastasis.",
      "journal": "Frontiers in immunology",
      "year": 2025,
      "pmid": "41181108",
      "doi": "10.3389/fimmu.2025.1598547",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41181108/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40115036",
      "type": "publication",
      "title": "Development of a broadly potent neutralizing antibody targeting Nidogen 1 effectively inhibits cancer growth and metastasis in preclinical tumor models.",
      "journal": "Journal of translational internal medicine",
      "year": 2025,
      "pmid": "40115036",
      "doi": "10.1515/jtim-2025-0008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40115036/",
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
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and NID1 is not one of them.",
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
