# ATIC — evidence as a cancer driver

ATIC encodes the bifunctional enzyme that catalyses the last two steps of de
novo purine synthesis. It is a cancer gene for one well-established reason: the
cryptic **inv(2)(p23q35)** fuses ATIC to ALK, and the ATIC dimerisation domain
drives constitutive ALK kinase activity in ALK-positive anaplastic large cell
lymphoma. Three independent groups characterised that fusion in 2000, all
showing constitutive tyrosine phosphorylation and transformation, and a
population-based paediatric study later found ATIC to be one of the two
commonest non-NPM1 ALK partners in childhood ALCL. The problem for this
repository is **where** that evidence sits. ALCL is a lymphoma, so the fusion
evidence is haematological and paediatric — yet the received calls place it in
`adult_solid` (as a **TSG**) and `paediatric` (as ONCO), and not in the
haematological group at all. Nothing found supports
`TSG` in any setting. What adult solid tumour evidence exists points the
opposite way: ATIC *overexpression* marks poor prognosis in hepatocellular and
bladder cancer and promotes proliferation in those models, and an ATIC
polymorphism is associated with pemetrexed effectiveness and toxicity in
non-small-cell lung cancer.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO and treatment, low confidence

**The adult solid call is `tsg`, and this review found nothing supporting
that.** No
adult solid tumour cohort nominates ATIC as a tumour suppressor, there is no
recurrent truncating or deletion pattern in the literature located, and the
direct query `ATIC[Title] AND tumor suppressor` returns nothing. The functional
work runs the other way. In hepatocellular carcinoma, ATIC was the gene with
the largest hazard ratio in a multivariate autophagy-gene model, and in vitro
and in vivo experiments showed it inhibits autophagy and promotes
proliferation, invasion and metastasis through AKT/FOXO3
([PMID:34803509](https://pubmed.ncbi.nlm.nih.gov/34803509/)). In bladder
cancer, ATIC overexpression was linked to poor prognosis and chemotherapy
resistance, with the authors proposing an AMPK-mTOR-S6K1 mechanism under folate
reprogramming ([PMID:41723491](https://pubmed.ncbi.nlm.nih.gov/41723491/)).
Both are pro-tumour, so if a class is to be assigned it is `onco`, not `tsg`.

Confidence is `low`, and deliberately so, for three reasons. These are
expression-and-prognosis studies with model validation, not somatic driver
analyses; neither identifies a recurrent ATIC mutation; and both are
single-group studies of a highly expressed metabolic enzyme, which is exactly
the profile Lawrence and colleagues warn produces spurious cancer-gene calls
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). Most importantly,
**an overexpression finding maps to no event the panels flag for ATIC** —
`expression` is not set — so even taken at face value this evidence does
not justify any of the seven flags that are on.

The `treatment` class is of the **selection** kind, and it is the one adult
solid claim with a clean prospective design behind it: in a multicentre
prospective cohort of advanced NSCLC treated with pemetrexed, the ATIC
rs12995526 polymorphism was significantly associated with overall survival and
with severe chemotherapy-related adverse events, severe neutropenia and
all-grade diarrhoea ([PMID:33859051](https://pubmed.ncbi.nlm.nih.gov/33859051/)).
That is ATIC genotype changing who benefits and who is harmed by a drug —
cancer-associated in the pharmacogenomic sense the skill records as
`treatment`, not as a driver claim. Note carefully that this is a common
germline SNP, which is **not** the same thing as a pathogenic germline
predisposition variant; germline reporting remains unsupported.

### Haematological — ONCO, high confidence

This is where ATIC's cancer biology actually lives, and no panel in this
repository covers it. Three groups independently characterised ATIC-ALK in
ALK-positive ALCL in 2000: the inv(2) produces an approximately 87-kDa
cytoplasmic chimera that is constitutively tyrosine phosphorylated and converts
IL-3-dependent BaF3 cells to cytokine-independent growth, with identical fusion
junctions in all five tumours examined
([PMID:10706887](https://pubmed.ncbi.nlm.nih.gov/10706887/)); the fusion was
cloned from NPM-ALK-negative, cytoplasmic-ALK-positive cases and confirmed in a
second case ([PMID:10702393](https://pubmed.ncbi.nlm.nih.gov/10702393/)); and
expression of full-length ATIC-ALK in mouse fibroblasts gave constitutive
kinase activity, Grb2/Shc complex formation and oncogenic transformation
([PMID:10706082](https://pubmed.ncbi.nlm.nih.gov/10706082/)). A later series
found ATIC to be the partner in four of eight variant-ALK ALCL cases and
observed that ATIC-ALK lymphomas, unlike NPM1-ALK ones, consistently carry
**copy number gain of the rearranged ALK gene** — a gain of ALK, not of ATIC —
apparently compensating for the weaker transforming potential of Atic-Alk
relative to Npm1-Alk in CRISPR-engineered Ba/F3 cells
([PMID:28659337](https://pubmed.ncbi.nlm.nih.gov/28659337/)). That last paper
is the nearest thing to a qualification of the ATIC claim, and it qualifies
potency rather than validity.

### Paediatric — ONCO, moderate confidence

The paediatric `onco` call is right, and it is supported directly rather than
inherited. The NHL-BFM study group's population-based paediatric series
analysed 41 of 49 ALK-positive ALCL cases lacking nuclear ALK expression and
found ATIC to be one of the two commonest non-NPM1 partners, in 8 of 28 cases
(29%), with 5 of those 8 patients relapsing against none of nine TPM3::ALK
cases ([PMID:38279625](https://pubmed.ncbi.nlm.nih.gov/38279625/)). One of the
original fusion-defining cases was a 12-year-old girl
([PMID:10702393](https://pubmed.ncbi.nlm.nih.gov/10702393/)), and the Blood
characterisation came out of a children's research hospital
([PMID:10706887](https://pubmed.ncbi.nlm.nih.gov/10706887/)). Confidence is
`moderate` rather than `high` because the paediatric denominator is small — 8
ATIC cases — and because the entity is a lymphoma, so this arguably belongs in
the haematological group rather than, or as well as, the paediatric one.

A paediatric pharmacogenetic study is worth recording as a **negative**: in 145
children with ALL, ATIC rs2372536 had no significant effect on methotrexate
levels or toxicities, although GG carriers had a higher relapse rate in an
unadjusted comparison that did not survive survival analysis
([PMID:39991907](https://pubmed.ncbi.nlm.nih.gov/39991907/)). So the
`treatment` class recorded for adult solid tumours on pemetrexed data does
**not** carry across to paediatric methotrexate, and this row does not claim
it.

## Events

### disruption — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- inv(2)(p23q35) fuses ATIC to ALK; identical junctions in 5/5 ALCL tumours, constitutive phosphorylation, BaF3 cytokine independence. ([PMID:10706887](https://pubmed.ncbi.nlm.nih.gov/10706887/))
- ATIC-ALK cloned independently as the third mechanism of ALK activation in ALK+ ALCL. ([PMID:10702393](https://pubmed.ncbi.nlm.nih.gov/10702393/))
- Full-length ATIC-ALK in mouse fibroblasts: constitutive kinase activity, Grb2/Shc binding, oncogenic transformation. ([PMID:10706082](https://pubmed.ncbi.nlm.nih.gov/10706082/))
- ATIC the partner in 4/8 variant-ALK ALCL cases. ([PMID:28659337](https://pubmed.ncbi.nlm.nih.gov/28659337/))
- Population-based paediatric NHL-BFM series: ATIC::ALK in 8/28 non-NPM1 partner cases (29%). ([PMID:38279625](https://pubmed.ncbi.nlm.nih.gov/38279625/))

**Refuting**

- Nothing refutes the fusion. The only qualification is that Atic-Alk transforms Ba/F3 cells less efficiently than Npm1-Alk and that ATIC-ALK lymphomas need copy gain of the rearranged ALK locus to compensate — a statement about potency, not about whether the event is real. ([PMID:28659337](https://pubmed.ncbi.nlm.nih.gov/28659337/))

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. No study located reports recurrent ATIC point mutation in any tumour type; the gene's cancer role is a breakpoint, not a residue.

### missense — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. The only ATIC sequence variants with published cancer relevance are common pharmacogenetic SNPs (rs12995526, rs2372536), which are germline polymorphisms affecting drug handling rather than somatic missense drivers. ([PMID:33859051](https://pubmed.ncbi.nlm.nih.gov/33859051/))

### truncating — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. The event follows from the `tsg` call, for which no supporting evidence was located in any search; `ATIC[Title] AND tumor suppressor` returns nothing about this gene.

### amplification — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found **for ATIC**. The one copy-number finding in the ATIC literature is gain of the rearranged **ALK** gene in ATIC-ALK lymphomas, which is a different locus and must not be read as ATIC amplification. ([PMID:28659337](https://pubmed.ncbi.nlm.nih.gov/28659337/))

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. No homozygous-deletion study of ATIC was located, and the direction is at odds with the pro-tumour effect of ATIC overexpression reported in liver and bladder cancer. ([PMID:34803509](https://pubmed.ncbi.nlm.nih.gov/34803509/))

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. ATIC does have a real germline cancer-relevant literature, but it is pharmacogenetic rather than predisposing: common SNPs modify pemetrexed and methotrexate response and toxicity. ([PMID:33859051](https://pubmed.ncbi.nlm.nih.gov/33859051/), [PMID:39991907](https://pubmed.ncbi.nlm.nih.gov/39991907/)) No ATIC cancer predisposition syndrome or germline burden analysis was found, so germline reporting as a predisposition claim remains unsupported.

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | A new variant anaplastic lymphoma kinase (ALK)-fusion protein (ATIC-ALK) in a case of ALK-positive anaplastic large cell lymphoma. *Cancer Res* | 2000 | [PMID:10706082](https://pubmed.ncbi.nlm.nih.gov/10706082/) |
| 2 | ATIC-ALK: A novel variant ALK gene fusion in anaplastic large cell lymphoma resulting from the recurrent cryptic chromosomal inversion, inv(2)(p23q35). *Am J Pathol* | 2000 | [PMID:10702393](https://pubmed.ncbi.nlm.nih.gov/10702393/) · [doi](https://doi.org/10.1016/S0002-9440(10)64945-0) |
| 3 | Inv(2)(p23q35) in anaplastic large-cell lymphoma induces constitutive anaplastic lymphoma kinase (ALK) tyrosine kinase activation by fusion to ATIC, an enzyme involved in purine nucleotide biosynthesis. *Blood* | 2000 | [PMID:10706887](https://pubmed.ncbi.nlm.nih.gov/10706887/) |
| 4 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 5 | Anaplastic lymphoma kinase-positive anaplastic large cell lymphoma with the variant RNF213-, ATIC- and TPM3-ALK fusions is characterized by copy number gain of the rearranged ALK gene. *Haematologica* | 2017 | [PMID:28659337](https://pubmed.ncbi.nlm.nih.gov/28659337/) · [doi](https://doi.org/10.3324/haematol.2016.146571) |
| 6 | Genetic polymorphism in ATIC is associated with effectiveness and toxicity of pemetrexed in non-small-cell lung cancer. *Thorax* | 2021 | [PMID:33859051](https://pubmed.ncbi.nlm.nih.gov/33859051/) · [doi](https://doi.org/10.1136/thoraxjnl-2020-216504) |
| 7 | ATIC inhibits autophagy in hepatocellular cancer through the AKT/FOXO3 pathway and serves as a prognostic signature for modeling patient survival. *Int J Biol Sci* | 2021 | [PMID:34803509](https://pubmed.ncbi.nlm.nih.gov/34803509/) · [doi](https://doi.org/10.7150/ijbs.65669) |
| 8 | Variant ALK-fusion positive anaplastic large cell lymphoma (ALCL): A population-based paediatric study of the NHL-BFM study group. *Br J Haematol* | 2024 | [PMID:38279625](https://pubmed.ncbi.nlm.nih.gov/38279625/) · [doi](https://doi.org/10.1111/bjh.19308) |
| 9 | The impact of genetic variations in FPGS, MTHFR, and ATIC on methotrexate response among pediatric patients with acute lymphoblastic leukemia. *Pharmacogenet Genomics* | 2025 | [PMID:39991907](https://pubmed.ncbi.nlm.nih.gov/39991907/) · [doi](https://doi.org/10.1097/FPC.0000000000000563) |
| 10 | ATIC facilitates the malignant progression of bladder cancer by modulating AMPK-mTOR-S6K1 axis under folate reprogramming. *J Transl Med* | 2026 | [PMID:41723491](https://pubmed.ncbi.nlm.nih.gov/41723491/) · [doi](https://doi.org/10.1186/s12967-026-07830-x) |

Two of the 2000 papers (PMID:10706082, PMID:10706887) predate routine DOI
assignment in PubMed and the API returned no DOI for either; the PubMed link is
given instead.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ATIC",
  "hgnc_id": "HGNC:794",
  "aliases": [
    "AICAR",
    "AICARFT",
    "HEL-S-70p",
    "IMPCHASE",
    "PURH"
  ],
  "aliases_source": "NCBI Gene GeneID:471, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ATIC is an established cancer gene through one mechanism only: the inv(2)(p23q35) ATIC-ALK fusion that drives ALK-positive anaplastic large cell lymphoma, confirmed by three independent 2000 characterisations and found in 29% of non-NPM1 ALK-partner cases in a population-based paediatric series. A tumour-suppressor call for adult solid tumours has no support; what adult solid evidence exists is pro-tumour overexpression plus a pemetrexed pharmacogenetic association.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "hepatocellular carcinoma",
        "bladder cancer",
        "non-small-cell lung cancer"
      ],
      "note": "The adult solid TSG call is contradicted: ATIC overexpression promotes proliferation and marks poor prognosis in liver and bladder cancer, so any class here is onco, and the treatment role is of the selection kind via the rs12995526 pemetrexed effectiveness and toxicity association in NSCLC. Confidence is low because these are expression and pharmacogenetic studies rather than somatic driver analyses, and an overexpression finding maps to no coding-variant event."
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
        "ALK-positive anaplastic large cell lymphoma"
      ],
      "note": "The gene's real cancer evidence sits here and no panel in this repository covers it: three independent groups showed ATIC-ALK is constitutively active and transforming, and a later series found ATIC in half of variant-ALK ALCL cases examined."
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
        "ALK-positive anaplastic large cell lymphoma"
      ],
      "note": "The paediatric ONCO call is supported directly by the population-based NHL-BFM paediatric series, where ATIC was one of the two commonest non-NPM1 ALK partners at 8 of 28 cases; confidence is moderate because that denominator is small and the entity is a lymphoma rather than a paediatric solid tumour."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:10706887",
        "PMID:10702393",
        "PMID:10706082",
        "PMID:28659337",
        "PMID:38279625"
      ],
      "refuting": [],
      "note": "A breakpoint in ATIC is the gene's one well-evidenced cancer event, producing a constitutively active cytoplasmic ATIC-ALK chimera that transforms BaF3 cells and mouse fibroblasts. Three independent 2000 reports plus a population-based paediatric series establish recurrence. The only qualification is potency, since Atic-Alk transforms less efficiently than Npm1-Alk and the lymphomas carry compensatory gain of the rearranged ALK locus."
    },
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
      "note": "No study located reports recurrent somatic ATIC point mutation in any tumour type. The gene's cancer mechanism is a fusion breakpoint rather than a residue."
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
      "note": "The only ATIC sequence variants with published cancer relevance are common pharmacogenetic germline SNPs affecting antifolate handling, not somatic missense drivers. No somatic missense analysis of ATIC was located."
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
      "note": "Nothing found testing nonsense or splice variants in ATIC. The flag follows from a TSG call that no search in this review could support."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No ATIC copy-number gain study was located. The one copy-number result in this literature is gain of the rearranged ALK gene in ATIC-ALK lymphomas, which is a different locus and should not be read as ATIC amplification."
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
      "note": "No homozygous-deletion study of ATIC was found. The direction also sits awkwardly against the pro-tumour effect reported for ATIC overexpression in liver and bladder cancer."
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
      "note": "ATIC has a real germline literature but it is pharmacogenetic, not predisposing: common SNPs modify pemetrexed and methotrexate response and toxicity. No ATIC cancer predisposition syndrome or germline burden analysis was located, so the flag as a predisposition claim is unsupported."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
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
      "id": "PMID:10706082",
      "type": "publication",
      "title": "A new variant anaplastic lymphoma kinase (ALK)-fusion protein (ATIC-ALK) in a case of ALK-positive anaplastic large cell lymphoma.",
      "journal": "Cancer research",
      "year": 2000,
      "pmid": "10706082",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10706082/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:10702393",
      "type": "publication",
      "title": "ATIC-ALK: A novel variant ALK gene fusion in anaplastic large cell lymphoma resulting from the recurrent cryptic chromosomal inversion, inv(2)(p23q35).",
      "journal": "The American journal of pathology",
      "year": 2000,
      "pmid": "10702393",
      "doi": "10.1016/S0002-9440(10)64945-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10702393/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:10706887",
      "type": "publication",
      "title": "Inv(2)(p23q35) in anaplastic large-cell lymphoma induces constitutive anaplastic lymphoma kinase (ALK) tyrosine kinase activation by fusion to ATIC, an enzyme involved in purine nucleotide biosynthesis.",
      "journal": "Blood",
      "year": 2000,
      "pmid": "10706887",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10706887/",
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
      "id": "PMID:28659337",
      "type": "publication",
      "title": "Anaplastic lymphoma kinase-positive anaplastic large cell lymphoma with the variant RNF213-, ATIC- and TPM3-ALK fusions is characterized by copy number gain of the rearranged ALK gene.",
      "journal": "Haematologica",
      "year": 2017,
      "pmid": "28659337",
      "doi": "10.3324/haematol.2016.146571",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28659337/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33859051",
      "type": "publication",
      "title": "Genetic polymorphism in ATIC is associated with effectiveness and toxicity of pemetrexed in non-small-cell lung cancer.",
      "journal": "Thorax",
      "year": 2021,
      "pmid": "33859051",
      "doi": "10.1136/thoraxjnl-2020-216504",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33859051/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34803509",
      "type": "publication",
      "title": "ATIC inhibits autophagy in hepatocellular cancer through the AKT/FOXO3 pathway and serves as a prognostic signature for modeling patient survival.",
      "journal": "International journal of biological sciences",
      "year": 2021,
      "pmid": "34803509",
      "doi": "10.7150/ijbs.65669",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34803509/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38279625",
      "type": "publication",
      "title": "Variant ALK-fusion positive anaplastic large cell lymphoma (ALCL): A population-based paediatric study of the NHL-BFM study group.",
      "journal": "British journal of haematology",
      "year": 2024,
      "pmid": "38279625",
      "doi": "10.1111/bjh.19308",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38279625/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39991907",
      "type": "publication",
      "title": "The impact of genetic variations in FPGS , MTHFR , and ATIC on methotrexate response among pediatric patients with acute lymphoblastic leukemia.",
      "journal": "Pharmacogenetics and genomics",
      "year": 2025,
      "pmid": "39991907",
      "doi": "10.1097/FPC.0000000000000563",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39991907/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41723491",
      "type": "publication",
      "title": "ATIC facilitates the malignant progression of bladder cancer by modulating AMPK-mTOR-S6K1 axis under folate reprogramming.",
      "journal": "Journal of translational medicine",
      "year": 2026,
      "pmid": "41723491",
      "doi": "10.1186/s12967-026-07830-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41723491/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
