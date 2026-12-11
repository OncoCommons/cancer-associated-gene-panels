# ARHGEF12 — evidence as a cancer driver

ARHGEF12 encodes LARG, leukaemia-associated Rho guanine nucleotide exchange factor, at 11q23. The name is the clue to what its literature contains: the gene was found because its 3' end was fused in-frame to MLL in a patient with acute myeloid leukaemia, and the bulk of what has been published since is RhoGEF signalling biology — Gα12/13 coupling, Plexin-B, cytoskeletal control — rather than mutation cohorts. The received call is tumour suppressor. There is one group's evidence for that at 11q23 in breast and colorectal cancer, and it is decent functional work, but it has not been independently replicated. Against it stands a direct contradiction in the paediatric setting: in neuroblastoma ARHGEF12 is *more* highly expressed in the less differentiated tumours, and knocking it down promotes differentiation, degrades MYCN and shrinks xenografts. That is a pro-tumorigenic role, not a suppressor one, and it sits in the paediatric group.

**Verdict:** `emerging` · **Reviewed:** 2026-12-08

## Aliases searched

| Alias | Searched | Result |
| --- | --- | --- |
| ARHGEF12 (HGNC) | yes | the 11q23 tumour-suppressor paper, the KMT2A fusion case, the neuroblastoma work |
| LARG | yes | the founding MLL-fusion literature and most of the RhoGEF signalling work. Searching the HGNC symbol alone misses the discovery paper. |
| PRO2792 | yes | nothing; a sequencing-project placeholder symbol with no cancer literature |

Alias list from NCBI Gene GeneID:23365, read 2026-12-08. **Trap checked**: "LARG" also appears in unrelated contexts and ARHGEF11 (PDZ-RhoGEF) is the close paralogue that shares most of LARG's signalling papers — each hit was confirmed to be about ARHGEF12 before use.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 3 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 2 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | listed | — | listed, no role assigned |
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

### Adult solid tumours — TSG, low confidence

One study carries this group. Ong and colleagues mapped a 6-Mb region of 11q23 by loss of heterozygosity analysis and custom array CGH, and found LARG underexpressed in all 11 breast cancer cell lines, 12 of 38 (32%) primary breast cancers, 5 of 10 colorectal cell lines and 20 of 37 (54%) primary colorectal cancers, with underexpression significantly associated with genomic loss (P = 0.00334). Promoter hypermethylation was explicitly looked for and *not* found, and demethylating treatment did not reactivate the gene. Enforced LARG expression reduced proliferation, colony formation and migration ([PMID:19734946](https://pubmed.ncbi.nlm.nih.gov/19734946/)).

That is a coherent case and the functional half of it is good. But it is a single group, it is expression and copy number rather than recurrent coding mutation, and nothing found here replicates it. Reporting built on hotspot, missense and nonsense is correspondingly mismatched for a gene with no published point-mutation cohort, while deletion — the event the evidence actually describes — is the one that fits. A germline class has no support; a title-restricted search for ARHGEF12 with germline, predisposition or hereditary returned nothing.

### Haematological — ONCO (fusion partner), low confidence; no panel here lists it

ARHGEF12 was identified at 11q23 telomeric to MLL, and in a patient with primary AML the 5' end of MLL at exon 6 was found fused in-frame to almost the entire ORF of the new gene, which the authors named LARG ([PMID:10681437](https://pubmed.ncbi.nlm.nih.gov/10681437/)). A KMT2A–ARHGEF12 fusion has since been reported in a high-grade B-cell lymphoma ([PMID:32805689](https://pubmed.ncbi.nlm.nih.gov/32805689/)). Both are rearrangements in which ARHGEF12 is a partner contributing its C-terminus to a chimeric oncoprotein — a gain-of-function mechanism. No haematological panel in this repository lists the gene, so this is evidence the repository currently does not use; it is also the reason the class recorded for this group is `onco` rather than `tsg`.

### Paediatric — ONCO, low confidence; this contradicts the panel

A tumour-suppressor call in this group runs against the one paediatric cancer study found here, which reports the opposite direction. ARHGEF12 expression is higher in neuroblastoma than in the better-differentiated ganglioneuroblastoma; knockdown promotes differentiation, decreases stemness gene expression and increases differentiation gene expression; knockdown reduces xenograft tumour growth; and knockdown promotes MYCN ubiquitination and degradation. The authors also treat tumours with the ARHGEF12 inhibitor Y16 in vivo ([PMID:36520365](https://pubmed.ncbi.nlm.nih.gov/36520365/)). Everything there is pro-tumorigenic ARHGEF12 — a candidate target, not a suppressor.

This is one preclinical study and it should not on its own flip a panel. But a `likelihoodType=TSG` call that causes a paediatric report to flag an ARHGEF12 truncating variant as a likely driver event is, on the only paediatric evidence that exists, pointing the wrong way. This is the single most actionable discrepancy in this batch of five genes and is why the overall verdict is `emerging` rather than `likely`.

## Events

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found as a dedicated study. Searched ARHGEF12 and LARG with `passenger`, `false positive`, `reappraisal`, `revisited` and `controversy`; no hits. No cohort has made a recurrence claim for this gene, so the Lawrence 2013 artefact test does not apply ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found. The 11q23 tumour-suppressor case rests on LOH, array CGH and expression rather than on truncating mutation ([PMID:19734946](https://pubmed.ncbi.nlm.nih.gov/19734946/)).

**Refuting**

- None found.

### disruption — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- MLL exon 6 fused in-frame to almost the entire LARG ORF in acute myeloid leukaemia — the discovery event for this gene. ([PMID:10681437](https://pubmed.ncbi.nlm.nih.gov/10681437/))
- KMT2A–ARHGEF12 fusion in a high-grade B-cell lymphoma. ([PMID:32805689](https://pubmed.ncbi.nlm.nih.gov/32805689/))

**Refuting**

- None found.

### deletion — supporting (low)

Groups: adult_solid, paediatric

**Supporting**

- LARG underexpression significantly associated with genomic loss across a 6-Mb 11q23 region in breast and colorectal carcinoma. ([PMID:19734946](https://pubmed.ncbi.nlm.nih.gov/19734946/))

**Refuting**

- None found, though the neuroblastoma data point the other way on dosage: higher ARHGEF12 marks the less differentiated, more aggressive tumours ([PMID:36520365](https://pubmed.ncbi.nlm.nih.gov/36520365/)).

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. A title-restricted search pairing ARHGEF12 with germline, predisposition or hereditary returned zero results.

## Sources

Resolved through PubMed on 2026-12-08.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Identification of a gene at 11q23 encoding a guanine nucleotide exchange factor: evidence for its fusion with MLL in acute myeloid leukemia. *PNAS* | 2000 | [PMID:10681437](https://pubmed.ncbi.nlm.nih.gov/10681437/) · [doi](https://doi.org/10.1073/pnas.040569197) |
| 2 | LARG at chromosome 11q23 has functional characteristics of a tumor suppressor in human breast and colorectal cancer. *Oncogene* | 2009 | [PMID:19734946](https://pubmed.ncbi.nlm.nih.gov/19734946/) · [doi](https://doi.org/10.1038/onc.2009.266) |
| 3 | A Novel KMT2A-ARHGEF12 Fusion Gene Identified in a High-Grade B-cell Lymphoma. *Cancer Genet* | 2020 | [PMID:32805689](https://pubmed.ncbi.nlm.nih.gov/32805689/) · [doi](https://doi.org/10.1016/j.cancergen.2020.08.003) |
| 4 | Targeting ARHGEF12 promotes neuroblastoma differentiation, MYCN degradation, and reduces tumorigenicity. *Cell Oncol (Dordr)* | 2023 | [PMID:36520365](https://pubmed.ncbi.nlm.nih.gov/36520365/) · [doi](https://doi.org/10.1007/s13402-022-00739-9) |
| 5 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ARHGEF12",
  "hgnc_id": "HGNC:14193",
  "aliases": [
    "LARG",
    "PRO2792"
  ],
  "aliases_source": "NCBI Gene GeneID:23365, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ARHGEF12 (LARG) was discovered as an MLL fusion partner in AML and its cancer literature is still mostly fusions and RhoGEF signalling rather than point mutation. One group has shown tumour-suppressor behaviour at 11q23 in breast and colorectal cancer, but in paediatric neuroblastoma ARHGEF12 behaves the opposite way - knockdown promotes differentiation and reduces tumorigenicity - which directly contradicts a paediatric TSG call.",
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
        "breast carcinoma",
        "colorectal carcinoma"
      ],
      "note": "A single group's deletion mapping of 11q23 found LARG underexpressed in 32% of primary breast and 54% of primary colorectal cancers with underexpression tied to genomic loss, and enforced expression reduced proliferation, colony formation and migration, which supports the adult solid TSG call but has not been replicated by an independent cohort; the germline class has no supporting evidence at all."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "high-grade B-cell lymphoma"
      ],
      "note": "ARHGEF12 was named leukaemia-associated RhoGEF because it was found fused in-frame to the 5' end of MLL in acute myeloid leukaemia, and a KMT2A-ARHGEF12 fusion has since been reported in high-grade B-cell lymphoma, so its haematological role is as a rearrangement partner rather than a tumour suppressor; no panel in this repository lists ARHGEF12 in the haematological group."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "neuroblastoma"
      ],
      "note": "ARHGEF12 is expressed more highly in neuroblastoma than in better-differentiated ganglioneuroblastoma, and knockdown or inhibition promotes differentiation, drives MYCN degradation and reduces xenograft growth, which is pro-tumorigenic behaviour and the opposite of a paediatric TSG call; the finding is one preclinical study and needs independent replication before a reporting rule is changed on it."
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
      "note": "No study found here nominates a recurrent ARHGEF12 codon in any tumour type. The breast and colorectal tumour-suppressor work found underexpression and genomic loss rather than point mutation."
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
      "note": "Nothing found here tests an ARHGEF12 missense variant as a driver. The gene's documented mechanisms are fusion, genomic loss with underexpression, and overexpression in neuroblastoma."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent truncating ARHGEF12 mutation was found. The 11q23 tumour-suppressor evidence rests on loss of heterozygosity, array CGH and expression, with promoter hypermethylation explicitly excluded."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:10681437",
        "PMID:32805689"
      ],
      "refuting": [],
      "note": "Structural rearrangement is the best-evidenced ARHGEF12 event: the gene was discovered through an in-frame MLL-LARG fusion in acute myeloid leukaemia and a KMT2A-ARHGEF12 fusion has since been found in high-grade B-cell lymphoma. Both are haematological, so the flag is supported in a group neither panel listing this gene covers."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:19734946"
      ],
      "refuting": [],
      "note": "High-resolution deletion mapping of 11q23 showed LARG underexpression significantly associated with genomic loss in breast and colorectal carcinoma. This is one group's work and the losses are regional rather than demonstrated focal homozygous deletions."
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
      "note": "No study found here tests focal ARHGEF12 amplification, although the neuroblastoma work showing higher expression in less differentiated tumours is the one result pointing in that direction."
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
      "note": "A title-restricted search pairing ARHGEF12 with germline, predisposition or hereditary returned nothing. No cancer predisposition syndrome or risk cohort involving this gene was found."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 3 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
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
      "id": "PMID:10681437",
      "type": "publication",
      "title": "Identification of a gene at 11q23 encoding a guanine nucleotide exchange factor: evidence for its fusion with MLL in acute myeloid leukemia.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2000,
      "pmid": "10681437",
      "doi": "10.1073/pnas.040569197",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10681437/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19734946",
      "type": "publication",
      "title": "LARG at chromosome 11q23 has functional characteristics of a tumor suppressor in human breast and colorectal cancer.",
      "journal": "Oncogene",
      "year": 2009,
      "pmid": "19734946",
      "doi": "10.1038/onc.2009.266",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19734946/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32805689",
      "type": "publication",
      "title": "A Novel KMT2A-ARHGEF12 Fusion Gene Identified in a High-Grade B-cell Lymphoma.",
      "journal": "Cancer genetics",
      "year": 2020,
      "pmid": "32805689",
      "doi": "10.1016/j.cancergen.2020.08.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32805689/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36520365",
      "type": "publication",
      "title": "Targeting ARHGEF12 promotes neuroblastoma differentiation, MYCN degradation, and reduces tumorigenicity.",
      "journal": "Cellular oncology (Dordrecht, Netherlands)",
      "year": 2023,
      "pmid": "36520365",
      "doi": "10.1007/s13402-022-00739-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36520365/",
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
