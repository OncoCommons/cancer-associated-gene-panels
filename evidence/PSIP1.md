# PSIP1 — evidence as a cancer driver

PSIP1 encodes LEDGF/p75, best known outside oncology as the chromatin tether that HIV integrase uses.
In cancer it matters in two ways that need to be kept apart: as the 3' partner of the NUP98 fusion in
t(9;11)(p22;p15) acute myeloid leukaemia, and as a chromatin cofactor that the menin-MLL complex depends
on. A third, newer finding is a recurrent PSIP1::TBL1X fusion in pancreatic neuroendocrine tumours.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent |  | in CancerMine but BELOW the threshold: 2 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 4 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | absent |  | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR | absent |  | not in the membership table |
| CGC tier 2 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked |  | no public per-gene list under a stable URL |
| Familial Cancer | unchecked |  | no public per-gene list under a stable URL |
| OncoKB annotated | absent |  |  |
| MSK-IMPACT | absent |  |  |
| MSK-IMPACT Heme | absent |  |  |
| Peter Mac (pmcc_fcc list) | absent |  | not in the membership table |
| Illumina TSO500 | absent |  | not in the membership table |
| Tempus xT | unchecked |  | no public per-gene list under a stable URL |
| FoundationOne CDx | absent |  |  |
| FoundationOne Heme | listed |  | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — oncogene by fusion, thin but recent

One clean finding and little else. PSIP1::TBL1X has been described as a recurrent gene fusion in
pancreatic neuroendocrine tumours ([PMID:42659417](https://pubmed.ncbi.nlm.nih.gov/42659417/)). The remaining adult solid literature is
resistance-related: PSIP1 promotes gefitinib resistance in lung adenocarcinoma ([PMID:39080187](https://pubmed.ncbi.nlm.nih.gov/39080187/)) and the
LEDGF/p75 axis contributes to cross-resistance in prostate cancer ([PMID:41090793](https://pubmed.ncbi.nlm.nih.gov/41090793/)). Germline enhancer
polymorphisms have been associated with progression-free survival ([PMID:26840454](https://pubmed.ncbi.nlm.nih.gov/26840454/)), which is a
common-variant signal rather than a predisposition allele.

### Haematological — oncogene by fusion, plus a dependency

This is the gene's main claim. The t(9;11)(p22;p15) NUP98-LEDGF fusion was reported in transformed chronic
myeloid leukaemia ([PMID:15982735](https://pubmed.ncbi.nlm.nih.gov/15982735/)), is a poor prognostic marker ([PMID:21168209](https://pubmed.ncbi.nlm.nih.gov/21168209/)), appears as novel
fusion transcripts in myelodysplastic syndrome ([PMID:22103895](https://pubmed.ncbi.nlm.nih.gov/22103895/)), and continues to be reported with
long-term outcome data ([PMID:30848074](https://pubmed.ncbi.nlm.nih.gov/30848074/)) ([PMID:39301554](https://pubmed.ncbi.nlm.nih.gov/39301554/)). Separately, LEDGF/p75 is a chromatin
cofactor that links menin to MLL on cancer-associated target genes ([PMID:18598942](https://pubmed.ncbi.nlm.nih.gov/18598942/)) and is described as
a leukaemia-specific target ([PMID:29301770](https://pubmed.ncbi.nlm.nih.gov/29301770/)); it mediates chemoresistance in mixed-lineage leukaemia
([PMID:33795806](https://pubmed.ncbi.nlm.nih.gov/33795806/)) ([PMID:42929838](https://pubmed.ncbi.nlm.nih.gov/42929838/)) and has a dual role in T-cell acute lymphoblastic leukaemia
([PMID:39485844](https://pubmed.ncbi.nlm.nih.gov/39485844/)).

### Paediatric — oncogene by fusion

The same fusion, in children. t(9;11)(p22;p15) with NUP98-LEDGF is reported in paediatric acute myeloid
leukaemia ([PMID:15725483](https://pubmed.ncbi.nlm.nih.gov/15725483/)), and LEDGF/p75 has been identified as a mediator of PI3K/AKT signalling in an
aggressive tumour context ([PMID:27013196](https://pubmed.ncbi.nlm.nih.gov/27013196/)). The fusion evidence carries the class; the signalling work
does not.

## Events

### disruption — supporting (high)

Groups: haematological, paediatric, adult_solid

**Supporting**

- NUP98-LEDGF fusion and t(9;11) in transformed chronic myeloid leukaemia. ([PMID:15982735](https://pubmed.ncbi.nlm.nih.gov/15982735/))
- t(9;11)(p22;p15) is a poor prognostic marker. ([PMID:21168209](https://pubmed.ncbi.nlm.nih.gov/21168209/))
- Novel NUP98/PSIP1 fusion transcripts in myelodysplastic syndrome. ([PMID:22103895](https://pubmed.ncbi.nlm.nih.gov/22103895/))
- Long-term molecular remission in acute myeloid leukaemia harbouring the fusion. ([PMID:30848074](https://pubmed.ncbi.nlm.nih.gov/30848074/))
- NUP98::LEDGF drives a malignant haematological tumour. ([PMID:39301554](https://pubmed.ncbi.nlm.nih.gov/39301554/))
- t(9;11)(p22;p15) with NUP98-LEDGF in paediatric acute myeloid leukaemia. ([PMID:15725483](https://pubmed.ncbi.nlm.nih.gov/15725483/))
- PSIP1::TBL1X as a recurrent fusion in pancreatic neuroendocrine tumours. ([PMID:42659417](https://pubmed.ncbi.nlm.nih.gov/42659417/))

**Refuting**

- None found. Searched PSIP1 and LEDGF against passenger, artefact and reappraisal; nothing contests the fusions as driving lesions.

### expression — supporting (moderate)

Groups: haematological, adult_solid

**Supporting**

- LEDGF described as a leukaemia-specific target. ([PMID:29301770](https://pubmed.ncbi.nlm.nih.gov/29301770/))
- LEDGF/p75-mediated chemoresistance of mixed-lineage leukaemia. ([PMID:33795806](https://pubmed.ncbi.nlm.nih.gov/33795806/))
- Context-dependent chemoresistance mediated by LEDGF/p75. ([PMID:42929838](https://pubmed.ncbi.nlm.nih.gov/42929838/))
- A dual role for PSIP1/LEDGF in T-cell acute lymphoblastic leukaemia. ([PMID:39485844](https://pubmed.ncbi.nlm.nih.gov/39485844/))
- PSIP1 promotes gefitinib resistance in lung adenocarcinoma. ([PMID:39080187](https://pubmed.ncbi.nlm.nih.gov/39080187/))

**Refuting**

- None found. Searched PSIP1 expression against tumour suppressive; the T-ALL paper reports a dual role, which is recorded in the note rather than as a separate refuting entry.

### germline — untested (none)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- None found. Searched PSIP1, LEDGF and DFS70 against germline, predisposition and family; DFS70 returns anti-nuclear autoantibody literature in lupus and paediatric rheumatology, which is unrelated to cancer risk.

### missense — untested (none)

Groups: haematological

**Supporting**

- none

**Refuting**

- None found. Searched PSIP1 and LEDGF against hotspot, recurrent mutation and missense; nothing located.

## Aliases searched

| Symbol | Returned |
| --- | --- |
| PSIP1 | Primary symbol; returns the fusion reports and the pancreatic neuroendocrine finding. |
| LEDGF | The productive alias and the source of most mechanistic and leukaemia evidence. |
| p75 | Discarded. Collides with the p75 neurotrophin receptor and many unrelated p75 proteins. |
| DFS70 | Off target for cancer. Returns anti-DFS70 autoantibody literature in lupus and paediatric rheumatology; discarded. |
| PAIP / PSIP2 / p52 | Few hits. p52 also collides with the NF-kB subunit; discarded. |
| HIV integrase literature | Excluded. A large share of LEDGF papers concern HIV-1 integration and allosteric integrase inhibitors, not cancer. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | NUP98-LEDGF fusion and t(9;11) in transformed chronic myeloid leukemia. *Leuk Res* | 2005 | [PMID:15982735](https://pubmed.ncbi.nlm.nih.gov/15982735/) · [doi](https://doi.org/10.1016/j.leukres.2005.05.002) |
| 2 | t(9;11)(p22;p15) [NUP98/PSIP1] is a poor prognostic marker associated with de novo acute myeloid leukaemia expressing both mature and immature surface antigens. *Leuk Res* | 2011 | [PMID:21168209](https://pubmed.ncbi.nlm.nih.gov/21168209/) · [doi](https://doi.org/10.1016/j.leukres.2010.11.022) |
| 3 | Expression of the novel NUP98/PSIP1 fusion transcripts in myelodysplastic syndrome with t(9;11)(p22;p15). *Eur J Haematol* | 2012 | [PMID:22103895](https://pubmed.ncbi.nlm.nih.gov/22103895/) · [doi](https://doi.org/10.1111/j.1600-0609.2011.01736.x) |
| 4 | Long-term molecular remission in a patient with acute myeloid leukemia harboring a new NUP98-LEDGF rearrangement. *Cancer Med* | 2019 | [PMID:30848074](https://pubmed.ncbi.nlm.nih.gov/30848074/) · [doi](https://doi.org/10.1002/cam4.2051) |
| 5 | Case report: NUP98::LEDGF fusion gene drives malignant hematological tumor with mixed immunological phenotype. *Front Oncol* | 2024 | [PMID:39301554](https://pubmed.ncbi.nlm.nih.gov/39301554/) · [doi](https://doi.org/10.3389/fonc.2024.1396655) |
| 6 | t(9;11)(p22;p15) with NUP98-LEDGF fusion gene in pediatric acute myeloid leukemia. *Leuk Res* | 2005 | [PMID:15725483](https://pubmed.ncbi.nlm.nih.gov/15725483/) · [doi](https://doi.org/10.1016/j.leukres.2004.09.002) |
| 7 | PSIP1::TBL1X: a recurrent gene fusion in pancreatic neuroendocrine tumors. *Endocr Relat Cancer* | 2026 | [PMID:42659417](https://pubmed.ncbi.nlm.nih.gov/42659417/) · [doi](https://doi.org/10.1530/ERC-26-0177) |
| 8 | LEDGF: a leukemia-specific target. *Blood* | 2018 | [PMID:29301770](https://pubmed.ncbi.nlm.nih.gov/29301770/) · [doi](https://doi.org/10.1182/blood-2017-11-815449) |
| 9 | LEDGF/p75-mediated chemoresistance of mixed-lineage leukemia involves cell survival pathways and super enhancer activators. *Cancer Gene Ther* | 2022 | [PMID:33795806](https://pubmed.ncbi.nlm.nih.gov/33795806/) · [doi](https://doi.org/10.1038/s41417-021-00319-3) |
| 10 | LEDGF/p75 Mediates Chemoresistance in Leukemia in a Context Dependent Manner. *Cells* | 2026 | [PMID:42929838](https://pubmed.ncbi.nlm.nih.gov/42929838/) · [doi](https://doi.org/10.3390/cells15201866) |
| 11 | A dual role for PSIP1/LEDGF in T cell acute lymphoblastic leukemia. *Sci Adv* | 2024 | [PMID:39485844](https://pubmed.ncbi.nlm.nih.gov/39485844/) · [doi](https://doi.org/10.1126/sciadv.ado6765) |
| 12 | PSIP1 promotes gefitinib resistance in lung adenocarcinoma by inducing the expression of WASF3 and its downstream ITGB3/AKT signaling. *Clin Transl Oncol* | 2025 | [PMID:39080187](https://pubmed.ncbi.nlm.nih.gov/39080187/) · [doi](https://doi.org/10.1007/s12094-024-03621-2) |
| 13 | Menin critically links MLL proteins with LEDGF on cancer-associated target genes. *Cancer Cell* | 2008 | [PMID:18598942](https://pubmed.ncbi.nlm.nih.gov/18598942/) · [doi](https://doi.org/10.1016/j.ccr.2008.05.003) |
| 14 | The GR-LEDGF/p75-HSP27 Axis Contributes to Cross-Resistance Between Enzalutamide and Docetaxel in Prostate Cancer. *Cells* | 2025 | [PMID:41090793](https://pubmed.ncbi.nlm.nih.gov/41090793/) · [doi](https://doi.org/10.3390/cells14191566) |
| 15 | Germline polymorphisms in an enhancer of PSIP1 are associated with progression-free survival in epithelial ovarian cancer. *Oncotarget* | 2016 | [PMID:26840454](https://pubmed.ncbi.nlm.nih.gov/26840454/) · [doi](https://doi.org/10.18632/oncotarget.7047) |
| 16 | JPO2/CDCA7L and LEDGF/p75 Are Novel Mediators of PI3K/AKT Signaling and Aggressive Phenotypes in Medulloblastoma. *Cancer Res* | 2016 | [PMID:27013196](https://pubmed.ncbi.nlm.nih.gov/27013196/) · [doi](https://doi.org/10.1158/0008-5472.CAN-15-2194) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PSIP1",
  "hgnc_id": "HGNC:9527",
  "aliases": [
    "DFS70",
    "LEDGF",
    "PAIP",
    "PSIP2",
    "p52",
    "p75"
  ],
  "aliases_source": "NCBI Gene GeneID:11168, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "PSIP1 is an established cancer gene whose reportable lesion is structural. NUP98::PSIP1 from t(9;11)(p22;p15) recurs in adult and paediatric acute myeloid leukaemia and myelodysplastic syndrome and is a poor prognostic marker, and a PSIP1::TBL1X fusion has recently been described as recurrent in pancreatic neuroendocrine tumours. LEDGF/p75 also acts as a chromatin cofactor for menin-MLL and mediates chemoresistance, which makes it a leukaemia target rather than a point-mutated driver.",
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
        "pancreatic neuroendocrine tumour"
      ],
      "note": "Carried by a single recent report of a recurrent PSIP1::TBL1X fusion. The rest of the adult solid literature concerns targeted therapy resistance rather than a driver event."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "myelodysplastic syndrome",
        "T-cell acute lymphoblastic leukaemia"
      ],
      "note": "NUP98::PSIP1 from t(9;11)(p22;p15) is replicated across several reports and carries prognostic weight. LEDGF/p75 is additionally a menin-MLL cofactor and a chemoresistance mediator."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "paediatric acute myeloid leukaemia"
      ],
      "note": "The same NUP98-LEDGF fusion is reported in childhood acute myeloid leukaemia. The series are small, which holds the confidence at moderate."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "haematological",
        "paediatric",
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:15982735",
        "PMID:21168209",
        "PMID:22103895",
        "PMID:30848074",
        "PMID:39301554",
        "PMID:15725483",
        "PMID:42659417"
      ],
      "refuting": [],
      "note": "Fusion is the only reportable PSIP1 event and it is well replicated, as NUP98::PSIP1 in myeloid disease across adults and children and as PSIP1::TBL1X in pancreatic neuroendocrine tumours. Only a structural call detects it."
    },
    {
      "event": "expression",
      "groups": [
        "haematological",
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:29301770",
        "PMID:33795806",
        "PMID:42929838",
        "PMID:39485844",
        "PMID:39080187"
      ],
      "refuting": [],
      "note": "LEDGF/p75 abundance drives chemoresistance and menin-MLL dependency in leukaemia and targeted therapy resistance in lung adenocarcinoma. This is a dependency and resistance signal rather than a genomic driver event."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "none",
      "supporting": [],
      "refuting": [],
      "note": "No Mendelian cancer predisposition was located. The only germline signal is a common enhancer polymorphism associated with progression-free survival, which is an outcome modifier rather than a predisposition allele."
    },
    {
      "event": "missense",
      "groups": [
        "haematological"
      ],
      "direction": "untested",
      "confidence": "none",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reports recurrent PSIP1 point mutation in any entity. The gene's cancer role runs through rearrangement and abundance, not sequence change."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 2 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 4 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "detail": "",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "",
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
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:15982735",
      "type": "publication",
      "title": "NUP98-LEDGF fusion and t(9;11) in transformed chronic myeloid leukemia.",
      "journal": "Leuk Res",
      "year": 2005,
      "pmid": "15982735",
      "doi": "10.1016/j.leukres.2005.05.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15982735/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:21168209",
      "type": "publication",
      "title": "t(9;11)(p22;p15) [NUP98/PSIP1] is a poor prognostic marker associated with de novo acute myeloid leukaemia expressing both mature and immature surface antigens.",
      "journal": "Leuk Res",
      "year": 2011,
      "pmid": "21168209",
      "doi": "10.1016/j.leukres.2010.11.022",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21168209/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:22103895",
      "type": "publication",
      "title": "Expression of the novel NUP98/PSIP1 fusion transcripts in myelodysplastic syndrome with t(9;11)(p22;p15).",
      "journal": "Eur J Haematol",
      "year": 2012,
      "pmid": "22103895",
      "doi": "10.1111/j.1600-0609.2011.01736.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22103895/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:30848074",
      "type": "publication",
      "title": "Long-term molecular remission in a patient with acute myeloid leukemia harboring a new NUP98-LEDGF rearrangement.",
      "journal": "Cancer Med",
      "year": 2019,
      "pmid": "30848074",
      "doi": "10.1002/cam4.2051",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30848074/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39301554",
      "type": "publication",
      "title": "Case report: NUP98::LEDGF fusion gene drives malignant hematological tumor with mixed immunological phenotype.",
      "journal": "Front Oncol",
      "year": 2024,
      "pmid": "39301554",
      "doi": "10.3389/fonc.2024.1396655",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39301554/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:15725483",
      "type": "publication",
      "title": "t(9;11)(p22;p15) with NUP98-LEDGF fusion gene in pediatric acute myeloid leukemia.",
      "journal": "Leuk Res",
      "year": 2005,
      "pmid": "15725483",
      "doi": "10.1016/j.leukres.2004.09.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15725483/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:42659417",
      "type": "publication",
      "title": "PSIP1::TBL1X: a recurrent gene fusion in pancreatic neuroendocrine tumors.",
      "journal": "Endocr Relat Cancer",
      "year": 2026,
      "pmid": "42659417",
      "doi": "10.1530/ERC-26-0177",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42659417/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:29301770",
      "type": "publication",
      "title": "LEDGF: a leukemia-specific target.",
      "journal": "Blood",
      "year": 2018,
      "pmid": "29301770",
      "doi": "10.1182/blood-2017-11-815449",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29301770/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:33795806",
      "type": "publication",
      "title": "LEDGF/p75-mediated chemoresistance of mixed-lineage leukemia involves cell survival pathways and super enhancer activators.",
      "journal": "Cancer Gene Ther",
      "year": 2022,
      "pmid": "33795806",
      "doi": "10.1038/s41417-021-00319-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33795806/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:42929838",
      "type": "publication",
      "title": "LEDGF/p75 Mediates Chemoresistance in Leukemia in a Context Dependent Manner.",
      "journal": "Cells",
      "year": 2026,
      "pmid": "42929838",
      "doi": "10.3390/cells15201866",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42929838/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39485844",
      "type": "publication",
      "title": "A dual role for PSIP1/LEDGF in T cell acute lymphoblastic leukemia.",
      "journal": "Sci Adv",
      "year": 2024,
      "pmid": "39485844",
      "doi": "10.1126/sciadv.ado6765",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39485844/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39080187",
      "type": "publication",
      "title": "PSIP1 promotes gefitinib resistance in lung adenocarcinoma by inducing the expression of WASF3 and its downstream ITGB3/AKT signaling.",
      "journal": "Clin Transl Oncol",
      "year": 2025,
      "pmid": "39080187",
      "doi": "10.1007/s12094-024-03621-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39080187/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:18598942",
      "type": "publication",
      "title": "Menin critically links MLL proteins with LEDGF on cancer-associated target genes.",
      "journal": "Cancer Cell",
      "year": 2008,
      "pmid": "18598942",
      "doi": "10.1016/j.ccr.2008.05.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18598942/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:41090793",
      "type": "publication",
      "title": "The GR-LEDGF/p75-HSP27 Axis Contributes to Cross-Resistance Between Enzalutamide and Docetaxel in Prostate Cancer.",
      "journal": "Cells",
      "year": 2025,
      "pmid": "41090793",
      "doi": "10.3390/cells14191566",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41090793/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:26840454",
      "type": "publication",
      "title": "Germline polymorphisms in an enhancer of PSIP1 are associated with progression-free survival in epithelial ovarian cancer.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "26840454",
      "doi": "10.18632/oncotarget.7047",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26840454/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:27013196",
      "type": "publication",
      "title": "JPO2/CDCA7L and LEDGF/p75 Are Novel Mediators of PI3K/AKT Signaling and Aggressive Phenotypes in Medulloblastoma.",
      "journal": "Cancer Res",
      "year": 2016,
      "pmid": "27013196",
      "doi": "10.1158/0008-5472.CAN-15-2194",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27013196/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
