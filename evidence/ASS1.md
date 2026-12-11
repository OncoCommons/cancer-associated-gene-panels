# ASS1 — evidence as a cancer driver

ASS1 encodes argininosuccinate synthase 1, the rate-limiting enzyme of arginine biosynthesis and a urea-cycle component. The received call is tumour suppressor, with exactly one reported event: homozygous deletion. The tumour suppressor half of that is well founded — loss of ASS1 is recurrent across many tumour types, is independently prognostic, has a demonstrated growth-promoting mechanism (diverting aspartate into pyrimidine synthesis), and makes the tumour arginine-auxotrophic and therefore susceptible to arginine-depleting therapy. The event half is the problem. Every published mechanism of ASS1 loss in cancer is epigenetic or transcriptional: promoter hypermethylation, or repression through a DEC1–HIF-1α–c-Myc axis that works independently of methylation. A PubMed search for ASS1 with homozygous deletion or copy-number loss in cancer returned nothing at all. The caveat that matters: deletion reporting is very likely looking for the wrong lesion, and will miss most of the ASS1 loss that is clinically meaningful.

**Verdict:** `likely` · **Reviewed:** 2026-12-02

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 8 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — TSG (moderate confidence)

The tumour suppressor call is supported from several directions. Mechanistically, decreased ASS1 activity supports proliferation by raising cytosolic aspartate and thereby activating CAD and de novo pyrimidine synthesis; blocking citrin, mTOR signalling or pyrimidine synthesis decreased proliferation, establishing ASS1 downregulation as a mechanism supporting cancerous proliferation rather than a bystander [PMID:26560030](https://pubmed.ncbi.nlm.nih.gov/26560030/). In myxofibrosarcoma, ASS1 was identified as a novel tumour suppressor: ASS1 protein deficiency correlated with increased tumour grade and stage and independently predicted worse survival, re-expression reduced proliferation, induced G1 arrest, attenuated angiogenesis and inhibited growth in soft agar and xenografts [PMID:23549872](https://pubmed.ncbi.nlm.nih.gov/23549872/). In nasopharyngeal carcinoma, ASS1 protein deficiency was found in 64 of 124 cases (51.6%) and independently predicted worse distant-metastasis-free and disease-specific survival [PMID:23897555](https://pubmed.ncbi.nlm.nih.gov/23897555/). In bladder high-grade neuroendocrine carcinoma, 58 of 74 radical cystectomy patients (78%) showed absent ASS1 expression [PMID:29453600](https://pubmed.ncbi.nlm.nih.gov/29453600/). In breast cancer, ASS1 was low or absent in more than 60% of 149 samples, and ASS1-deficient cells died under arginine starvation through autophagy-dependent mechanisms [PMID:24692592](https://pubmed.ncbi.nlm.nih.gov/24692592/).

Confidence is moderate rather than high for one reason: all of the cohort evidence is immunohistochemistry and expression, and ASS1 does not appear in the OncoKB curated gene list of 1155 genes ([OncoKB, read 2026-12-02](https://www.oncokb.org/api/v1/utils/allCuratedGenes)). CIViC does carry ASS1, and the two curated variants are `Loss` and `UNDEREXPRESSION` ([CIViC, read 2026-12-02](https://civicdb.org/features/450)) — note that neither is a copy-number deletion.

### Haematological — not reviewed

No panel in this repository lists ASS1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that ASS1 has no haematological role.

### Paediatric — TSG (low confidence)

One relevant study. In osteosarcoma, ASS was the most significantly differentially expressed gene between patients who developed pulmonary metastasis and those who did not, reduced ASS protein expression was significantly correlated with post-surgical pulmonary metastasis in an independent cohort of 62 cases, and ASS was the sole significant predictive factor on Cox regression; osteosarcoma cells lacking ASS expression were arginine-auxotrophic and arrested in G0–G1 in arginine-free medium [PMID:20159990](https://pubmed.ncbi.nlm.nih.gov/20159990/). Osteosarcoma is a paediatric and adolescent tumour and the cohort is indexed for children, adolescents and young adults, so this is genuine paediatric-relevant evidence rather than a carry-over — but it is a single cohort, it is expression-based, and it says nothing about deletion. The general caution also applies: only 45% of the 142 driver genes identified across 1,699 paediatric leukaemias and solid tumours match adult ones [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/).

## Events

### deletion — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Diversion of aspartate in ASS1-deficient tumours fosters de novo pyrimidine synthesis *Nature* 2015 — [PMID:26560030](https://pubmed.ncbi.nlm.nih.gov/26560030/)
- ASS1 as a novel tumor suppressor gene in myxofibrosarcomas: aberrant loss via epigenetic DNA methylation confers aggressive phenotypes, negative prognostic impact, and therapeutic relevance *Clinical Cancer Research* 2013 — [PMID:23549872](https://pubmed.ncbi.nlm.nih.gov/23549872/)
- Argininosuccinate Synthetase-1 (ASS1) Loss in High-Grade Neuroendocrine Carcinomas of the Urinary Bladder: Implications for Targeted Therapy with ADI-PEG 20 *Endocrine Pathology* 2018 — [PMID:29453600](https://pubmed.ncbi.nlm.nih.gov/29453600/)
- Reduced argininosuccinate synthetase is a predictive biomarker for the development of pulmonary metastasis in patients with osteosarcoma *Molecular Cancer Therapeutics* 2010 — [PMID:20159990](https://pubmed.ncbi.nlm.nih.gov/20159990/)

**Refuting**

- Deficiency in expression and epigenetic DNA Methylation of ASS1 gene in nasopharyngeal carcinoma: negative prognostic impact and therapeutic relevance *Tumour Biology* 2014 — [PMID:23897555](https://pubmed.ncbi.nlm.nih.gov/23897555/)
- Cisplatin-induced synthetic lethality to arginine-starvation therapy by transcriptional suppression of ASS1 is regulated by DEC1, HIF-1α, and c-Myc transcription network and is independent of ASS1 promoter DNA methylation *Oncotarget* 2016 — [PMID:27765932](https://pubmed.ncbi.nlm.nih.gov/27765932/)
- ASS1 as a novel tumor suppressor gene in myxofibrosarcomas: aberrant loss via epigenetic DNA methylation confers aggressive phenotypes, negative prognostic impact, and therapeutic relevance *Clinical Cancer Research* 2013 — [PMID:23549872](https://pubmed.ncbi.nlm.nih.gov/23549872/)

The myxofibrosarcoma paper is deliberately cited on both sides, because it establishes the two halves of the argument at once. It is the strongest demonstration that ASS1 **loss** is a real, functional, prognostic and therapeutically actionable tumour-suppressor event — and in the same breath it identifies the mechanism of that loss as promoter hypermethylation, strongly linked to ASS1 protein deficiency, with expression restorable by 5-aza-2'-deoxycytidine in two of three ASS1-deficient cell lines. A demethylating agent restoring the gene is as direct a statement as one gets that the gene is not deleted.

The nasopharyngeal series says the same thing independently: ASS1 promoter hypermethylation was detected in 8 of 10 neck nodal metastatic lesions by bisulphite pyrosequencing and was associated with ASS1 protein deficiency. The Oncotarget paper adds a second non-genomic route — transcriptional suppression of ASS1 through a DEC1–HIF-1α–c-Myc network, explicitly independent of promoter DNA methylation.

Direct evidence for the panel's event is absent. A PubMed search for ASS1 together with homozygous deletion or copy-number loss in cancer returned zero articles. No publication reporting recurrent homozygous ASS1 deletion in any tumour type was found in this review.

So the direction is `mixed`, and the split is unusual: it is not a disagreement about whether ASS1 loss matters — it clearly does — but about whether a copy-number deletion call is the right instrument for detecting it. Where a homozygous ASS1 deletion genuinely occurs it is very likely worth reporting, and the ADI-PEG20 rationale would apply. But the great majority of ASS1-deficient tumours in the published literature have an intact ASS1 locus and a silenced one, and deletion reporting will not see them.

## Evidence against

Searched deliberately: PubMed for ASS1 with `passenger`, `artefact`, `artifact`, `reappraisal` and `revisited` in the title (no hits); ASS1 with `deletion`, `silencing`, `methylation`, `deficiency` and `loss` in the title, which is where the mechanism evidence came from; ASS1 free-text combined with homozygous deletion and copy-number loss in cancer, which returned zero articles; and `argininosuccinate synthetase` with `osteosarcoma`, `sarcoma` and `pediatric` in the title.

No publication arguing that ASS1 loss is not a cancer-relevant event was found — on that question the literature is one-sided in the panels' favour, and strongly so. The genuine negative finding is narrower and more useful: the published mechanism of ASS1 loss is consistently epigenetic or transcriptional [PMID:23549872](https://pubmed.ncbi.nlm.nih.gov/23549872/), [PMID:23897555](https://pubmed.ncbi.nlm.nih.gov/23897555/), [PMID:27765932](https://pubmed.ncbi.nlm.nih.gov/27765932/), and the search for a genomic-deletion basis for the panel's flag came back empty.

ASS1 was also tested against the significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). It is not exposed to it: the gene's standing rests on protein-level cohorts, functional rescue experiments and a drug response, not on a mutation-recurrence p-value. The weakness here is of the opposite kind — strong biology attached to a genomic event nobody has documented.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Diversion of aspartate in ASS1-deficient tumours fosters de novo pyrimidine synthesis *Nature* | 2015 | [PMID:26560030](https://pubmed.ncbi.nlm.nih.gov/26560030/) · [doi](https://doi.org/10.1038/nature15529) |
| 2 | ASS1 as a novel tumor suppressor gene in myxofibrosarcomas: aberrant loss via epigenetic DNA methylation confers aggressive phenotypes, negative prognostic impact, and therapeutic relevance *Clinical Cancer Research* | 2013 | [PMID:23549872](https://pubmed.ncbi.nlm.nih.gov/23549872/) · [doi](https://doi.org/10.1158/1078-0432.CCR-12-2641) |
| 3 | Deficiency in expression and epigenetic DNA Methylation of ASS1 gene in nasopharyngeal carcinoma: negative prognostic impact and therapeutic relevance *Tumour Biology* | 2014 | [PMID:23897555](https://pubmed.ncbi.nlm.nih.gov/23897555/) · [doi](https://doi.org/10.1007/s13277-013-1020-8) |
| 4 | Cisplatin-induced synthetic lethality to arginine-starvation therapy by transcriptional suppression of ASS1 is regulated by DEC1, HIF-1α, and c-Myc transcription network and is independent of ASS1 promoter DNA methylation *Oncotarget* | 2016 | [PMID:27765932](https://pubmed.ncbi.nlm.nih.gov/27765932/) · [doi](https://doi.org/10.18632/oncotarget.12308) |
| 5 | Argininosuccinate Synthetase-1 (ASS1) Loss in High-Grade Neuroendocrine Carcinomas of the Urinary Bladder: Implications for Targeted Therapy with ADI-PEG 20 *Endocrine Pathology* | 2018 | [PMID:29453600](https://pubmed.ncbi.nlm.nih.gov/29453600/) · [doi](https://doi.org/10.1007/s12022-018-9516-9) |
| 6 | Arginine starvation impairs mitochondrial respiratory function in ASS1-deficient breast cancer cells *Science Signaling* | 2014 | [PMID:24692592](https://pubmed.ncbi.nlm.nih.gov/24692592/) · [doi](https://doi.org/10.1126/scisignal.2004761) |
| 7 | Reduced argininosuccinate synthetase is a predictive biomarker for the development of pulmonary metastasis in patients with osteosarcoma *Molecular Cancer Therapeutics* | 2010 | [PMID:20159990](https://pubmed.ncbi.nlm.nih.gov/20159990/) · [doi](https://doi.org/10.1158/1535-7163.MCT-09-0774) |
| 8 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | Pan-cancer whole-genome analyses of metastatic solid tumours *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 11 | OncoKB curated gene list — ASS1 absent from 1155 curated genes | — | [oncokb.org](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |
| 12 | CIViC — ASS1, 2 curated variants (Loss, UNDEREXPRESSION) | — | [civicdb.org](https://civicdb.org/features/450) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ASS1",
  "hgnc_id": "HGNC:758",
  "aliases": [
    "ASS",
    "CTLN1"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "likely",
  "summary": "ASS1 loss is a real, recurrent, independently prognostic and therapeutically actionable tumour-suppressor event across myxofibrosarcoma, nasopharyngeal, bladder neuroendocrine, breast and osteosarcoma, with a demonstrated mechanism (aspartate diversion into pyrimidine synthesis) and a drug rationale (arginine deprivation). But every published mechanism of that loss is promoter hypermethylation or transcriptional repression, and no report of recurrent homozygous ASS1 deletion was found — so the deletion flag that all five panels set is probably looking for the wrong lesion.",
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
        "myxofibrosarcoma",
        "nasopharyngeal carcinoma",
        "bladder high-grade neuroendocrine carcinoma",
        "breast"
      ],
      "note": "ASS1 protein deficiency is frequent (51.6% of nasopharyngeal carcinomas, 78% of bladder high-grade neuroendocrine carcinomas, >60% of breast samples), independently prognostic, and functionally reversible - re-expression induces G1 arrest and inhibits xenograft growth. Moderate because all cohort evidence is expression or immunohistochemistry, and ASS1 is absent from the OncoKB curated gene list."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists ASS1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that ASS1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "osteosarcoma"
      ],
      "note": "One relevant cohort: reduced ASS protein in osteosarcoma was the sole significant predictor of post-surgical pulmonary metastasis across 62 cases, and ASS-negative osteosarcoma cells were arginine-auxotrophic. Genuine paediatric-relevant evidence rather than a carry-over, but single-cohort, expression-based, and silent on deletion."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:26560030",
        "PMID:23549872",
        "PMID:29453600",
        "PMID:20159990"
      ],
      "refuting": [
        "PMID:23897555",
        "PMID:27765932",
        "PMID:23549872"
      ],
      "note": "The split is not about whether ASS1 loss matters - it clearly does - but about whether a copy-number deletion call detects it. The myxofibrosarcoma paper is cited on both sides on purpose: it establishes ASS1 as a functional tumour suppressor and identifies the mechanism of loss as promoter hypermethylation, with expression restored by 5-aza-2'-deoxycytidine in two of three deficient lines; nasopharyngeal carcinoma shows the same (methylation in 8 of 10 nodal metastases), and a second route is DEC1-HIF-1α-c-Myc transcriptional repression explicitly independent of methylation. A PubMed search for ASS1 with homozygous deletion or copy-number loss in cancer returned zero articles."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 8 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:26560030",
      "type": "publication",
      "title": "Diversion of aspartate in ASS1-deficient tumours fosters de novo pyrimidine synthesis.",
      "journal": "Nature",
      "year": 2015,
      "pmid": "26560030",
      "doi": "10.1038/nature15529",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26560030/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23549872",
      "type": "publication",
      "title": "ASS1 as a novel tumor suppressor gene in myxofibrosarcomas: aberrant loss via epigenetic DNA methylation confers aggressive phenotypes, negative prognostic impact, and therapeutic relevance.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2013,
      "pmid": "23549872",
      "doi": "10.1158/1078-0432.CCR-12-2641",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23549872/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23897555",
      "type": "publication",
      "title": "Deficiency in expression and epigenetic DNA Methylation of ASS1 gene in nasopharyngeal carcinoma: negative prognostic impact and therapeutic relevance.",
      "journal": "Tumour biology : the journal of the International Society for Oncodevelopmental Biology and Medicine",
      "year": 2014,
      "pmid": "23897555",
      "doi": "10.1007/s13277-013-1020-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23897555/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27765932",
      "type": "publication",
      "title": "Cisplatin-induced synthetic lethality to arginine-starvation therapy by transcriptional suppression of ASS1 is regulated by DEC1, HIF-1α, and c-Myc transcription network and is independent of ASS1 promoter DNA methylation.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "27765932",
      "doi": "10.18632/oncotarget.12308",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27765932/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29453600",
      "type": "publication",
      "title": "Argininosuccinate Synthetase-1 (ASS1) Loss in High-Grade Neuroendocrine Carcinomas of the Urinary Bladder: Implications for Targeted Therapy with ADI-PEG 20.",
      "journal": "Endocrine pathology",
      "year": 2018,
      "pmid": "29453600",
      "doi": "10.1007/s12022-018-9516-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29453600/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:24692592",
      "type": "publication",
      "title": "Arginine starvation impairs mitochondrial respiratory function in ASS1-deficient breast cancer cells.",
      "journal": "Science signaling",
      "year": 2014,
      "pmid": "24692592",
      "doi": "10.1126/scisignal.2004761",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24692592/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20159990",
      "type": "publication",
      "title": "Reduced argininosuccinate synthetase is a predictive biomarker for the development of pulmonary metastasis in patients with osteosarcoma.",
      "journal": "Molecular cancer therapeutics",
      "year": 2010,
      "pmid": "20159990",
      "doi": "10.1158/1535-7163.MCT-09-0774",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20159990/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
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
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:oncokb-curated-genes",
      "type": "database",
      "title": "OncoKB curated gene list — ASS1 is absent from the 1155 curated genes returned on 2026-12-02.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/api/v1/utils/allCuratedGenes",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:civic-ASS1",
      "type": "database",
      "title": "CIViC — ASS1 (entrez 445), 2 curated variants: Loss and UNDEREXPRESSION.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/features/450",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
