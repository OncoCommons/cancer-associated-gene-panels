# HOXB13 — evidence as a cancer driver

HOXB13 encodes a homeobox transcription factor required for normal prostate development, and it is one of the genuinely established cancer predisposition genes in this batch — but only in the germline, and essentially only for prostate cancer. The recurrent germline missense allele G84E (rs138213197) was found in four linkage families and then in 1.4% of 5,083 unrelated European-descent prostate cancer patients against 0.1% of controls ([PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/)); a meta-analysis with trial sequential analysis put the odds ratio at 3.38 and concluded the evidence base was *already sufficient* ([PMID:27626483](https://pubmed.ncbi.nlm.nih.gov/27626483/)); a title search for the allele returns 31 papers. **This review changes the verdict from `mixed-signals` to `established`**, and the reason is the sharpened definition rather than a new paper: `mixed-signals` means published work pulls both ways, and on the question the verdict answers — is this gene cancer-associated — the published work does not pull both ways at all. What is wrong here is the panels' *encoding* of a real gene, and that belongs in the class rows and the event directions, which is where this file now puts it. Four of the seven panels set every somatic flag with `likelihoodType=TSG` while explicitly setting every germline column to `NONE`; the literature says HOXB13's somatic direction is oncogenic, not suppressive, and that the germline question is the whole point of the gene.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Aliases searched

Resolved from NCBI Gene GeneID:10481 on 2026-12-08, not from memory.

| Alias | What it yielded |
| --- | --- |
| `HOXB13` (HGNC symbol) | The entire germline and somatic prostate literature used below, plus the AML work. |
| `HPC9`, `PSGD` | Nothing. These are the OMIM phenotype designations (hereditary prostate cancer 9; prostate cancer, susceptibility to, germline) rather than symbols the literature publishes under. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 2 of 10 entries reach the threshold, best 3 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | listed | — | ClinVar pathogenic: 1 locus/loci (p.G84) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO/TSG | Gene Type: ONCOGENE_AND_TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | listed | — | listed, no role assigned (on the germline panel's source list) |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | FOUNDATION ONE = No in OncoKB's cancerGeneList.txt. |
| FoundationOne Heme | absent | — | FOUNDATION ONE HEME = No in OncoKB's cancerGeneList.txt. |

## Gene class by cancer type

### Adult solid tumours — germline (prostate) plus an oncogenic somatic direction; moderate confidence

The germline half is not in doubt and is the reason for the verdict. Beyond the discovery cohort, the meta-analysis with trial sequential analysis reported an odds ratio of 3.38 (95% CI 2.45–4.66) for prostate cancer in G84E carriers, with elevated risk for early onset (OR 2.90), affected relatives (OR 2.60) and highly aggressive disease (OR 2.38), and concluded the evidence base was already sufficient ([PMID:27626483](https://pubmed.ncbi.nlm.nih.gov/27626483/)). In 460,224 UK Biobank participants of European ancestry the allele was carried by 0.34% and was associated with overall cancer risk in men (OR 2.19) but not in women ([PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/)). Replication continues in new populations: a prospective 150-case/150-control Turkish series found G84E in 17 patients and none of the controls ([PMID:39115757](https://pubmed.ncbi.nlm.nih.gov/39115757/)). Independent cohorts, consistent direction, no serious dissent — that is `established`.

The somatic half is where the panels go wrong. Three independent lines say HOXB13 does not behave as a tumour suppressor in prostate cancer:

- **Carrier tumours do not lose HOXB13.** In 101 G84E carriers matched to 99 wild-type controls who underwent radical prostatectomy, tumours from carriers generally expressed HOXB13 protein at a level comparable to benign and wild-type glands ([PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/)). There is no second-hit loss-of-expression signature of the kind a TSG call predicts.
- **More HOXB13 is worse, not better.** Across two prostatectomy cohorts (Mayo n=780, JHMI n=355) and a prospective registry of 5,239, HOXB13 expression rose with tumour grade and the highest quartile had worse metastasis-free survival than the lowest (adjusted HR 1.46 and 1.80), with the effect strongest when the binding partner MEIS1/2 was low ([PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/)).
- **The one functionally characterised germline variant is gain-of-function.** HOXB13 X285K, enriched in self-reported Black patients (1.01% vs 0.01%), produced a gain of an E2F/MYC signature with elevated cyclin B1 and c-Myc, explained by enhanced binding of the mutant protein to those genes' promoters and enhancers ([PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/)). Ectopic expression of G84E likewise stimulated prostate cancer cell growth and migration, and HOXB13 was shown to bind and transcriptionally promote CIP2A ([PMID:30181389](https://pubmed.ncbi.nlm.nih.gov/30181389/)).

The class recorded here is therefore `germline` plus `onco`, not `tsg`. The `onco` component rests on expression and functional work rather than on recurrent somatic mutation, which is why the row's confidence is moderate even though the verdict is `established` on the germline case.

### Haematological — ONCO; low confidence

Not reviewed in the previous version of this file, and reviewing it found something. In MLL-AF9-induced acute myeloid leukaemia, Hoxb13 is up-regulated in leukaemic cells, SUV39H1 overexpression inactivates Hoxb13 and Six1 and decelerates leukaemia progression, and **knockdown of Hoxb13 in MLL-AF9 leukaemic cells significantly prolonged the survival of leukaemic mice with reduced leukaemia stem cell frequency** ([PMID:33037410](https://pubmed.ncbi.nlm.nih.gov/33037410/)). That is an oncogene-direction dependency result, and it is the same sign as the adult solid somatic evidence — more HOXB13 is worse. Confidence is `low` because it is one study in a mouse model with no human haematological cohort behind it, and no panel in this repository lists HOXB13 in this group.

### Paediatric — germline, low confidence

The only paediatric evidence found is a single carrier. In 97 children with non-medullary thyroid cancer who underwent germline whole genome sequencing, 13 carried a pathogenic or likely pathogenic variant in a well-known tumour predisposition gene, and one of those 13 was HOXB13 ([PMID:38415346](https://pubmed.ncbi.nlm.nih.gov/38415346/)). One carrier in 97, in a tumour type that is not the gene's established disease, is a finding to note rather than a basis for a panel flag. HOXB13 germline testing is an adult prostate question, and prostate cancer has no paediatric counterpart.

## Events

### germline — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- G84E in 1.4% of 5,083 prostate cancer patients versus 0.1% of controls, after discovery in four linkage families — [PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/)
- Meta-analysis with trial sequential analysis: OR 3.38 (2.45–4.66), with higher risk for early-onset, familial and aggressive disease, and the evidence base declared sufficient — [PMID:27626483](https://pubmed.ncbi.nlm.nih.gov/27626483/)
- UK Biobank, 460,224 participants: carriers at 0.34%, associated with overall cancer risk in men (OR 2.19) — [PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/)
- Independent prospective replication in a Turkish case-control series: G84E in 17/150 patients and 0/150 controls — [PMID:39115757](https://pubmed.ncbi.nlm.nih.gov/39115757/)
- One of 97 children with non-medullary thyroid cancer carried a pathogenic/likely pathogenic HOXB13 variant — [PMID:38415346](https://pubmed.ncbi.nlm.nih.gov/38415346/)

**Refuting**

- In 81 Breast Cancer Association Consortium studies (68,521 invasive cases, 54,865 controls) neither p.G84E nor p.R217C was associated with breast cancer risk, in the overall analysis or in any subgroup or subtype — [PMID:32546843](https://pubmed.ncbi.nlm.nih.gov/32546843/)
- In UK Biobank the association was absent in women entirely, and the male signal was dominated by prostate cancer — [PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/)

The direction is `mixed` because the events are right and their *scope* is not. For adult men the germline claim is as solid as anything in this repository, and **adult solid reporting now carries it**, which is the correction the previous review asked for. The two consortium-scale negatives bound the claim to prostate, and the same events are applied to children, where the entire evidence is one carrier in one 97-child cohort of a different tumour type.

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way for a *somatic* hotspot.

This flag deserves a closer look than "no evidence". HOXB13 does have a recurrent residue — G84 — but it is a germline allele, present in blood as well as tumour, and the recurrence that makes it notable is population recurrence across carriers, not somatic recurrence within tumours ([PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/)). A somatic hotspot flag on a tumour-only pipeline will either miss it entirely or, without a matched normal, report a constitutional variant as a somatic driver.

### missense — mixed (moderate)

Groups: adult_solid

**Supporting**

- G84E is a recurrent missense allele with a large and replicated prostate cancer association — [PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/)
- X285K is a missense change with demonstrated gain-of-function behaviour: enhanced promoter/enhancer binding and a gained E2F/MYC signature — [PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/)

**Refuting**

- Neither p.G84E nor p.R217C was associated with breast cancer risk across 81 consortium studies — [PMID:32546843](https://pubmed.ncbi.nlm.nih.gov/32546843/)
- Tumours from G84E carriers show HOXB13 protein at levels comparable to benign and wild-type glands, so a missense allele here is not producing the loss of function the TSG class implies — [PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/)

Both supporting papers describe **germline** missense; the flag being tested is somatic. The honest reading is that HOXB13 missense is interpretable in prostate, uninterpretable elsewhere in solid tumours, and in neither case a tumour-suppressor event.

### truncating — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. No cohort or functional study was found in which a truncating HOXB13 variant drives a cancer.

**Refuting**

- Carrier tumours retain HOXB13 protein expression; there is no published loss-of-function second hit for this gene — [PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/)
- High HOXB13 expression, not low, predicts metastatic progression after prostatectomy — [PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/)
- The one HOXB13 variant characterised functionally in detail is a gain of function — [PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/)
- Knockdown of Hoxb13 prolongs survival and reduces leukaemia stem cell frequency in MLL-AF9 AML — losing the gene helps the host — [PMID:33037410](https://pubmed.ncbi.nlm.nih.gov/33037410/)

**This is the sign problem.** X285K is a change at the stop codon: it replaces the terminator and *extends* the protein. A variant annotator sees a disrupted stop and a protein-length change; a mode-of-action classifier under `likelihoodType=TSG` will read anything in that family as loss of function. The published behaviour is the opposite — the mutant binds promoters and enhancers *better* and gains an E2F/MYC output ([PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/)). A HOXB13 nonsense or stop-loss call reported as "loss of a tumour suppressor" would carry the wrong direction of effect.

### disruption — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way. No structural rearrangement of HOXB13 has been described as a driver event in any cancer type in the literature searched.

### deletion — refuting (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Higher HOXB13 expression, in combination with low MEIS1/2, marks tumours with worse metastasis-free survival and high androgen receptor output — [PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/)
- HOXB13 protein is retained, not lost, in tumours from germline carriers — [PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/)

Confidence is `low` because neither study tested homozygous deletion directly. The point is that a deletion flag asserts a direction of effect, and both studies that bear on direction point away from it.

### amplification — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- Neither. Reported in adult solid tumours only, and new since the last review. No study of focal HOXB13 amplification in any tumour type was found, although the flag at least has the same sign as the expression data.

## Evidence against

Searched deliberately. The strongest refuting material here is not an argument that HOXB13 is a passenger — it clearly is not — but that the panels' somatic tumour-suppressor framing is the wrong description of a real gene. The two consortium-scale negatives ([PMID:32546843](https://pubmed.ncbi.nlm.nih.gov/32546843/), [PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/)) bound the claim to prostate in men; the three mechanism papers ([PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/), [PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/), [PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/)) and the AML knockdown ([PMID:33037410](https://pubmed.ncbi.nlm.nih.gov/33037410/)) all point away from loss of function.

A title search for HOXB13 with `somatic` returns two papers, both cited above and neither a somatic mutation cohort; searches combining HOXB13 with `deletion`, `amplification` or `disruption` returned nothing in cancer; the aliases `HPC9` and `PSGD` returned nothing at all. The recurrence-artefact argument of [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply, because no somatic recurrence claim was found to test against it — which is itself the finding for the somatic flags.

**Why this does not make the verdict negative.** Under the current vocabulary, `mixed-signals` means the published work pulls both ways about whether the gene is cancer-associated. It does not: every cohort that has asked whether germline HOXB13 raises prostate cancer risk has answered yes, and the meta-analysis says the question is settled. The disagreement recorded in this file is between the panels and the literature about *class and event encoding*, and the class rows and event directions above are where that is recorded.

## Sources

Resolved through PubMed on 2026-12-03 (items 1–11) and 2026-12-08 (items 12–13); titles, journals, years and DOIs are as the API returned them. Aliases were resolved through the NCBI Gene E-utilities summary for GeneID 10481 on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Germline mutations in HOXB13 and prostate-cancer risk. *The New England journal of medicine* | 2012 | [PMID:22236224](https://pubmed.ncbi.nlm.nih.gov/22236224/) · [doi](https://doi.org/10.1056/NEJMoa1110000) |
| 2 | Association between germline homeobox B13 (HOXB13) G84E allele and prostate cancer susceptibility: a meta-analysis and trial sequential analysis. *Oncotarget* | 2016 | [PMID:27626483](https://pubmed.ncbi.nlm.nih.gov/27626483/) · [doi](https://doi.org/10.18632/oncotarget.11937) |
| 3 | Clinical and Functional Analyses of an African-ancestry Gain-of-function HOXB13 Variant Implicated in Aggressive Prostate Cancer. *European urology oncology* | 2024 | [PMID:37806842](https://pubmed.ncbi.nlm.nih.gov/37806842/) · [doi](https://doi.org/10.1016/j.euo.2023.09.012) |
| 4 | Somatic molecular subtyping of prostate tumors from HOXB13 G84E carriers. *Oncotarget* | 2017 | [PMID:28186998](https://pubmed.ncbi.nlm.nih.gov/28186998/) · [doi](https://doi.org/10.18632/oncotarget.15196) |
| 5 | Somatic HOXB13 Expression Correlates with Metastatic Progression in Men with Localized Prostate Cancer Following Radical Prostatectomy. *European urology oncology* | 2021 | [PMID:32540218](https://pubmed.ncbi.nlm.nih.gov/32540218/) · [doi](https://doi.org/10.1016/j.euo.2020.05.001) |
| 6 | Synergistic Interaction of HOXB13 and CIP2A Predisposes to Aggressive Prostate Cancer. *Clinical cancer research* | 2018 | [PMID:30181389](https://pubmed.ncbi.nlm.nih.gov/30181389/) · [doi](https://doi.org/10.1158/1078-0432.CCR-18-0444) |
| 7 | Germline HOXB13 G84E mutation carriers and risk to twenty common types of cancer: results from the UK Biobank. *British journal of cancer* | 2020 | [PMID:32830201](https://pubmed.ncbi.nlm.nih.gov/32830201/) · [doi](https://doi.org/10.1038/s41416-020-01036-8) |
| 8 | Germline HOXB13 mutations p.G84E and p.R217C do not confer an increased breast cancer risk. *Scientific reports* | 2020 | [PMID:32546843](https://pubmed.ncbi.nlm.nih.gov/32546843/) · [doi](https://doi.org/10.1038/s41598-020-65665-y) |
| 9 | Clinically Relevant Germline Variants in Children With Nonmedullary Thyroid Cancer. *The Journal of clinical endocrinology and metabolism* | 2024 | [PMID:38415346](https://pubmed.ncbi.nlm.nih.gov/38415346/) · [doi](https://doi.org/10.1210/clinem/dgae107) |
| 10 | Sensitivity of HOXB13 as a Diagnostic Immunohistochemical Marker of Prostatic Origin in Prostate Cancer Metastases. *International journal of molecular sciences* | 2017 | [PMID:28555048](https://pubmed.ncbi.nlm.nih.gov/28555048/) · [doi](https://doi.org/10.3390/ijms18061151) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 12 | SUV39H1 regulates the progression of MLL-AF9-induced acute myeloid leukemia. *Oncogene* | 2020 | [PMID:33037410](https://pubmed.ncbi.nlm.nih.gov/33037410/) · [doi](https://doi.org/10.1038/s41388-020-01495-6) |
| 13 | Evaluation of homeobox protein B13 (HOXB13) gene G84E mutation in patients with prostate cancer. *World journal of urology* | 2024 | [PMID:39115757](https://pubmed.ncbi.nlm.nih.gov/39115757/) · [doi](https://doi.org/10.1007/s00345-024-05186-9) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "HOXB13",
  "hgnc_id": "HGNC:5112",
  "aliases": [
    "HPC9",
    "PSGD"
  ],
  "aliases_source": "NCBI Gene GeneID:10481 (E-utilities esummary otheraliases), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "Germline HOXB13 G84E is an established prostate cancer predisposition allele: discovered in four linkage families, found in 1.4% of 5,083 patients against 0.1% of controls, replicated across independent populations, and declared sufficient by a meta-analysis with trial sequential analysis. The panels encode that badly - five of the seven call HOXB13 a somatic tumour suppressor, while carrier tumours retain HOXB13 protein, high expression predicts metastasis and the one functionally characterised variant is a gain of function - but a mis-encoded panel claim is a finding about the panel, not a reason to call a settled gene doubtful.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "germline",
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "prostate adenocarcinoma"
      ],
      "note": "The germline class is settled for prostate cancer in men: an odds ratio of 3.38 in meta-analysis with the evidence base declared sufficient, an independent UK Biobank signal in men only, and continuing replication in new populations. The somatic class is onco, not tsg: carrier tumours retain HOXB13 protein with no second-hit loss, higher expression with low MEIS1/2 predicts worse metastasis-free survival across three cohorts, and the one functionally dissected variant (X285K) gains promoter and enhancer binding and an E2F/MYC output. Confidence on this row is moderate because the oncogenic component rests on expression and function rather than on a recurrent somatic mutation cohort."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "MLL-rearranged acute myeloid leukaemia"
      ],
      "note": "Reviewed for this version: Hoxb13 is up-regulated in MLL-AF9 leukaemic cells, is inactivated by SUV39H1 overexpression that decelerates the disease, and its knockdown prolongs the survival of leukaemic mice with reduced leukaemia stem cell frequency. That is an oncogene-direction dependency, the same sign as the adult solid expression data. Confidence is low because it is one study in a mouse model with no human haematological cohort behind it, and no panel here lists HOXB13 in this group."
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
        "non-medullary thyroid carcinoma"
      ],
      "note": "The only paediatric evidence is a single carrier: one of 97 children with non-medullary thyroid cancer carried a pathogenic or likely pathogenic HOXB13 variant, among 13 children carrying a variant in a well-known predisposition gene. One carrier in 97, in a tumour type that is not the gene's established disease, is a finding to note rather than a basis for a panel flag. HOXB13 germline testing is an adult prostate question and prostate cancer has no paediatric counterpart."
    }
  ],
  "events": [
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22236224",
        "PMID:27626483",
        "PMID:32830201",
        "PMID:39115757",
        "PMID:38415346"
      ],
      "refuting": [
        "PMID:32546843",
        "PMID:32830201"
      ],
      "note": "For adult men the germline claim is about as solid as anything in this repository, and adult solid reporting now carries it, which is the correction the previous review asked for. The two consortium-scale negatives bound the claim to prostate: no breast cancer association across 68,521 cases, and no association in women at all in UK Biobank. The same events are applied to children, where the entire evidence is one carrier in one 97-child cohort of a different tumour type."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No somatic HOXB13 hotspot has been reported. The gene does have a recurrent residue, G84, but it is a germline allele present in blood as well as tumour, and the recurrence that makes it notable is population recurrence across carriers rather than somatic recurrence within tumours. A somatic hotspot flag on a tumour-only pipeline will either miss it or, without a matched normal, report a constitutional variant as a somatic driver."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22236224",
        "PMID:37806842"
      ],
      "refuting": [
        "PMID:32546843",
        "PMID:28186998"
      ],
      "note": "The two recurrent HOXB13 missense alleles are real and one of them is functionally characterised as a gain of function, but both are germline while the flag being tested is somatic. Consortium-scale testing found neither associated with breast cancer risk, and carrier tumours retain HOXB13 protein, so a missense allele here is not producing the loss of function the TSG class implies. HOXB13 missense is interpretable in prostate, uninterpretable elsewhere, and in neither case a tumour-suppressor event."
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
        "PMID:28186998",
        "PMID:32540218",
        "PMID:37806842",
        "PMID:33037410"
      ],
      "note": "No cohort or functional study was found in which a truncating HOXB13 variant drives a cancer, while four results point the other way: carrier tumours retain the protein, high expression rather than low predicts metastatic progression, the one variant characterised in detail is a gain of function, and knocking the gene down prolongs survival in an AML model. The specific hazard is X285K, a stop-loss that extends the protein: an annotator sees a disrupted stop and a TSG classifier reads loss of function, where the published behaviour is tighter promoter and enhancer binding. A HOXB13 nonsense or stop-loss call reported as loss of a tumour suppressor would carry the wrong direction of effect."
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
        "PMID:32540218",
        "PMID:28186998"
      ],
      "note": "Higher HOXB13 expression with low MEIS1/2 marks tumours with worse metastasis-free survival, and HOXB13 protein is retained rather than lost in tumours from germline carriers. Neither study tested homozygous deletion directly, hence low confidence, but a deletion flag asserts a direction of effect and both studies that bear on direction point away from it."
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
      "note": "No structural rearrangement of HOXB13 has been described as a driver event in any cancer type in the literature searched."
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
      "note": "Reported in adult solid tumours only, and new since the last review. No study of focal HOXB13 amplification in any tumour type was found, although unlike the deletion flag this one at least has the same sign as the expression data."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 2 of 10 entries reach the threshold, best 3 citations (rule: >=2 entries at >=3 citations)",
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
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cacao",
      "status": "listed",
      "role": "",
      "detail": "ClinVar pathogenic: 1 locus/loci (p.G84)",
      "url": "https://github.com/sigven/cacao",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cpsr",
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
      "url": "https://sigven.github.io/cpsr/articles/virtual_panels.html",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier2",
      "status": "absent",
      "role": "",
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "pmcc_ccp",
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned (on the germline panel's source list)",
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
      "status": "absent",
      "role": "",
      "detail": "FOUNDATION ONE = No in OncoKB's cancerGeneList.txt.",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "FOUNDATION ONE HEME = No in OncoKB's cancerGeneList.txt.",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:22236224",
      "type": "publication",
      "title": "Germline mutations in HOXB13 and prostate-cancer risk.",
      "journal": "The New England journal of medicine",
      "year": 2012,
      "pmid": "22236224",
      "doi": "10.1056/NEJMoa1110000",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22236224/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:27626483",
      "type": "publication",
      "title": "Association between germline homeobox B13 (HOXB13) G84E allele and prostate cancer susceptibility: a meta-analysis and trial sequential analysis.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "27626483",
      "doi": "10.18632/oncotarget.11937",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27626483/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:37806842",
      "type": "publication",
      "title": "Clinical and Functional Analyses of an African-ancestry Gain-of-function HOXB13 Variant Implicated in Aggressive Prostate Cancer.",
      "journal": "European urology oncology",
      "year": 2024,
      "pmid": "37806842",
      "doi": "10.1016/j.euo.2023.09.012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37806842/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28186998",
      "type": "publication",
      "title": "Somatic molecular subtyping of prostate tumors from HOXB13 G84E carriers.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "28186998",
      "doi": "10.18632/oncotarget.15196",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28186998/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32540218",
      "type": "publication",
      "title": "Somatic HOXB13 Expression Correlates with Metastatic Progression in Men with Localized Prostate Cancer Following Radical Prostatectomy.",
      "journal": "European urology oncology",
      "year": 2021,
      "pmid": "32540218",
      "doi": "10.1016/j.euo.2020.05.001",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32540218/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30181389",
      "type": "publication",
      "title": "Synergistic Interaction of HOXB13 and CIP2A Predisposes to Aggressive Prostate Cancer.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2018,
      "pmid": "30181389",
      "doi": "10.1158/1078-0432.CCR-18-0444",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30181389/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32830201",
      "type": "publication",
      "title": "Germline HOXB13 G84E mutation carriers and risk to twenty common types of cancer: results from the UK Biobank.",
      "journal": "British journal of cancer",
      "year": 2020,
      "pmid": "32830201",
      "doi": "10.1038/s41416-020-01036-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32830201/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32546843",
      "type": "publication",
      "title": "Germline HOXB13 mutations p.G84E and p.R217C do not confer an increased breast cancer risk.",
      "journal": "Scientific reports",
      "year": 2020,
      "pmid": "32546843",
      "doi": "10.1038/s41598-020-65665-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32546843/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:38415346",
      "type": "publication",
      "title": "Clinically Relevant Germline Variants in Children With Nonmedullary Thyroid Cancer.",
      "journal": "The Journal of clinical endocrinology and metabolism",
      "year": 2024,
      "pmid": "38415346",
      "doi": "10.1210/clinem/dgae107",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38415346/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28555048",
      "type": "publication",
      "title": "Sensitivity of HOXB13 as a Diagnostic Immunohistochemical Marker of Prostatic Origin in Prostate Cancer Metastases: Comparison to PSA, Prostein, Androgen Receptor, ERG, NKX3.1, PSAP, and PSMA.",
      "journal": "International journal of molecular sciences",
      "year": 2017,
      "pmid": "28555048",
      "doi": "10.3390/ijms18061151",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28555048/",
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
      "id": "PMID:33037410",
      "type": "publication",
      "title": "SUV39H1 regulates the progression of MLL-AF9-induced acute myeloid leukemia.",
      "journal": "Oncogene",
      "year": 2020,
      "pmid": "33037410",
      "doi": "10.1038/s41388-020-01495-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33037410/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39115757",
      "type": "publication",
      "title": "Evaluation of homeobox protein B13 (HOXB13) gene G84E mutation in patients with prostate cancer.",
      "journal": "World journal of urology",
      "year": 2024,
      "pmid": "39115757",
      "doi": "10.1007/s00345-024-05186-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39115757/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
