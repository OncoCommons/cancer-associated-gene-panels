# ATM — evidence as a cancer driver

ATM is the apex kinase of the double-strand-break damage response and one of
the least controversial genes in this repository: biallelic germline loss
causes ataxia-telangiectasia, heterozygous pathogenic variants raise breast and
prostate cancer risk, and somatic biallelic inactivation is a defining lesion
of mantle cell lymphoma and of the 11q-deleted subgroup of chronic lymphocytic
leukaemia. Being famous is not evidence, so every claim below was resolved
against PubMed rather than recalled, and the resolved literature does hold the
`tsg` plus `germline` calls up in both the adult solid and the haematological
groups. Two things are worth attention anyway. First, **the paediatric row
needs splitting**: ataxia-telangiectasia gives children a 56-fold increased
cancer risk, so germline reporting is on firm ground, but this review found no
paediatric cohort establishing ATM as a recurrent *somatic* driver, so the
paediatric `tsg` call is carried over rather than demonstrated. Second, **monoallelic and biallelic ATM loss are not
the same finding**: in CLL, biallelic ATM alteration carries a hazard ratio
comparable to *TP53* deletion while 11q deletion alone carries roughly half
that, and in lung cancer PARP-inhibitor sensitivity tracks with biallelic, not
heterozygous, loss. A heterozygous ATM event reported without zygosity context
is a much weaker claim than this gene's reputation implies.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | TSG | Tumor_Suppressor; 3 of 40 entries reach the threshold, best 5 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 44 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon R250 q=5.73e-07; codon R337 q=3.53e-41; codon R1466 q=0.0114; codon R2832 q=0.0661 (+4 more); ClinVar pathogenic: 1201 locus/loci (c.-30-1G>T, p.L3fs, p.N6, p.I10fs, ...); CIViC: 11 evidence locus/loci (p.K293, p.K468, p.F1025, p.D1682, ...) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | listed | — | listed, no role assigned (on the germline panel's source list) |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — TSG, germline and treatment, high confidence

The germline claim is the best-powered one in this file. Sequencing a 34-gene
panel in 60,466 women with breast cancer and 53,461 controls, the Breast Cancer
Association Consortium found protein-truncating variants in just five genes —
ATM among them, with BRCA1, BRCA2, CHEK2 and PALB2 — associated with breast
cancer overall at P < 0.0001, and reported that the ATM odds ratio was higher
for oestrogen-receptor-positive than ER-negative disease
([PMID:33471991](https://pubmed.ncbi.nlm.nih.gov/33471991/)). For prostate
cancer, the PRACTICAL consortium analysed 5,560 cases and 3,353 controls and
estimated an odds ratio of 4.4 (95% CI 2.0–9.5) for tier 1 likely-pathogenic
germline ATM variants, with 1.4 (1.1–1.7) for tier 2 potentially deleterious
ones and a higher tier 1 frequency in men diagnosed under 65
([PMID:33436325](https://pubmed.ncbi.nlm.nih.gov/33436325/)). The older family
study of 1,423 relatives of AT patients had already found the excess
concentrated in breast cancer among obligate heterozygotes rather than as a
general all-sites excess
([PMID:11410879](https://pubmed.ncbi.nlm.nih.gov/11410879/)) — worth keeping in
view, because it means "ATM carrier" is not a uniform risk statement across
tumour types. The pan-cancer germline analysis of 10,389 adult cancers names
ATM explicitly among the tumour suppressors carrying large germline deletions,
and reports that predisposition variants in that class showed low gene
expression and frequent loss of heterozygosity or biallelic two-hit events in
43% of cases ([PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/)) —
which is the mechanistic bridge from the germline claim to the somatic `TSG`
claim and the direct justification for the `loh` logic behind `germline`
plus `deletion`.

Somatically, ATM is biallelically mutated in roughly 3% of lung cancers (3.5%
of adenocarcinomas, 1.4% of squamous), and CRISPR-generated biallelic ATM
knockout impairs homologous recombination and sensitises cells to the PARP
inhibitor niraparib
([PMID:38807759](https://pubmed.ncbi.nlm.nih.gov/38807759/)). That paper is
also the cleanest statement of the `treatment` role, which is of the
**selection** kind — ATM status is a biomarker for choosing a drug, not itself
a drug target. Note the honest size of the effect: niraparib produced
significant tumour regression in **one-third** of NSCLC PDX models with
deleterious biallelic ATM mutations, not in all of them. At trial level,
TOPARP-B prospectively validated olaparib in DDR-aberrant metastatic
castration-resistant prostate cancer, with confirmed composite response in 25
of 46 evaluable patients at 400 mg
([PMID:31806540](https://pubmed.ncbi.nlm.nih.gov/31806540/)); that trial
selected on DDR genes as a group rather than on ATM specifically, so it
supports the class of claim without being an ATM-only result, and this file
does not read it as one. A narrative review of ATM heterozygosity in breast
cancer puts the remaining gap plainly: lifetime breast cancer risk in
heterozygotes is likely above 25%, but high-quality data on managing
established breast cancer in ATM carriers are lacking and no prospective trial
of PARP inhibitors or platinum has been run in that population
([PMID:29719442](https://pubmed.ncbi.nlm.nih.gov/29719442/)).

### Haematological — TSG, high confidence

The haematological `tsg` call is supported by the primary literature
directly rather than by extrapolation from solid tumours. In mantle
cell lymphoma, mutation analysis of 12 sporadic cases found that **all seven**
cases with a deletion of one ATM allele carried a point mutation in the
remaining allele producing aberrant splicing, truncation or protein alteration,
with biallelic ATM mutations in two further cases lacking 11q deletion; in
three cases the mutations were absent from non-malignant cells, establishing
somatic rather than germline origin
([PMID:10706620](https://pubmed.ncbi.nlm.nih.gov/10706620/)). That is a
textbook two-hit tumour suppressor pattern and it is the single strongest
somatic `TSG` citation in this file. In CLL, ATM alteration occurs as
monoallelic 11q23 deletion with or without mutation of the remaining allele,
and biallelic alteration causes functional ATM loss and chemoresistance
([PMID:23906020](https://pubmed.ncbi.nlm.nih.gov/23906020/)); in 118
treatment-naive patients studied at diagnosis, biallelic ATM alteration carried
an increased risk of death (HR 6.4) comparable to *TP53* deletion (HR 6.1) and
clearly above 11q deletion alone (HR 2.8), independently of age, stage and
karyotype complexity
([PMID:27499002](https://pubmed.ncbi.nlm.nih.gov/27499002/)).

That last result is the practical caveat. All five events here are
supported in aggregate, but the clinical weight sits on
**zygosity**, and a report that says "ATM truncating variant" or "ATM 11q
deletion" without saying whether the other allele is also hit is reporting
something materially weaker than the headline. ATM-deficient haematological
disease is also therapeutically exploitable: a synthetic-lethal siRNA screen
confirmed ATM, and ATR inhibition was more effective in ATM loss-of-function
mantle cell lymphoma than in ATM wild-type cells both in vitro and in vivo
([PMID:25232030](https://pubmed.ncbi.nlm.nih.gov/25232030/)). That is recorded
in the prose rather than as a `treatment` class for this group, because the
evidence is preclinical and no ATM-selected ATR-inhibitor trial result was
located.

### Paediatric — germline, high confidence; somatic TSG not demonstrated

**This is the row that is partly wrong, and it is the main finding of this
file.** The paediatric call assigns ATM both `tsg` and `germline`. The germline
half is unambiguous. A nationwide German register-based
cohort linked 160 patients with ataxia-telangiectasia to the German Childhood
Cancer Registry and observed 19 childhood cancers — 15 lymphomas, three
leukaemias and one medulloblastoma — against 0.32 expected, a 56-fold increased
risk (SIR 56, 95% CI 33–88), with a standardised incidence ratio of 470 for
non-Hodgkin lymphoma and 215 for Hodgkin lymphoma, and roughly 14% of AT
patients developing cancer by age 18
([PMID:34597127](https://pubmed.ncbi.nlm.nih.gov/34597127/)). Individual cases
make the same point concretely: an 11-year-old girl in remission from pre-T
acute leukaemia was found to carry compound heterozygous truncating ATM
variants and only then diagnosed with AT
([PMID:29492593](https://pubmed.ncbi.nlm.nih.gov/29492593/)).

The somatic half is a different question and this review could not answer it in
the affirmative. The paediatric pan-cancer landscape of 961 childhood,
adolescent and young-adult tumours reports marked differences in significantly
mutated genes compared with adult cancers and attributes 7–8% of cases to an
unambiguous predisposing germline variant
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)), which is the
right frame for ATM in children — a predisposition gene — but no paediatric
cohort nominating ATM as a recurrently somatically mutated driver was located.
The entities in which AT children actually develop cancer are overwhelmingly
lymphomas and leukaemias, which belong to the haematological group rather than
to a paediatric solid tumour panel. So the paediatric row here records
`germline` only, and the somatic events are marked `untested` in that group
rather than inheriting the adult or haematological answer.

## Events

### germline — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Protein-truncating ATM variants associated with breast cancer at P < 0.0001 in 60,466 cases and 53,461 controls; ATM risk higher for ER-positive disease. ([PMID:33471991](https://pubmed.ncbi.nlm.nih.gov/33471991/))
- Tier 1 germline ATM variants give a prostate cancer OR of 4.4 (95% CI 2.0–9.5) across 5,560 cases and 3,353 controls. ([PMID:33436325](https://pubmed.ncbi.nlm.nih.gov/33436325/))
- Children with ataxia-telangiectasia: 19 observed childhood cancers vs 0.32 expected, SIR 56; ~14% develop cancer by age 18. ([PMID:34597127](https://pubmed.ncbi.nlm.nih.gov/34597127/))
- ATM named among tumour suppressors carrying large germline deletions, with frequent LOH or biallelic two-hit events. ([PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/))
- Compound heterozygous truncating ATM variants in an 11-year-old with pre-T acute leukaemia. ([PMID:29492593](https://pubmed.ncbi.nlm.nih.gov/29492593/))

**Refuting**

- Nothing refutes the germline association. The family study of 1,423 relatives of AT patients did find that the number of cancers at all sites was *not* higher than expected overall, with the excess concentrated in breast cancer among obligate heterozygotes — so the risk is site-specific rather than global, and a carrier result should not be reported as a uniform pan-cancer risk. ([PMID:11410879](https://pubmed.ncbi.nlm.nih.gov/11410879/))

### truncating — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Mantle cell lymphoma: 7/7 cases with one deleted ATM allele carried a point mutation in the remaining allele causing aberrant splicing, truncation or protein alteration, somatic in the cases tested. ([PMID:10706620](https://pubmed.ncbi.nlm.nih.gov/10706620/))
- Biallelic ATM mutation in roughly 3% of lung cancers, impairing homologous recombination. ([PMID:38807759](https://pubmed.ncbi.nlm.nih.gov/38807759/))
- Protein-truncating variants are the variant class driving the breast cancer association. ([PMID:33471991](https://pubmed.ncbi.nlm.nih.gov/33471991/))

**Refuting**

- Not refuting, but qualifying, and it matters for reporting: in CLL, biallelic ATM alteration carries HR 6.4 for death while 11q deletion alone carries HR 2.8, so a single truncating hit without evidence of second-allele loss is a substantially weaker finding. ([PMID:27499002](https://pubmed.ncbi.nlm.nih.gov/27499002/))

### deletion — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- 11q23 deletion removing ATM is a recurrent CLL lesion; biallelic loss produces functional ATM loss and chemoresistance. ([PMID:23906020](https://pubmed.ncbi.nlm.nih.gov/23906020/))
- Deletion of 11q22-q23 is frequent in mantle cell lymphoma and the deleted segment contains ATM. ([PMID:10706620](https://pubmed.ncbi.nlm.nih.gov/10706620/))
- Large germline ATM deletions with frequent loss of heterozygosity across adult cancers. ([PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/))

**Refuting**

- None found. The qualification is again zygosity: isolated 11q deletion is prognostically much weaker than 11q deletion plus mutation of the retained allele. ([PMID:27499002](https://pubmed.ncbi.nlm.nih.gov/27499002/))

### missense — mixed (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Mantle cell lymphoma ATM point mutations include missense changes altering the protein, found on the retained allele in deleted cases. ([PMID:10706620](https://pubmed.ncbi.nlm.nih.gov/10706620/))
- Tier 2 "potentially deleterious" germline ATM variants, which include rare missense, gave a prostate cancer OR of 1.4 (95% CI 1.1–1.7) — real but an order of magnitude weaker than tier 1. ([PMID:33436325](https://pubmed.ncbi.nlm.nih.gov/33436325/))

**Refuting**

- The BCAC analysis separated protein-truncating variants from rare missense variants precisely because they do not behave alike; the headline five-gene result that includes ATM is the protein-truncating analysis. ([PMID:33471991](https://pubmed.ncbi.nlm.nih.gov/33471991/))
- ATM is a very large gene, which is exactly the property that makes an unfiltered missense count accumulate passengers and reach significance by artefact. ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/))

### disruption — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Structural loss of ATM via 11q22-q23 deletion is the commonest disrupting event and is recurrent in both MCL and CLL. ([PMID:10706620](https://pubmed.ncbi.nlm.nih.gov/10706620/), [PMID:23906020](https://pubmed.ncbi.nlm.nih.gov/23906020/))

**Refuting**

- None found. No ATM fusion or rearrangement with an oncogenic gain-of-function mechanism was located; disruption of ATM is a loss event, consistent with the TSG call.

### hotspot — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- None found.

**Refuting**

- None found as a positive argument, but the expectation is wrong in kind: the published ATM mutation pattern is dispersed inactivating change across a very large coding sequence, not recurrence at particular residues. ([PMID:10706620](https://pubmed.ncbi.nlm.nih.gov/10706620/)) No study reporting a recurrent ATM hotspot was located in any of the three groups.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. No study located reports recurrent ATM amplification as a driver event, and gain of a tumour suppressor is mechanistically at odds with the panels' own TSG call for the gene.

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Mantle cell lymphoma is characterized by inactivation of the ATM gene. *PNAS* | 2000 | [PMID:10706620](https://pubmed.ncbi.nlm.nih.gov/10706620/) · [doi](https://doi.org/10.1073/pnas.050400997) |
| 2 | Cancer risk in heterozygotes for ataxia-telangiectasia. *Int J Cancer* | 2001 | [PMID:11410879](https://pubmed.ncbi.nlm.nih.gov/11410879/) · [doi](https://doi.org/10.1002/ijc.1329) |
| 3 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 4 | The role of ATM mutations and 11q deletions in disease progression in chronic lymphocytic leukemia. *Leuk Lymphoma* | 2014 | [PMID:23906020](https://pubmed.ncbi.nlm.nih.gov/23906020/) · [doi](https://doi.org/10.3109/10428194.2013.829919) |
| 5 | A synthetic lethal screen reveals enhanced sensitivity to ATR inhibitor treatment in mantle cell lymphoma with ATM loss-of-function. *Mol Cancer Res* | 2015 | [PMID:25232030](https://pubmed.ncbi.nlm.nih.gov/25232030/) · [doi](https://doi.org/10.1158/1541-7786.MCR-14-0240) |
| 6 | Biallelic ATM alterations detected at diagnosis identify a subset of treatment-naïve chronic lymphocytic leukemia patients with reduced overall survival similar to patients with p53 deletion. *Leuk Lymphoma* | 2017 | [PMID:27499002](https://pubmed.ncbi.nlm.nih.gov/27499002/) · [doi](https://doi.org/10.1080/10428194.2016.1213829) |
| 7 | Novel biallelic ATM mutations coexist with a mosaic form of triple X syndrome in an 11-year-old girl at remission after T cell acute leukemia. *Immunogenetics* | 2018 | [PMID:29492593](https://pubmed.ncbi.nlm.nih.gov/29492593/) · [doi](https://doi.org/10.1007/s00251-018-1056-4) |
| 8 | Ataxia-telangiectasia gene (ATM) mutation heterozygosity in breast cancer: a narrative review. *Curr Oncol* | 2018 | [PMID:29719442](https://pubmed.ncbi.nlm.nih.gov/29719442/) · [doi](https://doi.org/10.3747/co.25.3707) |
| 9 | Pathogenic Germline Variants in 10,389 Adult Cancers. *Cell* | 2018 | [PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/) · [doi](https://doi.org/10.1016/j.cell.2018.03.039) |
| 10 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 11 | Olaparib in patients with metastatic castration-resistant prostate cancer with DNA repair gene aberrations (TOPARP-B): a multicentre, open-label, randomised, phase 2 trial. *Lancet Oncol* | 2020 | [PMID:31806540](https://pubmed.ncbi.nlm.nih.gov/31806540/) · [doi](https://doi.org/10.1016/S1470-2045(19)30684-9) |
| 12 | Breast Cancer Risk Genes - Association Analysis in More than 113,000 Women. *N Engl J Med* | 2021 | [PMID:33471991](https://pubmed.ncbi.nlm.nih.gov/33471991/) · [doi](https://doi.org/10.1056/NEJMoa1913948) |
| 13 | Rare Germline Variants in ATM Predispose to Prostate Cancer: A PRACTICAL Consortium Study. *Eur Urol Oncol* | 2021 | [PMID:33436325](https://pubmed.ncbi.nlm.nih.gov/33436325/) · [doi](https://doi.org/10.1016/j.euo.2020.12.001) |
| 14 | Cancer in Children With Fanconi Anemia and Ataxia-Telangiectasia-A Nationwide Register-Based Cohort Study in Germany. *J Clin Oncol* | 2022 | [PMID:34597127](https://pubmed.ncbi.nlm.nih.gov/34597127/) · [doi](https://doi.org/10.1200/JCO.21.01495) |
| 15 | PARP inhibitor synthetic lethality in ATM biallelic mutant cancer cell lines is associated with BRCA1/2 and RAD51 downregulation. *Front Oncol* | 2024 | [PMID:38807759](https://pubmed.ncbi.nlm.nih.gov/38807759/) · [doi](https://doi.org/10.3389/fonc.2024.1380633) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ATM",
  "hgnc_id": "HGNC:795",
  "aliases": [
    "AT1",
    "ATA",
    "ATC",
    "ATD",
    "ATDC",
    "ATE",
    "TEL1",
    "TELO1"
  ],
  "aliases_source": "NCBI Gene GeneID:472, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ATM is an established tumour suppressor and cancer predisposition gene: truncating germline variants raise breast and prostate cancer risk in consortium-scale studies, and somatic biallelic inactivation defines mantle cell lymphoma and the 11q-deleted CLL subgroup. Two caveats for reporting: monoallelic ATM loss is markedly weaker than biallelic, and the paediatric claim is germline predisposition, not a demonstrated somatic driver role.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "breast",
        "prostate",
        "non-small-cell lung"
      ],
      "note": "Consortium-scale case-control studies establish germline ATM truncating variants as breast and prostate cancer risk alleles, somatic biallelic loss occurs in about 3% of lung cancers, and the treatment role is of the selection kind, with ATM status used to pick PARP and ATR inhibitors rather than ATM being the drug target. The effect sizes are real but partial: niraparib regressed only a third of biallelic-ATM lung PDX models, and no prospective PARP inhibitor trial has been run in ATM carriers specifically."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "mantle cell lymphoma",
        "chronic lymphocytic leukaemia"
      ],
      "note": "The haematological TSG call is supported by primary data in this group rather than borrowed from solid tumours: every mantle cell lymphoma with a deleted ATM allele carried a somatic inactivating mutation on the retained allele, and in CLL biallelic ATM alteration carries a death hazard comparable to TP53 deletion while 11q deletion alone carries roughly half that."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "ataxia-telangiectasia",
        "non-Hodgkin lymphoma",
        "Hodgkin lymphoma",
        "acute leukaemia"
      ],
      "note": "The germline half of the paediatric call is firmly supported, with a 56-fold increased childhood cancer risk in a nationwide ataxia-telangiectasia cohort and about 14% of patients developing cancer by 18, overwhelmingly lymphomas and leukaemias. The somatic TSG call is not supported here: no paediatric cohort nominating ATM as a recurrent somatic driver was located, so that half is carried over from the adult setting rather than demonstrated."
    }
  ],
  "events": [
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:33471991",
        "PMID:33436325",
        "PMID:34597127",
        "PMID:29625052",
        "PMID:29492593"
      ],
      "refuting": [
        "PMID:11410879"
      ],
      "note": "Among the best-powered germline claims in this repository: ATM truncating variants reach P below 0.0001 for breast cancer in 113,000 women, give a prostate cancer odds ratio of 4.4, and confer a 56-fold childhood cancer risk when biallelic. The qualification is that the risk is site-specific rather than global, since the all-sites cancer count in AT relatives was not raised and the excess sat in breast cancer among obligate heterozygotes."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:10706620",
        "PMID:38807759",
        "PMID:33471991"
      ],
      "refuting": [
        "PMID:27499002"
      ],
      "note": "Truncating inactivation is ATM's characteristic cancer lesion, shown somatically on the retained allele in every deleted mantle cell lymphoma tested and germline in the breast cancer association. The caveat is zygosity rather than validity: a single truncating hit without second-allele loss carries roughly half the prognostic weight of biallelic alteration in CLL."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:23906020",
        "PMID:10706620",
        "PMID:29625052"
      ],
      "refuting": [
        "PMID:27499002"
      ],
      "note": "Deletion of the 11q22-q23 segment containing ATM is recurrent in CLL and mantle cell lymphoma, and large germline ATM deletions with loss of heterozygosity appear across adult cancers. Again the weight depends on whether the second allele is also hit."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:10706620",
        "PMID:33436325"
      ],
      "refuting": [
        "PMID:33471991",
        "PMID:23770567"
      ],
      "note": "Real but much weaker than truncating: missense changes do inactivate ATM on the retained allele in mantle cell lymphoma, and tier 2 variants give a prostate odds ratio of 1.4 against 4.4 for tier 1. The BCAC analysis deliberately separated truncating from rare missense variants, and ATM's very large coding sequence is the classic setting in which unfiltered missense counts accumulate passengers."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:10706620",
        "PMID:23906020"
      ],
      "refuting": [],
      "note": "Structural disruption of ATM through 11q22-q23 loss is recurrent in mantle cell lymphoma and CLL. No oncogenic ATM fusion was located, so disruption here is consistently a loss event, which is what the TSG class predicts."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study reporting a recurrent ATM hotspot was located in any of the three groups. The published mutation pattern is dispersed inactivating change across a very large coding sequence, which is the opposite of hotspot behaviour."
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
      "note": "No study located reports recurrent ATM amplification as a driver event. Gain of a tumour suppressor is also at odds with the panels' own TSG call for this gene."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "TSG",
      "detail": "Tumor_Suppressor; 3 of 40 entries reach the threshold, best 5 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 44 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
    },
    {
      "resource": "cacao",
      "status": "listed",
      "role": "",
      "detail": "cancerhotspots v2: codon R250 q=5.73e-07; codon R337 q=3.53e-41; codon R1466 q=0.0114; codon R2832 q=0.0661 (+4 more); ClinVar pathogenic: 1201 locus/loci (c.-30-1G>T, p.L3fs, p.N6, p.I10fs, ...); CIViC: 11 evidence locus/loci (p.K293, p.K468, p.F1025, p.D1682, ...)",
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
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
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
      "role": "TSG",
      "detail": "Gene Type: TSG",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:10706620",
      "type": "publication",
      "title": "Mantle cell lymphoma is characterized by inactivation of the ATM gene.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2000,
      "pmid": "10706620",
      "doi": "10.1073/pnas.050400997",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10706620/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11410879",
      "type": "publication",
      "title": "Cancer risk in heterozygotes for ataxia-telangiectasia.",
      "journal": "International journal of cancer",
      "year": 2001,
      "pmid": "11410879",
      "doi": "10.1002/ijc.1329",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11410879/",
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
      "id": "PMID:23906020",
      "type": "publication",
      "title": "The role of ATM mutations and 11q deletions in disease progression in chronic lymphocytic leukemia.",
      "journal": "Leukemia & lymphoma",
      "year": 2014,
      "pmid": "23906020",
      "doi": "10.3109/10428194.2013.829919",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23906020/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25232030",
      "type": "publication",
      "title": "A synthetic lethal screen reveals enhanced sensitivity to ATR inhibitor treatment in mantle cell lymphoma with ATM loss-of-function.",
      "journal": "Molecular cancer research : MCR",
      "year": 2015,
      "pmid": "25232030",
      "doi": "10.1158/1541-7786.MCR-14-0240",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25232030/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27499002",
      "type": "publication",
      "title": "Biallelic ATM alterations detected at diagnosis identify a subset of treatment-naïve chronic lymphocytic leukemia patients with reduced overall survival similar to patients with p53 deletion.",
      "journal": "Leukemia & lymphoma",
      "year": 2017,
      "pmid": "27499002",
      "doi": "10.1080/10428194.2016.1213829",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27499002/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29492593",
      "type": "publication",
      "title": "Novel biallelic ATM mutations coexist with a mosaic form of triple X syndrome in an 11-year-old girl at remission after T cell acute leukemia.",
      "journal": "Immunogenetics",
      "year": 2018,
      "pmid": "29492593",
      "doi": "10.1007/s00251-018-1056-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29492593/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29719442",
      "type": "publication",
      "title": "Ataxia-telangiectasia gene (ATM) mutation heterozygosity in breast cancer: a narrative review.",
      "journal": "Current oncology (Toronto, Ont.)",
      "year": 2018,
      "pmid": "29719442",
      "doi": "10.3747/co.25.3707",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29719442/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29625052",
      "type": "publication",
      "title": "Pathogenic Germline Variants in 10,389 Adult Cancers.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625052",
      "doi": "10.1016/j.cell.2018.03.039",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625052/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31806540",
      "type": "publication",
      "title": "Olaparib in patients with metastatic castration-resistant prostate cancer with DNA repair gene aberrations (TOPARP-B): a multicentre, open-label, randomised, phase 2 trial.",
      "journal": "The Lancet. Oncology",
      "year": 2020,
      "pmid": "31806540",
      "doi": "10.1016/S1470-2045(19)30684-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31806540/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33471991",
      "type": "publication",
      "title": "Breast Cancer Risk Genes - Association Analysis in More than 113,000 Women.",
      "journal": "The New England journal of medicine",
      "year": 2021,
      "pmid": "33471991",
      "doi": "10.1056/NEJMoa1913948",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33471991/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33436325",
      "type": "publication",
      "title": "Rare Germline Variants in ATM Predispose to Prostate Cancer: A PRACTICAL Consortium Study.",
      "journal": "European urology oncology",
      "year": 2021,
      "pmid": "33436325",
      "doi": "10.1016/j.euo.2020.12.001",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33436325/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34597127",
      "type": "publication",
      "title": "Cancer in Children With Fanconi Anemia and Ataxia-Telangiectasia-A Nationwide Register-Based Cohort Study in Germany.",
      "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
      "year": 2022,
      "pmid": "34597127",
      "doi": "10.1200/JCO.21.01495",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34597127/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38807759",
      "type": "publication",
      "title": "PARP inhibitor synthetic lethality in ATM biallelic mutant cancer cell lines is associated with BRCA1/2 and RAD51 downregulation.",
      "journal": "Frontiers in oncology",
      "year": 2024,
      "pmid": "38807759",
      "doi": "10.3389/fonc.2024.1380633",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38807759/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
