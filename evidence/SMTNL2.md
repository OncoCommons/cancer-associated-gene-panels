# SMTNL2 — evidence as a cancer driver

SMTNL2 (smoothelin-like 2) is a 9-exon, ~24 kb gene at 17p13.2 encoding an
actin-binding member of the smoothelin family. Its characterised biology is
cytoskeletal and developmental: it stabilises the apical actin cortex during
epithelial morphogenesis by inhibiting coronin-1B
([PMID:33275893](https://pubmed.ncbi.nlm.nih.gov/33275893/)). Four successive
adult-solid revisions call it an **ONCO** gene and switch on hotspot, missense and
amplification reporting. **After a wide, alias-aware search there is no
published evidence for any of those three claims, and none that SMTNL2 is a
cancer driver at all.** PubMed holds 19 papers mentioning the symbol; four of
them mention cancer, and not one is a driver study. SMTNL2 has no aliases in
NCBI Gene, so this is not a case of the literature hiding under another symbol
— the gene is simply unstudied in oncology. The verdict is `insufficient`:
too little published to judge, which is not the same as refuted.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO claimed, no evidential support, low confidence

Nothing found supports an oncogene classification. The gene's one substantive
functional paper describes a cytoskeletal, morphogenetic role with no tumour
phenotype reported ([PMID:33275893](https://pubmed.ncbi.nlm.nih.gov/33275893/)).
The entire cancer-adjacent literature is four papers:

| Paper | What it actually says about SMTNL2 |
| --- | --- |
| [PMID:31323891](https://pubmed.ncbi.nlm.nih.gov/31323891/) | In an EGFR-mutant NSCLC PDX made resistant to gefitinib, SMTNL2 was one of 13 genes mutated in all three resistant clones, and one of three variants "predicted as deleterious". The authors state functional studies are needed. |
| [PMID:38970690](https://pubmed.ncbi.nlm.nih.gov/38970690/) | SMTNL2 is one of six genes in a machine-learning glutamine-metabolism prognostic signature in clear cell renal cell carcinoma. It is a signature component, not a studied gene; the paper's functional work is on ALDH18A1. |
| PMID:36699376 | ImaGene, a radiogenomics software platform. SMTNL2 appears as data, not as a finding. |
| PMID:25064129 | A single case report of choroid plexus papilloma in Cornelia de Lange syndrome. |

The PDX paper is the only report of a somatic SMTNL2 variant in a tumour
anywhere in this search, and it points the *opposite* way to the panel: a
variant predicted deleterious (loss of function) arising under drug pressure,
not an activating hotspot. One PDX line, three clones derived from it, no
functional validation.

Because the evidence is absent rather than contrary, `classes` below records
`onco` — the class the panel asserts — with `confidence: low` and the note
saying plainly that the literature neither supports nor contradicts it. There
is no basis for substituting a different class.

### Haematological — not reviewed

No panel in this repository lists SMTNL2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMTNL2 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists SMTNL2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that SMTNL2 has no paediatric role.

## Aliases searched

NCBI Gene GeneID:342527 (read 2026-12-04, E-utilities esummary) returns an
**empty `otheraliases` field**. SMTNL2 has no recorded alternative symbols, so
the single-symbol search is the complete search — the condition the skill's
gate asks for before a negative verdict is accepted.

| Term | Searched | Yield |
| --- | --- | --- |
| SMTNL2 (HGNC symbol) | bare `SMTNL2` (MeSH/all-fields, not title-restricted) | 19 papers in total. Sertoli cell biology, epithelial morphogenesis, chicken and cattle transcriptomics, JNK substrate identification, muscle contractility, diabetic nephropathy methylation, heart failure hub genes, a rheumatoid arthritis GWAS, mouse stroke genetics. No cancer driver study. |
| SMTNL2 | `SMTNL2[Title]` | 2 papers, both non-cancer (Sertoli cells; coronin-1B/apical cortex). |
| SMTNL2 | `SMTNL2 AND cancer` | 4 papers, listed in the table above. None is a driver study. |
| "smoothelin like 2" | `smoothelin like 2` | 29 papers; adds nothing cancer-related beyond the above. |
| smoothelin (**not an alias — collision check**) | `smoothelin[Title] AND (cancer OR tumor OR tumour OR carcinoma)` | 28 papers, essentially all about **SMTN** (smoothelin), a smooth-muscle differentiation marker used in bladder staging. **This is a different gene and none of it is evidence about SMTNL2.** Recorded here so the next reviewer does not mistake the smoothelin literature for an SMTNL2 literature. |
| SMTNL1 (paralogue — collision check) | — | Not treated as evidence. SMTNL1 is a separate gene with its own muscle/metabolism literature. |

Curated databases could not be read in this session (IntOGen's API path
returned 404; COSMIC, OncoKB and CIViC are behind interactive pages), so none
is cited.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic hotspot in SMTNL2 is described anywhere in the
  searched literature.

**Refuting**

- No publication addresses SMTNL2 hotspots to argue against them either; the
  direction is `untested`, not `refuting`. The methodological caution that
  applies is Lawrence et al.
  ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)): a gene that
  reaches significance in a driver-detection run but has no supporting
  literature is exactly the profile of a statistical false positive produced by
  mutational heterogeneity. That is a reason to re-check the inclusion, not a
  demonstration that the gene is a passenger.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None directly. The one somatic SMTNL2 variant reported in a tumour model was
  **predicted deleterious**, i.e. loss of function, in gefitinib-resistant
  NSCLC PDX clones
  ([PMID:31323891](https://pubmed.ncbi.nlm.nih.gov/31323891/)). If that single
  observation were taken as evidence, it would argue for a loss-of-function
  rather than an activating mode of action, which is the opposite of the
  panel's ONCO classification. It is one PDX and the authors explicitly call
  for functional work, so it is not treated as refuting here.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No publication reports SMTNL2 amplification in any tumour type.

**Refuting**

- None found. Note for completeness that SMTNL2 lies at **17p13.2**
  (NCBI Gene GeneID:342527), immediately telomeric to TP53 at 17p13.1. The
  dominant copy-number event in this region across adult solid tumours is
  *loss* of 17p driven by TP53, not gain, which makes a 17p13.2 amplification
  flag an unusual thing to assert without a citation. This is reasoning from
  map position, not a published finding, and is flagged as such.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed; DOIs as
returned by the API. Two of the four cancer-adjacent papers (PMID:36699376, a
radiogenomics software description, and PMID:25064129, a single case report)
are named in the prose for completeness but are not listed here, because
nothing in this file rests on them. No curated database is cited.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 2 | Induction of Acquired Resistance towards EGFR Inhibitor Gefitinib in a Patient-Derived Xenograft Model of Non-Small Cell Lung Cancer and Subsequent Molecular Characterization. *Cells* | 2019 | [PMID:31323891](https://pubmed.ncbi.nlm.nih.gov/31323891/) · [doi](https://doi.org/10.3390/cells8070740) |
| 3 | Smoothelin-like 2 Inhibits Coronin-1B to Stabilize the Apical Actin Cortex during Epithelial Morphogenesis. *Curr Biol* | 2021 | [PMID:33275893](https://pubmed.ncbi.nlm.nih.gov/33275893/) · [doi](https://doi.org/10.1016/j.cub.2020.11.010) |
| 4 | Deciphering glutamine metabolism patterns for malignancy and tumor microenvironment in clear cell renal cell carcinoma. *Clin Exp Med* | 2024 | [PMID:38970690](https://pubmed.ncbi.nlm.nih.gov/38970690/) · [doi](https://doi.org/10.1007/s10238-024-01390-4) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SMTNL2",
  "hgnc_id": "HGNC:32394",
  "aliases": [],
  "aliases_source": "NCBI Gene GeneID:342527, read 2026-12-04 (E-utilities esummary) - otheraliases is empty; SMTNL2 has no recorded alternative symbols",
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "Adult solid curation calls SMTNL2 an oncogene and reports hotspot, missense and amplification, but PubMed holds no driver study for this gene at all - 19 papers mention the symbol, four mention cancer, and none tests it as a driver; SMTNL2 has no aliases, so the search was complete.",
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
      "note": "The onco class is recorded as the panel asserts it; no publication supports or contradicts it, and the gene's only substantive functional study describes a cytoskeletal role in epithelial morphogenesis with no tumour phenotype."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SMTNL2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMTNL2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SMTNL2 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that SMTNL2 has no paediatric role."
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
      "note": "No recurrent somatic hotspot in SMTNL2 is described anywhere; the gene has no alias under which the literature could be hiding."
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
      "note": "The only somatic SMTNL2 variant reported in any tumour model was predicted deleterious in gefitinib-resistant NSCLC PDX clones (PMID:31323891), which would argue for loss of function rather than the panel's activating model - one PDX, no functional validation."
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
      "note": "No publication reports SMTNL2 amplification in any tumour type; the gene lies at 17p13.2 beside TP53, a region where the dominant copy-number event in adult solid tumours is loss rather than gain."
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
      "id": "PMID:23770567",
      "type": "publication",
      "title": "Mutational heterogeneity in cancer and the search for new cancer-associated genes.",
      "journal": "Nature",
      "year": 2013,
      "pmid": "23770567",
      "doi": "10.1038/nature12213",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23770567/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31323891",
      "type": "publication",
      "title": "Induction of Acquired Resistance towards EGFR Inhibitor Gefitinib in a Patient-Derived Xenograft Model of Non-Small Cell Lung Cancer and Subsequent Molecular Characterization.",
      "journal": "Cells",
      "year": 2019,
      "pmid": "31323891",
      "doi": "10.3390/cells8070740",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31323891/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33275893",
      "type": "publication",
      "title": "Smoothelin-like 2 Inhibits Coronin-1B to Stabilize the Apical Actin Cortex during Epithelial Morphogenesis.",
      "journal": "Current biology : CB",
      "year": 2021,
      "pmid": "33275893",
      "doi": "10.1016/j.cub.2020.11.010",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33275893/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38970690",
      "type": "publication",
      "title": "Deciphering glutamine metabolism patterns for malignancy and tumor microenvironment in clear cell renal cell carcinoma.",
      "journal": "Clinical and experimental medicine",
      "year": 2024,
      "pmid": "38970690",
      "doi": "10.1007/s10238-024-01390-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38970690/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
