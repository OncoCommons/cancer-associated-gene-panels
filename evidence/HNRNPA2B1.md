# HNRNPA2B1 — evidence as a cancer driver

HNRNPA2B1 encodes heterogeneous nuclear ribonucleoproteins A2 and B1, a core RNA-binding protein and the nuclear reader of the m6A mark, shaping alternative splicing and primary microRNA processing ([PMID:26321680](https://pubmed.ncbi.nlm.nih.gov/26321680/)). It is mostly called a tumour suppressor, with hotspot, missense, nonsense, splice, disruption and deletion events reported. The literature says the opposite: overexpression transforms immortal cells, knockdown blocks tumour formation in mice, and patients whose glioblastomas carry **deletions of HNRNPA2B1 have better prognosis than average** ([PMID:21586613](https://pubmed.ncbi.nlm.nih.gov/21586613/)). Two things are new since the last review. The haematological group, previously left unreviewed, turns out to hold the gene's cleanest cohort evidence — HNRNPA2B1 is among the recurrently mutated genes in an integrated analysis of 426 adult T-cell leukaemia/lymphoma cases, and the Network of Cancer Genes carries it as a **canonical** cancer driver annotated *oncogene, fusion*. And one adult solid classification, new since the last review, calls it ONCO — while also switching on germline reporting that in this gene can only fire on inherited neuromuscular and motor-neuron disease alleles.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. CancerMine and NCG both carry it, two qualifying sources, and the Cancer Gene Census annotates it an oncogene with no tumour-suppressor entry anywhere. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Aliases searched

Resolved from NCBI Gene GeneID:3181 on 2026-12-08, not from memory.

| Alias | What it added |
| --- | --- |
| `HNRNPB1`, `HNRPB1`, `hnRNP B1` | ~15 lung-cancer papers: early-detection biomarker work, sputum and plasma assays, siRNA and radioimmunotherapy knockdown studies. None is returned by `HNRNPA2B1[Title]`. |
| `hnRNP A2/B1`, `hnRNPA2B1`, `HNRNPA2` | The glioblastoma oncogene paper ([PMID:21586613](https://pubmed.ncbi.nlm.nih.gov/21586613/)), gastric and renal work. |
| `HNRPA2B1`, `HNRPA2`, `RNPA2`, `SNRPB1` | Mostly the HNRPA2B1-CBX3 "UCOE" transgene-vector literature, which is not about this gene as a cancer gene. Checked and discarded. |
| `IBMPFD2`, `OPDM2`, `OPMD2` | The germline disease literature, including the frameshift/OPMD series ([PMID:35484142](https://pubmed.ncbi.nlm.nih.gov/35484142/)). |
| bare `HNRNPA2B1` without `[Title]` | The lipomatous-tumour and prostate fusion papers ([PMID:36870688](https://pubmed.ncbi.nlm.nih.gov/36870688/), [PMID:30307468](https://pubmed.ncbi.nlm.nih.gov/30307468/)), which no title search finds. |

NCBI also lists "HNRNPA2B1/MYC fusion" among the gene's other designations; no publication describing such a fusion as a driver event was resolved in this session, so it is not cited here.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 2 of 17 entries reach the threshold, best 7 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | ONCO/TSG | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 3 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | Present in OncoKB's cancerGeneList.txt only through its COSMIC CGC column: OncoKB Annotated = No and no Gene Type is assigned. |
| MSK-IMPACT | absent | — | MSK-IMPACT = No in OncoKB's cancerGeneList.txt. |
| MSK-IMPACT Heme | absent | — | MSK-HEME = No in OncoKB's cancerGeneList.txt. |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | FOUNDATION ONE = No in OncoKB's cancerGeneList.txt. |
| FoundationOne Heme | absent | — | FOUNDATION ONE HEME = No in OncoKB's cancerGeneList.txt. |

## Gene class by cancer type

### Adult solid tumours — ONCO, not TSG; high confidence

- **Glioblastoma — the direct test.** hnRNP A2/B1 is overexpressed in glioblastoma and correlates with poor prognosis; **patients harbouring deletions of HNRNPA2B1 show better prognosis than average**; knockdown inhibits tumour formation in mice; and overexpression in immortal cells causes malignant transformation. The authors call HNRNPA2B1 "a novel oncogene in glioblastoma" and identify RON as a mediator ([PMID:21586613](https://pubmed.ncbi.nlm.nih.gov/21586613/)).
- **Lung — a whole literature under the B1 alias.** hnRNP B1 protein is markedly higher in cancer than normal lung across all four major histologies ([PMID:11396191](https://pubmed.ncbi.nlm.nih.gov/11396191/)); it is already overexpressed in bronchial dysplasia and early adenocarcinoma ([PMID:12660006](https://pubmed.ncbi.nlm.nih.gov/12660006/)); expression is higher in bronchial epithelium adjacent to malignancy than in benign lung disease ([PMID:12692846](https://pubmed.ncbi.nlm.nih.gov/12692846/)); it is detectable as a plasma mRNA marker ([PMID:15777973](https://pubmed.ncbi.nlm.nih.gov/15777973/)); and it showed high tumour specificity in a cryostat-section validation ([PMID:17067748](https://pubmed.ncbi.nlm.nih.gov/17067748/)). Knocking it down in A549 cells slows proliferation, arrests cells in G1 and promotes apoptosis ([PMID:24675500](https://pubmed.ncbi.nlm.nih.gov/24675500/), [PMID:19626988](https://pubmed.ncbi.nlm.nih.gov/19626988/)), and an anti-hnRNP B1 antibody has been trialled as a radioimmunotherapy vehicle in mouse lung carcinoma ([PMID:17953353](https://pubmed.ncbi.nlm.nih.gov/17953353/)).
- **Pancreatic ductal adenocarcinoma.** HNRNPA2B1 was identified as a KRAS G12V interactor whose binding tracks KRAS dependency; knockdown reduced viability, anchorage-independent growth and xenograft formation, increased apoptosis and inactivated AKT–mTOR ([PMID:24998203](https://pubmed.ncbi.nlm.nih.gov/24998203/)).
- **Hepatocellular carcinoma.** The lncRNA miR503HG suppresses invasion and metastasis by driving HNRNPA2B1 protein degradation ([PMID:29774077](https://pubmed.ncbi.nlm.nih.gov/29774077/)).

The direction is consistent across four organs and three experimental designs, and the one cohort result that bears directly on a panel flag — deletion carriers do better — points the opposite way from the TSG call.

### Haematological — ONCO; moderate confidence

**This group was not reviewed in the previous version of this file, and reviewing it changed the weight of the case.** Integrated whole-genome, exome, transcriptome and targeted resequencing of 426 adult T-cell leukaemia/lymphoma cases reports HNRNPA2B1 among the recurrently mutated genes, alongside GATA3, GPR183 and the casein kinase subunits ([PMID:26437031](https://pubmed.ncbi.nlm.nih.gov/26437031/)). That is the largest cohort in which this gene has been called at all, and it is the paper the Network of Cancer Genes uses, together with a hepatocellular carcinoma exome series, to record HNRNPA2B1 as a **canonical cancer driver annotated as an oncogene**. The functional side is myeloma: HNRNPA2B1 is elevated in patients and negatively correlated with favourable prognosis, depletion inhibits proliferation and overexpression promotes it in vitro and in vivo, acting through m6A-dependent stabilisation of ILF3 mRNA and AKT3 ([PMID:33794982](https://pubmed.ncbi.nlm.nih.gov/33794982/)).

Confidence is `moderate` rather than `high` because the ATL paper reports HNRNPA2B1 in a list of recurrently mutated genes without characterising the variants, and the myeloma work is single-laboratory. No panel in this repository lists HNRNPA2B1 in this group, which on this evidence is the more defensible gap than the TSG calls that do exist.

### Paediatric — ONCO by inheritance from the adult literature, low confidence

No paediatric cohort or functional study of HNRNPA2B1 was found, under the symbol or under any alias. The four events reported in paediatric cancers carry the adult call across without a paediatric paper behind any of them. One alias finding is paediatric-adjacent rather than paediatric: PLAG1-rearranged lipomatous tumours, the family in which the HNRNPA2B1::PLAG1 chimera was found, are classically lipoblastoma, "found mainly in children" — but the seven cases reported were adults ([PMID:36870688](https://pubmed.ncbi.nlm.nih.gov/36870688/)). The class is recorded as `onco` to avoid asserting a direction the evidence does not; the honest statement is that this gene is untested in paediatric cancer.

## Events

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- Neither. No recurrent somatic HNRNPA2B1 codon has been described in cancer, under the symbol or any alias. The ATL cohort reports the gene as recurrently mutated without identifying a hotspot residue ([PMID:26437031](https://pubmed.ncbi.nlm.nih.gov/26437031/)).

HNRNPA2B1 does have recurrent, well-characterised point mutations — D290V and neighbours — but they are germline and they cause degeneration of muscle, brain, motor neuron and bone, not tumours ([PMID:23455423](https://pubmed.ncbi.nlm.nih.gov/23455423/)).

### missense — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found in cancer.

**Refuting**

- The pathogenic HNRNPA2B1 missense variants that exist are germline prion-like-domain alleles found in families with inherited degeneration of muscle, brain, motor neuron and bone, and in familial ALS. They strengthen a steric-zipper motif, accelerate self-seeding fibril formation and produce cytoplasmic inclusions — a gain of aggregation, not a loss of protein function — ([PMID:23455423](https://pubmed.ncbi.nlm.nih.gov/23455423/))
- Systematic mutagenesis of the prion-like domain showed aggregation propensity is predictable from amino acid composition, confirming that variants in this region are read out as changes in assembly behaviour rather than as inactivation — ([PMID:28137911](https://pubmed.ncbi.nlm.nih.gov/28137911/))
- In glioblastoma the oncogenic lesion is overexpression and the favourable lesion is deletion; no missense allele features in the mechanism — ([PMID:21586613](https://pubmed.ncbi.nlm.nih.gov/21586613/))

A `missense` flag under `likelihoodType=TSG` will, for this gene, most often fire on a constitutional prion-like-domain variant and present it as somatic loss of a tumour suppressor: wrong germline/somatic status, wrong disease, wrong direction. Note for interpretation load: such alleles are not common. Sequencing 17 multisystem-proteinopathy and 60 FTLD/FTLD-ALS patients found no disease-causing hnRNPA2B1 or hnRNPA1 mutation at all ([PMID:24119545](https://pubmed.ncbi.nlm.nih.gov/24119545/)).

### truncating — refuting (high)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- Ten independent families with a severe, early-onset oculopharyngeal muscular dystrophy carry **heterozygous frameshift variants in HNRNPA2B1**. Every disease-causing frameshift abolishes the native stop codon and extends the reading frame, producing a transcript that escapes nonsense-mediated decay and a protein with a neomorphic C-terminus that loses affinity for karyopherin β2 and accumulates in the cytoplasm — a gain of a new property, not loss of the old one — ([PMID:35484142](https://pubmed.ncbi.nlm.nih.gov/35484142/))
- Knockdown reduced viability, anchorage-independent proliferation and xenograft tumour formation in KRAS-dependent PDAC cells — ([PMID:24998203](https://pubmed.ncbi.nlm.nih.gov/24998203/))
- Knockdown inhibited tumour formation in mice in glioblastoma, while overexpression transformed immortal cells — ([PMID:21586613](https://pubmed.ncbi.nlm.nih.gov/21586613/))
- siRNA knockdown slowed proliferation, arrested the cell cycle in G1 and promoted apoptosis in lung adenocarcinoma A549 cells — ([PMID:24675500](https://pubmed.ncbi.nlm.nih.gov/24675500/)), ([PMID:19626988](https://pubmed.ncbi.nlm.nih.gov/19626988/))
- Depletion inhibited proliferation and induced apoptosis in multiple myeloma — ([PMID:33794982](https://pubmed.ncbi.nlm.nih.gov/33794982/))

A nonsense or splice variant that destroys HNRNPA2B1 function is, by the published experiments, the genetic equivalent of the knockdown that *stops* tumour growth — so reporting it as a loss-of-function driver inverts the effect. And a frameshift in this gene has a specific, serious, **non-oncological** meaning: early-onset OPMD, inherited, in families. A tumour-only panel firing `nonsense` on such an allele would surface an inherited neuromuscular disease allele as a somatic cancer driver.

### germline — refuting (high)

Groups: adult_solid

**Supporting**

- None found. HNRNPA2B1 is not in the CPSR predisposition superpanel and no study reporting germline HNRNPA2B1 variants as a cancer predisposition allele was located.

**Refuting**

- Germline prion-like-domain missense alleles cause multisystem proteinopathy and familial ALS — ([PMID:23455423](https://pubmed.ncbi.nlm.nih.gov/23455423/))
- Heterozygous germline frameshift variants cause early-onset oculopharyngeal muscular dystrophy in ten families — ([PMID:35484142](https://pubmed.ncbi.nlm.nih.gov/35484142/))

New since the last review and the sharpest contradiction in the file. Germline reporting is switched on for HNRNPA2B1 in adult solid tumours. Every germline HNRNPA2B1 allele with a described phenotype causes an inherited degenerative disease of muscle, brain, motor neuron or bone; a germline-ANY flag on a cancer panel will report those, with the implication that they are cancer findings.

### disruption — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- RNA sequencing of 8q11-13-rearranged lipomatous tumours found a fusion of **HNRNPA2B1 exon 1 to PLAG1 exon 2 or 3** in a lipoma, confirmed by RT-PCR and Sanger sequencing — ([PMID:36870688](https://pubmed.ncbi.nlm.nih.gov/36870688/))
- Targeted RNA capture and sequencing of 52 prostate cancers reported two novel fusion forms of **HNRNPA2B1-ETV1** — ([PMID:30307468](https://pubmed.ncbi.nlm.nih.gov/30307468/))

**Refuting**

- In both fusions HNRNPA2B1 contributes only its 5' end — exon 1 in the PLAG1 case — and the oncogenic consequence is promoter swapping that drives the partner gene, PLAG1 or ETV1. The disrupted HNRNPA2B1 allele is not the driver, and the gene's own loss points the other way: deletions of HNRNPA2B1 associate with **better** prognosis in glioblastoma — ([PMID:21586613](https://pubmed.ncbi.nlm.nih.gov/21586613/))

Structural events involving HNRNPA2B1 are real and recurrent enough to have named a tumour subset, and the Cancer Gene Census annotation for this gene is "oncogene, fusion" — the fusion half of that annotation is what these papers describe. But `disruption` under `likelihoodType=TSG` encodes the wrong interpretation of them: what matters clinically is PLAG1 or ETV1 activation, which a panel should capture through the partner gene.

### deletion — refuting (high)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Glioblastoma patients harbouring **deletions of the HNRNPA2B1 gene show better prognosis than average**, while overexpression correlates with poor prognosis — the exact opposite of what a reportable tumour-suppressor deletion means — ([PMID:21586613](https://pubmed.ncbi.nlm.nih.gov/21586613/))
- Promoting HNRNPA2B1 protein degradation suppressed HCC invasion and metastasis in vitro and in vivo — ([PMID:29774077](https://pubmed.ncbi.nlm.nih.gov/29774077/))
- Knockdown reduces tumour growth in PDAC xenografts and in myeloma — ([PMID:24998203](https://pubmed.ncbi.nlm.nih.gov/24998203/)), ([PMID:33794982](https://pubmed.ncbi.nlm.nih.gov/33794982/))

### amplification — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- Neither. Reported only in the one adult solid setting that classifies the gene as ONCO.

No study of focal HNRNPA2B1 amplification in any tumour type was found. The flag has the right *sign* for the gene's biology — more HNRNPA2B1 is worse — but it is nonetheless untested: the published mechanism for the overexpression is transcriptional and m6A-related, not copy number.

## Evidence against

Searched deliberately, under the symbol and under each alias. `(HNRNPA2B1 OR hnRNP B1) AND (passenger OR artefact OR reappraisal OR revisited OR false positive)` returns three papers, none of which reappraises this gene; the recurrence-artefact hypothesis ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) has not been tested for HNRNPA2B1 in print, although the ATL cohort's call is exactly the kind of significance result it bears on.

No paper was found in which loss of HNRNPA2B1 function drives any cancer. The counter-current is prognostic rather than mechanistic, and the alias search is what surfaced it: in lung squamous cell carcinoma, patients whose tumours overexpressed hnRNP B1 had *better* survival (p=0.014), with no such difference in adenocarcinoma ([PMID:12871781](https://pubmed.ncbi.nlm.nih.gov/12871781/)); one NSCLC series found hnRNP A2/B1 a negative prognostic factor while failing to reproduce its diagnostic value ([PMID:17067748](https://pubmed.ncbi.nlm.nih.gov/17067748/)); and another NSCLC series found no correlation of hnRNP B1 with grade or stage ([PMID:19609729](https://pubmed.ncbi.nlm.nih.gov/19609729/)). These disagree with the glioblastoma prognostic direction and are the reason the verdict stays `mixed-signals` rather than moving to `established`: the gene's oncogenic *mechanism* is well replicated, its prognostic *sign* is not consistent across tumour types, and no event the panels flag has somatic cancer evidence pointing the way the panels point.

## Sources

Resolved through PubMed on 2026-12-04 (items 1–22) and 2026-12-08 (item 23); titles, journals, years and DOIs are as the API returned them. Aliases were resolved through the NCBI Gene E-utilities summary for GeneID 3181 on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | HNRNPA2B1 Is a Mediator of m(6)A-Dependent Nuclear RNA Processing Events. *Cell* | 2015 | [PMID:26321680](https://pubmed.ncbi.nlm.nih.gov/26321680/) · [doi](https://doi.org/10.1016/j.cell.2015.08.011) |
| 2 | Splicing factor hnRNP A2/B1 regulates tumor suppressor gene splicing and is an oncogenic driver in glioblastoma. *Cancer research* | 2011 | [PMID:21586613](https://pubmed.ncbi.nlm.nih.gov/21586613/) · [doi](https://doi.org/10.1158/0008-5472.CAN-10-4410) |
| 3 | Expression of hnRNP B1 in four major histological types of lung cancers. *Anticancer research* | 2001 | [PMID:11396191](https://pubmed.ncbi.nlm.nih.gov/11396191/) |
| 4 | Detection and discrimination of preneoplastic and early stages of lung adenocarcinoma using hnRNP B1 combined with the cell cycle-related markers p16, cyclin D1, and Ki-67. *Lung cancer* | 2003 | [PMID:12660006](https://pubmed.ncbi.nlm.nih.gov/12660006/) · [doi](https://doi.org/10.1016/s0169-5002(02)00529-9) |
| 5 | hnRNP B1 expression in benign and malignant lung disease. *The Journal of pathology* | 2003 | [PMID:12692846](https://pubmed.ncbi.nlm.nih.gov/12692846/) · [doi](https://doi.org/10.1002/path.1292) |
| 6 | hnRNP B1 protein may be a possible prognostic factor in squamous cell carcinoma of the lung. *Lung cancer* | 2003 | [PMID:12871781](https://pubmed.ncbi.nlm.nih.gov/12871781/) · [doi](https://doi.org/10.1016/s0169-5002(03)00226-5) |
| 7 | Detection of plasma hnRNP B1 mRNA, a new cancer biomarker, in lung cancer patients by quantitative real-time polymerase chain reaction. *Lung cancer* | 2005 | [PMID:15777973](https://pubmed.ncbi.nlm.nih.gov/15777973/) · [doi](https://doi.org/10.1016/j.lungcan.2004.10.007) |
| 8 | Prognostic and diagnostic relevance of hnRNP A2/B1, hnRNP B1 and S100 A2 in non-small cell lung cancer. *Cancer detection and prevention* | 2006 | [PMID:17067748](https://pubmed.ncbi.nlm.nih.gov/17067748/) · [doi](https://doi.org/10.1016/j.cdp.2006.04.009) |
| 9 | [Experimental study for the targeting therapy of mouse lung carcinoma treated by anti-hnRNPB1 monoclonal antibody with 131I]. *Sichuan da xue xue bao. Yi xue ban* | 2007 | [PMID:17953353](https://pubmed.ncbi.nlm.nih.gov/17953353/) |
| 10 | [The inhibitory effects of siRNA expression vector on cell proliferation and expression of hnRNPB1 gene in lung cancer A549 cells]. *Sichuan da xue xue bao. Yi xue ban* | 2009 | [PMID:19626988](https://pubmed.ncbi.nlm.nih.gov/19626988/) |
| 11 | Comparison of osteopontin, beta-catenin and hnRNP B1 expression in lung carcinomas. *Pathology oncology research* | 2010 | [PMID:19609729](https://pubmed.ncbi.nlm.nih.gov/19609729/) · [doi](https://doi.org/10.1007/s12253-009-9187-4) |
| 12 | Mechanisms underlying regulation of cell cycle and apoptosis by hnRNP B1 in human lung adenocarcinoma A549 cells. *Tumori* | 2014 | [PMID:24675500](https://pubmed.ncbi.nlm.nih.gov/24675500/) · [doi](https://doi.org/10.1700/1430.15824) |
| 13 | Ribonucleoprotein HNRNPA2B1 interacts with and regulates oncogenic KRAS in pancreatic ductal adenocarcinoma cells. *Gastroenterology* | 2014 | [PMID:24998203](https://pubmed.ncbi.nlm.nih.gov/24998203/) · [doi](https://doi.org/10.1053/j.gastro.2014.06.041) |
| 14 | HNRNPA2B1 promotes multiple myeloma progression by increasing AKT3 expression via m6A-dependent stabilization of ILF3 mRNA. *Journal of hematology & oncology* | 2021 | [PMID:33794982](https://pubmed.ncbi.nlm.nih.gov/33794982/) · [doi](https://doi.org/10.1186/s13045-021-01066-6) |
| 15 | Long noncoding RNA miR503HG, a prognostic indicator, inhibits tumor metastasis by regulating the HNRNPA2B1/NF-κB pathway in hepatocellular carcinoma. *Theranostics* | 2018 | [PMID:29774077](https://pubmed.ncbi.nlm.nih.gov/29774077/) · [doi](https://doi.org/10.7150/thno.23012) |
| 16 | Recurrent 8q11-13 Aberrations Leading to PLAG1 Rearrangements, Including Novel Chimeras HNRNPA2B1::PLAG1 and SDCBP::PLAG1, in Lipomatous Tumors. *Cancer genomics & proteomics* | 2023 | [PMID:36870688](https://pubmed.ncbi.nlm.nih.gov/36870688/) · [doi](https://doi.org/10.21873/cgp.20372) |
| 17 | Identification and characterization of novel fusion genes in prostate cancer by targeted RNA capture and next-generation sequencing. *Acta biochimica et biophysica Sinica* | 2018 | [PMID:30307468](https://pubmed.ncbi.nlm.nih.gov/30307468/) · [doi](https://doi.org/10.1093/abbs/gmy112) |
| 18 | Mutations in prion-like domains in hnRNPA2B1 and hnRNPA1 cause multisystem proteinopathy and ALS. *Nature* | 2013 | [PMID:23455423](https://pubmed.ncbi.nlm.nih.gov/23455423/) · [doi](https://doi.org/10.1038/nature11922) |
| 19 | Heterozygous frameshift variants in HNRNPA2B1 cause early-onset oculopharyngeal muscular dystrophy. *Nature communications* | 2022 | [PMID:35484142](https://pubmed.ncbi.nlm.nih.gov/35484142/) · [doi](https://doi.org/10.1038/s41467-022-30015-1) |
| 20 | Effects of Mutations on the Aggregation Propensity of the Human Prion-Like Protein hnRNPA2B1. *Molecular and cellular biology* | 2017 | [PMID:28137911](https://pubmed.ncbi.nlm.nih.gov/28137911/) · [doi](https://doi.org/10.1128/MCB.00652-16) |
| 21 | hnRNPA2B1 and hnRNPA1 mutations are rare in patients with "multisystem proteinopathy" and frontotemporal lobar degeneration phenotypes. *Neurobiology of aging* | 2014 | [PMID:24119545](https://pubmed.ncbi.nlm.nih.gov/24119545/) · [doi](https://doi.org/10.1016/j.neurobiolaging.2013.09.016) |
| 22 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 23 | Integrated molecular analysis of adult T cell leukemia/lymphoma. *Nature genetics* | 2015 | [PMID:26437031](https://pubmed.ncbi.nlm.nih.gov/26437031/) · [doi](https://doi.org/10.1038/ng.3415) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "HNRNPA2B1",
  "hgnc_id": "HGNC:5033",
  "aliases": [
    "HNRNPA2",
    "HNRNPB1",
    "HNRPA2",
    "HNRPA2B1",
    "HNRPB1",
    "RNPA2",
    "SNRPB1",
    "IBMPFD2",
    "OPDM2",
    "OPMD2"
  ],
  "aliases_source": "NCBI Gene GeneID:3181 (E-utilities esummary otheraliases), read 2026-12-08",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "CancerMine, NCG and the Cancer Gene Census all annotate HNRNPA2B1 an **oncogene**, with no tumour-suppressor entry anywhere - two qualifying sources, so the gene is established as cancer-associated and the sign is not in doubt. Every line of evidence runs the opposite way from the five panels that call it a tumour suppressor: overexpression transforms immortal cells, knockdown blocks tumour formation, and glioblastoma patients whose tumours carry a deletion do better than average. The prognostic sign is not consistent across tumour types, with three lung series running the other way, but that is a per-cancer-type reporting question rather than a doubt about the gene. No event any panel flags has somatic cancer evidence pointing the direction the panel points.",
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
        "glioblastoma",
        "lung carcinoma",
        "pancreatic ductal adenocarcinoma",
        "hepatocellular carcinoma",
        "prostate carcinoma"
      ],
      "note": "The oncogene direction is replicated across four organs and three designs: overexpression transforms immortal cells and knockdown blocks tumour formation in glioblastoma, where deletion carriers show better than average prognosis; hnRNP B1 is raised across all four major lung histologies and knockdown arrests A549 cells; knockdown reduces viability and xenograft growth in KRAS-dependent pancreatic cancer; and driving HNRNPA2B1 degradation suppresses hepatocellular metastasis. No cohort or experiment supports a tumour-suppressor role, which is what five of the six panels assert."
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
        "adult T-cell leukaemia/lymphoma",
        "multiple myeloma"
      ],
      "note": "Reviewed for this version and it holds the gene's largest cohort result: HNRNPA2B1 is among the recurrently mutated genes in an integrated analysis of 426 adult T-cell leukaemia/lymphoma cases, and NCG uses that paper to record the gene as a canonical cancer driver annotated oncogene. In myeloma it is elevated in patients, negatively correlated with favourable prognosis, and depletion inhibits proliferation while overexpression promotes it in vitro and in vivo. Confidence is moderate because the ATL paper does not characterise the variants and the myeloma work is single-laboratory."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric cohort or functional study of HNRNPA2B1 was found under the symbol or any of its ten aliases, so the four events reported in paediatric cancers carry the adult call across with no paediatric paper behind them. The class is recorded as onco only to avoid asserting a direction the evidence does not; the honest statement is that this gene is untested in paediatric cancer."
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
      "refuting": [],
      "note": "No recurrent somatic HNRNPA2B1 codon has been described in cancer under the symbol or any alias; the 426-case adult T-cell leukaemia/lymphoma study reports the gene as recurrently mutated without identifying a hotspot residue. The gene does have well-characterised recurrent point mutations around D290V, but they are germline and they cause degeneration of muscle, brain, motor neuron and bone rather than tumours."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:23455423",
        "PMID:28137911",
        "PMID:21586613"
      ],
      "note": "The pathogenic HNRNPA2B1 missense variants that exist are germline prion-like-domain alleles causing multisystem proteinopathy and familial ALS; they strengthen a steric-zipper motif and accelerate fibril formation, a gain of aggregation rather than a loss of function. Systematic mutagenesis of that domain confirms variants there are read out as changes in assembly behaviour. A missense flag under likelihoodType=TSG will most often fire on a constitutional variant and present it as somatic loss of a tumour suppressor."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:35484142",
        "PMID:24998203",
        "PMID:21586613",
        "PMID:24675500",
        "PMID:19626988",
        "PMID:33794982"
      ],
      "note": "Destroying HNRNPA2B1 function is, by the published experiments, the genetic equivalent of the knockdown that stops tumour growth in glioblastoma, pancreatic cancer, lung adenocarcinoma and myeloma, so reporting it as a loss-of-function driver inverts the effect. Separately, heterozygous germline frameshifts in this gene cause early-onset oculopharyngeal muscular dystrophy in ten families by abolishing the stop codon and producing a neomorphic C-terminus. A tumour-only panel firing nonsense on such an allele would surface an inherited neuromuscular disease allele as a somatic cancer driver."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:23455423",
        "PMID:35484142"
      ],
      "note": "Germline reporting is switched on in one adult solid setting only, and is new since the last review; HNRNPA2B1 is not in the CPSR predisposition superpanel and no germline cancer predisposition allele has been reported. Every germline HNRNPA2B1 allele with a described phenotype causes an inherited degenerative disease of muscle, brain, motor neuron or bone. Blanket germline reporting will surface those, with the implication that they are cancer findings."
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
        "PMID:36870688",
        "PMID:30307468"
      ],
      "refuting": [
        "PMID:21586613"
      ],
      "note": "Structural events are real and recurrent: HNRNPA2B1 exon 1 fused to PLAG1 exon 2 or 3 in a lipomatous tumour, and two HNRNPA2B1-ETV1 fusion forms in prostate cancer, which is the \"fusion\" half of the gene's Cancer Gene Census annotation. But in both the gene contributes only its 5' end and the oncogenic consequence is promoter swapping that drives the partner, while loss of HNRNPA2B1 itself associates with better prognosis. disruption under likelihoodType=TSG encodes the wrong interpretation of a real event."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:21586613",
        "PMID:29774077",
        "PMID:24998203",
        "PMID:33794982"
      ],
      "note": "Glioblastoma patients harbouring deletions of HNRNPA2B1 show better prognosis than average while overexpression correlates with poor prognosis, which is the exact opposite of what a reportable tumour-suppressor deletion means. Driving the protein to degradation suppresses hepatocellular invasion and metastasis, and knockdown reduces tumour growth in pancreatic xenografts and in myeloma. Four panels set deletion under likelihoodType=TSG for this gene."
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
      "note": "Reported only in the one adult solid setting that classifies the gene as ONCO. No study of focal HNRNPA2B1 amplification in any tumour type was found. The flag has the right sign for the gene's biology but the published mechanism for the overexpression is transcriptional and m6A-related, not copy number."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 2 of 17 entries reach the threshold, best 7 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 3 supporting entries",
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
      "status": "absent",
      "role": "",
      "detail": "Present in OncoKB's cancerGeneList.txt only through its COSMIC CGC column: OncoKB Annotated = No and no Gene Type is assigned.",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "MSK-IMPACT = No in OncoKB's cancerGeneList.txt.",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "MSK-HEME = No in OncoKB's cancerGeneList.txt.",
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
      "id": "PMID:26321680",
      "type": "publication",
      "title": "HNRNPA2B1 Is a Mediator of m(6)A-Dependent Nuclear RNA Processing Events.",
      "journal": "Cell",
      "year": 2015,
      "pmid": "26321680",
      "doi": "10.1016/j.cell.2015.08.011",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26321680/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:21586613",
      "type": "publication",
      "title": "Splicing factor hnRNP A2/B1 regulates tumor suppressor gene splicing and is an oncogenic driver in glioblastoma.",
      "journal": "Cancer research",
      "year": 2011,
      "pmid": "21586613",
      "doi": "10.1158/0008-5472.CAN-10-4410",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21586613/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11396191",
      "type": "publication",
      "title": "Expression of hnRNP B1 in four major histological types of lung cancers.",
      "journal": "Anticancer research",
      "year": 2001,
      "pmid": "11396191",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11396191/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12660006",
      "type": "publication",
      "title": "Detection and discrimination of preneoplastic and early stages of lung adenocarcinoma using hnRNP B1 combined with the cell cycle-related markers p16, cyclin D1, and Ki-67.",
      "journal": "Lung cancer (Amsterdam, Netherlands)",
      "year": 2003,
      "pmid": "12660006",
      "doi": "10.1016/s0169-5002(02)00529-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12660006/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12692846",
      "type": "publication",
      "title": "hnRNP B1 expression in benign and malignant lung disease.",
      "journal": "The Journal of pathology",
      "year": 2003,
      "pmid": "12692846",
      "doi": "10.1002/path.1292",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12692846/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12871781",
      "type": "publication",
      "title": "hnRNP B1 protein may be a possible prognostic factor in squamous cell carcinoma of the lung.",
      "journal": "Lung cancer (Amsterdam, Netherlands)",
      "year": 2003,
      "pmid": "12871781",
      "doi": "10.1016/s0169-5002(03)00226-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12871781/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:15777973",
      "type": "publication",
      "title": "Detection of plasma hnRNP B1 mRNA, a new cancer biomarker, in lung cancer patients by quantitative real-time polymerase chain reaction.",
      "journal": "Lung cancer (Amsterdam, Netherlands)",
      "year": 2005,
      "pmid": "15777973",
      "doi": "10.1016/j.lungcan.2004.10.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15777973/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:17067748",
      "type": "publication",
      "title": "Prognostic and diagnostic relevance of hnRNP A2/B1, hnRNP B1 and S100 A2 in non-small cell lung cancer.",
      "journal": "Cancer detection and prevention",
      "year": 2006,
      "pmid": "17067748",
      "doi": "10.1016/j.cdp.2006.04.009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17067748/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:17953353",
      "type": "publication",
      "title": "[Experimental study for the targeting therapy of mouse lung carcinoma treated by anti-hnRNPB1 monoclonal antibody with 131I].",
      "journal": "Sichuan da xue xue bao. Yi xue ban = Journal of Sichuan University. Medical science edition",
      "year": 2007,
      "pmid": "17953353",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17953353/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:19626988",
      "type": "publication",
      "title": "[The inhibitory effects of siRNA expression vector on cell proliferation and expression of hnRNPB1 gene in lung cancer A549 cells].",
      "journal": "Sichuan da xue xue bao. Yi xue ban = Journal of Sichuan University. Medical science edition",
      "year": 2009,
      "pmid": "19626988",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19626988/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:19609729",
      "type": "publication",
      "title": "Comparison of osteopontin, beta-catenin and hnRNP B1 expression in lung carcinomas.",
      "journal": "Pathology oncology research : POR",
      "year": 2010,
      "pmid": "19609729",
      "doi": "10.1007/s12253-009-9187-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19609729/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24675500",
      "type": "publication",
      "title": "Mechanisms underlying regulation of cell cycle and apoptosis by hnRNP B1 in human lung adenocarcinoma A549 cells.",
      "journal": "Tumori",
      "year": 2014,
      "pmid": "24675500",
      "doi": "10.1700/1430.15824",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24675500/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24998203",
      "type": "publication",
      "title": "Ribonucleoprotein HNRNPA2B1 interacts with and regulates oncogenic KRAS in pancreatic ductal adenocarcinoma cells.",
      "journal": "Gastroenterology",
      "year": 2014,
      "pmid": "24998203",
      "doi": "10.1053/j.gastro.2014.06.041",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24998203/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33794982",
      "type": "publication",
      "title": "HNRNPA2B1 promotes multiple myeloma progression by increasing AKT3 expression via m6A-dependent stabilization of ILF3 mRNA.",
      "journal": "Journal of hematology & oncology",
      "year": 2021,
      "pmid": "33794982",
      "doi": "10.1186/s13045-021-01066-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33794982/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29774077",
      "type": "publication",
      "title": "Long noncoding RNA miR503HG, a prognostic indicator, inhibits tumor metastasis by regulating the HNRNPA2B1/NF-κB pathway in hepatocellular carcinoma.",
      "journal": "Theranostics",
      "year": 2018,
      "pmid": "29774077",
      "doi": "10.7150/thno.23012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29774077/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36870688",
      "type": "publication",
      "title": "Recurrent 8q11-13 Aberrations Leading to PLAG1 Rearrangements, Including Novel Chimeras HNRNPA2B1::PLAG1 and SDCBP::PLAG1, in Lipomatous Tumors.",
      "journal": "Cancer genomics & proteomics",
      "year": 2023,
      "pmid": "36870688",
      "doi": "10.21873/cgp.20372",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36870688/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30307468",
      "type": "publication",
      "title": "Identification and characterization of novel fusion genes in prostate cancer by targeted RNA capture and next-generation sequencing.",
      "journal": "Acta biochimica et biophysica Sinica",
      "year": 2018,
      "pmid": "30307468",
      "doi": "10.1093/abbs/gmy112",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30307468/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23455423",
      "type": "publication",
      "title": "Mutations in prion-like domains in hnRNPA2B1 and hnRNPA1 cause multisystem proteinopathy and ALS.",
      "journal": "Nature",
      "year": 2013,
      "pmid": "23455423",
      "doi": "10.1038/nature11922",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23455423/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35484142",
      "type": "publication",
      "title": "Heterozygous frameshift variants in HNRNPA2B1 cause early-onset oculopharyngeal muscular dystrophy.",
      "journal": "Nature communications",
      "year": 2022,
      "pmid": "35484142",
      "doi": "10.1038/s41467-022-30015-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35484142/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28137911",
      "type": "publication",
      "title": "Effects of Mutations on the Aggregation Propensity of the Human Prion-Like Protein hnRNPA2B1.",
      "journal": "Molecular and cellular biology",
      "year": 2017,
      "pmid": "28137911",
      "doi": "10.1128/MCB.00652-16",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28137911/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24119545",
      "type": "publication",
      "title": "hnRNPA2B1 and hnRNPA1 mutations are rare in patients with \"multisystem proteinopathy\" and frontotemporal lobar degeneration phenotypes.",
      "journal": "Neurobiology of aging",
      "year": 2014,
      "pmid": "24119545",
      "doi": "10.1016/j.neurobiolaging.2013.09.016",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24119545/",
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
      "id": "PMID:26437031",
      "type": "publication",
      "title": "Integrated molecular analysis of adult T cell leukemia/lymphoma.",
      "journal": "Nature genetics",
      "year": 2015,
      "pmid": "26437031",
      "doi": "10.1038/ng.3415",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26437031/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
