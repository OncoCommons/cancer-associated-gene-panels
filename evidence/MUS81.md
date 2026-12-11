# MUS81 — evidence as a cancer driver

MUS81 encodes the catalytic subunit of the MUS81-EME1/EME2 structure-specific endonuclease, which resolves Holliday junctions and cleaves stalled and collapsed replication forks. The gene is heavily studied and almost all of that study is mechanistic rather than oncogenic; a 2021 review calls it a "fence-sitter in cancer" precisely because its loss can both protect and endanger the genome [PMID:33791310](https://pubmed.ncbi.nlm.nih.gov/33791310/). MUS81 is listed as a TSG in adult solid tumours with all seven event types on. The one piece of human cancer genetics behind that is a whole-exome study of patients with breast and thyroid cancer and a family history of both, which prioritised MUS81 c.1292G>A (p.R431H), confirmed it in four relatives across two families, and showed that the variant destabilises the protein and impairs the DNA damage response [PMID:32443704](https://pubmed.ncbi.nlm.nih.gov/32443704/). That is a candidate-gene report, not an established predisposition gene, and it has not been replicated. Everything else is either cell biology or preclinical pharmacology: MUS81 rescues forks in BRCA2-deficient cells [PMID:29038425](https://pubmed.ncbi.nlm.nih.gov/29038425/), its inhibition enhances talazoparib in gastric cancer models [PMID:35480096](https://pubmed.ncbi.nlm.nih.gov/35480096/), and its expression tracks olaparib sensitivity in castration-resistant prostate cancer lines [PMID:35910852](https://pubmed.ncbi.nlm.nih.gov/35910852/).

**Verdict:** `insufficient` · **Reviewed:** 2026-12-08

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

### Adult solid tumours — germline candidate only, low confidence; no somatic class supported

Nothing in the adult solid literature reports MUS81 as recurrently mutated, amplified or deleted in a tumour cohort. What exists is one germline study. Patients with breast and/or thyroid cancer and a family history of both were whole-exome sequenced; after variant prioritisation MUS81 c.1292G>A (p.R431H) was the most frequent candidate (25%) and was confirmed in four relatives from two families. The variant protein showed lower expression in carrier tumours than in wild-type breast tumours and normal tissue, and in cell models induced protein instability and impaired the DNA damage response [PMID:32443704](https://pubmed.ncbi.nlm.nih.gov/32443704/). The authors present MUS81 as a novel candidate, which is the right register for it.

The remaining cancer-adjacent work is functional and does not support a class. Mus81 interacts with p53 in DNA damage responses [PMID:17875692](https://pubmed.ncbi.nlm.nih.gov/17875692/); MUS81 rescues reversed forks degraded by MRE11 and EXO1 in BRCA2-deficient cells [PMID:29038425](https://pubmed.ncbi.nlm.nih.gov/29038425/); MUS81 inhibition enhances talazoparib efficacy in gastric cancer models by impairing ATR/CHK1 signalling [PMID:35480096](https://pubmed.ncbi.nlm.nih.gov/35480096/); and MUS81 expression mediates olaparib sensitivity in castration-resistant prostate cancer models [PMID:35910852](https://pubmed.ncbi.nlm.nih.gov/35910852/). These are reasons to think MUS81 might one day become a therapy-relevant gene, but no drug targets it in an approved or trialled indication and no biomarker based on it selects treatment, so no `treatment` class is recorded.

CIViC holds a MUS81 feature record with two variants and a single evidence item, and the gene is absent from the OncoKB curated gene list — consistent with a gene that is interesting to DNA repair biology and not yet established in cancer genetics.

### Haematological — not reviewed

Not reviewed. No panel in this repository lists MUS81 in this group, so there was no claim to test, and no dedicated haematological search was run. The general searches returned no leukaemia or lymphoma cohort study of MUS81, but that is incidental rather than a result.

### Paediatric — not reviewed

Not reviewed. No panel here lists MUS81 for paediatric tumours. The one paediatric paper surfaced by the general searches combines CHK1 and MUS81 inhibition against replication-stress resistance in high-risk neuroblastoma, which is a drug-combination study in models and says nothing about whether MUS81 is altered in paediatric tumours.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent somatic MUS81 hotspot has been reported in any tumour type.

**Refuting**

- None found. No cohort has sequenced MUS81 and reported an absence of hotspots.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None somatic. The only functionally characterised MUS81 missense variant, p.R431H, is a germline allele reported in two families ([PMID:32443704](https://pubmed.ncbi.nlm.nih.gov/32443704/)).

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No truncating MUS81 variant has been reported in a tumour cohort.

**Refuting**

- None found.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No structural disruption of the MUS81 gene body has been reported in cancer.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal MUS81 amplification has been reported.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent homozygous MUS81 deletion has been reported.

**Refuting**

- None found.

### germline — supporting (low)

Groups: adult_solid

**Supporting**

- Whole-exome sequencing of patients with breast and/or thyroid cancer and a family history of both prioritised MUS81 c.1292G>A (p.R431H); it was confirmed in four relatives from two families, showed reduced protein in carrier tumours, and induced protein instability and impaired DNA damage response in cell models ([PMID:32443704](https://pubmed.ncbi.nlm.nih.gov/32443704/)).

**Refuting**

- None found, but no replication was found either: no second cohort has tested MUS81 as a predisposition gene, and the variant was also genotyped in a healthy population in the same study rather than being absent from controls.

## Evidence against

Searched for refutation and found silence rather than argument: `(RBL2 OR MCPH1 OR MUS81 OR RIF1 OR PARG) AND (passenger[Title] OR false positive[Title] OR not a driver[Title])` returns nothing, and no paper has tested MUS81 as a predisposition gene and failed to confirm it. The empty column here means nobody has gone back to the claim, which for a 2020 single-family candidate gene is itself a reason for caution.

The strongest argument against the panel row is structural rather than bibliographic. Six of the seven flagged event types are somatic, and the entire human evidence base for MUS81 in cancer is one germline variant. Separately, the field's own summary of MUS81 is that its role is bidirectional — the "fence-sitter" framing [PMID:33791310](https://pubmed.ncbi.nlm.nih.gov/33791310/) — because MUS81 activity both resolves toxic recombination intermediates and generates double-strand breaks at stalled forks. A gene whose loss is protective in some contexts and damaging in others is a poor fit for a single TSG label.

The mode-of-action check is worth recording: MUS81 depletion is repeatedly used to *sensitise* tumour cells to PARP inhibitors and chemotherapy [PMID:35480096](https://pubmed.ncbi.nlm.nih.gov/35480096/), [PMID:35910852](https://pubmed.ncbi.nlm.nih.gov/35910852/), [PMID:25364260](https://pubmed.ncbi.nlm.nih.gov/25364260/), which is the opposite of the resistance phenotype seen when a true PARP-inhibitor-resistance gene is lost. If MUS81 ever earns a place on a panel it is more likely to be as a therapy-response gene than as a tumour suppressor, and that case has not yet been made in patients.

## Sources

Publications resolved through PubMed (NCBI E-utilities `esearch`, `esummary` and `efetch`) on 2026-12-08; titles, journals, years and DOIs are as the API returned them. Database resources were read on the same date and their content can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Germline Mutation in MUS81 Resulting in Impaired Protein Stability is Associated with Familial Breast and Thyroid Cancer. *Cancers* | 2020 | [PMID:32443704](https://pubmed.ncbi.nlm.nih.gov/32443704/) · [doi](https://doi.org/10.3390/cancers12051289) |
| 2 | Human MUS81: A Fence-Sitter in Cancer. *Frontiers in cell and developmental biology* | 2021 | [PMID:33791310](https://pubmed.ncbi.nlm.nih.gov/33791310/) · [doi](https://doi.org/10.3389/fcell.2021.657305) |
| 3 | Functional interplay of p53 and Mus81 in DNA damage responses and cancer. *Cancer research* | 2007 | [PMID:17875692](https://pubmed.ncbi.nlm.nih.gov/17875692/) · [doi](https://doi.org/10.1158/0008-5472.CAN-07-1161) |
| 4 | MRE11 and EXO1 nucleases degrade reversed forks and elicit MUS81-dependent fork rescue in BRCA2-deficient cells. *Nature communications* | 2017 | [PMID:29038425](https://pubmed.ncbi.nlm.nih.gov/29038425/) · [doi](https://doi.org/10.1038/s41467-017-01180-5) |
| 5 | MUS81 Inhibition Enhances the Anticancer Efficacy of Talazoparib by Impairing ATR/CHK1 Signaling Pathway in Gastric Cancer. *Frontiers in oncology* | 2022 | [PMID:35480096](https://pubmed.ncbi.nlm.nih.gov/35480096/) · [doi](https://doi.org/10.3389/fonc.2022.844135) |
| 6 | Expression of MUS81 Mediates the Sensitivity of Castration-Resistant Prostate Cancer to Olaparib. *Journal of immunology research* | 2022 | [PMID:35910852](https://pubmed.ncbi.nlm.nih.gov/35910852/) · [doi](https://doi.org/10.1155/2022/4065580) |
| 7 | Inhibition of Mus81 by siRNA enhances sensitivity to 5-FU in breast carcinoma cell lines. *OncoTargets and therapy* | 2014 | [PMID:25364260](https://pubmed.ncbi.nlm.nih.gov/25364260/) · [doi](https://doi.org/10.2147/OTT.S64339) |
| 8 | OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and MUS81 is not one of them. | 2026 | [link](https://www.oncokb.org/api/v1/utils/allCuratedGenes) |
| 9 | CIViC feature record for MUS81 — two variants and one evidence item, read 2026-12-08 | 2026 | [link](https://civicdb.org/features/15315) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MUS81",
  "hgnc_id": "HGNC:29814",
  "aliases": [
    "SLX3"
  ],
  "aliases_source": "NCBI Gene GeneID:80198 (E-utilities esummary, otheraliases field), read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "insufficient",
  "summary": "MUS81 is a structure-specific endonuclease with a very large DNA-repair literature and almost no cancer-genetics literature. The only human genetic evidence is a single unreplicated study reporting a germline missense variant (p.R431H) segregating in two families with breast and thyroid cancer; no cohort reports recurrent somatic MUS81 mutation, amplification or deletion, so none of the panel's somatic flags is supported.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "breast",
        "thyroid"
      ],
      "note": "The only human cancer-genetic evidence for MUS81 is one whole-exome study that prioritised a germline missense variant, p.R431H, confirmed it in four relatives across two breast-and-thyroid cancer families, and showed it destabilises the protein and impairs the DNA damage response. The class is recorded to make that claim visible, at low confidence: it is a single unreplicated candidate-gene report, the variant is present in healthy controls at non-trivial frequency, and no somatic driver evidence exists for this gene in any tumour type."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists MUS81 in this group and the haematological literature was not reviewed as a separate question. The general MUS81 searches surfaced no haematological cohort study, but that is not the same as a dedicated search."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists MUS81 in this group and the paediatric literature was not reviewed. The one paediatric-adjacent paper surfaced is a preclinical study combining CHK1 and MUS81 inhibition in high-risk neuroblastoma, which is pharmacology rather than evidence of a driver role."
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
      "refuting": [],
      "note": "No recurrent somatic MUS81 hotspot has been reported. The one recurrent MUS81 variant in the literature, p.R431H, is germline and was found by family-based prioritisation rather than by somatic recurrence. The flag is untested."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No somatic MUS81 missense variant has been reported as recurrent or functionally characterised in a tumour. The functionally characterised p.R431H allele is germline, so it belongs to the germline row rather than this one. The somatic missense flag is untested."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No nonsense, frameshift or splice variant of MUS81 has been reported in a tumour series. The flag follows from the TSG label rather than from data."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reports structural disruption of MUS81 in tumours. The flag is untested."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent focal amplification of MUS81 has been reported in any tumour type. MUS81 lies at 11q13.1, adjacent to a region that is amplified in several cancers, so any future copy-number signal would need to be separated from the neighbouring CCND1 amplicon before it could be attributed to this gene."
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
      "note": "No recurrent homozygous deletion of MUS81 has been reported in any tumour type. The flag is untested."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:32443704"
      ],
      "refuting": [],
      "note": "A single whole-exome study supports a germline role, with family segregation and functional characterisation of the candidate variant. It has not been replicated in any other cohort and the variant is present in healthy individuals, so the confidence is low. Blanket germline reporting adds nothing to this."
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
      "id": "PMID:32443704",
      "type": "publication",
      "title": "Germline Mutation in MUS81 Resulting in Impaired Protein Stability is Associated with Familial Breast and Thyroid Cancer.",
      "journal": "Cancers",
      "year": 2020,
      "pmid": "32443704",
      "doi": "10.3390/cancers12051289",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32443704/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33791310",
      "type": "publication",
      "title": "Human MUS81: A Fence-Sitter in Cancer.",
      "journal": "Frontiers in cell and developmental biology",
      "year": 2021,
      "pmid": "33791310",
      "doi": "10.3389/fcell.2021.657305",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33791310/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:17875692",
      "type": "publication",
      "title": "Functional interplay of p53 and Mus81 in DNA damage responses and cancer.",
      "journal": "Cancer research",
      "year": 2007,
      "pmid": "17875692",
      "doi": "10.1158/0008-5472.CAN-07-1161",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17875692/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29038425",
      "type": "publication",
      "title": "MRE11 and EXO1 nucleases degrade reversed forks and elicit MUS81-dependent fork rescue in BRCA2-deficient cells.",
      "journal": "Nature communications",
      "year": 2017,
      "pmid": "29038425",
      "doi": "10.1038/s41467-017-01180-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29038425/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35480096",
      "type": "publication",
      "title": "MUS81 Inhibition Enhances the Anticancer Efficacy of Talazoparib by Impairing ATR/CHK1 Signaling Pathway in Gastric Cancer.",
      "journal": "Frontiers in oncology",
      "year": 2022,
      "pmid": "35480096",
      "doi": "10.3389/fonc.2022.844135",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35480096/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35910852",
      "type": "publication",
      "title": "Expression of MUS81 Mediates the Sensitivity of Castration-Resistant Prostate Cancer to Olaparib.",
      "journal": "Journal of immunology research",
      "year": 2022,
      "pmid": "35910852",
      "doi": "10.1155/2022/4065580",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35910852/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25364260",
      "type": "publication",
      "title": "Inhibition of Mus81 by siRNA enhances sensitivity to 5-FU in breast carcinoma cell lines.",
      "journal": "OncoTargets and therapy",
      "year": 2014,
      "pmid": "25364260",
      "doi": "10.2147/OTT.S64339",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25364260/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:oncokb-cancer-gene-list",
      "type": "database",
      "title": "OncoKB Cancer Gene List, retrieved through the allCuratedGenes API endpoint: 1155 curated genes, and MUS81 is not one of them.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/api/v1/utils/allCuratedGenes",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:civic-MUS81",
      "type": "database",
      "title": "CIViC feature record for MUS81 — two variants and one evidence item, read 2026-12-08",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/features/15315",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
