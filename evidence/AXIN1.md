# AXIN1 — evidence as a cancer driver

AXIN1 (axin 1, HGNC:903, 16p13.3) is the scaffold of the β-catenin destruction
complex, the negative regulator that APC and GSK3β work through. Its cancer role
is loss of function and it is well established: inactivating AXIN1 mutations were
found in hepatocellular carcinoma lines and primary tumours in which CTNNB1 was
wild type, and restoring AXIN1 killed the cells
([PMID:10700176](https://pubmed.ncbi.nlm.nih.gov/10700176/)); conditional deletion
of Axin1 in adult mouse liver produced HCC in 5 of 9 animals
([PMID:22960659](https://pubmed.ncbi.nlm.nih.gov/22960659/)). The
tumour-suppressor call is right. Two things complicate the picture and both
belong in a reporting decision. A 2024 functional screen of 80 tumour-associated
AXIN1 **missense** variants found only 18 disrupted β-catenin regulation and
concluded the majority are passengers
([PMID:38359148](https://pubmed.ncbi.nlm.nih.gov/38359148/)), so missense
reporting for AXIN1 is a claim the literature actively qualifies. And the one published
report of large structural AXIN1 **deletions** in a paediatric tumour found the
same deletions at the same frequency in normal brain and attributed them to
RT-PCR artefact ([PMID:12555076](https://pubmed.ncbi.nlm.nih.gov/12555076/)).
Do not read this file across to AXIN2: that is a different gene with a different
tumour spectrum and a real germline syndrome, and it has its own file.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | TSG | Tumor_Suppressor; 2 of 7 entries reach the threshold, best 5 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 17 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — TSG, high confidence

The founding observation is clean. Among HCC cell lines and primary tumours
*without* CTNNB1 mutations, AXIN1 mutations were found in 3 of 4 lines and in 5 of
87 primary tumours, the mutant lines showed increased β-catenin–TCF DNA binding,
and adenoviral transfer of wild-type AXIN1 induced apoptosis in cells that had
accumulated β-catenin ([PMID:10700176](https://pubmed.ncbi.nlm.nih.gov/10700176/)). A second series put AXIN1 mutations in 9.6%
of HCCs, with loss of heterozygosity at the AXIN1 locus in 4 of 5 informative
mutant tumours — the two-hit pattern a tumour suppressor is supposed to show
([PMID:12101426](https://pubmed.ncbi.nlm.nih.gov/12101426/)). Mouse genetics closes the loop: conditional disruption of Axin1 in
adult liver produced tumours with HCC histology in 5 of 9 mice after a year
([PMID:22960659](https://pubmed.ncbi.nlm.nih.gov/22960659/)). Point mutations are also reported in colorectal cancer
([PMID:14566817](https://pubmed.ncbi.nlm.nih.gov/14566817/)) and in advanced prostate cancer ([PMID:18514389](https://pubmed.ncbi.nlm.nih.gov/18514389/)).

Two qualifications matter for reporting rather than for the class. First, AXIN1
mutations do not behave like CTNNB1 mutations: they produce generally *lower*
Wnt/β-catenin activity, and premature 5′ stop codons are translated around rather
than silenced, yielding N-terminally truncated protein with partial suppressor
activity ([PMID:41550750](https://pubmed.ncbi.nlm.nih.gov/41550750/)). Second, **germline** and
**amplification** reporting has no support at all — `AXIN1[Title] AND germline[Title]`
returns a single paper about DNA methylation in a twin with a caudal duplication
anomaly, and there is no cancer predisposition syndrome for this gene. A related
but separate finding worth noting: AXIN1 frameshift loss was
the mechanism of acquired resistance to porcupine (WNT) inhibition in RSPO3-fusion
colorectal cancer cells ([PMID:28100566](https://pubmed.ncbi.nlm.nih.gov/28100566/)), which is a resistance-determinant role in
an investigational setting rather than an established `treatment` class.

### Haematological — no driver role found, low confidence

Reviewed, with a negative result. No panel in this repository lists AXIN1 in the
haematological group, and `AXIN1[Title] AND (leukemia OR leukaemia OR lymphoma OR
myeloma OR myelodysplastic)[Title]` returns **zero** records; the alias searches
add nothing. This is recorded as `assessed: true` with class `none` rather than
as an unreviewed gap: the search was run and came back empty, which is a
different statement from not having looked. Confidence is low because absence in
title-restricted searching is weaker evidence than a cohort reporting absence.

### Paediatric — TSG, moderate confidence

Hepatoblastoma carries the clearest paediatric signal: AXIN1 mutations in 2 of 27
hepatoblastomas (7.4%), alongside CTNNB1 mutations in 70% of the same series
([PMID:12101426](https://pubmed.ncbi.nlm.nih.gov/12101426/)). Medulloblastoma is the other paediatric tumour where AXIN1 has been
looked at, and the result is weak and instructive. Screening 39 sporadic
cerebellar medulloblastomas found AXIN1 missense mutations in two tumours; the
same study found "large deletions" by RT-PCR in 5 of 12 medulloblastomas and then
found them in 6 of 12 **normal brain** samples, concluding they were probably
RT-PCR artefacts arising from the gene's inverted repeat structure ([PMID:12555076](https://pubmed.ncbi.nlm.nih.gov/12555076/)).

So the paediatric TSG call is supported, mainly by hepatoblastoma, at moderate
confidence — but structural and deletion reporting makes the exact claims the
medulloblastoma study argued against, and a large AXIN1 deletion call should not
be taken at face value without orthogonal confirmation.

## Events

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

The closest thing to positional structure is domain-level clustering: the
variants that matter functionally fall in the GSK3β, β-catenin and RGS/APC
interaction domains ([PMID:38359148](https://pubmed.ncbi.nlm.nih.gov/38359148/)). That is a domain argument, not a hotspot.

### missense — mixed (high)

Groups: adult_solid, paediatric

**Supporting**

- 18 of 80 tumour-associated AXIN1 missense variants significantly affected β-catenin signalling, with loss of the corresponding domain interaction confirmed by co-immunoprecipitation — [PMID:38359148](https://pubmed.ncbi.nlm.nih.gov/38359148/)
- Seven missense mutations among nine AXIN1 mutations in HCC and hepatoblastoma, with LOH at the locus in 4 of 5 informative cases — [PMID:12101426](https://pubmed.ncbi.nlm.nih.gov/12101426/)

**Refuting**

- The same screen states plainly that **the majority are passenger mutations**, and that most colorectal and liver cancers carrying AXIN1 missense variants also mutate APC or CTNNB1 — [PMID:38359148](https://pubmed.ncbi.nlm.nih.gov/38359148/)
- Only 2 of 39 sporadic cerebellar medulloblastomas carried AXIN1 missense mutations, both in exon 1, with no functional follow-up — [PMID:12555076](https://pubmed.ncbi.nlm.nih.gov/12555076/)

This is the most actionable finding in the file. Missense reporting is
widespread, and the best available functional data say a bare AXIN1 missense
variant should not be reported as a driver without checking it against the
annotated set in [PMID:38359148](https://pubmed.ncbi.nlm.nih.gov/38359148/) or against co-occurring APC/CTNNB1 status.

### truncating — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- AXIN1 mutations in CTNNB1-wild-type HCC lines and primary tumours, with increased nuclear β-catenin–TCF DNA binding and apoptosis on restoring wild-type AXIN1 — [PMID:10700176](https://pubmed.ncbi.nlm.nih.gov/10700176/)
- All AXIN1-truncating mutations at least partially impair β-catenin regulation; longer truncated proteins retain more function — [PMID:38359148](https://pubmed.ncbi.nlm.nih.gov/38359148/)
- Conditional Axin1 deletion in adult mouse liver produced HCC in 5 of 9 mice at one year — [PMID:22960659](https://pubmed.ncbi.nlm.nih.gov/22960659/)

**Refuting**

- None found.

A nuance rather than a refutation: HCC-associated premature 5′ stop codons do
not yield knockouts but drive alternative translation of N-terminally truncated
AXIN1 with partial suppressor activity, and AXIN1-mutant cells show lower
Wnt/β-catenin output than CTNNB1-mutant cells while retaining higher YAP/TAZ
activity ([PMID:41550750](https://pubmed.ncbi.nlm.nih.gov/41550750/)).

### disruption — refuting (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- Large AXIN1 deletions detected by RT-PCR in 5/12 medulloblastomas were present in 6/12 normal brain samples and are probably stem-loop RT-PCR artefacts — [PMID:12555076](https://pubmed.ncbi.nlm.nih.gov/12555076/)

This does not mean structural AXIN1 events cannot occur — AXIN1 is a
tumour suppressor and the frameshift deletions that conferred WNT-inhibitor
resistance in colorectal cells were real ([PMID:28100566](https://pubmed.ncbi.nlm.nih.gov/28100566/)) — but it does mean the
historical literature on AXIN1 structural deletion is contaminated, and a
disruption call deserves orthogonal confirmation.

### deletion — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- LOH at the AXIN1 locus in 4 of 5 informative AXIN1-mutant HCCs, supporting a tumour suppressor function — [PMID:12101426](https://pubmed.ncbi.nlm.nih.gov/12101426/)

**Refuting**

- AXIN1 LOH in 11/15 (73%) GEJ adenocarcinomas with nuclear β-catenin **and** 10/13 (77%) with membranous β-catenin, with AXIN1 protein still expressed in all tumours — loss of the locus is not driving Wnt activation — [PMID:14970870](https://pubmed.ncbi.nlm.nih.gov/14970870/)

Note what the refuting study actually shows: 16p LOH is common and
non-specific, so an AXIN1 deletion call that rests on allelic imbalance rather
than on homozygous loss carries little interpretive weight.

### amplification — untested (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

### germline — untested (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

The germline Wnt-pathway predisposition genes are APC and, far more rarely,
AXIN2 ([PMID:15042511](https://pubmed.ncbi.nlm.nih.gov/15042511/)) — not AXIN1. This is exactly the paralogue read-across the
review was asked to watch for, and the AXIN2 file should be read for that claim
instead.

## Evidence against

Searched deliberately, and this gene rewards it. `AXIN1[Title] AND (passenger
OR artefact OR reappraisal OR "not a driver")[Title]` returns nothing, but three
substantive counter-results surfaced from the ordinary searches and all three are
cited above: the systematic finding that **most** tumour-associated AXIN1 missense
variants are passengers ([PMID:38359148](https://pubmed.ncbi.nlm.nih.gov/38359148/)); the demonstration that reported large
AXIN1 deletions in medulloblastoma are present equally in normal brain and are
probably RT-PCR artefacts ([PMID:12555076](https://pubmed.ncbi.nlm.nih.gov/12555076/)); and the GEJ adenocarcinoma series showing
AXIN1 LOH in ~75% of tumours irrespective of β-catenin localisation, with no
AXIN1 mutations and retained AXIN1 protein ([PMID:14970870](https://pubmed.ncbi.nlm.nih.gov/14970870/)).

Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is a live concern for AXIN1 — it is a long gene — but
the core evidence is not frequency. It is CTNNB1-mutation exclusivity, two-hit
LOH, a rescue experiment, and a conditional mouse knockout that gets liver
tumours. None of those is produced by a background mutation-rate artefact.

The net effect is to narrow the claim rather than overturn it: AXIN1 truncating
loss in liver tumours is solid; AXIN1 missense, deletion and structural calls
need annotation or confirmation before they are reported as drivers.

**Aliases searched.** NCBI Gene GeneID:8312 lists AXIN, CMDOH and PPP1R49. The bare symbol **AXIN** is
the hazard here, because in the older literature it is used for both AXIN1 and —
loosely — for the family; every hit was checked for which paralogue it concerned
before use, and no AXIN2 paper was carried into this file.

| Alias | Searched | Yield |
| --- | --- | --- |
| AXIN | `AXIN[Title]` with tumour terms | Older HCC and medulloblastoma literature, already captured under AXIN1. Papers about AXIN2/conductin were excluded. |
| Axin1 (lower case) | `Axin1[Title]` | Mouse genetics, including the conditional liver knockout ({p22960659}). |
| CMDOH | `CMDOH[Title]` | Nothing — the symbol refers to a caudal duplication phenotype, not cancer. |
| PPP1R49 | `PPP1R49[Title]` | Nothing. |
| conductin | checked, not cited | `conductin` is AXIN2, not AXIN1. All hits routed to the AXIN2 review. |

## Sources

Every publication below was resolved through PubMed E-utilities on 2026-12-08 and its title, journal, year and DOI copied from the API response.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | AXIN1 mutations in hepatocellular carcinomas, and growth suppression in cancer cells by virus-mediated transfer of AXIN1. *Nature genetics* | 2000 | [PMID:10700176](https://pubmed.ncbi.nlm.nih.gov/10700176/) · [doi](https://doi.org/10.1038/73448) |
| 2 | Mutational spectrum of beta-catenin, AXIN1, and AXIN2 in hepatocellular carcinomas and hepatoblastomas. *Oncogene* | 2002 | [PMID:12101426](https://pubmed.ncbi.nlm.nih.gov/12101426/) · [doi](https://doi.org/10.1038/sj.onc.1205591) |
| 3 | Analysis of Tumor-Associated AXIN1 Missense Mutations Identifies Variants That Activate β-Catenin Signaling. *Cancer research* | 2024 | [PMID:38359148](https://pubmed.ncbi.nlm.nih.gov/38359148/) · [doi](https://doi.org/10.1158/0008-5472.CAN-23-2268) |
| 4 | Hepatocellular carcinoma-linked AXIN1 mutations drive low Wnt/β-catenin activity enabling niche-independent growth and YAP/TAZ signaling. *iScience* | 2026 | [PMID:41550750](https://pubmed.ncbi.nlm.nih.gov/41550750/) · [doi](https://doi.org/10.1016/j.isci.2025.114501) |
| 5 | Conditional disruption of Axin1 leads to development of liver tumors in mice. *Gastroenterology* | 2012 | [PMID:22960659](https://pubmed.ncbi.nlm.nih.gov/22960659/) · [doi](https://doi.org/10.1053/j.gastro.2012.08.047) |
| 6 | AXIN1 mutations but not deletions in cerebellar medulloblastomas. *Oncogene* | 2003 | [PMID:12555076](https://pubmed.ncbi.nlm.nih.gov/12555076/) · [doi](https://doi.org/10.1038/sj.onc.1206156) |
| 7 | Frequent loss of the AXIN1 locus but absence of AXIN1 gene mutations in adenocarcinomas of the gastro-oesophageal junction with nuclear beta-catenin expression. *British journal of cancer* | 2004 | [PMID:14970870](https://pubmed.ncbi.nlm.nih.gov/14970870/) · [doi](https://doi.org/10.1038/sj.bjc.6601589) |
| 8 | Detection of point mutations of the Axin1 gene in colorectal cancers. *International journal of cancer* | 2003 | [PMID:14566817](https://pubmed.ncbi.nlm.nih.gov/14566817/) · [doi](https://doi.org/10.1002/ijc.11435) |
| 9 | Mutations in the AXIN1 gene in advanced prostate cancer. *European urology* | 2009 | [PMID:18514389](https://pubmed.ncbi.nlm.nih.gov/18514389/) · [doi](https://doi.org/10.1016/j.eururo.2008.05.029) |
| 10 | Loss of AXIN1 drives acquired resistance to WNT pathway blockade in colorectal cancer cells carrying RSPO3 fusions. *EMBO molecular medicine* | 2017 | [PMID:28100566](https://pubmed.ncbi.nlm.nih.gov/28100566/) · [doi](https://doi.org/10.15252/emmm.201606773) |
| 11 | Mutations in AXIN2 cause familial tooth agenesis and predispose to colorectal cancer. *American journal of human genetics* | 2004 | [PMID:15042511](https://pubmed.ncbi.nlm.nih.gov/15042511/) · [doi](https://doi.org/10.1086/386293) |
| 12 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AXIN1",
  "hgnc_id": "HGNC:903",
  "aliases": [
    "AXIN",
    "CMDOH",
    "PPP1R49",
    "Axin1",
    "axis inhibition protein 1"
  ],
  "aliases_source": "NCBI Gene GeneID:8312, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "AXIN1 is an established Wnt-pathway tumour suppressor, best evidenced in hepatocellular carcinoma and hepatoblastoma, where inactivating mutations with loss of the second allele stabilise β-catenin and conditional Axin1 deletion gives mice liver tumours. The two claims that do not hold are blanket missense reporting — a systematic functional study found most tumour-associated AXIN1 missense variants are passengers — and germline and amplification reporting, for which no literature exists.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "hepatocellular carcinoma",
        "colorectal cancer",
        "advanced prostate cancer"
      ],
      "note": "Inactivating mutation with LOH, mutual exclusivity with CTNNB1, a rescue experiment and a conditional mouse knockout that develops HCC; germline and amplification reporting has no literature behind it and is not reflected in this class."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Searched under the symbol and all aliases and found zero haematological AXIN1 records; no panel here lists it in this group, and the evidence supports no driver role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "hepatoblastoma",
        "medulloblastoma"
      ],
      "note": "Supported mainly by hepatoblastoma (2/27 tumours mutated); the medulloblastoma evidence is two missense variants in 39 tumours, and the large deletions once reported there were shown to occur equally in normal brain."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent AXIN1 hotspot codon is reported. The published mutations are scattered across the RGS/APC, GSK3β and β-catenin interaction domains and include missense, frameshift and insertion events, which is a loss-of-function spectrum rather than a hotspot. Nothing tests the claim directly."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:38359148",
        "PMID:12101426"
      ],
      "refuting": [
        "PMID:38359148",
        "PMID:12555076"
      ],
      "note": "Functional testing of 80 tumour-associated AXIN1 missense variants found 18 that significantly impaired β-catenin regulation, mostly by losing the binding partner of the mutated domain. The same study concluded that the majority of AXIN1 missense variants are passenger mutations, and noted that tumours carrying them usually also mutate APC or CTNNB1. An unannotated AXIN1 missense variant is therefore about as likely to be a passenger as a driver."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:10700176",
        "PMID:38359148",
        "PMID:22960659"
      ],
      "refuting": [],
      "note": "All AXIN1-truncating mutations were found to affect β-catenin regulation at least partially, with the effect scaling inversely with the length of protein retained. Inactivating AXIN1 mutations in CTNNB1-wild-type HCC increase β-catenin–TCF binding, and conditional Axin1 deletion in mouse liver produces HCC. The one caveat is that premature 5' stop codons are read through into N-terminally truncated protein rather than producing a null."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:12555076"
      ],
      "note": "The only published report of large structural AXIN1 deletions in tumours found them in 5 of 12 medulloblastomas and in 6 of 12 normal brain samples at the same frequency. The authors attributed them to RT-PCR errors caused by the inverted repeat sequences in the AXIN1 gene. Confidence is low because this is a single 2003 study using RT-PCR rather than modern structural variant calling."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:12101426"
      ],
      "refuting": [
        "PMID:14970870"
      ],
      "note": "Loss of heterozygosity at the AXIN1 locus accompanied AXIN1 mutation in 4 of 5 informative hepatocellular carcinomas, which is the second hit a tumour suppressor needs. Against that, gastro-oesophageal junction adenocarcinomas show AXIN1 LOH in roughly three-quarters of informative tumours regardless of whether β-catenin is nuclear, and the authors concluded AXIN1 locus loss is not what activates Wnt there."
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
      "note": "No publication reporting AXIN1 amplification as a cancer event was found under the symbol or any alias. AXIN1 is a negative regulator of Wnt signalling whose cancer role is entirely loss of function, so amplification would have to be argued, not assumed."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "`AXIN1[Title] AND germline[Title]` returns one record, about DNA methylation at AXIN1 in a twin discordant for a caudal duplication anomaly — not a cancer phenotype. No cancer predisposition syndrome, family study or case-control association has been published for germline AXIN1, so the claim is unsupported."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "TSG",
      "detail": "Tumor_Suppressor; 2 of 7 entries reach the threshold, best 5 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 17 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
      "url": "https://sigven.github.io/cpsr/articles/virtual_panels.html",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier2",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "role": "TSG",
      "detail": "Gene Type: TSG",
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
      "id": "PMID:10700176",
      "type": "publication",
      "title": "AXIN1 mutations in hepatocellular carcinomas, and growth suppression in cancer cells by virus-mediated transfer of AXIN1.",
      "journal": "Nature genetics",
      "year": 2000,
      "pmid": "10700176",
      "doi": "10.1038/73448",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10700176/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12101426",
      "type": "publication",
      "title": "Mutational spectrum of beta-catenin, AXIN1, and AXIN2 in hepatocellular carcinomas and hepatoblastomas.",
      "journal": "Oncogene",
      "year": 2002,
      "pmid": "12101426",
      "doi": "10.1038/sj.onc.1205591",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12101426/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38359148",
      "type": "publication",
      "title": "Analysis of Tumor-Associated AXIN1 Missense Mutations Identifies Variants That Activate β-Catenin Signaling.",
      "journal": "Cancer research",
      "year": 2024,
      "pmid": "38359148",
      "doi": "10.1158/0008-5472.CAN-23-2268",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38359148/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41550750",
      "type": "publication",
      "title": "Hepatocellular carcinoma-linked AXIN1 mutations drive low Wnt/β-catenin activity enabling niche-independent growth and YAP/TAZ signaling.",
      "journal": "iScience",
      "year": 2026,
      "pmid": "41550750",
      "doi": "10.1016/j.isci.2025.114501",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41550750/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22960659",
      "type": "publication",
      "title": "Conditional disruption of Axin1 leads to development of liver tumors in mice.",
      "journal": "Gastroenterology",
      "year": 2012,
      "pmid": "22960659",
      "doi": "10.1053/j.gastro.2012.08.047",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22960659/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12555076",
      "type": "publication",
      "title": "AXIN1 mutations but not deletions in cerebellar medulloblastomas.",
      "journal": "Oncogene",
      "year": 2003,
      "pmid": "12555076",
      "doi": "10.1038/sj.onc.1206156",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12555076/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:14970870",
      "type": "publication",
      "title": "Frequent loss of the AXIN1 locus but absence of AXIN1 gene mutations in adenocarcinomas of the gastro-oesophageal junction with nuclear beta-catenin expression.",
      "journal": "British journal of cancer",
      "year": 2004,
      "pmid": "14970870",
      "doi": "10.1038/sj.bjc.6601589",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14970870/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:14566817",
      "type": "publication",
      "title": "Detection of point mutations of the Axin1 gene in colorectal cancers.",
      "journal": "International journal of cancer",
      "year": 2003,
      "pmid": "14566817",
      "doi": "10.1002/ijc.11435",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14566817/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18514389",
      "type": "publication",
      "title": "Mutations in the AXIN1 gene in advanced prostate cancer.",
      "journal": "European urology",
      "year": 2009,
      "pmid": "18514389",
      "doi": "10.1016/j.eururo.2008.05.029",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18514389/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28100566",
      "type": "publication",
      "title": "Loss of AXIN1 drives acquired resistance to WNT pathway blockade in colorectal cancer cells carrying RSPO3 fusions.",
      "journal": "EMBO molecular medicine",
      "year": 2017,
      "pmid": "28100566",
      "doi": "10.15252/emmm.201606773",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28100566/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15042511",
      "type": "publication",
      "title": "Mutations in AXIN2 cause familial tooth agenesis and predispose to colorectal cancer.",
      "journal": "American journal of human genetics",
      "year": 2004,
      "pmid": "15042511",
      "doi": "10.1086/386293",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15042511/",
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
    }
  ]
}
```
