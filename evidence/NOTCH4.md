# NOTCH4 — evidence as a cancer driver

NOTCH4 is the human counterpart of mouse *int-3*, one of the classic MMTV insertional-mutagenesis oncogenes: proviral integration produces a transcript encoding only the intracellular domain, loss of the extracellular domain makes the receptor constitutively active, and transgenic expression of that allele gives mammary and salivary adenocarcinomas. That is as clean an oncogene story as mouse genetics provides. The human story is close to empty. A title search for NOTCH4 with `amplification` returns nothing at all; with `mutations` it returns one paper about alopecia areata in mice; the human cancer literature that exists is expression-level — Notch4 activity in breast cancer stem cells and in tamoxifen-resistant tumours. Six panels list NOTCH4 and between them flag ten event types, and almost none of those flags has a human publication behind it. Two further cautions: the panels disagree about the gene's direction, and the only mechanistically characterised NOTCH4 lesion is an **activating truncation** — so the TSG calls point the wrong way for the one event type that is documented.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | hotspot, missense, amplification; expression (`reportHighExpression`, 3.0.0 only) |
| `adult_solid` | TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | hotspot, missense, truncating, disruption, amplification, deletion |

NOTCH4 is absent from Hartwig_AS 5.34 (created 2024-08-26) and present from 2.0.0 (2025-04-10) onwards: **added**. It is absent from the IntOGen haematological panel. Note that the paediatric panel calls NOTCH4 TSG while calling its paralogue NOTCH3 ONCO, and the two adult panels from the same creator disagree with each other.

## Gene class by cancer type

### Adult solid tumours — ONCO (low confidence), and the evidence is mouse

The mouse work is unambiguous and it is about a truncation. The int-3 locus is activated in mouse mammary tumours by MMTV insertional mutagenesis, which drives transcription of flanking cellular sequences homologous to the intracellular domain of Drosophila Notch; transgenic mice carrying the MMTV LTR with those flanking int-3 sequences developed poorly differentiated mammary and salivary adenocarcinomas between two and seven months of age, with arrested mammary development and lactation failure [PMID:1372276](https://pubmed.ncbi.nlm.nih.gov/1372276/). Cloning the full-length gene established the mechanism explicitly: int-3 encodes the intracellular domain of a novel mouse Notch gene, named Notch4, and comparison of int-3 with the intact gene shows that **loss of the extracellular domain of Notch4 leads to constitutive activation** [PMID:8681805](https://pubmed.ncbi.nlm.nih.gov/8681805/). Expressing Notch4(int-3) in non-tumorigenic mammary epithelial cells reduced HGF-induced tubulogenesis, inhibited cyst formation, produced multilayering and conferred an invasive phenotype [PMID:10959425](https://pubmed.ncbi.nlm.nih.gov/10959425/).

The human evidence is of a different kind and a different weight. Notch4 signalling activity was 8-fold higher in stem-cell-enriched breast cancer populations than in differentiated cells, and pharmacological or genetic inhibition of Notch4 reduced stem cell activity in vitro and completely inhibited tumour initiation in vivo [PMID:20068161](https://pubmed.ncbi.nlm.nih.gov/20068161/). Notch4 mRNA was 2.7-fold higher in 36 tamoxifen-resistant than in 36 tamoxifen-sensitive ER-positive breast carcinomas, correlating with nodal stage and extracapsular extension [PMID:36846736](https://pubmed.ncbi.nlm.nih.gov/36846736/). Both are expression findings about pathway activity. Neither identifies a somatic NOTCH4 driver event.

Against a blanket oncogene reading sits the same tissue flip that governs the whole family: inactivating mutations in NOTCH family genes occur in 25% of small cell lung cancers, and activating Notch signalling in an SCLC mouse model reduced tumour number and extended survival [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/) — Notch behaving as a tumour suppressor. That study reports the family rather than NOTCH4 individually, so it is a caution about generalising direction rather than a NOTCH4-specific refutation.

### Haematological — not reviewed

No panel in this repository lists NOTCH4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NOTCH4 has no haematological role.

### Paediatric — no evidence found (low confidence)

No paediatric cancer cohort implicating NOTCH4 was found, and NOTCH4 does not appear among the findings reported for the 961-tumour paediatric pan-cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/). The ITCC `likelihoodType=TSG` call has nothing behind it in either direction, and it points opposite to the only mechanistically characterised NOTCH4 lesion, which is activating.

## Events

### disruption — supporting (low)

Flags: `reportDisruption` · Groups: adult_solid (TSO500_AS), paediatric

**Supporting**

- MMTV proviral insertion at the int-3 locus produces a transcript encoding the intracellular domain alone, and transgenic expression of that allele causes mammary and salivary adenocarcinomas — [PMID:1372276](https://pubmed.ncbi.nlm.nih.gov/1372276/)
- Loss of the extracellular domain of Notch4 leads to constitutive activation of the receptor — [PMID:8681805](https://pubmed.ncbi.nlm.nih.gov/8681805/)
- Retroviral expression of Notch4(int-3) in mammary epithelial cells disrupts morphogenesis and produces an invasive phenotype — [PMID:10959425](https://pubmed.ncbi.nlm.nih.gov/10959425/)

**Refuting**

- None found, but there is also no human cohort reporting a recurrent NOTCH4 structural variant. The supporting evidence is entirely mouse retroviral insertional mutagenesis, which is why confidence is low.

**This is where the activating-truncation trap lands for NOTCH4, and it lands on `reportDisruption`, not on `reportNonsense`.** The oncogenic int-3 allele is made by a structural event that removes the 5' end of the gene and starts transcription inside it. A nonsense SNV cannot produce that allele — it abolishes the protein. So for NOTCH4, unlike NOTCH3, the activating lesion is reachable only by a structural variant. Both panels that set `reportDisruption` (TSO500_AS 2.3.0 and ITCC_PEAD) also set `likelihoodType=TSG`, which asserts that a structural variant disrupting NOTCH4 means loss of a tumour suppressor. The published meaning of a 5' structural truncation of Notch4 is the opposite.

### expression — supporting (low)

Flags: `reportHighExpression` · Groups: adult_solid (Hartwig_AS 3.0.0)

**Supporting**

- Notch4 signalling 8-fold higher in breast cancer stem cell populations; Notch4 inhibition reduced stem cell activity and completely inhibited tumour initiation in vivo — [PMID:20068161](https://pubmed.ncbi.nlm.nih.gov/20068161/)
- Notch4 mRNA 2.7-fold higher in tamoxifen-resistant than tamoxifen-sensitive ER-positive breast carcinomas, correlating with nodal stage — [PMID:36846736](https://pubmed.ncbi.nlm.nih.gov/36846736/)

**Refuting**

- None found.

The only NOTCH4 flag in the repository with human cancer data behind it, and it is the one set by a single panel. Read it as a pathway-activity and therapy-resistance marker rather than as a driver call: neither study identifies a genomic event, and the second is 36 versus 36 patients with no replication found.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: adult_solid (Hartwig_AS), paediatric

**Supporting / Refuting**

- None found either way. `NOTCH4[Title] AND amplification[Title]` returns zero records.

No publication describing recurrent NOTCH4 amplification in any cancer was found, under NOTCH4 or under int-3/INT3. This flag is set by five of the six panels.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No recurrent somatic NOTCH4 hotspot residue has been published. Worth noting the negative that makes this harder than usual to test: NOTCH4 sits in the MHC class III region at 6p21.3 and carries a (CTG)n variable-number tandem repeat whose length differs between HLA haplotypes [PMID:9168133](https://pubmed.ncbi.nlm.nih.gov/9168133/). A gene inside the most haplotype-diverse region of the genome is an awkward place to call recurrent somatic variants, and recurrence there deserves the standard artefact scepticism [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/).

### missense — untested (low)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

The only study located reporting somatic NOTCH4 mutation in a human tumour series is a 409-gene amplicon-sequencing study of head and neck squamous cell carcinoma in which NOTCH1, NOTCH2 and NOTCH4 were mutated only in tobacco-habituated subjects [PMID:28324520](https://pubmed.ncbi.nlm.nih.gov/28324520/). That is a small single-centre series with no functional follow-up and no replication found, and NOTCH4 is not the gene it is about; it does not establish a reportable missense class. Note also that the PEST-domain mutation work that justifies truncating and missense reporting for the other receptors covers NOTCH1, NOTCH2 and NOTCH3 — not NOTCH4 [PMID:25564152](https://pubmed.ncbi.nlm.nih.gov/25564152/).

### truncating — untested (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid (TSO500_AS), paediatric

**Supporting / Refuting**

- None found either way.

No human cohort reporting recurrent somatic NOTCH4 nonsense or splice variants was found, and no NOTCH4 PEST-domain mutation literature exists — the PEST work covers the other three receptors [PMID:25564152](https://pubmed.ncbi.nlm.nih.gov/25564152/). NOTCH4 also has a shorter intracellular domain than the other mouse Notch homologues [PMID:8681805](https://pubmed.ncbi.nlm.nih.gov/8681805/), so the NOTCH1/NOTCH3 degron logic cannot simply be carried across. The sign risk for this gene lives on `reportDisruption`, above, not here.

### deletion — untested (low)

Flags: `reportDeletion` · Groups: adult_solid (TSO500_AS), paediatric

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent somatic homozygous deletion of NOTCH4 in cancer was found.

## Evidence against

Searched deliberately, and under aliases, because this gene's foundational literature predates its current symbol. Queries run: `NOTCH4[Title]` with `mutations`, `amplification`, `oncogene`, `tumor suppressor`, `breast cancer`, `expression` and `prognosis`; `int-3[Title]` and `Int3[Title]` with `Notch` and `mammary`; and unrestricted `NOTCH4 AND driver AND somatic mutations`, which maps through MeSH to the `notch4 protein human` supplementary concept and returned three records, none of them a driver study.

The results are mostly absences, and the absences are the finding: zero papers on NOTCH4 amplification, zero on a NOTCH4 hotspot, zero cohorts on NOTCH4 truncation or deletion. `NOTCH4[Title] AND mutations[Title]` returns a single record, about Aire and Notch4 alleles in a mouse model of alopecia areata [PMID:42011377](https://pubmed.ncbi.nlm.nih.gov/42011377/) — not a cancer study, and a good illustration of why an empty column here means "checked" rather than "skipped".

Two positive arguments against reading NOTCH4 as a straightforward oncogene in human tumours: the NOTCH family behaves as a tumour suppressor in small cell lung cancer, where inactivating family mutations occur in a quarter of tumours and forcing Notch activity suppresses the disease [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/); and NOTCH4 lies in the MHC class III region with a haplotype-dependent (CTG)n repeat [PMID:9168133](https://pubmed.ncbi.nlm.nih.gov/9168133/), so any recurrence-based claim about this locus should be tested against the mutational-heterogeneity artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) before it is believed.

## Sources

Resolved through PubMed on 2026-12-02 and 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Expression of an activated Notch-related int-3 transgene interferes with cell differentiation and induces neoplastic transformation in mammary and salivary glands. *Genes & development* | 1992 | [PMID:1372276](https://pubmed.ncbi.nlm.nih.gov/1372276/) · [doi](https://doi.org/10.1101/gad.6.3.345) |
| 2 | Notch4/int-3, a mammary proto-oncogene, is an endothelial cell-specific mammalian Notch gene. *Development (Cambridge, England)* | 1996 | [PMID:8681805](https://pubmed.ncbi.nlm.nih.gov/8681805/) · [doi](https://doi.org/10.1242/dev.122.7.2251) |
| 3 | Repression of the putative tumor suppressor gene Bard1 or expression of Notch4(int-3) oncogene subvert the morphogenetic properties of mammary epithelial cells. *Advances in experimental medicine and biology* | 2000 | [PMID:10959425](https://pubmed.ncbi.nlm.nih.gov/10959425/) · [doi](https://doi.org/10.1007/0-306-46832-8_22) |
| 4 | Regulation of breast cancer stem cell activity by signaling through the Notch4 receptor. *Cancer research* | 2010 | [PMID:20068161](https://pubmed.ncbi.nlm.nih.gov/20068161/) · [doi](https://doi.org/10.1158/0008-5472.CAN-09-1681) |
| 5 | Expression analysis elucidates the roles of Nicastrin, Notch4, and Hes1 in prognosis and endocrine-therapy resistance in ER-positive breast cancer patients. *Research in pharmaceutical sciences* | 2023 | [PMID:36846736](https://pubmed.ncbi.nlm.nih.gov/36846736/) · [doi](https://doi.org/10.4103/1735-5362.363598) |
| 6 | Gene organization of human NOTCH4 and (CTG)n polymorphism in this human counterpart gene of mouse proto-oncogene Int3. *Gene* | 1997 | [PMID:9168133](https://pubmed.ncbi.nlm.nih.gov/9168133/) · [doi](https://doi.org/10.1016/s0378-1119(96)00857-8) |
| 7 | Three genes in the human MHC class III region near the junction with the class II: gene for receptor of advanced glycosylation end products, PBX2 homeobox gene and a notch homolog, human counterpart of mouse mammary tumor gene int-3. *Genomics* | 1994 | [PMID:7835890](https://pubmed.ncbi.nlm.nih.gov/7835890/) · [doi](https://doi.org/10.1006/geno.1994.1517) |
| 8 | Comprehensive genomic profiles of small cell lung cancer. *Nature* | 2015 | [PMID:26168399](https://pubmed.ncbi.nlm.nih.gov/26168399/) · [doi](https://doi.org/10.1038/nature14664) |
| 9 | PEST domain mutations in Notch receptors comprise an oncogenic driver segment in triple-negative breast cancer sensitive to a γ-secretase inhibitor. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2015 | [PMID:25564152](https://pubmed.ncbi.nlm.nih.gov/25564152/) · [doi](https://doi.org/10.1158/1078-0432.CCR-14-1348) |
| 10 | Tobacco habituated and non-habituated subjects exhibit different mutational spectrums in head and neck squamous cell carcinoma. *3 Biotech* | 2015 | [PMID:28324520](https://pubmed.ncbi.nlm.nih.gov/28324520/) · [doi](https://doi.org/10.1007/s13205-014-0267-0) |
| 11 | Role of Aire and Notch4 allelic mutations in alopecia areata in C3H/HeJ mice. *JID innovations : skin science from molecules to population health* | 2026 | [PMID:42011377](https://pubmed.ncbi.nlm.nih.gov/42011377/) · [doi](https://doi.org/10.1016/j.xjidi.2026.100466) |
| 12 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NOTCH4",
  "hgnc_id": "",
  "aliases": [
    "int-3",
    "Int3",
    "INT3",
    "Notch4",
    "NOTCH3 (as designated for this gene in the 1994 MHC class III mapping paper, before the NOTCH4 name was proposed)"
  ],
  "generated": "2026-12-03",
  "verdict": "insufficient",
  "summary": "NOTCH4 is the human counterpart of mouse int-3, a classic MMTV insertional-mutagenesis oncogene whose activating allele is a truncation that removes the extracellular domain - strong evidence, all of it mouse. The human somatic evidence is effectively absent: no NOTCH4 amplification, hotspot, truncation or deletion literature exists, and the only human cancer findings are expression-level, in breast cancer stem cells and tamoxifen resistance. Six panels flag ten event types between them; one of those flags has human data behind it, and the two TSG calls invert the one mechanism that is documented.",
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
        "breast carcinoma (expression and stem cell activity)",
        "mouse mammary and salivary adenocarcinoma (int-3)"
      ],
      "note": "The direction is oncogenic but the weight is mouse. MMTV insertion at int-3 drives transcription of the intracellular domain alone, loss of the extracellular domain constitutively activates the receptor, and the transgene causes mammary and salivary adenocarcinomas. In human tumours the evidence is pathway activity rather than genomic: Notch4 signalling is 8-fold higher in breast cancer stem cell populations and its inhibition completely blocks tumour initiation in vivo, and Notch4 mRNA is raised in tamoxifen-resistant ER-positive breast cancer. No human somatic NOTCH4 driver event has been reported. Against generalising the direction, NOTCH-family mutations in small cell lung cancer are inactivating and Notch activity suppresses that disease."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NOTCH4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NOTCH4 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric cancer cohort implicating NOTCH4 was found and it does not appear among the findings of the 961-tumour paediatric pan-cancer landscape, so the class is `none`. The oncogenic direction of the sole mechanistic literature is mouse mammary work recorded in the adult row and should not be read across to children. The ITCC panel's TSG call has nothing behind it in either direction and points opposite to the one characterised NOTCH4 lesion, which is activating."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:1372276",
        "PMID:8681805",
        "PMID:10959425"
      ],
      "refuting": [],
      "note": "This is where the activating-truncation trap lands for NOTCH4, and it is reportDisruption rather than reportNonsense: the oncogenic int-3 allele is created by a structural event that removes the 5' end of the gene and produces the intracellular domain alone, and loss of the extracellular domain constitutively activates the receptor. Both panels that set reportDisruption, TSO500_AS 2.3.0 and ITCC_PEAD, also set likelihoodType=TSG, asserting that a NOTCH4 structural variant means loss of a tumour suppressor - the opposite of the published meaning. Confidence is low because all of this is mouse retroviral insertional mutagenesis and no human cohort reports a recurrent NOTCH4 structural variant."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:20068161",
        "PMID:36846736"
      ],
      "refuting": [],
      "note": "The only NOTCH4 flag in the repository with human cancer data behind it, and only Hartwig_AS 3.0.0 sets it. Notch4 signalling was 8-fold higher in stem-cell-enriched breast cancer populations than in differentiated cells, and Notch4 inhibition reduced stem cell activity in vitro and completely inhibited tumour initiation in vivo; separately, Notch4 mRNA was 2.7-fold higher in 36 tamoxifen-resistant than in 36 tamoxifen-sensitive ER-positive breast carcinomas. Both are pathway-activity and therapy-resistance observations, not driver-event evidence, and the second is small with no replication found."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication describing recurrent NOTCH4 amplification in any cancer was found, under NOTCH4 or under int-3/INT3; a title search for NOTCH4 with amplification returns zero records. Five of the six panels set this flag."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic NOTCH4 hotspot residue has been published. A structural caution applies to any recurrence claim here: NOTCH4 lies in the MHC class III region at 6p21.3 and carries a (CTG)n variable-number tandem repeat whose length differs between HLA haplotypes, which makes it an awkward locus in which to call recurrent somatic variants."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The only human tumour series located that reports somatic NOTCH4 mutation is a 409-gene amplicon study of head and neck squamous cell carcinoma in which NOTCH1, NOTCH2 and NOTCH4 were mutated only in tobacco-habituated subjects - a small single-centre series with no functional follow-up and no replication found, and not a study about NOTCH4. The PEST-domain mutation work that justifies missense and truncating reporting for the other receptors covers NOTCH1, NOTCH2 and NOTCH3, not NOTCH4."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No human cohort reporting recurrent somatic NOTCH4 nonsense or splice variants was found, and no NOTCH4 PEST-domain mutation literature exists - the PEST work covers the other three receptors. NOTCH4 also has a shorter intracellular domain than the other Notch homologues, so the NOTCH1 and NOTCH3 degron logic cannot be carried across without evidence. For this gene the sign risk sits on reportDisruption, not on reportNonsense."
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
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent somatic homozygous deletion of NOTCH4 in cancer was found."
    }
  ],
  "panel_claims": {
    "gene": "NOTCH4",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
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
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
        ],
        "classes": [
          "onco",
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "amplification",
          "expression",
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
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:1372276",
      "type": "publication",
      "title": "Expression of an activated Notch-related int-3 transgene interferes with cell differentiation and induces neoplastic transformation in mammary and salivary glands.",
      "journal": "Genes & development",
      "year": 1992,
      "pmid": "1372276",
      "doi": "10.1101/gad.6.3.345",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1372276/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:8681805",
      "type": "publication",
      "title": "Notch4/int-3, a mammary proto-oncogene, is an endothelial cell-specific mammalian Notch gene.",
      "journal": "Development (Cambridge, England)",
      "year": 1996,
      "pmid": "8681805",
      "doi": "10.1242/dev.122.7.2251",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8681805/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:10959425",
      "type": "publication",
      "title": "Repression of the putative tumor suppressor gene Bard1 or expression of Notch4(int-3) oncogene subvert the morphogenetic properties of mammary epithelial cells.",
      "journal": "Advances in experimental medicine and biology",
      "year": 2000,
      "pmid": "10959425",
      "doi": "10.1007/0-306-46832-8_22",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10959425/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20068161",
      "type": "publication",
      "title": "Regulation of breast cancer stem cell activity by signaling through the Notch4 receptor.",
      "journal": "Cancer research",
      "year": 2010,
      "pmid": "20068161",
      "doi": "10.1158/0008-5472.CAN-09-1681",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20068161/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:36846736",
      "type": "publication",
      "title": "Expression analysis elucidates the roles of Nicastrin, Notch4, and Hes1 in prognosis and endocrine-therapy resistance in ER-positive breast cancer patients.",
      "journal": "Research in pharmaceutical sciences",
      "year": 2023,
      "pmid": "36846736",
      "doi": "10.4103/1735-5362.363598",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36846736/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:9168133",
      "type": "publication",
      "title": "Gene organization of human NOTCH4 and (CTG)n polymorphism in this human counterpart gene of mouse proto-oncogene Int3.",
      "journal": "Gene",
      "year": 1997,
      "pmid": "9168133",
      "doi": "10.1016/s0378-1119(96)00857-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9168133/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:7835890",
      "type": "publication",
      "title": "Three genes in the human MHC class III region near the junction with the class II: gene for receptor of advanced glycosylation end products, PBX2 homeobox gene and a notch homolog, human counterpart of mouse mammary tumor gene int-3.",
      "journal": "Genomics",
      "year": 1994,
      "pmid": "7835890",
      "doi": "10.1006/geno.1994.1517",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7835890/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:26168399",
      "type": "publication",
      "title": "Comprehensive genomic profiles of small cell lung cancer.",
      "journal": "Nature",
      "year": 2015,
      "pmid": "26168399",
      "doi": "10.1038/nature14664",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26168399/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25564152",
      "type": "publication",
      "title": "PEST domain mutations in Notch receptors comprise an oncogenic driver segment in triple-negative breast cancer sensitive to a γ-secretase inhibitor.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2015,
      "pmid": "25564152",
      "doi": "10.1158/1078-0432.CCR-14-1348",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25564152/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28324520",
      "type": "publication",
      "title": "Tobacco habituated and non-habituated subjects exhibit different mutational spectrums in head and neck squamous cell carcinoma.",
      "journal": "3 Biotech",
      "year": 2015,
      "pmid": "28324520",
      "doi": "10.1007/s13205-014-0267-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28324520/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:42011377",
      "type": "publication",
      "title": "Role of Aire and Notch4 allelic mutations in alopecia areata in C3H/HeJ mice.",
      "journal": "JID innovations : skin science from molecules to population health",
      "year": 2026,
      "pmid": "42011377",
      "doi": "10.1016/j.xjidi.2026.100466",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42011377/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
