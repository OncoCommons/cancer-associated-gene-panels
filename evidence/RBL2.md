# RBL2 — evidence as a cancer driver

RBL2 encodes p130 (pRb2), which with RB1 and RBL1/p107 forms the retinoblastoma family of pocket proteins that repress E2F-dependent cell cycle genes in quiescence [PMID:17531812](https://pubmed.ncbi.nlm.nih.gov/17531812/). It is listed as a TSG in adult solid tumours with every event type on, and the TSG direction is the best supported of any gene in this batch after MCPH1. The strongest result is a mouse genetic interaction: Fgfr1 knockout suppressed tumour development in a small cell lung cancer model lacking Rbl2 but had no effect in Rbl2 wild-type mice, and loss of RBL2 induced FGFR1 expression while restoring RBL2 repressed it [PMID:32973083](https://pubmed.ncbi.nlm.nih.gov/32973083/). That is a tumour suppressor behaving as one, in vivo, in a defined tumour type. Human cohort evidence is weaker: a targeted screen of the RBL2 nuclear localisation signal region in 51 endemic Burkitt lymphomas found pRb2/p130 protein expressed in 84% of cases and detected **no** RBL2 mutations [PMID:19691827](https://pubmed.ncbi.nlm.nih.gov/19691827/), and the only human germline cancer claim is an association between mutations in RBL2 acetylation hotspots and breast cancer risk [PMID:35385527](https://pubmed.ncbi.nlm.nih.gov/35385527/). Germline biallelic loss of RBL2 causes a neurodevelopmental disorder, not a cancer syndrome [PMID:32105419](https://pubmed.ncbi.nlm.nih.gov/32105419/). RBL2 is absent from the OncoKB curated gene list.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 4 of 18 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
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

### Adult solid tumours — TSG, moderate confidence

The retinoblastoma family carries a strong prior, and the honest finding is that RBL2's own evidence is good in mice and thin in human cohorts.

The mouse work is the anchor. In small cell lung cancer models, increased FGFR1 promoted tumorigenic progression in precancerous neuroendocrine cells, and critically, Fgfr1 knockout suppressed tumour development in mice lacking the Rbl2 tumour suppressor but did not affect a model with wild-type Rbl2; loss of RBL2 induced FGFR1 expression and restoration of RBL2 repressed it [PMID:32973083](https://pubmed.ncbi.nlm.nih.gov/32973083/). That is a tumour-suppressive function demonstrated by genetic interaction in vivo rather than inferred from expression. Mechanistically, RBL2/p130 sits in a multisubunit complex with E2F4 that represses cell-cycle-dependent genes in quiescence [PMID:17531812](https://pubmed.ncbi.nlm.nih.gov/17531812/), and the pRb/RBL2-E2F axis regulates cancer stem cell formation and G0 entry and exit [PMID:38678032](https://pubmed.ncbi.nlm.nih.gov/38678032/).

Human evidence is mostly indirect. miR-106b-5p promotes gastric cancer progression by directly targeting RBL2 as a tumour suppressor [PMID:41318838](https://pubmed.ncbi.nlm.nih.gov/41318838/); HOXB9 blocks pancreatic cancer proliferation through a DNMT1/RBL2/c-Myc axis [PMID:35182659](https://pubmed.ncbi.nlm.nih.gov/35182659/); nucleosome positioning around the Rbl2/p130 transcription start site has been studied in breast cancer [PMID:29417345](https://pubmed.ncbi.nlm.nih.gov/29417345/). The one human genetic claim is that mutations in RBL2 acetylation hotspots are associated with increased breast cancer risk [PMID:35385527](https://pubmed.ncbi.nlm.nih.gov/35385527/), a single study. `tsg` is recorded at moderate confidence on the strength of the mouse genetics, with the explicit caveat that no human cohort establishes recurrent somatic RBL2 inactivation and the gene is not in the OncoKB curated gene list.

### Haematological — no class supported, low confidence — a dedicated screen was negative

This group was reviewed and produced the only directly negative cohort result in this batch. Fifty-one endemic Burkitt lymphoma biopsies from Uganda were assessed by immunohistochemistry for pRb2/p130 and screened by PCR and direct sequencing across exons 19-22, the region containing the nuclear localisation signal where RBL2 mutations had previously been described in Burkitt lymphoma. Nearly all cases (84%) expressed pRb2, most at high level, localisation was predominantly nuclear, and **no RBL2 mutations were detected** [PMID:19691827](https://pubmed.ncbi.nlm.nih.gov/19691827/).

The limitation is scope: four exons, one lymphoma subtype, 51 cases. It does not exclude RBL2 involvement in haematological malignancy generally. But it is a study that looked for the mutations and did not find them, which is a different and more useful kind of empty than no study at all. The class is `none` at low confidence.

### Paediatric — no class supported, low confidence

Reviewed through the germline route, because biallelic RBL2 loss of function is a recognised paediatric condition and would be the natural place for a childhood tumour predisposition to appear. Exome sequencing in two siblings with severe intellectual disability, stereotypies and dysmorphic features identified biallelic loss-of-function RBL2 variants and established the gene as a candidate for an autosomal recessive neurodevelopmental disorder [PMID:32105419](https://pubmed.ncbi.nlm.nih.gov/32105419/); a progressive RBL2-associated neurodevelopmental disorder has since been characterised in a larger clinical and genetic series [PMID:39692517](https://pubmed.ncbi.nlm.nih.gov/39692517/). Neither reports a malignancy. The only neoplasm reported in this context is orbital nodular fasciitis in a child with a biallelic germline RBL2 variant [PMID:35487417](https://pubmed.ncbi.nlm.nih.gov/35487417/), and nodular fasciitis is a benign self-limiting myofibroblastic lesion. The class is `none` at low confidence.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic RBL2 hotspot has been reported in any tumour type.

**Refuting**

- None found, but the Burkitt lymphoma screen of exons 19-22 detected no RBL2 mutations of any kind in 51 cases ([PMID:19691827](https://pubmed.ncbi.nlm.nih.gov/19691827/)).

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None somatic and recurrent. The one human missense claim is germline: mutations in RBL2 acetylation hotspots associated with increased breast cancer risk ([PMID:35385527](https://pubmed.ncbi.nlm.nih.gov/35385527/)).

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None somatic. Biallelic germline truncating RBL2 variants are well described, but as the cause of a neurodevelopmental disorder rather than in tumours ([PMID:32105419](https://pubmed.ncbi.nlm.nih.gov/32105419/)).

**Refuting**

- A dedicated screen of RBL2 exons 19-22 in 51 Burkitt lymphomas detected no mutations, including no truncating ones ([PMID:19691827](https://pubmed.ncbi.nlm.nih.gov/19691827/)).

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural disruption of the RBL2 gene body has been reported in a tumour cohort.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal RBL2 amplification has been reported.

**Refuting**

- Against the direction: all the functional evidence describes RBL2 restraining proliferation, so gain is not the event the biology predicts ([PMID:32973083](https://pubmed.ncbi.nlm.nih.gov/32973083/)).

### deletion — supporting (low)

Groups: adult_solid

**Supporting**

- Rbl2-null mice develop small cell lung cancer in a way that depends on FGFR1, while Fgfr1 knockout has no effect in Rbl2 wild-type animals, and RBL2 loss induces FGFR1 while its restoration represses it — complete loss of RBL2 is therefore tumour-promoting in a defined tumour type ([PMID:32973083](https://pubmed.ncbi.nlm.nih.gov/32973083/)).

**Refuting**

- No human cohort evidence was found for recurrent focal homozygous RBL2 deletion in any tumour type, so the support here is a mouse genetic model rather than a patient series.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- Weak and singular: mutations in RBL2 acetylation hotspots have been associated with increased breast cancer risk in one study ([PMID:35385527](https://pubmed.ncbi.nlm.nih.gov/35385527/)).

**Refuting**

- Against predisposition: biallelic germline loss of function causes a neurodevelopmental disorder in which no malignancy is reported ([PMID:32105419](https://pubmed.ncbi.nlm.nih.gov/32105419/), [PMID:39692517](https://pubmed.ncbi.nlm.nih.gov/39692517/)), and the one neoplasm described in a biallelic carrier is benign nodular fasciitis ([PMID:35487417](https://pubmed.ncbi.nlm.nih.gov/35487417/)).

## Evidence against

The counter-evidence here is a real study rather than an absence, which makes RBL2 unusual in this batch. A screen designed to find RBL2 mutations in Burkitt lymphoma — the disease where they had previously been described — found none in 51 cases, with pRb2/p130 protein expressed in 84% of them and localised normally to the nucleus [PMID:19691827](https://pubmed.ncbi.nlm.nih.gov/19691827/). The authors note explicitly that whether pRb2 is involved in tumorigenic processes remains an open question, which is a fair summary of the human evidence a decade and a half later.

The second line of counter-evidence is the germline phenotype. Biallelic RBL2 loss of function in humans produces a neurodevelopmental disorder [PMID:32105419](https://pubmed.ncbi.nlm.nih.gov/32105419/), [PMID:39692517](https://pubmed.ncbi.nlm.nih.gov/39692517/) and not a cancer predisposition syndrome. For a pocket protein in the RB family that is a notable negative: biallelic RB1 loss causes retinoblastoma, and biallelic RBL2 loss does not cause a tumour syndrome.

Searches run: `RBL2[Title] AND (cancer OR tumor OR carcinoma OR leukemia OR lymphoma)` (32 hits), `(p130[Title] AND RB2[Title]) OR RBL2[Title] AND (tumor suppressor OR mutation OR deletion)` (72), and `(RBL2 OR MCPH1 OR MUS81 OR RIF1 OR PARG) AND (passenger[Title] OR false positive[Title] OR not a driver[Title])` (nothing).

The mode-of-action check finds no inversion — everything published describes RBL2 restraining proliferation, matching the TSG label. The gap with the panel is about event types: hotspot, missense and amplification are switched on for a gene whose only in vivo tumour evidence is complete loss.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | FGFR1 Is Critical for RBL2 Loss-Driven Tumor Development and Requires PLCG1 Activation for Continued Growth of Small Cell Lung Cancer. *Cancer research* | 2020 | [PMID:32973083](https://pubmed.ncbi.nlm.nih.gov/32973083/) · [doi](https://doi.org/10.1158/0008-5472.CAN-20-1453) |
| 2 | pRb2/p130 protein expression and RBL2 mutation analysis in Burkitt lymphoma from Uganda. *BMC clinical pathology* | 2009 | [PMID:19691827](https://pubmed.ncbi.nlm.nih.gov/19691827/) · [doi](https://doi.org/10.1186/1472-6890-9-6) |
| 3 | Mutations in the acetylation hotspots of Rbl2 are associated with increased risk of breast cancer. *PloS one* | 2022 | [PMID:35385527](https://pubmed.ncbi.nlm.nih.gov/35385527/) · [doi](https://doi.org/10.1371/journal.pone.0266196) |
| 4 | Biallelic loss-of-function variants in RBL2 in siblings with a neurodevelopmental disorder. *Annals of clinical and translational neurology* | 2020 | [PMID:32105419](https://pubmed.ncbi.nlm.nih.gov/32105419/) · [doi](https://doi.org/10.1002/acn3.50992) |
| 5 | Clinical and genetic characterization of a progressive RBL2-associated neurodevelopmental disorder. *Brain : a journal of neurology* | 2025 | [PMID:39692517](https://pubmed.ncbi.nlm.nih.gov/39692517/) · [doi](https://doi.org/10.1093/brain/awae363) |
| 6 | Orbital nodular fasciitis in child with biallelic germline RBL2 variant. *European journal of medical genetics* | 2022 | [PMID:35487417](https://pubmed.ncbi.nlm.nih.gov/35487417/) · [doi](https://doi.org/10.1016/j.ejmg.2022.104513) |
| 7 | Evolutionarily conserved multisubunit RBL2/p130 and E2F4 protein complex represses human cell cycle-dependent genes in quiescence. *Molecular cell* | 2007 | [PMID:17531812](https://pubmed.ncbi.nlm.nih.gov/17531812/) · [doi](https://doi.org/10.1016/j.molcel.2007.04.015) |
| 8 | The pRb/RBL2-E2F1/4-GCN5 axis regulates cancer stem cell formation and G0 phase entry/exit by paracrine mechanisms. *Nature communications* | 2024 | [PMID:38678032](https://pubmed.ncbi.nlm.nih.gov/38678032/) · [doi](https://doi.org/10.1038/s41467-024-47680-z) |
| 9 | MiR-106b-5p promotes gastric cancer progression by directly targeting the tumor suppressor RBL2. *Scientific reports* | 2025 | [PMID:41318838](https://pubmed.ncbi.nlm.nih.gov/41318838/) · [doi](https://doi.org/10.1038/s41598-025-30601-5) |
| 10 | HOXB9 blocks cell cycle progression to inhibit pancreatic cancer cell proliferation through the DNMT1/RBL2/c-Myc axis. *Cancer letters* | 2022 | [PMID:35182659](https://pubmed.ncbi.nlm.nih.gov/35182659/) · [doi](https://doi.org/10.1016/j.canlet.2022.215595) |
| 11 | Nucleosomes positioning around transcriptional start site of tumor suppressor (Rbl2/p130) gene in breast cancer. *Molecular biology reports* | 2018 | [PMID:29417345](https://pubmed.ncbi.nlm.nih.gov/29417345/) · [doi](https://doi.org/10.1007/s11033-018-4151-6) |
| 12 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and RBL2 is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "RBL2",
  "hgnc_id": "HGNC:9894",
  "aliases": [
    "BRUWAG",
    "P130",
    "Rb2"
  ],
  "aliases_source": "NCBI Gene GeneID:5934 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "RBL2 encodes p130, the third retinoblastoma-family pocket protein, and mouse genetics supports the panel's TSG call directly: Fgfr1 knockout suppressed tumour development in an Rbl2-null small cell lung cancer model but not in Rbl2 wild-type mice, and RBL2 loss induces FGFR1 expression. Human somatic evidence is thinner than the family's reputation suggests, and a dedicated mutation screen in Burkitt lymphoma found no RBL2 mutations at all.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "small cell lung cancer",
        "breast",
        "gastric"
      ],
      "note": "Mouse genetics supports the TSG direction in vivo: Fgfr1 loss suppressed tumour development in Rbl2-null but not Rbl2 wild-type small cell lung cancer models, and RBL2 loss induced FGFR1 while RBL2 restoration repressed it. Human evidence is weaker and mostly indirect, through microRNAs that target RBL2 in gastric cancer and through an acetylation-hotspot mutation association with breast cancer risk; no cohort establishes recurrent somatic RBL2 mutation or deletion, so the confidence is moderate rather than high."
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
        "Burkitt lymphoma"
      ],
      "note": "A dedicated screen is the whole of the evidence and it is negative: in 51 endemic Burkitt lymphomas, pRb2/p130 was expressed in 84% of cases, predominantly nuclear, and no RBL2 mutations were detected in the nuclear localisation signal region screened. That addresses only part of the gene in one disease, but it is a real negative result rather than an absence of looking, so the class recorded is none."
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
      "note": "Reviewed through the germline route, since biallelic RBL2 loss of function is a described paediatric condition. Siblings with biallelic loss-of-function RBL2 variants have a severe neurodevelopmental disorder, and a progressive RBL2-associated neurodevelopmental disorder has since been characterised clinically and genetically; no tumour predisposition is reported in either. The only paediatric neoplasm report is orbital nodular fasciitis, a benign lesion, in one child with a biallelic germline RBL2 variant."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic RBL2 hotspot has been reported. A hotspot flag is in any case the wrong shape for a pocket protein whose tumour-suppressive function is lost rather than redirected. The flag is untested."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic RBL2 missense variant has been reported in a tumour cohort. The one human missense claim concerns germline acetylation-hotspot variants and breast cancer risk, which belongs in the germline row. The somatic flag is untested."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No somatic truncating RBL2 variant has been reported in a tumour series, and the one dedicated mutation screen was negative across the exons it covered. Germline truncating variants are well characterised but cause a neurodevelopmental disorder with no reported tumour phenotype. The somatic flag is untested."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports structural disruption of RBL2 in tumours. A multi-exon germline deletion has been reported in the neurodevelopmental disorder, which shows the gene is deletable but says nothing about somatic selection. The flag is untested."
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
      "note": "No recurrent focal amplification of RBL2 has been reported in any tumour type, and gain runs against the direction of the gene's established function as a cell-cycle repressor. The flag is untested and its direction is wrong."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:32973083"
      ],
      "refuting": [],
      "note": "Complete loss of Rbl2 is tumour-promoting in vivo, shown by a genetic interaction with Fgfr1 in small cell lung cancer models, which supports the direction of a deletion flag. No human cohort establishes recurrent focal homozygous RBL2 deletion, so the confidence is low and the evidence is from a model organism rather than from patients."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The germline flag is untested rather than supported: one association study links RBL2 acetylation-hotspot mutations to breast cancer risk, while the much better-characterised biallelic loss-of-function patients have a neurodevelopmental disorder with no reported malignancy. Those point in different directions and neither is a predisposition cohort study. The panel's germline columns are ANY for all 801 of its genes and add nothing."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 4 of 18 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:32973083",
      "type": "publication",
      "title": "FGFR1 Is Critical for RBL2 Loss-Driven Tumor Development and Requires PLCG1 Activation for Continued Growth of Small Cell Lung Cancer.",
      "journal": "Cancer research",
      "year": 2020,
      "pmid": "32973083",
      "doi": "10.1158/0008-5472.CAN-20-1453",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32973083/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19691827",
      "type": "publication",
      "title": "pRb2/p130 protein expression and RBL2 mutation analysis in Burkitt lymphoma from Uganda.",
      "journal": "BMC clinical pathology",
      "year": 2009,
      "pmid": "19691827",
      "doi": "10.1186/1472-6890-9-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19691827/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35385527",
      "type": "publication",
      "title": "Mutations in the acetylation hotspots of Rbl2 are associated with increased risk of breast cancer.",
      "journal": "PloS one",
      "year": 2022,
      "pmid": "35385527",
      "doi": "10.1371/journal.pone.0266196",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35385527/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32105419",
      "type": "publication",
      "title": "Biallelic loss-of-function variants in RBL2 in siblings with a neurodevelopmental disorder.",
      "journal": "Annals of clinical and translational neurology",
      "year": 2020,
      "pmid": "32105419",
      "doi": "10.1002/acn3.50992",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32105419/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39692517",
      "type": "publication",
      "title": "Clinical and genetic characterization of a progressive RBL2-associated neurodevelopmental disorder.",
      "journal": "Brain : a journal of neurology",
      "year": 2025,
      "pmid": "39692517",
      "doi": "10.1093/brain/awae363",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39692517/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35487417",
      "type": "publication",
      "title": "Orbital nodular fasciitis in child with biallelic germline RBL2 variant.",
      "journal": "European journal of medical genetics",
      "year": 2022,
      "pmid": "35487417",
      "doi": "10.1016/j.ejmg.2022.104513",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35487417/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:17531812",
      "type": "publication",
      "title": "Evolutionarily conserved multisubunit RBL2/p130 and E2F4 protein complex represses human cell cycle-dependent genes in quiescence.",
      "journal": "Molecular cell",
      "year": 2007,
      "pmid": "17531812",
      "doi": "10.1016/j.molcel.2007.04.015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17531812/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38678032",
      "type": "publication",
      "title": "The pRb/RBL2-E2F1/4-GCN5 axis regulates cancer stem cell formation and G0 phase entry/exit by paracrine mechanisms.",
      "journal": "Nature communications",
      "year": 2024,
      "pmid": "38678032",
      "doi": "10.1038/s41467-024-47680-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38678032/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41318838",
      "type": "publication",
      "title": "MiR-106b-5p promotes gastric cancer progression by directly targeting the tumor suppressor RBL2.",
      "journal": "Scientific reports",
      "year": 2025,
      "pmid": "41318838",
      "doi": "10.1038/s41598-025-30601-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41318838/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35182659",
      "type": "publication",
      "title": "HOXB9 blocks cell cycle progression to inhibit pancreatic cancer cell proliferation through the DNMT1/RBL2/c-Myc axis.",
      "journal": "Cancer letters",
      "year": 2022,
      "pmid": "35182659",
      "doi": "10.1016/j.canlet.2022.215595",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35182659/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29417345",
      "type": "publication",
      "title": "Nucleosomes positioning around transcriptional start site of tumor suppressor (Rbl2/p130) gene in breast cancer.",
      "journal": "Molecular biology reports",
      "year": 2018,
      "pmid": "29417345",
      "doi": "10.1007/s11033-018-4151-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29417345/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and RBL2 is not one of them.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/api/v1/utils/allCuratedGenes",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
