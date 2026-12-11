# USP9X — evidence as a cancer driver

USP9X is an X-linked deubiquitinase at Xp11.4. Its cancer literature does not
resolve to one sign, and this file does not force it to. In solid tumours
USP9X behaves as a tumour suppressor: a Sleeping Beauty screen in a mouse
pancreatic model found *Usp9x* the most commonly mutated gene, inactivated in
over half the tumours, with conditional deletion accelerating Kras^G12D^
tumorigenesis and low USP9X in human PDA predicting poor survival
([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)). In lymphoid and
myeloid malignancy it behaves as an oncogene: USP9X stabilises MCL1 and
multiple myeloma patients overexpressing USP9X have a poor prognosis
([PMID:20023629](https://pubmed.ncbi.nlm.nih.gov/20023629/)), and USP9X
stabilises XIAP in aggressive B-cell lymphoma, where high USP9X/XIAP tracks
with shorter event-free survival under spindle-poison chemotherapy
([PMID:27317434](https://pubmed.ncbi.nlm.nih.gov/27317434/)). Adult solid
reporting (TSG, `nonsense` + `disruption`) and paediatric reporting (TSG, plus
hotspot, missense and amplification) both pick the suppressor sign, which is
right for the settings they cover.

**The caveat that matters most is not about cancer.** USP9X escapes X
inactivation, and de novo loss-of-function variants cause recognisable
neurodevelopmental syndromes: a female-specific syndrome from heterozygous
truncation or copy-number loss
([PMID:26833328](https://pubmed.ncbi.nlm.nih.gov/26833328/)) and a male
disorder from partial loss of function
([PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/)). **None of those
phenotypes is neoplastic, so USP9X does not carry a `germline` class here** —
`germline` means germline predisposition to cancer, and no inherited USP9X
allele has been shown to confer one. Germline reporting was nevertheless switched on
indiscriminately for this gene,
and a truncating USP9X variant surfacing from that path is a plausible
incidental finding of a diagnosable, non-oncological germline condition.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 12 entries, best 6 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 8 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — TSG, moderate confidence

The anchor is Pérez-Mancera 2012
([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)): Sleeping Beauty
transposon mutagenesis in a mouse model of pancreatic ductal preneoplasia
identified *Usp9x* as the most commonly mutated gene, inactivated in over 50%
of tumours; loss of Usp9x enhanced transformation and protected cells from
anoikis; conditional *Usp9x* deletion cooperated with Kras^G12D^ to accelerate
tumorigenesis; and in human PDA, low USP9X protein and mRNA correlated with
poor post-surgical survival, with USP9X levels inversely associated with
metastatic burden. The paper explicitly reverses an earlier pro-survival
reading of USP9X in human neoplasia, which is exactly the kind of sign
correction this repository cares about — and it corrects it *towards* the
suppressor call the panels make.

Supporting this in human tumours, frameshift mutations of USP9X have been
reported in colorectal cancers with downregulated expression
([PMID:27770309](https://pubmed.ncbi.nlm.nih.gov/27770309/)) — though that is
a short Letter, not a cohort paper, and it carries correspondingly little
weight.

Confidence is moderate rather than high because the strongest result is a
mouse insertional screen with human correlative data, not a human somatic
mutation cohort reaching significance on its own.

### Haematological — ONCO, moderate confidence; no panel here claims it

This group was reviewed in this pass. No haematological panel in this
repository lists USP9X, so there is no claim to test — but the literature is
substantial, replicated across several diseases, and it runs the **opposite**
way to the solid-tumour call, which is why the whole-gene verdict is
`mixed-signals`.

USP9X stabilises MCL1 by removing K48-linked polyubiquitin; increased USP9X
correlates with increased MCL1 in human follicular and diffuse large B-cell
lymphomas, myeloma patients overexpressing USP9X have poor prognosis, and USP9X
knockdown sensitises cells to the BH3 mimetic ABT-737
([PMID:20023629](https://pubmed.ncbi.nlm.nih.gov/20023629/)). Independently,
USP9X is the mitotic deubiquitinase of XIAP: primary aggressive B-cell lymphoma
samples show high USP9X correlating with XIAP overexpression, high USP9X/XIAP
is associated with shorter event-free survival under spindle-poison-containing
chemotherapy, and knockdown of either delays lymphoma development in an
Eµ-Myc model ([PMID:27317434](https://pubmed.ncbi.nlm.nih.gov/27317434/)).

In this lineage USP9X is a pro-survival oncoprotein. Anyone extending these
panels to a haematological context must not carry the TSG call across.
Confidence is moderate: two independent mechanisms with human correlative data
and in vivo models, but no somatic mutation cohort.

### Paediatric — TSG, moderate confidence

There is a direct paediatric result, and it is recent. In SHH medulloblastoma
— the most common malignant paediatric brain tumour — USP9X deubiquitinates
and stabilises SUFU, a negative regulator of SHH signalling; loss of USP9X
enhances proliferation in vitro and orthotopic xenograft tumorigenicity in
vivo, and low USP9X in a medulloblastoma tissue array associates with adverse
prognosis ([PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/)). The
mechanism of USP9X loss there is chaperone-mediated autophagy of the protein,
not a genomic event — which matters for which flags can see it.

USP9X does not appear among the 149 putative driver genes of the 961-tumour
childhood cancer landscape
([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)), so the
paediatric case rests on functional work rather than on recurrence.

## Events

### truncating — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- *Usp9x* inactivated in >50% of Sleeping Beauty pancreatic tumours;
  conditional deletion cooperates with Kras^G12D^; low USP9X predicts poor
  survival in human PDA
  ([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)).
- Frameshift mutations of USP9X reported in colorectal cancers with
  downregulated expression
  ([PMID:27770309](https://pubmed.ncbi.nlm.nih.gov/27770309/)).
- Loss of USP9X promotes SHH medulloblastoma growth in vivo
  ([PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/)).

**Refuting**

- Nothing refutes truncation as the right event *type* for a suppressor.
  Searched `passenger`, `false positive`, `reappraisal` and the Lawrence 2013
  artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/));
  USP9X is a long gene, which is the profile Lawrence flags, but its support
  here is functional rather than recurrence-based, so the artefact argument
  does not bite.

**Germline incidental-finding hazard — read before enabling this flag.** De
novo heterozygous truncating mutations and copy-number loss of USP9X cause a
recognisable female-specific syndrome with developmental delay, characteristic
facies, short stature, choanal atresia, anal abnormalities, polydactyly, heart
defects, cleft palate and structural brain abnormalities — 17 affected
females in the defining cohort
([PMID:26833328](https://pubmed.ncbi.nlm.nih.gov/26833328/)). In males,
partial loss of function produces a distinct neurodevelopmental and
behavioural disorder
([PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/)). USP9X is
hemizygous in males and escapes X inactivation in females, so a germline
truncating allele presents at an allele fraction that somatic filters do not
automatically reject. Adult solid reporting leaves germline reporting off, so
that path is somatic-only by design — but the protection is only as good as the
tumour-normal subtraction, and elsewhere germline reporting is switched on
indiscriminately.

### disruption — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- The pancreatic evidence *is* disruption evidence: Sleeping Beauty
  insertional mutagenesis disrupts the gene body, and *Usp9x* was the most
  frequently hit gene in the screen
  ([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)).

**Refuting**

- None found.

The caveat is that a transposon insertion in mouse is not a structural variant
in a human tumour. No human cohort reporting recurrent structural disruption
of USP9X was found in these searches. The direction is right; the human
frequency is unestablished.

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting** — none. **Refuting** — none.

No recurrent somatic hotspot has been described in USP9X. The flag is also
mechanistically odd on rows the same panels label TSG: hotspot recurrence is
the signature of gain of function, and every functional result for USP9X in
solid and paediatric tumours is loss of function
([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/),
[PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/)). Recorded as
untested rather than refuting, because no one has published a test of it
either way.

### missense — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None. No human tumour cohort reports recurrent somatic missense in USP9X.

**Refuting**

- The functionally characterised USP9X missense variants are **germline**
  developmental-disorder alleles, not somatic drivers. Two of three variants
  in the original X-linked ID families were missense, and they failed to
  rescue axonal growth and neuronal migration in a *Usp9x* knockout background
  ([PMID:24607389](https://pubmed.ncbi.nlm.nih.gov/24607389/)).
- Twelve missense variants showed strong evidence of pathogenicity for a male
  neurodevelopmental syndrome under clinical ACMG-style assessment of 44
  variants ([PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/)).
- A hemizygous USP9X missense variant has also been implicated in multiple
  epiphyseal dysplasia ([PMID:35907616](https://pubmed.ncbi.nlm.nih.gov/35907616/)).

Reporting USP9X missense as a somatic driver event in a paediatric assay is
therefore more likely to surface a germline developmental-disorder allele —
in exactly the age group where such alleles are present and clinically
relevant — than to surface a driver. Adult solid reporting leaves this event off; paediatric reporting and one
other adult setting switch it on.

### amplification — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- High USP9X is pro-tumour in a different lineage: it stabilises MCL1,
  correlates with MCL1 in follicular and diffuse large B-cell lymphoma, and
  predicts poor prognosis in multiple myeloma
  ([PMID:20023629](https://pubmed.ncbi.nlm.nih.gov/20023629/)); high USP9X
  also stabilises XIAP and tracks with worse outcome in aggressive B-cell
  lymphoma ([PMID:27317434](https://pubmed.ncbi.nlm.nih.gov/27317434/)). If a
  gain of USP9X dosage mattered anywhere, it would be there.

**Refuting**

- In the settings these panels cover, the driver direction is loss, not gain:
  USP9X suppresses pancreatic ductal adenocarcinoma
  ([PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/)) and SHH
  medulloblastoma ([PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/)).
  Flagging amplification on a row labelled TSG reports the opposite sign to
  the gene's own class on the same line.

No cohort reporting recurrent USP9X amplification in any tumour type was found
(`USP9X[Title] AND (mutation OR mutations OR amplification OR copy
number)[Title]` returns nine records, none of them a copy-number cohort). Note
also that in both solid settings the published mechanism of USP9X loss is
protein-level — chaperone-mediated autophagy in medulloblastoma — which no
copy-number flag can detect.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No cohort reports recurrent homozygous deletion of USP9X, in any
  tumour type.

**Refuting**

- None found.

The direction would be coherent — USP9X loss is the driver direction in
pancreatic and medulloblastoma settings — but the event is a blanket
setting rather than a per-gene judgement, and no copy
number data stands behind it. Adult solid reporting leaves deletion off for this
gene.

### germline — refuting (moderate)

Groups: adult_solid

**Supporting**

- None. No inherited USP9X allele has been shown to predispose to cancer.

**Refuting**

- De novo heterozygous USP9X loss of function causes a female-specific
  neurodevelopmental syndrome with congenital malformations — not a tumour
  syndrome ([PMID:26833328](https://pubmed.ncbi.nlm.nih.gov/26833328/)).
- Partial loss of function in males causes a neurodevelopmental and
  behavioural disorder ([PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/)).
- A hemizygous missense allele has been implicated in multiple epiphyseal
  dysplasia ([PMID:35907616](https://pubmed.ncbi.nlm.nih.gov/35907616/)).

This is the germline-class trap in its textbook form. USP9X has a real,
well-characterised inherited disease literature, and **none of it is
neoplastic**, so the gene takes no `germline` class in this file even though
one adult solid call records `germline` among its classes. Blanket germline reporting
here will return pathogenic alleles for conditions the assay was not asked
about and the reporting pathway is not designed to handle.

## Aliases searched

Aliases from NCBI Gene GeneID:8239 (read 2026-12-08 via E-utilities
`esummary`; `otheraliases`: DFFRX, FAF, FAF-X, FAM, MRX99, MRXS99F, XLID99,
hFAM) and cross-checked against HGNC:12632 on 2026-12-04. USP9X maps to
Xp11.4. Every alias listed belongs to this gene; the Y-linked paralogue
**USP9Y** was kept out, and no USP9Y result is cited here.

| Query | Yield |
| --- | --- |
| `USP9X[Title] AND (tumor suppressor OR tumour suppressor OR pancreatic)[Title]` | 11 — includes the Nature PDA paper |
| `USP9X[Title] AND (MCL1 OR Mcl-1)[Title]` | 18 — the oncogenic/pro-survival side |
| `USP9X[Title] AND (myeloma OR lymphoma OR leukemia OR leukaemia)[Title]` | 33 — the haematological literature this pass reviewed: MCL1, XIAP in aggressive B-cell lymphoma, Bcr-Abl/CML, mantle cell lymphoma, cutaneous T-cell lymphoma |
| `USP9X[Title] AND (mutation OR mutations OR amplification OR copy number)[Title]` | 9 — no copy-number cohort; mostly germline syndromes |
| `USP9X[Title] AND (intellectual disability OR neurodevelopmental)[Title]` | 10 — the germline incidental-finding literature |
| `USP9X[Title] AND (medulloblastoma OR neuroblastoma OR paediatric OR pediatric OR childhood)[Title]` | 2 — one is the SHH-MB paper, one is unrelated pneumonia pharmacology |
| `DFFRX[Title]` | 1 — a doublecortin-interaction neuroscience paper, not cancer |
| `FAF-X[Title] OR hFAM[Title] OR MRXS99F[Title] OR XLID99[Title] OR MRX99[Title]` | 0 — PubMed dropped every term; checked, empty |

`FAF` and `FAM` were not searched as title strings: `FAF` denotes
Fas-associated factor 1 (a different gene) and `FAM` is parsed as an ordinary
English fragment, so neither returns a usable set. This is a limitation of the
query, not a statement about the literature — the MeSH-mapped searches above
cover the gene under its indexed concept regardless of the symbol used.

## Sources

Publications resolved through PubMed on 2026-12-04 and 2026-12-08. The NCBI and
HGNC records were fetched through E-utilities and rest.genenames.org.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | The deubiquitinase USP9X suppresses pancreatic ductal adenocarcinoma. *Nature* | 2012 | [PMID:22699621](https://pubmed.ncbi.nlm.nih.gov/22699621/) · [doi](https://doi.org/10.1038/nature11114) |
| 2 | Deubiquitinase USP9X stabilizes MCL1 and promotes tumour cell survival. *Nature* | 2010 | [PMID:20023629](https://pubmed.ncbi.nlm.nih.gov/20023629/) · [doi](https://doi.org/10.1038/nature08646) |
| 3 | USP9X stabilizes XIAP to regulate mitotic cell death and chemoresistance in aggressive B-cell lymphoma. *EMBO Mol Med* | 2016 | [PMID:27317434](https://pubmed.ncbi.nlm.nih.gov/27317434/) · [doi](https://doi.org/10.15252/emmm.201506047) |
| 4 | CMA-mediated USP9X degradation promotes SHH medulloblastoma progression by facilitating SUFU ubiquitination. *Clin Transl Med* | 2026 | [PMID:41797322](https://pubmed.ncbi.nlm.nih.gov/41797322/) · [doi](https://doi.org/10.1002/ctm2.70635) |
| 5 | USP9X, a Putative Tumor Suppressor Gene, Exhibits Frameshift Mutations in Colorectal Cancers. *Pathol Oncol Res* | 2017 | [PMID:27770309](https://pubmed.ncbi.nlm.nih.gov/27770309/) · [doi](https://doi.org/10.1007/s12253-016-0140-z) |
| 6 | De Novo Loss-of-Function Mutations in USP9X Cause a Female-Specific Recognizable Syndrome with Developmental Delay and Congenital Malformations. *Am J Hum Genet* | 2016 | [PMID:26833328](https://pubmed.ncbi.nlm.nih.gov/26833328/) · [doi](https://doi.org/10.1016/j.ajhg.2015.12.015) |
| 7 | Partial Loss of USP9X Function Leads to a Male Neurodevelopmental and Behavioral Disorder Converging on Transforming Growth Factor β Signaling. *Biol Psychiatry* | 2020 | [PMID:31443933](https://pubmed.ncbi.nlm.nih.gov/31443933/) · [doi](https://doi.org/10.1016/j.biopsych.2019.05.028) |
| 8 | Mutations in USP9X are associated with X-linked intellectual disability and disrupt neuronal cell migration and growth. *Am J Hum Genet* | 2014 | [PMID:24607389](https://pubmed.ncbi.nlm.nih.gov/24607389/) · [doi](https://doi.org/10.1016/j.ajhg.2014.02.004) |
| 9 | Exome sequencing revealed USP9X and COL2A1 mutations in a large family with multiple epiphyseal dysplasia. *Bone* | 2022 | [PMID:35907616](https://pubmed.ncbi.nlm.nih.gov/35907616/) · [doi](https://doi.org/10.1016/j.bone.2022.116508) |
| 10 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 12 | NCBI Gene — USP9X, GeneID:8239 | — | [ncbi.nlm.nih.gov/gene/8239](https://www.ncbi.nlm.nih.gov/gene/8239) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "USP9X",
  "hgnc_id": "HGNC:12632",
  "aliases": [
    "DFFRX",
    "FAF",
    "FAF-X",
    "FAM",
    "MRX99",
    "MRXS99F",
    "XLID99",
    "hFAM"
  ],
  "aliases_source": "NCBI Gene GeneID:8239, read 2026-12-08 via E-utilities esummary (otheraliases); cross-checked against HGNC:12632 via rest.genenames.org on 2026-12-04 (alias_symbol DFFRX, FAF, FAF-X, MRX99)",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "USP9X is a genuine cancer gene whose sign splits by lineage: a tumour suppressor in pancreatic, colorectal and SHH-medulloblastoma settings, and a pro-survival MCL1- and XIAP-stabilising oncoprotein in lymphoma and myeloma. Every curated call says TSG, one adds a germline class, and that germline call is not supported here - every inherited USP9X phenotype described is neurodevelopmental or skeletal, none of it neoplastic.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "pancreatic ductal adenocarcinoma",
        "colorectal"
      ],
      "note": "Usp9x was the most frequently inactivated gene in a Sleeping Beauty pancreatic screen and conditional deletion cooperated with KrasG12D; low USP9X predicts poor survival in human PDA. Confidence is moderate because the strongest genetic evidence is a mouse screen, not a human somatic cohort, and no germline class is recorded because no inherited USP9X allele predisposes to cancer."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "multiple myeloma",
        "diffuse large B-cell lymphoma",
        "follicular lymphoma"
      ],
      "note": "Reviewed in this pass: USP9X stabilises MCL1 and XIAP, high USP9X marks poor prognosis in myeloma and shorter event-free survival in aggressive B-cell lymphoma, and knockdown sensitises to BH3 mimetics and spindle poisons. No panel here lists USP9X in this group, and the TSG call made for solid tumours must not be carried across."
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
        "SHH medulloblastoma"
      ],
      "note": "USP9X stabilises SUFU and restrains SHH signalling; its loss enhances medulloblastoma growth in vivo and low USP9X marks adverse prognosis. The mechanism of loss published there is protein degradation, not a genomic event."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22699621",
        "PMID:27770309",
        "PMID:41797322"
      ],
      "refuting": [],
      "note": "Loss-of-function is the right direction for USP9X in solid and paediatric settings, supported by a mouse insertional screen, a colorectal frameshift letter and in vivo medulloblastoma work. The hazard is not the sign but the source: germline truncating USP9X alleles cause recognisable non-neoplastic syndromes and can survive somatic filtering."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22699621"
      ],
      "refuting": [],
      "note": "Sleeping Beauty insertional mutagenesis disrupts the gene body and Usp9x was the most frequently hit gene in that screen. A transposon insertion in mouse is not a structural variant in a human tumour, and no human cohort reports recurrent USP9X disruption."
    },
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
      "note": "No recurrent somatic hotspot has been described in USP9X. A hotspot flag asserts a gain-of-function signature on rows every panel labels TSG, which is internally inconsistent, but nobody has published a test of it either way."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:24607389",
        "PMID:31443933",
        "PMID:35907616"
      ],
      "note": "No human tumour cohort reports recurrent somatic USP9X missense; every functionally characterised USP9X missense variant is a germline developmental-disorder or skeletal-dysplasia allele. In a paediatric assay this flag is more likely to surface such an allele than a driver."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:20023629",
        "PMID:27317434"
      ],
      "refuting": [
        "PMID:22699621",
        "PMID:41797322"
      ],
      "note": "High USP9X is pro-tumour in myeloma and aggressive B-cell lymphoma, so a dosage gain would matter in that lineage, but in the settings these panels cover the driver direction is loss. No cohort reports recurrent USP9X amplification in any tumour type, and flagging it on a TSG row reports the opposite sign to the gene's own class."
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
      "note": "No cohort reports recurrent homozygous deletion of USP9X in any tumour type. The direction would be coherent with the suppressor call, but the event is a blanket setting rather than a per-gene judgement, and adult solid reporting leaves it off."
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
        "PMID:26833328",
        "PMID:31443933",
        "PMID:35907616"
      ],
      "note": "No inherited USP9X allele has been shown to predispose to cancer; the described germline phenotypes are a female-specific neurodevelopmental syndrome, a male neurodevelopmental and behavioural disorder, and multiple epiphyseal dysplasia. One adult solid call records a germline class for this gene and this review does not support it, because germline here means predisposition to cancer and these phenotypes are not neoplastic."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 12 entries, best 6 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 8 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:22699621",
      "type": "publication",
      "title": "The deubiquitinase USP9X suppresses pancreatic ductal adenocarcinoma.",
      "journal": "Nature",
      "year": 2012,
      "pmid": "22699621",
      "doi": "10.1038/nature11114",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22699621/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:20023629",
      "type": "publication",
      "title": "Deubiquitinase USP9X stabilizes MCL1 and promotes tumour cell survival.",
      "journal": "Nature",
      "year": 2010,
      "pmid": "20023629",
      "doi": "10.1038/nature08646",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20023629/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27317434",
      "type": "publication",
      "title": "USP9X stabilizes XIAP to regulate mitotic cell death and chemoresistance in aggressive B-cell lymphoma.",
      "journal": "EMBO molecular medicine",
      "year": 2016,
      "pmid": "27317434",
      "doi": "10.15252/emmm.201506047",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27317434/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41797322",
      "type": "publication",
      "title": "CMA-mediated USP9X degradation promotes SHH medulloblastoma progression by facilitating SUFU ubiquitination.",
      "journal": "Clinical and translational medicine",
      "year": 2026,
      "pmid": "41797322",
      "doi": "10.1002/ctm2.70635",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41797322/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27770309",
      "type": "publication",
      "title": "USP9X, a Putative Tumor Suppressor Gene, Exhibits Frameshift Mutations in Colorectal Cancers.",
      "journal": "Pathology oncology research",
      "year": 2017,
      "pmid": "27770309",
      "doi": "10.1007/s12253-016-0140-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27770309/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26833328",
      "type": "publication",
      "title": "De Novo Loss-of-Function Mutations in USP9X Cause a Female-Specific Recognizable Syndrome with Developmental Delay and Congenital Malformations.",
      "journal": "American journal of human genetics",
      "year": 2016,
      "pmid": "26833328",
      "doi": "10.1016/j.ajhg.2015.12.015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26833328/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31443933",
      "type": "publication",
      "title": "Partial Loss of USP9X Function Leads to a Male Neurodevelopmental and Behavioral Disorder Converging on Transforming Growth Factor β Signaling.",
      "journal": "Biological psychiatry",
      "year": 2020,
      "pmid": "31443933",
      "doi": "10.1016/j.biopsych.2019.05.028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31443933/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24607389",
      "type": "publication",
      "title": "Mutations in USP9X are associated with X-linked intellectual disability and disrupt neuronal cell migration and growth.",
      "journal": "American journal of human genetics",
      "year": 2014,
      "pmid": "24607389",
      "doi": "10.1016/j.ajhg.2014.02.004",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24607389/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35907616",
      "type": "publication",
      "title": "Exome sequencing revealed USP9X and COL2A1 mutations in a large family with multiple epiphyseal dysplasia.",
      "journal": "Bone",
      "year": 2022,
      "pmid": "35907616",
      "doi": "10.1016/j.bone.2022.116508",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35907616/",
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
      "id": "PMID:23770567",
      "type": "publication",
      "title": "Mutational heterogeneity in cancer and the search for new cancer-associated genes.",
      "journal": "Nature",
      "year": 2013,
      "pmid": "23770567",
      "doi": "10.1038/nature12213",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23770567/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:ncbi-gene-8239",
      "type": "database",
      "title": "NCBI Gene — USP9X, GeneID:8239, Xp11.4, also known as DFFRX, FAF, FAF-X, FAM, MRX99, MRXS99F, XLID99, hFAM",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/8239",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
