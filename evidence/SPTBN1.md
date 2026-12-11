# SPTBN1 — evidence as a cancer driver

SPTBN1 encodes βII-spectrin, a cytoskeletal scaffold that doubles as an adaptor
for SMAD3/SMAD4 in TGF-β signalling. Of the eleven genes reviewed in this batch,
**SPTBN1 is the one whose curated call the literature actually supports**:
the adult solid call is TSG, and there is a coherent, two-decade tumour-suppressor case —
`Elf`-deficient (βII-spectrin-null) mice disrupt TGF-β signalling and develop
hepatocellular cancer, and loss or reduction of SPTBN1 is reported to promote
progression in liver, ovarian, renal and breast tumours. Two caveats keep the
verdict at `likely` rather than `established`. Much of the hepatocellular work
comes from one laboratory, and the 2007 *Oncogene* paper that is most often cited
as the mechanism now carries an **Editorial Expression of Concern**. Separately,
nothing supports the germline flag: pathogenic germline SPTBN1 variants cause a
**neurodevelopmental** syndrome, not cancer predisposition.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from NCBI Gene (GeneID:6711, SPTBN1 at 2p16.2) on 2026-12-08;
HGNC:11275 records no alias_symbol.

| Query | Yield |
| --- | --- |
| `(SPTBN1 OR beta2-spectrin)[Title] AND (cancer OR tumor OR carcinoma OR hepatocellular OR suppressor)[Title]` | 18 records, dominated by hepatocellular carcinoma, with ovarian, renal and breast studies and one SPTBN1-ALK case report. |
| `ELF[Title] AND (beta-spectrin OR Smad OR hepatocellular OR adaptor)[Title]` | 9 records — **the alias is load-bearing**: the founding mouse genetics was published under `ELF` ("embryonic liver fodrin"), not SPTBN1, and includes the Science 2003 paper and the Oncogene 2007 paper now under an Expression of Concern. `ELF` alone is unusable as a query: it also matches the Enhanced Liver Fibrosis score. |
| `SPTBN1[Title] AND (variants OR mutations OR germline OR neurodevelopmental)[Title]` | 5 records, **all neurodevelopmental**, none oncological. |
| `(SPTBN1 OR beta2-spectrin)[Title] AND (leukemia OR lymphoma OR myeloma OR myelodysplastic OR pediatric OR paediatric OR neuroblastoma OR childhood)[Title]` | 1 record: an SPTBN1-FLT3 fusion in atypical chronic myeloid leukaemia. |
| `SPTB2[Title]`, `betaSpII[Title]`, `HEL102[Title]`, `DDISBA[Title]` | Checked, empty or non-oncological. `DDISBA` is the OMIM label for the neurodevelopmental disorder, not a literature symbol. |

**Do not read across from SPTAN1.** SPTAN1 is the α-II spectrin partner, a
different gene on a different chromosome with its own epileptic-encephalopathy
and cancer literature, and this repository holds a separate evidence file for it.
Nothing from SPTAN1 was used here; every citation below names SPTBN1, βII-spectrin
or ELF explicitly.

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

### Adult solid tumours — TSG, moderate confidence

The founding genetics is mouse: disruption of TGF-β signalling in ELF
β-spectrin-deficient mice ([PMID:12543979](https://pubmed.ncbi.nlm.nih.gov/12543979/)),
followed by the report that this disruption leads to hepatocellular cancer
through cyclin D1 activation
([PMID:17546056](https://pubmed.ncbi.nlm.nih.gov/17546056/)).

The human-tumour work is broader than liver and reaches the same sign. βII-spectrin
suppresses HCC progression and Wnt signalling by regulating the Wnt inhibitor
kallistatin ([PMID:25307947](https://pubmed.ncbi.nlm.nih.gov/25307947/)); SPTBN1
inhibits inflammatory responses and hepatocarcinogenesis by stabilising SOCS1 and
downregulating p65 ([PMID:33754058](https://pubmed.ncbi.nlm.nih.gov/33754058/));
loss of SPTBN1 suppresses autophagy via SETD7-mediated YAP methylation in HCC
initiation ([PMID:34737104](https://pubmed.ncbi.nlm.nih.gov/34737104/)); SPTBN1
suppresses epithelial ovarian cancer through SOCS3-mediated blockade of JAK/STAT3
([PMID:32516133](https://pubmed.ncbi.nlm.nih.gov/32516133/)); and SPTBN1
abrogates clear-cell renal carcinoma progression through glycolysis
reprogramming ([PMID:36527113](https://pubmed.ncbi.nlm.nih.gov/36527113/)).
βII-spectrin has also been proposed as a therapeutic target for diet-induced
liver disease and cancer prevention
([PMID:34910547](https://pubmed.ncbi.nlm.nih.gov/34910547/)).

Every one of these says **less SPTBN1 is worse**, which is what `likelihoodType=TSG`
asserts. Confidence is moderate rather than high for three reasons. The
hepatocellular strand is concentrated in one group; the 2007 mechanism paper is
under an Editorial Expression of Concern
([PMID:42115411](https://pubmed.ncbi.nlm.nih.gov/42115411/)); and no human cohort
reports recurrent somatic SPTBN1 truncating mutation or homozygous deletion — the
human evidence is expression-level, the loss-of-function genetics is murine.

A separate and treatment-relevant observation: an `SPTBN1::ALK` rearrangement has
been reported in gastric cancer with a durable response to ALK inhibition
([PMID:42553374](https://pubmed.ncbi.nlm.nih.gov/42553374/)). This is a single
case report, so it is recorded as context rather than as a class; note that in
such a fusion SPTBN1 contributes the 5' partner and ALK is the oncogenic driver.

### Haematological — reviewed, no driver class supported

One record exists and it is of the same kind: a constitutively active
`SPTBN1-FLT3` fusion in atypical chronic myeloid leukaemia, sensitive to tyrosine
kinase inhibitors and immunotherapy
([PMID:17764812](https://pubmed.ncbi.nlm.nih.gov/17764812/)). SPTBN1 here is the
5' partner supplying a dimerisation scaffold; the oncogenic driver is FLT3, and
the therapeutic implication is an FLT3/TKI one. That makes SPTBN1 a recurrent
*fusion partner* in a single case, not a haematological driver, and the class is
recorded as `none`. No panel in this repository lists SPTBN1 in this group.

### Paediatric — TSG, low confidence

The relevant finding is TGF-β/βII-spectrin/CTCF-regulated tumour suppression in
the human stem cell disorder **Beckwith-Wiedemann syndrome**
([PMID:26784546](https://pubmed.ncbi.nlm.nih.gov/26784546/)) — a childhood
overgrowth syndrome with an embryonal tumour predisposition. That is a genuine
paediatric tumour-suppression context and is recorded as `tsg`, but at low
confidence: it is a single study, the primary lesion in BWS is the 11p15
imprinting defect rather than SPTBN1 itself, and no paediatric tumour cohort
reports somatic SPTBN1 alteration. No panel here lists SPTBN1 in this group.

## Events

### truncating — supporting (moderate)

Groups: adult_solid

**Supporting**

- Loss-of-function genetics in mouse: ELF β-spectrin-deficient mice disrupt TGF-β signalling ([PMID:12543979](https://pubmed.ncbi.nlm.nih.gov/12543979/)) and develop hepatocellular cancer ([PMID:17546056](https://pubmed.ncbi.nlm.nih.gov/17546056/)).
- Loss of SPTBN1 in human HCC cells drives initiation-associated phenotypes ([PMID:34737104](https://pubmed.ncbi.nlm.nih.gov/34737104/)), and SPTBN1 restraint of tumour progression is reported in ovarian ([PMID:32516133](https://pubmed.ncbi.nlm.nih.gov/32516133/)) and renal ([PMID:36527113](https://pubmed.ncbi.nlm.nih.gov/36527113/)) cancer.

**Refuting**

- The most-cited mechanistic paper for the mouse HCC phenotype now carries an Editorial Expression of Concern ([PMID:42115411](https://pubmed.ncbi.nlm.nih.gov/42115411/)).
- No human tumour cohort reporting recurrent somatic truncating SPTBN1 mutation was found; the human evidence is expression-level and the loss-of-function genetics is murine.

### disruption — supporting (low)

Groups: adult_solid

**Supporting**

- `SPTBN1::ALK` rearrangement in gastric cancer with durable response to ALK inhibition ([PMID:42553374](https://pubmed.ncbi.nlm.nih.gov/42553374/)) — a single case report.

**Refuting**

- In both reported SPTBN1 fusions the partner gene is the oncogenic driver: ALK in gastric cancer and FLT3 in atypical CML ([PMID:17764812](https://pubmed.ncbi.nlm.nih.gov/17764812/)). Detecting SPTBN1 disruption is clinically useful because of what it is fused *to*, which is a different claim from SPTBN1 being disrupted as a tumour suppressor.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No homozygous SPTBN1 deletion has been reported in a human tumour cohort, despite the TSG direction making it the event one would predict.

**Refuting**

- None found. The gap between a well-supported TSG direction and an entirely absent deletion literature is itself the finding here.

### amplification — refuting (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- The flag is incoherent with the panel's own class call and with the evidence: every adult solid study found reports SPTBN1 **loss** as the tumour-promoting direction ([PMID:25307947](https://pubmed.ncbi.nlm.nih.gov/25307947/), [PMID:33754058](https://pubmed.ncbi.nlm.nih.gov/33754058/), [PMID:32516133](https://pubmed.ncbi.nlm.nih.gov/32516133/)). No SPTBN1 amplification has been reported in any tumour.

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic SPTBN1 codon has been described.

**Refuting**

- None found. A hotspot flag encodes gain-of-function recurrence, which is the opposite of the direction the rest of the SPTBN1 evidence supports.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None in cancer.

**Refuting**

- The only well-characterised SPTBN1 missense variants are germline and cause a neurodevelopmental syndrome, not a tumour phenotype ([PMID:34211179](https://pubmed.ncbi.nlm.nih.gov/34211179/)). A somatic missense call in SPTBN1 has no published oncological interpretation.

### germline — refuting (moderate)

Groups: adult_solid

**Supporting**

- None. No germline SPTBN1 variant has been associated with cancer predisposition.

**Refuting**

- Pathogenic germline SPTBN1 variants cause an autosomal dominant **neurodevelopmental** syndrome ([PMID:34211179](https://pubmed.ncbi.nlm.nih.gov/34211179/)), and the whole germline SPTBN1 literature found is neurodevelopmental. A germline SPTBN1 finding returned from a tumour-normal pair is far more likely to be an incidental neurodevelopmental-spectrum variant than a cancer predisposition allele, which is a reportable-incidental-finding problem rather than an oncology one.

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases and map location read
from NCBI Gene and HGNC on the same date; database content can change under a
stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Disruption of transforming growth factor-beta signaling in ELF beta-spectrin-deficient mice. *Science (New York, N.Y.)* | 2003 | [PMID:12543979](https://pubmed.ncbi.nlm.nih.gov/12543979/) · [doi](https://doi.org/10.1126/science.1075994) |
| 2 | Disruption of transforming growth factor-beta signaling through beta-spectrin ELF leads to hepatocellular cancer through cyclin D1 activation. *Oncogene* | 2007 | [PMID:17546056](https://pubmed.ncbi.nlm.nih.gov/17546056/) · [doi](https://doi.org/10.1038/sj.onc.1210513) |
| 3 | Editorial Expression of Concern: Disruption of transforming growth factor-β signaling through β-spectrin ELF leads to hepatocellular cancer through cyclin D1 activation. *Oncogene* | 2026 | [PMID:42115411](https://pubmed.ncbi.nlm.nih.gov/42115411/) · [doi](https://doi.org/10.1038/s41388-026-03821-w) |
| 4 | βII-Spectrin (SPTBN1) suppresses progression of hepatocellular carcinoma and Wnt signaling by regulation of Wnt inhibitor kallistatin. *Hepatology (Baltimore, Md.)* | 2015 | [PMID:25307947](https://pubmed.ncbi.nlm.nih.gov/25307947/) · [doi](https://doi.org/10.1002/hep.27558) |
| 5 | SPTBN1 inhibits inflammatory responses and hepatocarcinogenesis via the stabilization of SOCS1 and downregulation of p65 in hepatocellular carcinoma. *Theranostics* | 2021 | [PMID:33754058](https://pubmed.ncbi.nlm.nih.gov/33754058/) · [doi](https://doi.org/10.7150/thno.49819) |
| 6 | Loss of SPTBN1 Suppresses Autophagy Via SETD7-mediated YAP Methylation in Hepatocellular Carcinoma Initiation and Development. *Cellular and molecular gastroenterology and hepatology* | 2022 | [PMID:34737104](https://pubmed.ncbi.nlm.nih.gov/34737104/) · [doi](https://doi.org/10.1016/j.jcmgh.2021.10.012) |
| 7 | SPTBN1 suppresses the progression of epithelial ovarian cancer via SOCS3-mediated blockade of the JAK/STAT3 signaling pathway. *Aging* | 2020 | [PMID:32516133](https://pubmed.ncbi.nlm.nih.gov/32516133/) · [doi](https://doi.org/10.18632/aging.103303) |
| 8 | SPTBN1 abrogates renal clear cell carcinoma progression via glycolysis reprogramming in a GPT2-dependent manner. *Journal of translational medicine* | 2022 | [PMID:36527113](https://pubmed.ncbi.nlm.nih.gov/36527113/) · [doi](https://doi.org/10.1186/s12967-022-03805-w) |
| 9 | β2-spectrin (SPTBN1) as a therapeutic target for diet-induced liver disease and preventing cancer development. *Science translational medicine* | 2021 | [PMID:34910547](https://pubmed.ncbi.nlm.nih.gov/34910547/) · [doi](https://doi.org/10.1126/scitranslmed.abk2267) |
| 10 | TGF-β/β2-spectrin/CTCF-regulated tumor suppression in human stem cell disorder Beckwith-Wiedemann syndrome. *The Journal of clinical investigation* | 2016 | [PMID:26784546](https://pubmed.ncbi.nlm.nih.gov/26784546/) · [doi](https://doi.org/10.1172/JCI80937) |
| 11 | A constitutively active SPTBN1-FLT3 fusion in atypical chronic myeloid leukemia is sensitive to tyrosine kinase inhibitors and immunotherapy. *Experimental hematology* | 2007 | [PMID:17764812](https://pubmed.ncbi.nlm.nih.gov/17764812/) · [doi](https://doi.org/10.1016/j.exphem.2007.07.002) |
| 12 | Pathogenic SPTBN1 variants cause an autosomal dominant neurodevelopmental syndrome. *Nature genetics* | 2021 | [PMID:34211179](https://pubmed.ncbi.nlm.nih.gov/34211179/) · [doi](https://doi.org/10.1038/s41588-021-00886-z) |
| 13 | Durable response to ALK inhibition in low-allele-frequency SPTBN1-ALK-rearranged gastric cancer followed by lineage plasticity-mediated resistance: a case report. *Frontiers in oncology* | 2026 | [PMID:42553374](https://pubmed.ncbi.nlm.nih.gov/42553374/) · [doi](https://doi.org/10.3389/fonc.2026.1832676) |
| 14 | NCBI Gene — SPTBN1 (GeneID:6711), 2p16.2, aliases DDISBA, ELF, HEL102, SPTB2, betaSpII | — | [ncbi.nlm.nih.gov/gene/6711](https://www.ncbi.nlm.nih.gov/gene/6711) |
| 15 | HGNC — SPTBN1 (HGNC:11275), no alias_symbol recorded | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11275) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SPTBN1",
  "hgnc_id": "HGNC:11275",
  "aliases": [
    "ELF",
    "SPTB2",
    "betaSpII",
    "HEL102",
    "DDISBA"
  ],
  "aliases_source": "NCBI Gene GeneID:6711 ('Also known as'), read 2026-12-08; HGNC:11275 records no alias_symbol",
  "generated": "2026-12-08",
  "verdict": "likely",
  "summary": "SPTBN1 is the one gene in this batch whose panel call the literature supports: betaII-spectrin restrains TGF-beta signalling, ELF-deficient mice develop hepatocellular cancer, and SPTBN1 loss promotes progression in liver, ovarian, renal and breast tumours. Confidence stops short of established because the hepatocellular strand is concentrated in one laboratory, its most-cited mechanism paper now carries an Editorial Expression of Concern, and no human cohort reports recurrent somatic truncating mutation or homozygous deletion.",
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
        "hepatocellular carcinoma",
        "ovarian",
        "clear-cell renal cell carcinoma",
        "breast"
      ],
      "note": "Mouse loss-of-function genetics plus consistent human expression studies across liver, ovary, kidney and breast all point the same way, which is the direction the panel's TSG call asserts; confidence is moderate because one laboratory dominates the hepatocellular strand, the most-cited mechanism paper is under an Editorial Expression of Concern, and the human evidence is expression-level rather than mutational."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "atypical chronic myeloid leukaemia"
      ],
      "note": "Searched under SPTBN1, beta2-spectrin and ELF: the single haematological record is an SPTBN1-FLT3 fusion in atypical CML in which SPTBN1 supplies the 5' scaffold and FLT3 is the oncogenic driver, so SPTBN1 is a fusion partner rather than a haematological driver."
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
        "Beckwith-Wiedemann syndrome"
      ],
      "note": "TGF-beta/betaII-spectrin/CTCF-regulated tumour suppression has been described in Beckwith-Wiedemann syndrome, a childhood overgrowth disorder with embryonal tumour predisposition; confidence is low because it is one study, the primary BWS lesion is the 11p15 imprinting defect rather than SPTBN1, and no paediatric tumour cohort reports somatic SPTBN1 alteration."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:12543979",
        "PMID:17546056",
        "PMID:34737104",
        "PMID:32516133",
        "PMID:36527113"
      ],
      "refuting": [
        "PMID:42115411"
      ],
      "note": "Loss-of-function genetics in mouse and loss-of-expression studies in human liver, ovarian and renal tumours all support reporting loss-of-function events in SPTBN1. Two limits: the most-cited mouse mechanism paper now carries an Editorial Expression of Concern, and no human cohort reports recurrent somatic truncating SPTBN1 mutation."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:42553374"
      ],
      "refuting": [
        "PMID:17764812"
      ],
      "note": "An SPTBN1::ALK rearrangement in gastric cancer responded durably to ALK inhibition, but it is a single case report. In both reported SPTBN1 fusions the partner gene is the oncogenic driver, so the clinical value lies in what SPTBN1 is fused to rather than in SPTBN1 being disrupted."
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
      "note": "No homozygous SPTBN1 deletion has been reported in a human tumour cohort, despite the TSG direction making it the event one would predict. The gap between a well-supported direction and an absent deletion literature is itself the finding."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:25307947",
        "PMID:33754058",
        "PMID:32516133"
      ],
      "note": "No SPTBN1 amplification has been reported in any tumour. The flag is incoherent with the panel's own TSG call and with the evidence, in which SPTBN1 loss is uniformly the tumour-promoting direction."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic SPTBN1 codon has been described. A hotspot flag encodes gain-of-function recurrence, the opposite of the direction the rest of the SPTBN1 evidence supports."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:34211179"
      ],
      "note": "No cancer-associated SPTBN1 missense substitution has been characterised. The only well-described SPTBN1 missense variants are germline and cause a neurodevelopmental syndrome, so a somatic missense call here has no published oncological interpretation."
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
        "PMID:34211179"
      ],
      "note": "The entire germline SPTBN1 literature is neurodevelopmental: pathogenic variants cause an autosomal dominant neurodevelopmental syndrome, and no germline SPTBN1 variant has been associated with cancer predisposition. A germline SPTBN1 finding from a tumour-normal pair is therefore more likely an incidental neurodevelopmental-spectrum variant than a predisposition allele."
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
      "id": "PMID:12543979",
      "type": "publication",
      "title": "Disruption of transforming growth factor-beta signaling in ELF beta-spectrin-deficient mice.",
      "journal": "Science (New York, N.Y.)",
      "year": 2003,
      "pmid": "12543979",
      "doi": "10.1126/science.1075994",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12543979/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:17546056",
      "type": "publication",
      "title": "Disruption of transforming growth factor-beta signaling through beta-spectrin ELF leads to hepatocellular cancer through cyclin D1 activation.",
      "journal": "Oncogene",
      "year": 2007,
      "pmid": "17546056",
      "doi": "10.1038/sj.onc.1210513",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17546056/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42115411",
      "type": "publication",
      "title": "Editorial Expression of Concern: Disruption of transforming growth factor-β signaling through β-spectrin ELF leads to hepatocellular cancer through cyclin D1 activation.",
      "journal": "Oncogene",
      "year": 2026,
      "pmid": "42115411",
      "doi": "10.1038/s41388-026-03821-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42115411/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25307947",
      "type": "publication",
      "title": "βII-Spectrin (SPTBN1) suppresses progression of hepatocellular carcinoma and Wnt signaling by regulation of Wnt inhibitor kallistatin.",
      "journal": "Hepatology (Baltimore, Md.)",
      "year": 2015,
      "pmid": "25307947",
      "doi": "10.1002/hep.27558",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25307947/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33754058",
      "type": "publication",
      "title": "SPTBN1 inhibits inflammatory responses and hepatocarcinogenesis via the stabilization of SOCS1 and downregulation of p65 in hepatocellular carcinoma.",
      "journal": "Theranostics",
      "year": 2021,
      "pmid": "33754058",
      "doi": "10.7150/thno.49819",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33754058/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34737104",
      "type": "publication",
      "title": "Loss of SPTBN1 Suppresses Autophagy Via SETD7-mediated YAP Methylation in Hepatocellular Carcinoma Initiation and Development.",
      "journal": "Cellular and molecular gastroenterology and hepatology",
      "year": 2022,
      "pmid": "34737104",
      "doi": "10.1016/j.jcmgh.2021.10.012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34737104/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32516133",
      "type": "publication",
      "title": "SPTBN1 suppresses the progression of epithelial ovarian cancer via SOCS3-mediated blockade of the JAK/STAT3 signaling pathway.",
      "journal": "Aging",
      "year": 2020,
      "pmid": "32516133",
      "doi": "10.18632/aging.103303",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32516133/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36527113",
      "type": "publication",
      "title": "SPTBN1 abrogates renal clear cell carcinoma progression via glycolysis reprogramming in a GPT2-dependent manner.",
      "journal": "Journal of translational medicine",
      "year": 2022,
      "pmid": "36527113",
      "doi": "10.1186/s12967-022-03805-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36527113/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34910547",
      "type": "publication",
      "title": "β2-spectrin (SPTBN1) as a therapeutic target for diet-induced liver disease and preventing cancer development.",
      "journal": "Science translational medicine",
      "year": 2021,
      "pmid": "34910547",
      "doi": "10.1126/scitranslmed.abk2267",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34910547/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26784546",
      "type": "publication",
      "title": "TGF-β/β2-spectrin/CTCF-regulated tumor suppression in human stem cell disorder Beckwith-Wiedemann syndrome.",
      "journal": "The Journal of clinical investigation",
      "year": 2016,
      "pmid": "26784546",
      "doi": "10.1172/JCI80937",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26784546/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:17764812",
      "type": "publication",
      "title": "A constitutively active SPTBN1-FLT3 fusion in atypical chronic myeloid leukemia is sensitive to tyrosine kinase inhibitors and immunotherapy.",
      "journal": "Experimental hematology",
      "year": 2007,
      "pmid": "17764812",
      "doi": "10.1016/j.exphem.2007.07.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17764812/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34211179",
      "type": "publication",
      "title": "Pathogenic SPTBN1 variants cause an autosomal dominant neurodevelopmental syndrome.",
      "journal": "Nature genetics",
      "year": 2021,
      "pmid": "34211179",
      "doi": "10.1038/s41588-021-00886-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34211179/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42553374",
      "type": "publication",
      "title": "Durable response to ALK inhibition in low-allele-frequency SPTBN1-ALK-rearranged gastric cancer followed by lineage plasticity-mediated resistance: a case report.",
      "journal": "Frontiers in oncology",
      "year": 2026,
      "pmid": "42553374",
      "doi": "10.3389/fonc.2026.1832676",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42553374/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "NCBIGene:6711",
      "type": "database",
      "title": "NCBI Gene - SPTBN1 (GeneID:6711), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/6711",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:11275",
      "type": "database",
      "title": "HGNC - SPTBN1 (HGNC:11275), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11275",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
