# BMPR1A — evidence as a cancer driver

BMPR1A (ALK3) is a type I bone morphogenetic protein receptor upstream of the SMAD pathway. Germline loss-of-function variants cause a substantial share of **juvenile polyposis syndrome** (JPS), an autosomal dominant hamartomatous polyposis with a real gastrointestinal cancer risk, and a contiguous germline deletion of BMPR1A together with its 10q23 neighbour PTEN causes the severe infantile form. The tumour-suppressor call is supported by the literature without qualification. A competing **ONCO** call in paediatric disease is not supported by anything found in this review: every mechanism described — truncating variants, missense variants that disrupt receptor function, whole-gene deletion, and second-hit LOH in polyp epithelium — is loss of function. The other thing worth attention is subtler: the second hit that has actually been measured in BMPR1A-related polyps is **copy-number-neutral** LOH, which is not among the reported events for this gene.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | ClinVar pathogenic: 112 locus/loci (c.-548_-268del, p.M1, p.M1, p.Y5, ...) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | listed | — | listed, no role assigned (on the germline panel's source list) |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — TSG + germline, high confidence

The germline case is settled and quantified. Germline BMPR1A variants were found in 10 of 26 (38%) SMAD4-negative JPS probands, with eight truncating and two missense alleles, and "almost all available component tumors from mutation-positive cases showed loss of heterozygosity in the BMPR1A region" ([PMID:11536076](https://pubmed.ncbi.nlm.nih.gov/11536076/)). In the largest systematic prevalence study, germline BMPR1A variants accounted for 20.8% of 77 JPS cases, with no mutations found in BMPR1B, BMPR2 or ACVR1 ([PMID:15235019](https://pubmed.ncbi.nlm.nih.gov/15235019/)). A 694-patient genotype–phenotype study (221 surveyed European patients plus 473 from the literature) reported cancer in 15% of JPS patients at median age 41, and in BMPR1A carriers specifically 88% of those cancers were colorectal and none were gastric ([PMID:32398773](https://pubmed.ncbi.nlm.nih.gov/32398773/)) — a clean organ-specific risk profile, and one that a recent review used to argue BMPR1A carriers need colorectal but not gastric surveillance ([PMID:37400896](https://pubmed.ncbi.nlm.nih.gov/37400896/)).

The somatic `tsg` half is supported by second-hit evidence rather than by sporadic driver cohorts, which is the normal shape for a predisposition gene. Five of nine BMPR1A-related juvenile polyps displayed LOH, predominantly in the epithelial compartment, which the authors state is "compatible with BMPR1A acting as a tumour suppressor gene" — and the LOH was **gene copy number neutral** ([PMID:26171675](https://pubmed.ncbi.nlm.nih.gov/26171675/)). A 2025 study of four families with non-truncating BMPR1A variants and a familial-colorectal-cancer-type-X-like phenotype found two-hit inactivation in tumours "by loss of heterozygosity or somatic point mutations", with mutational profiles resembling mismatch-repair-proficient colorectal tumours generally ([PMID:41023686](https://pubmed.ncbi.nlm.nih.gov/41023686/)). BMPR1A variants have also been reported in hereditary non-polyposis colorectal cancer without mismatch repair deficiency ([PMID:21640116](https://pubmed.ncbi.nlm.nih.gov/21640116/)) and in early-onset mismatch-repair-proficient colorectal cancer ([PMID:23057600](https://pubmed.ncbi.nlm.nih.gov/23057600/)), widening the phenotype beyond classical JPS.

What is **not** established is BMPR1A as a recurrently mutated somatic driver of sporadic adult solid tumours independent of a germline first hit. No such cohort was found. The `tsg` class is recorded because the two-hit mechanism is directly observed in carrier lesions, not because a pan-cancer scan calls it.

### Haematological — reviewed, nothing found (`none`, low confidence)

No panel in this repository lists BMPR1A in the haematological group, and the literature was searched rather than assumed. `(BMPR1A[Title] OR ALK3[Title])` combined with leukemia, lymphoma, myeloma and myeloid returns a single paper, and it is about myeloid-lineage *Bmpr1a* deletion altering macrophage differentiation and reducing mouse **prostate** cancer growth ([PMID:32318332](https://pubmed.ncbi.nlm.nih.gov/32318332/)) — a microenvironment experiment, not a haematological malignancy. The class is `none` at low confidence: reviewed and empty, in a group where no panel here makes a claim anyway.

### Paediatric — `germline`; the ONCO call is wrong (moderate confidence)

The paediatric presentation of BMPR1A is **juvenile polyposis of infancy**, and its cause is a contiguous germline deletion of PTEN and BMPR1A on 10q23: four unrelated children referred to two tertiary genetics units were each heterozygous for such a deletion, and the authors attribute the severity to cooperation between two **tumour-suppressor** genes ([PMID:16685657](https://pubmed.ncbi.nlm.nih.gov/16685657/)). The phenotype is severe — gastrointestinal bleeding, diarrhoea, exudative enteropathy and rectal prolapse ([PMID:37400896](https://pubmed.ncbi.nlm.nih.gov/37400896/)) — and is managed surgically ([PMID:23331837](https://pubmed.ncbi.nlm.nih.gov/23331837/)). The 10q23 deletion is not invariably associated with juvenile polyposis of infancy, so penetrance is incomplete ([PMID:16909400](https://pubmed.ncbi.nlm.nih.gov/16909400/)).

The paediatric events are `germline` and `deletion`, which is precisely the right pair for this biology, and the gene is labelled ONCO. **That label is not supported by anything in this literature.** Every published mechanism is loss of function: truncating alleles, function-disrupting missense alleles, whole-gene and contiguous deletions, and epithelial LOH as the second hit. An ONCO label changes how a driver caller weighs variants — it favours recurrent activating positions over loss-of-function events — so this is not a cosmetic disagreement. The class recorded for the paediatric group is `germline` alone, because no paediatric somatic cohort was found; `tsg` is the direction, but it is established in adult carrier lesions rather than in children.

## Events

### germline — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Germline BMPR1A variants in 10 of 26 SMAD4-negative JPS probands (eight truncating, two missense), with LOH at the BMPR1A region in almost all available tumours from carriers — [PMID:11536076](https://pubmed.ncbi.nlm.nih.gov/11536076/)
- BMPR1A variants in 20.8% of 77 JPS cases; no mutations in BMPR1B, BMPR2 or ACVR1 — [PMID:15235019](https://pubmed.ncbi.nlm.nih.gov/15235019/)
- 694 JPS patients: cancer in 15% at median age 41; in BMPR1A carriers 88% of cancers colorectal and 0% gastric — [PMID:32398773](https://pubmed.ncbi.nlm.nih.gov/32398773/)
- 211 pathogenic or likely pathogenic BMPR1A variants catalogued — missense, nonsense, frameshift and large deletions — with the phenotype essentially confined to colorectum — [PMID:37400896](https://pubmed.ncbi.nlm.nih.gov/37400896/)
- Contiguous germline deletion of PTEN and BMPR1A on 10q23 in four children with juvenile polyposis of infancy, attributed to cooperation between two tumour-suppressor genes — [PMID:16685657](https://pubmed.ncbi.nlm.nih.gov/16685657/)

**Refuting**

- None found. The only qualification is penetrance: a 10q23 deletion spanning PTEN and BMPR1A is not always associated with juvenile polyposis of infancy ([PMID:16909400](https://pubmed.ncbi.nlm.nih.gov/16909400/)).

### truncating — supporting (moderate)

Groups: adult_solid

**Supporting**

- Eight of ten germline BMPR1A variants in SMAD4-negative JPS probands were truncating — [PMID:11536076](https://pubmed.ncbi.nlm.nih.gov/11536076/)
- Two-hit inactivation in tumours of BMPR1A families by LOH or somatic point mutations — [PMID:41023686](https://pubmed.ncbi.nlm.nih.gov/41023686/)
- A germline nonsense allele (p.Gln195*) with epithelial LOH as the second hit in juvenile polyps — [PMID:26171675](https://pubmed.ncbi.nlm.nih.gov/26171675/)

**Refuting**

- None found.

### missense — supporting (low)

Groups: adult_solid

**Supporting**

- Pathogenic germline missense alleles C124R and C376Y in JPS and A338D in a Cowden-like proband — [PMID:11536076](https://pubmed.ncbi.nlm.nih.gov/11536076/)
- Four families with non-truncating BMPR1A variants across different functional domains, co-segregating with colorectal cancer and polyps and showing two-hit inactivation in tumours — [PMID:41023686](https://pubmed.ncbi.nlm.nih.gov/41023686/)

**Refuting**

- None found.

### hotspot — refuting (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- 211 pathogenic BMPR1A variants — missense, nonsense, frameshift and large deletions — occur across all functional domains, and no genotype–phenotype correlation could be ascertained by variant type or domain — [PMID:37400896](https://pubmed.ncbi.nlm.nih.gov/37400896/)

### deletion — refuting (low)

Groups: adult_solid, paediatric

**Supporting**

- None found for somatic deletion.

**Refuting**

- LOH was found in five of nine BMPR1A-related juvenile polyps and was **gene copy number neutral**, occurring in the epithelial compartment — [PMID:26171675](https://pubmed.ncbi.nlm.nih.gov/26171675/)

This is the second actionable finding in the file. BMPR1A's documented somatic second hit is copy-neutral LOH; seven panels set `deletion` and none sets `LOH`. For comparison, both adult solid panels set `LOH` for BRCA1 and BRCA2, so the column is available and is simply not switched on here.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

## Evidence against

Searched deliberately with `passenger`, `reappraisal` and the oncogene framing, and almost nothing turned up against BMPR1A as a predisposition gene — which is a legitimate outcome for a gene whose disease association has been replicated since 2001. Two genuine qualifications were found. First, penetrance: a 10q23 deletion removing PTEN and BMPR1A is not always associated with juvenile polyposis of infancy ([PMID:16909400](https://pubmed.ncbi.nlm.nih.gov/16909400/)), and roughly half of JPS patients carry no SMAD4 or BMPR1A variant at all, defining a clinically distinct polyposis ([PMID:34504656](https://pubmed.ncbi.nlm.nih.gov/34504656/)). Second, mechanism: about half of BMPR1A-related polyps show no detectable second hit, so loss of the remaining allele is not obligatory for polyp formation ([PMID:26171675](https://pubmed.ncbi.nlm.nih.gov/26171675/)).

The counter-evidence that matters here is aimed at a classification rather than at the gene. Nothing found supports an ONCO call: the founding series, the variant catalogue, the contiguous-deletion work and the second-hit analyses all describe loss of function. A statistically derived mode-of-action call can read dominant-negative receptor behaviour as activating, which is the usual explanation when a classifier disagrees with the mechanistic consensus; whatever the cause, the published consensus is unambiguous.

## Aliases searched

Alias list from NCBI Gene GeneID:657, read 2026-12-08.

| Alias | Searched as | Yield |
| --- | --- | --- |
| ALK3 | `(BMPR1A[Title] OR ALK3[Title]) AND (somatic OR colorectal cancer OR tumor suppressor OR oncogene)[Title]` | 9 papers; the ALK3 synonym adds the receptor-biology literature but no extra cancer cohorts |
| ACVRLK3, ALK-3, BMPR-1A, CD292, SKR5 | searched alongside the symbol | nothing additional — these are receptor-nomenclature synonyms with no separate cancer literature |
| 10q23del | `(BMPR1A OR ALK3)[Title] AND juvenile polyposis[Title]`, plus the contiguous-deletion papers | the infantile phenotype is indexed under PTEN/BMPR1A contiguous deletion rather than this alias |

## Sources

Resolved through PubMed on 2026-12-08; titles, journals, years and DOIs are as the API returned them. No curated-database page was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Germline mutations in BMPR1A/ALK3 cause a subset of cases of juvenile polyposis syndrome and of Cowden and Bannayan-Riley-Ruvalcaba syndromes. *American journal of human genetics* | 2001 | [PMID:11536076](https://pubmed.ncbi.nlm.nih.gov/11536076/) · [doi](https://doi.org/10.1086/323703) |
| 2 | The prevalence of MADH4 and BMPR1A mutations in juvenile polyposis and absence of BMPR2, BMPR1B, and ACVR1 mutations. *Journal of medical genetics* | 2004 | [PMID:15235019](https://pubmed.ncbi.nlm.nih.gov/15235019/) · [doi](https://doi.org/10.1136/jmg.2004.018598) |
| 3 | Disease expression in juvenile polyposis syndrome: a retrospective survey on a cohort of 221 European patients and comparison with a literature-derived cohort of 473 SMAD4/BMPR1A pathogenic variant carriers. *Genetics in medicine : official journal of the American College of Medical Genetics* | 2020 | [PMID:32398773](https://pubmed.ncbi.nlm.nih.gov/32398773/) · [doi](https://doi.org/10.1038/s41436-020-0826-1) |
| 4 | Genotype-phenotype correlation of BMPR1a disease causing variants in juvenile polyposis syndrome. *Hereditary cancer in clinical practice* | 2023 | [PMID:37400896](https://pubmed.ncbi.nlm.nih.gov/37400896/) · [doi](https://doi.org/10.1186/s13053-023-00255-3) |
| 5 | Contiguous gene deletion within chromosome arm 10q is associated with juvenile polyposis of infancy, reflecting cooperation between the BMPR1A and PTEN tumor-suppressor genes. *American journal of human genetics* | 2006 | [PMID:16685657](https://pubmed.ncbi.nlm.nih.gov/16685657/) · [doi](https://doi.org/10.1086/504301) |
| 6 | Non-truncating BMPR1A variants associated with familial colorectal cancer and adenomatous polyps. *BMC cancer* | 2025 | [PMID:41023686](https://pubmed.ncbi.nlm.nih.gov/41023686/) · [doi](https://doi.org/10.1186/s12885-025-14865-8) |
| 7 | Somatic alterations in juvenile polyps from BMPR1A and SMAD4 mutation carriers. *Genes, chromosomes & cancer* | 2015 | [PMID:26171675](https://pubmed.ncbi.nlm.nih.gov/26171675/) · [doi](https://doi.org/10.1002/gcc.22270) |
| 8 | Deletion of PTEN and BMPR1A on chromosome 10q23 is not always associated with juvenile polyposis of infancy. *American journal of human genetics* | 2006 | [PMID:16909400](https://pubmed.ncbi.nlm.nih.gov/16909400/) · [doi](https://doi.org/10.1086/507151) |
| 9 | BMPR1A mutations in hereditary nonpolyposis colorectal cancer without mismatch repair deficiency. *Gastroenterology* | 2011 | [PMID:21640116](https://pubmed.ncbi.nlm.nih.gov/21640116/) · [doi](https://doi.org/10.1053/j.gastro.2011.03.063) |
| 10 | BMPR1A mutations in early-onset colorectal cancer with mismatch repair proficiency. *Clinical genetics* | 2013 | [PMID:23057600](https://pubmed.ncbi.nlm.nih.gov/23057600/) · [doi](https://doi.org/10.1111/cge.12023) |
| 11 | Juvenile polyposis of infancy in a child with deletion of BMPR1A and PTEN genes: surgical approach. *Journal of pediatric surgery* | 2013 | [PMID:23331837](https://pubmed.ncbi.nlm.nih.gov/23331837/) · [doi](https://doi.org/10.1016/j.jpedsurg.2012.09.067) |
| 12 | Loss of Myeloid BMPR1a Alters Differentiation and Reduces Mouse Prostate Cancer Growth. *Frontiers in oncology* | 2020 | [PMID:32318332](https://pubmed.ncbi.nlm.nih.gov/32318332/) · [doi](https://doi.org/10.3389/fonc.2020.00357) |
| 13 | Juvenile polyposis without a germline variant in SMAD4/BMPR1A: defining a clinically distinct polyposis syndrome. *Oncotarget* | 2021 | [PMID:34504656](https://pubmed.ncbi.nlm.nih.gov/34504656/) · [doi](https://doi.org/10.18632/oncotarget.27999) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "BMPR1A",
  "hgnc_id": "",
  "aliases": [
    "ALK3",
    "ALK-3",
    "ACVRLK3",
    "BMPR-1A",
    "CD292",
    "SKR5",
    "10q23del"
  ],
  "aliases_source": "NCBI Gene GeneID:657, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "BMPR1A is an established tumour suppressor and a well-characterised germline cancer predisposition gene: pathogenic variants cause about 20% of juvenile polyposis syndrome, carriers develop colorectal cancer (88% of the cancers seen in BMPR1A carriers in a 694-patient cohort), and juvenile polyps from carriers show second-hit loss of heterozygosity confined to the epithelial compartment. The mechanism is loss of function throughout, which makes the paediatric ONCO call the clearest error in this file. A second, quieter mismatch is that the published somatic second hit is copy-number-neutral LOH, which is not among the reported events for BMPR1A.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "colorectal",
        "juvenile polyposis syndrome"
      ],
      "note": "Germline BMPR1A variants cause roughly 20% of juvenile polyposis syndrome, and in a 694-patient cohort 88% of the cancers in BMPR1A carriers were colorectal. The tsg half rests on directly observed second hits rather than sporadic driver cohorts: juvenile polyps from carriers show epithelial loss of heterozygosity, and non-JPS BMPR1A families show two-hit inactivation by LOH or somatic point mutation. No cohort establishes BMPR1A as a recurrently mutated somatic driver independent of a germline first hit."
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
      "note": "No panel here lists BMPR1A in this group and the literature was searched rather than assumed. Combining BMPR1A and ALK3 with leukemia, lymphoma, myeloma and myeloid returns one paper, about myeloid-lineage Bmpr1a deletion in a mouse prostate cancer model. Reviewed and empty."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "juvenile polyposis of infancy"
      ],
      "note": "The paediatric phenotype is juvenile polyposis of infancy caused by a contiguous germline 10q23 deletion removing both PTEN and BMPR1A, described as cooperation between two tumour-suppressor genes, with incomplete penetrance. The paediatric events are exactly the right two, germline and deletion, but the gene is then labelled ONCO, which no published mechanism supports - every described lesion is loss of function. No paediatric somatic cohort was found, so germline is the only class recorded."
    }
  ],
  "events": [
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:11536076",
        "PMID:15235019",
        "PMID:32398773",
        "PMID:37400896",
        "PMID:16685657"
      ],
      "refuting": [],
      "note": "Germline BMPR1A variants account for about 20% of juvenile polyposis syndrome across independent series, carriers' cancers are overwhelmingly colorectal, and contiguous 10q23 deletion with PTEN causes the infantile form. Truncating, missense and large-deletion alleles are all pathogenic and spread across every functional domain. This is the best-supported claim any panel makes about this gene."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:11536076",
        "PMID:41023686",
        "PMID:26171675"
      ],
      "refuting": [],
      "note": "Truncating alleles are the commonest pathogenic BMPR1A variant class and eight of ten germline variants in the founding JPS series were truncating. In tumours from BMPR1A families the second hit is loss of heterozygosity or a somatic point mutation, so somatic truncation is a real mechanism here rather than a theoretical one. Confidence is moderate rather than high because the somatic evidence comes from carrier lesions and small family series, not from sporadic tumour cohorts."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:11536076",
        "PMID:41023686"
      ],
      "refuting": [],
      "note": "Missense alleles are pathogenic in BMPR1A - C124R, C376Y and A338D in the founding series - and four families with non-truncating variants show a dominantly inherited colorectal adenoma and carcinoma phenotype with demonstrated two-hit inactivation. Confidence is low because this evidence is germline and family-based: no study reports recurrent somatic BMPR1A missense variants in sporadic tumours. A somatic missense call in this gene needs functional interpretation, which the flag does not supply."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:37400896"
      ],
      "note": "A systematic catalogue of 211 pathogenic or likely pathogenic BMPR1A variants found them distributed across all functional domains with no genotype-phenotype correlation by variant type or domain, which is the opposite of a hotspot distribution. The evidence is germline variant distribution rather than a somatic hotspot analysis, so confidence is low. No recurrent somatic BMPR1A hotspot residue was found in any cancer."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:26171675"
      ],
      "note": "Deletion matters enormously for this gene, but in the germline: the 10q23 contiguous deletion of PTEN and BMPR1A causes juvenile polyposis of infancy and is caught by germline, not by this flag. The somatic second hit that has actually been measured in BMPR1A-related juvenile polyps is loss of heterozygosity that is gene copy number neutral, which a somatic deletion caller will not see. No panel here sets LOH for BMPR1A, which is the flag the published mechanism asks for."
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
      "note": "No cohort reporting recurrent somatic structural disruption of BMPR1A in tumours was found. Large germline deletions are a recognised BMPR1A variant class but are a germline finding. This flag is set only by the adult solid panels and has nothing specific behind it."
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
      "note": "No publication reporting recurrent BMPR1A amplification as a driver event was found. Amplifying a gene whose every published lesion is loss of function has no mechanistic rationale. Untested rather than refuted, because nobody has looked."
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
      "status": "listed",
      "role": "",
      "detail": "ClinVar pathogenic: 112 locus/loci (c.-548_-268del, p.M1, p.M1, p.Y5, ...)",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned (on the germline panel's source list)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:11536076",
      "type": "publication",
      "title": "Germline mutations in BMPR1A/ALK3 cause a subset of cases of juvenile polyposis syndrome and of Cowden and Bannayan-Riley-Ruvalcaba syndromes.",
      "journal": "American journal of human genetics",
      "year": 2001,
      "pmid": "11536076",
      "doi": "10.1086/323703",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11536076/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15235019",
      "type": "publication",
      "title": "The prevalence of MADH4 and BMPR1A mutations in juvenile polyposis and absence of BMPR2, BMPR1B, and ACVR1 mutations.",
      "journal": "Journal of medical genetics",
      "year": 2004,
      "pmid": "15235019",
      "doi": "10.1136/jmg.2004.018598",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15235019/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32398773",
      "type": "publication",
      "title": "Disease expression in juvenile polyposis syndrome: a retrospective survey on a cohort of 221 European patients and comparison with a literature-derived cohort of 473 SMAD4/BMPR1A pathogenic variant carriers.",
      "journal": "Genetics in medicine : official journal of the American College of Medical Genetics",
      "year": 2020,
      "pmid": "32398773",
      "doi": "10.1038/s41436-020-0826-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32398773/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37400896",
      "type": "publication",
      "title": "Genotype-phenotype correlation of BMPR1a disease causing variants in juvenile polyposis syndrome.",
      "journal": "Hereditary cancer in clinical practice",
      "year": 2023,
      "pmid": "37400896",
      "doi": "10.1186/s13053-023-00255-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37400896/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16685657",
      "type": "publication",
      "title": "Contiguous gene deletion within chromosome arm 10q is associated with juvenile polyposis of infancy, reflecting cooperation between the BMPR1A and PTEN tumor-suppressor genes.",
      "journal": "American journal of human genetics",
      "year": 2006,
      "pmid": "16685657",
      "doi": "10.1086/504301",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16685657/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41023686",
      "type": "publication",
      "title": "Non-truncating BMPR1A variants associated with familial colorectal cancer and adenomatous polyps.",
      "journal": "BMC cancer",
      "year": 2025,
      "pmid": "41023686",
      "doi": "10.1186/s12885-025-14865-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41023686/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26171675",
      "type": "publication",
      "title": "Somatic alterations in juvenile polyps from BMPR1A and SMAD4 mutation carriers.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2015,
      "pmid": "26171675",
      "doi": "10.1002/gcc.22270",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26171675/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16909400",
      "type": "publication",
      "title": "Deletion of PTEN and BMPR1A on chromosome 10q23 is not always associated with juvenile polyposis of infancy.",
      "journal": "American journal of human genetics",
      "year": 2006,
      "pmid": "16909400",
      "doi": "10.1086/507151",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16909400/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21640116",
      "type": "publication",
      "title": "BMPR1A mutations in hereditary nonpolyposis colorectal cancer without mismatch repair deficiency.",
      "journal": "Gastroenterology",
      "year": 2011,
      "pmid": "21640116",
      "doi": "10.1053/j.gastro.2011.03.063",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21640116/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23057600",
      "type": "publication",
      "title": "BMPR1A mutations in early-onset colorectal cancer with mismatch repair proficiency.",
      "journal": "Clinical genetics",
      "year": 2013,
      "pmid": "23057600",
      "doi": "10.1111/cge.12023",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23057600/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23331837",
      "type": "publication",
      "title": "Juvenile polyposis of infancy in a child with deletion of BMPR1A and PTEN genes: surgical approach.",
      "journal": "Journal of pediatric surgery",
      "year": 2013,
      "pmid": "23331837",
      "doi": "10.1016/j.jpedsurg.2012.09.067",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23331837/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32318332",
      "type": "publication",
      "title": "Loss of Myeloid BMPR1a Alters Differentiation and Reduces Mouse Prostate Cancer Growth.",
      "journal": "Frontiers in oncology",
      "year": 2020,
      "pmid": "32318332",
      "doi": "10.3389/fonc.2020.00357",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32318332/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34504656",
      "type": "publication",
      "title": "Juvenile polyposis without a germline variant in SMAD4/BMPR1A: defining a clinically distinct polyposis syndrome.",
      "journal": "Oncotarget",
      "year": 2021,
      "pmid": "34504656",
      "doi": "10.18632/oncotarget.27999",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34504656/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
