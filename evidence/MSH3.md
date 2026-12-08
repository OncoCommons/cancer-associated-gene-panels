# MSH3 — evidence as a cancer driver

MSH3 (mutS homolog 3, 5q14.1) is a DNA mismatch-repair gene: it partners MSH2 as MutSβ and repairs insertion/deletion loops. It is a real tumour suppressor — biallelic germline loss-of-function causes a recessive subtype of colorectal adenomatous polyposis — and it is simultaneously a hard gene to call a somatic driver, for a reason that is specific to it. **MSH3 contains a coding (A)₈ mononucleotide tract, and that tract is itself a frameshift target in microsatellite-unstable tumours.** So MSH3 truncating variants are recurrent in MSI-high cancers for a reason that need not involve selection: the repeat slips because mismatch repair is already broken. A somatic MSH3 frameshift in an MSI-H colorectal cancer is at least as likely to be a *consequence* of the MSI phenotype as a cause of it, and the functional work points the same way — silencing MSH3 in human colon epithelial cells produces the EMAST instability signature but **no oncogenic transformation**, and the authors conclude that MSH3 deficiency alone is unlikely to drive human colon carcinogenesis.

There is a second, larger reason the panels' DNA-level flags may miss what MSH3 actually does in tumours: in colorectal cancer, MSH3 functional loss is reported to occur predominantly through a **reversible shift of the protein out of the nucleus** under oxidative stress and interleukin-6, not through a genomic lesion at all.

Six panels list MSH3 as TSG with truncating flags on. None of them sets a germline flag — which is the one claim about this gene that is least in doubt.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 6

## Panel claims

`gene_context.py` finds MSH3 in two cancer type groups with no class disagreement — every panel says TSG — but with different flag sets.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | TSG | missense, truncating, disruption, deletion |
| `adult_solid` | TSO500_AS 2.3.0 | TSG | **hotspot**, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | truncating, disruption, deletion |

**MSH3 is absent from Hartwig_AS 5.34** and from the IntOGen haematological panel. Note that MLH1 and MSH2 *are* retained at 5.34 — so the most recent Hartwig panel keeps the core Lynch genes and drops MSH3, which is a coherent position and matches the genetics (MSH3 is not a Lynch gene).

**No panel in this repository sets any germline flag for MSH3.** Not Hartwig, not TSO500, and not ITCC_PEAD — which is the panel where it would matter most.

## Gene class by cancer type

### Adult solid tumours — TSG, but weakly so, and the somatic events are hard to read (moderate confidence)

**The gene is a genuine mismatch-repair tumour suppressor.** A frameshift mutation in MSH3 was found in an endometrial carcinoma and an endometrial carcinoma cell line; extracts of the mutant line were deficient in repair of substrates containing mismatches or extra nucleotides, and introducing chromosome 5 (which carries MSH3) increased the stability of some microsatellites and restored repair of certain extra-nucleotide substrates — establishing that MSH3 mutation in tumours can result in genomic instability, and that MSH3 and MSH6 are partially redundant for mismatch repair ([PMID:8782829](https://pubmed.ncbi.nlm.nih.gov/8782829/)). Mouse genetics agree and quantify the weakness: *Msh3*-null cells are defective in repair of insertion/deletion mismatches but can repair base–base mismatches; `Msh3-/-` mice develop tumours **at a late age**; and only when `Msh3-/-` is combined with `Msh6-/-` does the tumour predisposition phenotype become indistinguishable from `Msh2-/-` or `Mlh1-/-` ([PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/)). That paper also states the key negative in its opening lines: germline mutations in MSH2, MSH6, MLH1 and PMS2 — **but not MSH3** — are responsible for hereditary non-polyposis colorectal cancer.

**But MSH3 loss alone does not transform human colon cells.** Silencing MSH3 in primary human colon epithelial cells caused a remarkable increase in frameshift mutation at an [AAAG]₁₇ repeat (with [CA]₁₃ repeats less affected), changed expression of 202 proteins, and doubled double-strand breaks — and produced **no oncogenic transformation** in colony-forming assays. The conclusion is explicit: "MSH3-deficiency alone is unlikely to drive human colon carcinogenesis" ([PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/)). Consistent with this, *Msh3*-deficient mouse ES cells showed only a modest (16-fold) elevation in dinucleotide repeat instability and **no change** in HSV-*tk1* mutation rate, where *Msh2*-deficient and double-mutant cells were markedly unstable ([PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/)).

**And the clinically common route to MSH3 loss is not genomic.** A review of the EMAST literature reports EMAST as an acquired somatic defect in up to 60% of colorectal cancers, caused by MSH3 dysfunction in the particular form of a **loss-of-function phenotype due to a reversible shift from its normal nuclear location into the cytosol** in response to oxidative stress and interleukin-6, with tumour hypoxia a possible contributor; patients with EMAST colorectal cancers are reported to show diminished prognosis ([PMID:25836926](https://pubmed.ncbi.nlm.nih.gov/25836926/)). The hypoxia arm has a mechanism underneath it: hMSH3 is down-regulated through two hypoxia response elements in its promoter bound by HIF-1α complexes, and GLUT1 over-expression (a hypoxia marker) is significantly associated with hMSH3 down-regulation in CRC tissue ([PMID:22343000](https://pubmed.ncbi.nlm.nih.gov/22343000/)).

`tsg` with `moderate` confidence: the gene is a suppressor, but a weak and redundant one whose loss produces a specific instability signature (EMAST) rather than transformation, and whose commonest route to loss in tumours is invisible to every flag on these panels.

### Haematological — not reviewed

No panel in this repository lists MSH3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MSH3 has no haematological role.

### Paediatric — TSG, and the germline case is stronger than the somatic one (moderate confidence)

The paediatric relevance of MSH3 is germline. Exome sequencing of 102 unrelated individuals with unexplained colorectal adenomatous polyposis identified two unrelated individuals with differing compound-heterozygous loss-of-function germline MSH3 mutations (c.1148delA, c.2319-1G>A, c.2760delC, c.3001-2A>C); impact was indicated at RNA and protein level; tumour tissue showed high microsatellite instability of di- and tetranucleotides (EMAST); immunohistochemistry showed complete loss of nuclear MSH3 in normal *and* tumour tissue; and both index persons had an affected sibling carrying the same mutations, consistent with autosomal-recessive inheritance. The tumour spectrum across the four affected persons comprised colorectal and duodenal adenomas, colorectal cancer, gastric cancer **and an early-onset astrocytoma** ([PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/)). The study is MeSH-indexed for *Adolescent* and *Child, Preschool* as well as adults.

That is a paediatric-relevant recessive cancer predisposition syndrome, and no panel here flags it. MSH3 does not appear among the 149 putative cancer driver genes reported across 961 tumours from children, adolescents and young adults ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)); the paediatric case for MSH3 is a germline case, not a somatic one.

## Events

### truncating — mixed (high)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- Biallelic germline MSH3 loss-of-function (two frameshifts, two splice-site variants) causes a recessive subtype of colorectal adenomatous polyposis, with EMAST and complete loss of nuclear MSH3 in the tumours. *Am J Hum Genet* 2016 — [PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/)
- A somatic MSH3 frameshift in endometrial carcinoma produced a measurable mismatch-repair defect, partly reversed by restoring chromosome 5. *Nat Genet* 1996 — [PMID:8782829](https://pubmed.ncbi.nlm.nih.gov/8782829/)
- `Msh3-/-` mice develop tumours at a late age; `Msh3-/- Msh6-/-` phenocopies `Msh2-/-`. *Cancer Res* 2000 — [PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/)

**Refuting**

- The recurrent somatic MSH3 truncating event in MSI tumours is a (−1) frameshift of a **coding A₈ tract**, i.e. a mutation at a mononucleotide microsatellite inside the gene; MSH3 is described as "frequently mutated in MSI(+) colorectal tumors" precisely because of it. Recurrence at that position has a complete explanation in repeat slippage in an already mismatch-repair-deficient cell, without invoking selection. *PLoS One* 2011 — [PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/)
- Silencing MSH3 in primary human colon epithelial cells produced EMAST, proteome changes and double-strand breaks but **no oncogenic transformation**; "MSH3-deficiency alone is unlikely to drive human colon carcinogenesis". *PLoS One* 2012 — [PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/)
- `Msh3`-deficient ES cells show only a modest 16-fold rise in dinucleotide repeat instability and no change in HSV-*tk1* mutation rate, far below `Msh2`-deficient cells. *Mol Cell Biol* 2000 — [PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/)
- In 1,505 colorectal cancers, MSH3 mutation is enriched in exactly the hypermutable subgroup where bystander frameshifts are expected: tumours that are both EMAST-positive and MSI-high carried a higher frequency of MLH1, MSH3, MSH6, PMS2 and EXO1 mutations than tumours with either feature alone. MSH3 co-mutating with four other MMR genes in the most unstable subgroup is the co-occurrence pattern of a passenger, not of a selected driver. *Oncologist* 2019 — [PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/)

`mixed` with `high` confidence, because both halves are solidly established and they pull in opposite directions for different variant contexts. The distinction a curator needs is **germline versus somatic-in-an-MSI-tumour**:

- A **germline** biallelic MSH3 truncating genotype is causal and clinically meaningful ([PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/)). No panel here flags it.
- A **somatic** MSH3 truncating variant in an MSI-high tumour is expected — it is a coding microsatellite in a cell that cannot repair coding microsatellites ([PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/)) — and reporting it as a driver risks asserting cause where the arrow may well run the other way. Every panel here flags this, and none of them can distinguish it from the first case.
- A **somatic** MSH3 truncating variant in a microsatellite-**stable** tumour is the genuinely interesting case, because the slippage explanation does not apply. No cohort specifically quantifying driver status in that configuration was found; the nearest is the EMAST-positive/MSS subgroup in [PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/), which exists but is not analysed for MSH3 mutation selection.

The practical consequence: an MSH3 truncating call should be read alongside the sample's MSI status, and a panel that cannot condition on MSI will report the least informative instances most often. This is the same structural problem Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) describes for mutation-frequency outliers — a non-causal explanation for recurrence — arriving here through repeat length rather than through gene length and replication timing.

### hotspot — refuting (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid (TSO500_AS 2.3.0 only)

**Supporting**

- None found. Searched for MSH3 hotspot and recurrent-mutation claims; what returns is the coding-microsatellite literature below.

**Refuting**

- The recurrent position in MSH3 is a coding A₈ mononucleotide tract whose (−1) frameshift is a hallmark of MSI tumours. *PLoS One* 2011 — [PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/)
- MSH3 deficiency does not transform human colon epithelial cells. *PLoS One* 2012 — [PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/)
- MSH3 mutation clusters with MLH1/MSH6/PMS2/EXO1 mutation in the most microsatellite-unstable CRC subgroup. *Oncologist* 2019 — [PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/)

Only TSO500_AS 2.3.0 sets this flag, and it is the clearest case in this file of a position that *looks* like a hotspot and is not one in the sense the flag intends. An indel at a homopolymer in an MMR-deficient tumour recurs because the sequence is unstable. Calling it a somatic hotspot imports an assumption of positive selection that the published explanation does not require. (Hartwig's own panels and the ITCC panel do not set this flag for MSH3.)

### deletion — untested (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent homozygous MSH3 deletion as a driver event in any tumour type was found. What the searches turned up instead is the reason this matters: MSH3 is commonly lost in colorectal cancer by routes no DNA copy-number call can see. EMAST — attributed to MSH3 loss of function — is reported in up to 60% of colorectal cancers and is driven by a reversible nuclear-to-cytosolic shift of the protein under oxidative stress and IL-6 ([PMID:25836926](https://pubmed.ncbi.nlm.nih.gov/25836926/)), with hypoxia down-regulating transcription through HIF-1α-bound hypoxia response elements in the hMSH3 promoter ([PMID:22343000](https://pubmed.ncbi.nlm.nih.gov/22343000/)). If MSH3 loss matters clinically in sporadic CRC, protein mislocalisation and transcriptional down-regulation look like far commoner mechanisms than genomic deletion.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No study of structural-variant breakpoints within the MSH3 gene body was found. The flag is plausible on general mismatch-repair-gene grounds — a structural event destroying one allele of a recessive tumour suppressor is interpretable — but nothing tests it for this gene specifically. Note that for a recessive gene, a monoallelic disruption is not by itself an actionable finding.

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting / Refuting**

- None found either way as a driver class.

The four pathogenic germline variants in the polyposis families were two frameshifts and two splice-site changes, not missense ([PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/)). No cohort establishing recurrent somatic MSH3 missense as a driver was found, and MSH3 is a large gene — the profile Lawrence 2013 warns produces apparent significance by mutational-heterogeneity artefact ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). The one caveat on the other side: a missense change could in principle produce the cytosolic-mislocalisation phenotype that drives EMAST ([PMID:25836926](https://pubmed.ncbi.nlm.nih.gov/25836926/)) without truncating the protein, and no study was found testing whether any recurrent MSH3 missense variant does so.

## Evidence against

Searched deliberately, and this is a gene where the refuting evidence is strong, specific and mechanistic. The load-bearing items are the human colon epithelial cell experiment showing EMAST without transformation ([PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/)); the mouse ES cell comparison putting *Msh3* far below *Msh2* in mutator strength ([PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/)); the identification of the recurrent MSH3 lesion as a coding-microsatellite frameshift ([PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/)), which supplies a complete non-selective explanation for the gene's apparent recurrence in MSI cancers; and the co-mutation pattern in 1,505 CRCs placing MSH3 alongside four other MMR genes in the most unstable subgroup ([PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/)). Edelmann's own framing adds a fifth: MSH3 is named as the MutS/MutL family member that does *not* cause HNPCC ([PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/)).

Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) applies here in two ways rather than one: MSH3 is a long gene, and separately its recurrence has a sequence-composition explanation. Both are reasons to require more than frequency before calling a somatic MSH3 event a driver.

**Aliases searched.** MSH3's other designations were searched rather than assumed covered. `hMSH3[Title] AND cancer` returns a distinct body of ~30 papers that `MSH3[Title]` alone does not fully surface, including the hypoxia down-regulation work ([PMID:22343000](https://pubmed.ncbi.nlm.nih.gov/22343000/)), whose title uses the spelled-out protein name "MutS homolog 3" rather than the symbol. The bare symbol was also searched without `[Title]`: PubMed maps it through the `msh3 protein human` supplementary concept, which is how the EMAST literature was reached. The reverse error is a live hazard for this symbol and was guarded against explicitly: NCBI lists `MRP1` as an MSH3 alias, but `MRP1` overwhelmingly denotes **ABCC1**, the multidrug resistance protein, an unrelated gene with a large literature — and MeSH itself propagates the confusion, indexing both [PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/) and [PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/) under "ATP-Binding Cassette, Sub-Family C Proteins" alongside "MutS Homolog 3 Protein". No `MRP1` hits were used here. `DUP` and `FAP4` likewise collide with generic duplication nomenclature and with familial adenomatous polyposis locus naming rather than denoting a distinct MSH3 literature.

## Sources

Resolved through PubMed on 2026-12-04; titles, journals, years and DOIs are as the API returned them. PMID:10706084 predates DOI assignment for that journal volume and the API returned none, so the PubMed link is the only identifier given. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Exome Sequencing Identifies Biallelic MSH3 Germline Mutations as a Recessive Subtype of Colorectal Adenomatous Polyposis. *Am J Hum Genet* | 2016 | [PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/) · [doi](https://doi.org/10.1016/j.ajhg.2016.06.015) |
| 2 | Mutation of MSH3 in endometrial cancer and evidence for its functional role in heteroduplex repair. *Nat Genet* | 1996 | [PMID:8782829](https://pubmed.ncbi.nlm.nih.gov/8782829/) · [doi](https://doi.org/10.1038/ng0996-102) |
| 3 | The DNA mismatch repair genes Msh3 and Msh6 cooperate in intestinal tumor suppression. *Cancer Res* | 2000 | [PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/) |
| 4 | MSH3-deficiency initiates EMAST without oncogenic transformation of human colon epithelial cells. *PLoS One* | 2012 | [PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/) · [doi](https://doi.org/10.1371/journal.pone.0050541) |
| 5 | An MSI tumor specific frameshift mutation in a coding microsatellite of MSH3 encodes for HLA-A0201-restricted CD8+ cytotoxic T cell epitopes. *PLoS One* | 2011 | [PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/) · [doi](https://doi.org/10.1371/journal.pone.0026517) |
| 6 | Genetic analysis of mouse embryonic stem cells bearing Msh3 and Msh2 single and compound mutations. *Mol Cell Biol* | 2000 | [PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/) · [doi](https://doi.org/10.1128/MCB.20.1.149-157.2000) |
| 7 | Down-regulation of MutS homolog 3 by hypoxia in human colorectal cancer. *Biochim Biophys Acta* | 2012 | [PMID:22343000](https://pubmed.ncbi.nlm.nih.gov/22343000/) · [doi](https://doi.org/10.1016/j.bbamcr.2012.01.017) |
| 8 | EMAST is a Form of Microsatellite Instability That is Initiated by Inflammation and Modulates Colorectal Cancer Progression. *Genes (Basel)* | 2015 | [PMID:25836926](https://pubmed.ncbi.nlm.nih.gov/25836926/) · [doi](https://doi.org/10.3390/genes6020185) |
| 9 | Combined Microsatellite Instability and Elevated Microsatellite Alterations at Selected Tetranucleotide Repeats (EMAST) Might Be a More Promising Immune Biomarker in Colorectal Cancer. *Oncologist* | 2019 | [PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/) · [doi](https://doi.org/10.1634/theoncologist.2019-0171) |
| 10 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MSH3",
  "hgnc_id": "HGNC:7326",
  "aliases": [
    "hMSH3",
    "MutS homolog 3",
    "MutS homologue 3",
    "DUP",
    "MRP1",
    "FAP4",
    "DUC1"
  ],
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "MSH3 is a genuine mismatch-repair tumour suppressor — biallelic germline loss causes a recessive colorectal adenomatous polyposis — but its recurrent somatic truncating variant sits in a coding A8 microsatellite that MMR-deficient tumours mutate as a bystander, and MSH3 loss alone does not transform human colon cells. No panel here flags the germline claim, which is the best-supported one.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "colorectal",
        "endometrial",
        "gastric"
      ],
      "note": "A real but weak and redundant mismatch-repair suppressor: loss produces the EMAST instability signature without oncogenic transformation, and in colorectal cancer the commonest route to MSH3 loss of function is protein mislocalisation and transcriptional down-regulation rather than a DNA lesion."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists MSH3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MSH3 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "colorectal adenomatous polyposis",
        "astrocytoma"
      ],
      "note": "The paediatric case is germline and recessive — biallelic MSH3 loss-of-function polyposis with an early-onset astrocytoma in the reported spectrum — while MSH3 is absent from the 149 putative driver genes of the childhood pan-cancer landscape."
    }
  ],
  "events": [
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
      "confidence": "high",
      "supporting": [
        "PMID:27476653",
        "PMID:8782829",
        "PMID:10706084"
      ],
      "refuting": [
        "PMID:22110587",
        "PMID:23209772",
        "PMID:10594017",
        "PMID:31292272"
      ],
      "note": "Germline biallelic truncating MSH3 is causal; somatic truncating MSH3 in an MSI-high tumour is a coding-microsatellite frameshift with a complete non-selective explanation, and the panels cannot tell the two apart."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:22110587",
        "PMID:23209772",
        "PMID:31292272"
      ],
      "note": "The recurrent MSH3 position is a coding A8 homopolymer that slips in MMR-deficient cells; calling it a somatic hotspot imports an assumption of positive selection the literature does not require. Set only by TSO500_AS 2.3.0."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort establishes recurrent somatic MSH3 missense as a driver class; the pathogenic germline variants reported are frameshift and splice-site, and MSH3's length makes frequency-based significance suspect."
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
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reports recurrent homozygous MSH3 deletion as a driver; the documented routes to MSH3 loss in colorectal cancer — cytosolic mislocalisation under oxidative stress and IL-6, and HIF-1alpha-mediated transcriptional down-regulation — are invisible to a copy-number call."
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
      "note": "No study of structural-variant breakpoints in the MSH3 gene body was found; for a recessive gene a monoallelic disruption is not by itself actionable."
    }
  ],
  "panel_claims": {
    "gene": "MSH3",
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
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
          "missense",
          "truncating",
          "disruption",
          "deletion",
          "hotspot"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "tsg"
        ],
        "events": [
          "truncating",
          "disruption",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:27476653",
      "type": "publication",
      "title": "Exome Sequencing Identifies Biallelic MSH3 Germline Mutations as a Recessive Subtype of Colorectal Adenomatous Polyposis.",
      "journal": "Am J Hum Genet",
      "year": 2016,
      "pmid": "27476653",
      "doi": "10.1016/j.ajhg.2016.06.015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27476653/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:8782829",
      "type": "publication",
      "title": "Mutation of MSH3 in endometrial cancer and evidence for its functional role in heteroduplex repair.",
      "journal": "Nat Genet",
      "year": 1996,
      "pmid": "8782829",
      "doi": "10.1038/ng0996-102",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8782829/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:10706084",
      "type": "publication",
      "title": "The DNA mismatch repair genes Msh3 and Msh6 cooperate in intestinal tumor suppression.",
      "journal": "Cancer Res",
      "year": 2000,
      "pmid": "10706084",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10706084/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23209772",
      "type": "publication",
      "title": "MSH3-deficiency initiates EMAST without oncogenic transformation of human colon epithelial cells.",
      "journal": "PLoS One",
      "year": 2012,
      "pmid": "23209772",
      "doi": "10.1371/journal.pone.0050541",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23209772/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22110587",
      "type": "publication",
      "title": "An MSI tumor specific frameshift mutation in a coding microsatellite of MSH3 encodes for HLA-A0201-restricted CD8+ cytotoxic T cell epitopes.",
      "journal": "PLoS One",
      "year": 2011,
      "pmid": "22110587",
      "doi": "10.1371/journal.pone.0026517",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22110587/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:10594017",
      "type": "publication",
      "title": "Genetic analysis of mouse embryonic stem cells bearing Msh3 and Msh2 single and compound mutations.",
      "journal": "Mol Cell Biol",
      "year": 2000,
      "pmid": "10594017",
      "doi": "10.1128/MCB.20.1.149-157.2000",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10594017/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22343000",
      "type": "publication",
      "title": "Down-regulation of MutS homolog 3 by hypoxia in human colorectal cancer.",
      "journal": "Biochim Biophys Acta",
      "year": 2012,
      "pmid": "22343000",
      "doi": "10.1016/j.bbamcr.2012.01.017",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22343000/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25836926",
      "type": "publication",
      "title": "EMAST is a Form of Microsatellite Instability That is Initiated by Inflammation and Modulates Colorectal Cancer Progression.",
      "journal": "Genes (Basel)",
      "year": 2015,
      "pmid": "25836926",
      "doi": "10.3390/genes6020185",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25836926/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31292272",
      "type": "publication",
      "title": "Combined Microsatellite Instability and Elevated Microsatellite Alterations at Selected Tetranucleotide Repeats (EMAST) Might Be a More Promising Immune Biomarker in Colorectal Cancer.",
      "journal": "Oncologist",
      "year": 2019,
      "pmid": "31292272",
      "doi": "10.1634/theoncologist.2019-0171",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31292272/",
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
    }
  ]
}
```
