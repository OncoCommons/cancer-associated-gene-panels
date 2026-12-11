# ANKRD26 — evidence as a cancer driver

ANKRD26 is a real cancer-predisposition gene whose evidence sits almost entirely in the haematological group. Monoallelic point substitutions in a 19 bp conserved stretch of its **5′ untranslated region** cause THC2, an autosomal-dominant inherited thrombocytopenia carrying predisposition to myeloid malignancy; the International Consensus Classification lists ANKRD26 beside RUNX1 and ETV6 among the germline predisposition genes associated with thrombocytopenia. Two things follow. First, the mechanism is **overexpression**, not loss — haploinsufficiency was argued against in the founding paper, and the N-terminal truncating variants found in AML produce stable isoforms that activate MAPK/ERK — so a `tsg` call has the sign inverted. Second, there is no adult solid tumour driver evidence at all: the gene's only appearance in a carcinoma is as the 5′ partner of an **ANKRD26–RET** fusion in papillary thyroid carcinoma, where RET is the driver and the actionable gene.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | listed | — | ClinVar pathogenic: 1 locus/loci (p.E826) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | listed | — | listed, no role assigned (on the germline panel's source list) |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — reviewed, no driver role (low confidence)

Searching ANKRD26 against carcinoma, tumour, cancer and solid-tumour terms returns three papers in total, and none of them makes ANKRD26 a tumour suppressor. One is a proteomics study in which ANKRD26 is an *output* — knocking down RARRES1 in a prostate epithelial line upregulates it ([PMID:20842219](https://pubmed.ncbi.nlm.nih.gov/20842219/)). The other two are the same lesion: anchored multiplex PCR sequencing of a papillary thyroid carcinoma discovered a novel **ANKRD26–RET** fusion joining the RET tyrosine kinase domain to ANKRD26's ankyrin-repeat and coiled-coil domains ([PMID:31425920](https://pubmed.ncbi.nlm.nih.gov/31425920/)), and a later functional dissection showed that the ANKRD26 portion contributes plasma-membrane anchoring and self-association, that together these drive constitutive RET autophosphorylation and increased proliferation and colony formation, and that colony formation was suppressible by the RET inhibitors agerafenib and pralsetinib ([PMID:42127640](https://pubmed.ncbi.nlm.nih.gov/42127640/)).

That is a gain-of-function partner role in a RET-driven tumour. It is the opposite of what a `tsg` call asserts, and it is reported clinically through RET, not through ANKRD26. **A tumour-suppressor call is not supported by anything found here**, and ANKRD26 is a long gene of the kind Lawrence and colleagues showed will reach apparent significance in a single cohort through length, replication timing and expression alone ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) — so a statistical driver call on it deserves more scepticism than usual, not less.

The germline flag needs a precise reading rather than a simple yes or no. A pathogenic germline ANKRD26 variant found while sequencing an adult solid tumour *is* clinically meaningful — it signals risk of myeloid neoplasia and, as the AML work states explicitly, matters for selecting bone-marrow transplant donors ([PMID:28100250](https://pubmed.ncbi.nlm.nih.gov/28100250/)). But that is a haematological finding reported incidentally, not evidence that ANKRD26 predisposes to solid tumours. The class recorded here for adult solid tumours is therefore `none`.

### Haematological — germline predisposition, high confidence

This is where the gene lives, and no panel in this repository covers it.

Six different mutations clustered in a highly conserved 19 bp stretch of the ANKRD26 5′UTR were found in eight unrelated families with autosomal-dominant thrombocytopenia, absent from 500 controls and from the 1000 Genomes database; a luciferase reporter assay suggested the variants **enhance** ANKRD26 expression, and the authors presented animal-model and genome evidence *against* haploinsufficiency as the mechanism ([PMID:21211618](https://pubmed.ncbi.nlm.nih.gov/21211618/)). The malignancy link was established in a multi-centre series reported as "ANKRD26-related thrombocytopenia and myeloid malignancies", spanning acute myeloid leukaemia, myelodysplastic syndrome and chronic myeloid leukaemia ([PMID:24030261](https://pubmed.ncbi.nlm.nih.gov/24030261/)).

Screening 250 consecutive non-familial adult AML patients across the ANKRD26 5′UTR and first coding exon found variants in four: one 5′UTR substitution in a patient whose history turned out to be unrecognised THC2, and three patients with variants at the 5′ end of the coding region producing N-terminal truncated isoforms that were stable, functional, and strongly activating of MAPK/ERK, with one patient showing ANKRD26 overexpression *in vivo* ([PMID:28100250](https://pubmed.ncbi.nlm.nih.gov/28100250/)). That paper is the clearest statement of the sign: **truncation here produces an active protein, not a lost one.**

The gene has since been formalised. The International Consensus Classification of haematologic neoplasms with germline predisposition places ANKRD26 in the category of predisposition genes associated with thrombocytopenia or platelet dysfunction, alongside RUNX1 and ETV6 ([PMID:36445482](https://pubmed.ncbi.nlm.nih.gov/36445482/)). A current review describes the pathophysiology as overexpression through loss of inhibitory control by RUNX1 and FLI1, notes that the great majority of disease-causing variants are in the 5′UTR, and is candid that there are **no clear risk estimates** for malignant transformation, which is why surveillance is handled through genetic counselling rather than a defined protocol ([PMID:35751752](https://pubmed.ncbi.nlm.nih.gov/35751752/)).

Confidence is high for the germline class and the absence of a risk estimate does not undercut it: the gene–disease relationship is settled even though the penetrance is not.

### Paediatric — germline predisposition, high confidence

The paediatric case is the same gene–disease relationship presenting earlier. The first paediatric cohort — five children investigated for atypical thrombocytopenia — established the clinical picture in children: moderate thrombocytopenia with normal mean platelet volume, mild bleeding, autosomal dominant transmission, and the authors' conclusion that the entity should be regarded as a haematological malignancy predisposition syndrome ([PMID:25902755](https://pubmed.ncbi.nlm.nih.gov/25902755/)). The ICC review treats ANKRD26 within its account of germline predisposition and paediatric myelodysplastic syndrome, expanding refractory cytopenia of childhood to include early MDS in predisposed patients ([PMID:36445482](https://pubmed.ncbi.nlm.nih.gov/36445482/)).

Reporting germline events and nothing else is well matched to this evidence. The `germline` class is supported; an oncogene direction is not directly tested but is at least consistent with an overexpression mechanism, where `tsg` is not.

## Aliases searched

Aliases from NCBI Gene GeneID:22852, read 2026-12-08.

| Alias | Searched | Yield |
| --- | --- | --- |
| `ANKRD26` (HGNC symbol) | yes | the whole literature — THC2, myeloid predisposition, ICC classification, the RET fusion |
| `THC2` | not searched as a gene symbol | it is the OMIM disease name (thrombocytopenia 2) for the ANKRD26 phenotype, searched as a disease concept instead and returned the same papers |
| `bA145E8.1` | yes | nothing; a clone-based placeholder symbol with no publication record |

Unlike AMER1/WTX, the HGNC symbol here is the one the field publishes under, so the alias search widened nothing. Recording that is the point: the thin adult solid result is a real absence, not a missed search string.

## Events

### germline — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- 5′UTR substitutions in eight unrelated families cause autosomal-dominant thrombocytopenia, absent from 500 controls — [PMID:21211618](https://pubmed.ncbi.nlm.nih.gov/21211618/)
- ANKRD26-related thrombocytopenia with AML, MDS and CML across a multi-centre series — [PMID:24030261](https://pubmed.ncbi.nlm.nih.gov/24030261/)
- Listed by the International Consensus Classification among germline predisposition genes with thrombocytopenia, beside RUNX1 and ETV6 — [PMID:36445482](https://pubmed.ncbi.nlm.nih.gov/36445482/)
- First paediatric cohort; the authors call it a haematological malignancy predisposition syndrome — [PMID:25902755](https://pubmed.ncbi.nlm.nih.gov/25902755/)

**Refuting**

- None. Searched for reappraisal and false-positive framings of the gene–disease relationship; what exists is a stated absence of penetrance estimates ([PMID:35751752](https://pubmed.ncbi.nlm.nih.gov/35751752/)), which qualifies the risk rather than the association.

The one caveat a panel has to handle: the causal variants are **non-coding**, in a 19 bp window of the 5′UTR. A germline pipeline restricted to coding sequence will miss the great majority of them.

### disruption — supporting (low)

Groups: adult_solid

**Supporting**

- ANKRD26–RET fusion discovered in papillary thyroid carcinoma — [PMID:31425920](https://pubmed.ncbi.nlm.nih.gov/31425920/)
- The ANKRD26 portion supplies membrane anchoring and self-association that drive constitutive RET signalling; colony formation is suppressed by pralsetinib — [PMID:42127640](https://pubmed.ncbi.nlm.nih.gov/42127640/)

**Refuting**

- None found.

Low confidence, and the direction needs reading carefully. Structural rearrangement of ANKRD26 does occur in an adult solid tumour, but as an oncogenic fusion in which RET is the driver and the drug target — not as disruption of a tumour suppressor. The clinically reportable gene for this event is RET.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None in adult solid tumours.

**Refuting**

- None found.

Truncating ANKRD26 variants are published, but in AML, and they are **gain of function**: N-terminal truncations produce stable isoforms that strongly activate MAPK/ERK ([PMID:28100250](https://pubmed.ncbi.nlm.nih.gov/28100250/)). Reporting them under `likelihoodType=TSG` in a solid tumour assay would attach a loss-of-function interpretation to a lesion shown to be activating, in a disease setting where it has not been observed at all.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None found.

No cohort reports recurrent somatic ANKRD26 missense mutation in any solid tumour.

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None found.

Worth stating explicitly because it is counter-intuitive: ANKRD26 *does* have a recurrent variant cluster, but it is the 19 bp 5′UTR window ([PMID:21211618](https://pubmed.ncbi.nlm.nih.gov/21211618/)) — non-coding, germline, and outside what a somatic coding-hotspot flag will ever report.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None found.

No homozygous ANKRD26 deletion has been reported as a driver event. The founding genetic work argued specifically against haploinsufficiency as the disease mechanism ([PMID:21211618](https://pubmed.ncbi.nlm.nih.gov/21211618/)), which makes a deletion flag doubly hard to justify here.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None found.

No publication describes focal ANKRD26 amplification as a driver event, although it is the one flag whose direction at least matches the gene's overexpression mechanism.

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed; DOIs as returned by the API.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Tumor Suppressor RARRES1 Regulates DLG2, PP2A, VCP, EB1, and Ankrd26. *J Cancer* | 2010 | [PMID:20842219](https://pubmed.ncbi.nlm.nih.gov/20842219/) · [doi](https://doi.org/10.7150/jca.1.14) |
| 2 | Mutations in the 5' UTR of ANKRD26, the ankirin repeat domain 26 gene, cause an autosomal-dominant form of inherited thrombocytopenia, THC2. *Am J Hum Genet* | 2011 | [PMID:21211618](https://pubmed.ncbi.nlm.nih.gov/21211618/) · [doi](https://doi.org/10.1016/j.ajhg.2010.12.006) |
| 3 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 4 | ANKRD26-related thrombocytopenia and myeloid malignancies. *Blood* | 2013 | [PMID:24030261](https://pubmed.ncbi.nlm.nih.gov/24030261/) · [doi](https://doi.org/10.1182/blood-2013-04-499319) |
| 5 | Childhood diagnosis of genetic thrombocytopenia with mutation in the ankyrine repeat domain 26 gene. *Eur J Pediatr* | 2015 | [PMID:25902755](https://pubmed.ncbi.nlm.nih.gov/25902755/) · [doi](https://doi.org/10.1007/s00431-015-2549-x) |
| 6 | 5'UTR point substitutions and N-terminal truncating mutations of ANKRD26 in acute myeloid leukemia. *J Hematol Oncol* | 2017 | [PMID:28100250](https://pubmed.ncbi.nlm.nih.gov/28100250/) · [doi](https://doi.org/10.1186/s13045-016-0382-y) |
| 7 | ANKRD26-RET - A novel gene fusion involving RET in papillary thyroid carcinoma. *Cancer Genet* | 2019 | [PMID:31425920](https://pubmed.ncbi.nlm.nih.gov/31425920/) · [doi](https://doi.org/10.1016/j.cancergen.2019.07.002) |
| 8 | ANKRD26-Related Thrombocytopenia and Predisposition to Myeloid Neoplasms. *Curr Hematol Malig Rep* | 2022 | [PMID:35751752](https://pubmed.ncbi.nlm.nih.gov/35751752/) · [doi](https://doi.org/10.1007/s11899-022-00666-4) |
| 9 | The International Consensus Classification (ICC) of hematologic neoplasms with germline predisposition, pediatric myelodysplastic syndrome, and juvenile myelomonocytic leukemia. *Virchows Arch* | 2023 | [PMID:36445482](https://pubmed.ncbi.nlm.nih.gov/36445482/) · [doi](https://doi.org/10.1007/s00428-022-03447-9) |
| 10 | Cancer-linked ANKRD26-RET uses an unusual combination of pathomechanisms leading to strongly increased cell proliferation. *Biomed Pharmacother* | 2026 | [PMID:42127640](https://pubmed.ncbi.nlm.nih.gov/42127640/) · [doi](https://doi.org/10.1016/j.biopha.2026.119479) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ANKRD26",
  "hgnc_id": "HGNC:29186",
  "aliases": [
    "THC2",
    "bA145E8.1"
  ],
  "aliases_source": "NCBI Gene GeneID:22852, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ANKRD26 is an established germline predisposition gene for myeloid malignancy: 5'UTR variants cause inherited thrombocytopenia (THC2) and the International Consensus Classification lists it beside RUNX1 and ETV6. The mechanism is overexpression, not loss, so a TSG call has the sign inverted, and no adult solid tumour driver evidence was found.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "papillary thyroid carcinoma"
      ],
      "note": "No somatic driver evidence was found in any adult solid tumour; the gene's only carcinoma appearance is as the 5' partner of an ANKRD26-RET fusion in papillary thyroid carcinoma, where RET is the driver and the drug target, so a TSG call is unsupported and points the wrong way."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "myelodysplastic syndrome",
        "chronic myelomonocytic leukaemia"
      ],
      "note": "Germline 5'UTR variants cause THC2 with predisposition to myeloid neoplasia, and the International Consensus Classification lists ANKRD26 among the thrombocytopenia-associated predisposition genes; no panel in this repository lists the gene in this group, which is the real gap the review found."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "inherited thrombocytopenia",
        "paediatric myelodysplastic syndrome"
      ],
      "note": "The same germline predisposition presents in childhood as moderate normocytic thrombocytopenia and is treated as a malignancy predisposition syndrome in paediatric cohorts and in the ICC account of paediatric MDS; Reporting germline events and nothing else matches the evidence exactly."
    }
  ],
  "events": [
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:21211618",
        "PMID:24030261",
        "PMID:36445482",
        "PMID:25902755"
      ],
      "refuting": [],
      "note": "Germline ANKRD26 variants are an ICC-recognised predisposition to myeloid neoplasia, established in families, in a consecutive AML series and in a paediatric cohort. The predisposition is haematological, so a variant found during solid-tumour sequencing is an incidental myeloid-risk finding rather than a solid-tumour driver. The causal variants are non-coding 5'UTR substitutions, which a coding-only germline pipeline will miss."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:31425920",
        "PMID:42127640"
      ],
      "refuting": [],
      "note": "A single ANKRD26-RET fusion in papillary thyroid carcinoma is the only structural event reported, and functional work shows ANKRD26 supplies membrane anchoring and self-association that drive constitutive RET signalling. This is an oncogenic partner role, not disruption of a tumour suppressor, and the reportable gene is RET."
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
      "note": "No truncating ANKRD26 variant has been reported as a somatic driver in an adult solid tumour. The truncating variants that are published were found in AML and are gain of function, producing stable isoforms that activate MAPK/ERK. Reporting them under a TSG likelihood type would invert the published direction of effect."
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
      "note": "No cohort reports recurrent somatic ANKRD26 missense mutation in a solid tumour. The flag is untested rather than refuted because nobody has addressed it."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "ANKRD26 does have a recurrent variant cluster, but it is a 19 bp window of the 5'UTR and the variants are germline and non-coding. A somatic coding-hotspot flag will not report them. No somatic coding hotspot has been described."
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
      "note": "No homozygous ANKRD26 deletion has been reported as a driver event. The founding genetic work argued specifically against haploinsufficiency as the disease mechanism, which makes a deletion flag hard to justify."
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
      "note": "No publication describes focal ANKRD26 amplification as a driver event. It is the one event whose direction at least matches the gene's overexpression mechanism."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "status": "listed",
      "role": "",
      "detail": "ClinVar pathogenic: 1 locus/loci (p.E826)",
      "url": "https://github.com/sigven/cacao",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cpsr",
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned (on the germline panel's source list)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:20842219",
      "type": "publication",
      "title": "Tumor Suppressor RARRES1 Regulates DLG2, PP2A, VCP, EB1, and Ankrd26.",
      "journal": "J Cancer",
      "year": 2010,
      "pmid": "20842219",
      "doi": "10.7150/jca.1.14",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20842219/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21211618",
      "type": "publication",
      "title": "Mutations in the 5' UTR of ANKRD26, the ankirin repeat domain 26 gene, cause an autosomal-dominant form of inherited thrombocytopenia, THC2.",
      "journal": "Am J Hum Genet",
      "year": 2011,
      "pmid": "21211618",
      "doi": "10.1016/j.ajhg.2010.12.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21211618/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24030261",
      "type": "publication",
      "title": "ANKRD26-related thrombocytopenia and myeloid malignancies.",
      "journal": "Blood",
      "year": 2013,
      "pmid": "24030261",
      "doi": "10.1182/blood-2013-04-499319",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24030261/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25902755",
      "type": "publication",
      "title": "Childhood diagnosis of genetic thrombocytopenia with mutation in the ankyrine repeat domain 26 gene.",
      "journal": "Eur J Pediatr",
      "year": 2015,
      "pmid": "25902755",
      "doi": "10.1007/s00431-015-2549-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25902755/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28100250",
      "type": "publication",
      "title": "5'UTR point substitutions and N-terminal truncating mutations of ANKRD26 in acute myeloid leukemia.",
      "journal": "J Hematol Oncol",
      "year": 2017,
      "pmid": "28100250",
      "doi": "10.1186/s13045-016-0382-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28100250/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31425920",
      "type": "publication",
      "title": "ANKRD26-RET - A novel gene fusion involving RET in papillary thyroid carcinoma.",
      "journal": "Cancer Genet",
      "year": 2019,
      "pmid": "31425920",
      "doi": "10.1016/j.cancergen.2019.07.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31425920/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35751752",
      "type": "publication",
      "title": "ANKRD26-Related Thrombocytopenia and Predisposition to Myeloid Neoplasms.",
      "journal": "Curr Hematol Malig Rep",
      "year": 2022,
      "pmid": "35751752",
      "doi": "10.1007/s11899-022-00666-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35751752/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36445482",
      "type": "publication",
      "title": "The International Consensus Classification (ICC) of hematologic neoplasms with germline predisposition, pediatric myelodysplastic syndrome, and juvenile myelomonocytic leukemia.",
      "journal": "Virchows Arch",
      "year": 2023,
      "pmid": "36445482",
      "doi": "10.1007/s00428-022-03447-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36445482/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42127640",
      "type": "publication",
      "title": "Cancer-linked ANKRD26-RET uses an unusual combination of pathomechanisms leading to strongly increased cell proliferation.",
      "journal": "Biomed Pharmacother",
      "year": 2026,
      "pmid": "42127640",
      "doi": "10.1016/j.biopha.2026.119479",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42127640/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
