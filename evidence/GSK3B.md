# GSK3B — evidence as a cancer driver

GSK3B encodes glycogen synthase kinase 3 beta, a constitutively active serine/threonine kinase and the catalytic core of the beta-catenin destruction complex. Two panels in this repository list it as an oncogene (`ONCO`) in adult solid tumours and flag hotspot, missense and amplification; a third lists it as `ONCO` in paediatric cancers with no reportable event at all. The literature does not support that reading. There is no published recurrent somatic hotspot, no published amplification series, and the one piece of direct in vivo evidence runs the other way: a *kinase-inactive* GSK3beta transgene — a loss-of-function allele — is what causes mammary tumours. The oncogenic case for GSK3B is a therapeutic-dependency case built in cell lines and xenografts, not a genomic driver case, and the two should not be confused on a reporting panel. Hartwig appears to have reached the same conclusion already: GSK3B is in panel 5.34 (2024-08-26) and in none of 2.0.0, 2.2.0, 2.3.0 or 3.0.0.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-02 · **Panels listing it:** 3

## Panel claims

`gene_context.py` finds GSK3B in two cancer type groups and three panels. The adult solid call is the substantive one; the paediatric entry asserts a class with no event behind it.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 5.34, TSO500_AS 2.3.0 | ONCO | hotspot, missense, amplification |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | *(none)* |

GSK3B is the only one of the five genes reviewed in this batch that was **dropped** rather than added: it is present in Hartwig_AS 5.34 and absent from every later Hartwig panel. TSO500_AS 2.3.0, which derives from the older content, still carries it.

## Gene class by cancer type

### Adult solid tumours — no class the evidence supports (low confidence); the panels say ONCO

GSK3B's best-characterised cancer-relevant job is tumour-suppressive: it phosphorylates the N-terminus of beta-catenin and targets it for degradation, so losing its activity activates Wnt signalling. That is not a theoretical point. A kinase-inactive GSK3beta transgene expressed in mouse mammary epithelium under an MMTV promoter stabilised beta-catenin, drove it into the nucleus, up-regulated cyclin D1 and produced mammary tumours; the authors' own conclusion is that antagonism of GSK3beta activity is oncogenic and that mutation or pharmacological down-regulation of GSK3beta could promote mammary tumours [PMID:15994955](https://pubmed.ncbi.nlm.nih.gov/15994955/). On that evidence, a somatic GSK3B missense variant of consequence would be a *loss*-of-function allele, which is tumour-suppressor behaviour, not oncogene behaviour.

Set against that is a body of work showing GSK3 is required for the survival of established cancer cells: pharmacological inhibition or RNAi depletion of GSK3beta reduces proliferation and survival of pancreatic cancer cells through NF-kappaB-mediated transcription [PMID:15781615](https://pubmed.ncbi.nlm.nih.gov/15781615/). This is a drug-target argument, not a driver argument — it says nothing about a recurrent somatic event being worth reporting.

No class is assigned here because the evidence does not settle one, and the file says so rather than splitting the difference.

### Haematological — not reviewed

No panel in this repository lists GSK3B in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that GSK3B has no haematological role.

### Paediatric — no class the evidence supports (low confidence); the panel says ONCO

Title-level searches of PubMed for GSK3B with neuroblastoma, medulloblastoma, paediatric or pediatric returned nothing. The ITCC panel's `ONCO` call has no paediatric evidence behind it that this review could find, and the panel flags no reportable event for the gene, so in practice the class carries no consequence.

## Events

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

PubMed title searches for GSK3B with *mutation* return a single paper in the whole database, and it is a negative screen (below). No publication describing a recurrent somatic GSK3B hotspot position in any tumour type was found. `untested` rather than `refuting`: nobody has reported one, and nobody has published a well-powered study looking for one either.

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- A kinase-dead GSK3beta allele is sufficient to cause mammary tumours in vivo, so a missense variant that inactivates the kinase is functionally consequential. *Cancer Research* 2005 — [PMID:15994955](https://pubmed.ncbi.nlm.nih.gov/15994955/)

**Refuting**

- Direct sequencing of the functional domains of GSK3B in 14 pituitary adenomas selected for abnormal nuclear CTNNB1 accumulation — the setting where a GSK3B mutation would be most expected — found no significant genetic alteration. *Journal of Neuro-Oncology* 2005 — [PMID:15981102](https://pubmed.ncbi.nlm.nih.gov/15981102/)

Both sides are cited because they answer different questions. A GSK3B missense variant that kills kinase activity is biologically meaningful; GSK3B missense variants are nevertheless not something tumours are observed to acquire. The screen that looked is small (n=14) and old, which is why confidence is low rather than moderate. Critically, the one functional result points at loss of function, so even a reportable missense would not be evidence of an oncogene.

### amplification — untested (low)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

No published series of focal GSK3B amplification in any tumour type was found. The closest result is an expression finding, not a copy-number one: in 10 paired primary and metastatic triple-negative breast cancers, GSK3B was among eight genes described as over-expressed in recurrent disease [PMID:30665374](https://pubmed.ncbi.nlm.nih.gov/30665374/). Ten pairs is not a basis for an amplification flag, and over-expression is a different event from focal amplification. The panels do not set `reportHighExpression` for GSK3B, so this finding supports nothing that is actually flagged.

## Evidence against

Searched deliberately. PubMed title searches were run for GSK3B with *mutation*, *amplification*, *cancer* and *pan-cancer*, and for glycogen synthase kinase-3 with *tumor suppressor*; the gene was also checked against the standard significance-artefact argument, that long, late-replicating and highly expressed genes reach significance spuriously [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). GSK3B does not fail that test so much as never take it — there is no single-cohort recurrence claim to test, because no cohort nominates it.

The genuine negative findings are two: the only published GSK3B mutation screen found no mutations in the tumours most likely to carry them (PMID:15981102), and the only in vivo genetic model points to loss of function, not gain (PMID:15994955). Neither amounts to positive evidence that GSK3B is a passenger, which is why the verdict is `insufficient` and not `refuted`.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Kinase-inactive glycogen synthase kinase 3beta promotes Wnt signaling and mammary tumorigenesis *Cancer Research* | 2005 | [PMID:15994955](https://pubmed.ncbi.nlm.nih.gov/15994955/) · [doi](https://doi.org/10.1158/0008-5472.CAN-05-1021) |
| 2 | Infrequent mutation of APC, AXIN1, and GSK3B in human pituitary adenomas with abnormal accumulation of CTNNB1 *Journal of Neuro-Oncology* | 2005 | [PMID:15981102](https://pubmed.ncbi.nlm.nih.gov/15981102/) · [doi](https://doi.org/10.1007/s11060-004-4597-3) |
| 3 | Glycogen synthase kinase-3beta participates in nuclear factor kappaB-mediated gene transcription and cell survival in pancreatic cancer cells *Cancer Research* | 2005 | [PMID:15781615](https://pubmed.ncbi.nlm.nih.gov/15781615/) · [doi](https://doi.org/10.1158/0008-5472.CAN-04-3642) |
| 4 | Glycogen synthase kinase 3 in MLL leukaemia maintenance and targeted therapy *Nature* | 2008 | [PMID:18806775](https://pubmed.ncbi.nlm.nih.gov/18806775/) · [doi](https://doi.org/10.1038/nature07284) |
| 5 | CCNE1 amplification is associated with poor prognosis in patients with triple negative breast cancer *BMC Cancer* | 2019 | [PMID:30665374](https://pubmed.ncbi.nlm.nih.gov/30665374/) · [doi](https://doi.org/10.1186/s12885-019-5290-4) |
| 6 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "GSK3B",
  "hgnc_id": "HGNC:4617",
  "aliases": [
    "GSK-3beta",
    "GSK3 beta"
  ],
  "generated": "2026-12-02",
  "verdict": "insufficient",
  "summary": "No published evidence supports GSK3B as a somatically mutated or amplified driver in adult solid tumours: there is no recurrent hotspot, no amplification series, and the only in vivo genetic model shows that a kinase-INACTIVE GSK3beta allele causes tumours. The panels' ONCO call points the wrong way, and Hartwig has already dropped the gene after panel 5.34.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Recorded as the panels' class, not as a class the evidence supports: the only in vivo genetic evidence found is that a kinase-inactive (loss-of-function) GSK3beta allele drives mammary tumours, which is tumour-suppressor behaviour, and no somatic driver event has been published."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists GSK3B in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that GSK3B has no haematological role."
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
      "note": "Recorded as the ITCC panel's class; title-level searches found no paediatric cancer literature on GSK3B at all, and the panel flags no reportable event behind the class."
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
      "note": "No publication describing a recurrent somatic GSK3B hotspot in any tumour type was found; equally, no adequately powered study has looked."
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
        "PMID:15994955"
      ],
      "refuting": [
        "PMID:15981102"
      ],
      "note": "A kinase-dead GSK3beta allele causes mammary tumours in vivo, so an inactivating missense would be consequential - but the one published mutation screen, in the tumours most likely to carry such a variant, found none. Either way the mechanism is loss of function, not activation."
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
      "note": "No published series of focal GSK3B amplification was found; the nearest result is over-expression in 10 paired triple-negative breast cancers, which is a different event and far too small to support a flag."
    }
  ],
  "panel_claims": {
    "gene": "GSK3B",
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
        "events": []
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
          "hotspot",
          "missense",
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
        "events": []
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:15994955",
      "type": "publication",
      "title": "Kinase-inactive glycogen synthase kinase 3beta promotes Wnt signaling and mammary tumorigenesis.",
      "journal": "Cancer research",
      "year": 2005,
      "pmid": "15994955",
      "doi": "10.1158/0008-5472.CAN-05-1021",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15994955/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15981102",
      "type": "publication",
      "title": "Infrequent mutation of APC, AXIN1, and GSK3B in human pituitary adenomas with abnormal accumulation of CTNNB1.",
      "journal": "Journal of neuro-oncology",
      "year": 2005,
      "pmid": "15981102",
      "doi": "10.1007/s11060-004-4597-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15981102/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:15781615",
      "type": "publication",
      "title": "Glycogen synthase kinase-3beta participates in nuclear factor kappaB-mediated gene transcription and cell survival in pancreatic cancer cells.",
      "journal": "Cancer research",
      "year": 2005,
      "pmid": "15781615",
      "doi": "10.1158/0008-5472.CAN-04-3642",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15781615/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18806775",
      "type": "publication",
      "title": "Glycogen synthase kinase 3 in MLL leukaemia maintenance and targeted therapy.",
      "journal": "Nature",
      "year": 2008,
      "pmid": "18806775",
      "doi": "10.1038/nature07284",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18806775/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:30665374",
      "type": "publication",
      "title": "CCNE1 amplification is associated with poor prognosis in patients with triple negative breast cancer.",
      "journal": "BMC cancer",
      "year": 2019,
      "pmid": "30665374",
      "doi": "10.1186/s12885-019-5290-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30665374/",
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
