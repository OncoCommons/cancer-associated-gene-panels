# GREM1 — evidence as a cancer driver

GREM1 (gremlin 1, 15q13.3) is a secreted BMP antagonist. It is a real cancer gene, and it is a cancer gene in a way that the driver-panel format is structurally bad at representing. Hereditary mixed polyposis syndrome is caused by a 40-kb duplication *upstream* of GREM1 — a regulatory event, not a coding one — which drives increased and ectopic GREM1 expression in colonic epithelium and raises colorectal cancer risk. Nothing in the coding sequence is altered. The three panels here between them flag hotspots, missense, truncating, disruption, amplification, deletion, high expression and germline SNVs; none of those is the lesion. Hartwig_AS 3.0.0 sets `reportGermlineVariant=VARIANT_NOT_LOST` and `reportGermlineHotspot=VARIANT_NOT_LOST`, which is a point-variant filter and will not see a 40-kb upstream duplication. TSO500_AS goes further in the wrong direction and classifies GREM1 as a tumour suppressor asking for deletions, when the published mechanism is *gain* of expression. The germline claim is right; the way it is encoded means the actual pathogenic variant class would be missed.

**Verdict:** `likely` · **Reviewed:** 2026-12-02 · **Panels listing it:** 3

## Panel claims

`gene_context.py` reports a class disagreement, and the disagreement is about direction of effect.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 3.0.0 | ONCO + germline | hotspot, missense, truncating, amplification, germline, expression |
| `adult_solid` | TSO500_AS 2.3.0 | **TSG** | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO + germline | germline |

GREM1 appears only in Hartwig_AS **3.0.0** among the five Hartwig releases — it is a recent addition, arriving with the widened column layout that also introduced `reportHighExpression`. The ITCC paediatric panel flags germline only, with `ANY` across all four germline columns, which is the broadest setting of the three.

## Gene class by cancer type

### Adult solid tumours — germline predisposition, moderate confidence

The mechanism is unusual and worth stating precisely, because every downstream judgement depends on it. Genetic mapping, copy-number analysis, sequencing that *excluded* coding mutations, expression analysis and functional assays showed that HMPS is caused by a duplication spanning the 3' end of SCG5 and a region upstream of GREM1. The duplication contains predicted enhancer elements that interact with the GREM1 promoter and drive expression in vitro. In controls GREM1 is expressed in intestinal subepithelial myofibroblasts; in HMPS patients it is predominantly expressed in the epithelium of the large bowel. Increased GREM1 reduces BMP pathway activity — the same mechanism that underlies juvenile polyposis [PMID:22561515](https://pubmed.ncbi.nlm.nih.gov/22561515/).

That finding has replicated across independent families: the same 40-kb duplication segregating with polyposis and colon cancer in a large Ashkenazi Jewish kindred [PMID:26947005](https://pubmed.ncbi.nlm.nih.gov/26947005/); four extended families in Israel with extracolonic tumours, polyp onset in adolescence and rapid progression of some polyps to advanced adenomas, one of which met diagnostic criteria for Lynch syndrome [PMID:28242209](https://pubmed.ncbi.nlm.nih.gov/28242209/); and a novel 24-kb tandem duplication of the same 5' regulatory region in a non-Ashkenazi patient, the only one reported to selectively involve exon 1 [PMID:29804199](https://pubmed.ncbi.nlm.nih.gov/29804199/). Common-variant genetics points at the same regulatory region from the other direction: the 15q13.3 colorectal cancer GWAS signal maps to at least two functional variants in distinct enhancers, and CRISPR deletion of either enhancer reduced GREM1 expression [PMID:33476087](https://pubmed.ncbi.nlm.nih.gov/33476087/).

Somatically, the picture is different and much weaker. GREM1 is expressed by cancer-associated stromal cells across many carcinomas but not in the matched normal tissues, and Gremlin 1 promotes proliferation of cultured basal cell carcinoma cells while BMP inhibits it [PMID:17003113](https://pubmed.ncbi.nlm.nih.gov/17003113/) — paracrine stromal biology rather than a tumour-cell lesion. The largest clinical series complicates it further: across 670 colorectal cancers assessed by RNA in situ hybridisation, overall GREM1 expression was *lower* than in matched normal mucosa, 44% were positive for stromal GREM1, and stromal GREM1 was significantly associated with *improved* recurrence-free and overall survival [PMID:28041973](https://pubmed.ncbi.nlm.nih.gov/28041973/). Epithelial GREM1 expression — the HMPS-like pattern — was seen exclusively in traditional serrated adenomas.

The class the evidence supports is therefore `germline`, and neither somatic class is supported. For what it is worth about direction: the pathogenic change is increased expression, so Hartwig's ONCO call points the right way and TSO500's TSG call points the wrong way.

### Haematological — not reviewed

No panel in this repository lists GREM1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that GREM1 has no haematological role.

### Paediatric — germline predisposition, low confidence

No publication on GREM1 in paediatric cancer was found. There is an indirect argument for the flag: in the Israeli HMPS families, polyps began in adolescence [PMID:28242209](https://pubmed.ncbi.nlm.nih.gov/28242209/), so a paediatric germline panel has a reason to carry the gene. The detection problem is identical, and ITCC's `ANY` germline setting does not change it — a point-variant pipeline will not call a 40-kb upstream duplication.

## Events

### germline — supporting (moderate)

Flags: `reportGermlineVariant`, `reportGermlineHotspot` (Hartwig, `VARIANT_NOT_LOST`); `reportGermlineVariant`, `reportGermlineHotspot`, `reportGermlineDisruption`, `reportGermlineDeletion` (ITCC, `ANY`) · Groups: adult_solid, paediatric

**Supporting**

- HMPS is caused by a 40-kb duplication upstream of GREM1 causing increased and ectopic epithelial expression; coding mutations were explicitly excluded. *Nat Genet* 2012 — [PMID:22561515](https://pubmed.ncbi.nlm.nih.gov/22561515/)
- The same duplication segregates with polyposis and colon cancer in an independent Ashkenazi kindred. *Genet Res* 2016 — [PMID:26947005](https://pubmed.ncbi.nlm.nih.gov/26947005/)
- Four extended families; extracolonic tumours, polyps from adolescence, one family meeting Lynch criteria. *Gastroenterology* 2017 — [PMID:28242209](https://pubmed.ncbi.nlm.nih.gov/28242209/)
- A distinct 24-kb duplication of the same regulatory region in a non-Ashkenazi patient. *Fam Cancer* 2019 — [PMID:29804199](https://pubmed.ncbi.nlm.nih.gov/29804199/)
- The 15q13.3 common CRC risk signal acts through enhancers that modulate GREM1 expression. *Hum Mutat* 2021 — [PMID:33476087](https://pubmed.ncbi.nlm.nih.gov/33476087/)
- Population screening confirms the allele but shows how rare it is: one carrier among 472 Ashkenazi individuals, 0.7% prevalence among Ashkenazi Lynch-criteria families. *Genet Res* 2015 — [PMID:25992589](https://pubmed.ncbi.nlm.nih.gov/25992589/)

**Refuting (scope, not existence)**

- No individual among 65 patients meeting WHO criteria for serrated polyposis syndrome carried the GREM1 duplication. *PLoS One* 2013 — [PMID:23805267](https://pubmed.ncbi.nlm.nih.gov/23805267/)

This is the one claim on GREM1 that the literature supports, and the support is good — four independent reports of the duplication plus a converging common-variant signal. The problem is not whether to report germline GREM1; it is *what* to report. Every supporting paper describes a structural duplication of non-coding sequence 5' of the gene. `reportGermlineHotspot=VARIANT_NOT_LOST` describes a point variant at a recurrent position that is retained in the tumour. These do not intersect. A pipeline implementing the flag as written will report nothing in a true HMPS carrier and will report only incidental GREM1 coding variants of unknown significance in everyone else.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Increased and ectopic epithelial GREM1 expression is the proximate cause of HMPS tumorigenesis. *Nat Genet* 2012 — [PMID:22561515](https://pubmed.ncbi.nlm.nih.gov/22561515/)
- GREM1 is expressed by cancer-associated stromal cells in many carcinomas but not matched normal tissue, and promotes BCC cell proliferation ex vivo. *PNAS* 2006 — [PMID:17003113](https://pubmed.ncbi.nlm.nih.gov/17003113/)
- Epithelial GREM1 expression occurs in traditional serrated adenomas, the sporadic lesion that resembles the HMPS mechanism. *Hum Pathol* 2017 — [PMID:28041973](https://pubmed.ncbi.nlm.nih.gov/28041973/)

**Refuting**

- In 670 colorectal cancers, overall GREM1 expression was lower than in matched normal mucosa, and stromal GREM1 positivity was associated with *improved* recurrence-free and overall survival, lower stage and less lymphovascular invasion. *Hum Pathol* 2017 — [PMID:28041973](https://pubmed.ncbi.nlm.nih.gov/28041973/)

The same series is cited on both sides deliberately. It is the best evidence that GREM1 expression matters and the best evidence that a naive high-expression call would point the wrong way: in sporadic colorectal cancer, more stromal GREM1 went with better outcomes, and bulk tumour GREM1 was below normal mucosa. What matters is *which compartment* expresses it — epithelial GREM1 is the oncogenic pattern, stromal GREM1 is the normal one — and a bulk expression flag cannot distinguish them.

### amplification — untested (low)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting / Refuting**

- Neither. No study of somatic GREM1 gene amplification in human tumours was found; `GREM1[Title] AND (mutation OR mutations OR amplification)[Title]` returns two papers, both about the germline regulatory duplication.

Worth separating two things that a panel column conflates. The copy-number change that matters for GREM1 is a 40-kb duplication of *upstream regulatory sequence*, inherited, not an amplification of the gene body. A `reportAmplification` flag on the gene is neither that event nor a documented one.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting / Refuting**

- Neither. No recurrent somatic GREM1 codon has been described. The HMPS mapping study explicitly excluded coding mutations by high-throughput sequencing [PMID:22561515](https://pubmed.ncbi.nlm.nih.gov/22561515/).

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting / Refuting**

- Neither. No somatic missense analysis of GREM1 in tumours was found, and no activating GREM1 missense variant has been reported.

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting / Refuting**

- Neither. No truncating GREM1 variant has been linked to cancer in any setting.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting / Refuting**

- Neither. Structural variation *upstream* of GREM1 is the disease mechanism; disruption of the gene body has not been reported as a cancer event.

### deletion — refuting (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- The tumorigenic direction is increased GREM1 expression reducing BMP signalling; losing GREM1 moves BMP activity the other way. *Nat Genet* 2012 — [PMID:22561515](https://pubmed.ncbi.nlm.nih.gov/22561515/)
- Gremlin 1 promotes proliferation of carcinoma cells while BMP inhibits it, so loss of the antagonist is the non-oncogenic direction. *PNAS* 2006 — [PMID:17003113](https://pubmed.ncbi.nlm.nih.gov/17003113/)

TSO500_AS sets this flag as part of a TSG classification. Both follow from reading GREM1 as a tumour suppressor, and the published mechanism is the opposite.

## Evidence against

Searched deliberately. `GREM1[Title] AND (mutation[Title] OR mutations[Title] OR amplification[Title])` returned exactly two papers, both about the germline duplication rather than somatic events — which is the refuting result for five of the eight flags on this gene. A direct negative screening study was found and is cited: no GREM1 duplication among 65 serrated polyposis patients [PMID:23805267](https://pubmed.ncbi.nlm.nih.gov/23805267/). Searching the somatic literature by expression rather than by mutation produced the strongest counter-datum, the 670-case colorectal series in which stromal GREM1 tracked with *better* survival [PMID:28041973](https://pubmed.ncbi.nlm.nih.gov/28041973/).

The single-cohort significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) does not apply to the germline claim, which rests on family segregation and functional enhancer assays rather than a recurrence p-value. It cannot be applied to the somatic claims either, because no somatic recurrence statistic for GREM1 was found to test. No publication arguing that GREM1 is not a cancer predisposition gene was found.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Bone morphogenetic protein antagonist gremlin 1 is widely expressed by cancer-associated stromal cells and can promote tumor cell proliferation *PNAS* | 2006 | [PMID:17003113](https://pubmed.ncbi.nlm.nih.gov/17003113/) · [doi](https://doi.org/10.1073/pnas.0606857103) |
| 2 | Hereditary mixed polyposis syndrome is caused by a 40-kb upstream duplication that leads to increased and ectopic expression of the BMP antagonist GREM1 *Nat Genet* | 2012 | [PMID:22561515](https://pubmed.ncbi.nlm.nih.gov/22561515/) · [doi](https://doi.org/10.1038/ng.2263) |
| 3 | Germline Mutations in the Polyposis-Associated Genes BMPR1A, SMAD4, PTEN, MUTYH and GREM1 Are Not Common in Individuals with Serrated Polyposis Syndrome *PLoS One* | 2013 | [PMID:23805267](https://pubmed.ncbi.nlm.nih.gov/23805267/) · [doi](https://doi.org/10.1371/journal.pone.0066705) |
| 4 | GREM1 germline mutation screening in Ashkenazi Jewish patients with familial colorectal cancer *Genet Res* | 2015 | [PMID:25992589](https://pubmed.ncbi.nlm.nih.gov/25992589/) · [doi](https://doi.org/10.1017/S0016672315000105) |
| 5 | Defining the polyposis/colorectal cancer phenotype associated with the Ashkenazi GREM1 duplication: counselling and management recommendations *Genet Res* | 2016 | [PMID:26947005](https://pubmed.ncbi.nlm.nih.gov/26947005/) · [doi](https://doi.org/10.1017/S0016672316000021) |
| 6 | Prognostic significance of stromal GREM1 expression in colorectal cancer *Hum Pathol* | 2017 | [PMID:28041973](https://pubmed.ncbi.nlm.nih.gov/28041973/) · [doi](https://doi.org/10.1016/j.humpath.2016.12.018) |
| 7 | Features of Patients With Hereditary Mixed Polyposis Syndrome Caused by Duplication of GREM1 and Implications for Screening and Surveillance *Gastroenterology* | 2017 | [PMID:28242209](https://pubmed.ncbi.nlm.nih.gov/28242209/) · [doi](https://doi.org/10.1053/j.gastro.2017.02.014) |
| 8 | Identification of a novel GREM1 duplication in a patient with multiple colon polyps *Fam Cancer* | 2019 | [PMID:29804199](https://pubmed.ncbi.nlm.nih.gov/29804199/) · [doi](https://doi.org/10.1007/s10689-018-0090-6) |
| 9 | SNPs associated with colorectal cancer at 15q13.3 affect risk enhancers that modulate GREM1 gene expression *Hum Mutat* | 2021 | [PMID:33476087](https://pubmed.ncbi.nlm.nih.gov/33476087/) · [doi](https://doi.org/10.1002/humu.24166) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "GREM1",
  "hgnc_id": "HGNC:2001",
  "aliases": [
    "DRM",
    "CKTSF1B1",
    "GREMLIN",
    "HMPS",
    "IHG-2",
    "PIG2"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "likely",
  "summary": "GREM1 is a genuine colorectal cancer predisposition gene, but the lesion is a 40-kb duplication of non-coding sequence upstream of the gene that raises and misplaces GREM1 expression — coding mutations were explicitly excluded. The panels' germline flags are point-variant filters that cannot detect it, and every somatic flag (hotspot, missense, truncating, disruption, amplification, deletion) is untested or points the wrong way.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "colorectal",
        "hereditary mixed polyposis syndrome"
      ],
      "note": "The supported class is germline predisposition through a 5' regulatory duplication, replicated in four independent reports and converging with the 15q13.3 common-variant signal. Neither somatic class is supported; for direction of effect the mechanism is gain of expression, so TSO500_AS's TSG call is the wrong way round."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists GREM1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that GREM1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric study of GREM1 was found. Carrying the gene on a paediatric germline panel is defensible because HMPS polyps begin in adolescence, but the ANY germline setting still cannot detect an upstream duplication."
    }
  ],
  "events": [
    {
      "event": "germline",
      "panel_columns": [
        "reportGermlineVariant",
        "reportGermlineHotspot",
        "reportGermlineDisruption",
        "reportGermlineDeletion"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:22561515",
        "PMID:26947005",
        "PMID:28242209",
        "PMID:29804199",
        "PMID:33476087",
        "PMID:25992589"
      ],
      "refuting": [
        "PMID:23805267"
      ],
      "note": "Reporting germline GREM1 is right; the encoding is not. Every supporting study describes a structural duplication of non-coding sequence 5' of the gene, while the flags as set (VARIANT_NOT_LOST hotspot and variant filters, or ANY on SNV-shaped columns) describe point variants, so detecting carriers needs a copy-number or structural call over the GREM1 5' region. The allele is also rare: one carrier in 472 Ashkenazi individuals, none in 65 serrated polyposis patients."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22561515",
        "PMID:17003113",
        "PMID:28041973"
      ],
      "refuting": [
        "PMID:28041973"
      ],
      "note": "Ectopic epithelial GREM1 is the oncogenic pattern and it is seen sporadically in traditional serrated adenomas, but in 670 colorectal cancers bulk GREM1 was lower than matched normal mucosa and stromal GREM1 positivity went with better survival. The compartment matters and a bulk expression call cannot resolve it."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study of somatic GREM1 gene amplification in human tumours was found. The copy-number event that matters for GREM1 is an inherited duplication of upstream regulatory sequence, which is a different thing from gene-body amplification."
    },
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
      "refuting": [],
      "note": "No recurrent somatic GREM1 codon has been described; the HMPS mapping study excluded coding mutations by high-throughput sequencing."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No activating GREM1 missense variant has been reported in cancer."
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
      "refuting": [],
      "note": "No truncating GREM1 variant has been linked to cancer in any setting."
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
      "refuting": [],
      "note": "Structural variation upstream of GREM1 is the disease mechanism; disruption of the gene body has not been reported as a cancer event."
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
        "PMID:22561515",
        "PMID:17003113"
      ],
      "note": "The tumorigenic direction is increased GREM1 suppressing BMP signalling, so homozygous deletion inverts the mechanism. The flag follows from TSO500_AS's TSG classification, which the literature does not support."
    }
  ],
  "panel_claims": {
    "gene": "GREM1",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-3.0.0",
        "name": "Hartwig_AS",
        "version": "3.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-3.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "germline",
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
            }
          },
          {
            "event": "germline",
            "label": "Germline predisposition variant",
            "columns": {
              "reportGermlineVariant": "VARIANT_NOT_LOST",
              "reportGermlineHotspot": "VARIANT_NOT_LOST"
            }
          },
          {
            "event": "expression",
            "label": "Expression outlier",
            "columns": {
              "reportHighExpression": "TRUE"
            }
          }
        ]
      },
      {
        "panel": "tso500-2.3.0",
        "name": "TSO500_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "illumina",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/illumina/tso500-2.3.0.DriverGenePanel.tsv",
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
        "likelihoodType": "ONCO",
        "classes": [
          "germline",
          "onco"
        ],
        "events": [
          {
            "event": "germline",
            "label": "Germline predisposition variant",
            "columns": {
              "reportGermlineVariant": "ANY",
              "reportGermlineHotspot": "ANY",
              "reportGermlineDisruption": "ANY",
              "reportGermlineDeletion": "ANY"
            }
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
        ],
        "classes": [
          "germline",
          "onco",
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "amplification",
          "germline",
          "expression",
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
          "germline",
          "onco"
        ],
        "events": [
          "germline"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:17003113",
      "type": "publication",
      "title": "Bone morphogenetic protein antagonist gremlin 1 is widely expressed by cancer-associated stromal cells and can promote tumor cell proliferation.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2006,
      "pmid": "17003113",
      "doi": "10.1073/pnas.0606857103",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17003113/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:22561515",
      "type": "publication",
      "title": "Hereditary mixed polyposis syndrome is caused by a 40-kb upstream duplication that leads to increased and ectopic expression of the BMP antagonist GREM1.",
      "journal": "Nature genetics",
      "year": 2012,
      "pmid": "22561515",
      "doi": "10.1038/ng.2263",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22561515/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23805267",
      "type": "publication",
      "title": "Germline Mutations in the Polyposis-Associated Genes BMPR1A, SMAD4, PTEN, MUTYH and GREM1 Are Not Common in Individuals with Serrated Polyposis Syndrome.",
      "journal": "PloS one",
      "year": 2013,
      "pmid": "23805267",
      "doi": "10.1371/journal.pone.0066705",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23805267/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25992589",
      "type": "publication",
      "title": "GREM1 germline mutation screening in Ashkenazi Jewish patients with familial colorectal cancer.",
      "journal": "Genetics research",
      "year": 2015,
      "pmid": "25992589",
      "doi": "10.1017/S0016672315000105",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25992589/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26947005",
      "type": "publication",
      "title": "Defining the polyposis/colorectal cancer phenotype associated with the Ashkenazi GREM1 duplication: counselling and management recommendations.",
      "journal": "Genetics research",
      "year": 2016,
      "pmid": "26947005",
      "doi": "10.1017/S0016672316000021",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26947005/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28041973",
      "type": "publication",
      "title": "Prognostic significance of stromal GREM1 expression in colorectal cancer.",
      "journal": "Human pathology",
      "year": 2017,
      "pmid": "28041973",
      "doi": "10.1016/j.humpath.2016.12.018",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28041973/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28242209",
      "type": "publication",
      "title": "Features of Patients With Hereditary Mixed Polyposis Syndrome Caused by Duplication of GREM1 and Implications for Screening and Surveillance.",
      "journal": "Gastroenterology",
      "year": 2017,
      "pmid": "28242209",
      "doi": "10.1053/j.gastro.2017.02.014",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28242209/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:29804199",
      "type": "publication",
      "title": "Identification of a novel GREM1 duplication in a patient with multiple colon polyps.",
      "journal": "Familial cancer",
      "year": 2019,
      "pmid": "29804199",
      "doi": "10.1007/s10689-018-0090-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29804199/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33476087",
      "type": "publication",
      "title": "SNPs associated with colorectal cancer at 15q13.3 affect risk enhancers that modulate GREM1 gene expression.",
      "journal": "Human mutation",
      "year": 2021,
      "pmid": "33476087",
      "doi": "10.1002/humu.24166",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33476087/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
    }
  ]
}
```
