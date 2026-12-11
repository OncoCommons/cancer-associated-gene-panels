# SERPINB4 — evidence as a cancer driver

SERPINB4 is the second of two near-identical clade-B serpins sitting side by
side on 18q21.3, and it is published almost exclusively as **SCCA2** (squamous
cell carcinoma antigen 2). SCCA2 is the acidic isoform that predominates in the
circulation of patients with squamous carcinoma, which is why serum SCC-Ag
works as a tumour marker at all — but it is also the isoform that rises in
asthma, psoriasis, atopic dermatitis and hidradenitis suppurativa, none of them
neoplastic. The panels here call SERPINB4 ONCO and ask for missense and high
expression in adults and amplification in children. I could find no evidence
that SERPINB4 is a cancer driver in any setting: no driver-discovery cohort
reports it, its one recurrent copy-number observation is a **deletion**, and
its recurrent-missense claim comes from a study that analysed it jointly with
SERPINB3 and argued the mutations matter as neoantigens. **The single most
important caveat: this is a protein biomarker, and the panel flags genomic
events that have never been shown to exist for it.**

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04

## Aliases searched

Aliases were read from NCBI Gene GeneID:6318 via E-utilities `esummary`
(`otheraliases`) on 2026-12-04: `LEUPIN, PI11, SCCA-2, SCCA1, SCCA2`.

The `SCCA1` entry in that list is not a typo on my part — **NCBI records
`SCCA1` as an alias of SERPINB4 as well as being the principal alias of
SERPINB3 (GeneID:6317)**. PubMed compounds this by mapping both `serpinb3` and
`serpinb4` onto the single supplementary concept "squamous cell carcinoma
related antigen", so an unrestricted search for either symbol retrieves the
other. Every result below was checked against the paper's own text for which
gene it actually concerns.

| Query | Result |
| --- | --- |
| `SCCA2[Title] OR SERPINB4[Title]` | 27 hits; mostly protein biochemistry, serum/saliva assays and inflammatory-disease biomarker studies. |
| `SERPINB4[Title] AND (carcinoma OR cancer OR tumor OR tumour)[Title]` | **2 hits only** — a review of SCCA2 in inflammatory skin disease (PMID:29642409) and one OSCC functional study (PMID:40667541). |
| `SCCA2[Title] AND (carcinoma OR cancer OR tumor)[Title]` | 7 hits; the oldest and most informative is PMID:11241309. |
| `squamous cell carcinoma antigen[Title] AND serum[Title]` | 134 hits — the real centre of gravity of this gene's literature, all protein. |
| `SERPINB3 SERPINB4 mutations immunotherapy` (bare, no `[Title]`) | 1 hit: PMID:27668655. This bare-symbol step is what surfaced the only recurrent-mutation paper; neither `SERPINB4[Title]` nor `SCCA2[Title]` reaches it. |
| `SERPINB3 AND (amplification OR copy number) AND tumor` (bare, retrieves SERPINB4 through the shared concept) | 12 hits; the only copy-number result for SERPINB4 is deletion (PMID:33831431). |
| `SERPINB3 AND (pediatric OR paediatric OR childhood)` (bare, retrieves SERPINB4 too) | 43 hits; the paediatric SCCA2 literature is **atopic dermatitis** (PMID:31378660), not cancer — checked, empty for paediatric tumours. |
| `LEUPIN`, `PI11` | Checked, empty for cancer: `LEUPIN` returns nothing relevant and `PI11` is ambiguous with unrelated protease-inhibitor nomenclature. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | — | Gene Type: INSUFFICIENT_EVIDENCE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — ONCO, low confidence

`onco` is the least wrong class available, but it rests on thin ground. The
only study that manipulates SERPINB4 and measures a cancer phenotype places it
downstream of a METTL3/PVT1/miR-185-5p axis in oral squamous cell carcinoma,
where SERPINB4 over-expression promotes and its knockdown reduces proliferation,
migration and invasion
([PMID:40667541](https://pubmed.ncbi.nlm.nih.gov/40667541/)). That is a single
group, a single tumour type, and it demonstrates that SERPINB4 is *required*
for an effector phenotype rather than that altering SERPINB4 initiates one.

Notably, when SERPINB3 and SERPINB4 were tested side by side for hypoxia
regulation in liver cancer cells, the HIF-2α effect was **selective for
SERPINB3, with no change in SERPINB4**
([PMID:25544768](https://pubmed.ncbi.nlm.nih.gov/25544768/)). Evidence for one
paralogue does not transfer to the other.

### Haematological — not reviewed

No panel in this repository lists SERPINB4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SERPINB4 has no haematological role.

### Paediatric — ONCO, low confidence (untested)

No paediatric cancer study of SERPINB4 exists. The paediatric SCCA2 literature
is about atopic dermatitis severity in children
([PMID:31378660](https://pubmed.ncbi.nlm.nih.gov/31378660/)). Both paediatric
landmark cohorts
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/),
[PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)) stress how poorly
the paediatric driver set overlaps the adult one.

## Events

### missense — mixed (low)

Groups: adult_solid

**Supporting**

- Somatic SERPINB4 mutations (analysed jointly with SERPINB3) are recurrent in melanoma and associated with survival after anti-CTLA4 therapy across two cohorts, n = 174. ([PMID:27668655](https://pubmed.ncbi.nlm.nih.gov/27668655/))

**Refuting**

- That same paper's mechanistic reading is immunological, not oncogenic: serpins are homologues of the ovalbumin antigen, so their mutations are good neoantigens. A response biomarker is not a driver. ([PMID:27668655](https://pubmed.ncbi.nlm.nih.gov/27668655/))
- The recurrence has not been assessed against a background mutation model, the standard precaution for a recurrence-only claim in a hypermutated tumour type. ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/))
- SERPINB4 is not among the 299 driver genes identified across 9,423 TCGA exomes by 26 algorithms. ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/))

A further problem specific to this gene: because the only supporting study
treats the two paralogues together, it cannot be used to justify a
SERPINB4-specific flag at all.

### expression — mixed (low)

Groups: adult_solid

**Supporting**

- An elevated SCCA2/SCCA1 mRNA ratio in primary head-and-neck SCC predicted recurrence independently of clinical stage (relative risk 7.2) in 30 patients. ([PMID:11241309](https://pubmed.ncbi.nlm.nih.gov/11241309/))
- SERPINB4 over-expression promotes, and knockdown reduces, OSCC proliferation, migration and invasion. ([PMID:40667541](https://pubmed.ncbi.nlm.nih.gov/40667541/))
- Salivary SCCA2 is significantly raised in T1N0M0 oral SCC versus matched controls (29 vs 29). ([PMID:35448064](https://pubmed.ncbi.nlm.nih.gov/35448064/))

**Refuting**

- SCCA2 is induced in normal keratinocytes and airway epithelium by IL-4, IL-13, IL-17 and IL-22, and is used as a severity biomarker in psoriasis and atopic dermatitis. ([PMID:29642409](https://pubmed.ncbi.nlm.nih.gov/29642409/))
- In 1,459 children, serum SCCA2 was the best-performing of four biomarkers for atopic dermatitis severity — a non-neoplastic condition. ([PMID:31378660](https://pubmed.ncbi.nlm.nih.gov/31378660/))
- SERPINB4 protein (serpin-B4) is one of sixteen genes characterising hidradenitis suppurativa lesional skin. ([PMID:31838778](https://pubmed.ncbi.nlm.nih.gov/31838778/))

The two sides are divided by specificity, not by whether the expression change
is real. High SERPINB4 is reliably measurable and reliably associated with
squamous disease; it is not specific to malignancy and no threshold separating
tumour from inflamed epithelium has been published.

### amplification — untested (low)

Groups: paediatric

**Supporting** — none.

**Refuting** — none, in the strict sense: nobody has tested paediatric
SERPINB4 amplification.

What exists instead runs the other way. In six patients (eight samples) with
MPNST-like melanoma, **SERPINB4 was deleted in 100% of cases**, and the authors
present loss of SERPINB4 and ZNF331 as what distinguishes the entity
([PMID:33831431](https://pubmed.ncbi.nlm.nih.gov/33831431/)). That is a very
small adult series in a rare entity, and 18q21 serpin-cluster copy number is
polymorphic, so it is not strong evidence of tumour-suppressor behaviour
either. But it is the only recurrent SERPINB4 copy-number observation in the
literature, and it is the opposite sign to the panel's flag.

Searched for this event: `SERPINB4[Title] AND (carcinoma OR cancer OR tumor)`,
`SCCA2[Title] AND (carcinoma OR cancer OR tumor)`, bare-symbol searches for
amplification/copy number and for paediatric settings. All empty for
amplification.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Recurrent SERPINB3 and SERPINB4 mutations in patients who respond to anti-CTLA4 immunotherapy. *Nat Genet* | 2016 | [PMID:27668655](https://pubmed.ncbi.nlm.nih.gov/27668655/) · [doi](https://doi.org/10.1038/ng.3677) |
| 2 | METTL3-mediated m⁶A methylation of lncRNA PVT1 promotes the progression of oral squamous cell carcinoma via the miR-185-5p/SERPINB4 axis. *Am J Cancer Res* | 2025 | [PMID:40667541](https://pubmed.ncbi.nlm.nih.gov/40667541/) · [doi](https://doi.org/10.62347/HERV8396) |
| 3 | Relative levels of SCCA2 and SCCA1 mRNA in primary tumors predicts recurrent disease in squamous cell cancer of the head and neck. *Int J Cancer* | 2001 | [PMID:11241309](https://pubmed.ncbi.nlm.nih.gov/11241309/) · [doi](https://doi.org/10.1002/1097-0215(20010120)95:1%3C39::aid-ijc1007%3E3.0.co;2-n) |
| 4 | Salivary Scca1, Scca2 and Trop2 in Oral Cancer Patients-A Cross-Sectional Pilot Study. *Dent J (Basel)* | 2022 | [PMID:35448064](https://pubmed.ncbi.nlm.nih.gov/35448064/) · [doi](https://doi.org/10.3390/dj10040070) |
| 5 | Squamous Cell Carcinoma Antigen 2 (SCCA2, SERPINB4): An Emerging Biomarker for Skin Inflammatory Diseases. *Int J Mol Sci* | 2018 | [PMID:29642409](https://pubmed.ncbi.nlm.nih.gov/29642409/) · [doi](https://doi.org/10.3390/ijms19041102) |
| 6 | Serum squamous cell carcinoma antigen (SCCA)-2 correlates with clinical severity of pediatric atopic dermatitis in Ishigaki cohort. *J Dermatol Sci* | 2019 | [PMID:31378660](https://pubmed.ncbi.nlm.nih.gov/31378660/) · [doi](https://doi.org/10.1016/j.jdermsci.2019.07.005) |
| 7 | Alterations in innate immunity and epithelial cell differentiation are the molecular pillars of hidradenitis suppurativa. *J Eur Acad Dermatol Venereol* | 2020 | [PMID:31838778](https://pubmed.ncbi.nlm.nih.gov/31838778/) · [doi](https://doi.org/10.1111/jdv.16147) |
| 8 | Genomic Landscape of Malignant Peripheral Nerve Sheath Tumor-Like Melanoma. *J Invest Dermatol* | 2021 | [PMID:33831431](https://pubmed.ncbi.nlm.nih.gov/33831431/) · [doi](https://doi.org/10.1016/j.jid.2021.03.016) |
| 9 | Hypoxia up-regulates SERPINB3 through HIF-2α in human liver cancer cells. *Oncotarget* | 2015 | [PMID:25544768](https://pubmed.ncbi.nlm.nih.gov/25544768/) · [doi](https://doi.org/10.18632/oncotarget.2943) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 12 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 13 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SERPINB4",
  "hgnc_id": "",
  "aliases": [
    "SCCA2",
    "SCCA-2",
    "SCCA1",
    "LEUPIN",
    "PI11",
    "squamous cell carcinoma antigen 2"
  ],
  "aliases_source": "NCBI Gene GeneID:6318, E-utilities esummary otheraliases, read 2026-12-04 (note: NCBI lists SCCA1 under SERPINB4 as well as under SERPINB3, GeneID:6317)",
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "SERPINB4 (SCCA2) is a squamous-epithelium serpin used as a serum and saliva biomarker; there is no cohort or functional evidence that it is a cancer driver, the one recurrent copy-number finding is a deletion rather than the amplification the paediatric panel flags, and its recurrent-mutation claim comes from an anti-CTLA4 response study that cannot separate it from its paralogue SERPINB3.",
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
        "oral and head-and-neck squamous cell carcinoma",
        "cervical carcinoma",
        "melanoma"
      ],
      "note": "The only functional support for an oncogenic role is a single oral-SCC study in which SERPINB4 knockdown reduces proliferation and invasion downstream of a PVT1/miR-185-5p axis (PMID:40667541); everything else is biomarker-level."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SERPINB4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SERPINB4 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "There is no paediatric cancer literature on SERPINB4 at all — the only paediatric SCCA2 studies are of atopic dermatitis (PMID:31378660) — so the class is carried over and should be read as untested."
    }
  ],
  "events": [
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:27668655"
      ],
      "refuting": [
        "PMID:23770567",
        "PMID:29625053"
      ],
      "note": "The sole source of a recurrent-missense claim is the anti-CTLA4 response study (PMID:27668655), which analyses SERPINB3 and SERPINB4 jointly and argues the mutations matter because serpins are ovalbumin homologues and so make good antigens — an immunogenicity argument, not a driver argument. No background-corrected driver analysis supports it (PMID:23770567, PMID:29625053)."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:11241309",
        "PMID:40667541",
        "PMID:35448064"
      ],
      "refuting": [
        "PMID:29642409",
        "PMID:31378660",
        "PMID:31838778"
      ],
      "note": "An elevated SCCA2/SCCA1 mRNA ratio in primary head-and-neck SCC predicts recurrence independent of stage (PMID:11241309) and SERPINB4 knockdown reduces OSCC proliferation and invasion (PMID:40667541), with salivary SCCA2 raised in early OSCC (PMID:35448064); but SERPINB4 is the best-established of the two paralogues as an *inflammation* marker — induced by IL-4/IL-13/IL-17/IL-22 and elevated in psoriasis, atopic dermatitis and hidradenitis suppurativa (PMID:29642409, PMID:31378660, PMID:31838778) — so high expression alone does not identify a tumour-driving event."
    },
    {
      "event": "amplification",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No report of SERPINB4 amplification in any tumour, paediatric or adult. The one recurrent copy-number observation points the other way: SERPINB4 was deleted in 6/6 adult MPNST-like melanomas (PMID:33831431). Reporting amplification of an ONCO-classed SERPINB4 in children has no literature behind it and the only published direction of change is the opposite one."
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
      "detail": "not in NCG",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "absent",
      "role": "",
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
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
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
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
      "status": "listed",
      "role": "",
      "detail": "Gene Type: INSUFFICIENT_EVIDENCE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:27668655",
      "type": "publication",
      "title": "Recurrent SERPINB3 and SERPINB4 mutations in patients who respond to anti-CTLA4 immunotherapy.",
      "journal": "Nature genetics",
      "year": 2016,
      "pmid": "27668655",
      "doi": "10.1038/ng.3677",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27668655/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40667541",
      "type": "publication",
      "title": "METTL3-mediated m^6^A methylation of lncRNA PVT1 promotes the progression of oral squamous cell carcinoma via the miR-185-5p/SERPINB4 axis.",
      "journal": "American journal of cancer research",
      "year": 2025,
      "pmid": "40667541",
      "doi": "10.62347/HERV8396",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40667541/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11241309",
      "type": "publication",
      "title": "Relative levels of SCCA2 and SCCA1 mRNA in primary tumors predicts recurrent disease in squamous cell cancer of the head and neck.",
      "journal": "International journal of cancer",
      "year": 2001,
      "pmid": "11241309",
      "doi": "10.1002/1097-0215(20010120)95:1<39::aid-ijc1007>3.0.co;2-n",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11241309/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35448064",
      "type": "publication",
      "title": "Salivary Scca1, Scca2 and Trop2 in Oral Cancer Patients-A Cross-Sectional Pilot Study.",
      "journal": "Dentistry journal",
      "year": 2022,
      "pmid": "35448064",
      "doi": "10.3390/dj10040070",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35448064/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29642409",
      "type": "publication",
      "title": "Squamous Cell Carcinoma Antigen 2 (SCCA2, SERPINB4): An Emerging Biomarker for Skin Inflammatory Diseases.",
      "journal": "International journal of molecular sciences",
      "year": 2018,
      "pmid": "29642409",
      "doi": "10.3390/ijms19041102",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29642409/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31378660",
      "type": "publication",
      "title": "Serum squamous cell carcinoma antigen (SCCA)-2 correlates with clinical severity of pediatric atopic dermatitis in Ishigaki cohort.",
      "journal": "Journal of dermatological science",
      "year": 2019,
      "pmid": "31378660",
      "doi": "10.1016/j.jdermsci.2019.07.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31378660/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31838778",
      "type": "publication",
      "title": "Alterations in innate immunity and epithelial cell differentiation are the molecular pillars of hidradenitis suppurativa.",
      "journal": "Journal of the European Academy of Dermatology and Venereology : JEADV",
      "year": 2020,
      "pmid": "31838778",
      "doi": "10.1111/jdv.16147",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31838778/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33831431",
      "type": "publication",
      "title": "Genomic Landscape of Malignant Peripheral Nerve Sheath Tumor-Like Melanoma.",
      "journal": "The Journal of investigative dermatology",
      "year": 2021,
      "pmid": "33831431",
      "doi": "10.1016/j.jid.2021.03.016",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33831431/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25544768",
      "type": "publication",
      "title": "Hypoxia up-regulates SERPINB3 through HIF-2alpha in human liver cancer cells.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "25544768",
      "doi": "10.18632/oncotarget.2943",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25544768/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29625053",
      "type": "publication",
      "title": "Comprehensive Characterization of Cancer Driver Genes and Mutations.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
