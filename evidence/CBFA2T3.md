# CBFA2T3 — evidence as a cancer driver

CBFA2T3 (ETO2, MTG16) encodes a transcriptional co-repressor of the ETO/MTG
family at 16q24.3. It is called a tumour suppressor in both the adult solid and
the paediatric setting, with point-mutation and deletion reporting. The
literature does not line up with either call in that form. The one lesion that is beyond doubt is a **fusion** — CBFA2T3::GLIS2,
the defining event of a distinct paediatric acute megakaryoblastic leukaemia —
and fusions are not among the reported events. Worse for that framing, the
functional work says the fusion is driven by the GLIS2 moiety
([PMID:37716355](https://pubmed.ncbi.nlm.nih.gov/37716355/)), so CBFA2T3's own
contribution is largely to donate a promoter and an oligomerisation domain:
published work that argues the gene is the passenger half of its own defining
lesion is the textbook case for `mixed-signals`. The adult solid tumour-suppressor
claim is older and thinner: a 16q24.3 LOH candidate-gene study in breast cancer
([PMID:12183414](https://pubmed.ncbi.nlm.nih.gov/12183414/)) with supporting
cell-biology ([PMID:19961547](https://pubmed.ncbi.nlm.nih.gov/19961547/)), plus
a coherent mouse literature on Mtg16 in colitis-associated colorectal
tumorigenesis. The single most important caveat is that the reported events
(hotspot, missense, truncating, deletion) test a mechanism for which there is
essentially no human cohort evidence in either group.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. NCG carries it as a known cancer driver and three clinical panels ship it. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 9 entries, best 7 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | TSG | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 2 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — tsg (low confidence)

The TSG reading comes from two separate lines. The first is positional: CBFA2T3
sits in the 16q24.3 interval that loses heterozygosity in breast cancer, and a
2002 study nominated it as the candidate tumour suppressor from that interval
([PMID:12183414](https://pubmed.ncbi.nlm.nih.gov/12183414/)), with follow-up
work on its transcriptional partners ([PMID:16966434](https://pubmed.ncbi.nlm.nih.gov/16966434/))
and a mechanism: MTG16a represses ribosomal DNA transcription, and knocking it
down or sequestering it out of the nucleolus disrupts breast acinar
morphogenesis in a way typical of early transformation
([PMID:19961547](https://pubmed.ncbi.nlm.nih.gov/19961547/)).
Candidate-gene nomination from an LOH region is exactly the kind of claim
Lawrence 2013 warns about ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)):
the region is real, the gene within it is an inference.

The second line is mouse genetics in the colon. Mtg16 loss worsens colitis and
colitis-associated tumorigenesis and de-represses E-protein transcription
factors ([PMID:35503250](https://pubmed.ncbi.nlm.nih.gov/35503250/)), with the
effect running through Kaiso ([PMID:30858547](https://pubmed.ncbi.nlm.nih.gov/30858547/)).
That is a genuine tumour-suppressor mechanism, but it is a mouse inflammation
model, and the human colorectal cohorts do not report recurrent CBFA2T3
inactivation. So: direction supported, magnitude unsupported, and `low`
confidence is the honest call for a panel that reports point mutations in this
gene in adult solid tumours.

### Haematological — onco (moderate confidence)

This is where CBFA2T3 earns its keep, and it does so as a fusion partner.
CBFA2T3::GLIS2 (also written ETO2-GLIS2) arises from a cryptic inv(16)(p13;q24)
and defines a distinct, poor-outcome subtype of paediatric non-Down-syndrome
acute megakaryoblastic leukaemia
([PMID:30592296](https://pubmed.ncbi.nlm.nih.gov/30592296/)). Mechanistically it
hijacks transcriptional complexes to impose a self-renewal programme
([PMID:28292442](https://pubmed.ncbi.nlm.nih.gov/28292442/)), rewires a gene
regulatory network ([PMID:39384814](https://pubmed.ncbi.nlm.nih.gov/39384814/))
and creates a BCL2-family dependency exploitable with navitoclax
([PMID:37716355](https://pubmed.ncbi.nlm.nih.gov/37716355/)) — and that last
paper is explicit that the leukaemia is *driven by GLIS2*. A second,
independent rearrangement, RUNX1::CBFA2T3 from t(16;21)(q24;q22), occurs in
therapy-related leukaemia ([PMID:11224496](https://pubmed.ncbi.nlm.nih.gov/11224496/)).

The wild-type gene's own role is repression: deleting Mtg16 in mice alters
progenitor proliferation and lineage allocation
([PMID:18710942](https://pubmed.ncbi.nlm.nih.gov/18710942/)). None of this
supports reporting a CBFA2T3 hotspot or truncating variant, and no panel in this
repository covers the haematological group for this gene — even though
FoundationOne Heme does carry it, which is the resource check agreeing with the
literature and disagreeing with the panels.

### Paediatric — onco (moderate confidence)

The paediatric call is tumour suppressor, with hotspot, missense,
truncating, disruption and deletion reporting. The paediatric literature points
the other way. The disease where CBFA2T3 matters in children is acute
megakaryoblastic leukaemia with CBFA2T3::GLIS2, a gain-of-function
rearrangement ([PMID:28292442](https://pubmed.ncbi.nlm.nih.gov/28292442/),
[PMID:39384814](https://pubmed.ncbi.nlm.nih.gov/39384814/)), and the broad
paediatric landscape papers do not nominate CBFA2T3 as a recurrently mutated
tumour suppressor in childhood solid tumours
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)).

Two consequences for reporting. A paediatric CBFA2T3 point mutation or focal
deletion has no published interpretation, so reporting it is speculative; and
catching the real paediatric CBFA2T3 event needs fusion detection, which
coding-variant reporting does not provide. This is the clearest gap in the
file.

## Events

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None.

**Refuting**

- None. No hotspot reported under CBFA2T3, MTG16, ETO2, MTGR2, RUNX1T3 or ZMYND4.

### missense — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None.

**Refuting**

- None. No cohort nominates recurrent CBFA2T3 missense variants; searched under all aliases above.

### truncating — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- Mtg16-null mice show increased colitis-associated colorectal tumorigenesis. ([PMID:35503250](https://pubmed.ncbi.nlm.nih.gov/35503250/))
- Mtg16 deletion alters haematopoietic progenitor proliferation and lineage allocation. ([PMID:18710942](https://pubmed.ncbi.nlm.nih.gov/18710942/))

**Refuting**

- No human cohort reports recurrent truncating CBFA2T3 variants in any tumour type.

### disruption — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- CBFA2T3::GLIS2 hijacks transcriptional complexes and drives self-renewal in paediatric AMKL. ([PMID:28292442](https://pubmed.ncbi.nlm.nih.gov/28292442/))
- RUNX1::CBFA2T3 from t(16;21)(q24;q22) in therapy-related leukaemia. ([PMID:11224496](https://pubmed.ncbi.nlm.nih.gov/11224496/))

**Refuting**

- The CBFA2T3::GLIS2 leukaemia is driven by the GLIS2 moiety, so the event is a GLIS2 gain rather than a CBFA2T3 lesion. ([PMID:37716355](https://pubmed.ncbi.nlm.nih.gov/37716355/))

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None. No report of focal CBFA2T3 amplification as a driver; the flag comes from a panel that sets it for every gene.

### deletion — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- CBFA2T3 nominated as the 16q24.3 breast-cancer LOH tumour suppressor, with loss of MTG16a disrupting breast acinar morphogenesis. ([PMID:12183414](https://pubmed.ncbi.nlm.nih.gov/12183414/) · [PMID:19961547](https://pubmed.ncbi.nlm.nih.gov/19961547/))
- Mtg16 loss drives colonic tumorigenesis in mouse colitis models. ([PMID:35503250](https://pubmed.ncbi.nlm.nih.gov/35503250/))

**Refuting**

- Single-gene nomination from a recurrently lost region is the artefact mode Lawrence 2013 describes. ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/))

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- No CBFA2T3 predisposition syndrome; `CBFA2T3[Title] OR MTG16[Title]` with `germline` or `predisposition` returns nothing, and the gene is absent from the pan-cancer germline burden reference ([PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/)).

## Sources

Resolved through PubMed on 2026-12-08. Databases were read on the same date; their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | ETO2-GLIS2 Hijacks Transcriptional Complexes to Drive Cellular Identity and Self-Renewal in Pediatric Acute Megakaryoblastic Leukemia. *Cancer cell* | 2017 | [PMID:28292442](https://pubmed.ncbi.nlm.nih.gov/28292442/) · [doi](https://doi.org/10.1016/j.ccell.2017.02.006) |
| 2 | CBFA2T3-GLIS2-dependent pediatric acute megakaryoblastic leukemia is driven by GLIS2 and sensitive to navitoclax. *Cell reports* | 2023 | [PMID:37716355](https://pubmed.ncbi.nlm.nih.gov/37716355/) · [doi](https://doi.org/10.1016/j.celrep.2023.113084) |
| 3 | CBFA2T3-GLIS2-positive acute myeloid leukaemia. A peculiar paediatric entity. *British journal of haematology* | 2019 | [PMID:30592296](https://pubmed.ncbi.nlm.nih.gov/30592296/) · [doi](https://doi.org/10.1111/bjh.15725) |
| 4 | CBFA2T3-GLIS2 mediates transcriptional regulation of developmental pathways through a gene regulatory network. *Nature communications* | 2024 | [PMID:39384814](https://pubmed.ncbi.nlm.nih.gov/39384814/) · [doi](https://doi.org/10.1038/s41467-024-53158-9) |
| 5 | CBFA2T3 (MTG16) is a putative breast tumor suppressor gene from the breast cancer loss of heterozygosity region at 16q24.3. *Cancer research* | 2002 | [PMID:12183414](https://pubmed.ncbi.nlm.nih.gov/12183414/) |
| 6 | ZNF652, a novel zinc finger protein, interacts with the putative breast tumor suppressor CBFA2T3 to repress transcription. *Molecular cancer research : MCR* | 2006 | [PMID:16966434](https://pubmed.ncbi.nlm.nih.gov/16966434/) · [doi](https://doi.org/10.1158/1541-7786.MCR-05-0249) |
| 7 | MTG16 regulates colonic epithelial differentiation, colitis, and tumorigenesis by repressing E protein transcription factors. *JCI insight* | 2022 | [PMID:35503250](https://pubmed.ncbi.nlm.nih.gov/35503250/) · [doi](https://doi.org/10.1172/jci.insight.153045) |
| 8 | Kaiso is required for MTG16-dependent effects on colitis-associated carcinoma. *Oncogene* | 2019 | [PMID:30858547](https://pubmed.ncbi.nlm.nih.gov/30858547/) · [doi](https://doi.org/10.1038/s41388-019-0777-7) |
| 9 | Deletion of Mtg16, a target of t(16;21), alters hematopoietic progenitor cell proliferation and lineage allocation. *Molecular and cellular biology* | 2008 | [PMID:18710942](https://pubmed.ncbi.nlm.nih.gov/18710942/) · [doi](https://doi.org/10.1128/MCB.00404-08) |
| 10 | AML1/MTG16 fusion gene from a t(16;21)(q24;q22) translocation in treatment-induced leukemia after breast cancer. *Haematologica* | 2001 | [PMID:11224496](https://pubmed.ncbi.nlm.nih.gov/11224496/) |
| 11 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 12 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 13 | Pathogenic Germline Variants in 10,389 Adult Cancers. *Cell* | 2018 | [PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/) · [doi](https://doi.org/10.1016/j.cell.2018.03.039) |
| 14 | Loss of MTG16a (CBFA2T3), a novel rDNA repressor, leads to increased ribogenesis and disruption of breast acinar morphogenesis. *Journal of cellular and molecular medicine* | 2010 | [PMID:19961547](https://pubmed.ncbi.nlm.nih.gov/19961547/) · [doi](https://doi.org/10.1111/j.1582-4934.2009.00982.x) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CBFA2T3",
  "hgnc_id": "HGNC:1537",
  "aliases": [
    "ETO2",
    "MTG16",
    "MTGR2",
    "RUNX1T3",
    "ZMYND4"
  ],
  "aliases_source": "NCBI Gene GeneID:863, \"Also known as\" field, read 2026-12-08",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "CBFA2T3 is carried by NCG as a known cancer driver and by three clinical panels, which settles that it is cancer-associated: it is recurrently and unambiguously rearranged as the 5' partner of the CBFA2T3::GLIS2 fusion that defines a paediatric acute megakaryoblastic leukaemia. What the literature changes is the reporting rule rather than the verdict - published work attributes the transforming activity to the GLIS2 half, so the reportable event is the fusion and not CBFA2T3 alone, and the adult solid tumour-suppressor case rests on a 2002 LOH nomination and mouse colitis models rather than human driver cohorts. Both panels here call it a TSG and ask for point mutations, which no cohort supports in either group.",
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
        "colorectal"
      ],
      "note": "Direction supported, magnitude not: a 16q24.3 LOH candidate nomination plus cell-biology in breast and mouse colitis genetics in colon, with no human cohort reporting recurrent CBFA2T3 inactivation."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute megakaryoblastic leukaemia",
        "therapy-related leukaemia"
      ],
      "note": "The CBFA2T3::GLIS2 and RUNX1::CBFA2T3 rearrangements are gain-of-function lesions that define real entities, though the functional work places the driving activity in the GLIS2 moiety rather than in CBFA2T3."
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
        "non-Down-syndrome acute megakaryoblastic leukaemia"
      ],
      "note": "The paediatric event is the CBFA2T3::GLIS2 fusion, a gain of function, which is the opposite direction to a paediatric TSG call and is undetectable by SNV and copy-number reporting."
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
      "note": "No recurrent somatic codon is reported for this gene under any of its six symbols. Nothing argues against one either; the question has not been asked."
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
      "note": "No cohort nominates recurrent CBFA2T3 missense variants, searched under all aliases."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [
        "PMID:35503250",
        "PMID:18710942"
      ],
      "refuting": [],
      "note": "Mouse knockouts show that losing the gene promotes colitis-associated tumorigenesis and perturbs haematopoietic progenitors, so loss of function is plausible. No human cohort reports recurrent truncating CBFA2T3 variants in any tumour type."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:28292442",
        "PMID:11224496"
      ],
      "refuting": [
        "PMID:37716355"
      ],
      "note": "Structural events at this locus are the real CBFA2T3 lesions and they are recurrent and disease-defining. But they are fusions whose activity is attributed to the partner gene, so a disruption call read as loss of CBFA2T3 misstates the mechanism."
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
      "note": "No report of focal CBFA2T3 amplification as a driver. The flag comes from a panel that sets it for every gene it carries."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:12183414",
        "PMID:19961547",
        "PMID:35503250"
      ],
      "refuting": [
        "PMID:23770567"
      ],
      "note": "The 16q24.3 LOH region is real and MTG16a loss has a mechanism in breast epithelium and mouse colon. Nominating one gene out of a recurrently lost region is the artefact mode Lawrence 2013 describes, and no human cohort has confirmed CBFA2T3 as the target."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:29625052"
      ],
      "note": "No CBFA2T3 predisposition syndrome is described and title searches pairing the gene with germline or predisposition return nothing. It is absent from the pan-cancer germline burden reference, although CPSR's superpanel carries it."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 9 entries, best 7 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "TSG",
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
      "role": "TSG",
      "detail": "Gene Type: TSG",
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
      "id": "PMID:28292442",
      "type": "publication",
      "title": "ETO2-GLIS2 Hijacks Transcriptional Complexes to Drive Cellular Identity and Self-Renewal in Pediatric Acute Megakaryoblastic Leukemia.",
      "journal": "Cancer cell",
      "year": 2017,
      "pmid": "28292442",
      "doi": "10.1016/j.ccell.2017.02.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28292442/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37716355",
      "type": "publication",
      "title": "CBFA2T3-GLIS2-dependent pediatric acute megakaryoblastic leukemia is driven by GLIS2 and sensitive to navitoclax.",
      "journal": "Cell reports",
      "year": 2023,
      "pmid": "37716355",
      "doi": "10.1016/j.celrep.2023.113084",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37716355/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30592296",
      "type": "publication",
      "title": "CBFA2T3-GLIS2-positive acute myeloid leukaemia. A peculiar paediatric entity.",
      "journal": "British journal of haematology",
      "year": 2019,
      "pmid": "30592296",
      "doi": "10.1111/bjh.15725",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30592296/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39384814",
      "type": "publication",
      "title": "CBFA2T3-GLIS2 mediates transcriptional regulation of developmental pathways through a gene regulatory network.",
      "journal": "Nature communications",
      "year": 2024,
      "pmid": "39384814",
      "doi": "10.1038/s41467-024-53158-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39384814/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12183414",
      "type": "publication",
      "title": "CBFA2T3 (MTG16) is a putative breast tumor suppressor gene from the breast cancer loss of heterozygosity region at 16q24.3.",
      "journal": "Cancer research",
      "year": 2002,
      "pmid": "12183414",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12183414/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16966434",
      "type": "publication",
      "title": "ZNF652, a novel zinc finger protein, interacts with the putative breast tumor suppressor CBFA2T3 to repress transcription.",
      "journal": "Molecular cancer research : MCR",
      "year": 2006,
      "pmid": "16966434",
      "doi": "10.1158/1541-7786.MCR-05-0249",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16966434/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35503250",
      "type": "publication",
      "title": "MTG16 regulates colonic epithelial differentiation, colitis, and tumorigenesis by repressing E protein transcription factors.",
      "journal": "JCI insight",
      "year": 2022,
      "pmid": "35503250",
      "doi": "10.1172/jci.insight.153045",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35503250/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30858547",
      "type": "publication",
      "title": "Kaiso is required for MTG16-dependent effects on colitis-associated carcinoma.",
      "journal": "Oncogene",
      "year": 2019,
      "pmid": "30858547",
      "doi": "10.1038/s41388-019-0777-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30858547/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18710942",
      "type": "publication",
      "title": "Deletion of Mtg16, a target of t(16;21), alters hematopoietic progenitor cell proliferation and lineage allocation.",
      "journal": "Molecular and cellular biology",
      "year": 2008,
      "pmid": "18710942",
      "doi": "10.1128/MCB.00404-08",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18710942/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11224496",
      "type": "publication",
      "title": "AML1/MTG16 fusion gene from a t(16;21)(q24;q22) translocation in treatment-induced leukemia after breast cancer.",
      "journal": "Haematologica",
      "year": 2001,
      "pmid": "11224496",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11224496/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29489754",
      "type": "publication",
      "title": "The landscape of genomic alterations across childhood cancers.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489754",
      "doi": "10.1038/nature25480",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489754/",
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
      "id": "PMID:29625052",
      "type": "publication",
      "title": "Pathogenic Germline Variants in 10,389 Adult Cancers.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625052",
      "doi": "10.1016/j.cell.2018.03.039",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625052/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19961547",
      "type": "publication",
      "title": "Loss of MTG16a (CBFA2T3), a novel rDNA repressor, leads to increased ribogenesis and disruption of breast acinar morphogenesis.",
      "journal": "Journal of cellular and molecular medicine",
      "year": 2010,
      "pmid": "19961547",
      "doi": "10.1111/j.1582-4934.2009.00982.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19961547/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
