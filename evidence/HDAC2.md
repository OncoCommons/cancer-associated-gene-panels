# HDAC2 — evidence as a cancer driver

HDAC2 (HGNC:4853, histone deacetylase 2, 6q21) is a class I histone deacetylase and a core component of the Sin3, NuRD and CoREST transcriptional repressor complexes. In adult solid tumours it is called a tumour suppressor with missense, truncating, disruption and deletion reported; in paediatric cancers it is called an oncogene with six events including both amplification and deletion. The two calls disagree with each other, and the literature genuinely supports both readings — in the same tumour type. Truncating frameshifts in an exon-1 poly(A) tract inactivate HDAC2 in microsatellite-unstable colorectal and endometrial cancers, which is tumour suppressor behaviour; and HDAC2 is induced by loss of APC, over-expressed in the majority of human colon cancers, and required to keep colon cancer cells from apoptosis, which is oncogene behaviour. The honest answer is still `mixed-signals`. What this review adds is a third class that was missing: the single best-evidenced HDAC2 claim in the literature is not a driver claim at all but a **treatment** one — the truncating mutation confers resistance to HDAC inhibitors, and selective HDAC1/HDAC2 inhibition is a dependency in neuroblastoma. The sharper negative finding is unchanged: almost every event reported beyond *truncating* has no published support.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Aliases searched

Resolved from NCBI Gene GeneID:3066 on 2026-12-08, not from memory.

| Alias | What it yielded |
| --- | --- |
| `HDAC2` (HGNC symbol) | The whole cancer literature used below. |
| `KDAC2`, `YAF1`, `RPD3`, `HD2` | Nothing in cancer. `RPD3` returns the yeast homologue's chromatin literature and `HD2` returns plant histone deacetylases — both different proteins. Checked and discarded. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 9 entries, best 4 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 2 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | absent | — | Not in the MSK-IMPACT column of OncoKB's cancerGeneList.txt. |
| MSK-IMPACT Heme | absent | — | Not in the MSK-HEME column of OncoKB's cancerGeneList.txt. |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | Not in the FOUNDATION ONE column of OncoKB's cancerGeneList.txt. |
| FoundationOne Heme | absent | — | Not in the FOUNDATION ONE HEME column of OncoKB's cancerGeneList.txt. |

## Gene class by cancer type

### Adult solid tumours — ONCO, TSG and treatment all supported; moderate confidence

The tumour-suppressor case is the better-known one and it is specific. Truncating mutations in HDAC2 were identified in sporadic carcinomas with microsatellite instability and in tumours from individuals with hereditary non-polyposis colorectal cancer; the frameshift causes loss of HDAC2 protein expression and of enzymatic activity, and renders cells resistant to the antiproliferative and proapoptotic effects of HDAC inhibitors [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/). The mutation has a transcriptional consequence: HDAC2-mutant MSI colorectal lines show a distinct expression signature with up-regulation of tyrosine kinases, cell-cycle mediators and angiogenic factors, loss of HDAC2 recruitment and gain of H4 hyperacetylation at those promoters, all reversible by transfecting wild-type HDAC2 [PMID:18264134](https://pubmed.ncbi.nlm.nih.gov/18264134/). An independent study put the frequency at 43% of MSI colon cancers versus 7% of microsatellite-stable ones, with mutation associated with complete or regional loss of HDAC2 protein, and showed the functional consequence runs through APAF1 [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/).

The oncogene case is equally concrete and sits in the same organ. HDAC2 expression is *induced* by loss of the APC tumour suppressor, in a Wnt- and c-Myc-dependent manner; HDAC2 is increased in the majority of human colon cancer explants and in the mucosa and polyps of APC-deficient mice; HDAC2 is required for, and sufficient on its own to prevent, apoptosis of colonic cancer cells; and interfering with HDAC2 using valproic acid largely diminishes adenoma formation in APC-min mice [PMID:15144953](https://pubmed.ncbi.nlm.nih.gov/15144953/). Protein-level work also finds HDAC2 among the markers distinguishing aneuploid from diploid colorectal cancers, with aneuploidy carrying the poorer prognosis [PMID:21290163](https://pubmed.ncbi.nlm.nih.gov/21290163/). HDAC2 also turns up as a candidate significantly-mutated gene in a 109-case whole-exome study of microdissected pancreatic ductal adenocarcinoma [PMID:25855536](https://pubmed.ncbi.nlm.nih.gov/25855536/), recorded as such by the Network of Cancer Genes; that is a statistical call in a cohort with high-frequency chromatin-remodelling alterations, not a per-gene result the paper argues for.

**The treatment class, which this review adds.** The claim is of the resistance kind and it comes from the same Nature Genetics cohort that supplies the tumour-suppressor case: cells carrying the truncating HDAC2 allele become resistant to the antiproliferative and proapoptotic effects of HDAC inhibitors [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/), and the APAF1 work shows a concrete mechanism for the altered apoptotic response [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/). This is the one HDAC2 claim with a direct bearing on what a clinician would do, and it is a better reason to report the truncating event than the driver argument is. There is a target-kind claim too, but it belongs to the paediatric section below.

These readings are not irreconcilable — HDAC2 is plausibly dose-sensitive and context-dependent — but no publication found in this review reconciles them, so the file records all three classes rather than choosing.

### Haematological — reviewed, no driver role; low confidence

Not reviewed in the previous version of this file. Searching the symbol against leukaemia, lymphoma and myeloma returns ten papers, none of which reports a recurrent somatic HDAC2 alteration in any haematological malignancy. The two most relevant point in opposite directions and neither is a driver result: in 28 cases of classical Hodgkin lymphoma, HDAC2 was expressed at a *lower* level in Hodgkin Reed-Sternberg cells than HDAC1, HDAC3 and HDAC11, and unlike HDAC1 it showed no association with progression-free or overall survival [PMID:29481474](https://pubmed.ncbi.nlm.nih.gov/29481474/); and in Ph+ leukaemia cell lines HDAC2 interacts with CFTR and represses the PTEN promoter, with HDAC2 inhibition raising PTEN and reducing downstream PDK1 and mTOR activity [PMID:28235656](https://pubmed.ncbi.nlm.nih.gov/28235656/). Cell-line mechanism and a 28-case immunohistochemistry series do not make a driver, and no panel in this repository lists HDAC2 in this group.

### Paediatric — ONCO and treatment (low confidence); matches the panel, but mostly for the wrong kind of reason

The paediatric evidence exists and points to `ONCO`, but it is overwhelmingly functional and therapeutic rather than genomic. In MYCN-amplified neuroblastoma, MYCN recruits HDAC2 to the miR-183 promoter and the two jointly repress a tumour-suppressive microRNA; HDAC2 depletion induces miR-183 and HDAC2 over-expression counteracts that induction [PMID:23625969](https://pubmed.ncbi.nlm.nih.gov/23625969/). Selective HDAC1/HDAC2 inhibition, by small molecule or by RNA interference, induces differentiation and decreases viability in neuroblastoma cell lines [PMID:23706636](https://pubmed.ncbi.nlm.nih.gov/23706636/) — a target-kind treatment claim, preclinical.

One genomic thread is new and worth stating precisely. The Network of Cancer Genes records HDAC2 as a **candidate** driver called by MuSiC in the paediatric arm of the 961-tumour childhood pan-cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/). That paper identifies 149 putative driver genes across 24 molecular cancer types and does not single HDAC2 out; a significance call inside such a list is exactly the kind of claim Lawrence 2013 shows can arise by artefact [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). So the paediatric coding events are not quite as unsupported as the previous review concluded — there is a statistical candidate listing behind them — but nobody has reported a recurrent HDAC2 alteration in a paediatric tumour and described it.

## Events

### truncating — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Truncating HDAC2 mutations in MSI carcinomas and HNPCC tumours cause loss of protein and enzymatic activity, and confer resistance to HDAC inhibition — [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/)
- HDAC2-truncated cells derepress tyrosine kinase, cell-cycle and angiogenic genes, reversibly on wild-type transfection — [PMID:18264134](https://pubmed.ncbi.nlm.nih.gov/18264134/)
- Poly(A) frameshifts in 43% of MSI colon cancers versus 7% of MSS, with tumour-specific loss of HDAC2 protein and APAF1-mediated apoptotic resistance — [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/)

**Refuting**

- The same study states that HDAC2 inactivation is "a consequence of epigenetic MLH1 inactivation leading to MSI" — that is, downstream of the mismatch-repair defect rather than independently selected — [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/)

The one paper is cited on both sides deliberately, because it carries the strongest frequency data *and* the strongest reason to doubt the inference. A homopolymer tract in a coding exon mutates at high rate once mismatch repair fails, so a high frequency in MSI tumours is expected whether or not the loss confers any advantage; the 43% versus 7% contrast is exactly what a hypermutable tract looks like. What the truncation demonstrably does is change drug response, which is why this file now records `treatment` as a class: reporting the event is well justified on therapeutic grounds even if it turns out not to be a selected driver event.

### hotspot — mixed (low)

Groups: paediatric

**Supporting**

- The HDAC2 lesion is positionally recurrent: a frameshift in the exon-1 poly(A) tract, at the same place in tumour after tumour — [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/)

**Refuting**

- That recurrence is attributed to mismatch-repair failure at a homopolymer run rather than to selection at a functional site — [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/)

Both of these are adult colorectal and endometrial findings. The panel that sets `hotspot` for HDAC2 is the paediatric one, where microsatellite instability is uncommon, and this review found no paediatric study reporting a recurrent HDAC2 position at all.

### missense — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Every published HDAC2 mutation finding this review located is a frameshift indel in the exon-1 poly(A) tract. No publication reporting recurrent or functionally characterised HDAC2 *missense* variants in any tumour type was found. The nearest thing to support is indirect and statistical: NCG records HDAC2 as a candidate significantly-mutated gene in paediatric pan-cancer [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) and in pancreatic ductal adenocarcinoma [PMID:25855536](https://pubmed.ncbi.nlm.nih.gov/25855536/), neither of which describes the variants.

### disruption — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- Neither. No publication describing structural disruption of the HDAC2 gene body as a driver event was found.

Mechanistically it would be consistent with the truncating story — disruption removes the protein, as the frameshift does — but consistency is not evidence, and nobody appears to have reported it.

### deletion — untested (moderate)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- Neither. Searches for HDAC2 with amplification, deletion or copy number in the title returned no study of HDAC2 copy number in tumours.

Note also that the paediatric panel sets `deletion` while calling the gene `ONCO`.

### amplification — untested (moderate)

Groups: paediatric

**Supporting / Refuting**

- Neither. No study of focal HDAC2 amplification was found.

The paediatric oncogene case rests on expression and dependency [PMID:23625969](https://pubmed.ncbi.nlm.nih.gov/23625969/), [PMID:23706636](https://pubmed.ncbi.nlm.nih.gov/23706636/), neither of which involves a copy-number gain of HDAC2.

## Evidence against

Searched deliberately. PubMed was queried for HDAC2 with *truncating mutation*, with *mutation* and microsatellite instability, with *colorectal*, with *overexpression*/*expression*, with *amplification*, *deletion* and *copy number*, with haematological tumour types, and with paediatric tumour types; the aliases `KDAC2`, `YAF1` and `RPD3` were searched and returned nothing in cancer; the standard significance-artefact argument was also considered [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/).

Four genuine negatives came out of it. First, the strongest frequency study for the truncating event frames that event as downstream of MSI rather than independently selected [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/) — the nearest thing in this file to a published passenger argument. Second, a substantial body of work in the same tumour type argues the opposite direction of effect entirely [PMID:15144953](https://pubmed.ncbi.nlm.nih.gov/15144953/). Third, in classical Hodgkin lymphoma HDAC2 is expressed at a *lower* level in the malignant cells and carries no prognostic signal, where HDAC1 does [PMID:29481474](https://pubmed.ncbi.nlm.nih.gov/29481474/). Fourth, the absence is informative: missense, disruption, deletion and amplification of HDAC2 are flagged by panels in this repository and, as far as this review can establish, have never been reported as driver events by anyone.

## Sources

Resolved through PubMed on 2026-12-02 (items 1–8) and 2026-12-08 (items 9–12); titles, journals, years and DOIs are as the API returned them. Aliases were resolved through the NCBI Gene E-utilities summary for GeneID 3066 on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | A truncating mutation of HDAC2 in human cancers confers resistance to histone deacetylase inhibition *Nature Genetics* | 2006 | [PMID:16642021](https://pubmed.ncbi.nlm.nih.gov/16642021/) · [doi](https://doi.org/10.1038/ng1773) |
| 2 | Transforming pathways unleashed by a HDAC2 mutation in human cancer *Oncogene* | 2008 | [PMID:18264134](https://pubmed.ncbi.nlm.nih.gov/18264134/) · [doi](https://doi.org/10.1038/onc.2008.31) |
| 3 | An inactivating mutation in HDAC2 leads to dysregulation of apoptosis mediated by APAF1 *Gastroenterology* | 2008 | [PMID:18834886](https://pubmed.ncbi.nlm.nih.gov/18834886/) · [doi](https://doi.org/10.1053/j.gastro.2008.07.078) |
| 4 | Induction of HDAC2 expression upon loss of APC in colorectal tumorigenesis *Cancer Cell* | 2004 | [PMID:15144953](https://pubmed.ncbi.nlm.nih.gov/15144953/) · [doi](https://doi.org/10.1016/s1535-6108(04)00114-x) |
| 5 | HDAC2 and TXNL1 distinguish aneuploid from diploid colorectal cancers *Cellular and Molecular Life Sciences* | 2011 | [PMID:21290163](https://pubmed.ncbi.nlm.nih.gov/21290163/) · [doi](https://doi.org/10.1007/s00018-011-0628-3) |
| 6 | MYCN and HDAC2 cooperate to repress miR-183 signaling in neuroblastoma *Nucleic Acids Research* | 2013 | [PMID:23625969](https://pubmed.ncbi.nlm.nih.gov/23625969/) · [doi](https://doi.org/10.1093/nar/gkt346) |
| 7 | Selective HDAC1/HDAC2 inhibitors induce neuroblastoma differentiation *Chemistry & Biology* | 2013 | [PMID:23706636](https://pubmed.ncbi.nlm.nih.gov/23706636/) · [doi](https://doi.org/10.1016/j.chembiol.2013.03.020) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | Clinicopathological features and prediction values of HDAC1, HDAC2, HDAC3, and HDAC11 in classical Hodgkin lymphoma. *Anti-cancer drugs* | 2018 | [PMID:29481474](https://pubmed.ncbi.nlm.nih.gov/29481474/) · [doi](https://doi.org/10.1097/CAD.0000000000000610) |
| 10 | High-expressing cystic fibrosis transmembrane conductance regulator interacts with histone deacetylase 2 to promote the development of Ph+ leukemia through the HDAC2-mediated PTEN pathway. *Leukemia research* | 2017 | [PMID:28235656](https://pubmed.ncbi.nlm.nih.gov/28235656/) · [doi](https://doi.org/10.1016/j.leukres.2017.02.004) |
| 11 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 12 | Whole-exome sequencing of pancreatic cancer defines genetic diversity and therapeutic targets. *Nature communications* | 2015 | [PMID:25855536](https://pubmed.ncbi.nlm.nih.gov/25855536/) · [doi](https://doi.org/10.1038/ncomms7744) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "HDAC2",
  "hgnc_id": "HGNC:4853",
  "aliases": [
    "HD2",
    "KDAC2",
    "RPD3",
    "YAF1"
  ],
  "aliases_source": "NCBI Gene GeneID:3066 (E-utilities esummary otheraliases), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "The published work on HDAC2 pulls both ways inside the same tumour type: exon-1 poly(A) frameshifts inactivate it in microsatellite-unstable colorectal and endometrial cancer, while in the same organ HDAC2 is induced by APC loss, over-expressed in most colon cancers and required to block apoptosis — and the strongest frequency study attributes the truncating recurrence to mismatch-repair failure rather than selection. The best-evidenced HDAC2 claim is therapeutic rather than causal: the truncating allele confers resistance to HDAC inhibitors, which is a better reason to report the event than the driver argument is.",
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
        "colorectal carcinoma (microsatellite-unstable)",
        "endometrial carcinoma",
        "pancreatic ductal adenocarcinoma"
      ],
      "note": "Three independent studies support the tumour-suppressor reading through the exon-1 poly(A) frameshift, loss of protein and enzymatic activity, and an APAF1-mediated apoptotic defect; an equally concrete body of work in the same organ supports the oncogene reading through APC-driven induction, overexpression in most colon cancers and a requirement for HDAC2 to prevent apoptosis. Neither side has been reconciled in print, so both classes are recorded. The treatment class is of the resistance kind: the truncating allele makes cells resistant to the antiproliferative and proapoptotic effects of HDAC inhibition."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "classical Hodgkin lymphoma",
        "Ph+ leukaemia"
      ],
      "note": "Reviewed for this version: ten title-level papers, none reporting a recurrent somatic HDAC2 alteration in any haematological malignancy. In classical Hodgkin lymphoma HDAC2 is expressed at a lower level in Reed-Sternberg cells than HDAC1, HDAC3 and HDAC11 and carries no survival association, and the Ph+ leukaemia work is a cell-line CFTR-HDAC2-PTEN mechanism rather than a driver result. No panel in this repository lists HDAC2 in this group."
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
        "neuroblastoma"
      ],
      "note": "The paediatric evidence points to ONCO and matches the paediatric call, but it is dependency and expression work rather than genomics: MYCN recruits HDAC2 to repress miR-183, and selective HDAC1/HDAC2 inhibition induces differentiation and reduces viability in neuroblastoma lines, which is a preclinical target-kind treatment claim. The one genomic thread is NCG's record of HDAC2 as a statistical candidate driver in the 961-tumour childhood pan-cancer cohort, a list of 149 putative drivers in which HDAC2 is not singled out."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:16642021",
        "PMID:18264134",
        "PMID:18834886"
      ],
      "refuting": [
        "PMID:18834886"
      ],
      "note": "Poly(A) frameshifts occur in 43% of MSI colon cancers against 7% of microsatellite-stable ones, abolish HDAC2 protein and activity, derepress tyrosine-kinase and cell-cycle genes reversibly, and block APAF1-mediated apoptosis. The same study attributes the recurrence to mismatch-repair failure at a homopolymer run rather than to selection, which is exactly what a hypermutable tract looks like. The event is worth reporting regardless, because the truncation confers resistance to HDAC inhibitors."
    },
    {
      "event": "hotspot",
      "groups": [
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:16642021"
      ],
      "refuting": [
        "PMID:18834886"
      ],
      "note": "The HDAC2 lesion is positionally recurrent, a frameshift at the same exon-1 poly(A) tract in tumour after tumour, but that recurrence is attributed to mismatch-repair failure rather than to selection at a functional site. Both observations are adult colorectal and endometrial, while the only panel setting this flag is the paediatric one, where microsatellite instability is uncommon. No paediatric study reporting a recurrent HDAC2 position was found."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Every published HDAC2 mutation finding located here is a frameshift indel in the exon-1 poly(A) tract; no recurrent or functionally characterised HDAC2 missense variant has been reported in any tumour type. The nearest thing to support is indirect: NCG records HDAC2 as a candidate significantly-mutated gene in paediatric pan-cancer and in pancreatic ductal adenocarcinoma, neither of which describes the variants."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication describing structural disruption of the HDAC2 gene body as a driver event was found. It would be mechanistically consistent with the truncating story, since disruption removes the protein as the frameshift does, but consistency is not evidence."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Searches for HDAC2 with amplification, deletion or copy number in the title returned no study of HDAC2 copy number in tumours. Note also that the paediatric panel sets deletion while calling the gene ONCO."
    },
    {
      "event": "amplification",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No study of focal HDAC2 amplification was found. The paediatric oncogene case rests on expression and dependency work, neither of which involves a copy-number gain of HDAC2."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 9 entries, best 4 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 2 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "status": "absent",
      "role": "",
      "detail": "Not in the MSK-IMPACT column of OncoKB's cancerGeneList.txt.",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "Not in the MSK-HEME column of OncoKB's cancerGeneList.txt.",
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
      "detail": "Not in the FOUNDATION ONE column of OncoKB's cancerGeneList.txt.",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "Not in the FOUNDATION ONE HEME column of OncoKB's cancerGeneList.txt.",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:16642021",
      "type": "publication",
      "title": "A truncating mutation of HDAC2 in human cancers confers resistance to histone deacetylase inhibition.",
      "journal": "Nature genetics",
      "year": 2006,
      "pmid": "16642021",
      "doi": "10.1038/ng1773",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16642021/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18264134",
      "type": "publication",
      "title": "Transforming pathways unleashed by a HDAC2 mutation in human cancer.",
      "journal": "Oncogene",
      "year": 2008,
      "pmid": "18264134",
      "doi": "10.1038/onc.2008.31",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18264134/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18834886",
      "type": "publication",
      "title": "An inactivating mutation in HDAC2 leads to dysregulation of apoptosis mediated by APAF1.",
      "journal": "Gastroenterology",
      "year": 2008,
      "pmid": "18834886",
      "doi": "10.1053/j.gastro.2008.07.078",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18834886/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15144953",
      "type": "publication",
      "title": "Induction of HDAC2 expression upon loss of APC in colorectal tumorigenesis.",
      "journal": "Cancer cell",
      "year": 2004,
      "pmid": "15144953",
      "doi": "10.1016/s1535-6108(04)00114-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15144953/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21290163",
      "type": "publication",
      "title": "HDAC2 and TXNL1 distinguish aneuploid from diploid colorectal cancers.",
      "journal": "Cellular and molecular life sciences : CMLS",
      "year": 2011,
      "pmid": "21290163",
      "doi": "10.1007/s00018-011-0628-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21290163/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23625969",
      "type": "publication",
      "title": "MYCN and HDAC2 cooperate to repress miR-183 signaling in neuroblastoma.",
      "journal": "Nucleic acids research",
      "year": 2013,
      "pmid": "23625969",
      "doi": "10.1093/nar/gkt346",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23625969/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23706636",
      "type": "publication",
      "title": "Selective HDAC1/HDAC2 inhibitors induce neuroblastoma differentiation.",
      "journal": "Chemistry & biology",
      "year": 2013,
      "pmid": "23706636",
      "doi": "10.1016/j.chembiol.2013.03.020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23706636/",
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
      "id": "PMID:29481474",
      "type": "publication",
      "title": "Clinicopathological features and prediction values of HDAC1, HDAC2, HDAC3, and HDAC11 in classical Hodgkin lymphoma.",
      "journal": "Anti-cancer drugs",
      "year": 2018,
      "pmid": "29481474",
      "doi": "10.1097/CAD.0000000000000610",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29481474/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28235656",
      "type": "publication",
      "title": "High-expressing cystic fibrosis transmembrane conductance regulator interacts with histone deacetylase 2 to promote the development of Ph+ leukemia through the HDAC2-mediated PTEN pathway.",
      "journal": "Leukemia research",
      "year": 2017,
      "pmid": "28235656",
      "doi": "10.1016/j.leukres.2017.02.004",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28235656/",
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
      "id": "PMID:25855536",
      "type": "publication",
      "title": "Whole-exome sequencing of pancreatic cancer defines genetic diversity and therapeutic targets.",
      "journal": "Nature communications",
      "year": 2015,
      "pmid": "25855536",
      "doi": "10.1038/ncomms7744",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25855536/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
