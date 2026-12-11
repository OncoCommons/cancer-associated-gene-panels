# USP22 — evidence as a cancer driver

USP22 is the deubiquitinase module of the SAGA chromatin-remodelling complex,
at 17p11.2. It has a large and consistent cancer literature — and almost none
of it is about a genomic event. What is published is **expression and
dependency**: USP22 protein and mRNA are elevated in colorectal, lung, thyroid
and prostate tumours, high USP22 marks poor prognosis, and a genome-wide CRISPR
screen in KMT2A-rearranged acute leukaemia names USP22 a dependency whose
depletion collapses MEIS1 and impairs growth
([PMID:42418681](https://pubmed.ncbi.nlm.nih.gov/42418681/)). Four successive
adult-solid revisions nevertheless carry USP22 as a **TSG with
`deletion`**, which is the opposite sign to most of that literature.
The honest answer is not that the call is simply wrong: USP22 *loss* is also
tumour-promoting in two well-controlled settings — Kras-driven myeloid
leukaemia in mice ([PMID:29844011](https://pubmed.ncbi.nlm.nih.gov/29844011/))
and melanoma escape from T-cell killing
([PMID:33601053](https://pubmed.ncbi.nlm.nih.gov/33601053/)) — so the gene
genuinely cuts both ways. What is missing on both sides is the thing a driver
panel needs: **no published cohort reports recurrent somatic mutation,
amplification or homozygous deletion of USP22 in any tumour type.** This is a
protein-level prognostic marker and a functional dependency, with no
established reportable genomic driver event.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. CancerMine carries it above threshold. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 2 of 16 entries reach the threshold, best 3 citations (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO and TSG, both real, moderate confidence

**For ONCO.** USP22 is upregulated in colorectal carcinoma, where knockdown
arrests cells in G1 and represses BMI-1 with derepression of p16INK4a and
p14ARF ([PMID:21928107](https://pubmed.ncbi.nlm.nih.gov/21928107/)); it
deubiquitinates and stabilises COX-2 in non-small-cell lung cancer, where
silencing inhibits proliferation
([PMID:25817787](https://pubmed.ncbi.nlm.nih.gov/25817787/)); it is an
independent predictor of poor overall survival in 156 papillary thyroid
carcinomas ([PMID:23412977](https://pubmed.ncbi.nlm.nih.gov/23412977/)); and
in prostate cancer a prostate-specific USP22-overexpression mouse is
hyperproliferative, with USP22 promoting DNA repair through deubiquitylation
of XPC ([PMID:31740444](https://pubmed.ncbi.nlm.nih.gov/31740444/)). Note what
all four share: the perturbation is *level of expression*, not a mutation, a
deletion or an amplification.

**For TSG.** USP22 loss is also pro-tumour. A genome-wide CRISPR screen found
that deleting USP22 in melanoma cells reduced sensitivity to T-cell killing in
vitro and in vivo, through destabilisation of STAT1 and impaired interferon
signalling; overexpression had the opposite effect
([PMID:33601053](https://pubmed.ncbi.nlm.nih.gov/33601053/)). USP22 is also a
barrier to somatic-cell reprogramming — suppressing it activates pluripotency
genes and represses somatic identity
([PMID:40102626](https://pubmed.ncbi.nlm.nih.gov/40102626/)), which is a
loss-of-differentiation phenotype of the kind a tumour suppressor restrains.

The two sides are not reconcilable into one sign, and this file does not force
one. Both classes are recorded.

### Haematological — ONCO and TSG, moderate confidence; no panel here claims it

This group was reviewed in this pass, and the result is why the earlier version
of this file was wrong to leave it blank: there is a real haematological USP22
literature and it is divided in the same way the solid literature is.

**ONCO direction.** A genome-wide CRISPR/Cas9 screen in a KMT2A-rearranged
B-ALL line identified USP22 as a regulator of MEIS1 protein stability; genetic
depletion impaired growth and proliferation in KMT2A-rearranged acute leukaemia
models, USP22 and MEIS1 bind cooperatively at oncogenic target genes, and
genetic or chemical USP22 inhibition drove MEIS1 polyubiquitination and
degradation ([PMID:42418681](https://pubmed.ncbi.nlm.nih.gov/42418681/)). The
authors propose USP22 as a therapeutic target, which is a dependency claim, not
a driver-mutation claim.

**TSG direction.** USP22 deficiency in Kras^G12D/+^ mice shortened survival and
drove transformation to AML through a PU.1-dependent block in myeloid
differentiation ([PMID:29844011](https://pubmed.ncbi.nlm.nih.gov/29844011/)).

No panel in this repository lists USP22 in the haematological group, and
nothing here argues one should — but a future haematological call would have to
pick a sign, and the literature does not supply one. Confidence is moderate
because both results are well-controlled functional work; neither is a cohort.

### Paediatric — no paediatric evidence (low confidence)

Paediatric reporting assigns ONCO with six events. Nothing in the literature tests USP22
in a paediatric tumour: USP22 does not appear among the 149 putative driver
genes of the 961-tumour childhood cancer landscape
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)), and a MeSH-mapped
search combining USP22 with paediatric cancer driver terms returns nothing. The
ONCO class is recorded here because that is the direction the bulk of the adult
expression literature points — but it is an adult call carried across, and the
confidence is low accordingly. The nearest thing to paediatric support is
indirect: the KMT2A-rearranged leukaemia dependency
([PMID:42418681](https://pubmed.ncbi.nlm.nih.gov/42418681/)) covers a disease
that occurs in children, in a B-ALL cell line, and it is a dependency rather
than a reportable event.

## Events

### deletion — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- Deleting USP22 in melanoma cells makes them resistant to T-cell–mediated
  killing in vitro and in vivo, via loss of STAT1 stability and impaired
  IFNγ–JAK1–STAT1 signalling
  ([PMID:33601053](https://pubmed.ncbi.nlm.nih.gov/33601053/)).
- USP22 deficiency in Kras^G12D/+^ mice shortened survival and drove
  transformation to AML through a block in myeloid differentiation
  ([PMID:29844011](https://pubmed.ncbi.nlm.nih.gov/29844011/)). Mouse,
  myeloid — supporting for direction, not for the adult-solid setting the
  flag is set in.

**Refuting**

- The dominant human tumour literature points the other way: USP22 is
  *elevated*, not lost, in colorectal carcinoma
  ([PMID:21928107](https://pubmed.ncbi.nlm.nih.gov/21928107/)), NSCLC
  ([PMID:25817787](https://pubmed.ncbi.nlm.nih.gov/25817787/)), papillary
  thyroid carcinoma
  ([PMID:23412977](https://pubmed.ncbi.nlm.nih.gov/23412977/)) and prostate
  cancer ([PMID:31740444](https://pubmed.ncbi.nlm.nih.gov/31740444/)), with
  high expression predicting poor outcome. Leukaemia cells *need* USP22 rather
  than lose it ([PMID:42418681](https://pubmed.ncbi.nlm.nih.gov/42418681/)).

**What neither side supplies.** No publication found in these searches reports
recurrent *homozygous deletion* of USP22 in a human tumour cohort.
`USP22[Title] AND (copy number OR mutation OR somatic OR driver OR
amplification)[Title]` returns two records, neither of them a genomic-event
cohort. The deletion flag is therefore not supported by the kind of evidence
that would normally justify it, in either direction.

**One untested caution.** USP22 sits at 17p11.2 (NCBI Gene GeneID:23326), a
region where flanking repeats drive recurrent deletions in germline disease —
the HNPP/CMT1A interval
([PMID:11494267](https://pubmed.ncbi.nlm.nih.gov/11494267/)). Whether that
structural context affects somatic homozygous-deletion calling at this locus
has not been tested, and this review is not asserting that it does. It is
worth checking before the flag is relied on.

### hotspot — untested (moderate)

Groups: paediatric

**Supporting** — none. **Refuting** — none.

No recurrent somatic hotspot has been reported in USP22 in any tumour type,
paediatric or adult.

### missense — untested (moderate)

Groups: paediatric

**Supporting** — none. **Refuting** — none.

No missense variant of USP22 has been functionally characterised in a cancer
context. Every mechanistic study found here perturbs USP22 by knockdown,
knockout, chemical inhibition or overexpression, never by a point mutation
observed in a tumour.

### truncating — untested (moderate)

Groups: paediatric

**Supporting** — none. **Refuting** — none.

Complete loss of USP22 is tumour-promoting in the mouse models above, so a
truncating variant is at least directionally coherent with the TSG reading —
but no human tumour cohort reports recurrent truncation, and the paediatric entry
assigns ONCO while setting the loss-of-function events.

### disruption — untested (moderate)

Groups: paediatric

**Supporting** — none. **Refuting** — none.

No structural-variant driver claim exists for USP22.

### amplification — untested (moderate)

Groups: paediatric

**Supporting** — none. **Refuting** — none.

This is the flag where the gap between the literature and the panel is most
visible. USP22 overexpression is the best-evidenced oncogenic state
([PMID:31740444](https://pubmed.ncbi.nlm.nih.gov/31740444/),
[PMID:21928107](https://pubmed.ncbi.nlm.nih.gov/21928107/)), and
amplification would be the genomic event that produces it — but no cohort has
reported recurrent USP22 amplification, and none of the overexpression studies
attributes the high expression to copy-number gain. The mechanism proposed in
those papers is transcriptional and post-translational, not genomic.

## Aliases searched

Aliases from NCBI Gene GeneID:23326 (read 2026-12-08 via E-utilities
`esummary`; `otheraliases`: `USP3L`) and HGNC:12621 (rest.genenames.org, same
date: `alias_symbol` `KIAA1063`, `prev_symbol` `USP3L`, location 17p11.2). Both
alias symbols were searched; neither belongs to another gene.

| Query | Yield |
| --- | --- |
| `USP22[Title] AND (oncogene OR tumor suppressor OR tumour suppressor)[Title]` | 3 — all "oncogene", all expression-based |
| `USP22[Title] AND (loss OR deletion OR knockout OR deficiency)[Title]` | 8 — includes the two loss-of-function tumour-promoting studies |
| `USP22[Title] AND (copy number OR mutation OR somatic OR driver OR amplification)[Title]` | 2 — neither is a genomic-event cohort |
| `USP22[Title] AND (leukemia OR leukaemia OR lymphoma OR myeloma OR myeloid)[Title]` | 11 — the haematological literature this pass added; two *Blood* papers on KMT2A-rearranged leukaemia, the 2018 Kras AML paper, an APL differentiation paper |
| `USP3L[Title] OR KIAA1063[Title]` | 0 — checked, empty |
| `USP22 AND paediatric cancer driver` (no `[Title]`, MeSH-mapped) | 0 — checked, empty |
| `17p11.2[Title] AND (low-copy repeats OR rearrangement OR deletion)[Title]` | 54 — germline rearrangement syndromes; none about USP22 |

## Sources

Publications resolved through PubMed on 2026-12-04 and 2026-12-08. The NCBI and
HGNC records were fetched through E-utilities and rest.genenames.org on
2026-12-08.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | USP22 Functions as an Oncogenic Driver in Prostate Cancer by Regulating Cell Proliferation and DNA Repair. *Cancer Res* | 2020 | [PMID:31740444](https://pubmed.ncbi.nlm.nih.gov/31740444/) · [doi](https://doi.org/10.1158/0008-5472.CAN-19-1033) |
| 2 | USP22 acts as an oncogene by the activation of BMI-1-mediated INK4a/ARF pathway and Akt pathway. *Cell Biochem Biophys* | 2012 | [PMID:21928107](https://pubmed.ncbi.nlm.nih.gov/21928107/) · [doi](https://doi.org/10.1007/s12013-011-9287-0) |
| 3 | USP22 acts as an oncogene by regulating the stability of cyclooxygenase-2 in non-small cell lung cancer. *Biochem Biophys Res Commun* | 2015 | [PMID:25817787](https://pubmed.ncbi.nlm.nih.gov/25817787/) · [doi](https://doi.org/10.1016/j.bbrc.2015.03.093) |
| 4 | Prognostic significance of USP22 as an oncogene in papillary thyroid carcinoma. *Tumour Biol* | 2013 | [PMID:23412977](https://pubmed.ncbi.nlm.nih.gov/23412977/) · [doi](https://doi.org/10.1007/s13277-013-0696-0) |
| 5 | USP22 deficiency leads to myeloid leukemia upon oncogenic Kras activation through a PU.1-dependent mechanism. *Blood* | 2018 | [PMID:29844011](https://pubmed.ncbi.nlm.nih.gov/29844011/) · [doi](https://doi.org/10.1182/blood-2017-10-811760) |
| 6 | USP22 deficiency in melanoma mediates resistance to T cells through IFNγ-JAK1-STAT1 signal axis. *Mol Ther* | 2021 | [PMID:33601053](https://pubmed.ncbi.nlm.nih.gov/33601053/) · [doi](https://doi.org/10.1016/j.ymthe.2021.02.018) |
| 7 | A chromatin-focused CRISPR screen identifies USP22 as a barrier to somatic cell reprogramming. *Commun Biol* | 2025 | [PMID:40102626](https://pubmed.ncbi.nlm.nih.gov/40102626/) · [doi](https://doi.org/10.1038/s42003-025-07899-y) |
| 8 | USP22 is a novel vulnerability regulating MEIS1 protein abundance and gene transcription in KMT2Ar acute leukemia. *Blood* | 2026 | [PMID:42418681](https://pubmed.ncbi.nlm.nih.gov/42418681/) · [doi](https://doi.org/10.1182/blood.2025031845) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Diagnostic strategy for familial and sporadic cases of neuropathy associated with 17p11.2 deletion. *Muscle Nerve* | 2001 | [PMID:11494267](https://pubmed.ncbi.nlm.nih.gov/11494267/) · [doi](https://doi.org/10.1002/mus.1126) |
| 11 | NCBI Gene — USP22, GeneID:23326 | — | [ncbi.nlm.nih.gov/gene/23326](https://www.ncbi.nlm.nih.gov/gene/23326) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "USP22",
  "hgnc_id": "HGNC:12621",
  "aliases": [
    "USP3L",
    "KIAA1063"
  ],
  "aliases_source": "NCBI Gene GeneID:23326, read 2026-12-08 via E-utilities esummary (otheraliases: USP3L); HGNC:12621 via rest.genenames.org, same date (alias_symbol KIAA1063, prev_symbol USP3L, location 17p11.2)",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "USP22 clears the CancerMine threshold, which establishes it as cancer-associated. It has substantial evidence in both directions - overexpression is oncogenic in colorectal, lung, thyroid and prostate cancer and KMT2A-rearranged leukaemia depends on it, while USP22 loss promotes Kras-driven myeloid leukaemia and melanoma immune escape - and those two signs are recorded per cancer type rather than held against the gene. The reporting problem is separate and unresolved: no published cohort reports recurrent somatic mutation, amplification or homozygous deletion in any tumour type, so USP22 is a prognostic marker and a functional dependency with no established reportable genomic driver event, and the panels disagree on its sign.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "colorectal",
        "non-small-cell lung",
        "papillary thyroid",
        "prostate",
        "melanoma"
      ],
      "note": "Overexpression is oncogenic in four tumour types; loss impairs interferon signalling and T-cell killing in melanoma. Both directions have functional support, and the evidence is about expression level rather than any genomic event."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "KMT2A-rearranged acute leukaemia",
        "acute myeloid leukaemia"
      ],
      "note": "Reviewed in this pass and divided the same way the solid literature is: a genome-wide CRISPR screen makes USP22 a MEIS1-stabilising dependency in KMT2A-rearranged acute leukaemia, while USP22 deficiency drives Kras-initiated mouse AML through a PU.1-dependent differentiation block. No panel here makes a haematological claim, and the literature would not settle its sign if one were made."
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
      "note": "No paediatric tumour cohort or model tests USP22, and it is absent from the childhood cancer landscape driver list; the ONCO class follows the adult overexpression literature and is carried across rather than tested."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:33601053",
        "PMID:29844011"
      ],
      "refuting": [
        "PMID:31740444",
        "PMID:21928107",
        "PMID:25817787",
        "PMID:23412977",
        "PMID:42418681"
      ],
      "note": "USP22 loss is tumour-promoting in melanoma immune escape and in Kras-driven mouse AML, but the dominant human tumour literature finds USP22 elevated and prognostically bad, and KMT2A-rearranged leukaemia depends on it. No cohort reports recurrent homozygous USP22 deletion in any tumour type, so neither side supports the flag with the evidence a driver panel needs."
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
      "note": "No recurrent somatic hotspot reported in USP22 in any tumour type."
    },
    {
      "event": "missense",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No USP22 missense variant has been functionally characterised in cancer; every mechanistic study perturbs the gene by knockdown, knockout, chemical inhibition or overexpression."
    },
    {
      "event": "truncating",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Directionally coherent with the loss-of-function evidence, but no human tumour cohort reports recurrent truncation, and the paediatric entry sets these loss-of-function events while calling the gene ONCO."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No structural-variant driver claim exists for USP22."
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
      "note": "Overexpression is the best-evidenced oncogenic state, but no cohort reports recurrent USP22 amplification and none of the overexpression studies attributes high USP22 to copy-number gain; the proposed mechanisms are transcriptional and post-translational."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 2 of 16 entries reach the threshold, best 3 citations (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:31740444",
      "type": "publication",
      "title": "USP22 Functions as an Oncogenic Driver in Prostate Cancer by Regulating Cell Proliferation and DNA Repair.",
      "journal": "Cancer research",
      "year": 2020,
      "pmid": "31740444",
      "doi": "10.1158/0008-5472.CAN-19-1033",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31740444/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:21928107",
      "type": "publication",
      "title": "USP22 acts as an oncogene by the activation of BMI-1-mediated INK4a/ARF pathway and Akt pathway.",
      "journal": "Cell biochemistry and biophysics",
      "year": 2012,
      "pmid": "21928107",
      "doi": "10.1007/s12013-011-9287-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21928107/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25817787",
      "type": "publication",
      "title": "USP22 acts as an oncogene by regulating the stability of cyclooxygenase-2 in non-small cell lung cancer.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2015,
      "pmid": "25817787",
      "doi": "10.1016/j.bbrc.2015.03.093",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25817787/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23412977",
      "type": "publication",
      "title": "Prognostic significance of USP22 as an oncogene in papillary thyroid carcinoma.",
      "journal": "Tumour biology",
      "year": 2013,
      "pmid": "23412977",
      "doi": "10.1007/s13277-013-0696-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23412977/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29844011",
      "type": "publication",
      "title": "USP22 deficiency leads to myeloid leukemia upon oncogenic Kras activation through a PU.1-dependent mechanism.",
      "journal": "Blood",
      "year": 2018,
      "pmid": "29844011",
      "doi": "10.1182/blood-2017-10-811760",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29844011/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33601053",
      "type": "publication",
      "title": "USP22 deficiency in melanoma mediates resistance to T cells through IFNγ-JAK1-STAT1 signal axis.",
      "journal": "Molecular therapy",
      "year": 2021,
      "pmid": "33601053",
      "doi": "10.1016/j.ymthe.2021.02.018",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33601053/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40102626",
      "type": "publication",
      "title": "A chromatin-focused CRISPR screen identifies USP22 as a barrier to somatic cell reprogramming.",
      "journal": "Communications biology",
      "year": 2025,
      "pmid": "40102626",
      "doi": "10.1038/s42003-025-07899-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40102626/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:42418681",
      "type": "publication",
      "title": "USP22 is a novel vulnerability regulating MEIS1 protein abundance and gene transcription in KMT2Ar acute leukemia.",
      "journal": "Blood",
      "year": 2026,
      "pmid": "42418681",
      "doi": "10.1182/blood.2025031845",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42418681/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "id": "PMID:11494267",
      "type": "publication",
      "title": "Diagnostic strategy for familial and sporadic cases of neuropathy associated with 17p11.2 deletion.",
      "journal": "Muscle & nerve",
      "year": 2001,
      "pmid": "11494267",
      "doi": "10.1002/mus.1126",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11494267/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:ncbi-gene-23326",
      "type": "database",
      "title": "NCBI Gene — USP22, GeneID:23326, 17p11.2, also known as USP3L",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/23326",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
