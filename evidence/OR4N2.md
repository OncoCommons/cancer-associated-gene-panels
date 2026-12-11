# OR4N2 — evidence as a cancer driver

OR4N2 is an olfactory receptor. In adult solid tumours it is called a tumour suppressor with five event types switched on — hotspot, missense, nonsense, splice, disruption and deletion — which is nearly everything the schema offers. Nothing in the published literature establishes any of them. The entire PubMed footprint for the symbol is three papers, and all three are cancer papers: a 31-patient ovarian exome study that lists OR4N2 beside TTN, MUC16 and OBSCN, a gastric cancer paper in which high OR4N2 *expression* correlates with mortality, and a p53 transcriptional-signature classifier whose authors say outright that the gene has no known link to p53. Meanwhile the same adult solid curation calls OR11H1 — another olfactory receptor, carried in the same files — an *oncogene*. Two members of the most polymorphic gene family in the genome, side by side, with opposite modes of action and no mechanism published for either: that is what a statistically-derived gene list looks like when nobody has curated it.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## `mixed-signals`, and not `insufficient` — the reason, stated plainly

With `contested` and `refuted` merged away, the live question for a gene like this is whether it sits at `insufficient` ("nobody has published enough to judge") or at `mixed-signals` ("people published and they disagree, or argued the claim is a passenger"). OR4N2 is the easier of the two olfactory receptors in this batch to place, and it is `mixed-signals`.

Every one of its three publications is about cancer, and one of them makes a positive somatic claim by name: in 31 Chinese patients with primary epithelial ovarian cancer, OR4N2 is one of fifteen genes carrying mutations at two or more sites ([PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/)). A second reports that high OR4N2 expression, in a seven-gene set, is associated with increased mortality in stomach adenocarcinoma ([PMID:32034058](https://pubmed.ncbi.nlm.nih.gov/32034058/)). Against those sits a published argument that this exact kind of signal is an artefact of unmodelled mutational heterogeneity, made in the paper that uses olfactory receptors as its worked example ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)), together with the OR copy-number literature showing the family's copy-number variation is not selection-driven ([PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/), [PMID:23503716](https://pubmed.ncbi.nlm.nih.gov/23503716/)).

That is a genuine two-sided record, which is what `mixed-signals` is for, and it is a stronger case for that verdict than the one in the sibling file OR11H1, where the positive side is a single expression observation and the passenger argument is made at the level of the family rather than the gene. `insufficient` would be the wrong label for either, but it would be more nearly arguable for OR11H1 than it is here. **The disagreement is also lopsided**: the supporting papers do not withstand the method the refuting one supplies, and the prose below says why rather than leaving the two columns to look equal.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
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

All three groups are recorded as reviewed, which is defensible here because the literature is three papers long: the unrestricted search `OR4N2` across all PubMed fields returns **three records in total**, re-run 2026-12-08, so the search that covers adult solid tumours covers childhood and blood cancers as well.

### Adult solid tumours — no driver class supported, low confidence

No publication demonstrates loss of OR4N2 function driving any tumour, and none demonstrates gain of function either. The class is `none`: reviewed, and the evidence supports no driver role. The three cancer papers are worth reading in order, because each is weaker evidence than its placement on a panel would suggest.

In 31 Chinese patients with primary epithelial ovarian cancer sequenced by NGS, 463 somatic variants were assigned to 473 genes, and 15 genes carried mutations at two or more sites: TP53, TTN, MUC16, OR4N2, BRCA1, CAD, CCDC129, INSR, NAV3, NELL2, NRAS, OBSCN, PGLYRP4, RBM15B and TRPC7 ([PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/)). Four of those fifteen — TTN, MUC16, OBSCN and OR4N2 — are long, low-expression or highly polymorphic genes of exactly the kind Lawrence 2013 identified as recurrently significant by artefact, and the study applies in-silico pathogenicity prediction rather than a background mutation model. Recurrence in a 31-patient cohort with no significance test against the local mutation rate is a hypothesis, not a driver finding.

In stomach adenocarcinoma, five driver-detection tools applied to TCGA returned TTN, TP53, LRP1B, CSMD3, OBSCN, ARID1A, FAT4, FLG, PCLO and CSMD1 as the ten most frequently mutated genes — again, most of that list is the artefact set — and OR4N2 appears in a separate finding: high expression of one or more of DNER, LHCGR, NLRP14, OR4N2, PSG6, TTC29 and ZNF568 was associated with increased mortality ([PMID:32034058](https://pubmed.ncbi.nlm.nih.gov/32034058/)). That is an expression–survival association in a seven-gene set, not a mutational driver claim, and **none of the five flags these panels set would detect it** — the panels do not set `expression` for OR4N2.

In a pan-cancer random-forest classifier trained to detect a p53 transcriptional signature, OR4N2 is one of the highly ranked contributing genes, and the authors explicitly describe it as having yet undiscovered linkages to p53 function ([PMID:36134028](https://pubmed.ncbi.nlm.nih.gov/36134028/)). A feature in a machine-learning classifier is not a driver, and the authors do not claim it is.

Nothing here is a germline cancer claim either: no inherited OR4N2 phenotype of any kind, neoplastic or otherwise, was retrieved, so `germline` is not a class for this gene.

### Haematological — no driver class supported, low confidence

Reviewed through the same exhaustive symbol search. None of the three records concerns leukaemia, lymphoma or myeloma, under the symbol or either alias. No haematological panel in this repository lists OR4N2.

### Paediatric — no driver class supported, low confidence

Reviewed on the same basis; no paediatric cancer study mentions OR4N2. No paediatric panel here lists it.

## Events

### hotspot — refuting (high)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic OR4N2 residue has been published in any cancer.

**Refuting**

- Lawrence 2013 shows that current significance methods produce hundreds of putative drivers as sample size grows, naming olfactory receptors as the implausible class, and that modelling mutational heterogeneity with MutSigCV removes most of them — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)
- Olfactory receptors lie preferentially in segmental duplications, where paralogous sequence variants are mis-called by short-read variant callers — [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/), [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

Note that four successive adult solid revisions report `hotspot` for a gene with no published hotspot residue at all.

### missense — mixed (low)

Groups: adult_solid

**Supporting**

- The one report of recurrent OR4N2 coding variants in a tumour cohort: 31 primary epithelial ovarian cancers, with OR4N2 among 15 genes mutated at two or more sites — [PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/)

**Refuting**

- The company OR4N2 keeps in that list — TTN, MUC16, OBSCN — is the artefact signature rather than a corroboration, and Lawrence 2013 supplies the background model the ovarian study did not apply — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)
- Paralogous sequence variants in segmental duplications adversely affect short-read variant calling, which is the concrete mechanism by which an OR missense call appears without a somatic mutation — [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

This is the one event with a paper on each side, so it is recorded as `mixed` rather than `refuting` — but at `low` confidence, and the columns are not equal. The supporting cohort is 31 patients with no significance test; the refuting argument is the method that test should have used. A curator reading this row should take it as "someone has reported this and the report does not survive the standard correction", not as "the field is split".

### truncating — refuting (moderate)

Groups: adult_solid

**Supporting**

- None. No publication reports an OR4N2 nonsense or splice variant in cancer.

**Refuting**

- A TSG flag on nonsense and splice variants asserts that losing this gene confers advantage. Many olfactory receptor loci are pseudogenes or are deleted outright in healthy individuals with no phenotype beyond olfactory perception, and OR regions are under weaker purifying selection than regions containing essential genes — [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/)
- The significance that put the gene on the panel is the kind Lawrence 2013 attributes to mutational heterogeneity — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

### disruption — refuting (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- The OR family has been remodelled recently by both homology-based and homology-independent processes, so structural variation at an OR locus is an expected feature of normal human genomes rather than a somatic event — [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/)
- Structural-variant calling in segmental duplications is where short-read alignment is least reliable — [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

Confidence is `low` because the inference is mechanistic: nobody has tested OR4N2 structural variants in tumours and published a negative result.

### deletion — refuting (high)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- Copy-number variation of olfactory receptors is driven by their location in segmental duplications and by weak purifying selection, not by positive selection; 18 of 37 candidate ORs assayed were confirmed copy-number variable in a ~50-person panel — [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/)
- Across 150 individuals from the 1000 Genomes Project, 307 of 791 OR loci showed copy-number variation, including one-copy losses and complete deletions, with the pattern differing by sex and by ethnicity — [PMID:23503716](https://pubmed.ncbi.nlm.nih.gov/23503716/)
- Short-read copy-number calls in segmental duplications inherit the mapping ambiguity — [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

A germline-polymorphic deletion reported as a somatic tumour-suppressor loss is a false positive with a clinical consequence, because a deletion call in a TSG reads as a driver event in a report.

## Evidence against

Searched deliberately. `OR4N2` across all PubMed fields returns three records in total — re-run 2026-12-08, same three — all read in full and all discussed above; none reports OR4N2 as a somatic driver on a background model, and the p53-signature paper states that the gene's link to the pathway is undiscovered ([PMID:36134028](https://pubmed.ncbi.nlm.nih.gov/36134028/)). `olfactory receptor[Title] AND cancer[Title] AND mutation[Title]` returns nothing. `olfactory receptor genes[Title] AND cancer[Title]` returns a single 10-exome triple-negative breast cancer study whose top two "mutated" genes are an olfactory receptor and a mucin ([PMID:41272604](https://pubmed.ncbi.nlm.nih.gov/41272604/)) — an instance of the artefact rather than a counterweight to it.

**Aliases were looked up, not recalled.** NCBI Gene record 390429 gives OR4N2 two aliases, `OR14-13` and `OR14-8`, and places the gene at 14q11.2 ([NCBI Gene 390429](https://www.ncbi.nlm.nih.gov/gene/390429), re-read 2026-12-08).

| Alias searched | What it yielded |
| --- | --- |
| `OR4N2` (all fields, no `[Title]`) | Three records: ovarian exome series, gastric expression–mortality set, p53-signature classifier |
| `OR14-13` | No records |
| `OR14-8` | No records |

Both aliases were confirmed against NCBI as belonging to this gene rather than written from memory — the trap in the other direction, an alias that silently belongs to a different locus, would have sent this review to the wrong gene.

The Lawrence 2013 test prescribed for single-cohort recurrence claims is decisive here, because the only recurrence claim for OR4N2 is a 31-patient cohort analysed without a background mutation model ([PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/)), and because olfactory receptors are the family Lawrence 2013 uses to illustrate the failure ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). The mode-of-action question — is a TSG call masking gain-of-function behaviour? — does not arise, since no function has been demonstrated in a tumour in either direction.

## Sources

Resolved through PubMed on 2026-12-02 and 2026-12-03, with the symbol searches re-run on 2026-12-08; titles, journals, years and DOIs are as the API returned them. The NCBI Gene record was read through the E-utilities API on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 2 | Extensive copy-number variation of the human olfactory receptor gene family. *Am J Hum Genet* | 2008 | [PMID:18674749](https://pubmed.ncbi.nlm.nih.gov/18674749/) · [doi](https://doi.org/10.1016/j.ajhg.2008.07.005) |
| 3 | Sex bias in copy number variation of olfactory receptor gene family depends on ethnicity. *Front Genet* | 2013 | [PMID:23503716](https://pubmed.ncbi.nlm.nih.gov/23503716/) · [doi](https://doi.org/10.3389/fgene.2013.00032) |
| 4 | Sensitive alignment using paralogous sequence variants improves long-read mapping and variant calling in segmental duplications. *Nucleic Acids Res* | 2020 | [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/) · [doi](https://doi.org/10.1093/nar/gkaa829) |
| 5 | Next-generation sequencing-based genomic profiling analysis reveals novel mutations for clinical diagnosis in Chinese primary epithelial ovarian cancer patients. *J Ovarian Res* | 2019 | [PMID:30786925](https://pubmed.ncbi.nlm.nih.gov/30786925/) · [doi](https://doi.org/10.1186/s13048-019-0494-4) |
| 6 | Integrated characterisation of cancer genes identifies key molecular biomarkers in stomach adenocarcinoma. *J Clin Pathol* | 2020 | [PMID:32034058](https://pubmed.ncbi.nlm.nih.gov/32034058/) · [doi](https://doi.org/10.1136/jclinpath-2019-206400) |
| 7 | A p53 transcriptional signature in primary and metastatic cancers derived using machine learning. *Front Genet* | 2022 | [PMID:36134028](https://pubmed.ncbi.nlm.nih.gov/36134028/) · [doi](https://doi.org/10.3389/fgene.2022.987238) |
| 8 | Uncovering rare somatic variants in olfactory receptor genes in Pakistani triple-negative breast cancer patients. *BMC Cancer* | 2025 | [PMID:41272604](https://pubmed.ncbi.nlm.nih.gov/41272604/) · [doi](https://doi.org/10.1186/s12885-025-15156-y) |
| 9 | NCBI Gene — OR4N2 (Gene ID 390429) | — | [ncbi.nlm.nih.gov/gene/390429](https://www.ncbi.nlm.nih.gov/gene/390429) |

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
  "aliases_source": "NCBI Gene GeneID:390429 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "OR4N2 is an olfactory receptor called a tumour suppressor in adult solid tumours, with nearly every event type switched on. Its entire literature is three cancer papers: a 31-patient ovarian exome series listing it beside TTN, MUC16 and OBSCN with no background mutation model, a gastric expression-mortality set, and a p53-signature classifier whose authors say the gene's link to p53 is undiscovered. The verdict is mixed-signals rather than insufficient because a positive somatic claim has been published and a published artefact argument - Lawrence 2013, which uses olfactory receptors as its worked example - says that claim is a passenger; adult solid curation has since dropped the gene.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "epithelial ovarian carcinoma",
        "stomach adenocarcinoma"
      ],
      "note": "The class is none: no publication demonstrates loss or gain of OR4N2 function driving any tumour, so the panels' TSG assignment is unsupported. The one recurrence claim is a 31-patient ovarian cohort with in-silico prediction in place of a background mutation model, and the one expression-mortality finding sits in a seven-gene set that none of the five flags these panels set would detect. No inherited OR4N2 phenotype of any kind was retrieved, so germline is not a class here either."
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
      "note": "Reviewed through the unrestricted symbol search, which returns three records in total for OR4N2 and none under either alias — none of them concerns this disease group. No driver, predisposition or therapeutic role is supported here. No haematological panel in this repository lists OR4N2."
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
      "note": "Reviewed through the unrestricted symbol search, which returns three records in total for OR4N2 and none under either alias — none of them concerns this disease group. No driver, predisposition or therapeutic role is supported here. No paediatric panel in this repository lists OR4N2."
    }
  ],
  "events": [
    {
      "event": "hotspot",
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
      "note": "No recurrent somatic OR4N2 residue has been published in any cancer, yet four successive adult solid revisions report the hotspot event. Lawrence 2013 attributes exactly this kind of significance to unmodelled mutational heterogeneity and names olfactory receptors as the implausible class, and segmental-duplication mapping error supplies a technical route to apparent recurrence."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:30786925"
      ],
      "refuting": [
        "PMID:23770567",
        "PMID:33035301"
      ],
      "note": "One 31-patient ovarian cohort reports OR4N2 among 15 genes mutated at two or more sites, which is the only published somatic claim for this gene; it applies in-silico prediction rather than a background mutation model and lists OR4N2 beside TTN, MUC16 and OBSCN. The columns are not equal: the refuting side is the correction the supporting study did not apply, so read this as a report that does not survive the standard method rather than as a split field."
    },
    {
      "event": "truncating",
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
      "note": "No publication reports an OR4N2 nonsense or splice variant in cancer. A TSG flag on these events asserts that losing the gene confers advantage, yet olfactory receptor loci are pseudogenised or deleted outright in healthy people and sit under weaker purifying selection than essential-gene regions."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:18674749",
        "PMID:33035301"
      ],
      "note": "Structural variation at an OR locus is an expected feature of normal human genomes because the family has been remodelled recently by homology-based and homology-independent processes, and structural-variant calling in segmental duplications is where short-read alignment is least reliable. Confidence is low because the inference is mechanistic: nobody has tested OR4N2 structural variants in tumours."
    },
    {
      "event": "deletion",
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
      "note": "Olfactory receptor copy-number variation is driven by segmental duplication and weak purifying selection rather than positive selection, with 307 of 791 OR loci variable across 150 individuals including complete deletions. A germline-polymorphic deletion reported as somatic tumour-suppressor loss is a false positive with a clinical consequence, because a deletion call in a TSG reads as a driver event."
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
      "id": "NCBI:Gene:390429",
      "type": "database",
      "title": "NCBI Gene — OR4N2 (Gene ID 390429): aliases OR14-13 and OR14-8; location 14q11.2",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/390429",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
