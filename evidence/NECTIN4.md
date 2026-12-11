# NECTIN4 — evidence as a cancer driver

NECTIN4 (nectin cell adhesion molecule 4, formerly PVRL4, also nectin-4 and the measles virus epithelial receptor) encodes a surface adhesion molecule at 1q23.3. It is the antigen targeted by enfortumab vedotin, an antibody–drug conjugate approved for metastatic urothelial carcinoma, and that is overwhelmingly why it would be carried at all. It is not *only* a biomarker, though — unlike MSLN, NECTIN4 has real oncogene evidence behind it: it was pulled out of a gain-of-function screen for anchorage-independent proliferation, solid tumours carry copy-number gains and some focal amplifications of the locus, and transformation of breast cancer cells depends on it. Adult solid reporting flags `amplification`, which that work supports, and the latest revision adds `expression`, which the enfortumab vedotin literature supports strongly. Paediatric reporting adds `deletion` under an ONCO call, which is the one event here with nothing behind it — and which is ironic, because NECTIN4 *loss* is a clinically meaningful event in adults, just not as a driver.

**Verdict:** `emerging` · **Reviewed:** 2026-12-03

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

### Adult solid tumours — ONCO (moderate confidence)

The oncogene evidence is one strong study rather than a literature. A gain-of-function screen for genes enabling proliferation independently of matrix anchorage identified PVRL4/nectin-4; it promotes anchorage independence by driving cell-to-cell attachment and matrix-independent integrin β4/SHP-2/c-Src activation; solid tumours frequently show copy-number gains of the locus and some show focal amplifications; transformation of breast cancer cells was dependent on PVRL4; and growth of orthotopically implanted tumours in vivo was inhibited by monoclonal antibodies blocking PVRL4-driven cell-to-cell attachment [PMID:23682311](https://pubmed.ncbi.nlm.nih.gov/23682311/). Screen, mechanism, dependency, copy-number correlate and an in vivo intervention — that is a complete oncogene argument, and it is why NECTIN4 is treated differently here from a pure surface-antigen target.

The caveat is replication. A single 2013 paper from one group carries the mechanistic weight. NECTIN4 does not appear among the drivers reported for the metastatic whole-genome cohort [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/), and no independent cohort establishing NECTIN4 amplification as a significantly recurrent driver event was found. `emerging` rather than `likely` is the honest whole-gene verdict for that reason.

Separately and much more firmly, nectin-4 is a drug target. Enfortumab vedotin prolonged overall survival against investigator-chosen chemotherapy in 608 patients with platinum- and checkpoint-inhibitor-pretreated locally advanced or metastatic urothelial carcinoma (median OS 12.88 vs 8.97 months, HR 0.70, 95% CI 0.56–0.89, P = 0.001) [PMID:33577729](https://pubmed.ncbi.nlm.nih.gov/33577729/). Note that EV-301 did **not** select patients by NECTIN4 status — ubiquitous expression in urothelial carcinoma was assumed.

### Haematological — not reviewed

No panel in this repository lists NECTIN4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NECTIN4 has no haematological role.

### Paediatric — class carried over, untested (low confidence)

No paediatric evidence was found for NECTIN4 in either direction. NECTIN4 is not among the 149 putative driver genes reported across 961 childhood, adolescent and young-adult tumours [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/), and a title search for nectin-4 with paediatric terms (rhabdomyosarcoma, neuroblastoma, Wilms) returned nothing testing it as a driver in those diseases. The paediatric call appears to be the adult call carried across, and it has acquired an extra event on the way.

## Events

### expression — supporting (high)

Groups: adult_solid

**Supporting**

- NECTIN4 expression is heterogeneous across molecular subtypes of bladder cancer (seven cohorts, 1,915 specimens), enriched in luminal subtypes, and is **both necessary and sufficient** for enfortumab vedotin sensitivity; downregulating it produces EV resistance. *Clin Cancer Res* 2021 — [PMID:34108177](https://pubmed.ncbi.nlm.nih.gov/34108177/)
- Membranous nectin-4 protein decreases significantly during metastatic spread (137 matched primary/metastasis pairs; 39.4% of metastases lacked membranous expression), and in a 47-patient EV-treated cohort, absent or weak membranous expression was associated with significantly shortened progression-free survival on EV. The authors argue the receptor status should be determined, ideally in a metastatic lesion, before EV is started. *Clin Cancer Res* 2023 — [PMID:36534531](https://pubmed.ncbi.nlm.nih.gov/36534531/)
- Enfortumab vedotin prolonged overall survival versus chemotherapy in 608 patients with pretreated advanced urothelial carcinoma. *N Engl J Med* 2021 — [PMID:33577729](https://pubmed.ncbi.nlm.nih.gov/33577729/)

**Refuting**

- None found.

This is the best-supported event for this gene anywhere here, and it is reported in exactly one revision, the latest adult solid one. The argument is unusually clean: expression level is causally tied to response to an approved drug in both directions — restoring it confers sensitivity, losing it confers resistance — and the loss happens preferentially in metastases, which is precisely the material adult solid reporting is applied to.

Two caveats a curator should carry. First, the clinical measurements above are membrane protein immunohistochemistry (H-score), while `expression` is an RNA call; the two were not cross-calibrated in anything found here. Second, EV-301 enrolled without NECTIN4 selection and EV is licensed without a companion diagnostic, so reporting the result is at present a refinement of standard practice rather than a requirement of it — the case for doing so is made by [PMID:36534531](https://pubmed.ncbi.nlm.nih.gov/36534531/) and the accompanying commentary [PMID:36749325](https://pubmed.ncbi.nlm.nih.gov/36749325/), not by regulatory label.

### amplification — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- PVRL4/NECTIN4 was identified in a gain-of-function screen for anchorage-independent proliferation; solid tumours frequently have copy-number gains of the locus and some have focal amplifications; breast cancer cell transformation is PVRL4-dependent and orthotopic tumour growth was inhibited by blocking antibodies. *eLife* 2013 — [PMID:23682311](https://pubmed.ncbi.nlm.nih.gov/23682311/)

**Refuting**

- None found.

The flag is supportable in adult solid tumours, with two honest limits. It rests on one paper, whose copy-number statement is an observation across public solid-tumour data rather than a significance analysis that nominates NECTIN4 as a driver; no independent replication was found; and NECTIN4 is absent from the metastatic driver results [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/). The paediatric half of this flag is untested — no study of NECTIN4 copy number in any childhood tumour was found — and the direction recorded here reflects the adult evidence only.

A practical point worth more than the driver question: in urothelial carcinoma, amplification is not the useful NECTIN4 readout. What predicts response is how much nectin-4 protein sits in the membrane of the lesion being treated [PMID:34108177](https://pubmed.ncbi.nlm.nih.gov/34108177/), [PMID:36534531](https://pubmed.ncbi.nlm.nih.gov/36534531/). A panel that reports NECTIN4 amplification but not NECTIN4 expression is reporting the less informative of the two.

### deletion — untested (moderate)

Groups: paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Reported in paediatric cancers only, and only, it appears, as a side-effect of listing the gene. No study reporting recurrent homozygous NECTIN4 deletion as a driver event in any tumour, adult or paediatric, was found, and a deletion flag sits oddly under `likelihoodType=ONCO` for a gene whose published oncogenic mechanism is increased dosage and adhesion-driven signalling.

There is a real twist, and it argues for keeping a loss-of-NECTIN4 readout in adults for an entirely different reason: loss of membranous nectin-4 during metastatic spread is frequent and predicts failure of enfortumab vedotin [PMID:36534531](https://pubmed.ncbi.nlm.nih.gov/36534531/). That is a negative-predictive biomarker, not a driver event, and the measurement that matters is protein or expression rather than genomic deletion. The distinction is worth stating because `deletion` under ONCO would, if it ever fired, be interpreted as neither.

## Evidence against

Searched deliberately. Nothing arguing that NECTIN4 is a passenger, an artefact, or wrongly classified was found. The searches run were: `PVRL4[Title]` (20 articles, all consistent with the adhesion/oncogene/receptor literature); `Nectin-4[Title] AND enfortumab vedotin[Title] AND resistance[Title]` (3 articles, all about expression loss as a resistance mechanism rather than against the target); `Nectin-4[Title]` with paediatric terms (15 articles, none testing driver status in childhood tumours). The empty refuting column for expression and amplification therefore means "checked and nothing found", not "not looked at".

The genuine weaknesses in this file are not refutations but gaps: single-source functional evidence for the driver claim, no paediatric data of any kind, and no cross-calibration between RNA and protein measurements of the thing that actually predicts benefit.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | A role for PVRL4-driven cell-cell interactions in tumorigenesis. *eLife* | 2013 | [PMID:23682311](https://pubmed.ncbi.nlm.nih.gov/23682311/) · [doi](https://doi.org/10.7554/eLife.00358) |
| 2 | Heterogeneity in NECTIN4 Expression Across Molecular Subtypes of Urothelial Cancer Mediates Sensitivity to Enfortumab Vedotin. *Clin Cancer Res* | 2021 | [PMID:34108177](https://pubmed.ncbi.nlm.nih.gov/34108177/) · [doi](https://doi.org/10.1158/1078-0432.CCR-20-4175) |
| 3 | Membranous NECTIN-4 Expression Frequently Decreases during Metastatic Spread of Urothelial Carcinoma and Is Associated with Enfortumab Vedotin Resistance. *Clin Cancer Res* | 2023 | [PMID:36534531](https://pubmed.ncbi.nlm.nih.gov/36534531/) · [doi](https://doi.org/10.1158/1078-0432.CCR-22-1764) |
| 4 | Scratching the Surface: NECTIN-4 as a Surrogate for Enfortumab Vedotin Resistance. *Clin Cancer Res* | 2023 | [PMID:36749325](https://pubmed.ncbi.nlm.nih.gov/36749325/) · [doi](https://doi.org/10.1158/1078-0432.CCR-22-3882) |
| 5 | Enfortumab Vedotin in Previously Treated Advanced Urothelial Carcinoma. *N Engl J Med* | 2021 | [PMID:33577729](https://pubmed.ncbi.nlm.nih.gov/33577729/) · [doi](https://doi.org/10.1056/NEJMoa2035807) |
| 6 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 7 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NECTIN4",
  "hgnc_id": "",
  "aliases": [
    "PVRL4",
    "nectin-4",
    "PRR4",
    "LNIR",
    "EDSS1"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "emerging",
  "summary": "NECTIN4 (PVRL4) has genuine but single-source oncogene evidence — it came out of a gain-of-function screen for anchorage-independent growth, solid tumours show copy-number gain and some focal amplification of the locus, and breast cancer cell transformation depends on it — so the ONCO call and amplification are defensible though unreplicated. Its far stronger claim is as the enfortumab vedotin target: nectin-4 membrane expression is necessary and sufficient for response and is frequently lost in metastases, which makes the expression event added in the latest adult solid revision the best-evidenced claim about this gene, and the paediatric deletion event the one with nothing behind it.",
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
        "urothelial carcinoma",
        "breast carcinoma"
      ],
      "note": "A gain-of-function screen identified PVRL4/nectin-4 as conferring anchorage-independent proliferation through cell-to-cell attachment and matrix-independent integrin beta-4/SHP-2/c-Src activation; solid tumours frequently show copy-number gains of the locus with some focal amplifications; breast cancer cell transformation was PVRL4-dependent and orthotopic tumour growth was blocked by anti-PVRL4 antibodies. That is a complete oncogene argument but rests on one 2013 study, and NECTIN4 is not among the drivers reported for the metastatic whole-genome cohort. Confidence is moderate for that reason, not because the mechanism is doubtful."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NECTIN4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NECTIN4 has no haematological role."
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
      "note": "No paediatric evidence was found in either direction. NECTIN4 is absent from the 149 putative driver genes reported across 961 childhood, adolescent and young-adult tumours, and title searches pairing nectin-4 or PVRL4 with paediatric tumour types returned nothing testing driver status. The paediatric class looks like the adult call carried across, with an extra deletion event added on the way."
    }
  ],
  "events": [
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:34108177",
        "PMID:36534531",
        "PMID:33577729"
      ],
      "refuting": [],
      "note": "The best-supported event for this gene anywhere here, and reported in the latest adult solid revision only: NECTIN4 expression is heterogeneous across bladder cancer subtypes in seven cohorts and 1,915 specimens, enriched in luminal subtypes, and is both necessary and sufficient for enfortumab vedotin sensitivity, with downregulation producing resistance. Membranous nectin-4 protein decreases significantly during metastatic spread, absent in 39.4 percent of metastases, and absent or weak expression predicted significantly shortened progression-free survival on EV. Two caveats: the clinical measurements are membrane protein IHC rather than RNA, and EV-301 enrolled without NECTIN4 selection, so the report refines standard practice rather than being required by it."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:23682311"
      ],
      "refuting": [],
      "note": "Supportable in adult solid tumours on one paper, with limits worth stating: its copy-number statement is an observation across public solid-tumour data rather than a significance analysis nominating NECTIN4 as a driver, no independent replication was found, and NECTIN4 is absent from the metastatic driver results. The paediatric half of the event is untested; the direction recorded reflects the adult evidence only. In urothelial carcinoma, amplification is in any case the less informative readout — what predicts enfortumab vedotin benefit is membrane protein abundance in the treated lesion."
    },
    {
      "event": "deletion",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Reported in paediatric cancers only. No study reporting recurrent homozygous NECTIN4 deletion as a driver event in any tumour was found, and the flag sits oddly under likelihoodType=ONCO for a gene whose published mechanism is increased dosage and adhesion-driven signalling. There is a real twist in the opposite direction: loss of membranous nectin-4 during metastatic spread is frequent and predicts enfortumab vedotin failure in adults, but that is a negative predictive biomarker measured as protein, not a genomic deletion and not a driver event."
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
      "id": "PMID:23682311",
      "type": "publication",
      "title": "A role for PVRL4-driven cell-cell interactions in tumorigenesis.",
      "journal": "eLife",
      "year": 2013,
      "pmid": "23682311",
      "doi": "10.7554/eLife.00358",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23682311/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:34108177",
      "type": "publication",
      "title": "Heterogeneity in NECTIN4 Expression Across Molecular Subtypes of Urothelial Cancer Mediates Sensitivity to Enfortumab Vedotin.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2021,
      "pmid": "34108177",
      "doi": "10.1158/1078-0432.CCR-20-4175",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34108177/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:36534531",
      "type": "publication",
      "title": "Membranous NECTIN-4 Expression Frequently Decreases during Metastatic Spread of Urothelial Carcinoma and Is Associated with Enfortumab Vedotin Resistance.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2023,
      "pmid": "36534531",
      "doi": "10.1158/1078-0432.CCR-22-1764",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36534531/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:36749325",
      "type": "publication",
      "title": "Scratching the Surface: NECTIN-4 as a Surrogate for Enfortumab Vedotin Resistance.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2023,
      "pmid": "36749325",
      "doi": "10.1158/1078-0432.CCR-22-3882",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36749325/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:33577729",
      "type": "publication",
      "title": "Enfortumab Vedotin in Previously Treated Advanced Urothelial Carcinoma.",
      "journal": "The New England journal of medicine",
      "year": 2021,
      "pmid": "33577729",
      "doi": "10.1056/NEJMoa2035807",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33577729/",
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
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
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
