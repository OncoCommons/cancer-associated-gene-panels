# SLC34A2 — evidence as a cancer driver

SLC34A2 encodes **NaPi2b** (NaPi-IIb, NPTIIb, the MX35 ovarian antigen), the type IIb
sodium–phosphate cotransporter of lung, small intestine and other epithelia. It is not a
driver, and nothing in this review has changed that: where it appears in a driver event
it is the 5' partner of **SLC34A2–ROS1**, donating a promoter while ROS1 supplies the
oncogenic kinase. What it *is* is a validated therapeutic target. Anti-NaPi2b
antibody-drug conjugates have been through a 87-patient phase Ia in which every RECIST
response occurred in NaPi2b-high patients
([PMID:31540980](https://pubmed.ncbi.nlm.nih.gov/31540980/)) and a 95-patient randomised
phase II against pegylated liposomal doxorubicin in platinum-resistant ovarian cancer,
where the ADC roughly doubled the objective response rate
([PMID:29401246](https://pubmed.ncbi.nlm.nih.gov/29401246/)). That is `treatment` of
both the target and the selection kind, and it is why the verdict is `established`: the
empty driver column is the shape of this gene's case, not a gap in it. **The single most
important caveat for anyone reading a panel row: of the eight event types the seven
panels flag, not one is supported, two are the wrong sign, and the human knockout
phenotype is published and is a lung-mineralisation disease, not cancer.**

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from **NCBI Gene GeneID:10568** on 2026-12-08 via E-utilities `esummary`
(`otheraliases`: `NAPI-3B`, `NAPI-IIb`, `NPTIIb`, `NaPi2b`, `PULAM`); the record was
confirmed as *solute carrier family 34 member 2* at 4p15.2. `MX35` was added after the
ovarian literature kept using it for the same protein
([PMID:19300415](https://pubmed.ncbi.nlm.nih.gov/19300415/)).

Note that `PULAM` is not a cancer alias: it is the abbreviation for **pulmonary alveolar
microlithiasis**, the recessive disease caused by biallelic loss of this gene. That the
gene's own NCBI alias list names a non-neoplastic knockout phenotype is itself
informative.

| Query | Result |
| --- | --- |
| `SLC34A2[Title] AND ROS1[Title]` | 5 hits — the fusion literature. |
| `ROS1[Title] AND fusion[Title] AND lung[Title]` | 117 hits; the event is universally reported as a *ROS1* fusion. |
| `phosphotyrosine signaling[Title] AND oncogenic kinases[Title] AND lung cancer[Title]` | 1 hit — PMID:18083107, where SLC34A2-ROS1 was first described. |
| `SLC34A2[Title] AND (pulmonary alveolar microlithiasis OR mutations)[Title]` | 25 hits; this is where the gene's recurrent-variant literature actually lives, and it is a germline lung disease. |
| `NaPi2b[Title] AND ovarian[Title]` | 12 hits — **the drug-target literature**, including both clinical trials cited here. `SLC34A2[Title]` alone does not reach it. |
| `lifastuzumab vedotin[Title] AND ovarian[Title]` | 3 hits; the phase Ia and the randomised phase II. |
| `(NaPi-IIb[Title] OR NPTIIb[Title] OR NaPi2b[Title]) AND (cancer OR carcinoma OR tumor)[Title]` | 15 hits — almost entirely ADC-target and biomarker work. |
| `SLC34A2 AND germline AND cancer predisposition` (bare) | **1 hit**, a whole-exome screen of non-BRCA1/2 high-risk breast/ovarian families in which SLC34A2 appears only as an unvalidated candidate. No predisposition claim. **Checked, empty.** |
| `SLC34A2 AND (amplification OR copy number gain)` (bare) | 13 hits, none reporting SLC34A2 amplification as a driver. **Checked, empty.** |
| `SLC34A2 AND (leukemia OR lymphoma OR myeloma)` (bare) | 12 hits, and **every one is a false positive**: the queries match because ROS1 fusion papers also discuss *anaplastic lymphoma kinase*. No haematological SLC34A2 study exists. |
| `SLC34A2 AND (pediatric OR paediatric OR childhood) AND cancer` (bare) | 6 hits, none a paediatric tumour study of this gene. **Checked, empty.** |
| `NAPI-3B` | Checked, empty as a title term. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 7 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | Not annotated in the live OncoKB cancer gene list |
| MSK-IMPACT | absent | — | Not on the MSK-IMPACT column of the OncoKB list |
| MSK-IMPACT Heme | absent | — | Not on the MSK-HEME column of the OncoKB list |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | absent | — | Not on the FOUNDATION ONE HEME column of the OncoKB list |

## Gene class by cancer type

### Adult solid tumours — treatment, moderate confidence

**This is the whole case for the gene, and it is a complete one.**

NaPi2b is a lineage-restricted surface antigen expressed in 80–90% of epithelial ovarian
cancers and in lung adenocarcinoma, which makes it an ADC target. Lifastuzumab vedotin
(DNIB0600A), an anti-NaPi2b monoclonal conjugated to monomethyl auristatin E, was taken
into a phase Ia across 87 patients with NSCLC and platinum-resistant ovarian cancer: at
active doses partial responses were seen in 46% of ovarian patients, and **all RECIST
responses occurred in patients who were NaPi2b-high by IHC**
([PMID:31540980](https://pubmed.ncbi.nlm.nih.gov/31540980/)). It then went into the
first randomised comparison of an ADC against standard of care in ovarian cancer, 95
patients, lifastuzumab versus pegylated liposomal doxorubicin: objective response rate
34% versus 15% in the intent-to-treat population (P = 0.03) and 36% versus 14% in the
NaPi2b-high stratum (P = 0.02), with a non-significant PFS difference
([PMID:29401246](https://pubmed.ncbi.nlm.nih.gov/29401246/)). A second-generation
dolaflexin-based ADC against the same target followed
([PMID:33722858](https://pubmed.ncbi.nlm.nih.gov/33722858/)).

So the role is `treatment` of two kinds at once: NaPi2b is the **target**, and its level
is the **selection biomarker** used to pick who receives the drug. Confidence is
moderate rather than high for a specific reason — the biomarker does not work as cleanly
as the target does. The randomised study's NaPi2b-high stratum did not separate from the
intent-to-treat population, and the developers of the later ADC reported that a
protein-based assay "could not discern a statistically significant relationship between
NaPi2b expression and response"
([PMID:33722858](https://pubmed.ncbi.nlm.nih.gov/33722858/)). No NaPi2b-directed agent
is approved. Moderate is the honest grade, and under the skill's rule moderate is enough
for `established`.

The driver column is, separately, empty — and that is not a weakness in the case above.
SLC34A2 entered the cancer literature through phosphoproteomic profiling of 41 NSCLC
cell lines and over 150 NSCLC tumours, which identified novel ALK and ROS fusion
proteins ([PMID:18083107](https://pubmed.ncbi.nlm.nih.gov/18083107/)). The same fusion
has since been found in colorectal adenocarcinoma
([PMID:24296758](https://pubmed.ncbi.nlm.nih.gov/24296758/)) and is crizotinib-responsive
([PMID:28860822](https://pubmed.ncbi.nlm.nih.gov/28860822/)). In every one of these the
transforming element is the ROS1 kinase domain; SLC34A2 supplies a highly expressed
epithelial promoter. Inheriting a driver call from fusion annotation attributes ROS1's
oncogenicity to its promoter donor.

### Haematological — no class supported, low confidence

Searched and empty. The apparent hits are an artefact of ALK's full name expanding to
*anaplastic lymphoma kinase* in ROS1 fusion papers. Haematological curation
nonetheless calls SLC34A2 ONCO and asks for hotspot, missense and amplification
reporting in blood cancers, with no publication behind any of the three.

### Paediatric — no class supported, and the TSG call is contradicted

The human loss-of-function phenotype for this gene is known and it is not cancer.
Homozygous exonic SLC34A2 mutations — three frameshifts, a chain termination, an
amino-acid substitution, and a deletion spanning the minimal promoter and first exon —
cause **pulmonary alveolar microlithiasis**, a recessive monogenic disease with full
penetrance ([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/)), and a later
review confirms no systemic or neoplastic consequence has been reported
([PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/)). This is the standard
tumour-suppressor test and SLC34A2 fails it: humans who lack the gene entirely get
alveolar microlithiasis, not tumours.

The same fact settles the germline question. PAM is **not neoplastic**, so germline
SLC34A2 loss is not germline cancer predisposition and the class is not `germline`,
however many inherited variants the gene carries.

## Events

### amplification — untested (low)

Groups: adult_solid, haematological

**Supporting** — none. **Refuting** — none.

Nobody has reported SLC34A2 amplification as a driver event. Searched under the bare
symbol with amplification and copy-number terms — 13 hits, all of them about ROS1 or
XPR1 rather than SLC34A2 itself — and under the NaPi2b, NaPi-IIb and NPTIIb aliases:
checked, empty. The nearest relevant observation is a caution rather than a result: in
314 NSCLC cases, ROS1 gains/amplifications (37.8%) and deletions (25.1%) were mostly
chromosome 6 polysomy or monosomy, were heterogeneous within tumours, and had **no
impact on overall survival**
([PMID:26783962](https://pubmed.ncbi.nlm.nih.gov/26783962/)). Copy-number change at a
fusion-partner locus is usually chromosomal noise.

### expression — mixed (moderate)

Groups: adult_solid

**Supporting**

- Frequent PAX8-dependent over-expression of SLC34A2 in ovarian and uterine tumours creates a selective dependency on the phosphate exporter XPR1, across 851 cell lines and in patient-derived samples ([PMID:35437317](https://pubmed.ncbi.nlm.nih.gov/35437317/)).
- NaPi2b-high status by IHC was where every RECIST response to an anti-NaPi2b ADC fell in a phase Ia ([PMID:31540980](https://pubmed.ncbi.nlm.nih.gov/31540980/)).

**Refuting**

- In 175 lung adenocarcinomas, high SLC34A2 was found in about two-thirds of patients and **correlated with significantly better overall survival** ([PMID:28720066](https://pubmed.ncbi.nlm.nih.gov/28720066/)).
- SLC34A2/NaPi2b is explicitly a *lineage* antigen, expressed in lung and ovarian tumours and in the normal tissues they arise from; a protein-based biomarker assay could not discern a statistically significant relationship between NaPi2b expression and response ([PMID:33722858](https://pubmed.ncbi.nlm.nih.gov/33722858/)).
- Benign as well as well-differentiated malignant papillary serous ovarian tumours over-express NaPi2b, while poorly differentiated endometrioid tumours do not ([PMID:19300415](https://pubmed.ncbi.nlm.nih.gov/19300415/)).

Note what divides them: the supporting papers are about expression marking a *drug
vulnerability* — a dependency on a different gene, XPR1, or eligibility for an ADC — and
the refuting papers are about expression marking *tissue of origin and differentiation
state*. Neither makes it an oncogenic driver event, and in lung adenocarcinoma reporting
high SLC34A2 as one inverts the prognostic direction. `expression` under an
ONCO label says "this tumour is being driven"; the honest reading is "this tumour may be
eligible for an anti-NaPi2b agent".

### hotspot — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting** — none. **Refuting** — none.

No somatic hotspot exists in SLC34A2. The recurrent variants in this gene are germline
nulls causing a lung disease
([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/)), and SLC34A2 is not among
the 299 driver genes catalogued across 9,423 TCGA exomes
([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)).

### missense — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting** — none. **Refuting** — none.

Checked under SLC34A2, NaPi2b, NaPi-IIb and NPTIIb. No recurrent somatic missense
reported in an adult solid tumour, a blood cancer or a paediatric tumour.

### truncating — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting** — none found.

**Refuting**

- Six homozygous inactivating mutations across seven unrelated PAM patients — three frameshifts, one chain termination, one missense and one promoter/exon-1 deletion — produce calcium-phosphate microliths in the lungs, with full penetrance. The phenotype of losing SLC34A2 is a mineralisation disease, not a cancer ([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/)).
- A review of the NaPi-IIa/NaPi-IIb clinical genetics confirms biallelic SLC34A2 inactivation gives PAM, with no evidence of disturbed systemic phosphate homeostasis and no cancer association reported ([PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/)).

### disruption — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting** — none found.

**Refuting**

- Structural disruption is loss of function, and loss of function has a known non-neoplastic phenotype ([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/)).
- The structural event that *does* matter here is the SLC34A2–ROS1 rearrangement, where the reportable driver is ROS1 ([PMID:18083107](https://pubmed.ncbi.nlm.nih.gov/18083107/)).

A `disruption` flag on SLC34A2 is the most likely route by which a fusion
breakpoint gets attributed to the wrong gene.

### deletion — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting** — none found.

**Refuting** — one of the PAM alleles is a deletion spanning the minimal promoter and
first exon, i.e. a complete null, and the consequence is alveolar microlithiasis
([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/),
[PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/)).

### germline — refuting (moderate)

Groups: adult_solid

**Supporting** — none found.

**Refuting**

- The inherited SLC34A2 phenotype is pulmonary alveolar microlithiasis, a fully penetrant recessive **non-neoplastic** disease ([PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/)).
- No systemic or neoplastic consequence of biallelic SLC34A2 inactivation has been reported ([PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/)).

This is the error the skill warns about explicitly: an inherited disease that is not a
tumour syndrome is not germline cancer predisposition. `SLC34A2 AND germline AND cancer
predisposition` returns a single record, a whole-exome screen of non-BRCA1/2 high-risk
breast/ovarian families in which the gene appears as an unvalidated candidate — not a
predisposition claim. Germline reporting on this gene will surface PAM carriers.

## Sources

Resolved through PubMed on 2026-12-08 (PMID:31540980, PMID:29401246) and on 2026-12-04
for the sources carried forward. PMID:19300415 has no DOI in PubMed's record.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Global survey of phosphotyrosine signaling identifies oncogenic kinases in lung cancer. *Cell* | 2007 | [PMID:18083107](https://pubmed.ncbi.nlm.nih.gov/18083107/) · [doi](https://doi.org/10.1016/j.cell.2007.11.025) |
| 2 | ROS1 and ALK fusions in colorectal cancer, with evidence of intratumoral heterogeneity for molecular drivers. *Mol Cancer Res* | 2014 | [PMID:24296758](https://pubmed.ncbi.nlm.nih.gov/24296758/) · [doi](https://doi.org/10.1158/1541-7786.MCR-13-0479-T) |
| 3 | Response to crizotinib in a lung adenocarcinoma patient harboring a novel SLC34A2-ROS1 fusion variant. *Onco Targets Ther* | 2017 | [PMID:28860822](https://pubmed.ncbi.nlm.nih.gov/28860822/) · [doi](https://doi.org/10.2147/OTT.S136297) |
| 4 | ROS1 copy number alterations are frequent in non-small cell lung cancer. *Oncotarget* | 2016 | [PMID:26783962](https://pubmed.ncbi.nlm.nih.gov/26783962/) · [doi](https://doi.org/10.18632/oncotarget.6921) |
| 5 | Mutations in SLC34A2 cause pulmonary alveolar microlithiasis and are possibly associated with testicular microlithiasis. *Am J Hum Genet* | 2006 | [PMID:16960801](https://pubmed.ncbi.nlm.nih.gov/16960801/) · [doi](https://doi.org/10.1086/508263) |
| 6 | Clinical aspects of the phosphate transporters NaPi-IIa and NaPi-IIb: mutations and disease associations. *Pflugers Arch* | 2019 | [PMID:30542787](https://pubmed.ncbi.nlm.nih.gov/30542787/) · [doi](https://doi.org/10.1007/s00424-018-2246-5) |
| 7 | The Dolaflexin-based Antibody-Drug Conjugate XMT-1536 Targets the Solid Tumor Lineage Antigen SLC34A2/NaPi2b. *Mol Cancer Ther* | 2021 | [PMID:33722858](https://pubmed.ncbi.nlm.nih.gov/33722858/) · [doi](https://doi.org/10.1158/1535-7163.MCT-20-0183) |
| 8 | Phosphate dysregulation via the XPR1-KIDINS220 protein complex is a therapeutic vulnerability in ovarian cancer. *Nat Cancer* | 2022 | [PMID:35437317](https://pubmed.ncbi.nlm.nih.gov/35437317/) · [doi](https://doi.org/10.1038/s43018-022-00360-7) |
| 9 | The study of phosphate transporter NAPI2B expression in different histological types of epithelial ovarian cancer. *Exp Oncol* | 2009 | [PMID:19300415](https://pubmed.ncbi.nlm.nih.gov/19300415/) |
| 10 | High expression of SLC34A2 is a favorable prognostic marker in lung adenocarcinoma patients. *Tumour Biol* | 2017 | [PMID:28720066](https://pubmed.ncbi.nlm.nih.gov/28720066/) · [doi](https://doi.org/10.1177/1010428317720212) |
| 11 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 12 | Phase Ia Study of Anti-NaPi2b Antibody-Drug Conjugate Lifastuzumab Vedotin DNIB0600A in Patients with Non-Small Cell Lung Cancer and Platinum-Resistant Ovarian Cancer. *Clin Cancer Res* | 2020 | [PMID:31540980](https://pubmed.ncbi.nlm.nih.gov/31540980/) · [doi](https://doi.org/10.1158/1078-0432.CCR-18-3965) |
| 13 | Anti-NaPi2b antibody-drug conjugate lifastuzumab vedotin (DNIB0600A) compared with pegylated liposomal doxorubicin in patients with platinum-resistant ovarian cancer in a randomized, open-label, phase II study. *Ann Oncol* | 2018 | [PMID:29401246](https://pubmed.ncbi.nlm.nih.gov/29401246/) · [doi](https://doi.org/10.1093/annonc/mdy023) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SLC34A2",
  "hgnc_id": "HGNC:11020",
  "aliases": [
    "NaPi2b",
    "NAPI-IIb",
    "NAPI-3B",
    "NPTIIb",
    "PULAM",
    "MX35 antigen"
  ],
  "aliases_source": "NCBI Gene GeneID:10568, E-utilities esummary otheraliases, read 2026-12-08 (record confirmed as 'solute carrier family 34 member 2' at 4p15.2). MX35 added from the ovarian-antigen literature (PMID:19300415). PULAM is the abbreviation for pulmonary alveolar microlithiasis, the gene's non-neoplastic knockout phenotype, not a cancer alias.",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "SLC34A2 (NaPi2b) is established as cancer-associated on a therapeutic case, not a driver one: it is the target of anti-NaPi2b antibody-drug conjugates taken through a phase Ia in which every RECIST response fell in NaPi2b-high patients and a randomised phase II that doubled the response rate against pegylated liposomal doxorubicin in platinum-resistant ovarian cancer. No cohort calls it a driver - where it appears in a driver event it donates a promoter to SLC34A2-ROS1, where ROS1 is the oncogene - its high expression is a lineage antigen that predicts *better* survival in lung adenocarcinoma, and complete biallelic loss causes pulmonary alveolar microlithiasis, not cancer.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "ovarian carcinoma",
        "lung adenocarcinoma",
        "colorectal adenocarcinoma"
      ],
      "note": "Treatment of both the target and the selection kind: NaPi2b is the antigen anti-NaPi2b ADCs are built against, with a phase Ia in which all RECIST responses occurred in NaPi2b-high patients (PMID:31540980) and a randomised phase II giving an objective response rate of 34% versus 15% against pegylated liposomal doxorubicin (PMID:29401246). Held at moderate rather than high because no NaPi2b-directed agent is approved, the randomised PFS difference was not significant, and a protein-based assay could not relate NaPi2b expression to response (PMID:33722858). The evidence supports neither onco nor tsg for SLC34A2 itself - the only oncogenic event at this locus is the SLC34A2-ROS1 fusion, in which the oncogene is ROS1 (PMID:18083107, PMID:24296758)."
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
      "note": "Reviewed and empty: there is no haematological SLC34A2 literature at all, and searches that appear to return blood-cancer hits do so because 'ALK' expands to 'anaplastic lymphoma kinase' alongside ROS1. Haematological curation nonetheless calls SLC34A2 ONCO and asks for hotspot, missense and amplification reporting with no publication behind any of the three."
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
      "note": "Reviewed and empty, and the TSG call is contradicted: biallelic inactivating SLC34A2 mutations cause pulmonary alveolar microlithiasis, a fully penetrant recessive non-neoplastic disease with no reported cancer predisposition (PMID:16960801, PMID:30542787). Because that inherited phenotype is not a tumour syndrome, the class is not germline either, which is the point germline reporting here misses."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "haematological"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports SLC34A2 amplification as a driver event in any tumour type; searched under the bare symbol with amplification and copy-number terms (13 hits, all about ROS1 or XPR1) and under the NaPi2b, NaPi-IIb and NPTIIb aliases. Checked, empty. The related caution is PMID:26783962: copy-number change at a fusion locus is frequently chromosomal polysomy with no survival impact, and should not be mistaken for a focal driver amplification."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:35437317",
        "PMID:31540980"
      ],
      "refuting": [
        "PMID:28720066",
        "PMID:33722858",
        "PMID:19300415"
      ],
      "note": "High SLC34A2 is real and therapeutically meaningful - it creates an XPR1 dependency (PMID:35437317) and NaPi2b-high is where every ADC response fell in phase Ia (PMID:31540980) - but it is not a driver signal: it is a lineage antigen shared with the normal tissue of origin, benign serous ovarian tumours over-express it, and in 175 lung adenocarcinomas high SLC34A2 correlated with significantly *better* overall survival. A panel that reports high SLC34A2 as an oncogenic event reports it with the wrong sign in lung adenocarcinoma; the honest reading is eligibility for an anti-NaPi2b agent."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No hotspot has been described in SLC34A2 in any malignancy. The recurrent variants in this gene are the germline loss-of-function alleles of pulmonary alveolar microlithiasis (PMID:16960801), which are not somatic and not oncogenic. SLC34A2 is not among the drivers catalogued in PMID:29625053."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reports recurrent somatic SLC34A2 missense in an adult solid tumour, a blood cancer or a paediatric tumour. Checked, empty under SLC34A2, NaPi2b, NaPi-IIb and NPTIIb."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16960801",
        "PMID:30542787"
      ],
      "note": "Truncating SLC34A2 variants are the best-characterised variant class in this gene and their phenotype is known: three frameshifts and a chain termination among six homozygous mutations in seven unrelated patients, causing pulmonary alveolar microlithiasis - a fully penetrant recessive lung disease, not a cancer. Complete loss of SLC34A2 function does not transform cells, so a truncating variant is not a tumour-suppressor driver event."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16960801",
        "PMID:18083107"
      ],
      "note": "Two distinct problems. Structural disruption of SLC34A2 is loss of function, and biallelic loss of function causes a non-neoplastic disease (PMID:16960801). The one structural event at this locus that does matter in cancer is the SLC34A2-ROS1 rearrangement (PMID:18083107), where the reportable driver is ROS1 - a disruption flag on SLC34A2 that fired on that breakpoint would attribute the event to the wrong gene."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16960801",
        "PMID:30542787"
      ],
      "note": "One of the six PAM-causing alleles is a deletion spanning the minimal promoter and first exon - a true null - and the resulting disease is alveolar microlithiasis, not malignancy."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:16960801",
        "PMID:30542787"
      ],
      "note": "The inherited SLC34A2 phenotype is pulmonary alveolar microlithiasis, a fully penetrant recessive disease that is not neoplastic, and no systemic or malignant consequence of biallelic inactivation has been reported. An inherited disease that is not a tumour syndrome is not germline cancer predisposition, so germline reporting on this gene will surface PAM carriers rather than cancer risk. The single record returned by a germline-predisposition search is a whole-exome screen in which SLC34A2 appears only as an unvalidated candidate."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 7 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries",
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
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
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
      "status": "absent",
      "role": "",
      "detail": "Not annotated in the live OncoKB cancer gene list",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "Not on the MSK-IMPACT column of the OncoKB list",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "Not on the MSK-HEME column of the OncoKB list",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "Not on the FOUNDATION ONE HEME column of the OncoKB list",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:18083107",
      "type": "publication",
      "title": "Global survey of phosphotyrosine signaling identifies oncogenic kinases in lung cancer.",
      "journal": "Cell",
      "year": 2007,
      "pmid": "18083107",
      "doi": "10.1016/j.cell.2007.11.025",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18083107/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24296758",
      "type": "publication",
      "title": "ROS1 and ALK fusions in colorectal cancer, with evidence of intratumoral heterogeneity for molecular drivers.",
      "journal": "Molecular cancer research",
      "year": 2014,
      "pmid": "24296758",
      "doi": "10.1158/1541-7786.MCR-13-0479-T",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24296758/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28860822",
      "type": "publication",
      "title": "Response to crizotinib in a lung adenocarcinoma patient harboring a novel SLC34A2-ROS1 fusion variant.",
      "journal": "OncoTargets and therapy",
      "year": 2017,
      "pmid": "28860822",
      "doi": "10.2147/OTT.S136297",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28860822/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26783962",
      "type": "publication",
      "title": "ROS1 copy number alterations are frequent in non-small cell lung cancer.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "26783962",
      "doi": "10.18632/oncotarget.6921",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26783962/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:16960801",
      "type": "publication",
      "title": "Mutations in SLC34A2 cause pulmonary alveolar microlithiasis and are possibly associated with testicular microlithiasis.",
      "journal": "American journal of human genetics",
      "year": 2006,
      "pmid": "16960801",
      "doi": "10.1086/508263",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16960801/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30542787",
      "type": "publication",
      "title": "Clinical aspects of the phosphate transporters NaPi-IIa and NaPi-IIb: mutations and disease associations.",
      "journal": "Pflugers Archiv : European journal of physiology",
      "year": 2019,
      "pmid": "30542787",
      "doi": "10.1007/s00424-018-2246-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30542787/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33722858",
      "type": "publication",
      "title": "The Dolaflexin-based Antibody-Drug Conjugate XMT-1536 Targets the Solid Tumor Lineage Antigen SLC34A2/NaPi2b.",
      "journal": "Molecular cancer therapeutics",
      "year": 2021,
      "pmid": "33722858",
      "doi": "10.1158/1535-7163.MCT-20-0183",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33722858/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35437317",
      "type": "publication",
      "title": "Phosphate dysregulation via the XPR1-KIDINS220 protein complex is a therapeutic vulnerability in ovarian cancer.",
      "journal": "Nature cancer",
      "year": 2022,
      "pmid": "35437317",
      "doi": "10.1038/s43018-022-00360-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35437317/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:19300415",
      "type": "publication",
      "title": "The study of phosphate transporter NAPI2B expression in different histological types of epithelial ovarian cancer.",
      "journal": "Experimental oncology",
      "year": 2009,
      "pmid": "19300415",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19300415/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28720066",
      "type": "publication",
      "title": "High expression of SLC34A2 is a favorable prognostic marker in lung adenocarcinoma patients.",
      "journal": "Tumour biology",
      "year": 2017,
      "pmid": "28720066",
      "doi": "10.1177/1010428317720212",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28720066/",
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
      "id": "PMID:31540980",
      "type": "publication",
      "title": "Phase Ia Study of Anti-NaPi2b Antibody-Drug Conjugate Lifastuzumab Vedotin DNIB0600A in Patients with Non-Small Cell Lung Cancer and Platinum-Resistant Ovarian Cancer.",
      "journal": "Clinical cancer research",
      "year": 2020,
      "pmid": "31540980",
      "doi": "10.1158/1078-0432.CCR-18-3965",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31540980/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29401246",
      "type": "publication",
      "title": "Anti-NaPi2b antibody-drug conjugate lifastuzumab vedotin (DNIB0600A) compared with pegylated liposomal doxorubicin in patients with platinum-resistant ovarian cancer in a randomized, open-label, phase II study.",
      "journal": "Annals of oncology",
      "year": 2018,
      "pmid": "29401246",
      "doi": "10.1093/annonc/mdy023",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29401246/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
