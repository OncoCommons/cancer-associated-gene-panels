# PIK3R2 — evidence as a cancer driver

PIK3R2 encodes p85β, the ubiquitous second regulatory subunit of class IA PI3-kinase. The curated calls split on its class: adult solid curation calls it ONCO, while a competing adult classification and paediatric curation call it TSG and ask for truncating, disruption and deletion events. **The literature is unusually direct about which of those is right.** A review devoted to exactly this question concludes that, in contrast to PIK3R1 — which is a tumour-suppressor gene — PIK3R2 is an oncogene, and that increased PIK3R2 expression is frequent in cancer. The experimental counterpart is as plain: depleting PIK3R2 in lung squamous cell carcinoma xenografts makes the tumours regress. Reporting PIK3R2 *deletion* as a driver event flags the therapeutic intervention as if it were the disease. The ONCO call has the sign right; the two TSG calls have it backwards, and the most likely reason is the paralogue: PIK3R1's class appears to have been carried across to PIK3R2.

**Verdict:** `likely` · **Reviewed:** 2026-12-03

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 3 supporting entries |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | listed | — | cancerhotspots v2: codon G373 q=1.38e-05; codon D557 q=1.38e-05; CIViC: 1 evidence locus/loci (p.N561) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO (moderate confidence)

The p85 regulatory subunits bind and inhibit the p110 catalytic subunits, which makes "regulatory subunit = brake = tumour suppressor" an attractive inference. For PIK3R1 that inference is correct. For PIK3R2 it is not, and a review written specifically to draw the contrast states the position in its abstract: PIK3R1 is the predominant regulatory isoform and a tumour-suppressor gene, PIK3R2 is a ubiquitous isoform that has been overlooked, TCGA data show increased PIK3R2 expression is frequent in cancer, and **PIK3R2 is an oncogene** ([PMID:30961830](https://pubmed.ncbi.nlm.nih.gov/30961830/)).

The experimental support is a loss-of-function experiment with the opposite polarity to a tumour suppressor. Lung squamous cell carcinoma, about 20% of lung cancer, shows increased PIK3R2 expression where normal tissue expresses it at low levels; in xenografts of SQCC lines with high PIK3R2, and independently of PIK3CA, KRAS or PTEN mutation status, depleting PIK3R2 induced tumour regression without triggering the PI3K/AKT pathway rebound that limits pathway inhibitors ([PMID:27835880](https://pubmed.ncbi.nlm.nih.gov/27835880/)). Tumours shrink when PIK3R2 is removed.

A caveat on independence: that paper and the review above come from the same laboratory. The independent corroboration is of a different kind and from a different direction — a recurrent, germline, activating PIK3R2 mutation in a developmental overgrowth syndrome (below) — plus a separate group reporting that pik3r2 is upregulated in prostate cancer tissue, is a direct target of the downregulated miR-126 there, and that restoring miR-126 suppresses proliferation and metastasis ([PMID:26677064](https://pubmed.ncbi.nlm.nih.gov/26677064/)). The latter is a small study in a low-impact venue and is reported here as corroborating direction rather than as weight.

The gain-of-function direction is settled by human genetics. Exome sequencing across megalencephaly syndromes found de novo germline or postzygotic mutations in three core PI3K-AKT components, including **one recurrent mutation in PIK3R2 in 11 unrelated families** with megalencephaly-polymicrogyria-polydactyly-hydrocephalus ([PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/)). A recurrent constitutional mutation in a regulatory subunit that produces a PI3K-pathway overgrowth phenotype is an activating mutation. PIK3R2 variation makes tissue grow more, not less.

`moderate` rather than `high` because the cancer evidence is expression-driven and leans on one laboratory, and because no large somatic cohort establishing PIK3R2 mutation frequency in tumours was retrieved.

### Haematological — not reviewed

No panel in this repository lists PIK3R2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PIK3R2 has no haematological role.

### Paediatric — TSG claimed, direction is wrong (low confidence)

Paediatric reporting calls PIK3R2 TSG and flags disruption and deletion. No paediatric *cancer* study of PIK3R2 was retrieved. What paediatric evidence exists is the opposite of a tumour suppressor: the recurrent PIK3R2 mutation of MPPH is a constitutional, activating, PI3K-pathway lesion of childhood development ([PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/)). `onco` is recorded for this group as the direction the evidence points, with low confidence because the evidence is developmental rather than oncological.

## Events

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- Increased PIK3R2 expression is frequent in cancer in TCGA data, and PIK3R2 is an oncogene — [PMID:30961830](https://pubmed.ncbi.nlm.nih.gov/30961830/)
- Lung SQCC shows increased PIK3R2 expression against low levels in normal tissue, and depleting it in high-expressing xenografts induced regression without pathway rebound — [PMID:27835880](https://pubmed.ncbi.nlm.nih.gov/27835880/)
- pik3r2 is upregulated in prostate cancer tissue, inversely correlated with miR-126, which targets it directly — [PMID:26677064](https://pubmed.ncbi.nlm.nih.gov/26677064/)

**Refuting**

- None found.

This is the flag that matches the published driver mechanism. Expression, not mutation, is how PIK3R2 is reported to act in tumours, and the one therapeutic experiment targets expression. The latest adult solid revision added it; the earlier ones, and both TSG calls, do not have it.

### missense — supporting (moderate)

Groups: adult_solid

**Supporting**

- A recurrent de novo germline or postzygotic PIK3R2 missense mutation was found in 11 unrelated MPPH families, among mutations in three core PI3K-AKT components causing megalencephaly syndromes — [PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/)

**Refuting**

- None found.

The caveat is the setting rather than the direction: this establishes that PIK3R2 missense variation activates the PI3K pathway in humans, but it does so in a constitutional overgrowth disorder. No somatic cohort reporting recurrent PIK3R2 missense in adult solid tumours was retrieved. Direction supported, frequency in cancer unknown.

### hotspot — mixed (moderate)

Groups: adult_solid

**Supporting**

- A single recurrent PIK3R2 mutation across 11 unrelated families establishes that the gene has a genuinely recurrent activating position — [PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/)

**Refuting**

- The alteration the cancer data actually show as frequent is increased PIK3R2 *expression*, not recurrent somatic mutation — [PMID:30961830](https://pubmed.ncbi.nlm.nih.gov/30961830/)

A real recurrent residue exists, so the flag is not baseless; but the recurrence is constitutional and developmental, and in tumours this gene is described as an expression-level driver. A hotspot caller run on a tumour-only assay that fires at the MPPH residue is more likely to be seeing a mosaic or germline overgrowth allele than a somatic driver, which is a different report to write.

### amplification — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No publication reporting recurrent genomic amplification of PIK3R2 as a driver was retrieved. The published route to high PIK3R2 is transcriptional and post-transcriptional — including loss of the repressing microRNA miR-126 ([PMID:26677064](https://pubmed.ncbi.nlm.nih.gov/26677064/)) — rather than copy-number gain. An amplification flag is not contradicted; it is simply unevidenced, and a panel relying on it to catch PIK3R2-high tumours will miss most of them.

### deletion — refuting (high)

Groups: adult_solid, paediatric

**Supporting**

- None found. No publication reports recurrent PIK3R2 deletion as a driver of any tumour.

**Refuting**

- PIK3R2 is an oncogene, not a tumour suppressor; its tumour-suppressor paralogue is PIK3R1 — [PMID:30961830](https://pubmed.ncbi.nlm.nih.gov/30961830/)
- Depleting PIK3R2 made lung SQCC xenografts regress — removing the gene is the therapeutic manoeuvre, not the lesion — [PMID:27835880](https://pubmed.ncbi.nlm.nih.gov/27835880/)

This is the clearest sign error in the batch. `deletion` under `likelihoodType=TSG` asserts that losing PIK3R2 drives a tumour. The published experiment shows that losing PIK3R2 shrinks one.

### truncating — refuting (high)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- The regulatory-subunit gene whose truncating lesions matter in cancer is PIK3R1, the tumour suppressor; PIK3R2 is the oncogene of the pair — [PMID:30961830](https://pubmed.ncbi.nlm.nih.gov/30961830/)

Reported under one competing adult classification only, at a TSG likelihood type. No cohort reporting recurrent truncating PIK3R2 variants in cancer was retrieved, and the mechanistic reasoning that would motivate the flag belongs to the paralogue.

### disruption — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found. No recurrent PIK3R2 structural rearrangement or fusion in cancer was retrieved.

**Refuting**

- A gene-disrupting event is a loss-of-function event, and PIK3R2 loss of function is not an oncogenic mechanism for this gene — [PMID:30961830](https://pubmed.ncbi.nlm.nih.gov/30961830/)

## Evidence against

Searched under aliases as well as the HGNC symbol: **PIK3R2**, **p85beta**, **p85β**, **p85-beta**, **MPPH**, **MPPH1**. The alias search mattered: `p85beta[Title] AND (PTEN OR tumor suppressor OR negative regulator OR p110)[Title]` is what returned the review that settles the class question ([PMID:30961830](https://pubmed.ncbi.nlm.nih.gov/30961830/)), and the MPPH literature is indexed under the syndrome rather than the symbol.

The paralogue trap was watched for in both directions. PIK3R1/p85α papers are not evidence about p85β, and in this case the two genes are reported to have *opposing* roles, so importing one onto the other inverts the conclusion — which appears to be precisely what two panels have done. Papers retrieved for "p85" that concerned p85α only were excluded; the sources cited here either name PIK3R2/p85β specifically or contrast the two isoforms explicitly.

Deliberate refuting searches: `PIK3R2[Title] AND (mutation OR mutations OR megalencephaly OR oncogenic OR cancer)[Title]` returns 63 records and `PIK3R2[Title] AND (lung OR carcinoma OR tumor OR regression)[Title]` returns 37; no publication arguing that PIK3R2 is a tumour suppressor, a passenger or a false-positive driver call was found. What was found arguing *against* the panels is cited above and is the substance of this file. The recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not apply, because the PIK3R2 cancer claim is not a recurrence claim — it is an expression and dependency claim, which is also why the `hotspot` and `amplification` flags sit awkwardly on it.

PIK3R2 was not retrieved as a driver gene from searches around the pan-cancer driver consensus ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)) or the metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)), consistent with a gene whose driver contribution is not mutational.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | The Opposing Roles of PIK3R1/p85α and PIK3R2/p85β in Cancer. *Trends in cancer* | 2019 | [PMID:30961830](https://pubmed.ncbi.nlm.nih.gov/30961830/) · [doi](https://doi.org/10.1016/j.trecan.2019.02.009) |
| 2 | Targeted depletion of PIK3R2 induces regression of lung squamous cell carcinoma. *Oncotarget* | 2016 | [PMID:27835880](https://pubmed.ncbi.nlm.nih.gov/27835880/) · [doi](https://doi.org/10.18632/oncotarget.13195) |
| 3 | De novo germline and postzygotic mutations in AKT3, PIK3R2 and PIK3CA cause a spectrum of related megalencephaly syndromes. *Nature genetics* | 2012 | [PMID:22729224](https://pubmed.ncbi.nlm.nih.gov/22729224/) · [doi](https://doi.org/10.1038/ng.2331) |
| 4 | MicroRNA‑126 inhibits proliferation and metastasis by targeting pik3r2 in prostate cancer. *Molecular medicine reports* | 2016 | [PMID:26677064](https://pubmed.ncbi.nlm.nih.gov/26677064/) · [doi](https://doi.org/10.3892/mmr.2015.4661) |
| 5 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 6 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PIK3R2",
  "hgnc_id": "",
  "aliases": [
    "p85beta",
    "p85-beta",
    "MPPH",
    "MPPH1"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "established",
  "summary": "PIK3R2 encodes p85beta and is an oncogene, not a tumour suppressor: a review written to draw the contrast states that PIK3R1 is the tumour-suppressor gene of the pair while PIK3R2 is an oncogene whose increased expression is frequent in cancer, and depleting PIK3R2 makes lung squamous cell carcinoma xenografts regress. A competing adult classification and paediatric curation nonetheless call it TSG and flag truncating, disruption and deletion - a sign error that appears to come from transferring PIK3R1's class to its paralogue.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "lung squamous cell carcinoma",
        "prostate carcinoma"
      ],
      "note": "ONCO, as adult solid curation says. PIK3R1 is the tumour-suppressor regulatory isoform; PIK3R2 is the oncogene, with increased expression frequent in cancer per TCGA. In lung SQCC, which expresses PIK3R2 highly against low normal-tissue levels, depleting it induced xenograft regression without PI3K/AKT rebound and independently of PIK3CA, KRAS or PTEN status. Moderate rather than high because the cancer evidence is expression-driven, leans on one laboratory, and no large somatic cohort establishing PIK3R2 mutation frequency was retrieved."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PIK3R2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PIK3R2 has no haematological role."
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
      "note": "Paediatric reporting calls PIK3R2 a TSG and flags disruption and deletion; no paediatric cancer study of PIK3R2 was retrieved, and the paediatric evidence that does exist points the other way - the recurrent PIK3R2 mutation of megalencephaly-polymicrogyria-polydactyly-hydrocephalus is a constitutional activating PI3K-pathway lesion of childhood development. onco is recorded as the direction of the evidence, at low confidence because that evidence is developmental rather than oncological."
    }
  ],
  "events": [
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:30961830",
        "PMID:27835880",
        "PMID:26677064"
      ],
      "refuting": [],
      "note": "The flag that matches the published driver mechanism: expression, not mutation, is how PIK3R2 is reported to act in tumours. Increased PIK3R2 expression is frequent in cancer in TCGA data, lung SQCC expresses it highly where normal tissue does not and depleting it in high-expressing xenografts induced regression without pathway rebound, and pik3r2 is upregulated in prostate cancer tissue where the repressing microRNA miR-126 targets it directly. Only the latest adult solid revision reports this event."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22729224"
      ],
      "refuting": [],
      "note": "Direction supported, frequency in cancer unknown. Exome sequencing across megalencephaly syndromes found a recurrent de novo germline or postzygotic PIK3R2 mutation in 11 unrelated MPPH families, alongside mutations in AKT3 and PIK3CA, establishing that PIK3R2 missense variation activates the PI3K-AKT pathway in humans. The setting is a constitutional overgrowth disorder; no somatic cohort reporting recurrent PIK3R2 missense in adult solid tumours was retrieved."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22729224"
      ],
      "refuting": [
        "PMID:30961830"
      ],
      "note": "A genuinely recurrent activating PIK3R2 position exists - one mutation across 11 unrelated MPPH families - so the flag is not baseless. But that recurrence is constitutional and developmental, while the alteration the cancer data show as frequent is increased expression rather than recurrent somatic mutation. A hotspot call firing at the MPPH residue in a tumour-only assay is more likely to be a mosaic or germline overgrowth allele than a somatic driver, which is a different report to write."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting recurrent genomic amplification of PIK3R2 as a driver was retrieved. The published routes to high PIK3R2 are transcriptional and post-transcriptional, including loss of the repressing microRNA miR-126, rather than copy-number gain. The flag is not contradicted, merely unevidenced - and a panel relying on it to catch PIK3R2-high tumours will miss most of them."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:30961830",
        "PMID:27835880"
      ],
      "note": "The clearest sign error in this batch: deletion under likelihoodType=TSG asserts that losing PIK3R2 drives a tumour. PIK3R2 is the oncogene of the PIK3R1/PIK3R2 pair, and the direct experiment shows that depleting PIK3R2 makes lung SQCC xenografts regress - removing the gene is the therapeutic manoeuvre, not the lesion. No publication reports recurrent PIK3R2 deletion as a driver of any tumour."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:30961830"
      ],
      "note": "Reported under one competing adult classification only, at a TSG likelihood type. The regulatory-subunit gene whose truncating lesions matter in cancer is PIK3R1, the tumour suppressor of the pair; PIK3R2 is the oncogene. No cohort reporting recurrent truncating PIK3R2 variants in cancer was retrieved, and the mechanistic reasoning that would motivate this flag belongs to the paralogue."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:30961830"
      ],
      "note": "No recurrent PIK3R2 structural rearrangement or fusion in cancer was retrieved. A gene-disrupting event is a loss-of-function event, and PIK3R2 loss of function is not an oncogenic mechanism for this gene."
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
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 3 supporting entries",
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
      "status": "listed",
      "role": "",
      "detail": "cancerhotspots v2: codon G373 q=1.38e-05; codon D557 q=1.38e-05; CIViC: 1 evidence locus/loci (p.N561)",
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
      "role": "TSG",
      "detail": "Gene Type: TSG",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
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
      "id": "PMID:30961830",
      "type": "publication",
      "title": "The Opposing Roles of PIK3R1/p85α and PIK3R2/p85β in Cancer.",
      "journal": "Trends in cancer",
      "year": 2019,
      "pmid": "30961830",
      "doi": "10.1016/j.trecan.2019.02.009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30961830/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:27835880",
      "type": "publication",
      "title": "Targeted depletion of PIK3R2 induces regression of lung squamous cell carcinoma.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "27835880",
      "doi": "10.18632/oncotarget.13195",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27835880/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:22729224",
      "type": "publication",
      "title": "De novo germline and postzygotic mutations in AKT3, PIK3R2 and PIK3CA cause a spectrum of related megalencephaly syndromes.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "22729224",
      "doi": "10.1038/ng.2331",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22729224/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26677064",
      "type": "publication",
      "title": "MicroRNA‑126 inhibits proliferation and metastasis by targeting pik3r2 in prostate cancer.",
      "journal": "Molecular medicine reports",
      "year": 2016,
      "pmid": "26677064",
      "doi": "10.3892/mmr.2015.4661",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26677064/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
    }
  ]
}
```
