# SMARCC2 — evidence as a cancer driver

SMARCC2 (BAF170) is the paralogue of SMARCC1 (BAF155) and the other invariant
core scaffold subunit of the mammalian SWI/SNF (BAF) complex. Four successive
adult-solid revisions call it a **TSG** with missense, truncating,
disruption and deletion reporting on. Paediatric curation lists it as a
TSG with **every reportable event switched off** — an inert entry that can never
produce a report. The literature is genuinely two-sided, which is what the
verdict records. On the suppressor side, a SMARCB1–SMARCC2 heterotrimer is
required for BAF assembly and for the complex's tumour-suppressive function
([PMID:33024572](https://pubmed.ncbi.nlm.nih.gov/33024572/)), and SMARCC2
frameshifts have been reported in microsatellite-unstable gastric and
colorectal cancers
([PMID:23030715](https://pubmed.ncbi.nlm.nih.gov/23030715/)). Against it,
silencing SMARCC2 *suppresses* breast tumorigenesis
([PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/)), SMARCC2 knockdown
*reduces* viability of primary chronic lymphocytic leukaemia cells
([PMID:19641524](https://pubmed.ncbi.nlm.nih.gov/19641524/)), and in ovarian
high-grade serous carcinoma the adverse copy-number event is SMARCC2
**amplification**, not deletion
([PMID:38516682](https://pubmed.ncbi.nlm.nih.gov/38516682/)). The single most
important caveat is that last point: adult solid reporting covers
deletion and not amplification for a gene whose only published prognostic
copy-number finding runs the other way.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — TSG, low confidence

The strongest mechanistic support is structural and complex-level rather than
gene-level: a heterotrimeric SMARCB1–SMARCC2 subcomplex is required for
assembly of the BAF complex and for its tumour-suppression function
([PMID:33024572](https://pubmed.ncbi.nlm.nih.gov/33024572/)). This places
SMARCC2 in the suppressive machinery but does not by itself show that somatic
SMARCC2 lesions drive human tumours. The broader SWI/SNF surveys put the
mutational burden on SMARCA4, ARID1A, ARID1B, PBRM1 and ARID2 rather than on
SMARCC2 ([PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/),
[PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/)).

Against the TSG class, and directly:

- Silencing SMARCC2 in breast cancer models **suppressed** tumorigenesis in
  vitro and in xenografts, reduced cancer-stem-cell features, and acted through
  reduced chromatin accessibility at PIK3CB enhancers. The authors describe a
  pro-tumorigenic function for SMARCC2 contrasting with other SWI/SNF subunits
  ([PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/)).
- In ovarian high-grade serous carcinoma, SMARCC2 **amplification** (3.1% in
  585 TCGA ovarian serous cases) was associated with significantly decreased
  overall survival, and copy-number gain or amplification was seen in 33.5% of
  203 resected tumours
  ([PMID:38516682](https://pubmed.ncbi.nlm.nih.gov/38516682/)). The same study
  found no significant protein-level difference between copy-number groups,
  so this is a prognostic association rather than a demonstrated mechanism —
  but it is the only published SMARCC2 copy-number finding with an outcome
  attached, and it points at gain rather than loss.
- Where SWI/SNF loss demonstrably drives an aggressive phenotype, the lost
  subunit is not SMARCC2. In 72 renal cell carcinomas with sarcomatoid or
  rhabdoid features, aberrant SMARCA4 immunoexpression was the finding (94% of
  sarcomatoid/rhabdoid clear-cell RCC) and carried a progression-free survival
  effect, while **SMARCC2 immunoreactivity was retained in almost all
  subtypes** ([PMID:32447490](https://pubmed.ncbi.nlm.nih.gov/32447490/)).
  That is a direct negative observation about SMARCC2 loss in exactly the
  setting where SWI/SNF loss matters most.

### Haematological — reviewed, no driver class supported

No panel in this repository lists SMARCC2 in the haematological group, but the
literature was searched on its own terms rather than skipped, and it exists.
Three records, and none nominates SMARCC2 as a driver:

- In one essential-thrombocythaemia patient, a clone carrying *SMARCC2*, *UBR4*
  and *ZNF143* mutations (but not *JAK2*) expanded at transformation to AML;
  the authors state explicitly that the biological significance of those
  mutations requires further study
  ([PMID:38987297](https://pubmed.ncbi.nlm.nih.gov/38987297/)). One patient is
  an observation, not a driver call.
- An RNA-interference screen in chronic lymphocytic leukaemia and mantle cell
  lymphoma found that **SMARCC2 knockdown reduced cell viability** in primary
  CLL cells and in cell lines
  ([PMID:19641524](https://pubmed.ncbi.nlm.nih.gov/19641524/)). That is a
  dependency, the opposite sign to a tumour suppressor, and it independently
  reproduces the direction of the breast cancer result.
- SMARCC2 appears among genes up-regulated in JAK2V617F-negative CD34+ cells
  from myeloproliferative neoplasms, in a seven-sample microarray
  ([PMID:33574943](https://pubmed.ncbi.nlm.nih.gov/33574943/)) — expression
  profiling, no mutational claim.

Class `none`: reviewed, and the evidence supports no driver role here.

### Paediatric — reviewed, no driver class supported

Searching SMARCC2 against paediatric and childhood cancer terms returns a
small, coherent set, and none of it establishes SMARCC2 as a paediatric cancer
driver; the SWI/SNF papers that come back are adult renal and rhabdoid-pathway
work ([PMID:32447490](https://pubmed.ncbi.nlm.nih.gov/32447490/)). The
substantial paediatric SMARCC2 literature is germline and neurodevelopmental:
de novo heterozygous SMARCC2 variants cause a BAF-related intellectual
disability and developmental delay syndrome (Coffin-Siris syndrome 8), with
the more severe phenotypes clustering in the SANT and SWIRM DNA-interacting
domains ([PMID:30580808](https://pubmed.ncbi.nlm.nih.gov/30580808/)). **That
series reports no tumours, so it is not a `germline` class** — `germline` in
this schema means germline predisposition to cancer, and Coffin-Siris syndrome
8 is not a tumour syndrome. Because every paediatric reportable event is switched off, the
paediatric TSG label has no operational consequence either way.

This row is recorded as `assessed: true` with class `none`. The previous
review of this gene recorded `tsg` here while its own prose said no paediatric
cancer evidence had been found; that was an internal contradiction and is
corrected.

## Aliases searched

Aliases from NCBI Gene GeneID:6601 (re-read 2026-12-08 through E-utilities
`esummary`, `otheraliases` field — the list is unchanged from the previous
review and every entry belongs to SMARCC2 at 12q13.2). Counts are PubMed hits.

| Alias | Searched | Yield |
| --- | --- | --- |
| SMARCC2 (HGNC symbol) | `SMARCC2[Title]`; `SMARCC2[Title] AND (cancer OR tumor OR tumour OR carcinoma)`; bare `SMARCC2 AND (leukemia OR lymphoma OR myeloma)`; `SMARCC2 AND (rhabdoid OR neuroblastoma OR medulloblastoma OR pediatric cancer OR childhood cancer)`; `SMARCC2 AND passenger` | 26 title hits, 13 with a cancer term; 3 haematological; 10 paediatric/rhabdoid; 0 for passenger. The bare MeSH-mapped searches are what established the haematological and paediatric pictures. |
| BAF170 | `BAF170[Title]`, `BAF170[Title] AND cancer…` | 6 title hits, 2 with a cancer term — mostly developmental and subunit-stoichiometry work. Nothing on cancer driver status that the SMARCC2 search did not already return. **Checked, near-empty.** |
| CRACC2 | `CRACC2[Title] AND cancer…` | Checked, empty (0). |
| CSS8 | `CSS8[Title] AND cancer…` | Checked, empty (0). CSS8 is the Coffin-Siris syndrome 8 designation; that literature publishes under SMARCC2. |
| Rsc8 | `Rsc8[Title] AND cancer…` | 1 hit, yeast. Nothing usable. Note Rsc8 is listed by NCBI as an alias of *both* SMARCC1 and SMARCC2 — it is a yeast orthologue name and cannot discriminate between the paralogues. |

Curated databases with interactive pages (COSMIC, OncoKB, CIViC, IntOGen)
could not be read directly in this session; the catalogue question is answered
under *Resource coverage* instead.

## Events

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic cohort was found showing recurrent SMARCC2 missense in
  cancer.

**Refuting**

- Nothing argues directly against it. For mode of action, note that the one
  well-characterised class of recurrent SMARCC2 missense variants is germline
  and clusters in the SANT and SWIRM domains, producing a neurodevelopmental
  syndrome rather than tumours
  ([PMID:30580808](https://pubmed.ncbi.nlm.nih.gov/30580808/)). A somatic
  missense in those domains should not be read as cancer evidence by analogy.

### truncating — mixed (low)

Groups: adult_solid

**Supporting**

- Frameshift mutations in SMARCC2 have been reported in gastric and colorectal
  cancers with microsatellite instability
  ([PMID:23030715](https://pubmed.ncbi.nlm.nih.gov/23030715/)).
- SWI/SNF subunit genes as a class carry an excess of deleterious mutations
  across human tumours
  ([PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/),
  [PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/)), and the
  SMARCB1–SMARCC2 subcomplex is required for BAF's tumour-suppressive function,
  so a truncating allele plausibly disables it
  ([PMID:33024572](https://pubmed.ncbi.nlm.nih.gov/33024572/)).

**Refuting**

- The frameshift report is a two-page Letter with no abstract in PubMed, in a
  single MSI-high series. Frameshifts in MSI tumours arise in a background of
  grossly elevated indel rate, which is exactly the situation Lawrence et al.
  showed produces apparently significant but artefactual gene lists
  ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). Recurrence of
  SMARCC2 frameshifts in MSI cancers is not on its own evidence of selection.
- Two independent loss-of-function experiments run the wrong way for a tumour
  suppressor: SMARCC2 silencing suppresses breast tumorigenesis
  ([PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/)) and SMARCC2
  knockdown reduces viability of primary CLL cells
  ([PMID:19641524](https://pubmed.ncbi.nlm.nih.gov/19641524/)). If losing
  SMARCC2 costs the tumour fitness, a truncating allele is not the driver
  event the flag assumes.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No publication found describes structural disruption of the SMARCC2
  gene body as a recurrent cancer event. (A de novo intronic inversion in
  SMARCC2 has been reported, but in a paediatric Coffin-Siris syndrome patient,
  not a tumour.)

**Refuting**

- None found. Checked under SMARCC2 and all four NCBI aliases.

### deletion — refuting (low)

Groups: adult_solid

**Supporting**

- None. No cohort was found reporting recurrent homozygous SMARCC2 deletion in
  any tumour type.

**Refuting**

- The only published SMARCC2 copy-number finding with an outcome attached runs
  the other way: in ovarian high-grade serous carcinoma, **amplification** of
  SMARCC2 was associated with significantly decreased overall survival, and
  gain or amplification was present in a third of 203 tumours, with deep
  deletion not reported as a feature
  ([PMID:38516682](https://pubmed.ncbi.nlm.nih.gov/38516682/)).
- Where SWI/SNF subunit loss is the established mechanism — sarcomatoid and
  rhabdoid renal cell carcinoma — SMARCC2 protein is retained in almost all
  cases while SMARCA4 is lost
  ([PMID:32447490](https://pubmed.ncbi.nlm.nih.gov/32447490/)).
- SMARCC2 loss is costly to tumour cells in two systems
  ([PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/),
  [PMID:19641524](https://pubmed.ncbi.nlm.nih.gov/19641524/)), which is hard to
  reconcile with selection for homozygous deletion.

This is marked `refuting` rather than `untested` because the published
copy-number signal has the opposite sign to the flag. Confidence is `low`: the
ovarian result is one study in one tumour type that found no protein-level
difference between copy-number groups, so it does not prove SMARCC2 deletions
are never drivers — only that the evidence available points elsewhere.

## Sources

Resolved through PubMed on 2026-12-08 (citations carried over from the
2026-12-04 review were resolved through PubMed then and are reused unchanged;
the four new ones were resolved in this session). Citation metadata from
PubMed; DOIs as returned by the API.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 2 | Frameshift mutations of a chromatin-remodeling gene SMARCC2 in gastric and colorectal cancers with microsatellite instability. *APMIS* | 2013 | [PMID:23030715](https://pubmed.ncbi.nlm.nih.gov/23030715/) · [doi](https://doi.org/10.1111/j.1600-0463.2012.02953.x) |
| 3 | The spectrum of SWI/SNF mutations, ubiquitous in human cancers. *PLoS One* | 2013 | [PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/) · [doi](https://doi.org/10.1371/journal.pone.0055119) |
| 4 | Proteomic and bioinformatic analysis of mammalian SWI/SNF complexes identifies extensive roles in human malignancy. *Nat Genet* | 2013 | [PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/) · [doi](https://doi.org/10.1038/ng.2628) |
| 5 | Expanding the Spectrum of BAF-Related Disorders: De Novo Variants in SMARCC2 Cause a Syndrome with Intellectual Disability and Developmental Delay. *Am J Hum Genet* | 2019 | [PMID:30580808](https://pubmed.ncbi.nlm.nih.gov/30580808/) · [doi](https://doi.org/10.1016/j.ajhg.2018.11.007) |
| 6 | A heterotrimeric SMARCB1-SMARCC2 subcomplex is required for the assembly and tumor suppression function of the BAF chromatin-remodeling complex. *Cell Discov* | 2020 | [PMID:33024572](https://pubmed.ncbi.nlm.nih.gov/33024572/) · [doi](https://doi.org/10.1038/s41421-020-00196-4) |
| 7 | Gene amplification of chromatin remodeling factor SMARCC2 and low protein expression of ACTL6A are unfavorable factors in ovarian high-grade serous carcinoma. *Oncol Lett* | 2024 | [PMID:38516682](https://pubmed.ncbi.nlm.nih.gov/38516682/) · [doi](https://doi.org/10.3892/ol.2024.14329) |
| 8 | SMARCC2 silencing suppresses oncogenic activation through modulation of chromatin accessibility in breast cancer. *Biochem Biophys Res Commun* | 2024 | [PMID:38852505](https://pubmed.ncbi.nlm.nih.gov/38852505/) · [doi](https://doi.org/10.1016/j.bbrc.2024.150223) |
| 9 | The SWI/SNF chromatin-remodeling complex status in renal cell carcinomas with sarcomatoid or rhabdoid features. *Virchows Arch* | 2020 | [PMID:32447490](https://pubmed.ncbi.nlm.nih.gov/32447490/) · [doi](https://doi.org/10.1007/s00428-020-02839-z) |
| 10 | Gene knockdown studies revealed CCDC50 as a candidate gene in mantle cell lymphoma and chronic lymphocytic leukemia. *Leukemia* | 2009 | [PMID:19641524](https://pubmed.ncbi.nlm.nih.gov/19641524/) · [doi](https://doi.org/10.1038/leu.2009.144) |
| 11 | Initiating-clone analysis in patients with acute myeloid leukemia secondary to essential thrombocythemia. *Sci Rep* | 2024 | [PMID:38987297](https://pubmed.ncbi.nlm.nih.gov/38987297/) · [doi](https://doi.org/10.1038/s41598-024-66461-8) |
| 12 | Gene expression profiling of CD34(+) cells from patients with myeloproliferative neoplasms. *Oncol Lett* | 2021 | [PMID:33574943](https://pubmed.ncbi.nlm.nih.gov/33574943/) · [doi](https://doi.org/10.3892/ol.2021.12465) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SMARCC2",
  "hgnc_id": "HGNC:11105",
  "aliases": [
    "BAF170",
    "CRACC2",
    "CSS8",
    "Rsc8"
  ],
  "aliases_source": "NCBI Gene GeneID:6601, re-read 2026-12-08 via E-utilities esummary (otheraliases)",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "SMARCC2 (BAF170) sits in a SMARCB1-SMARCC2 subcomplex required for BAF tumour suppression, but the direct cancer evidence is thin and pulls both ways: its only somatic truncating evidence comes from MSI-high tumours where frameshifts are expected by hypermutation, two independent knockdown studies find losing it costs tumour cells fitness, SMARCC2 protein is retained where SWI/SNF loss actually drives disease, and the one copy-number finding with an outcome is amplification - not the deletion the panels report. No curated catalogue or other clinical panel carries the gene.",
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
        "microsatellite-unstable gastric and colorectal carcinoma",
        "ovarian high-grade serous carcinoma",
        "breast carcinoma",
        "renal cell carcinoma with sarcomatoid or rhabdoid features"
      ],
      "note": "Complex-level suppressor evidence is solid but gene-level somatic evidence is a single MSI frameshift letter, against which stand a pro-tumorigenic breast cancer study, an amplification-associated survival effect in ovarian HGSC, and retained SMARCC2 protein in the SWI/SNF-deficient renal tumours where subunit loss is the known mechanism."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "chronic lymphocytic leukaemia",
        "mantle cell lymphoma",
        "myeloproliferative neoplasms"
      ],
      "note": "Searched on its own terms and reviewed: the three records are a single-patient ET-to-AML clone whose authors call the significance unresolved, an expression-profiling study, and an RNAi screen in which SMARCC2 knockdown reduced CLL cell viability - a dependency, which is the opposite sign to a tumour suppressor. No panel here makes a haematological claim and the evidence supports no driver class."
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
      "note": "Reviewed and no paediatric cancer driver evidence was found; the substantial paediatric SMARCC2 literature is germline Coffin-Siris syndrome 8, a neurodevelopmental and not a tumour syndrome, so it is not a germline class either. The paediatric entry switches every reportable event off, so the TSG label it carries has no operational effect."
    }
  ],
  "events": [
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No somatic cohort shows recurrent SMARCC2 missense in cancer. The one characterised recurrent missense class is germline, clusters in SANT/SWIRM and causes a neurodevelopmental syndrome rather than tumours."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:23030715",
        "PMID:33024572",
        "PMID:23355908",
        "PMID:23644491"
      ],
      "refuting": [
        "PMID:23770567",
        "PMID:38852505",
        "PMID:19641524"
      ],
      "note": "The only somatic truncating report is frameshifts in MSI-high gastric and colorectal cancer, a hypermutated background in which recurrence does not establish selection. Two independent knockdown studies find that losing SMARCC2 reduces tumour cell fitness, in which case a loss-of-function allele is not the driver event the flag assumes."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication found describes structural disruption of the SMARCC2 gene body as a recurrent cancer event; the one inversion reported is a germline Coffin-Siris syndrome variant. Checked under the symbol and all four NCBI aliases."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:38516682",
        "PMID:32447490",
        "PMID:38852505",
        "PMID:19641524"
      ],
      "note": "No cohort reports recurrent homozygous SMARCC2 deletion; the only copy-number finding with an outcome attached is amplification associated with decreased overall survival in ovarian high-grade serous carcinoma, the opposite sign to the flag. SMARCC2 protein is also retained in sarcomatoid and rhabdoid renal cell carcinoma, where SMARCA4 is the subunit actually lost. Confidence is low because each of these is a single study."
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
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23030715",
      "type": "publication",
      "title": "Frameshift mutations of a chromatin-remodeling gene SMARCC2 in gastric and colorectal cancers with microsatellite instability.",
      "journal": "APMIS",
      "year": 2013,
      "pmid": "23030715",
      "doi": "10.1111/j.1600-0463.2012.02953.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23030715/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23355908",
      "type": "publication",
      "title": "The spectrum of SWI/SNF mutations, ubiquitous in human cancers.",
      "journal": "PloS one",
      "year": 2013,
      "pmid": "23355908",
      "doi": "10.1371/journal.pone.0055119",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23355908/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23644491",
      "type": "publication",
      "title": "Proteomic and bioinformatic analysis of mammalian SWI/SNF complexes identifies extensive roles in human malignancy.",
      "journal": "Nature genetics",
      "year": 2013,
      "pmid": "23644491",
      "doi": "10.1038/ng.2628",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23644491/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30580808",
      "type": "publication",
      "title": "Expanding the Spectrum of BAF-Related Disorders: De Novo Variants in SMARCC2 Cause a Syndrome with Intellectual Disability and Developmental Delay.",
      "journal": "American journal of human genetics",
      "year": 2019,
      "pmid": "30580808",
      "doi": "10.1016/j.ajhg.2018.11.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30580808/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33024572",
      "type": "publication",
      "title": "A heterotrimeric SMARCB1-SMARCC2 subcomplex is required for the assembly and tumor suppression function of the BAF chromatin-remodeling complex.",
      "journal": "Cell discovery",
      "year": 2020,
      "pmid": "33024572",
      "doi": "10.1038/s41421-020-00196-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33024572/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38516682",
      "type": "publication",
      "title": "Gene amplification of chromatin remodeling factor SMARCC2 and low protein expression of ACTL6A are unfavorable factors in ovarian high-grade serous carcinoma.",
      "journal": "Oncology letters",
      "year": 2024,
      "pmid": "38516682",
      "doi": "10.3892/ol.2024.14329",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38516682/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38852505",
      "type": "publication",
      "title": "SMARCC2 silencing suppresses oncogenic activation through modulation of chromatin accessibility in breast cancer.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2024,
      "pmid": "38852505",
      "doi": "10.1016/j.bbrc.2024.150223",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38852505/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32447490",
      "type": "publication",
      "title": "The SWI/SNF chromatin-remodeling complex status in renal cell carcinomas with sarcomatoid or rhabdoid features.",
      "journal": "Virchows Archiv : an international journal of pathology",
      "year": 2020,
      "pmid": "32447490",
      "doi": "10.1007/s00428-020-02839-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32447490/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19641524",
      "type": "publication",
      "title": "Gene knockdown studies revealed CCDC50 as a candidate gene in mantle cell lymphoma and chronic lymphocytic leukemia.",
      "journal": "Leukemia",
      "year": 2009,
      "pmid": "19641524",
      "doi": "10.1038/leu.2009.144",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19641524/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38987297",
      "type": "publication",
      "title": "Initiating-clone analysis in patients with acute myeloid leukemia secondary to essential thrombocythemia.",
      "journal": "Scientific reports",
      "year": 2024,
      "pmid": "38987297",
      "doi": "10.1038/s41598-024-66461-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38987297/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33574943",
      "type": "publication",
      "title": "Gene expression profiling of CD34(+) cells from patients with myeloproliferative neoplasms.",
      "journal": "Oncology letters",
      "year": 2021,
      "pmid": "33574943",
      "doi": "10.3892/ol.2021.12465",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33574943/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
