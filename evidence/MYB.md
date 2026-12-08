# MYB — evidence as a cancer driver

MYB (MYB proto-oncogene, transcription factor; c-myb) is a genuine, uncontested cancer driver. What is contested — or rather, simply mismatched — is how the panels in this repository propose to detect it. MYB's driver mechanism is **structural**: the t(6;9) MYB–NFIB fusion is the hallmark of adenoid cystic carcinoma of the salivary gland and breast, MYB–QKI rearrangement is the single candidate driver of angiocentric glioma, and MYB duplication activates it in T-ALL. All six panels listing MYB call it ONCO, which is right. But **only the paediatric panel flags `reportDisruption`** — the one flag that can see the event that defines this gene — while the five adult panels flag amplification, expression, hotspot and missense. Adenoid cystic carcinoma is an adult solid tumour.

There is a second point the maintainers should have in front of them, because it is the exact failure mode flagged in earlier batches, running in the opposite direction. The MYB–NFIB fusion works by **deleting the 3' end of MYB**: the minimal common part lost is exon 15 and the 3'UTR, which carries conserved target sites for miR-15a/16 and miR-150, microRNAs that repress MYB. The fusion is a truncation that removes a negative regulatory element, and it is strongly activating. A breakpoint caller or mode-of-action classifier that sees "MYB 3' exons deleted" and infers loss of function has the sign backwards.

**Verdict:** `established` · **Reviewed:** 2026-12-03, haematological group reviewed and added 2026-12-07 · **Panels listing it:** 6

## Panel claims

`gene_context.py` finds MYB in two cancer type groups. There is no class disagreement — every panel says ONCO — but the flag sets diverge sharply.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 | ONCO | amplification |
| `adult_solid` | Hartwig_AS 3.0.0 | ONCO | amplification, **expression** |
| `adult_solid` | TSO500_AS 2.3.0 | ONCO | hotspot, missense, amplification |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, **disruption**, amplification |

**MYB is absent from Hartwig_AS 5.34**, the most recent Hartwig panel here, and from the IntOGen haematological panel — the latter an omission worth noting given MYB duplication in T-ALL. No panel in this repository sets `reportDeletion` for MYB, which is correct and slightly lucky; see the note on the deletion sign below.

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence)

The t(6;9)(q22-23;p23-24) translocation in adenoid cystic carcinoma of the breast and head and neck consistently produces fusion transcripts predominantly joining MYB exon 14 to the last coding exon(s) of NFIB. The minimal common part of MYB lost in the fusion is exon 15 including the 3'UTR, which contains several highly conserved target sites for miR-15a/16 and miR-150 — microRNAs shown to repress MYB — so the fusion removes the repression and produces MYB over-expression at transcript and protein level, with activation of MYB targets in apoptosis, cell cycle, growth/angiogenesis and adhesion. The authors describe the MYB–NFIB fusion as "a hallmark of ACC" and the gain of function as a candidate therapeutic target [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/).

Adenoid cystic carcinoma without the fusion reaches the same place by other routes. Massively parallel sequencing of four MYB–NFIB-negative breast AdCCs found MYBL1 rearrangements (MYBL1–ACTN1, MYBL1–NFIB) with MYBL1 over-expression in two; **high-level MYB amplification with MYB over-expression at mRNA and protein level** in a third; and in the fourth, despite high MYB expression, a deletion encompassing the last intron and part of exon 15 of MYB, including the binding site of ERG-1 (a transcription factor that may downregulate MYB) and the exon 15 splice site. The authors conclude that breast AdCC is a convergent phenotype in which MYB or MYBL1 activation can be reached by fusion, rearrangement, amplification or other mechanisms [PMID:29149504](https://pubmed.ncbi.nlm.nih.gov/29149504/).

Note what that fourth case is: an intragenic **deletion** at the 3' end of MYB that activates it, by the same logic as the fusion. Two independent descriptions of the same principle, nine years apart.

### Haematological — ONCO (high confidence)

MYB is a driver in its own right across several haematological entities, and by the same logic as in the solid groups: dosage and rearrangement, never point mutation. In T-cell acute lymphoblastic leukaemia two distinct lesions hit the one locus at 6q23. A reciprocal t(6;7)(q23;q34) juxtaposing the TCRB and MYB loci was found in six cases, and short somatic duplications spanning MYB in 13 of 84 T-ALLs (15%); both carried stronger MYB expression than other T-ALLs, the translocated cases with dramatically skewed allele-specific expression, which the authors read as a translocation-driven deregulation overriding the cell's attempt to down-regulate MYB. The TCRB-MYB translocation defines a new T-ALL subtype with a median age of 2.2 years and a proliferation/mitosis signature [PMID:17452517](https://pubmed.ncbi.nlm.nih.gov/17452517/). An independent cohort put MYB duplication at 8.4% of T-ALL with a threefold rise in expression, and MYB knockdown initiated T-cell differentiation [PMID:17435759](https://pubmed.ncbi.nlm.nih.gov/17435759/). The duplication is a mundane somatic accident that selection keeps: the MYB locus is flanked by 257-bp Alu repeats, duplication arises by homologous recombination between them on sister chromatids, and it is detectable at low frequency in the blood of about half of healthy individuals — in none of their germlines — so it occurs during normal thymocyte development and is clonally selected during T-ALL pathogenesis [PMID:18070937](https://pubmed.ncbi.nlm.nih.gov/18070937/). A 331-patient paediatric and adult series found MYB rearrangements in 17 cases (14 tandem duplications, 3 TRB-MYB), TRB-MYB only in children (1.6%) and tandem duplication in both age groups, and concluded that different mechanisms deregulate MYB in 30-40% of T-ALL [PMID:33611795](https://pubmed.ncbi.nlm.nih.gov/33611795/). Most recently, a genome-wide CRISPRi screen of ETS1-dependent regulatory elements put at the top an enhancer inside an AHI1 intron that contacts the MYB promoter and is amplified together with MYB in about 8.5% of T-ALL patients; in mouse models it promoted haematopoietic stem cell self-renewal and T-cell leukemogenesis [PMID:41129262](https://pubmed.ncbi.nlm.nih.gov/41129262/).

Outside T-ALL, MYB fusions define two further entities and MYB dependency defines a third. The t(X;6)(p11;q23) seen in four male infants with acute basophilic leukaemia generates a MYB-GATA1 fusion; expressed in mouse lineage-negative cells it committed them to the granulocyte lineage and blocked differentiation at an early stage, the first link between a recurrent translocation and this leukaemia [PMID:21474671](https://pubmed.ncbi.nlm.nih.gov/21474671/). MYB rearrangement is recurrent in blastic plasmacytoid dendritic cell neoplasm [PMID:28344318](https://pubmed.ncbi.nlm.nih.gov/28344318/) and, in a recent paediatric series, molecularly defines it [PMID:42095245](https://pubmed.ncbi.nlm.nih.gov/42095245/); functionally the fusions switch MYB from regulating dendritic-cell lineage genes to regulating G2/M cell-cycle genes, increase the magnitude of DNA binding at those sites, impair dendritic cell differentiation and induce a myeloid-dendritic acute leukaemia in vivo — and in some patients the fusion is the only obvious somatic mutation detected, which is about as close to sufficiency as a human genetic observation gets [PMID:39499902](https://pubmed.ncbi.nlm.nih.gov/39499902/). In AML, MYB is a dependency rather than a mutational target: partial and transient Myb suppression precisely phenocopies MLL-AF9 withdrawal and eradicates aggressive AML in vivo without preventing normal myelopoiesis [PMID:21828272](https://pubmed.ncbi.nlm.nih.gov/21828272/).

ONCO, high confidence. **No `tsg` evidence was found and no `germline` class is warranted.** The only germline signal is a common intergenic HBS1L-MYB polymorphism, rs9376092, associated with JAK2 V617F-mutated essential thrombocythaemia at OR 1.4 in 939 MPN patients — a low-penetrance risk allele outside the MYB coding sequence, and in the same study the authors name JAK2 46/1, TERT rs2736100 and MECOM rs2201862, not HBS1L-MYB, as the chief predisposing polymorphisms [PMID:29047144](https://pubmed.ncbi.nlm.nih.gov/29047144/). No recurrent somatic MYB point mutation or hotspot was found in any myeloid or lymphoid cohort, matching the adult solid and paediatric findings, and no driver role was found in myeloma, MDS or MPN. **No panel in this repository lists MYB in the haematological group**, and on this literature that omission is now harder to defend than when it was recorded on the T-ALL duplication alone.

### Paediatric — ONCO (high confidence)

Genomic analysis of 249 paediatric low-grade gliomas including 19 angiocentric gliomas identified MYB–QKI fusions as the specific and single candidate driver event in angiocentric glioma. Functional work in vitro and in vivo showed the rearrangement transforms through three mechanisms at once: **MYB activation by truncation**, enhancer translocation driving aberrant MYB–QKI expression, and hemizygous loss of the tumour suppressor QKI [PMID:26829751](https://pubmed.ncbi.nlm.nih.gov/26829751/). The phrase "MYB activation by truncation" is the authors' own, and it is the second independent demonstration that MYB truncation is a gain of function.

In leukaemia, a duplication of MYB was found in 8.4% of individuals with T-ALL and in five T-ALL cell lines, associated with a threefold increase in MYB expression; knocking MYB down initiated T-cell differentiation. The authors identify duplication of MYB as an oncogenic event and MYB as a candidate therapeutic target in T-ALL [PMID:17435759](https://pubmed.ncbi.nlm.nih.gov/17435759/). T-ALL spans paediatric and adult disease and is not covered by any panel group here that lists MYB — the haematological panel does not include the gene.

## Events

### disruption — supporting (high)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- The t(6;9) MYB–NFIB fusion is the hallmark of adenoid cystic carcinoma of breast and head and neck, joining MYB exon 14 to the last coding exon(s) of NFIB and deleting the miR-15a/16 and miR-150 target sites in the MYB 3'UTR. *PNAS* 2009 — [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/)
- MYB–QKI rearrangement is the specific and single candidate driver of angiocentric glioma, transforming through MYB activation by truncation, enhancer translocation and QKI loss. *Nat Genet* 2016 — [PMID:26829751](https://pubmed.ncbi.nlm.nih.gov/26829751/)
- MYBL1 rearrangements substitute for MYB–NFIB in fusion-negative breast AdCC; one fusion-negative case carried an intragenic MYB 3'-end deletion removing the ERG-1 site and the exon 15 splice site. *J Pathol* 2018 — [PMID:29149504](https://pubmed.ncbi.nlm.nih.gov/29149504/)

**Refuting**

- None found.

This is the best-supported flag for MYB anywhere, and **only one panel sets it — the paediatric one.** The event it detects is the defining lesion of an adult solid tumour. A Hartwig or TSO500 report on a salivary or breast adenoid cystic carcinoma, as currently configured, cannot flag the MYB–NFIB fusion through this gene's entry.

Two mechanistic points for whoever acts on this:

- **The sign.** MYB rearrangement is activating *by removing the 3' end*. Both landmark papers say so in their own words — Persson describes disrupted repression by miR-15a/16 and miR-150 leading to over-expression [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/); Bandopadhayay lists "MYB activation by truncation" as mechanism one of three [PMID:26829751](https://pubmed.ncbi.nlm.nih.gov/26829751/). Any classifier that reads a 3'-truncating event in MYB as loss of function has it backwards, and this is the same error pattern recorded for EPOR in `evidence/EPOR.md`, in a gene the panels already correctly call ONCO.
- **The partner matters for interpretation but not for detection.** MYB–NFIB, MYB–QKI and MYBL1 fusions all converge on the same output. A disruption call on MYB is informative even when the partner is not resolved.

### expression — supporting (high)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Deregulated over-expression of MYB and its target genes is identified as the key oncogenic event in ACC, downstream of the fusion. *PNAS* 2009 — [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/)
- Fusion-negative breast AdCCs show high MYB (or MYBL1) expression regardless of the underlying genetic mechanism, and the pathways activated are similar to those in fusion-positive cases — expression is the common final readout. *J Pathol* 2018 — [PMID:29149504](https://pubmed.ncbi.nlm.nih.gov/29149504/)
- MYB nuclear staining was positive in 82% of ACC cell-block and 68% of resection specimens and in **0 of 74** pleomorphic adenomas, and is proposed as a diagnostic discriminator in limited samples. *Diagn Cytopathol* 2016 — [PMID:27491495](https://pubmed.ncbi.nlm.nih.gov/27491495/)

**Refuting**

- None found.

Strongly supported — and set by exactly one panel version, Hartwig_AS 3.0.0. Expression is arguably the *better* readout for this gene than any structural call, because it is the point on which fusion, MYBL1 rearrangement, amplification and intragenic 3' deletion all converge [PMID:29149504](https://pubmed.ncbi.nlm.nih.gov/29149504/).

One specificity caveat to carry: in the same series that found zero MYB-positive pleomorphic adenomas, MYB nuclear staining was positive in 29% of basal cell adenoma cell blocks and 55% of resections — and basal cell adenoma is benign [PMID:27491495](https://pubmed.ncbi.nlm.nih.gov/27491495/). High MYB separates ACC from pleomorphic adenoma cleanly; it does not by itself separate malignant from benign basaloid salivary tumours.

### amplification — mixed (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- High-level MYB amplification was the driver in one of four MYB–NFIB-negative breast AdCCs, with resulting MYB over-expression at mRNA and protein level. *J Pathol* 2018 — [PMID:29149504](https://pubmed.ncbi.nlm.nih.gov/29149504/)
- MYB amplification was found in 5 of 17 (29%) BRCA1-mutant breast tumours, with resulting mRNA and protein over-expression. *Cancer Res* 2000 — [PMID:11034064](https://pubmed.ncbi.nlm.nih.gov/11034064/)
- Increased MYB dosage is oncogenic: duplication of MYB in 8.4% of T-ALL raised expression threefold, and MYB knockdown initiated T-cell differentiation. *Nat Genet* 2007 — [PMID:17435759](https://pubmed.ncbi.nlm.nih.gov/17435759/)

**Refuting**

- In the same study, MYB copy-number alteration was found in **only 2 of 100 sporadic breast tumours** and in none of 8 BRCA2 tumours or 13 breast cancer cell lines; the authors conclude MYB amplification is "infrequent in sporadic breast cancer", and add that they cannot rule out the significance of other genes in the 6q22-q24 amplicon. *Cancer Res* 2000 — [PMID:11034064](https://pubmed.ncbi.nlm.nih.gov/11034064/)

`mixed`, and [PMID:11034064](https://pubmed.ncbi.nlm.nih.gov/11034064/) is cited on both sides deliberately. Where MYB amplification occurs it does what an oncogene amplification should do — raises expression, and in at least one AdCC substitutes for the fusion. But it is rare in unselected adult solid tumours (2%), enriched in a specific context (BRCA1-mutant breast cancer), and the 2000 study explicitly flags the possibility that another gene in the 6q22-q24 amplicon is the target. This is the amplicon version of the bystander problem recorded for MTAP and CDKN2B in this repository, and it has not been resolved for MYB.

Five of six panels set this flag. It is defensible, but it is the *least* informative of the three readouts that work for this gene, and four of those five panels set it as the only flag.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid (TSO500_AS 2.3.0), paediatric (ITCC_PEAD)

**Supporting / Refuting**

- None found either way.

No recurrent somatic MYB hotspot residue in cancer was found. What recurs in MYB is a *breakpoint region* — the 3' end, around exon 14/15 — reached by translocation or intragenic deletion [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/), [PMID:29149504](https://pubmed.ncbi.nlm.nih.gov/29149504/), not by nucleotide substitution. A hotspot flag cannot see that.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid (TSO500_AS 2.3.0), paediatric (ITCC_PEAD)

**Supporting / Refuting**

- None found either way in a cancer cohort.

Searches under the current symbol and the `c-myb` alias, paired with missense, point mutation and hotspot terms, returned transcription-factor biochemistry and a large volume of plant MYB-family literature, but no cohort reporting recurrent somatic MYB missense as a driver in human cancer. MYB is activated by dosage and by 3'-end loss, not by substitution.

## Evidence against

Searched deliberately. No publication arguing that MYB is a passenger, an artefact, or wrongly classed as an oncogene was found — the gene is a Cancer Gene Census-grade driver with fusion, functional and animal evidence, and the refuting material that does exist is narrower: it concerns the *amplification* flag specifically (rarity in sporadic breast cancer and the unresolved amplicon question, both in [PMID:11034064](https://pubmed.ncbi.nlm.nih.gov/11034064/)) and the *specificity* of high MYB expression (positive in 29–55% of benign basal cell adenomas, [PMID:27491495](https://pubmed.ncbi.nlm.nih.gov/27491495/)).

The recurrence-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply: MYB's support is a recurrent balanced translocation with a defined mechanism, replicated across two tumour types and backed by in vitro and in vivo transformation, not a mutation-frequency significance test.

**Aliases searched.** The gene's other designations were searched rather than assumed covered: `c-myb` (under which most of the 1980s–1990s literature is published), `MYB oncogene`, and the fusion names `MYB-NFIB` and `MYB-QKI`, which is how the two landmark papers were reached — `MYB[Title]` alone does not return the Persson fusion paper's title. The reverse error is a serious hazard for this symbol and was guarded against: `MYB` is the name of a very large plant transcription factor family, and MYBL1 and MYBL2 are close human paralogues whose literature is easy to mistake for MYB's. The MYBL1 findings cited here [PMID:29149504](https://pubmed.ncbi.nlm.nih.gov/29149504/) are included explicitly as an alternative driver in the same disease, not as MYB evidence. The alias list was re-resolved from NCBI Gene (GeneID:4602, `otheraliases`) on 2026-12-07 for the haematological pass; the approved list is `c-myb`, `Cmyb`, `c-myb_CDS` and `efg`, and an earlier entry `COLDI1` was removed because NCBI Gene returns no human gene by that symbol. `c-myb` was the productive alias for the haematological search — it reaches the 1990s antisense and expression literature and the ATL/lymphoma work that `MYB[Title]` alone misses — while `c-myb_CDS` and `efg` returned nothing relevant. The plant R2R3-MYB family remains the main source of false hits and was excluded by disease-term pairing.

## Sources

Resolved through PubMed on 2026-12-03 (sources 1-9) and on 2026-12-07 (sources 10-19, added with the haematological review); titles, journals, years and DOIs are as the API returned them. PMID:11034064 predates DOI assignment for that journal volume and the API returned none, so the PubMed link is the only identifier given. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Recurrent fusion of MYB and NFIB transcription factor genes in carcinomas of the breast and head and neck. *Proc Natl Acad Sci U S A* | 2009 | [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/) · [doi](https://doi.org/10.1073/pnas.0909114106) |
| 2 | MYB-QKI rearrangements in angiocentric glioma drive tumorigenicity through a tripartite mechanism. *Nat Genet* | 2016 | [PMID:26829751](https://pubmed.ncbi.nlm.nih.gov/26829751/) · [doi](https://doi.org/10.1038/ng.3500) |
| 3 | MYBL1 rearrangements and MYB amplification in breast adenoid cystic carcinomas lacking the MYB-NFIB fusion gene. *J Pathol* | 2018 | [PMID:29149504](https://pubmed.ncbi.nlm.nih.gov/29149504/) · [doi](https://doi.org/10.1002/path.5006) |
| 4 | Duplication of the MYB oncogene in T cell acute lymphoblastic leukemia. *Nat Genet* | 2007 | [PMID:17435759](https://pubmed.ncbi.nlm.nih.gov/17435759/) · [doi](https://doi.org/10.1038/ng2025) |
| 5 | MYB oncogene amplification in hereditary BRCA1 breast cancer. *Cancer Res* | 2000 | [PMID:11034064](https://pubmed.ncbi.nlm.nih.gov/11034064/) |
| 6 | MYB expression: Potential role in separating adenoid cystic carcinoma (ACC) from pleomorphic adenoma (PA). *Diagn Cytopathol* | 2016 | [PMID:27491495](https://pubmed.ncbi.nlm.nih.gov/27491495/) · [doi](https://doi.org/10.1002/dc.23551) |
| 7 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 8 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | The C-MYB locus is involved in chromosomal translocation and genomic duplications in human T-cell acute leukemia (T-ALL), the translocation defining a new T-ALL subtype in very young children. *Blood* | 2007 | [PMID:17452517](https://pubmed.ncbi.nlm.nih.gov/17452517/) · [doi](https://doi.org/10.1182/blood-2006-12-064683) |
| 11 | Alu elements mediate MYB gene tandem duplication in human T-ALL. *J Exp Med* | 2007 | [PMID:18070937](https://pubmed.ncbi.nlm.nih.gov/18070937/) · [doi](https://doi.org/10.1084/jem.20071637) |
| 12 | MYB rearrangements and over-expression in T-cell acute lymphoblastic leukemia. *Genes Chromosomes Cancer* | 2021 | [PMID:33611795](https://pubmed.ncbi.nlm.nih.gov/33611795/) · [doi](https://doi.org/10.1002/gcc.22943) |
| 13 | The hematopoietic stem cell MYB enhancer is essential for and recurrently amplified during T cell leukemogenesis. *J Clin Invest* | 2026 | [PMID:41129262](https://pubmed.ncbi.nlm.nih.gov/41129262/) · [doi](https://doi.org/10.1172/JCI187998) |
| 14 | Identification of a transforming MYB-GATA1 fusion gene in acute basophilic leukemia: a new entity in male infants. *Blood* | 2011 | [PMID:21474671](https://pubmed.ncbi.nlm.nih.gov/21474671/) · [doi](https://doi.org/10.1182/blood-2011-01-333013) |
| 15 | An integrated approach to dissecting oncogene addiction implicates a Myb-coordinated self-renewal program as essential for leukemia maintenance. *Genes Dev* | 2011 | [PMID:21828272](https://pubmed.ncbi.nlm.nih.gov/21828272/) · [doi](https://doi.org/10.1101/gad.17269211) |
| 16 | Recurrent MYB rearrangement in blastic plasmacytoid dendritic cell neoplasm. *Leukemia* | 2017 | [PMID:28344318](https://pubmed.ncbi.nlm.nih.gov/28344318/) · [doi](https://doi.org/10.1038/leu.2017.101) |
| 17 | Pediatric blastic plasmacytoid dendritic cell neoplasms are molecularly defined by recurrent MYB rearrangements: clinical and molecular insights. *Haematologica* | 2026 | [PMID:42095245](https://pubmed.ncbi.nlm.nih.gov/42095245/) · [doi](https://doi.org/10.3324/haematol.2026.300903) |
| 18 | BPDCN MYB fusions regulate cell cycle genes, impair differentiation, and induce myeloid-dendritic cell leukemia. *JCI Insight* | 2024 | [PMID:39499902](https://pubmed.ncbi.nlm.nih.gov/39499902/) · [doi](https://doi.org/10.1172/jci.insight.183889) |
| 19 | MECOM, HBS1L-MYB, THRB-RARB, JAK2, and TERT polymorphisms defining the genetic predisposition to myeloproliferative neoplasms: A study on 939 patients. *Am J Hematol* | 2018 | [PMID:29047144](https://pubmed.ncbi.nlm.nih.gov/29047144/) · [doi](https://doi.org/10.1002/ajh.24946) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MYB",
  "hgnc_id": "",
  "aliases": [
    "c-myb",
    "Cmyb",
    "c-myb_CDS",
    "efg"
  ],
  "aliases_source": "NCBI Gene GeneID:4602 (otheraliases), read 2026-12-07",
  "generated": "2026-12-03",
  "verdict": "established",
  "summary": "MYB is an uncontested driver, but its driver lesion is structural: the t(6;9) MYB-NFIB fusion is the hallmark of adenoid cystic carcinoma, MYB-QKI is the single candidate driver of angiocentric glioma, and MYB duplication activates it in T-ALL. Only the paediatric panel flags reportDisruption, the one flag that can see that event, while the five adult panels flag amplification, expression, hotspot and missense — and adenoid cystic carcinoma is an adult solid tumour. Note also the sign: the fusion deletes MYB exon 15 and the 3'UTR miR-15a/16 and miR-150 sites, so MYB truncation is activating, not loss of function.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "adenoid cystic carcinoma of salivary gland",
        "adenoid cystic carcinoma of breast",
        "BRCA1-mutant breast carcinoma (amplification)"
      ],
      "note": "The t(6;9) translocation in adenoid cystic carcinoma consistently fuses MYB exon 14 to the last coding exons of NFIB, deleting exon 15 and the 3'UTR with its conserved miR-15a/16 and miR-150 target sites, and producing MYB over-expression and activation of MYB target genes. Fusion-negative adenoid cystic carcinomas reach the same output through MYBL1 rearrangement, high-level MYB amplification, or an intragenic 3'-end MYB deletion removing the ERG-1 site and the exon 15 splice site. ONCO is clearly right; what is wrong is the flag set used to detect it."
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
        "T-cell acute lymphoblastic leukaemia",
        "acute basophilic leukaemia (MYB-GATA1)",
        "blastic plasmacytoid dendritic cell neoplasm",
        "acute myeloid leukaemia (MYB dependency, MLL-rearranged)"
      ],
      "note": "MYB is activated in haematological malignancy by dosage and rearrangement rather than by point mutation: MYB tandem duplication and TCRB-MYB translocation deregulate it in 30-40 percent of T-ALL and an AHI1-intronic enhancer is co-amplified with MYB in about 8.5 percent of T-ALL, a MYB-GATA1 fusion from t(X;6)(p11;q23) transforms in infant acute basophilic leukaemia, MYB rearrangement is recurrent in blastic plasmacytoid dendritic cell neoplasm and is sometimes the only somatic lesion detected, and transient Myb suppression eradicates MLL-AF9 AML in vivo; no tumour-suppressor role and no reportable germline predisposition were found, the only germline signal being the common intergenic HBS1L-MYB polymorphism rs9376092."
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
        "angiocentric glioma",
        "paediatric low-grade glioma",
        "T-cell acute lymphoblastic leukaemia"
      ],
      "note": "MYB-QKI fusion was identified as the specific and single candidate driver of angiocentric glioma across 249 paediatric low-grade gliomas, transforming through three simultaneous mechanisms: MYB activation by truncation, enhancer translocation driving aberrant MYB-QKI expression, and hemizygous loss of the tumour suppressor QKI. MYB duplication occurs in 8.4 percent of T-ALL with a threefold expression increase, and MYB knockdown initiates T-cell differentiation."
    }
  ],
  "events": [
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
        "PMID:19841262",
        "PMID:26829751",
        "PMID:29149504"
      ],
      "refuting": [],
      "note": "The best-supported flag for MYB anywhere, and only the paediatric panel sets it, while the event it detects is the defining lesion of an adult solid tumour. MYB rearrangement is activating by removing the 3' end - Persson describes disrupted miR-15a/16 and miR-150 repression leading to over-expression, Bandopadhayay lists 'MYB activation by truncation' - so any classifier reading a 3'-truncating MYB event as loss of function has the sign backwards. The partner matters for interpretation but not for detection: MYB-NFIB, MYB-QKI and MYBL1 fusions all converge on the same output."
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
      "confidence": "high",
      "supporting": [
        "PMID:19841262",
        "PMID:29149504",
        "PMID:27491495"
      ],
      "refuting": [],
      "note": "Strongly supported and set by exactly one panel version, Hartwig_AS 3.0.0. Expression is arguably the better readout for this gene than any structural call, because fusion, MYBL1 rearrangement, amplification and intragenic 3' deletion all converge on MYB or MYBL1 over-expression. One specificity caveat: in the series that found MYB nuclear staining in 0 of 74 pleomorphic adenomas, it was also positive in 29 percent of basal cell adenoma cell blocks and 55 percent of resections, and basal cell adenoma is benign, so high MYB separates adenoid cystic carcinoma from pleomorphic adenoma cleanly but does not by itself separate malignant from benign basaloid salivary tumours."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:29149504",
        "PMID:11034064",
        "PMID:17435759"
      ],
      "refuting": [
        "PMID:11034064"
      ],
      "note": "PMID:11034064 is cited on both sides deliberately: where MYB amplification occurs it behaves as an oncogene amplification should, raising mRNA and protein in 5 of 17 BRCA1-mutant breast tumours and substituting at high level for the fusion in one of four MYB-NFIB-negative breast adenoid cystic carcinomas, while MYB duplication in T-ALL confirms that increased dosage is oncogenic. Against that, the same study found MYB copy-number change in only 2 of 100 sporadic breast tumours and in none of 8 BRCA2 tumours or 13 cell lines, concluding amplification is infrequent in sporadic breast cancer, and states explicitly that the significance of other genes in the 6q22-q24 amplicon cannot be ruled out. Five of six panels set this flag and four of them set it alone, making it the least informative of the three readouts that work for this gene."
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
      "note": "No recurrent somatic MYB hotspot residue in cancer was found. What recurs in MYB is a breakpoint region at the 3' end around exon 14/15, reached by translocation or intragenic deletion rather than by nucleotide substitution, and a hotspot flag cannot see that. Set by TSO500_AS 2.3.0 and ITCC_PEAD."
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
      "note": "Nothing found either way in a cancer cohort. Searches under the current symbol and the c-myb alias paired with missense, point mutation and hotspot terms returned transcription-factor biochemistry and a large volume of plant MYB-family literature, but no cohort reporting recurrent somatic MYB missense as a driver in human cancer. MYB is activated by dosage and by 3'-end loss, not by substitution."
    }
  ],
  "panel_claims": {
    "gene": "MYB",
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "amplification",
          "expression",
          "hotspot",
          "missense"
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
  },
  "sources": [
    {
      "id": "PMID:19841262",
      "type": "publication",
      "title": "Recurrent fusion of MYB and NFIB transcription factor genes in carcinomas of the breast and head and neck.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2009,
      "pmid": "19841262",
      "doi": "10.1073/pnas.0909114106",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19841262/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26829751",
      "type": "publication",
      "title": "MYB-QKI rearrangements in angiocentric glioma drive tumorigenicity through a tripartite mechanism.",
      "journal": "Nature genetics",
      "year": 2016,
      "pmid": "26829751",
      "doi": "10.1038/ng.3500",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26829751/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:29149504",
      "type": "publication",
      "title": "MYBL1 rearrangements and MYB amplification in breast adenoid cystic carcinomas lacking the MYB-NFIB fusion gene.",
      "journal": "The Journal of pathology",
      "year": 2018,
      "pmid": "29149504",
      "doi": "10.1002/path.5006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29149504/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:17435759",
      "type": "publication",
      "title": "Duplication of the MYB oncogene in T cell acute lymphoblastic leukemia.",
      "journal": "Nature genetics",
      "year": 2007,
      "pmid": "17435759",
      "doi": "10.1038/ng2025",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17435759/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:11034064",
      "type": "publication",
      "title": "MYB oncogene amplification in hereditary BRCA1 breast cancer.",
      "journal": "Cancer research",
      "year": 2000,
      "pmid": "11034064",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11034064/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:27491495",
      "type": "publication",
      "title": "MYB expression: Potential role in separating adenoid cystic carcinoma (ACC) from pleomorphic adenoma (PA).",
      "journal": "Diagnostic cytopathology",
      "year": 2016,
      "pmid": "27491495",
      "doi": "10.1002/dc.23551",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27491495/",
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
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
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
      "id": "PMID:17452517",
      "type": "publication",
      "title": "The C-MYB locus is involved in chromosomal translocation and genomic duplications in human T-cell acute leukemia (T-ALL), the translocation defining a new T-ALL subtype in very young children.",
      "journal": "Blood",
      "year": 2007,
      "pmid": "17452517",
      "doi": "10.1182/blood-2006-12-064683",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17452517/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:18070937",
      "type": "publication",
      "title": "Alu elements mediate MYB gene tandem duplication in human T-ALL.",
      "journal": "The Journal of experimental medicine",
      "year": 2007,
      "pmid": "18070937",
      "doi": "10.1084/jem.20071637",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18070937/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:33611795",
      "type": "publication",
      "title": "MYB rearrangements and over-expression in T-cell acute lymphoblastic leukemia.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2021,
      "pmid": "33611795",
      "doi": "10.1002/gcc.22943",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33611795/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:41129262",
      "type": "publication",
      "title": "The hematopoietic stem cell MYB enhancer is essential for and recurrently amplified during T cell leukemogenesis.",
      "journal": "The Journal of clinical investigation",
      "year": 2026,
      "pmid": "41129262",
      "doi": "10.1172/JCI187998",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41129262/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:21474671",
      "type": "publication",
      "title": "Identification of a transforming MYB-GATA1 fusion gene in acute basophilic leukemia: a new entity in male infants.",
      "journal": "Blood",
      "year": 2011,
      "pmid": "21474671",
      "doi": "10.1182/blood-2011-01-333013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21474671/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:21828272",
      "type": "publication",
      "title": "An integrated approach to dissecting oncogene addiction implicates a Myb-coordinated self-renewal program as essential for leukemia maintenance.",
      "journal": "Genes & development",
      "year": 2011,
      "pmid": "21828272",
      "doi": "10.1101/gad.17269211",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21828272/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:28344318",
      "type": "publication",
      "title": "Recurrent MYB rearrangement in blastic plasmacytoid dendritic cell neoplasm.",
      "journal": "Leukemia",
      "year": 2017,
      "pmid": "28344318",
      "doi": "10.1038/leu.2017.101",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28344318/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:42095245",
      "type": "publication",
      "title": "Pediatric blastic plasmacytoid dendritic cell neoplasms are molecularly defined by recurrent MYB rearrangements: clinical and molecular insights.",
      "journal": "Haematologica",
      "year": 2026,
      "pmid": "42095245",
      "doi": "10.3324/haematol.2026.300903",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42095245/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:39499902",
      "type": "publication",
      "title": "BPDCN MYB fusions regulate cell cycle genes, impair differentiation, and induce myeloid-dendritic cell leukemia.",
      "journal": "JCI insight",
      "year": 2024,
      "pmid": "39499902",
      "doi": "10.1172/jci.insight.183889",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39499902/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:29047144",
      "type": "publication",
      "title": "MECOM, HBS1L-MYB, THRB-RARB, JAK2, and TERT polymorphisms defining the genetic predisposition to myeloproliferative neoplasms: A study on 939 patients.",
      "journal": "American journal of hematology",
      "year": 2018,
      "pmid": "29047144",
      "doi": "10.1002/ajh.24946",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29047144/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
