# FGF3 — evidence as a cancer driver

FGF3 is the human homologue of mouse *int-2*, the gene that made its name as a common integration site for mouse mammary tumour virus. It sits at 11q13.3 between CCND1 and FGF4/FGF19, inside the amplicon that CCND1 drives. That history is the problem: FGF3's reputation as an oncogene rests on insertional mutagenesis in mice and on human studies that measured *amplification* in breast and squamous tumours without being able to separate FGF3 from its neighbours. When later work mapped the amplicon at higher resolution and measured expression gene by gene, FGF3 came out badly — the minimal amplified core sits around CCND1, and in oral squamous cell carcinoma every gene in the amplicon was overexpressed in amplified tumours *except* FGF3, FGF4 and FGF19. Hartwig appears to have reached the same conclusion: FGF3 is on Hartwig_AS 5.34 and was dropped from 2.0.0 onwards, with FGF19 taking its place. The remaining problem is ITCC_PEAD, which asks for FGF3 hotspots, missense and truncating variants to be reported as oncogenic — while the only characterised FGF3 coding variants in humans are recessive loss-of-function alleles causing congenital deafness.

**Verdict:** `contested` · **Reviewed:** 2026-12-02 · **Panels listing it:** 3

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 5.34, TSO500_AS 2.3.0 | ONCO | amplification |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification |

The version history is the first finding. FGF3 is present in **Hartwig_AS 5.34 only** and absent from 2.0.0, 2.2.0, 2.3.0 and 3.0.0; FGF19 shows the mirror-image pattern, absent from 5.34 and present from 2.0.0. CCND1 is on all five. Hartwig swapped one 11q13 FGF ligand for the other, and the evidence below says that was the right direction of travel. TSO500_AS and ITCC_PEAD carry CCND1, FGF3, FGF4 and FGF19 together, so one amplicon raises four calls.

## Gene class by cancer type

### Adult solid tumours — ONCO claimed, low confidence

FGF3 is unambiguously *capable* of acting as an oncogene. MMTV proviruses integrated into a common chromosomal domain in at least 17 of 40 mammary tumours in the BR6 mouse strain, consistent with insertional activation of a neighbouring oncogene — the observation that defined int-2 [PMID:6305506](https://pubmed.ncbi.nlm.nih.gov/6305506/). Transgenic mice carrying an MMTV-LTR-driven int-2/Fgf-3 allele develop pregnancy-responsive mammary epithelial proliferations resembling early BR6 tumorigenesis, some locally invasive [PMID:1335281](https://pubmed.ncbi.nlm.nih.gov/1335281/).

What is weaker is the step from that to "FGF3 is a driver in human tumours". The human evidence is amplification-based and cannot separate FGF3 from CCND1. The locus was amplified 2- to 15-fold in 18 of 110 primary breast cancers with a highly significant association with later local recurrence or distant metastasis [PMID:2835739](https://pubmed.ncbi.nlm.nih.gov/2835739/), and int-2 amplification in 18% of 128 node-negative breast cancers was an independent prognostic discriminant [PMID:9421359](https://pubmed.ncbi.nlm.nih.gov/9421359/). Both studies measured DNA copy number at a locus that is co-amplified with CCND1 in essentially every case.

The one study that went looking for int-2 transcript found it: RNA in situ hybridisation and Northern blot showed int-2 expression in a number of human carcinomas amplified at the locus [PMID:2677918](https://pubmed.ncbi.nlm.nih.gov/2677918/). Its own framing is the honest one — "this will prove to be true only if int-2 is expressed in human tumors". That paper is why the verdict here is `contested` rather than `refuted`.

### Haematological — not reviewed

No panel in this repository lists FGF3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that FGF3 has no haematological role.

### Paediatric — ONCO claimed, low confidence (no evidence)

No publication on FGF3 in paediatric cancer was found: `FGF3[Title]` combined with `pediatric`, `paediatric`, `childhood` or `sarcoma` returns nothing. The ITCC panel additionally flags coding events, which is discussed under the event sections and is the most concerning item in this file.

## Events

### amplification — mixed (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- The int-2/FGF3 locus amplified 2–15 fold in 18/110 primary breast cancers, strongly associated with recurrence and metastasis. *Oncogene Res* 1988 — [PMID:2835739](https://pubmed.ncbi.nlm.nih.gov/2835739/)
- int-2 amplification in 18% of node-negative breast cancers, an independent prognostic discriminant. *Int J Cancer* 1997 — [PMID:9421359](https://pubmed.ncbi.nlm.nih.gov/9421359/)
- int-2 mRNA is detectable in human carcinomas amplified at the locus. *Oncogene* 1989 — [PMID:2677918](https://pubmed.ncbi.nlm.nih.gov/2677918/)

**Refuting**

- In oral squamous cell carcinoma, every gene in the 11q13 amplicon was overexpressed in amplified tumours **with the exception of FGF3, FGF4, FGF19 and MRGF**. *Genes Chromosomes Cancer* 2006 — [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/)
- The smallest overlapping region of 11q13 amplification in HNSCC (~1.61 Mb) contains CCND1, CTTN, SHANK2 and ORAOV1; the FGF ligand cluster is outside it. *Cytogenet Genome Res* 2006 — [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/)
- Physical mapping from the laboratory that discovered int-2 concluded that the best candidates for the key gene on the 11q13 amplicon are EMS1 (CTTN) and CCND1, which lie ≥800 kb apart and flank FGF3. *Genes Chromosomes Cancer* 1993 — [PMID:7685625](https://pubmed.ncbi.nlm.nih.gov/7685625/)
- The 11q13-q14 amplicon has multiple cores and several competing candidate drivers; co-amplification does not identify the driver. *Genes Chromosomes Cancer* 2013 — [PMID:23225572](https://pubmed.ncbi.nlm.nih.gov/23225572/)

The asymmetry matters more than the count. The supporting studies are copy-number association studies from 1988–1997 that could not resolve individual genes; the refuting studies are gene-by-gene expression and fine-mapping analyses that could, and they place the driver elsewhere. The contrast with FGF19 in the same amplicon is instructive: for FGF19 somebody ran the knockdown experiment and it changed the answer in hepatocellular carcinoma [PMID:21397858](https://pubmed.ncbi.nlm.nih.gov/21397858/). Nobody has run the equivalent experiment for FGF3.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting / Refuting**

- Neither. No recurrent somatic FGF3 codon has been described in any cancer. All 11 title-level hits for FGF3 and mutation are germline deafness genetics.

### missense — refuting (low)

Flags: `reportMissense` · Groups: paediatric

**Supporting**

- None found.

**Refuting**

- The characterised FGF3 missense variants are recessive loss-of-function alleles: p.Leu6Pro falls in the signal peptide and is predicted to impair secretion, and homozygotes have LAMM syndrome (labyrinthine aplasia, microtia, microdontia), not cancer. *Clin Genet* 2008 — [PMID:18435799](https://pubmed.ncbi.nlm.nih.gov/18435799/)
- p.R95W behaves as a hypomorph with variable inner-ear phenotype; structural modelling supports a less drastic loss of FGF3 function. Heterozygotes show no LAMM features. *BMC Med Genet* 2011 — [PMID:21306635](https://pubmed.ncbi.nlm.nih.gov/21306635/)

A missense variant flag on an ONCO-classified gene asserts that missense changes activate it. Every FGF3 missense variant that has been functionally characterised does the opposite.

### truncating — refuting (low)

Flags: `reportNonsense`, `reportSplice` · Groups: paediatric

**Supporting**

- None found.

**Refuting**

- p.Ile85MetfsX15 truncates FGF3 and segregates with recessive congenital deafness; heterozygous carriers have no phenotype. *Clin Genet* 2008 — [PMID:18435799](https://pubmed.ncbi.nlm.nih.gov/18435799/)
- p.R104X and p.R132GfsX26 likewise cause fully penetrant LAMM syndrome in homozygotes. *BMC Med Genet* 2011 — [PMID:21306635](https://pubmed.ncbi.nlm.nih.gov/21306635/)

Truncating FGF3 variants are known human alleles with a known phenotype, and it is congenital deafness, not cancer. Reporting one as an oncogenic driver event in a child would be wrong twice over: wrong direction of effect for an ONCO gene, and liable to be read as a somatic finding when it is a recessive germline variant the assay happened to see.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: paediatric

**Supporting / Refuting**

- Neither. No study of structural disruption of the FGF3 gene body in tumours was found.

## Evidence against

Searched deliberately and productively. `11q13[Title] AND amplicon[Title]` returned the fine-mapping and expression analyses that are the core of the refuting case [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/), [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/), [PMID:7685625](https://pubmed.ncbi.nlm.nih.gov/7685625/). `FGF3[Title] AND mutation[Title]` returned eleven papers, none of them about cancer, which is the refuting case for the paediatric coding flags.

The single-cohort significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) is not the right test here, because FGF3's support was never a mutation-recurrence p-value — it is co-amplification, and the relevant failure mode is the neighbouring-gene one rather than the background-mutation-rate one. The honest summary is that FGF3 has not been shown to be a passenger everywhere, but it has been shown not to be expressed where it is amplified in the one tumour type where somebody checked.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Three of the older papers predate DOI assignment and are linked by PMID only.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Tumorigenesis by mouse mammary tumor virus: evidence for a common region for provirus integration in mammary tumors *Cell* | 1983 | [PMID:6305506](https://pubmed.ncbi.nlm.nih.gov/6305506/) · [doi](https://doi.org/10.1016/0092-8674%2883%2990418-x) |
| 2 | Amplification of the int-2 gene in primary human breast tumors *Oncogene Res* | 1988 | [PMID:2835739](https://pubmed.ncbi.nlm.nih.gov/2835739/) |
| 3 | Expression of int-2 mRNA in human tumors amplified at the int-2 locus *Oncogene* | 1989 | [PMID:2677918](https://pubmed.ncbi.nlm.nih.gov/2677918/) |
| 4 | Nonuniform expression of a mouse mammary tumor virus-driven int-2/Fgf-3 transgene in pregnancy-responsive breast tumors *Cell Growth Differ* | 1992 | [PMID:1335281](https://pubmed.ncbi.nlm.nih.gov/1335281/) |
| 5 | Amplified region of chromosome band 11q13 in breast and squamous cell carcinomas encompasses three CpG islands telomeric of FGF3, including the expressed gene EMS1 *Genes Chromosomes Cancer* | 1993 | [PMID:7685625](https://pubmed.ncbi.nlm.nih.gov/7685625/) · [doi](https://doi.org/10.1002/gcc.2870060406) |
| 6 | int-2 oncogene amplification and prognosis in node-negative breast carcinoma *Int J Cancer* | 1997 | [PMID:9421359](https://pubmed.ncbi.nlm.nih.gov/9421359/) |
| 7 | Molecular cytogenetic characterization of the 11q13 amplicon in head and neck squamous cell carcinoma *Cytogenet Genome Res* | 2006 | [PMID:17065789](https://pubmed.ncbi.nlm.nih.gov/17065789/) · [doi](https://doi.org/10.1159/000095228) |
| 8 | Comprehensive genome and transcriptome analysis of the 11q13 amplicon in human oral cancer and synteny to the 7F5 amplicon in murine oral carcinoma *Genes Chromosomes Cancer* | 2006 | [PMID:16906560](https://pubmed.ncbi.nlm.nih.gov/16906560/) · [doi](https://doi.org/10.1002/gcc.20371) |
| 9 | Homozygous FGF3 mutations result in congenital deafness with inner ear agenesis, microtia, and microdontia *Clin Genet* | 2008 | [PMID:18435799](https://pubmed.ncbi.nlm.nih.gov/18435799/) · [doi](https://doi.org/10.1111/j.1399-0004.2008.01004.x) |
| 10 | Variable expressivity of FGF3 mutations associated with deafness and LAMM syndrome *BMC Med Genet* | 2011 | [PMID:21306635](https://pubmed.ncbi.nlm.nih.gov/21306635/) · [doi](https://doi.org/10.1186/1471-2350-12-21) |
| 11 | Identification of a therapeutic strategy targeting amplified FGF19 in liver cancer by Oncogenomic screening *Cancer Cell* | 2011 | [PMID:21397858](https://pubmed.ncbi.nlm.nih.gov/21397858/) · [doi](https://doi.org/10.1016/j.ccr.2011.01.040) |
| 12 | The 11q13-q14 amplicon: clinicopathological correlations and potential drivers *Genes Chromosomes Cancer* | 2013 | [PMID:23225572](https://pubmed.ncbi.nlm.nih.gov/23225572/) · [doi](https://doi.org/10.1002/gcc.22037) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "FGF3",
  "hgnc_id": "HGNC:3681",
  "aliases": [
    "INT2",
    "INT-2",
    "HBGF-3",
    "LAMM"
  ],
  "generated": "2026-12-02",
  "verdict": "contested",
  "summary": "FGF3 is a proven oncogene in mouse mammary tumour virus insertional mutagenesis, but its human support is co-amplification at 11q13 that cannot be separated from CCND1 — and where expression was measured gene by gene, amplified FGF3 was not overexpressed. Hartwig dropping it after 5.34 in favour of FGF19 matches the evidence; the ITCC paediatric coding flags do not, since every characterised FGF3 coding variant is a recessive loss-of-function deafness allele.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "breast",
        "head and neck squamous",
        "oral squamous"
      ],
      "note": "Oncogenic capability is established in mouse (MMTV insertional activation, MMTV-LTR transgenics), but the human evidence is copy-number association at a locus co-amplified with CCND1, and higher-resolution work places the amplicon core and the expressed genes elsewhere."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists FGF3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that FGF3 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No publication on FGF3 in paediatric cancer was found. The ONCO call and all five event flags are carried over from the adult panels, and the coding flags conflict with the only characterised FGF3 coding variants, which are recessive loss-of-function."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:2835739",
        "PMID:9421359",
        "PMID:2677918"
      ],
      "refuting": [
        "PMID:16906560",
        "PMID:17065789",
        "PMID:7685625",
        "PMID:23225572"
      ],
      "note": "The supporting studies are 1988-1997 copy-number associations that could not resolve individual genes in the amplicon; the refuting studies are gene-by-gene expression and fine-mapping that could, and they place the driver at CCND1/CTTN. No FGF3 knockdown experiment in an amplified line has been published."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic FGF3 codon has been described in any cancer; all title-level FGF3 mutation literature is germline deafness genetics."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:18435799",
        "PMID:21306635"
      ],
      "note": "Every functionally characterised FGF3 missense variant (p.Leu6Pro, p.R95W) is a recessive loss-of-function allele causing LAMM syndrome, which is the opposite of the activating change a missense flag on an ONCO gene asserts."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:18435799",
        "PMID:21306635"
      ],
      "note": "Known truncating FGF3 alleles (p.R104X, p.Ile85MetfsX15, p.R132GfsX26) cause recessive congenital deafness with no phenotype in heterozygotes, and have never been linked to cancer."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study of structural disruption of the FGF3 gene body in tumours was found."
    }
  ],
  "panel_claims": {
    "gene": "FGF3",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-5.34",
        "name": "Hartwig_AS",
        "version": "5.34",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-5.34.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
            }
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-5.34",
          "tso500-2.3.0"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "amplification"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "amplification"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:6305506",
      "type": "publication",
      "title": "Tumorigenesis by mouse mammary tumor virus: evidence for a common region for provirus integration in mammary tumors.",
      "journal": "Cell",
      "year": 1983,
      "pmid": "6305506",
      "doi": "10.1016/0092-8674(83)90418-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/6305506/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:2835739",
      "type": "publication",
      "title": "Amplification of the int-2 gene in primary human breast tumors.",
      "journal": "Oncogene research",
      "year": 1988,
      "pmid": "2835739",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2835739/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:2677918",
      "type": "publication",
      "title": "Expression of int-2 mRNA in human tumors amplified at the int-2 locus.",
      "journal": "Oncogene",
      "year": 1989,
      "pmid": "2677918",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2677918/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:1335281",
      "type": "publication",
      "title": "Nonuniform expression of a mouse mammary tumor virus-driven int-2/Fgf-3 transgene in pregnancy-responsive breast tumors.",
      "journal": "Cell growth & differentiation : the molecular biology journal of the American Association for Cancer Research",
      "year": 1992,
      "pmid": "1335281",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1335281/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:7685625",
      "type": "publication",
      "title": "Amplified region of chromosome band 11q13 in breast and squamous cell carcinomas encompasses three CpG islands telomeric of FGF3, including the expressed gene EMS1.",
      "journal": "Genes, chromosomes & cancer",
      "year": 1993,
      "pmid": "7685625",
      "doi": "10.1002/gcc.2870060406",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7685625/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:9421359",
      "type": "publication",
      "title": "int-2 oncogene amplification and prognosis in node-negative breast carcinoma.",
      "journal": "International journal of cancer",
      "year": 1997,
      "pmid": "9421359",
      "doi": "10.1002/(sici)1097-0215(19971219)74:6<620::aid-ijc11>3.0.co;2-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9421359/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:17065789",
      "type": "publication",
      "title": "Molecular cytogenetic characterization of the 11q13 amplicon in head and neck squamous cell carcinoma.",
      "journal": "Cytogenetic and genome research",
      "year": 2006,
      "pmid": "17065789",
      "doi": "10.1159/000095228",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17065789/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16906560",
      "type": "publication",
      "title": "Comprehensive genome and transcriptome analysis of the 11q13 amplicon in human oral cancer and synteny to the 7F5 amplicon in murine oral carcinoma.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2006,
      "pmid": "16906560",
      "doi": "10.1002/gcc.20371",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16906560/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18435799",
      "type": "publication",
      "title": "Homozygous FGF3 mutations result in congenital deafness with inner ear agenesis, microtia, and microdontia.",
      "journal": "Clinical genetics",
      "year": 2008,
      "pmid": "18435799",
      "doi": "10.1111/j.1399-0004.2008.01004.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18435799/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21306635",
      "type": "publication",
      "title": "Variable expressivity of FGF3 mutations associated with deafness and LAMM syndrome.",
      "journal": "BMC medical genetics",
      "year": 2011,
      "pmid": "21306635",
      "doi": "10.1186/1471-2350-12-21",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21306635/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21397858",
      "type": "publication",
      "title": "Identification of a therapeutic strategy targeting amplified FGF19 in liver cancer by Oncogenomic screening.",
      "journal": "Cancer cell",
      "year": 2011,
      "pmid": "21397858",
      "doi": "10.1016/j.ccr.2011.01.040",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21397858/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23225572",
      "type": "publication",
      "title": "The 11q13-q14 amplicon: clinicopathological correlations and potential drivers.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2013,
      "pmid": "23225572",
      "doi": "10.1002/gcc.22037",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23225572/",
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
