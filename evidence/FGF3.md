# FGF3 — evidence as a cancer driver

FGF3 is the human homologue of mouse *int-2*, the gene that made its name as a common integration site for mouse mammary tumour virus. It sits at 11q13.3 between CCND1 and FGF4/FGF19, inside the amplicon that CCND1 drives. That history is the problem: FGF3's reputation as an oncogene rests on insertional mutagenesis in mice and on human studies that measured *amplification* in breast and squamous tumours without being able to separate FGF3 from its neighbours. When later work mapped the amplicon at higher resolution and measured expression gene by gene, FGF3 came out badly — the minimal amplified core sits around CCND1, and in oral squamous cell carcinoma every gene in the amplicon was overexpressed in amplified tumours *except* FGF3, FGF4 and FGF19. Two things are new in this review. The **treatment** literature is real and sits on the same fault line: FGF3/FGF4 amplification marks sorafenib responders in hepatocellular carcinoma and FGF3/4/19/CCND1 amplification drives gefitinib resistance in NSCLC, but in the one in-vivo experiment that separated the genes, sorafenib worked on FGF4-expressing tumours and *not* on FGF3-expressing ones. And adult solid reporting now asks for FGF3 hotspots, missense, truncating variants and **germline** variants — the same coding events this file already flagged as wrong in paediatric disease, plus germline reporting that in this gene can only fire on recessive congenital deafness alleles.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. Six clinical panels ship it, which meets the quorum. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Aliases searched

Resolved from NCBI Gene GeneID:2248 on 2026-12-08, not from memory.

| Alias | What it yielded |
| --- | --- |
| `FGF3` (HGNC symbol) | The amplification cohorts, the amplicon fine-mapping, and the germline deafness genetics. |
| `INT2` / `int-2` | The founding MMTV insertional-mutagenesis work, the human int-2 transcript study, and the transforming experiment in MCF-10A cells ([PMID:21567063](https://pubmed.ncbi.nlm.nih.gov/21567063/)) that the HGNC symbol does not reach. Also the one haematological result in this file ([PMID:2878090](https://pubmed.ncbi.nlm.nih.gov/2878090/)). |
| `HBGF-3` | Nothing in cancer. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 5 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO claimed and treatment claimed, both at low confidence

FGF3 is unambiguously *capable* of acting as an oncogene. MMTV proviruses integrated into a common chromosomal domain in at least 17 of 40 mammary tumours in the BR6 mouse strain, consistent with insertional activation of a neighbouring oncogene — the observation that defined int-2 [PMID:6305506](https://pubmed.ncbi.nlm.nih.gov/6305506/). Transgenic mice carrying an MMTV-LTR-driven int-2/Fgf-3 allele develop pregnancy-responsive mammary epithelial proliferations resembling early BR6 tumorigenesis, some locally invasive [PMID:1335281](https://pubmed.ncbi.nlm.nih.gov/1335281/). The alias search adds the only FGF3-specific transformation experiment in *human* cells: overexpression of Fgf-3 in the normal human mammary epithelial line MCF-10A stimulates serum-free proliferation and induces anchorage-independent colony formation in soft agar, while purified FGF-1 and FGF-2 do neither [PMID:21567063](https://pubmed.ncbi.nlm.nih.gov/21567063/).

What is weaker is the step from that to "FGF3 is a driver in human tumours". The human genomic evidence is amplification-based and cannot separate FGF3 from CCND1. The locus was amplified 2- to 15-fold in 18 of 110 primary breast cancers with a highly significant association with later local recurrence or distant metastasis [PMID:2835739](https://pubmed.ncbi.nlm.nih.gov/2835739/), and int-2 amplification in 18% of 128 node-negative breast cancers was an independent prognostic discriminant [PMID:9421359](https://pubmed.ncbi.nlm.nih.gov/9421359/). Both studies measured DNA copy number at a locus that is co-amplified with CCND1 in essentially every case. The one study that went looking for int-2 transcript found it: RNA in situ hybridisation and Northern blot showed int-2 expression in a number of human carcinomas amplified at the locus [PMID:2677918](https://pubmed.ncbi.nlm.nih.gov/2677918/). Its own framing is the honest one — "this will prove to be true only if int-2 is expressed in human tumors". That paper is why the verdict here is `mixed-signals` rather than a flat reversal.

**The treatment class, which is new to this file, repeats the same ambiguity one level up.** In 13 hepatocellular carcinoma patients with dramatic responses to sorafenib, FGF3/FGF4 amplification was present in 3 of the 10 evaluable responders and in none of 38 patients with stable or progressive disease (P = 0.006) [PMID:22890726](https://pubmed.ncbi.nlm.nih.gov/22890726/). That is a genuine selection-biomarker signal — and it is also the study that performed the decisive separation: in vivo, low-dose sorafenib was partially effective against tumours expressing FGF4 and *less effective* against tumours expressing FGF3 or EGFP. The second line is NSCLC, where FGF3/4/19/CCND1 amplification promoted proliferation and gefitinib resistance in engineered PC-9 and HCC827 models, reversible by combining gefitinib with the FGFR inhibitor LY2874455 and abemaciclib [PMID:35814257](https://pubmed.ncbi.nlm.nih.gov/35814257/) — again a four-gene block, not FGF3. So `treatment` is recorded, of the selection kind, at low confidence, and the note says what the weakness is: the clinical claim is made for an amplicon that contains FGF3, and the only experiment that asked which gene in it mattered answered FGF4.

### Haematological — reviewed, no driver role; low confidence

Not reviewed in the previous version of this file. Searching the symbol and the `int-2` alias against leukaemia, lymphoma and myeloid terms returns one relevant result, and it is a clean negative: Fis-1, the preferred integration region for Friend murine leukaemia virus in haematopoietic neoplasms, maps extremely close to Int-2 but gene mapping at the RNA and DNA level proves the two loci are **distinct** [PMID:2878090](https://pubmed.ncbi.nlm.nih.gov/2878090/). The one time the field looked for an int-2 haematological role, it showed the leukaemia locus was a different gene. No panel in this repository lists FGF3 in this group.

### Paediatric — reviewed, no driver role; low confidence (the panel claims ONCO)

No publication on FGF3 in paediatric cancer was found: `FGF3[Title]` combined with `pediatric`, `paediatric`, `childhood` or `sarcoma` returns nothing, and the same search under `int-2` adds nothing. Hotspot, missense, truncating and disruption events are flagged as oncogenic in children, and since the last review the same coding events have been brought into adult solid reporting. The event sections below are where that matters.

## Events

### amplification — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- The int-2/FGF3 locus amplified 2–15 fold in 18/110 primary breast cancers, strongly associated with recurrence and metastasis — [PMID:2835739](https://pubmed.ncbi.nlm.nih.gov/2835739/)
- int-2 amplification in 18% of node-negative breast cancers, an independent prognostic discriminant — [PMID:9421359](https://pubmed.ncbi.nlm.nih.gov/9421359/)
- int-2 mRNA is detectable in human carcinomas amplified at the locus — [PMID:2677918](https://pubmed.ncbi.nlm.nih.gov/2677918/)
- FGF3/FGF4 amplification in 3/10 evaluable sorafenib responders in HCC versus 0/38 non-responders (P = 0.006) — [PMID:22890726](https://pubmed.ncbi.nlm.nih.gov/22890726/)
- FGF3/4/19/CCND1 amplification promotes proliferation and gefitinib resistance in NSCLC models, reversed by FGFR and CDK4/6 inhibition — [PMID:35814257](https://pubmed.ncbi.nlm.nih.gov/35814257/)

**Refuting**

- In oral squamous cell carcinoma, every gene in the 11q13 amplicon was overexpressed in amplified tumours **with the exception of FGF3, FGF4, FGF19 and MRGF** — [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/)
- The smallest overlapping region of 11q13 amplification in HNSCC (~1.61 Mb) contains CCND1, CTTN, SHANK2 and ORAOV1; the FGF ligand cluster is outside it — [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/)
- Physical mapping from the laboratory that discovered int-2 concluded the best candidates for the key gene on the amplicon are EMS1 (CTTN) and CCND1, which lie ≥800 kb apart and flank FGF3 — [PMID:7685625](https://pubmed.ncbi.nlm.nih.gov/7685625/)
- The 11q13-q14 amplicon has multiple cores and several competing candidate drivers; co-amplification does not identify the driver — [PMID:23225572](https://pubmed.ncbi.nlm.nih.gov/23225572/)
- In the sorafenib-responder study's own in vivo arm, low-dose sorafenib was partially effective against FGF4-expressing tumours and less effective against **FGF3**-expressing ones — [PMID:22890726](https://pubmed.ncbi.nlm.nih.gov/22890726/)

The asymmetry matters more than the count. The supporting studies measure a locus; the refuting studies measure genes within it, and they place the driver elsewhere. The sorafenib paper is deliberately cited on both sides, because it supplies the strongest clinical reason to report the amplification *and* the clearest demonstration that FGF3 is not the gene doing the work. The contrast with FGF19 is instructive: for FGF19 somebody ran the knockdown experiment and it changed the answer in hepatocellular carcinoma [PMID:21397858](https://pubmed.ncbi.nlm.nih.gov/21397858/). Nobody has run the equivalent experiment for FGF3.

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- Neither. No recurrent somatic FGF3 codon has been described in any cancer. All title-level hits for FGF3 and mutation are germline deafness genetics.

Reported in both adult solid tumours and paediatric cancers.

### missense — refuting (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- The characterised FGF3 missense variants are recessive loss-of-function alleles: p.Leu6Pro falls in the signal peptide and is predicted to impair secretion, and homozygotes have LAMM syndrome (labyrinthine aplasia, microtia, microdontia), not cancer — [PMID:18435799](https://pubmed.ncbi.nlm.nih.gov/18435799/)
- p.R95W behaves as a hypomorph with variable inner-ear phenotype; structural modelling supports a less drastic loss of FGF3 function, and heterozygotes show no LAMM features — [PMID:21306635](https://pubmed.ncbi.nlm.nih.gov/21306635/)

A missense flag on an ONCO-classified gene asserts that missense changes activate it. Every FGF3 missense variant that has been functionally characterised does the opposite. This was a paediatric-only problem at the last review; the same event is now reported in adult solid tumours too.

### truncating — refuting (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- p.Ile85MetfsX15 truncates FGF3 and segregates with recessive congenital deafness; heterozygous carriers have no phenotype — [PMID:18435799](https://pubmed.ncbi.nlm.nih.gov/18435799/)
- p.R104X and p.R132GfsX26 likewise cause fully penetrant LAMM syndrome in homozygotes — [PMID:21306635](https://pubmed.ncbi.nlm.nih.gov/21306635/)

Truncating FGF3 variants are known human alleles with a known phenotype, and it is congenital deafness, not cancer. Reporting one as an oncogenic driver event would be wrong twice over: wrong direction of effect for an ONCO gene, and liable to be read as somatic when it is a recessive germline variant the assay happened to see.

### germline — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. FGF3 is not in the CPSR predisposition superpanel and no study reporting germline FGF3 variants as a cancer predisposition allele was located.

**Refuting**

- Homozygous FGF3 mutations cause congenital deafness with inner ear agenesis, microtia and microdontia — the gene's only established germline disease — [PMID:18435799](https://pubmed.ncbi.nlm.nih.gov/18435799/)
- The variable-expressivity series confirms the same recessive, non-oncological phenotype across additional alleles — [PMID:21306635](https://pubmed.ncbi.nlm.nih.gov/21306635/)

New since the last review, and the sharpest contradiction in the file. Germline reporting is switched on for FGF3 in adult solid tumours. The carrier frequency question makes it concrete: LAMM alleles are recessive and heterozygous carriers are unaffected, so a germline-ANY flag on this gene will mostly report healthy carrier status on a cancer report.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- Neither. No study of structural disruption of the FGF3 gene body in tumours was found.

### deletion — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- Neither. Reported in adult solid tumours only. No cohort reporting recurrent somatic FGF3 deletion in cancer was found, and the event is reported on a gene classified as ONCO in that same setting.

## Evidence against

Searched deliberately and productively. `11q13[Title] AND amplicon[Title]` returned the fine-mapping and expression analyses that are the core of the refuting case [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/), [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/), [PMID:7685625](https://pubmed.ncbi.nlm.nih.gov/7685625/). `FGF3[Title] AND mutation[Title]` returned eleven papers, none of them about cancer, which is the refuting case for the coding flags. The alias search under `int-2` supplied the haematological negative [PMID:2878090](https://pubmed.ncbi.nlm.nih.gov/2878090/).

The single-cohort significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) is not the right test here, because FGF3's support was never a mutation-recurrence p-value — it is co-amplification, and the relevant failure mode is the neighbouring-gene one. The honest summary is that FGF3 has not been shown to be a passenger everywhere, but it has been shown not to be expressed where it is amplified in the one tumour type where somebody checked, and not to be the gene that mediates drug response in the one experiment that asked.

## Sources

Resolved through PubMed on 2026-12-02 (items 1–13) and 2026-12-08 (items 14–17); titles, journals, years and DOIs are as the API returned them. Aliases were resolved through the NCBI Gene E-utilities summary for GeneID 2248 on 2026-12-08. Three of the older papers predate DOI assignment and are linked by PMID only.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Tumorigenesis by mouse mammary tumor virus: evidence for a common region for provirus integration in mammary tumors *Cell* | 1983 | [PMID:6305506](https://pubmed.ncbi.nlm.nih.gov/6305506/) · [doi](https://doi.org/10.1016/0092-8674%2883%2990418-x) |
| 2 | Amplification of the int-2 gene in primary human breast tumors *Oncogene Res* | 1988 | [PMID:2835739](https://pubmed.ncbi.nlm.nih.gov/2835739/) |
| 3 | Expression of int-2 mRNA in human tumors amplified at the int-2 locus *Oncogene* | 1989 | [PMID:2677918](https://pubmed.ncbi.nlm.nih.gov/2677918/) |
| 4 | Nonuniform expression of a mouse mammary tumor virus-driven int-2/Fgf-3 transgene in pregnancy-responsive breast tumors *Cell Growth Differ* | 1992 | [PMID:1335281](https://pubmed.ncbi.nlm.nih.gov/1335281/) |
| 5 | Amplified region of chromosome band 11q13 in breast and squamous cell carcinomas encompasses three CpG islands telomeric of FGF3, including the expressed gene EMS1 *Genes Chromosomes Cancer* | 1993 | [PMID:7685625](https://pubmed.ncbi.nlm.nih.gov/7685625/) · [doi](https://doi.org/10.1002/gcc.2870060406) |
| 6 | int-2 oncogene amplification and prognosis in node-negative breast carcinoma *Int J Cancer* | 1997 | [PMID:9421359](https://pubmed.ncbi.nlm.nih.gov/9421359/) |
| 7 | Molecular cytogenetic characterization of the 11q13 amplicon in head and neck squamous cell carcinoma *Cytogenet Genome Res* | 2006 | [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/) · [doi](https://doi.org/10.1159/000095228) |
| 8 | Comprehensive genome and transcriptome analysis of the 11q13 amplicon in human oral cancer and synteny to the 7F5 amplicon in murine oral carcinoma *Genes Chromosomes Cancer* | 2006 | [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/) · [doi](https://doi.org/10.1002/gcc.20371) |
| 9 | Homozygous FGF3 mutations result in congenital deafness with inner ear agenesis, microtia, and microdontia *Clin Genet* | 2008 | [PMID:18435799](https://pubmed.ncbi.nlm.nih.gov/18435799/) · [doi](https://doi.org/10.1111/j.1399-0004.2008.01004.x) |
| 10 | Variable expressivity of FGF3 mutations associated with deafness and LAMM syndrome *BMC Med Genet* | 2011 | [PMID:21306635](https://pubmed.ncbi.nlm.nih.gov/21306635/) · [doi](https://doi.org/10.1186/1471-2350-12-21) |
| 11 | Identification of a therapeutic strategy targeting amplified FGF19 in liver cancer by Oncogenomic screening *Cancer Cell* | 2011 | [PMID:21397858](https://pubmed.ncbi.nlm.nih.gov/21397858/) · [doi](https://doi.org/10.1016/j.ccr.2011.01.040) |
| 12 | The 11q13-q14 amplicon: clinicopathological correlations and potential drivers *Genes Chromosomes Cancer* | 2013 | [PMID:23225572](https://pubmed.ncbi.nlm.nih.gov/23225572/) · [doi](https://doi.org/10.1002/gcc.22037) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 14 | FGF3/FGF4 amplification and multiple lung metastases in responders to sorafenib in hepatocellular carcinoma. *Hepatology* | 2013 | [PMID:22890726](https://pubmed.ncbi.nlm.nih.gov/22890726/) · [doi](https://doi.org/10.1002/hep.25956) |
| 15 | LY2874455 and Abemaciclib Reverse FGF3/4/19/CCND1 Amplification Mediated Gefitinib Resistance in NSCLC. *Frontiers in pharmacology* | 2022 | [PMID:35814257](https://pubmed.ncbi.nlm.nih.gov/35814257/) · [doi](https://doi.org/10.3389/fphar.2022.918317) |
| 16 | The effect of fgf-3 int-2 on growth and transformation of mcf-10a normal human mammary epithelial-cells is distinct from fgf-1 and fgf-2. *International journal of oncology* | 1994 | [PMID:21567063](https://pubmed.ncbi.nlm.nih.gov/21567063/) · [doi](https://doi.org/10.3892/ijo.4.6.1365) |
| 17 | A preferred region for integration of Friend murine leukemia virus in hematopoietic neoplasms is closely linked to the Int-2 oncogene. *Journal of virology* | 1986 | [PMID:2878090](https://pubmed.ncbi.nlm.nih.gov/2878090/) · [doi](https://doi.org/10.1128/JVI.60.3.1156-1158.1986) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "FGF3",
  "hgnc_id": "HGNC:3681",
  "aliases": [
    "INT2",
    "int-2",
    "HBGF-3"
  ],
  "aliases_source": "NCBI Gene GeneID:2248 (E-utilities esummary otheraliases), read 2026-12-08",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "Six clinical panels ship FGF3, which meets the quorum and establishes it as cancer-associated; it is also a real oncogene in mouse insertional mutagenesis and in a human mammary cell transformation assay. The hard question here is attribution, not existence: every human genomic claim for FGF3 is a measurement of the 11q13 amplicon it shares with CCND1, FGF4 and FGF19, and gene-by-gene expression and fine-mapping place the driver elsewhere. The therapeutic claim repeats the pattern - FGF3/FGF4 amplification marks sorafenib responders in hepatocellular carcinoma, yet the same study's in vivo arm found sorafenib effective against FGF4-expressing tumours and not FGF3-expressing ones. Report the amplicon; do not attribute it to FGF3 alone.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "breast carcinoma",
        "head and neck / oral squamous cell carcinoma",
        "hepatocellular carcinoma",
        "non-small cell lung carcinoma"
      ],
      "note": "The oncogene class rests on MMTV insertional activation in mice, an MMTV-LTR transgenic model, and transformation of MCF-10A human mammary epithelial cells by FGF3 specifically; the human tumour evidence is co-amplification that cannot separate FGF3 from CCND1, and gene-level analyses of the amplicon exclude it. The treatment class is of the selection kind and is held at low confidence for the same reason: FGF3/FGF4 amplification predicts sorafenib response in HCC and FGF3/4/19/CCND1 amplification mediates gefitinib resistance in NSCLC models, but the single experiment that separated the genes attributed the effect to FGF4."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Reviewed under the symbol and under the int-2 alias; no cohort, functional or expression study supports a haematological role. The one relevant result is a negative: the Friend murine leukaemia virus integration region Fis-1 maps extremely close to Int-2 but was proven at the RNA and DNA level to be a distinct locus."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Reviewed and empty: no publication on FGF3 in any paediatric cancer was found under the symbol or the int-2 alias. Hotspot, missense, truncating, disruption and amplification events are nonetheless reported for this gene as oncogenic in children, and none of the coding events has any paediatric support."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:2835739",
        "PMID:9421359",
        "PMID:2677918",
        "PMID:22890726",
        "PMID:35814257"
      ],
      "refuting": [
        "PMID:16906560",
        "PMID:17065789",
        "PMID:7685625",
        "PMID:23225572",
        "PMID:22890726"
      ],
      "note": "The supporting studies measure copy number at a locus that is co-amplified with CCND1 in essentially every case, and add two drug-response signals that are also amplicon-level. The refuting studies measure genes within the amplicon: FGF3 is one of the few genes not overexpressed when the amplicon is gained in oral squamous cell carcinoma, it sits outside the minimal common region in HNSCC, and the sorafenib study's own in vivo arm found the effect attributable to FGF4 rather than FGF3. Reporting the amplification is defensible as an amplicon call; attributing it to FGF3 is not."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic FGF3 codon has been described in any cancer. Every title-level hit for FGF3 and mutation is germline deafness genetics. Reported in both adult solid tumours and paediatric cancers."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:18435799",
        "PMID:21306635"
      ],
      "note": "A missense flag on an ONCO-classified gene asserts that missense changes activate it, and every functionally characterised FGF3 missense variant does the opposite: p.Leu6Pro impairs signal-peptide secretion and p.R95W behaves as a hypomorph, both causing recessive LAMM syndrome. This was a paediatric-only problem at the last review; the same event is now reported in adult solid tumours too."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:18435799",
        "PMID:21306635"
      ],
      "note": "Truncating FGF3 variants are known human alleles with a known phenotype and it is congenital deafness: p.Ile85MetfsX15, p.R104X and p.R132GfsX26 cause fully penetrant LAMM syndrome in homozygotes, with unaffected heterozygous carriers. Reporting one as an oncogenic driver event is wrong in direction and liable to be read as somatic when it is a recessive germline allele."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:18435799",
        "PMID:21306635"
      ],
      "note": "Germline reporting is switched on in adult solid tumours only, and is new since the last review. No germline FGF3 cancer predisposition allele exists in the literature and FGF3 is not in the CPSR superpanel, while the gene's established germline disease is recessive congenital deafness with inner ear agenesis. Because the LAMM alleles are recessive and carriers are unaffected, this flag will mostly surface healthy carrier status on a cancer report."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study of structural disruption of the FGF3 gene body in tumours was found."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Reported in adult solid tumours only. No cohort reporting recurrent somatic FGF3 deletion was found, and the event is reported on a gene classified as ONCO in that same setting."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 1 entries, best 5 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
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
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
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
      "id": "PMID:6305506",
      "type": "publication",
      "title": "Tumorigenesis by mouse mammary tumor virus: evidence for a common region for provirus integration in mammary tumors.",
      "journal": "Cell",
      "year": 1983,
      "pmid": "6305506",
      "doi": "10.1016/0092-8674(83)90418-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/6305506/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:2835739",
      "type": "publication",
      "title": "Amplification of the int-2 gene in primary human breast tumors.",
      "journal": "Oncogene research",
      "year": 1988,
      "pmid": "2835739",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2835739/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:2677918",
      "type": "publication",
      "title": "Expression of int-2 mRNA in human tumors amplified at the int-2 locus.",
      "journal": "Oncogene",
      "year": 1989,
      "pmid": "2677918",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2677918/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:1335281",
      "type": "publication",
      "title": "Nonuniform expression of a mouse mammary tumor virus-driven int-2/Fgf-3 transgene in pregnancy-responsive breast tumors.",
      "journal": "Cell growth & differentiation : the molecular biology journal of the American Association for Cancer Research",
      "year": 1992,
      "pmid": "1335281",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1335281/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:7685625",
      "type": "publication",
      "title": "Amplified region of chromosome band 11q13 in breast and squamous cell carcinomas encompasses three CpG islands telomeric of FGF3, including the expressed gene EMS1.",
      "journal": "Genes, chromosomes & cancer",
      "year": 1993,
      "pmid": "7685625",
      "doi": "10.1002/gcc.2870060406",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7685625/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:9421359",
      "type": "publication",
      "title": "int-2 oncogene amplification and prognosis in node-negative breast carcinoma.",
      "journal": "International journal of cancer",
      "year": 1997,
      "pmid": "9421359",
      "doi": "10.1002/(sici)1097-0215(19971219)74:6<620::aid-ijc11>3.0.co;2-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9421359/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:17065789",
      "type": "publication",
      "title": "Molecular cytogenetic characterization of the 11q13 amplicon in head and neck squamous cell carcinoma.",
      "journal": "Cytogenetic and genome research",
      "year": 2006,
      "pmid": "17065789",
      "doi": "10.1159/000095228",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17065789/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16906560",
      "type": "publication",
      "title": "Comprehensive genome and transcriptome analysis of the 11q13 amplicon in human oral cancer and synteny to the 7F5 amplicon in murine oral carcinoma.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2006,
      "pmid": "16906560",
      "doi": "10.1002/gcc.20371",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16906560/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18435799",
      "type": "publication",
      "title": "Homozygous FGF3 mutations result in congenital deafness with inner ear agenesis, microtia, and microdontia.",
      "journal": "Clinical genetics",
      "year": 2008,
      "pmid": "18435799",
      "doi": "10.1111/j.1399-0004.2008.01004.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18435799/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21306635",
      "type": "publication",
      "title": "Variable expressivity of FGF3 mutations associated with deafness and LAMM syndrome.",
      "journal": "BMC medical genetics",
      "year": 2011,
      "pmid": "21306635",
      "doi": "10.1186/1471-2350-12-21",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21306635/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21397858",
      "type": "publication",
      "title": "Identification of a therapeutic strategy targeting amplified FGF19 in liver cancer by Oncogenomic screening.",
      "journal": "Cancer cell",
      "year": 2011,
      "pmid": "21397858",
      "doi": "10.1016/j.ccr.2011.01.040",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21397858/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23225572",
      "type": "publication",
      "title": "The 11q13-q14 amplicon: clinicopathological correlations and potential drivers.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2013,
      "pmid": "23225572",
      "doi": "10.1002/gcc.22037",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23225572/",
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
      "id": "PMID:22890726",
      "type": "publication",
      "title": "FGF3/FGF4 amplification and multiple lung metastases in responders to sorafenib in hepatocellular carcinoma.",
      "journal": "Hepatology (Baltimore, Md.)",
      "year": 2013,
      "pmid": "22890726",
      "doi": "10.1002/hep.25956",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22890726/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35814257",
      "type": "publication",
      "title": "LY2874455 and Abemaciclib Reverse FGF3/4/19/CCND1 Amplification Mediated Gefitinib Resistance in NSCLC.",
      "journal": "Frontiers in pharmacology",
      "year": 2022,
      "pmid": "35814257",
      "doi": "10.3389/fphar.2022.918317",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35814257/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21567063",
      "type": "publication",
      "title": "The effect of fgf-3 int-2 on growth and transformation of mcf-10a normal human mammary epithelial-cells is distinct from fgf-1 and fgf-2.",
      "journal": "International journal of oncology",
      "year": 1994,
      "pmid": "21567063",
      "doi": "10.3892/ijo.4.6.1365",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21567063/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:2878090",
      "type": "publication",
      "title": "A preferred region for integration of Friend murine leukemia virus in hematopoietic neoplasms is closely linked to the Int-2 oncogene.",
      "journal": "Journal of virology",
      "year": 1986,
      "pmid": "2878090",
      "doi": "10.1128/JVI.60.3.1156-1158.1986",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2878090/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
