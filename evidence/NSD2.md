# NSD2 — evidence as a cancer driver

NSD2 — published for most of its life as MMSET or WHSC1 — is a genuine, uncontested cancer gene, and the first in this batch where the panels are broadly right. It is the gene dysregulated by the t(4;14) translocation of multiple myeloma, and it carries a recurrent activating hotspot, p.Glu1099Lys, found in 14% of ETV6-RUNX1 paediatric acute lymphoblastic leukaemias. Both claims rest on functional work as well as cohorts. Two things still need saying. First, the evidence is haematological and paediatric; the adult solid tumour claim is supported by *expression* work in metastatic prostate cancer, while the only adult solid *mutation* evidence found runs the other way — NSD1 and NSD2 damaging mutations mark laryngeal tumours with **better** prognosis. Second, the IntOGen haematological panel flags hotspot, missense and amplification but not disruption, so it cannot see the structural rearrangement that is the defining NSD2 event in myeloma.

**Verdict:** `established` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

All six panels agree that NSD2 is an oncogene, which matches the literature. The disagreement is about which events to report.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | missense, amplification; expression (`reportHighExpression`, 3.0.0 only) |
| `haematological` | IntOGen haematological 1.0.0 | ONCO | hotspot, missense, amplification |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, disruption, amplification |

Only the paediatric panel sets `reportDisruption`. NSD2 is absent from Hartwig_AS 5.34, so it entered the adult series at 2.0.0.

## Gene class by cancer type

### Haematological — ONCO (high confidence)

The t(4;14)(p16.3;q32.3) translocation, present in about a quarter of multiple myeloma tumours, has breakpoints telomeric to and within the 5' introns of a then-novel gene named MMSET, producing IgH/MMSET hybrid transcripts while also overexpressing MMSET from endogenous 4p16 promoters; the translocation dysregulates FGFR3 on der(14) and MMSET on der(4) simultaneously [PMID:9787135](https://pubmed.ncbi.nlm.nih.gov/9787135/). The consequence is epigenetic: high MMSET levels in t(4;14) myeloma cells raise H3K36 methylation and lower H3K27 methylation genome-wide, opening chromatin, and loss of MMSET expression alters adhesion, suppresses growth and induces apoptosis — effects that require the enzyme's methyltransferase activity [PMID:20974671](https://pubmed.ncbi.nlm.nih.gov/20974671/). That is a cohort, a mechanism and a dependency, which is as complete a case as a driver gene call gets.

The activating point mutation is also lymphoid. NSD2 p.Glu1099Lys enhances methyltransferase activity and produces altered global chromatin methylation in lymphoid malignancies [PMID:23823660](https://pubmed.ncbi.nlm.nih.gov/23823660/).

### Paediatric — ONCO (high confidence)

A mass-spectrometry survey of global histone modifications across 115 Cancer Cell Line Encyclopedia lines identified a chromatin signature of increased H3K36 dimethylation shared by lines with NSD2 translocations and by non-translocated acute lymphoblastic leukaemia lines carrying a previously unknown NSD2 p.E1099K variant. Ectopic expression of the variant reproduced the hyperactivation signature and promoted transformation; NSD2 knockdown selectively inhibited proliferation of NSD2-mutant lines and impaired in vivo growth of an NSD2-mutant ALL xenograft; and sequencing of more than 1,000 paediatric cancer genomes found p.E1099K in 14% of t(12;21) ETV6-RUNX1-containing ALLs [PMID:24076604](https://pubmed.ncbi.nlm.nih.gov/24076604/). The clinical relevance has since been extended: NSD2 p.E1099K drives glucocorticoid resistance in relapsed paediatric ALL by repressing the glucocorticoid receptor, and PRC2 inhibitors reverse that resistance in cell lines and patient-derived xenografts [PMID:34417224](https://pubmed.ncbi.nlm.nih.gov/34417224/).

This is a hotspot in the strict sense — one residue, recurrent, functionally validated, with a therapeutic consequence attached — and the paediatric panel is right to flag it.

### Adult solid tumours — ONCO at the expression level, moderate confidence

The adult solid claim is real but rests on a different kind of evidence, and it does not support the same flags.

Cross-species master-regulator analysis comparing genetically engineered mouse models of prostate cancer with human signatures identified NSD2 as a conserved driver of metastatic progression: NSD2 is robustly expressed in lethal human prostate cancer, and silencing it inhibits metastasis of mouse allografts in vivo [PMID:30518758](https://pubmed.ncbi.nlm.nih.gov/30518758/). That is a dependency, and it justifies `reportHighExpression` in Hartwig_AS 3.0.0.

It does not justify `reportMissense`, and the adult solid mutation evidence found here points the opposite way. In squamous cell carcinoma of the head and neck, integrative clustering identified laryngeal subclasses with distinct prognosis, and better prognosis was strongly associated with **damaging** mutations of the methyltransferases NSD1 and NSD2, confirmed in an independent validation cohort of 63 laryngeal cancer patients; NSD1/2 mutations were not prognostic in non-laryngeal SCCHN [PMID:29176703](https://pubmed.ncbi.nlm.nih.gov/29176703/). A damaging mutation that marks a *better* outcome is loss-of-function behaviour, not oncogene activation. Reporting NSD2 missense variants in an adult solid tumour under `likelihoodType=ONCO` therefore risks presenting a favourable-prognosis marker as an activating driver event.

## Events

### hotspot — supporting (high)

Flags: `reportSomaticHotspot` · Groups: haematological, paediatric

**Supporting**

- NSD2 p.E1099K identified in non-translocated ALL cell lines sharing an H3K36me2-high chromatin signature; ectopic expression promoted transformation, knockdown inhibited mutant-line proliferation and xenograft growth, and the variant was found in 14% of t(12;21) ETV6-RUNX1 ALLs across more than 1,000 paediatric cancer genomes — [PMID:24076604](https://pubmed.ncbi.nlm.nih.gov/24076604/)
- The same point mutation enhances NSD2 methyltransferase activity and alters global chromatin methylation in lymphoid malignancies — [PMID:23823660](https://pubmed.ncbi.nlm.nih.gov/23823660/)
- p.E1099K confers glucocorticoid resistance in relapsed paediatric ALL, reversible with PRC2 inhibitors — a therapeutic consequence that makes reporting the hotspot actionable — [PMID:34417224](https://pubmed.ncbi.nlm.nih.gov/34417224/)

**Refuting**

- None found. Searched for reappraisals and negative replications of E1099K; none returned.

The adult solid panels do **not** set `reportSomaticHotspot` for NSD2. Given that E1099K is a single, well-characterised activating residue, that omission is worth a maintainer's attention — though the published burden is lymphoid, so `untested` rather than wrong.

### missense — mixed (moderate)

Flags: `reportMissense` · Groups: adult_solid, haematological, paediatric

**Supporting**

- p.E1099K is itself a missense variant, functionally validated as activating — [PMID:24076604](https://pubmed.ncbi.nlm.nih.gov/24076604/), [PMID:23823660](https://pubmed.ncbi.nlm.nih.gov/23823660/)

**Refuting**

- In laryngeal squamous cell carcinoma, damaging NSD1 and NSD2 mutations were strongly associated with *better* prognosis in a discovery and an independent 63-patient validation cohort, and were not prognostic in non-laryngeal SCCHN — loss-of-function behaviour in an adult solid tumour, opposite in sign to the ONCO call — [PMID:29176703](https://pubmed.ncbi.nlm.nih.gov/29176703/)

`mixed` because the split is by setting, not by quality. In lymphoid malignancy a specific NSD2 missense change is activating and actionable. In adult solid tumours the published association is with damaging mutations and favourable outcome. A blanket `reportMissense` under ONCO reports both the same way.

### disruption — supporting (high)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- The t(4;14) breakpoints fall telomeric to and within the 5' introns of MMSET/NSD2, generating IgH/MMSET hybrid transcripts and overexpression; this is the event that defines about a quarter of multiple myeloma — [PMID:9787135](https://pubmed.ncbi.nlm.nih.gov/9787135/)
- MMSET overexpression in t(4;14) myeloma cells drives a genome-wide H3K36me2/H3K27me3 switch, and loss of MMSET suppresses growth and induces apoptosis — the rearrangement is a dependency, not a marker — [PMID:20974671](https://pubmed.ncbi.nlm.nih.gov/20974671/)
- Cell lines carrying NSD2 translocations share the H3K36me2-high signature that the E1099K variant reproduces — [PMID:24076604](https://pubmed.ncbi.nlm.nih.gov/24076604/)

**Refuting**

- None found.

This is the best-supported NSD2 event in the literature, and only the paediatric panel sets it.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: adult_solid, haematological, paediatric

**Supporting / Refuting**

- None found either way. No publication reporting focal NSD2/MMSET/WHSC1 amplification as a driver event in any cancer was found.

All six panels set this flag and nothing in the literature addresses it. `(NSD2 OR WHSC1) AND amplification[Title]` returns two records, both using multiplex ligation-dependent probe *amplification* as an assay to characterise Wolf-Hirschhorn syndrome — a constitutional **deletion** of 4p16.3 including WHSC1 [PMID:26960370](https://pubmed.ncbi.nlm.nih.gov/26960370/), [PMID:26927259](https://pubmed.ncbi.nlm.nih.gov/26927259/). The best-known copy-number event at this locus is therefore germline hemizygous loss causing a developmental syndrome, which is the opposite direction to the flag. NSD2 is deregulated in cancer by translocation and by point mutation, in both cases raising activity without increasing gene dosage.

### expression — supporting (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- NSD2 is robustly expressed in lethal human prostate cancer and its silencing inhibits metastasis of mouse allografts in vivo, identified by cross-species master-regulator analysis as a conserved driver of metastatic progression — [PMID:30518758](https://pubmed.ncbi.nlm.nih.gov/30518758/)
- In the haematological setting, overexpression without copy gain is the established mode of NSD2 deregulation, which supports expression as the right readout for this gene generally — [PMID:20974671](https://pubmed.ncbi.nlm.nih.gov/20974671/)

**Refuting**

- None found specific to expression.

This is the adult solid flag that the evidence actually fits, and it exists only in Hartwig_AS 3.0.0.

## Evidence against

Searched deliberately. Aliases were searched, not assumed: NCBI Gene record 7468 lists KMT3F, KMT3G, MMSET, RAUST, REIIBP, TRX5, WHS and WHSC1, and places NSD2 at 4p16.3 ([NCBI Gene 7468](https://www.ncbi.nlm.nih.gov/gene/7468)). This matters more for NSD2 than for most genes, because almost the entire myeloma literature was published under MMSET or WHSC1 — `(MMSET[Title] OR NSD2[Title]) AND myeloma[Title]` returns 46 records, and the foundational 1998 paper indexes only as MMSET. The isoform alias REIIBP returns a further set of myeloma-focused methyltransferase papers and nothing about solid tumours. The reverse error appeared too: `RAUST[Title]` returns a cardiology trial acronym with no connection to this gene, which was excluded.

On the driver question itself, no reappraisal, retraction or failed replication of the t(4;14) or E1099K findings was found. The Lawrence 2013 artefact test [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not bite here: the NSD2 claims do not rest on recurrence in a single cohort but on a chromosomal translocation characterised in 1998, a hotspot residue found across more than 1,000 paediatric genomes and reproduced by ectopic expression, and knockdown dependencies in cell lines and xenografts in both settings.

The refuting evidence that does exist is specific and worth keeping: damaging NSD1/NSD2 mutations mark better-prognosis laryngeal cancer [PMID:29176703](https://pubmed.ncbi.nlm.nih.gov/29176703/), and no amplification evidence exists in any setting.

## Sources

Resolved through PubMed on 2026-12-02 and 2026-12-03; titles, journals, years and DOIs are as the API returned them. PMID:9787135 predates DOI assignment for that journal and the API returned none, so the PubMed link is the only identifier given. The NCBI Gene record was read through the E-utilities API on 2026-12-03; database content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | The t(4;14) translocation in myeloma dysregulates both FGFR3 and a novel gene, MMSET, resulting in IgH/MMSET hybrid transcripts. *Blood* | 1998 | [PMID:9787135](https://pubmed.ncbi.nlm.nih.gov/9787135/) |
| 2 | The MMSET histone methyl transferase switches global histone methylation and alters gene expression in t(4;14) multiple myeloma cells. *Blood* | 2011 | [PMID:20974671](https://pubmed.ncbi.nlm.nih.gov/20974671/) · [doi](https://doi.org/10.1182/blood-2010-07-298349) |
| 3 | Global chromatin profiling reveals NSD2 mutations in pediatric acute lymphoblastic leukemia. *Nature genetics* | 2013 | [PMID:24076604](https://pubmed.ncbi.nlm.nih.gov/24076604/) · [doi](https://doi.org/10.1038/ng.2777) |
| 4 | Point mutation E1099K in MMSET/NSD2 enhances its methyltranferase activity and leads to altered global chromatin methylation in lymphoid malignancies. *Leukemia* | 2014 | [PMID:23823660](https://pubmed.ncbi.nlm.nih.gov/23823660/) · [doi](https://doi.org/10.1038/leu.2013.204) |
| 5 | PRC2 Inhibitors Overcome Glucocorticoid Resistance Driven by NSD2 Mutation in Pediatric Acute Lymphoblastic Leukemia. *Cancer discovery* | 2022 | [PMID:34417224](https://pubmed.ncbi.nlm.nih.gov/34417224/) · [doi](https://doi.org/10.1158/2159-8290.CD-20-1771) |
| 6 | NSD2 is a conserved driver of metastatic prostate cancer progression. *Nature communications* | 2018 | [PMID:30518758](https://pubmed.ncbi.nlm.nih.gov/30518758/) · [doi](https://doi.org/10.1038/s41467-018-07511-4) |
| 7 | NSD1- and NSD2-damaging mutations define a subset of laryngeal tumors with favorable prognosis. *Nature communications* | 2017 | [PMID:29176703](https://pubmed.ncbi.nlm.nih.gov/29176703/) · [doi](https://doi.org/10.1038/s41467-017-01877-7) |
| 8 | Analyses of Genotypes and Phenotypes of Ten Chinese Patients with Wolf-Hirschhorn Syndrome by Multiplex Ligation-dependent Probe Amplification and Array Comparative Genomic Hybridization. *Chinese medical journal* | 2016 | [PMID:26960370](https://pubmed.ncbi.nlm.nih.gov/26960370/) · [doi](https://doi.org/10.4103/0366-6999.177996) |
| 9 | Detection of recurrent 4p16.3 microdeletion with 2p25.3 microduplication by multiplex ligation-dependent probe amplification and array comparative genomic hybridization in a fetus from a family with Wolf-Hirschhorn syndrome. *Taiwanese journal of obstetrics & gynecology* | 2016 | [PMID:26927259](https://pubmed.ncbi.nlm.nih.gov/26927259/) · [doi](https://doi.org/10.1016/j.tjog.2015.12.006) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | NCBI Gene — NSD2 (Gene ID 7468): aliases `KMT3F`, `KMT3G`, `MMSET`, `RAUST`, `REIIBP`, `TRX5`, `WHS`, `WHSC1`; location 4p16.3 | — | [ncbi.nlm.nih.gov/gene/7468](https://www.ncbi.nlm.nih.gov/gene/7468) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NSD2",
  "hgnc_id": "",
  "aliases": [
    "MMSET",
    "WHSC1",
    "REIIBP",
    "KMT3F",
    "KMT3G",
    "TRX5",
    "WHS",
    "RAUST"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "established",
  "summary": "NSD2 (MMSET/WHSC1) is an uncontested oncogene: the t(4;14) translocation deregulates it in about a quarter of multiple myeloma, and the activating hotspot p.E1099K occurs in 14% of ETV6-RUNX1 paediatric ALL, with knockdown dependencies and a therapeutic consequence in both settings. The caveats are that the adult solid claim rests on prostate cancer expression work rather than mutation - the one adult solid mutation finding links damaging NSD2 mutations to better laryngeal prognosis - and that the haematological panel omits reportDisruption, so it cannot see the t(4;14) rearrangement that defines the gene.",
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
        "metastatic prostate carcinoma",
        "laryngeal squamous cell carcinoma (opposite direction)"
      ],
      "note": "Supported at the expression level: NSD2 is robustly expressed in lethal prostate cancer and silencing it inhibits metastasis of mouse allografts. Not supported at the mutation level: damaging NSD1/NSD2 mutations mark laryngeal tumours with better prognosis, which is loss-of-function behaviour and the opposite sign to an activating oncogene call."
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
        "multiple myeloma (t(4;14))",
        "lymphoid malignancies"
      ],
      "note": "The t(4;14) breakpoints fall within the 5' introns of MMSET/NSD2, producing IgH/MMSET hybrid transcripts and overexpression in about a quarter of myeloma; high MMSET drives a genome-wide H3K36me2/H3K27me3 switch and its loss suppresses growth and induces apoptosis, a dependency requiring methyltransferase activity."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "ETV6-RUNX1 B-cell acute lymphoblastic leukaemia"
      ],
      "note": "NSD2 p.E1099K was found in 14% of t(12;21) ETV6-RUNX1 ALLs across more than 1,000 paediatric cancer genomes; ectopic expression reproduced the H3K36me2-high signature and promoted transformation, knockdown impaired xenograft growth, and the variant confers glucocorticoid resistance that PRC2 inhibitors reverse."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:24076604",
        "PMID:23823660",
        "PMID:34417224"
      ],
      "refuting": [],
      "note": "p.E1099K is a single recurrent activating residue, found in 14% of ETV6-RUNX1 ALL, validated by ectopic expression and knockdown, enhancing methyltransferase activity, and carrying a therapeutic consequence through glucocorticoid resistance reversible by PRC2 inhibition. No adult solid panel sets this flag."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:24076604",
        "PMID:23823660"
      ],
      "refuting": [
        "PMID:29176703"
      ],
      "note": "Split by setting rather than by quality: in lymphoid malignancy the E1099K missense change is activating and actionable, while in laryngeal squamous cell carcinoma damaging NSD1/NSD2 mutations were associated with better prognosis in a discovery and a 63-patient validation cohort. A blanket reportMissense under ONCO reports both the same way."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:9787135",
        "PMID:20974671",
        "PMID:24076604"
      ],
      "refuting": [],
      "note": "The best-supported NSD2 event in the literature: t(4;14) breakpoints within the gene's 5' introns deregulate it in about a quarter of multiple myeloma, and the resulting overexpression is a dependency. Only the paediatric panel sets this flag."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "All six panels set this flag and no publication reporting focal NSD2 amplification as a driver event in any cancer was found. The best-known copy-number event at 4p16.3 is the constitutional hemizygous deletion of Wolf-Hirschhorn syndrome, the opposite direction; NSD2 is deregulated by translocation and point mutation, which raise activity without increasing gene dosage."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:30518758",
        "PMID:20974671"
      ],
      "refuting": [],
      "note": "NSD2 is robustly expressed in lethal prostate cancer and silencing it inhibits allograft metastasis; overexpression without copy gain is also the established mode of NSD2 deregulation in myeloma. This is the adult solid flag the evidence actually fits, and it exists only in Hartwig_AS 3.0.0."
    }
  ],
  "sources": [
    {
      "id": "PMID:9787135",
      "type": "publication",
      "title": "The t(4;14) translocation in myeloma dysregulates both FGFR3 and a novel gene, MMSET, resulting in IgH/MMSET hybrid transcripts.",
      "journal": "Blood",
      "year": 1998,
      "pmid": "9787135",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9787135/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:20974671",
      "type": "publication",
      "title": "The MMSET histone methyl transferase switches global histone methylation and alters gene expression in t(4;14) multiple myeloma cells.",
      "journal": "Blood",
      "year": 2011,
      "pmid": "20974671",
      "doi": "10.1182/blood-2010-07-298349",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20974671/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:24076604",
      "type": "publication",
      "title": "Global chromatin profiling reveals NSD2 mutations in pediatric acute lymphoblastic leukemia.",
      "journal": "Nature genetics",
      "year": 2013,
      "pmid": "24076604",
      "doi": "10.1038/ng.2777",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24076604/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:23823660",
      "type": "publication",
      "title": "Point mutation E1099K in MMSET/NSD2 enhances its methyltranferase activity and leads to altered global chromatin methylation in lymphoid malignancies.",
      "journal": "Leukemia",
      "year": 2014,
      "pmid": "23823660",
      "doi": "10.1038/leu.2013.204",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23823660/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:34417224",
      "type": "publication",
      "title": "PRC2 Inhibitors Overcome Glucocorticoid Resistance Driven by NSD2 Mutation in Pediatric Acute Lymphoblastic Leukemia.",
      "journal": "Cancer discovery",
      "year": 2022,
      "pmid": "34417224",
      "doi": "10.1158/2159-8290.CD-20-1771",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34417224/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30518758",
      "type": "publication",
      "title": "NSD2 is a conserved driver of metastatic prostate cancer progression.",
      "journal": "Nature communications",
      "year": 2018,
      "pmid": "30518758",
      "doi": "10.1038/s41467-018-07511-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30518758/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:29176703",
      "type": "publication",
      "title": "NSD1- and NSD2-damaging mutations define a subset of laryngeal tumors with favorable prognosis.",
      "journal": "Nature communications",
      "year": 2017,
      "pmid": "29176703",
      "doi": "10.1038/s41467-017-01877-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29176703/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26960370",
      "type": "publication",
      "title": "Analyses of Genotypes and Phenotypes of Ten Chinese Patients with Wolf-Hirschhorn Syndrome by Multiplex Ligation-dependent Probe Amplification and Array Comparative Genomic Hybridization.",
      "journal": "Chinese medical journal",
      "year": 2016,
      "pmid": "26960370",
      "doi": "10.4103/0366-6999.177996",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26960370/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26927259",
      "type": "publication",
      "title": "Detection of recurrent 4p16.3 microdeletion with 2p25.3 microduplication by multiplex ligation-dependent probe amplification and array comparative genomic hybridization in a fetus from a family with Wolf-Hirschhorn syndrome.",
      "journal": "Taiwanese journal of obstetrics & gynecology",
      "year": 2016,
      "pmid": "26927259",
      "doi": "10.1016/j.tjog.2015.12.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26927259/",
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
    },
    {
      "id": "NCBI:Gene:7468",
      "type": "database",
      "title": "NCBI Gene — NSD2 (Gene ID 7468): aliases KMT3F, KMT3G, MMSET, RAUST, REIIBP, TRX5, WHS, WHSC1; location 4p16.3",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/7468",
      "verified": "fetched",
      "verified_on": "2026-12-03"
    }
  ],
  "panel_claims": {
    "gene": "NSD2",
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
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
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
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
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
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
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
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
            }
          },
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
        "panel": "intogen-haematological",
        "name": "IntOGen haematological drivers",
        "version": "1.0.0",
        "group": "haematological",
        "vendor": "oncocommons",
        "creator": "OncoCommons",
        "file": "haematological/oncocommons/intogen-haematological.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
          "hartwig-wgts-panel-3.0.0"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "missense",
          "amplification",
          "expression"
        ]
      },
      {
        "group": "haematological",
        "panels": [
          "intogen-haematological"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "amplification"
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
          "disruption",
          "amplification"
        ]
      }
    ]
  }
}
```
