# WWC3 — evidence as a cancer driver

WWC3 is a WW-and-C2-domain scaffolding protein at Xp22.2 and the least-studied
member of the WWC family. Four successive adult-solid revisions carry it as a **TSG
with `deletion`** and nothing else. The direction is defensible:
WWC3 binds LATS1, promotes YAP phosphorylation and activates Hippo signalling,
and low WWC3 in lung cancer specimens is associated with poor differentiation,
advanced stage, nodal metastasis and poor prognosis
([PMID:28543074](https://pubmed.ncbi.nlm.nih.gov/28543074/)). The problem is
the depth and the event. WWC3 has **twelve papers in PubMed with the symbol in
the title**; the cancer-relevant ones come essentially from one group; one
paper in the set has been **retracted**; and **no study reports copy-number
loss of WWC3 in any tumour cohort**. The flag that is set is the one the
literature does not address. There is also a paralogue trap: most of the
"WWC family is a Hippo tumour suppressor" literature is about WWC1/KIBRA
([PMID:20159598](https://pubmed.ncbi.nlm.nih.gov/20159598/)), not WWC3, and
the two must not be pooled.

**Verdict:** `emerging` · **Reviewed:** 2026-12-04

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — TSG, low confidence

The case for TSG rests on two papers from the same laboratory. The primary one
reports low WWC3 expression in lung cancer cell lines and specimens,
associated with low differentiation, advanced pTNM stage, positive lymph node
metastasis and poor prognosis; WWC3 overexpression inhibited proliferation and
invasiveness in vitro and in vivo; mechanistically WWC3 interacts with
Dishevelled proteins to block β-catenin nuclear translocation (inhibiting Wnt)
and with LATS1 to promote YAP phosphorylation (activating Hippo), with both
effects abolished by deleting the WW domain
([PMID:28543074](https://pubmed.ncbi.nlm.nih.gov/28543074/)). The follow-up
extends this to EMT in a 127-patient NSCLC cohort, finding WWC3 inversely
correlated with Snail and Slug
([PMID:29780251](https://pubmed.ncbi.nlm.nih.gov/29780251/)). A commentary in
the same year summarises the first paper but adds no data
([PMID:28932534](https://pubmed.ncbi.nlm.nih.gov/28932534/)).

Consistent non-cancer work supports the same mechanism: WWC3 interacts with
LATS1, promotes YAP phosphorylation and suppresses proliferation and migration
of vascular smooth muscle cells after injury, with the effect lost when the WW
domain is deleted ([PMID:29393412](https://pubmed.ncbi.nlm.nih.gov/29393412/)).
That is useful corroboration of the molecular function, not of a cancer
driver role.

Confidence is **low**: one group, one tumour type, no independent replication
of the clinical association, and no genetic evidence of any kind.

### Haematological — not reviewed

No panel in this repository lists WWC3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that WWC3 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists WWC3 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that WWC3 has no paediatric role.

## Events

### deletion — untested (moderate)

Groups: adult_solid

**Supporting**

- None that tests this event. The TSG *direction* is supported by expression
  and functional work ([PMID:28543074](https://pubmed.ncbi.nlm.nih.gov/28543074/),
  [PMID:29780251](https://pubmed.ncbi.nlm.nih.gov/29780251/)), but neither
  paper examines copy number, and neither proposes deletion as the mechanism
  of WWC3 loss.

**Refuting**

- None.

**What was searched, and what came back.** `WWC3[Title]` returns twelve
records in total. `WWC3 AND (deletion OR copy number) AND cancer genome`,
MeSH-mapped and without a title restriction, returns one — a proteogenomic
study of 121 growth-hormone-producing pituitary tumours in which WWC3 appears
as a protein correlated with tumour-volume change after somatostatin-analog
treatment, not as a deleted gene
([PMID:36435867](https://pubmed.ncbi.nlm.nih.gov/36435867/)). No cohort,
anywhere, reports homozygous or heterozygous loss of WWC3 as a recurrent
event. This is the same pattern as USP22 in this review: a gene whose
published evidence is about protein level, carrying a flag that measures
copy number.

**Two cautions specific to this gene.**

*X-linkage.* WWC3 is at Xp22.2 (NCBI GeneID:55841,
chrX:10,015,253–10,144,473, GRCh38). In a male sample there is one X, so a
single deletion event produces complete loss of the gene, whereas an autosomal
tumour suppressor needs two hits to reach the same copy state. Whether this
makes X-linked genes more readily called as homozygously deleted depends
entirely on how the copy-number caller models sex and ploidy; this review
cannot determine that from the panel files, and no publication was found that
tests it. Recorded as a question for the pipeline owners, not as a finding.

*Short literature, one retraction.* Of the twelve WWC3-titled papers, one —
reporting that lncRNA NBAT-1 regulates a WWC3/LATS1/YAP axis in
oxaliplatin-resistant colorectal carcinoma — is flagged by PubMed as a
**Retracted Publication**
([PMID:35494512](https://pubmed.ncbi.nlm.nih.gov/35494512/)). It is listed in
the sources table for traceability and is **not** used as support for
anything here. In a literature this small, one retraction is a material
fraction of it.

## Aliases searched

Aliases from NCBI Gene GeneID:55841 and HGNC:29237, both read 2026-12-04.
NCBI lists only `BM042`; HGNC adds `KIAA1280`. Both were searched.

| Query | Yield |
| --- | --- |
| `WWC3[Title]` | 12 — the entire title-indexed literature for this symbol |
| `BM042[Title] OR KIAA1280[Title]` | 0 — checked, empty |
| `WWC3 AND (deletion OR copy number) AND cancer genome` (no `[Title]`, MeSH-mapped) | 1 — a pituitary proteogenomics study; WWC3 appears as a protein correlate, not a deleted gene |
| `KIBRA[Title] AND (Hippo OR tumor OR cancer)[Title]` | 30 — **the paralogue**, WWC1, not WWC3 |

## The paralogue trap

Searching for "WWC family tumour suppressor" pulls in a large, well-replicated
literature that is mostly **not about WWC3**. Kibra — the fly orthologue of
WWC1 — was identified as an upstream Hippo-pathway component forming an apical
complex with Merlin and Expanded and binding Hpo and Sav directly, and was
proposed there as a tumour suppressor
([PMID:20159598](https://pubmed.ncbi.nlm.nih.gov/20159598/)). The human KIBRA
cancer literature that follows from it runs to at least thirty title-indexed
papers. WWC3's own literature is twelve. Evidence about WWC1/KIBRA is not
evidence about WWC3: they are paralogues with distinct expression and distinct
chromosomes (WWC1 on 5q35, WWC3 on Xp22.2), and this file cites nothing from
the KIBRA literature in support of WWC3.

A second trap in the same searches: `circ_WWC3`, a circular RNA reported to
slow osteosarcoma progression via a miR-421/PDE7B axis
([PMID:33817314](https://pubmed.ncbi.nlm.nih.gov/33817314/)), is a distinct
molecular species from the WWC3 protein and is not evidence that the WWC3
gene is a driver.

## Sources

Publications resolved through PubMed on 2026-12-04. The NCBI records were
fetched through E-utilities and genenames.org on the same date.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | WWC3 regulates the Wnt and Hippo pathways via Dishevelled proteins and large tumour suppressor 1, to suppress lung cancer invasion and metastasis. *J Pathol* | 2017 | [PMID:28543074](https://pubmed.ncbi.nlm.nih.gov/28543074/) · [doi](https://doi.org/10.1002/path.4919) |
| 2 | WWC3 inhibits epithelial-mesenchymal transition of lung cancer by activating Hippo-YAP signaling. *Onco Targets Ther* | 2018 | [PMID:29780251](https://pubmed.ncbi.nlm.nih.gov/29780251/) · [doi](https://doi.org/10.2147/OTT.S162387) |
| 3 | WWC3: the bridge linking Hippo and Wnt pathways in lung cancer. *J Thorac Dis* (Editorial) | 2017 | [PMID:28932534](https://pubmed.ncbi.nlm.nih.gov/28932534/) · [doi](https://doi.org/10.21037/jtd.2017.08.35) |
| 4 | WWC3 inhibits intimal proliferation following vascular injury via the Hippo signaling pathway. *Mol Med Rep* | 2018 | [PMID:29393412](https://pubmed.ncbi.nlm.nih.gov/29393412/) · [doi](https://doi.org/10.3892/mmr.2018.8484) |
| 5 | Kibra functions as a tumor suppressor protein that regulates Hippo signaling in conjunction with Merlin and Expanded. *Dev Cell* — **WWC1/KIBRA, the paralogue; cited to mark the trap, not as WWC3 evidence** | 2010 | [PMID:20159598](https://pubmed.ncbi.nlm.nih.gov/20159598/) · [doi](https://doi.org/10.1016/j.devcel.2009.12.012) |
| 6 | Circ_WWC3 overexpression decelerates the progression of osteosarcoma by regulating miR-421/PDE7B axis. *Open Life Sci* — a circular RNA, not the WWC3 protein | 2021 | [PMID:33817314](https://pubmed.ncbi.nlm.nih.gov/33817314/) · [doi](https://doi.org/10.1515/biol-2021-0021) |
| 7 | Proteogenomic landscape and clinical characterization of GH-producing pituitary adenomas/somatotroph pituitary neuroendocrine tumors. *Commun Biol* | 2022 | [PMID:36435867](https://pubmed.ncbi.nlm.nih.gov/36435867/) · [doi](https://doi.org/10.1038/s42003-022-04272-1) |
| 8 | Antitumor Activity of lncRNA NBAT-1 via Inhibition of miR-4504 to Target to WWC3 in Oxaliplatin-Resistant Colorectal Carcinoma. *J Healthc Eng* — **RETRACTED; listed for traceability, not used as evidence** | 2022 | [PMID:35494512](https://pubmed.ncbi.nlm.nih.gov/35494512/) · [doi](https://doi.org/10.1155/2022/9121554) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | NCBI Gene — WWC3, GeneID:55841 | — | [ncbi.nlm.nih.gov/gene/55841](https://www.ncbi.nlm.nih.gov/gene/55841) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "WWC3",
  "hgnc_id": "HGNC:29237",
  "aliases": [
    "BM042",
    "KIAA1280"
  ],
  "aliases_source": "NCBI Gene GeneID:55841, read 2026-12-04 via E-utilities esummary (otheraliases: BM042); HGNC:29237 via rest.genenames.org, same date (alias_symbol KIAA1280, BM042)",
  "generated": "2026-12-04",
  "verdict": "emerging",
  "summary": "WWC3 is a plausible Hippo-pathway tumour suppressor: it binds LATS1, promotes YAP phosphorylation, and low WWC3 marks poor prognosis in lung cancer. But the evidence is twelve papers, essentially one laboratory, one of them retracted, and no study anywhere reports copy-number loss of WWC3 in a tumour cohort - which is the only event the panels flag.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "non-small-cell lung cancer"
      ],
      "note": "WWC3 interacts with LATS1 and Dishevelled to activate Hippo and inhibit Wnt; low WWC3 associates with advanced stage, nodal metastasis and poor prognosis in lung cancer. One laboratory, one tumour type, no independent replication and no genetic evidence."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists WWC3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that WWC3 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists WWC3 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that WWC3 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "The tumour-suppressor direction is supported by expression and functional work (PMID:28543074, PMID:29780251), but no publication examines WWC3 copy number in any tumour cohort, and neither paper proposes deletion as the mechanism of WWC3 loss. The flagged event is the one the literature does not address."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:28543074",
      "type": "publication",
      "title": "WWC3 regulates the Wnt and Hippo pathways via Dishevelled proteins and large tumour suppressor 1, to suppress lung cancer invasion and metastasis.",
      "journal": "The Journal of pathology",
      "year": 2017,
      "pmid": "28543074",
      "doi": "10.1002/path.4919",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28543074/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29780251",
      "type": "publication",
      "title": "WWC3 inhibits epithelial-mesenchymal transition of lung cancer by activating Hippo-YAP signaling.",
      "journal": "OncoTargets and therapy",
      "year": 2018,
      "pmid": "29780251",
      "doi": "10.2147/OTT.S162387",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29780251/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28932534",
      "type": "publication",
      "title": "WWC3: the bridge linking Hippo and Wnt pathways in lung cancer.",
      "journal": "Journal of thoracic disease",
      "year": 2017,
      "pmid": "28932534",
      "doi": "10.21037/jtd.2017.08.35",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28932534/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29393412",
      "type": "publication",
      "title": "WWC3 inhibits intimal proliferation following vascular injury via the Hippo signaling pathway.",
      "journal": "Molecular medicine reports",
      "year": 2018,
      "pmid": "29393412",
      "doi": "10.3892/mmr.2018.8484",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29393412/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:20159598",
      "type": "publication",
      "title": "Kibra functions as a tumor suppressor protein that regulates Hippo signaling in conjunction with Merlin and Expanded.",
      "journal": "Developmental cell",
      "year": 2010,
      "pmid": "20159598",
      "doi": "10.1016/j.devcel.2009.12.012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20159598/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33817314",
      "type": "publication",
      "title": "Circ_WWC3 overexpression decelerates the progression of osteosarcoma by regulating miR-421/PDE7B axis.",
      "journal": "Open life sciences",
      "year": 2021,
      "pmid": "33817314",
      "doi": "10.1515/biol-2021-0021",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33817314/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36435867",
      "type": "publication",
      "title": "Proteogenomic landscape and clinical characterization of GH-producing pituitary adenomas/somatotroph pituitary neuroendocrine tumors.",
      "journal": "Communications biology",
      "year": 2022,
      "pmid": "36435867",
      "doi": "10.1038/s42003-022-04272-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36435867/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35494512",
      "type": "publication",
      "title": "Antitumor Activity of lncRNA NBAT-1 via Inhibition of miR-4504 to Target to WWC3 in Oxaliplatin-Resistant Colorectal Carcinoma. [RETRACTED PUBLICATION per PubMed article_types; listed for traceability, not used as evidence]",
      "journal": "Journal of healthcare engineering",
      "year": 2022,
      "pmid": "35494512",
      "doi": "10.1155/2022/9121554",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35494512/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    },
    {
      "id": "NCBIGene:55841",
      "type": "database",
      "title": "NCBI Gene — WWC3 (WWC family member 3), GeneID:55841, Xp22.2, chrX:10015253-10144473 (GRCh38)",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/55841",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
