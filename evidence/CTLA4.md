# CTLA4 — evidence as a cancer driver

CTLA4 is one of the best-validated drug targets in oncology and one of the weakest entries on a driver gene panel. It encodes an inhibitory receptor on T cells, not on tumour cells. Blocking it with ipilimumab improved overall survival in metastatic melanoma, which is why the gene is famous — but that is a statement about the immune compartment, not about a somatic event in the tumour genome. Six panels in this repository list CTLA4, and they disagree with each other: four Hartwig versions call it ONCO and ask for amplification (and, from 3.0.0, high expression), while TSO500_AS 2.3.0 — same creator, same release date as Hartwig_AS 2.3.0 — calls it TSG and asks for the full point-mutation set. The literature supports neither call in adult solid tumours. The one genuinely oncogenic CTLA4 lesion anywhere in the literature is the CTLA4-CD28 fusion of mature T-cell lymphomas, a disease group none of these panels covers.

**Verdict:** `contested` · **Reviewed:** 2026-12-02 · **Panels listing it:** 6

## Panel claims

`gene_context.py` flags the class disagreement.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 | ONCO | amplification |
| `adult_solid` | Hartwig_AS 3.0.0 | ONCO | amplification, expression |
| `adult_solid` | TSO500_AS 2.3.0 | **TSG** | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification |

CTLA4 is absent from Hartwig_AS 5.34 and appears from 2.0.0 onwards. Hartwig_AS 2.3.0 and TSO500_AS 2.3.0 were both created on 2025-12-11 by the same organisation and assign opposite classes to the same gene.

## Gene class by cancer type

### Adult solid tumours — neither class supported (low confidence)

CTLA-4 is an inhibitory receptor found on immune cells [PMID:25213377](https://pubmed.ncbi.nlm.nih.gov/25213377/). In a solid tumour biopsy the CTLA4 signal comes from the infiltrate. In mouse models of colorectal cancer metastasis, the cells that expand and drive tumour evasion through CTLA-4 signalling are CD11b+CTLA4+ **myeloid** cells, acting on tumour cells indirectly through IL1B [PMID:34261702](https://pubmed.ncbi.nlm.nih.gov/34261702/) — a driver of evasion, but a non-neoplastic one.

The therapeutic story does not rescue a tumour-cell-autonomous reading either. Ipilimumab improved median overall survival in previously treated metastatic melanoma (10.1 versus 6.4 months on gp100 alone) [PMID:20525992](https://pubmed.ncbi.nlm.nih.gov/20525992/), but a published reappraisal showed that at concentrations above clinically effective plasma levels ipilimumab blocks neither B7 trans-endocytosis nor CTLA-4 binding to B7, and that antibodies which lose blocking activity remain fully competent at Treg depletion and tumour rejection — the effect is Fc-receptor-dependent, not checkpoint-blockade-dependent [PMID:29472691](https://pubmed.ncbi.nlm.nih.gov/29472691/). On either mechanism, the relevant cell is a T cell.

`onco` is recorded for this group with low confidence as the closest available label, because the only documented oncogenic CTLA4 mechanism is gain of function by rearrangement (below), not because the evidence supports an oncogene call in adult solid tumours. The TSO500 TSG call is less supportable still: the published consequence of CTLA4 loss of function in humans is an inherited immune dysregulation syndrome, not a tumour.

### Haematological — ONCO and germline, both supported (moderate confidence)

This is the one group where CTLA4 earns a driver call, and it earns it twice over by two unrelated routes. Somatically the lesion is the CTLA4-CD28 fusion described below, and it is not a single-cohort finding: the same rearrangement fell out of an independent integrated whole-genome, exome and transcriptome analysis of 426 adult T-cell leukaemia/lymphoma cases, where CTLA4-CD28 and ICOS-CD28 are listed among the recurrent *activating* alterations alongside PLCG1, PRKCB, CARD11 and VAV1 [PMID:26437031](https://pubmed.ncbi.nlm.nih.gov/26437031/). A later series of young Japanese ATLL patients carried both fusions in 3 of 8 cases and showed what the product does: CTLA4-CD28 recruits the p85 subunit of PI3K, drives AKT and ERK phosphorylation, confers cytokine-independent growth on Ba/F3 cells co-cultured with CD80/CD86-positive cells, and that growth is reduced dose-dependently by a CTLA4-blocking antibody [PMID:31961925](https://pubmed.ncbi.nlm.nih.gov/31961925/). With the transgenic-mouse transformation data [PMID:35003894](https://pubmed.ncbi.nlm.nih.gov/35003894/), that is cohort recurrence plus a mechanism plus a drug — the shape of an oncogene call, and `onco` rather than `tsg`.

Frequency is the soft part, and it has moved since the original report. Yoo's 58% in angioimmunoblastic T-cell lymphoma [PMID:26819049](https://pubmed.ncbi.nlm.nih.gov/26819049/) was challenged in print [PMID:27252516](https://pubmed.ncbi.nlm.nih.gov/27252516/), and an independent multiplexed fusion-transcript assay run across 239 peripheral T-cell lymphomas detected CTLA4-CD28 in exactly one T-follicular-helper PTCL, against eleven ICOS-CD28 fusions in the same series [PMID:34147695](https://pubmed.ncbi.nlm.nih.gov/34147695/). The lesion is real, functional and targetable; how often it occurs is unsettled, and the defensible reading is that CD28 is the recurrently rearranged partner and CTLA4 one of its less common donors.

Germline CTLA4 haploinsufficiency is recorded here as `germline`, and the reason is specific rather than definitional — an immune dysregulation syndrome is not by itself a cancer predisposition, so the syndrome literature cited in the adult and paediatric sections above would not on its own earn the class. What earns it is the malignancy count in the carrier cohort: among 184 CTLA4 mutation carriers, 131 affected (penetrance 71.2%), there were 17 malignancies (12.9%), of which **ten were lymphomas** and one a multiple myeloma, seven of the lymphomas EBV-associated [PMID:30250467](https://pubmed.ncbi.nlm.nih.gov/30250467/). Case reports follow the same shape: classical Hodgkin lymphoma [PMID:31971458](https://pubmed.ncbi.nlm.nih.gov/31971458/) and EBV-positive diffuse large B-cell lymphoma [PMID:34707038](https://pubmed.ncbi.nlm.nih.gov/34707038/) in haploinsufficient carriers. The excess is overwhelmingly haematological, and the mechanism is failure to control an oncogenic virus rather than loss of a tumour suppressor inside the lymphoma clone — which is why the class is `germline` and emphatically not `tsg`, and why a germline CTLA4 finding in a blood-cancer patient is an EBV-load and lymphoproliferation monitoring question, not a tumour-genome one. The cohort is retrospective and ascertained through immunodeficiency centres, with no matched population incidence, which is what holds this at moderate rather than high confidence.

What is *not* here is any somatic point-mutation driver claim. `CTLA4[Title] AND (mutation OR mutations OR somatic)[Title] AND (lymphoma OR leukemia)[tiab]` returns zero records, and the CLL, AML, myeloma, MDS and MPN literature under this symbol and under the alias `CD152` is expression, soluble-protein and germline-polymorphism association work, not driver genomics. The haematological driver signal at this locus is structural, and the germline signal is a predisposition to virus-driven lymphoproliferation.

### Paediatric — ONCO claimed, untested (low confidence)

No study has tested somatic CTLA4 events as drivers in paediatric cancer. Germline CTLA4 haploinsufficiency does present in childhood — nine of nineteen genetically proven carriers in one series were affected, with clinical features ranging from juvenile idiopathic arthritis to common variable immunodeficiency [PMID:25329329](https://pubmed.ncbi.nlm.nih.gov/25329329/), [PMID:36273440](https://pubmed.ncbi.nlm.nih.gov/36273440/) — which makes a paediatric tumour-only assay reporting a truncating CTLA4 variant a particular hazard.

### Where CTLA4 *is* a driver — haematological, and no panel here covers it

A fusion between CTLA4 and CD28, produced by partial gene duplication, encodes the extracellular domain of CTLA4 joined to the cytoplasmic region of CD28, converting an inhibitory signal into a stimulatory one. It was found in 26 of 45 angioimmunoblastic T-cell lymphomas (58%), 9 of 39 peripheral T-cell lymphomas NOS (23%) and 9 of 31 extranodal NK/T-cell lymphomas (29%); ectopic expression enhanced proliferation and AKT and ERK phosphorylation [PMID:26819049](https://pubmed.ncbi.nlm.nih.gov/26819049/). The frequency was challenged in a published comment [PMID:27252516](https://pubmed.ncbi.nlm.nih.gov/27252516/) to which the authors replied [PMID:27252517](https://pubmed.ncbi.nlm.nih.gov/27252517/); the comment's content was not retrievable from PMC, so this file records that the dispute exists rather than how it resolved. Transforming activity was later shown in vivo: mice transgenic for the human CTLA4-CD28 fusion develop T-cell proliferation and transplantable ATLL-like and AITL-like disease [PMID:35003894](https://pubmed.ncbi.nlm.nih.gov/35003894/). A Sézary syndrome case with a highly expressed CTLA4:CD28 fusion responded rapidly to ipilimumab [PMID:25802883](https://pubmed.ncbi.nlm.nih.gov/25802883/).

That is a real driver lesion with a real mechanism, and it is a **copy-gain-adjacent** event, which matters for the amplification flag below. But it is a T-cell lymphoma lesion, and CTLA4 is not listed in the haematological panel in this repository.

## Events

### amplification — untested

Flags: `reportAmplification` · Groups: adult_solid (all four Hartwig versions), paediatric

**Supporting**

- none

**Refuting**

- none found.

No publication reports CTLA4 amplification as a recurrent or functional driver event in solid tumours. `CTLA4[Title] AND (amplification OR copy number)[Title]` returns one record, and it is a germline **deletion** causing familial autoimmunity [PMID:36273440](https://pubmed.ncbi.nlm.nih.gov/36273440/). The nearest thing to supporting evidence is indirect and from the wrong disease: the oncogenic CTLA4-CD28 fusion arises by *partial gene duplication* at the locus [PMID:26819049](https://pubmed.ncbi.nlm.nih.gov/26819049/), so a local copy gain at 2q33 is not necessarily meaningless — but that is a T-cell lymphoma event, and no one has tested whether a CTLA4 copy gain in an adult solid tumour means anything.

### expression — refuting (moderate)

Flags: `reportHighExpression` · Groups: adult_solid (Hartwig_AS 3.0.0 only)

**Supporting**

- none

**Refuting**

- Immune dysregulation in human subjects with heterozygous germline mutations in CTLA4 *Science* 2014 — [PMID:25213377](https://pubmed.ncbi.nlm.nih.gov/25213377/) — CTLA-4 is an inhibitory receptor found on immune cells.
- CD11b+CTLA4+ myeloid cells are a key driver of tumor evasion in colorectal cancer *Journal for immunotherapy of cancer* 2021 — [PMID:34261702](https://pubmed.ncbi.nlm.nih.gov/34261702/) — the CTLA4 signal that matters in a colorectal tumour comes from expanded CD11b+ myeloid cells, not from the tumour cells.

High CTLA4 expression in bulk tumour RNA is a readout of lymphocyte and myeloid infiltration, which is why it tracks with immune-hot tumours. It may well be worth reporting — as an immunotherapy biomarker — but reporting it as a *driver* event attributes to the tumour genome a signal that comes from a different cell population. That is a different claim, and the panel column does not distinguish them.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid (TSO500_AS 2.3.0), paediatric

**Supporting**

- none

**Refuting**

- Immune dysregulation in human subjects with heterozygous germline mutations in CTLA4 *Science* 2014 — [PMID:25213377](https://pubmed.ncbi.nlm.nih.gov/25213377/)
- Autosomal dominant immune dysregulation syndrome in humans with CTLA4 mutations *Nature medicine* 2014 — [PMID:25329329](https://pubmed.ncbi.nlm.nih.gov/25329329/)

The phenotype of CTLA4 loss of function in humans is known, and it is not cancer. Heterozygous germline CTLA4 mutations — including a nonsense variant in exon 1 and splice-site and missense variants across six families — cause dysregulation of FoxP3+ Treg cells, hyperactivation of effector T cells, lymphocytic infiltration of target organs, hypogammaglobulinaemia and autoimmunity. No cohort has shown that somatic truncating CTLA4 variants are selected in tumours. A truncating CTLA4 call in a tumour-only assay is more likely to be a constitutional immune-dysregulation allele than a somatic driver, and that is a clinically actionable misreading in the wrong direction.

### deletion — refuting (low)

Flags: `reportDeletion` · Groups: adult_solid (TSO500_AS 2.3.0)

**Supporting**

- none

**Refuting**

- CTLA-4 Insufficiency due to a Novel CTLA-4 Deletion, Identified through Copy Number Variation Analysis *International archives of allergy and immunology* 2023 — [PMID:36273440](https://pubmed.ncbi.nlm.nih.gov/36273440/)

The only published CTLA4 deletion is germline, monoallelic, and causes familial autoimmunity with variable expressivity. Same argument as for truncating variants, with the same operational hazard.

### hotspot — untested

Flags: `reportSomaticHotspot` · Groups: adult_solid (TSO500_AS 2.3.0), paediatric

**Supporting**

- none

**Refuting**

- none found.

No recurrent somatic CTLA4 hotspot has been reported in any cancer. `CTLA4[Title] AND (driver OR oncogene OR somatic mutation)[Title]` returns a single record, and it concerns CTLA4-expressing myeloid cells rather than a somatic mutation.

### missense — untested

Flags: `reportMissense` · Groups: adult_solid (TSO500_AS 2.3.0), paediatric

**Supporting**

- none

**Refuting**

- none found.

Germline CTLA4 missense variants that impair ligand binding are well characterised and cause immune dysregulation [PMID:25329329](https://pubmed.ncbi.nlm.nih.gov/25329329/); somatic missense selection in tumours has not been tested.

### disruption — untested

Flags: `reportDisruption` · Groups: adult_solid (TSO500_AS 2.3.0), paediatric

**Supporting**

- none

**Refuting**

- none found.

Worth separating from the general "untested" verdict: structural rearrangement at the CTLA4 locus *is* the one oncogenic CTLA4 mechanism in the literature, via the CTLA4-CD28 fusion [PMID:26819049](https://pubmed.ncbi.nlm.nih.gov/26819049/), [PMID:35003894](https://pubmed.ncbi.nlm.nih.gov/35003894/). But that is a mature T-cell lymphoma lesion, the panels that set `reportDisruption` are the adult-solid TSO500 panel and the paediatric panel, and the haematological panel in this repository does not list CTLA4 at all. Untested in the settings where the flag is actually on.

## Evidence against

Searched deliberately: `CTLA4[Title] AND (passenger OR false positive OR artefact OR reappraisal OR revisited OR "not a driver")[Title]` — three records, of which one is directly relevant and used above [PMID:29472691](https://pubmed.ncbi.nlm.nih.gov/29472691/) and two concern xenotransplantation assay interference and Graves' disease genetics. Also searched `CTLA4[Title] AND (driver OR oncogene OR somatic mutation)[Title]` (1 record), `CTLA4[Title] AND (amplification OR copy number)[Title]` (1 record, a germline deletion), and `CTLA4[Title] AND (haploinsufficiency OR germline OR immune dysregulation)[Title]` (59 records, the first twenty reviewed).

The refuting column here is not empty, and that is the point: the published work on CTLA4 loss of function and on CTLA4 expression in tumours actively argues that the panels' claims describe the immune compartment rather than the tumour genome.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Immune dysregulation in human subjects with heterozygous germline mutations in CTLA4 *Science* | 2014 | [PMID:25213377](https://pubmed.ncbi.nlm.nih.gov/25213377/) · [doi](https://doi.org/10.1126/science.1255904) |
| 2 | Autosomal dominant immune dysregulation syndrome in humans with CTLA4 mutations *Nature medicine* | 2014 | [PMID:25329329](https://pubmed.ncbi.nlm.nih.gov/25329329/) · [doi](https://doi.org/10.1038/nm.3746) |
| 3 | CTLA-4 Insufficiency due to a Novel CTLA-4 Deletion, Identified through Copy Number Variation Analysis *International archives of allergy and immunology* | 2023 | [PMID:36273440](https://pubmed.ncbi.nlm.nih.gov/36273440/) · [doi](https://doi.org/10.1159/000527051) |
| 4 | Frequent CTLA4-CD28 gene fusion in diverse types of T-cell lymphoma *Haematologica* | 2016 | [PMID:26819049](https://pubmed.ncbi.nlm.nih.gov/26819049/) · [doi](https://doi.org/10.3324/haematol.2015.139253) |
| 5 | Comment on: Frequent CTLA4-CD28 gene fusion in diverse types of T-cell lymphoma, by Yoo et al. *Haematologica* | 2016 | [PMID:27252516](https://pubmed.ncbi.nlm.nih.gov/27252516/) · [doi](https://doi.org/10.3324/haematol.2016.147074) |
| 6 | Author reply to Comment on: Frequent CTLA4-CD28 gene fusion in diverse types of T-cell lymphoma, by Yoo et al. *Haematologica* | 2016 | [PMID:27252517](https://pubmed.ncbi.nlm.nih.gov/27252517/) · [doi](https://doi.org/10.3324/haematol.2016.148015) |
| 7 | Mice transgenic for human CTLA4-CD28 fusion gene show proliferation and transformation of ATLL-like and AITL-like T cells *Oncoimmunology* | 2022 | [PMID:35003894](https://pubmed.ncbi.nlm.nih.gov/35003894/) · [doi](https://doi.org/10.1080/2162402X.2021.2015170) |
| 8 | Personalized treatment of Sézary syndrome by targeting a novel CTLA4:CD28 fusion *Molecular genetics & genomic medicine* | 2015 | [PMID:25802883](https://pubmed.ncbi.nlm.nih.gov/25802883/) · [doi](https://doi.org/10.1002/mgg3.121) |
| 9 | CD11b+CTLA4+ myeloid cells are a key driver of tumor evasion in colorectal cancer *Journal for immunotherapy of cancer* | 2021 | [PMID:34261702](https://pubmed.ncbi.nlm.nih.gov/34261702/) · [doi](https://doi.org/10.1136/jitc-2021-002841) |
| 10 | A reappraisal of CTLA-4 checkpoint blockade in cancer immunotherapy *Cell research* | 2018 | [PMID:29472691](https://pubmed.ncbi.nlm.nih.gov/29472691/) · [doi](https://doi.org/10.1038/s41422-018-0011-0) |
| 11 | Improved survival with ipilimumab in patients with metastatic melanoma *The New England journal of medicine* | 2010 | [PMID:20525992](https://pubmed.ncbi.nlm.nih.gov/20525992/) · [doi](https://doi.org/10.1056/NEJMoa1003466) |
| 12 | Integrated molecular analysis of adult T cell leukemia/lymphoma *Nature genetics* | 2015 | [PMID:26437031](https://pubmed.ncbi.nlm.nih.gov/26437031/) · [doi](https://doi.org/10.1038/ng.3415) |
| 13 | Genomic landscape of young ATLL patients identifies frequent targetable CD28 fusions *Blood* | 2020 | [PMID:31961925](https://pubmed.ncbi.nlm.nih.gov/31961925/) · [doi](https://doi.org/10.1182/blood.2019001815) |
| 14 | Detection of Gene Fusion Transcripts in Peripheral T-Cell Lymphoma Using a Multiplexed Targeted Sequencing Assay *The Journal of molecular diagnostics : JMD* | 2021 | [PMID:34147695](https://pubmed.ncbi.nlm.nih.gov/34147695/) · [doi](https://doi.org/10.1016/j.jmoldx.2021.04.013) |
| 15 | Increased Risk for Malignancies in 131 Affected CTLA4 Mutation Carriers *Frontiers in immunology* | 2018 | [PMID:30250467](https://pubmed.ncbi.nlm.nih.gov/30250467/) · [doi](https://doi.org/10.3389/fimmu.2018.02012) |
| 16 | CTLA4 haploinsufficiency as a predisposition to classical Hodgkin lymphoma *Pediatric hematology and oncology* | 2020 | [PMID:31971458](https://pubmed.ncbi.nlm.nih.gov/31971458/) · [doi](https://doi.org/10.1080/08880018.2019.1710310) |
| 17 | A sporadic case of CTLA4 haploinsufficiency manifesting as Epstein-Barr virus-positive diffuse large B-cell lymphoma *Journal of clinical and experimental hematopathology : JCEH* | 2022 | [PMID:34707038](https://pubmed.ncbi.nlm.nih.gov/34707038/) · [doi](https://doi.org/10.3960/jslrt.21026) |

Rows 12–17 were added by the haematological review and resolved through PubMed on 2026-12-07. Aliases (`ALPS5`, `CD`, `CD152`, `CELIAC3`, `CTLA-4`, `GRD4`, `GSE`, `IDDM12`) were read from NCBI Gene GeneID:1493 on 2026-12-07; of these only `CD152` returns haematological records (one, on CTLA-4 expression by normal T cells in CLL), and the others are autoimmune-disease locus names that return no cancer-driver literature.

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CTLA4",
  "hgnc_id": "",
  "aliases": [
    "CTLA-4",
    "CD152",
    "ALPS5",
    "CD",
    "CELIAC3",
    "GRD4",
    "GSE",
    "IDDM12",
    "cytotoxic T lymphocyte antigen 4"
  ],
  "aliases_source": "NCBI Gene GeneID:1493, read 2026-12-07",
  "generated": "2026-12-02",
  "verdict": "contested",
  "summary": "CTLA4 is an established immunotherapy target and a poor driver gene: it encodes an inhibitory receptor on T cells, so the CTLA4 signal in a solid tumour comes from the infiltrate rather than the tumour genome, and the published consequence of CTLA4 loss of function is an inherited immune dysregulation syndrome whose cancer excess is EBV-driven lymphoma in germline carriers (ten lymphomas among 131 affected carriers, PMID:30250467), not somatic tumour-suppressor loss. The one genuinely oncogenic CTLA4 lesion is the CTLA4-CD28 fusion of mature T-cell lymphomas and ATLL, a haematological group none of the panels listing CTLA4 covers.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "melanoma",
        "colorectal"
      ],
      "note": "Neither the Hartwig ONCO call nor the TSO500 TSG call is supported: CTLA-4 is an inhibitory receptor on immune cells, the tumour-evasion signal in colorectal models comes from CD11b+CTLA4+ myeloid cells, and anti-CTLA-4 efficacy is Fc-receptor-dependent Treg depletion. The class is `treatment` of the target kind — anti-CTLA-4 antibodies bind the receptor itself — which is why the gene is worth reporting even though the solid-tumour signal comes from the infiltrate rather than the tumour genome. The one documented oncogenic CTLA4 mechanism anywhere is gain of function by rearrangement, and that is haematological; it is recorded in that row."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "angioimmunoblastic T-cell lymphoma",
        "peripheral T-cell lymphoma NOS",
        "adult T-cell leukaemia/lymphoma",
        "extranodal NK/T-cell lymphoma",
        "Sezary syndrome",
        "EBV-positive diffuse large B-cell lymphoma (germline carriers)",
        "classical Hodgkin lymphoma (germline carriers)"
      ],
      "note": "Somatic onco rests on the gain-of-function CTLA4-CD28 fusion, found independently in 426 ATLL cases (PMID:26437031) and in 3 of 8 young ATLL cases where it recruits PI3K p85, drives AKT/ERK and confers CTLA4-blockade-sensitive cytokine-independent growth (PMID:31961925), though its frequency is disputed and one multiplexed assay found it in only 1 of 239 PTCLs (PMID:34147695); germline is recorded because CTLA4 haploinsufficiency carriers show 17 malignancies among 131 affected (12.9%), ten of them lymphomas and mostly EBV-associated (PMID:30250467), a predisposition by failure of viral immune surveillance rather than tumour-suppressor loss, which is why the class is germline and not tsg."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No study has tested somatic CTLA4 events as drivers in paediatric cancer, so the class recorded is `germline`: CTLA4 haploinsufficiency presents in childhood and carries a lymphoma predisposition by failure of viral immune surveillance. That makes a paediatric tumour-only truncating call a particular hazard, because the variant it reports is most likely constitutional."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports CTLA4 amplification as a driver in solid tumours. The only indirect link is that the oncogenic CTLA4-CD28 fusion arises by partial gene duplication at 2q33, which is a T-cell lymphoma event."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:25213377",
        "PMID:34261702"
      ],
      "note": "High CTLA4 in bulk tumour RNA measures lymphocyte and myeloid infiltration, not a tumour-cell driver event. It may be a useful immunotherapy biomarker, but that is a different claim from the one a driver panel makes."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:25213377",
        "PMID:25329329"
      ],
      "note": "The known phenotype of human CTLA4 loss of function is an autosomal dominant immune dysregulation syndrome with Treg dysfunction and autoimmunity, not tumour formation. No cohort has shown selection on somatic truncating CTLA4 variants."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:36273440"
      ],
      "note": "The only published CTLA4 deletion is a germline monoallelic deletion-insertion causing familial autoimmunity with variable expressivity; no somatic deletion has been reported as a cancer driver."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic CTLA4 hotspot has been reported in any cancer."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Germline missense variants impairing ligand binding are well characterised and cause immune dysregulation; somatic missense selection in tumours has not been tested."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Rearrangement at the CTLA4 locus is the one oncogenic CTLA4 mechanism in the literature, via CTLA4-CD28 fusion, but that is a mature T-cell lymphoma lesion and untested in the adult solid and paediatric settings where this flag is set."
    }
  ],
  "panel_claims": {
    "gene": "CTLA4",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-3.0.0",
        "name": "Hartwig_AS",
        "version": "3.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-3.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
            }
          },
          {
            "event": "expression",
            "label": "Expression outlier",
            "columns": {
              "reportHighExpression": "TRUE"
            }
          }
        ]
      },
      {
        "panel": "tso500-2.3.0",
        "name": "TSO500_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "illumina",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/illumina/tso500-2.3.0.DriverGenePanel.tsv",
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
        "panel": "itcc-pedcan",
        "name": "ITCC_PEAD",
        "version": "1.0.0",
        "group": "paediatric",
        "vendor": "itcc",
        "creator": "ITCC",
        "file": "paediatric/itcc/itcc-pedcan.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "TRUE"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "TRUE",
              "reportSplice": "TRUE"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
        ],
        "classes": [
          "onco",
          "tsg"
        ],
        "events": [
          "amplification",
          "expression",
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:25213377",
      "type": "publication",
      "title": "Immune dysregulation in human subjects with heterozygous germline mutations in CTLA4.",
      "journal": "Science (New York, N.Y.)",
      "year": 2014,
      "pmid": "25213377",
      "doi": "10.1126/science.1255904",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25213377/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25329329",
      "type": "publication",
      "title": "Autosomal dominant immune dysregulation syndrome in humans with CTLA4 mutations.",
      "journal": "Nature medicine",
      "year": 2014,
      "pmid": "25329329",
      "doi": "10.1038/nm.3746",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25329329/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:36273440",
      "type": "publication",
      "title": "CTLA-4 Insufficiency due to a Novel CTLA-4 Deletion, Identified through Copy Number Variation Analysis.",
      "journal": "International archives of allergy and immunology",
      "year": 2023,
      "pmid": "36273440",
      "doi": "10.1159/000527051",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36273440/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26819049",
      "type": "publication",
      "title": "Frequent CTLA4-CD28 gene fusion in diverse types of T-cell lymphoma.",
      "journal": "Haematologica",
      "year": 2016,
      "pmid": "26819049",
      "doi": "10.3324/haematol.2015.139253",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26819049/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27252516",
      "type": "publication",
      "title": "Comment on: Frequent CTLA4-CD28 gene fusion in diverse types of T-cell lymphoma, by Yoo et al.",
      "journal": "Haematologica",
      "year": 2016,
      "pmid": "27252516",
      "doi": "10.3324/haematol.2016.147074",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27252516/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27252517",
      "type": "publication",
      "title": "Author reply to Comment on: Frequent CTLA4-CD28 gene fusion in diverse types of T-cell lymphoma, by Yoo et al.",
      "journal": "Haematologica",
      "year": 2016,
      "pmid": "27252517",
      "doi": "10.3324/haematol.2016.148015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27252517/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:35003894",
      "type": "publication",
      "title": "Mice transgenic for human CTLA4-CD28 fusion gene show proliferation and transformation of ATLL-like and AITL-like T cells.",
      "journal": "Oncoimmunology",
      "year": 2022,
      "pmid": "35003894",
      "doi": "10.1080/2162402X.2021.2015170",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35003894/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25802883",
      "type": "publication",
      "title": "Personalized treatment of Sézary syndrome by targeting a novel CTLA4:CD28 fusion.",
      "journal": "Molecular genetics & genomic medicine",
      "year": 2015,
      "pmid": "25802883",
      "doi": "10.1002/mgg3.121",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25802883/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:34261702",
      "type": "publication",
      "title": "CD11b+CTLA4+ myeloid cells are a key driver of tumor evasion in colorectal cancer.",
      "journal": "Journal for immunotherapy of cancer",
      "year": 2021,
      "pmid": "34261702",
      "doi": "10.1136/jitc-2021-002841",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34261702/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29472691",
      "type": "publication",
      "title": "A reappraisal of CTLA-4 checkpoint blockade in cancer immunotherapy.",
      "journal": "Cell research",
      "year": 2018,
      "pmid": "29472691",
      "doi": "10.1038/s41422-018-0011-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29472691/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20525992",
      "type": "publication",
      "title": "Improved survival with ipilimumab in patients with metastatic melanoma.",
      "journal": "The New England journal of medicine",
      "year": 2010,
      "pmid": "20525992",
      "doi": "10.1056/NEJMoa1003466",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20525992/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26437031",
      "type": "publication",
      "title": "Integrated molecular analysis of adult T cell leukemia/lymphoma.",
      "journal": "Nature genetics",
      "year": 2015,
      "pmid": "26437031",
      "doi": "10.1038/ng.3415",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26437031/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:31961925",
      "type": "publication",
      "title": "Genomic landscape of young ATLL patients identifies frequent targetable CD28 fusions.",
      "journal": "Blood",
      "year": 2020,
      "pmid": "31961925",
      "doi": "10.1182/blood.2019001815",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31961925/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:34147695",
      "type": "publication",
      "title": "Detection of Gene Fusion Transcripts in Peripheral T-Cell Lymphoma Using a Multiplexed Targeted Sequencing Assay.",
      "journal": "The Journal of molecular diagnostics : JMD",
      "year": 2021,
      "pmid": "34147695",
      "doi": "10.1016/j.jmoldx.2021.04.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34147695/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:30250467",
      "type": "publication",
      "title": "Increased Risk for Malignancies in 131 Affected CTLA4 Mutation Carriers.",
      "journal": "Frontiers in immunology",
      "year": 2018,
      "pmid": "30250467",
      "doi": "10.3389/fimmu.2018.02012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30250467/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:31971458",
      "type": "publication",
      "title": "CTLA4 haploinsufficiency as a predisposition to classical Hodgkin lymphoma.",
      "journal": "Pediatric hematology and oncology",
      "year": 2020,
      "pmid": "31971458",
      "doi": "10.1080/08880018.2019.1710310",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31971458/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:34707038",
      "type": "publication",
      "title": "A sporadic case of CTLA4 haploinsufficiency manifesting as Epstein-Barr virus-positive diffuse large B-cell lymphoma.",
      "journal": "Journal of clinical and experimental hematopathology : JCEH",
      "year": 2022,
      "pmid": "34707038",
      "doi": "10.3960/jslrt.21026",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34707038/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
