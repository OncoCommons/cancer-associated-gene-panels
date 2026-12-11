# ATRX — evidence as a cancer driver

ATRX (ATRX chromatin remodeler, HGNC:886, Xq21.1) encodes an SWI/SNF-family
chromatin remodeller that deposits histone H3.3 at telomeres and pericentromeric
heterochromatin with its partner DAXX. Its cancer role is loss of function:
inactivating ATRX alterations are recurrent in IDH-mutant lower-grade glioma
([PMID:23104868](https://pubmed.ncbi.nlm.nih.gov/23104868/)), pancreatic
neuroendocrine tumours ([PMID:21252315](https://pubmed.ncbi.nlm.nih.gov/21252315/))
and adolescent/young-adult neuroblastoma
([PMID:22416102](https://pubmed.ncbi.nlm.nih.gov/22416102/)), and they are tightly
linked to alternative lengthening of telomeres (ALT). The tumour-suppressor
call is backed squarely by the literature. Two claims do not survive the
review. In haematological disease ATRX is called **ONCO**, with hotspot,
missense and **amplification** reporting; the only somatic haematological
literature is the alpha-thalassaemia myelodysplasia syndrome (ATMDS), where the
mutations are *inactivating*
([PMID:12858175](https://pubmed.ncbi.nlm.nih.gov/12858175/)), and no publication
reporting ATRX amplification as a cancer event was found under any alias.
Germline reporting is additionally switched on; ATR-X syndrome is a
developmental disorder with, in the words of the group that looked hardest, no
obvious increased cancer risk
([PMID:29706636](https://pubmed.ncbi.nlm.nih.gov/29706636/)).

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 14 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 28 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon R1426 q=0.000183; codon R907 q=0.0577 |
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

Two independent exome studies established the call. In pancreatic neuroendocrine
tumours, 43% carried somatic mutations in DAXX or ATRX, alongside 44% with
inactivating MEN1 mutations ([PMID:21252315](https://pubmed.ncbi.nlm.nih.gov/21252315/)). In lower-grade glioma, ATRX mutation
was restricted to IDH-mutant tumours, correlated with TP53 mutation and astrocytic
differentiation, was mutually exclusive with 1p/19q codeletion, and correlated
with ALT ([PMID:23104868](https://pubmed.ncbi.nlm.nih.gov/23104868/)) — a pattern of co-occurrence and exclusivity that a
passenger does not produce. Loss of ATRX protein tracks with the ALT phenotype
across 214 astrocytomas ([PMID:23765250](https://pubmed.ncbi.nlm.nih.gov/23765250/)), which is the mechanistic link.

**Germline** reporting is the one adult-solid claim the literature does not
support. Germline ATRX mutation causes ATR-X syndrome, a
severe X-linked developmental disorder ([PMID:7697714](https://pubmed.ncbi.nlm.nih.gov/7697714/)); the cancer link rests on
three osteosarcomas in two ATR-X patients, and the authors of that report state
plainly that ATR-X syndrome carries no obvious increased risk of cancer and that
their cases only raise the possibility ([PMID:29706636](https://pubmed.ncbi.nlm.nih.gov/29706636/), [PMID:28371217](https://pubmed.ncbi.nlm.nih.gov/28371217/)). The largest
pan-cancer germline survey named 21 genes with single- or cross-cancer
predisposition associations and ATRX was not among them ([PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/)). The
evidence class recorded here is therefore `tsg` alone, not `tsg` + `germline`.

### Haematological — TSG, low confidence — and the panel's ONCO call is not supported

This group was reviewed on its own terms rather than inferred from the adult
call. There is a real haematological ATRX literature, and it is small and
specific: in alpha-thalassaemia myelodysplasia syndrome (ATMDS), acquired somatic
ATRX mutations produce a severe haematological phenotype, more severe than the
inherited mutations of ATR-X syndrome ([PMID:12858175](https://pubmed.ncbi.nlm.nih.gov/12858175/), [PMID:14592816](https://pubmed.ncbi.nlm.nih.gov/14592816/)). Those lesions
are *inactivating*. They establish that ATRX is somatically mutated in a myeloid
neoplasm and that the mutation has a measurable consequence, but no study shows
ATRX loss initiating or maintaining the malignant clone — the demonstrated effect
is on globin gene expression, i.e. the thalassaemia phenotype, not on
leukaemogenesis.

So the direction of the lesion is loss of function, which is the opposite of the
`ONCO` call made in haematological disease, and the `amplification` reporting
that comes with it has no literature at all behind it.
That mode-of-action call is a statistical inference from mutation patterns,
not an experimental result, and here it reads a loss-of-function gene as
activating. The class recorded is `tsg` with **low** confidence, because what is
established is somatic inactivation in a myeloid disorder rather than a driver
role.

### Paediatric — TSG, high confidence

ATRX is one of the clearest age-associated drivers in neuroblastoma. Across a
discovery and validation cohort totalling 104 patients with stage 4 disease, ATRX
mutations were found in 44% of adolescents and young adults, 17% of children and
**0% of infants**, and were associated with absent nuclear ATRX protein and long
telomeres ([PMID:22416102](https://pubmed.ncbi.nlm.nih.gov/22416102/)). The alterations are frequently large N-terminal deletions
rather than point mutations, and ATRX mutation is essentially incompatible with
MYCN amplification ([PMID:32060267](https://pubmed.ncbi.nlm.nih.gov/32060267/)) — two independent telomere-maintenance routes to
the same end. In paediatric high-grade glioma, ATRX loss tracks with ALT in the
same way as in adults ([PMID:23765250](https://pubmed.ncbi.nlm.nih.gov/23765250/)).

One caveat belongs to this group specifically and qualifies the TSG label. The
large N-terminal deletions generate in-frame fusion proteins that retain the
helicase region, redistribute to active promoters and activate REST; the authors
conclude explicitly that these structural alterations are **not**
loss-of-function, and that the cells they produce are sensitive to EZH2 inhibition
([PMID:31631027](https://pubmed.ncbi.nlm.nih.gov/31631027/)). The reporting consequence is that a structural ATRX alteration in a
paediatric tumour is worth reporting whichever way it acts, but a curator should
not assume the mechanism is simple haploinsufficiency.

## Events

### hotspot — untested (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

`ATRX[Title] AND hotspot[Title]` returns nothing, and the cohort papers describe
a dispersed inactivating spectrum rather than clustered substitutions
([PMID:22416102](https://pubmed.ncbi.nlm.nih.gov/22416102/), [PMID:23104868](https://pubmed.ncbi.nlm.nih.gov/23104868/)). `untested` rather than `refuting`, because no paper
has set out to test whether ATRX has a hotspot and concluded it does not.

### missense — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Missense variants in IDH-mutant astrocytoma retain ATRX immunoreactivity but still show functional ALT activation, supporting their biological relevance — [PMID:42494224](https://pubmed.ncbi.nlm.nih.gov/42494224/)
- ATRX mutation (the full spectrum, missense included) is restricted to IDH-mutant lower-grade glioma and correlates with TP53 mutation, astrocytic differentiation and ALT — [PMID:23104868](https://pubmed.ncbi.nlm.nih.gov/23104868/)

**Refuting**

- Immunohistochemistry for ATRX can miss ATRX mutations, so any missense claim resting on protein loss alone is unreliable — [PMID:31290759](https://pubmed.ncbi.nlm.nih.gov/31290759/)

Reporting an ATRX missense variant is defensible in adult solid tumours and in
paediatric glioma/neuroblastoma, with the caveat that a missense variant with
retained protein is the exact case where IHC and sequencing disagree.

### truncating — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- 43% of pancreatic neuroendocrine tumours carry somatic mutations in DAXX or ATRX; the mutations are inactivating and associated with better prognosis — [PMID:21252315](https://pubmed.ncbi.nlm.nih.gov/21252315/)
- High incidence of ATRX mutation across 32 lower-grade gliomas, entirely restricted to IDH-mutant tumours and correlated with ALT — [PMID:23104868](https://pubmed.ncbi.nlm.nih.gov/23104868/)
- ATRX mutations in 44% of adolescent/young-adult stage 4 neuroblastoma, associated with absent nuclear protein and long telomeres — [PMID:22416102](https://pubmed.ncbi.nlm.nih.gov/22416102/)

**Refuting**

- None found.

Searched `ATRX AND (passenger OR artefact OR reappraisal)` and found nothing
arguing against. Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not bite: ATRX is long and so
is a candidate for frequency artefact, but the support here is mutual exclusivity
with 1p/19q codeletion and with MYCN amplification, co-occurrence with IDH and
TP53, and a mechanistic telomere phenotype — not frequency.

### disruption — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Structural ATRX alterations, including large deletions, recur in adolescent and young adult neuroblastoma — [PMID:22416102](https://pubmed.ncbi.nlm.nih.gov/22416102/)
- ATRX in-frame fusion proteins arising from large N-terminal deletions retain the helicase region, relocate to active promoters, activate REST, and render cells sensitive to EZH2 inhibitors — [PMID:31631027](https://pubmed.ncbi.nlm.nih.gov/31631027/)

**Refuting**

- None found.

This is the strongest event in the file after truncation, and the one with the
most interesting mechanism. It also means a gene-level "ATRX disrupted" call
under-describes the tumour; the in-frame subset is a different biological
entity with its own candidate therapy ([PMID:31631027](https://pubmed.ncbi.nlm.nih.gov/31631027/)).

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

Not a reason to turn the flag off — whole-gene loss of a tumour suppressor is
mechanistically coherent — but it is a claim no publication found here
supports directly.

### amplification — untested (moderate)

Groups: adult_solid, haematological

**Supporting**

- None found.

**Refuting**

- None found.

Amplification is reported in both `adult_solid` and `haematological`.
For a gene whose entire cancer biology is loss of function, and where the one
well-documented relationship to an amplification is *mutual exclusivity* with
MYCN amplification ([PMID:32060267](https://pubmed.ncbi.nlm.nih.gov/32060267/)), amplification reporting is the claim in this
file most likely to be a construction artefact.

### germline — mixed (low)

Groups: adult_solid

**Supporting**

- Two children with ATR-X syndrome developed osteosarcoma, one of them twice, ten years apart — the authors raise the possibility that germline ATRX variation increases osteosarcoma risk — [PMID:29706636](https://pubmed.ncbi.nlm.nih.gov/29706636/)
- Inherited germline ATRX mutation in two brothers with ATR-X syndrome and osteosarcoma — [PMID:28371217](https://pubmed.ncbi.nlm.nih.gov/28371217/)

**Refuting**

- The same report states that ATR-X syndrome is characterised by severe developmental delay and alpha-thalassaemia but **no obvious increased risk of cancer** — [PMID:29706636](https://pubmed.ncbi.nlm.nih.gov/29706636/)
- The largest pan-cancer germline analysis (10,389 cases, 33 cancer types) reported 21 genes with single- or cross-cancer predisposition associations; ATRX is not among the genes it names — [PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/)

Germline ATRX reporting in an adult solid tumour context would overwhelmingly
return ATR-X-syndrome-spectrum variants with a neurodevelopmental, not
oncological, interpretation.

## Evidence against

Searched deliberately. `ATRX[Title] AND (passenger[Title] OR "not a
driver"[Title] OR reappraisal[Title])` returns zero records; no retraction,
artefact claim or reappraisal of ATRX as a driver was found. Lawrence 2013
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is the standing risk for a gene of this size, but ATRX's support
is structural rather than frequency-based (mutual exclusivity with 1p/19q
codeletion and with MYCN amplification, co-occurrence with IDH1/2 and TP53, and
a telomere phenotype), so the artefact argument does not apply.

Three genuine counterweights were found, and all three qualify rather than
overturn the call. First, ATRX structural alterations in neuroblastoma are
explicitly **not** loss of function ([PMID:31631027](https://pubmed.ncbi.nlm.nih.gov/31631027/)), so the blanket TSG label is an
approximation. Second, ALT in paediatric high-grade glioma occurs without ATRX
mutation and is enriched in patients with pathogenic germline mismatch-repair
variants ([PMID:36541551](https://pubmed.ncbi.nlm.nih.gov/36541551/)), so ATRX loss is sufficient but not necessary for the
phenotype it is usually used as a surrogate for. Third, ATRX
immunohistochemistry misses ATRX mutations ([PMID:31290759](https://pubmed.ncbi.nlm.nih.gov/31290759/)), which matters for any
panel claim validated against IHC-defined cohorts.

The two claims this review does not support are set out above: the
haematological `ONCO` + amplification call, and the adult-solid `germline` call.

**Aliases searched.** NCBI Gene GeneID:546 lists JMS, MRX52, RAD54, RAD54L, XH2, XNP and ZNF-HX; ATR-X
was added from the titles PubMed returned. RAD54 and RAD54L are a known hazard —
they are also the approved symbols of a different, autosomal recombination gene —
so hits under those symbols were checked for gene identity before use and none
were cited.

| Alias | Searched | Yield |
| --- | --- | --- |
| XNP / XH2 | `XNP[Title]`, `XH2[Title]` | Historical symbols from the 1995 positional cloning work ({p7697714}); no independent cancer cohort. |
| ATR-X | `ATR-X[Title] AND syndrome[Title]` | 28 records — the developmental-disorder literature, plus the osteosarcoma case reports ({p29706636}). |
| RAD54 / RAD54L | checked, not cited | Hits belong to the unrelated RAD54L recombination gene, not ATRX. Discarded. |
| JMS, MRX52, ZNF-HX | `JMS[Title]`, `MRX52[Title]`, `ZNF-HX[Title]` | Nothing relevant to cancer. |

## Sources

Resolved through PubMed on 2026-12-08. Databases were read on the same date; their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | DAXX/ATRX, MEN1, and mTOR pathway genes are frequently altered in pancreatic neuroendocrine tumors. *Science (New York, N.Y.)* | 2011 | [PMID:21252315](https://pubmed.ncbi.nlm.nih.gov/21252315/) · [doi](https://doi.org/10.1126/science.1200609) |
| 2 | Whole-exome sequencing identifies ATRX mutation as a key molecular determinant in lower-grade glioma. *Oncotarget* | 2012 | [PMID:23104868](https://pubmed.ncbi.nlm.nih.gov/23104868/) · [doi](https://doi.org/10.18632/oncotarget.689) |
| 3 | The alternative lengthening of telomere phenotype is significantly associated with loss of ATRX expression in high-grade pediatric and adult astrocytomas: a multi-institutional study of 214 astrocytomas. *Modern pathology : an official journal of the United States and Canadian Academy of Pathology, Inc* | 2013 | [PMID:23765250](https://pubmed.ncbi.nlm.nih.gov/23765250/) · [doi](https://doi.org/10.1038/modpathol.2013.90) |
| 4 | Association of age at diagnosis and genetic mutations in patients with neuroblastoma. *JAMA* | 2012 | [PMID:22416102](https://pubmed.ncbi.nlm.nih.gov/22416102/) · [doi](https://doi.org/10.1001/jama.2012.228) |
| 5 | ATRX In-Frame Fusion Neuroblastoma Is Sensitive to EZH2 Inhibition via Modulation of Neuronal Gene Signatures. *Cancer cell* | 2019 | [PMID:31631027](https://pubmed.ncbi.nlm.nih.gov/31631027/) · [doi](https://doi.org/10.1016/j.ccell.2019.09.002) |
| 6 | MYCN amplification and ATRX mutations are incompatible in neuroblastoma. *Nature communications* | 2020 | [PMID:32060267](https://pubmed.ncbi.nlm.nih.gov/32060267/) · [doi](https://doi.org/10.1038/s41467-020-14682-6) |
| 7 | Identification of acquired somatic mutations in the gene encoding chromatin-remodeling factor ATRX in the alpha-thalassemia myelodysplasia syndrome (ATMDS). *Nature genetics* | 2003 | [PMID:12858175](https://pubmed.ncbi.nlm.nih.gov/12858175/) · [doi](https://doi.org/10.1038/ng1213) |
| 8 | Acquired somatic ATRX mutations in myelodysplastic syndrome associated with alpha thalassemia (ATMDS) convey a more severe hematologic phenotype than germline ATRX mutations. *Blood* | 2004 | [PMID:14592816](https://pubmed.ncbi.nlm.nih.gov/14592816/) · [doi](https://doi.org/10.1182/blood-2003-09-3360) |
| 9 | Mutations in a putative global transcriptional regulator cause X-linked mental retardation with alpha-thalassemia (ATR-X syndrome). *Cell* | 1995 | [PMID:7697714](https://pubmed.ncbi.nlm.nih.gov/7697714/) · [doi](https://doi.org/10.1016/0092-8674(95)90287-2) |
| 10 | Does ATRX germline variation predispose to osteosarcoma? Three additional cases of osteosarcoma in two ATR-X syndrome patients. *European journal of human genetics : EJHG* | 2018 | [PMID:29706636](https://pubmed.ncbi.nlm.nih.gov/29706636/) · [doi](https://doi.org/10.1038/s41431-018-0147-x) |
| 11 | Inherited germline ATRX mutation in two brothers with ATR-X syndrome and osteosarcoma. *American journal of medical genetics. Part A* | 2017 | [PMID:28371217](https://pubmed.ncbi.nlm.nih.gov/28371217/) · [doi](https://doi.org/10.1002/ajmg.a.38184) |
| 12 | Pathogenic Germline Variants in 10,389 Adult Cancers. *Cell* | 2018 | [PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/) · [doi](https://doi.org/10.1016/j.cell.2018.03.039) |
| 13 | ALT phenotype assessment in IDH-mutant astrocytoma supports biologic consequence of ATRX missense mutations. *Brain pathology (Zurich, Switzerland)* | 2026 | [PMID:42494224](https://pubmed.ncbi.nlm.nih.gov/42494224/) · [doi](https://doi.org/10.1111/bpa.70126) |
| 14 | Immunohistochemistry for ATRX Can Miss ATRX Mutations: Lessons From Neuroblastoma. *The American journal of surgical pathology* | 2019 | [PMID:31290759](https://pubmed.ncbi.nlm.nih.gov/31290759/) · [doi](https://doi.org/10.1097/PAS.0000000000001322) |
| 15 | Alternative lengthening of telomeres (ALT) in pediatric high-grade gliomas can occur without ATRX mutation and is enriched in patients with pathogenic germline mismatch repair (MMR) variants. *Neuro-oncology* | 2023 | [PMID:36541551](https://pubmed.ncbi.nlm.nih.gov/36541551/) · [doi](https://doi.org/10.1093/neuonc/noac278) |
| 16 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ATRX",
  "hgnc_id": "HGNC:886",
  "aliases": [
    "JMS",
    "MRX52",
    "RAD54",
    "RAD54L",
    "XH2",
    "XNP",
    "ZNF-HX",
    "ATR-X"
  ],
  "aliases_source": "NCBI Gene GeneID:546, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ATRX is an established tumour suppressor in adult solid tumours (IDH-mutant lower-grade glioma, pancreatic neuroendocrine tumour) and in paediatric neuroblastoma and high-grade glioma, where recurrent truncating and large structural alterations drive alternative lengthening of telomeres. The haematological ONCO call is not supported: the only somatic haematological literature is inactivating ATRX mutation in alpha-thalassaemia myelodysplastic syndrome, and no ATRX amplification has been published in any setting.",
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
        "IDH-mutant lower-grade glioma / astrocytoma",
        "pancreatic neuroendocrine tumour"
      ],
      "note": "Recurrent inactivating mutation with mutual exclusivity, co-occurrence structure and an ALT phenotype in two independent tumour types; a germline class is not supported, since ATR-X syndrome carries no established cancer risk."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "alpha-thalassaemia myelodysplasia syndrome (ATMDS)"
      ],
      "note": "Acquired somatic ATRX mutations in ATMDS are inactivating and have a measurable haematological consequence, but no study shows them driving the myeloid clone — which makes the haematological ONCO call and its amplification reporting unsupported in direction as well as in event."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "neuroblastoma (adolescent and young adult)",
        "paediatric high-grade glioma"
      ],
      "note": "ATRX alteration marks 44% of adolescent/young-adult stage 4 neuroblastoma and 0% of infant cases and is incompatible with MYCN amplification; the in-frame fusion subset behaves as a gain of function rather than simple loss, which the TSG label flattens."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication identifying a recurrent ATRX hotspot codon was found in any setting. The published ATRX spectrum is dispersed truncating mutations and large N-terminal deletions, which is the opposite shape to a hotspot. The flag is on in all three groups and nothing tests it."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:42494224",
        "PMID:23104868"
      ],
      "refuting": [
        "PMID:31290759"
      ],
      "note": "ATRX missense variants in IDH-mutant astrocytoma retain IHC immunoreactivity yet show functional ALT activation, which is direct evidence that they are not inert. The counterweight is detection rather than biology: IHC-based ATRX assessment misses mutations, so prevalence estimates built on protein staining understate the missense class."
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
        "PMID:21252315",
        "PMID:23104868",
        "PMID:22416102"
      ],
      "refuting": [],
      "note": "Inactivating ATRX mutations are recurrent in pancreatic neuroendocrine tumours (43% of tumours carry DAXX or ATRX mutations), IDH-mutant lower-grade glioma and adolescent neuroblastoma. All three cohorts tie loss of ATRX protein to the ALT phenotype, so the functional consequence of truncation is established rather than assumed."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:22416102",
        "PMID:31631027"
      ],
      "refuting": [],
      "note": "Large N-terminal structural deletions of ATRX are a recurrent and characteristic alteration in adolescent and young adult neuroblastoma. The resulting in-frame fusion proteins are shown not to be simple loss of function: they redistribute to active promoters, activate REST and confer EZH2-inhibitor sensitivity."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The deletion flag is set only by the adult solid panels, and no adult solid tumour study reporting focal homozygous ATRX deletion as a driver event was found. The copy-number literature for ATRX is the large intragenic N-terminal deletions in paediatric neuroblastoma, which the panels capture under disruption rather than deletion. ATRX is X-linked, so a single hit is already hemizygous loss in males, which makes a conventional homozygous-deletion call an awkward fit."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "haematological"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "`ATRX[Title] AND amplification[Title]` returns three records, all of them about MYCN or TOP3A amplification in ATRX-altered tumours rather than about amplification of ATRX itself. No publication reporting ATRX amplification as a cancer event was found under the symbol or any alias. Confidence is moderate because the absence is meaningful for a gene this heavily studied."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:29706636",
        "PMID:28371217"
      ],
      "refuting": [
        "PMID:29706636",
        "PMID:29625052"
      ],
      "note": "Germline ATRX mutation causes ATR-X syndrome, a developmental disorder; the entire cancer link is three osteosarcomas in two ATR-X patients. The same report states that ATR-X syndrome carries no obvious increased risk of cancer and that the cases merely raise the possibility, and the largest pan-cancer germline survey did not name ATRX among its 21 predisposition genes."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 14 entries, best 3 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 28 supporting entries",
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
      "detail": "cancerhotspots v2: codon R1426 q=0.000183; codon R907 q=0.0577",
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
      "id": "PMID:21252315",
      "type": "publication",
      "title": "DAXX/ATRX, MEN1, and mTOR pathway genes are frequently altered in pancreatic neuroendocrine tumors.",
      "journal": "Science (New York, N.Y.)",
      "year": 2011,
      "pmid": "21252315",
      "doi": "10.1126/science.1200609",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21252315/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23104868",
      "type": "publication",
      "title": "Whole-exome sequencing identifies ATRX mutation as a key molecular determinant in lower-grade glioma.",
      "journal": "Oncotarget",
      "year": 2012,
      "pmid": "23104868",
      "doi": "10.18632/oncotarget.689",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23104868/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23765250",
      "type": "publication",
      "title": "The alternative lengthening of telomere phenotype is significantly associated with loss of ATRX expression in high-grade pediatric and adult astrocytomas: a multi-institutional study of 214 astrocytomas.",
      "journal": "Modern pathology : an official journal of the United States and Canadian Academy of Pathology, Inc",
      "year": 2013,
      "pmid": "23765250",
      "doi": "10.1038/modpathol.2013.90",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23765250/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22416102",
      "type": "publication",
      "title": "Association of age at diagnosis and genetic mutations in patients with neuroblastoma.",
      "journal": "JAMA",
      "year": 2012,
      "pmid": "22416102",
      "doi": "10.1001/jama.2012.228",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22416102/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31631027",
      "type": "publication",
      "title": "ATRX In-Frame Fusion Neuroblastoma Is Sensitive to EZH2 Inhibition via Modulation of Neuronal Gene Signatures.",
      "journal": "Cancer cell",
      "year": 2019,
      "pmid": "31631027",
      "doi": "10.1016/j.ccell.2019.09.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31631027/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32060267",
      "type": "publication",
      "title": "MYCN amplification and ATRX mutations are incompatible in neuroblastoma.",
      "journal": "Nature communications",
      "year": 2020,
      "pmid": "32060267",
      "doi": "10.1038/s41467-020-14682-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32060267/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12858175",
      "type": "publication",
      "title": "Identification of acquired somatic mutations in the gene encoding chromatin-remodeling factor ATRX in the alpha-thalassemia myelodysplasia syndrome (ATMDS).",
      "journal": "Nature genetics",
      "year": 2003,
      "pmid": "12858175",
      "doi": "10.1038/ng1213",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12858175/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:14592816",
      "type": "publication",
      "title": "Acquired somatic ATRX mutations in myelodysplastic syndrome associated with alpha thalassemia (ATMDS) convey a more severe hematologic phenotype than germline ATRX mutations.",
      "journal": "Blood",
      "year": 2004,
      "pmid": "14592816",
      "doi": "10.1182/blood-2003-09-3360",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14592816/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:7697714",
      "type": "publication",
      "title": "Mutations in a putative global transcriptional regulator cause X-linked mental retardation with alpha-thalassemia (ATR-X syndrome).",
      "journal": "Cell",
      "year": 1995,
      "pmid": "7697714",
      "doi": "10.1016/0092-8674(95)90287-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7697714/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29706636",
      "type": "publication",
      "title": "Does ATRX germline variation predispose to osteosarcoma? Three additional cases of osteosarcoma in two ATR-X syndrome patients.",
      "journal": "European journal of human genetics : EJHG",
      "year": 2018,
      "pmid": "29706636",
      "doi": "10.1038/s41431-018-0147-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29706636/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28371217",
      "type": "publication",
      "title": "Inherited germline ATRX mutation in two brothers with ATR-X syndrome and osteosarcoma.",
      "journal": "American journal of medical genetics. Part A",
      "year": 2017,
      "pmid": "28371217",
      "doi": "10.1002/ajmg.a.38184",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28371217/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29625052",
      "type": "publication",
      "title": "Pathogenic Germline Variants in 10,389 Adult Cancers.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625052",
      "doi": "10.1016/j.cell.2018.03.039",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625052/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42494224",
      "type": "publication",
      "title": "ALT phenotype assessment in IDH-mutant astrocytoma supports biologic consequence of ATRX missense mutations.",
      "journal": "Brain pathology (Zurich, Switzerland)",
      "year": 2026,
      "pmid": "42494224",
      "doi": "10.1111/bpa.70126",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42494224/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31290759",
      "type": "publication",
      "title": "Immunohistochemistry for ATRX Can Miss ATRX Mutations: Lessons From Neuroblastoma.",
      "journal": "The American journal of surgical pathology",
      "year": 2019,
      "pmid": "31290759",
      "doi": "10.1097/PAS.0000000000001322",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31290759/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36541551",
      "type": "publication",
      "title": "Alternative lengthening of telomeres (ALT) in pediatric high-grade gliomas can occur without ATRX mutation and is enriched in patients with pathogenic germline mismatch repair (MMR) variants.",
      "journal": "Neuro-oncology",
      "year": 2023,
      "pmid": "36541551",
      "doi": "10.1093/neuonc/noac278",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36541551/",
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
