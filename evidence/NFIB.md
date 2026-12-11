# NFIB — evidence as a cancer driver

NFIB encodes nuclear factor I/B, a CCAAT-box transcription factor that is a genuine cancer gene in two settings — and the two settings rest on completely different event types, which is the thing this file exists to keep straight. In adenoid cystic carcinoma NFIB is the **3' partner of the t(6;9) MYB–NFIB fusion**: a rearrangement at the NFIB locus, whose oncogenic consequence is deregulation of *MYB*, not of NFIB. In small cell lung cancer NFIB is an **oncogene in its own right**, driven by locus amplification in mouse models and by overexpression in human metastatic tumours. The five panels that list NFIB all call it ONCO, which is right. The flags are another matter: the adult panels flag disruption and high expression, which is exactly where the evidence is, while the paediatric panel adds amplification, hotspot, missense and truncating — and NFIB truncating variants have a published meaning that is the opposite of oncogenic.

**Verdict:** `likely` · **Reviewed:** 2026-12-03

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 3 of 16 entries reach the threshold, best 17 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | — |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence)

Two independent bodies of evidence, two different event types.

**The fusion.** The t(6;9)(q22-23;p23-24) translocation in adenoid cystic carcinomas of the breast and head and neck consistently produces chimeric transcripts of MYB exon 14 joined to the last coding exon(s) of NFIB. The part of MYB lost in the fusion is exon 15 including the 3'UTR, which carries conserved target sites for miR-15a/16 and miR-150; deleting them removes negative regulation of MYB and the fusion transcripts and protein are overexpressed [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/). Exome and whole-genome sequencing of 60 ACC tumour–normal pairs confirmed MYB–NFIB translocations alongside somatic mutations in MYB-associated genes, in a tumour type with an exceptionally low exonic mutation rate of 0.31 non-silent events per megabase [PMID:23685749](https://pubmed.ncbi.nlm.nih.gov/23685749/). Note the direction of the mechanism carefully: the fusion is a hallmark of ACC, but what it activates is MYB. NFIB supplies a 3' end.

**The oncogene.** In mouse models of small cell lung cancer built on Rb1/Trp53 inactivation, the Nfib locus is recurrently amplified; overexpression accelerates tumour growth and specifically promotes metastatic spread, with high NFIB marking a poorly differentiated, E-cadherin-negative invasive population, and NFIB is overexpressed in almost all tested human metastatic high-grade neuroendocrine lung tumours [PMID:27373156](https://pubmed.ncbi.nlm.nih.gov/27373156/). Copy-number amplification of the Nfib locus correlates with a genome-wide opening of distal regulatory elements during metastatic progression, and Nfib is both necessary and sufficient to increase chromatin accessibility at a large subset of those regions [PMID:27374332](https://pubmed.ncbi.nlm.nih.gov/27374332/). Nfib amplifications are enriched in liver metastases over primary tumours, overexpression in a sensitised model accelerates SCLC, and suppression of Nfib increases apoptosis and reduces proliferation — the authors' phrase is that Nfib functions as a bona fide oncogene [PMID:27613844](https://pubmed.ncbi.nlm.nih.gov/27613844/).

The one honest caveat: the amplification evidence is mouse. The 110-genome human SCLC study reports obligatory biallelic TP53 and RB1 loss, TP73 rearrangements and inactivating NOTCH-family mutations, and does not report NFIB amplification among its findings [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/). The human NFIB signal in SCLC is an expression signal.

### Haematological — not reviewed

No panel in this repository lists NFIB in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NFIB has no haematological role.

### Paediatric — ONCO (low confidence)

The only paediatric evidence found is expression, not genomic. In group 3 medulloblastoma, NFIB was identified as an oncogenic target of the epigenetically silenced miR-212-3p; increased NFIB expression was confirmed in group 3 tumours and associated with poor survival, and NFIB silencing reduced proliferation, migration and invasion [PMID:34922631](https://pubmed.ncbi.nlm.nih.gov/34922631/). That supports an oncogenic direction, and it supports nothing about hotspots, missense, truncation or copy number. NFIB does not appear among the findings reported for the 961-tumour paediatric pan-cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/).

## Events

### disruption — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- The MYB–NFIB t(6;9) translocation is the hallmark rearrangement of adenoid cystic carcinoma, consistently fusing MYB exon 14 to the last coding exons of NFIB — [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/)
- MYB–NFIB translocations confirmed by exome and whole-genome sequencing of 60 ACC tumour–normal pairs — [PMID:23685749](https://pubmed.ncbi.nlm.nih.gov/23685749/)

**Refuting**

- None found. Searched NFIB with `fusion`, `adenoid cystic carcinoma` and `tumor suppressor` in the title; nothing argues the rearrangement is not recurrent.

The best-supported event for this gene, and adult solid settings report it. One caveat worth carrying: a structural variant breaking NFIB in an ACC is interpretable *because of MYB*, so an NFIB disruption call is only useful where MYB is also covered. The two genes are not always covered together, and where neither is, there is no route to calling this fusion at all.

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- NFIB overexpressed in almost all tested human metastatic high-grade neuroendocrine lung tumours; high NFIB marks an invasive, poorly differentiated, E-cadherin-negative population — [PMID:27373156](https://pubmed.ncbi.nlm.nih.gov/27373156/)
- Nfib is necessary and sufficient to open distal regulatory elements and drives the metastatic ability of SCLC cells — [PMID:27374332](https://pubmed.ncbi.nlm.nih.gov/27374332/)
- Suppression of Nfib increases apoptosis and suppresses proliferation in cell lines from an inducible model — [PMID:27613844](https://pubmed.ncbi.nlm.nih.gov/27613844/)

**Refuting**

- None found.

This is the event that best matches the human data, and it exists only in the latest adult solid revision. Worth noting what it is good for: the published association is with metastatic and progressive disease rather than with tumour initiation, so a high-NFIB call is a progression marker more than a diagnostic driver call.

### amplification — untested (moderate)

Groups: paediatric

**Supporting / Refuting**

- None found either way in a paediatric setting.

This flag is on the wrong panel. NFIB amplification is a real and well-characterised event — but in mouse models of small cell lung cancer, an adult tumour, where Nfib amplification is enriched in metastases and correlates with the chromatin changes that drive them. No paediatric cohort reporting recurrent NFIB amplification was found, and the human SCLC genome study does not report it either. Meanwhile the four adult panels, which cover the tumour type where the amplification evidence lives, do not set `amplification` at all.

### truncating — refuting (moderate)

Groups: paediatric

**Supporting**

- None found.

**Refuting**

- NFIB haploinsufficiency — microdeletions, premature termination codons and inactivating single-nucleotide variants — causes intellectual disability with macrocephaly in 18 individuals, with a cortex-specific Nfib conditional knockout mouse reproducing the enlarged cerebral cortex — [PMID:30388402](https://pubmed.ncbi.nlm.nih.gov/30388402/)

The published meaning of an NFIB nonsense or frameshift variant is loss of one functional copy, and the published consequence is a constitutional neurodevelopmental phenotype — not cancer. This sits badly with `likelihoodType=ONCO`: the oncogenic mechanism for NFIB is more of it (amplification, fusion-driven deregulation, overexpression), so an event that produces less of it is being reported under the wrong sign. It also carries a germline risk in exactly the panel where it matters most: a truncating NFIB variant found in a child's tumour could be a constitutional NFIB-haploinsufficiency allele rather than a somatic driver, and the paediatric panel sets no germline flag that would route it for that check.

### hotspot — untested (moderate)

Groups: paediatric

**Supporting / Refuting**

- None found either way.

No recurrent somatic NFIB hotspot residue in cancer was found. The recurrent feature of NFIB in cancer is the breakpoint region used by the ACC translocation, which is a locus rather than a residue and is reached by rearrangement, not by substitution.

### missense — untested (low)

Groups: paediatric

**Supporting / Refuting**

- None found either way in cancer.

NFIB missense variants are published, but as inactivating constitutional alleles in the neurodevelopmental cohort above, assayed as loss of function in an in vitro reporter. No cancer cohort reporting recurrent somatic NFIB missense was found.

## Evidence against

Searched deliberately. `NFIB[Title] AND tumor suppressor[Title]` returns a single paper, and it is not a claim that NFIB suppresses tumours — it describes miR-212-3p as the suppressor and NFIB as its oncogenic target [PMID:34922631](https://pubmed.ncbi.nlm.nih.gov/34922631/). No publication arguing that NFIB is a passenger was found. The gene is not a plausible candidate for the significance-artefact problem [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) because its support is not a recurrence p-value from one exome cohort: it is a cytogenetically defined translocation plus mouse gain- and loss-of-function experiments with an in vivo metastasis phenotype.

The genuine negative findings are narrower and are recorded above: no paediatric amplification evidence, no hotspot, no cancer missense, and a truncating-variant literature that points the other way.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Recurrent fusion of MYB and NFIB transcription factor genes in carcinomas of the breast and head and neck. *Proceedings of the National Academy of Sciences of the United States of America* | 2009 | [PMID:19841262](https://pubmed.ncbi.nlm.nih.gov/19841262/) · [doi](https://doi.org/10.1073/pnas.0909114106) |
| 2 | The mutational landscape of adenoid cystic carcinoma. *Nature genetics* | 2013 | [PMID:23685749](https://pubmed.ncbi.nlm.nih.gov/23685749/) · [doi](https://doi.org/10.1038/ng.2643) |
| 3 | Transcription Factor NFIB Is a Driver of Small Cell Lung Cancer Progression in Mice and Marks Metastatic Disease in Patients. *Cell reports* | 2016 | [PMID:27373156](https://pubmed.ncbi.nlm.nih.gov/27373156/) · [doi](https://doi.org/10.1016/j.celrep.2016.06.020) |
| 4 | Nfib Promotes Metastasis through a Widespread Increase in Chromatin Accessibility. *Cell* | 2016 | [PMID:27374332](https://pubmed.ncbi.nlm.nih.gov/27374332/) · [doi](https://doi.org/10.1016/j.cell.2016.05.052) |
| 5 | NFIB overexpression cooperates with Rb/p53 deletion to promote small cell lung cancer. *Oncotarget* | 2016 | [PMID:27613844](https://pubmed.ncbi.nlm.nih.gov/27613844/) · [doi](https://doi.org/10.18632/oncotarget.11583) |
| 6 | Comprehensive genomic profiles of small cell lung cancer. *Nature* | 2015 | [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/) · [doi](https://doi.org/10.1038/nature14664) |
| 7 | NFIB Haploinsufficiency Is Associated with Intellectual Disability and Macrocephaly. *American journal of human genetics* | 2018 | [PMID:30388402](https://pubmed.ncbi.nlm.nih.gov/30388402/) · [doi](https://doi.org/10.1016/j.ajhg.2018.10.006) |
| 8 | MiR-212-3p functions as a tumor suppressor gene in group 3 medulloblastoma via targeting nuclear factor I/B (NFIB). *Acta neuropathologica communications* | 2021 | [PMID:34922631](https://pubmed.ncbi.nlm.nih.gov/34922631/) · [doi](https://doi.org/10.1186/s40478-021-01299-z) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NFIB",
  "hgnc_id": "",
  "aliases": [
    "NF-I/B",
    "NFI-B",
    "NF1-B",
    "Nfib"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "established",
  "summary": "NFIB is a real cancer gene in two settings that rest on different event types: it is the 3' partner of the MYB-NFIB t(6;9) fusion that defines adenoid cystic carcinoma, where the gene actually activated is MYB, and it is an oncogene in small cell lung cancer, where mouse models show locus amplification driving metastasis and human metastatic tumours overexpress it. All five panels call it ONCO, correctly, but the paediatric panel's truncating flag points the wrong way: the only published NFIB truncating variants cause a constitutional haploinsufficiency disorder.",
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
        "adenoid cystic carcinoma (salivary gland and breast)",
        "small cell lung carcinoma",
        "high-grade neuroendocrine lung carcinoma"
      ],
      "note": "ONCO is right, by two separate routes. The MYB-NFIB t(6;9) translocation is a hallmark of adenoid cystic carcinoma and removes the miR-15a/16 and miR-150 target sites in the MYB 3'UTR, deregulating MYB; NFIB's contribution is the rearranged locus rather than an activated NFIB protein. Independently, Nfib locus amplification drives metastasis in mouse SCLC and NFIB is overexpressed in almost all tested human metastatic high-grade neuroendocrine lung tumours. The human SCLC signal is expression; the copy-number signal is mouse."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NFIB in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NFIB has no haematological role."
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
        "group 3 medulloblastoma (expression evidence only)"
      ],
      "note": "The direction is oncogenic but the evidence is thin and is expression-based: NFIB is an oncogenic target of the silenced miR-212-3p in group 3 medulloblastoma, with higher expression associated with poor survival and knockdown reducing proliferation and invasion. Nothing paediatric supports hotspot, missense, truncating or amplification reporting, and NFIB is not among the findings reported for the 961-tumour paediatric pan-cancer landscape."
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
      "confidence": "high",
      "supporting": [
        "PMID:19841262",
        "PMID:23685749"
      ],
      "refuting": [],
      "note": "The strongest claim for this gene. The t(6;9)(q22-23;p23-24) translocation consistently fuses MYB exon 14 to the last coding exons of NFIB and is a hallmark of adenoid cystic carcinoma, confirmed in 60 sequenced tumour-normal pairs. The caveat for interpretation is that the oncogenic consequence is deregulation of MYB, so an NFIB disruption call is only interpretable alongside MYB, and the two genes are not always covered together."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:27373156",
        "PMID:27374332",
        "PMID:27613844"
      ],
      "refuting": [],
      "note": "This is the event that matches the human data, and only the latest adult solid revision reports it. NFIB is overexpressed in almost all tested human metastatic high-grade neuroendocrine lung tumours, and in mouse SCLC Nfib is necessary and sufficient to open distal regulatory elements, drives metastatic ability, and its suppression increases apoptosis. Confidence is moderate rather than high because the association is with metastatic progression rather than with tumour initiation, so the flag reads as a progression marker."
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
      "note": "Untested in the group that flags it. NFIB amplification is a genuine and well-described event, but in mouse models of small cell lung cancer, an adult tumour; no paediatric cohort reporting recurrent NFIB amplification was found, and the 110-genome human SCLC study does not report it among its findings either. The flag is set by the paediatric panel and not by the four adult panels that cover the relevant tumour type."
    },
    {
      "event": "truncating",
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:30388402"
      ],
      "note": "The mode-of-action trap for this gene: NFIB's oncogenic mechanism is more NFIB - amplification, fusion-driven deregulation, overexpression. The only published NFIB truncating variants do the opposite, premature termination codons and microdeletions causing haploinsufficiency, with intellectual disability and macrocephaly in 18 individuals and an enlarged cerebral cortex in a conditional knockout mouse. Reporting a nonsense or splice variant under likelihoodType=ONCO therefore has the sign backwards, and it carries a second risk in a paediatric panel with no germline flag set: the variant may be a constitutional haploinsufficiency allele rather than a somatic driver."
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
      "note": "No recurrent somatic NFIB hotspot residue has been published in cancer. What recurs for this gene is the translocation breakpoint region, which is a locus rather than a residue and is reached by rearrangement rather than by substitution."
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
      "note": "NFIB missense variants are published but as inactivating constitutional alleles in a neurodevelopmental cohort, shown to produce an inactive protein in an in vitro reporter assay. No cancer cohort reporting recurrent somatic NFIB missense was found."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 3 of 16 entries reach the threshold, best 17 citations (rule: >=2 entries at >=3 citations)",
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
      "detail": "",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:19841262",
      "type": "publication",
      "title": "Recurrent fusion of MYB and NFIB transcription factor genes in carcinomas of the breast and head and neck.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2009,
      "pmid": "19841262",
      "doi": "10.1073/pnas.0909114106",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19841262/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23685749",
      "type": "publication",
      "title": "The mutational landscape of adenoid cystic carcinoma.",
      "journal": "Nature genetics",
      "year": 2013,
      "pmid": "23685749",
      "doi": "10.1038/ng.2643",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23685749/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27373156",
      "type": "publication",
      "title": "Transcription Factor NFIB Is a Driver of Small Cell Lung Cancer Progression in Mice and Marks Metastatic Disease in Patients.",
      "journal": "Cell reports",
      "year": 2016,
      "pmid": "27373156",
      "doi": "10.1016/j.celrep.2016.06.020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27373156/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27374332",
      "type": "publication",
      "title": "Nfib Promotes Metastasis through a Widespread Increase in Chromatin Accessibility.",
      "journal": "Cell",
      "year": 2016,
      "pmid": "27374332",
      "doi": "10.1016/j.cell.2016.05.052",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27374332/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27613844",
      "type": "publication",
      "title": "NFIB overexpression cooperates with Rb/p53 deletion to promote small cell lung cancer.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "27613844",
      "doi": "10.18632/oncotarget.11583",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27613844/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26168399",
      "type": "publication",
      "title": "Comprehensive genomic profiles of small cell lung cancer.",
      "journal": "Nature",
      "year": 2015,
      "pmid": "26168399",
      "doi": "10.1038/nature14664",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26168399/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30388402",
      "type": "publication",
      "title": "NFIB Haploinsufficiency Is Associated with Intellectual Disability and Macrocephaly.",
      "journal": "American journal of human genetics",
      "year": 2018,
      "pmid": "30388402",
      "doi": "10.1016/j.ajhg.2018.10.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30388402/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:34922631",
      "type": "publication",
      "title": "MiR-212-3p functions as a tumor suppressor gene in group 3 medulloblastoma via targeting nuclear factor I/B (NFIB).",
      "journal": "Acta neuropathologica communications",
      "year": 2021,
      "pmid": "34922631",
      "doi": "10.1186/s40478-021-01299-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34922631/",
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
    }
  ]
}
```
