# GSK3B — evidence as a cancer driver

GSK3B encodes glycogen synthase kinase 3 beta, a constitutively active serine/threonine kinase and the catalytic core of the beta-catenin destruction complex. It is listed as an oncogene (`ONCO`) in adult solid tumours with hotspot, missense and amplification reported, and as `ONCO` in paediatric cancers with no reportable event at all. The literature does not support that reading. There is no published recurrent somatic hotspot, no published amplification series, and the one piece of direct in vivo evidence runs the other way: a *kinase-inactive* GSK3beta transgene — a loss-of-function allele — is what causes mammary tumours. The oncogenic case for GSK3B is a therapeutic-dependency case built in cell lines and xenografts, not a genomic driver case, and the two should not be confused on a reporting panel. Adult solid curation appears to have reached the same conclusion already: GSK3B was carried in the 2024-08-26 revision and in none of the later ones.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-02

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — no class the evidence supports (low confidence); the panels say ONCO

GSK3B's best-characterised cancer-relevant job is tumour-suppressive: it phosphorylates the N-terminus of beta-catenin and targets it for degradation, so losing its activity activates Wnt signalling. That is not a theoretical point. A kinase-inactive GSK3beta transgene expressed in mouse mammary epithelium under an MMTV promoter stabilised beta-catenin, drove it into the nucleus, up-regulated cyclin D1 and produced mammary tumours; the authors' own conclusion is that antagonism of GSK3beta activity is oncogenic and that mutation or pharmacological down-regulation of GSK3beta could promote mammary tumours [PMID:15994955](https://pubmed.ncbi.nlm.nih.gov/15994955/). On that evidence, a somatic GSK3B missense variant of consequence would be a *loss*-of-function allele, which is tumour-suppressor behaviour, not oncogene behaviour.

Set against that is a body of work showing GSK3 is required for the survival of established cancer cells: pharmacological inhibition or RNAi depletion of GSK3beta reduces proliferation and survival of pancreatic cancer cells through NF-kappaB-mediated transcription [PMID:15781615](https://pubmed.ncbi.nlm.nih.gov/15781615/). This is a drug-target argument, not a driver argument — it says nothing about a recurrent somatic event being worth reporting.

No class is assigned here because the evidence does not settle one, and the file says so rather than splitting the difference.

### Haematological — not reviewed

No panel in this repository lists GSK3B in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that GSK3B has no haematological role.

### Paediatric — no class the evidence supports (low confidence); the panel says ONCO

Title-level searches of PubMed for GSK3B with neuroblastoma, medulloblastoma, paediatric or pediatric returned nothing. The paediatric `ONCO` call has no paediatric evidence behind it that this review could find, and no reportable event is flagged for the gene, so in practice the class carries no consequence.

## Events

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

PubMed title searches for GSK3B with *mutation* return a single paper in the whole database, and it is a negative screen (below). No publication describing a recurrent somatic GSK3B hotspot position in any tumour type was found. `untested` rather than `refuting`: nobody has reported one, and nobody has published a well-powered study looking for one either.

### missense — mixed (low)

Groups: adult_solid

**Supporting**

- A kinase-dead GSK3beta allele is sufficient to cause mammary tumours in vivo, so a missense variant that inactivates the kinase is functionally consequential. *Cancer Research* 2005 — [PMID:15994955](https://pubmed.ncbi.nlm.nih.gov/15994955/)

**Refuting**

- Direct sequencing of the functional domains of GSK3B in 14 pituitary adenomas selected for abnormal nuclear CTNNB1 accumulation — the setting where a GSK3B mutation would be most expected — found no significant genetic alteration. *Journal of Neuro-Oncology* 2005 — [PMID:15981102](https://pubmed.ncbi.nlm.nih.gov/15981102/)

Both sides are cited because they answer different questions. A GSK3B missense variant that kills kinase activity is biologically meaningful; GSK3B missense variants are nevertheless not something tumours are observed to acquire. The screen that looked is small (n=14) and old, which is why confidence is low rather than moderate. Critically, the one functional result points at loss of function, so even a reportable missense would not be evidence of an oncogene.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

No published series of focal GSK3B amplification in any tumour type was found. The closest result is an expression finding, not a copy-number one: in 10 paired primary and metastatic triple-negative breast cancers, GSK3B was among eight genes described as over-expressed in recurrent disease [PMID:30665374](https://pubmed.ncbi.nlm.nih.gov/30665374/). Ten pairs is not a basis for an amplification flag, and over-expression is a different event from focal amplification. The panels do not set `expression` for GSK3B, so this finding supports nothing that is actually flagged.

## Evidence against

Searched deliberately. PubMed title searches were run for GSK3B with *mutation*, *amplification*, *cancer* and *pan-cancer*, and for glycogen synthase kinase-3 with *tumor suppressor*; the gene was also checked against the standard significance-artefact argument, that long, late-replicating and highly expressed genes reach significance spuriously [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). GSK3B does not fail that test so much as never take it — there is no single-cohort recurrence claim to test, because no cohort nominates it.

The genuine negative findings are two: the only published GSK3B mutation screen found no mutations in the tumours most likely to carry them (PMID:15981102), and the only in vivo genetic model points to loss of function, not gain (PMID:15994955). Neither amounts to positive evidence that GSK3B is a passenger, which is why the verdict is `insufficient` and not `refuted`.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Kinase-inactive glycogen synthase kinase 3beta promotes Wnt signaling and mammary tumorigenesis *Cancer Research* | 2005 | [PMID:15994955](https://pubmed.ncbi.nlm.nih.gov/15994955/) · [doi](https://doi.org/10.1158/0008-5472.CAN-05-1021) |
| 2 | Infrequent mutation of APC, AXIN1, and GSK3B in human pituitary adenomas with abnormal accumulation of CTNNB1 *Journal of Neuro-Oncology* | 2005 | [PMID:15981102](https://pubmed.ncbi.nlm.nih.gov/15981102/) · [doi](https://doi.org/10.1007/s11060-004-4597-3) |
| 3 | Glycogen synthase kinase-3beta participates in nuclear factor kappaB-mediated gene transcription and cell survival in pancreatic cancer cells *Cancer Research* | 2005 | [PMID:15781615](https://pubmed.ncbi.nlm.nih.gov/15781615/) · [doi](https://doi.org/10.1158/0008-5472.CAN-04-3642) |
| 4 | Glycogen synthase kinase 3 in MLL leukaemia maintenance and targeted therapy *Nature* | 2008 | [PMID:18806775](https://pubmed.ncbi.nlm.nih.gov/18806775/) · [doi](https://doi.org/10.1038/nature07284) |
| 5 | CCNE1 amplification is associated with poor prognosis in patients with triple negative breast cancer *BMC Cancer* | 2019 | [PMID:30665374](https://pubmed.ncbi.nlm.nih.gov/30665374/) · [doi](https://doi.org/10.1186/s12885-019-5290-4) |
| 6 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "GSK3B",
  "hgnc_id": "HGNC:4617",
  "aliases": [
    "GSK-3beta",
    "GSK3 beta"
  ],
  "generated": "2026-12-02",
  "verdict": "established",
  "summary": "No published evidence supports GSK3B as a somatically mutated or amplified driver in adult solid tumours: there is no recurrent hotspot, no amplification series, and the only in vivo genetic model shows that a kinase-INACTIVE GSK3beta allele causes tumours. The ONCO call points the wrong way, and adult solid curation has already dropped the gene.",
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
      "note": "Recorded as the panels' class, not as a class the evidence supports: the only in vivo genetic evidence found is that a kinase-inactive (loss-of-function) GSK3beta allele drives mammary tumours, which is tumour-suppressor behaviour, and no somatic driver event has been published."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists GSK3B in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that GSK3B has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Recorded as the paediatric class; title-level searches found no paediatric cancer literature on GSK3B at all, and no reportable event sits behind the class."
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
      "note": "No publication describing a recurrent somatic GSK3B hotspot in any tumour type was found; equally, no adequately powered study has looked."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:15994955"
      ],
      "refuting": [
        "PMID:15981102"
      ],
      "note": "A kinase-dead GSK3beta allele causes mammary tumours in vivo, so an inactivating missense would be consequential - but the one published mutation screen, in the tumours most likely to carry such a variant, found none. Either way the mechanism is loss of function, not activation."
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
      "note": "No published series of focal GSK3B amplification was found; the nearest result is over-expression in 10 paired triple-negative breast cancers, which is a different event and far too small to support a flag."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:15994955",
      "type": "publication",
      "title": "Kinase-inactive glycogen synthase kinase 3beta promotes Wnt signaling and mammary tumorigenesis.",
      "journal": "Cancer research",
      "year": 2005,
      "pmid": "15994955",
      "doi": "10.1158/0008-5472.CAN-05-1021",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15994955/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15981102",
      "type": "publication",
      "title": "Infrequent mutation of APC, AXIN1, and GSK3B in human pituitary adenomas with abnormal accumulation of CTNNB1.",
      "journal": "Journal of neuro-oncology",
      "year": 2005,
      "pmid": "15981102",
      "doi": "10.1007/s11060-004-4597-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15981102/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15781615",
      "type": "publication",
      "title": "Glycogen synthase kinase-3beta participates in nuclear factor kappaB-mediated gene transcription and cell survival in pancreatic cancer cells.",
      "journal": "Cancer research",
      "year": 2005,
      "pmid": "15781615",
      "doi": "10.1158/0008-5472.CAN-04-3642",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15781615/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18806775",
      "type": "publication",
      "title": "Glycogen synthase kinase 3 in MLL leukaemia maintenance and targeted therapy.",
      "journal": "Nature",
      "year": 2008,
      "pmid": "18806775",
      "doi": "10.1038/nature07284",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18806775/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30665374",
      "type": "publication",
      "title": "CCNE1 amplification is associated with poor prognosis in patients with triple negative breast cancer.",
      "journal": "BMC cancer",
      "year": 2019,
      "pmid": "30665374",
      "doi": "10.1186/s12885-019-5290-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30665374/",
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
