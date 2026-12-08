# EPHA2 — evidence as a cancer driver

EPHA2 encodes the EphA2 receptor tyrosine kinase, and it is the rare case where a panel's inability to decide between oncogene and tumour suppressor reflects the biology rather than a curation error. Ligand-bound EphA2 suppresses migration and dampens other growth factor receptors; EphA2 that is over-expressed, unliganded and phosphorylated on Ser897 by Akt does the opposite; and in tumour tissue a metalloproteinase cleaves the ligand-binding domain and flips the receptor from one state to the other. Hartwig reclassified EPHA2 from TSG in 5.34 to ONCO in 2.0.0 and kept ONCO in every later version, while the ITCC paediatric panel still calls it a TSG. On the human somatic evidence the reclassification to ONCO was the better call, and the paediatric TSG call is the one that looks wrong.

**Verdict:** `contested` · **Reviewed:** 2026-12-02 · **Panels listing it:** 6

## Panel claims

`gene_context.py` reports outright that the panels do not agree on this gene's class. The split is chronological within the Hartwig series, with the paediatric panel siding with the older call.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 5.34 | TSG | hotspot, missense, truncating, disruption, deletion |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | hotspot, amplification, expression (3.0.0 only) |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | hotspot, missense, truncating, disruption, amplification |

The versions that disagree are **Hartwig_AS 5.34 (TSG) against Hartwig_AS 2.0.0, 2.2.0, 2.3.0 and 3.0.0 (ONCO)**. `reportSomaticHotspot` is the only flag every panel sets. ITCC_PEAD carries the old TSG flag set and adds amplification on top, which neither Hartwig TSG nor Hartwig ONCO versions do in that combination.

## Gene class by cancer type

### Adult solid tumours — ONCO and TSG, both real, moderate confidence

The mechanism that reconciles the two readings is published and specific. Activating EphA2 with its ligand ephrin-A1 inhibits chemotactic migration of glioma and prostate cancer cells, whereas EphA2 overexpression promotes migration in a ligand-independent manner that requires Akt phosphorylation of serine 897; the S897A mutation abolishes it, and ephrin-A1 stimulation causes dephosphorylation at that residue. In human astrocytoma, Ser897 phosphorylation correlates with tumour grade and Akt activation [PMID:19573808](https://pubmed.ncbi.nlm.nih.gov/19573808/).

Tumours do not wait for this switch to be thrown by chance. The membrane metalloproteinase MT1-MMP frequently cleaves the ligand-binding domain of EphA2; areas of tumour tissue expressing MT1-MMP show loss of the N-terminal portion of EphA2 and phosphorylation patterns signifying ligand-independent activation, processing promotes ErbB signalling, anchorage-independent growth and migration, and a proteolysis-resistant EphA2 mutant prevents tumorigenesis and metastasis of human xenografts in mice. The paper's title is the summary: proteolysis converts EphA2 from a tumour suppressor to an oncoprotein [PMID:26130649](https://pubmed.ncbi.nlm.nih.gov/26130649/).

**The oncogene side, in human tumours.** Sequencing of lung tumours and cell lines identified a recurrent G391R mutation in the H2170 line and in 2 of 28 squamous cell carcinoma patient samples. It constitutively activates EphA2, raising phosphorylation of Src, cortactin and p130Cas, increasing invasiveness, enlarging focal adhesion area, raising mTOR phosphorylation and improving cell survival from 30% to 55%, with increased sensitivity to rapamycin [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/). This is the only recurrent somatic EPHA2 coding mutation found here that has been functionally characterised in human solid tumours, and it is a gain of function.

**The tumour-suppressor side, in mice.** Deletion of EphA2 markedly enhances susceptibility to DMBA/TPA two-stage skin carcinogenesis: null mice develop tumours with increased frequency and shortened latency, those tumours grow faster and are twice as likely to progress invasively, and haploinsufficiency gives an intermediate phenotype — a textbook tumour suppressor dose-response. Ephrin-A1 suppressed proliferation and inhibited ERK1/2 in wild-type keratinocytes and not in EphA2-null ones [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/).

The same paper contains the detail that most complicates the expression flag: EphA2 was *over-expressed* in those skin tumours relative to surrounding normal skin, exactly as in human cancers, despite being tumour-suppressive in that model — which the authors read as compensatory feedback.

**And a third compartment.** EphA2 loss is not uniformly pro-tumour even in mice. 4T1 mammary tumours transplanted into EphA2-deficient hosts showed decreased tumour volume, microvascular density and lung metastasis [PMID:16166198](https://pubmed.ncbi.nlm.nih.gov/16166198/), and endothelial EphA2 represses the tumour-suppressive angiocrine factor Slit2, whose expression correlates with overall and recurrence-free survival in human breast tumour datasets [PMID:21148069](https://pubmed.ncbi.nlm.nih.gov/21148069/). Losing EphA2 in the epithelium and losing it in the stroma pull in opposite directions.

### Haematological — not reviewed

No panel in this repository lists EPHA2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that EPHA2 has no haematological role.

### Paediatric — ONCO on the evidence; the panel says TSG

The paediatric EPHA2 literature found is not about mutation at all. EphA2 is used as a tumour-associated surface antigen: an EphA2-directed BiTE delivered with an oncolytic adenovirus eradicates primary paediatric high-grade glioma cells and controls tumours in subcutaneous and orthotopic models, and the same study reports that EphA2 expression correlates significantly with worse clinical outcome in these patients [PMID:33963009](https://pubmed.ncbi.nlm.nih.gov/33963009/). EphA2-directed CAR-T cells eliminate established osteosarcoma and Ewing sarcoma tumours in vivo [PMID:32873870](https://pubmed.ncbi.nlm.nih.gov/32873870/).

A gene that is over-expressed, prognostically adverse and worth targeting with an antibody is behaving like an oncogene, not a tumour suppressor. EPHA2 is not among the findings reported for the 961-tumour paediatric pan-cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/), and no paediatric cohort of inactivating EPHA2 mutations was found. The ITCC TSG call has nothing behind it.

## Events

### hotspot — supporting (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- Recurrent activating G391R in H2170 and in 2 of 28 lung squamous cell carcinomas, with constitutive activation, increased invasion and mTOR activation — [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/)

**Refuting**

- None found.

The only flag every panel agrees on is also the best supported. Note what it implies: the characterised hotspot is gain-of-function, which is consistent with the ONCO versions and inconsistent with the TSG framing under which 5.34 and ITCC_PEAD set it.

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- G391R is a recurrent, functionally characterised somatic missense mutation in lung squamous cell carcinoma — [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/)

**Refuting**

- The tumour-suppressor reading that motivated this flag rests on mouse gene disruption, not on human missense data; in that model EphA2 protein was over-expressed in tumours even while loss of the gene accelerated them — [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/)

Set only by the two panels that call EPHA2 a TSG. The flag is reasonable, but the reason it exists does not match the evidence: human EPHA2 missense data point to activation.

### truncating — mixed (low)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- EphA2-null mice show increased frequency, shortened latency and doubled invasive progression of skin tumours, with an intermediate phenotype in heterozygotes — [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/)

**Refuting**

- EphA2-deficient hosts show decreased tumour volume, microvascular density and lung metastasis — [PMID:16166198](https://pubmed.ncbi.nlm.nih.gov/16166198/)
- Endothelial EphA2 represses Slit2, a tumour-suppressive angiocrine factor whose expression predicts better survival in human breast cancer — [PMID:21148069](https://pubmed.ncbi.nlm.nih.gov/21148069/)

Loss of EphA2 is tumour-promoting in the epithelium and tumour-restraining in the stroma. No human cohort reporting recurrent truncating EPHA2 mutations was found, so the direction is `mixed` on model evidence rather than resolved on cohort evidence.

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- EphA2 overexpression promotes migration ligand-independently; Ser897 phosphorylation correlates with astrocytoma grade and Akt activation — [PMID:19573808](https://pubmed.ncbi.nlm.nih.gov/19573808/)
- EphA2 expression correlates significantly with worse clinical outcome in paediatric high-grade glioma — [PMID:33963009](https://pubmed.ncbi.nlm.nih.gov/33963009/)
- The oncogenic, ligand-independent state is identifiable in tumour tissue by loss of the N-terminal portion of the protein — [PMID:26130649](https://pubmed.ncbi.nlm.nih.gov/26130649/)

**Refuting**

- EphA2 was over-expressed in mouse skin tumours despite being tumour-suppressive in that model, which the authors interpret as compensatory feedback — [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/)

High EPHA2 expression is real and prognostically meaningful, but it does not by itself say which EphA2 a tumour has. The flag is worth keeping; the interpretation should say so.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

`EPHA2[Title] AND (amplification[Title] OR copy number[Title])` returns four papers, none about genomic amplification of EPHA2 in cancer. Across this literature EphA2 is over-expressed, not amplified, and the explanations offered for the overexpression are transcriptional or compensatory.

### deletion — untested (low)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

Set only by Hartwig_AS 5.34. No human cohort of recurrent EPHA2 deletion was found; the loss-of-function evidence is a mouse knockout.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No publication on structural disruption of the EPHA2 gene body was found. The irony worth recording: the best-characterised functional disruption of EphA2 is proteolytic, not genomic [PMID:26130649](https://pubmed.ncbi.nlm.nih.gov/26130649/), and no DNA-level flag can see it.

## Evidence against

Searched deliberately in both directions, which for this gene means searching for evidence against each class rather than against driver status. Against ONCO: the mouse knockout and haploinsufficiency data [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/) and the ligand-dependent growth suppression [PMID:19573808](https://pubmed.ncbi.nlm.nih.gov/19573808/). Against TSG: the activating recurrent mutation [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/), the host-deficiency experiments showing EphA2 loss impairs tumour angiogenesis and metastasis [PMID:16166198](https://pubmed.ncbi.nlm.nih.gov/16166198/), the endothelial Slit2 repression [PMID:21148069](https://pubmed.ncbi.nlm.nih.gov/21148069/), and the paediatric target-antigen literature [PMID:33963009](https://pubmed.ncbi.nlm.nih.gov/33963009/), [PMID:32873870](https://pubmed.ncbi.nlm.nih.gov/32873870/).

No publication arguing that EPHA2 is a passenger was found. The gene is not a candidate for the recurrence-artefact problem [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/), since its support is functional rather than a single-cohort significance call — if anything the opposite risk applies, that a statistical mode-of-action classifier fed a mutation spectrum would struggle with a gene whose mode of action is set post-translationally.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | EphA2 mediates ligand-dependent inhibition and ligand-independent promotion of cell migration and invasion via a reciprocal regulatory loop with Akt. *Cancer cell* | 2009 | [PMID:19573808](https://pubmed.ncbi.nlm.nih.gov/19573808/) · [doi](https://doi.org/10.1016/j.ccr.2009.04.009) |
| 2 | Proteolysis of EphA2 Converts It from a Tumor Suppressor to an Oncoprotein. *Cancer research* | 2015 | [PMID:26130649](https://pubmed.ncbi.nlm.nih.gov/26130649/) · [doi](https://doi.org/10.1158/0008-5472.CAN-14-2798) |
| 3 | Disruption of EphA2 receptor tyrosine kinase leads to increased susceptibility to carcinogenesis in mouse skin. *Cancer research* | 2006 | [PMID:16849550](https://pubmed.ncbi.nlm.nih.gov/16849550/) · [doi](https://doi.org/10.1158/0008-5472.CAN-06-0004) |
| 4 | Impaired tumor microenvironment in EphA2-deficient mice inhibits tumor angiogenesis and metastatic progression. *FASEB journal* | 2005 | [PMID:16166198](https://pubmed.ncbi.nlm.nih.gov/16166198/) · [doi](https://doi.org/10.1096/fj.05-4038fje) |
| 5 | EphA2 mutation in lung squamous cell carcinoma promotes increased cell survival, cell invasion, focal adhesions, and mammalian target of rapamycin activation. *The Journal of biological chemistry* | 2010 | [PMID:20360610](https://pubmed.ncbi.nlm.nih.gov/20360610/) · [doi](https://doi.org/10.1074/jbc.M109.075085) |
| 6 | Oncolytic adenovirus and gene therapy with EphA2-BiTE for the treatment of pediatric high-grade gliomas. *Journal for immunotherapy of cancer* | 2021 | [PMID:33963009](https://pubmed.ncbi.nlm.nih.gov/33963009/) · [doi](https://doi.org/10.1136/jitc-2020-001930) |
| 7 | Chimeric Antigen Receptor-modified T cells targeting EphA2 for the immunotherapy of paediatric bone tumours. *Cancer gene therapy* | 2021 | [PMID:32873870](https://pubmed.ncbi.nlm.nih.gov/32873870/) · [doi](https://doi.org/10.1038/s41417-020-00221-4) |
| 8 | Angiocrine factors modulate tumor proliferation and motility through EphA2 repression of Slit2 tumor suppressor function in endothelium. *Cancer research* | 2011 | [PMID:21148069](https://pubmed.ncbi.nlm.nih.gov/21148069/) · [doi](https://doi.org/10.1158/0008-5472.CAN-10-3396) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "EPHA2",
  "hgnc_id": "",
  "aliases": [
    "EphA2"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "contested",
  "summary": "EPHA2 is genuinely both: ligand-bound EphA2 suppresses growth, while ligand-independent EphA2 phosphorylated on Ser897 by Akt promotes migration and invasion, and proteolytic cleavage of the ligand-binding domain switches the receptor from suppressor to oncoprotein. Hartwig reclassified it from TSG (5.34) to ONCO (2.0.0 onwards); on the human somatic evidence the ONCO call is the better-supported one, while the paediatric panel's TSG call is contradicted by the only paediatric EPHA2 literature there is.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "lung squamous cell carcinoma",
        "astrocytoma/glioma",
        "breast carcinoma",
        "cutaneous squamous cell carcinoma (mouse)"
      ],
      "note": "Both classes are supported, and the determinant is activation state rather than tumour type: ligand-dependent activation inhibits migration and suppresses other growth factor receptors, ligand-independent Ser897 phosphorylation promotes it, and MT1-MMP cleavage of the ligand-binding domain converts the receptor from suppressor to oncoprotein in tumour tissue. The human somatic evidence leans oncogenic; the tumour-suppressor evidence is mouse genetic."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists EPHA2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that EPHA2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "paediatric high-grade glioma",
        "osteosarcoma",
        "Ewing sarcoma"
      ],
      "note": "The paediatric EPHA2 literature found is entirely about EphA2 as an over-expressed surface antigen targeted by CAR-T and BiTE therapy, with expression correlating with worse outcome in paediatric high-grade glioma. That is oncogene-like behaviour. No paediatric cohort reporting inactivating EPHA2 mutation was found, so the ITCC TSG call is not supported."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:20360610"
      ],
      "refuting": [],
      "note": "A recurrent G391R mutation was found in the H2170 line and in 2 of 28 lung squamous cell carcinoma patient samples. It is activating: constitutive EphA2 activation with increased phosphorylation of Src, cortactin and p130Cas, increased invasion, larger focal adhesions, raised mTOR phosphorylation and improved survival, with increased sensitivity to rapamycin. Reporting a hotspot is supported; note that the one characterised hotspot is a gain-of-function event, which fits ONCO and not TSG."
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
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:20360610"
      ],
      "refuting": [
        "PMID:16849550"
      ],
      "note": "The missense flag is set only by the two panels that call EPHA2 a TSG (Hartwig_AS 5.34 and ITCC_PEAD), but the only functionally characterised recurrent EPHA2 missense mutation in human tumours is activating. The tumour-suppressor reading of missense rests on mouse gene disruption rather than on human missense data. The flag is defensible; the class it was set under is not."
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
      "confidence": "low",
      "supporting": [
        "PMID:16849550"
      ],
      "refuting": [
        "PMID:16166198",
        "PMID:21148069"
      ],
      "note": "For loss of function: EphA2-null mice develop DMBA/TPA skin tumours with increased frequency, shortened latency and twice the rate of invasive progression, with haploinsufficiency giving an intermediate phenotype. Against: EphA2-deficient host mice show reduced tumour volume, microvascular density and lung metastasis, and endothelial EphA2 represses the tumour-suppressive angiocrine factor Slit2. Loss of EphA2 is therefore tumour-promoting in the epithelium and tumour-restraining in the stroma, and no human cohort of truncating EPHA2 mutations was found."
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
      "note": "No publication on structural disruption of the EPHA2 gene body was found. Worth noting that the best-described functional disruption of EphA2 is post-translational, not genomic: MT1-MMP cleaves the ligand-binding domain in tumour tissue, which no DNA-level flag can detect."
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
      "refuting": [],
      "note": "Set only by Hartwig_AS 5.34, the version that called EPHA2 a TSG. No human cohort reporting recurrent EPHA2 deletion was found; the supporting evidence for loss of function is a mouse knockout, not a copy-number cohort."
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
      "note": "A title search for EPHA2 with amplification or copy number returns four papers, none of them about genomic amplification of EPHA2 in cancer. EphA2 is consistently described as over-expressed rather than amplified, and the mechanism given for that overexpression is transcriptional or compensatory, not copy number."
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
        "PMID:19573808",
        "PMID:33963009",
        "PMID:26130649"
      ],
      "refuting": [
        "PMID:16849550"
      ],
      "note": "For: EphA2 overexpression promotes migration in a ligand-independent manner, Ser897 phosphorylation correlates with astrocytoma grade and Akt activation, EphA2 expression correlates with worse outcome in paediatric high-grade glioma, and the oncogenic state is detectable in tumour tissue by loss of the N-terminal portion of the protein. Against: in the mouse skin model EphA2 was overexpressed in tumours despite having a tumour-suppressive function, and the authors read that overexpression as compensatory feedback. High EPHA2 expression is therefore not self-interpreting; without knowing the activation state it does not establish an oncogenic event."
    }
  ],
  "panel_claims": {
    "gene": "EPHA2",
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
          "hartwig-wgts-panel-2.0.0",
          "hartwig-wgts-panel-2.2.0",
          "hartwig-wgts-panel-2.3.0",
          "hartwig-wgts-panel-3.0.0",
          "hartwig-wgts-panel-5.34"
        ],
        "classes": [
          "onco",
          "tsg"
        ],
        "events": [
          "hotspot",
          "amplification",
          "expression",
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
      "id": "PMID:19573808",
      "type": "publication",
      "title": "EphA2 mediates ligand-dependent inhibition and ligand-independent promotion of cell migration and invasion via a reciprocal regulatory loop with Akt.",
      "journal": "Cancer cell",
      "year": 2009,
      "pmid": "19573808",
      "doi": "10.1016/j.ccr.2009.04.009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19573808/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26130649",
      "type": "publication",
      "title": "Proteolysis of EphA2 Converts It from a Tumor Suppressor to an Oncoprotein.",
      "journal": "Cancer research",
      "year": 2015,
      "pmid": "26130649",
      "doi": "10.1158/0008-5472.CAN-14-2798",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26130649/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16849550",
      "type": "publication",
      "title": "Disruption of EphA2 receptor tyrosine kinase leads to increased susceptibility to carcinogenesis in mouse skin.",
      "journal": "Cancer research",
      "year": 2006,
      "pmid": "16849550",
      "doi": "10.1158/0008-5472.CAN-06-0004",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16849550/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16166198",
      "type": "publication",
      "title": "Impaired tumor microenvironment in EphA2-deficient mice inhibits tumor angiogenesis and metastatic progression.",
      "journal": "FASEB journal : official publication of the Federation of American Societies for Experimental Biology",
      "year": 2005,
      "pmid": "16166198",
      "doi": "10.1096/fj.05-4038fje",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16166198/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20360610",
      "type": "publication",
      "title": "EphA2 mutation in lung squamous cell carcinoma promotes increased cell survival, cell invasion, focal adhesions, and mammalian target of rapamycin activation.",
      "journal": "The Journal of biological chemistry",
      "year": 2010,
      "pmid": "20360610",
      "doi": "10.1074/jbc.M109.075085",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20360610/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:33963009",
      "type": "publication",
      "title": "Oncolytic adenovirus and gene therapy with EphA2-BiTE for the treatment of pediatric high-grade gliomas.",
      "journal": "Journal for immunotherapy of cancer",
      "year": 2021,
      "pmid": "33963009",
      "doi": "10.1136/jitc-2020-001930",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33963009/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:32873870",
      "type": "publication",
      "title": "Chimeric Antigen Receptor-modified T cells targeting EphA2 for the immunotherapy of paediatric bone tumours.",
      "journal": "Cancer gene therapy",
      "year": 2021,
      "pmid": "32873870",
      "doi": "10.1038/s41417-020-00221-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32873870/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21148069",
      "type": "publication",
      "title": "Angiocrine factors modulate tumor proliferation and motility through EphA2 repression of Slit2 tumor suppressor function in endothelium.",
      "journal": "Cancer research",
      "year": 2011,
      "pmid": "21148069",
      "doi": "10.1158/0008-5472.CAN-10-3396",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21148069/",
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
