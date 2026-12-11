# CDKN1B — evidence as a cancer driver

CDKN1B (cyclin dependent kinase inhibitor 1B, p27^Kip1, 12p13.1, HGNC:1785) is the second CIP/KIP CDK inhibitor and, unlike its paralogues CDKN1A and CDKN1C in this batch, it is a gene where **all three cancer type groups have real, independent evidence**. It is the MEN4 gene: germline loss-of-function variants cause a multiple endocrine neoplasia syndrome that phenocopies MEN1 ([PMID:17519308](https://pubmed.ncbi.nlm.nih.gov/17519308/), [PMID:36256846](https://pubmed.ncbi.nlm.nih.gov/36256846/)). It is the second most commonly mutated gene in hairy cell leukaemia after BRAF, with deleterious mutations in 16% of patients and clonal in 11 of 13 ([PMID:26065650](https://pubmed.ncbi.nlm.nih.gov/26065650/)). And CDKN1B deletion is one of the most frequent copy number alterations in paediatric T-ALL, at about 12% ([PMID:28482719](https://pubmed.ncbi.nlm.nih.gov/28482719/)).

The TSG call is right everywhere. The things worth noting are narrower: `amplification` is reported for a CDK inhibitor, which no published series supports; and the paediatric germline call, which adult settings do **not** make, is actually better supported in children than in adults, because germline CDKN1B loss-of-function causes paediatric Cushing's disease with or without a full MEN4 phenotype ([PMID:32232325](https://pubmed.ncbi.nlm.nih.gov/32232325/)).

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 7 of 52 entries reach the threshold, best 7 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 21 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon G72 q=0.0332; ClinVar pathogenic: 17 locus/loci (., p.D17fs, p.S27fs, p.Q20, ...) |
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

### Adult solid tumours — TSG + germline, high confidence

**Germline is the strongest part of this gene's case, and it is an endocrine story.** A germline CDKN1B/p27^Kip1 mutation was identified in multiple endocrine neoplasia and defined what is now MEN4 ([PMID:17519308](https://pubmed.ncbi.nlm.nih.gov/17519308/)); the syndrome has since been characterised across kindreds, with variant type and site associated with phenotype ([PMID:36256846](https://pubmed.ncbi.nlm.nih.gov/36256846/)) and reviewed as the latest of the MEN syndromes ([PMID:28824003](https://pubmed.ncbi.nlm.nih.gov/28824003/)). Functional characterisation has been done for individual kindred variants ([PMID:20824794](https://pubmed.ncbi.nlm.nih.gov/20824794/), [PMID:25416039](https://pubmed.ncbi.nlm.nih.gov/25416039/)), and one pathogenic variant sits in the **upstream open reading frame** rather than the coding sequence ([PMID:23555276](https://pubmed.ncbi.nlm.nih.gov/23555276/)) — an operational point for any panel whose germline target region is coding-only. CDKN1B germline variants are also recovered during screening for familial primary hyperparathyroidism, alongside CDKN2C ([PMID:36334246](https://pubmed.ncbi.nlm.nih.gov/36334246/)). The frequency caveat is published too: germline CDKN1B mutations are a **rare** cause of MEN1-like disease ([PMID:18673462](https://pubmed.ncbi.nlm.nih.gov/18673462/)).

**Somatic.** Sporadic parathyroid adenomas carry both somatic CDKN1B mutations and germline sequence abnormalities ([PMID:21289244](https://pubmed.ncbi.nlm.nih.gov/21289244/)). In luminal breast cancer, CDKN1B mutation and copy number variation are associated with tumour aggressiveness ([PMID:33140857](https://pubmed.ncbi.nlm.nih.gov/33140857/)), and the mutation landscape across luminal breast cancer and other hormone-driven tumours has been catalogued ([PMID:30065701](https://pubmed.ncbi.nlm.nih.gov/30065701/)). The mechanism of at least one cancer-associated CDKN1B mutation has been worked out at residue level: it induces p27 phosphorylation on a novel residue, a new route to tumour suppressor loss of function ([PMID:33316141](https://pubmed.ncbi.nlm.nih.gov/33316141/)). In prostate tumours, 12p12-13 deletion affects CDKN1B and ETV6 together ([PMID:11319809](https://pubmed.ncbi.nlm.nih.gov/11319809/)) — a neighbour problem analogous to the 9p21 question worked through in `evidence/CDKN2B.md`, and one reason a CDKN1B deletion call at 12p13 should be read as a locus event rather than assumed to be CDKN1B-specific.

### Haematological — TSG, high confidence

The haematological TSG call is well supported, and by a cleaner cohort than most statistical driver calls. Whole-exome sequencing of purine-analogue-refractory hairy cell leukaemia found recurrent inactivating CDKN1B mutations alongside the disease-defining BRAF V600E; targeted deep sequencing in 81 HCL patients found deleterious CDKN1B mutations in 16% (13/81), clonal in 11 of 13, implying an early role in pathogenesis. The authors state that HCL has the **highest frequency of CDKN1B mutations among cancers** and that CDKN1B is the second most commonly mutated gene in HCL; the mutations did not affect clinical outcome in that cohort ([PMID:26065650](https://pubmed.ncbi.nlm.nih.gov/26065650/)).

Copy-number and haploinsufficiency evidence is independent of that. CDKN1B haploinsufficiency contributes to leukaemogenesis in T-cell prolymphocytic leukaemia ([PMID:18073348](https://pubmed.ncbi.nlm.nih.gov/18073348/)); ETV6 and CDKN1B are haploinsufficient together in AML with complex karyotype ([PMID:25213837](https://pubmed.ncbi.nlm.nih.gov/25213837/)); and ETV6 rearrangement suppresses CDKN1B transcription by disrupting an intragenic super-enhancer in ALL ([PMID:42525958](https://pubmed.ncbi.nlm.nih.gov/42525958/)) — a mechanism in which the CDKN1B gene body is structurally intact but the regulatory element inside it is not.

### Paediatric — TSG + germline, high confidence

Both paediatric events are supported by paediatric-specific data, which is unusual in this corpus.

**Somatic.** CDKN1B deletions occur in about 12% of paediatric T-ALL and are among the most frequent copy number alterations in that disease; loss of CDKN1B increases the prevalence of cell cycle regulator defects in immature T-ALL beyond what CDKN2A/B deletions account for, and co-occurs with MEF2C dysregulation ([PMID:28482719](https://pubmed.ncbi.nlm.nih.gov/28482719/)). That last clause matters for a panel in this batch: CDKN1B loss is **not** redundant with the CDKN2A/CDKN2B locus event reviewed in `evidence/CDKN2B.md` — it adds cases. Biallelic ETV6 and CDKN1B alteration has been documented in t(12;21) childhood ALL ([PMID:8653712](https://pubmed.ncbi.nlm.nih.gov/8653712/)) and cryptic co-deletion in another childhood ALL case ([PMID:19963112](https://pubmed.ncbi.nlm.nih.gov/19963112/)); the ETV6 adjacency caveat applies here as in prostate.

**Germline.** Germline CDKN1B loss-of-function variants cause **paediatric Cushing's disease**, with or without a full MEN4 phenotype ([PMID:32232325](https://pubmed.ncbi.nlm.nih.gov/32232325/)). This is a germline finding made in children specifically, not an adult result carried across, and it is the reason germline reporting is better justified here than adult silence would suggest.

## Events

### truncating — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Deleterious, largely inactivating CDKN1B mutations in 16% of hairy cell leukaemia, clonal in 11/13, making CDKN1B the second most mutated gene in HCL. *Blood* 2015 — [PMID:26065650](https://pubmed.ncbi.nlm.nih.gov/26065650/)
- Germline loss-of-function CDKN1B variants cause MEN4 and, in children, Cushing's disease. *J Clin Endocrinol Metab* 2007 — [PMID:17519308](https://pubmed.ncbi.nlm.nih.gov/17519308/); 2020 — [PMID:32232325](https://pubmed.ncbi.nlm.nih.gov/32232325/)
- Heterozygous frameshift mutation in exon 1 in MEN4. *Eur J Endocrinol* 2014 — [PMID:24819502](https://pubmed.ncbi.nlm.nih.gov/24819502/)

**Refuting**

- None found.

The best-evidenced event on the gene across all three groups.

### deletion — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- CDKN1B deletions in ~12% of paediatric T-ALL, adding cell-cycle-defective cases beyond those explained by CDKN2A/B. *Leuk Lymphoma* 2017 — [PMID:28482719](https://pubmed.ncbi.nlm.nih.gov/28482719/)
- CDKN1B haploinsufficiency contributes to leukaemogenesis in T-cell prolymphocytic leukaemia. *Blood* 2008 — [PMID:18073348](https://pubmed.ncbi.nlm.nih.gov/18073348/)
- ETV6/CDKN1B haploinsufficiency in AML with complex karyotype. *BMC Genomics* 2014 — [PMID:25213837](https://pubmed.ncbi.nlm.nih.gov/25213837/); submicroscopic 12p deletions in AML/MDS [PMID:9171997](https://pubmed.ncbi.nlm.nih.gov/9171997/)
- CDKN1B copy number variation associated with aggressiveness in luminal breast cancer. *J Pathol* 2021 — [PMID:33140857](https://pubmed.ncbi.nlm.nih.gov/33140857/)

**Refuting**

- Not a refutation of the event, but of gene attribution: 12p12-13 deletions in prostate tumours remove CDKN1B and ETV6 together, so a deletion call at this locus is not automatically a CDKN1B-specific driver claim. *Genes Chromosomes Cancer* 2001 — [PMID:11319809](https://pubmed.ncbi.nlm.nih.gov/11319809/)

Note that the mechanism is often **haploinsufficiency** rather than biallelic loss, so a `deletion` flag keyed to homozygous deletion will under-call this gene.

### missense — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- A cancer-associated CDKN1B missense mutation causes p27 phosphorylation on a novel residue — a demonstrated loss-of-function mechanism rather than an inferred one. *Mol Oncol* 2021 — [PMID:33316141](https://pubmed.ncbi.nlm.nih.gov/33316141/)
- Landscape of CDKN1B mutations in luminal breast cancer and other hormone-driven tumours. *Front Endocrinol* 2018 — [PMID:30065701](https://pubmed.ncbi.nlm.nih.gov/30065701/)
- MEN4 variant type and site are associated with phenotype, so individual missense variants carry interpretable consequences. *Endocr Relat Cancer* 2023 — [PMID:36256846](https://pubmed.ncbi.nlm.nih.gov/36256846/)
- Functional characterisation of MEN4 missense variants. *Hum Mutat* 2010 — [PMID:20824794](https://pubmed.ncbi.nlm.nih.gov/20824794/); *Endocr Connect* 2015 — [PMID:25416039](https://pubmed.ncbi.nlm.nih.gov/25416039/)

**Refuting**

- None found. A case-control study found no evidence that CDKN1B polymorphisms modify breast cancer risk in BRCA1/BRCA2 carriers, which bears on common variants rather than on the rare damaging ones above. *Breast Cancer Res Treat* 2009 — [PMID:18543099](https://pubmed.ncbi.nlm.nih.gov/18543099/)

### germline — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Germline CDKN1B/p27^Kip1 mutation defines MEN4. *J Clin Endocrinol Metab* 2007 — [PMID:17519308](https://pubmed.ncbi.nlm.nih.gov/17519308/); phenotype correlation [PMID:36256846](https://pubmed.ncbi.nlm.nih.gov/36256846/); review [PMID:28824003](https://pubmed.ncbi.nlm.nih.gov/28824003/)
- Germline CDKN1B loss-of-function causes paediatric Cushing's disease with or without an MEN4 phenotype. *J Clin Endocrinol Metab* 2020 — [PMID:32232325](https://pubmed.ncbi.nlm.nih.gov/32232325/)
- Novel germline CDKN1B variants found in familial primary hyperparathyroidism screening. *J Endocrinol Invest* 2023 — [PMID:36334246](https://pubmed.ncbi.nlm.nih.gov/36334246/)
- A pathogenic variant in the CDKN1B **upstream open reading frame** causes an MEN4 phenotype. *PLoS Genet* 2013 — [PMID:23555276](https://pubmed.ncbi.nlm.nih.gov/23555276/)

**Refuting**

- Germline CDKN1B mutations are a **rare** cause of MEN1-like disease, so yield from an unselected `ANY` germline flag will be low. *Clin Endocrinol* 2009 — [PMID:18673462](https://pubmed.ncbi.nlm.nih.gov/18673462/)

Two operational points. The uORF variant means a coding-only germline target region will miss a known pathogenic class ([PMID:23555276](https://pubmed.ncbi.nlm.nih.gov/23555276/)) — the same transcript-coverage trap that `evidence/MTAP.md` documents for DMS-MFH. And the six panels that set no germline flag on CDKN1B are the ones out of step with the literature here.

### hotspot — untested (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting / Refuting**

- None found either way. No recurrent somatic CDKN1B hotspot residue has been published.

The HCL mutations are described as deleterious and inactivating rather than as clustering on one residue ([PMID:26065650](https://pubmed.ncbi.nlm.nih.gov/26065650/)), and MEN4 variant effects depend on type and site across the gene ([PMID:36256846](https://pubmed.ncbi.nlm.nih.gov/36256846/)). All nine panels set this flag; a loss-of-function distribution is not a hotspot distribution.

### disruption — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- ETV6 rearrangement suppresses CDKN1B transcription by disrupting an **intragenic super-enhancer** in ALL. *Cancer Res* 2026 — [PMID:42525958](https://pubmed.ncbi.nlm.nih.gov/42525958/)
- Complex rearrangement with cryptic deletion of ETV6 and CDKN1B in childhood ALL. *Cancer Genet Cytogenet* 2009 — [PMID:19963112](https://pubmed.ncbi.nlm.nih.gov/19963112/); biallelic ETV6/CDKN1B alteration in t(12;21) childhood ALL [PMID:8653712](https://pubmed.ncbi.nlm.nih.gov/8653712/)

**Refuting**

- None found.

The super-enhancer result is the interesting one for a reporting pipeline: a structural event can silence CDKN1B while leaving the coding sequence and copy number intact, so neither a mutation nor a deletion call would catch it.

### amplification — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- CDKN1B's entire cancer literature is loss of function — inactivating mutation, deletion, haploinsufficiency and transcriptional silencing. *Blood* 2015 — [PMID:26065650](https://pubmed.ncbi.nlm.nih.gov/26065650/); *Blood* 2008 — [PMID:18073348](https://pubmed.ncbi.nlm.nih.gov/18073348/)
- Germline loss-of-function, not gain, is what causes MEN4. *J Clin Endocrinol Metab* 2020 — [PMID:32232325](https://pubmed.ncbi.nlm.nih.gov/32232325/)

Amplification is reported alongside a TSG call. No published series reports focal CDKN1B amplification as a driver event. The same observation applies to CDKN1A and CDKN2C in this batch; it looks like a default rather than a gene-specific claim.

## Evidence against

Searched deliberately with `passenger`, `rare cause` and neighbour-gene framings. Three substantive findings, none of which overturns the TSG call:

1. **The 12p13 neighbour problem.** CDKN1B sits beside ETV6, and the two are co-deleted in prostate tumours ([PMID:11319809](https://pubmed.ncbi.nlm.nih.gov/11319809/)), in AML/MDS ([PMID:9171997](https://pubmed.ncbi.nlm.nih.gov/9171997/), [PMID:25213837](https://pubmed.ncbi.nlm.nih.gov/25213837/)) and in childhood ALL ([PMID:19963112](https://pubmed.ncbi.nlm.nih.gov/19963112/)). This is structurally the same question `evidence/CDKN2B.md` and `evidence/MTAP.md` work through at 9p21, and it is answered more cleanly here: the hairy cell leukaemia point-mutation data ([PMID:26065650](https://pubmed.ncbi.nlm.nih.gov/26065650/)) and the MEN4 germline data give CDKN1B a CDKN1B-specific inactivation route that no neighbour can explain. A *deletion* at 12p13 remains a locus event; the gene itself is not a passenger.
2. **Rarity.** Germline CDKN1B mutations are a rare cause of MEN1-like disease ([PMID:18673462](https://pubmed.ncbi.nlm.nih.gov/18673462/)), and common CDKN1B polymorphisms do not modify breast cancer risk in BRCA1/2 carriers ([PMID:18543099](https://pubmed.ncbi.nlm.nih.gov/18543099/)). Both constrain expected yield rather than validity.
3. **Clinical impact.** CDKN1B mutations did not affect clinical characteristics or outcome in the HCL cohort ([PMID:26065650](https://pubmed.ncbi.nlm.nih.gov/26065650/)) — a driver event is not automatically a prognostic one.

The Lawrence 2013 artefact test ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not apply: CDKN1B is a short gene, and the HCL result is a targeted deep-sequencing frequency in a defined cohort rather than a genome-wide significance *P* value.

## Aliases searched

NCBI Gene GeneID:1027 lists five aliases, and two of them are disease names rather than gene symbols — which is itself the finding, since the germline literature is indexed under them.

| Alias | Searched | Yield |
| --- | --- | --- |
| `CDKN1B` (HGNC symbol) | yes | the somatic and copy-number literature |
| `p27Kip1` / `KIP1` | yes | the functional and breast cancer literature; overlaps heavily with the symbol search |
| `MEN4` / `MEN1B` | yes | the entire germline syndrome literature, much of which does not put `CDKN1B` in the title |
| `CDKN4` | yes | a historical designation; returns nothing additional, and is easily confused with CDK4 — nothing from that confusion is cited here |

Searching `MEN4` as well as the symbol is what made the germline section possible; a symbol-only search would have under-represented it badly.

## Sources

Resolved through PubMed on 2026-12-08; titles, journals, years and DOIs are as the API returned them. PMID:8653712 predates DOI assignment for that journal volume and the API returned none.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Germline CDKN1B/p27Kip1 mutation in multiple endocrine neoplasia. *J Clin Endocrinol Metab* | 2007 | [PMID:17519308](https://pubmed.ncbi.nlm.nih.gov/17519308/) · [doi](https://doi.org/10.1210/jc.2006-2843) |
| 2 | Germline CDKN1B variant type and site are associated with phenotype in MEN4. *Endocr Relat Cancer* | 2023 | [PMID:36256846](https://pubmed.ncbi.nlm.nih.gov/36256846/) · [doi](https://doi.org/10.1530/ERC-22-0174) |
| 3 | MEN4 and CDKN1B mutations: the latest of the MEN syndromes. *Endocr Relat Cancer* | 2017 | [PMID:28824003](https://pubmed.ncbi.nlm.nih.gov/28824003/) · [doi](https://doi.org/10.1530/ERC-17-0243) |
| 4 | Germline CDKN1B Loss-of-Function Variants Cause Pediatric Cushing's Disease With or Without an MEN4 Phenotype. *J Clin Endocrinol Metab* | 2020 | [PMID:32232325](https://pubmed.ncbi.nlm.nih.gov/32232325/) · [doi](https://doi.org/10.1210/clinem/dgaa160) |
| 5 | A novel germline CDKN1B mutation causing multiple endocrine tumors: clinical, genetic and functional characterization. *Hum Mutat* | 2010 | [PMID:20824794](https://pubmed.ncbi.nlm.nih.gov/20824794/) · [doi](https://doi.org/10.1002/humu.21354) |
| 6 | Functional characterization of a CDKN1B mutation in a Sardinian kindred with multiple endocrine neoplasia type 4 (MEN4). *Endocr Connect* | 2015 | [PMID:25416039](https://pubmed.ncbi.nlm.nih.gov/25416039/) · [doi](https://doi.org/10.1530/EC-14-0116) |
| 7 | A novel mutation in the upstream open reading frame of the CDKN1B gene causes a MEN4 phenotype. *PLoS Genet* | 2013 | [PMID:23555276](https://pubmed.ncbi.nlm.nih.gov/23555276/) · [doi](https://doi.org/10.1371/journal.pgen.1003350) |
| 8 | A heterozygous frameshift mutation in exon 1 of CDKN1B gene in a patient affected by MEN4 syndrome. *Eur J Endocrinol* | 2014 | [PMID:24819502](https://pubmed.ncbi.nlm.nih.gov/24819502/) · [doi](https://doi.org/10.1530/EJE-14-0080) |
| 9 | Novel germline variants of CDKN1B and CDKN2C identified during screening for familial primary hyperparathyroidism. *J Endocrinol Invest* | 2023 | [PMID:36334246](https://pubmed.ncbi.nlm.nih.gov/36334246/) · [doi](https://doi.org/10.1007/s40618-022-01948-7) |
| 10 | Germline mutations in the CDKN1B gene encoding p27 Kip1 are a rare cause of multiple endocrine neoplasia type 1. *Clin Endocrinol (Oxf)* | 2009 | [PMID:18673462](https://pubmed.ncbi.nlm.nih.gov/18673462/) · [doi](https://doi.org/10.1111/j.1365-2265.2008.03363.x) |
| 11 | Somatic mutation and germline sequence abnormalities in CDKN1B, encoding p27Kip1, in sporadic parathyroid adenomas. *J Clin Endocrinol Metab* | 2011 | [PMID:21289244](https://pubmed.ncbi.nlm.nih.gov/21289244/) · [doi](https://doi.org/10.1210/jc.2010-1338) |
| 12 | Recurrent CDKN1B (p27) mutations in hairy cell leukemia. *Blood* | 2015 | [PMID:26065650](https://pubmed.ncbi.nlm.nih.gov/26065650/) · [doi](https://doi.org/10.1182/blood-2015-04-643361) |
| 13 | Haploinsufficiency of CDKN1B contributes to leukemogenesis in T-cell prolymphocytic leukemia. *Blood* | 2008 | [PMID:18073348](https://pubmed.ncbi.nlm.nih.gov/18073348/) · [doi](https://doi.org/10.1182/blood-2007-06-095570) |
| 14 | Haploinsufficiency of ETV6 and CDKN1B in patients with acute myeloid leukemia and complex karyotype. *BMC Genomics* | 2014 | [PMID:25213837](https://pubmed.ncbi.nlm.nih.gov/25213837/) · [doi](https://doi.org/10.1186/1471-2164-15-784) |
| 15 | ETV6 Rearrangement Suppresses CDKN1B Transcription by Disrupting an Intragenic Super-enhancer in Acute Lymphoblastic Leukemia. *Cancer Res* | 2026 | [PMID:42525958](https://pubmed.ncbi.nlm.nih.gov/42525958/) · [doi](https://doi.org/10.1158/0008-5472.CAN-25-3743) |
| 16 | Deletions of CDKN1B and ETV6 in acute myeloid leukemia and myelodysplastic syndromes without cytogenetic evidence of 12p abnormalities. *Genes Chromosomes Cancer* | 1997 | [PMID:9171997](https://pubmed.ncbi.nlm.nih.gov/9171997/) · [doi](https://doi.org/10.1002/(sici)1098-2264(199706)19:2<77::aid-gcc2>3.0.co;2-x) |
| 17 | MEF2C-dysregulated pediatric T-cell acute lymphoblastic leukemia is associated with CDKN1B deletions and a poor response to glucocorticoid therapy. *Leuk Lymphoma* | 2017 | [PMID:28482719](https://pubmed.ncbi.nlm.nih.gov/28482719/) · [doi](https://doi.org/10.1080/10428194.2017.1312383) |
| 18 | Biallelic alterations of both ETV6 and CDKN1B genes in a t(12;21) childhood acute lymphoblastic leukemia case. *Cancer Res* | 1996 | [PMID:8653712](https://pubmed.ncbi.nlm.nih.gov/8653712/) |
| 19 | A complex rearrangement involving cryptic deletion of ETV6 and CDKN1B genes in a case of childhood acute lymphoblastic leukemia. *Cancer Genet Cytogenet* | 2009 | [PMID:19963112](https://pubmed.ncbi.nlm.nih.gov/19963112/) · [doi](https://doi.org/10.1016/j.cancergencyto.2009.07.002) |
| 20 | Landscape of CDKN1B Mutations in Luminal Breast Cancer and Other Hormone-Driven Human Tumors. *Front Endocrinol* | 2018 | [PMID:30065701](https://pubmed.ncbi.nlm.nih.gov/30065701/) · [doi](https://doi.org/10.3389/fendo.2018.00393) |
| 21 | CDKN1B mutation and copy number variation are associated with tumor aggressiveness in luminal breast cancer. *J Pathol* | 2021 | [PMID:33140857](https://pubmed.ncbi.nlm.nih.gov/33140857/) · [doi](https://doi.org/10.1002/path.5584) |
| 22 | A cancer-associated CDKN1B mutation induces p27 phosphorylation on a novel residue: a new mechanism for tumor suppressor loss-of-function. *Mol Oncol* | 2021 | [PMID:33316141](https://pubmed.ncbi.nlm.nih.gov/33316141/) · [doi](https://doi.org/10.1002/1878-0261.12881) |
| 23 | 12p12-13 deletion in prostate tumors and quantitative expression of CDKN1B and ETV6 candidate genes. *Genes Chromosomes Cancer* | 2001 | [PMID:11319809](https://pubmed.ncbi.nlm.nih.gov/11319809/) · [doi](https://doi.org/10.1002/gcc.1135) |
| 24 | No evidence that CDKN1B (p27) polymorphisms modify breast cancer risk in BRCA1 and BRCA2 mutation carriers. *Breast Cancer Res Treat* | 2009 | [PMID:18543099](https://pubmed.ncbi.nlm.nih.gov/18543099/) · [doi](https://doi.org/10.1007/s10549-008-0083-5) |
| 25 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CDKN1B",
  "hgnc_id": "HGNC:1785",
  "aliases": [
    "p27Kip1",
    "KIP1",
    "MEN4",
    "MEN1B",
    "CDKN4"
  ],
  "aliases_source": "NCBI Gene GeneID:1027, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "CDKN1B is an established tumour suppressor with independent evidence in all three groups: germline loss-of-function causes MEN4 and paediatric Cushing's disease, inactivating mutations occur in 16% of hairy cell leukaemia making it the second most mutated gene there, and CDKN1B deletion is one of the commonest copy number events in paediatric T-ALL. The only unsupported claim is amplification reporting, and leaving germline reporting off is out of step with the MEN4 literature.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "parathyroid adenoma",
        "pituitary adenoma",
        "neuroendocrine tumours",
        "luminal breast cancer",
        "prostate"
      ],
      "note": "Germline loss-of-function defines MEN4 with functionally characterised variants across kindreds, and somatic CDKN1B mutation and copy number change are documented in parathyroid adenoma and luminal breast cancer; the 12p13 deletion also removes ETV6, so a deletion call at that locus is not automatically CDKN1B-specific."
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
        "hairy cell leukaemia",
        "T-cell prolymphocytic leukaemia",
        "acute myeloid leukaemia",
        "acute lymphoblastic leukaemia"
      ],
      "note": "Targeted deep sequencing found deleterious CDKN1B mutations in 16% of hairy cell leukaemia, clonal in 11 of 13, the highest frequency of CDKN1B mutation among cancers; haploinsufficiency contributes to T-PLL and AML, and ETV6 rearrangement silences CDKN1B through an intragenic super-enhancer in ALL."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "T-cell acute lymphoblastic leukaemia",
        "paediatric Cushing's disease"
      ],
      "note": "CDKN1B deletion occurs in about 12% of paediatric T-ALL and adds cell-cycle-defective cases beyond those explained by CDKN2A/B loss, and germline CDKN1B loss-of-function causes paediatric Cushing's disease with or without MEN4 — both findings made in children rather than carried across from adults."
    }
  ],
  "events": [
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
        "PMID:26065650",
        "PMID:17519308",
        "PMID:32232325",
        "PMID:24819502"
      ],
      "refuting": [],
      "note": "Inactivating CDKN1B mutations are clonal and recurrent in hairy cell leukaemia and are the mechanism of germline MEN4 and paediatric Cushing's disease. This is the best-evidenced event on the gene and it holds in all three groups."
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
        "PMID:28482719",
        "PMID:18073348",
        "PMID:25213837",
        "PMID:9171997",
        "PMID:33140857"
      ],
      "refuting": [
        "PMID:11319809"
      ],
      "note": "CDKN1B deletion is a frequent and functionally consequential event in paediatric T-ALL, T-PLL and AML, and is associated with aggressiveness in luminal breast cancer. The refuting entry is about attribution rather than the event: 12p12-13 deletions remove ETV6 alongside CDKN1B. The mechanism is often haploinsufficiency, so a homozygous-deletion-only flag will under-call it."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:33316141",
        "PMID:30065701",
        "PMID:36256846",
        "PMID:20824794",
        "PMID:25416039"
      ],
      "refuting": [
        "PMID:18543099"
      ],
      "note": "A cancer-associated CDKN1B missense variant has a demonstrated loss-of-function mechanism through phosphorylation on a novel residue, and MEN4 missense variants have been functionally characterised with phenotype depending on site. The refuting entry concerns common polymorphisms, which do not modify breast cancer risk in BRCA1/2 carriers, rather than rare damaging variants."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:17519308",
        "PMID:36256846",
        "PMID:28824003",
        "PMID:32232325",
        "PMID:36334246",
        "PMID:23555276"
      ],
      "refuting": [
        "PMID:18673462"
      ],
      "note": "MEN4 is an established germline cancer predisposition syndrome caused by CDKN1B loss of function, extending to paediatric Cushing's disease. One pathogenic variant class lies in the upstream open reading frame, so a coding-only germline target region will miss it. Germline CDKN1B mutations are rare, which limits yield but not validity."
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
        "PMID:42525958",
        "PMID:19963112",
        "PMID:8653712"
      ],
      "refuting": [],
      "note": "ETV6 rearrangement silences CDKN1B by disrupting an intragenic super-enhancer in ALL, and cryptic rearrangements affecting both genes are documented in childhood ALL. This event class can silence the gene while leaving coding sequence and copy number intact, so neither a mutation nor a deletion call would detect it."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic CDKN1B hotspot residue has been published. The hairy cell leukaemia mutations are described as deleterious and inactivating rather than clustering on one residue, and MEN4 effects depend on variant type and site across the gene. All nine panels set this flag."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:26065650",
        "PMID:18073348",
        "PMID:32232325"
      ],
      "note": "No published series reports focal CDKN1B amplification as a driver event, and the gene's entire cancer literature is loss of function by mutation, deletion, haploinsufficiency or transcriptional silencing. Amplification is reported alongside a TSG call here, as it is on CDKN1A and CDKN2C."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 7 of 52 entries reach the threshold, best 7 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 21 supporting entries",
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
      "detail": "cancerhotspots v2: codon G72 q=0.0332; ClinVar pathogenic: 17 locus/loci (., p.D17fs, p.S27fs, p.Q20, ...)",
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
      "id": "PMID:17519308",
      "type": "publication",
      "title": "Germline CDKN1B/p27Kip1 mutation in multiple endocrine neoplasia.",
      "journal": "The Journal of clinical endocrinology and metabolism",
      "year": 2007,
      "pmid": "17519308",
      "doi": "10.1210/jc.2006-2843",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17519308/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36256846",
      "type": "publication",
      "title": "Germline CDKN1B variant type and site are associated with phenotype in MEN4.",
      "journal": "Endocrine-related cancer",
      "year": 2023,
      "pmid": "36256846",
      "doi": "10.1530/ERC-22-0174",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36256846/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28824003",
      "type": "publication",
      "title": "MEN4 and CDKN1B mutations: the latest of the MEN syndromes.",
      "journal": "Endocrine-related cancer",
      "year": 2017,
      "pmid": "28824003",
      "doi": "10.1530/ERC-17-0243",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28824003/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32232325",
      "type": "publication",
      "title": "Germline CDKN1B Loss-of-Function Variants Cause Pediatric Cushing's Disease With or Without an MEN4 Phenotype.",
      "journal": "The Journal of clinical endocrinology and metabolism",
      "year": 2020,
      "pmid": "32232325",
      "doi": "10.1210/clinem/dgaa160",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32232325/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20824794",
      "type": "publication",
      "title": "A novel germline CDKN1B mutation causing multiple endocrine tumors: clinical, genetic and functional characterization.",
      "journal": "Human mutation",
      "year": 2010,
      "pmid": "20824794",
      "doi": "10.1002/humu.21354",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20824794/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25416039",
      "type": "publication",
      "title": "Functional characterization of a CDKN1B mutation in a Sardinian kindred with multiple endocrine neoplasia type 4 (MEN4).",
      "journal": "Endocrine connections",
      "year": 2015,
      "pmid": "25416039",
      "doi": "10.1530/EC-14-0116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25416039/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23555276",
      "type": "publication",
      "title": "A novel mutation in the upstream open reading frame of the CDKN1B gene causes a MEN4 phenotype.",
      "journal": "PLoS genetics",
      "year": 2013,
      "pmid": "23555276",
      "doi": "10.1371/journal.pgen.1003350",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23555276/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24819502",
      "type": "publication",
      "title": "A heterozygous frameshift mutation in exon 1 of CDKN1B gene in a patient affected by MEN4 syndrome.",
      "journal": "European journal of endocrinology",
      "year": 2014,
      "pmid": "24819502",
      "doi": "10.1530/EJE-14-0080",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24819502/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36334246",
      "type": "publication",
      "title": "Novel germline variants of CDKN1B and CDKN2C identified during screening for familial primary hyperparathyroidism.",
      "journal": "Journal of endocrinological investigation",
      "year": 2023,
      "pmid": "36334246",
      "doi": "10.1007/s40618-022-01948-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36334246/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18673462",
      "type": "publication",
      "title": "Germline mutations in the CDKN1B gene encoding p27 Kip1 are a rare cause of multiple endocrine neoplasia type 1.",
      "journal": "Clinical endocrinology",
      "year": 2009,
      "pmid": "18673462",
      "doi": "10.1111/j.1365-2265.2008.03363.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18673462/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21289244",
      "type": "publication",
      "title": "Somatic mutation and germline sequence abnormalities in CDKN1B, encoding p27Kip1, in sporadic parathyroid adenomas.",
      "journal": "The Journal of clinical endocrinology and metabolism",
      "year": 2011,
      "pmid": "21289244",
      "doi": "10.1210/jc.2010-1338",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21289244/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26065650",
      "type": "publication",
      "title": "Recurrent CDKN1B (p27) mutations in hairy cell leukemia.",
      "journal": "Blood",
      "year": 2015,
      "pmid": "26065650",
      "doi": "10.1182/blood-2015-04-643361",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26065650/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18073348",
      "type": "publication",
      "title": "Haploinsufficiency of CDKN1B contributes to leukemogenesis in T-cell prolymphocytic leukemia.",
      "journal": "Blood",
      "year": 2008,
      "pmid": "18073348",
      "doi": "10.1182/blood-2007-06-095570",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18073348/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25213837",
      "type": "publication",
      "title": "Haploinsufficiency of ETV6 and CDKN1B in patients with acute myeloid leukemia and complex karyotype.",
      "journal": "BMC genomics",
      "year": 2014,
      "pmid": "25213837",
      "doi": "10.1186/1471-2164-15-784",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25213837/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42525958",
      "type": "publication",
      "title": "ETV6 Rearrangement Suppresses CDKN1B Transcription by Disrupting an Intragenic Super-enhancer in Acute Lymphoblastic Leukemia.",
      "journal": "Cancer research",
      "year": 2026,
      "pmid": "42525958",
      "doi": "10.1158/0008-5472.CAN-25-3743",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42525958/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:9171997",
      "type": "publication",
      "title": "Deletions of CDKN1B and ETV6 in acute myeloid leukemia and myelodysplastic syndromes without cytogenetic evidence of 12p abnormalities.",
      "journal": "Genes, chromosomes & cancer",
      "year": 1997,
      "pmid": "9171997",
      "doi": "10.1002/(sici)1098-2264(199706)19:2<77::aid-gcc2>3.0.co;2-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9171997/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28482719",
      "type": "publication",
      "title": "MEF2C-dysregulated pediatric T-cell acute lymphoblastic leukemia is associated with CDKN1B deletions and a poor response to glucocorticoid therapy.",
      "journal": "Leukemia & lymphoma",
      "year": 2017,
      "pmid": "28482719",
      "doi": "10.1080/10428194.2017.1312383",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28482719/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:8653712",
      "type": "publication",
      "title": "Biallelic alterations of both ETV6 and CDKN1B genes in a t(12;21) childhood acute lymphoblastic leukemia case.",
      "journal": "Cancer research",
      "year": 1996,
      "pmid": "8653712",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8653712/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19963112",
      "type": "publication",
      "title": "A complex rearrangement involving cryptic deletion of ETV6 and CDKN1B genes in a case of childhood acute lymphoblastic leukemia.",
      "journal": "Cancer genetics and cytogenetics",
      "year": 2009,
      "pmid": "19963112",
      "doi": "10.1016/j.cancergencyto.2009.07.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19963112/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30065701",
      "type": "publication",
      "title": "Landscape of CDKN1B Mutations in Luminal Breast Cancer and Other Hormone-Driven Human Tumors.",
      "journal": "Frontiers in endocrinology",
      "year": 2018,
      "pmid": "30065701",
      "doi": "10.3389/fendo.2018.00393",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30065701/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33140857",
      "type": "publication",
      "title": "CDKN1B mutation and copy number variation are associated with tumor aggressiveness in luminal breast cancer.",
      "journal": "The Journal of pathology",
      "year": 2021,
      "pmid": "33140857",
      "doi": "10.1002/path.5584",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33140857/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33316141",
      "type": "publication",
      "title": "A cancer-associated CDKN1B mutation induces p27 phosphorylation on a novel residue: a new mechanism for tumor suppressor loss-of-function.",
      "journal": "Molecular oncology",
      "year": 2021,
      "pmid": "33316141",
      "doi": "10.1002/1878-0261.12881",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33316141/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11319809",
      "type": "publication",
      "title": "12p12-13 deletion in prostate tumors and quantitative expression of CDKN1B and ETV6 candidate genes.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2001,
      "pmid": "11319809",
      "doi": "10.1002/gcc.1135",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11319809/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18543099",
      "type": "publication",
      "title": "No evidence that CDKN1B (p27) polymorphisms modify breast cancer risk in BRCA1 and BRCA2 mutation carriers.",
      "journal": "Breast cancer research and treatment",
      "year": 2009,
      "pmid": "18543099",
      "doi": "10.1007/s10549-008-0083-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18543099/",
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
    }
  ]
}
```
