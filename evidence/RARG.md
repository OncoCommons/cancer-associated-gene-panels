# RARG — evidence as a cancer driver

RARG (retinoic acid receptor gamma; NCBI also lists `NR1B3`, `RARC` and `RARgamma`) is
one of three retinoic acid receptors. It has a genuine, well-evidenced driver role — but
not the one the panels in this repository claim. **RARG rearrangement** defines a
distinct subtype of acute myeloid leukaemia that looks morphologically and
immunophenotypically like acute promyelocytic leukaemia, does not respond to all-trans
retinoic acid or arsenic trioxide, and carries a poor prognosis
([PMID:36799929](https://pubmed.ncbi.nlm.nih.gov/36799929/)); since the last review the
oncogenic mechanism has been demonstrated directly, with RARG fusions plus heterozygous
Wt1 loss inducing fully penetrant AML in mice
([PMID:39805831](https://pubmed.ncbi.nlm.nih.gov/39805831/)). That is a haematological,
gain-of-function, fusion event. The curated calls place RARG in **adult solid
tumours** as a **TSG**, with amplification and germline reporting added on top. In
adult solid tumours the published evidence is thin and points both ways — RARgamma loss
predisposed mouse keratinocytes to Ras-induced squamous carcinoma, while high RARG
expression promotes ovarian cancer proliferation — and no human solid-tumour cohort
reports recurrent somatic RARG mutation, deletion or amplification at all. The single
most important caveat is the obvious one for this gene family: the
retinoic-acid-receptor cancer literature is dominated by **RARA**, and none of the
evidence below comes from a RARA paper.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from **NCBI Gene GeneID:5916** on 2026-12-08 via E-utilities `esummary`
(`otheraliases`: `NR1B3`, `RARC`, `RARgamma`), cross-checked against **HGNC:9866**.
`RAR-gamma` and `RAR-γ` are typographic variants used in the literature rather than
NCBI aliases, and are searched as such. Every result below was checked to confirm the
paper is about RARG and not about RARA.

| Alias | Query | Yield |
| --- | --- | --- |
| RARG (HGNC symbol) | `RARG[Title]` | 56 records |
| RARG | `RARG[Title] AND leukemia[Title]`, 2023+ | 32 records — this is where the gene's real driver literature lives, and the 2025 mechanism paper came from it |
| RARG | `RARG[Title] AND (carcinoma OR cancer OR tumor OR hepatocellular OR breast)[Title]` | 5 records only; the solid-tumour literature is tiny |
| RARgamma, RAR-gamma, NR1B3, RARC | with cancer/tumor/leukemia/carcinoma in the title | 35 records; `RARC` is a noisy string and its hits were checked individually |
| RARgamma, RAR-gamma, RARG | with suppressor/suppresses/inhibits/loss/silencing/methylation in the title | 4 records — this is the step that found the mouse keratinocyte tumour-suppressor paper |
| bare symbol, no `[Title]` | `RARG AND (amplification OR copy number) AND cancer`; `RARG AND germline` | 3 and 9 records. **Neither returned a solid-tumour amplification or a cancer-predisposition report.** The germline hits are entirely pharmacogenomic (anthracycline cardiotoxicity) or non-oncological. |
| bare symbol | `RARG AND (passenger OR artefact OR false positive OR reappraisal OR revisited OR driver gene)` | 6 records; **no reappraisal or passenger argument found** |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — direction unsettled, low confidence

Two findings, pointing opposite ways, neither from a human somatic cohort:

- **Tumour-suppressor direction.** Keratinocytes lacking RARgamma — but not those
  lacking RARalpha — were predisposed to v-Ha-Ras-induced squamous cell carcinoma, and
  RARgamma ablation abolished retinoic-acid-induced cell cycle arrest and apoptosis;
  reconstituting the receptor restored sensitivity and reversed tumorigenic potential
  ([PMID:15094780](https://pubmed.ncbi.nlm.nih.gov/15094780/)). A clean mouse genetics
  result, in one tissue, from 2004.
- **Oncogene direction.** In TCGA and GTEx data across 379 ovarian tumours and 88 normal
  ovaries, RARG was highly expressed in tumours and an independent predictor of poor
  overall survival; siRNA knockdown suppressed proliferation and colony formation, and
  knockdown reduced xenograft growth in nude mice with lower Ki-67 and PCNA
  ([PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/)).

Both are real. Neither is a driver-discovery cohort, and together they say the direction
of RARG's effect in solid tissue is tissue-dependent and unsettled. That is what
`mixed-signals` means here, and it is why both `onco` and `tsg` are recorded at low
confidence rather than one of them being picked.

Those two added events have no adult-solid evidence behind them at all. No publication
retrieved reports RARG amplification in a solid tumour; the gene sits at **12q13.13**
(NCBI Gene GeneID:5916), inside a region that carries the CDK4/MDM2 amplicon, so a gain
call at RARG should be checked for segment width before it is read as a RARG event —
a caution derived from map position rather than from a publication, and flagged as
such. And the published germline RARG signal is not a predisposition allele at all (see
below).

### Haematological — ONCO, high confidence (and no panel covers it)

A global cooperative study across 29 study groups and institutions assembled 34 patients
with RARG-rearranged AML ([PMID:36799929](https://pubmed.ncbi.nlm.nih.gov/36799929/)).
The entity is sharply drawn: M3 or M3v morphology in all cases, CD33/CD13/MPO positive
and CD38/CD11b/CD34/HLA-DR negative, normal karyotype in 38% and t(11;12) in 26%,
partner genes CPSF6, NUP98, HNRNPC, HNRNPM, PML and NPM1, with WT1 and NRAS/KRAS as
common co-mutations. **None of the 34 patients responded to ATRA and/or arsenic
trioxide.** Ten died within 45 days of diagnosis; estimated 2-year event-free and
overall survival were 26.7% and 33.5%. A separate case report describes a PML-RARG
fusion in acute promyelocytic leukaemia
([PMID:28555082](https://pubmed.ncbi.nlm.nih.gov/28555082/)) — PML-**RARG**, not
PML-RARA.

Confidence has risen to high since the last review because the mechanism is now
demonstrated rather than inferred. RARG fusions disrupt myeloid differentiation and
promote proliferation and self-renewal of haematopoietic stem and progenitor cells by
upregulating BCL2 and ATF3; overexpression alone gives a preleukaemic phenotype, and
co-occurrence with heterozygous Wt1 loss induces **fully penetrant AML** through MYC and
HOXA9/MEIS1 activation ([PMID:39805831](https://pubmed.ncbi.nlm.nih.gov/39805831/)).
That paper also nominates venetoclax, homoharringtonine and daunorubicin as rational
therapy for RARG-AML.

This is a fusion oncogene with direct treatment consequences, and no panel in this
repository can report it.

### Paediatric — treatment (pharmacogenomic), moderate confidence

Reviewed, and it is not an empty row. RARG p.Ser427Leu (rs2229774) was associated with
anthracycline-induced cardiotoxicity in childhood cancer patients at
P = 5.9 × 10⁻⁸ with odds ratio 4.7, replicated in two further cohorts
([PMID:26237429](https://pubmed.ncbi.nlm.nih.gov/26237429/)). The mechanism has since
been worked through: S427L reduces RARG activity, retinoic-acid pathway activation with
ATRA represses TOP2B — the molecular target of anthracyclines — and ATRA improved
cardiac function in a mouse model of anthracycline cardiotoxicity
([PMID:36331922](https://pubmed.ncbi.nlm.nih.gov/36331922/)). This is `treatment` of the
selection kind, exactly as the skill records pharmacogenomic roles: the genotype changes
what you give the patient and at what dose, and it says nothing about whether RARG
drives anything. No panel in this repository sets `pgx` for RARG, and no
paediatric panel lists the gene at all.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting** — none. **Refuting** — none.

No recurrent somatic hotspot in RARG is described in any cancer type. Worth stating
precisely, because RARG does have a famous recurrent coding variant: p.Ser427Leu
(rs2229774), associated with anthracycline-induced cardiotoxicity
([PMID:26237429](https://pubmed.ncbi.nlm.nih.gov/26237429/)). That variant is
**germline**, and it is a drug-toxicity risk allele, not a tumour hotspot. A
`hotspot` flag will not find it.

### missense — untested (low)

Groups: adult_solid

**Supporting** — none. **Refuting** — none.

Checked, empty for somatic missense in solid tumours. See the hotspot note: the
clinically meaningful RARG missense change is germline and pharmacogenomic.

### truncating — mixed (low)

Groups: adult_solid

**Supporting**

- RARgamma-null keratinocytes were predisposed to Ras-induced squamous cell carcinoma
  and lost retinoic-acid-induced arrest and apoptosis
  ([PMID:15094780](https://pubmed.ncbi.nlm.nih.gov/15094780/)).

**Refuting**

- High RARG expression accelerates ovarian cancer proliferation and knockdown suppresses
  it, so in that tissue the oncogenic state is *presence*, not loss
  ([PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/)).

Mixed at low confidence. The supporting evidence is a mouse model in one tissue; the
refuting evidence is human expression data in another. No human truncating RARG variant
has been reported in a tumour cohort.

### disruption — mixed (moderate)

Groups: adult_solid

**Supporting**

- RARG rearrangement defines a distinct AML subtype across 34 patients, with six
  different partner genes and a shared transcriptomic cluster
  ([PMID:36799929](https://pubmed.ncbi.nlm.nih.gov/36799929/)).
- RARG fusions are oncogenic in function, not only in association: with heterozygous
  Wt1 loss they induce fully penetrant AML in mice
  ([PMID:39805831](https://pubmed.ncbi.nlm.nih.gov/39805831/)).
- PML-RARG fusion in acute promyelocytic leukaemia
  ([PMID:28555082](https://pubmed.ncbi.nlm.nih.gov/28555082/)).

**Refuting**

- Against the *sign* the flag implies rather than against the event: the ovarian data
  show RARG driving proliferation when present, not when lost
  ([PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/)).

This is the event where the panel is closest to right and still wrong. Structural
rearrangement of RARG is a well-evidenced recurrent driver — but in AML, in a group no
panel assigns RARG to, and as a **fusion oncogene**, not as inactivation. A
`disruption` call on a gene classed TSG in an adult-solid panel would be read as
loss of function. The flag might fire on the right kind of event and still be
interpreted with the wrong sign, which is worse than not firing.

### deletion — mixed (low)

Groups: adult_solid

**Supporting**

- Loss-of-function direction in mouse keratinocytes
  ([PMID:15094780](https://pubmed.ncbi.nlm.nih.gov/15094780/)).

**Refuting**

- Overexpression, not loss, is what the ovarian data show
  ([PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/)).

No human series reports RARG deletion as a recurrent cancer event.

### amplification — untested (moderate)

Groups: adult_solid

**Supporting** — none. **Refuting** — none.

Searched `RARG AND (amplification OR copy number) AND cancer`: three records, all of
them RARG-fusion AML reports or a pan-cancer nuclear-receptor expression survey, and
none reporting RARG amplification as a driver. Checked, empty. The structural caution
is map position, not a publication: RARG lies at 12q13.13, within the region carrying
the CDK4/MDM2 amplicon, so a gain call here should be checked for segment width.

### germline — untested (moderate)

Groups: adult_solid

**Supporting** — none. **Refuting** — none.

No study reports germline RARG variants predisposing to cancer. `RARG AND germline`
returns nine records; every one is either pharmacogenomic (anthracycline
cardiotoxicity, PMID:26237429 and PMID:36331922), a review, or mouse germ-cell biology
that has nothing to do with predisposition. **The germline RARG signal that does exist
is a chemotherapy-toxicity risk allele, which is `treatment`, not `germline`** —
germline predisposition means predisposition to cancer, and no such phenotype is
published for this gene. Germline reporting here would therefore surface a variant class
nobody has shown to carry cancer risk.

## Sources

Resolved through PubMed on 2026-12-08 (PMID:39805831, PMID:36331922) and on 2026-12-04
for the sources carried forward from the previous review.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | A global study for acute myeloid leukemia with RARG rearrangement. *Blood advances* | 2023 | [PMID:36799929](https://pubmed.ncbi.nlm.nih.gov/36799929/) · [doi](https://doi.org/10.1182/bloodadvances.2022008364) |
| 2 | Identification of a novel PML-RARG fusion in acute promyelocytic leukemia. *Leukemia* | 2017 | [PMID:28555082](https://pubmed.ncbi.nlm.nih.gov/28555082/) · [doi](https://doi.org/10.1038/leu.2017.167) |
| 3 | A coding variant in RARG confers susceptibility to anthracycline-induced cardiotoxicity in childhood cancer. *Nature genetics* | 2015 | [PMID:26237429](https://pubmed.ncbi.nlm.nih.gov/26237429/) · [doi](https://doi.org/10.1038/ng.3374) |
| 4 | High expression of RARG accelerates ovarian cancer progression by regulating cell proliferation. *Frontiers in oncology* | 2022 | [PMID:36523991](https://pubmed.ncbi.nlm.nih.gov/36523991/) · [doi](https://doi.org/10.3389/fonc.2022.1063031) |
| 5 | RARgamma acts as a tumor suppressor in mouse keratinocytes. *Oncogene* | 2004 | [PMID:15094780](https://pubmed.ncbi.nlm.nih.gov/15094780/) · [doi](https://doi.org/10.1038/sj.onc.1207682) |
| 6 | Oncogenic role of RARG rearrangements in acute myeloid leukemia resembling acute promyelocytic leukemia. *Nature communications* | 2025 | [PMID:39805831](https://pubmed.ncbi.nlm.nih.gov/39805831/) · [doi](https://doi.org/10.1038/s41467-024-55047-7) |
| 7 | All-trans retinoic acid (ATRA) regulates key genes in the RARG-TOP2B pathway and reduces anthracycline-induced cardiotoxicity. *PloS one* | 2022 | [PMID:36331922](https://pubmed.ncbi.nlm.nih.gov/36331922/) · [doi](https://doi.org/10.1371/journal.pone.0276541) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "RARG",
  "hgnc_id": "HGNC:9866",
  "aliases": [
    "NR1B3",
    "RARC",
    "RARgamma",
    "RAR-gamma"
  ],
  "aliases_source": "NCBI Gene GeneID:5916, read 2026-12-08 via E-utilities esummary (otheraliases: NR1B3, RARC, RARgamma); record confirmed as 'retinoic acid receptor gamma' at 12q13.13 and cross-checked against HGNC:9866. 'RAR-gamma' is a literature spelling rather than an NCBI alias and was searched as such.",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "RARG has a real and now functionally proven driver role - RARG rearrangement defines an ATRA- and arsenic-resistant APL-like subtype of AML, and RARG fusions with Wt1 loss induce fully penetrant AML in mice - but it is a fusion oncogene in a haematological setting, while all five panels list RARG only in adult solid tumours as a TSG. In adult solid tumours the evidence runs both ways (tumour-suppressor in mouse keratinocytes, growth-promoting when overexpressed in ovarian cancer), no cohort reports recurrent somatic mutation, deletion or amplification, and the only published germline signal is an anthracycline-cardiotoxicity risk allele rather than a cancer predisposition.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "cutaneous squamous cell carcinoma",
        "ovarian carcinoma"
      ],
      "note": "Both classes are recorded at low confidence because the two published results point in opposite directions in different tissues and neither is a driver-discovery cohort: RARgamma loss predisposed mouse keratinocytes to Ras-induced squamous carcinoma (PMID:15094780), while high RARG expression drives ovarian cancer proliferation and knockdown suppresses it (PMID:36523991). No human solid-tumour cohort reports recurrent somatic RARG mutation, deletion or amplification, so the panels' TSG call is not established in the group where they make it."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia, RARG-rearranged (APL-like)"
      ],
      "note": "RARG rearrangement defines a distinct APL-like AML subtype across 34 patients from 29 study groups, resistant to ATRA and arsenic trioxide with 2-year overall survival of 33.5% (PMID:36799929), and the mechanism is now demonstrated: RARG fusions plus heterozygous Wt1 loss induce fully penetrant AML via MYC and HOXA9/MEIS1 (PMID:39805831). No panel in this repository lists RARG haematologically, so the gene's best-evidenced cancer association is the one the repository cannot report."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "childhood cancer, anthracycline-treated"
      ],
      "note": "Treatment of the selection kind, not a driver role: germline RARG p.Ser427Leu (rs2229774) was associated with anthracycline-induced cardiotoxicity in childhood cancer at P = 5.9e-8 and OR 4.7 with two replication cohorts (PMID:26237429), and the mechanism has been worked through to TOP2B repression with ATRA rescue in mice (PMID:36331922). No paediatric panel here lists RARG and none sets pgx for it, so this marker is invisible to the repository."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic hotspot in RARG is described in any cancer type. The gene's famous recurrent coding variant, p.Ser427Leu (rs2229774), is germline and is an anthracycline-cardiotoxicity risk allele (PMID:26237429), so a somatic hotspot flag will never find it."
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
      "note": "Checked and empty for recurrent somatic RARG missense in solid tumours, under the HGNC symbol and all three NCBI aliases. The clinically meaningful RARG missense change is germline and pharmacogenomic rather than somatic."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:15094780"
      ],
      "refuting": [
        "PMID:36523991"
      ],
      "note": "The supporting evidence is a mouse genetics result in one tissue: RARgamma-null keratinocytes were predisposed to Ras-induced squamous carcinoma and lost retinoic-acid-induced arrest. Against it, the ovarian data show RARG driving proliferation when present rather than when lost, and no human truncating RARG variant has been reported in a tumour cohort."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:36799929",
        "PMID:39805831",
        "PMID:28555082"
      ],
      "refuting": [
        "PMID:36523991"
      ],
      "note": "Structural rearrangement of RARG is a well-evidenced and now functionally proven recurrent driver, but in AML rather than adult solid tumours and as a gain-of-function fusion rather than inactivation. A disruption call on a gene classed TSG in an adult-solid panel would be read as loss of function, so the flag could fire on the right event with the wrong sign."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:15094780"
      ],
      "refuting": [
        "PMID:36523991"
      ],
      "note": "The loss-of-function direction rests on the mouse keratinocyte model; the ovarian data argue that overexpression rather than loss is the oncogenic state. No human series reports RARG deletion as a recurrent cancer event."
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
      "note": "Searched RARG with amplification and copy-number terms: three records, all RARG-fusion AML reports or a pan-cancer nuclear-receptor expression survey, none reporting RARG amplification as a driver. Checked, empty. One caution derived from map position rather than a publication: RARG lies at 12q13.13, within the region carrying the CDK4/MDM2 amplicon, so a gain call here should be checked for segment width."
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
      "note": "No study reports germline RARG variants predisposing to cancer; the nine records returned by RARG AND germline are pharmacogenomic, review, or mouse germ-cell biology. The germline RARG signal that does exist is an anthracycline-cardiotoxicity risk allele (PMID:26237429, PMID:36331922), which is a treatment marker and not germline cancer predisposition. Germline reporting here would therefore surface a variant class nobody has shown to carry cancer risk."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:36799929",
      "type": "publication",
      "title": "A global study for acute myeloid leukemia with RARG rearrangement.",
      "journal": "Blood advances",
      "year": 2023,
      "pmid": "36799929",
      "doi": "10.1182/bloodadvances.2022008364",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36799929/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28555082",
      "type": "publication",
      "title": "Identification of a novel PML-RARG fusion in acute promyelocytic leukemia.",
      "journal": "Leukemia",
      "year": 2017,
      "pmid": "28555082",
      "doi": "10.1038/leu.2017.167",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28555082/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26237429",
      "type": "publication",
      "title": "A coding variant in RARG confers susceptibility to anthracycline-induced cardiotoxicity in childhood cancer.",
      "journal": "Nature genetics",
      "year": 2015,
      "pmid": "26237429",
      "doi": "10.1038/ng.3374",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26237429/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36523991",
      "type": "publication",
      "title": "High expression of RARG accelerates ovarian cancer progression by regulating cell proliferation.",
      "journal": "Frontiers in oncology",
      "year": 2022,
      "pmid": "36523991",
      "doi": "10.3389/fonc.2022.1063031",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36523991/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:15094780",
      "type": "publication",
      "title": "RARgamma acts as a tumor suppressor in mouse keratinocytes.",
      "journal": "Oncogene",
      "year": 2004,
      "pmid": "15094780",
      "doi": "10.1038/sj.onc.1207682",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15094780/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:39805831",
      "type": "publication",
      "title": "Oncogenic role of RARG rearrangements in acute myeloid leukemia resembling acute promyelocytic leukemia.",
      "journal": "Nature communications",
      "year": 2025,
      "pmid": "39805831",
      "doi": "10.1038/s41467-024-55047-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39805831/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36331922",
      "type": "publication",
      "title": "All-trans retinoic acid (ATRA) regulates key genes in the RARG-TOP2B pathway and reduces anthracycline-induced cardiotoxicity.",
      "journal": "PloS one",
      "year": 2022,
      "pmid": "36331922",
      "doi": "10.1371/journal.pone.0276541",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36331922/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
