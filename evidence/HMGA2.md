# HMGA2 — evidence as a cancer driver

HMGA2 (HGNC:5009, high mobility group AT-hook 2, previously HMGIC, 12q14.3) is a small non-histone chromatin architectural protein. It is an oncogene, and the way it is activated is unusually specific: a breakpoint in intron 3 separates the three exons encoding the AT-hook DNA-binding domains from the 3'UTR, and the 3'UTR is what carries the let-7 microRNA sites that normally keep the protein switched off. Lose the 3'UTR — by translocation, by fusion to any of many partners, or by truncation — and an intact, functional HMGA2 protein is expressed at levels it should never reach. **This is a structural event, not a point mutation.** In adult solid tumours exactly one event is reported for HMGA2, `disruption`, and on this evidence that is the right call and a well-targeted one. In paediatric cancers four events are reported, of which hotspot and missense have no oncological basis at all — the HMGA2 point-mutation literature is about constitutional short stature, not cancer, and it describes loss of function.

**Verdict:** `established` · **Reviewed:** 2026-12-02

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 6 of 32 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence)

The mechanism is documented end to end. Chromosomal translocations previously associated with human tumours disrupt let-7-directed repression of HMGA2, and that disruption alone promotes anchorage-independent growth — demonstrating that losing microRNA repression of an oncogene is itself a route to transformation [PMID:17322030](https://pubmed.ncbi.nlm.nih.gov/17322030/). Structurally, rearrangements of 12q13-15 are frequent in benign mesenchymal and epithelial tumours, HMGA2 is the most common target in that region, and in the majority of cases the rearrangement fuses the **first three exons** of HMGA2 to a translocation partner [PMID:12118328](https://pubmed.ncbi.nlm.nih.gov/12118328/). The consequence is dose: in lipomas carrying the t(3;12), HMGA2-LPP fusion transcripts were measured at 591-fold the level of full-length HMGA2 transcripts in lipomas without the fusion [PMID:16375854](https://pubmed.ncbi.nlm.nih.gov/16375854/).

The scope caveat has to be stated because a reader will otherwise assume more than the evidence gives. The large body of HMGA2 rearrangement work is in **benign** mesenchymal tumours — lipoma, uterine leiomyoma, pleomorphic adenoma. In frank malignancy the evidence is thinner and more recent: a relapsed dedifferentiated liposarcoma carried a novel in-frame HMGA2::KITLG fusion with the HMGA2 breakpoint in intron 3, described there as a commonly observed location for HMGA2 rearrangements; the fusion was absent from the primary tumour and present only at relapse, implicating it in progression [PMID:37698344](https://pubmed.ncbi.nlm.nih.gov/37698344/).

### Haematological — ONCO (moderate confidence)

No panel in this repository lists HMGA2 in the haematological group, but the literature does, and what it describes is the same lesion as in mesenchymal tumours: loss of the let-7-containing 3'UTR. Six patients with myeloid neoplasia and dysplastic features carrying translocations or an inversion of 12q13-15 all had breaks within or very close to HMGA2 with consequent overexpression, and two of them expressed truncated transcripts made of HMGA2 exons 1-2 or 1-3 spliced to intron-derived sequence that were absent from controls [PMID:15618963](https://pubmed.ncbi.nlm.nih.gov/15618963/). The modern form of that finding is submicroscopic rather than cytogenetic: array CGH plus SNP genotyping found acquired 12q14.3 deletions removing most of the non-coding part of exon 5 together with the MIRLET7 binding sites in the HMGA2 3'UTR in 11% of patients with myelofibrosis or MPN in accelerated/blast phase, absent from polycythaemia vera and essential thrombocythaemia, concentrated in CALR- and ASXL1-co-mutated myelofibrosis, and associated with both higher HMGA2 transcript levels and a higher frequency of blast-phase evolution [PMID:39715853](https://pubmed.ncbi.nlm.nih.gov/39715853/). So 3'UTR truncation is reported in myeloid neoplasms on its own terms, not borrowed from the benign mesenchymal literature, and it marks the aggressive end of the disease.

The functional work matches the structural work. A 3'UTR-truncated Hmga2 cDNA by itself causes MPN-like haematopoiesis in mice by conferring a clonal growth advantage at the level of the HSC [PMID:21460244](https://pubmed.ncbi.nlm.nih.gov/21460244/); crossed onto JAK2V617F, the same ΔHmga2 allele gives more severe leukocytosis, anaemia and splenomegaly and shortened survival, with the advantage again mapping to the stem cell in serial transplants [PMID:29296743](https://pubmed.ncbi.nlm.nih.gov/29296743/), and an independent Jak2V617F knock-in model has Hmga2 driving myelofibrosis through TGF-β1 and Cxcl12 [PMID:28637665](https://pubmed.ncbi.nlm.nih.gov/28637665/). The human correlative evidence runs alongside: HMGA2 is dysregulated and overexpressed in myelofibrosis with myeloid metaplasia [PMID:14603445](https://pubmed.ncbi.nlm.nih.gov/14603445/); it is overexpressed in 19.2% of 151 MPN patients, with repressed let-7a and a greater propensity for major thrombotic events [PMID:28057739](https://pubmed.ncbi.nlm.nih.gov/28057739/); and high HMGA2 expression independently predicts a lower complete remission rate and worse overall and relapse-free survival in AML, across an RNA-seq discovery set of 430, a qPCR training cohort of 358 and a 260-sample NCRI AML17 validation cohort [PMID:30061630](https://pubmed.ncbi.nlm.nih.gov/30061630/). Lymphoid disease is thinner but not empty: human HMGA2 under the VH promoter/Eμ enhancer gives mice a precursor T-ALL-like disease [PMID:25014774](https://pubmed.ncbi.nlm.nih.gov/25014774/), a truncated HMGI-C transgene gives NK-cell lymphomas [PMID:11427729](https://pubmed.ncbi.nlm.nih.gov/11427729/), and a 12q13 translocation involving HMGI-C was reported in Richter transformation of a CLL [PMID:10812175](https://pubmed.ncbi.nlm.nih.gov/10812175/).

Three findings hold the confidence at moderate rather than high, and they were looked for deliberately. HMGA2 is a normal fetal and stress haematopoietic stem cell gene — it promotes long-term engraftment and myeloerythroid differentiation of human HSPCs [PMID:30808686](https://pubmed.ncbi.nlm.nih.gov/30808686/) — so over-expression reactivates a physiological self-renewal programme rather than being intrinsically neoplastic. Truncated HMGA2 clones demonstrably expand in humans without malignancy: lentivector cryptic splicing into HMGA2 raised the share of CD34+ clones expressing a truncated protein in X-linked SCID gene therapy [PMID:35764638](https://pubmed.ncbi.nlm.nih.gov/35764638/). And in MDS taken as a whole, HMGA2 expression showed no association with established prognostic scores or survival, with the prognostic signal sitting on the let-7 members instead [PMID:41732810](https://pubmed.ncbi.nlm.nih.gov/41732810/). No large myeloid sequencing cohort calls HMGA2 a driver gene, and nothing found here meets the `treatment` bar: the AML work is a prognostic test, not a therapy-selecting or resistance biomarker, and every HMGA2-directed agent in the haematological literature is preclinical.

**HMGA1 was kept separate on purpose.** The older literature publishes HMGA2 as HMGIC/HMGI-C and HMGA1 as HMGIY, and the two have confusingly parallel phenotypes — transgenic mice overexpressing wild-type **HMGA1** also develop NK-cell lymphomas [PMID:15735694](https://pubmed.ncbi.nlm.nih.gov/15735694/), which is a different gene's result and is not counted in the paragraphs above. Every claim above was checked back to a paper whose gene is HMGA2 (12q14.3) or its HMGIC/HMGI-C alias.

### Paediatric — ONCO (low confidence)

The paediatric evidence this review located is a single case: whole-genome SNP genotyping of a paediatric sclerosing rhabdomyosarcoma found a 12q13-15 amplification in which the two amplified target genes were MDM2 and HMGA2, with CDK4 excluded — an amplicon structure the authors note had until then been described only in well-differentiated and dedifferentiated liposarcoma, and whose significance for that entity they explicitly leave open [PMID:19454362](https://pubmed.ncbi.nlm.nih.gov/19454362/). No paediatric cohort establishing recurrent HMGA2 rearrangement or amplification was found. `ONCO` is almost certainly the right direction by extension from adult mesenchymal tumours, but it is an extension, not a paediatric finding.

## Events

### disruption — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Translocations associated with human tumours disrupt let-7 repression of HMGA2, and that disruption alone promotes anchorage-independent growth. *Science* 2007 — [PMID:17322030](https://pubmed.ncbi.nlm.nih.gov/17322030/)
- The majority of 12q13-15 rearrangements fuse the first three exons of HMGA2 to a variety of partners; HMGA2 is the commonest target in the region. *International Journal of Oncology* 2002 — [PMID:12118328](https://pubmed.ncbi.nlm.nih.gov/12118328/)
- HMGA2-LPP fusion transcripts reach 591-fold the level of full-length HMGA2 in lipomas without the fusion. *Biochemical and Biophysical Research Communications* 2006 — [PMID:16375854](https://pubmed.ncbi.nlm.nih.gov/16375854/)
- A novel HMGA2::KITLG fusion with an intron 3 breakpoint appeared only at relapse in a dedifferentiated liposarcoma. *Genes, Chromosomes & Cancer* 2024 — [PMID:37698344](https://pubmed.ncbi.nlm.nih.gov/37698344/)

**Refuting**

- None found.

This is the right event for this gene and it is the only one reported in adult solid tumours. The direction is `supporting` without qualification; the confidence is `moderate` rather than `high` only because the large, replicated cohorts are in benign mesenchymal tumours and the malignant adult solid evidence is a small number of reports. One practical implication for the maintainers: the functionally meaningful breakpoint is intronic (intron 3), separating the coding exons from the 3'UTR, so a disruption call that requires a coding-sequence break, or that treats a 3'UTR-only breakpoint as non-coding and therefore uninteresting, will miss the canonical lesion.

### amplification — mixed (low)

Groups: paediatric

**Supporting**

- A paediatric sclerosing rhabdomyosarcoma carried a 12q13-15 amplification whose two amplified targets were MDM2 and HMGA2. *Human Pathology* 2009 — [PMID:19454362](https://pubmed.ncbi.nlm.nih.gov/19454362/)
- HMGA2 is co-amplified with MDM2 in well-differentiated and dedifferentiated liposarcoma. *Genes, Chromosomes & Cancer* 2021 — [PMID:33111425](https://pubmed.ncbi.nlm.nih.gov/33111425/)

**Refuting**

- In 32 dedifferentiated and 5 well-differentiated liposarcomas, an MDM2 amplification level more than twice that of HMGA2 was strongly associated with **poor** overall and distant metastasis-free survival — the relative driver of outcome is MDM2, with higher HMGA2 on the better-prognosis side. *Genes, Chromosomes & Cancer* 2021 — [PMID:33111425](https://pubmed.ncbi.nlm.nih.gov/33111425/)

The one study is cited on both sides deliberately. HMGA2 copy gain is real and reproducible in 12q13-15-amplified tumours, so the event occurs — but it occurs because HMGA2 sits inside an amplicon anchored on MDM2, and within that amplicon the prognostic signal belongs to MDM2 rather than to HMGA2. An HMGA2 amplification call in such a tumour is at serious risk of being a co-amplification passenger call for a neighbour that is already being reported in its own right. The paediatric support is a single case whose authors call for further study of whether the finding is even specific to the entity.

### hotspot — untested (moderate)

Groups: paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No recurrent somatic coding hotspot in HMGA2 has been reported in any tumour type. PubMed title searches for HMGA2 with hotspot, point mutation, missense or mutation return seven papers in total, and none of them describes a recurrent somatic position in cancer.

### missense — refuting (moderate)

Groups: paediatric

**Supporting**

- None found.

**Refuting**

- The oncogenic lesion requires an **intact** AT-hook coding region escaping let-7 repression, which a coding missense does not produce. *Science* 2007 — [PMID:17322030](https://pubmed.ncbi.nlm.nih.gov/17322030/)
- The characterised HMGA2 small-variant literature is constitutional, not oncological, and loss-of-function: a splicing mutation causing HMGA2 haploinsufficiency produces a Silver-Russell syndrome phenotype in a familial case. *Journal of Human Genetics* 2015 — [PMID:25809938](https://pubmed.ncbi.nlm.nih.gov/25809938/)
- Direct sequencing of HMGA2 coding regions and exon-intron boundaries in 105 patients was done to explain **growth deficiency**, and 12q14 microdeletion patients with HMGA2 haploinsufficiency have proportionate short stature. *European Journal of Endocrinology* 2011 — [PMID:21803798](https://pubmed.ncbi.nlm.nih.gov/21803798/)

This is the clearest false flag in the file, and it is a mechanistic error rather than a gap in evidence. HMGA2 is oncogenic by over-expression of an intact protein; every characterised small variant in the gene reduces HMGA2 function and causes short stature, which is the opposite phenotype in the opposite direction. Reporting a somatic HMGA2 missense as an oncogenic driver would be reporting the wrong kind of event for this gene.

## Evidence against

Searched deliberately. PubMed was queried for HMGA2 with fusion, rearrangement and LPP; with liposarcoma; with hotspot, point mutation, missense and mutation; and with paediatric tumour types. No publication arguing that HMGA2 rearrangement is not a driver, or that the let-7 mechanism is an artefact, was found; the mechanism has direct functional support (PMID:17322030) rather than resting on a recurrence p-value, so the standard significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply to it.

Two real negatives did come out of the search. The first is the amplification confound: within the 12q13-15 amplicon the outcome signal belongs to MDM2 (PMID:33111425). The second is the point-mutation question, where the search result is itself the finding — asking PubMed for HMGA2 mutations returns growth-disorder genetics (Silver-Russell syndrome, isolated GH deficiency, 12q14 microdeletion syndrome), all loss of function, all constitutional (PMID:25809938, PMID:21803798). That is not merely an absence of oncological evidence; it is positive evidence that small variants in this gene do something else entirely.

## Sources

Sources 1-9 were resolved through PubMed on 2026-12-02; the haematological sources 10-24 on 2026-12-07. Titles, journals, years and DOIs are as the API returned them. PMID:12118328 has no DOI in the PubMed record. Source 24 is about **HMGA1**, a different gene, and is listed only to mark where that literature was set aside.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Disrupting the pairing between let-7 and Hmga2 enhances oncogenic transformation *Science* | 2007 | [PMID:17322030](https://pubmed.ncbi.nlm.nih.gov/17322030/) · [doi](https://doi.org/10.1126/science.1137999) |
| 2 | Fusion of RDC1 with HMGA2 in lipomas as the result of chromosome aberrations involving 2q35-37 and 12q13-15 *International Journal of Oncology* | 2002 | [PMID:12118328](https://pubmed.ncbi.nlm.nih.gov/12118328/) · no DOI in record |
| 3 | Overexpression of HMGA2-LPP fusion transcripts promotes expression of the alpha 2 type XI collagen gene *Biochemical and Biophysical Research Communications* | 2006 | [PMID:16375854](https://pubmed.ncbi.nlm.nih.gov/16375854/) · [doi](https://doi.org/10.1016/j.bbrc.2005.12.042) |
| 4 | A novel HMGA2::KITLG fusion in a dedifferentiated liposarcoma with amplification of MDM2 and HMGA2 *Genes, Chromosomes & Cancer* | 2024 | [PMID:37698344](https://pubmed.ncbi.nlm.nih.gov/37698344/) · [doi](https://doi.org/10.1002/gcc.23200) |
| 5 | Prognostic significance of the MDM2/HMGA2 ratio and histological tumor grade in dedifferentiated liposarcoma *Genes, Chromosomes & Cancer* | 2021 | [PMID:33111425](https://pubmed.ncbi.nlm.nih.gov/33111425/) · [doi](https://doi.org/10.1002/gcc.22899) |
| 6 | SNP genotyping of a sclerosing rhabdomyosarcoma: reveals highly aneuploid profile and a specific MDM2/HMGA2 amplification *Human Pathology* | 2009 | [PMID:19454362](https://pubmed.ncbi.nlm.nih.gov/19454362/) · [doi](https://doi.org/10.1016/j.humpath.2009.01.021) |
| 7 | A splicing mutation of the HMGA2 gene is associated with Silver-Russell syndrome phenotype *Journal of Human Genetics* | 2015 | [PMID:25809938](https://pubmed.ncbi.nlm.nih.gov/25809938/) · [doi](https://doi.org/10.1038/jhg.2015.29) |
| 8 | Isolated GH deficiency: mutation screening and copy number analysis of HMGA2 and CDK6 genes *European Journal of Endocrinology* | 2011 | [PMID:21803798](https://pubmed.ncbi.nlm.nih.gov/21803798/) · [doi](https://doi.org/10.1530/EJE-11-0478) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | Disruption and aberrant expression of HMGA2 as a consequence of diverse chromosomal translocations in myeloid malignancies *Leukemia* | 2005 | [PMID:15618963](https://pubmed.ncbi.nlm.nih.gov/15618963/) · [doi](https://doi.org/10.1038/sj.leu.2403605) |
| 11 | 3'UTR-truncated Hmga2 cDNA causes MPN-like hematopoiesis by conferring a clonal growth advantage at the level of HSC in mice *Blood* | 2011 | [PMID:21460244](https://pubmed.ncbi.nlm.nih.gov/21460244/) · [doi](https://doi.org/10.1182/blood-2011-02-334425) |
| 12 | HMGA2 overexpression with specific chromosomal abnormalities predominate in CALR and ASXL1 mutated myelofibrosis *Leukemia* | 2025 | [PMID:39715853](https://pubmed.ncbi.nlm.nih.gov/39715853/) · [doi](https://doi.org/10.1038/s41375-024-02496-0) |
| 13 | Hmga2 collaborates with JAK2V617F in the development of myeloproliferative neoplasms *Blood advances* | 2017 | [PMID:29296743](https://pubmed.ncbi.nlm.nih.gov/29296743/) · [doi](https://doi.org/10.1182/bloodadvances.2017004457) |
| 14 | Hmga2 promotes the development of myelofibrosis in Jak2(V617F) knockin mice by enhancing TGF-β1 and Cxcl12 pathways *Blood* | 2017 | [PMID:28637665](https://pubmed.ncbi.nlm.nih.gov/28637665/) · [doi](https://doi.org/10.1182/blood-2016-12-757344) |
| 15 | Dysregulation and overexpression of HMGA2 in myelofibrosis with myeloid metaplasia *Genes, chromosomes & cancer* | 2004 | [PMID:14603445](https://pubmed.ncbi.nlm.nih.gov/14603445/) · [doi](https://doi.org/10.1002/gcc.10297) |
| 16 | Aberrant let7a/HMGA2 signaling activity with unique clinical phenotype in JAK2-mutated myeloproliferative neoplasms *Haematologica* | 2017 | [PMID:28057739](https://pubmed.ncbi.nlm.nih.gov/28057739/) · [doi](https://doi.org/10.3324/haematol.2016.154385) |
| 17 | High expression of HMGA2 independently predicts poor clinical outcomes in acute myeloid leukemia *Blood cancer journal* | 2018 | [PMID:30061630](https://pubmed.ncbi.nlm.nih.gov/30061630/) · [doi](https://doi.org/10.1038/s41408-018-0103-6) |
| 18 | Human HMGA2 protein overexpressed in mice induces precursor T-cell lymphoblastic leukemia *Blood cancer journal* | 2014 | [PMID:25014774](https://pubmed.ncbi.nlm.nih.gov/25014774/) · [doi](https://doi.org/10.1038/bcj.2014.46) |
| 19 | Onset of natural killer cell lymphomas in transgenic mice carrying a truncated HMGI-C gene by the chronic stimulation of the IL-2 and IL-15 pathway *Proceedings of the National Academy of Sciences of the United States of America* | 2001 | [PMID:11427729](https://pubmed.ncbi.nlm.nih.gov/11427729/) · [doi](https://doi.org/10.1073/pnas.141224998) |
| 20 | A 12q13 translocation involving the HMGI-C gene in richter transformation of a chronic lymphocytic leukemia *Cancer genetics and cytogenetics* | 2000 | [PMID:10812175](https://pubmed.ncbi.nlm.nih.gov/10812175/) · [doi](https://doi.org/10.1016/s0165-4608(99)00205-8) |
| 21 | Deciphering the role of HMGA2 and let-7 microRNAs in myelodysplastic neoplasms with bone marrow fibrosis *Leukemia & lymphoma* | 2026 | [PMID:41732810](https://pubmed.ncbi.nlm.nih.gov/41732810/) · [doi](https://doi.org/10.1080/10428194.2026.2631111) |
| 22 | Lentivector cryptic splicing mediates increase in CD34+ clones expressing truncated HMGA2 in human X-linked severe combined immunodeficiency *Nature communications* | 2022 | [PMID:35764638](https://pubmed.ncbi.nlm.nih.gov/35764638/) · [doi](https://doi.org/10.1038/s41467-022-31344-x) |
| 23 | HMGA2 promotes long-term engraftment and myeloerythroid differentiation of human hematopoietic stem and progenitor cells *Blood advances* | 2019 | [PMID:30808686](https://pubmed.ncbi.nlm.nih.gov/30808686/) · [doi](https://doi.org/10.1182/bloodadvances.2018023986) |
| 24 | Transgenic mice overexpressing the wild-type form of the HMGA1 gene develop mixed growth hormone/prolactin cell pituitary adenomas and natural killer cell lymphomas *Oncogene* | 2005 | [PMID:15735694](https://pubmed.ncbi.nlm.nih.gov/15735694/) · [doi](https://doi.org/10.1038/sj.onc.1208501) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "HMGA2",
  "hgnc_id": "HGNC:5009",
  "aliases": [
    "HMGIC",
    "HMGI-C",
    "BABL",
    "LIPO",
    "SRS5",
    "STQTL9"
  ],
  "aliases_source": "NCBI Gene GeneID:8091 \"Also known as\" (E-utilities esummary), read 2026-12-07",
  "generated": "2026-12-02",
  "verdict": "established",
  "summary": "HMGA2 is an established oncogene activated by a structural event: an intron 3 breakpoint separates its AT-hook coding exons from the let-7-containing 3'UTR, so an intact protein escapes microRNA repression and is massively over-expressed. Adult solid reporting flags disruption alone, which is exactly right; the paediatric missense event is mechanistically backwards, since every characterised HMGA2 small variant is a loss-of-function allele causing short stature, not cancer.",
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
        "lipoma",
        "uterine leiomyoma",
        "pleomorphic adenoma",
        "well-differentiated and dedifferentiated liposarcoma"
      ],
      "note": "Rearrangement that removes the let-7-targeted 3'UTR leaves an intact AT-hook protein over-expressed by orders of magnitude and is sufficient for anchorage-independent growth; the replicated cohorts are benign mesenchymal tumours, with malignant evidence concentrated in liposarcoma."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "myelofibrosis",
        "myeloproliferative neoplasms in accelerated/blast phase",
        "myeloid neoplasms with 12q13-15 rearrangement",
        "acute myeloid leukaemia",
        "T-cell acute lymphoblastic leukaemia"
      ],
      "note": "The same lesion as in mesenchymal tumours is reported in myeloid neoplasms: 12q13-15 translocations producing truncated HMGA2 exon 1-2/1-3 transcripts in myelodysplasia, and acquired submicroscopic 12q14.3 deletions that remove the MIRLET7 sites of the 3'UTR in 11% of myelofibrosis and MPN accelerated/blast phase, enriched in CALR- and ASXL1-mutated myelofibrosis and associated with blast-phase evolution; 3'UTR-truncated Hmga2 alone causes MPN-like haematopoiesis in mice and worsens JAK2V617F disease, and high HMGA2 independently predicts poor outcome in AML. Confidence is moderate rather than high because the human evidence is largely expression-based, no myeloid sequencing cohort calls HMGA2 a driver gene, HMGA2 is a normal fetal and stress HSC self-renewal gene, and truncated-HMGA2 clones can expand in humans without malignancy."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "sclerosing rhabdomyosarcoma"
      ],
      "note": "The only paediatric evidence located is a single sclerosing rhabdomyosarcoma with an MDM2-HMGA2 12q13-15 amplicon whose entity-specificity the authors leave open; the ONCO direction is an extension from adult mesenchymal tumours rather than a paediatric finding."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:17322030",
        "PMID:12118328",
        "PMID:16375854",
        "PMID:37698344"
      ],
      "refuting": [],
      "note": "The canonical and functionally demonstrated HMGA2 lesion: an intron 3 break fusing the first three exons to a partner, removing let-7 repression and raising transcript levels several hundred-fold. Confidence is moderate only because the replicated cohorts are benign mesenchymal tumours. Note that the breakpoint is intronic, so callers requiring a coding-sequence break will miss it."
    },
    {
      "event": "amplification",
      "groups": [
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:19454362",
        "PMID:33111425"
      ],
      "refuting": [
        "PMID:33111425"
      ],
      "note": "HMGA2 copy gain is reproducible but occurs inside an MDM2-anchored 12q13-15 amplicon, and within that amplicon the prognostic signal tracks MDM2, with higher relative HMGA2 on the better-prognosis side - so an HMGA2 amplification call risks being a co-amplification passenger report for a neighbour already reported in its own right. The paediatric support is one case."
    },
    {
      "event": "hotspot",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic coding hotspot in HMGA2 has been reported in any tumour type; title searches for HMGA2 with hotspot, point mutation, missense or mutation return seven papers and none describes one."
    },
    {
      "event": "missense",
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:17322030",
        "PMID:25809938",
        "PMID:21803798"
      ],
      "note": "Mechanistically backwards for this gene: HMGA2 is oncogenic through over-expression of an intact AT-hook protein that has escaped let-7 repression, while every characterised HMGA2 small variant is a constitutional loss-of-function allele causing short stature (Silver-Russell syndrome, isolated GH deficiency, 12q14 microdeletion)."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 6 of 32 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries",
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
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "",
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
      "detail": "",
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
      "id": "PMID:17322030",
      "type": "publication",
      "title": "Disrupting the pairing between let-7 and Hmga2 enhances oncogenic transformation.",
      "journal": "Science (New York, N.Y.)",
      "year": 2007,
      "pmid": "17322030",
      "doi": "10.1126/science.1137999",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17322030/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:12118328",
      "type": "publication",
      "title": "Fusion of RDC1 with HMGA2 in lipomas as the result of chromosome aberrations involving 2q35-37 and 12q13-15.",
      "journal": "International journal of oncology",
      "year": 2002,
      "pmid": "12118328",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12118328/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16375854",
      "type": "publication",
      "title": "Overexpression of HMGA2-LPP fusion transcripts promotes expression of the alpha 2 type XI collagen gene.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2006,
      "pmid": "16375854",
      "doi": "10.1016/j.bbrc.2005.12.042",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16375854/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:37698344",
      "type": "publication",
      "title": "A novel HMGA2::KITLG fusion in a dedifferentiated liposarcoma with amplification of MDM2 and HMGA2.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2024,
      "pmid": "37698344",
      "doi": "10.1002/gcc.23200",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37698344/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33111425",
      "type": "publication",
      "title": "Prognostic significance of the MDM2/HMGA2 ratio and histological tumor grade in dedifferentiated liposarcoma.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2021,
      "pmid": "33111425",
      "doi": "10.1002/gcc.22899",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33111425/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:19454362",
      "type": "publication",
      "title": "SNP genotyping of a sclerosing rhabdomyosarcoma: reveals highly aneuploid profile and a specific MDM2/HMGA2 amplification.",
      "journal": "Human pathology",
      "year": 2009,
      "pmid": "19454362",
      "doi": "10.1016/j.humpath.2009.01.021",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19454362/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25809938",
      "type": "publication",
      "title": "A splicing mutation of the HMGA2 gene is associated with Silver-Russell syndrome phenotype.",
      "journal": "Journal of human genetics",
      "year": 2015,
      "pmid": "25809938",
      "doi": "10.1038/jhg.2015.29",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25809938/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21803798",
      "type": "publication",
      "title": "Isolated GH deficiency: mutation screening and copy number analysis of HMGA2 and CDK6 genes.",
      "journal": "European journal of endocrinology",
      "year": 2011,
      "pmid": "21803798",
      "doi": "10.1530/EJE-11-0478",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21803798/",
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
      "id": "PMID:15618963",
      "type": "publication",
      "title": "Disruption and aberrant expression of HMGA2 as a consequence of diverse chromosomal translocations in myeloid malignancies.",
      "journal": "Leukemia",
      "year": 2005,
      "pmid": "15618963",
      "doi": "10.1038/sj.leu.2403605",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15618963/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:21460244",
      "type": "publication",
      "title": "3'UTR-truncated Hmga2 cDNA causes MPN-like hematopoiesis by conferring a clonal growth advantage at the level of HSC in mice.",
      "journal": "Blood",
      "year": 2011,
      "pmid": "21460244",
      "doi": "10.1182/blood-2011-02-334425",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21460244/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:39715853",
      "type": "publication",
      "title": "HMGA2 overexpression with specific chromosomal abnormalities predominate in CALR and ASXL1 mutated myelofibrosis.",
      "journal": "Leukemia",
      "year": 2025,
      "pmid": "39715853",
      "doi": "10.1038/s41375-024-02496-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39715853/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:29296743",
      "type": "publication",
      "title": "Hmga2 collaborates with JAK2V617F in the development of myeloproliferative neoplasms.",
      "journal": "Blood advances",
      "year": 2017,
      "pmid": "29296743",
      "doi": "10.1182/bloodadvances.2017004457",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29296743/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:28637665",
      "type": "publication",
      "title": "Hmga2 promotes the development of myelofibrosis in Jak2(V617F) knockin mice by enhancing TGF-β1 and Cxcl12 pathways.",
      "journal": "Blood",
      "year": 2017,
      "pmid": "28637665",
      "doi": "10.1182/blood-2016-12-757344",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28637665/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:14603445",
      "type": "publication",
      "title": "Dysregulation and overexpression of HMGA2 in myelofibrosis with myeloid metaplasia.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2004,
      "pmid": "14603445",
      "doi": "10.1002/gcc.10297",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14603445/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:28057739",
      "type": "publication",
      "title": "Aberrant let7a/HMGA2 signaling activity with unique clinical phenotype in JAK2-mutated myeloproliferative neoplasms.",
      "journal": "Haematologica",
      "year": 2017,
      "pmid": "28057739",
      "doi": "10.3324/haematol.2016.154385",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28057739/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:30061630",
      "type": "publication",
      "title": "High expression of HMGA2 independently predicts poor clinical outcomes in acute myeloid leukemia.",
      "journal": "Blood cancer journal",
      "year": 2018,
      "pmid": "30061630",
      "doi": "10.1038/s41408-018-0103-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30061630/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:25014774",
      "type": "publication",
      "title": "Human HMGA2 protein overexpressed in mice induces precursor T-cell lymphoblastic leukemia.",
      "journal": "Blood cancer journal",
      "year": 2014,
      "pmid": "25014774",
      "doi": "10.1038/bcj.2014.46",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25014774/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:11427729",
      "type": "publication",
      "title": "Onset of natural killer cell lymphomas in transgenic mice carrying a truncated HMGI-C gene by the chronic stimulation of the IL-2 and IL-15 pathway.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2001,
      "pmid": "11427729",
      "doi": "10.1073/pnas.141224998",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11427729/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:10812175",
      "type": "publication",
      "title": "A 12q13 translocation involving the HMGI-C gene in richter transformation of a chronic lymphocytic leukemia.",
      "journal": "Cancer genetics and cytogenetics",
      "year": 2000,
      "pmid": "10812175",
      "doi": "10.1016/s0165-4608(99)00205-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10812175/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:41732810",
      "type": "publication",
      "title": "Deciphering the role of HMGA2 and let-7 microRNAs in myelodysplastic neoplasms with bone marrow fibrosis.",
      "journal": "Leukemia & lymphoma",
      "year": 2026,
      "pmid": "41732810",
      "doi": "10.1080/10428194.2026.2631111",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41732810/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:35764638",
      "type": "publication",
      "title": "Lentivector cryptic splicing mediates increase in CD34+ clones expressing truncated HMGA2 in human X-linked severe combined immunodeficiency.",
      "journal": "Nature communications",
      "year": 2022,
      "pmid": "35764638",
      "doi": "10.1038/s41467-022-31344-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35764638/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:30808686",
      "type": "publication",
      "title": "HMGA2 promotes long-term engraftment and myeloerythroid differentiation of human hematopoietic stem and progenitor cells.",
      "journal": "Blood advances",
      "year": 2019,
      "pmid": "30808686",
      "doi": "10.1182/bloodadvances.2018023986",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30808686/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:15735694",
      "type": "publication",
      "title": "Transgenic mice overexpressing the wild-type form of the HMGA1 gene develop mixed growth hormone/prolactin cell pituitary adenomas and natural killer cell lymphomas.",
      "journal": "Oncogene",
      "year": 2005,
      "pmid": "15735694",
      "doi": "10.1038/sj.onc.1208501",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15735694/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
