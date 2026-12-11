# MCPH1 — evidence as a cancer driver

MCPH1, published far more often as **BRIT1**, encodes a BRCT-domain protein that acts upstream in the DNA damage response, recruiting and activating ATM/ATR, MDC1, NBS1 and 53BP1 [PMID:16872911](https://pubmed.ncbi.nlm.nih.gov/16872911/). Biallelic germline loss causes autosomal recessive primary microcephaly, which is where the symbol comes from; the cancer literature is published under the alias. MCPH1 is listed as a TSG in adult solid tumours with every event type on. The tumour suppressor direction holds up well. BRIT1 is reduced in several human cancers, with expression inversely correlated with genomic instability and metastasis [PMID:16872911](https://pubmed.ncbi.nlm.nih.gov/16872911/); depleting BRIT1 in normal mammary epithelial cells causes oncogenic transformation and BRIT1 stabilises p53 by blocking MDM2-mediated ubiquitination [PMID:23729656](https://pubmed.ncbi.nlm.nih.gov/23729656/); and Mcph1-null mice develop tumours, with lymphoma arising significantly earlier on a p53-null background [PMID:25362854](https://pubmed.ncbi.nlm.nih.gov/25362854/). The strongest human genetic evidence is germline: a recurrent protein-truncating variant (c.904_916del, p.Arg304ValfsTer3) was associated with breast cancer in both familial (OR 8.3) and unselected Finnish cases, with loss of the wild-type allele in 40% of carrier tumours [PMID:26820313](https://pubmed.ncbi.nlm.nih.gov/26820313/). The caveat worth naming up front is that this germline finding rests on one population and has not been replicated elsewhere, and that MCPH1 is absent from the OncoKB curated gene list.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 5 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — TSG + germline, moderate confidence

The somatic tumour suppressor case is mechanistic and consistent. BRIT1 forms nuclear foci within minutes of irradiation and is required for activation of ATM, ATR, MDC1, NBS1 and 53BP1; its depletion increases chromosomal aberrations, and reduced BRIT1 levels were detected across several human cancer types with expression inversely correlated with genomic instability and metastasis [PMID:16872911](https://pubmed.ncbi.nlm.nih.gov/16872911/). Knockdown of BRIT1 in normal breast epithelial cells caused oncogenic transformation, and the mechanism proposed is post-transcriptional stabilisation of p53 through blocking MDM2-mediated ubiquitination [PMID:23729656](https://pubmed.ncbi.nlm.nih.gov/23729656/). In vivo, Mcph1-null mice developed tumours with long latency [PMID:25362854](https://pubmed.ncbi.nlm.nih.gov/25362854/).

The germline evidence is the part that would justify the panel's germline columns, and it is real but singular. Targeted sequencing of 796 DNA repair genes in 189 Finnish breast cancer cases with suspected hereditary susceptibility found a recurrent heterozygous truncating variant, c.904_916del p.Arg304ValfsTer3, in 3.4% of familial cases (OR 8.3) and 1.4% of unselected cases (OR 3.3); carriers showed increased spontaneous chromosomal rearrangements in peripheral blood lymphocytes, and 40% of carrier tumours had lost the wild-type allele [PMID:26820313](https://pubmed.ncbi.nlm.nih.gov/26820313/). That is the shape of a genuine moderate-penetrance predisposition gene. It is also one founder-type variant in one population, and the authors themselves call for investigation in others. `germline` is recorded at moderate confidence on that basis, with the caveat that it is not an established clinical predisposition gene and is absent from the OncoKB curated gene list.

### Haematological — no class supported, low confidence

Searched deliberately under both symbols rather than assumed. The haematological literature amounts to one study of BRIT1/MCPH1 expression in chronic myeloid leukaemia and its regulation of the G2/M checkpoint [PMID:21934293](https://pubmed.ncbi.nlm.nih.gov/21934293/), and a 2024 report that Mcph1 is crucial for erythropoiesis [PMID:38605277](https://pubmed.ncbi.nlm.nih.gov/38605277/), which is normal haematopoiesis rather than leukaemogenesis. The nearest thing to a driver observation is from the mouse model: primary lymphoma developed significantly earlier in Mcph1-null p53-null mice than in p53-null controls [PMID:25362854](https://pubmed.ncbi.nlm.nih.gov/25362854/). That is a modifier effect in a sensitised mouse background, not evidence that MCPH1 is recurrently altered in human haematological malignancy. The class recorded is `none` at low confidence: looked at, nothing found.

### Paediatric — not reviewed

Not reviewed. No panel in this repository lists MCPH1 in the paediatric group. One observation from the adult germline study is worth carrying forward for whoever does review it: of 21 MCPH1 truncating-variant families identified, one third also exhibited brain tumours and/or sarcomas (P = 0.0007) [PMID:26820313](https://pubmed.ncbi.nlm.nih.gov/26820313/). Both are tumour types with substantial paediatric incidence, so this is a lead rather than a blank, and it is recorded here as an open question.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic MCPH1 missense hotspot has been reported.

**Refuting**

- None found. No cohort has sequenced MCPH1 and reported the absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic MCPH1 missense variant has been shown to be recurrent or functionally activating.

**Refuting**

- None found.

### truncating — supporting (low)

Groups: adult_solid

**Supporting**

- A recurrent heterozygous truncating variant, c.904_916del p.Arg304ValfsTer3, was enriched in familial (OR 8.3) and unselected (OR 3.3) Finnish breast cancer, and 40% of carrier tumours showed loss of the wild-type allele — the two-hit pattern that makes somatic truncation meaningful ([PMID:26820313](https://pubmed.ncbi.nlm.nih.gov/26820313/)).
- Loss of BRIT1 function transforms normal mammary epithelial cells and destabilises p53, so a truncating event has a demonstrated consequence ([PMID:23729656](https://pubmed.ncbi.nlm.nih.gov/23729656/)).

**Refuting**

- None found. No study reports somatic MCPH1 truncating variants in a tumour cohort and argues they are passengers.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural rearrangement disrupting the MCPH1 gene body has been reported in a tumour cohort.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal MCPH1 amplification has been reported.

**Refuting**

- None found.

### deletion — supporting (low)

Groups: adult_solid

**Supporting**

- MCPH1 lies at 8p23.1, a region where human cancers frequently show loss of heterozygosity, and the gene is aberrantly expressed in breast and ovarian cancers ([PMID:25362854](https://pubmed.ncbi.nlm.nih.gov/25362854/)).
- Decreased BRIT1 levels were detected across several human cancer types, with expression inversely correlated with genomic instability and metastasis ([PMID:16872911](https://pubmed.ncbi.nlm.nih.gov/16872911/)).

**Refuting**

- Caution rather than refutation: 8p23.1 is subject to broad arm-level loss in many epithelial tumours, so a gene inside a commonly lost segment can look recurrently deleted without being the target of selection. This is the copy-number analogue of the background-rate problem set out for mutation in [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/).

### germline — supporting (moderate)

Groups: adult_solid

**Supporting**

- Targeted sequencing of 796 DNA repair genes in 189 Finnish hereditary breast cancer cases identified a recurrent truncating MCPH1 variant associating with susceptibility in familial (3.4%, OR 8.3) and unselected (1.4%, OR 3.3) cases, with increased spontaneous chromosomal rearrangements in carriers and loss of the wild-type allele in 40% of carrier tumours ([PMID:26820313](https://pubmed.ncbi.nlm.nih.gov/26820313/)).

**Refuting**

- None found, but note that no replication study in another population was identified either, and MCPH1 is not listed as an established predisposition gene by OncoKB.

## Evidence against

Searched for a reappraisal and found none. `MCPH1[Title] AND (replication OR association OR cohort OR no evidence)` returns 54 papers, all mechanistic or clinical-genetic work on microcephaly and DNA repair; `MCPH1[Title] AND breast cancer[Title] AND (Finnish OR population OR not OR Swedish)` returns only the original susceptibility paper itself [PMID:26820313](https://pubmed.ncbi.nlm.nih.gov/26820313/); and `(RBL2 OR MCPH1 OR MUS81 OR RIF1 OR PARG) AND (passenger[Title] OR false positive[Title] OR not a driver[Title])` returns nothing.

The absence of a replication study is itself the main thing arguing for caution. A moderate-penetrance breast cancer gene found in one Finnish series, ten years ago, with no confirming cohort since, is a finding that has not been tested rather than one that has survived testing. The same applies to the deletion claim: 8p23.1 loss is common in epithelial cancers and a gene sitting in a frequently lost segment can reach recurrence thresholds without being selected, which is the copy-number form of the background-rate artefact described in [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/).

The mode-of-action check finds no inversion: everything published on MCPH1 in cancer describes loss of function, which matches the panel's TSG label. The disagreement with the panel is narrower and is about which events are reportable — hotspot, missense and amplification are switched on for a gene whose entire evidence base is truncation, allele loss and reduced expression.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | BRIT1 regulates early DNA damage response, chromosomal integrity, and cancer. *Cancer cell* | 2006 | [PMID:16872911](https://pubmed.ncbi.nlm.nih.gov/16872911/) · [doi](https://doi.org/10.1016/j.ccr.2006.07.002) |
| 2 | BRIT1 regulates p53 stability and functions as a tumor suppressor in breast cancer. *Carcinogenesis* | 2013 | [PMID:23729656](https://pubmed.ncbi.nlm.nih.gov/23729656/) · [doi](https://doi.org/10.1093/carcin/bgt190) |
| 3 | Mcph1/Brit1 deficiency promotes genomic instability and tumor formation in a mouse model. *Oncogene* | 2015 | [PMID:25362854](https://pubmed.ncbi.nlm.nih.gov/25362854/) · [doi](https://doi.org/10.1038/onc.2014.367) |
| 4 | Targeted Next-Generation Sequencing Identifies a Recurrent Mutation in MCPH1 Associating with Hereditary Breast Cancer Susceptibility. *PLoS genetics* | 2016 | [PMID:26820313](https://pubmed.ncbi.nlm.nih.gov/26820313/) · [doi](https://doi.org/10.1371/journal.pgen.1005816) |
| 5 | BRIT1/MCPH1 expression in chronic myeloid leukemia and its regulation of the G2/M checkpoint. *Acta haematologica* | 2011 | [PMID:21934293](https://pubmed.ncbi.nlm.nih.gov/21934293/) · [doi](https://doi.org/10.1159/000329911) |
| 6 | Mcph1, mutated in primary microcephaly, is also crucial for erythropoiesis. *EMBO reports* | 2024 | [PMID:38605277](https://pubmed.ncbi.nlm.nih.gov/38605277/) · [doi](https://doi.org/10.1038/s44319-024-00123-8) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 8 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and MCPH1 is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MCPH1",
  "hgnc_id": "HGNC:6954",
  "aliases": [
    "BRIT1",
    "MCT"
  ],
  "aliases_source": "NCBI Gene GeneID:79648 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "likely",
  "summary": "MCPH1 (BRIT1) is a proximal DNA damage response regulator at 8p23.1 with consistent tumour suppressor evidence: knockdown transforms normal mammary epithelium, Mcph1-null mice develop tumours, and a recurrent truncating germline variant segregates with hereditary breast cancer with loss of the wild-type allele in carrier tumours. The panel's TSG and germline direction is supported; its hotspot, missense and amplification flags are not.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "breast",
        "ovarian"
      ],
      "note": "Three independent lines support a tumour suppressor role: reduced BRIT1 in human cancers correlating inversely with genomic instability, transformation of normal mammary epithelial cells on BRIT1 knockdown with loss of p53 stabilisation, and tumour formation in Mcph1-null mice. The germline class rests on one Finnish study reporting a recurrent truncating variant enriched in familial and unselected breast cancer with loss of the wild-type allele in 40% of carrier tumours, which is a classic two-hit pattern but has not been replicated in another population."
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
      "note": "Searched under both MCPH1 and BRIT1 and the haematological literature is a single expression study of BRIT1 in chronic myeloid leukaemia and its G2/M checkpoint, plus a mouse report that Mcph1 is required for erythropoiesis; neither establishes a driver role. The one suggestive result is that Mcph1-null p53-null mice develop lymphoma earlier than p53-null controls, which is mouse genetics rather than human cohort evidence. No class is supported here."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists MCPH1 in this group and the paediatric cancer literature was not reviewed. There is a lead worth following: one third of the Finnish MCPH1 truncating-variant families also showed brain tumours and/or sarcomas, so paediatric tumour risk in carriers is an open question, not a negative finding."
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
      "note": "No recurrent somatic MCPH1 hotspot has been reported in any tumour type. A hotspot flag is in any case the wrong shape for a gene whose published mechanism is loss of function through truncation and allele loss. The flag is untested."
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
      "note": "Missense variants in MCPH1 are well described in recessive primary microcephaly, but no somatic missense variant has been reported as recurrent or functionally characterised in a tumour. The panel's missense flag is untested rather than refuted."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:26820313",
        "PMID:23729656"
      ],
      "refuting": [],
      "note": "The supporting evidence is germline truncation plus somatic loss of the wild-type allele in carrier tumours, together with functional work showing that losing BRIT1 transforms mammary epithelium. No study has reported recurrent purely somatic truncation of MCPH1 in a tumour series, so the confidence is low and the direction is inferred from the two-hit pattern rather than measured directly."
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
      "note": "No published study reports structural disruption of MCPH1 in tumours. The flag is consistent with the gene's loss-of-function direction but has no cohort behind it."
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
      "note": "No recurrent focal amplification of MCPH1 has been reported. The flag runs against the direction of every other line of evidence for this gene, which is loss rather than gain, and it is best read as a side effect of the panel switching all event columns on rather than as a claim anyone made."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:25362854",
        "PMID:16872911"
      ],
      "refuting": [],
      "note": "Loss of MCPH1 expression is reported across several cancer types and the locus at 8p23.1 is a frequent site of loss of heterozygosity, which fits the tumour suppressor direction. No study demonstrates recurrent focal homozygous deletion of MCPH1 specifically, and 8p23.1 is subject to broad arm-level loss, so selection on this gene rather than its neighbourhood is not established."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:26820313"
      ],
      "refuting": [],
      "note": "One well-constructed Finnish study provides the whole of the human germline evidence, and it is a good one: enrichment in both familial and unselected cases, a cellular phenotype in carriers, and loss of the wild-type allele in carrier tumours. It has not been replicated in another population and MCPH1 is not in the OncoKB curated gene list, so the confidence is moderate rather than high."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 5 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:16872911",
      "type": "publication",
      "title": "BRIT1 regulates early DNA damage response, chromosomal integrity, and cancer.",
      "journal": "Cancer cell",
      "year": 2006,
      "pmid": "16872911",
      "doi": "10.1016/j.ccr.2006.07.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16872911/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23729656",
      "type": "publication",
      "title": "BRIT1 regulates p53 stability and functions as a tumor suppressor in breast cancer.",
      "journal": "Carcinogenesis",
      "year": 2013,
      "pmid": "23729656",
      "doi": "10.1093/carcin/bgt190",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23729656/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25362854",
      "type": "publication",
      "title": "Mcph1/Brit1 deficiency promotes genomic instability and tumor formation in a mouse model.",
      "journal": "Oncogene",
      "year": 2015,
      "pmid": "25362854",
      "doi": "10.1038/onc.2014.367",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25362854/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26820313",
      "type": "publication",
      "title": "Targeted Next-Generation Sequencing Identifies a Recurrent Mutation in MCPH1 Associating with Hereditary Breast Cancer Susceptibility.",
      "journal": "PLoS genetics",
      "year": 2016,
      "pmid": "26820313",
      "doi": "10.1371/journal.pgen.1005816",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26820313/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21934293",
      "type": "publication",
      "title": "BRIT1/MCPH1 expression in chronic myeloid leukemia and its regulation of the G2/M checkpoint.",
      "journal": "Acta haematologica",
      "year": 2011,
      "pmid": "21934293",
      "doi": "10.1159/000329911",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21934293/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38605277",
      "type": "publication",
      "title": "Mcph1, mutated in primary microcephaly, is also crucial for erythropoiesis.",
      "journal": "EMBO reports",
      "year": 2024,
      "pmid": "38605277",
      "doi": "10.1038/s44319-024-00123-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38605277/",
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
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and MCPH1 is not one of them.",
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
