# ARHGAP35 — evidence as a cancer driver

ARHGAP35 encodes p190A RhoGAP, the principal GTPase-activating protein for RhoA, at 19q13.3. It is a long gene, which makes it exactly the kind of candidate that Lawrence 2013 warned reaches statistical significance by artefact — so this review tested that explicitly. It survives the test: the strongest evidence is not a recurrence statistic but a direct functional screen in which 124 tumour-derived ARHGAP35 variants were assayed and 55 of them abolished RhoGAP activity, in a gene mutated in 20.2% of 509 TCGA endometrial carcinomas. Independent mouse work shows p190RhoGAP suppresses PDGF-induced glioma. The adult TSG call is therefore well founded. The problems are elsewhere: the mutations sit at 126 distinct positions, which contradicts hotspot reporting; and the haematological and paediatric calls have, as far as this search can tell, no primary literature at all behind them.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Aliases searched

| Alias | Searched | Result |
| --- | --- | --- |
| ARHGAP35 (HGNC) | yes | the endometrial, gastric and colorectal mutation literature |
| GRLF1, GRF-1 | yes | nothing additional in the cancer literature; mostly older transcription-factor-era papers |
| p190RhoGAP | yes | the mouse glioma tumour-suppressor paper and much signalling work |
| p190A / P190-A / p190ARhoGAP | yes | the Hippo-pathway tumour-suppressor mechanism paper |

Alias list from NCBI Gene GeneID:2909, read 2026-12-08. **Read-across caution**: the p190 RhoGAPs are a two-member family and ARHGAP5 is p190B — a 2022 paper on GnRH neuronal development covers both and was checked rather than assumed. ARHGAP26 (GRAF) is a different gene at 5q31 and its myeloid literature is not evidence about ARHGAP35.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 4 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 10 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO/TSG | Gene Type: ONCOGENE_AND_TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — TSG, moderate confidence

The key study analysed the 509 endometrial carcinomas in TCGA, found 108 carrying 152 ARHGAP35 mutations at 126 different positions (20.2% of samples), and then tested 124 of those variants for effect on Gα13-mediated Rho and AP-1 activation. Fifty-five impaired RhoGAP activity: 23 nonsense, 15 frameshift, 15 missense and two in-frame deletions ([PMID:36257976](https://pubmed.ncbi.nlm.nih.gov/36257976/)). This matters for two reasons. It replaces a recurrence argument with a mechanism argument, which is the right answer to the Lawrence 2013 objection ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). And the mechanism it establishes is **loss of function** — the variants destroy GAP activity and thereby *increase* Rho signalling. That is a tumour-suppressor mechanism, even though the paper's own abstract reaches for the phrase "oncogenic driver gene"; a reader skimming the abstract could easily take away the wrong class. The panels' TSG call is right and the paper supports it despite its own wording.

Older and independent work points the same way. Retroviral p190RhoGAP overexpression blocked proliferation and reduced oligodendroglioma incidence in mice, and the vector insertion site in 3 of 50 PDGF-induced gliomas fell inside the p190RhoGAP gene — a loss-of-function selection event ([PMID:12600941](https://pubmed.ncbi.nlm.nih.gov/12600941/)). Mechanistically, p190A RhoGAP's tumour-suppressor function runs through Hippo signalling with p120 RasGAP and ZO-2 ([PMID:37995182](https://pubmed.ncbi.nlm.nih.gov/37995182/)). Outside endometrial cancer the mutation frequency is low: a dedicated screen in gastric and colorectal cancer reports exactly that in its title ([PMID:28176259](https://pubmed.ncbi.nlm.nih.gov/28176259/)), which is why this row is moderate rather than high confidence, and why a curator should expect most ARHGAP35 calls outside endometrial and glial tumours to be hard to interpret.

The germline class is unsupported. Germline ARHGAP35 variants do exist and are published — but as a cause of developmental eye phenotypes, not cancer predisposition ([PMID:36450800](https://pubmed.ncbi.nlm.nih.gov/36450800/)).

### Haematological — no driver role found, low confidence

This group was reviewed, not skipped, and came up empty. Searching ARHGAP35 against leukaemia, lymphoma and myelodysplastic terms returns four papers, and all four use p190RhoGAP as a *downstream signalling component*: a target of the TEL/ARG fusion kinase, a Rho regulator in BCR-ABL-expressing cells, a Wnt5a effector in intestinal epithelium. None nominates ARHGAP35 as a driver in a haematological cohort. The haematological TSG call is a statistical inference from cohort mutation data rather than an experimental result ([PMID:32778778](https://pubmed.ncbi.nlm.nih.gov/32778778/)), and nothing in the published haematological literature corroborates it. Recorded as `none` — reviewed, no driver role found — rather than as an unreviewed gap.

### Paediatric — no driver role found, low confidence

Also reviewed and also empty. Searching ARHGAP35 with paediatric, childhood, neuroblastoma, rhabdomyosarcoma and medulloblastoma returns eleven papers, of which the cancer-relevant ones are the adult-tumour mechanism work already cited; the rest concern developmental eye phenotypes, hypogonadotropic hypogonadism, phosphoproteomics and glioma cell lines. A paediatric TSG call with truncating, disruption and deletion reporting is, on the evidence found here, an adult call carried across, which is exactly the pattern this review is meant to catch. Paediatric tumours carry far fewer coding drivers than adult ones, so an unreplicated carry-over from the adult setting is the expected failure mode and is what this row records.

## Events

### hotspot — refuting (moderate)

Groups: adult_solid, haematological

**Supporting**

- None found.

**Refuting**

- 152 ARHGAP35 mutations in TCGA endometrial carcinoma fall at 126 different positions — dispersion, not recurrence at a site. ([PMID:36257976](https://pubmed.ncbi.nlm.nih.gov/36257976/))

### missense — supporting (moderate)

Groups: adult_solid, haematological

**Supporting**

- 15 tumour-derived missense variants directly assayed and shown to impair RhoGAP activity. ([PMID:36257976](https://pubmed.ncbi.nlm.nih.gov/36257976/))

**Refuting**

- None found.

### truncating — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- 23 nonsense and 15 frameshift tumour-derived variants abolish RhoGAP activity. ([PMID:36257976](https://pubmed.ncbi.nlm.nih.gov/36257976/))
- Mutation of ARHGAP35 as a candidate tumour suppressor confirmed, at low frequency, in gastric and colorectal cancer. ([PMID:28176259](https://pubmed.ncbi.nlm.nih.gov/28176259/))

**Refuting**

- None found. Searched the gene and its aliases with `passenger`, `false positive`, `reappraisal`, `revisited` and `controversy`; no hits. The Lawrence 2013 artefact argument was tested and does not apply, because the support is a functional assay rather than a recurrence p-value ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### disruption — supporting (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Retroviral insertion within the p190RhoGAP gene body recovered in 3 of 50 PDGF-induced mouse gliomas. ([PMID:12600941](https://pubmed.ncbi.nlm.nih.gov/12600941/))

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- None found at the focal gene level. The nearest observation is that 19q13.3, the locus encoding p190RhoGAP, is deleted in 50–80% of oligodendrogliomas — a regional loss encompassing many genes ([PMID:12600941](https://pubmed.ncbi.nlm.nih.gov/12600941/)).

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found; the established mechanism is loss of GAP activity, which amplification would not produce.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. Germline ARHGAP35 disruption is published, but the phenotype is developmental eye disease rather than cancer predisposition ([PMID:36450800](https://pubmed.ncbi.nlm.nih.gov/36450800/)); a title-restricted search pairing ARHGAP35 with germline, predisposition or hereditary returned nothing.

## Sources

Resolved through PubMed on 2026-12-08.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Tumor-derived ARHGAP35 mutations enhance the Gα13-Rho signaling axis in human endometrial cancer. *Cancer Gene Ther* | 2023 | [PMID:36257976](https://pubmed.ncbi.nlm.nih.gov/36257976/) · [doi](https://doi.org/10.1038/s41417-022-00547-1) |
| 2 | Low Frequent Mutation of ARHGAP35, a Candidate Tumor Suppressor Gene, in Gastric and Colorectal Cancers. *Pathol Oncol Res* | 2018 | [PMID:28176259](https://pubmed.ncbi.nlm.nih.gov/28176259/) · [doi](https://doi.org/10.1007/s12253-017-0208-4) |
| 3 | p190RhoGAP can act to inhibit PDGF-induced gliomas in mice: a putative tumor suppressor encoded on human chromosome 19q13.3. *Genes Dev* | 2003 | [PMID:12600941](https://pubmed.ncbi.nlm.nih.gov/12600941/) · [doi](https://doi.org/10.1101/gad.1040003) |
| 4 | p120 RasGAP and ZO-2 are essential for Hippo signaling and tumor-suppressor function mediated by p190A RhoGAP. *Cell Rep* | 2023 | [PMID:37995182](https://pubmed.ncbi.nlm.nih.gov/37995182/) · [doi](https://doi.org/10.1016/j.celrep.2023.113486) |
| 5 | ARHGAP35 is a novel factor disrupted in human developmental eye phenotypes. *Eur J Hum Genet* | 2023 | [PMID:36450800](https://pubmed.ncbi.nlm.nih.gov/36450800/) · [doi](https://doi.org/10.1038/s41431-022-01246-z) |
| 6 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 7 | A compendium of mutational cancer driver genes. *Nat Rev Cancer* | 2020 | [PMID:32778778](https://pubmed.ncbi.nlm.nih.gov/32778778/) · [doi](https://doi.org/10.1038/s41568-020-0290-x) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ARHGAP35",
  "hgnc_id": "HGNC:4591",
  "aliases": [
    "GRLF1",
    "GRF-1",
    "p190RhoGAP",
    "p190A",
    "P190-A",
    "p190ARhoGAP"
  ],
  "aliases_source": "NCBI Gene GeneID:2909, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ARHGAP35 (p190A RhoGAP) is mutated in about 20% of TCGA endometrial carcinomas, and a systematic functional test showed 55 of 124 tumour-derived variants destroy its RhoGAP activity, which together with mouse glioma work supports a loss-of-function tumour-suppressor role in adult solid tumours. The haematological and paediatric calls have no primary literature behind them, and the mutations are spread across 126 distinct positions, so hotspot reporting is contradicted.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "endometrial carcinoma",
        "glioma",
        "gastric carcinoma",
        "colorectal carcinoma"
      ],
      "note": "A 20.2% mutation frequency in 509 TCGA endometrial carcinomas combined with a functional assay showing that 55 of 124 tumour-derived variants abolish RhoGAP activity supports the TSG call, and mouse PDGF-glioma work independently shows p190RhoGAP suppresses tumour formation; the germline class here has no cancer predisposition cohort behind it."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Searched ARHGAP35, GRLF1 and p190RhoGAP against leukaemia, lymphoma and myelodysplastic terms and found only signalling papers in which p190RhoGAP is a downstream target of BCR-ABL or TEL/ARG, with no cohort nominating ARHGAP35 as a driver, so the haematological TSG call rests on statistical inference rather than any published study."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Searching ARHGAP35 against paediatric, childhood, neuroblastoma, rhabdomyosarcoma and medulloblastoma returned only developmental-phenotype and signalling papers; the paediatric TSG call with truncating, disruption and deletion reporting appears to be carried over from the adult setting with no paediatric cohort behind it."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:36257976"
      ],
      "note": "The 108 mutated TCGA endometrial carcinomas carry 152 mutations at 126 different positions within ARHGAP35, which is dispersion rather than recurrence at a site. Nothing found here nominates an ARHGAP35 hotspot codon."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:36257976"
      ],
      "refuting": [],
      "note": "Fifteen tumour-derived missense variants were shown to impair ARHGAP35 RhoGAP activity in a direct functional assay, alongside 23 nonsense, 15 frameshift and two in-frame deletions. That is unusually good evidence for a missense flag on a tumour suppressor, because the variants were tested rather than inferred."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:36257976",
        "PMID:28176259"
      ],
      "refuting": [],
      "note": "Nonsense and frameshift variants from tumours were shown to abolish RhoGAP activity, consistent with loss of function. A separate screen found the gene mutated at low frequency in gastric and colorectal cancer, which is why the adult call is moderate rather than high outside endometrial carcinoma."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:12600941"
      ],
      "refuting": [],
      "note": "Retroviral insertion into the p190RhoGAP gene body was recovered in 3 of 50 PDGF-induced mouse gliomas, which is structural disruption selected during tumour formation. The evidence is murine and from one study, so it supports the direction without establishing a frequency in human tumours."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The 19q13.3 locus is deleted in 50-80% of oligodendrogliomas, but that is a large regional loss and no study found here tests focal homozygous ARHGAP35 deletion as a driver event. The claim is carried by four panels without a gene-specific deletion cohort."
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
      "note": "The published mechanism is loss of RhoGAP activity, so amplification is not what the literature predicts."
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
      "note": "Germline ARHGAP35 variants are published, but the phenotype described is developmental eye disease, not cancer predisposition. A title search for ARHGAP35 with germline, predisposition or hereditary returned nothing."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 4 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 10 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2",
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
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2",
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
      "id": "PMID:36257976",
      "type": "publication",
      "title": "Tumor-derived ARHGAP35 mutations enhance the Gα(13)-Rho signaling axis in human endometrial cancer.",
      "journal": "Cancer gene therapy",
      "year": 2023,
      "pmid": "36257976",
      "doi": "10.1038/s41417-022-00547-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36257976/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28176259",
      "type": "publication",
      "title": "Low Frequent Mutation of ARHGAP35, a Candidate Tumor Suppressor Gene, in Gastric and Colorectal Cancers.",
      "journal": "Pathology oncology research : POR",
      "year": 2018,
      "pmid": "28176259",
      "doi": "10.1007/s12253-017-0208-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28176259/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12600941",
      "type": "publication",
      "title": "p190RhoGAP can act to inhibit PDGF-induced gliomas in mice: a putative tumor suppressor encoded on human chromosome 19q13.3.",
      "journal": "Genes & development",
      "year": 2003,
      "pmid": "12600941",
      "doi": "10.1101/gad.1040003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12600941/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37995182",
      "type": "publication",
      "title": "p120 RasGAP and ZO-2 are essential for Hippo signaling and tumor-suppressor function mediated by p190A RhoGAP.",
      "journal": "Cell reports",
      "year": 2023,
      "pmid": "37995182",
      "doi": "10.1016/j.celrep.2023.113486",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37995182/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36450800",
      "type": "publication",
      "title": "ARHGAP35 is a novel factor disrupted in human developmental eye phenotypes.",
      "journal": "European journal of human genetics : EJHG",
      "year": 2023,
      "pmid": "36450800",
      "doi": "10.1038/s41431-022-01246-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36450800/",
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
      "id": "PMID:32778778",
      "type": "publication",
      "title": "A compendium of mutational cancer driver genes.",
      "journal": "Nature reviews. Cancer",
      "year": 2020,
      "pmid": "32778778",
      "doi": "10.1038/s41568-020-0290-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32778778/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
