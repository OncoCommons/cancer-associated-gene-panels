# PIK3R4 — evidence as a cancer driver

PIK3R4 (VPS15/p150) is the obligate serine/threonine-kinase regulatory subunit of the
class III PI3K (VPS34) complex, and its literature is overwhelmingly about autophagy,
endosomal trafficking and Golgi-to-cilium transport rather than about cancer. Only
the newest adult solid revision lists it as a tumour
suppressor and turns on hotspot, missense, truncating,
disruption and deletion reporting. **No publication retrieved in this review reports
PIK3R4 as a recurrently mutated or deleted driver in any tumour type.** The only two
somatic reports are non-recurrent missense calls in small cohorts, one of which
places PIK3R4 among genes enriched in the hypermutated NRAS-driven melanoma subgroup
— the pattern Lawrence 2013 described for long, highly expressed passenger genes.
The single cancer paper with PIK3R4 in its title reports the gene **up-regulated** in
DLBCL, the opposite sign to a tumour-suppressor call, and in a cancer type group that is not
covered for this gene.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 2 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — class not supported by the retrieved literature, low confidence

Nothing retrieved establishes PIK3R4 as a somatic tumour suppressor in adult solid
tumours. The nearest mechanistic argument is indirect: VPS15 sits in a class III PI3K
sub-complex with Beclin-1, UVRAG and BIF-1 that controls cytokinesis and growth-factor
receptor degradation, and the authors explicitly attribute the *tumour-suppressive*
functions in that complex to Beclin-1, UVRAG and BIF-1, not to VPS15
([PMID:20643123](https://pubmed.ncbi.nlm.nih.gov/20643123/)). VPS15 is required for
VPS34 activity and for stress- and development-triggered autophagy
([PMID:34121209](https://pubmed.ncbi.nlm.nih.gov/34121209/),
[PMID:18326940](https://pubmed.ncbi.nlm.nih.gov/18326940/),
[PMID:25342466](https://pubmed.ncbi.nlm.nih.gov/25342466/)), but "required for
autophagy" is a long way from "loss of this gene drives a human tumour", and no paper
retrieved closes that gap. Because the panel asserts `tsg` and the evidence does not,
the class below is recorded as `none` — reviewed, with no driver role established —
rather than as a weaker version of the panel's claim.

CIViC holds a gene record for PIK3R4 (gene 11493) with **zero curated variants**, read
2026-12-04 — no clinical interpretation exists for any PIK3R4 alteration.

### Haematological / paediatric — not claimed by any panel

No panel in this repository lists PIK3R4 for either group, so no claim is tested here.
Worth noting anyway: the only cancer paper carrying PIK3R4 in its title is a DLBCL
expression study ([PMID:37670973](https://pubmed.ncbi.nlm.nih.gov/37670973/)), i.e.
the gene's thin cancer literature sits in a group the panels do not cover, and reports
over-expression rather than loss.

### Haematological — not reviewed

No panel in this repository lists PIK3R4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PIK3R4 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists PIK3R4 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that PIK3R4 has no paediatric role.

## Events

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting**

- None. No recurrent PIK3R4 codon is reported in any retrieved publication.

**Refuting**

- No paper argues the point directly. Searched `PIK3R4[Title]` (3 hits, none a
  mutation cohort), `VPS15[Title]` (22 hits), `PIK3R4 AND cancer` (41 hits),
  bare `PIK3R4` (91 hits), and
  `(PIK3R4 OR VPS15) AND (passenger OR "false positive" OR reappraisal)` (0 hits).

A hotspot flag on a gene with no published recurrent position is a claim with nothing
behind it. For a gene the same panel calls a TSG, it is also internally odd.

### missense — untested (moderate)

Groups: adult_solid

**Supporting**

- None that establish drivership. Two cohorts report PIK3R4 missense variants without
  claiming recurrence: a 50-patient papillary thyroid carcinoma series lists new
  missense in CBL, NOTCH1, PIK3R4 and SMARCA4
  ([PMID:25803323](https://pubmed.ncbi.nlm.nih.gov/25803323/)), and a 241-melanoma
  meta-analysis lists PIK3R4 among genes whose mutations were more likely found in
  NRAS-driven melanomas ([PMID:24755198](https://pubmed.ncbi.nlm.nih.gov/24755198/)).

**Refuting**

- Enrichment in the NRAS-driven, UV-hypermutated melanoma subgroup is the signature of
  passenger accumulation rather than selection, and PIK3R4 is a long, broadly expressed
  gene — exactly the profile Lawrence 2013 showed produces false-positive significance
  before mutational heterogeneity is corrected for
  ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

The direction is `untested` rather than `refuting` because no publication tests PIK3R4
specifically; Lawrence 2013 supplies the framework, not a PIK3R4 result.

### truncating — untested (moderate)

Groups: adult_solid

**Supporting**

- None. No nonsense, frameshift or splice variant in PIK3R4 is reported as a somatic
  cancer event in any retrieved paper.

**Refuting**

- Nothing found. The searches listed under *hotspot* were the same ones used here.

Note for the mode-of-action trap this repository keeps hitting: it does not apply
here in the usual direction. VPS15 is not a negative regulator whose loss would
activate a pathway — it is a positive, obligate activator of VPS34
([PMID:34121209](https://pubmed.ncbi.nlm.nih.gov/34121209/)), so truncation would
reduce class III PI3K output. That is consistent in sign with a TSG call; it is simply
unsupported by any tumour data.

### disruption — untested (moderate)

Groups: adult_solid

**Supporting**

- None as a driver. PIK3R4 appears once as a *fusion partner*, as the 3' partner in a
  PIK3R4::FOXO1 rearrangement in one uterine sarcoma, where the oncogenic unit is
  FOXO1 and the authors explicitly leave open whether these rearrangements are
  initiating events at all
  ([PMID:41369044](https://pubmed.ncbi.nlm.nih.gov/41369044/)).

**Refuting**

- The same paper: the driver claim there is about FOXO1, not PIK3R4, and a gene that
  contributes only a promoter or a breakpoint to a fusion is not thereby a disrupted
  tumour suppressor.

A structural-disruption flag on PIK3R4 will fire on this class of rearrangement and
report the wrong gene.

### deletion — untested (moderate)

Groups: adult_solid

**Supporting**

- None. No homozygous deletion of PIK3R4 is reported in any retrieved publication.

**Refuting**

- Nothing found.

## Sources

Resolved through PubMed on 2026-12-04. The CIViC record was read the same day; its
content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 2 | A phosphatidylinositol 3-kinase class III sub-complex containing VPS15, VPS34, Beclin 1, UVRAG and BIF-1 regulates cytokinesis and degradative endocytic traffic. *Exp Cell Res* | 2010 | [PMID:20643123](https://pubmed.ncbi.nlm.nih.gov/20643123/) · [doi](https://doi.org/10.1016/j.yexcr.2010.07.008) |
| 3 | Phosphoproteomic identification of ULK substrates reveals VPS15-dependent ULK/VPS34 interplay in the regulation of autophagy. *EMBO J* | 2021 | [PMID:34121209](https://pubmed.ncbi.nlm.nih.gov/34121209/) · [doi](https://doi.org/10.15252/embj.2020105985) |
| 4 | The PI 3-kinase regulator Vps15 is required for autophagic clearance of protein aggregates. *Autophagy* | 2008 | [PMID:18326940](https://pubmed.ncbi.nlm.nih.gov/18326940/) · [doi](https://doi.org/10.4161/auto.5829) |
| 5 | Vps15 is required for stress induced and developmentally triggered autophagy and salivary gland protein secretion in Drosophila. *Cell Death Differ* | 2015 | [PMID:25342466](https://pubmed.ncbi.nlm.nih.gov/25342466/) · [doi](https://doi.org/10.1038/cdd.2014.174) |
| 6 | New somatic mutations and WNK1-B4GALNT3 gene fusion in papillary thyroid carcinoma. *Oncotarget* | 2015 | [PMID:25803323](https://pubmed.ncbi.nlm.nih.gov/25803323/) · [doi](https://doi.org/10.18632/oncotarget.3593) |
| 7 | A meta-analysis of somatic mutations from next generation sequencing of 241 melanomas: a road map for the study of genes with potential clinical relevance. *Mol Cancer Ther* | 2014 | [PMID:24755198](https://pubmed.ncbi.nlm.nih.gov/24755198/) · [doi](https://doi.org/10.1158/1535-7163.MCT-13-0804) |
| 8 | Prognostic Value of PIK3R4 Expression and Its Correlation with Immune Cell Infiltration in the Diffuse Large B-cell Lymphoma Microenvironment. *J Cancer* | 2023 | [PMID:37670973](https://pubmed.ncbi.nlm.nih.gov/37670973/) · [doi](https://doi.org/10.7150/jca.86681) |
| 9 | A mutation in VPS15 (PIK3R4) causes a ciliopathy and affects IFT20 release from the cis-Golgi. *Nat Commun* | 2016 | [PMID:27882921](https://pubmed.ncbi.nlm.nih.gov/27882921/) · [doi](https://doi.org/10.1038/ncomms13586) |
| 10 | Uterine Sarcomas Harbouring Novel FOXO1 Gene Rearrangements: Report of A Case Series. *Am J Surg Pathol* | 2026 | [PMID:41369044](https://pubmed.ncbi.nlm.nih.gov/41369044/) · [doi](https://doi.org/10.1097/PAS.0000000000002494) |
| 11 | CIViC — PIK3R4 (gene 11493): 0 curated variants | — | [civicdb.org](https://civicdb.org/genes/11493) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PIK3R4",
  "hgnc_id": "HGNC:8982",
  "aliases": [
    "VPS15",
    "p150"
  ],
  "aliases_source": "NCBI Gene GeneID:30849 (otheraliases), read 2026-12-04; cross-checked against HGNC:8982 alias_symbol",
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "PIK3R4 (VPS15) is the regulatory subunit of the class III PI3K complex and its literature is about autophagy and membrane trafficking, not cancer: no retrieved publication reports it as a recurrently mutated, deleted or disrupted driver in any tumour type. The single adult solid TSG call, with five reported events, rests on no source this review could find, and the only cancer-specific paper reports PIK3R4 over-expressed in DLBCL — the opposite sign.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "The class is `none`: the newest adult solid revision asserts TSG, but the retrieved literature supplies no somatic cohort or functional study establishing PIK3R4 loss as a driver. The nearest mechanistic paper attributes the tumour-suppressive role in the VPS15 complex to Beclin-1, UVRAG and BIF-1 rather than to VPS15 itself."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PIK3R4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PIK3R4 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PIK3R4 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that PIK3R4 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent PIK3R4 codon is reported anywhere in the retrieved literature; the flag also sits oddly on a gene the same panel types as TSG. Searched PIK3R4[Title], VPS15[Title], bare PIK3R4, and PIK3R4/VPS15 with passenger/false positive/reappraisal (0 hits)."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Two cohorts report non-recurrent PIK3R4 missense (PMID:25803323 thyroid, PMID:24755198 melanoma) without claiming drivership; in the melanoma meta-analysis PIK3R4 is enriched in the hypermutated NRAS-driven subgroup, the passenger pattern Lawrence 2013 (PMID:23770567) described for long, highly expressed genes. Left untested rather than refuting because no paper tests PIK3R4 itself."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No somatic nonsense, frameshift or splice event in PIK3R4 is reported in any retrieved paper. The sign is at least coherent: VPS15 is a positive, obligate activator of VPS34 (PMID:34121209), not a negative regulator whose loss would activate a pathway."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "PIK3R4 appears once as a fusion partner, in a PIK3R4::FOXO1 uterine sarcoma rearrangement where the oncogenic unit is FOXO1 and the authors leave open whether the rearrangement is initiating at all (PMID:41369044). A disruption flag here will fire on that class of event and name the wrong gene."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No homozygous deletion of PIK3R4 is reported as a driver event in any retrieved publication, and none was found when searching against it either."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 2 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:23770567",
      "type": "publication",
      "title": "Mutational heterogeneity in cancer and the search for new cancer-associated genes.",
      "journal": "Nature",
      "year": 2013,
      "pmid": "23770567",
      "doi": "10.1038/nature12213",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23770567/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:20643123",
      "type": "publication",
      "title": "A phosphatidylinositol 3-kinase class III sub-complex containing VPS15, VPS34, Beclin 1, UVRAG and BIF-1 regulates cytokinesis and degradative endocytic traffic.",
      "journal": "Experimental cell research",
      "year": 2010,
      "pmid": "20643123",
      "doi": "10.1016/j.yexcr.2010.07.008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20643123/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34121209",
      "type": "publication",
      "title": "Phosphoproteomic identification of ULK substrates reveals VPS15-dependent ULK/VPS34 interplay in the regulation of autophagy.",
      "journal": "The EMBO journal",
      "year": 2021,
      "pmid": "34121209",
      "doi": "10.15252/embj.2020105985",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34121209/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:18326940",
      "type": "publication",
      "title": "The PI 3-kinase regulator Vps15 is required for autophagic clearance of protein aggregates.",
      "journal": "Autophagy",
      "year": 2008,
      "pmid": "18326940",
      "doi": "10.4161/auto.5829",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18326940/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25342466",
      "type": "publication",
      "title": "Vps15 is required for stress induced and developmentally triggered autophagy and salivary gland protein secretion in Drosophila.",
      "journal": "Cell death and differentiation",
      "year": 2015,
      "pmid": "25342466",
      "doi": "10.1038/cdd.2014.174",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25342466/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25803323",
      "type": "publication",
      "title": "New somatic mutations and WNK1-B4GALNT3 gene fusion in papillary thyroid carcinoma.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "25803323",
      "doi": "10.18632/oncotarget.3593",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25803323/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24755198",
      "type": "publication",
      "title": "A meta-analysis of somatic mutations from next generation sequencing of 241 melanomas: a road map for the study of genes with potential clinical relevance.",
      "journal": "Molecular cancer therapeutics",
      "year": 2014,
      "pmid": "24755198",
      "doi": "10.1158/1535-7163.MCT-13-0804",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24755198/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37670973",
      "type": "publication",
      "title": "Prognostic Value of PIK3R4 Expression and Its Correlation with Immune Cell Infiltration in the Diffuse Large B-cell Lymphoma Microenvironment.",
      "journal": "Journal of Cancer",
      "year": 2023,
      "pmid": "37670973",
      "doi": "10.7150/jca.86681",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37670973/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27882921",
      "type": "publication",
      "title": "A mutation in VPS15 (PIK3R4) causes a ciliopathy and affects IFT20 release from the cis-Golgi.",
      "journal": "Nature communications",
      "year": 2016,
      "pmid": "27882921",
      "doi": "10.1038/ncomms13586",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27882921/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:41369044",
      "type": "publication",
      "title": "Uterine Sarcomas Harbouring Novel FOXO1 Gene Rearrangements : Report of A Case Series.",
      "journal": "The American journal of surgical pathology",
      "year": 2026,
      "pmid": "41369044",
      "doi": "10.1097/PAS.0000000000002494",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41369044/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CIVIC:11493",
      "type": "database",
      "title": "CIViC gene record for PIK3R4 (gene 11493): 0 curated variants",
      "journal": "CIViC",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/genes/11493",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
