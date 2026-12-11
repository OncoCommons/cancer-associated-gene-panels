# PDYN — evidence as a cancer driver

PDYN encodes prodynorphin, the precursor of the dynorphin opioid peptides. It is a neuropeptide gene, and its literature is a neuroscience literature: pain, addiction, stress, memory, epilepsy, and one Mendelian disease — spinocerebellar ataxia type 23. In adult solid tumours it is called ONCO with hotspot, missense and amplification reported. **No publication supporting any of those three claims was found, under the HGNC symbol or under any alias.** That is not the same as PDYN having been shown to be a passenger; nobody appears to have tested it either way, which is why the verdict here is `insufficient` rather than `refuted`. The most informative fact in the file is a curation fact rather than a literature fact: PDYN was carried through four successive adult solid revisions and is **absent from the latest**, so the curators appear to have reached the same conclusion already.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-03

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — ONCO claimed, nothing found either way (low confidence)

`onco` is recorded here only because it mirrors what the panels assert; the evidence supports no class at all. Prodynorphin is processed into dynorphin A, dynorphin B and α-neoendorphin, which act on the κ-opioid receptor. Its disease genetics are neurological: missense mutations in the conserved dynorphin domain cause autosomal dominant spinocerebellar ataxia type 23, and a functional screen of further variants found that two raised dynorphin peptide levels while a two-base-pair deletion terminated dynorphin synthesis ([PMID:23471613](https://pubmed.ncbi.nlm.nih.gov/23471613/)). Even within ataxia, PDYN is a minor contributor — about 0.1% of European cases ([PMID:23471613](https://pubmed.ncbi.nlm.nih.gov/23471613/)), and a Central European cohort found PDYN mutations are not a frequent cause of dominant ataxia ([PMID:22243190](https://pubmed.ncbi.nlm.nih.gov/22243190/)).

Nothing in the retrieved literature connects PDYN to tumour initiation, maintenance or progression. There is no cohort, no cell-line dependency study, no mouse tumour model, and no therapeutic rationale.

### Haematological — not reviewed

No panel in this repository lists PDYN in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PDYN has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists PDYN in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that PDYN has no paediatric role.

## Events

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No recurrent somatic PDYN residue has been published in any tumour type.

### missense — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way in cancer.

PDYN missense variants are published, and well characterised — as germline causes of spinocerebellar ataxia type 23, located in the highly conserved dynorphin domain and acting by altering dynorphin peptide production ([PMID:23471613](https://pubmed.ncbi.nlm.nih.gov/23471613/)). None of that literature concerns a malignancy. A tumour-only panel flagging PDYN missense under an ONCO likelihood type is asserting an activating cancer mechanism for a class of variant whose only published consequence is a cerebellar degeneration.

### amplification — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No publication reporting recurrent genomic amplification of PDYN, or of the 20p13 region specifically on account of PDYN, was retrieved.

## Evidence against

Searched under aliases as well as the HGNC symbol: **PDYN**, **PENKB**, **prodynorphin**, **dynorphin**, **ADCA**, **SCA23**. PubMed does not map `PDYN` to a MeSH or supplementary concept — the unrestricted query resolves to `"PDYN"[All Fields]` only — so the alias search genuinely widens the net here rather than duplicating it, and it is the `prodynorphin`/`dynorphin` forms that return the bulk of the gene's literature.

What the searches return:

- `PDYN[Title] AND (tumor OR tumour OR carcinoma OR driver OR mutation)` — 9 records, all neurological: SCA23 case reports and cohorts, multiple system atrophy exclusion studies, temporal lobe epilepsy polymorphisms, episodic memory association, and a cis-regulatory variation study.
- `PDYN[Title] OR prodynorphin[Title] AND cancer` — 8 records, none a cancer-genetics study.
- `PDYN AND (driver mutation OR somatic mutation OR tumor suppressor OR oncogene)` unrestricted — 23 records, none establishing PDYN as a driver.
- `PDYN AND (methylation OR hypermethylation) AND cancer` — 1 record, about promoter hypermethylation of hypothalamic neuropeptide genes in narcolepsy.
- `(prodynorphin[Title] OR dynorphin[Title]) AND (tumor OR carcinoma OR neoplasm OR oncogene)[Title]` — 100 records, which on inspection are opioid-peptide pharmacology and neuroendocrine tissue studies rather than driver-gene work.

So the `−` column here is empty because the literature is empty, not because nobody looked. No paper argues PDYN is a passenger; no paper argues it is a driver. `insufficient` is the honest verdict, and it is distinct from `refuted`: PDYN has not been exonerated, it has been ignored. PDYN was not retrieved as a driver from searches around the pan-cancer driver consensus ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)) or the metastatic whole-genome cohort ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)).

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session. Note that every publication below is cited for what PDYN variants mean *outside* cancer — there was no cancer publication to cite.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Identification and characterization of novel PDYN mutations in dominant cerebellar ataxia cases. *Journal of neurology* | 2013 | [PMID:23471613](https://pubmed.ncbi.nlm.nih.gov/23471613/) · [doi](https://doi.org/10.1007/s00415-013-6882-6) |
| 2 | Mutations in the PDYN gene (SCA23) are not a frequent cause of dominant ataxia in Central Europe. *Clinical genetics* | 2011 | [PMID:22243190](https://pubmed.ncbi.nlm.nih.gov/22243190/) · [doi](https://doi.org/10.1111/j.1399-0004.2011.01651.x) |
| 3 | Multiple Functional Variants in cis Modulate PDYN Expression. *Molecular biology and evolution* | 2010 | [PMID:19910384](https://pubmed.ncbi.nlm.nih.gov/19910384/) · [doi](https://doi.org/10.1093/molbev/msp276) |
| 4 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 5 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 6 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PDYN",
  "hgnc_id": "",
  "aliases": [
    "PENKB",
    "prodynorphin",
    "dynorphin",
    "ADCA",
    "SCA23"
  ],
  "generated": "2026-12-03",
  "verdict": "insufficient",
  "summary": "PDYN encodes prodynorphin, a neuropeptide precursor whose entire published literature is neurological - pain, addiction, stress, epilepsy and spinocerebellar ataxia type 23 - with no study for or against it as a cancer driver under any alias searched. Adult solid curation nonetheless calls it ONCO and reports hotspot, missense and amplification; the latest revision has since dropped the gene, which agrees with this review.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "onco is recorded only to mirror the panels' assertion; the evidence supports no class at all. PDYN's disease genetics are neurological - missense variants in the conserved dynorphin domain cause autosomal dominant spinocerebellar ataxia type 23, and even there PDYN accounts for roughly 0.1% of European cases. No cohort, dependency study, animal tumour model or therapeutic rationale connecting PDYN to a malignancy was retrieved."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PDYN in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PDYN has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PDYN in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that PDYN has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic PDYN residue has been published in any tumour type. Searched under PDYN, PENKB, prodynorphin and dynorphin, with and without a Title restriction."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Untested in cancer, but not unstudied as a variant class: PDYN missense variants are well characterised as germline causes of spinocerebellar ataxia type 23, sitting in the conserved dynorphin domain and acting by altering dynorphin peptide production. Flagging PDYN missense under an ONCO likelihood type asserts an activating cancer mechanism for a variant class whose only published consequence is a cerebellar degeneration, and a tumour-only assay may be surfacing an inherited neurological allele."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting recurrent genomic amplification of PDYN, or of 20p13 on account of PDYN, was retrieved."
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
      "id": "PMID:23471613",
      "type": "publication",
      "title": "Identification and characterization of novel PDYN mutations in dominant cerebellar ataxia cases.",
      "journal": "Journal of neurology",
      "year": 2013,
      "pmid": "23471613",
      "doi": "10.1007/s00415-013-6882-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23471613/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:22243190",
      "type": "publication",
      "title": "Mutations in the PDYN gene (SCA23) are not a frequent cause of dominant ataxia in Central Europe.",
      "journal": "Clinical genetics",
      "year": 2011,
      "pmid": "22243190",
      "doi": "10.1111/j.1399-0004.2011.01651.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22243190/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:19910384",
      "type": "publication",
      "title": "Multiple Functional Variants in cis Modulate PDYN Expression.",
      "journal": "Molecular biology and evolution",
      "year": 2010,
      "pmid": "19910384",
      "doi": "10.1093/molbev/msp276",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19910384/",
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
    },
    {
      "id": "PMID:29625053",
      "type": "publication",
      "title": "Comprehensive Characterization of Cancer Driver Genes and Mutations.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
    }
  ]
}
```
