# CDKN2B — evidence as a cancer driver

CDKN2B (cyclin dependent kinase inhibitor 2B, p15INK4b, HGNC:1788) sits at 9p21.3, immediately adjacent to CDKN2A, and is lost with it in the single most common homozygous deletion in human cancer. It is a tumour suppressor: it inhibits CDK4/6, `P15(INK4b)`-null mice develop lymphoproliferative disease and tumours, and in a mouse pancreatic model its inactivation is *required* for KRAS-driven carcinogenesis even when CDKN2A and TP53 are already inactivated. Five of six panels call it TSG and the evidence agrees. The ITCC paediatric panel calls it **ONCO** and flags `reportAmplification`, which is backwards for a CDK inhibitor and is the one call here that should be queried. The genuinely open question, for every panel, is different and more interesting: whether CDKN2B is the *target* of the 9p21 deletion or a neighbour that comes along with CDKN2A. The haematological literature, reviewed here on 2026-12-07, answers half of it. CDKN2B has its own CDKN2A-independent inactivation route in myeloid disease — p15INK4b promoter hypermethylation, with single-gene mouse knockouts and a direct fusion-protein target behind it — so it is a tumour suppressor in its own right and not only CDKN2A's neighbour. But the 9p21 *deletion* in ALL really is selected on CDKN2A: CDKN2B co-inactivation adds no prognostic information within CDKN2A-inactivated cases. Read a deletion call as a locus event; a CDKN2B-only deletion is not independently supported.

**Verdict:** `established` · **Reviewed:** 2026-12-02; haematological section added 2026-12-07 · **Panels listing it:** 6

## Panel claims

`gene_context.py` finds CDKN2B in two cancer type groups and flags a class disagreement between the adult and paediatric panels.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0, TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, **amplification**, deletion |

The five adult panels are identical to each other. Hartwig_AS 5.34 does not list CDKN2B; the gene enters the Hartwig series at 2.0.0 and has been carried unchanged since. The ITCC panel differs in exactly two ways: the class, and the extra `reportAmplification` flag.

## Gene class by cancer type

### Adult solid tumours — TSG (high confidence)

p15INK4b is a CDK4/6 inhibitor, and the mouse genetics are clean: mice lacking `P15(INK4b)` show a proliferative advantage in MEFs, greater sensitivity to transformation by H-ras, and in vivo develop lymphoproliferative disorders and tumours; the authors conclude that P15INK4b and P18INK4c are tumour suppressor proteins acting in different lineages with limited compensation [PMID:10880462](https://pubmed.ncbi.nlm.nih.gov/10880462/). The strongest single piece of evidence that CDKN2B loss is causal rather than incidental comes from an adult-onset mouse pancreatic model, where inactivation of `Cdkn2b` was *necessary* for KRAS^G12D^ to induce pancreatic cancer even on a background where `Tp53` and `Cdkn2a` were already inactivated; KRAS^G12D^ induced CDKN2B via TGF-β signalling, and CDKN2B together with CDKN2A drove senescence and blocked transformation [PMID:28892048](https://pubmed.ncbi.nlm.nih.gov/28892048/). OncoKB annotates CDKN2B as `TSG` ([oncokb.org/gene/CDKN2B](https://www.oncokb.org/gene/CDKN2B), read 2026-12-02).

### Haematological — TSG (high confidence)

This is the one setting where CDKN2B separates cleanly from CDKN2A, and what separates them is promoter hypermethylation rather than deletion. Methylation typing of both genes across the major adult and paediatric haematological malignancies found hypermethylation of p15INK4b **without** any alteration of p16INK4A to be an almost universal finding in adult AML, frequent in adult and paediatric ALL, and absent at every stage of CML; the reciprocal pattern, p16 methylated without p15, marked non-Hodgkin lymphoma instead [PMID:9041182](https://pubmed.ncbi.nlm.nih.gov/9041182/). A later series put the same point numerically: 93% of adult AML carried p15 methylation and none carried p16 methylation [PMID:11413509](https://pubmed.ncbi.nlm.nih.gov/11413509/). In MDS the methylation is acquired as the disease progresses — present in 20 of 24 patients with >10% marrow blasts and in none of those below 10%, and detectable at leukaemic transformation in cases where it was absent at diagnosis [PMID:9531610](https://pubmed.ncbi.nlm.nih.gov/9531610/) — and a meta-analysis of 28 studies and 1,205 MDS patients found it both enriched in advanced disease and an independent predictor of worse overall survival (HR 1.78) [PMID:31023595](https://pubmed.ncbi.nlm.nih.gov/31023595/). The same stepwise pattern appears in myelofibrosis, where p15 was unmethylated in chronic phase and methylated in 40% of patients at leukaemic transformation [PMID:11849214](https://pubmed.ncbi.nlm.nih.gov/11849214/); p15 methylation is also enriched in multiple myeloma over normal marrow on meta-analysis [PMID:24908414](https://pubmed.ncbi.nlm.nih.gov/24908414/) and is an independent adverse prognostic factor in newly diagnosed acute promyelocytic leukaemia [PMID:16307009](https://pubmed.ncbi.nlm.nih.gov/16307009/).

The mouse genetics say the same thing with CDKN2A left intact. Myeloid-specific deletion of `p15Ink4b` alone (`p15Ink4b`^fl/fl^-LysMcre) produces non-reactive monocytosis resembling the myeloproliferative form of CMML and, with cooperating retroviral insertions near `c-myb` and `Sox4`, frank myeloid leukaemia — the authors state plainly that this is the experimental evidence the methylation literature had been missing [PMID:20457873](https://pubmed.ncbi.nlm.nih.gov/20457873/). Loss of `p15Ink4b` likewise accelerates AML, myeloproliferative disease and MDS in NUP98-HOXD13 transgenic mice [PMID:24449168](https://pubmed.ncbi.nlm.nih.gov/24449168/). CDKN2B is also the direct transcriptional target of a leukaemic fusion protein in its own right: in inv(16) AML, CBFβ-SMMHC displaces RUNX1 from a CBF site in the INK4b promoter and silences p15 *without* methylating it, a mechanism that does not involve CDKN2A at all [PMID:17283131](https://pubmed.ncbi.nlm.nih.gov/17283131/). Germline susceptibility points the same way: a 9p21.3 locus for paediatric B-cell precursor ALL acts through rs662463, a cis-eQTL whose risk allele lowers CDKN2B expression, and is statistically independent of rs3731217, the variant in the same region that works through CDKN2A exon 3 splicing [PMID:26868379](https://pubmed.ncbi.nlm.nih.gov/26868379/). That is a common low-penetrance allele (OR 1.72), not a reportable predisposition variant, which is why `germline` is not set as a class here.

Where the evidence stays shared with CDKN2A is the deletion, and that part should be read as CDKN2A's. 9p21 loss in ALL is measured and analysed as a CDKN2A/ARF/CDKN2B block: of 64 adult T-ALL patients, 35 (55%) had alterations, most of them homozygous deletions of CDKN2A/ARF, and the prognostic work is done on the locus rather than on CDKN2B [PMID:30041662](https://pubmed.ncbi.nlm.nih.gov/30041662/). The EORTC 58881/58951 series of 227 children with B-lineage ALL is the sharper test: bi-allelic CDKN2B co-inactivation was found in 16% and did not influence 6-year event-free survival **even when the analysis was restricted to CDKN2A-inactivated cases** [PMID:16818274](https://pubmed.ncbi.nlm.nih.gov/16818274/). No `treatment` class is set either. CDK4/6 inhibitors are trialled in mantle cell lymphoma and in relapsed ALL, but patients are selected by disease and by cyclin D1, not by CDKN2B status, and hypomethylating agents demethylate p15 as a pharmacodynamic effect rather than on the strength of a CDKN2B result: in 34 MDS/AML patients given 5-azacytidine, CDKN2B demethylation did not correlate with response — cell death did [PMID:17611569](https://pubmed.ncbi.nlm.nih.gov/17611569/) — and in 113 patients given azacitidine, CDKN2B promoter methylation was present in 44% but was not among the markers associated with response, DLC-1 methylation was [PMID:31989250](https://pubmed.ncbi.nlm.nih.gov/31989250/). The drugs act on the same pathway; CDKN2B status does not select who gets them.

### Paediatric — TSG (high confidence); the panel says ONCO

The class does not change in children, but the evidence is about leukaemia rather than solid tumours. In 284 children with ALL, biallelic 9p21 deletion was found in 58% of T-lineage and 17% of B-lineage cases, with CDKN2B co-deleted at highly variable extent [PMID:12661005](https://pubmed.ncbi.nlm.nih.gov/12661005/). A comparative study of 91 B-ALL patients found homozygous CDKN2A/CDKN2B deletion in 11.5% of children and 30% of adults, and p15 promoter methylation in 34.4% of children — but homozygous deletion predicted poor overall survival in adults only, not in children [PMID:19837270](https://pubmed.ncbi.nlm.nih.gov/19837270/). Nothing in that literature supports an oncogene reading.

## Events

### deletion — mixed (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- Inactivation of `Cdkn2b` was *necessary* for KRAS-driven pancreatic cancer in adult mouse ductal cells; the paper is framed explicitly against the passenger hypothesis ("instead of unmeaningful co-deletion due to juxtaposition to CDKN2A"). *Oncogene* 2018 — [PMID:28892048](https://pubmed.ncbi.nlm.nih.gov/28892048/)
- `P15(INK4b)`-null mice develop lymphoproliferative disorders and tumours; loss confers proliferative advantage and sensitises to H-ras transformation. *EMBO J* 2000 — [PMID:10880462](https://pubmed.ncbi.nlm.nih.gov/10880462/)
- Biallelic 9p21 deletion in 58% of T-lineage and 17% of B-lineage childhood ALL; mono-allelic deletion in ~15%. *Genes Chromosomes Cancer* 2003 — [PMID:12661005](https://pubmed.ncbi.nlm.nih.gov/12661005/)

**Refuting**

- The same paediatric ALL series states plainly that "the target of these deletions is CDKN2A" and that CDKN2B co-deletion was *highly variable* in both T- and B-lineage ALL, making 9p21-deleted ALL a heterogeneous group. *Genes Chromosomes Cancer* 2003 — [PMID:12661005](https://pubmed.ncbi.nlm.nih.gov/12661005/)
- The prognostic value of CDKN2A/CDKN2B hemizygous deletion in meningioma is argued to remain uncertain. *Neuro Oncol* 2026 — [PMID:42500995](https://pubmed.ncbi.nlm.nih.gov/42500995/)

PMID:12661005 is cited on both sides deliberately, in the way TP53 amplification is handled in `evidence/TP53.md`. The deletion event itself is beyond dispute — it is the commonest homozygous deletion in cancer and it is recurrent in both adult and paediatric disease. What is disputed is whether CDKN2B is the gene the deletion is selected for, or a neighbour inside the deleted interval. The functional work says CDKN2B loss is itself required in at least one tissue; the cohort work says the deletion boundary is driven by CDKN2A and CDKN2B inclusion varies. For a reporting panel the practical consequence is narrow but real: a deletion call that covers CDKN2A *and* CDKN2B is well supported, while a CDKN2B-only deletion with CDKN2A intact is rare and has much thinner backing. Direction is `mixed` for that reason, not because the event is doubtful.

### hotspot — refuting (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- In 70 primary astrocytic tumours, every tumour retaining one or both CDKN2B alleles (49 tumours) was sequenced across the entire coding region and both splice sites: **none** showed a CDKN2B mutation. Point mutation of CDKN2A was also uncommon. *Br J Cancer* 1997 — [PMID:9000591](https://pubmed.ncbi.nlm.nih.gov/9000591/)

CDKN2B is inactivated by deletion and by promoter methylation, not by point mutation. A systematic sequencing study found zero coding mutations where there were alleles left to mutate.

### missense — refuting (moderate)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- Zero CDKN2B coding mutations across the full coding region in 49 informative astrocytic tumours. *Br J Cancer* 1997 — [PMID:9000591](https://pubmed.ncbi.nlm.nih.gov/9000591/)

A PubMed title search for CDKN2B with `mutation` returns three papers, only one of which is a mutation survey, and it is negative.

### truncating — refuting (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- The same sequencing covered splice acceptor and donor sites as well as the coding region and found nothing. *Br J Cancer* 1997 — [PMID:9000591](https://pubmed.ncbi.nlm.nih.gov/9000591/)

Confidence is `low` because a single tumour type (astrocytic) is thin ground on which to declare a variant class irrelevant everywhere — but it is the only systematic test found, and it is negative.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No study of structural-variant breakpoints inside the CDKN2B gene body, as distinct from the surrounding 9p21 deletion, was found. In practice most CDKN2B structural events will be the deletion already covered above.

### amplification — refuting (moderate)

Flags: `reportAmplification` · Groups: paediatric

**Supporting**

- None found.

**Refuting**

- CDKN2B is a CDK4/6 inhibitor whose loss drives senescence escape and whose inactivation is required for KRAS-driven pancreatic carcinogenesis — increased dosage opposes transformation. *Oncogene* 2018 — [PMID:28892048](https://pubmed.ncbi.nlm.nih.gov/28892048/)
- `P15(INK4b)` loss, not gain, confers proliferative advantage and tumour formation in mice. *EMBO J* 2000 — [PMID:10880462](https://pubmed.ncbi.nlm.nih.gov/10880462/)

Flagged only by the ITCC paediatric panel, and only as a consequence of its ONCO call. No publication reporting recurrent CDKN2B amplification as a driver event was found, in any setting, and the gene's established function makes the claim biologically backwards. This flag should be removed or the ONCO call corrected.

## Evidence against

Searched deliberately: CDKN2B with `mutation`, `deletion`, `prognostic` and `passenger`-adjacent framings in the title, and specifically for work testing whether CDKN2B is a co-deleted bystander. That search is what produced the `mixed` call on deletion; both [PMID:28892048](https://pubmed.ncbi.nlm.nih.gov/28892048/) and [PMID:12661005](https://pubmed.ncbi.nlm.nih.gov/12661005/) engage the question explicitly and reach opposite conclusions, and a 2026 editorial argues that even the prognostic value of hemizygous CDKN2A/CDKN2B loss in meningioma is unsettled [PMID:42500995](https://pubmed.ncbi.nlm.nih.gov/42500995/).

The point-mutation flags were tested against the only systematic CDKN2B sequencing survey found and failed it [PMID:9000591](https://pubmed.ncbi.nlm.nih.gov/9000591/).

The standard significance-artefact argument — that long, late-replicating, highly expressed genes reach significance spuriously [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) — does not apply: CDKN2B is a short gene and its support is a copy-number event with functional validation, not a mutation-recurrence p-value. The relevant copy-number analogue does apply, however: of 158 recurrent focal copy-number regions across 3,131 cancers, 122 could not be explained by a known target gene inside them [PMID:20164920](https://pubmed.ncbi.nlm.nih.gov/20164920/), which is exactly the kind of reasoning that leaves CDKN2B's independent target status open.

No publication arguing that CDKN2B is not a tumour suppressor was found.

## Sources

Resolved through PubMed on 2026-12-02, and the haematological sources (rows 9-23) on 2026-12-07; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | CDKN2B deletion is essential for pancreatic cancer development instead of unmeaningful co-deletion due to juxtaposition to CDKN2A *Oncogene* | 2018 | [PMID:28892048](https://pubmed.ncbi.nlm.nih.gov/28892048/) · [doi](https://doi.org/10.1038/onc.2017.316) |
| 2 | Limited overlapping roles of P15(INK4b) and P18(INK4c) cell cycle inhibitors in proliferation and tumorigenesis *EMBO J* | 2000 | [PMID:10880462](https://pubmed.ncbi.nlm.nih.gov/10880462/) · [doi](https://doi.org/10.1093/emboj/19.13.3496) |
| 3 | CDKN2A, CDKN2B, and MTAP gene dosage permits precise characterization of mono- and bi-allelic 9p21 deletions in childhood acute lymphoblastic leukemia *Genes Chromosomes Cancer* | 2003 | [PMID:12661005](https://pubmed.ncbi.nlm.nih.gov/12661005/) · [doi](https://doi.org/10.1002/gcc.10188) |
| 4 | Homozygous deletion of CDKN2A (p16, p14) and CDKN2B (p15) genes is a poor prognostic factor in adult but not in childhood B-lineage acute lymphoblastic leukemia *Cancer Genet Cytogenet* | 2009 | [PMID:19837270](https://pubmed.ncbi.nlm.nih.gov/19837270/) · [doi](https://doi.org/10.1016/j.cancergencyto.2009.06.013) |
| 5 | Infrequent methylation of CDKN2A(MTS1/p16) and rare mutation of both CDKN2A and CDKN2B(MTS2/p15) in primary astrocytic tumours *Br J Cancer* | 1997 | [PMID:9000591](https://pubmed.ncbi.nlm.nih.gov/9000591/) · [doi](https://doi.org/10.1038/bjc.1997.2) |
| 6 | The prognostic value of CDKN2A/CDKN2B hemizygous deletion in meningioma remains uncertain *Neuro Oncol* | 2026 | [PMID:42500995](https://pubmed.ncbi.nlm.nih.gov/42500995/) · [doi](https://doi.org/10.1093/neuonc/noag158) |
| 7 | The landscape of somatic copy-number alteration across human cancers *Nature* | 2010 | [PMID:20164920](https://pubmed.ncbi.nlm.nih.gov/20164920/) · [doi](https://doi.org/10.1038/nature08822) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | Distinct patterns of inactivation of p15INK4B and p16INK4A characterize the major types of hematological malignancies *Cancer Res* | 1997 | [PMID:9041182](https://pubmed.ncbi.nlm.nih.gov/9041182/) |
| 10 | Methylation of the p15(INK4b) gene in myelodysplastic syndromes is frequent and acquired during disease progression *Blood* | 1998 | [PMID:9531610](https://pubmed.ncbi.nlm.nih.gov/9531610/) |
| 11 | Methylation of p15 and p16 genes in adult acute leukemia: lack of prognostic significance *Cancer* | 2001 | [PMID:11413509](https://pubmed.ncbi.nlm.nih.gov/11413509/) |
| 12 | Hypermethylation of the P15INK4b and P16INK4a in agnogenic myeloid metaplasia (AMM) and AMM in leukaemic transformation *Br J Haematol* | 2002 | [PMID:11849214](https://pubmed.ncbi.nlm.nih.gov/11849214/) · [doi](https://doi.org/10.1046/j.0007-1048.2001.03319.x) |
| 13 | CDKN2B methylation is an independent poor prognostic factor in newly diagnosed acute promyelocytic leukemia *Leukemia* | 2006 | [PMID:16307009](https://pubmed.ncbi.nlm.nih.gov/16307009/) · [doi](https://doi.org/10.1038/sj.leu.2404052) |
| 14 | The prognostic significance of CDKN2A, CDKN2B and MTAP inactivation in B-lineage acute lymphoblastic leukemia of childhood. Results of the EORTC studies 58881 and 58951 *Haematologica* | 2006 | [PMID:16818274](https://pubmed.ncbi.nlm.nih.gov/16818274/) |
| 15 | Methylation-independent silencing of the tumor suppressor INK4b (p15) by CBFbeta-SMMHC in acute myelogenous leukemia with inv(16) *Cancer Res* | 2007 | [PMID:17283131](https://pubmed.ncbi.nlm.nih.gov/17283131/) · [doi](https://doi.org/10.1158/0008-5472.CAN-06-2964) |
| 16 | CDKN2B methylation status and isolated chromosome 7 abnormalities predict responses to treatment with 5-azacytidine *Leukemia* | 2007 | [PMID:17611569](https://pubmed.ncbi.nlm.nih.gov/17611569/) · [doi](https://doi.org/10.1038/sj.leu.2404796) |
| 17 | Myeloid-specific inactivation of p15Ink4b results in monocytosis and predisposition to myeloid leukemia *Blood* | 2010 | [PMID:20457873](https://pubmed.ncbi.nlm.nih.gov/20457873/) · [doi](https://doi.org/10.1182/blood-2009-08-238360) |
| 18 | Brief report: Loss of p15Ink4b accelerates development of myeloid neoplasms in Nup98-HoxD13 transgenic mice *Stem Cells* | 2014 | [PMID:24449168](https://pubmed.ncbi.nlm.nih.gov/24449168/) · [doi](https://doi.org/10.1002/stem.1635) |
| 19 | Aberrant promoter methylation of p15 (INK⁴b) and p16 (INK⁴a) genes may contribute to the pathogenesis of multiple myeloma: a meta-analysis *Tumour Biol* | 2014 | [PMID:24908414](https://pubmed.ncbi.nlm.nih.gov/24908414/) · [doi](https://doi.org/10.1007/s13277-014-2054-2) |
| 20 | A variant at 9p21.3 functionally implicates CDKN2B in paediatric B-cell precursor acute lymphoblastic leukaemia aetiology *Nat Commun* | 2016 | [PMID:26868379](https://pubmed.ncbi.nlm.nih.gov/26868379/) · [doi](https://doi.org/10.1038/ncomms10635) |
| 21 | Frequency and clinical impact of CDKN2A/ARF/CDKN2B gene deletions as assessed by in-depth genetic analyses in adult T cell acute lymphoblastic leukemia *J Hematol Oncol* | 2018 | [PMID:30041662](https://pubmed.ncbi.nlm.nih.gov/30041662/) · [doi](https://doi.org/10.1186/s13045-018-0639-8) |
| 22 | Role of p15(INK4B) Methylation in Patients With Myelodysplastic Syndromes: A Systematic Meta-Analysis *Clin Lymphoma Myeloma Leuk* | 2019 | [PMID:31023595](https://pubmed.ncbi.nlm.nih.gov/31023595/) · [doi](https://doi.org/10.1016/j.clml.2019.03.013) |
| 23 | Impact of clinical features, cytogenetics, genetic mutations, and methylation dynamics of CDKN2B and DLC-1 promoters on treatment response to azacitidine *Ann Hematol* | 2020 | [PMID:31989250](https://pubmed.ncbi.nlm.nih.gov/31989250/) · [doi](https://doi.org/10.1007/s00277-020-03932-8) |
| 24 | OncoKB curated cancer gene list — CDKN2B (`geneType: TSG`) | — | [oncokb.org/gene/CDKN2B](https://www.oncokb.org/gene/CDKN2B) |
| 25 | HGNC — CDKN2B, HGNC:1788, 9p21.3; aliases P15, MTS2, INK4B, p15INK4b | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:1788) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CDKN2B",
  "hgnc_id": "HGNC:1788",
  "aliases": [
    "P15",
    "MTS2",
    "INK4B",
    "TP15",
    "CDK4I",
    "p15INK4b"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "established",
  "summary": "CDKN2B is a tumour suppressor in its own right, not only CDKN2A's co-deleted neighbour: p15INK4b promoter hypermethylation occurs without any CDKN2A alteration in almost all adult AML and accumulates as MDS transforms, and myeloid-specific p15Ink4b knockout mice with intact Cdkn2a develop CMML-like disease and leukaemia. The 9p21 deletion itself is still selected on CDKN2A, so a deletion call should be read as a locus event; the ITCC paediatric panel's ONCO call and reportAmplification flag remain biologically backwards for a CDK4/6 inhibitor.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "glioma",
        "pancreatic",
        "melanoma",
        "mesothelioma",
        "bladder"
      ],
      "note": "p15INK4b inhibits CDK4/6; knockout mice develop lymphoproliferative disease and tumours, and Cdkn2b inactivation is necessary for KRAS-driven pancreatic cancer even on a Cdkn2a/Tp53-null background."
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
        "AML",
        "MDS",
        "CMML",
        "acute promyelocytic leukaemia",
        "B-lineage ALL",
        "T-ALL",
        "multiple myeloma"
      ],
      "note": "This is where CDKN2B earns a call of its own: p15INK4b promoter hypermethylation occurs without any CDKN2A alteration in almost all adult AML and accumulates as MDS progresses to AML, myeloid-specific p15Ink4b knockout with Cdkn2a intact causes CMML-like monocytosis and leukaemia, and CBFbeta-SMMHC silences INK4b directly in inv(16) AML. The 9p21 deletion in ALL is the part that is not CDKN2B-specific - it is measured as a CDKN2A/ARF/CDKN2B block and CDKN2B co-inactivation adds no prognostic information within CDKN2A-inactivated cases. No treatment class: CDK4/6 inhibitors and hypomethylating agents act on the same pathway, but CDKN2B status neither selects who is treated nor predicts response."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "T-lineage ALL",
        "B-lineage ALL"
      ],
      "note": "Biallelic 9p21 deletion occurs in 58% of T-lineage and 17% of B-lineage childhood ALL; nothing in the paediatric literature supports the panel's oncogene reading."
    }
  ],
  "events": [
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
        "PMID:28892048",
        "PMID:10880462",
        "PMID:12661005"
      ],
      "refuting": [
        "PMID:12661005",
        "PMID:42500995"
      ],
      "note": "The event is beyond dispute; what is disputed is whether CDKN2B is the deletion's target or CDKN2A's neighbour. One paper argues CDKN2B loss is itself required for transformation, another states the target is CDKN2A with variable CDKN2B inclusion. A deletion covering both genes is well supported; a CDKN2B-only deletion is thinly supported."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:9000591"
      ],
      "note": "Full coding-region and splice-site sequencing of 49 informative astrocytic tumours found no CDKN2B mutation at all. The gene is inactivated by deletion and methylation, not point mutation."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:9000591"
      ],
      "note": "No CDKN2B missense driver has been reported; the only systematic survey found zero coding mutations."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:9000591"
      ],
      "note": "Splice acceptor and donor sites were sequenced in the same survey with no findings. Confidence is low because one tumour type is thin ground for a universal negative."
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
      "note": "No study of structural-variant breakpoints inside the CDKN2B gene body, as distinct from the surrounding 9p21 deletion, was found."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:28892048",
        "PMID:10880462"
      ],
      "note": "Set only by the ITCC paediatric panel, as a consequence of its ONCO call. No publication reports recurrent CDKN2B amplification as a driver, and increased dosage of a CDK4/6 inhibitor opposes transformation."
    }
  ],
  "panel_claims": {
    "gene": "CDKN2B",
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
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "TRUE"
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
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
      "id": "PMID:28892048",
      "type": "publication",
      "title": "CDKN2B deletion is essential for pancreatic cancer development instead of unmeaningful co-deletion due to juxtaposition to CDKN2A.",
      "journal": "Oncogene",
      "year": 2018,
      "pmid": "28892048",
      "doi": "10.1038/onc.2017.316",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28892048/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:10880462",
      "type": "publication",
      "title": "Limited overlapping roles of P15(INK4b) and P18(INK4c) cell cycle inhibitors in proliferation and tumorigenesis.",
      "journal": "The EMBO journal",
      "year": 2000,
      "pmid": "10880462",
      "doi": "10.1093/emboj/19.13.3496",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10880462/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:12661005",
      "type": "publication",
      "title": "CDKN2A, CDKN2B, and MTAP gene dosage permits precise characterization of mono- and bi-allelic 9p21 deletions in childhood acute lymphoblastic leukemia.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2003,
      "pmid": "12661005",
      "doi": "10.1002/gcc.10188",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12661005/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:19837270",
      "type": "publication",
      "title": "Homozygous deletion of CDKN2A (p16, p14) and CDKN2B (p15) genes is a poor prognostic factor in adult but not in childhood B-lineage acute lymphoblastic leukemia: a comparative deletion and hypermethylation study.",
      "journal": "Cancer genetics and cytogenetics",
      "year": 2009,
      "pmid": "19837270",
      "doi": "10.1016/j.cancergencyto.2009.06.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19837270/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:9000591",
      "type": "publication",
      "title": "Infrequent methylation of CDKN2A(MTS1/p16) and rare mutation of both CDKN2A and CDKN2B(MTS2/p15) in primary astrocytic tumours.",
      "journal": "British journal of cancer",
      "year": 1997,
      "pmid": "9000591",
      "doi": "10.1038/bjc.1997.2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9000591/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:42500995",
      "type": "publication",
      "title": "The prognostic value of CDKN2A/CDKN2B hemizygous deletion in meningioma remains uncertain.",
      "journal": "Neuro-oncology",
      "year": 2026,
      "pmid": "42500995",
      "doi": "10.1093/neuonc/noag158",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42500995/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20164920",
      "type": "publication",
      "title": "The landscape of somatic copy-number alteration across human cancers.",
      "journal": "Nature",
      "year": 2010,
      "pmid": "20164920",
      "doi": "10.1038/nature08822",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20164920/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:9041182",
      "type": "publication",
      "title": "Distinct patterns of inactivation of p15INK4B and p16INK4A characterize the major types of hematological malignancies.",
      "journal": "Cancer research",
      "year": 1997,
      "pmid": "9041182",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9041182/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:9531610",
      "type": "publication",
      "title": "Methylation of the p15(INK4b) gene in myelodysplastic syndromes is frequent and acquired during disease progression.",
      "journal": "Blood",
      "year": 1998,
      "pmid": "9531610",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9531610/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:11413509",
      "type": "publication",
      "title": "Methylation of p15 and p16 genes in adult acute leukemia: lack of prognostic significance.",
      "journal": "Cancer",
      "year": 2001,
      "pmid": "11413509",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11413509/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:11849214",
      "type": "publication",
      "title": "Hypermethylation of the P15INK4b and P16INK4a in agnogenic myeloid metaplasia (AMM) and AMM in leukaemic transformation.",
      "journal": "British journal of haematology",
      "year": 2002,
      "pmid": "11849214",
      "doi": "10.1046/j.0007-1048.2001.03319.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11849214/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:16307009",
      "type": "publication",
      "title": "CDKN2B methylation is an independent poor prognostic factor in newly diagnosed acute promyelocytic leukemia.",
      "journal": "Leukemia",
      "year": 2006,
      "pmid": "16307009",
      "doi": "10.1038/sj.leu.2404052",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16307009/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:16818274",
      "type": "publication",
      "title": "The prognostic significance of CDKN2A, CDKN2B and MTAP inactivation in B-lineage acute lymphoblastic leukemia of childhood. Results of the EORTC studies 58881 and 58951.",
      "journal": "Haematologica",
      "year": 2006,
      "pmid": "16818274",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16818274/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:17283131",
      "type": "publication",
      "title": "Methylation-independent silencing of the tumor suppressor INK4b (p15) by CBFbeta-SMMHC in acute myelogenous leukemia with inv(16).",
      "journal": "Cancer research",
      "year": 2007,
      "pmid": "17283131",
      "doi": "10.1158/0008-5472.CAN-06-2964",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17283131/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:17611569",
      "type": "publication",
      "title": "CDKN2B methylation status and isolated chromosome 7 abnormalities predict responses to treatment with 5-azacytidine.",
      "journal": "Leukemia",
      "year": 2007,
      "pmid": "17611569",
      "doi": "10.1038/sj.leu.2404796",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17611569/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:20457873",
      "type": "publication",
      "title": "Myeloid-specific inactivation of p15Ink4b results in monocytosis and predisposition to myeloid leukemia.",
      "journal": "Blood",
      "year": 2010,
      "pmid": "20457873",
      "doi": "10.1182/blood-2009-08-238360",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20457873/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:24449168",
      "type": "publication",
      "title": "Brief report: Loss of p15Ink4b accelerates development of myeloid neoplasms in Nup98-HoxD13 transgenic mice.",
      "journal": "Stem cells (Dayton, Ohio)",
      "year": 2014,
      "pmid": "24449168",
      "doi": "10.1002/stem.1635",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24449168/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:24908414",
      "type": "publication",
      "title": "Aberrant promoter methylation of p15 (INK⁴b) and p16 (INK⁴a) genes may contribute to the pathogenesis of multiple myeloma: a meta-analysis.",
      "journal": "Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine",
      "year": 2014,
      "pmid": "24908414",
      "doi": "10.1007/s13277-014-2054-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24908414/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:26868379",
      "type": "publication",
      "title": "A variant at 9p21.3 functionally implicates CDKN2B in paediatric B-cell precursor acute lymphoblastic leukaemia aetiology.",
      "journal": "Nature communications",
      "year": 2016,
      "pmid": "26868379",
      "doi": "10.1038/ncomms10635",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26868379/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:30041662",
      "type": "publication",
      "title": "Frequency and clinical impact of CDKN2A/ARF/CDKN2B gene deletions as assessed by in-depth genetic analyses in adult T cell acute lymphoblastic leukemia.",
      "journal": "Journal of hematology & oncology",
      "year": 2018,
      "pmid": "30041662",
      "doi": "10.1186/s13045-018-0639-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30041662/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:31023595",
      "type": "publication",
      "title": "Role of p15(INK4B) Methylation in Patients With Myelodysplastic Syndromes: A Systematic Meta-Analysis.",
      "journal": "Clinical lymphoma, myeloma & leukemia",
      "year": 2019,
      "pmid": "31023595",
      "doi": "10.1016/j.clml.2019.03.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31023595/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:31989250",
      "type": "publication",
      "title": "Impact of clinical features, cytogenetics, genetic mutations, and methylation dynamics of CDKN2B and DLC-1 promoters on treatment response to azacitidine.",
      "journal": "Annals of hematology",
      "year": 2020,
      "pmid": "31989250",
      "doi": "10.1007/s00277-020-03932-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31989250/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "DB:oncokb/CDKN2B",
      "type": "database",
      "title": "OncoKB curated cancer gene list — CDKN2B, geneType TSG, setting Somatic",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/CDKN2B",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:hgnc/CDKN2B",
      "type": "database",
      "title": "HGNC — CDKN2B, cyclin dependent kinase inhibitor 2B, HGNC:1788, 9p21.3",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:1788",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
