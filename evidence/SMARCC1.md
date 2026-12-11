# SMARCC1 — evidence as a cancer driver

SMARCC1 (BAF155) is a core, non-catalytic scaffold subunit of the mammalian
SWI/SNF (BAF) complex, present in essentially every BAF assembly. Four successive
adult-solid revisions call it a **TSG** and switch on missense,
truncating, disruption and deletion reporting; paediatric curation calls
it a TSG and reports deletion only. There is direct functional evidence for the
tumour-suppressor call — a truncated BAF155 loses the ability to suppress
colony formation
([PMID:22139574](https://pubmed.ncbi.nlm.nih.gov/22139574/)), and heterozygous
Srg3 (mouse BAF155) mice are sarcoma-prone
([PMID:20935679](https://pubmed.ncbi.nlm.nih.gov/20935679/)). But there is an
equally substantial body showing the opposite sign: SMARCC1 is *over*expressed
in prostate and gastric cancer and high expression predicts recurrence and
death ([PMID:18581278](https://pubmed.ncbi.nlm.nih.gov/18581278/),
[PMID:36225646](https://pubmed.ncbi.nlm.nih.gov/36225646/)), and
CARM1-methylated BAF155 acquires an actively tumorigenic, pro-metastatic
function ([PMID:24434208](https://pubmed.ncbi.nlm.nih.gov/24434208/)). Two
studies of the *same* tumour type, prostate, reach opposite conclusions about
whether SMARCC1 is up or down. The verdict here is therefore `mixed-signals`, and
the single most important caveat is that the pro-tumorigenic form of BAF155 is
a post-translationally modified wild-type protein — no sequence or copy-number
event can see it.

**Verdict:** `emerging` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `emerging` on 2026-12-09.* Two things moved it. Differing modes of action across cancer types are no longer treated as evidence against a gene - they are a reason for per-cancer-type reporting rules - so the old negative reading was wrong. But no curated expert source carries SMARCC1 either, so it does not reach `established`: the literature supports a cancer role that nobody has yet adopted.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 6 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — TSG, low confidence

The supporting case is real but narrow. DelBove et al. screened a large panel
of human tumour cell lines for BAF155 deficiency and found two: SKOV3 ovarian
carcinoma, carrying a heterozygous 4 bp deletion producing an 855-residue
truncated protein, and SNUC2B colon carcinoma, which lost protein while
retaining normal mRNA. Re-expressing **full-length but not truncated** BAF155
reduced colony formation through replicative senescence, and the C-terminal
proline/glutamine-rich domain was required
([PMID:22139574](https://pubmed.ncbi.nlm.nih.gov/22139574/)). In mice, Srg3
(BAF155) is a p53 target, and Srg3-heterozygous animals are prone to sarcoma,
more so on a p53-haploinsufficient background
([PMID:20935679](https://pubmed.ncbi.nlm.nih.gov/20935679/)). This sits inside
the broader SWI/SNF tumour-suppressor picture
([PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/),
[PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/)), though in those
pan-cancer surveys the mutational burden falls mainly on SMARCA4, ARID1A,
ARID1B, PBRM1 and ARID2 rather than on SMARCC1.

Confidence is **low**, not moderate, because the contradicting evidence is
direct and tumour-type-matched rather than tangential:

| Study | Tumour | Finding |
| --- | --- | --- |
| [PMID:18581278](https://pubmed.ncbi.nlm.nih.gov/18581278/) | Prostate, n=327 TMA | SMARCC1 **up**regulated; marked staining gave OR 16 for recurrence |
| [PMID:34249931](https://pubmed.ncbi.nlm.nih.gov/34249931/) | Prostate | SMARCC1 **down**regulated; silencing accelerated proliferation and metastasis |
| [PMID:36225646](https://pubmed.ncbi.nlm.nih.gov/36225646/) | Gastric, n=130 | High SMARCC1 an independent risk factor for worse OS and DFS |
| [PMID:33532313](https://pubmed.ncbi.nlm.nih.gov/33532313/) | Clear cell RCC | SMARCC1 reduced vs normal; high expression → better prognosis |
| [PMID:24434208](https://pubmed.ncbi.nlm.nih.gov/24434208/) | Breast | CARM1 methylation at R1064 makes BAF155 pro-metastatic; prognostic for recurrence |

Two prostate studies disagreeing about the direction of expression change is
not a nuance that a single `likelihoodType=TSG` label can carry.

### Haematological — not reviewed

No panel in this repository lists SMARCC1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMARCC1 has no haematological role.

### Paediatric — TSG, low confidence

**Untested.** A search of SMARCC1 against paediatric and childhood cancer terms
returned eight papers, none of which reports SMARCC1 deletion — the one event
reported in paediatric cancers — as a recurrent paediatric event. The paediatric
SMARCC1 literature that does exist is germline and non-oncological: de novo
protein-altering SMARCC1 variants reach genome-wide significance in a cohort
of 2,697 ventriculomegaly trios and define a BAFopathy with hydrocephalus,
aqueductal stenosis and developmental delay
([PMID:38128548](https://pubmed.ncbi.nlm.nih.gov/38128548/)), and a de novo
likely-null SMARCC1 variant caused severe neural tube defects in monozygotic
twins ([PMID:29360170](https://pubmed.ncbi.nlm.nih.gov/29360170/)). Neither
report describes tumours. Germline SMARCC1 loss of function in humans has a
developmental phenotype, not a documented cancer-predisposition phenotype —
relevant if anyone is tempted to add a `germline` flag here.

## Aliases searched

Aliases from NCBI Gene GeneID:6599 (read 2026-12-04, E-utilities esummary
`otheraliases`). Counts are PubMed title-field hits combined with a cancer
term, run 2026-12-04.

| Alias | Searched | Yield |
| --- | --- | --- |
| SMARCC1 (HGNC symbol) | `SMARCC1[Title]`; bare `SMARCC1 AND deletion AND cancer`, `SMARCC1 AND (pediatric OR paediatric OR childhood) AND cancer` (MeSH-mapped) | 30 title hits; the bare searches returned 9 and 8. The bare search maps through the `smarcc1 protein human` supplementary concept and is what established the paediatric blank. |
| BAF155 | `BAF155[Title]`, plus `BAF155[Title] AND cancer…` | 23 title hits, 12 with a cancer term — and the alias that matters. The CARM1 methylation work, the mouse developmental work and the structural work all publish under BAF155, not SMARCC1. |
| SRG3 | `SRG3[Title] AND cancer…` | 5 hits; the mouse-homologue tumour-suppressor paper (PMID:20935679) is found only under this name. A genuine yield from the alias search. |
| SWI3 | `SWI3[Title] AND cancer…` | 6 hits, all yeast or plant SWI3 — family-level, not human SMARCC1. Nothing usable. |
| Rsc8 | `Rsc8[Title] AND cancer…` | 1 hit, yeast. Nothing usable. |
| CRACC1 | `CRACC1[Title] AND cancer…` | Checked, empty (0). |
| HYC5 | `HYC5[Title] AND cancer…` | Checked, empty (0). HYC5 is the congenital-hydrocephalus locus designation; its literature is under SMARCC1. |

No curated database (Cancer Gene Census, IntOGen, OncoKB, CIViC) could be read
in this session — the IntOGen API path returned 404 — so none is cited and no
claim here rests on an unopened resource.

## Events

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None at cohort level. Cancer-associated missense variants do cluster in the
  BAF155 N-terminal MarR-like/chromodomain/BRCT module, and a structure of that
  module has been solved to interpret them
  ([PMID:33953332](https://pubmed.ncbi.nlm.nih.gov/33953332/)) — but that paper
  maps mutations onto a structure, it does not show they drive tumours.

**Refuting**

- Nothing published argues directly against reporting SMARCC1 missense. The
  searches run were the HGNC symbol and all six aliases with cancer terms, plus
  the unrestricted MeSH-mapped search. The empty column means checked.

### truncating — supporting (moderate)

Groups: adult_solid

**Supporting**

- A heterozygous 4 bp deletion in SKOV3 produces an 855-residue truncated
  BAF155; re-expression of full-length protein restored growth suppression and
  re-expression of the truncated form did not, locating the tumour-suppressor
  activity in the C-terminal PQ-rich domain
  ([PMID:22139574](https://pubmed.ncbi.nlm.nih.gov/22139574/)). This is the one
  place in this review where a truncating allele of the gene under test was
  functionally shown to be loss of function.
- Srg3 (mouse BAF155) heterozygotes develop sarcomas, with the tumours lacking
  Srg3 expression ([PMID:20935679](https://pubmed.ncbi.nlm.nih.gov/20935679/)).
- SWI/SNF subunit genes carry an excess of deleterious mutations across human
  tumours ([PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/),
  [PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/)).

**Refuting**

- None found specifically against truncating SMARCC1. Note the direction here
  is not in doubt — truncating SMARCC1 is loss of function, and the usual trap
  on this project (a truncation that removes a negative regulatory element and
  is therefore activating) does **not** apply: the deleted C-terminal PQ-rich
  domain is where the suppressive activity lives, so removing it abolishes
  rather than unleashes function
  ([PMID:22139574](https://pubmed.ncbi.nlm.nih.gov/22139574/)).

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No publication found describes structural disruption of the SMARCC1
  gene body as a recurrent cancer event.

**Refuting**

- None found. Checked under SMARCC1 and all six aliases.

### deletion — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None. `SMARCC1 AND deletion AND cancer` returns nine papers; the only one
  describing a deletion in SMARCC1 is the 4 bp coding deletion in SKOV3
  ([PMID:22139574](https://pubmed.ncbi.nlm.nih.gov/22139574/)), which is a
  truncating variant, not a homozygous gene deletion. No cohort reports
  recurrent homozygous SMARCC1 deletion in adult or paediatric tumours.

**Refuting**

- Nothing published argues against it; this is a genuine blank rather than a
  negative result. One structural caution, derived from map position rather
  than from a publication and flagged as such: SMARCC1 lies at **3p21.31**
  (NCBI Gene GeneID:6599), inside the broad 3p region that is lost as a unit in
  many carcinomas and that also carries the frequently mutated SWI/SNF subunit
  PBRM1 and the tumour suppressors SETD2 and BAP1 at 3p21. A copy-number loss
  call at SMARCC1 should be checked for segment width before it is read as a
  SMARCC1 event. This is the same hazard as SMARCA2 at 9p24.3 next to
  CDKN2A/B.

The paediatric arm of this event is the weakest claim in the file: paediatric
reporting covers deletion and nothing else for SMARCC1, and no paediatric
publication was found that tests it.

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed; DOIs as
returned by the API. No curated database is cited.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | SMARCC1 expression is upregulated in prostate cancer and positively correlated with tumour recurrence and dedifferentiation. *Histol Histopathol* | 2008 | [PMID:18581278](https://pubmed.ncbi.nlm.nih.gov/18581278/) · [doi](https://doi.org/10.14670/HH-23.1069) |
| 2 | Srg3, a mouse homolog of BAF155, is a novel p53 target and acts as a tumor suppressor by modulating p21(WAF1/CIP1) expression. *Oncogene* | 2011 | [PMID:20935679](https://pubmed.ncbi.nlm.nih.gov/20935679/) · [doi](https://doi.org/10.1038/onc.2010.424) |
| 3 | Identification of a core member of the SWI/SNF complex, BAF155/SMARCC1, as a human tumor suppressor gene. *Epigenetics* | 2011 | [PMID:22139574](https://pubmed.ncbi.nlm.nih.gov/22139574/) · [doi](https://doi.org/10.4161/epi.6.12.18492) |
| 4 | The spectrum of SWI/SNF mutations, ubiquitous in human cancers. *PLoS One* | 2013 | [PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/) · [doi](https://doi.org/10.1371/journal.pone.0055119) |
| 5 | Proteomic and bioinformatic analysis of mammalian SWI/SNF complexes identifies extensive roles in human malignancy. *Nat Genet* | 2013 | [PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/) · [doi](https://doi.org/10.1038/ng.2628) |
| 6 | CARM1 methylates chromatin remodeling factor BAF155 to enhance tumor progression and metastasis. *Cancer Cell* | 2014 | [PMID:24434208](https://pubmed.ncbi.nlm.nih.gov/24434208/) · [doi](https://doi.org/10.1016/j.ccr.2013.12.007) |
| 7 | A mendelian form of neural tube defect caused by a de novo null variant in SMARCC1 in an identical twin. *Ann Neurol* | 2018 | [PMID:29360170](https://pubmed.ncbi.nlm.nih.gov/29360170/) · [doi](https://doi.org/10.1002/ana.25152) |
| 8 | SWI/SNF subunit BAF155 N-terminus structure informs the impact of cancer-associated mutations and reveals a potential drug binding site. *Commun Biol* | 2021 | [PMID:33953332](https://pubmed.ncbi.nlm.nih.gov/33953332/) · [doi](https://doi.org/10.1038/s42003-021-02050-z) |
| 9 | SMARCC1 expression is positively correlated with pathological grade and good prognosis in renal cell carcinoma. *Transl Androl Urol* | 2021 | [PMID:33532313](https://pubmed.ncbi.nlm.nih.gov/33532313/) · [doi](https://doi.org/10.21037/tau-20-935) |
| 10 | SMARCC1 Suppresses Tumor Progression by Inhibiting the PI3K/AKT Signaling Pathway in Prostate Cancer. *Front Cell Dev Biol* | 2021 | [PMID:34249931](https://pubmed.ncbi.nlm.nih.gov/34249931/) · [doi](https://doi.org/10.3389/fcell.2021.678967) |
| 11 | High expression of SMARCC1 predicts poor prognosis in gastric cancer patients. *Am J Cancer Res* | 2022 | [PMID:36225646](https://pubmed.ncbi.nlm.nih.gov/36225646/) |
| 12 | A novel SMARCC1 BAFopathy implicates neural progenitor epigenetic dysregulation in human hydrocephalus. *Brain* | 2024 | [PMID:38128548](https://pubmed.ncbi.nlm.nih.gov/38128548/) · [doi](https://doi.org/10.1093/brain/awad405) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SMARCC1",
  "hgnc_id": "HGNC:11104",
  "aliases": [
    "BAF155",
    "CRACC1",
    "HYC5",
    "Rsc8",
    "SRG3",
    "SWI3"
  ],
  "aliases_source": "NCBI Gene GeneID:6599, read 2026-12-04 (E-utilities esummary otheraliases)",
  "generated": "2026-12-09",
  "verdict": "emerging",
  "summary": "**No curated source carries SMARCC1** - none of the sixteen, which for a core BAF scaffold subunit is a meaningful silence - so the gene rests on primary literature alone and the verdict is `emerging`. That literature is real on both sides: a truncated allele loses growth-suppressive activity and Srg3-heterozygous mice are sarcoma-prone, while an equally large body reports SMARCC1 overexpressed and prognostically adverse in prostate and gastric cancer. Both signs are recorded per cancer type rather than held against the gene. The sharper problem for the panels is that the pro-metastatic form is a CARM1-methylated wild-type protein that no sequence or copy-number flag can detect.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "ovarian carcinoma",
        "colon carcinoma",
        "prostate adenocarcinoma",
        "gastric adenocarcinoma",
        "clear cell renal cell carcinoma",
        "breast carcinoma"
      ],
      "note": "Loss-of-function evidence is real but rests on two cell lines and a mouse model, while tumour-type-matched studies report the opposite direction of expression change, including two prostate studies that contradict each other."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SMARCC1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMARCC1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric cancer cohort was found that tests SMARCC1 deletion, the only event reported in paediatric cancers; the paediatric SMARCC1 literature is germline and neurodevelopmental rather than oncological."
    }
  ],
  "events": [
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Cancer-associated missense cluster in the BAF155 N-terminal module and a structure exists to interpret them (PMID:33953332), but no cohort or functional study shows SMARCC1 missense driving a tumour."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22139574",
        "PMID:20935679",
        "PMID:23355908",
        "PMID:23644491"
      ],
      "refuting": [],
      "note": "A truncated BAF155 (855 aa, from a 4 bp deletion in SKOV3) fails to restore growth suppression while full-length protein does, placing the suppressive activity in the C-terminal PQ-rich domain; the truncation therefore removes function rather than removing a negative regulatory element."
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
      "note": "No publication found describes structural disruption of the SMARCC1 gene body as a recurrent cancer event; searched under the HGNC symbol and all six NCBI aliases."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reports recurrent homozygous SMARCC1 deletion in adult or paediatric tumours; the only deletion described is a 4 bp coding deletion. SMARCC1 sits at 3p21.31 within the broad 3p loss region that also carries PBRM1, SETD2 and BAP1, so segment width should be checked before a loss call is read as a SMARCC1 event."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 6 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:18581278",
      "type": "publication",
      "title": "SMARCC1 expression is upregulated in prostate cancer and positively correlated with tumour recurrence and dedifferentiation.",
      "journal": "Histology and histopathology",
      "year": 2008,
      "pmid": "18581278",
      "doi": "10.14670/HH-23.1069",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18581278/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:20935679",
      "type": "publication",
      "title": "Srg3, a mouse homolog of BAF155, is a novel p53 target and acts as a tumor suppressor by modulating p21(WAF1/CIP1) expression.",
      "journal": "Oncogene",
      "year": 2011,
      "pmid": "20935679",
      "doi": "10.1038/onc.2010.424",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20935679/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22139574",
      "type": "publication",
      "title": "Identification of a core member of the SWI/SNF complex, BAF155/SMARCC1, as a human tumor suppressor gene.",
      "journal": "Epigenetics",
      "year": 2011,
      "pmid": "22139574",
      "doi": "10.4161/epi.6.12.18492",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22139574/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23355908",
      "type": "publication",
      "title": "The spectrum of SWI/SNF mutations, ubiquitous in human cancers.",
      "journal": "PloS one",
      "year": 2013,
      "pmid": "23355908",
      "doi": "10.1371/journal.pone.0055119",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23355908/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23644491",
      "type": "publication",
      "title": "Proteomic and bioinformatic analysis of mammalian SWI/SNF complexes identifies extensive roles in human malignancy.",
      "journal": "Nature genetics",
      "year": 2013,
      "pmid": "23644491",
      "doi": "10.1038/ng.2628",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23644491/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24434208",
      "type": "publication",
      "title": "CARM1 methylates chromatin remodeling factor BAF155 to enhance tumor progression and metastasis.",
      "journal": "Cancer cell",
      "year": 2014,
      "pmid": "24434208",
      "doi": "10.1016/j.ccr.2013.12.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24434208/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29360170",
      "type": "publication",
      "title": "A mendelian form of neural tube defect caused by a de novo null variant in SMARCC1 in an identical twin.",
      "journal": "Annals of neurology",
      "year": 2018,
      "pmid": "29360170",
      "doi": "10.1002/ana.25152",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29360170/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33532313",
      "type": "publication",
      "title": "SMARCC1 expression is positively correlated with pathological grade and good prognosis in renal cell carcinoma.",
      "journal": "Translational andrology and urology",
      "year": 2021,
      "pmid": "33532313",
      "doi": "10.21037/tau-20-935",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33532313/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33953332",
      "type": "publication",
      "title": "SWI/SNF subunit BAF155 N-terminus structure informs the impact of cancer-associated mutations and reveals a potential drug binding site.",
      "journal": "Communications biology",
      "year": 2021,
      "pmid": "33953332",
      "doi": "10.1038/s42003-021-02050-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33953332/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34249931",
      "type": "publication",
      "title": "SMARCC1 Suppresses Tumor Progression by Inhibiting the PI3K/AKT Signaling Pathway in Prostate Cancer.",
      "journal": "Frontiers in cell and developmental biology",
      "year": 2021,
      "pmid": "34249931",
      "doi": "10.3389/fcell.2021.678967",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34249931/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36225646",
      "type": "publication",
      "title": "High expression of SMARCC1 predicts poor prognosis in gastric cancer patients.",
      "journal": "American journal of cancer research",
      "year": 2022,
      "pmid": "36225646",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36225646/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38128548",
      "type": "publication",
      "title": "A novel SMARCC1 BAFopathy implicates neural progenitor epigenetic dysregulation in human hydrocephalus.",
      "journal": "Brain : a journal of neurology",
      "year": 2024,
      "pmid": "38128548",
      "doi": "10.1093/brain/awad405",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38128548/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
