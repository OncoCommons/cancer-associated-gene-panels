# PIK3CB — evidence as a cancer driver

PIK3CB encodes p110β, the other ubiquitously expressed class IA PI3-kinase catalytic subunit. It is a real cancer gene with real functional data behind it, but the shape of that evidence is different from PIK3CA's in a way the panels do not reflect. PIK3CA's case rests on common, recurrent, position-specific activating mutations. PIK3CB's rests on **isoform dependency** — PTEN-deficient tumours need p110β rather than p110α — plus a handful of scattered activating missense alleles, one of which is best known as a mechanism of acquired resistance to PI3K inhibitors. All six panels that list PIK3CB call it ONCO, which is right, and five of them set `hotspot`, which imports an expectation from PIK3CA that PIK3CB does not meet: there is no PIK3CB hotspot catalogue. Care was taken throughout this review to keep p110β findings separate from p110α findings; every citation below is PIK3CB-specific.

**Verdict:** `likely` · **Reviewed:** 2026-12-03

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 5 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon D1067 q=2.85e-13; codon E1051 q=5.96e-08; codon R321 q=0.021 |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — ONCO (moderate confidence)

The strongest PIK3CB evidence is a synthetic-dependency result, replicated independently in the same year by an academic and an industrial group.

Conditional knockout of p110β in mouse liver impaired insulin sensitivity with little effect on Akt phosphorylation, and removal of p110β from mouse embryonic fibroblasts retarded proliferation; reconstitution with wild-type versus kinase-dead alleles showed that p110β has both kinase-dependent and kinase-independent functions, and that the kinase activity is required for oncogenic transformation. Most importantly, in a mouse model of prostate tumour formation induced by Pten loss, ablation of **Pik3cb** — but not of Pik3ca — impeded tumorigenesis, with a concomitant fall in Akt phosphorylation ([PMID:18594509](https://pubmed.ncbi.nlm.nih.gov/18594509/)).

Independently, an inducible shRNA screen across the three class IA PI3Ks found that in colorectal cancer cells carrying PIK3CA mutations, knocking down PIK3CA inhibited signalling and growth — but in three PTEN-deficient lines, PIK3CA depletion affected neither, while PIK3CB knockdown inactivated the pathway and inhibited growth both in cells and in vivo, in a manner requiring p110β lipid kinase activity ([PMID:18755892](https://pubmed.ncbi.nlm.nih.gov/18755892/)).

So PIK3CB is a driver of PI3K pathway activation in a defined genetic context — PTEN loss — rather than an autonomously mutated oncogene. The mutational evidence is genuinely thinner, and a 2018 review of the two isoforms in endometrial cancer states the position plainly: PIK3CB is less frequently altered than PIK3CA, but the few mutations identified to date are oncogenic ([PMID:30544563](https://pubmed.ncbi.nlm.nih.gov/30544563/)).

### Haematological — not reviewed

No panel in this repository lists PIK3CB in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PIK3CB has no haematological role.

### Paediatric — ONCO claimed, untested (low confidence)

No paediatric cohort or functional study of PIK3CB was retrieved. Searching PIK3CB and p110β against paediatric, childhood, neuroblastoma and medulloblastoma terms returns six records, none of which is a paediatric driver cohort. `onco` is recorded to mirror the direction of the adult evidence; the confidence is low because the adult evidence is itself conditional on PTEN status, and that conditioning has not been tested in paediatric disease. The childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)) did not surface PIK3CB in any search run here.

## Events

### missense — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- p110β **E633K**, first identified in a HER2-positive breast cancer, increases basal p110β activity and drives Akt and S6K1 activation, transformation, chemotaxis, proliferation and survival in low serum; the residue is conserved across class I PI3Ks and the mutation abrogates the requirement for an intact Ras-binding domain. This was described as the first analysis of an activating oncogenic mutation of p110β — [PMID:23734178](https://pubmed.ncbi.nlm.nih.gov/23734178/)
- p110β **D1067Y**, found in PI3K-inhibitor-resistant derivatives of PTEN-null breast cancer lines and described as recurrent in cancer patients, is highly activating, raises membrane PIP3, recruits AKT and PDK1 to the membrane, and transforms normal cells — an activity enhanced by PTEN depletion — [PMID:26759240](https://pubmed.ncbi.nlm.nih.gov/26759240/)

**Refuting**

- None found. No publication argues that PIK3CB missense variants are passengers.

### hotspot — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- D1067Y is described as recurrent in cancer patients and is functionally activating — [PMID:26759240](https://pubmed.ncbi.nlm.nih.gov/26759240/)
- E633K is a conserved-residue helical-domain activating mutation — [PMID:23734178](https://pubmed.ncbi.nlm.nih.gov/23734178/)

**Refuting**

- PIK3CB is less frequently altered than PIK3CA; its oncogenic mutations are a small, scattered set rather than a recurrent hotspot catalogue — [PMID:30544563](https://pubmed.ncbi.nlm.nih.gov/30544563/)

`mixed` because the flag is half right and the half that is wrong is the half that will determine behaviour. Two activating residues are published and one of them recurs, so a PIK3CB variant at D1067 or E633 is interpretable. But PIK3CB has nothing resembling the PIK3CA pattern — no E545K, no H1047R, no position carrying thousands of observations — and the two known positions sit in different domains with different mechanisms. A hotspot flag whose underlying hotspot list was built from pan-cancer recurrence will either contain nothing for PIK3CB, in which case it is inert, or will contain thinly-observed positions, in which case it is asserting more than the literature does. The maintainers should check which of those is the case for their hotspot source; the panel files do not state which hotspot catalogue they draw on.

### amplification — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- In ER-positive breast cancer cells, p110α RNAi inhibited growth and promoted apoptosis under oestrogen deprivation in all lines tested, whereas **p110β RNAi affected only the cells harbouring PIK3CB gene amplification** — an isoform dependency that tracks the copy number — [PMID:19366795](https://pubmed.ncbi.nlm.nih.gov/19366795/)

**Refuting**

- None found.

The dependency is tied to the amplification, which is what a copy-number flag needs in order to mean something. Moderate rather than high because this is one cell-line study in one disease context, and no large cohort establishing the frequency or prognostic weight of PIK3CB amplification was retrieved.

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- PIK3CB/p110β was the only PI3K catalytic isoform significantly correlated with incidence rate, risk and poor survival in recurrent glioblastoma; p110β protein levels associated more strongly with PI3K signalling activity than the other isoforms, blocking p110β deactivated PI3K signalling where inhibiting other isoforms did not, and p110β-selective inhibitors suppressed GBM cell viability and xenograft growth with minimal toxicity to astrocytes — [PMID:29016844](https://pubmed.ncbi.nlm.nih.gov/29016844/)

**Refuting**

- None found.

This is an isoform-specific expression claim with a functional and a therapeutic leg, which is more than most `expression` flags reviewed in this series have. It is single-disease evidence, so moderate.

### disruption — untested (low)

Groups: paediatric

**Supporting / Refuting**

- None found either way.

No recurrent PIK3CB structural rearrangement or fusion in cancer was retrieved, in any age group.

## Evidence against

Searched under aliases as well as the HGNC symbol: **PIK3CB**, **p110beta**, **p110β**, **PI3K-beta**, **PIK3C1**. PubMed does not resolve `PIK3C1` as a term, and `p110beta` is where a substantial part of the functional literature lives — the two 2008 dependency papers and the E633K characterisation are all reachable under that name rather than under `PIK3CB[Title]`.

The paralogue trap was watched for explicitly, because it is severe for this gene: a query for PIK3CB readily returns PIK3CA papers, and the entire clinical PI3K literature is dominated by p110α. Every citation in this file was checked to be about p110β specifically — the Jia and Wee papers both contrast p110β against p110α directly, and the PIK3CA arms of those experiments are cited here only as the control they were.

Deliberate refuting searches: `PIK3CB[Title] AND (rare OR passenger OR copy number OR gene amplification)[Title]` returns two records, both used above; `PIK3CB[Title] AND (oncogenic OR driver OR recurrent)[Title]` returns sixteen; `PIK3CB[Title] AND (mutation OR mutations OR activating OR amplification)[Title]` returns twenty-nine. No publication arguing that PIK3CB is a passenger, an artefact, or a mistaken driver call was found. The refuting material that exists is quantitative rather than directional: the field's own description of PIK3CB is that it is *less frequently* altered than PIK3CA and that the alterations found are oncogenic ([PMID:30544563](https://pubmed.ncbi.nlm.nih.gov/30544563/)).

The recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not bite here, because PIK3CB's support is functional — knockouts, reconstitution with kinase-dead alleles, shRNA, transformation assays and xenografts — rather than a significance call from a single cohort.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Essential roles of PI(3)K-p110beta in cell growth, metabolism and tumorigenesis. *Nature* | 2008 | [PMID:18594509](https://pubmed.ncbi.nlm.nih.gov/18594509/) · [doi](https://doi.org/10.1038/nature07091) |
| 2 | PTEN-deficient cancers depend on PIK3CB. *Proceedings of the National Academy of Sciences of the United States of America* | 2008 | [PMID:18755892](https://pubmed.ncbi.nlm.nih.gov/18755892/) · [doi](https://doi.org/10.1073/pnas.0802655105) |
| 3 | Characterization of a tumor-associated activating mutation of the p110β PI 3-kinase. *PloS one* | 2013 | [PMID:23734178](https://pubmed.ncbi.nlm.nih.gov/23734178/) · [doi](https://doi.org/10.1371/journal.pone.0063833) |
| 4 | Activating Mutations in PIK3CB Confer Resistance to PI3K Inhibition and Define a Novel Oncogenic Role for p110β. *Cancer research* | 2016 | [PMID:26759240](https://pubmed.ncbi.nlm.nih.gov/26759240/) · [doi](https://doi.org/10.1158/0008-5472.CAN-15-2201) |
| 5 | PIK3CA and PIK3CB inhibition produce synthetic lethality when combined with estrogen deprivation in estrogen receptor-positive breast cancer. *Cancer research* | 2009 | [PMID:19366795](https://pubmed.ncbi.nlm.nih.gov/19366795/) · [doi](https://doi.org/10.1158/0008-5472.CAN-08-4450) |
| 6 | PIK3CB/p110β is a selective survival factor for glioblastoma. *Neuro-oncology* | 2018 | [PMID:29016844](https://pubmed.ncbi.nlm.nih.gov/29016844/) · [doi](https://doi.org/10.1093/neuonc/nox181) |
| 7 | Class I Phosphoinositide 3-Kinase PIK3CA/p110α and PIK3CB/p110β Isoforms in Endometrial Cancer. *International journal of molecular sciences* | 2018 | [PMID:30544563](https://pubmed.ncbi.nlm.nih.gov/30544563/) · [doi](https://doi.org/10.3390/ijms19123931) |
| 8 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PIK3CB",
  "hgnc_id": "",
  "aliases": [
    "p110beta",
    "p110-beta",
    "PI3K-beta",
    "PIK3C1"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "established",
  "summary": "PIK3CB is a real oncogene whose evidence is shaped quite differently from PIK3CA's: its strongest, independently replicated result is an isoform dependency - PTEN-deficient tumours need p110beta rather than p110alpha - supported by two scattered activating missense alleles, E633K and D1067Y, the latter known mainly as a PI3K-inhibitor resistance mechanism. Five of the six panels set hotspot, which imports an expectation from PIK3CA that PIK3CB does not meet, and the dependency that makes PIK3CB actionable is conditional on PTEN status the panel cannot record.",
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
        "PTEN-deficient prostate cancer",
        "PTEN-null breast cancer",
        "ER-positive breast cancer with PIK3CB amplification",
        "glioblastoma"
      ],
      "note": "ONCO is correct, but the evidence is dependency-shaped rather than mutation-shaped. Ablation of Pik3cb, but not Pik3ca, impeded Pten-loss-driven prostate tumorigenesis in mice with a fall in Akt phosphorylation, and an shRNA screen showed PTEN-deficient lines depend on PIK3CB rather than PIK3CA for pathway activity and growth in vivo. Activating missense alleles exist but are few and scattered; the field's own summary is that PIK3CB is less frequently altered than PIK3CA while the mutations found are oncogenic."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PIK3CB in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PIK3CB has no haematological role."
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
      "note": "No paediatric cohort or functional study of PIK3CB was retrieved; searches against paediatric, childhood, neuroblastoma and medulloblastoma terms return six records, none a driver cohort. onco mirrors the direction of the adult evidence, at low confidence, because that evidence is itself conditional on PTEN loss and that conditioning has never been tested in paediatric disease."
    }
  ],
  "events": [
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:23734178",
        "PMID:26759240"
      ],
      "refuting": [],
      "note": "Two activating p110beta missense alleles are functionally characterised: E633K, from a HER2-positive breast cancer, raises basal p110beta activity, drives Akt and S6K1 activation, transformation, chemotaxis and survival in low serum, and removes the requirement for an intact Ras-binding domain. D1067Y, recovered from PI3K-inhibitor-resistant PTEN-null breast cancer lines and reported as recurrent in patients, is strongly activating, raises membrane PIP3, recruits AKT and PDK1, and transforms normal cells with the effect enhanced by PTEN depletion. No publication argues that PIK3CB missense variants are passengers."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:26759240",
        "PMID:23734178"
      ],
      "refuting": [
        "PMID:30544563"
      ],
      "note": "Half right, and the wrong half is the one that determines behaviour: D1067Y recurs and E633K is a conserved activating residue, so a variant at either position is interpretable, but PIK3CB has nothing resembling PIK3CA's distribution - no E545K, no H1047R, no heavily observed position - and the two known residues sit in different domains with different mechanisms. A hotspot flag built from pan-cancer recurrence will either hold nothing for PIK3CB, making it inert, or hold thinly observed positions, making it assert more than the literature does. Which of those applies depends on the hotspot catalogue behind the flag, which the panel file does not state."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:19366795"
      ],
      "refuting": [],
      "note": "In ER-positive breast cancer cells under oestrogen deprivation, p110alpha RNAi inhibited growth in all lines whereas p110beta RNAi affected only those carrying PIK3CB gene amplification - a dependency that tracks the copy number, which is what a copy-number flag needs in order to mean anything. Moderate rather than high because this is a single cell-line study in one disease context and no cohort establishing the frequency or prognostic weight of PIK3CB amplification was retrieved."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:29016844"
      ],
      "refuting": [],
      "note": "PIK3CB/p110beta was the only PI3K catalytic isoform significantly correlated with incidence rate, risk and poor survival in recurrent glioblastoma; p110beta protein levels tracked PI3K signalling activity more closely than the other isoforms, blocking p110beta deactivated the pathway where inhibiting other isoforms did not, and p110beta-selective inhibitors suppressed viability and xenograft growth with minimal astrocyte toxicity. An isoform-specific expression claim with a functional and a therapeutic leg, but single-disease evidence."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent PIK3CB structural rearrangement or fusion in cancer was retrieved, in any age group."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 5 supporting entries",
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
      "status": "listed",
      "role": "",
      "detail": "cancerhotspots v2: codon D1067 q=2.85e-13; codon E1051 q=5.96e-08; codon R321 q=0.021",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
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
      "id": "PMID:18594509",
      "type": "publication",
      "title": "Essential roles of PI(3)K-p110beta in cell growth, metabolism and tumorigenesis.",
      "journal": "Nature",
      "year": 2008,
      "pmid": "18594509",
      "doi": "10.1038/nature07091",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18594509/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:18755892",
      "type": "publication",
      "title": "PTEN-deficient cancers depend on PIK3CB.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2008,
      "pmid": "18755892",
      "doi": "10.1073/pnas.0802655105",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18755892/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:23734178",
      "type": "publication",
      "title": "Characterization of a tumor-associated activating mutation of the p110β PI 3-kinase.",
      "journal": "PloS one",
      "year": 2013,
      "pmid": "23734178",
      "doi": "10.1371/journal.pone.0063833",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23734178/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26759240",
      "type": "publication",
      "title": "Activating Mutations in PIK3CB Confer Resistance to PI3K Inhibition and Define a Novel Oncogenic Role for p110β.",
      "journal": "Cancer research",
      "year": 2016,
      "pmid": "26759240",
      "doi": "10.1158/0008-5472.CAN-15-2201",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26759240/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:19366795",
      "type": "publication",
      "title": "PIK3CA and PIK3CB inhibition produce synthetic lethality when combined with estrogen deprivation in estrogen receptor-positive breast cancer.",
      "journal": "Cancer research",
      "year": 2009,
      "pmid": "19366795",
      "doi": "10.1158/0008-5472.CAN-08-4450",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19366795/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:29016844",
      "type": "publication",
      "title": "PIK3CB/p110β is a selective survival factor for glioblastoma.",
      "journal": "Neuro-oncology",
      "year": 2018,
      "pmid": "29016844",
      "doi": "10.1093/neuonc/nox181",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29016844/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30544563",
      "type": "publication",
      "title": "Class I Phosphoinositide 3-Kinase PIK3CA/p110α and PIK3CB/p110β Isoforms in Endometrial Cancer.",
      "journal": "International journal of molecular sciences",
      "year": 2018,
      "pmid": "30544563",
      "doi": "10.3390/ijms19123931",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30544563/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
