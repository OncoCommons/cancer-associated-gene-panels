# KRT5 — evidence as a cancer driver

KRT5 encodes keratin 5, the type II intermediate filament protein of basal keratinocytes and of basal cells in stratified and glandular epithelium generally. It is one of the most useful genes in diagnostic pathology — the CK5/6 stain is a routine squamous and basal-lineage marker — and it is the site of two well-characterised germline skin diseases. None of that makes it a cancer driver. In adult solid tumours KRT5 is listed as a tumour suppressor with the full point-mutation set reported, and no publication was found in which somatic KRT5 mutation drives a solid tumour. What the literature does establish cuts the other way: germline haploinsufficiency of KRT5 produces a benign pigmentary genodermatosis, not a cancer syndrome. **KRT5 marks the cell a tumour came from; it does not make it one.**

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

### What this re-review changed

The verdict is unchanged, but the **class recorded for adult solid tumours has been corrected from `germline` to `none`**, and that correction matters more than it looks. In this vocabulary `germline` means germline predisposition *to cancer* — it sits alongside `onco` and `tsg` as a way a gene contributes to malignancy. KRT5's germline diseases are epidermolysis bullosa simplex and Dowling-Degos disease, neither of which is neoplastic. A file recording `germline` for KRT5 told an evidence tab that KRT5 is a cancer predisposition gene, which is the opposite of what its own prose argued. The honest value is `assessed: true` with class `none`: the group was reviewed and the literature supports **no driver role at all**.

The haematological and paediatric rows, previously left unreviewed, have been searched and closed the same way. And `treatment` was considered on the new rule and rejected — see below.

### Why `treatment` was rejected

The strongest therapeutic-sounding claims for KRT5 are both protein-level subtype surrogates, not gene-status tests. In 190 treatment-naive advanced pancreatic ductal adenocarcinomas, a four-marker IHC panel including CK5/6 defined a basal-like pattern that carried the worst overall survival and was an independent poor prognosticator, with the authors proposing it as a basis for "therapeutic selection" ([PMID:38971768](https://pubmed.ncbi.nlm.nih.gov/38971768/)). In 115 metastatic triple-negative breast cancers, CK5/6 and EGFR status entered a multivariate model of overall survival and non-basal-like patients benefited from maintenance capecitabine ([PMID:35116447](https://pubmed.ncbi.nlm.nih.gov/35116447/)).

Neither reaches the bar. Both measure protein by immunohistochemistry in combination with other markers, as a surrogate for a transcriptional subtype; neither tests a KRT5 variant, copy-number state or expression threshold on its own; and neither is a prospective treatment-selection result. The rule in this skill is that naming a drug is not the same as showing that the gene's status changes who gets it. So no `treatment` class is recorded, and the treatment-only verdict rule does not arise.

## Aliases searched

| Name searched | Source | What it returned |
| --- | --- | --- |
| `KRT5` | HGNC symbol; NCBI GeneID:3852, 12q13.13 | 13 cancer-titled papers, all expression, prognosis or subtyping; none reports KRT5 as a mutated driver. |
| `keratin 5`, `KRT5A`, `K5`, `CK5`, `CK5/6` | NCBI "Also known as" plus spelled-out usage variants | `(KRT5A OR keratin 5)[Title] AND (mutation OR mutations OR driver OR somatic OR tumor suppressor)[Title]` returns 63 papers, overwhelmingly epidermolysis bullosa simplex and Dowling-Degos genotyping. No somatic cancer driver report in any of them. |
| `DDD`, `DDD1`, `EBS1`, `EBS2`, `EBS2A`–`EBS2F` | NCBI "Also known as" | These are **disease labels**, not gene names used in the literature: Dowling-Degos disease and epidermolysis bullosa simplex subtypes. Searching them returns the genodermatosis literature already covered. |
| `KRT5`/`keratin 5`/`CK5/6` with leukemia, lymphoma, myeloma, paediatric, childhood | deliberate group sweep | **One hit**, and it is a childhood-onset epidermolysis bullosa simplex case report ([PMID:29180315](https://pubmed.ncbi.nlm.nih.gov/29180315/)). No haematological and no paediatric cancer literature exists under any of these names. |
| `KRT5` with passenger / artefact / false positive / reappraisal | deliberate counter-search | No reappraisal, because no driver claim exists to reappraise. The refuting case rests on positive findings instead. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — the panels say TSG; the evidence supports no driver class at all

KRT5 is a genuine, high-confidence germline disease gene — but for skin fragility and pigmentation, not for malignancy. Dominant missense mutations clustered at the conserved ends of the α-helical rod domain and in the non-helical L1-2 linker cause epidermolysis bullosa simplex, acting by poisoning filament assembly [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/), [PMID:15827748](https://pubmed.ncbi.nlm.nih.gov/15827748/). Separately, loss-of-function mutations causing haploinsufficiency — the first described in any keratin gene — cause Dowling-Degos disease, an autosomal dominant reticulate hyperpigmentation of the flexures [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/). Neither condition is a cancer predisposition syndrome, and no excess of malignancy is reported in either paper. That is why the class here is `none` rather than `germline`.

That second result bears directly on the panel. `likelihoodType=TSG` with `nonsense`, `splice` and `deletion` asserts that losing one working copy of KRT5 moves a cell towards cancer. The published phenotype of exactly that genotype in humans is reticulate hyperpigmentation of the armpits.

What KRT5 actually does in cancer research is mark cells. It defines the basal versus luminal axis of bladder cancer, where low KRT5 together with high KRT20 mRNA identifies the luminal subtype and predicts recurrence and progression in stage pT1 disease [PMID:28074276](https://pubmed.ncbi.nlm.nih.gov/28074276/). CK5/6 immunohistochemistry separates spindled squamous cell carcinoma, which stained in all 10 cases, from superficial epithelioid sarcoma, which stained in 1 of 24 [PMID:12641789](https://pubmed.ncbi.nlm.nih.gov/12641789/). It is one of four markers in a pancreatic IHC panel that reproduces the basal-like transcriptional subtype [PMID:38971768](https://pubmed.ncbi.nlm.nih.gov/38971768/). And in a mouse bladder carcinogenesis model, `Krt5` was used as the lineage label for the cell of origin while `Trp53` supplied the driver mutation [PMID:32339497](https://pubmed.ncbi.nlm.nih.gov/32339497/) — the clearest possible statement of the division of labour between the two genes.

The one paper found that assigns KRT5 a functional role in a cancer cell makes it a downstream effector, not a driver: FOXM1 binds and regulates KRT5 and KRT7 in ovarian cancer cells, and knocking either down reduced migration but not proliferation [PMID:32659254](https://pubmed.ncbi.nlm.nih.gov/32659254/). A gene whose depletion *reduces* a malignant phenotype is not behaving as a tumour suppressor.

### Haematological — reviewed, no driver class supported, low confidence

No panel in this repository lists KRT5 in the haematological group, but the group was searched rather than left open. `(KRT5 OR keratin 5 OR CK5/6)[Title]` paired with leukaemia, lymphoma or myeloma returns a single record, and it is a childhood epidermolysis bullosa simplex case report [PMID:29180315](https://pubmed.ncbi.nlm.nih.gov/29180315/). KRT5 is an epithelial type II keratin with no reported role in haematopoietic malignancy; low confidence, because this is absence of literature rather than a negative cohort.

### Paediatric — reviewed, no driver class supported, low confidence

The same sweep paired the symbol and its usage variants with paediatric, pediatric and childhood, and returned the same single genodermatosis case report [PMID:29180315](https://pubmed.ncbi.nlm.nih.gov/29180315/). No paediatric cancer cohort or functional study of KRT5 was found. KRT5 is not reported in paediatric cancers, so nothing here contradicts a claim made there.

## Events

### hotspot — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. No recurrent somatic KRT5 residue in any tumour type was found.

**Refuting**

- KRT5 does have a genuine mutational hotspot architecture — the conserved helix boundary motifs and the L1-2 linker — but it belongs to germline epidermolysis bullosa simplex, where the mutations are dominant-negative and the disease is skin blistering [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/), [PMID:15827748](https://pubmed.ncbi.nlm.nih.gov/15827748/)
- Genes that are long, highly expressed and heterogeneously mutated reach statistical significance by artefact unless mutation rate covariates are modelled; KRT5 is among the most highly expressed genes in squamous and basal epithelium, which is exactly the tissue these panels sequence [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

Marked `refuting` rather than `untested` because there is a positive argument here, not just an absence: the hotspot that exists is a germline dominant-negative one in a non-malignant disease, and reporting it as a somatic cancer hotspot would mis-assign a known benign-context mechanism.

### missense — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found in a somatic cancer cohort.

**Refuting**

- The characterised KRT5 missense mutations are germline and cause epidermolysis bullosa simplex by dominant-negative disruption of filament assembly; they are not loss of function and they do not cause cancer [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/), [PMID:15827748](https://pubmed.ncbi.nlm.nih.gov/15827748/)
- The expression-driven artefact argument applies to missense counts in a highly expressed gene [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

A missense call in KRT5 under `likelihoodType=TSG` is doubly wrong: the known missense mechanism is dominant-negative, which is a gain of a poisoning function rather than a loss, and the disease it produces is not neoplastic.

### truncating — refuting (high)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Loss-of-function KRT5 mutations producing haploinsufficiency cause Dowling-Degos disease, a benign reticulate pigmentary disorder, in two German families and six unrelated patients; no malignancy was reported [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/)

This is the strongest single result in the file. The human experiment the panel implicitly predicts has been done — germline KRT5 loss of function — and the answer was a pigmentation disorder, not tumours. `high` confidence because the evidence is direct human genetics on precisely the variant class the flag reports.

### disruption — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. No recurrent structural rearrangement of KRT5 in cancer was found.

**Refuting**

- The same haploinsufficiency argument applies: a structural event that disrupts one KRT5 allele produces the Dowling-Degos genotype, whose phenotype is non-malignant [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/)

### deletion — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- Loss of one KRT5 copy is a characterised human genotype with a benign phenotype [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/)
- Where KRT5 loss has been measured in a tumour series it was loss of *expression*, and it marked the luminal subtype of bladder cancer rather than a driver event — a lineage readout, not a deletion with a consequence [PMID:28074276](https://pubmed.ncbi.nlm.nih.gov/28074276/)

KRT5 sits in the type II keratin cluster on 12q13. A deletion caller that reports KRT5 in a tumour with a broad 12q event will be reporting the cluster, not the gene.

## Evidence against

Searched deliberately. `KRT5[Title] AND cancer[Title]` returns 13 papers, all expression, prognosis or subtyping; none reports KRT5 as a mutated driver. `(KRT5A OR keratin 5)[Title]` with mutation, mutations, driver, somatic or tumor suppressor returns 63 papers dominated by epidermolysis bullosa simplex and Dowling-Degos genotyping. No paper was found describing a recurrent somatic KRT5 point mutation, a KRT5 fusion, or a focal KRT5 deletion with a functional consequence in cancer.

The refuting case therefore rests on positive findings rather than on absence: the germline loss-of-function phenotype is benign [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/); the germline missense mechanism is dominant-negative and also benign with respect to cancer [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/); and the one functional cancer experiment found makes KRT5 a FOXM1 target whose depletion reduces migration [PMID:32659254](https://pubmed.ncbi.nlm.nih.gov/32659254/). Against that, the expression-artefact framework [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) supplies a mechanism for how a highly expressed structural gene reaches a driver list without selection, and FLAGS [PMID:25466818](https://pubmed.ncbi.nlm.nih.gov/25466818/) makes the same point for genes that accumulate rare variants in healthy populations.

## Sources

Resolved through PubMed on 2026-12-03, with [PMID:38971768](https://pubmed.ncbi.nlm.nih.gov/38971768/), [PMID:35116447](https://pubmed.ncbi.nlm.nih.gov/35116447/) and [PMID:29180315](https://pubmed.ncbi.nlm.nih.gov/29180315/) added on 2026-12-08. Titles, journals, years and DOIs are as the API returned them. Aliases were read from NCBI Gene via E-utilities on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Loss-of-function mutations in the keratin 5 gene lead to Dowling-Degos disease. *American journal of human genetics* | 2006 | [PMID:16465624](https://pubmed.ncbi.nlm.nih.gov/16465624/) · [doi](https://doi.org/10.1086/500850) |
| 2 | Mutations in the non-helical linker segment L1-2 of keratin 5 in patients with Weber-Cockayne epidermolysis bullosa simplex. *Journal of cell science* | 1994 | [PMID:7520042](https://pubmed.ncbi.nlm.nih.gov/7520042/) · [doi](https://doi.org/10.1242/jcs.107.4.765) |
| 3 | Novel keratin 5 and 14 gene mutations in patients with epidermolysis bullosa simplex from Poland. *Archives of dermatological research* | 2005 | [PMID:15827748](https://pubmed.ncbi.nlm.nih.gov/15827748/) · [doi](https://doi.org/10.1007/s00403-005-0560-1) |
| 4 | A novel deletion mutation in the 2B domain of KRT5 in epidermolysis bullosa simplex with childhood-onset migratory circinate erythema. *European journal of dermatology* | 2018 | [PMID:29180315](https://pubmed.ncbi.nlm.nih.gov/29180315/) · [doi](https://doi.org/10.1684/ejd.2017.3190) |
| 5 | Trp53 Mutation in Keratin 5 (Krt5)-Expressing Basal Cells Facilitates the Development of Basal Squamous-Like Invasive Bladder Cancer in the Chemical Carcinogenesis of Mouse Bladder. *The American journal of pathology* | 2020 | [PMID:32339497](https://pubmed.ncbi.nlm.nih.gov/32339497/) · [doi](https://doi.org/10.1016/j.ajpath.2020.04.005) |
| 6 | In stage pT1 non-muscle-invasive bladder cancer (NMIBC), high KRT20 and low KRT5 mRNA expression identify the luminal subtype and predict recurrence and survival. *Virchows Archiv* | 2017 | [PMID:28074276](https://pubmed.ncbi.nlm.nih.gov/28074276/) · [doi](https://doi.org/10.1007/s00428-017-2064-8) |
| 7 | Epithelioid sarcoma: an immunohistochemical analysis evaluating the utility of cytokeratin 5/6 in distinguishing superficial epithelioid sarcoma from spindled squamous cell carcinoma. *Journal of cutaneous pathology* | 2003 | [PMID:12641789](https://pubmed.ncbi.nlm.nih.gov/12641789/) · [doi](https://doi.org/10.1034/j.1600-0560.2002.00040.x) |
| 8 | FoxM1 promotes the migration of ovarian cancer cell through KRT5 and KRT7. *Gene* | 2020 | [PMID:32659254](https://pubmed.ncbi.nlm.nih.gov/32659254/) · [doi](https://doi.org/10.1016/j.gene.2020.144947) |
| 9 | The prognostic and predictive significance of cytokeratin 5/6 and epidermal growth factor receptor in metastatic triple-negative breast cancer treated with maintenance capecitabine. *Translational cancer research* | 2021 | [PMID:35116447](https://pubmed.ncbi.nlm.nih.gov/35116447/) · [doi](https://doi.org/10.21037/tcr-20-1760) |
| 10 | Combination immunohistochemistry for CK5/6, p63, GATA6, and HNF4a predicts clinical outcome in treatment-naïve pancreatic ductal adenocarcinoma. *Scientific reports* | 2024 | [PMID:38971768](https://pubmed.ncbi.nlm.nih.gov/38971768/) · [doi](https://doi.org/10.1038/s41598-024-65900-w) |
| 11 | FLAGS, frequently mutated genes in public exomes. *BMC medical genomics* | 2014 | [PMID:25466818](https://pubmed.ncbi.nlm.nih.gov/25466818/) · [doi](https://doi.org/10.1186/s12920-014-0064-y) |
| 12 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "KRT5",
  "hgnc_id": "HGNC:6442",
  "aliases": [
    "CK5",
    "DDD",
    "DDD1",
    "EBS1",
    "EBS2",
    "EBS2A",
    "EBS2B",
    "EBS2C",
    "EBS2D",
    "EBS2E",
    "EBS2F",
    "K5",
    "KRT5A",
    "keratin 5",
    "CK5/6"
  ],
  "aliases_source": "NCBI Gene GeneID:3852 (KRT5, 12q13.13), 'Also known as' read via E-utilities esummary on 2026-12-08: CK5, DDD, DDD1, EBS1, EBS2, EBS2A, EBS2B, EBS2C, EBS2D, EBS2E, EBS2F, K5, KRT5A. The EBS* and DDD* entries are disease labels (epidermolysis bullosa simplex subtypes, Dowling-Degos disease) rather than symbols the cancer literature publishes under. 'keratin 5' and 'CK5/6' are the spelled-out usage variants and were searched as such.",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "Adult solid curation calls KRT5 a tumour suppressor with the full point-mutation set reported, and no publication reports a somatic KRT5 driver event in any tumour. The human experiment that call predicts has been done: germline KRT5 loss of function causes Dowling-Degos disease, a benign pigmentary genodermatosis, and the characterised missense mutations are dominant-negative and cause skin blistering. KRT5 marks the cell a tumour came from — it does not make it one — and the latest adult solid revision has already dropped it.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "bladder urothelial carcinoma (subtype marker)",
        "squamous cell carcinoma (lineage marker)",
        "pancreatic ductal adenocarcinoma (subtype marker)"
      ],
      "note": "Reviewed, and the evidence supports no driver role. The previous review recorded germline here; that has been corrected, because in this vocabulary germline means germline predisposition to cancer and KRT5's germline diseases - epidermolysis bullosa simplex (PMID:7520042, PMID:15827748) and Dowling-Degos disease (PMID:16465624) - are not neoplastic. What KRT5 does in cancer is mark lineage: the basal/luminal axis of bladder cancer (PMID:28074276), squamous differentiation by CK5/6 IHC (PMID:12641789), the basal-like PDAC subtype (PMID:38971768), and the cell of origin in a mouse bladder model where Trp53 supplied the driver (PMID:32339497). Not classed treatment: the CK5/6 prognostic and maintenance-capecitabine results (PMID:38971768, PMID:35116447) are multi-marker protein surrogates for a transcriptional subtype, not tests of KRT5 status that decide who is treated."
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
      "note": "Searched rather than left open: KRT5, keratin 5 and CK5/6 paired with leukaemia, lymphoma or myeloma return a single record, and it is a childhood epidermolysis bullosa simplex case report (PMID:29180315). KRT5 is an epithelial type II keratin with no reported role in haematopoietic malignancy. Low confidence because this is absence of literature rather than a negative cohort."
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
      "note": "The same sweep paired the symbol and its usage variants with paediatric, pediatric and childhood and returned the same single genodermatosis case report (PMID:29180315); no paediatric cancer cohort or functional study of KRT5 was found. KRT5 is not reported in paediatric cancers, so nothing here contradicts a claim made there. Low confidence because this is absence of literature rather than a negative cohort."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:7520042",
        "PMID:15827748",
        "PMID:23770567"
      ],
      "note": "KRT5 has a real mutational hotspot architecture - the conserved helix boundary motifs and the L1-2 linker - but it belongs to germline epidermolysis bullosa simplex, where the mutations are dominant-negative and the disease is skin blistering. Reporting that as a somatic cancer hotspot mis-assigns a known benign-context mechanism. KRT5 is also among the most highly expressed genes in the very epithelium these panels sequence, the profile Lawrence 2013 shows reaches significance by artefact."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:7520042",
        "PMID:15827748",
        "PMID:23770567"
      ],
      "note": "The characterised KRT5 missense mutations are germline and cause epidermolysis bullosa simplex by dominant-negative disruption of filament assembly. A missense call under likelihoodType=TSG is doubly wrong: the known mechanism is a gain of a poisoning function rather than a loss, and the disease it produces is not neoplastic."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "high",
      "supporting": [],
      "refuting": [
        "PMID:16465624"
      ],
      "note": "The human experiment this flag implicitly predicts has been done: germline loss-of-function KRT5 mutations causing haploinsufficiency produce Dowling-Degos disease, a benign reticulate pigmentary disorder, with no malignancy reported. High confidence because this is direct human genetics on precisely the variant class the flag reports."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16465624"
      ],
      "note": "No recurrent structural rearrangement of KRT5 in cancer was found under any alias. A structural event disrupting one KRT5 allele produces the Dowling-Degos genotype, whose phenotype is non-malignant."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16465624",
        "PMID:28074276"
      ],
      "note": "Loss of one KRT5 copy is a characterised human genotype with a benign phenotype, and where KRT5 loss has been measured in a tumour series it was loss of expression marking the luminal bladder subtype rather than a driver event. KRT5 also sits in the type II keratin cluster at 12q13, so a deletion caller reporting it in a tumour with a broad 12q event is reporting the cluster, not the gene."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:16465624",
      "type": "publication",
      "title": "Loss-of-function mutations in the keratin 5 gene lead to Dowling-Degos disease.",
      "journal": "American journal of human genetics",
      "year": 2006,
      "pmid": "16465624",
      "doi": "10.1086/500850",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16465624/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:7520042",
      "type": "publication",
      "title": "Mutations in the non-helical linker segment L1-2 of keratin 5 in patients with Weber-Cockayne epidermolysis bullosa simplex.",
      "journal": "Journal of cell science",
      "year": 1994,
      "pmid": "7520042",
      "doi": "10.1242/jcs.107.4.765",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7520042/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15827748",
      "type": "publication",
      "title": "Novel keratin 5 and 14 gene mutations in patients with epidermolysis bullosa simplex from Poland.",
      "journal": "Archives of dermatological research",
      "year": 2005,
      "pmid": "15827748",
      "doi": "10.1007/s00403-005-0560-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15827748/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:29180315",
      "type": "publication",
      "title": "A novel deletion mutation in the 2B domain of KRT5 in epidermolysis bullosa simplex with childhood-onset migratory circinate erythema.",
      "journal": "European journal of dermatology : EJD",
      "year": 2018,
      "pmid": "29180315",
      "doi": "10.1684/ejd.2017.3190",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29180315/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32339497",
      "type": "publication",
      "title": "Trp53 Mutation in Keratin 5 (Krt5)-Expressing Basal Cells Facilitates the Development of Basal Squamous-Like Invasive Bladder Cancer in the Chemical Carcinogenesis of Mouse Bladder.",
      "journal": "The American journal of pathology",
      "year": 2020,
      "pmid": "32339497",
      "doi": "10.1016/j.ajpath.2020.04.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32339497/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28074276",
      "type": "publication",
      "title": "In stage pT1 non-muscle-invasive bladder cancer (NMIBC), high KRT20 and low KRT5 mRNA expression identify the luminal subtype and predict recurrence and survival.",
      "journal": "Virchows Archiv : an international journal of pathology",
      "year": 2017,
      "pmid": "28074276",
      "doi": "10.1007/s00428-017-2064-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28074276/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12641789",
      "type": "publication",
      "title": "Epithelioid sarcoma: an immunohistochemical analysis evaluating the utility of cytokeratin 5/6 in distinguishing superficial epithelioid sarcoma from spindled squamous cell carcinoma.",
      "journal": "Journal of cutaneous pathology",
      "year": 2003,
      "pmid": "12641789",
      "doi": "10.1034/j.1600-0560.2002.00040.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12641789/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32659254",
      "type": "publication",
      "title": "FoxM1 promotes the migration of ovarian cancer cell through KRT5 and KRT7.",
      "journal": "Gene",
      "year": 2020,
      "pmid": "32659254",
      "doi": "10.1016/j.gene.2020.144947",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32659254/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:35116447",
      "type": "publication",
      "title": "The prognostic and predictive significance of cytokeratin 5/6 and epidermal growth factor receptor in metastatic triple-negative breast cancer treated with maintenance capecitabine.",
      "journal": "Translational cancer research",
      "year": 2021,
      "pmid": "35116447",
      "doi": "10.21037/tcr-20-1760",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35116447/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38971768",
      "type": "publication",
      "title": "Combination immunohistochemistry for CK5/6, p63, GATA6, and HNF4a predicts clinical outcome in treatment-naïve pancreatic ductal adenocarcinoma.",
      "journal": "Scientific reports",
      "year": 2024,
      "pmid": "38971768",
      "doi": "10.1038/s41598-024-65900-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38971768/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25466818",
      "type": "publication",
      "title": "FLAGS, frequently mutated genes in public exomes.",
      "journal": "BMC medical genomics",
      "year": 2014,
      "pmid": "25466818",
      "doi": "10.1186/s12920-014-0064-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25466818/",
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
