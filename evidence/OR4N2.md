# OR4N2 — evidence as a cancer driver

OR4N2 is an olfactory receptor. Four Hartwig adult solid panels call it a tumour suppressor and switch on five event types — hotspot, missense, nonsense, splice, disruption and deletion — which is nearly every flag the schema offers. Nothing in the published literature supports any of them. The entire PubMed footprint for the symbol is three papers: a 31-patient ovarian exome study that lists OR4N2 beside TTN, MUC16 and OBSCN, a gastric cancer paper in which high OR4N2 *expression* correlates with mortality, and a p53 transcriptional-signature classifier whose authors say outright that the gene has no known link to p53. Meanwhile the same four panels call OR11H1 — another olfactory receptor, carried in the same files — an *oncogene*. Two members of the most polymorphic gene family in the genome, on one panel, with opposite modes of action and no mechanism published for either: that is what a statistically-derived gene list looks like when nobody has curated it.

**Verdict:** `refuted` · **Reviewed:** 2026-12-03 · **Panels listing it:** 4

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 5.34 / 2.0.0 / 2.2.0 / 2.3.0 | TSG | hotspot, missense, truncating (`reportNonsense` + `reportSplice`), disruption, deletion |

As with OR11H1, the decisive fact is a version difference. **OR4N2 is absent from Hartwig_AS 3.0.0**, the newest panel here. Panel 2.3.0 carries three olfactory receptors (OR11H1, OR4F21, OR4N2); 3.0.0 carries only OR4F21. No paediatric or haematological panel lists OR4N2.

## Gene class by cancer type

### Adult solid tumours — no class supported, low confidence

The JSON records `tsg` at `low` confidence because the schema requires a class and the panels say TSG. That is the claim under test, not the finding. No publication demonstrates loss of OR4N2 function driving any tumour, and no publication demonstrates gain of function either.

The three cancer papers that mention the gene are worth reading in order, because each one is weaker evidence than its placement in a panel would suggest.

In 31 Chinese patients with primary epithelial ovarian cancer sequenced by NGS, 463 somatic variants were assigned to 473 genes, and 15 genes carried mutations at two or more sites: TP53, TTN, MUC16, OR4N2, BRCA1, CAD, CCDC129, INSR, NAV3, NELL2, NRAS, OBSCN, PGLYRP4, RBM15B and TRPC7 [PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/). Four of those fifteen — TTN, MUC16, OBSCN and OR4N2 — are long, low-expression or highly polymorphic genes of exactly the kind Lawrence 2013 identified as recurrently significant by artefact, and the study applies in-silico pathogenicity prediction rather than a background mutation model. Recurrence in a 31-patient cohort with no significance test against local mutation rate is not evidence of driver status.

In stomach adenocarcinoma, five driver-detection tools applied to TCGA returned TTN, TP53, LRP1B, CSMD3, OBSCN, ARID1A, FAT4, FLG, PCLO and CSMD1 as the ten most frequently mutated genes — again, most of that list is the artefact set — and OR4N2 appears in a separate finding: high expression of one or more of DNER, LHCGR, NLRP14, OR4N2, PSG6, TTC29 and ZNF568 was associated with increased mortality [PMID:32034058](https://pubmed.ncbi.nlm.nih.gov/32034058/). That is an expression–survival association in a seven-gene set, not a mutational driver claim, and none of the five flags the panels set would detect it.

In a pan-cancer random-forest classifier trained to detect a p53 transcriptional signature, OR4N2 is one of the highly ranked contributing genes, and the authors explicitly describe it as having "yet undiscovered linkages to p53 function" [PMID:36134028](https://pubmed.ncbi.nlm.nih.gov/36134028/). A feature in a machine-learning classifier is not a driver, and the authors do not claim it is.

### Haematological — not reviewed

No panel in this repository lists OR4N2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that OR4N2 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists OR4N2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that OR4N2 has no paediatric role.

## Events

### hotspot — refuting (high)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None. No recurrent somatic OR4N2 residue has been published in any cancer.

**Refuting**

- Lawrence 2013 shows that current significance methods produce hundreds of putative drivers as sample size grows, naming olfactory receptors as the implausible class, and that modelling mutational heterogeneity with MutSigCV removes most of them — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)
- Olfactory receptors lie preferentially in segmental duplications, where paralogous sequence variants are mis-called by short-read variant callers — [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/), [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

### missense — refuting (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- None that survives a background model. The one report of recurrent OR4N2 coding variants is the 31-patient ovarian series, which lists it beside TTN, MUC16 and OBSCN and applies no significance test — [PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/)

**Refuting**

- That co-occurrence pattern is the artefact signature, not a corroboration — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)
- Paralogous sequence variants in segmental duplications adversely affect short-read variant calling, which is the concrete mechanism by which an OR missense call appears without a somatic mutation — [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

This is the one event where a "supporting" paper exists, and it is listed above in the refuting discussion deliberately: citing it as support would misrepresent what it shows.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- None. No publication reports an OR4N2 nonsense or splice variant in cancer.

**Refuting**

- A TSG flag on nonsense and splice variants asserts that losing this gene confers advantage. Many olfactory receptor loci are pseudogenes or are deleted outright in healthy individuals without phenotype beyond olfactory perception, and OR regions are under weaker purifying selection than regions containing essential genes — [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/)
- The significance that put the gene on the panel is the kind Lawrence 2013 attributes to mutational heterogeneity — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

### disruption — refuting (moderate)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- None.

**Refuting**

- The OR family has been remodelled recently by both homology-based and homology-independent processes, so structural variation at an OR locus is an expected feature of normal human genomes rather than a somatic event — [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/)
- Structural-variant calling in segmental duplications is where short-read alignment is least reliable — [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

### deletion — refuting (high)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None.

**Refuting**

- Copy-number variation of olfactory receptors is driven by their location in segmental duplications and by weak purifying selection, not by positive selection; 18 of 37 candidate ORs assayed were confirmed copy-number variable in a ~50-person panel — [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/)
- Across 150 individuals from the 1000 Genomes Project, 307 of 791 OR loci showed copy-number variation, including one-copy losses and complete deletions of OR pseudogenes, and with the pattern differing by sex and by ethnicity — [PMID:23503716](https://pubmed.ncbi.nlm.nih.gov/23503716/)
- Short-read copy-number calls in segmental duplications inherit the mapping ambiguity — [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

A germline-polymorphic deletion reported as a somatic tumour-suppressor loss is a false positive with a clinical consequence, because a deletion call in a TSG reads as a driver event in a report.

## Evidence against

Searched deliberately. `OR4N2` across all PubMed fields returns three records in total, all read in full and all discussed above; none reports OR4N2 as a somatic driver, and the p53-signature paper states that the gene's link to the pathway is undiscovered [PMID:36134028](https://pubmed.ncbi.nlm.nih.gov/36134028/). `olfactory receptor[Title] AND cancer[Title] AND mutation[Title]` returns nothing. `olfactory receptor genes[Title] AND cancer[Title]` returns a single 10-exome triple-negative breast cancer study whose top two "mutated" genes are an olfactory receptor and a mucin [PMID:41272604](https://pubmed.ncbi.nlm.nih.gov/41272604/) — an instance of the artefact rather than a counterweight to it.

**Aliases were searched, not assumed.** NCBI Gene record 390429 gives OR4N2 two aliases, `OR14-13` and `OR14-8`, and places the gene at 14q11.2 ([NCBI Gene 390429](https://www.ncbi.nlm.nih.gov/gene/390429)). A PubMed search for either alias returns no records at all, so the three-paper footprint is the complete literature rather than a consequence of searching the current symbol only. The bare symbol was also searched without `[Title]`, which is how those three records were found.

The Lawrence 2013 test prescribed for single-cohort recurrence claims is decisive here, because the only recurrence claim for OR4N2 is a 31-patient cohort analysed without a background mutation model [PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/), and because olfactory receptors are the family Lawrence 2013 uses to illustrate the failure [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). The mode-of-action question (is a TSG call masking gain-of-function behaviour?) does not arise, since no function has been demonstrated in a tumour in either direction.

## Sources

Resolved through PubMed on 2026-12-02 and 2026-12-03; titles, journals, years and DOIs are as the API returned them. The NCBI Gene record below was read through the E-utilities API on 2026-12-03; database content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 2 | Extensive copy-number variation of the human olfactory receptor gene family. *American journal of human genetics* | 2008 | [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/) · [doi](https://doi.org/10.1016/j.ajhg.2008.07.005) |
| 3 | Sex bias in copy number variation of olfactory receptor gene family depends on ethnicity. *Frontiers in genetics* | 2013 | [PMID:23503716](https://pubmed.ncbi.nlm.nih.gov/23503716/) · [doi](https://doi.org/10.3389/fgene.2013.00032) |
| 4 | Sensitive alignment using paralogous sequence variants improves long-read mapping and variant calling in segmental duplications. *Nucleic acids research* | 2020 | [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/) · [doi](https://doi.org/10.1093/nar/gkaa829) |
| 5 | Next-generation sequencing-based genomic profiling analysis reveals novel mutations for clinical diagnosis in Chinese primary epithelial ovarian cancer patients. *Journal of ovarian research* | 2019 | [PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/) · [doi](https://doi.org/10.1186/s13048-019-0494-4) |
| 6 | Integrated characterisation of cancer genes identifies key molecular biomarkers in stomach adenocarcinoma. *Journal of clinical pathology* | 2020 | [PMID:32034058](https://pubmed.ncbi.nlm.nih.gov/32034058/) · [doi](https://doi.org/10.1136/jclinpath-2019-206400) |
| 7 | A p53 transcriptional signature in primary and metastatic cancers derived using machine learning. *Frontiers in genetics* | 2022 | [PMID:36134028](https://pubmed.ncbi.nlm.nih.gov/36134028/) · [doi](https://doi.org/10.3389/fgene.2022.987238) |
| 8 | Uncovering rare somatic variants in olfactory receptor genes in Pakistani triple-negative breast cancer patients. *BMC cancer* | 2025 | [PMID:41272604](https://pubmed.ncbi.nlm.nih.gov/41272604/) · [doi](https://doi.org/10.1186/s12885-025-15156-y) |
| 9 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 10 | NCBI Gene — OR4N2 (Gene ID 390429): aliases `OR14-13`, `OR14-8`, location 14q11.2 | — | [ncbi.nlm.nih.gov/gene/390429](https://www.ncbi.nlm.nih.gov/gene/390429) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "OR4N2",
  "hgnc_id": "",
  "aliases": [
    "OR14-13",
    "OR14-8"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "refuted",
  "summary": "OR4N2 is an olfactory receptor carrying five event flags under a TSG call, with no published mechanism behind any of them; its entire cancer literature is one 31-patient ovarian exome series that lists it beside TTN, MUC16 and OBSCN with no background mutation model, one gastric expression-survival association, and one machine-learning feature its own authors call unexplained. The same panels call the olfactory receptor OR11H1 an oncogene, which is the signature of a statistical gene list rather than a curated one, and Hartwig dropped both genes in panel 3.0.0. Its aliases OR14-13 and OR14-8 return no PubMed records.",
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
      "note": "The class is `none`: no driver role is supported by the literature, and the panels' TSG assignment has nothing behind it. No loss-of-function mechanism has been demonstrated for OR4N2 in any tumour, and olfactory receptor loci are routinely deleted or pseudogenised in healthy genomes, which makes a tumour-suppressor reading of OR4N2 loss untenable without direct evidence."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists OR4N2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that OR4N2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists OR4N2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that OR4N2 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:23770567",
        "PMID:18674749",
        "PMID:33035301"
      ],
      "note": "No recurrent somatic OR4N2 residue is published. Olfactory receptors are the class Lawrence 2013 names as implausible significant genes, and segmental-duplication mapping error gives apparent recurrence a technical explanation."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:23770567",
        "PMID:33035301",
        "PMID:30786925"
      ],
      "note": "The only report of recurrent OR4N2 coding variants is a 31-patient ovarian cohort that lists it beside TTN, MUC16 and OBSCN and uses in-silico prediction instead of a background mutation model; that co-occurrence is the artefact signature rather than corroboration."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:18674749",
        "PMID:23770567"
      ],
      "note": "No OR4N2 nonsense or splice variant has been reported in cancer. Olfactory receptor loci tolerate loss in healthy individuals and lie under weaker purifying selection than regions holding essential genes, so loss of this gene is not plausibly advantageous to a tumour."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:18674749",
        "PMID:33035301"
      ],
      "note": "The olfactory receptor family has been remodelled recently by both homology-based and homology-independent processes, so structural variation at an OR locus is an expected feature of normal genomes, and structural-variant calling in segmental duplications is where short-read alignment is least reliable."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:18674749",
        "PMID:23503716",
        "PMID:33035301"
      ],
      "note": "Olfactory receptor copy-number variation reflects segmental duplication and weak purifying selection rather than selection for loss; 307 of 791 OR loci varied in copy number across 150 1000 Genomes individuals. A germline-polymorphic deletion reported as somatic tumour-suppressor loss is a false positive with clinical consequence."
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
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:18674749",
      "type": "publication",
      "title": "Extensive copy-number variation of the human olfactory receptor gene family.",
      "journal": "American journal of human genetics",
      "year": 2008,
      "pmid": "18674749",
      "doi": "10.1016/j.ajhg.2008.07.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18674749/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:23503716",
      "type": "publication",
      "title": "Sex bias in copy number variation of olfactory receptor gene family depends on ethnicity.",
      "journal": "Frontiers in genetics",
      "year": 2013,
      "pmid": "23503716",
      "doi": "10.3389/fgene.2013.00032",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23503716/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:33035301",
      "type": "publication",
      "title": "Sensitive alignment using paralogous sequence variants improves long-read mapping and variant calling in segmental duplications.",
      "journal": "Nucleic acids research",
      "year": 2020,
      "pmid": "33035301",
      "doi": "10.1093/nar/gkaa829",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33035301/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30786925",
      "type": "publication",
      "title": "Next-generation sequencing-based genomic profiling analysis reveals novel mutations for clinical diagnosis in Chinese primary epithelial ovarian cancer patients.",
      "journal": "Journal of ovarian research",
      "year": 2019,
      "pmid": "30786925",
      "doi": "10.1186/s13048-019-0494-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30786925/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32034058",
      "type": "publication",
      "title": "Integrated characterisation of cancer genes identifies key molecular biomarkers in stomach adenocarcinoma.",
      "journal": "Journal of clinical pathology",
      "year": 2020,
      "pmid": "32034058",
      "doi": "10.1136/jclinpath-2019-206400",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32034058/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:36134028",
      "type": "publication",
      "title": "A p53 transcriptional signature in primary and metastatic cancers derived using machine learning.",
      "journal": "Frontiers in genetics",
      "year": 2022,
      "pmid": "36134028",
      "doi": "10.3389/fgene.2022.987238",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36134028/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:41272604",
      "type": "publication",
      "title": "Uncovering rare somatic variants in olfactory receptor genes in Pakistani triple-negative breast cancer patients.",
      "journal": "BMC cancer",
      "year": 2025,
      "pmid": "41272604",
      "doi": "10.1186/s12885-025-15156-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41272604/",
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
      "id": "NCBI:Gene:390429",
      "type": "database",
      "title": "NCBI Gene — OR4N2 (Gene ID 390429): aliases OR14-13 and OR14-8, location 14q11.2",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/390429",
      "verified": "fetched",
      "verified_on": "2026-12-03"
    }
  ],
  "panel_claims": {
    "gene": "OR4N2",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.2.0",
        "name": "Hartwig_AS",
        "version": "2.2.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.2.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.3.0",
        "name": "Hartwig_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.3.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-5.34",
        "name": "Hartwig_AS",
        "version": "5.34",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-5.34.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-2.0.0",
          "hartwig-wgts-panel-2.2.0",
          "hartwig-wgts-panel-2.3.0",
          "hartwig-wgts-panel-5.34"
        ],
        "classes": [
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
        ]
      }
    ]
  }
}
```
