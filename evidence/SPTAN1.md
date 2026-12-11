# SPTAN1 — evidence as a cancer driver

SPTAN1 encodes non-erythroid alpha-II spectrin (alpha-fodrin), a 2472-residue
plasma-membrane scaffolding protein. Four successive
adult-solid revisions call it a **TSG** and switch on five somatic events
(hotspot, missense, truncating, disruption, deletion), while paediatric
curation calls it a TSG with **no reportable event at all**. The
literature does not hold that single sign up. There is genuinely good
functional tumour-suppressor work — alpha-II spectrin phosphorylation is the
cell-density sensor that activates Hippo signalling and blocks YAP, and
nuclear alpha-II spectrin supports DNA interstrand crosslink repair — but
there is an equally real oncogenic arm, with SPTAN1 up-regulation driving
hepatocellular carcinoma and marking poor prognosis in pancreatic
adenocarcinoma. The verdict is therefore `mixed-signals`.

The caveat that matters most for a panel is separate from the sign. **No
driver-discovery study was found that nominates SPTAN1 as a significantly
mutated gene in any adult solid tumour.** Everything positive is
expression-level, protein-level or functional. SPTAN1 is long, ubiquitously
and highly expressed — precisely the gene profile Lawrence 2013 showed
produces false-positive significance calls
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) — so a
recurrence-derived inclusion is the hypothesis that needs ruling out, not the
one that needs confirming. The one cohort that genotyped SPTAN1 and found
something used mutation status as a **predictive biomarker of mitomycin C
response**, not as a driver call
([PMID:34934968](https://pubmed.ncbi.nlm.nih.gov/34934968/)). And the one
setting where SPTAN1 is recurrently rearranged is leukaemia, where it is the
5' partner and the oncogenic element is ABL1 or NUP214.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases re-read from NCBI Gene (GeneID:6709) on 2026-12-08 and unchanged from
the previous review; all eight belong to SPTAN1 at 9q34.11. `fodrin` and
`alpha-II spectrin` are not NCBI aliases but are the protein names most of the
older literature publishes under, so they were searched as well.

| Query | Yield |
| --- | --- |
| `SPTAN1[Title] AND cancer` | 13 papers; the useful core of the cancer literature — CRC expression cohorts, the JCI Hippo paper, HCC, PDAC, ccRCC, bladder. |
| `SPTAN1` (bare, no `[Title]`; MeSH/gene mapping) | 156 records. Overwhelmingly germline neurology (DEE5, SPG91, HMN11, distal myopathy, ataxia). Surfaced the J Oncol review (PMID:31186638) and the 1994 cytogenetic mapping paper. No new cancer-driver literature beyond the title search. |
| `SPTAN1 AND (leukemia OR leukaemia OR lymphoma OR myeloma OR myelodysplastic)` | 6 records, run 2026-12-08. This is the search that found the haematological fusion literature: SPTAN1/ABL1 and SET/NUP214 fusions in paediatric T-ALL (PMID:30803551), SPTAN1::NUP214 in T-ALL (PMID:40318961), and the aCML CSF3R-SPTAN1 case (PMID:29025591). **Checked, and not empty** — see below. |
| `SPTA2` | Checked, empty for cancer — returns the same neurological records, nothing driver-related. |
| `alphaII-spectrin` / `alpha-II spectrin` / `fodrin` + carcinoma | 12 papers, mostly older apoptosis/calpain-cleavage and Sjögren autoantigen work. Confirms the protein-marker framing in the J Oncol review; adds no genomic driver evidence. |
| `DEE5`, `DEVEP`, `EIEE5`, `HMN11`, `HMND11`, `NEAS`, `SPG91` | Checked, empty for cancer. These are all disease-name aliases for the monoallelic neurodevelopmental phenotypes; no oncology literature uses them as gene symbols. |

The germline literature under those aliases is substantial but is
**neurological, not neoplastic** — epileptic encephalopathy, spastic
paraplegia, distal myopathy, ataxia
([PMID:36331550](https://pubmed.ncbi.nlm.nih.gov/36331550/)). No panel sets a
germline flag on SPTAN1, and nothing found here would justify one: no cancer
predisposition has been described, so this is explicitly **not** a `germline`
class.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 3 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — TSG and ONCO on different axes, low confidence

**The tumour-suppressor arm is functional and mechanistically clean.** High
cell density phosphorylates SPTAN1, which recruits NUMB isoforms 1/2,
sequesters MARK kinases at the membrane and frees MST1/2 to activate Hippo
signalling and shut down YAP; low density reverses this and activates YAP.
Double knockout of NUMB and WW45 in mouse liver produced organ enlargement and
rapid tumorigenesis, and NUMB isoforms 3/4 — which cannot bind phosphorylated
SPTAN1 — were selectively up-regulated in liver cancer
([PMID:37843276](https://pubmed.ncbi.nlm.nih.gov/37843276/)). This is a
contact-inhibition tumour-suppressor mechanism with SPTAN1 at the sensing end.

A second, independent suppressive line runs through DNA repair. The J Oncol
review sets out that **nuclear SPTAN1 can have tumour-suppressing effects by
enabling DNA repair through interaction with DNA repair proteins**, while
overexpression in tumour cells reflects tumour-promoting activity — the review
states the dichotomy explicitly
([PMID:31186638](https://pubmed.ncbi.nlm.nih.gov/31186638/)). Consistent with
that, repressing SPTAN1 via miR-128-3p altered the mitomycin-C-induced DNA
damage response in lung cancer cells
([PMID:28938540](https://pubmed.ncbi.nlm.nih.gov/28938540/)).

Colorectal cancer gives the largest human cohort evidence, and it points the
same way: MLH1-deficient CRCs have reduced SPTAN1, SPTAN1 was lower in
advanced metastatic tumours
([PMID:30856214](https://pubmed.ncbi.nlm.nih.gov/30856214/)), and in 189 CRC
patients SPTAN1 expression level predicted treatment and survival outcome
([PMID:34298848](https://pubmed.ncbi.nlm.nih.gov/34298848/)). But this is
protein/mRNA expression, not a mutation call, and the same group showed that
*reduced* SPTAN1 *reduces* migration
([PMID:24456667](https://pubmed.ncbi.nlm.nih.gov/24456667/)) and that
low-SPTAN1 CRC is the treatment-resistant subgroup
([PMID:38891846](https://pubmed.ncbi.nlm.nih.gov/38891846/)) — which is a
biomarker story, not a driver story.

**The oncogenic arm is equally published.** Lactylated SPTAN1 accelerates
HBV-related hepatocellular carcinoma by activating NOTCH1/HES1 and promoting
immunosuppression ([PMID:41243220](https://pubmed.ncbi.nlm.nih.gov/41243220/));
SPTAN1 is **up**-regulated in pancreatic adenocarcinoma and that
up-regulation associates with immune invasion and poor prognosis
([PMID:39762747](https://pubmed.ncbi.nlm.nih.gov/39762747/)); and in clear cell
renal cell carcinoma NOSIP ubiquitinates and degrades SPTAN1 to promote
proliferation and motility, which is the suppressive direction again
([PMID:42336968](https://pubmed.ncbi.nlm.nih.gov/42336968/)). Three tumour
types, three different signs, all within five years.

So the evidence supports `tsg` and `onco` simultaneously, in different
tissues, on a **post-translational and expression axis** rather than a
mutational one. Confidence is `low` for the mutational TSG claim the panels
actually make.

### Haematological — reviewed, no driver class supported

No panel in this repository lists SPTAN1 in the haematological group, but this
is the group where SPTAN1 is most often *seen* in cancer genomics, so it was
searched on its own terms rather than skipped. SPTAN1 lies at 9q34.11
([PMID:8275706](https://pubmed.ncbi.nlm.nih.gov/8275706/)), in the same band as
ABL1 and NUP214, and it recurs as a **5' fusion partner** there:

- A novel SPTAN1/ABL1 fusion, alongside SET/NUP214 and ABL1/NUP214 fusions, in
  a series of ten paediatric T-ALL cases with 9q34 rearrangements
  ([PMID:30803551](https://pubmed.ncbi.nlm.nih.gov/30803551/)).
- SPTAN1::NUP214 listed among the T-ALL-characteristic genetic abnormalities in
  a 23-case MD Anderson series of ALL with mixed T- and B-lineage markers
  ([PMID:40318961](https://pubmed.ncbi.nlm.nih.gov/40318961/)).
- A CSF3R-SPTAN1 fusion from t(1;9)(p34;q34) in one atypical CML case, where
  the oncogenic driver is CSF3R
  ([PMID:29025591](https://pubmed.ncbi.nlm.nih.gov/29025591/)).

In every one of these the oncogenic element is the partner — the ABL1 or
CSF3R kinase, or the NUP214 nucleoporin — and SPTAN1 supplies a promoter and
an oligomerisation domain. That is a real and recurrent involvement, and it is
still not a driver role for SPTAN1. Class `none`, and the reason it matters is
in the *disruption* event below.

### Paediatric — reviewed, no driver class supported

The paediatric entry assigns `TSG` with no reportable events, so it makes a
classification claim it never acts on. Nothing supports it. The paediatric
pan-cancer landscape of 961 tumours does not report SPTAN1 among its putative
driver genes ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)), and
neither does the companion 1,699-case analysis
([PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)). The one
paediatric cancer genomic finding is the SPTAN1/ABL1 fusion in T-ALL
([PMID:30803551](https://pubmed.ncbi.nlm.nih.gov/30803551/)), which is a
partner role in a leukaemia, not a solid-tumour TSG. That entry should be
read as an unevidenced carry-over.

(The previous review of this gene carried two contradictory paediatric
sections — one reporting a search, one saying the group was not reviewed.
That is resolved here: the group was reviewed, and the class is `none`.)

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent SPTAN1 codon or hotspot has been described in any tumour type in the searches run here. The recurrent SPTAN1 residues in the literature (p.Arg19Trp, p.Lys2083del, p.Arg2308_Met2309dup) are **germline neurological** variants, not somatic cancer hotspots ([PMID:36331550](https://pubmed.ncbi.nlm.nih.gov/36331550/)).

**Refuting**

- A hotspot flag asserts positional recurrence. For a 2472-residue, highly expressed, ubiquitously transcribed gene, apparent recurrence is exactly what Lawrence 2013 showed arises from mutational heterogeneity and replication timing rather than selection; the paper names titin and olfactory receptors as the archetypes and SPTAN1 shares their profile ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).
- CACAO, which collates cancerhotspots, ClinVar pathogenic and CIViC entries, carries no SPTAN1 row of any kind (checked 2026-12-08).

### missense — mixed (low)

Groups: adult_solid

**Supporting**

- In the intervention arm of a randomised trial in non-muscle-invasive bladder cancer, chemoresponse to mitomycin C was associated with **SPTAN1 mutation status** (p = 0.035) alongside APC, FGFR3 and APOBEC signature contribution, with validation in UROMOL Ta low-grade tumours ([PMID:34934968](https://pubmed.ncbi.nlm.nih.gov/34934968/)). This is the only human cohort found that genotypes SPTAN1 and gets a result.

**Refuting**

- That result is **predictive, not driver** evidence — it says SPTAN1-mutant tumours respond differently to a drug, not that the mutation drives the tumour. Reporting it as a TSG missense driver over-reads the source.
- Lawrence 2013 applies with full force to a missense flag on a gene of this length and expression ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).
- Mechanistically the suppressive activity described is *phospho-regulated* (SPTAN1 phosphorylation recruits NUMB) rather than sequence-destroying ([PMID:37843276](https://pubmed.ncbi.nlm.nih.gov/37843276/)), so a random missense is not obviously the lesion that matters.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None found. No study was located showing somatic nonsense, frameshift or splice loss of SPTAN1 selected for in any tumour.

**Refuting**

- Nothing directly refuting either. The nearest relevant data are germline: heterozygous loss-of-function SPTAN1 causes ataxia, intellectual disability and distal myopathy with no reported tumour phenotype ([PMID:36331550](https://pubmed.ncbi.nlm.nih.gov/36331550/)). Constitutional haploinsufficiency of a tumour suppressor would usually carry some cancer signal; its absence is weak evidence against.

Searched: `SPTAN1[Title] AND (mutation OR mutations OR driver OR tumor suppressor)[Title]`, `SPTAN1 AND (driver gene OR significantly mutated OR passenger)`, and the alias set in the table above.

### disruption — refuting (low)

Groups: adult_solid

**Supporting**

- None as a driver in any solid tumour.

**Refuting**

- SPTAN1 *is* recurrently involved in structural rearrangement — but in leukaemia, as the **5' partner**, with the oncogenic element supplied by the other gene: SPTAN1/ABL1 in paediatric T-ALL ([PMID:30803551](https://pubmed.ncbi.nlm.nih.gov/30803551/)), SPTAN1::NUP214 in T-ALL ([PMID:40318961](https://pubmed.ncbi.nlm.nih.gov/40318961/)), and CSF3R-SPTAN1 in atypical CML ([PMID:29025591](https://pubmed.ncbi.nlm.nih.gov/29025591/)).
- The explanation is positional, not biological. SPTAN1 sits at 9q34 beside ABL1 and NUP214 ([PMID:8275706](https://pubmed.ncbi.nlm.nih.gov/8275706/)), so breakends recur there for reasons that have nothing to do with SPTAN1's own function. A disruption call on SPTAN1 is therefore more likely to be reporting the neighbourhood than the gene.

This is `refuting` rather than `untested` because the published structural
events involving SPTAN1 exist in quantity and uniformly attribute the driver
role to the partner. Confidence is `low`: these are leukaemia series, the flag
is set on adult solid panels, and nobody has directly tested whether a
solid-tumour SPTAN1 breakend is ever selected.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None found. No somatic homozygous deletion of SPTAN1 reported as a driver in any tumour type.

**Refuting**

- The one deletion literature that exists is germline and non-neoplastic: a heterozygous 9q34 deletion encompassing SPTAN1 causes distal myopathy, with no cancer reported ([PMID:40999194](https://pubmed.ncbi.nlm.nih.gov/40999194/)).

## Sources

Resolved through PubMed. Citations 1–18 were resolved on 2026-12-04 and are
carried over unchanged; 19 and 20 were resolved in this session on 2026-12-08,
as were the NCBI Gene aliases (GeneID:6709). Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | SPTAN1/NUMB axis senses cell density to restrain cell growth and oncogenesis through Hippo signaling. *J Clin Invest* | 2023 | [PMID:37843276](https://pubmed.ncbi.nlm.nih.gov/37843276/) · [doi](https://doi.org/10.1172/JCI168888) |
| 2 | The Role of Nonerythroid Spectrin αII in Cancer. *J Oncol* | 2019 | [PMID:31186638](https://pubmed.ncbi.nlm.nih.gov/31186638/) · [doi](https://doi.org/10.1155/2019/7079604) |
| 3 | Lactylated SPTAN1 Accelerates Hepatocellular Carcinoma Progression by Promoting NOTCH1/HES1 Activation and Immunosuppression. *Adv Sci* | 2026 | [PMID:41243220](https://pubmed.ncbi.nlm.nih.gov/41243220/) · [doi](https://doi.org/10.1002/advs.202507068) |
| 4 | The up-regulation of SPTAN1 expression in Pancreatic adenocarcinoma is associated with tumor immune invasion and poor clinical prognosis. *BMC Gastroenterol* | 2025 | [PMID:39762747](https://pubmed.ncbi.nlm.nih.gov/39762747/) · [doi](https://doi.org/10.1186/s12876-024-03581-5) |
| 5 | NOSIP promotes cell proliferation and motility by targeting SPTAN1 for ubiquitination and degradation in clear cell renal cell carcinoma. *Sci Rep* | 2026 | [PMID:42336968](https://pubmed.ncbi.nlm.nih.gov/42336968/) · [doi](https://doi.org/10.1038/s41598-026-58916-x) |
| 6 | SPTAN1, APC, and FGFR3 Mutation Status and APOBEC Mutation Signatures are Predictive of Mitomycin C Response in Non-muscle-invasive Bladder Cancer. *Eur Urol Open Sci* | 2021 | [PMID:34934968](https://pubmed.ncbi.nlm.nih.gov/34934968/) · [doi](https://doi.org/10.1016/j.euros.2021.09.018) |
| 7 | Downregulation of SPTAN1 is related to MLH1 deficiency and metastasis in colorectal cancer. *PLoS One* | 2019 | [PMID:30856214](https://pubmed.ncbi.nlm.nih.gov/30856214/) · [doi](https://doi.org/10.1371/journal.pone.0213411) |
| 8 | SPTAN1 Expression Predicts Treatment and Survival Outcomes in Colorectal Cancer. *Cancers* | 2021 | [PMID:34298848](https://pubmed.ncbi.nlm.nih.gov/34298848/) · [doi](https://doi.org/10.3390/cancers13143638) |
| 9 | Reduced migration of MLH1 deficient colon cancer cells depends on SPTAN1. *Mol Cancer* | 2014 | [PMID:24456667](https://pubmed.ncbi.nlm.nih.gov/24456667/) · [doi](https://doi.org/10.1186/1476-4598-13-11) |
| 10 | Erk Inhibition as a Promising Therapeutic Strategy for High IL-8-Secreting and Low SPTAN1-Expressing Colorectal Cancer. *Int J Mol Sci* | 2024 | [PMID:38891846](https://pubmed.ncbi.nlm.nih.gov/38891846/) · [doi](https://doi.org/10.3390/ijms25115658) |
| 11 | MicroRNA-128-3p regulates mitomycin C-induced DNA damage response in lung cancer cells through repressing SPTAN1. *Oncotarget* | 2017 | [PMID:28938540](https://pubmed.ncbi.nlm.nih.gov/28938540/) · [doi](https://doi.org/10.18632/oncotarget.12300) |
| 12 | Identification of a novel CSF3R-SPTAN1 fusion gene in an atypical chronic myeloid leukemia patient with t(1;9)(p34;q34) by RNA-Seq. *Cancer Genet* | 2017 | [PMID:29025591](https://pubmed.ncbi.nlm.nih.gov/29025591/) · [doi](https://doi.org/10.1016/j.cancergen.2017.05.002) |
| 13 | Localization of the human alpha-fodrin gene (SPTAN1) to 9q33-->q34 by fluorescence in situ hybridization. *Cytogenet Cell Genet* | 1994 | [PMID:8275706](https://pubmed.ncbi.nlm.nih.gov/8275706/) · [doi](https://doi.org/10.1159/000133660) |
| 14 | Expanding SPTAN1 monoallelic variant associated disorders: From epileptic encephalopathy to pure spastic paraplegia and ataxia. *Genet Med* | 2023 | [PMID:36331550](https://pubmed.ncbi.nlm.nih.gov/36331550/) · [doi](https://doi.org/10.1016/j.gim.2022.09.013) |
| 15 | A heterozygous 9q34 deletion encompassing SPTAN1 as a cause of distal myopathy. *Eur J Hum Genet* | 2026 | [PMID:40999194](https://pubmed.ncbi.nlm.nih.gov/40999194/) · [doi](https://doi.org/10.1038/s41431-025-01938-2) |
| 16 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 17 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 18 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 19 | Multidisciplinary analysis of pediatric T-ALL: 9q34 gene fusions. *Cancer Genet* | 2019 | [PMID:30803551](https://pubmed.ncbi.nlm.nih.gov/30803551/) · [doi](https://doi.org/10.1016/j.cancergen.2018.12.002) |
| 20 | Acute lymphoblastic leukaemia with T- and B-lineage defining markers. *Pathology* | 2025 | [PMID:40318961](https://pubmed.ncbi.nlm.nih.gov/40318961/) · [doi](https://doi.org/10.1016/j.pathol.2025.01.007) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SPTAN1",
  "hgnc_id": "HGNC:11273",
  "aliases": [
    "SPTA2",
    "DEE5",
    "DEVEP",
    "EIEE5",
    "HMN11",
    "HMND11",
    "NEAS",
    "SPG91",
    "alpha-II spectrin",
    "alpha-fodrin"
  ],
  "aliases_source": "NCBI Gene GeneID:6709, re-read 2026-12-08 via E-utilities esummary (otheraliases); 'alpha-II spectrin' and 'alpha-fodrin' are protein names used in the literature, not NCBI aliases",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "SPTAN1 (alpha-II spectrin) has real but opposing cancer evidence: it is tumour-suppressive through Hippo/YAP contact inhibition and nuclear DNA repair, yet oncogenic when up-regulated or lactylated in hepatocellular and pancreatic cancer. No driver-discovery study nominates it as a significantly mutated gene, every positive human finding is at protein or expression level, and where it is recurrently rearranged - 9q34 fusions in T-ALL and atypical CML - the oncogenic element is ABL1, NUP214 or CSF3R rather than SPTAN1 itself.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "colorectal",
        "hepatocellular carcinoma",
        "pancreatic adenocarcinoma",
        "clear cell renal cell carcinoma",
        "non-muscle-invasive bladder cancer"
      ],
      "note": "Suppressive on the Hippo/NUMB and DNA-repair axes but oncogenic when over-expressed or lactylated; the direction is tissue-dependent and the evidence is post-translational or expression-level rather than mutational, which is what none of the five somatic flags can report."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "paediatric and adult T-ALL",
        "atypical chronic myeloid leukaemia"
      ],
      "note": "Searched on its own terms and reviewed: SPTAN1 recurs in 9q34 rearrangements as the 5' fusion partner (SPTAN1/ABL1, SPTAN1::NUP214, CSF3R-SPTAN1), and in every reported case the oncogenic element is the partner kinase or nucleoporin. That is recurrent involvement without a driver role, so the class is none."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "paediatric T-ALL"
      ],
      "note": "Reviewed: neither paediatric pan-cancer landscape nominates SPTAN1 as a driver, and the single paediatric genomic finding is an SPTAN1/ABL1 fusion in T-ALL where ABL1 is the driver. The paediatric entry assigns TSG with no reportable events, so it makes a classification claim it never acts on and should be read as an unevidenced carry-over."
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
      "refuting": [
        "PMID:23770567",
        "PMID:36331550"
      ],
      "note": "No recurrent somatic SPTAN1 codon has been described in any tumour type, and CACAO carries no SPTAN1 entry of any kind. The recurrent SPTAN1 residues in the literature are germline neurological variants, and for a gene of this length and expression Lawrence 2013 is the standing caution against reading recurrence as selection."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:34934968"
      ],
      "refuting": [
        "PMID:23770567",
        "PMID:37843276"
      ],
      "note": "The only human cohort that genotypes SPTAN1 and gets a result used mutation status as a predictive biomarker of mitomycin C response, not as a driver call. Reporting that as a TSG missense driver over-reads the source, and the suppressive mechanism described is phospho-regulated rather than sequence-destroying."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:36331550"
      ],
      "note": "No study shows somatic nonsense, frameshift or splice loss of SPTAN1 selected for in any tumour. The nearest data are germline: constitutional loss-of-function causes ataxia, intellectual disability and distal myopathy with no reported tumour phenotype, which is weak evidence against a tumour-suppressor reading."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:30803551",
        "PMID:40318961",
        "PMID:29025591",
        "PMID:8275706"
      ],
      "note": "SPTAN1 is recurrently rearranged, but only in leukaemia and only as the 5' partner, with ABL1, NUP214 or CSF3R supplying the oncogenic element. The explanation is positional - SPTAN1 sits at 9q34 beside ABL1 and NUP214 - so a disruption call reports the neighbourhood rather than the gene. Confidence is low because no one has directly tested a solid-tumour SPTAN1 breakend."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:40999194"
      ],
      "note": "No somatic homozygous deletion of SPTAN1 is reported as a driver in any tumour type. The one deletion literature is germline and non-neoplastic: a heterozygous 9q34 deletion encompassing SPTAN1 causes distal myopathy with no cancer reported."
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
      "detail": "in NCG as a CANDIDATE only -- 3 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:37843276",
      "type": "publication",
      "title": "SPTAN1/NUMB axis senses cell density to restrain cell growth and oncogenesis through Hippo signaling.",
      "journal": "The Journal of clinical investigation",
      "year": 2023,
      "pmid": "37843276",
      "doi": "10.1172/JCI168888",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37843276/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31186638",
      "type": "publication",
      "title": "The Role of Nonerythroid Spectrin αII in Cancer.",
      "journal": "Journal of oncology",
      "year": 2019,
      "pmid": "31186638",
      "doi": "10.1155/2019/7079604",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31186638/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:41243220",
      "type": "publication",
      "title": "Lactylated SPTAN1 Accelerates Hepatocellular Carcinoma Progression by Promoting NOTCH1/HES1 Activation and Immunosuppression.",
      "journal": "Advanced science",
      "year": 2026,
      "pmid": "41243220",
      "doi": "10.1002/advs.202507068",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41243220/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:39762747",
      "type": "publication",
      "title": "The up-regulation of SPTAN1 expression in Pancreatic adenocarcinoma is associated with tumor immune invasion and poor clinical prognosis.",
      "journal": "BMC gastroenterology",
      "year": 2025,
      "pmid": "39762747",
      "doi": "10.1186/s12876-024-03581-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39762747/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:42336968",
      "type": "publication",
      "title": "NOSIP promotes cell proliferation and motility by targeting SPTAN1 for ubiquitination and degradation in clear cell renal cell carcinoma.",
      "journal": "Scientific reports",
      "year": 2026,
      "pmid": "42336968",
      "doi": "10.1038/s41598-026-58916-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42336968/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34934968",
      "type": "publication",
      "title": "SPTAN1, APC, and FGFR3 Mutation Status and APOBEC Mutation Signatures are Predictive of Mitomycin C Response in Non-muscle-invasive Bladder Cancer.",
      "journal": "European urology open science",
      "year": 2021,
      "pmid": "34934968",
      "doi": "10.1016/j.euros.2021.09.018",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34934968/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30856214",
      "type": "publication",
      "title": "Downregulation of SPTAN1 is related to MLH1 deficiency and metastasis in colorectal cancer.",
      "journal": "PloS one",
      "year": 2019,
      "pmid": "30856214",
      "doi": "10.1371/journal.pone.0213411",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30856214/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34298848",
      "type": "publication",
      "title": "SPTAN1 Expression Predicts Treatment and Survival Outcomes in Colorectal Cancer.",
      "journal": "Cancers",
      "year": 2021,
      "pmid": "34298848",
      "doi": "10.3390/cancers13143638",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34298848/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24456667",
      "type": "publication",
      "title": "Reduced migration of MLH1 deficient colon cancer cells depends on SPTAN1.",
      "journal": "Molecular cancer",
      "year": 2014,
      "pmid": "24456667",
      "doi": "10.1186/1476-4598-13-11",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24456667/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38891846",
      "type": "publication",
      "title": "Erk Inhibition as a Promising Therapeutic Strategy for High IL-8-Secreting and Low SPTAN1-Expressing Colorectal Cancer.",
      "journal": "International journal of molecular sciences",
      "year": 2024,
      "pmid": "38891846",
      "doi": "10.3390/ijms25115658",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38891846/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28938540",
      "type": "publication",
      "title": "MicroRNA-128-3p regulates mitomycin C-induced DNA damage response in lung cancer cells through repressing SPTAN1.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "28938540",
      "doi": "10.18632/oncotarget.12300",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28938540/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29025591",
      "type": "publication",
      "title": "Identification of a novel CSF3R-SPTAN1 fusion gene in an atypical chronic myeloid leukemia patient with t(1;9)(p34;q34) by RNA-Seq.",
      "journal": "Cancer genetics",
      "year": 2017,
      "pmid": "29025591",
      "doi": "10.1016/j.cancergen.2017.05.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29025591/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:8275706",
      "type": "publication",
      "title": "Localization of the human alpha-fodrin gene (SPTAN1) to 9q33-->q34 by fluorescence in situ hybridization.",
      "journal": "Cytogenetics and cell genetics",
      "year": 1994,
      "pmid": "8275706",
      "doi": "10.1159/000133660",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8275706/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36331550",
      "type": "publication",
      "title": "Expanding SPTAN1 monoallelic variant associated disorders: From epileptic encephalopathy to pure spastic paraplegia and ataxia.",
      "journal": "Genetics in medicine",
      "year": 2023,
      "pmid": "36331550",
      "doi": "10.1016/j.gim.2022.09.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36331550/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40999194",
      "type": "publication",
      "title": "A heterozygous 9q34 deletion encompassing SPTAN1 as a cause of distal myopathy.",
      "journal": "European journal of human genetics",
      "year": 2026,
      "pmid": "40999194",
      "doi": "10.1038/s41431-025-01938-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40999194/",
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
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30803551",
      "type": "publication",
      "title": "Multidisciplinary analysis of pediatric T-ALL: 9q34 gene fusions.",
      "journal": "Cancer genetics",
      "year": 2019,
      "pmid": "30803551",
      "doi": "10.1016/j.cancergen.2018.12.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30803551/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:40318961",
      "type": "publication",
      "title": "Acute lymphoblastic leukaemia with T- and B-lineage defining markers.",
      "journal": "Pathology",
      "year": 2025,
      "pmid": "40318961",
      "doi": "10.1016/j.pathol.2025.01.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40318961/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
