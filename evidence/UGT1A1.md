# UGT1A1 — evidence as a cancer driver

UGT1A1 encodes UDP-glucuronosyltransferase 1A1, the enzyme that glucuronidates
bilirubin, SN-38 (the active metabolite of irinotecan) and belinostat. It is carried in
adult solid reporting for one reason, and it is a good one: the
promoter TA-repeat allele **UGT1A1\*28** (rs8175347 / rs3064744) causes reduced
enzyme activity, raises SN-38 exposure, and carries a Dutch Pharmacogenetics
Working Group recommendation that genotyping is *essential* before irinotecan
([PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/)). That is a
**germline dosing marker, not a somatic cancer driver**, and under this skill's
vocabulary it is recorded as class `treatment` of the **selection** kind —
there is no separate `pgx` class, although `pgx` is still the event type. Searching for UGT1A1 as a driver returns
nothing: `UGT1A1[Title] AND (somatic OR driver OR oncogene)[Title]` returns
zero papers, and so does the MeSH-mapped unrestricted search.

**That empty driver column is not a weakness in the case — it is the shape of
the case**, and the verdict is `established` accordingly. The question a
verdict answers is whether the gene is cancer-associated, and for a
pharmacogenomic gene whose genotype decides the dose a patient receives, that
question is settled: a meta-analysis of 38 studies and 6,742 cases, a national
guideline rating genotyping essential, and an FDA label recommendation on a
second oncology drug. Grading UGT1A1 down because no cohort calls it a driver
would report a missing driver literature as though somebody had failed to look
for it.

Paediatric reporting, by contrast, carries UGT1A1 as a genuine somatic
ONCO entry with hotspot, missense, nonsense, splice, disruption and
amplification all set and no `pgx` at all — that combination has no
literature behind it, and it also cannot report the one variant that
matters. The single most important caveat: **the actionable variant is a
dinucleotide repeat-length polymorphism in the promoter, and none of the SNV
events reported anywhere here can call it.**

**Verdict:** `established` · **Reviewed:** 2026-12-08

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

### Adult solid tumours — treatment (selection), high confidence

The evidence supports exactly one class, and it supports it well. UGT1A1
glucuronidates SN-38; carriers of the (TA)7 promoter allele clear it poorly
([PMID:9789606](https://pubmed.ncbi.nlm.nih.gov/9789606/)); a 38-study,
6,742-case meta-analysis found both \*28 and \*6 significantly associated with
severe irinotecan toxicity, with a larger effect on neutropenia than on
diarrhoea ([PMID:29932297](https://pubmed.ncbi.nlm.nih.gov/29932297/)); and the
DPWG rates UGT1A1 genotyping before irinotecan as "essential", recommending a
70% starting dose in poor metabolisers
([PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/)). This is a
selection biomarker in the plainest sense: the genotype decides the dose the
patient receives. No somatic oncogene or tumour-suppressor class is supported,
and none needs to be.

The variant is germline, but `germline` in this schema means **cancer
predisposition**, and that is not what UGT1A1 is. Its germline diseases —
Gilbert syndrome and Crigler-Najjar syndrome — are inborn errors of bilirubin
metabolism, not tumour syndromes. The one germline cancer-risk signal found —
a predicted-high-activity UGT1A1 genotype associated with oesophageal squamous
cell carcinoma risk, OR 1.62
([PMID:22367021](https://pubmed.ncbi.nlm.nih.gov/22367021/)) — is a single
case-control study of 351 cases and is not a predisposition claim anyone acts
on. Class recorded as `treatment` only.

### Haematological — treatment (selection), moderate confidence

This group was reviewed rather than skipped, and the result is not empty.
**Belinostat**, the HDAC inhibitor approved for relapsed/refractory peripheral
T-cell lymphoma, is eliminated chiefly by UGT1A1 glucuronidation: in liver
cancer patients the belinostat glucuronide exceeded parent exposure fourfold,
and liver microsomes carrying UGT1A1\*28 glucuronidated belinostat less than
wild-type ([PMID:23382909](https://pubmed.ncbi.nlm.nih.gov/23382909/)). A phase
I trial genotyped 25 patients and found belinostat AUC and half-life
significantly increased in UGT1A1\*28 and \*60 carriers above 400 mg/m²/24 h,
with grade 3–4 thrombocytopenia associated with UGT1A1 genotype; the authors
note that the **FDA-approved package insert recommends dose adjustment of
belinostat for UGT1A1\*28**, and argue \*60 should be included too
([PMID:26313268](https://pubmed.ncbi.nlm.nih.gov/26313268/)).

So the same selection-biomarker role holds in a haematological malignancy,
through a different drug. Confidence is `moderate` rather than `high`: the
clinical dataset is one 25-patient phase I study, even though the regulatory
recommendation built on it is not in doubt. No panel in this repository lists
UGT1A1 in the haematological group, which on this evidence is arguably a gap
rather than a correct omission.

### Paediatric — treatment (selection), low confidence

Paediatric reporting assigns ONCO with six somatic events. Nothing in the literature
supports a somatic oncogene role for UGT1A1 in any setting, paediatric
included; the paediatric driver landscape paper covering 961 tumours and 149
putative driver genes does not place UGT1A1 among them
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)).

What the paediatric literature does contain is the same pharmacogenomic role.
In 25 Japanese children with leukaemia who developed chemotherapy-induced
unconjugated hyperbilirubinaemia, 22 carried biallelic UGT1A1 variants
(\*6/\*6, \*6/\*28 or \*28/\*28) against none of 25 matched non-hyperbilirubinaemic
controls, and the authors drew a directly management-changing conclusion —
chemotherapy need not be stopped in these children when there is no liver
dysfunction ([PMID:27057738](https://pubmed.ncbi.nlm.nih.gov/27057738/)).
Confidence is `low`: one single-centre case-control study of fifty children,
with hyperbilirubinaemia rather than dose-limiting toxicity as the endpoint.
The class is `treatment` of the selection kind; note that paediatric reporting does not set
`pgx`, so it is not claiming even this.

## Events

### pgx — mixed (high)

Groups: adult_solid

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
- A second oncology drug, independently: UGT1A1 is the dominant elimination
  route for belinostat ([PMID:23382909](https://pubmed.ncbi.nlm.nih.gov/23382909/)),
  \*28 and \*60 carriers show higher exposure and more grade 3–4
  thrombocytopenia, and the FDA label already carries a \*28 dose adjustment
  ([PMID:26313268](https://pubmed.ncbi.nlm.nih.gov/26313268/)).
- And in children: biallelic \*6/\*28 genotypes explain chemotherapy-induced
  unconjugated hyperbilirubinaemia in paediatric leukaemia, with a management
  consequence ([PMID:27057738](https://pubmed.ncbi.nlm.nih.gov/27057738/)).

**Refuting — of the panel's ability to make the call, not of the biology**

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
([dbSNP rs8175347](https://www.ncbi.nlm.nih.gov/snp/rs8175347)). The
eight-technology comparison also found that array-based PharmacoScan does not
ascertain the (TA)8 genotype common in African populations
([PMID:32019188](https://pubmed.ncbi.nlm.nih.gov/32019188/)), and the later
940-sample CLIA study put 2.77% of its 7.8% correction rate down to miscalling
\*37 ([PMID:41906410](https://pubmed.ncbi.nlm.nih.gov/41906410/)). A short-read
WGS driver pipeline is not among the technologies anyone has validated for this
call. The direction is `mixed` for that reason alone: the claim is right, the
assay is the open question.

### expression — untested (moderate)

Groups: adult_solid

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
event. `expression` was introduced for UGT1A1 only in v3.0.0; it is
new and unevaluated.

### hotspot — untested (moderate)

Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

No recurrent somatic hotspot has been described in UGT1A1 in any tumour type.
`UGT1A1[Title] AND (somatic OR driver OR oncogene)[Title]` returns zero
records, as does the MeSH-mapped `UGT1A1 AND somatic driver mutation AND
cancer genome`, and CACAO carries no UGT1A1 entry of any kind. This is absence
of evidence, recorded as such.

### missense — refuting (moderate)

Groups: paediatric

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
  ([PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/)), and it is the
  commonest biallelic genotype behind chemotherapy-induced hyperbilirubinaemia
  in Japanese children with leukaemia
  ([PMID:27057738](https://pubmed.ncbi.nlm.nih.gov/27057738/)).

A `missense` hit on UGT1A1 in a tumour-only or
poorly-subtracted-germline context is therefore far more likely to be a common
PGX genotype surfacing as a "driver" than anything oncogenic. Direction
recorded as refuting: the published functional work on UGT1A1 missense
variants argues positively for a pharmacogenetic interpretation and against a
driver one.

### truncating — untested (moderate)

Groups: paediatric

**Supporting**

- None.

**Refuting**

- None found in a cancer context.

Loss-of-function UGT1A1 alleles are well described — biallelic loss causes
Crigler-Najjar syndrome, and a mouse model of a one-base `Ugt1a` deletion has
been corrected by CRISPR
([PMID:38094199](https://pubmed.ncbi.nlm.nih.gov/38094199/)) — but that is a
germline inborn error of bilirubin metabolism, **not a cancer predisposition
syndrome and therefore not a `germline` class**. No paper reports somatic
truncation of UGT1A1 as a driver event. Note also the direction mismatch: the
panel's class for UGT1A1 is ONCO, yet the flags set are nonsense and splice,
which are loss-of-function events. Nothing resolves that, because there is no
literature either way.

### disruption — untested (moderate)

Groups: paediatric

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

Groups: paediatric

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

Aliases re-read from NCBI Gene GeneID:54658 on 2026-12-08 and cross-checked
against HGNC:12530; unchanged from the previous review and all seven belong to
UGT1A1 at 2q37.1. "Checked, empty" is a result and is recorded as one.

| Query | Yield |
| --- | --- |
| `UGT1A1[Title] AND irinotecan[Title] AND toxicity[Title]` | 45 — all germline PGX; nothing somatic |
| `UGT1A1[Title] AND (somatic OR driver OR oncogene)[Title]` | 0 — checked, empty |
| `UGT1A1[Title] AND (nilotinib OR leukemia OR lymphoma OR pazopanib)[Title]` | 35, run 2026-12-08 — the haematological PGX literature, including the belinostat work. **Checked, and not empty.** |
| `belinostat[Title] AND UGT1A1[Title]` | 6, run 2026-12-08 — the two cited here plus four further PK papers |
| `UGT1A1[Title] AND expression[Title] AND (resistance OR tumor OR cancer)[Title]` | 7 — drug-metabolism and biomarker papers only |
| `UGT1A1[Title] AND SN-38[Title] AND glucuronidation[Title]` | 11 — pharmacology |
| `UGT1A1[Title] AND (sequencing OR genotyping)[Title] AND repeat[Title]` | 3 — assay-concordance papers, used above |
| `BILIQTL1[Title]` | 0 — PubMed drops the term entirely; checked, empty |
| `GNT1[Title] OR HUG-BR1[Title]` | 8 — none about UGT1A1 in cancer; `GNT1` also denotes MGAT1, a different gene |
| `(GNT1 OR HUG-BR1 OR UGT1 OR UDPGT)[Title] AND (cancer OR tumor OR carcinoma)[Title]` | 3 — germline UGT1-locus association studies, no driver claim |
| `UGT1A[Title] AND (driver OR somatic OR oncogene OR amplification)[Title]` | 1 — a mouse Crigler-Najjar gene-editing paper, not cancer |
| `UGT1A1 AND somatic driver mutation AND cancer genome` (no `[Title]`, MeSH-mapped) | 0 — checked, empty |

`UDPGT`, `UDPGT 1-1` and `UGT1` are shared across the whole UGT1A family and
return family-level pharmacology; none of it bears on driver status.

## Sources

Publications 1–12 were resolved through PubMed on 2026-12-04 and are carried
over unchanged; 13–15 were resolved in this session on 2026-12-08, as were the
NCBI Gene aliases (GeneID:54658) and the HGNC record. The dbSNP record was
fetched on 2026-12-04; database content can change under a stable URL.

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
| 13 | Effects of UGT1A1 genotype on the pharmacokinetics, pharmacodynamics, and toxicities of belinostat administered by 48-hour continuous infusion in patients with cancer. *J Clin Pharmacol* | 2016 | [PMID:26313268](https://pubmed.ncbi.nlm.nih.gov/26313268/) · [doi](https://doi.org/10.1002/jcph.625) |
| 14 | Glucuronidation by UGT1A1 is the dominant pathway of the metabolic disposition of belinostat in liver cancer patients. *PLoS One* | 2013 | [PMID:23382909](https://pubmed.ncbi.nlm.nih.gov/23382909/) · [doi](https://doi.org/10.1371/journal.pone.0054522) |
| 15 | Contribution of UGT1A1 variations to chemotherapy-induced unconjugated hyperbilirubinemia in pediatric leukemia patients. *Pediatr Res* | 2016 | [PMID:27057738](https://pubmed.ncbi.nlm.nih.gov/27057738/) · [doi](https://doi.org/10.1038/pr.2016.75) |
| 16 | NCBI Gene — UGT1A1, GeneID:54658 | — | [ncbi.nlm.nih.gov/gene/54658](https://www.ncbi.nlm.nih.gov/gene/54658) |
| 17 | NCBI dbSNP — rs8175347 (merged into rs3064744) | — | [ncbi.nlm.nih.gov/snp/rs8175347](https://www.ncbi.nlm.nih.gov/snp/rs8175347) |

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
  "aliases_source": "NCBI Gene GeneID:54658, re-read 2026-12-08 via E-utilities esummary (otheraliases), cross-checked against HGNC:12530 via rest.genenames.org the same date",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "UGT1A1 is a pharmacogenomic gene, not a cancer driver, and that is a complete case rather than a thin one: germline UGT1A1*28/*6 govern SN-38 clearance and irinotecan toxicity with a DPWG guideline rating genotyping essential, and the FDA belinostat label carries a *28 dose adjustment. The class is treatment of the selection kind; the six somatic events reported in paediatric cancers have no supporting publication, and no SNV event reported anywhere can call a promoter repeat-length polymorphism.",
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
        "colorectal carcinoma (irinotecan)",
        "any solid tumour treated with irinotecan"
      ],
      "note": "The class is treatment of the selection kind: germline UGT1A1*28/*6 govern SN-38 clearance and irinotecan toxicity across 38 studies and 6,742 cases, and the DPWG rates genotyping essential, so the genotype decides the dose the patient receives. No somatic driver class is supported and none is needed for the case to be complete."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "peripheral T-cell lymphoma (belinostat)"
      ],
      "note": "Reviewed rather than skipped, and not empty: belinostat, approved for peripheral T-cell lymphoma, is eliminated chiefly by UGT1A1, *28 and *60 carriers show higher exposure and more grade 3-4 thrombocytopenia, and the FDA label already recommends a *28 dose adjustment. The same selection-biomarker role as in solid tumours, through a different drug; confidence is moderate because the clinical dataset is one 25-patient phase I study."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "paediatric leukaemia (chemotherapy-induced hyperbilirubinaemia)"
      ],
      "note": "Paediatric reporting assigns ONCO with six somatic events and no somatic driver evidence exists for UGT1A1 in any setting. The only evidence-backed paediatric role is pharmacogenomic: biallelic *6/*28 genotypes explained chemotherapy-induced unconjugated hyperbilirubinaemia in 25 children with leukaemia against 25 controls, with a management consequence. Confidence is low because that is a single small single-centre case-control study."
    }
  ],
  "events": [
    {
      "event": "pgx",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:36443464",
        "PMID:29932297",
        "PMID:9789606",
        "PMID:26313268",
        "PMID:23382909",
        "PMID:27057738"
      ],
      "refuting": [
        "PMID:32019188",
        "PMID:41906410"
      ],
      "note": "The gene-drug association is not in dispute and now rests on two oncology drugs: irinotecan, with a DPWG guideline rating genotyping essential, and belinostat, whose FDA label carries a UGT1A1*28 dose adjustment. What is disputed is whether a sequencing assay can return the genotype at all: eight technologies gave discordant calls on this (TA)n repeat and a CLIA-validated fragment assay corrected array genotyping in 7.8% of 940 samples. The direction is mixed for the assay reason alone, not the biological one."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "New in the latest adult solid revision. Only relevant work is in-vitro methylation control of UGT1A1 in colon cancer lines affecting local SN-38 inactivation (PMID:20096102); no cohort has tested reporting it, and it is not a driver event."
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
      "note": "No recurrent somatic hotspot has been described in UGT1A1 in any tumour type, and CACAO carries no UGT1A1 entry of any kind. Title-restricted and MeSH-mapped driver searches both return zero records; this is absence of evidence, recorded as such."
    },
    {
      "event": "missense",
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:12485959",
        "PMID:36443464",
        "PMID:27057738"
      ],
      "note": "The functionally characterised UGT1A1 missense variants are germline pharmacogenetic alleles - G71R (*6), P229Q and Y486D reduce SN-38 glucuronidation to 47%, 52% and 5% of wild-type - and *6 is a routine dosing determinant in East Asian patients and children. A missense hit on UGT1A1 in a tumour-only context is far more likely to be a common PGX genotype surfacing as a driver than anything oncogenic."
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
      "note": "No paper reports somatic truncation of UGT1A1 as a driver event. Biallelic loss-of-function causes Crigler-Najjar syndrome, an inborn error of bilirubin metabolism and not a cancer predisposition syndrome, so it is not a germline class either. Note the direction mismatch: the panel class is ONCO while the flags set are loss-of-function."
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
      "note": "No structural-variant driver claim for UGT1A1. The 218 kb UGT1A tandem array with four shared exons (PMID:11434514) also makes breakend attribution to a single UGT1A gene unreliable."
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
      "note": "No report of recurrent UGT1A1 amplification in any tumour type was found."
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
    },
    {
      "id": "PMID:26313268",
      "type": "publication",
      "title": "Effects of UGT1A1 genotype on the pharmacokinetics, pharmacodynamics, and toxicities of belinostat administered by 48-hour continuous infusion in patients with cancer.",
      "journal": "Journal of clinical pharmacology",
      "year": 2016,
      "pmid": "26313268",
      "doi": "10.1002/jcph.625",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26313268/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23382909",
      "type": "publication",
      "title": "Glucuronidation by UGT1A1 is the dominant pathway of the metabolic disposition of belinostat in liver cancer patients.",
      "journal": "PloS one",
      "year": 2013,
      "pmid": "23382909",
      "doi": "10.1371/journal.pone.0054522",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23382909/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27057738",
      "type": "publication",
      "title": "Contribution of UGT1A1 variations to chemotherapy-induced unconjugated hyperbilirubinemia in pediatric leukemia patients.",
      "journal": "Pediatric research",
      "year": 2016,
      "pmid": "27057738",
      "doi": "10.1038/pr.2016.75",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27057738/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
