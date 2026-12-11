# ARHGAP26 — evidence as a cancer driver

ARHGAP26 encodes GRAF (GTPase regulator associated with focal adhesion kinase), a RhoA GAP at 5q31. It is a genuine cancer gene, and almost everything commonly reported about it is pointed at the wrong events. In adult solid tumours the evidence is a **fusion**: CLDN18–ARHGAP26, recurrent in diffuse and signet-ring gastric cancer, which activates RHOA and YAP–TEAD signalling and transforms gastric organoids — a gain of function, not the `tsg` call it usually carries. The tumour-suppressor evidence for this gene is real but **haematological**: biallelic GRAF inactivation in MDS/AML with del(5q), MLL–GRAF fusions in infant leukaemias, and promoter methylation in 38% of AML/MDS marrows. The best-supported class for this gene is therefore the haematological one.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Aliases searched

| Alias | Searched | Result |
| --- | --- | --- |
| ARHGAP26 (HGNC) | yes | the CLDN18–ARHGAP26 gastric fusion literature |
| GRAF | yes | the entire myeloid literature — MLL fusion, del(5q) biallelic inactivation, promoter methylation. **This is the alias that matters**: searching the HGNC symbol alone misses it. |
| GRAF1 | yes | mostly endocytosis and membrane-trafficking cell biology; nothing additional in cancer |
| OPHN1L, OPHN1L1 | yes | nothing relevant; these reflect homology to oligophrenin-1 |

Alias list from NCBI Gene GeneID:23092, read 2026-12-08. **Traps checked**: "GRAF" is also a common surname and an unrelated acronym, so every hit was confirmed to be about the 5q31 RhoGAP before use. ARHGAP35 (GRLF1/p190RhoGAP, 19q13) is a different gene and its endometrial mutation literature is not evidence about ARHGAP26.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 4 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 2 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO/TSG | Gene Type: ONCOGENE_AND_TSG |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO (fusion) and treatment, moderate confidence; the panel's TSG call does not match

Three independent studies carry this group. DNA paired-end-tag whole-genome sequencing of gastric cancers identified recurrent CLDN18–ARHGAP26 fusions in 3 of 100 cases, and showed that epithelial lines expressing the fusion lose epithelial phenotype, lose barrier properties and gain invasion, with RHOA inhibited by the fusion protein ([PMID:26146084](https://pubmed.ncbi.nlm.nih.gov/26146084/)). Whole-genome sequencing of signet-ring cell carcinoma found the fusion in 25% of cases and validated prevalence in a further 797 patients ([PMID:29961079](https://pubmed.ncbi.nlm.nih.gov/29961079/)). A transgenic mouse model then showed that inducing CLDN18–ARHGAP26 in gastric organoids produces signet-ring cells and cooperatively transforms gastric cells with *Trp53* loss, through RHOA activation and FAK and YAP–TEAD signalling ([PMID:38621923](https://pubmed.ncbi.nlm.nih.gov/38621923/)).

That is an oncogenic, gain-of-function mechanism driven by a fusion protein. A `tsg` call in adult solid tumours runs against the mechanistic consensus. The practical consequence is in the events: hotspot, missense and nonsense reporting is aimed at events nobody has shown to matter in gastric cancer, while disruption — the one event that would catch the fusion — is the one doing the real work.

The `treatment` class here is of the **resistance determinant** kind. In the signet-ring cohort, patients with CLDN18–ARHGAP26/6 fusions had worse survival and derived no benefit from oxaliplatin/fluoropyrimidine-based chemotherapy, consistent with chemoresistance acquired in cell lines engineered to express the fusion ([PMID:29961079](https://pubmed.ncbi.nlm.nih.gov/29961079/)). It is one cohort plus supporting cell-line work, not a replicated biomarker, and a maintainer should treat it as a reason to keep the gene rather than as something to report clinically.

### Haematological — TSG, moderate confidence; no panel here lists it

This is the group where the loss-of-function story lives, and it is the group with no panel entry. The founding study isolated human GRAF, found it fused to MLL in a t(5;11)(q31;q23) in an infant with juvenile myelomonocytic leukaemia, and then sequenced the retained allele in thirteen cases where one GRAF allele was deleted: one patient had point mutations in the GAP domain and two had 52 bp or 74 bp insertions producing frameshift and premature stop ([PMID:10908648](https://pubmed.ncbi.nlm.nih.gov/10908648/)). A second MLL/GRAF case, an infant AML M5b with a cryptic ins(5;11), confirmed the fusion is recurrent ([PMID:15382263](https://pubmed.ncbi.nlm.nih.gov/15382263/)). Epigenetic silencing adds a third route: GRAF promoter methylation was present in 11 of 29 (38%) AML or MDS marrows and absent from normal tissue, with expression restorable by demethylating agents ([PMID:16404424](https://pubmed.ncbi.nlm.nih.gov/16404424/)).

Taken together — one allele lost with 5q, the other inactivated by mutation, fusion, or methylation — this is a conventional two-hit tumour-suppressor case in myeloid disease. It is the clearest TSG evidence ARHGAP26 has, and it is not currently reflected anywhere in this repository's panels.

### Paediatric — TSG, low confidence

The paediatric evidence is the infant end of the same haematological literature: the index MLL/GRAF case was an infant with juvenile myelomonocytic leukaemia ([PMID:10908648](https://pubmed.ncbi.nlm.nih.gov/10908648/)), and the second was an infant acute monocytic leukaemia ([PMID:15382263](https://pubmed.ncbi.nlm.nih.gov/15382263/)). That supports a role for ARHGAP26 in childhood myeloid disease, and it is why this row is `tsg` rather than `none`. But it is two case reports, and it does not support hotspot or missense reporting — no paediatric cohort nominating recurrent ARHGAP26 point mutation was found in any tumour type. Deletion is the event the del(5q) mechanism would most want reported.

## Events

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found as a dedicated study. Searched ARHGAP26 and GRAF against `hotspot`, `passenger`, `reappraisal` and `revisited`; nothing. The caution of Lawrence 2013 about single-cohort recurrence claims is not engaged here, because no cohort has made a recurrence claim for ARHGAP26 point mutation at all ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found in a solid tumour setting.

**Refuting**

- None found.

### truncating — supporting (low)

Groups: adult_solid, paediatric

**Supporting**

- Frameshifting 52 bp and 74 bp insertions producing premature stop codons on the retained GRAF allele in del(5q) MDS/AML, plus a GAP-domain point mutation in a third patient. ([PMID:10908648](https://pubmed.ncbi.nlm.nih.gov/10908648/))

**Refuting**

- None found.

### disruption — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Recurrent CLDN18–ARHGAP26 fusion in 3 of 100 gastric cancers, with loss of epithelial integrity and gain of invasion in fusion-expressing lines. ([PMID:26146084](https://pubmed.ncbi.nlm.nih.gov/26146084/))
- Fusion present in 25% of signet-ring cell carcinomas, validated across 797 further patients. ([PMID:29961079](https://pubmed.ncbi.nlm.nih.gov/29961079/))
- Transgenic induction of the fusion produces signet-ring cells and transforms gastric organoids with *Trp53* loss, via RHOA and YAP–TEAD. ([PMID:38621923](https://pubmed.ncbi.nlm.nih.gov/38621923/))
- MLL/GRAF fusion in infant juvenile myelomonocytic leukaemia. ([PMID:10908648](https://pubmed.ncbi.nlm.nih.gov/10908648/))
- Second MLL/GRAF case in infant AML M5b with a cryptic ins(5;11). ([PMID:15382263](https://pubmed.ncbi.nlm.nih.gov/15382263/))

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

### deletion — supporting (low)

Groups: adult_solid

**Supporting**

- One GRAF allele deleted with 5q in MDS/AML, the other inactivated by mutation in a subset. ([PMID:10908648](https://pubmed.ncbi.nlm.nih.gov/10908648/))

**Refuting**

- None found, but note that GRAF maps *outside* the commonly deleted 5q31 region defined at the time, which the authors themselves flag as a caveat ([PMID:10908648](https://pubmed.ncbi.nlm.nih.gov/10908648/)).

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. Searched `ARHGAP26 AND (germline OR predisposition OR inherited)`; the ten hits are autoimmune encephalitis antibody targets (anti-Ca/ARHGAP26), a Korean lupus GWAS, a microRNA-binding-site polymorphism study and retinal transcriptomics. No cancer predisposition evidence exists for this gene that this search could find.

## Sources

Resolved through PubMed on 2026-12-08.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Recurrent Fusion Genes in Gastric Cancer: CLDN18-ARHGAP26 Induces Loss of Epithelial Integrity. *Cell Rep* | 2015 | [PMID:26146084](https://pubmed.ncbi.nlm.nih.gov/26146084/) · [doi](https://doi.org/10.1016/j.celrep.2015.06.020) |
| 2 | Prognostic significance of frequent CLDN18-ARHGAP26/6 fusion in gastric signet-ring cell cancer. *Nat Commun* | 2018 | [PMID:29961079](https://pubmed.ncbi.nlm.nih.gov/29961079/) · [doi](https://doi.org/10.1038/s41467-018-04907-0) |
| 3 | Recurrent RhoGAP gene fusion CLDN18-ARHGAP26 promotes RHOA activation and focal adhesion kinase and YAP-TEAD signalling in diffuse gastric cancer. *Gut* | 2024 | [PMID:38621923](https://pubmed.ncbi.nlm.nih.gov/38621923/) · [doi](https://doi.org/10.1136/gutjnl-2023-329686) |
| 4 | The human GRAF gene is fused to MLL in a unique t(5;11)(q31;q23) and both alleles are disrupted in three cases of myelodysplastic syndrome/acute myeloid leukemia with a deletion 5q. *PNAS* | 2000 | [PMID:10908648](https://pubmed.ncbi.nlm.nih.gov/10908648/) · [doi](https://doi.org/10.1073/pnas.150079597) |
| 5 | MLL/GRAF fusion in an infant acute monocytic leukemia (AML M5b) with a cytogenetically cryptic ins(5;11)(q31;q23q23). *Genes Chromosomes Cancer* | 2004 | [PMID:15382263](https://pubmed.ncbi.nlm.nih.gov/15382263/) · [doi](https://doi.org/10.1002/gcc.20097) |
| 6 | Characterisation of the GRAF gene promoter and its methylation in patients with acute myeloid leukaemia and myelodysplastic syndrome. *Br J Cancer* | 2006 | [PMID:16404424](https://pubmed.ncbi.nlm.nih.gov/16404424/) · [doi](https://doi.org/10.1038/sj.bjc.6602939) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ARHGAP26",
  "hgnc_id": "HGNC:17073",
  "aliases": [
    "GRAF",
    "GRAF1",
    "OPHN1L",
    "OPHN1L1"
  ],
  "aliases_source": "NCBI Gene GeneID:23092, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ARHGAP26 is a real cancer gene, but almost none of its evidence is the point-mutation tumour suppression the panels flag: in adult solid tumours it acts through the recurrent CLDN18-ARHGAP26 fusion of diffuse and signet-ring gastric cancer, and its loss-of-function literature is haematological, in MDS/AML with del(5q) and in infant MLL-GRAF leukaemias. No panel in this repository lists it in the haematological group where the tumour-suppressor evidence actually sits.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "diffuse gastric carcinoma",
        "gastric signet-ring cell carcinoma"
      ],
      "note": "Three independent studies establish the recurrent CLDN18-ARHGAP26 fusion in diffuse and signet-ring gastric cancer, where the fusion protein activates RHOA and YAP-TEAD signalling and transforms gastric organoids, which is a gain-of-function mechanism and contradicts a tumour-suppressor call; the treatment class is a resistance determinant, since fusion-positive patients derived no benefit from oxaliplatin/fluoropyrimidine chemotherapy in a single large cohort with supporting cell-line data, and that part needs replication."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "myelodysplastic syndrome",
        "acute myeloid leukaemia",
        "juvenile myelomonocytic leukaemia"
      ],
      "note": "GRAF at 5q31 is biallelically inactivated in MDS/AML with del(5q) by point mutation or frameshifting insertion on the retained allele, is fused to MLL in infant leukaemias, and its promoter is methylated in 38% of AML/MDS marrows, which is a coherent tumour-suppressor case; no panel in this repository lists ARHGAP26 in the haematological group, so this evidence is currently unused."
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
        "juvenile myelomonocytic leukaemia",
        "infant acute monocytic leukaemia"
      ],
      "note": "The only paediatric evidence found is two infant leukaemia case reports carrying MLL/GRAF fusions, which supports a role in childhood myeloid disease but not solid-tumour hotspot and missense reporting; no paediatric solid tumour study nominating ARHGAP26 was found."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study found here nominates a recurrent ARHGAP26 codon in any tumour type. The point mutations that are documented are scattered inactivating changes on the retained allele in del(5q) myeloid disease."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study found here tests an isolated ARHGAP26 missense variant as a driver. The documented point mutations are in the GAP domain on the retained allele in del(5q) myeloid disease, which is a loss-of-function context rather than an adult solid tumour one."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:10908648"
      ],
      "refuting": [],
      "note": "Frameshifting insertions generating premature stop codons were found on the second GRAF allele in two of thirteen del(5q) MDS/AML patients, alongside a GAP-domain point mutation in a third. That is genuine loss-of-function evidence, but it is haematological and from one small series, and no adult solid or paediatric solid tumour study reproduces it."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:26146084",
        "PMID:29961079",
        "PMID:38621923",
        "PMID:10908648",
        "PMID:15382263"
      ],
      "refuting": [],
      "note": "Structural rearrangement is by far the best-evidenced ARHGAP26 event: CLDN18-ARHGAP26 recurs in 3% of unselected gastric cancers and 25% of signet-ring cell cases, and MLL/GRAF fusions occur in infant leukaemias. The mechanism is gain of function through the fusion protein rather than disruption of a tumour suppressor, so the flag fires for the right variants but the class attached to it is wrong."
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
      "note": "No study found here tests focal ARHGAP26 amplification."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:10908648"
      ],
      "refuting": [],
      "note": "One ARHGAP26 allele is lost in del(5q) myeloid disease and the second is inactivated by mutation in a minority of cases, which is the classic two-hit pattern. The evidence is haematological, so it does not support reporting this event in the adult solid tumour group."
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
      "note": "Searching ARHGAP26 with germline, predisposition and inherited returns autoimmune encephalitis antibody targets, a lupus GWAS and retinal transcriptomics, none of them cancer predisposition. No ARHGAP26 cancer predisposition syndrome or risk cohort was found."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 4 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 2 supporting entries",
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
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Gene Type: ONCOGENE_AND_TSG",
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
      "id": "PMID:26146084",
      "type": "publication",
      "title": "Recurrent Fusion Genes in Gastric Cancer: CLDN18-ARHGAP26 Induces Loss of Epithelial Integrity.",
      "journal": "Cell reports",
      "year": 2015,
      "pmid": "26146084",
      "doi": "10.1016/j.celrep.2015.06.020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26146084/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29961079",
      "type": "publication",
      "title": "Prognostic significance of frequent CLDN18-ARHGAP26/6 fusion in gastric signet-ring cell cancer.",
      "journal": "Nature communications",
      "year": 2018,
      "pmid": "29961079",
      "doi": "10.1038/s41467-018-04907-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29961079/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38621923",
      "type": "publication",
      "title": "Recurrent RhoGAP gene fusion CLDN18-ARHGAP26 promotes RHOA activation and focal adhesion kinase and YAP-TEAD signalling in diffuse gastric cancer.",
      "journal": "Gut",
      "year": 2024,
      "pmid": "38621923",
      "doi": "10.1136/gutjnl-2023-329686",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38621923/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:10908648",
      "type": "publication",
      "title": "The human GRAF gene is fused to MLL in a unique t(5;11)(q31;q23) and both alleles are disrupted in three cases of myelodysplastic syndrome/acute myeloid leukemia with a deletion 5q.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2000,
      "pmid": "10908648",
      "doi": "10.1073/pnas.150079597",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10908648/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15382263",
      "type": "publication",
      "title": "MLL/GRAF fusion in an infant acute monocytic leukemia (AML M5b) with a cytogenetically cryptic ins(5;11)(q31;q23q23).",
      "journal": "Genes, chromosomes & cancer",
      "year": 2004,
      "pmid": "15382263",
      "doi": "10.1002/gcc.20097",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15382263/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16404424",
      "type": "publication",
      "title": "Characterisation of the GRAF gene promoter and its methylation in patients with acute myeloid leukaemia and myelodysplastic syndrome.",
      "journal": "British journal of cancer",
      "year": 2006,
      "pmid": "16404424",
      "doi": "10.1038/sj.bjc.6602939",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16404424/",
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
    }
  ]
}
```
