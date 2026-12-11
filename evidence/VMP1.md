# VMP1 — evidence as a cancer driver

VMP1 (formerly TMEM49) encodes a transmembrane protein that nucleates the
omegasome and is a core regulator of inducible autophagy. It is listed in adult solid tumours as a
**TSG**. No cohort reports recurrent VMP1 mutation, amplification, deletion or
rearrangement in any tumour type, so that call has no mutational basis. The
functional literature exists and is substantial, but it points in **both**
directions depending on tissue: VMP1 promotes KRAS(G12D)-mediated pancreatic
cancer initiation, and separately inhibits metastasis and proliferation in
hepatocellular carcinoma, with downregulation conferring aggressive properties
in colorectal cancer. There is also one genuinely clinical finding, and it is
haematological: high VMP1 in AML raises the threshold for venetoclax-induced
apoptosis, making it a candidate resistance determinant.

**Why this file is not `established`, and where the weakness really is.** The
only class the evidence supports anywhere in this file is `treatment`, and a
gene whose case is therapeutic is normally established on that case rather than
downgraded for driver evidence it was never going to have. That rule bites at
moderate confidence or better, and VMP1 does not reach it. The venetoclax
result is **one preclinical study** — primary cells and cell lines, no clinical
validation cohort, and PubMed returns exactly one record for VMP1 together with
venetoclax, re-checked on 2026-12-08. So the verdict stays below `established`,
and it is important to be clear about what that reflects: **the weakness is in
the drug evidence itself, not in a missing driver literature**. Nobody failed
to fill in the driver column; the therapeutic claim is simply thin on its own
terms. `mixed-signals` rather than `insufficient`, because the driver
literature is not empty — it exists, it is substantial, and it disagrees with
itself.

The caveat that governs how any VMP1 call should be read is positional. **MIR21
lies inside the VMP1 locus**: NCBI Gene places VMP1 at chr17:59,707,653–59,842,254
and MIR21 at chr17:59,841,265–59,841,336 (GeneID:81671 and GeneID:406991, read
2026-12-08). miR-21 is one of the most studied oncogenic microRNAs, and the
literature routinely refers to a combined "VMP1/MIR21 locus". Copy-number and
expression signal attributed to VMP1 at 17q23.1 cannot be separated from miR-21
without deliberate care.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from NCBI Gene (GeneID:81671, VMP1 at 17q23.1; `otheraliases`:
EPG3, TANGO5, TMEM49) and HGNC:29559, both on 2026-12-08. `TMEM49` is the
**previous** approved symbol, not merely an alias, which makes searching it
mandatory rather than optional. All three belong to this gene.

| Query | Yield |
| --- | --- |
| `(VMP1 OR TMEM49 OR EPG3)[Title] AND (cancer OR tumor OR carcinoma OR tumour)[Title]` | 20 records across pancreatic, colorectal, hepatocellular, ovarian, breast and head-and-neck cancer, nearly all about autophagy and chemotherapy response. |
| `TMEM49[Title]` (previous symbol) | Contributed the ovarian apoptosis/metastasis paper that `VMP1[Title]` alone does not return — the previous symbol is load-bearing. |
| `(VMP1 OR TMEM49 OR ...)[Title] AND (leukemia OR leukaemia OR lymphoma OR myeloma OR pediatric OR childhood)[Title]` | 2 records: the AML venetoclax study, and a childhood-onset Crohn's methylation study that names the locus "VMP1/MIR21" — a non-oncological record that nonetheless confirms how the field treats this locus. |
| `VMP1 AND venetoclax` (unrestricted, re-run 2026-12-08) | **1 record** — still only PMID:31142733. The resistance claim has not been replicated or extended in the seven years since. |
| `VMP1[Title] AND (venetoclax OR leukemia OR leukaemia OR autophagy)[Title]` | 62 records, overwhelmingly autophagy mechanism; nothing adds a second clinical or resistance cohort. |
| `miR-21[Title] AND (VMP1 OR TMEM49)[Title] AND (promoter OR transcription OR host OR primary)[Title]` | Checked, empty — the co-location was therefore confirmed from NCBI Gene coordinates rather than from a title search. |
| `TANGO5[Title]`, `EPG3[Title]` | Checked, empty of cancer content. |
| `VMP1[Title] AND (passenger OR artefact OR false positive OR reappraisal OR revisited OR no evidence)[Title]` | Checked, empty. |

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

### Adult solid tumours — no driver class supported; the panel says TSG

The evidence divides cleanly and contradicts itself, which is what
`mixed-signals` means here.

**Tumour-promoting.** The pancreatitis-associated protein VMP1, a key regulator
of inducible autophagy, promotes KRAS(G12D)-mediated pancreatic cancer
initiation ([PMID:27415425](https://pubmed.ncbi.nlm.nih.gov/27415425/)).

**Tumour-restraining.** VMP1 inhibits metastasis and proliferation of
hepatocellular carcinoma
([PMID:22971212](https://pubmed.ncbi.nlm.nih.gov/22971212/)), and downregulation
of VMP1 confers aggressive properties to colorectal cancer
([PMID:26328607](https://pubmed.ncbi.nlm.nih.gov/26328607/)).

Both readings are mechanistically coherent, because autophagy itself is
tumour-restraining before transformation and tumour-supporting afterwards. That
is a statement about a cellular process, not about a driver gene, and it does not
license either `onco` or `tsg` as a class. The class is `none`: reviewed, and the
evidence supports no driver role. The panel's TSG call picks one side of a split
literature and is not supported as a general adult solid claim.

The miR-21 confound bears directly on panel use. Because MIR21 sits inside the
VMP1 locus, a focal copy-number event or an expression change called at VMP1 may
be reporting miR-21, and the two have opposite expected directions — miR-21 is
oncogenic when high, whereas the panel's VMP1 claim is that loss matters. An
autoregulatory feedback loop between miR-21 and VMP1 has been described in
colorectal cancer cells, so the two are not even independent at the
transcriptional level ([PMID:33318473](https://pubmed.ncbi.nlm.nih.gov/33318473/)).

### Haematological — treatment (resistance), low confidence

High VMP1 expression was observed in a subset of AML patients; VMP1
overexpression in leukaemic cells increased autophagic flux and improved
mitochondrial quality, which coincided with an **increased threshold for
venetoclax-induced loss of mitochondrial outer membrane permeabilisation and
apoptosis** ([PMID:31142733](https://pubmed.ncbi.nlm.nih.gov/31142733/)). That is
a resistance-determinant claim about a drug in routine AML use, so the class is
`treatment` of the resistance kind rather than a driver class.

Confidence is low, and this is the judgement the re-review was asked to re-test.
It was re-tested and it holds: an unrestricted PubMed search for VMP1 together
with venetoclax, re-run on 2026-12-08, still returns exactly **one** record —
this study. There is no clinical validation cohort, no independent replication,
and venetoclax resistance in AML has many better-established mechanisms. The
therapeutic case does not reach moderate confidence, so the treatment-only rule
that would otherwise make this gene `established` does not apply. No panel in
this repository lists VMP1 in this group.

### Paediatric — reviewed, no evidence found

The combined query covering paediatric and childhood terms returned one record,
a childhood-onset **Crohn's disease** methylation study, which is not
oncological. No paediatric cancer cohort or model reports VMP1 alteration. No
panel here lists VMP1 in this group. Checked, empty.

## Events

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal gain at 17q23.1 has been attributed to VMP1.

**Refuting**

- The locus is not interpretable as a VMP1 event without extra work: MIR21 lies within the VMP1 genomic span (NCBI Gene GeneID:81671 and GeneID:406991, read 2026-12-08), and miR-21 is a major oncogenic microRNA whose gain would be the more likely selected event. A VMP1/miR-21 autoregulatory loop couples the two ([PMID:33318473](https://pubmed.ncbi.nlm.nih.gov/33318473/)).

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No homozygous VMP1 deletion has been reported in any tumour, although reduced VMP1 expression has been associated with aggressive colorectal cancer ([PMID:26328607](https://pubmed.ncbi.nlm.nih.gov/26328607/)).

**Refuting**

- Deletion at this locus would also remove MIR21, so the expected net effect is ambiguous rather than tumour-promoting; and VMP1 loss is tumour-promoting in some tissues and tumour-restraining in others ([PMID:22971212](https://pubmed.ncbi.nlm.nih.gov/22971212/) versus [PMID:27415425](https://pubmed.ncbi.nlm.nih.gov/27415425/)).

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No cohort reports recurrent truncating VMP1 mutation.

**Refuting**

- The loss-of-function direction is contradicted in pancreatic cancer, where VMP1 is **required** for KRAS-driven initiation ([PMID:27415425](https://pubmed.ncbi.nlm.nih.gov/27415425/)).

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent VMP1 codon has been described under VMP1, TMEM49 or any other alias.

**Refuting**

- There is no VMP1 mutation literature to weigh; Lawrence 2013 is the standing caution against treating single-analysis recurrence as a driver claim ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No cancer-associated VMP1 missense substitution has been characterised.

**Refuting**

- None found.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No VMP1 fusion or structural rearrangement has been reported in a tumour.

**Refuting**

- None found.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. No germline VMP1 variant has been associated with cancer predisposition.

**Refuting**

- None found. No per-gene germline information is carried for VMP1.

VMP1 carries no `germline` class in this file. The panel records one, but
`germline` means germline predisposition to **cancer**, and no inherited VMP1
allele has been linked to a tumour syndrome.

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases, previous symbol, map
location and the VMP1/MIR21 genomic coordinates read from NCBI Gene and HGNC on
the same date; database content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | The pancreatitis-associated protein VMP1, a key regulator of inducible autophagy, promotes Kras(G12D)-mediated pancreatic cancer initiation. *Cell death & disease* | 2016 | [PMID:27415425](https://pubmed.ncbi.nlm.nih.gov/27415425/) · [doi](https://doi.org/10.1038/cddis.2016.202) |
| 2 | Novel roles of Vmp1: inhibition metastasis and proliferation of hepatocellular carcinoma. *Cancer science* | 2012 | [PMID:22971212](https://pubmed.ncbi.nlm.nih.gov/22971212/) · [doi](https://doi.org/10.1111/cas.12025) |
| 3 | Downregulation of VMP1 confers aggressive properties to colorectal cancer. *Oncology reports* | 2015 | [PMID:26328607](https://pubmed.ncbi.nlm.nih.gov/26328607/) · [doi](https://doi.org/10.3892/or.2015.4240) |
| 4 | Elevated VMP1 expression in acute myeloid leukemia amplifies autophagy and is protective against venetoclax-induced apoptosis. *Cell death & disease* | 2019 | [PMID:31142733](https://pubmed.ncbi.nlm.nih.gov/31142733/) · [doi](https://doi.org/10.1038/s41419-019-1648-4) |
| 5 | An autoregulatory feedback loop of miR-21/VMP1 is responsible for the abnormal expression of miR-21 in colorectal cancer cells. *Cell death & disease* | 2020 | [PMID:33318473](https://pubmed.ncbi.nlm.nih.gov/33318473/) · [doi](https://doi.org/10.1038/s41419-020-03265-4) |
| 6 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 7 | NCBI Gene — VMP1 (GeneID:81671), 17q23.1, chr17:59,707,653–59,842,254, aliases EPG3, TANGO5, previous symbol TMEM49 | — | [ncbi.nlm.nih.gov/gene/81671](https://www.ncbi.nlm.nih.gov/gene/81671) |
| 8 | NCBI Gene — MIR21 (GeneID:406991), 17q23.1, chr17:59,841,265–59,841,336, within the VMP1 genomic span | — | [ncbi.nlm.nih.gov/gene/406991](https://www.ncbi.nlm.nih.gov/gene/406991) |
| 9 | HGNC — VMP1 (HGNC:29559), alias_symbol EPG3, TANGO5; prev_symbol TMEM49 | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:29559) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "VMP1",
  "hgnc_id": "HGNC:29559",
  "aliases": [
    "TMEM49",
    "EPG3",
    "TANGO5"
  ],
  "aliases_source": "NCBI Gene GeneID:81671 ('Also known as': EPG3, TANGO5, TMEM49) and HGNC:29559 (alias_symbol plus prev_symbol TMEM49), both read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "No cohort reports recurrent VMP1 mutation or copy-number change, so the panel's TSG call has no mutational basis, and the driver literature splits: VMP1 is required for KRAS-driven pancreatic cancer initiation but restrains metastasis in hepatocellular and colorectal cancer. The only class the evidence supports is treatment - VMP1 as a venetoclax-resistance determinant in AML - and that rests on a single unreplicated preclinical study, so the weakness this verdict records is in the drug evidence, not in a missing driver literature.",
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
        "pancreatic",
        "hepatocellular carcinoma",
        "colorectal"
      ],
      "note": "Reviewed and no driver class supported: VMP1 promotes KRAS-driven pancreatic cancer initiation while restraining hepatocellular metastasis and colorectal aggressiveness, which is the expected behaviour of an autophagy regulator rather than of a driver gene, and no somatic VMP1 alteration is reported; the panel's TSG call picks one side of a split literature."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia"
      ],
      "note": "Treatment of the resistance kind: high VMP1 in AML cells increased autophagic flux and raised the threshold for venetoclax-induced apoptosis. Re-tested on 2026-12-08, PubMed still returns exactly one record for VMP1 with venetoclax, so the therapeutic case stays below moderate confidence - the weakness is in the drug evidence itself, not in a driver literature nobody was going to find."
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
      "note": "A title query combining VMP1, TMEM49 and EPG3 with paediatric and childhood terms returned one record, a childhood-onset Crohn's disease methylation study that is not oncological, so this is a checked-and-empty finding rather than an unsearched group."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:33318473"
      ],
      "note": "No focal gain at 17q23.1 has been attributed to VMP1. The locus is not interpretable as a VMP1 event because MIR21 lies within the VMP1 genomic span, miR-21 gain is the more likely selected event, and a VMP1/miR-21 autoregulatory loop couples the two."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:22971212",
        "PMID:27415425"
      ],
      "note": "No homozygous VMP1 deletion has been reported, although reduced VMP1 expression is associated with aggressive colorectal cancer. Deletion here would also remove MIR21, and VMP1 loss is tumour-promoting in some tissues and tumour-restraining in others, so the net expected effect is ambiguous."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:27415425"
      ],
      "note": "No cohort reports recurrent truncating VMP1 mutation. The loss-of-function direction is contradicted in pancreatic cancer, where VMP1 is required for KRAS-driven initiation."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:23770567"
      ],
      "note": "No recurrent VMP1 codon has been described under VMP1, the previous symbol TMEM49, or any other alias. Lawrence 2013 is the standing caution against treating single-analysis recurrence as a driver claim."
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
      "note": "No cancer-associated VMP1 missense substitution has been characterised, in either direction. Checked, empty."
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
      "note": "No VMP1 fusion or structural rearrangement has been reported in a tumour. Checked, empty."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No germline VMP1 variant has been associated with cancer predisposition, so no germline class is recorded here even though one curated call assigns one. Germline reporting here was switched on indiscriminately and carries no per-gene information about VMP1."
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
      "id": "PMID:27415425",
      "type": "publication",
      "title": "The pancreatitis-associated protein VMP1, a key regulator of inducible autophagy, promotes Kras(G12D)-mediated pancreatic cancer initiation.",
      "journal": "Cell death & disease",
      "year": 2016,
      "pmid": "27415425",
      "doi": "10.1038/cddis.2016.202",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27415425/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22971212",
      "type": "publication",
      "title": "Novel roles of Vmp1: inhibition metastasis and proliferation of hepatocellular carcinoma.",
      "journal": "Cancer science",
      "year": 2012,
      "pmid": "22971212",
      "doi": "10.1111/cas.12025",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22971212/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26328607",
      "type": "publication",
      "title": "Downregulation of VMP1 confers aggressive properties to colorectal cancer.",
      "journal": "Oncology reports",
      "year": 2015,
      "pmid": "26328607",
      "doi": "10.3892/or.2015.4240",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26328607/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31142733",
      "type": "publication",
      "title": "Elevated VMP1 expression in acute myeloid leukemia amplifies autophagy and is protective against venetoclax-induced apoptosis.",
      "journal": "Cell death & disease",
      "year": 2019,
      "pmid": "31142733",
      "doi": "10.1038/s41419-019-1648-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31142733/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33318473",
      "type": "publication",
      "title": "An autoregulatory feedback loop of miR-21/VMP1 is responsible for the abnormal expression of miR-21 in colorectal cancer cells.",
      "journal": "Cell death & disease",
      "year": 2020,
      "pmid": "33318473",
      "doi": "10.1038/s41419-020-03265-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33318473/",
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
      "id": "DB:ncbi-gene-81671",
      "type": "database",
      "title": "NCBI Gene — VMP1 (GeneID:81671), 17q23.1, chr17:59,707,653-59,842,254, aliases EPG3, TANGO5, previous symbol TMEM49",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/81671",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:ncbi-gene-406991",
      "type": "database",
      "title": "NCBI Gene — MIR21 (GeneID:406991), 17q23.1, chr17:59,841,265-59,841,336, within the VMP1 genomic span",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/406991",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
