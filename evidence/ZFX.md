# ZFX — evidence as a cancer driver

ZFX is an X-linked zinc-finger transcription factor that sustains self-renewal in haematopoietic and embryonic stem cells. Four Hartwig adult solid panels list it as a **TSG** with the full somatic flag set. Every piece of experimental cancer literature found for this gene points the other way: knocking ZFX down kills tumour cells, overexpressing it confers self-renewal and chemoresistance, and the only recurrent somatic mutation ever described in ZFX is a *hotspot* — two adjacent arginines, R786/R787, mutated in sporadic parathyroid adenomas with no loss of heterozygosity, which the authors proposed as evidence for a proto-oncogene. The systematic test of the obvious alternative hypothesis — that ZFX is an X-linked tumour suppressor protected in females by escape from X-inactivation — was run across >4,100 cancers and named six such genes; ZFX was not one of them. This is a wrong-sign call, and the direction is not marginal.

**Verdict:** `contested` · **Reviewed:** 2026-12-04 · **Panels listing it:** 4

## Panel claims

`gene_context.py` reports ZFX in 4 panels, all `adult_solid`, all Hartwig, all agreeing with each other. There is no disagreement between panels here — the disagreement is between the panels and the literature.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS #v2.0.0, #v2.2.0, #v2.3.0, #v5.34 | TSG | hotspot, missense, truncating, disruption, deletion |

ZFX is absent from Hartwig_AS 3.0.0, from TSO500_AS 2.3.0, from the ITCC paediatric panel and from the IntOGen haematological panel. The gene has persisted across four Hartwig releases with an identical, unchanged TSG row.

## Aliases searched

Aliases were read from NCBI Gene GeneID:7543 on 2026-12-04 (`otheraliases`: MRXS37, ZNF926) and cross-checked against HGNC:12869 the same date (alias symbol: ZNF926). ZFX maps to Xp22.11.

**The paralogue.** ZFX has a Y-linked paralogue **ZFY** (NCBI Gene GeneID:7544, Yp11.2, alias ZNF911), looked up in the same session. No ZFY paper is used as ZFX evidence in this file; every publication cited below names ZFX in its own title or abstract. The two are easy to conflate — the parathyroid adenoma paper itself notes ZFX "was initially described as a homolog of ZFY" — and a ZFY result would be a result about a different chromosome.

| Query | Yield |
| --- | --- |
| `ZFX[Title]` + cancer / tumor / tumour / carcinoma / leukemia / glioma | 54 papers. Direction is strikingly uniform: ZFX knockdown suppresses growth, ZFX overexpression promotes it. Not one describes loss of function driving a tumour. |
| `ZFX[Title]` + mutation / driver / variants / syndrome | 7 papers. Two matter: the parathyroid adenoma hotspot series and the germline neurodevelopmental syndrome. |
| `ZFX[Title]` + X-inactivation / escape / EXITS / X-linked | 12 papers; the X-inactivation work is sex-determination and evolutionary genetics, not cancer |
| `MRXS37` (unrestricted) | 0 — checked, empty |
| `ZNF926` (unrestricted) | 0 — checked, empty |
| `ZFX` + passenger / artefact / false positive / reappraisal / revisited / retraction | 10 papers; no reappraisal of ZFX as a driver exists. The hits are a retraction and an expression of concern on individual ZFX papers, noted below. |

## Gene class by cancer type

### Adult solid tumours — the evidence supports `onco`, not `tsg`; moderate confidence

**The mutational evidence.** Whole-exome and direct sequencing of sporadic parathyroid adenomas found recurrent somatic ZFX mutations that were, in the authors' words, "strikingly specific": in each tumour, one of two consecutive highly conserved arginine residues (R786/R787) in a C-terminal zinc-finger domain, to glutamine, threonine or leucine. The authors argue from the intragenic specificity, the confirmed expression of the mutant allele in the tumours, the **absence of loss of heterozygosity**, and the absence of these alleles among over 4,000 ZFX alleles in dbSNP137, that ZFX acts as a proto-oncogene ([PMID:25594030](https://pubmed.ncbi.nlm.nih.gov/25594030/); an erratum to this paper exists, [PMID:25821839](https://pubmed.ncbi.nlm.nih.gov/25821839/)). Absence of LOH is the specific observation that argues against a tumour suppressor.

**The functional evidence.** ZFX knockdown by lentiviral RNAi reduced proliferation and survival in human glioma cell lines and reduced the in vivo growth of U87 xenografts in both subcutaneous and intracranial models in nude mice ([PMID:23322077](https://pubmed.ncbi.nlm.nih.gov/23322077/)). The wider cell-line literature — 54 titles screened — is consistent: ZFX is reported as promoting proliferation, metastasis, stemness or chemoresistance in gastric, pancreatic, hepatocellular, renal, gallbladder, oesophageal, endometrial, lung, colorectal and breast models. None of it reports a tumour-suppressor phenotype.

That consistency deserves a caveat rather than applause. A large share of that literature is low-powered knockdown and microRNA/circRNA "sponge" work from a narrow set of journals, and its integrity is not uniform: one gastric cancer paper on the miR-144/ZFX axis has been retracted ([PMID:38047059](https://pubmed.ncbi.nlm.nih.gov/38047059/)) and a breast cancer ZFX-silencing paper carries an expression of concern ([PMID:32277242](https://pubmed.ncbi.nlm.nih.gov/32277242/)). The direction is well supported; the magnitude is not.

**The statistical evidence, and where the panel call probably came from.** ZFX has **no driver call at all** in the IntOGen cancer gene compendium (2024-06-18 release): zero rows among the 4,478 filtered gene–cohort calls covering 633 genes. It does appear five times in the unfiltered candidate table, and the pattern there is instructive — all five are melanoma or cutaneous melanoma cohorts (ICGC MELA-AU, cBioPortal CM Vallen 2018, PCAWG skin melanoma, TCGA MEL, **HARTWIG_WGS_SKCM_2023**), every one of them filtered out as "No driver", and the inferred mode of action is inconsistent across them: LoF in three, Act in two. Melanoma is the UV-signature, hypermutated setting in which long and highly expressed genes reach significance by artefact; this is precisely the situation Lawrence 2013 described ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). A melanoma-only, rejected, direction-inconsistent statistical signal is the most plausible origin of a `likelihoodType=TSG` row that no experimental work supports.

**The hypothesis that would have justified a TSG call, and its test.** X-linked tumour suppressors that escape X-inactivation ("EXITS" genes) are the mechanism by which an X-linked TSG can matter — biallelic expression in females protects them, so loss-of-function mutations accumulate preferentially in males. Somatic alterations from more than 4,100 cancers across 21 tumour types were examined for exactly this sex bias. Six of 783 non-pseudoautosomal X-chromosome genes qualified: ATRX, CNKSR2, DDX3X, KDM5C, KDM6A and MAGEC3. **ZFX is not among them** ([PMID:27869828](https://pubmed.ncbi.nlm.nih.gov/27869828/)). The escape-from-X-inactivation route to a ZFX TSG call has been tested and did not find it.

The class recorded here is therefore `onco` with moderate confidence, and the gap from the panels' `tsg` is the point of this file.

### Haematological — `onco`, not claimed by any panel

Conditional Zfx deletion in mice blocked both the initiation and the maintenance of MLL-AF9-driven AML and of Notch1-driven T-ALL; Zfx prevented differentiation and activated immature-lineage gene programmes in both, and contributed to Myc-driven transformation of myeloid progenitors. Key Zfx targets included Ptpmt1 and Idh2, whose overexpression partially rescued propagation of Zfx-deficient AML ([PMID:24485662](https://pubmed.ncbi.nlm.nih.gov/24485662/)). This is the strongest in vivo evidence in the ZFX file, and it is unambiguously oncogene-direction: removing ZFX cures the leukaemia. No panel in this repository makes a haematological claim for ZFX, and none should be inferred from one mouse study, but any future call must be ONCO.

### Germline — a neurodevelopmental syndrome, with a tumour component

Eighteen individuals from 16 unrelated families carry germline ZFX variants: four missense in 11 subjects, seven truncating in the rest. The phenotype is developmental delay/intellectual disability, behavioural abnormalities, hypotonia, congenital anomalies and a recurrent facial gestalt. **Hyperparathyroidism was found in four families, all with missense variants**, and the authors report enrichment of different tumour types. DNA-binding-domain variants changed expression of a small set of target genes relative to wild type, consistent with either gain or loss of transcriptional activity ([PMID:38325380](https://pubmed.ncbi.nlm.nih.gov/38325380/)). ClinGen's Intellectual Disability and Autism GCEP rates ZFX – X-linked syndromic complex neurodevelopmental disorder as **Strong** (2024-11-20). Three further patients with primary hyperparathyroidism and germline ZFX missense or in-frame variants have since been reported, one pathogenic and two of uncertain significance ([PMID:40779536](https://pubmed.ncbi.nlm.nih.gov/40779536/)).

No panel sets a germline flag for ZFX. That is defensible for an adult solid tumour panel, but it means the genuine constitutional ZFX disease is invisible to all four.

### Haematological — not reviewed

No panel in this repository lists ZFX in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that ZFX has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists ZFX in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that ZFX has no paediatric role.

## Events

### hotspot — supporting, but in the wrong class (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- Recurrent somatic ZFX mutations in sporadic parathyroid adenomas, focused in every tumour on R786 or R787 in a C-terminal zinc finger, with no loss of heterozygosity and no such alleles among >4,000 ZFX alleles in dbSNP137; interpreted by the authors as a proto-oncogene — [PMID:25594030](https://pubmed.ncbi.nlm.nih.gov/25594030/)

**Refuting**

- none as to the existence of the hotspot.

This is the one flag on the ZFX row with real evidence behind it, and it is evidence of an **activating** hotspot in a gene the panels classify TSG. A hotspot flag under `likelihoodType=TSG` is the signature of a mode-of-action classifier reading a gain-of-function event through a loss-of-function lens. Note also the tumour type: sporadic parathyroid adenoma is a benign endocrine neoplasm, not a tumour type any of these panels is primarily aimed at, and this review found no replication of the R786/R787 hotspot in a second cohort.

### missense — mixed (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- The R786/R787 somatic missense changes in parathyroid adenomas, with the hallmarks of selection rather than drift — [PMID:25594030](https://pubmed.ncbi.nlm.nih.gov/25594030/)
- Germline missense ZFX variants, specifically, co-segregate with hyperparathyroidism in four families and alter target-gene expression in cultured cells — [PMID:38325380](https://pubmed.ncbi.nlm.nih.gov/38325380/)

**Refuting**

- Reporting ZFX missense under a TSG likelihood model misclassifies what the evidence shows. ZFX is not an EXITS gene: the systematic search for male-biased loss-of-function on the X across >4,100 cancers found six such genes and ZFX was not one — [PMID:27869828](https://pubmed.ncbi.nlm.nih.gov/27869828/)

`mixed` because the event is real and the class attached to it is not.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- none. No somatic truncating ZFX variant has been reported as a driver in any tumour.

**Refuting**

- Where germline ZFX truncating variants exist — seven of them across these families — the phenotype is a neurodevelopmental syndrome, and the hyperparathyroidism and tumour enrichment were reported in the **missense** families, not the truncating ones — [PMID:38325380](https://pubmed.ncbi.nlm.nih.gov/38325380/)
- The mechanism that would make ZFX truncation oncogenic in a female-protected X-linked gene was tested across >4,100 cancers; ZFX did not emerge — [PMID:27869828](https://pubmed.ncbi.nlm.nih.gov/27869828/)
- Every experimental manipulation of ZFX levels in tumour cells points the other way: loss of ZFX impairs proliferation and survival in vitro and in xenografts — [PMID:23322077](https://pubmed.ncbi.nlm.nih.gov/23322077/); loss of Zfx abolishes AML and T-ALL propagation in vivo — [PMID:24485662](https://pubmed.ncbi.nlm.nih.gov/24485662/)

This is the recurring trap in its cleanest form, though in the opposite orientation to the usual one. The usual case is a truncation that removes a negative regulatory element and reads as loss-of-function while being gain-of-function. Here the classifier has gone further: it has assigned a loss-of-function reporting rule to a gene for which no loss-of-function driver event has ever been described, and for which loss of function is what *stops* tumour growth.

### disruption — refuting (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting**

- none

**Refuting**

- Same argument as truncating: structural disruption of ZFX would remove ZFX activity, and removing ZFX activity suppresses tumour growth in every model tested — [PMID:24485662](https://pubmed.ncbi.nlm.nih.gov/24485662/)

No published structural-variant analysis implicates ZFX disruption as a driver; the refuting direction here is mechanistic, not cohort-based.

### deletion — refuting (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- none. No cohort reports recurrent homozygous deletion of ZFX.

**Refuting**

- Homozygous deletion of ZFX would remove a factor that tumours demonstrably need — [PMID:24485662](https://pubmed.ncbi.nlm.nih.gov/24485662/), [PMID:23322077](https://pubmed.ncbi.nlm.nih.gov/23322077/)
- The only cohorts in which ZFX reaches statistical significance at all are melanoma cohorts, all rejected as non-drivers by IntOGen's own filter, with inconsistent inferred mode of action — [IntOGen](https://www.intogen.org/search?gene=ZFX)
- Single-cohort recurrence in a hypermutated tumour type is the textbook false-positive setting — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

## Sources

Resolved through PubMed on 2026-12-04. Databases were read on the same date; their content can change under a stable URL. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Recurrent ZFX mutations in human sporadic parathyroid adenomas. *Oncoscience* | 2014 | [PMID:25594030](https://pubmed.ncbi.nlm.nih.gov/25594030/) · [doi](https://doi.org/10.18632/oncoscience.116) |
| 2 | ZFX controls propagation and prevents differentiation of acute T-lymphoblastic and myeloid leukemia. *Cell Rep* | 2014 | [PMID:24485662](https://pubmed.ncbi.nlm.nih.gov/24485662/) · [doi](https://doi.org/10.1016/j.celrep.2014.01.007) |
| 3 | ZFX regulates glioma cell proliferation and survival in vitro and in vivo. *J Neurooncol* | 2013 | [PMID:23322077](https://pubmed.ncbi.nlm.nih.gov/23322077/) · [doi](https://doi.org/10.1007/s11060-012-1032-z) |
| 4 | Tumor-suppressor genes that escape from X-inactivation contribute to cancer sex bias. *Nat Genet* | 2017 | [PMID:27869828](https://pubmed.ncbi.nlm.nih.gov/27869828/) · [doi](https://doi.org/10.1038/ng.3726) |
| 5 | Variants in ZFX are associated with an X-linked neurodevelopmental disorder with recurrent facial gestalt. *Am J Hum Genet* | 2024 | [PMID:38325380](https://pubmed.ncbi.nlm.nih.gov/38325380/) · [doi](https://doi.org/10.1016/j.ajhg.2024.01.007) |
| 6 | Association of germline variants in the ZFX gene with primary hyperparathyroidism. *PLoS One* | 2025 | [PMID:40779536](https://pubmed.ncbi.nlm.nih.gov/40779536/) · [doi](https://doi.org/10.1371/journal.pone.0329388) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 8 | LncRNA FTX Promotes Proliferation and Invasion of Gastric Cancer via miR-144/ZFX Axis [Retraction]. *Onco Targets Ther* | 2023 | [PMID:38047059](https://pubmed.ncbi.nlm.nih.gov/38047059/) · [doi](https://doi.org/10.2147/OTT.S451969) |
| 9 | Expression of Concern: shRNA-mediated silencing of ZFX attenuated the proliferation of breast cancer cells. *Cancer Chemother Pharmacol* | 2020 | [PMID:32277242](https://pubmed.ncbi.nlm.nih.gov/32277242/) · [doi](https://doi.org/10.1007/s00280-020-04044-w) |
| 10 | Erratum: Recurrent ZFX mutations in human sporadic parathyroid adenomas. *Oncoscience* | 2015 | [PMID:25821839](https://pubmed.ncbi.nlm.nih.gov/25821839/) |
| 11 | IntOGen cancer gene compendium (2024-06-18) — ZFX has no driver call; five unfiltered melanoma rows, all rejected | — | [intogen.org](https://www.intogen.org/search?gene=ZFX) |
| 12 | ClinGen gene–disease validity — ZFX, X-linked syndromic complex neurodevelopmental disorder, **Strong** | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity) |
| 13 | OncoKB — ZFX absent from the curated gene list | — | [oncokb.org](https://www.oncokb.org/gene/ZFX) |
| 14 | NCBI Gene GeneID:7543 — ZFX aliases and location | — | [ncbi.nlm.nih.gov](https://www.ncbi.nlm.nih.gov/gene/7543) |
| 15 | NCBI Gene GeneID:7544 — ZFY, the Y-linked paralogue, checked to keep the two apart | — | [ncbi.nlm.nih.gov](https://www.ncbi.nlm.nih.gov/gene/7544) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ZFX",
  "hgnc_id": "HGNC:12869",
  "aliases": [
    "MRXS37",
    "ZNF926"
  ],
  "aliases_source": "NCBI Gene GeneID:7543, read 2026-12-04; cross-checked against HGNC:12869 via rest.genenames.org the same date (alias symbol ZNF926). The Y-linked paralogue ZFY was looked up separately at NCBI Gene GeneID:7544 so its literature could be excluded.",
  "generated": "2026-12-04",
  "verdict": "contested",
  "summary": "Four Hartwig adult solid panels call ZFX a tumour suppressor, but every line of evidence points the other way: the only recurrent somatic ZFX mutation is an activating-pattern hotspot at R786/R787 with no loss of heterozygosity, loss of ZFX abolishes tumour growth in xenografts and in two in vivo leukaemia models, and the systematic search for escape-from-X-inactivation tumour suppressors across >4,100 cancers did not find ZFX. This is a wrong-sign call.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "parathyroid adenoma",
        "glioma"
      ],
      "note": "The recurrent hotspot has no LOH and was interpreted by its authors as proto-oncogenic, and every experimental manipulation shows tumour cells need ZFX rather than lose it; the panels' TSG call is the opposite sign."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists ZFX in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that ZFX has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists ZFX in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that ZFX has no paediatric role."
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
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:25594030"
      ],
      "refuting": [],
      "note": "A genuine recurrent somatic hotspot exists at R786/R787 in sporadic parathyroid adenomas, with no LOH and interpreted as proto-oncogenic - so the flag is right and the TSG likelihood model attached to it is wrong. Not replicated in a second cohort, and the tumour type is a benign endocrine neoplasm."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:25594030",
        "PMID:38325380"
      ],
      "refuting": [
        "PMID:27869828"
      ],
      "note": "Somatic and germline ZFX missense variants are both real and both behave as activating or altered-function rather than null; reporting them under a TSG likelihood model misclassifies them, and the escape-from-X-inactivation test that would have supported a TSG reading did not find ZFX."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:38325380",
        "PMID:27869828",
        "PMID:23322077",
        "PMID:24485662"
      ],
      "note": "No somatic truncating ZFX variant has been reported as a driver. Germline truncating ZFX variants give a neurodevelopmental syndrome without the hyperparathyroidism seen in the missense families, and removing ZFX activity suppresses rather than promotes tumour growth in every model tested."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:24485662"
      ],
      "note": "No cohort implicates ZFX disruption as a driver, and disrupting ZFX removes a factor that AML and T-ALL demonstrably require in vivo. Refuting on mechanism, not on a negative cohort result."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:24485662",
        "PMID:23322077",
        "PMID:23770567",
        "DB:intogen-ZFX"
      ],
      "note": "No recurrent homozygous ZFX deletion is reported anywhere; the only cohorts where ZFX reaches significance are melanoma cohorts that IntOGen's own filter rejects, which is the textbook mutational-heterogeneity false-positive setting."
    }
  ],
  "panel_claims": {
    "gene": "ZFX",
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
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:25594030",
      "type": "publication",
      "title": "Recurrent ZFX mutations in human sporadic parathyroid adenomas.",
      "journal": "Oncoscience",
      "year": 2014,
      "pmid": "25594030",
      "doi": "10.18632/oncoscience.116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25594030/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24485662",
      "type": "publication",
      "title": "ZFX controls propagation and prevents differentiation of acute T-lymphoblastic and myeloid leukemia.",
      "journal": "Cell reports",
      "year": 2014,
      "pmid": "24485662",
      "doi": "10.1016/j.celrep.2014.01.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24485662/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23322077",
      "type": "publication",
      "title": "ZFX regulates glioma cell proliferation and survival in vitro and in vivo.",
      "journal": "Journal of neuro-oncology",
      "year": 2013,
      "pmid": "23322077",
      "doi": "10.1007/s11060-012-1032-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23322077/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27869828",
      "type": "publication",
      "title": "Tumor-suppressor genes that escape from X-inactivation contribute to cancer sex bias.",
      "journal": "Nature genetics",
      "year": 2017,
      "pmid": "27869828",
      "doi": "10.1038/ng.3726",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27869828/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38325380",
      "type": "publication",
      "title": "Variants in ZFX are associated with an X-linked neurodevelopmental disorder with recurrent facial gestalt.",
      "journal": "American journal of human genetics",
      "year": 2024,
      "pmid": "38325380",
      "doi": "10.1016/j.ajhg.2024.01.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38325380/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:40779536",
      "type": "publication",
      "title": "Association of germline variants in the ZFX gene with primary hyperparathyroidism.",
      "journal": "PloS one",
      "year": 2025,
      "pmid": "40779536",
      "doi": "10.1371/journal.pone.0329388",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40779536/",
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
      "id": "PMID:38047059",
      "type": "publication",
      "title": "LncRNA FTX Promotes Proliferation and Invasion of Gastric Cancer via miR-144/ZFX Axis [Retraction].",
      "journal": "OncoTargets and therapy",
      "year": 2023,
      "pmid": "38047059",
      "doi": "10.2147/OTT.S451969",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38047059/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32277242",
      "type": "publication",
      "title": "Expression of Concern: shRNA-mediated silencing of ZFX attenuated the proliferation of breast cancer cells.",
      "journal": "Cancer chemotherapy and pharmacology",
      "year": 2020,
      "pmid": "32277242",
      "doi": "10.1007/s00280-020-04044-w",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32277242/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25821839",
      "type": "publication",
      "title": "Erratum: Recurrent ZFX mutations in human sporadic parathyroid adenomas.",
      "journal": "Oncoscience",
      "year": 2015,
      "pmid": "25821839",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25821839/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:intogen-ZFX",
      "type": "database",
      "title": "IntOGen cancer gene compendium, release 2024-06-18 (downloaded 2026-12-04): ZFX has zero rows in Compendium_Cancer_Genes.tsv (4,478 filtered gene-cohort driver calls over 633 genes). In Unfiltered_drivers.tsv it appears five times, all melanoma or cutaneous melanoma cohorts (ICGC_WGS_MEL_MELA_AU_2019, CBIOP_WXS_CM_VALLEN_2018, PCAWG_WGS_SKIN_MELANOMA, TCGA_WXS_MEL, HARTWIG_WGS_SKCM_2023), every one with FILTER = 'No driver' and with inconsistent inferred ROLE (LoF in three, Act in two).",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.intogen.org/search?gene=ZFX",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:clingen-ZFX",
      "type": "database",
      "title": "ClinGen gene-disease validity table (file created 2026-12-04): ZFX - X-linked syndromic complex neurodevelopmental disorder (XL) = \"Strong\" (Intellectual Disability and Autism GCEP, 2024-11-20). No ClinGen cancer gene-disease curation exists for ZFX.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/gene-validity",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:oncokb-ZFX",
      "type": "database",
      "title": "OncoKB - ZFX is absent from the curated gene list (1155 genes, read from the allCuratedGenes API on 2026-12-04). ZFY is likewise absent.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/ZFX",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:ncbi-gene-7543",
      "type": "database",
      "title": "NCBI Gene GeneID:7543 (ZFX, zinc finger protein X-linked, Xp22.11) - otheraliases: MRXS37, ZNF926.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/7543",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:ncbi-gene-7544",
      "type": "database",
      "title": "NCBI Gene GeneID:7544 (ZFY, zinc finger protein Y-linked, Yp11.2) - otheraliases: ZNF911. Looked up to keep the Y-linked paralogue's literature out of this review.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/7544",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
