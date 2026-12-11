# SLC7A5 — evidence as a cancer driver

SLC7A5 encodes **LAT1**, the light chain of the large neutral amino acid
transporter that, paired with SLC3A2, imports leucine and other essential amino
acids and thereby feeds mTORC1. Essentially all of its cancer literature is
published under *LAT1*, and that literature is substantial and consistent: LAT1
is over-expressed in many tumour types, predicts poor survival across dozens of
cohorts, is required for tumour growth, and is the target of a clinical-stage
inhibitor. What it is **not** is a gene with a recurrent somatic lesion. The
panels here flag amplification in adults and children and deletion in children.
No publication supports SLC7A5 amplification as a driver event anywhere, and the
paediatric deletion flag points the wrong way: children who lose SLC7A5 get a
neurodevelopmental syndrome, and removing LAT1 function kills medulloblastoma
cells. **The single most important caveat: this is a drug target and a
dependency, and the panel is flagging copy-number events that the field has
never reported.**

**Verdict:** `emerging` · **Reviewed:** 2026-12-04

## Aliases searched

Aliases were read from NCBI Gene GeneID:8140 via E-utilities `esummary`
(`otheraliases`) on 2026-12-04: `4F2LC, CD98, D16S469E, E16, LAT1, MPE16`.

One alias is a trap. **`CD98` is normally used for the SLC3A2 heavy chain, or
for the SLC3A2/SLC7A5 heterodimer as a whole**, not for SLC7A5 alone. CD98 hits
were therefore not counted as SLC7A5 evidence; where a paper means the
heterodimer it cannot be used to make a claim about this gene's own copy number
or expression.

| Query | Result |
| --- | --- |
| `LAT1[Title] AND (cancer OR tumor OR tumour)[Title] AND (prognostic OR expression)[Title]` | 29 hits. **This is where the gene's cancer literature lives;** `SLC7A5[Title]` reaches a fraction of it. |
| `LAT1[Title] AND meta-analysis[Title]` | 2 hits, including the 34-cohort pooled analysis PMID:32410110. |
| `JPH203[Title] OR nanvuranlat[Title]` | 32 hits — the inhibitor literature, which exists only under the drug names. |
| `JPH203[Title] AND (phase OR biliary OR trial)[Title]` | 2 hits, including the first-in-human phase I (PMID:32198649). |
| `(SLC7A5[Title] OR LAT1[Title]) AND (neuroblastoma OR medulloblastoma OR pediatric OR childhood)[Title]` | 2 hits; only PMID:30784173 reports experimental results. |
| `SLC7A5 AND (amplification OR copy number) AND cancer` (bare symbol) | 7 hits, **none reporting SLC7A5 amplification as a driver — checked, empty.** |
| `SLC7A5 AND (autism OR microcephaly) AND brain` (bare) | 11 hits; this is the step that found the human loss-of-function phenotype (PMID:27912058). The bare-symbol search matters here because PubMed maps `slc7a5` through both a supplementary concept and the `large neutral amino acid transporter 1` MeSH term. |
| `4F2LC`, `D16S469E`, `E16`, `MPE16` | Checked, empty: `D16S469E` and `MPE16` are historical locus/clone names with no cancer literature, `E16` and `4F2LC` are too generic or unused to return distinct results. |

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

### Adult solid tumours — ONCO, moderate confidence

The oncogenic function is solid. Oncogenic MYC binds E-box elements within
SLC7A5 directly and activates its transcription; the resulting essential
amino-acid influx stimulates MYC mRNA translation in turn, and SLC7A5 depletion
inhibits MYC expression, metabolic reprogramming and tumour cell growth both in
vitro and in vivo
([PMID:29281830](https://pubmed.ncbi.nlm.nih.gov/29281830/)). Clinically, a
meta-analysis of 34 cohorts and 6,410 patients found high LAT1 associated with
poor overall survival (HR 1.66, 95% CI 1.41–1.96), cancer-specific survival,
disease-free survival and progression-free survival
([PMID:32410110](https://pubmed.ncbi.nlm.nih.gov/32410110/)).

Note what that paragraph does *not* contain: a recurrent genomic alteration.
SLC7A5 is an effector that other drivers switch on.

### Haematological — not reviewed

No panel in this repository lists SLC7A5 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SLC7A5 has no haematological role.

### Paediatric — ONCO, low confidence

LAT1 inhibition with JPH203 disrupts amino-acid homeostasis, mTORC1 activity,
proliferation and survival in group 3 and SHH medulloblastoma lines, with low
toxicity to normal cerebral cells and no resistance after long-term treatment
([PMID:30784173](https://pubmed.ncbi.nlm.nih.gov/30784173/)). That is a
therapeutic-target result from cell lines. There is no paediatric cohort
evidence of a SLC7A5 driver lesion.

## Events

### amplification — untested (low)

Groups: adult_solid, paediatric

**Supporting** — none. **Refuting** — none.

Nobody has reported SLC7A5 amplification as a driver event. A pan-cancer
multi-omics survey that explicitly set out to catalogue genomic alterations in
six glutamine-metabolism regulators including SLC7A5 across 33 cancer types
reports its findings in terms of expression, methylation and prognosis
([PMID:34573287](https://pubmed.ncbi.nlm.nih.gov/34573287/)). The published
mechanism for high SLC7A5 is transcriptional activation by MYC
([PMID:29281830](https://pubmed.ncbi.nlm.nih.gov/29281830/)), which is a
different kind of event from the one this flag detects.

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- High LAT1 expression is associated with worse overall, cancer-specific, disease-free and progression-free survival across 34 cohorts and 6,410 patients, and with tumour size, stage, lymphatic and vascular invasion. ([PMID:32410110](https://pubmed.ncbi.nlm.nih.gov/32410110/))
- SLC7A5 is required for tumour growth: depleting it collapses MYC expression and metabolic reprogramming and blocks growth in vivo. ([PMID:29281830](https://pubmed.ncbi.nlm.nih.gov/29281830/))
- The transporter is pharmacologically tractable in patients: a first-in-human phase I of the selective LAT1 inhibitor JPH203 gave a partial response in biliary tract cancer and a 60% BTC disease-control rate. ([PMID:32198649](https://pubmed.ncbi.nlm.nih.gov/32198649/))

**Refuting**

- None found. Searched specifically for cohorts reporting high LAT1 as a favourable marker and for reappraisals; the pooled analysis above covers 32 articles and found the association consistent. The empty column means checked.

The caveat to carry forward is interpretive rather than contradictory: high
SLC7A5 marks an active MYC/amino-acid axis and a drug target. It is a good
reason to keep the gene on an expression panel and a poor reason to call its
expression an oncogenic *driver event*.

### deletion — refuting (moderate)

Groups: paediatric

**Supporting** — none found.

**Refuting**

- Children carrying deleterious homozygous SLC7A5 mutations have autistic traits and motor delay; deleting Slc7a5 from blood–brain-barrier endothelium in mice gives an abnormal brain amino-acid profile, abnormal mRNA translation and severe neurological abnormalities. The paediatric phenotype of losing this gene is a neurodevelopmental syndrome. ([PMID:27912058](https://pubmed.ncbi.nlm.nih.gov/27912058/))
- Blocking LAT1 function is anti-neoplastic in paediatric medulloblastoma cells. ([PMID:30784173](https://pubmed.ncbi.nlm.nih.gov/30784173/))

Both lines point the same way: loss of SLC7A5 is not a driver event, and in a
paediatric tumour it is the direction a drug is trying to achieve.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Prognostic Value of L-Type Amino Acid Transporter 1 (LAT1) in Various Cancers: A Meta-Analysis. *Mol Diagn Ther* | 2020 | [PMID:32410110](https://pubmed.ncbi.nlm.nih.gov/32410110/) · [doi](https://doi.org/10.1007/s40291-020-00470-x) |
| 2 | Oncogenic MYC Activates a Feedforward Regulatory Loop Promoting Essential Amino Acid Metabolism and Tumorigenesis. *Cell Rep* | 2017 | [PMID:29281830](https://pubmed.ncbi.nlm.nih.gov/29281830/) · [doi](https://doi.org/10.1016/j.celrep.2017.12.002) |
| 3 | First-in-human phase I study of JPH203, an L-type amino acid transporter 1 inhibitor, in patients with advanced solid tumors. *Invest New Drugs* | 2020 | [PMID:32198649](https://pubmed.ncbi.nlm.nih.gov/32198649/) · [doi](https://doi.org/10.1007/s10637-020-00924-3) |
| 4 | Inhibition of the amino-acid transporter LAT1 demonstrates anti-neoplastic activity in medulloblastoma. *J Cell Mol Med* | 2019 | [PMID:30784173](https://pubmed.ncbi.nlm.nih.gov/30784173/) · [doi](https://doi.org/10.1111/jcmm.14176) |
| 5 | Impaired Amino Acid Transport at the Blood Brain Barrier Is a Cause of Autism Spectrum Disorder. *Cell* | 2016 | [PMID:27912058](https://pubmed.ncbi.nlm.nih.gov/27912058/) · [doi](https://doi.org/10.1016/j.cell.2016.11.013) |
| 6 | Glutamine Metabolism Regulators Associated with Cancer Development and the Tumor Microenvironment: A Pan-Cancer Multi-Omics Analysis. *Genes (Basel)* | 2021 | [PMID:34573287](https://pubmed.ncbi.nlm.nih.gov/34573287/) · [doi](https://doi.org/10.3390/genes12091305) |
| 7 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 8 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 9 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SLC7A5",
  "hgnc_id": "",
  "aliases": [
    "LAT1",
    "4F2LC",
    "CD98",
    "D16S469E",
    "E16",
    "MPE16"
  ],
  "aliases_source": "NCBI Gene GeneID:8140, E-utilities esummary otheraliases, read 2026-12-04 (caution: CD98 is normally used for the SLC3A2 heavy chain or the SLC3A2/SLC7A5 heterodimer, so CD98 hits were not treated as SLC7A5 evidence)",
  "generated": "2026-12-04",
  "verdict": "emerging",
  "summary": "SLC7A5 (LAT1) is a validated cancer dependency, a strong pan-cancer prognostic marker and a drug target already in clinical trials, but it has no established genomic driver event: its over-expression is MYC-driven transcription rather than copy gain, and no publication reports SLC7A5 amplification as a driver in any tumour type.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "pan-cancer (34 cohorts, 6,410 patients)",
        "biliary tract cancer",
        "lung",
        "breast"
      ],
      "note": "Oncogenic function is well replicated — SLC7A5 sits in a MYC feedforward loop and its depletion blocks tumour growth in vitro and in vivo (PMID:29281830), and high LAT1 predicts worse survival across 34 cohorts (PMID:32410110) — but it acts as a downstream effector of other drivers rather than carrying a driver lesion of its own."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SLC7A5 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SLC7A5 has no haematological role."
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
        "medulloblastoma"
      ],
      "note": "The only paediatric evidence is pharmacological: LAT1 inhibition disrupts amino-acid homeostasis, mTORC1 activity and survival in group 3 and SHH medulloblastoma lines with low toxicity to normal cerebral cells (PMID:30784173). That makes LAT1 a paediatric drug target, not a paediatric driver gene."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports SLC7A5 amplification as a driver event in any tumour type, adult or paediatric. Searched under the symbol and the LAT1 alias, including the pan-cancer multi-omics survey that catalogued six glutamine-metabolism regulators across 33 cancer types and reports SLC7A5 in terms of expression and methylation rather than amplification (PMID:34573287): checked, empty. The published mechanism for high SLC7A5 is transcriptional — MYC binds E-box elements in the gene directly (PMID:29281830) — so a copy-number flag looks for the wrong kind of event."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:32410110",
        "PMID:29281830",
        "PMID:32198649"
      ],
      "refuting": [],
      "note": "High LAT1 is associated with poor overall survival (HR 1.66, 95% CI 1.41-1.96), cancer-specific, disease-free and progression-free survival across 34 cohorts and 6,410 patients (PMID:32410110); SLC7A5 depletion inhibits MYC expression, metabolic reprogramming and tumour growth in vivo (PMID:29281830); and the transporter is druggable, with a first-in-human phase I of JPH203 showing a partial response and 60% disease control in biliary tract cancer (PMID:32198649). Searched for a cohort reporting high LAT1 as favourable and found none, so the refuting column is empty after looking. The caveat to record is that this is an effector/dependency signal, not evidence of an initiating lesion."
    },
    {
      "event": "deletion",
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:27912058",
        "PMID:30784173"
      ],
      "note": "Wrong sign, and the human evidence is paediatric. Children with deleterious homozygous SLC7A5 mutations have autistic traits and motor delay, and endothelial Slc7a5 deletion in mice gives an abnormal brain amino-acid profile and severe neurological abnormalities (PMID:27912058) — the phenotype of losing this gene in a child is a neurodevelopmental syndrome, not a tumour. Independently, removing LAT1 function pharmacologically kills paediatric medulloblastoma cells (PMID:30784173), so reporting SLC7A5 deletion as a driver event in an ONCO-classed gene would flag the anti-tumour direction."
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
      "id": "PMID:32410110",
      "type": "publication",
      "title": "Prognostic Value of L-Type Amino Acid Transporter 1 (LAT1) in Various Cancers: A Meta-Analysis.",
      "journal": "Molecular diagnosis & therapy",
      "year": 2020,
      "pmid": "32410110",
      "doi": "10.1007/s40291-020-00470-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32410110/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29281830",
      "type": "publication",
      "title": "Oncogenic MYC Activates a Feedforward Regulatory Loop Promoting Essential Amino Acid Metabolism and Tumorigenesis.",
      "journal": "Cell reports",
      "year": 2017,
      "pmid": "29281830",
      "doi": "10.1016/j.celrep.2017.12.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29281830/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32198649",
      "type": "publication",
      "title": "First-in-human phase I study of JPH203, an L-type amino acid transporter 1 inhibitor, in patients with advanced solid tumors.",
      "journal": "Investigational new drugs",
      "year": 2020,
      "pmid": "32198649",
      "doi": "10.1007/s10637-020-00924-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32198649/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30784173",
      "type": "publication",
      "title": "Inhibition of the amino-acid transporter LAT1 demonstrates anti-neoplastic activity in medulloblastoma.",
      "journal": "Journal of cellular and molecular medicine",
      "year": 2019,
      "pmid": "30784173",
      "doi": "10.1111/jcmm.14176",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30784173/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27912058",
      "type": "publication",
      "title": "Impaired Amino Acid Transport at the Blood Brain Barrier Is a Cause of Autism Spectrum Disorder.",
      "journal": "Cell",
      "year": 2016,
      "pmid": "27912058",
      "doi": "10.1016/j.cell.2016.11.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27912058/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34573287",
      "type": "publication",
      "title": "Glutamine Metabolism Regulators Associated with Cancer Development and the Tumor Microenvironment: A Pan-Cancer Multi-Omics Analysis.",
      "journal": "Genes",
      "year": 2021,
      "pmid": "34573287",
      "doi": "10.3390/genes12091305",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34573287/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    }
  ]
}
```
