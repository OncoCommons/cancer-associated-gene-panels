# NIPBL — evidence as a cancer driver

NIPBL is the cohesin loading factor — the human Scc2/Nipped-B homologue — and the overwhelming majority of its human literature is about **Cornelia de Lange syndrome**, a dominant developmental disorder caused by constitutional haploinsufficiency. That is not a cancer claim, and the most consequential change in this re-review is that the file no longer treats it as one: the previous version recorded `germline` as the paediatric class for NIPBL, and `germline` means germline predisposition to **cancer**. CdLS is a developmental disorder, and the largest single-centre cohort to look — 54 CdLS-spectrum patients, median age 13 — did not confirm an increased prevalence of cancer. The class has been withdrawn. Within cancer, NIPBL has a real but narrow somatic footprint: IntOGen calls it a loss-of-function driver in two adult cohorts, and it is the 5′ partner of the **NIPBL::NACC1** fusion that defines a distinct hepatic carcinoma entity. Adult solid curation calls it TSG, which the IntOGen signal supports. Paediatric curation calls it **ONCO** and adds `amplification`; no paediatric cohort supports either, and the amplification event has no literature at all.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases were read from NCBI Gene GeneID:25836 on 2026-12-04 (`otheraliases`: CDLS, CDLS1, IDN3, IDN3-B, Scc2) and cross-checked against HGNC:28862, which adds the clone-derived symbols DKFZp434L1319, FLJ11203, FLJ12597, FLJ13354 and FLJ13648; both were re-confirmed in this session on 2026-12-08. NIPBL maps to 5p13.2. The protein is also called **delangin**.

| Query | Yield |
| --- | --- |
| `NIPBL[Title]` + tumor / tumour / cancer / carcinoma | 10 papers, re-run in this session. The whole somatic cancer literature for this gene by title: the NIPBL::NACC1 hepatic entity (now four separate reports), NSCLC expression work, and transcriptomic follow-up. |
| `NIPBL[Title]` + Cornelia de Lange / haploinsufficiency | 87 papers. This is where the gene's literature actually lives. |
| `Cornelia de Lange[Title] AND cancer[Title]` | **2 papers**, and both matter: the 2023 "open question" letter and the 2025 cohort that answers it. |
| `CDLS1` / `CDLS` (unrestricted) | Maps through MeSH straight to "De Lange Syndrome". The alias *is* the disease name; it returns the developmental-disorder literature. |
| `IDN3` / `IDN3-B` (unrestricted) | 0 — checked, empty |
| `Scc2[Title]` / `delangin[Title]` | 14 papers; yeast and structural cohesion biology plus the original CdLS gene paper. No somatic cancer claim. |
| `NIPBL` + paediatric / childhood + tumour / leukaemia | 17 papers; two single cases and no cohort |
| `NIPBL` + amplification / amplified / overexpression + cancer | 11 papers, **none** describing NIPBL amplification. All are expression or fusion work. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 6 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — TSG, moderate confidence, with a direction conflict inside it

**The statistical case.** NIPBL is one of 633 genes in the IntOGen filtered cancer gene compendium (2024-06-18 release). It passes in two cohorts, both as loss of function:

| Cohort | Cancer type | Role | Methods | q |
| --- | --- | --- | --- | --- |
| `TCGA_WXS_LGGNOS` | low-grade glioma NOS | LoF | dndscv, cbase, mutpanning | 1.7 × 10⁻¹¹ |
| `HARTWIG_WGS_NSCLC_2023` | NSCLC | LoF | cbase, mutpanning | 2.9 × 10⁻⁶ |

Both are tier 1, detected by multiple independent methods, with no expression, germline or artefact warning set. Seven further cohorts appear in the unfiltered table and are rejected: CESC (Act), LUSC (LoF, 2 mutations), MLYM paediatric (Act, 2 mutations), OVT (LoF), PRCC (ambiguous), UCEC (LoF, 3 mutations) and Wilms tumour (Act, 2 mutations). The pattern is that where the signal is strong it is **LoF**, and where it is called **Act** the mutation counts are two or three and IntOGen discards it.

That is a genuine basis for `likelihoodType=TSG` in adult solid tumours, and in the NSCLC case it rests on a metastatic whole-genome cohort.

**The direction conflict.** The functional NSCLC literature says the opposite. In 123 lung adenocarcinoma samples, high NIPBL expression by immunohistochemistry correlated with poor prognosis, poor differentiation and lymph node metastasis and was an independent prognostic factor; NIPBL knockdown reduced proliferation, migration and invasion, increased apoptosis, and sensitised cells to cisplatin, paclitaxel and gemcitabine, with NIPBL binding the STAT3 promoter and directly regulating STAT3 ([PMID:25963978](https://pubmed.ncbi.nlm.nih.gov/25963978/)). A separate study reports NIPBL-mediated RAD21 driving tumorigenicity through PI3K in NSCLC ([PMID:38378967](https://pubmed.ncbi.nlm.nih.gov/38378967/), with an author correction at [PMID:38561443](https://pubmed.ncbi.nlm.nih.gov/38561443/)).

So in the same tumour type, the mutation data say loss of function and the expression data say more NIPBL is worse. These can both be true — cohesin loading is dosage-sensitive and the two readouts measure different things — but a reviewer should not pretend the sign is settled. The class recorded is `tsg` at moderate confidence, with the conflict stated rather than smoothed over.

**The fusion, which is neither.** Eleven primary hepatic tumours with follicular and solid/trabecular growth, inhibin immunoreactivity and albumin mRNA all carried the **NIPBL::NACC1** fusion by FISH, corroborated by whole-genome sequencing in all four cases sequenced; the authors propose the name "NIPBL::NACC1 fusion hepatic carcinoma" for the entity ([PMID:38047392](https://pubmed.ncbi.nlm.nih.gov/38047392/)). The entity has since been consolidated: a transcriptomic study of the two histologic components reports 28 documented cases of this solid-tubulocystic intrahepatic cholangiocarcinoma, all inhibin-positive and NIPBL::NACC1-positive ([PMID:40286787](https://pubmed.ncbi.nlm.nih.gov/40286787/)). A fusion in which NIPBL contributes the 5′ portion is a rearrangement that creates a new protein, not an inactivation. None of the five panels has a fusion flag for NIPBL; `disruption` under a TSG likelihood would read the breakpoint as gene loss.

### Haematological — no NIPBL-specific driver role; the complex, not this gene (none, moderate confidence)

This group was recorded as unreviewed in the previous version of this file even though its prose had already reviewed it. The row is now `assessed` with the class `none`, which is a different and more useful statement.

The primary discovery paper reported recurrent mutations and deletions in **STAG2, RAD21, SMC1A and SMC3** across myeloid neoplasms — 12.1% of AML, 8.0% of MDS, 10.2% of CMML, 6.3% of CML and 1.3% of classical MPN, mostly mutually exclusive — with reduced chromatin-bound cohesin in mutated cells and growth suppression on restoring wild-type RAD21 or RAD21+STAG2 ([PMID:23955599](https://pubmed.ncbi.nlm.nih.gov/23955599/)). **NIPBL is not among the components that paper names.**

A later *Blood* review does name it, placing NIPBL alongside PDS5A/B and WAPL as cohesin **modulators** that "have been found to be recurrently mutated in hematologic and solid malignancies", distinct from the core subunits ([PMID:34157074](https://pubmed.ncbi.nlm.nih.gov/34157074/)). That is a review statement, not a cohort result, and this review did not find the primary myeloid cohort behind the NIPBL part of it. IntOGen has no haematological driver call for NIPBL, and OncoKB's curated gene list carries STAG2, RAD21, SMC1A and SMC3 but not NIPBL. A 2025 targeted panel applied to 120 paediatric ALL samples found 11 cohesin-gene variants (10 germline, 1 somatic) and reports that germline NIPBL variants are the CdLS end of that spectrum while RAD21 and STAG1/2 are the ones found somatically in neoplasms ([PMID:40186517](https://pubmed.ncbi.nlm.nih.gov/40186517/)).

So: the cohesin complex has a solid myeloid cancer literature; NIPBL's share of it is a modulator mention in a review plus single case reports. No panel in this repository makes a haematological NIPBL claim, and nothing here would justify adding one.

### Paediatric — the ONCO call is not supported, and the germline class has been withdrawn (none, low confidence)

Three things exist in children, and none of them is a somatic driver cohort.

1. **The fusion entity reaches children.** A 15-year-old with a solid-tubulocystic intrahepatic cholangiocarcinoma was confirmed to carry the NIPBL::NACC1 fusion ([PMID:36031872](https://pubmed.ncbi.nlm.nih.gov/36031872/)). One case, and a fusion — not a point mutation, not an amplification, and not an event any of these settings can report.
2. **An expression dependency in neuroblastoma.** NIPBL depletion reduced MYCN mRNA and protein, reprogrammed transcription toward neuronal differentiation, and reduced proliferation; high NIPBL expression tracked with undifferentiated states and poor outcome ([PMID:40867243](https://pubmed.ncbi.nlm.nih.gov/40867243/)). This is oncogene-*direction* evidence and the only thing in the paediatric literature that points towards the paediatric ONCO call — but it is a dependency, not a driver alteration, and no NIPBL-directed agent exists, so it does not reach the `treatment` class either.
3. **A constitutional variant in a child with leukaemia.** A paediatric CdLS patient with B-cell precursor ALL carried a heterozygous **de novo frameshift in NIPBL exon 46 producing a premature stop codon**, with no unusual cytogenetic abnormality; the authors state plainly that a biological role for NIPBL in leukaemia remains to be dissected ([PMID:30948435](https://pubmed.ncbi.nlm.nih.gov/30948435/)).

NIPBL is not reported among the 149 putative driver genes in the 961-tumour paediatric pan-cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). IntOGen's only paediatric-relevant rows for NIPBL — paediatric malignant lymphoma and Wilms tumour, both called "Act" — rest on two mutations each and are rejected as "No driver". If the paediatric ONCO call traces to those two rejected rows, it has inherited a mode-of-action label from calls IntOGen itself threw away, in the opposite direction to the two calls IntOGen kept.

### Germline — Cornelia de Lange syndrome: ClinGen Definitive, and **not** a cancer predisposition

Two 2004 papers established NIPBL as the CdLS gene: mutations in six CdLS cases within a 1.1 Mb critical region on 5p13.1 ([PMID:15146186](https://pubmed.ncbi.nlm.nih.gov/15146186/)), and the parallel identification of the gene encoding delangin ([PMID:15146185](https://pubmed.ncbi.nlm.nih.gov/15146185/)). ClinGen's Intellectual Disability and Autism GCEP rates NIPBL – Cornelia de Lange syndrome **Definitive** (2025-08-11).

The variant spectrum matters for the panels. Beyond point mutations, intragenic NIPBL copy-number variants — including one deletion in mosaic state — were found in 13 of 510 CdLS-suspected patients (2.5%) ([PMID:24689074](https://pubmed.ncbi.nlm.nih.gov/24689074/)). So constitutional NIPBL truncating variants, intragenic deletions and mosaic deletions all exist in the general clinical population.

**This is where the previous file went wrong.** It recorded `germline` as the paediatric class on the strength of CdLS. CdLS is a developmental disorder — growth restriction, limb anomalies, intellectual disability — not a tumour syndrome, and the field's own framing in 2023 was a letter titled "Cornelia de Lange syndrome and cancer: An open question" ([PMID:36253936](https://pubmed.ncbi.nlm.nih.gov/36253936/)). That question has since been addressed directly: in a cohort of 54 CdLS-spectrum patients with a median age of 13, described by the authors as the largest from a single centre, **the hypothesis of an increased prevalence of cancer was not confirmed**; the same study found germline NIPBL variants concentrated in the CdLS phenotype while RAD21 and STAG1/2 variants were the ones appearing somatically in neoplasms, and identified no genetic or molecular pattern separating CdLS-causing from tumour-associated cohesin variants ([PMID:40186517](https://pubmed.ncbi.nlm.nih.gov/40186517/)). The authors call for larger and longer studies, so this is an absence of confirmation rather than a proof of no risk — but it is the opposite of the evidence a `germline` class requires, and the class has been removed.

No panel in this repository sets a germline flag for NIPBL, so no panel claim is contradicted by this. The practical hazard runs the other way, through the somatic flags: see `truncating` below.

## Events

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- none. No recurrent somatic hotspot residue has been described in NIPBL in any tumour type, and CACAO carries no NIPBL entry under any of its four entry kinds.

**Refuting**

- IntOGen's driver calls for NIPBL are both LoF, detected by dndscv/cbase/mutpanning — excess-of-truncation methods — with no 2D or 3D mutational cluster recorded. That is the opposite statistical signature to a hotspot — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

A hotspot event under `likelihoodType=TSG` is internally odd; under `likelihoodType=ONCO` it is the claim that most needs evidence, and there is none.

### missense — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Excess missense contributes to the IntOGen LoF driver calls in low-grade glioma and NSCLC — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

**Refuting**

- A large share of NIPBL missense variants in the clinical population are constitutional CdLS alleles, and NIPBL missense is the standard diagnostic finding in a developmental disorder, not an oncology one — [PMID:15146186](https://pubmed.ncbi.nlm.nih.gov/15146186/), [PMID:15146185](https://pubmed.ncbi.nlm.nih.gov/15146185/)

`mixed` because the somatic signal is real in two adult cohorts and the paediatric claim is not, and because a missense flag with no germline filter will pull in constitutional variants.

### truncating — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Both IntOGen PASS calls are LoF with excess nonsense and splice contributions — low-grade glioma q = 1.7 × 10⁻¹¹, NSCLC q = 2.9 × 10⁻⁶ — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

**Refuting**

- **The constitutional confound.** A paediatric CdLS patient with B-ALL carried a de novo heterozygous NIPBL exon 46 frameshift producing a premature stop codon. On a paediatric panel that sets `nonsense` for NIPBL and no germline flag, that is precisely the variant that would be surfaced — and it is a developmental-disorder allele, not a leukaemia driver — [PMID:30948435](https://pubmed.ncbi.nlm.nih.gov/30948435/)
- Germline NIPBL variants are the CdLS end of the cohesin spectrum, and a 54-patient CdLS cohort did not confirm increased cancer prevalence — so a truncating NIPBL call carries no cancer-risk interpretation to offer — [PMID:40186517](https://pubmed.ncbi.nlm.nih.gov/40186517/)
- CdLS is caused by constitutional NIPBL truncation and the gene is Definitive for that disorder; truncating NIPBL variants are common findings in a clinical genetics setting — [PMID:15146186](https://pubmed.ncbi.nlm.nih.gov/15146186/)
- In NSCLC, the tumour type carrying the stronger of the two LoF calls, the functional work says the opposite: high NIPBL is the bad prognostic finding and knockdown is therapeutic — [PMID:25963978](https://pubmed.ncbi.nlm.nih.gov/25963978/)

The direction question does not resolve cleanly. The mutation-recurrence evidence says loss of function; the expression and dependency evidence in NSCLC and neuroblastoma says tumours need NIPBL. This file records `mixed` rather than choosing.

### disruption — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Structural rearrangement of NIPBL is a real and diagnostically meaningful event: the NIPBL::NACC1 fusion, confirmed by FISH in 11 tumours and by WGS in 4, defines a distinct hepatic carcinoma entity — [PMID:38047392](https://pubmed.ncbi.nlm.nih.gov/38047392/); confirmed in a paediatric case — [PMID:36031872](https://pubmed.ncbi.nlm.nih.gov/36031872/); and consolidated across 28 documented cases — [PMID:40286787](https://pubmed.ncbi.nlm.nih.gov/40286787/)

**Refuting**

- A `disruption` flag on a TSG row describes gene *inactivation* by a breakpoint. NIPBL::NACC1 is a gain-of-function fusion in which NIPBL supplies the 5′ partner. The event the panel would detect and the event that matters are not the same event.
- Constitutional intragenic NIPBL deletions and mosaic deletions occur in 2.5% of CdLS-suspected patients, so a structural change at this locus is not reliably somatic — [PMID:24689074](https://pubmed.ncbi.nlm.nih.gov/24689074/)

**This is the clearest "the panel cannot report the event that matters" case in this set.** NIPBL has one well-characterised, entity-defining somatic structural event, now documented in 28 tumours, and no panel here has a fusion flag for it.

### amplification — untested (high confidence in the absence)

Groups: paediatric

**Supporting**

- none

**Refuting**

- A targeted search for NIPBL amplification returned 11 records, **not one** of which describes NIPBL amplification; all are expression, fusion or microRNA work.
- IntOGen's NIPBL calls are mutational and both LoF; there is no copy-gain signal — [IntOGen](https://www.intogen.org/search?gene=NIPBL)
- The one paediatric study reporting high NIPBL as adverse measures **expression**, explicitly in the context of MYCN regulation, and reports no NIPBL copy-number gain — [PMID:40867243](https://pubmed.ncbi.nlm.nih.gov/40867243/)

### deletion — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Both IntOGen driver calls are loss of function, so biallelic loss is the mechanistically coherent somatic event — [IntOGen](https://www.intogen.org/search?gene=NIPBL)

**Refuting**

- Intragenic and mosaic NIPBL deletions occur constitutionally in 2.5% of CdLS-suspected patients, so a deletion call at this locus in a tumour-only assay may be germline — [PMID:24689074](https://pubmed.ncbi.nlm.nih.gov/24689074/)
- No cohort reporting recurrent somatic homozygous NIPBL deletion in cancer was found; the recurrence-artefact caution applies to a gene of this length with no replicated copy-number claim — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

## Evidence against

Searched deliberately. The strongest material against these claims is not a reappraisal paper but the shape of the literature itself: NIPBL's human genetics is a developmental disorder, and the 2025 CdLS cohort is a direct negative on the cancer-risk reading of that genetics ([PMID:40186517](https://pubmed.ncbi.nlm.nih.gov/40186517/)). Against the paediatric ONCO call specifically, IntOGen's own rejected rows are the evidence: both "Act" calls relevant to children rest on two mutations and are discarded.

NIPBL is a long gene, which is exactly the profile Lawrence 2013 warns about ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) — though the two surviving IntOGen calls are made by methods that model that bias, and both carry no artefact warning, so the caution applies to the rejected rows rather than to the retained ones. NIPBL is absent from OncoKB's curated gene list while all four cohesin core subunits are present.

## Sources

Publications 1–12 were resolved through PubMed on 2026-12-04 and carried over; 13–14 were resolved through PubMed in this session on 2026-12-08. The database entries were fetched on 2026-12-04 and are recorded with that date, since they were not re-fetched here.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Cornelia de Lange syndrome is caused by mutations in NIPBL, the human homolog of Drosophila melanogaster Nipped-B. *Nature genetics* | 2004 | [PMID:15146186](https://pubmed.ncbi.nlm.nih.gov/15146186/) · [doi](https://doi.org/10.1038/ng1364) |
| 2 | NIPBL, encoding a homolog of fungal Scc2-type sister chromatid cohesion proteins and fly Nipped-B, is mutated in Cornelia de Lange syndrome. *Nature genetics* | 2004 | [PMID:15146185](https://pubmed.ncbi.nlm.nih.gov/15146185/) · [doi](https://doi.org/10.1038/ng1363) |
| 3 | Copy number analysis of NIPBL in a cohort of 510 patients reveals rare copy number variants and a mosaic deletion. *Molecular genetics & genomic medicine* | 2014 | [PMID:24689074](https://pubmed.ncbi.nlm.nih.gov/24689074/) · [doi](https://doi.org/10.1002/mgg3.48) |
| 4 | NIPBL::NACC1 Fusion Hepatic Carcinoma. *The American journal of surgical pathology* | 2024 | [PMID:38047392](https://pubmed.ncbi.nlm.nih.gov/38047392/) · [doi](https://doi.org/10.1097/PAS.0000000000002159) |
| 5 | Solid-Tubulocystic Variant of Intrahepatic Cholangiocarcinoma: Report of a Pediatric Case With Molecular Characterization. *Pediatric and developmental pathology* | 2022 | [PMID:36031872](https://pubmed.ncbi.nlm.nih.gov/36031872/) · [doi](https://doi.org/10.1177/10935266221119769) |
| 6 | Enhanced expression of cohesin loading factor NIPBL confers poor prognosis and chemotherapy resistance in non-small cell lung cancer. *Journal of translational medicine* | 2015 | [PMID:25963978](https://pubmed.ncbi.nlm.nih.gov/25963978/) · [doi](https://doi.org/10.1186/s12967-015-0503-3) |
| 7 | NIPBL-mediated RAD21 facilitates tumorigenicity by the PI3K pathway in non-small-cell lung cancer. *Communications biology* | 2024 | [PMID:38378967](https://pubmed.ncbi.nlm.nih.gov/38378967/) · [doi](https://doi.org/10.1038/s42003-024-05801-w) |
| 8 | Author Correction: NIPBL-mediated RAD21 facilitates tumorigenicity by the PI3K pathway in non-small-cell lung cancer. *Communications biology* | 2024 | [PMID:38561443](https://pubmed.ncbi.nlm.nih.gov/38561443/) · [doi](https://doi.org/10.1038/s42003-024-06085-w) |
| 9 | First evidence of a paediatric patient with Cornelia de Lange syndrome with acute lymphoblastic leukaemia. *Journal of clinical pathology* | 2019 | [PMID:30948435](https://pubmed.ncbi.nlm.nih.gov/30948435/) · [doi](https://doi.org/10.1136/jclinpath-2019-205707) |
| 10 | Cornelia de Lange syndrome and cancer: An open question. *American journal of medical genetics. Part A* | 2023 | [PMID:36253936](https://pubmed.ncbi.nlm.nih.gov/36253936/) · [doi](https://doi.org/10.1002/ajmg.a.62992) |
| 11 | Cohesin mutations in myeloid malignancies. *Blood* | 2021 | [PMID:34157074](https://pubmed.ncbi.nlm.nih.gov/34157074/) · [doi](https://doi.org/10.1182/blood.2019004259) |
| 12 | Recurrent mutations in multiple components of the cohesin complex in myeloid neoplasms. *Nature genetics* | 2013 | [PMID:23955599](https://pubmed.ncbi.nlm.nih.gov/23955599/) · [doi](https://doi.org/10.1038/ng.2731) |
| 13 | Cohesin Loading Factor NIPBL Is Essential for MYCN Expression and MYCN-Driven Oncogenic Transcription in Neuroblastoma. *Cancers* | 2025 | [PMID:40867243](https://pubmed.ncbi.nlm.nih.gov/40867243/) · [doi](https://doi.org/10.3390/cancers17162615) |
| 14 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 15 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 16 | Cohesins: Crossroad Between Cornelia de Lange Spectrum and Cancer Predisposition. *American journal of medical genetics. Part A* | 2025 | [PMID:40186517](https://pubmed.ncbi.nlm.nih.gov/40186517/) · [doi](https://doi.org/10.1002/ajmg.a.64076) |
| 17 | Defining molecular signatures of the solid/pseudopapillary and pseudoglandular patterns in so-called "solid-tubulocystic intrahepatic cholangiocarcinoma vs. NIPBL::NACC1 fusion hepatic carcinoma". *Pathology, research and practice* | 2025 | [PMID:40286787](https://pubmed.ncbi.nlm.nih.gov/40286787/) · [doi](https://doi.org/10.1016/j.prp.2025.155962) |
| 18 | IntOGen cancer gene compendium, NIPBL | 2026 | [intogen.org](https://www.intogen.org/search?gene=NIPBL) |
| 19 | ClinGen gene–disease validity, NIPBL – Cornelia de Lange syndrome | 2026 | [clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity) |
| 20 | OncoKB curated gene list — NIPBL absent | 2026 | [oncokb.org](https://www.oncokb.org/gene/NIPBL) |
| 21 | NCBI Gene GeneID:25836 | 2026 | [ncbi.nlm.nih.gov](https://www.ncbi.nlm.nih.gov/gene/25836) |

Citation metadata from PubMed.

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
  "aliases_source": "NCBI Gene GeneID:25836, read 2026-12-04 and re-confirmed 2026-12-08 via E-utilities esummary (otheraliases CDLS, CDLS1, IDN3, IDN3-B, Scc2; other designations include delangin); cross-checked against HGNC:28862 at rest.genenames.org on both dates, which additionally lists the clone symbols DKFZp434L1319, FLJ11203, FLJ12597, FLJ13354 and FLJ13648.",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "NIPBL's dominant human literature is Cornelia de Lange syndrome, a developmental disorder caused by constitutional haploinsufficiency, and a 54-patient CdLS cohort did not confirm increased cancer prevalence - so this is not a germline cancer predisposition gene and the previous version's germline class has been withdrawn. Its genuine somatic footprint is narrow: two IntOGen loss-of-function driver calls in low-grade glioma and NSCLC, contradicted in NSCLC by expression work that makes high NIPBL the adverse state, plus the NIPBL::NACC1 fusion that defines a hepatic carcinoma entity now documented in 28 tumours. That supports the adult solid TSG call but not the paediatric ONCO call, and leaves the paediatric amplification event with no literature at all.",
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
      "note": "Two independent IntOGen tier-1 driver calls, both loss of function, support the TSG class - but in NSCLC, the tumour type carrying that signal, functional work reports high NIPBL as the poor-prognosis chemoresistant state, so the direction is contested within the same tissue. The NIPBL::NACC1 fusion is a third, separate thing: a gain-of-function rearrangement in which NIPBL supplies the 5' partner, entity-defining across 28 documented tumours, and reportable in none of these settings."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "myeloid neoplasms",
        "paediatric acute lymphoblastic leukaemia"
      ],
      "note": "Reviewed in this round, where the previous version recorded the group as unreviewed despite its own prose having reviewed it. The myeloid cohesin literature names STAG2, RAD21, SMC1A and SMC3 - not NIPBL - and NIPBL's only haematological mention is as a cohesin 'modulator' in a review, with no primary cohort behind it; IntOGen has no haematological driver call and OncoKB carries the four core subunits but not NIPBL. The class is `none`: reviewed, and the evidence supports no NIPBL driver role here."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "neuroblastoma (dependency only)",
        "paediatric solid-tubulocystic intrahepatic cholangiocarcinoma (fusion, 1 case)"
      ],
      "note": "The paediatric ONCO call is unsupported: no paediatric cohort implicates NIPBL, it is absent from the 961-tumour childhood landscape, and IntOGen's two paediatric-relevant 'Act' rows rest on two mutations each and are rejected. What exists is a single paediatric case of the NIPBL::NACC1 fusion and a neuroblastoma dependency in which NIPBL depletion lowers MYCN - a dependency, not a driver alteration, and with no NIPBL-directed agent it does not reach the `treatment` class either. The previous version's `germline` class is withdrawn: Cornelia de Lange syndrome is a developmental disorder, not a tumour syndrome, and the largest single-centre CdLS cohort did not confirm an increased prevalence of cancer."
    }
  ],
  "events": [
    {
      "event": "hotspot",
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
      "note": "No recurrent somatic hotspot residue has been described in NIPBL in any tumour type, and CACAO carries no NIPBL entry under any of its four entry kinds. IntOGen's two driver calls are both LoF, made by excess-of-truncation methods with no mutational cluster recorded, which is the opposite statistical signature to a hotspot. The event is internally odd under a TSG likelihood and unsupported under the paediatric ONCO one."
    },
    {
      "event": "missense",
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
      "note": "Excess missense contributes to the two IntOGen LoF driver calls in low-grade glioma and NSCLC, so there is a real somatic signal in adults. Against that, a large share of NIPBL missense variants seen in the clinical population are constitutional CdLS alleles, and no paediatric somatic missense evidence exists. A missense flag with no germline filter will pull in developmental-disorder variants."
    },
    {
      "event": "truncating",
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
        "PMID:40186517",
        "PMID:15146186",
        "PMID:25963978"
      ],
      "note": "Both IntOGen PASS calls are loss of function with excess nonsense and splice contributions, which is the mechanistic basis for the adult solid TSG call. The constitutional confound is concrete: a paediatric CdLS patient with B-ALL carried a de novo NIPBL frameshift, and where nonsense is reported with no germline filter that is exactly the variant surfaced - with no cancer-risk interpretation to offer it, since a 54-patient CdLS cohort did not confirm excess cancer. In NSCLC the functional work points the other way, making high NIPBL the adverse state."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:38047392",
        "PMID:36031872",
        "PMID:40286787"
      ],
      "refuting": [
        "PMID:24689074"
      ],
      "note": "Structural rearrangement of NIPBL is real and diagnostically meaningful: the NIPBL::NACC1 fusion defines a hepatic carcinoma entity, confirmed by FISH and WGS and now consolidated across 28 documented cases including a paediatric one. But disruption on a TSG row describes inactivation by a breakpoint, whereas this fusion is gain of function with NIPBL as the 5' partner, so the event the panel detects and the event that matters are not the same. Constitutional intragenic and mosaic NIPBL deletions in 2.5% of CdLS-suspected patients mean a structural change at this locus is not reliably somatic."
    },
    {
      "event": "amplification",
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
      "note": "Reported in paediatric cancers alone, and a targeted search returned 11 records of which not one describes NIPBL amplification. IntOGen's calls are mutational and both LoF, with no copy-gain signal. The one paediatric study reporting high NIPBL as adverse measures expression in the context of MYCN regulation and reports no copy-number gain."
    },
    {
      "event": "deletion",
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
      "note": "Both IntOGen driver calls are loss of function, so biallelic loss is the mechanistically coherent somatic event and the flag is not unreasonable on a TSG row. No cohort reporting recurrent somatic homozygous NIPBL deletion in cancer was found, and NIPBL's length is exactly the profile the recurrence-artefact caution applies to. Constitutional intragenic and mosaic deletions at this locus occur in 2.5% of CdLS-suspected patients, so a tumour-only deletion call may be germline."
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
      "detail": "in NCG as a CANDIDATE only -- 6 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:40186517",
      "type": "publication",
      "title": "Cohesins: Crossroad Between Cornelia de Lange Spectrum and Cancer Predisposition.",
      "journal": "American journal of medical genetics. Part A",
      "year": 2025,
      "pmid": "40186517",
      "doi": "10.1002/ajmg.a.64076",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40186517/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40286787",
      "type": "publication",
      "title": "Defining molecular signatures of the solid/pseudopapillary and pseudoglandular patterns in so-called \"solid-tubulocystic intrahepatic cholangiocarcinoma vs. NIPBL::NACC1 fusion hepatic carcinoma\".",
      "journal": "Pathology, research and practice",
      "year": 2025,
      "pmid": "40286787",
      "doi": "10.1016/j.prp.2025.155962",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40286787/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:intogen-NIPBL",
      "type": "database",
      "title": "IntOGen cancer gene compendium, release 2024-06-18 (downloaded 2026-12-04): NIPBL has two PASS driver calls in Compendium_Cancer_Genes.tsv, both with ROLE = LoF - TCGA_WXS_LGGNOS (low-grade glioma NOS, dndscv/cbase/mutpanning, q = 1.66e-11, tier 1) and a metastatic whole-genome NSCLC cohort, 2023 (cbase/mutpanning, q = 2.85e-06, tier 1). Seven further Unfiltered_drivers.tsv rows are rejected as 'No driver': CESC (Act), LUSC (LoF, 2 mutations), ICGC_WGS_MLYM_MALY_DE_PED_2019 paediatric malignant lymphoma (Act, 2 mutations), OVT (LoF), PRCC (ambiguous), UCEC (LoF, 3 mutations) and PEDCBIOP_WXS_WT_PRY Wilms tumour (Act, 2 mutations). No haematological driver call. No copy-number or amplification call.",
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
      "title": "NCBI Gene GeneID:25836 (NIPBL cohesin loading factor, 5p13.2) - otheraliases: CDLS, CDLS1, IDN3, IDN3-B, Scc2; other designations include nipped-B-like protein and delangin. Re-read 2026-12-08.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/25836",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
