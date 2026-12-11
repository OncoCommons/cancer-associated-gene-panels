# LRIG3 — evidence as a cancer driver

LRIG3 is a transmembrane leucine-rich-repeat and immunoglobulin-domain protein that regulates EGFR/ERBB signalling. The previous review of this file concluded that everything published about it pointed one way — LRIG3 as a tumour suppressor that damps EGFR — and that the adult solid **ONCO** call had the sign wrong. That conclusion no longer survives the literature. Two independent lines of work describe LRIG3 as a *positive* regulator of ERBB receptors that opposes LRIG1, and the strongest of them is a 2026 mouse genetic study in which deleting a single *Lrig3* allele **reduced colonic tumour formation**. At the same time the glioma, bladder, prostate and colorectal cell-line literature continues to report LRIG3 as growth-suppressive, with high LRIG3 marking good prognosis in glioma. This is a gene whose published direction of effect depends on the tissue, and the file now records both classes rather than correcting one call against the other.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. NCG carries it as a known cancer driver and one further source lists it. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | TSG | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | listed | ONCO/TSG | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | Not among the 1247 genes in the OncoKB cancer gene list. |
| MSK-IMPACT | absent | — | MSK-IMPACT column reads No in the OncoKB cancer gene list. |
| MSK-IMPACT Heme | absent | — | MSK-IMPACT Heme column reads No in the OncoKB cancer gene list. |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | FoundationOne column reads No in the OncoKB cancer gene list. |
| FoundationOne Heme | absent | — | FoundationOne Heme column reads No in the OncoKB cancer gene list. |

## Gene class by cancer type

### Adult solid tumours — both classes, and the tissue decides which (low confidence)

**The tumour-suppressor side.** Transducing LRIG3 into glioblastoma cells inhibited growth in vitro and in vivo, promoted apoptosis and restrained invasion and migration, acting by negatively regulating EGFR; the paper's title calls LRIG3 "a potent tumor suppressor" ([PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/)). Overexpression in U87 and U251 arrested the cell cycle in G0/G1 and promoted apoptosis ([PMID:22038358](https://pubmed.ncbi.nlm.nih.gov/22038358/)); RNAi silencing in GL15 raised proliferation and suppressed apoptosis ([PMID:19224171](https://pubmed.ncbi.nlm.nih.gov/19224171/)); LRIG3 suppresses angiogenesis through PI3K/AKT/VEGFA in glioma ([PMID:33718179](https://pubmed.ncbi.nlm.nih.gov/33718179/)); and glioma-derived soluble LRIG3 blocks M2 polarisation of tumour-associated macrophages via NETO2, with **high LRIG3 expression predicting good prognosis in glioma** ([PMID:36639372](https://pubmed.ncbi.nlm.nih.gov/36639372/)). Outside glioma, overexpressed LRIG3 suppressed invasion and migration in prostate cancer ([PMID:30412760](https://pubmed.ncbi.nlm.nih.gov/30412760/)) and repressed motility through Slug and ERK in human colorectal cancer cells ([PMID:32107843](https://pubmed.ncbi.nlm.nih.gov/32107843/)).

**The oncogenic side, which the previous review missed.** LRIG3 was shown in 2013 to oppose LRIG1: where LRIG1 accelerates ERBB receptor degradation, LRIG3 **stabilises** ERBB receptors and blocks LRIG1's negative regulatory activity ([PMID:23723069](https://pubmed.ncbi.nlm.nih.gov/23723069/)). The in vivo consequence was published in 2026. Using a conditional *Lrig3* allele crossed into *Lrig1*-null and *Lrig1*-haploinsufficient mice, loss of *Lrig3* **reduced** EGFR and Wnt activity, and deleting a single *Lrig3* allele in *Lrig1*-haploinsufficient *Apc*-floxed mice **markedly reduced colonic tumour formation** ([PMID:42674110](https://pubmed.ncbi.nlm.nih.gov/42674110/)). A gene whose hemizygous loss protects against colonic tumours is behaving as an oncogene in that tissue, not as a suppressor. Independently, skin-specific *Lrig3* overexpression upregulated ERBB, PI3K/AKT and NOTCH1 signalling ([PMID:42218262](https://pubmed.ncbi.nlm.nih.gov/42218262/)), the same positive-regulator direction. Two circular-RNA studies also report circ-LRIG3 as oncogenic in hepatocellular carcinoma ([PMID:33880997](https://pubmed.ncbi.nlm.nih.gov/33880997/), [PMID:33222697](https://pubmed.ncbi.nlm.nih.gov/33222697/)); a circRNA is not the protein and these are cited as context, not as support for an ONCO call on coding events.

Classes recorded: `onco` **and** `tsg`, at `low` confidence. Low because there is still no human cohort genomics for LRIG3, the glioma work is largely one Wuhan group (Lei, Guo, Wang and colleagues appear on [PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/), [PMID:22038358](https://pubmed.ncbi.nlm.nih.gov/22038358/), [PMID:19224171](https://pubmed.ncbi.nlm.nih.gov/19224171/) and [PMID:36639372](https://pubmed.ncbi.nlm.nih.gov/36639372/)), and the two sides have not been reconciled — note that the mouse colon genetics and the human colorectal cell-line work disagree *within colorectal cancer* ([PMID:42674110](https://pubmed.ncbi.nlm.nih.gov/42674110/) vs [PMID:32107843](https://pubmed.ncbi.nlm.nih.gov/32107843/)).

### Haematological — reviewed, no class supported (low confidence)

Searched rather than skipped, and the result is clean: the PubMed concept query `LRIG3 AND (leukemia OR lymphoma OR myeloma)`, which maps through the `lrig3 protein human` supplementary concept rather than matching a title string, returns **zero** papers. Nothing in the 32-paper LRIG3 literature is haematological. No panel here lists it in this group either.

### Paediatric — reviewed, no class supported (low confidence)

In paediatric cancers LRIG3 is listed as TSG with four reported events. No paediatric cancer cohort or paediatric functional study of LRIG3 was found; the whole literature is adult glioma, bladder, prostate, colorectal and liver work plus mouse developmental biology. LRIG3 is not named among the findings reported in the abstract of the 961-tumour childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). This row is now `none` rather than `tsg`: carrying the adult direction across to fill a paediatric gap is the error the group split exists to prevent, and with the adult direction itself now contested there is nothing coherent to carry.

## Events

### expression — mixed (moderate)

Groups: adult_solid

**Supporting**

- LRIG3 stabilises ERBB receptors and opposes LRIG1's negative regulation of them, so more LRIG3 means more ERBB signalling — [PMID:23723069](https://pubmed.ncbi.nlm.nih.gov/23723069/)
- Deleting one *Lrig3* allele in *Lrig1*-haploinsufficient *Apc*-floxed mice reduced EGFR signalling and markedly reduced colonic tumour formation; the converse reading is that LRIG3 dosage promotes colonic tumours — [PMID:42674110](https://pubmed.ncbi.nlm.nih.gov/42674110/)
- Skin-specific *Lrig3* overexpression upregulated ERBB, PI3K/AKT and NOTCH1 pathway components — [PMID:42218262](https://pubmed.ncbi.nlm.nih.gov/42218262/)

**Refuting**

- High LRIG3 expression predicts a *good* prognosis in glioma, and soluble LRIG3 blocks M2 macrophage polarisation and inhibits tumour growth — [PMID:36639372](https://pubmed.ncbi.nlm.nih.gov/36639372/)
- Overexpressing LRIG3 in two glioma cell lines arrested the cycle in G0/G1 and promoted apoptosis — [PMID:22038358](https://pubmed.ncbi.nlm.nih.gov/22038358/)
- Transduced LRIG3 inhibited glioblastoma growth in vitro and in vivo by attenuating EGFR signalling — [PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/)

The previous review called this flag a plain sign error. It is not plain. `expression` under `likelihoodType=ONCO` asserts that abundant LRIG3 is a driver event, and in intestinal epithelium there is now mouse genetic evidence that it is. In glioma the published association runs the other way, with survival data behind it. The flag is defensible for some tissues and contradicted in others, which a per-gene boolean cannot express — the useful recommendation to a maintainer is that this flag should be read as tissue-conditional, not that it should be removed.

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No recurrent somatic LRIG3 hotspot residue has been published in any cancer; none of the 32 LRIG3 papers is a mutation cohort. This is the only event reported in the adult solid revisions of that period, and it has nothing behind it. LRIG3 is a long, broadly expressed cell-surface gene, which is the profile most likely to reach significance by artefact in a frequency-based driver analysis ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Groups: paediatric

**Supporting / Refuting**

- None found either way.

No study reporting recurrent or functionally characterised somatic LRIG3 missense variants in cancer was found.

### truncating — untested (low)

Groups: paediatric

**Supporting / Refuting**

- None found either way in cancer cohorts.

Paediatric reporting sets this event under a TSG label, which presumes that losing LRIG3 is tumour-promoting. The mouse genetics say the opposite in colon — hemizygous *Lrig3* loss protected against colonic tumours ([PMID:42674110](https://pubmed.ncbi.nlm.nih.gov/42674110/)) — while the glioma knockdown work supports the TSG reading ([PMID:19224171](https://pubmed.ncbi.nlm.nih.gov/19224171/), [PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/)). Since no cohort has reported recurrent truncating LRIG3 mutations in any tumour, the direction stays `untested` rather than `mixed`: the disagreement is about what a truncating allele would mean, not about an observation anyone has made.

### disruption — mixed (low)

Groups: paediatric

**Supporting**

- LRIG3 is one of the recurrent 5' fusion partners of ROS1 in non-small-cell lung cancer, in a fusion class that drives roughly 1–2% of NSCLC and is treatable with crizotinib and other ROS1 inhibitors — [PMID:28465216](https://pubmed.ncbi.nlm.nih.gov/28465216/)

**Refuting**

- The same source makes clear the oncogenic activity belongs to the ROS1 kinase domain; the 5' partner contributes promoter and, for some partners, dimerisation — LRIG3 is not the driver in a LRIG3-ROS1 fusion — [PMID:28465216](https://pubmed.ncbi.nlm.nih.gov/28465216/)

`mixed` for a specific reason: a structural event disrupting LRIG3 is genuinely clinically important when it is a LRIG3–ROS1 fusion, and genuinely uninformative about LRIG3 itself. The citation is a review rather than a primary cohort.

The practical point for the panels is the inverse of the usual one: **the only LRIG3 event with established clinical consequence is a structural rearrangement, and the four adult solid panels do not flag disruption at all.** Only the paediatric panel does, under a TSG label, which would route the finding to loss-of-function interpretation rather than to a ROS1 fusion call. Note that this is a therapeutic consequence of the *fusion*, not of LRIG3 status, so no `treatment` class is recorded for LRIG3 — the gene whose status selects the drug is ROS1.

## Evidence against

Searched deliberately, and this run found the thing the previous one missed. The query that mattered was not another cancer-type search but sorting the complete `LRIG3[Title]` list by date and reading the newest entries: that surfaced the 2026 conditional-knockout study ([PMID:42674110](https://pubmed.ncbi.nlm.nih.gov/42674110/)) and the 2026 skin overexpression study ([PMID:42218262](https://pubmed.ncbi.nlm.nih.gov/42218262/)), and reading backwards from the first of those gave the 2013 LRIG1/LRIG3 opposition paper ([PMID:23723069](https://pubmed.ncbi.nlm.nih.gov/23723069/)). A review that stops at the cancer-type searches will reconstruct the tumour-suppressor consensus and miss the mechanism papers that undercut it.

For the adult `hotspot` claim the artefact argument still applies with full force ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)): no recurrence claim for LRIG3 appears anywhere in the published literature, so whatever placed this gene on the adult panel was not a published cohort finding.

The paralogue trap was watched for throughout: LRIG1 is a far better-studied gene with a firm tumour-suppressor reputation, and a paper about LRIG1 is not evidence about LRIG3 — which is exactly the point [PMID:23723069](https://pubmed.ncbi.nlm.nih.gov/23723069/) and [PMID:42674110](https://pubmed.ncbi.nlm.nih.gov/42674110/) make, since the two proteins oppose each other.

## Sources

PMIDs 25708990, 36639372, 22038358, 19224171, 28465216, 33880997, 29489754 and 23770567 were resolved through PubMed on 2026-12-03 and are carried forward unchanged. PMIDs 42674110, 42218262, 23723069, 32107843, 33718179, 33222697 and 30412760 were resolved through PubMed on 2026-12-08. Titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Opposing Effects of LRIG1 and LRIG3 on EGFR Maintain Intestinal Homeostasis and Mitigate Likelihood of Colonic Neoplasia. *Cellular and molecular gastroenterology and hepatology* | 2026 | [PMID:42674110](https://pubmed.ncbi.nlm.nih.gov/42674110/) · [doi](https://doi.org/10.1016/j.jcmgh.2026.101873) |
| 2 | Leucine-rich repeat and immunoglobulin domain-containing protein-1 (Lrig1) negative regulatory action toward ErbB receptor tyrosine kinases is opposed by leucine-rich repeat and immunoglobulin domain-containing protein 3 (Lrig3). *The Journal of biological chemistry* | 2013 | [PMID:23723069](https://pubmed.ncbi.nlm.nih.gov/23723069/) · [doi](https://doi.org/10.1074/jbc.M113.486050) |
| 3 | Cutaneous gain-of-function mutation of LRIG3 leads to alopecia by upregulation of ERBB, PI3K/AKT, NOTCH1 signaling pathways. *Scientific reports* | 2026 | [PMID:42218262](https://pubmed.ncbi.nlm.nih.gov/42218262/) · [doi](https://doi.org/10.1038/s41598-026-54295-5) |
| 4 | LRIG3 modulates proliferation, apoptosis and invasion of glioblastoma cells as a potent tumor suppressor. *Journal of the neurological sciences* | 2015 | [PMID:25708990](https://pubmed.ncbi.nlm.nih.gov/25708990/) · [doi](https://doi.org/10.1016/j.jns.2015.02.015) |
| 5 | Glioma-derived LRIG3 interacts with NETO2 in tumor-associated macrophages to modulate microenvironment and suppress tumor growth. *Cell death & disease* | 2023 | [PMID:36639372](https://pubmed.ncbi.nlm.nih.gov/36639372/) · [doi](https://doi.org/10.1038/s41419-023-05555-z) |
| 6 | Effect of over-expressed LRIG3 on cell cycle and survival of glioma cells. *Journal of Huazhong University of Science and Technology. Medical sciences* | 2011 | [PMID:22038358](https://pubmed.ncbi.nlm.nih.gov/22038358/) · [doi](https://doi.org/10.1007/s11596-011-0579-9) |
| 7 | Effects of RNAi-mediated gene silencing of LRIG3 expression on cell cycle and survival of glioma cells. *Journal of Huazhong University of Science and Technology. Medical sciences* | 2009 | [PMID:19224171](https://pubmed.ncbi.nlm.nih.gov/19224171/) · [doi](https://doi.org/10.1007/s11596-009-0119-z) |
| 8 | LRIG3 Suppresses Angiogenesis by Regulating the PI3K/AKT/VEGFA Signaling Pathway in Glioma. *Frontiers in oncology* | 2021 | [PMID:33718179](https://pubmed.ncbi.nlm.nih.gov/33718179/) · [doi](https://doi.org/10.3389/fonc.2021.621154) |
| 9 | LRIG3 represses cell motility by inhibiting slug via inactivating ERK signaling in human colorectal cancer. *IUBMB life* | 2020 | [PMID:32107843](https://pubmed.ncbi.nlm.nih.gov/32107843/) · [doi](https://doi.org/10.1002/iub.2262) |
| 10 | Overexpressed LRIG3 gene ameliorates prostate cancer through suppression of cell invasion and migration. *International journal of biological macromolecules* | 2019 | [PMID:30412760](https://pubmed.ncbi.nlm.nih.gov/30412760/) · [doi](https://doi.org/10.1016/j.ijbiomac.2018.11.028) |
| 11 | ROS1 protein-tyrosine kinase inhibitors in the treatment of ROS1 fusion protein-driven non-small cell lung cancers. *Pharmacological research* | 2017 | [PMID:28465216](https://pubmed.ncbi.nlm.nih.gov/28465216/) · [doi](https://doi.org/10.1016/j.phrs.2017.04.022) |
| 12 | circ_LRIG3 contributes to the progression of hepatocellular carcinoma by elevating RNF38 via sponging miR-449a. *General physiology and biophysics* | 2021 | [PMID:33880997](https://pubmed.ncbi.nlm.nih.gov/33880997/) · [doi](https://doi.org/10.4149/gpb_2020044) |
| 13 | A novel circular RNA circ-LRIG3 facilitates the malignant progression of hepatocellular carcinoma by modulating the EZH2/STAT3 signaling. *Journal of experimental & clinical cancer research : CR* | 2020 | [PMID:33222697](https://pubmed.ncbi.nlm.nih.gov/33222697/) · [doi](https://doi.org/10.1186/s13046-020-01779-5) |
| 14 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 15 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "LRIG3",
  "hgnc_id": "HGNC:30991",
  "aliases": [
    "FLJ90440",
    "KIAA3016"
  ],
  "aliases_source": "HGNC:30991 and NCBI Gene GeneID:121227, read 2026-12-08. NCBI records no alternative gene symbol; the previous version of this file listed LIG3, which is DNA ligase 3 at 17q12 (HGNC:6600), a different gene.",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "NCG carries LRIG3 as a known cancer driver, which establishes it as cancer-associated. Its published direction of effect depends on the tissue: glioma, prostate and colorectal cell-line work describes it as a growth-suppressive negative regulator of EGFR, with high LRIG3 marking good prognosis in glioma, while LRIG3 also stabilises ERBB receptors in opposition to LRIG1, and 2026 mouse genetics found that deleting a single Lrig3 allele markedly reduced colonic tumour formation. The adult solid ONCO call is therefore not a plain sign error but a per-cancer-type rule; the paediatric TSG call has no paediatric evidence of any kind behind it.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "glioblastoma",
        "glioma",
        "colorectal",
        "prostate",
        "urothelial bladder",
        "non-small-cell lung cancer (as ROS1 fusion partner only)"
      ],
      "note": "Both classes are evidenced and neither is settled: enforced LRIG3 suppresses glioblastoma, prostate and colorectal cell-line growth and high LRIG3 predicts good glioma survival, while LRIG3 stabilises ERBB receptors against LRIG1 and hemizygous Lrig3 loss reduced colonic tumour formation in Apc-floxed mice. Confidence is low because there is no human cohort genomics for LRIG3 at all, much of the glioma work shares authors from one Wuhan group, and the two sides disagree even within colorectal cancer."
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
      "note": "Searched rather than skipped: the PubMed concept query LRIG3 AND (leukemia OR lymphoma OR myeloma), which maps through the lrig3 protein human supplementary concept rather than matching a title string, returns zero papers. Nothing in the 32-paper LRIG3 literature is haematological."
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
      "note": "Paediatric reporting lists LRIG3 as TSG with four events and no paediatric cohort or functional study of LRIG3 exists; the whole literature is adult tumour cell-line work and mouse developmental biology. Previously recorded as tsg by carrying the adult direction across, which is no longer defensible now that the adult direction is itself contested."
    }
  ],
  "events": [
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:23723069",
        "PMID:42674110",
        "PMID:42218262"
      ],
      "refuting": [
        "PMID:36639372",
        "PMID:22038358",
        "PMID:25708990"
      ],
      "note": "expression under likelihoodType=ONCO asserts that abundant LRIG3 is a driver event, and in intestinal epithelium there is now mouse genetic support: LRIG3 stabilises ERBB receptors against LRIG1, and deleting one Lrig3 allele reduced EGFR signalling and colonic tumour formation. In glioma the association runs the other way, with survival data behind it. The flag is tissue-conditional rather than simply wrong, which a per-gene boolean cannot express."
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
      "note": "No recurrent somatic LRIG3 hotspot residue has been published in any cancer, and none of the 32 LRIG3 papers is a mutation cohort. This is the only event reported in the adult solid revisions of that period. A long, broadly expressed cell-surface gene is the profile most likely to reach significance by artefact in a frequency-based driver scan."
    },
    {
      "event": "missense",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study reporting recurrent or functionally characterised somatic LRIG3 missense variants in cancer was found."
    },
    {
      "event": "truncating",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort has reported recurrent truncating LRIG3 mutations in any tumour, so nothing has been observed to judge. What a truncating allele would mean is itself disputed: the glioma knockdown work predicts tumour promotion, while hemizygous Lrig3 loss protected mice against colonic tumours."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:28465216"
      ],
      "refuting": [
        "PMID:28465216"
      ],
      "note": "LRIG3 is one of the recurrent 5' fusion partners of ROS1 in non-small-cell lung cancer, a directly actionable fusion class, but the oncogenic activity belongs to the ROS1 kinase domain and LRIG3 is not the driver. The citation is a review rather than a primary cohort. The only LRIG3 event with established clinical consequence is a structural rearrangement, and the four adult solid panels do not flag disruption at all."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 2 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "TSG",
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
      "status": "listed",
      "role": "ONCO/TSG",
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
      "status": "absent",
      "role": "",
      "detail": "Not among the 1247 genes in the OncoKB cancer gene list.",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "MSK-IMPACT column reads No in the OncoKB cancer gene list.",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "MSK-IMPACT Heme column reads No in the OncoKB cancer gene list.",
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
      "detail": "FoundationOne column reads No in the OncoKB cancer gene list.",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "FoundationOne Heme column reads No in the OncoKB cancer gene list.",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:42674110",
      "type": "publication",
      "title": "Opposing Effects of LRIG1 and LRIG3 on EGFR Maintain Intestinal Homeostasis and Mitigate Likelihood of Colonic Neoplasia.",
      "journal": "Cellular and molecular gastroenterology and hepatology",
      "year": 2026,
      "pmid": "42674110",
      "doi": "10.1016/j.jcmgh.2026.101873",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42674110/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23723069",
      "type": "publication",
      "title": "Leucine-rich repeat and immunoglobulin domain-containing protein-1 (Lrig1) negative regulatory action toward ErbB receptor tyrosine kinases is opposed by leucine-rich repeat and immunoglobulin domain-containing protein 3 (Lrig3).",
      "journal": "The Journal of biological chemistry",
      "year": 2013,
      "pmid": "23723069",
      "doi": "10.1074/jbc.M113.486050",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23723069/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42218262",
      "type": "publication",
      "title": "Cutaneous gain-of-function mutation of LRIG3 leads to alopecia by upregulation of ERBB, PI3K/AKT, NOTCH1 signaling pathways.",
      "journal": "Scientific reports",
      "year": 2026,
      "pmid": "42218262",
      "doi": "10.1038/s41598-026-54295-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42218262/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25708990",
      "type": "publication",
      "title": "LRIG3 modulates proliferation, apoptosis and invasion of glioblastoma cells as a potent tumor suppressor.",
      "journal": "Journal of the neurological sciences",
      "year": 2015,
      "pmid": "25708990",
      "doi": "10.1016/j.jns.2015.02.015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25708990/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:36639372",
      "type": "publication",
      "title": "Glioma-derived LRIG3 interacts with NETO2 in tumor-associated macrophages to modulate microenvironment and suppress tumor growth.",
      "journal": "Cell death & disease",
      "year": 2023,
      "pmid": "36639372",
      "doi": "10.1038/s41419-023-05555-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36639372/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:22038358",
      "type": "publication",
      "title": "Effect of over-expressed LRIG3 on cell cycle and survival of glioma cells.",
      "journal": "Journal of Huazhong University of Science and Technology. Medical sciences",
      "year": 2011,
      "pmid": "22038358",
      "doi": "10.1007/s11596-011-0579-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22038358/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:19224171",
      "type": "publication",
      "title": "Effects of RNAi-mediated gene silencing of LRIG3 expression on cell cycle and survival of glioma cells.",
      "journal": "Journal of Huazhong University of Science and Technology. Medical sciences",
      "year": 2009,
      "pmid": "19224171",
      "doi": "10.1007/s11596-009-0119-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19224171/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:33718179",
      "type": "publication",
      "title": "LRIG3 Suppresses Angiogenesis by Regulating the PI3K/AKT/VEGFA Signaling Pathway in Glioma.",
      "journal": "Frontiers in oncology",
      "year": 2021,
      "pmid": "33718179",
      "doi": "10.3389/fonc.2021.621154",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33718179/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32107843",
      "type": "publication",
      "title": "LRIG3 represses cell motility by inhibiting slug via inactivating ERK signaling in human colorectal cancer.",
      "journal": "IUBMB life",
      "year": 2020,
      "pmid": "32107843",
      "doi": "10.1002/iub.2262",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32107843/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30412760",
      "type": "publication",
      "title": "Overexpressed LRIG3 gene ameliorates prostate cancer through suppression of cell invasion and migration.",
      "journal": "International journal of biological macromolecules",
      "year": 2019,
      "pmid": "30412760",
      "doi": "10.1016/j.ijbiomac.2018.11.028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30412760/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28465216",
      "type": "publication",
      "title": "ROS1 protein-tyrosine kinase inhibitors in the treatment of ROS1 fusion protein-driven non-small cell lung cancers.",
      "journal": "Pharmacological research",
      "year": 2017,
      "pmid": "28465216",
      "doi": "10.1016/j.phrs.2017.04.022",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28465216/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:33880997",
      "type": "publication",
      "title": "circ_LRIG3 contributes to the progression of hepatocellular carcinoma by elevating RNF38 via sponging miR-449a.",
      "journal": "General physiology and biophysics",
      "year": 2021,
      "pmid": "33880997",
      "doi": "10.4149/gpb_2020044",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33880997/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:33222697",
      "type": "publication",
      "title": "A novel circular RNA circ-LRIG3 facilitates the malignant progression of hepatocellular carcinoma by modulating the EZH2/STAT3 signaling.",
      "journal": "Journal of experimental & clinical cancer research : CR",
      "year": 2020,
      "pmid": "33222697",
      "doi": "10.1186/s13046-020-01779-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33222697/",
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
    }
  ]
}
```
