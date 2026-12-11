# SPATA31A7 — evidence as a cancer driver

SPATA31A7 is a 4-exon, ~6 kb gene at 9q12, in the pericentromeric
heterochromatin of chromosome 9. It belongs to the SPATA31 (formerly FAM75)
family — a primate-specific, segmentally duplicated "core duplicon" family
under strong positive selection in hominoids, present at **5 to 11 copies per
diploid genome in healthy humans, average 7.5**
([PMID:28264649](https://pubmed.ncbi.nlm.nih.gov/28264649/)). Two adult-solid revisions call it a **TSG** and report homozygous
deletion. **There is no cancer literature for this gene or for its family: the
search `SPATA31 AND cancer` returns zero papers.** The gene's characterised
biology is spermatogenesis — it was first described as the acrosome-specific
gene AEP1 ([PMID:16924657](https://pubmed.ncbi.nlm.nih.gov/16924657/)) — plus
a UV-damage response acquired in the primate lineage
([PMID:28264649](https://pubmed.ncbi.nlm.nih.gov/28264649/)). The single most
important caveat is not an absence but a hazard: this locus is **copy-number
variable in the germline of healthy people**
([PMID:29676996](https://pubmed.ncbi.nlm.nih.gov/29676996/)), so a
depth-based homozygous-deletion call on one family member needs germline-CNV
and mappability checks before it can be read as a somatic event at all.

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

### Adult solid tumours — TSG claimed, no evidential support, low confidence

No publication supports a tumour-suppressor role, and none contradicts one —
the question has not been asked. What is published about the gene:

| Paper | What it says |
| --- | --- |
| [PMID:16924657](https://pubmed.ncbi.nlm.nih.gov/16924657/) | Identified as AEP1, an acrosome-specific gene expressed only in testis, from round spermatids onwards; conserved across rat, pig, monkey and human; implicated in acrosome-cap formation. Reduced expression in hypospermatogenesis. No cancer content. |
| [PMID:28264649](https://pubmed.ncbi.nlm.nih.gov/28264649/) | The SPATA31 family duplicated into A and C types in primates, broadened expression beyond testis, and acquired protein domains suggesting UV response and DNA repair. SPATA31A copy number 5–11 per diploid human genome. CRISPR knockout and naturally low-copy fibroblasts show enhanced UV sensitivity. |
| [PMID:29676996](https://pubmed.ncbi.nlm.nih.gov/29676996/) | Over-expression of SPATA31A1 in fibroblasts causes premature senescence; copy number differs considerably between human populations; long-lived individuals (>96 years) carry significantly fewer SPATA31 copies. Proposed as antagonistic pleiotropy. |
| PMID:25930072 | Targeted disruption of murine Spata31 causes male infertility. (Mouse single-copy homologue.) |

The UV-damage/DNA-repair function is the only thread with any theoretical
bearing on cancer, and even that cuts ambiguously: fewer functional copies
means greater UV sensitivity
([PMID:28264649](https://pubmed.ncbi.nlm.nih.gov/28264649/)), while
over-expression causes senescence
([PMID:29676996](https://pubmed.ncbi.nlm.nih.gov/29676996/)). Neither study
looked at tumours. Nobody has tested this gene as a cancer driver.

`classes` records `tsg` — the class the panel asserts — at `confidence: low`,
because there is no literature on which to substitute a different class.

### Haematological — not reviewed

No panel in this repository lists SPATA31A7 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SPATA31A7 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists SPATA31A7 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that SPATA31A7 has no paediatric role.

## Does the panel inclusion look statistical rather than curated?

Yes, and the Lawrence et al. profile fits this gene unusually well
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). That paper showed
that driver-detection runs produce long lists of implausible genes — olfactory
receptors, titin — when mutational heterogeneity is not corrected for, and
that the artefacts correlate with features of the locus rather than with
biology. SPATA31A7 adds a second, copy-number-specific failure mode on top of
that:

1. **No curatable literature exists.** `SPATA31 AND cancer` returns zero
   papers. The gene cannot have been added by reading the evidence, because
   there is none to read.
2. **The locus is a segmental duplication at a pericentromeric position
   (9q12).** The family has many near-identical copies
   ([PMID:28264649](https://pubmed.ncbi.nlm.nih.gov/28264649/)), which is the
   classic setting for short-read mis-mapping and for depth-based copy-number
   callers to produce spurious losses and gains at individual family members.
3. **Copy number varies between healthy individuals**, 5–11 per diploid
   genome ([PMID:28264649](https://pubmed.ncbi.nlm.nih.gov/28264649/)), and
   that variation is large enough to track with lifespan
   ([PMID:29676996](https://pubmed.ncbi.nlm.nih.gov/29676996/)). A "deletion"
   seen at SPATA31A7 may be a germline copy-number state of that individual
   rather than anything the tumour did.
4. **The symbol itself is unstable.** NCBI Gene GeneID:26165 lists
   `SPATA31A4` among the aliases of SPATA31A7, i.e. two family-member symbols
   that have been used for the same entry. A panel row keyed on one symbol may
   not refer to the same sequence as a cohort analysis keyed on another.

This is a structural argument from the gene's genomic context, not a published
demonstration that SPATA31A7 is a passenger. That is why the verdict is
`insufficient` rather than `refuted`: nobody has done the work that would
justify either call, and saying so is the honest result.

## Aliases searched

Aliases from NCBI Gene GeneID:26165 (read 2026-12-04, E-utilities esummary
`otheraliases`). Counts are PubMed hits run 2026-12-04.

| Alias | Searched | Yield |
| --- | --- | --- |
| SPATA31A7 (HGNC symbol) | bare `SPATA31A7` (all fields) | 4 papers. Two are about this gene under the name AEP1; **two are a different AEP1 entirely** — asparaginyl endopeptidase / the *Oldenlandia affinis* OaAEP1 peptide ligase (PMID:35797663, PMID:28671665). Discarded. |
| AEP1 | `AEP1[Title]` | 7 papers; the productive alias. PMID:16924657 (acrosome-specific gene AEP1) and PMID:20850414 (testis-specific VAD1.3/AEP1) are this gene. The rest are the asparaginyl endopeptidase collision. **Heavily contaminated — check gene identity on every hit.** |
| C9orf36 | `C9orf36` | Checked, empty (0). |
| C9orf36A | `C9orf36A` | Checked, empty (0). |
| FAM75A4 | `FAM75A4` | Checked, empty (0). |
| FAM75A7 | `FAM75A7` | Checked, empty (0). |
| FAM75 (family stem) | `FAM75` | Checked, empty (0). The family literature publishes under SPATA31, the newer name. |
| SPATA31A4 | `SPATA31A4` | Checked, empty (0). Note this is listed by NCBI as an alias of SPATA31A7 while also being a family-member symbol in its own right. |
| SPATA31 (family) | `SPATA31`; `SPATA31 AND cancer` | 4 papers for the family; **0 with any cancer term**. This is the decisive result: the whole gene family has no oncology literature. |

Curated databases could not be read in this session (IntOGen's API path
returned 404; COSMIC, OncoKB and CIViC are behind interactive pages), so none
is cited.

## Events

### deletion — refuting (moderate)

Groups: adult_solid

**Supporting**

- None. No publication reports somatic deletion of SPATA31A7, or of any
  SPATA31 family member, in any tumour type.

**Refuting**

- SPATA31A copy number ranges from 5 to 11 per diploid genome across healthy
  human individuals, with an average of 7.5, and the family sits in a
  segmentally duplicated primate-specific locus
  ([PMID:28264649](https://pubmed.ncbi.nlm.nih.gov/28264649/)). A depth-based
  homozygous-deletion call at one family member in such a region is not
  reliably a somatic event.
- Copy number at this family varies enough between individuals to associate
  with human lifespan ([PMID:29676996](https://pubmed.ncbi.nlm.nih.gov/29676996/)),
  confirming that germline copy-number variation here is both real and common.
- Lawrence et al. ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/))
  is the general reference for why a gene that reaches a driver list with no
  supporting biology should be re-checked rather than reported.

Direction is `refuting` because the published copy-number biology of this
locus argues specifically against interpreting a deletion call here as a
tumour event. Confidence is `moderate`, not high: these papers were not
written about cancer panels, and a properly germline-subtracted, mappability-
aware caller might still produce a genuine somatic finding. The claim being
refuted is that a deletion call at SPATA31A7 can be taken at face value, not
that such deletions can never occur.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed; DOIs as
returned by the API. PMID:25930072 (mouse Spata31 knockout) and PMID:20850414
(VAD1.3/AEP1 interactome) are named in the prose for completeness but are not
listed here, because nothing in this file rests on them. No curated database
is cited.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Acrosome-specific gene AEP1: identification, characterization and roles in spermatogenesis. *J Cell Physiol* | 2006 | [PMID:16924657](https://pubmed.ncbi.nlm.nih.gov/16924657/) · [doi](https://doi.org/10.1002/jcp.20746) |
| 2 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 3 | Segmental duplications and evolutionary acquisition of UV damage response in the SPATA31 gene family of primates and humans. *BMC Genomics* | 2017 | [PMID:28264649](https://pubmed.ncbi.nlm.nih.gov/28264649/) · [doi](https://doi.org/10.1186/s12864-017-3595-8) |
| 4 | Involvement of SPATA31 copy number variable genes in human lifespan. *Aging (Albany NY)* | 2018 | [PMID:29676996](https://pubmed.ncbi.nlm.nih.gov/29676996/) · [doi](https://doi.org/10.18632/aging.101421) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SPATA31A7",
  "hgnc_id": "HGNC:21641",
  "aliases": [
    "AEP1",
    "C9orf36",
    "C9orf36A",
    "FAM75A4",
    "FAM75A7",
    "SPATA31A4"
  ],
  "aliases_source": "NCBI Gene GeneID:26165, read 2026-12-04 (E-utilities esummary otheraliases)",
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "SPATA31A7 has no cancer literature - the search SPATA31 AND cancer returns zero papers - and the adult solid deletion event sits on a primate-specific segmental duplication at 9q12 that carries 5 to 11 copies per diploid genome in healthy people, so a depth-based homozygous deletion call there is more likely a mapping or germline copy-number artefact than a somatic driver event.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "The tsg class is recorded as the panel asserts it; no publication supports or contradicts it, and the gene's known roles are acrosome formation and a primate-acquired UV damage response, neither tested in tumours."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SPATA31A7 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SPATA31A7 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SPATA31A7 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that SPATA31A7 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:28264649",
        "PMID:29676996",
        "PMID:23770567"
      ],
      "note": "No somatic SPATA31 deletion has ever been reported in a tumour, and the locus carries 5-11 germline copies per diploid genome in a pericentromeric segmental duplication, so a depth-based homozygous deletion call needs mappability and germline copy-number checks before it can be read as somatic."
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
      "id": "PMID:16924657",
      "type": "publication",
      "title": "Acrosome-specific gene AEP1: identification, characterization and roles in spermatogenesis.",
      "journal": "Journal of cellular physiology",
      "year": 2006,
      "pmid": "16924657",
      "doi": "10.1002/jcp.20746",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16924657/",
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
      "id": "PMID:28264649",
      "type": "publication",
      "title": "Segmental duplications and evolutionary acquisition of UV damage response in the SPATA31 gene family of primates and humans.",
      "journal": "BMC genomics",
      "year": 2017,
      "pmid": "28264649",
      "doi": "10.1186/s12864-017-3595-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28264649/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29676996",
      "type": "publication",
      "title": "Involvement of SPATA31 copy number variable genes in human lifespan.",
      "journal": "Aging",
      "year": 2018,
      "pmid": "29676996",
      "doi": "10.18632/aging.101421",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29676996/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
