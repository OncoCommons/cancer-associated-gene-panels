# SMARCA2 — evidence as a cancer driver

SMARCA2 (BRM) is one of the two mutually exclusive ATPases of the mammalian
SWI/SNF (BAF) chromatin-remodelling complex; SMARCA4 (BRG1) is the other.
Four Hartwig adult-solid panels (v2.0.0–v3.0.0) and the ITCC paediatric panel
list it as a **TSG**, and between them switch on hotspot, missense, truncating,
disruption and deletion reporting. The literature supports the *sign* of that
call — BRM protein loss marks aggressive, poorly differentiated tumours and
restoring it suppresses growth — but it does not support the *route*. In the
cancers where SMARCA2 is lost, it is lost by promoter hypermethylation and
transcriptional silencing, not by mutation or homozygous deletion
([PMID:30447346](https://pubmed.ncbi.nlm.nih.gov/30447346/),
[PMID:26356327](https://pubmed.ncbi.nlm.nih.gov/26356327/)). None of the five
flags the panels set can report that event. The single most important caveat
is the paralogue: **SMARCA2 is a therapeutic dependency in SMARCA4-deficient
tumours, which is not evidence that SMARCA2 is itself a driver**, and in that
setting SMARCA2 is required *for* oncogenic growth rather than opposing it
([PMID:24520176](https://pubmed.ncbi.nlm.nih.gov/24520176/),
[PMID:24421395](https://pubmed.ncbi.nlm.nih.gov/24421395/)).

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

`gene_context.py` finds SMARCA2 in five panels across two cancer type groups.
Every panel calls it `likelihoodType=TSG`. The four Hartwig adult-solid panels
are identical to one another; the paediatric panel reports a strict subset.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v3.0.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| paediatric | ITCC_PEAD #v1.0.0 | TSG | truncating, disruption |

Two absences in this repository are themselves claims worth recording:

- **Hartwig_AS #v5.34 — the newest Hartwig panel in the repo — does not list
  SMARCA2 at all**, while it still lists SMARCA4 and SMARCB1. The gene was
  present in v2.0.0 through v3.0.0 and has been dropped since.
- Neither TSO500 v2.3.0 (adult solid) nor the IntOGen haematological panel
  lists SMARCA2, though both/either list SMARCA4 and SMARCB1. There is no
  haematological claim to test.

## Gene class by cancer type

### Adult solid tumours — TSG, moderate confidence

BRM/BRG1 protein is absent in ~10% of primary non-small-cell lung carcinomas
and loss is independently associated with shorter survival
([PMID:12566296](https://pubmed.ncbi.nlm.nih.gov/12566296/)). SWI/SNF subunits
collectively are mutated in ~19.6% of human tumours with an excess of
deleterious alleles, and the complex behaves as a tumour suppressor with a
TP53-like breadth of involvement
([PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/),
[PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/)). Across TCGA,
SMARCA2 is "almost invariably downexpressed in tumours" and high SMARCA2
expression tracks with good prognosis and benign, differentiated morphology —
the opposite pattern to SMARCA4
([PMID:29391527](https://pubmed.ncbi.nlm.nih.gov/29391527/)). Isolated SMARCA2
deficiency with preserved SMARCA4 and SMARCB1 defines rare, highly aggressive
thoracic undifferentiated tumours
([PMID:35220352](https://pubmed.ncbi.nlm.nih.gov/35220352/)) and has been
reported in lung neuroendocrine carcinoma
([PMID:33896578](https://pubmed.ncbi.nlm.nih.gov/33896578/)), which is the
cleanest evidence that SMARCA2 loss can act on its own rather than only
alongside SMARCA4 loss.

Confidence is moderate rather than high because the counter-evidence is real,
not merely absent: BRM is required for proliferation and gemcitabine
resistance in pancreatic cancer, where *high* BRM expression predicts worse
survival ([PMID:28602977](https://pubmed.ncbi.nlm.nih.gov/28602977/)), and
residual SMARCA2-containing SWI/SNF complexes are what sustain the oncogenic
drive of SMARCA4-mutant cancers
([PMID:24421395](https://pubmed.ncbi.nlm.nih.gov/24421395/)).

### Haematological — not reviewed

No panel in this repository lists SMARCA2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMARCA2 has no haematological role.

### Paediatric — TSG, low confidence

No paediatric cohort in the searched literature tests SMARCA2 truncating or
disruption events, which are the two the ITCC panel flags. The two nearest
data points both argue that SMARCA2 is not the acting driver where it is
altered in young patients:

- In NF1-associated atypical neurofibromas (a premalignant lesion of children
  and young adults), SMARCA2 is deleted in 42% of cases — but the authors
  conclude the transition is "primarily driven by the deletion of CDKN2A/B"
  ([PMID:30722027](https://pubmed.ncbi.nlm.nih.gov/30722027/)). SMARCA2 sits at
  9p24.3 and CDKN2A/B at 9p21.3; a 9p loss takes both, and the co-deletion is
  the parsimonious reading.
- In small cell carcinoma of the ovary, hypercalcaemic type — a tumour of young
  women and children — every SMARCA4-negative case also lacked SMARCA2, but
  SMARCA2 loss "was not due to mutation but rather from an absence of mRNA
  expression", reversible with an HDAC inhibitor
  ([PMID:26356327](https://pubmed.ncbi.nlm.nih.gov/26356327/)). SMARCA4 is the
  mutated driver; SMARCA2 is a secondary, epigenetic co-loss.

The paediatric TSG class is therefore carried over from the adult call rather
than independently established.

## Aliases searched

Aliases from NCBI Gene GeneID:6595 (read 2026-12-04, via E-utilities
esummary `otheraliases`). Counts are PubMed title-field hits combined with a
cancer term, run 2026-12-04.

| Alias | Searched | Yield |
| --- | --- | --- |
| SMARCA2 (HGNC symbol) | `SMARCA2[Title] AND cancer[Title]`; bare `SMARCA2 AND tumor suppressor` (MeSH-mapped) | 19 and 73 hits. The bare search maps through the `smarca2 protein human` supplementary concept and is what surfaced the TCGA expression meta-analysis and the NF1 atypical-neurofibroma cohort. |
| BRM | `BRM[Title] AND lung cancer[Title]`, `BRM[Title] AND cancer…` | 10 and 155 hits, and the productive alias — Reisman 2003 and the whole prognostic IHC literature publish under BRM. **Heavily contaminated**: "BRM" is also *biological response modifier* (e.g. PMID:9597487, PMID:16838654 are antibiotic/immunotherapy papers, not SMARCA2). Every BRM hit was checked for gene identity before use. |
| hBRM | `hBRM[Title] AND cancer…` | 5 hits, all genuine SMARCA2; nothing not already found under BRM. |
| BAF190 | `BAF190[Title] AND cancer…` | Checked, empty (0). |
| SNF2L2 | same shape | Checked, empty (0). |
| SNF2LA | same shape | Checked, empty (0). |
| hSNF2a | same shape | Checked, empty (0). |
| SAMRCA2 | same shape | Checked, empty (0). This is a typo-variant alias NCBI carries; it has no literature. |
| Sth1p | same shape | Checked, empty (0) — yeast orthologue name. |
| NCBRS | same shape | Checked, empty (0). NCBRS is the Nicolaides-Baraitser syndrome abbreviation; its literature is developmental, not oncological. |
| SNF2 | same shape | 34 hits, all about the yeast/family-level SNF2 ATPase family, not human SMARCA2 specifically. Nothing usable. |
| SWI2 | same shape | 15 hits, same situation as SNF2 — family-level, not SMARCA2. |
| BIS | same shape | 3620 hits and **not this gene** — "BIS" in titles is almost always the chemical prefix *bis-* or BAG3/Bcl-2-interacting cell death suppressor. Discarded without use. |

Curated databases (COSMIC Cancer Gene Census, IntOGen, OncoKB, CIViC) could
not be read in this session: the IntOGen API path returned 404 and the others
are behind interactive pages. No database is cited below, so nothing in this
file rests on a resource that was not actually opened.

## Events

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None. `SMARCA2 AND recurrent mutation AND hotspot` returns two papers, neither
  of which describes a recurrent somatic hotspot in SMARCA2.

**Refuting**

- No paper argues the point directly, so this is `untested` rather than
  `refuting`. But the flag is internally odd: the same panel row sets
  `likelihoodType=TSG`, and the only recurrent SMARCA2 missense positions
  described anywhere are the germline ATPase-domain alleles of
  Nicolaides-Baraitser syndrome, a non-neoplastic developmental disorder
  ([PMID:31375262](https://pubmed.ncbi.nlm.nih.gov/31375262/)).

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- None found specific to SMARCA2. The SWI/SNF ATPase missense burden in tumours
  sits in SMARCA4, not SMARCA2
  ([PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/) — cited under
  *truncating* below).

**Refuting**

- Nothing published argues against reporting it. Worth noting for mode of
  action: the one functionally characterised class of recurrent SMARCA2
  missense variants (K755R, R1159Q, germline, NCBRS) does **not** behave as
  simple loss of function — it reorganises the enhancer landscape by
  retargeting SMARCA4, a neomorphic effect
  ([PMID:31375262](https://pubmed.ncbi.nlm.nih.gov/31375262/)). A missense
  reported here under a TSG model would be given the wrong mechanism, if that
  variant class ever turned up somatically.

### truncating — mixed (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- SWI/SNF subunit genes carry an excess of deleterious mutations across 669
  exomes from 18 diagnoses, at an overall frequency approaching TP53
  ([PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/)).
- mSWI/SNF subunits are mutated in 19.6% of all human tumours, with specific
  subunits protecting specific tissues — a tumour-suppressor, loss-of-function
  model ([PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/)).
- Isolated SMARCA2 deficiency with preserved SMARCA4/SMARCB1 defines a
  clinically aggressive thoracic undifferentiated tumour, so SMARCA2
  inactivation alone has a phenotype
  ([PMID:35220352](https://pubmed.ncbi.nlm.nih.gov/35220352/)).

**Refuting**

- Where SMARCA2 is actually lost, the mechanism is not truncation. In SCCOHT,
  SMARCA2 loss "was not due to mutation but rather from an absence of mRNA
  expression" and was restored by trichostatin A
  ([PMID:26356327](https://pubmed.ncbi.nlm.nih.gov/26356327/)).
- In lung cancer, SMARCA2 inactivation is driven by promoter hypermethylation,
  demonstrated causally with a dCas9-DNMT3a system
  ([PMID:30447346](https://pubmed.ncbi.nlm.nih.gov/30447346/)).
- Within SWI/SNF, the frequently mutated ATPase is SMARCA4, not SMARCA2
  ([PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/)).

Direction is `mixed` for adult solid tumours. For **paediatric** it is
effectively `untested`: no paediatric cohort found in this search reports
SMARCA2 truncating mutations, and the ITCC flag appears carried over from the
adult call.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- None. No paper found describes structural disruption of the SMARCA2 gene body
  as a recurrent cancer event in either adult or paediatric tumours.

**Refuting**

- None found. Searched the HGNC symbol and all twelve aliases (table above) with
  cancer terms, plus `SMARCA2 AND tumor suppressor` unrestricted. The empty
  column here means checked, not skipped.

### deletion — mixed (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- SMARCA2 is deleted in 42% of NF1-associated atypical neurofibromas, i.e. the
  deletion is genuinely recurrent
  ([PMID:30722027](https://pubmed.ncbi.nlm.nih.gov/30722027/)).

**Refuting**

- In that same cohort the authors attribute the lesion to CDKN2A/B deletion, not
  SMARCA2 ([PMID:30722027](https://pubmed.ncbi.nlm.nih.gov/30722027/)). SMARCA2
  is at 9p24.3, CDKN2A/B at 9p21.3; on a 9p loss SMARCA2 is a plausible
  passenger. A homozygous-deletion call at SMARCA2 should be checked for the
  width of the deleted segment and for CDKN2A/B status before it is read as a
  SMARCA2 event.
- Where SMARCA2 loss is established in tumours it is transcriptional, not
  copy-number ([PMID:26356327](https://pubmed.ncbi.nlm.nih.gov/26356327/),
  [PMID:30447346](https://pubmed.ncbi.nlm.nih.gov/30447346/)).

## Sources

Resolved through PubMed on 2026-12-04. Citation metadata from PubMed; DOIs as
returned by the API. No curated database is cited — IntOGen's API returned 404
and COSMIC/OncoKB/CIViC could not be opened in this session, so no claim here
rests on an unread resource.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Loss of BRG1/BRM in human lung cancer cell lines and primary lung cancers: correlation with poor prognosis. *Cancer Res* | 2003 | [PMID:12566296](https://pubmed.ncbi.nlm.nih.gov/12566296/) |
| 2 | Proteomic and bioinformatic analysis of mammalian SWI/SNF complexes identifies extensive roles in human malignancy. *Nat Genet* | 2013 | [PMID:23644491](https://pubmed.ncbi.nlm.nih.gov/23644491/) · [doi](https://doi.org/10.1038/ng.2628) |
| 3 | The spectrum of SWI/SNF mutations, ubiquitous in human cancers. *PLoS One* | 2013 | [PMID:23355908](https://pubmed.ncbi.nlm.nih.gov/23355908/) · [doi](https://doi.org/10.1371/journal.pone.0055119) |
| 4 | Functional epigenetics approach identifies BRM/SMARCA2 as a critical synthetic lethal target in BRG1-deficient cancers. *Proc Natl Acad Sci U S A* | 2014 | [PMID:24520176](https://pubmed.ncbi.nlm.nih.gov/24520176/) · [doi](https://doi.org/10.1073/pnas.1316793111) |
| 5 | Residual complexes containing SMARCA2 (BRM) underlie the oncogenic drive of SMARCA4 (BRG1) mutation. *Mol Cell Biol* | 2014 | [PMID:24421395](https://pubmed.ncbi.nlm.nih.gov/24421395/) · [doi](https://doi.org/10.1128/MCB.01372-13) |
| 6 | Dual loss of the SWI/SNF complex ATPases SMARCA4/BRG1 and SMARCA2/BRM is highly sensitive and specific for small cell carcinoma of the ovary, hypercalcaemic type. *J Pathol* | 2016 | [PMID:26356327](https://pubmed.ncbi.nlm.nih.gov/26356327/) · [doi](https://doi.org/10.1002/path.4633) |
| 7 | BRM/SMARCA2 promotes the proliferation and chemoresistance of pancreatic cancer cells by targeting JAK2/STAT3 signaling. *Cancer Lett* | 2017 | [PMID:28602977](https://pubmed.ncbi.nlm.nih.gov/28602977/) · [doi](https://doi.org/10.1016/j.canlet.2017.05.006) |
| 8 | High expression of SMARCA4 or SMARCA2 is frequently associated with an opposite prognosis in cancer. *Sci Rep* | 2018 | [PMID:29391527](https://pubmed.ncbi.nlm.nih.gov/29391527/) · [doi](https://doi.org/10.1038/s41598-018-20217-3) |
| 9 | Inactivation of SMARCA2 by promoter hypermethylation drives lung cancer development. *Gene* | 2019 | [PMID:30447346](https://pubmed.ncbi.nlm.nih.gov/30447346/) · [doi](https://doi.org/10.1016/j.gene.2018.11.032) |
| 10 | Low mutation burden and frequent loss of CDKN2A/B and SMARCA2, but not PRC2, define premalignant neurofibromatosis type 1-associated atypical neurofibromas. *Neuro Oncol* | 2019 | [PMID:30722027](https://pubmed.ncbi.nlm.nih.gov/30722027/) · [doi](https://doi.org/10.1093/neuonc/noz028) |
| 11 | Heterozygous Mutations in SMARCA2 Reprogram the Enhancer Landscape by Global Retargeting of SMARCA4. *Mol Cell* | 2019 | [PMID:31375262](https://pubmed.ncbi.nlm.nih.gov/31375262/) · [doi](https://doi.org/10.1016/j.molcel.2019.06.024) |
| 12 | SMARCA2 Deficiency While Preserving SMARCA4 and SMARCB1 in Lung Neuroendocrine Carcinomas. *J Thorac Oncol* | 2021 | [PMID:33896578](https://pubmed.ncbi.nlm.nih.gov/33896578/) · [doi](https://doi.org/10.1016/j.jtho.2021.01.1613) |
| 13 | Thoracic SMARCA2-deficient But SMARCA4-preserved Tumors With Undifferentiated Morphology Combined With Claudin-4 Negativity. *Am J Surg Pathol* | 2022 | [PMID:35220352](https://pubmed.ncbi.nlm.nih.gov/35220352/) · [doi](https://doi.org/10.1097/PAS.0000000000001879) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SMARCA2",
  "hgnc_id": "HGNC:11098",
  "aliases": [
    "BAF190",
    "BIS",
    "BRM",
    "NCBRS",
    "SAMRCA2",
    "SNF2",
    "SNF2L2",
    "SNF2LA",
    "SWI2",
    "Sth1p",
    "hBRM",
    "hSNF2a"
  ],
  "aliases_source": "NCBI Gene GeneID:6595, read 2026-12-04 (E-utilities esummary otheraliases)",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "SMARCA2 (BRM) is a genuine SWI/SNF tumour suppressor whose loss marks aggressive, poorly differentiated tumours, but in cancer it is inactivated by promoter hypermethylation and transcriptional silencing rather than by the mutations and deletions these panels report, and in SMARCA4-deficient and pancreatic cancers it is instead required for growth.",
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
        "non-small-cell lung carcinoma",
        "lung neuroendocrine carcinoma",
        "thoracic undifferentiated tumour",
        "small cell carcinoma of the ovary, hypercalcaemic type"
      ],
      "note": "BRM protein loss is recurrent in NSCLC and independently prognostic, and isolated SMARCA2 deficiency defines a distinct aggressive thoracic tumour; confidence is held to moderate because BRM supports growth in SMARCA4-mutant and pancreatic cancers."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SMARCA2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SMARCA2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "NF1-associated atypical neurofibroma",
        "small cell carcinoma of the ovary, hypercalcaemic type"
      ],
      "note": "No paediatric cohort tests the truncating or disruption events the ITCC panel flags; where SMARCA2 is altered in young patients it is co-deleted with CDKN2A/B or epigenetically silenced downstream of SMARCA4 loss."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic hotspot in SMARCA2 is described in the searched literature, and the same panel rows classify the gene as a TSG."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort shows recurrent somatic missense driving cancer through SMARCA2; the only functionally characterised recurrent SMARCA2 missense alleles are germline Nicolaides-Baraitser variants that retarget SMARCA4 rather than acting as simple loss of function (PMID:31375262)."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:23355908",
        "PMID:23644491",
        "PMID:35220352"
      ],
      "refuting": [
        "PMID:26356327",
        "PMID:30447346"
      ],
      "note": "Loss of function is the right sign, but SWI/SNF truncating burden concentrates in SMARCA4 and SMARCA2 loss in tumours is transcriptional rather than mutational; for the paediatric group this event is effectively untested, with no cohort reporting SMARCA2 truncating variants."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication found describes structural disruption of the SMARCA2 gene body as a recurrent cancer event; the HGNC symbol and all twelve NCBI aliases were searched."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:30722027"
      ],
      "refuting": [
        "PMID:30722027",
        "PMID:26356327",
        "PMID:30447346"
      ],
      "note": "SMARCA2 deletion is recurrent (42% of NF1 atypical neurofibromas) but the same study attributes the lesion to CDKN2A/B; SMARCA2 at 9p24.3 is a plausible passenger of 9p loss, and established SMARCA2 loss elsewhere is transcriptional not copy-number."
    }
  ],
  "panel_claims": {
    "gene": "SMARCA2",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.2.0",
        "name": "Hartwig_AS",
        "version": "2.2.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.2.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.3.0",
        "name": "Hartwig_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.3.0.DriverGenePanel.tsv",
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true",
              "reportSplice": "true"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "true"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "true"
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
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
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "TRUE"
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
        "likelihoodType": "TSG",
        "classes": [
          "tsg"
        ],
        "events": [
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
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-2.0.0",
          "hartwig-wgts-panel-2.2.0",
          "hartwig-wgts-panel-2.3.0",
          "hartwig-wgts-panel-3.0.0"
        ],
        "classes": [
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "tsg"
        ],
        "events": [
          "truncating",
          "disruption"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:12566296",
      "type": "publication",
      "title": "Loss of BRG1/BRM in human lung cancer cell lines and primary lung cancers: correlation with poor prognosis.",
      "journal": "Cancer research",
      "year": 2003,
      "pmid": "12566296",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12566296/",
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
      "id": "PMID:24421395",
      "type": "publication",
      "title": "Residual complexes containing SMARCA2 (BRM) underlie the oncogenic drive of SMARCA4 (BRG1) mutation.",
      "journal": "Molecular and cellular biology",
      "year": 2014,
      "pmid": "24421395",
      "doi": "10.1128/MCB.01372-13",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24421395/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24520176",
      "type": "publication",
      "title": "Functional epigenetics approach identifies BRM/SMARCA2 as a critical synthetic lethal target in BRG1-deficient cancers.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2014,
      "pmid": "24520176",
      "doi": "10.1073/pnas.1316793111",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24520176/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26356327",
      "type": "publication",
      "title": "Dual loss of the SWI/SNF complex ATPases SMARCA4/BRG1 and SMARCA2/BRM is highly sensitive and specific for small cell carcinoma of the ovary, hypercalcaemic type.",
      "journal": "The Journal of pathology",
      "year": 2016,
      "pmid": "26356327",
      "doi": "10.1002/path.4633",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26356327/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28602977",
      "type": "publication",
      "title": "BRM/SMARCA2 promotes the proliferation and chemoresistance of pancreatic cancer cells by targeting JAK2/STAT3 signaling.",
      "journal": "Cancer letters",
      "year": 2017,
      "pmid": "28602977",
      "doi": "10.1016/j.canlet.2017.05.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28602977/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29391527",
      "type": "publication",
      "title": "High expression of SMARCA4 or SMARCA2 is frequently associated with an opposite prognosis in cancer.",
      "journal": "Scientific reports",
      "year": 2018,
      "pmid": "29391527",
      "doi": "10.1038/s41598-018-20217-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29391527/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30447346",
      "type": "publication",
      "title": "Inactivation of SMARCA2 by promoter hypermethylation drives lung cancer development.",
      "journal": "Gene",
      "year": 2019,
      "pmid": "30447346",
      "doi": "10.1016/j.gene.2018.11.032",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30447346/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30722027",
      "type": "publication",
      "title": "Low mutation burden and frequent loss of CDKN2A/B and SMARCA2, but not PRC2, define premalignant neurofibromatosis type 1-associated atypical neurofibromas.",
      "journal": "Neuro-oncology",
      "year": 2019,
      "pmid": "30722027",
      "doi": "10.1093/neuonc/noz028",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30722027/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31375262",
      "type": "publication",
      "title": "Heterozygous Mutations in SMARCA2 Reprogram the Enhancer Landscape by Global Retargeting of SMARCA4.",
      "journal": "Molecular cell",
      "year": 2019,
      "pmid": "31375262",
      "doi": "10.1016/j.molcel.2019.06.024",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31375262/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33896578",
      "type": "publication",
      "title": "SMARCA2 Deficiency While Preserving SMARCA4 and SMARCB1 in Lung Neuroendocrine Carcinomas.",
      "journal": "Journal of thoracic oncology : official publication of the International Association for the Study of Lung Cancer",
      "year": 2021,
      "pmid": "33896578",
      "doi": "10.1016/j.jtho.2021.01.1613",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33896578/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35220352",
      "type": "publication",
      "title": "Thoracic SMARCA2-deficient But SMARCA4-preserved Tumors With Undifferentiated Morphology Combined With Claudin-4 Negativity.",
      "journal": "The American journal of surgical pathology",
      "year": 2022,
      "pmid": "35220352",
      "doi": "10.1097/PAS.0000000000001879",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35220352/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
