# SPTAN1 — evidence as a cancer driver

SPTAN1 encodes non-erythroid alpha-II spectrin (alpha-fodrin), a 2472-residue plasma-membrane scaffolding protein. Five panels list it: four Hartwig adult-solid versions call it a **TSG** and switch on five somatic flags (hotspot, missense, truncating, disruption, deletion), and the ITCC paediatric panel calls it a TSG while flagging **no reportable event at all**. The literature does not hold that single sign up. There is genuinely good functional tumour-suppressor work — alpha-II spectrin phosphorylation is the cell-density sensor that activates Hippo signalling and blocks YAP, and nuclear alpha-II spectrin supports DNA interstrand crosslink repair — but there is an equally real oncogenic arm, with SPTAN1 up-regulation driving hepatocellular carcinoma and marking poor prognosis in pancreatic adenocarcinoma. The verdict is therefore `contested`.

The caveat that matters most for a panel is separate from the sign. **No driver-discovery study was found that nominates SPTAN1 as a significantly mutated gene in any adult solid tumour.** Everything positive is expression-level, protein-level or functional. SPTAN1 is long, ubiquitously and highly expressed — precisely the gene profile Lawrence 2013 showed produces false-positive significance calls ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) — so a recurrence-derived inclusion is the hypothesis that needs ruling out, not the one that needs confirming. The one cohort that genotyped SPTAN1 and found something used mutation status as a **predictive biomarker of mitomycin C response**, not as a driver call ([PMID:34934968](https://pubmed.ncbi.nlm.nih.gov/34934968/)).

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 5

## Panel claims

`gene_context.py` finds SPTAN1 in two cancer type groups. The four Hartwig adult-solid versions are identical to each other. The ITCC paediatric entry assigns a class with an empty event set, which is the first thing to resolve: a class with no flags cannot produce a report, so the entry is currently inert.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 5.34 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | *(none)* |

Note that SPTAN1 is present in Hartwig_AS 5.34 and in 2.0.0–2.3.0 but **absent from 3.0.0**, so it was dropped and the drop was not carried into 5.34 — or 5.34 predates the drop. Either way the series is inconsistent about this gene.

## Aliases searched

Aliases were read from NCBI Gene on 2026-12-04, not recalled. `fodrin` and `alpha-II spectrin` are not NCBI aliases but are the protein names most of the older literature publishes under, so they were searched as well.

| Query | Yield |
| --- | --- |
| `SPTAN1[Title] AND cancer` | 13 papers; the useful core of the cancer literature — CRC expression cohorts, the JCI Hippo paper, HCC, PDAC, ccRCC, bladder. |
| `SPTAN1` (bare, no `[Title]`; MeSH/gene mapping) | 156 records. Overwhelmingly germline neurology (DEE5, SPG91, HMN11, distal myopathy, ataxia). Surfaced the J Oncol review (PMID:31186638) and the 1994 cytogenetic mapping paper. No new cancer-driver literature beyond the title search. |
| `SPTA2` | Checked, empty for cancer — returns the same neurological records, nothing driver-related. |
| `alphaII-spectrin` / `alpha-II spectrin` / `fodrin` + carcinoma | 12 papers, mostly older apoptosis/calpain-cleavage and Sjögren autoantigen work. Confirms the protein-marker framing in the J Oncol review; adds no genomic driver evidence. |
| `DEE5`, `DEVEP`, `EIEE5`, `HMN11`, `HMND11`, `NEAS`, `SPG91` | Checked, empty for cancer. These are all disease-name aliases for the monoallelic neurodevelopmental phenotypes; no oncology literature uses them as gene symbols. |

The germline literature under those aliases is substantial but is **neurological, not neoplastic** — epileptic encephalopathy, spastic paraplegia, distal myopathy, ataxia ([PMID:36331550](https://pubmed.ncbi.nlm.nih.gov/36331550/)). No panel sets a germline flag on SPTAN1, and nothing found here would justify one: no cancer predisposition has been described.

## Gene class by cancer type

### Adult solid tumours — TSG and ONCO on different axes, low-to-moderate confidence

**The tumour-suppressor arm is functional and mechanistically clean.** High cell density phosphorylates SPTAN1, which recruits NUMB isoforms 1/2, sequesters MARK kinases at the membrane and frees MST1/2 to activate Hippo signalling and shut down YAP; low density reverses this and activates YAP. Double knockout of NUMB and WW45 in mouse liver produced organ enlargement and rapid tumorigenesis, and NUMB isoforms 3/4 — which cannot bind phosphorylated SPTAN1 — were selectively up-regulated in liver cancer ([PMID:37843276](https://pubmed.ncbi.nlm.nih.gov/37843276/)). This is a contact-inhibition tumour-suppressor mechanism with SPTAN1 at the sensing end.

A second, independent suppressive line runs through DNA repair. The J Oncol review sets out that **nuclear SPTAN1 can have tumour-suppressing effects by enabling DNA repair through interaction with DNA repair proteins**, while overexpression in tumour cells reflects tumour-promoting activity — the review states the dichotomy explicitly ([PMID:31186638](https://pubmed.ncbi.nlm.nih.gov/31186638/)). Consistent with that, repressing SPTAN1 via miR-128-3p altered the mitomycin-C-induced DNA damage response in lung cancer cells ([PMID:28938540](https://pubmed.ncbi.nlm.nih.gov/28938540/)).

Colorectal cancer gives the largest human cohort evidence, and it points the same way: MLH1-deficient CRCs have reduced SPTAN1, SPTAN1 was lower in advanced metastatic tumours ([PMID:30856214](https://pubmed.ncbi.nlm.nih.gov/30856214/)), and in 189 CRC patients SPTAN1 expression level predicted treatment and survival outcome ([PMID:34298848](https://pubmed.ncbi.nlm.nih.gov/34298848/)). But this is protein/mRNA expression, not a mutation call, and the same group showed that *reduced* SPTAN1 *reduces* migration ([PMID:24456667](https://pubmed.ncbi.nlm.nih.gov/24456667/)) and that low-SPTAN1 CRC is the treatment-resistant subgroup ([PMID:38891846](https://pubmed.ncbi.nlm.nih.gov/38891846/)) — which is a biomarker story, not a driver story.

**The oncogenic arm is equally published.** Lactylated SPTAN1 accelerates HBV-related hepatocellular carcinoma by activating NOTCH1/HES1 and promoting immunosuppression ([PMID:41243220](https://pubmed.ncbi.nlm.nih.gov/41243220/)); SPTAN1 is **up**-regulated in pancreatic adenocarcinoma and that up-regulation associates with immune invasion and poor prognosis ([PMID:39762747](https://pubmed.ncbi.nlm.nih.gov/39762747/)); and in clear cell renal cell carcinoma NOSIP ubiquitinates and degrades SPTAN1 to promote proliferation and motility, which is the suppressive direction again ([PMID:42336968](https://pubmed.ncbi.nlm.nih.gov/42336968/)). Three tumour types, three different signs, all within five years.

So the evidence supports `tsg` and `onco` simultaneously, in different tissues, on a **post-translational and expression axis** rather than a mutational one. Confidence is `low` for the mutational TSG claim the panels actually make, and `moderate` for the statement that SPTAN1 is biologically involved in cancer at all.

### Haematological — not reviewed

No panel in this repository lists SPTAN1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SPTAN1 has no haematological role.

### Paediatric — no evidence found, and nothing is flagged anyway

No paediatric cohort reporting recurrent SPTAN1 alteration was found under the symbol or any alias. The paediatric pan-cancer landscape of 961 tumours does not report SPTAN1 among its putative driver genes ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)), and neither does the companion 1,699-case analysis ([PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)). The ITCC entry assigns `TSG` with no event flags set, so it makes a classification claim it never acts on. It should be read as an unevidenced carry-over.

### Paediatric — not reviewed

The itcc paediatric panel lists SPTAN1, but this review did not test that claim: the paediatric literature was not searched. This row records the gap so it can be found and filled, and no class is recorded because none was established.

## Events

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None. No recurrent SPTAN1 codon or hotspot has been described in any tumour type in the searches run here. The recurrent SPTAN1 residues in the literature (p.Arg19Trp, p.Lys2083del, p.Arg2308_Met2309dup) are **germline neurological** variants, not somatic cancer hotspots ([PMID:36331550](https://pubmed.ncbi.nlm.nih.gov/36331550/)).

**Refuting**

- A hotspot flag asserts positional recurrence. For a 2472-residue, highly expressed, ubiquitously transcribed gene, apparent recurrence is exactly what Lawrence 2013 showed arises from mutational heterogeneity and replication timing rather than selection; the paper names titin and olfactory receptors as the archetypes and SPTAN1 shares their profile ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- In the intervention arm of a randomised trial in non-muscle-invasive bladder cancer, chemoresponse to mitomycin C was associated with **SPTAN1 mutation status** (p = 0.035) alongside APC, FGFR3 and APOBEC signature contribution, with validation in UROMOL Ta low-grade tumours ([PMID:34934968](https://pubmed.ncbi.nlm.nih.gov/34934968/)). This is the only human cohort found that genotypes SPTAN1 and gets a result.

**Refuting**

- That result is **predictive, not driver** evidence — it says SPTAN1-mutant tumours respond differently to a drug, not that the mutation drives the tumour. Reporting it as a TSG missense driver over-reads the source.
- Lawrence 2013 applies with full force to a missense flag on a gene of this length and expression ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).
- Mechanistically the suppressive activity described is *phospho-regulated* (SPTAN1 phosphorylation recruits NUMB) rather than sequence-destroying ([PMID:37843276](https://pubmed.ncbi.nlm.nih.gov/37843276/)), so a random missense is not obviously the lesion that matters.

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- None found. No study was located showing somatic nonsense, frameshift or splice loss of SPTAN1 selected for in any tumour.

**Refuting**

- Nothing directly refuting either. The nearest relevant data are germline: heterozygous loss-of-function SPTAN1 causes ataxia, intellectual disability and distal myopathy with no reported tumour phenotype ([PMID:36331550](https://pubmed.ncbi.nlm.nih.gov/36331550/)). Constitutional haploinsufficiency of a tumour suppressor would usually carry some cancer signal; its absence is weak evidence against.

Searched: `SPTAN1[Title] AND (mutation OR mutations OR driver OR tumor suppressor)[Title]`, `SPTAN1 AND (driver gene OR significantly mutated OR passenger)`, and the alias set in the table above.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- None as a driver. The only structural event found involving SPTAN1 is a **fusion in which SPTAN1 is the passenger partner**: a CSF3R-SPTAN1 fusion from t(1;9)(p34;q34) in one atypical CML case, where the oncogenic driver is CSF3R ([PMID:29025591](https://pubmed.ncbi.nlm.nih.gov/29025591/)). SPTAN1 lies at 9q34, close to the Philadelphia translocation breakpoint ([PMID:8275706](https://pubmed.ncbi.nlm.nih.gov/8275706/)), which makes it a frequent bystander in 9q34 rearrangements rather than their target.

**Refuting**

- The 9q34 location is itself the argument against reading a disruption call as a SPTAN1 driver event: breakpoint proximity to ABL1 means structural variants will recur there for reasons that have nothing to do with SPTAN1 ([PMID:8275706](https://pubmed.ncbi.nlm.nih.gov/8275706/)).

### deletion — untested (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found. No somatic homozygous deletion of SPTAN1 reported as a driver in any tumour type.

**Refuting**

- The one deletion literature that exists is germline and non-neoplastic: a heterozygous 9q34 deletion encompassing SPTAN1 causes distal myopathy, with no cancer reported ([PMID:40999194](https://pubmed.ncbi.nlm.nih.gov/40999194/)).

## Sources

Resolved through PubMed on 2026-12-04. Aliases read from NCBI Gene (GeneID:6709) on the same date. Citation metadata from PubMed.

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
  "aliases_source": "NCBI Gene GeneID:6709, read 2026-12-04 (otheraliases); 'alpha-II spectrin' and 'alpha-fodrin' are protein names used in the literature, not NCBI aliases",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "SPTAN1 (alpha-II spectrin) has real but opposing cancer evidence: it is tumour-suppressive through Hippo/YAP contact inhibition and nuclear DNA repair, yet oncogenic when up-regulated or lactylated in hepatocellular and pancreatic cancer. No driver-discovery study was found nominating it as a significantly mutated gene, and every positive human finding is at protein or expression level, which none of the five somatic flags on the adult panels can report.",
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
        "non-muscle-invasive bladder"
      ],
      "note": "Suppressive on the Hippo/NUMB and DNA-repair axes but oncogenic when over-expressed or lactylated; the direction is tissue-dependent and the evidence is post-translational rather than mutational."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists SPTAN1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that SPTAN1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "The itcc paediatric panel lists SPTAN1, but this review did not test that claim: the paediatric literature was not searched. This row records the gap so it can be found and filled, and no class is recorded because none was established."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:23770567",
        "PMID:36331550"
      ],
      "note": "No somatic SPTAN1 hotspot described anywhere; the recurrent residues in the literature are germline neurological variants, and the gene's length and expression make it a Lawrence 2013 false-positive archetype."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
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
      "note": "The only human cohort genotyping SPTAN1 found mutation status predictive of mitomycin C response in NMIBC, which is a predictive biomarker rather than a driver call; the suppressive mechanism is phospho-regulated, not sequence-destroying."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:36331550"
      ],
      "note": "No somatic loss-of-function selection reported in any tumour; constitutional heterozygous loss of function causes neuromuscular disease with no described tumour phenotype."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:29025591",
        "PMID:8275706"
      ],
      "note": "The only structural event found has SPTAN1 as the passenger partner of a CSF3R fusion; its 9q34 position next to the Philadelphia breakpoint makes it a frequent bystander in rearrangements."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:40999194"
      ],
      "note": "No somatic homozygous deletion reported as a driver; the only deletion literature is a germline 9q34 deletion causing distal myopathy with no cancer."
    }
  ],
  "panel_claims": {
    "gene": "SPTAN1",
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
        "panel": "hartwig-wgts-panel-5.34",
        "name": "Hartwig_AS",
        "version": "5.34",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-5.34.DriverGenePanel.tsv",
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
        "events": []
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-2.0.0",
          "hartwig-wgts-panel-2.2.0",
          "hartwig-wgts-panel-2.3.0",
          "hartwig-wgts-panel-5.34"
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
        "events": []
      }
    ]
  },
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
      "title": "The Role of Nonerythroid Spectrin \u03b1II in Cancer.",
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
      "journal": "Advanced science (Weinheim, Baden-Wurttemberg, Germany)",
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
      "journal": "Genetics in medicine : official journal of the American College of Medical Genetics",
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
      "journal": "European journal of human genetics : EJHG",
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
    }
  ]
}
```
