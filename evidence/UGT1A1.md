# UGT1A1 — evidence as a cancer driver

UGT1A1 encodes UDP-glucuronosyltransferase 1A1, the enzyme that glucuronidates
bilirubin and SN-38, the active metabolite of irinotecan. It is on the Hartwig
adult-solid panels for one reason, and it is a good one: the promoter TA-repeat
allele **UGT1A1\*28** (rs8175347 / rs3064744) causes reduced enzyme activity,
raises SN-38 exposure, and carries a Dutch Pharmacogenetics Working Group
recommendation that genotyping is *essential* before irinotecan
([PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/)). That is a
**germline dosing marker, not a somatic cancer driver**. Searching for UGT1A1
as a driver returns nothing: `UGT1A1[Title] AND (somatic OR driver OR
oncogene)[Title]` returns zero papers, and so does the MeSH-mapped
unrestricted search. The `likelihoodType=ONCO` label the Hartwig rows carry is
a schema requirement of the DriverGenePanel format, not a claim anyone has
published. The paediatric ITCC panel, by contrast, carries UGT1A1 as a genuine
somatic ONCO entry with hotspot, missense, nonsense, splice, disruption and
amplification all set and `reportPGX=FALSE` — that combination has no
literature behind it at all, and it also cannot report the one variant that
matters. The single most important caveat: **the actionable variant is a
dinucleotide repeat-length polymorphism in the promoter, and none of the SNV
flags on any of these panels can call it.**

**Verdict:** `refuted` · **Reviewed:** 2026-12-04 · **Panels listing it:** 3

## Panel claims

`gene_context.py` finds UGT1A1 in three panels across two cancer type groups,
with the panels disagreeing about what kind of entry it is.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.3.0, Hartwig_AS #v3.0.0 | PGX, ONCO | pgx, expression |
| paediatric | ITCC_PEAD #v1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification |

Reading the raw rows matters here. In `hartwig-wgts-panel-3.0.0` every somatic
flag for UGT1A1 is `FALSE`; only `reportPGX` and `reportHighExpression` are
`TRUE`. The `ONCO` in `likelihoodType` is a mandatory column value, not an
assertion. In `itcc-pedcan` the reverse holds: six somatic flags are `TRUE`
and `reportPGX` is `FALSE`.

One further panel-history fact, visible by diffing the Hartwig versions:

| Panel | Created | PGX genes |
| --- | --- | --- |
| Hartwig_AS #v5.34 | 2024-08-26 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A8** |
| Hartwig_AS #v2.0.0 | 2025-04-10 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A8** |
| Hartwig_AS #v2.2.0 | 2025-08-02 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A8** |
| Hartwig_AS #v2.3.0 | 2025-12-11 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A1** |
| Hartwig_AS #v3.0.0 | 2026-09-01 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A1** |

UGT1A1 replaced UGT1A8 as the UGT PGX entry in v2.3.0. See `evidence/UGT1A8.md`
for why that is a correction rather than a swap of equivalents.

## Gene class by cancer type

### Adult solid tumours — PGX, high confidence

The evidence supports exactly one class: pharmacogenomic. UGT1A1 glucuronidates
SN-38; carriers of the (TA)7 promoter allele clear it poorly
([PMID:9789606](https://pubmed.ncbi.nlm.nih.gov/9789606/)); a 38-study,
6,742-case meta-analysis found both \*28 and \*6 significantly associated with
severe irinotecan toxicity, with a larger effect on neutropenia than on
diarrhoea ([PMID:29932297](https://pubmed.ncbi.nlm.nih.gov/29932297/)); and the
DPWG rates UGT1A1 genotyping before irinotecan as "essential", recommending a
70% starting dose in poor metabolisers
([PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/)). No somatic
oncogene or tumour-suppressor class is supported.

The variant is germline, but `germline` in this schema means cancer
predisposition, and that is not what UGT1A1 is. The one germline-risk signal
found — a predicted-high-activity UGT1A1 genotype associated with oesophageal
squamous cell carcinoma risk, OR 1.62
([PMID:22367021](https://pubmed.ncbi.nlm.nih.gov/22367021/)) — is a single
case-control study of 351 cases and is not a predisposition claim anyone acts
on. Class recorded as `treatment` only, of the selection kind.

### Haematological — not reviewed

No panel in this repository lists UGT1A1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that UGT1A1 has no haematological role.

### Paediatric — no class supported by evidence

The ITCC panel assigns ONCO. Nothing in the literature supports a somatic
oncogene role for UGT1A1 in any setting, paediatric included. The paediatric
driver landscape paper covering 961 tumours and 149 putative driver genes does
not place UGT1A1 among them
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). The class field
is recorded as `treatment`, of the selection kind, because the pharmacogenomic
role is the only evidence-backed one the gene has — but note that the ITCC panel
sets `reportPGX=FALSE`, so the panel is not claiming it either.

## Events

### pgx — mixed (high)

Flags: `reportPGX` · Groups: adult_solid

**Supporting**

- UGT1A1\*28 ((TA)7 in the promoter TATA box) impairs SN-38 glucuronidation; a
  7/7 homozygote showed a biliary index of 6980 against 2180 ± 1110 in 6/6
  patients. ([PMID:9789606](https://pubmed.ncbi.nlm.nih.gov/9789606/))
- Meta-analysis of 38 studies / 6,742 cases: both \*28 and \*6 significantly
  associated with severe irinotecan toxicity; homozygotes at higher risk than
  heterozygotes. ([PMID:29932297](https://pubmed.ncbi.nlm.nih.gov/29932297/))
- DPWG guideline: UGT1A1 genotyping before irinotecan is "essential"; 70%
  starting dose for poor metabolisers.
  ([PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/))

**Refuting — of the panel's claim, not of the biology**

- The gene–drug association itself is not disputed; searches for `passenger`,
  `false positive` and `reappraisal` found nothing against it. What is
  disputed is whether a sequencing assay can return the genotype. Eight
  genotyping technologies were compared: Illumina sequencing and fragment
  analysis returned a *range* of fragment sizes from PCR slippage, gel sizing,
  pyrosequencing and array methods were less concordant still, and the authors
  recommended fluorescent PCR for this allele
  ([PMID:32019188](https://pubmed.ncbi.nlm.nih.gov/32019188/)).
- A CLIA-validated fragment-analysis assay disagreed with array genotyping on
  74 of 940 clinical samples — a 7.8% correction rate
  ([PMID:41906410](https://pubmed.ncbi.nlm.nih.gov/41906410/)).

**But — can the panel report it?** This is the real problem with the flag, and
it is not about the biology. rs8175347 is a `delins` in dbSNP: a variable-length
(TA)n tract at GRCh38 chr2:233,760,234, annotated as `2KB_upstream_variant`,
not a coding change
([dbSNP rs8175347](https://www.ncbi.nlm.nih.gov/snp/rs8175347)). A comparison
of eight genotyping technologies found that Illumina sequencing and fragment
analysis both returned a *range* of fragment sizes from PCR slippage, that gel
sizing, pyrosequencing and array methods were less concordant still, and that
array-based PharmacoScan does not ascertain the (TA)8 genotype common in
African populations; the authors recommended fluorescent PCR for this allele
([PMID:32019188](https://pubmed.ncbi.nlm.nih.gov/32019188/)). A later
CLIA-validated fragment-analysis assay run alongside PharmacoScan on 940
samples disagreed with it on 74 — a 7.8% correction rate, 2.77% of it from
miscalling \*37 ([PMID:41906410](https://pubmed.ncbi.nlm.nih.gov/41906410/)).
A short-read WGS driver pipeline is not among the technologies anyone has
validated for this call.

### expression — untested (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- None that tests the claim.

**Refuting**

- None.

**Context, not a test of the claim.** There is a coherent pharmacological
rationale for caring about intratumoral UGT1A1 expression: UGT1A1 is silenced
by promoter methylation in UGT1A1-negative colon cancer lines, is positively
regulated by HNF1-alpha and USF, and the authors argue this determines local
inactivation of SN-38 and so tumour response
([PMID:20096102](https://pubmed.ncbi.nlm.nih.gov/20096102/)). That is cell-line
mechanism. No cohort has tested whether reporting high UGT1A1 expression from a
tumour transcriptome changes management, and nothing proposes it as a driver
event. `reportHighExpression` was introduced for UGT1A1 only in v3.0.0; it is
new and unevaluated.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

No recurrent somatic hotspot has been described in UGT1A1 in any tumour type.
`UGT1A1[Title] AND (somatic OR driver OR oncogene)[Title]` returns zero
records, as does the MeSH-mapped `UGT1A1 AND somatic driver mutation AND
cancer genome`. This is absence of evidence, recorded as such.

### missense — refuting (moderate)

Flags: `reportMissense` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- The functionally characterised missense variants of UGT1A1 are germline
  pharmacogenetic alleles, not driver mutations: G71R (the \*6 allele), P229Q
  and Y486D reduce SN-38 glucuronidation efficiency to 47%, 52% and 5% of
  wild-type respectively
  ([PMID:12485959](https://pubmed.ncbi.nlm.nih.gov/12485959/)).
- \*6 is common enough to be a routine dosing determinant in East Asian
  patients and is covered by the DPWG recommendation alongside \*28
  ([PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/)).

A `reportMissense=TRUE` hit on UGT1A1 in a tumour-only or
poorly-subtracted-germline context is therefore far more likely to be a common
PGX genotype surfacing as a "driver" than anything oncogenic. Direction
recorded as refuting: the published functional work on UGT1A1 missense
variants argues positively for a pharmacogenetic interpretation and against a
driver one.

### truncating — untested (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- None found in a cancer context.

Loss-of-function UGT1A1 alleles are well described — biallelic loss causes
Crigler-Najjar syndrome, and a mouse model of a one-base `Ugt1a` deletion has
been corrected by CRISPR
([PMID:38094199](https://pubmed.ncbi.nlm.nih.gov/38094199/)) — but that is a
germline inborn error of bilirubin metabolism, not tumour biology. No paper
reports somatic truncation of UGT1A1 as a driver event. Note also the
direction mismatch: the panel's class for UGT1A1 is ONCO, yet the flags set
are nonsense and splice, which are loss-of-function events. Nothing resolves
that, because there is no literature either way.

### disruption — untested (moderate)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

No structural-variant driver claim exists for UGT1A1. A further hazard is
specific to this locus: the thirteen UGT1A exon-1 units sit in a tandem array
spanning 218 kb and splice to four shared exons
([PMID:11434514](https://pubmed.ncbi.nlm.nih.gov/11434514/)), so breakend
calls anywhere in that array can be attributed to several UGT1A gene records
at once.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

No report of recurrent UGT1A1 amplification in any tumour type was found. The
TCGA consensus driver analysis of 9,423 exomes produced 299 driver genes and
is the standard place such a claim would appear
([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)); nothing in the
searches run here attributes amplification-driven behaviour to UGT1A1.

## Aliases searched

Aliases from NCBI Gene GeneID:54658, read 2026-12-04. "Checked, empty" is a
result and is recorded as one.

| Query | Yield |
| --- | --- |
| `UGT1A1[Title] AND irinotecan[Title] AND toxicity[Title]` | 45 — all germline PGX; nothing somatic |
| `UGT1A1[Title] AND (somatic OR driver OR oncogene)[Title]` | 0 — checked, empty |
| `UGT1A1[Title] AND expression[Title] AND (resistance OR tumor OR cancer)[Title]` | 7 — drug-metabolism and biomarker papers only |
| `UGT1A1[Title] AND SN-38[Title] AND glucuronidation[Title]` | 11 — pharmacology |
| `UGT1A1[Title] AND (sequencing OR genotyping)[Title] AND repeat[Title]` | 3 — assay-concordance papers, used above |
| `BILIQTL1[Title]` | 0 — PubMed drops the term entirely; checked, empty |
| `GNT1[Title] OR HUG-BR1[Title]` | 8 — none about UGT1A1 in cancer; `GNT1` also denotes MGAT1 |
| `(GNT1 OR HUG-BR1 OR UGT1 OR UDPGT)[Title] AND (cancer OR tumor OR carcinoma)[Title]` | 3 — germline UGT1-locus association studies, no driver claim |
| `UGT1A[Title] AND (driver OR somatic OR oncogene OR amplification)[Title]` | 1 — a mouse Crigler-Najjar gene-editing paper, not cancer |
| `UGT1A1 AND somatic driver mutation AND cancer genome` (no `[Title]`, MeSH-mapped) | 0 — checked, empty |

`UDPGT`, `UDPGT 1-1` and `UGT1` are shared across the whole UGT1A family and
return family-level pharmacology; none of it bears on driver status.

## Sources

Publications resolved through PubMed on 2026-12-04. The two NCBI records were
fetched through E-utilities on the same date; their content can change under a
stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Dutch pharmacogenetics working group (DPWG) guideline for the gene-drug interaction between UGT1A1 and irinotecan. *Eur J Hum Genet* | 2023 | [PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/) · [doi](https://doi.org/10.1038/s41431-022-01243-2) |
| 2 | UGT1A1\*6 and UGT1A1\*28 polymorphisms are correlated with irinotecan-induced toxicity: A meta-analysis. *Asia Pac J Clin Oncol* | 2018 | [PMID:29932297](https://pubmed.ncbi.nlm.nih.gov/29932297/) · [doi](https://doi.org/10.1111/ajco.13028) |
| 3 | UGT1A1 genotypes and glucuronidation of SN-38, the active metabolite of irinotecan. *Ann Oncol* | 1998 | [PMID:9789606](https://pubmed.ncbi.nlm.nih.gov/9789606/) · [doi](https://doi.org/10.1023/a:1008438109725) |
| 4 | Glucuronidation of 7-ethyl-10-hydroxycamptothecin (SN-38), an active metabolite of irinotecan (CPT-11), by human UGT1A1 variants, G71R, P229Q, and Y486D. *Drug Metab Dispos* | 2003 | [PMID:12485959](https://pubmed.ncbi.nlm.nih.gov/12485959/) · [doi](https://doi.org/10.1124/dmd.31.1.108) |
| 5 | Comparison of Eight Technologies to Determine Genotype at the UGT1A1 (TA)n Repeat Polymorphism: Potential Clinical Consequences of Genotyping Errors? *Int J Mol Sci* | 2020 | [PMID:32019188](https://pubmed.ncbi.nlm.nih.gov/32019188/) · [doi](https://doi.org/10.3390/ijms21030896) |
| 6 | UGT1A1 Fragment Analysis: Genotyping the (TA)n Variable Repeat Polymorphism for Clinical Applications. *J Clin Lab Anal* | 2026 | [PMID:41906410](https://pubmed.ncbi.nlm.nih.gov/41906410/) · [doi](https://doi.org/10.1002/jcla.70214) |
| 7 | Thirteen UDPglucuronosyltransferase genes are encoded at the human UGT1 gene complex locus. *Pharmacogenetics* | 2001 | [PMID:11434514](https://pubmed.ncbi.nlm.nih.gov/11434514/) · [doi](https://doi.org/10.1097/00008571-200106000-00011) |
| 8 | Regulation of UGT1A1 and HNF1 transcription factor gene expression by DNA methylation in colon cancer cells. *BMC Mol Biol* | 2010 | [PMID:20096102](https://pubmed.ncbi.nlm.nih.gov/20096102/) · [doi](https://doi.org/10.1186/1471-2199-11-9) |
| 9 | High enzyme activity UGT1A1 or low activity UGT1A8 and UGT2B4 genotypes increase esophageal cancer risk. *Int J Oncol* | 2012 | [PMID:22367021](https://pubmed.ncbi.nlm.nih.gov/22367021/) · [doi](https://doi.org/10.3892/ijo.2012.1385) |
| 10 | CRISPR-Cas9-mediated somatic correction of a one-base deletion in the Ugt1a gene ameliorates hyperbilirubinemia in Crigler-Najjar syndrome mice. *Mol Ther Methods Clin Dev* | 2023 | [PMID:38094199](https://pubmed.ncbi.nlm.nih.gov/38094199/) · [doi](https://doi.org/10.1016/j.omtm.2023.101161) |
| 11 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 12 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 13 | NCBI Gene — UGT1A1, GeneID:54658 | — | [ncbi.nlm.nih.gov/gene/54658](https://www.ncbi.nlm.nih.gov/gene/54658) |
| 14 | NCBI dbSNP — rs8175347 (merged into rs3064744) | — | [ncbi.nlm.nih.gov/snp/rs8175347](https://www.ncbi.nlm.nih.gov/snp/rs8175347) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "UGT1A1",
  "hgnc_id": "HGNC:12530",
  "aliases": [
    "BILIQTL1",
    "GNT1",
    "HUG-BR1",
    "UDPGT",
    "UDPGT 1-1",
    "UGT1",
    "UGT1A"
  ],
  "aliases_source": "NCBI Gene GeneID:54658, read 2026-12-04 via E-utilities esummary (otheraliases)",
  "generated": "2026-12-04",
  "verdict": "refuted",
  "summary": "UGT1A1 is a pharmacogenomic entry, not a cancer driver: the clinically actionable variant is the germline UGT1A1*28 promoter TA-repeat governing irinotecan toxicity, with no somatic driver literature in any tumour type. The paediatric ITCC panel's six somatic flags have no supporting publication, and no SNV flag on any panel can call a repeat-length polymorphism.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "colorectal",
        "rectal",
        "any irinotecan-treated tumour"
      ],
      "note": "The class is `treatment` of the selection kind: germline UGT1A1*28/*6 govern SN-38 clearance and irinotecan toxicity, and DPWG rates genotyping essential, so the genotype decides the dose a patient receives. No somatic oncogene or TSG role is supported."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists UGT1A1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that UGT1A1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "The ITCC panel assigns ONCO, but no somatic driver evidence exists in paediatric or any other setting. The only evidence-backed role is pharmacogenomic — irinotecan dosing — recorded as `treatment` of the selection kind, and that panel does not flag it."
    }
  ],
  "events": [
    {
      "event": "pgx",
      "panel_columns": [
        "reportPGX"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:36443464",
        "PMID:29932297",
        "PMID:9789606"
      ],
      "refuting": [
        "PMID:32019188",
        "PMID:41906410"
      ],
      "note": "The gene-drug association is uncontested and clinically mandated (DPWG: genotyping essential). What is contested is callability: rs8175347 is a promoter (TA)n repeat-length change, dbSNP class delins, annotated 2KB_upstream_variant, and sequencing/array technologies disagree on its length (PMID:32019188, PMID:41906410). Direction is mixed because the biology supports the flag while the assay evidence argues the flagged variant may not be reliably reportable from short-read data."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "New in Hartwig v3.0.0. Only relevant work is in-vitro methylation control of UGT1A1 in colon cancer lines affecting local SN-38 inactivation (PMID:20096102); no cohort has tested reporting it, and it is not a driver event."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic hotspot described in UGT1A1 in any tumour type; title and MeSH-mapped driver searches return zero records."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:12485959",
        "PMID:36443464"
      ],
      "note": "The characterised UGT1A1 missense variants (G71R/*6, P229Q, Y486D) are germline pharmacogenetic alleles affecting SN-38 glucuronidation, so a missense call here reads as a PGX genotype rather than a driver."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Biallelic UGT1A1 loss causes Crigler-Najjar syndrome, a germline inborn error, not tumour biology (PMID:38094199). No somatic truncation driver claim exists. Note the sign mismatch: the panel class is ONCO but the flags set are loss-of-function."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No structural-variant driver claim for UGT1A1. The 218 kb UGT1A tandem array with four shared exons (PMID:11434514) also makes breakend attribution to a single UGT1A gene unreliable."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No report of recurrent UGT1A1 amplification in any tumour type was found."
    }
  ],
  "panel_claims": {
    "gene": "UGT1A1",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.3.0",
        "name": "Hartwig_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.3.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "pgx",
          "onco"
        ],
        "events": [
          {
            "event": "pgx",
            "label": "Pharmacogenomic variant",
            "columns": {
              "reportPGX": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-3.0.0",
        "name": "Hartwig_AS",
        "version": "3.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-3.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "pgx",
          "onco"
        ],
        "events": [
          {
            "event": "expression",
            "label": "Expression outlier",
            "columns": {
              "reportHighExpression": "TRUE"
            }
          },
          {
            "event": "pgx",
            "label": "Pharmacogenomic variant",
            "columns": {
              "reportPGX": "TRUE"
            }
          }
        ]
      },
      {
        "panel": "itcc-pedcan",
        "name": "ITCC_PEAD",
        "version": "1.0.0",
        "group": "paediatric",
        "vendor": "itcc",
        "creator": "ITCC",
        "file": "paediatric/itcc/itcc-pedcan.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "TRUE"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "TRUE",
              "reportSplice": "TRUE"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
            }
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-2.3.0",
          "hartwig-wgts-panel-3.0.0"
        ],
        "classes": [
          "pgx",
          "onco"
        ],
        "events": [
          "pgx",
          "expression"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:36443464",
      "type": "guideline",
      "title": "Dutch pharmacogenetics working group (DPWG) guideline for the gene-drug interaction between UGT1A1 and irinotecan.",
      "journal": "European journal of human genetics : EJHG",
      "year": 2023,
      "pmid": "36443464",
      "doi": "10.1038/s41431-022-01243-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36443464/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29932297",
      "type": "publication",
      "title": "UGT1A1*6 and UGT1A1*28 polymorphisms are correlated with irinotecan-induced toxicity: A meta-analysis.",
      "journal": "Asia-Pacific journal of clinical oncology",
      "year": 2018,
      "pmid": "29932297",
      "doi": "10.1111/ajco.13028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29932297/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:9789606",
      "type": "publication",
      "title": "UGT1A1 genotypes and glucuronidation of SN-38, the active metabolite of irinotecan.",
      "journal": "Annals of oncology : official journal of the European Society for Medical Oncology",
      "year": 1998,
      "pmid": "9789606",
      "doi": "10.1023/a:1008438109725",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9789606/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12485959",
      "type": "publication",
      "title": "Glucuronidation of 7-ethyl-10-hydroxycamptothecin (SN-38), an active metabolite of irinotecan (CPT-11), by human UGT1A1 variants, G71R, P229Q, and Y486D.",
      "journal": "Drug metabolism and disposition: the biological fate of chemicals",
      "year": 2003,
      "pmid": "12485959",
      "doi": "10.1124/dmd.31.1.108",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12485959/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32019188",
      "type": "publication",
      "title": "Comparison of Eight Technologies to Determine Genotype at the UGT1A1 (TA)_n_ Repeat Polymorphism: Potential Clinical Consequences of Genotyping Errors?",
      "journal": "International journal of molecular sciences",
      "year": 2020,
      "pmid": "32019188",
      "doi": "10.3390/ijms21030896",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32019188/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:41906410",
      "type": "publication",
      "title": "UGT1A1 Fragment Analysis: Genotyping the (TA)_n_ Variable Repeat Polymorphism for Clinical Applications.",
      "journal": "Journal of clinical laboratory analysis",
      "year": 2026,
      "pmid": "41906410",
      "doi": "10.1002/jcla.70214",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41906410/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11434514",
      "type": "publication",
      "title": "Thirteen UDPglucuronosyltransferase genes are encoded at the human UGT1 gene complex locus.",
      "journal": "Pharmacogenetics",
      "year": 2001,
      "pmid": "11434514",
      "doi": "10.1097/00008571-200106000-00011",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11434514/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:20096102",
      "type": "publication",
      "title": "Regulation of UGT1A1 and HNF1 transcription factor gene expression by DNA methylation in colon cancer cells.",
      "journal": "BMC molecular biology",
      "year": 2010,
      "pmid": "20096102",
      "doi": "10.1186/1471-2199-11-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20096102/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22367021",
      "type": "publication",
      "title": "High enzyme activity UGT1A1 or low activity UGT1A8 and UGT2B4 genotypes increase esophageal cancer risk.",
      "journal": "International journal of oncology",
      "year": 2012,
      "pmid": "22367021",
      "doi": "10.3892/ijo.2012.1385",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22367021/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38094199",
      "type": "publication",
      "title": "CRISPR-Cas9-mediated somatic correction of a one-base deletion in the Ugt1a gene ameliorates hyperbilirubinemia in Crigler-Najjar syndrome mice.",
      "journal": "Molecular therapy. Methods & clinical development",
      "year": 2023,
      "pmid": "38094199",
      "doi": "10.1016/j.omtm.2023.101161",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38094199/",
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
      "id": "NCBIGene:54658",
      "type": "database",
      "title": "NCBI Gene — UGT1A1 (UDP glucuronosyltransferase family 1 member A1), GeneID:54658, 2q37.1, chr2:233760269-233773299 (GRCh38)",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/54658",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "dbSNP:rs8175347",
      "type": "database",
      "title": "NCBI dbSNP — rs8175347 (merged into rs3064744), UGT1A1*28 (TA)n repeat, GRCh38 chr2:233760234, snp_class delins, fxn_class 2KB_upstream_variant/intron_variant, mapped to nine UGT1A genes",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/snp/rs8175347",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
