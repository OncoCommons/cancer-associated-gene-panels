# NIPBL — evidence as a cancer driver

NIPBL is the cohesin loading factor — the human Scc2/Nipped-B homologue — and the overwhelming majority of its human literature is about **Cornelia de Lange syndrome**, a dominant developmental disorder caused by constitutional haploinsufficiency. That is not a cancer claim, and this file keeps it separate. Within cancer, NIPBL has a real but narrow somatic footprint: IntOGen calls it a loss-of-function driver in two cohorts (low-grade glioma and the Hartwig 2023 NSCLC cohort), and it is the 5′ partner of the **NIPBL::NACC1** fusion that defines a distinct hepatic carcinoma entity. Four Hartwig adult solid panels call it TSG, which the IntOGen signal supports. The ITCC paediatric panel calls it **ONCO** and adds `reportAmplification`; no paediatric cohort supports either, and the amplification flag has no literature at all. The sharpest practical finding is this: the ITCC panel sets `reportNonsense` and `reportMissense` for NIPBL and sets **no germline flag**, so a constitutional CdLS frameshift — exactly the kind reported in a paediatric CdLS patient who developed B-ALL — is the sort of variant this configuration would surface as a somatic driver.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

`gene_context.py` reports NIPBL in 5 panels across 2 groups, and notes the panels do not agree on class. The disagreement runs exactly along the adult/paediatric boundary, and the paediatric panel adds an event the adult panels do not.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v5.34 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD #v1.0.0 | **ONCO** | hotspot, missense, truncating, disruption, **amplification**, deletion |

NIPBL is absent from Hartwig_AS 3.0.0, from TSO500_AS 2.3.0, and from the IntOGen haematological panel. No panel sets any germline flag.

## Aliases searched

Aliases were read from NCBI Gene GeneID:25836 on 2026-12-04 (`otheraliases`: CDLS, CDLS1, IDN3, IDN3-B, Scc2) and cross-checked against HGNC:28862 the same date, which adds the clone-derived symbols DKFZp434L1319, FLJ11203, FLJ12597, FLJ13354, FLJ13648 alongside IDN3 and Scc2. NIPBL maps to 5p13.2. The protein is also called **delangin**.

| Query | Yield |
| --- | --- |
| `NIPBL[Title]` + cancer / tumor / tumour / carcinoma / leukemia | 12 papers. The whole somatic cancer literature for this gene by title, and it divides into the NIPBL::NACC1 hepatic entity, NSCLC expression work, and two fusion case reports. |
| `NIPBL[Title]` + Cornelia de Lange / haploinsufficiency | 87 papers. This is where the gene's literature actually lives. |
| `CDLS1` / `CDLS` (unrestricted) | Maps through MeSH straight to "De Lange Syndrome" (1,793 records). The alias *is* the disease name; it returns the developmental-disorder literature, not a cancer literature. |
| `IDN3` / `IDN3-B` (unrestricted) | 0 — checked, empty |
| `Scc2[Title]` / `delangin[Title]` | 14 papers; yeast and structural cohesion biology plus the original CdLS gene paper. No somatic cancer claim. |
| `NIPBL AND cancer driver gene` (unrestricted, MeSH-mapped) | 3 papers in total, one of them the cohesin review cited below |
| `NIPBL` + paediatric / childhood + tumour / leukaemia | 17 papers; two single cases and no cohort |
| `NIPBL` + amplification / amplified / overexpression + cancer | 11 papers, **none** describing NIPBL amplification. All are expression or fusion work. |

## Gene class by cancer type

### Adult solid tumours — TSG, moderate confidence, with a direction conflict inside it

**The statistical case.** NIPBL is one of 633 genes in the IntOGen filtered cancer gene compendium (2024-06-18 release). It passes in two cohorts, both as loss of function:

| Cohort | Cancer type | Role | Methods | q |
| --- | --- | --- | --- | --- |
| `TCGA_WXS_LGGNOS` | low-grade glioma NOS | LoF | dndscv, cbase, mutpanning | 1.7 × 10⁻¹¹ |
| `HARTWIG_WGS_NSCLC_2023` | NSCLC | LoF | cbase, mutpanning | 2.9 × 10⁻⁶ |

Both are tier 1, detected by multiple independent methods, with no expression, germline or artefact warning set. Seven further cohorts appear in the unfiltered table and are rejected: CESC (Act), LUSC (LoF, 2 mutations), MLYM paediatric (Act, 2 mutations), OVT (LoF), PRCC (ambiguous), UCEC (LoF, 3 mutations) and Wilms tumour (Act, 2 mutations). The pattern is that where the signal is strong it is **LoF**, and where it is called **Act** the mutation counts are two or three and IntOGen discards it.

That is a genuine basis for `likelihoodType=TSG` in adult solid tumours — a better basis than most genes reviewed in this pass have — and it is the Hartwig cohort's own data in the NSCLC case.

**The direction conflict.** The functional NSCLC literature says the opposite. In 123 lung adenocarcinoma samples, high NIPBL expression by immunohistochemistry correlated with poor prognosis, poor differentiation and lymph node metastasis and was an independent prognostic factor; NIPBL knockdown reduced proliferation, migration and invasion, increased apoptosis, and sensitised cells to cisplatin, paclitaxel and gemcitabine, with NIPBL binding the STAT3 promoter and directly regulating STAT3 ([PMID:25963978](https://pubmed.ncbi.nlm.nih.gov/25963978/)). A separate study reports NIPBL-mediated RAD21 driving tumorigenicity through PI3K in NSCLC ([PMID:38378967](https://pubmed.ncbi.nlm.nih.gov/38378967/), with an author correction at [PMID:38561443](https://pubmed.ncbi.nlm.nih.gov/38561443/)).

So in the same tumour type, the mutation data say loss of function and the expression data say more NIPBL is worse. These can both be true — cohesin loading is dosage-sensitive and the two readouts measure different things — but a reviewer should not pretend the sign is settled. The class recorded is `tsg` at moderate confidence, with the conflict stated rather than smoothed over.

**The fusion, which is neither.** Eleven primary hepatic tumours with follicular and solid/trabecular growth, inhibin immunoreactivity and albumin mRNA all carried the **NIPBL::NACC1** fusion by FISH, corroborated by whole-genome sequencing in all four cases sequenced; the authors propose the name "NIPBL::NACC1 fusion hepatic carcinoma" for the entity, noting the tumours lack the mutations typical of conventional intrahepatic cholangiocarcinoma ([PMID:38047392](https://pubmed.ncbi.nlm.nih.gov/38047392/)). A fusion in which NIPBL contributes the 5′ portion is a rearrangement that creates a new protein, not an inactivation. None of the five panels has a fusion flag for NIPBL; `reportDisruption` under a TSG likelihood would read the breakpoint as gene loss.

### Haematological — the complex, not this gene; no panel claims it

The task for this review was to establish whether the cohesin cancer literature implicates NIPBL specifically or the complex generally. The answer is mostly the complex, with NIPBL in a second tier.

The primary discovery paper reported recurrent mutations and deletions in **STAG2, RAD21, SMC1A and SMC3** across myeloid neoplasms — 12.1% of AML, 8.0% of MDS, 10.2% of CMML, 6.3% of CML and 1.3% of classical MPN, mostly mutually exclusive — with reduced chromatin-bound cohesin in mutated cells and growth suppression on restoring wild-type RAD21 or RAD21+STAG2 ([PMID:23955599](https://pubmed.ncbi.nlm.nih.gov/23955599/)). **NIPBL is not among the components that paper names.**

A later *Blood* review does name it, placing NIPBL alongside PDS5A/B and WAPL as cohesin **modulators** that "have been found to be recurrently mutated in hematologic and solid malignancies", distinct from the core subunits STAG2/RAD21/SMC1/SMC3 ([PMID:34157074](https://pubmed.ncbi.nlm.nih.gov/34157074/)). That is a review statement, not a cohort result, and this review did not find the primary myeloid cohort behind the NIPBL part of it. IntOGen has no haematological driver call for NIPBL.

So: the cohesin complex has a solid myeloid cancer literature; NIPBL's share of it is a modulator mention in a review plus single case reports. No panel in this repository makes a haematological NIPBL claim, and nothing here would justify adding one.

### Haematological — not reviewed

No panel in this repository lists NIPBL in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NIPBL has no haematological role.

### Paediatric — the ITCC ONCO call is not supported

Three things exist in children, and none of them is a somatic driver cohort.

1. **The fusion entity reaches children.** A 15-year-old with a solid-tubulocystic intrahepatic cholangiocarcinoma was confirmed to carry the NIPBL::NACC1 fusion ([PMID:36031872](https://pubmed.ncbi.nlm.nih.gov/36031872/)). One case, and a fusion — not a point mutation, not an amplification.
2. **An expression dependency in neuroblastoma.** NIPBL depletion reduced MYCN mRNA and protein, reprogrammed transcription toward neuronal differentiation, and reduced proliferation; high NIPBL expression tracked with undifferentiated states and poor outcome ([PMID:40867243](https://pubmed.ncbi.nlm.nih.gov/40867243/)). This is oncogene-*direction* evidence and the only thing in the paediatric literature that points towards the ITCC call — but it is a dependency, not a driver alteration, and it argues for NIPBL as a therapeutic target, not as a gene whose mutation should be reported.
3. **A constitutional variant in a child with leukaemia.** A paediatric CdLS patient with B-cell precursor ALL carried a heterozygous **de novo frameshift in NIPBL exon 46 producing a premature stop codon**, with no unusual cytogenetic abnormality; the authors state plainly that a biological role for NIPBL in leukaemia remains to be dissected ([PMID:30948435](https://pubmed.ncbi.nlm.nih.gov/30948435/)).

NIPBL is not reported among the 149 putative driver genes in the 961-tumour paediatric pan-cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). IntOGen's only paediatric-relevant rows for NIPBL — paediatric malignant lymphoma and Wilms tumour, both called "Act" — rest on two mutations each and are rejected as "No driver".

If the ITCC ONCO call traces to those two rejected "Act" rows, it has inherited a mode-of-action label from calls IntOGen itself threw away, in the opposite direction to the two calls IntOGen kept.

### Germline — Cornelia de Lange syndrome, ClinGen Definitive, and not an oncology finding

Two 2004 papers established NIPBL as the CdLS gene: mutations in six CdLS cases within a 1.1 Mb critical region on 5p13.1 ([PMID:15146186](https://pubmed.ncbi.nlm.nih.gov/15146186/)), and the parallel identification of the gene encoding delangin, homologous to fungal Scc2-type sister chromatid cohesion proteins and to fly Nipped-B ([PMID:15146185](https://pubmed.ncbi.nlm.nih.gov/15146185/)). ClinGen's Intellectual Disability and Autism GCEP rates NIPBL – Cornelia de Lange syndrome **Definitive** (2025-08-11).

The variant spectrum matters for the panels. Beyond point mutations, intragenic NIPBL copy-number variants — including one deletion in mosaic state — were found in 13 of 510 CdLS-suspected patients (2.5%) ([PMID:24689074](https://pubmed.ncbi.nlm.nih.gov/24689074/)). So constitutional NIPBL truncating variants, intragenic deletions and mosaic deletions all exist in the general clinical population.

Whether CdLS confers cancer risk is unsettled; the field's own framing is a 2023 letter titled "Cornelia de Lange syndrome and cancer: An open question" ([PMID:36253936](https://pubmed.ncbi.nlm.nih.gov/36253936/)). Individual tumours in CdLS patients have been reported, but no cohort establishes excess risk, and this review found none.

## Events

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- none. No recurrent somatic hotspot residue has been described in NIPBL in any tumour type.

**Refuting**

- IntOGen's driver calls for NIPBL are both LoF, detected by dndscv/cbase/mutpanning — excess-of-truncation methods — with no 2D or 3D mutational cluster recorded. That is the opposite statistical signature to a hotspot — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

A hotspot flag under `likelihoodType=TSG` (Hartwig) is internally odd; under `likelihoodType=ONCO` (ITCC) it is the flag that most needs evidence, and there is none.

### missense — mixed (moderate)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- Excess missense contributes to the IntOGen LoF driver calls in low-grade glioma and NSCLC — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

**Refuting**

- A large share of NIPBL missense variants in the clinical population are constitutional CdLS alleles, and NIPBL missense is the standard diagnostic finding in a developmental disorder, not an oncology one — [PMID:15146186](https://pubmed.ncbi.nlm.nih.gov/15146186/), [PMID:15146185](https://pubmed.ncbi.nlm.nih.gov/15146185/)

`mixed` because the somatic signal is real in two adult cohorts and the paediatric claim is not, and because a missense flag with no germline filter will pull in constitutional variants.

### truncating — mixed (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- Both IntOGen PASS calls are LoF with excess nonsense and splice contributions — low-grade glioma q = 1.7 × 10⁻¹¹, NSCLC q = 2.9 × 10⁻⁶ — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

**Refuting**

- **The constitutional confound.** A paediatric CdLS patient with B-ALL carried a de novo heterozygous NIPBL exon 46 frameshift producing a premature stop codon. On a paediatric panel that sets `reportNonsense=TRUE` for NIPBL and no germline flag, that is precisely the variant that would be surfaced — and it is a developmental-disorder allele, not a leukaemia driver — [PMID:30948435](https://pubmed.ncbi.nlm.nih.gov/30948435/)
- CdLS is caused by constitutional NIPBL truncation and the gene is Definitive for that disorder; truncating NIPBL variants are common findings in a clinical genetics setting — [PMID:15146186](https://pubmed.ncbi.nlm.nih.gov/15146186/)
- In NSCLC, the tumour type carrying the stronger of the two LoF calls, the functional work says the opposite: high NIPBL is the bad prognostic finding and knockdown is therapeutic — [PMID:25963978](https://pubmed.ncbi.nlm.nih.gov/25963978/)

The direction question the recurring trap asks about is live here, and it does not resolve cleanly. The mutation-recurrence evidence says loss of function; the expression and dependency evidence in NSCLC and neuroblastoma says tumours need NIPBL. This file records `mixed` rather than choosing.

### disruption — mixed (moderate)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- Structural rearrangement of NIPBL is a real and diagnostically meaningful event: the NIPBL::NACC1 fusion, confirmed by FISH in 11 tumours and by WGS in 4, defines a distinct hepatic carcinoma entity — [PMID:38047392](https://pubmed.ncbi.nlm.nih.gov/38047392/); confirmed in a paediatric case — [PMID:36031872](https://pubmed.ncbi.nlm.nih.gov/36031872/)

**Refuting**

- A `reportDisruption` flag on a TSG row describes gene *inactivation* by a breakpoint. NIPBL::NACC1 is a gain-of-function fusion in which NIPBL supplies the 5′ partner. The event the panel would detect and the event that matters are not the same event.
- Constitutional intragenic NIPBL deletions and mosaic deletions occur in 2.5% of CdLS-suspected patients, so a structural change at this locus is not reliably somatic — [PMID:24689074](https://pubmed.ncbi.nlm.nih.gov/24689074/)

**This is the clearest "the panel cannot report the event that matters" case in this set.** NIPBL has one well-characterised, entity-defining somatic structural event, and no panel here has a fusion flag for it.

### amplification — untested (high confidence in the absence)

Flags: `reportAmplification` · Groups: paediatric (ITCC only)

**Supporting**

- none

**Refuting**

- A targeted search for NIPBL amplification returned 11 records, **not one** of which describes NIPBL amplification; all are expression, fusion or microRNA work. NIPBL does not appear as an amplified gene in any publication found.
- IntOGen's NIPBL calls are mutational and both LoF; there is no copy-gain signal — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

The nearest thing in the literature is the neuroblastoma dependency, where *MYCN* is the amplified gene and NIPBL is the factor MYCN expression requires ([PMID:40867243](https://pubmed.ncbi.nlm.nih.gov/40867243/)). That is NIPBL as a dependency of an amplification elsewhere, not NIPBL amplification. A flag with no literature behind it.

### deletion — mixed (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- Consistent with the LoF direction of both IntOGen PASS calls — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

**Refuting**

- No cohort reports recurrent homozygous NIPBL deletion as a driver event. What the literature does establish is that **constitutional** intragenic NIPBL deletions, including mosaic ones, occur in 2.5% of patients investigated for CdLS — [PMID:24689074](https://pubmed.ncbi.nlm.nih.gov/24689074/)
- A single-cohort deletion recurrence claim at a large, highly expressed gene is the setting the mutational-heterogeneity correction was written for — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

## Sources

Resolved through PubMed on 2026-12-04. Databases were read on the same date; their content can change under a stable URL. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Cornelia de Lange syndrome is caused by mutations in NIPBL, the human homolog of Drosophila melanogaster Nipped-B. *Nat Genet* | 2004 | [PMID:15146186](https://pubmed.ncbi.nlm.nih.gov/15146186/) · [doi](https://doi.org/10.1038/ng1364) |
| 2 | NIPBL, encoding a homolog of fungal Scc2-type sister chromatid cohesion proteins and fly Nipped-B, is mutated in Cornelia de Lange syndrome. *Nat Genet* | 2004 | [PMID:15146185](https://pubmed.ncbi.nlm.nih.gov/15146185/) · [doi](https://doi.org/10.1038/ng1363) |
| 3 | Copy number analysis of NIPBL in a cohort of 510 patients reveals rare copy number variants and a mosaic deletion. *Mol Genet Genomic Med* | 2014 | [PMID:24689074](https://pubmed.ncbi.nlm.nih.gov/24689074/) · [doi](https://doi.org/10.1002/mgg3.48) |
| 4 | NIPBL::NACC1 Fusion Hepatic Carcinoma. *Am J Surg Pathol* | 2024 | [PMID:38047392](https://pubmed.ncbi.nlm.nih.gov/38047392/) · [doi](https://doi.org/10.1097/PAS.0000000000002159) |
| 5 | Solid-Tubulocystic Variant of Intrahepatic Cholangiocarcinoma: Report of a Pediatric Case With Molecular Characterization. *Pediatr Dev Pathol* | 2022 | [PMID:36031872](https://pubmed.ncbi.nlm.nih.gov/36031872/) · [doi](https://doi.org/10.1177/10935266221119769) |
| 6 | Enhanced expression of cohesin loading factor NIPBL confers poor prognosis and chemotherapy resistance in non-small cell lung cancer. *J Transl Med* | 2015 | [PMID:25963978](https://pubmed.ncbi.nlm.nih.gov/25963978/) · [doi](https://doi.org/10.1186/s12967-015-0503-3) |
| 7 | NIPBL-mediated RAD21 facilitates tumorigenicity by the PI3K pathway in non-small-cell lung cancer. *Commun Biol* | 2024 | [PMID:38378967](https://pubmed.ncbi.nlm.nih.gov/38378967/) · [doi](https://doi.org/10.1038/s42003-024-05801-w) |
| 8 | Author Correction: NIPBL-mediated RAD21 facilitates tumorigenicity by the PI3K pathway in non-small-cell lung cancer. *Commun Biol* | 2024 | [PMID:38561443](https://pubmed.ncbi.nlm.nih.gov/38561443/) · [doi](https://doi.org/10.1038/s42003-024-06085-w) |
| 9 | Recurrent mutations in multiple components of the cohesin complex in myeloid neoplasms. *Nat Genet* | 2013 | [PMID:23955599](https://pubmed.ncbi.nlm.nih.gov/23955599/) · [doi](https://doi.org/10.1038/ng.2731) |
| 10 | Cohesin mutations in myeloid malignancies. *Blood* | 2021 | [PMID:34157074](https://pubmed.ncbi.nlm.nih.gov/34157074/) · [doi](https://doi.org/10.1182/blood.2019004259) |
| 11 | Cohesin Loading Factor NIPBL Is Essential for MYCN Expression and MYCN-Driven Oncogenic Transcription in Neuroblastoma. *Cancers (Basel)* | 2025 | [PMID:40867243](https://pubmed.ncbi.nlm.nih.gov/40867243/) · [doi](https://doi.org/10.3390/cancers17162615) |
| 12 | First evidence of a paediatric patient with Cornelia de Lange syndrome with acute lymphoblastic leukaemia. *J Clin Pathol* | 2019 | [PMID:30948435](https://pubmed.ncbi.nlm.nih.gov/30948435/) · [doi](https://doi.org/10.1136/jclinpath-2019-205707) |
| 13 | Cornelia de Lange syndrome and cancer: An open question. *Am J Med Genet A* | 2023 | [PMID:36253936](https://pubmed.ncbi.nlm.nih.gov/36253936/) · [doi](https://doi.org/10.1002/ajmg.a.62992) |
| 14 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 15 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 16 | IntOGen cancer gene compendium (2024-06-18) — NIPBL, 2 PASS LoF calls, 7 rejected | — | [intogen.org](https://www.intogen.org/search?gene=NIPBL) |
| 17 | ClinGen gene–disease validity — NIPBL, Cornelia de Lange syndrome, **Definitive** | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity) |
| 18 | OncoKB — NIPBL absent from the curated gene list (STAG2, RAD21, SMC1A, SMC3 present) | — | [oncokb.org](https://www.oncokb.org/gene/NIPBL) |
| 19 | NCBI Gene GeneID:25836 — NIPBL aliases and location | — | [ncbi.nlm.nih.gov](https://www.ncbi.nlm.nih.gov/gene/25836) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NIPBL",
  "hgnc_id": "HGNC:28862",
  "aliases": [
    "CDLS",
    "CDLS1",
    "IDN3",
    "IDN3-B",
    "Scc2",
    "delangin"
  ],
  "aliases_source": "NCBI Gene GeneID:25836, read 2026-12-04 (otheraliases CDLS, CDLS1, IDN3, IDN3-B, Scc2; other designations include delangin); cross-checked against HGNC:28862 via rest.genenames.org the same date, which additionally lists the clone symbols DKFZp434L1319, FLJ11203, FLJ12597, FLJ13354 and FLJ13648.",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "NIPBL's dominant human literature is Cornelia de Lange syndrome, a developmental disorder caused by constitutional haploinsufficiency, and that is not a cancer claim. Its genuine somatic footprint is narrow - two IntOGen loss-of-function driver calls in low-grade glioma and NSCLC, plus the NIPBL::NACC1 fusion that defines a hepatic carcinoma entity - which supports the Hartwig adult TSG call but not the ITCC paediatric ONCO call, and leaves the ITCC amplification flag with no literature at all.",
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
        "low-grade glioma",
        "non-small cell lung cancer",
        "NIPBL::NACC1 fusion hepatic carcinoma"
      ],
      "note": "Two independent IntOGen tier-1 driver calls, both loss of function, support the TSG class - but in NSCLC, the tumour type carrying the Hartwig signal, functional work reports high NIPBL as the poor-prognosis chemoresistant state, so the direction is contested within the same tissue."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NIPBL in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NIPBL has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "Cornelia de Lange syndrome"
      ],
      "note": "The only well-established NIPBL variant class in children is constitutional CdLS haploinsufficiency, whose cancer association the field itself calls an open question; no paediatric tumour cohort implicates NIPBL as a somatic driver, and nothing supports the panel's ONCO call."
    }
  ],
  "events": [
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "DB:intogen-NIPBL"
      ],
      "note": "No recurrent somatic hotspot residue has been described in NIPBL. IntOGen's two driver calls come from excess-of-truncation methods with no 2D or 3D mutational cluster recorded, which is the opposite statistical signature to a hotspot."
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
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "DB:intogen-NIPBL"
      ],
      "refuting": [
        "PMID:15146186",
        "PMID:15146185"
      ],
      "note": "Excess missense contributes to the two adult IntOGen LoF calls, but NIPBL missense is the standard molecular finding in Cornelia de Lange syndrome, so a missense flag with no germline filter will pull in constitutional developmental-disorder alleles. No paediatric somatic missense evidence exists."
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
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "DB:intogen-NIPBL"
      ],
      "refuting": [
        "PMID:30948435",
        "PMID:15146186",
        "PMID:25963978"
      ],
      "note": "Both IntOGen PASS calls are LoF with excess nonsense and splice signal, so truncating is the right somatic direction in adult solid tumours. Against it: constitutional CdLS truncating alleles are common clinical findings - a paediatric CdLS patient with B-ALL carried a de novo NIPBL frameshift with a premature stop - and in NSCLC the functional literature says high NIPBL, not low, is the adverse state."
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
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:38047392",
        "PMID:36031872"
      ],
      "refuting": [
        "PMID:24689074"
      ],
      "note": "NIPBL structural rearrangement is real and entity-defining, but as the 5' partner of the gain-of-function NIPBL::NACC1 fusion, not as inactivation. A reportDisruption flag under a TSG likelihood reads that breakpoint as gene loss, and no panel here has a fusion flag for NIPBL. Constitutional intragenic and mosaic NIPBL deletions also mean a structural change at this locus is not reliably somatic."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "DB:intogen-NIPBL",
        "PMID:40867243"
      ],
      "note": "A targeted search for NIPBL amplification returned 11 records, none of which describes NIPBL amplification, and IntOGen records no copy-gain signal. The nearest thing in the literature is neuroblastoma, where MYCN is the amplified gene and NIPBL is the factor MYCN expression depends on - a dependency, not an amplification. This flag has no literature behind it."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "DB:intogen-NIPBL"
      ],
      "refuting": [
        "PMID:24689074",
        "PMID:23770567"
      ],
      "note": "Consistent with the LoF direction of the adult calls, but no cohort reports recurrent homozygous NIPBL deletion as a driver, and constitutional intragenic NIPBL deletions including mosaic ones occur in 2.5% of patients investigated for Cornelia de Lange syndrome."
    }
  ],
  "panel_claims": {
    "gene": "NIPBL",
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
          },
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
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:15146186",
      "type": "publication",
      "title": "Cornelia de Lange syndrome is caused by mutations in NIPBL, the human homolog of Drosophila melanogaster Nipped-B.",
      "journal": "Nature genetics",
      "year": 2004,
      "pmid": "15146186",
      "doi": "10.1038/ng1364",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15146186/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:15146185",
      "type": "publication",
      "title": "NIPBL, encoding a homolog of fungal Scc2-type sister chromatid cohesion proteins and fly Nipped-B, is mutated in Cornelia de Lange syndrome.",
      "journal": "Nature genetics",
      "year": 2004,
      "pmid": "15146185",
      "doi": "10.1038/ng1363",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15146185/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24689074",
      "type": "publication",
      "title": "Copy number analysis of NIPBL in a cohort of 510 patients reveals rare copy number variants and a mosaic deletion.",
      "journal": "Molecular genetics & genomic medicine",
      "year": 2014,
      "pmid": "24689074",
      "doi": "10.1002/mgg3.48",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24689074/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38047392",
      "type": "publication",
      "title": "NIPBL::NACC1 Fusion Hepatic Carcinoma.",
      "journal": "The American journal of surgical pathology",
      "year": 2024,
      "pmid": "38047392",
      "doi": "10.1097/PAS.0000000000002159",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38047392/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36031872",
      "type": "publication",
      "title": "Solid-Tubulocystic Variant of Intrahepatic Cholangiocarcinoma: Report of a Pediatric Case With Molecular Characterization.",
      "journal": "Pediatric and developmental pathology",
      "year": 2022,
      "pmid": "36031872",
      "doi": "10.1177/10935266221119769",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36031872/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25963978",
      "type": "publication",
      "title": "Enhanced expression of cohesin loading factor NIPBL confers poor prognosis and chemotherapy resistance in non-small cell lung cancer.",
      "journal": "Journal of translational medicine",
      "year": 2015,
      "pmid": "25963978",
      "doi": "10.1186/s12967-015-0503-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25963978/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38378967",
      "type": "publication",
      "title": "NIPBL-mediated RAD21 facilitates tumorigenicity by the PI3K pathway in non-small-cell lung cancer.",
      "journal": "Communications biology",
      "year": 2024,
      "pmid": "38378967",
      "doi": "10.1038/s42003-024-05801-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38378967/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38561443",
      "type": "publication",
      "title": "Author Correction: NIPBL-mediated RAD21 facilitates tumorigenicity by the PI3K pathway in non-small-cell lung cancer.",
      "journal": "Communications biology",
      "year": 2024,
      "pmid": "38561443",
      "doi": "10.1038/s42003-024-06085-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38561443/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23955599",
      "type": "publication",
      "title": "Recurrent mutations in multiple components of the cohesin complex in myeloid neoplasms.",
      "journal": "Nature genetics",
      "year": 2013,
      "pmid": "23955599",
      "doi": "10.1038/ng.2731",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23955599/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34157074",
      "type": "publication",
      "title": "Cohesin mutations in myeloid malignancies.",
      "journal": "Blood",
      "year": 2021,
      "pmid": "34157074",
      "doi": "10.1182/blood.2019004259",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34157074/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40867243",
      "type": "publication",
      "title": "Cohesin Loading Factor NIPBL Is Essential for MYCN Expression and MYCN-Driven Oncogenic Transcription in Neuroblastoma.",
      "journal": "Cancers",
      "year": 2025,
      "pmid": "40867243",
      "doi": "10.3390/cancers17162615",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40867243/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30948435",
      "type": "publication",
      "title": "First evidence of a paediatric patient with Cornelia de Lange syndrome with acute lymphoblastic leukaemia.",
      "journal": "Journal of clinical pathology",
      "year": 2019,
      "pmid": "30948435",
      "doi": "10.1136/jclinpath-2019-205707",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30948435/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36253936",
      "type": "publication",
      "title": "Cornelia de Lange syndrome and cancer: An open question.",
      "journal": "American journal of medical genetics. Part A",
      "year": 2023,
      "pmid": "36253936",
      "doi": "10.1002/ajmg.a.62992",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36253936/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:intogen-NIPBL",
      "type": "database",
      "title": "IntOGen cancer gene compendium, release 2024-06-18 (downloaded 2026-12-04): NIPBL has two PASS driver calls in Compendium_Cancer_Genes.tsv, both with ROLE = LoF - TCGA_WXS_LGGNOS (low-grade glioma NOS, dndscv/cbase/mutpanning, q = 1.66e-11, tier 1) and HARTWIG_WGS_NSCLC_2023 (cbase/mutpanning, q = 2.85e-06, tier 1). Seven further Unfiltered_drivers.tsv rows are rejected as 'No driver': CESC (Act), LUSC (LoF, 2 mutations), ICGC_WGS_MLYM_MALY_DE_PED_2019 paediatric malignant lymphoma (Act, 2 mutations), OVT (LoF), PRCC (ambiguous), UCEC (LoF, 3 mutations) and PEDCBIOP_WXS_WT_PRY Wilms tumour (Act, 2 mutations). No haematological driver call. No copy-number or amplification call.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.intogen.org/search?gene=NIPBL",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:clingen-NIPBL",
      "type": "database",
      "title": "ClinGen gene-disease validity table (file created 2026-12-04): NIPBL - Cornelia de Lange syndrome (AD) = \"Definitive\" (Intellectual Disability and Autism GCEP, 2025-08-11). No ClinGen cancer gene-disease curation exists for NIPBL.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/gene-validity",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:oncokb-NIPBL",
      "type": "database",
      "title": "OncoKB - NIPBL is absent from the curated gene list (1155 genes, read from the allCuratedGenes API on 2026-12-04), while the cohesin core subunits STAG2, RAD21, SMC1A and SMC3 are all present.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/NIPBL",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:ncbi-gene-25836",
      "type": "database",
      "title": "NCBI Gene GeneID:25836 (NIPBL cohesin loading factor, 5p13.2) - otheraliases: CDLS, CDLS1, IDN3, IDN3-B, Scc2; other designations include nipped-B-like protein and delangin.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/25836",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
