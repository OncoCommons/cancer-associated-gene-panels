# NPAP1 — evidence as a cancer driver

NPAP1, formerly C15orf2, is an intronless, primate-specific, imprinted gene inside the Prader-Willi syndrome region at 15q11.2. Its transcription is confined to testis and fetal brain, it has no rodent orthologue, and the one thing established about its protein is that it sits at the nuclear pore complex. Four Hartwig adult solid panels call it a tumour suppressor and ask for missense and nonsense variants; the ITCC paediatric panel calls it an oncogene and asks for deletions. Those two calls contradict each other, and neither has a cohort or a functional study behind it. What the cancer literature actually contains is three small studies in which NPAP1 appears as a prognostic marker — a 47-patient neuroendocrine series, a 51-patient ovarian ctDNA panel, and a 46-sample thyroid proteomic classifier — none of which tests whether mutating the gene does anything. The verdict is `insufficient` rather than `refuted`: nobody has published that NPAP1 is a passenger, because nobody has published a serious test either way. But every structural feature of this gene — low tissue-restricted expression, long transcript, intronless, imprinted, surrounded by partially duplicated paralogues — is a covariate of the significance artefact described by Lawrence 2013, and that is the first thing a curator should weigh.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-03 · **Panels listing it:** 5

## Panel claims

`gene_context.py` reports that the panels do not agree on this gene's class, and the disagreement is total: opposite modes of action, non-overlapping event sets.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | TSG | missense (`reportMissense`), truncating (`reportNonsense`) |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | deletion (`reportDeletion`) |

NPAP1 is absent from Hartwig_AS 5.34, the oldest panel here, so it was added at 2.0.0 and is still present in 3.0.0 — the reverse of the trajectory of the olfactory receptors reviewed alongside it. No haematological panel lists it.

## Gene class by cancer type

### Adult solid tumours — no class established, low confidence

The JSON records `tsg` at `low` confidence to mirror the panel claim under test. No publication supports a tumour-suppressor role for NPAP1 in any adult solid tumour.

What is established is the gene itself. C15orf2 was identified as an intronless gene in the Prader-Willi critical region between MAGEL2 and SNURF-SNRPN, associated with a CpG island methylated in every tissue tested except germ cells, transcribed as a 7.5-kb mRNA encoding a predicted 1156-amino-acid protein of unknown function, with transcription occurring exclusively in testis and biallelic expression in adult testis; zoo-blot analysis found related sequences in other primates but not in non-primate DNA [PMID:10783265](https://pubmed.ncbi.nlm.nih.gov/10783265/). Reinvestigation showed that it is also expressed in fetal brain and that expression there is monoallelic, placing it among the imprinted genes of the region alongside the newly described PWRN1 and PWRN2, which themselves exist as several partially duplicated copies [PMID:17337158](https://pubmed.ncbi.nlm.nih.gov/17337158/). The protein was later shown to localise to the inner face of the nuclear envelope in association with the nuclear pore complex and the lamina, which is the basis of the current name; the gene has no orthologue in rodents and appears to be under strong positive selection in primates [PMID:22694955](https://pubmed.ncbi.nlm.nih.gov/22694955/).

Two consequences follow for a driver panel. First, a gene transcribed only in testis and fetal brain is not expressed in the tissues these adult panels cover, and Lawrence 2013 showed that regional mutation rate correlates strongly with transcriptional activity as well as replication timing — low-expression genes carry a higher background rate and are precisely the genes that reach spurious significance when that heterogeneity is not modelled [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). Second, the absence of a rodent orthologue means the usual route to functional validation is closed; there is no mouse model of NPAP1 loss, and none can be made.

The cancer literature is thin and entirely observational. In 47 patients with neuroendocrine neoplasms profiled by NGS, NPAP1 was one of seven genes (with MLH3, NACA, NOTCH1, RANBP17, TSC2 and ZFHX4) whose mutation defined a prognostic signature, patients mutated in any of the seven showing significantly poorer survival [PMID:37086484](https://pubmed.ncbi.nlm.nih.gov/37086484/). In 51 patients with stage I–IV ovarian cancer, circulating tumour DNA sequenced across a 197-gene panel carried non-synonymous somatic NPAP1 mutations in 11.8%, ranking it alongside MET and PIK3CA in that cohort and behind TP53 at 37.3% [PMID:33207545](https://pubmed.ncbi.nlm.nih.gov/33207545/). In 46 thyroid tissue samples, NPAP1 protein was one of five features (with ZEB1, NUP98, C2C2L and KCNJ3) in a random-forest classifier separating the invasive encapsulated follicular variant of papillary thyroid carcinoma from non-malignant tissue [PMID:39440350](https://pubmed.ncbi.nlm.nih.gov/39440350/).

None of these is a driver claim. Two are prognostic association in cohorts of fewer than sixty patients with no background mutation model; the third is a machine-learning feature. A prognostic marker and a driver are different things, and only the second justifies `likelihoodType=TSG`.

### Haematological — not reviewed

No panel in this repository lists NPAP1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NPAP1 has no haematological role.

### Paediatric — no class established, low confidence

The ITCC panel calls NPAP1 an oncogene and flags deletion. No paediatric cancer publication mentioning NPAP1 or C15orf2 was found at all, in any tumour type, for any event. The childhood pan-cancer landscape paper describes 961 tumours across 24 molecular cancer types and 149 putative cancer driver genes, and emphasises how different the paediatric significantly-mutated-gene list is from the adult one [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) — which is the reason an adult call should not be carried across, and here the paediatric call is not even the same call.

The one haematological observation is adult: in 114 patients with cytogenetically abnormal acute myeloid leukaemia, C15orf2 was among eight imprinted genes found upregulated relative to 85 healthy subjects, in a study whose conclusion concerns ZNF215 rather than C15orf2 [PMID:34091126](https://pubmed.ncbi.nlm.nih.gov/34091126/). No haematological panel in this repository lists the gene, so this is context rather than a claim to test.

## Events

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- Non-synonymous somatic NPAP1 mutations detected in circulating tumour DNA from 11.8% of 51 ovarian cancer patients on a 197-gene deep-sequencing panel — [PMID:33207545](https://pubmed.ncbi.nlm.nih.gov/33207545/)
- NPAP1 mutation one of seven genes forming a prognostic signature in 47 neuroendocrine neoplasms, carriers showing significantly poorer survival — [PMID:37086484](https://pubmed.ncbi.nlm.nih.gov/37086484/)

**Refuting**

- Both reports are small cohorts without a background mutation model, and NPAP1 carries several of the covariates — long transcript, tissue-restricted and therefore locally low expression — that Lawrence 2013 showed drive spurious significance; neither paper demonstrates that the mutations do anything — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)
- NPAP1 is intronless and sits in a region carrying several partially duplicated gene copies [PMID:17337158](https://pubmed.ncbi.nlm.nih.gov/17337158/); paralogous sequence variants in duplicated sequence are a known source of false variant calls in short-read data — [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

`mixed` rather than `supporting` because what divides the two columns is not two bodies of evidence but one body of weak evidence and a methodological reason to distrust it. What would settle it is a large cohort with mutational-heterogeneity correction, or any functional experiment at all.

### truncating — untested (moderate)

Flags: `reportNonsense` · Groups: adult_solid

**Supporting / Refuting**

- None found either way. No publication reporting an NPAP1 or C15orf2 nonsense variant in any cancer was found.

This is the flag that carries the TSG claim, and it is the flag with nothing behind it. A nonsense variant in a gene whose protein is a nuclear-pore-associated component expressed only in testis and fetal brain has no published interpretation in a tumour.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: paediatric

**Supporting**

- None. No cohort reporting recurrent somatic NPAP1 deletion in any cancer, paediatric or adult, was found.

**Refuting**

- NPAP1 lies at 15q11.2 ([NCBI Gene 23742](https://www.ncbi.nlm.nih.gov/gene/23742)), inside the Prader-Willi imprinted interval. The most polymorphic CNV-enriched olfactory receptor cluster in the human genome sits at 15q11.2 near that same bi-directionally imprinted region, and copy-number variation there is extensive and population-structured — [PMID:23503716](https://pubmed.ncbi.nlm.nih.gov/23503716/)
- The interval carries several partially duplicated gene copies, of which only one of each appears active — [PMID:17337158](https://pubmed.ncbi.nlm.nih.gov/17337158/)
- Copy-number and variant calling in duplicated sequence is where short-read alignment is least reliable — [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/)

Two further problems sit on top of the artefact risk. A deletion flag under `likelihoodType=ONCO` asserts that losing an oncogene is a reportable driver event, which is the wrong direction. And the recurrent deletion that is genuinely well known at this locus is the constitutional Prader-Willi deletion, a germline developmental event, not a somatic driver — a somatic-deletion call here needs to exclude that before it means anything.

## Evidence against

Searched deliberately and under both names. `NPAP1 OR C15orf2` across all PubMed fields returns 18 records; restricted to cancer terms it returns four, all read in full and all discussed above. `C15orf2[Title] OR NPAP1[Title]` returns five records, every one of them developmental or cell-biological rather than oncological. NCBI Gene record 23742 lists C15orf2 as the only alias and places the gene at 15q11.2 ([NCBI Gene 23742](https://www.ncbi.nlm.nih.gov/gene/23742)), so there is no third name under which a hidden cancer literature could be sitting.

No paper was found arguing explicitly that NPAP1 is a passenger — which is why the verdict is `insufficient` and not `refuted`. The argument against is structural rather than empirical: the gene has the profile Lawrence 2013 describes [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/), it is not expressed in the tissues concerned, and the only recurrence claims come from cohorts too small to carry a significance test. That is a reason to doubt the panel claims, not a demonstration that they are false, and the file says so rather than overstating.

## Sources

Resolved through PubMed on 2026-12-02 and 2026-12-03; titles, journals, years and DOIs are as the API returned them. The NCBI Gene record was read through the E-utilities API on 2026-12-03; database content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Identification of a testis-specific gene (C15orf2) in the Prader-Willi syndrome region on chromosome 15. *Genomics* | 2000 | [PMID:10783265](https://pubmed.ncbi.nlm.nih.gov/10783265/) · [doi](https://doi.org/10.1006/geno.2000.6158) |
| 2 | C15orf2 and a novel noncoding transcript from the Prader-Willi/Angelman syndrome region show monoallelic expression in fetal brain. *Genomics* | 2007 | [PMID:17337158](https://pubmed.ncbi.nlm.nih.gov/17337158/) · [doi](https://doi.org/10.1016/j.ygeno.2006.12.008) |
| 3 | The imprinted NPAP1/C15orf2 gene in the Prader-Willi syndrome region encodes a nuclear pore complex associated protein. *Human molecular genetics* | 2012 | [PMID:22694955](https://pubmed.ncbi.nlm.nih.gov/22694955/) · [doi](https://doi.org/10.1093/hmg/dds228) |
| 4 | The Mutational, Prognostic, and Therapeutic Landscape of Neuroendocrine Neoplasms. *The oncologist* | 2023 | [PMID:37086484](https://pubmed.ncbi.nlm.nih.gov/37086484/) · [doi](https://doi.org/10.1093/oncolo/oyad093) |
| 5 | Comprehensive Gene Mutation Profiling of Circulating Tumor DNA in Ovarian Cancer: Its Pathological and Prognostic Impact. *Cancers* | 2020 | [PMID:33207545](https://pubmed.ncbi.nlm.nih.gov/33207545/) · [doi](https://doi.org/10.3390/cancers12113382) |
| 6 | Diagnosis of invasive encapsulated follicular variant papillary thyroid carcinoma by protein-based machine learning. *Journal of pathology and translational medicine* | 2025 | [PMID:39440350](https://pubmed.ncbi.nlm.nih.gov/39440350/) · [doi](https://doi.org/10.4132/jptm.2024.09.14) |
| 7 | Loss of ZNF215 imprinting is associated with poor five-year survival in patients with cytogenetically abnormal-acute myeloid leukemia. *Blood cells, molecules & diseases* | 2021 | [PMID:34091126](https://pubmed.ncbi.nlm.nih.gov/34091126/) · [doi](https://doi.org/10.1016/j.bcmd.2021.102577) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | Sensitive alignment using paralogous sequence variants improves long-read mapping and variant calling in segmental duplications. *Nucleic acids research* | 2020 | [PMID:33035301](https://pubmed.ncbi.nlm.nih.gov/33035301/) · [doi](https://doi.org/10.1093/nar/gkaa829) |
| 10 | Sex bias in copy number variation of olfactory receptor gene family depends on ethnicity. *Frontiers in genetics* | 2013 | [PMID:23503716](https://pubmed.ncbi.nlm.nih.gov/23503716/) · [doi](https://doi.org/10.3389/fgene.2013.00032) |
| 11 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 12 | NCBI Gene — NPAP1 (Gene ID 23742): alias `C15orf2`, location 15q11.2 | — | [ncbi.nlm.nih.gov/gene/23742](https://www.ncbi.nlm.nih.gov/gene/23742) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NPAP1",
  "hgnc_id": "",
  "aliases": [
    "C15orf2"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "insufficient",
  "summary": "NPAP1 (C15orf2) is an intronless, primate-specific, imprinted nuclear-pore-associated gene in the Prader-Willi region at 15q11.2, transcribed only in testis and fetal brain, and no cohort or functional study establishes it as a driver in any cancer; the adult panels call it a TSG and the paediatric panel calls it an ONCO, which cannot both be right. Its cancer literature is three prognostic or classifier studies in 46 to 51 patients, and every structural feature of the gene is a covariate of the significance artefact Lawrence 2013 describes.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "The tsg class mirrors the panel claim under test rather than a finding; no publication supports a tumour-suppressor role. The gene is transcribed exclusively in testis and fetal brain, so it is not expressed in the tissues these panels cover, and the three cancer studies naming it are prognostic or classifier analyses in cohorts of 46 to 51 patients with no background mutation model."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NPAP1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NPAP1 has no haematological role."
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
      "note": "The onco class mirrors the ITCC panel claim. No paediatric cancer publication mentioning NPAP1 or C15orf2 was found in any tumour type, for any event. The paediatric driver landscape differs markedly from the adult one, so an adult call cannot be carried across, and here the paediatric call is not even the same call."
    }
  ],
  "events": [
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:33207545",
        "PMID:37086484"
      ],
      "refuting": [
        "PMID:23770567",
        "PMID:33035301",
        "PMID:17337158"
      ],
      "note": "Non-synonymous NPAP1 mutations were reported in 11.8% of 51 ovarian cancer ctDNA samples and in a seven-gene prognostic signature across 47 neuroendocrine neoplasms. Both cohorts are small and neither corrects for mutational heterogeneity or shows the mutations do anything; the gene's long transcript, tissue-restricted expression, intronless structure and duplicated neighbours all argue the signal could be artefactual."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting an NPAP1 or C15orf2 nonsense variant in any cancer was found. This is the flag that carries the TSG claim and it has nothing behind it."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:23503716",
        "PMID:17337158",
        "PMID:33035301"
      ],
      "note": "No cohort reports recurrent somatic NPAP1 deletion. The gene sits at 15q11.2 in the imprinted Prader-Willi interval, beside the most polymorphic CNV-enriched olfactory receptor cluster in the genome and among partially duplicated gene copies, so a somatic focal-deletion call there is unreliable; the well-known recurrent deletion at this locus is the constitutional Prader-Willi deletion. A deletion flag under likelihoodType=ONCO is also the wrong direction."
    }
  ],
  "sources": [
    {
      "id": "PMID:10783265",
      "type": "publication",
      "title": "Identification of a testis-specific gene (C15orf2) in the Prader-Willi syndrome region on chromosome 15.",
      "journal": "Genomics",
      "year": 2000,
      "pmid": "10783265",
      "doi": "10.1006/geno.2000.6158",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10783265/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:17337158",
      "type": "publication",
      "title": "C15orf2 and a novel noncoding transcript from the Prader-Willi/Angelman syndrome region show monoallelic expression in fetal brain.",
      "journal": "Genomics",
      "year": 2007,
      "pmid": "17337158",
      "doi": "10.1016/j.ygeno.2006.12.008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17337158/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:22694955",
      "type": "publication",
      "title": "The imprinted NPAP1/C15orf2 gene in the Prader-Willi syndrome region encodes a nuclear pore complex associated protein.",
      "journal": "Human molecular genetics",
      "year": 2012,
      "pmid": "22694955",
      "doi": "10.1093/hmg/dds228",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22694955/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:37086484",
      "type": "publication",
      "title": "The Mutational, Prognostic, and Therapeutic Landscape of Neuroendocrine Neoplasms.",
      "journal": "The oncologist",
      "year": 2023,
      "pmid": "37086484",
      "doi": "10.1093/oncolo/oyad093",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37086484/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:33207545",
      "type": "publication",
      "title": "Comprehensive Gene Mutation Profiling of Circulating Tumor DNA in Ovarian Cancer: Its Pathological and Prognostic Impact.",
      "journal": "Cancers",
      "year": 2020,
      "pmid": "33207545",
      "doi": "10.3390/cancers12113382",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33207545/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:39440350",
      "type": "publication",
      "title": "Diagnosis of invasive encapsulated follicular variant papillary thyroid carcinoma by protein-based machine learning.",
      "journal": "Journal of pathology and translational medicine",
      "year": 2025,
      "pmid": "39440350",
      "doi": "10.4132/jptm.2024.09.14",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39440350/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:34091126",
      "type": "publication",
      "title": "Loss of ZNF215 imprinting is associated with poor five-year survival in patients with cytogenetically abnormal-acute myeloid leukemia.",
      "journal": "Blood cells, molecules & diseases",
      "year": 2021,
      "pmid": "34091126",
      "doi": "10.1016/j.bcmd.2021.102577",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34091126/",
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
      "id": "NCBI:Gene:23742",
      "type": "database",
      "title": "NCBI Gene — NPAP1 (Gene ID 23742): alias C15orf2, location 15q11.2",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/23742",
      "verified": "fetched",
      "verified_on": "2026-12-03"
    }
  ],
  "panel_claims": {
    "gene": "NPAP1",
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
              "reportNonsense": "true"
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
              "reportNonsense": "true"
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
              "reportNonsense": "true"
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "TRUE"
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
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "TRUE"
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
          "tsg"
        ],
        "events": [
          "missense",
          "truncating"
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
          "deletion"
        ]
      }
    ]
  }
}
```
