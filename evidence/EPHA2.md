# EPHA2 — evidence as a cancer driver

EPHA2 encodes the EphA2 receptor tyrosine kinase, and it is the rare case where an inability to decide between oncogene and tumour suppressor reflects the biology rather than a curation error. Ligand-bound EphA2 suppresses migration and dampens other growth factor receptors; EphA2 that is over-expressed, unliganded and phosphorylated on Ser897 by Akt does the opposite; and in tumour tissue a metalloproteinase cleaves the ligand-binding domain and flips the receptor from one state to the other. EPHA2 was reclassified from TSG to ONCO in adult solid tumours and has stayed ONCO since, while paediatric disease still carries a TSG call; on the human somatic evidence the reclassification to ONCO was the better one. Two things are new in this review. EphA2 now has **human clinical treatment evidence** — an anti-EPHA2 antibody and a bicycle toxin conjugate, each taken through first-in-human phase I in advanced solid tumours — so `treatment` is a recorded class alongside `onco` and `tsg`. And germline reporting is now switched on across the board in adult solid tumours, for a gene whose only published germline disease is **autosomal dominant congenital cataract**.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. CancerMine carries it above threshold. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Aliases searched

Resolved from NCBI Gene GeneID:1969 on 2026-12-08, not from memory.

| Alias | What it yielded |
| --- | --- |
| `EPHA2` (HGNC symbol) | The main somatic and functional literature used below. |
| `ECK` (epithelial cell kinase, the receptor's original name) | One cancer paper the symbol search misses: EphA2 is the one receptor tyrosine kinase expressed and phosphorylated exclusively in aggressive metastatic melanoma cells, and transient knockout abrogates vasculogenic mimicry ([PMID:11309274](https://pubmed.ncbi.nlm.nih.gov/11309274/)). Oncogene direction. |
| `ARCC2`, `CTPA`, `CTPP1`, `CTRCT6` | Not cancer symbols at all — these are the OMIM designations for EPHA2-linked **cataract** phenotypes, which is the finding that matters for the germline flag below. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 2 of 18 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 5 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — ONCO and TSG, both real, plus treatment; moderate confidence

The mechanism that reconciles the two readings is published and specific. Activating EphA2 with its ligand ephrin-A1 inhibits chemotactic migration of glioma and prostate cancer cells, whereas EphA2 overexpression promotes migration in a ligand-independent manner that requires Akt phosphorylation of serine 897; the S897A mutation abolishes it, and ephrin-A1 stimulation causes dephosphorylation at that residue. In human astrocytoma, Ser897 phosphorylation correlates with tumour grade and Akt activation [PMID:19573808](https://pubmed.ncbi.nlm.nih.gov/19573808/).

Tumours do not wait for this switch to be thrown by chance. The membrane metalloproteinase MT1-MMP frequently cleaves the ligand-binding domain of EphA2; areas of tumour tissue expressing MT1-MMP show loss of the N-terminal portion of EphA2 and phosphorylation patterns signifying ligand-independent activation, processing promotes ErbB signalling, anchorage-independent growth and migration, and a proteolysis-resistant EphA2 mutant prevents tumorigenesis and metastasis of human xenografts in mice. The paper's title is the summary: proteolysis converts EphA2 from a tumour suppressor to an oncoprotein [PMID:26130649](https://pubmed.ncbi.nlm.nih.gov/26130649/).

**The oncogene side, in human tumours.** Sequencing of lung tumours and cell lines identified a recurrent G391R mutation in the H2170 line and in 2 of 28 squamous cell carcinoma patient samples. It constitutively activates EphA2, raising phosphorylation of Src, cortactin and p130Cas, increasing invasiveness, enlarging focal adhesion area, raising mTOR phosphorylation and improving cell survival from 30% to 55%, with increased sensitivity to rapamycin [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/). This is the only recurrent somatic EPHA2 coding mutation found here that has been functionally characterised in human solid tumours, and it is a gain of function. The alias search adds a second functional line: EphA2 is expressed and phosphorylated exclusively in aggressive metastatic melanoma cells, where knocking it out abolishes vasculogenic mimicry [PMID:11309274](https://pubmed.ncbi.nlm.nih.gov/11309274/).

**The tumour-suppressor side, in mice.** Deletion of EphA2 markedly enhances susceptibility to DMBA/TPA two-stage skin carcinogenesis: null mice develop tumours with increased frequency and shortened latency, those tumours grow faster and are twice as likely to progress invasively, and haploinsufficiency gives an intermediate phenotype — a textbook tumour suppressor dose-response. Ephrin-A1 suppressed proliferation and inhibited ERK1/2 in wild-type keratinocytes and not in EphA2-null ones [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/). The same paper contains the detail that most complicates the expression flag: EphA2 was *over-expressed* in those skin tumours relative to surrounding normal skin, exactly as in human cancers, despite being tumour-suppressive in that model — which the authors read as compensatory feedback.

**And a third compartment.** EphA2 loss is not uniformly pro-tumour even in mice. 4T1 mammary tumours transplanted into EphA2-deficient hosts showed decreased tumour volume, microvascular density and lung metastasis [PMID:16166198](https://pubmed.ncbi.nlm.nih.gov/16166198/), and endothelial EphA2 represses the tumour-suppressive angiocrine factor Slit2, whose expression correlates with overall and recurrence-free survival in human breast tumour datasets [PMID:21148069](https://pubmed.ncbi.nlm.nih.gov/21148069/). Losing EphA2 in the epithelium and losing it in the stroma pull in opposite directions.

**The treatment class, which is new to this file.** EphA2 has been taken into humans twice as a target. DS-8895a, an afucosylated humanized anti-EPHA2 antibody, completed a first-in-human dose escalation in 37 patients with advanced solid tumours, with an EPHA2-positive expansion cohort in gastric and oesophageal cancer; one patient achieved a partial response and thirteen stable disease, and 20 mg/kg every two weeks was tolerated [PMID:31412935](https://pubmed.ncbi.nlm.nih.gov/31412935/). BT5528, a bicycle toxin conjugate carrying MMAE to EphA2, enrolled 45 patients, defined a recommended phase II dose of 6.5 mg/m² every two weeks, and reported an overall response rate of 6.7% and a disease control rate of 20.0% at that dose [PMID:39231383](https://pubmed.ncbi.nlm.nih.gov/39231383/). This is a target role, not a resistance or selection role — although the DS-8895a expansion did select on EPHA2 positivity. The activity is early-phase and modest, which is why the class sits inside a `moderate` row rather than carrying the file on its own.

### Haematological — treatment only, low confidence; no driver role

This group was **not reviewed in the previous version of this file**, and reviewing it produced a clean answer rather than a blank. Wild-type and EphA2-knockout mice were compared across mature differentiated cells, progenitors and haematopoietic stem cells with no significant abnormality detected, and EphA2-negative MLL-AF9 leukaemias derived from knockout animals showed no detectable functional role for EphA2 in the initiation or progression of the leukaemic process. In the same study an unconjugated anti-EphA2 monoclonal antibody had no effect on tumorigenicity or latency, while the same antibody carrying a radioactive payload significantly impaired the leukaemic process [PMID:26083390](https://pubmed.ncbi.nlm.nih.gov/26083390/). The title states the conclusion exactly: a therapy target in EphA2-positive leukaemias, not a driver of them. No panel in this repository lists EPHA2 in the haematological group, and nothing here argues that one should on driver grounds.

### Paediatric — ONCO and treatment on the evidence; the panel says TSG

The paediatric EPHA2 literature found is not about mutation at all. EphA2 is used as a tumour-associated surface antigen: an EphA2-directed BiTE delivered with an oncolytic adenovirus eradicates primary paediatric high-grade glioma cells and controls tumours in subcutaneous and orthotopic models, and the same study reports that EphA2 expression correlates significantly with worse clinical outcome in these patients [PMID:33963009](https://pubmed.ncbi.nlm.nih.gov/33963009/). EphA2-directed CAR-T cells eliminate established osteosarcoma and Ewing sarcoma tumours in vivo [PMID:32873870](https://pubmed.ncbi.nlm.nih.gov/32873870/).

A gene that is over-expressed, prognostically adverse and worth targeting with an antibody is behaving like an oncogene, not a tumour suppressor. EPHA2 is not among the findings reported for the 961-tumour paediatric pan-cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/), and no paediatric cohort of inactivating EPHA2 mutations was found. The paediatric TSG call has nothing behind it.

## Events

### hotspot — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Recurrent activating G391R in H2170 and in 2 of 28 lung squamous cell carcinomas, with constitutive activation, increased invasion and mTOR activation — [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/)

**Refuting**

- None found.

The one event every setting agrees on is also the best supported. Note what it implies: the characterised hotspot is gain-of-function, which is consistent with an ONCO call and inconsistent with the TSG framing it is sometimes reported under.

### missense — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- G391R is a recurrent, functionally characterised somatic missense mutation in lung squamous cell carcinoma — [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/)

**Refuting**

- The tumour-suppressor reading that motivated this flag rests on mouse gene disruption, not on human missense data; in that model EphA2 protein was over-expressed in tumours even while loss of the gene accelerated them — [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/)

Reported both where EPHA2 is called a TSG and where it is called an oncogene. The event is reasonable, but the reason it exists under a TSG reading does not match the evidence: human EPHA2 missense data point to activation.

### truncating — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- EphA2-null mice show increased frequency, shortened latency and doubled invasive progression of skin tumours, with an intermediate phenotype in heterozygotes — [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/)

**Refuting**

- EphA2-deficient hosts show decreased tumour volume, microvascular density and lung metastasis — [PMID:16166198](https://pubmed.ncbi.nlm.nih.gov/16166198/)
- Endothelial EphA2 represses Slit2, a tumour-suppressive angiocrine factor whose expression predicts better survival in human breast cancer — [PMID:21148069](https://pubmed.ncbi.nlm.nih.gov/21148069/)
- EphA2 knockout mice have normal haematopoiesis and EphA2-null MLL-AF9 leukaemias behave like wild-type ones — loss of the gene does nothing — [PMID:26083390](https://pubmed.ncbi.nlm.nih.gov/26083390/)

Loss of EphA2 is tumour-promoting in the epithelium, tumour-restraining in the stroma, and inert in the haematopoietic system. No human cohort reporting recurrent truncating EPHA2 mutations was found, so the direction is `mixed` on model evidence rather than resolved on cohort evidence.

### germline — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. No study reporting germline EPHA2 variants as a cancer predisposition allele was located, and EPHA2 does not appear in the CPSR predisposition superpanel.

**Refuting**

- Germline EPHA2 variants are a known human disease allele, and the disease is not cancer: a missense change at the receptor oligomerisation interface (p.T940I), a frameshift and a splice variant segregate with autosomal dominant congenital cataract in Chinese, British and Australian families — [PMID:19306328](https://pubmed.ncbi.nlm.nih.gov/19306328/)

This is the sharpest panel contradiction in the file and it is new. Germline reporting is switched on for EPHA2 in adult solid tumours. The aliases NCBI records for this gene — `ARCC2`, `CTPA`, `CTPP1`, `CTRCT6` — are cataract loci, and a germline-ANY flag on an adult solid tumour panel will surface a constitutional cataract allele as a cancer-relevant germline finding.

### expression — mixed (moderate)

Groups: adult_solid

**Supporting**

- EphA2 overexpression promotes migration ligand-independently; Ser897 phosphorylation correlates with astrocytoma grade and Akt activation — [PMID:19573808](https://pubmed.ncbi.nlm.nih.gov/19573808/)
- EphA2 expression correlates significantly with worse clinical outcome in paediatric high-grade glioma — [PMID:33963009](https://pubmed.ncbi.nlm.nih.gov/33963009/)
- The oncogenic, ligand-independent state is identifiable in tumour tissue by loss of the N-terminal portion of the protein — [PMID:26130649](https://pubmed.ncbi.nlm.nih.gov/26130649/)
- EPHA2 positivity was used to select the expansion cohort of a first-in-human anti-EPHA2 antibody trial — [PMID:31412935](https://pubmed.ncbi.nlm.nih.gov/31412935/)

**Refuting**

- EphA2 was over-expressed in mouse skin tumours despite being tumour-suppressive in that model, which the authors interpret as compensatory feedback — [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/)

High EPHA2 expression is real, prognostically meaningful and already used to pick patients for therapy, but it does not by itself say which EphA2 a tumour has. The flag is worth keeping; the interpretation should say so.

### amplification — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

`EPHA2[Title] AND (amplification[Title] OR copy number[Title])` returns four papers, none about genomic amplification of EPHA2 in cancer. Across this literature EphA2 is over-expressed, not amplified, and the explanations offered for the overexpression are transcriptional or compensatory.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

No human cohort of recurrent EPHA2 deletion was found; the loss-of-function evidence is a mouse knockout.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No publication on structural disruption of the EPHA2 gene body was found. The irony worth recording: the best-characterised functional disruption of EphA2 is proteolytic, not genomic [PMID:26130649](https://pubmed.ncbi.nlm.nih.gov/26130649/), and no DNA-level flag can see it.

## Evidence against

Searched deliberately in both directions, which for this gene means searching for evidence against each class rather than against driver status. Against ONCO: the mouse knockout and haploinsufficiency data [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/), the ligand-dependent growth suppression [PMID:19573808](https://pubmed.ncbi.nlm.nih.gov/19573808/), and the explicit haematological negative [PMID:26083390](https://pubmed.ncbi.nlm.nih.gov/26083390/). Against TSG: the activating recurrent mutation [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/), the host-deficiency experiments [PMID:16166198](https://pubmed.ncbi.nlm.nih.gov/16166198/), the endothelial Slit2 repression [PMID:21148069](https://pubmed.ncbi.nlm.nih.gov/21148069/), the melanoma knockout [PMID:11309274](https://pubmed.ncbi.nlm.nih.gov/11309274/), and the paediatric target-antigen literature [PMID:33963009](https://pubmed.ncbi.nlm.nih.gov/33963009/), [PMID:32873870](https://pubmed.ncbi.nlm.nih.gov/32873870/). Against the germline claim: the congenital cataract families [PMID:19306328](https://pubmed.ncbi.nlm.nih.gov/19306328/).

No publication arguing that EPHA2 is a passenger was found. The gene is not a candidate for the recurrence-artefact problem [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/), since its support is functional rather than a single-cohort significance call — if anything the opposite risk applies, that a statistical mode-of-action classifier fed a mutation spectrum would struggle with a gene whose mode of action is set post-translationally.

## Sources

Resolved through PubMed on 2026-12-02 (items 1–10) and 2026-12-08 (items 11–15); titles, journals, years and DOIs are as the API returned them. Aliases were resolved through the NCBI Gene E-utilities summary for GeneID 1969 on 2026-12-08. Two older papers predate DOI assignment and are linked by PMID only.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | EphA2 mediates ligand-dependent inhibition and ligand-independent promotion of cell migration and invasion via a reciprocal regulatory loop with Akt. *Cancer cell* | 2009 | [PMID:19573808](https://pubmed.ncbi.nlm.nih.gov/19573808/) · [doi](https://doi.org/10.1016/j.ccr.2009.04.009) |
| 2 | Proteolysis of EphA2 Converts It from a Tumor Suppressor to an Oncoprotein. *Cancer research* | 2015 | [PMID:26130649](https://pubmed.ncbi.nlm.nih.gov/26130649/) · [doi](https://doi.org/10.1158/0008-5472.CAN-14-2798) |
| 3 | Disruption of EphA2 receptor tyrosine kinase leads to increased susceptibility to carcinogenesis in mouse skin. *Cancer research* | 2006 | [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/) · [doi](https://doi.org/10.1158/0008-5472.CAN-06-0004) |
| 4 | Impaired tumor microenvironment in EphA2-deficient mice inhibits tumor angiogenesis and metastatic progression. *FASEB journal* | 2005 | [PMID:16166198](https://pubmed.ncbi.nlm.nih.gov/16166198/) · [doi](https://doi.org/10.1096/fj.05-4038fje) |
| 5 | EphA2 mutation in lung squamous cell carcinoma promotes increased cell survival, cell invasion, focal adhesions, and mammalian target of rapamycin activation. *The Journal of biological chemistry* | 2010 | [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/) · [doi](https://doi.org/10.1074/jbc.M109.075085) |
| 6 | Oncolytic adenovirus and gene therapy with EphA2-BiTE for the treatment of pediatric high-grade gliomas. *Journal for immunotherapy of cancer* | 2021 | [PMID:33963009](https://pubmed.ncbi.nlm.nih.gov/33963009/) · [doi](https://doi.org/10.1136/jitc-2020-001930) |
| 7 | Chimeric Antigen Receptor-modified T cells targeting EphA2 for the immunotherapy of paediatric bone tumours. *Cancer gene therapy* | 2021 | [PMID:32873870](https://pubmed.ncbi.nlm.nih.gov/32873870/) · [doi](https://doi.org/10.1038/s41417-020-00221-4) |
| 8 | Angiocrine factors modulate tumor proliferation and motility through EphA2 repression of Slit2 tumor suppressor function in endothelium. *Cancer research* | 2011 | [PMID:21148069](https://pubmed.ncbi.nlm.nih.gov/21148069/) · [doi](https://doi.org/10.1158/0008-5472.CAN-10-3396) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 11 | Safety, tolerability, pharmacokinetics, and pharmacodynamics of the afucosylated, humanized anti-EPHA2 antibody DS-8895a: a first-in-human phase I dose escalation and dose expansion study in patients with advanced solid tumors. *Journal for immunotherapy of cancer* | 2019 | [PMID:31412935](https://pubmed.ncbi.nlm.nih.gov/31412935/) · [doi](https://doi.org/10.1186/s40425-019-0679-9) |
| 12 | Results From First-in-Human Phase I Dose-Escalation Study of a Novel Bicycle Toxin Conjugate Targeting EphA2 (BT5528) in Patients With Advanced Solid Tumors. *Journal of clinical oncology* | 2024 | [PMID:39231383](https://pubmed.ncbi.nlm.nih.gov/39231383/) · [doi](https://doi.org/10.1200/JCO.23.01107) |
| 13 | EphA2 Is a Therapy Target in EphA2-Positive Leukemias but Is Not Essential for Normal Hematopoiesis or Leukemia. *PloS one* | 2015 | [PMID:26083390](https://pubmed.ncbi.nlm.nih.gov/26083390/) · [doi](https://doi.org/10.1371/journal.pone.0130692) |
| 14 | Mutations of the EPHA2 receptor tyrosine kinase gene cause autosomal dominant congenital cataract. *Human mutation* | 2009 | [PMID:19306328](https://pubmed.ncbi.nlm.nih.gov/19306328/) · [doi](https://doi.org/10.1002/humu.20995) |
| 15 | Molecular regulation of tumor cell vasculogenic mimicry by tyrosine phosphorylation: role of epithelial cell kinase (Eck/EphA2). *Cancer research* | 2001 | [PMID:11309274](https://pubmed.ncbi.nlm.nih.gov/11309274/) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "EPHA2",
  "hgnc_id": "HGNC:3386",
  "aliases": [
    "ECK",
    "ARCC2",
    "CTPA",
    "CTPP1",
    "CTRCT6"
  ],
  "aliases_source": "NCBI Gene GeneID:1969 (E-utilities esummary otheraliases), read 2026-12-08",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "EPHA2 clears the CancerMine threshold, which establishes it as cancer-associated, and it is genuinely both oncogene and tumour suppressor: ligand-bound EphA2 suppresses growth, ligand-independent EphA2 phosphorylated on Ser897 by Akt promotes migration and invasion, and proteolytic cleavage of the ligand-binding domain switches the receptor from one to the other. The published work pulls both ways by design rather than by error, so the two signs belong per cancer type. It is also a human drug target, with two first-in-human phase I trials completed. The claims that do not survive review are the paediatric TSG call and blanket germline reporting, which in this gene would fire on congenital cataract alleles.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "lung squamous cell carcinoma",
        "astrocytoma/glioma",
        "melanoma",
        "breast carcinoma",
        "gastric and oesophageal carcinoma",
        "cutaneous squamous cell carcinoma (mouse)"
      ],
      "note": "Both driver classes are supported and the determinant is activation state rather than tumour type: ligand-dependent activation inhibits migration, ligand-independent Ser897 phosphorylation promotes it, and MT1-MMP cleavage converts the receptor from suppressor to oncoprotein in tumour tissue. The human somatic evidence leans oncogenic and the tumour-suppressor evidence is mouse genetic. The treatment class is of the target kind: an anti-EPHA2 antibody and an EphA2-directed bicycle toxin conjugate have each completed first-in-human phase I in advanced solid tumours, with modest objective activity and an EPHA2-selected expansion cohort."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "MLL-rearranged acute leukaemia"
      ],
      "note": "Reviewed for this version and the answer is explicit rather than empty: EphA2-knockout mice have normal haematopoiesis and EphA2-null MLL-AF9 leukaemias show no change in initiation or progression, so there is no driver role. The same study found that an anti-EphA2 antibody carrying a radioactive payload significantly impaired the leukaemic process while the unconjugated antibody did not, which is a target role on surface expression. No panel in this repository lists EPHA2 in this group."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "paediatric high-grade glioma",
        "osteosarcoma",
        "Ewing sarcoma"
      ],
      "note": "The paediatric EPHA2 literature is entirely about EphA2 as an over-expressed surface antigen targeted by CAR-T and BiTE therapy, with expression correlating with worse outcome in paediatric high-grade glioma. That is oncogene-like behaviour plus a target role, not tumour suppression. No paediatric cohort reporting inactivating EPHA2 mutation was found, so a paediatric TSG call is not supported."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:20360610"
      ],
      "refuting": [],
      "note": "A recurrent G391R mutation was found in the H2170 line and in 2 of 28 lung squamous cell carcinoma samples, and it is activating: constitutive EphA2 activation, increased invasion, larger focal adhesions, raised mTOR phosphorylation and increased rapamycin sensitivity. Reporting a hotspot is supported. The one characterised hotspot is a gain-of-function event, which fits ONCO and not TSG."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:20360610"
      ],
      "refuting": [
        "PMID:16849550"
      ],
      "note": "The only functionally characterised recurrent EPHA2 missense mutation in human tumours is activating, while the tumour-suppressor reading that motivates the flag in the TSG panels rests on mouse gene disruption rather than on human missense data. The flag is defensible; the class it was set under is not."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:16849550"
      ],
      "refuting": [
        "PMID:16166198",
        "PMID:21148069",
        "PMID:26083390"
      ],
      "note": "For loss of function: EphA2-null mice develop DMBA/TPA skin tumours with increased frequency, shortened latency and twice the rate of invasive progression, with haploinsufficiency intermediate. Against: EphA2-deficient host mice show reduced tumour volume, microvascular density and lung metastasis, endothelial EphA2 represses the tumour-suppressive factor Slit2, and EphA2-null MLL-AF9 leukaemias are unchanged. No human cohort of truncating EPHA2 mutations was found."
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
        "PMID:19306328"
      ],
      "note": "Germline reporting is switched on in adult solid tumours only. No germline EPHA2 cancer predisposition allele was found, while germline EPHA2 missense, frameshift and splice variants are an established cause of autosomal dominant congenital cataract in three independent families. The gene's own aliases ARCC2, CTPA, CTPP1 and CTRCT6 are cataract loci, so this event will surface a constitutional eye-disease allele on a cancer report."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:19573808",
        "PMID:33963009",
        "PMID:26130649",
        "PMID:31412935"
      ],
      "refuting": [
        "PMID:16849550"
      ],
      "note": "For: overexpression promotes migration ligand-independently, Ser897 phosphorylation tracks astrocytoma grade, expression predicts worse outcome in paediatric high-grade glioma, and EPHA2 positivity was used to select the expansion cohort of a first-in-human antibody trial. Against: in the mouse skin model EphA2 was overexpressed in tumours despite being tumour-suppressive there, which the authors read as compensatory feedback. High expression is real and already clinically actionable, but on its own it does not say which EphA2 a tumour has."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "A title search for EPHA2 with amplification or copy number returns four papers, none of them about genomic amplification of EPHA2 in cancer. EphA2 is consistently described as over-expressed rather than amplified, and the mechanism offered for that overexpression is transcriptional or compensatory."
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
      "note": "No human cohort reporting recurrent EPHA2 deletion was found; the supporting evidence for loss of function is a mouse knockout, not a copy-number cohort."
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
      "note": "No publication on structural disruption of the EPHA2 gene body was found. Worth noting that the best-described functional disruption of EphA2 is post-translational: MT1-MMP cleaves the ligand-binding domain in tumour tissue, which no DNA-level flag can detect."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 2 of 18 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 5 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:19573808",
      "type": "publication",
      "title": "EphA2 mediates ligand-dependent inhibition and ligand-independent promotion of cell migration and invasion via a reciprocal regulatory loop with Akt.",
      "journal": "Cancer cell",
      "year": 2009,
      "pmid": "19573808",
      "doi": "10.1016/j.ccr.2009.04.009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19573808/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26130649",
      "type": "publication",
      "title": "Proteolysis of EphA2 Converts It from a Tumor Suppressor to an Oncoprotein.",
      "journal": "Cancer research",
      "year": 2015,
      "pmid": "26130649",
      "doi": "10.1158/0008-5472.CAN-14-2798",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26130649/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16849550",
      "type": "publication",
      "title": "Disruption of EphA2 receptor tyrosine kinase leads to increased susceptibility to carcinogenesis in mouse skin.",
      "journal": "Cancer research",
      "year": 2006,
      "pmid": "16849550",
      "doi": "10.1158/0008-5472.CAN-06-0004",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16849550/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16166198",
      "type": "publication",
      "title": "Impaired tumor microenvironment in EphA2-deficient mice inhibits tumor angiogenesis and metastatic progression.",
      "journal": "FASEB journal : official publication of the Federation of American Societies for Experimental Biology",
      "year": 2005,
      "pmid": "16166198",
      "doi": "10.1096/fj.05-4038fje",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16166198/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20360610",
      "type": "publication",
      "title": "EphA2 mutation in lung squamous cell carcinoma promotes increased cell survival, cell invasion, focal adhesions, and mammalian target of rapamycin activation.",
      "journal": "The Journal of biological chemistry",
      "year": 2010,
      "pmid": "20360610",
      "doi": "10.1074/jbc.M109.075085",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20360610/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33963009",
      "type": "publication",
      "title": "Oncolytic adenovirus and gene therapy with EphA2-BiTE for the treatment of pediatric high-grade gliomas.",
      "journal": "Journal for immunotherapy of cancer",
      "year": 2021,
      "pmid": "33963009",
      "doi": "10.1136/jitc-2020-001930",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33963009/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:32873870",
      "type": "publication",
      "title": "Chimeric Antigen Receptor-modified T cells targeting EphA2 for the immunotherapy of paediatric bone tumours.",
      "journal": "Cancer gene therapy",
      "year": 2021,
      "pmid": "32873870",
      "doi": "10.1038/s41417-020-00221-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32873870/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21148069",
      "type": "publication",
      "title": "Angiocrine factors modulate tumor proliferation and motility through EphA2 repression of Slit2 tumor suppressor function in endothelium.",
      "journal": "Cancer research",
      "year": 2011,
      "pmid": "21148069",
      "doi": "10.1158/0008-5472.CAN-10-3396",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21148069/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
      "id": "PMID:31412935",
      "type": "publication",
      "title": "Safety, tolerability, pharmacokinetics, and pharmacodynamics of the afucosylated, humanized anti-EPHA2 antibody DS-8895a: a first-in-human phase I dose escalation and dose expansion study in patients with advanced solid tumors.",
      "journal": "Journal for immunotherapy of cancer",
      "year": 2019,
      "pmid": "31412935",
      "doi": "10.1186/s40425-019-0679-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31412935/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39231383",
      "type": "publication",
      "title": "Results From First-in-Human Phase I Dose-Escalation Study of a Novel Bicycle Toxin Conjugate Targeting EphA2 (BT5528) in Patients With Advanced Solid Tumors.",
      "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
      "year": 2024,
      "pmid": "39231383",
      "doi": "10.1200/JCO.23.01107",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39231383/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26083390",
      "type": "publication",
      "title": "EphA2 Is a Therapy Target in EphA2-Positive Leukemias but Is Not Essential for Normal Hematopoiesis or Leukemia.",
      "journal": "PloS one",
      "year": 2015,
      "pmid": "26083390",
      "doi": "10.1371/journal.pone.0130692",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26083390/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19306328",
      "type": "publication",
      "title": "Mutations of the EPHA2 receptor tyrosine kinase gene cause autosomal dominant congenital cataract.",
      "journal": "Human mutation",
      "year": 2009,
      "pmid": "19306328",
      "doi": "10.1002/humu.20995",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19306328/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11309274",
      "type": "publication",
      "title": "Molecular regulation of tumor cell vasculogenic mimicry by tyrosine phosphorylation: role of epithelial cell kinase (Eck/EphA2).",
      "journal": "Cancer research",
      "year": 2001,
      "pmid": "11309274",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11309274/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
