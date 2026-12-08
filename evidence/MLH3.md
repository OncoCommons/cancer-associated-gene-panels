# MLH3 — evidence as a cancer driver

MLH3 is the MutL homolog that nobody is sure about. It partners MLH1 as MutLγ, and its dominant cellular job is resolving double Holliday junctions into crossovers during meiosis; its contribution to mismatch repair is real but minor, and separation-of-function alleles show the two activities can be uncoupled. That biology predicts exactly what the clinical literature found: MLH3 is the weakest of the MMR genes for Lynch syndrome, and the claim that it causes Lynch syndrome at all was made in 2001 and contradicted within two years by two independent groups. The modern position is not "MLH3 is a Lynch gene" but something narrower and still disputed — that *biallelic* truncating MLH3 underlies a recessive adenomatous polyposis syndrome whose tumours are microsatellite **stable**. Five panels in this repository call MLH3 a TSG and switch on missense, truncating, disruption and deletion flags. The class is defensible; the strength implied by four flags is not, and `reportMissense` in particular is contradicted by case-control data.

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 5

## Panel claims

`gene_context.py` reports unanimous agreement on class — every panel calls MLH3 a TSG — with the paediatric panel differing only by dropping `reportMissense`.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | TSG | missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | truncating, disruption, deletion |

Two things stand out before any searching. First, no panel sets a germline flag for MLH3, even though the entire clinical argument about this gene is a germline argument — it is listed purely as a somatic tumour suppressor. Second, MLH3 is absent from Hartwig_AS 5.34 while present in 2.0.0 through 3.0.0, so it has been dropped from the most recent adult solid panel version in this repository. That drop is consistent with the literature reviewed below.

## Gene class by cancer type

### Adult solid tumours — TSG (low confidence)

MLH3 is a tumour suppressor in the trivial sense that every published pathogenic allele is loss of function, and nobody has proposed an activating MLH3 mutation. The hard question is whether loss of MLH3 does anything. Three strands:

**The Lynch claim, and its collapse.** MLH3 was proposed as an HNPCC gene in 2001, on ten germline variants (one frameshift, nine missense) found in twelve patients suspected of HNPCC out of 39 families and 288 patients — with the key qualifier that three of those twelve also carried an MSH6 mutation ([PMID:11586295](https://pubmed.ncbi.nlm.nih.gov/11586295/)). The following year an independent Finnish series sequenced 30 carefully selected CRC cases, found five missense variants of which four were also present in cancer-free controls, and could not find the previously reported frameshift in 30 cases or 700 controls; the paper is titled "Little evidence for involvement of MLH3 in colorectal cancer predisposition" ([PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/)). A case-control study of 467 sporadic CRC patients and 497 controls found the S845G variant in five patients and eight controls and concluded no association ([PMID:15193445](https://pubmed.ncbi.nlm.nih.gov/15193445/)).

**The somatic claim, tested twice with opposite results.** An NHGRI series screened 36 colon tumours and reported somatic MLH3 coding mutations in 25% of MSI-H tumours with evidence of biallelic inactivation in four of six, plus MLH3 nonsense mutations in two of twelve microsatellite-stable tumours carrying 14q24 loss of heterozygosity ([PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/)). A Finnish series the year before had screened eight exonic MLH3 mononucleotide repeats in 93 MSI-positive tumours, found somatic deletions in 8.6% — "a frequency similar to one detected in neutral noncoding mononucleotide repeats" — and concluded that no evidence of MLH3 involvement in MSI tumorigenesis was obtained ([PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)). That is the sharpest disagreement in this file, and the neutral-repeat comparison in the second study is the more rigorous test, because it controls for the thing that makes MLH3 look recurrent.

**The surviving claim: recessive polyposis, not Lynch.** Exome sequencing of 40 unexplained FAP/AFAP cases from Finland found three homozygous carriers of a truncating MLH3 variant, c.3563C>G p.Ser1188Ter, with a fourth biallelic carrier in a Swedish series of ~1,000 panel-tested patients; all four shared a founder haplotype. Crucially, the colorectal polyps from the carriers showed **no instability** at mono-, di-, tri- or tetranucleotide repeats, "in agreement with previous findings of a minor role of MLH3 in MMR" — instead multiple loci showed loss of heterozygosity, suggesting chromosomal instability ([PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/)). That interpretation was promptly challenged in a letter to the same journal asking how a biallelic germline truncating MLH3 variant should correctly be interpreted in hereditary colorectal cancer ([PMID:31043711](https://pubmed.ncbi.nlm.nih.gov/31043711/)). A second independent biallelic case — two likely-pathogenic frameshifts in trans, rectal adenocarcinoma and adenomas at 47, again **without** microsatellite instability — was published in 2025 ([PMID:39789695](https://pubmed.ncbi.nlm.nih.gov/39789695/)).

Class `tsg`, confidence `low`: the direction of effect is not in doubt, the existence of an effect is.

### Haematological — not reviewed

No panel in this repository lists MLH3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MLH3 has no haematological role.

### Paediatric — TSG (low confidence)

No paediatric cohort evidence for MLH3 was found. The published biallelic cases present at 42–47 years of age ([PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/), [PMID:39789695](https://pubmed.ncbi.nlm.nih.gov/39789695/)); the Lynch-era series are adult CRC series. MLH3 is not named among the findings reported for the 961-tumour childhood cancer landscape abstract ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). Importantly, the paediatric setting where an MMR-family gene would be expected to matter most is constitutional mismatch repair deficiency (CMMRD), a biallelic childhood syndrome — but the published biallelic MLH3 cases do not show the MSI that defines CMMRD, which argues that MLH3 does not produce that phenotype. Direction `untested` on every paediatric flag.

## Events

### truncating — mixed (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- Biallelic germline nonsense p.Ser1188Ter in four unrelated index cases from Finland and Sweden sharing a founder haplotype, with classical or attenuated adenomatous polyposis and possible extracolonic tumours including breast cancer — [PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/)
- A second, independent biallelic case: two likely-pathogenic frameshift variants in trans, rectal adenocarcinoma with adenomas at 47 — [PMID:39789695](https://pubmed.ncbi.nlm.nih.gov/39789695/)
- Somatic MLH3 nonsense mutations in two of twelve microsatellite-stable colorectal tumours with 14q24 loss of heterozygosity, and biallelic inactivation in four of six MSI-H tumours with coding mutations — [PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/)

**Refuting**

- The interpretation of the biallelic truncating finding was formally challenged in a letter to the publishing journal — [PMID:31043711](https://pubmed.ncbi.nlm.nih.gov/31043711/)
- The originally reported MLH3 frameshift, "the most likely pathogenic MLH3 mutation observed so far", could not be found in 30 selected CRC cases or in 700 cancer-free controls — [PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/)
- Somatic deletions at eight exonic MLH3 mononucleotide repeats occurred in 8.6% of 93 MSI-positive tumours, a rate matching neutral noncoding repeats, yielding no evidence of MLH3 involvement in MSI tumorigenesis — [PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)

This is the best-supported MLH3 flag and it is still only `mixed`. The honest summary: biallelic truncating germline MLH3 is a real and twice-replicated finding in adenomatous polyposis, whose significance is actively disputed in print; monoallelic truncating MLH3 has never been shown to cause anything; and somatic truncating MLH3 in an MSI-H tumour is as likely to be repeat-tract noise as a selected event.

### deletion — mixed (low)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- Multiple loci affected by loss of heterozygosity in polyps from biallelic MLH3 carriers, suggesting chromosomal instability as the mechanism — [PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/)
- MLH3 nonsense mutations in MSS tumours specifically with 14q24 loss of heterozygosity, consistent with two-hit inactivation at the MLH3 locus — [PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/)

**Refuting**

- Somatic MLH3 repeat deletions in MSI-positive tumours occur at the rate expected of neutral repeats — [PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)

The LOH evidence is for allelic loss at 14q24 as a second hit, not for recurrent homozygous deletion of MLH3 as a driver event. No cohort identifying MLH3 within a recurrently deleted region was found. Note also that the LOH in the polyposis families was genome-wide rather than MLH3-specific ([PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/)), which weakens rather than strengthens a locus-specific deletion call.

### missense — refuting (moderate)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- Nine of the ten originally reported germline MLH3 variants in suspected HNPCC were missense — [PMID:11586295](https://pubmed.ncbi.nlm.nih.gov/11586295/)

**Refuting**

- In 30 selected Finnish CRC cases, four of five missense variants found were also present in cancer-free controls, and the fifth changed a residue outside the conserved region — [PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/)
- In 467 sporadic CRC patients and 497 controls, the S845G variant was found in five patients and eight controls — no increased risk — and P844L was "clearly a polymorphism" — [PMID:15193445](https://pubmed.ncbi.nlm.nih.gov/15193445/)
- Seven sequence variants across the MLH3 coding sequence in a separate series were all polymorphic in nature, and no definite germline MLH3 mutations were found in 60 probands at increased genetic risk — [PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/)

Direction `refuting`, and this is the clearest actionable finding in the file. The MLH3 missense claim is the one that was tested most directly and failed most clearly: two independent case-control datasets found the reported variants at equal or higher frequency in controls. A reported MLH3 missense variant is, on published evidence, more likely to be a population polymorphism than a driver. The paediatric panel is right to leave this flag off; the four adult Hartwig panels set it.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No publication reporting a structural rearrangement disrupting MLH3 in cancer was found. Mechanistically a structural event ablating MLH3 would be equivalent to a truncating allele, so the flag is coherent — it simply has no cohort behind it.

## Evidence against

Searched deliberately, and for this gene the refuting literature is the better-developed half. Direct searches on MLH3 with `predisposition`, `susceptibility`, `variants` and `mutations` surfaced two papers whose titles are themselves the finding — "Little evidence for involvement of MLH3 in colorectal cancer predisposition" ([PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/)) and "No association between two MLH3 variants (S845G and P844L) and colorectal cancer risk" ([PMID:15193445](https://pubmed.ncbi.nlm.nih.gov/15193445/)) — plus a somatic analysis concluding that no evidence of MLH3 involvement in MSI tumorigenesis was obtained ([PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)) and a published challenge to the surviving biallelic interpretation ([PMID:31043711](https://pubmed.ncbi.nlm.nih.gov/31043711/)).

The recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) applies directly: MLH3 carries eight exonic mononucleotide repeats including (A6)–(A9) tracts, so somatic indel recurrence in a hypermutable tumour is expected without any selection, and Loukola and colleagues made exactly that comparison against neutral noncoding repeats and found no excess ([PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)).

The mode-of-action question does not arise: no activating or dominant-negative MLH3 allele has been proposed, and the TSG direction is not in dispute. What is in dispute is whether there is an effect to have a direction.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | A role for MLH3 in hereditary nonpolyposis colorectal cancer. *Nature genetics* | 2001 | [PMID:11586295](https://pubmed.ncbi.nlm.nih.gov/11586295/) · [doi](https://doi.org/10.1038/ng1001-137) |
| 2 | Germline and somatic mutation analyses in the DNA mismatch repair gene MLH3: Evidence for somatic mutation in colorectal cancers. *Human mutation* | 2001 | [PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/) · [doi](https://doi.org/10.1002/humu.1114) |
| 3 | Germline and somatic mutation analysis of MLH3 in MSI-positive colorectal cancer. *The American journal of pathology* | 2000 | [PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/) · [doi](https://doi.org/10.1016/S0002-9440(10)64546-4) |
| 4 | Little evidence for involvement of MLH3 in colorectal cancer predisposition. *International journal of cancer* | 2003 | [PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/) · [doi](https://doi.org/10.1002/ijc.11218) |
| 5 | No association between two MLH3 variants (S845G and P844L)and colorectal cancer risk. *Cancer genetics and cytogenetics* | 2004 | [PMID:15193445](https://pubmed.ncbi.nlm.nih.gov/15193445/) · [doi](https://doi.org/10.1016/j.cancergencyto.2003.10.008) |
| 6 | Biallelic germline nonsense variant of MLH3 underlies polyposis predisposition. *Genetics in medicine : official journal of the American College of Medical Genetics* | 2019 | [PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/) · [doi](https://doi.org/10.1038/s41436-018-0405-x) |
| 7 | How should we correctly interpret biallelic germline truncating variant of MLH3 in hereditary colorectal cancer? *Genetics in medicine : official journal of the American College of Medical Genetics* | 2019 | [PMID:31043711](https://pubmed.ncbi.nlm.nih.gov/31043711/) · [doi](https://doi.org/10.1038/s41436-019-0529-7) |
| 8 | A Novel Case of Biallelic MLH3 Variants in a Patient With Rectal Cancer and Polyps. *Clinical genetics* | 2025 | [PMID:39789695](https://pubmed.ncbi.nlm.nih.gov/39789695/) · [doi](https://doi.org/10.1111/cge.14689) |
| 9 | Mlh1-Mlh3, a meiotic crossover and DNA mismatch repair factor, is a Msh2-Msh3-stimulated endonuclease. *The Journal of biological chemistry* | 2014 | [PMID:24403070](https://pubmed.ncbi.nlm.nih.gov/24403070/) · [doi](https://doi.org/10.1074/jbc.M113.534644) |
| 10 | mlh3 mutations in baker's yeast alter meiotic recombination outcomes by increasing noncrossover events genome-wide. *PLoS genetics* | 2017 | [PMID:28827832](https://pubmed.ncbi.nlm.nih.gov/28827832/) · [doi](https://doi.org/10.1371/journal.pgen.1006974) |
| 11 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 12 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MLH3",
  "hgnc_id": "",
  "aliases": [
    "MutL homolog 3",
    "HNPCC7"
  ],
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "MLH3 is the weakest of the MutL homologs: its main role is resolving meiotic crossovers and its mismatch-repair contribution is explicitly minor, so it should not be read as a Lynch syndrome gene. The 2001 HNPCC claim was contradicted within two years by two independent groups, and the only surviving finding - biallelic germline truncating MLH3 in microsatellite-stable adenomatous polyposis - was challenged in print. The panels' reportMissense flag is actively refuted by case-control data.",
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
        "adenomatous polyposis (biallelic germline, disputed)",
        "colorectal carcinoma"
      ],
      "note": "Direction of effect is not in dispute - every proposed pathogenic allele is loss of function - but the existence of an effect is. The Lynch claim collapsed under replication, the somatic MSI claim was tested twice with opposite results, and the surviving claim is a recessive polyposis syndrome whose tumours are microsatellite stable and whose interpretation was formally challenged in the publishing journal."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists MLH3 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MLH3 has no haematological role."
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
      "note": "No paediatric cohort evidence for MLH3 was found; the published biallelic cases present at 42 to 47 years. The paediatric setting where an MMR-family gene would matter is constitutional mismatch repair deficiency, which is defined by microsatellite instability - and the biallelic MLH3 cases are microsatellite stable, which argues against MLH3 producing that phenotype."
    }
  ],
  "events": [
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
        "PMID:30573798",
        "PMID:39789695",
        "PMID:11317354"
      ],
      "refuting": [
        "PMID:31043711",
        "PMID:12800209",
        "PMID:10934138"
      ],
      "note": "The best-supported MLH3 flag and still only mixed. Biallelic germline truncating MLH3 in adenomatous polyposis is twice reported and its significance is actively disputed in print; monoallelic truncating MLH3 has never been shown to cause anything; somatic truncating MLH3 in an MSI-H tumour is as likely to be repeat-tract noise as selection, since MLH3 carries eight exonic mononucleotide repeats and somatic deletions there occur at the rate of neutral noncoding repeats."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:12800209",
        "PMID:15193445",
        "PMID:11317354"
      ],
      "note": "The clearest actionable finding for this gene: the MLH3 missense claim was tested most directly and failed most clearly, with four of five missense variants found in selected CRC cases also present in cancer-free controls, and the S845G variant found in five of 467 patients against eight of 497 controls while P844L was described as clearly a polymorphism. A reported MLH3 missense variant is more likely a population polymorphism than a driver. The paediatric panel leaves this flag off; the four adult Hartwig panels set it."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:30573798",
        "PMID:11317354"
      ],
      "refuting": [
        "PMID:10934138"
      ],
      "note": "The published evidence is for allelic loss at 14q24 as a second hit, not for recurrent homozygous deletion of MLH3 as a driver event, and no cohort identifying MLH3 within a recurrently deleted region was found. The loss of heterozygosity seen in the polyposis families was genome-wide rather than MLH3-specific, which weakens rather than strengthens a locus-specific deletion call."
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
      "note": "No publication reporting a structural rearrangement disrupting MLH3 in cancer was found. A structural event ablating MLH3 would be mechanistically equivalent to a truncating allele, so the flag is coherent; it simply has no cohort behind it."
    }
  ],
  "panel_claims": {
    "gene": "MLH3",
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
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "TRUE"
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
          "disruption",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:11586295",
      "type": "publication",
      "title": "A role for MLH3 in hereditary nonpolyposis colorectal cancer.",
      "journal": "Nature genetics",
      "year": 2001,
      "pmid": "11586295",
      "doi": "10.1038/ng1001-137",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11586295/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:11317354",
      "type": "publication",
      "title": "Germline and somatic mutation analyses in the DNA mismatch repair gene MLH3: Evidence for somatic mutation in colorectal cancers.",
      "journal": "Human mutation",
      "year": 2001,
      "pmid": "11317354",
      "doi": "10.1002/humu.1114",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11317354/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:10934138",
      "type": "publication",
      "title": "Germline and somatic mutation analysis of MLH3 in MSI-positive colorectal cancer.",
      "journal": "The American journal of pathology",
      "year": 2000,
      "pmid": "10934138",
      "doi": "10.1016/S0002-9440(10)64546-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10934138/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12800209",
      "type": "publication",
      "title": "Little evidence for involvement of MLH3 in colorectal cancer predisposition.",
      "journal": "International journal of cancer",
      "year": 2003,
      "pmid": "12800209",
      "doi": "10.1002/ijc.11218",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12800209/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15193445",
      "type": "publication",
      "title": "No association between two MLH3 variants (S845G and P844L)and colorectal cancer risk.",
      "journal": "Cancer genetics and cytogenetics",
      "year": 2004,
      "pmid": "15193445",
      "doi": "10.1016/j.cancergencyto.2003.10.008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15193445/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30573798",
      "type": "publication",
      "title": "Biallelic germline nonsense variant of MLH3 underlies polyposis predisposition.",
      "journal": "Genetics in medicine : official journal of the American College of Medical Genetics",
      "year": 2019,
      "pmid": "30573798",
      "doi": "10.1038/s41436-018-0405-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30573798/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:31043711",
      "type": "publication",
      "title": "How should we correctly interpret biallelic germline truncating variant of MLH3 in hereditary colorectal cancer?",
      "journal": "Genetics in medicine : official journal of the American College of Medical Genetics",
      "year": 2019,
      "pmid": "31043711",
      "doi": "10.1038/s41436-019-0529-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31043711/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:39789695",
      "type": "publication",
      "title": "A Novel Case of Biallelic MLH3 Variants in a Patient With Rectal Cancer and Polyps.",
      "journal": "Clinical genetics",
      "year": 2025,
      "pmid": "39789695",
      "doi": "10.1111/cge.14689",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39789695/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:24403070",
      "type": "publication",
      "title": "Mlh1-Mlh3, a meiotic crossover and DNA mismatch repair factor, is a Msh2-Msh3-stimulated endonuclease.",
      "journal": "The Journal of biological chemistry",
      "year": 2014,
      "pmid": "24403070",
      "doi": "10.1074/jbc.M113.534644",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24403070/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28827832",
      "type": "publication",
      "title": "mlh3 mutations in baker's yeast alter meiotic recombination outcomes by increasing noncrossover events genome-wide.",
      "journal": "PLoS genetics",
      "year": 2017,
      "pmid": "28827832",
      "doi": "10.1371/journal.pgen.1006974",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28827832/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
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
      "verified_on": "2026-12-03"
    }
  ]
}
```
