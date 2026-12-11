# AURKB — evidence as a cancer driver

AURKB (aurora kinase B, HGNC:11390, 17p13.1) is the catalytic subunit of the
chromosomal passenger complex, which corrects kinetochore–microtubule attachments
and drives cytokinesis. The received calls disagree in the most basic
way: **TSG** in one adult solid setting, **ONCO** plus germline reporting in
another, and **ONCO** with six event types in paediatric disease. None of
those calls survives contact with the literature, because the AURKB literature
contains almost no mutation data at all. What it contains is (a) a large body of
overexpression and knockdown work in cell lines, and (b) a genuine clinical
development programme: barasertib (AZD1152) reached randomised phase 2 in elderly
AML with a significantly higher response rate than low-dose cytarabine
([PMID:23605952](https://pubmed.ncbi.nlm.nih.gov/23605952/)), and AZD2811 reached
phase 1 in advanced solid tumours
([PMID:36871042](https://pubmed.ncbi.nlm.nih.gov/36871042/)). The honest reading
is a gene that is cancer-associated as a **therapeutic target** and not a
driver, which is exactly the case the `treatment` class exists for — and the
case on which the verdict here is `established`, since the therapeutic claim
is the whole claim. The one
finding to weigh against the oncogene framing is that high AURKB
expression was associated with *improved* overall survival in resected gastric
cancer ([PMID:21475871](https://pubmed.ncbi.nlm.nih.gov/21475871/)).

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 5 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — treatment (target), low confidence — neither TSG nor ONCO is supported

Searched for mutational driver evidence first and found none. `AURKB[Title] AND
(amplification OR mutation OR driver)[Title]` returns eight records, of which the
only cancer-genomic one is a single case report of co-amplified AURKA and AURKB in
an immunodeficiency-associated Burkitt lymphoma; the rest are yeast genetics,
oocyte biology and infertility screening. The large AURKB cancer literature —
41 records for `AURKB[Title] AND (cancer OR tumor OR tumour)[Title]` — is almost
entirely expression-level: AURKB is reported to promote proliferation, metastasis
or drug resistance in gastric, bladder, colorectal, liver and lung cancer cell
lines. That is mechanism, not a driver call, and it does not support reporting a
hotspot, a truncating variant or a deletion in a patient's tumour.

What *is* supported is a therapeutic role of the **target** kind. AZD2811, a
selective AURKB inhibitor, completed first-in-human dose escalation in 51
patients with advanced solid tumours, defined a recommended phase 2 dose of
500 mg with G-CSF support, and produced one partial response and 23 cases of
stable disease ([PMID:36871042](https://pubmed.ncbi.nlm.nih.gov/36871042/)); BI 831266 ran a separate phase 1 dose escalation in
advanced solid tumours ([PMID:25529193](https://pubmed.ncbi.nlm.nih.gov/25529193/)). Confidence is **low** because no solid
tumour trial has shown efficacy and no biomarker selects patients — the gene is a
target, not yet a selection biomarker. Against the oncogene reading specifically:
in 100 resected gastric cancers, high AURKB mRNA was higher in early-stage
disease and high BubR1 and/or AURKB expression predicted *improved* overall
survival ([PMID:21475871](https://pubmed.ncbi.nlm.nih.gov/21475871/)).

### Haematological — treatment (target and resistance determinant), moderate confidence

No panel in this repository lists AURKB in the haematological group, but the
group was reviewed anyway, and it holds the strongest evidence in the file.
Barasertib (AZD1152) ran a phase 1/2 study in advanced AML, establishing an MTD
of 1200 mg and a 25% haematological response rate ([PMID:21976672](https://pubmed.ncbi.nlm.nih.gov/21976672/)), and then a
randomised phase 2 against low-dose cytarabine in patients aged 60 and over, where
the objective complete response rate was **35.4% versus 11.5%** (difference 23.9%,
95% CI 2.7–39.9%, P < .05), with median overall survival 8.2 versus 4.5 months in
a study not sized to compare survival ([PMID:23605952](https://pubmed.ncbi.nlm.nih.gov/23605952/)). That is a target-kind
`treatment` role supported by a randomised comparison, which is more than most
genes on these panels can show.

A second, distinct haematological role is as a **resistance determinant**: a
meta-analysis of B-ALL expression data found AURKB overexpressed in relapsed
disease, where it restrains glucocorticoid signalling by phosphorylating
EHMT1/2, and AURKB inhibition potentiated glucocorticoid cytotoxicity in relapsed
patient samples ([PMID:30733284](https://pubmed.ncbi.nlm.nih.gov/30733284/)). Neither finding is a driver claim — no recurrent
AURKB mutation or focal amplification is reported in AML or ALL — so the class is
`treatment` alone.

### Paediatric — treatment (target), low confidence — the ONCO call is not supported

The paediatric evidence is preclinical and target-shaped. A combined siRNA and
small-molecule screen across neuroblastoma cell lines found barasertib the most
discriminating compound for MYCN-amplified lines, with MYCN-amplified/TP53
wild-type lines sensitive at low nanomolar concentrations and xenograft
regression on treatment ([PMID:26497213](https://pubmed.ncbi.nlm.nih.gov/26497213/)); an earlier systems-level analysis of
neuroblastoma tumour-initiating cells had nominated AURKB as a drug target
([PMID:20651058](https://pubmed.ncbi.nlm.nih.gov/20651058/)); and AURKB inhibition induces apoptosis and ferroptosis in
rhabdomyosarcoma models ([PMID:39927464](https://pubmed.ncbi.nlm.nih.gov/39927464/)).

None of that is evidence for the six event types reported in this group. No paediatric cohort
reports recurrent AURKB point mutation, amplification or deletion, and the
dependency described is on *wild-type* AURKB in a MYCN-amplified background —
i.e. the biomarker that selects is MYCN, not AURKB. Reporting an AURKB hotspot,
truncating variant or deletion in a paediatric tumour has no published basis;
reporting MYCN amplification and considering an Aurora B inhibitor does.

## Events

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

`(AURKB OR aurora B)[Title] AND (amplification OR mutation OR driver)[Title]`
returns eight records and none describes a recurrent somatic hotspot in human
tumours.

### missense — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

A missense variant in AURKB has no published interpretation in a tumour
context, so a report would have to be rendered as a variant of unknown
significance.

### truncating — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Mechanistically this flag points the wrong way: the entire development
programme for AURKB consists of drugs designed to *remove* AURKB activity from
tumour cells ([PMID:36871042](https://pubmed.ncbi.nlm.nih.gov/36871042/), [PMID:23605952](https://pubmed.ncbi.nlm.nih.gov/23605952/)), so a tumour that had truncated AURKB
itself would be an odd object.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

AURKB sits at 17p13.1, close to TP53; a curator should be alert that
copy-number signal in this region is dominated by 17p *loss* in many tumour
types rather than by focal AURKB gain.

### deletion — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

### germline — untested (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

A germline polymorphism study in triple-negative breast cancer reported
AURKA/AURKB polymorphisms associated with survival on taxane chemotherapy, but
that is a pharmacogenomic-style association in a treated cohort, not a
predisposition finding, and it was not pursued here as a germline driver
claim.

## Evidence against

Searched deliberately. `AURKB[Title] AND (passenger OR artefact OR reappraisal
OR "not a driver")[Title]` returns nothing — but for this gene the absence of a
refutation is unremarkable, because there is no driver claim in the literature to
refute. The relevant negative finding is the absence itself: across 41
cancer-titled AURKB papers and eight mutation/amplification-titled ones, not one
is a cohort establishing a recurrent somatic AURKB alteration.

One genuine counter-result to the oncogene framing was found and is worth
recording: in 100 consecutively resected gastric cancers, AURKB mRNA was higher
in *earlier*-stage disease, and high BubR1 and/or AURKB expression was an
independent predictor of **improved** overall survival in stage II–III patients
([PMID:21475871](https://pubmed.ncbi.nlm.nih.gov/21475871/)). A gene whose overexpression marks better outcome is a poor fit for
an ONCO likelihoodType derived from expression.

Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is cited here for the opposite reason to usual: AURKB
has no recurrence claim that needs testing against it. The risk with AURKB is not
a frequency artefact but a **mode-of-action inference** — a classifier that reads
"highly expressed in tumours, kinase, mitotic" as ONCO, and a separate one that
reads an uninformative mutation distribution as TSG. The two panels here landed on
opposite answers from the same empty evidence base, which is itself the finding.

**Aliases searched.** NCBI Gene GeneID:9212 lists AIK2, AIM-1, AIM1, ARK-2, ARK2, AurB, IPL1, PPP1R48,
STK-1, STK12 and STK5; "Aurora B" and "Aurora-B" were added from the titles
PubMed returned, and all searches above were repeated under them. AIM1 is a
known hazard: it is also the approved symbol of an unrelated crystallin-family
gene on chromosome 6, and IPL1 is the budding-yeast orthologue.

| Alias | Searched | Yield |
| --- | --- | --- |
| Aurora B / aurora kinase B | `aurora kinase B[Title] AND inhibitor[Title]`, `aurora B[Title] AND mutation[Title]` | 15 + 8 records; the inhibitor-development literature cited above. No driver cohort. |
| AIM1 | checked, not cited | Hits belong to the unrelated AIM1 crystallin-family gene on 6q21. Discarded. |
| IPL1 | `IPL1[Title]` | Budding-yeast genetics for the orthologous kinase; no human cancer cohort. |
| STK12 / STK5 / ARK2 / AIK2 | searched | Nothing beyond the papers already found under AURKB. |
| PPP1R48 | `PPP1R48[Title]` | Nothing. |

## Sources

Every publication below was resolved through PubMed E-utilities on 2026-12-08 and its title, journal, year and DOI copied from the API response.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Safety, tolerability, and pharmacokinetics of Aurora kinase B inhibitor AZD2811: a phase 1 dose-finding study in patients with advanced solid tumours. *British journal of cancer* | 2023 | [PMID:36871042](https://pubmed.ncbi.nlm.nih.gov/36871042/) · [doi](https://doi.org/10.1038/s41416-023-02185-2) |
| 2 | A phase 1 dose escalation study of BI 831266, an inhibitor of Aurora kinase B, in patients with advanced solid tumors. *Investigational new drugs* | 2015 | [PMID:25529193](https://pubmed.ncbi.nlm.nih.gov/25529193/) · [doi](https://doi.org/10.1007/s10637-014-0201-7) |
| 3 | Phase 1/2 study to assess the safety, efficacy, and pharmacokinetics of barasertib (AZD1152) in patients with advanced acute myeloid leukemia. *Blood* | 2011 | [PMID:21976672](https://pubmed.ncbi.nlm.nih.gov/21976672/) · [doi](https://doi.org/10.1182/blood-2011-07-366930) |
| 4 | Stage I of a phase 2 study assessing the efficacy, safety, and tolerability of barasertib (AZD1152) versus low-dose cytosine arabinoside in elderly patients with acute myeloid leukemia. *Cancer* | 2013 | [PMID:23605952](https://pubmed.ncbi.nlm.nih.gov/23605952/) · [doi](https://doi.org/10.1002/cncr.28113) |
| 5 | Aurora B kinase is a potent and selective target in MYCN-driven neuroblastoma. *Oncotarget* | 2015 | [PMID:26497213](https://pubmed.ncbi.nlm.nih.gov/26497213/) · [doi](https://doi.org/10.18632/oncotarget.6208) |
| 6 | System-level analysis of neuroblastoma tumor-initiating cells implicates AURKB as a novel drug target for neuroblastoma. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2010 | [PMID:20651058](https://pubmed.ncbi.nlm.nih.gov/20651058/) · [doi](https://doi.org/10.1158/1078-0432.CCR-10-0627) |
| 7 | AURKB inhibition induces rhabdomyosarcoma apoptosis and ferroptosis through NPM1/SP1/ACSL5 axis. *JCI insight* | 2025 | [PMID:39927464](https://pubmed.ncbi.nlm.nih.gov/39927464/) · [doi](https://doi.org/10.1172/jci.insight.182429) |
| 8 | Relapse-associated AURKB blunts the glucocorticoid sensitivity of B cell acute lymphoblastic leukemia. *Proceedings of the National Academy of Sciences of the United States of America* | 2019 | [PMID:30733284](https://pubmed.ncbi.nlm.nih.gov/30733284/) · [doi](https://doi.org/10.1073/pnas.1816254116) |
| 9 | BubR1 and AURKB overexpression are associated with a favorable prognosis in gastric cancer. *Molecular medicine reports* | 2009 | [PMID:21475871](https://pubmed.ncbi.nlm.nih.gov/21475871/) · [doi](https://doi.org/10.3892/mmr_00000142) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AURKB",
  "hgnc_id": "HGNC:11390",
  "aliases": [
    "AIK2",
    "AIM-1",
    "AIM1",
    "ARK-2",
    "ARK2",
    "AurB",
    "IPL1",
    "PPP1R48",
    "STK-1",
    "STK12",
    "STK5",
    "Aurora B",
    "Aurora-B"
  ],
  "aliases_source": "NCBI Gene GeneID:9212, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "No published cohort establishes AURKB as a mutational driver in any setting: the literature is overexpression biology and inhibitor development, not recurrent mutation, amplification or deletion. AURKB is nevertheless cancer-associated as a drug target — barasertib produced a 35% response rate versus 11.5% for low-dose cytarabine in a randomised phase 2 in elderly AML — so the class recorded is `treatment`, not `onco` or `tsg`.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "advanced solid tumours (AZD2811 phase 1)"
      ],
      "note": "A therapeutic target of the target kind, with two phase 1 inhibitor studies and no efficacy signal beyond stable disease; neither the TSG call nor the ONCO call is supported by any mutation, copy-number or germline cohort, and high AURKB expression predicted better survival in gastric cancer."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "relapsed B-cell acute lymphoblastic leukaemia"
      ],
      "note": "Reviewed although no panel here lists AURKB in this group: barasertib beat low-dose cytarabine on response rate in a randomised phase 2 in elderly AML (target kind), and AURKB overexpression blunts glucocorticoid sensitivity in relapsed B-ALL (resistance-determinant kind), with no driver evidence either way."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "MYCN-amplified neuroblastoma",
        "rhabdomyosarcoma"
      ],
      "note": "Preclinical target-kind evidence only, and the selecting biomarker in that work is MYCN amplification rather than any AURKB alteration, so the paediatric ONCO call and its six events have no published basis."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic AURKB hotspot has been published in any tumour type. The only AURKB mutation-screening literature found is in reproductive medicine and model organisms, not cancer cohorts. Flagged by all three panels and tested by none."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reports recurrent somatic AURKB missense variants as cancer drivers. Mutations of AURKB described in the literature are engineered (for example SUMOylation-site substitutions in oocytes), not tumour-derived. The flag is unsupported rather than contradicted."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "Nothing in the literature supports loss of function of AURKB as a tumour-promoting event, and the TSG classification that raises this event has no cohort behind it. AURKB loss of function is the mechanism inhibitors exploit therapeutically, which is the opposite of a tumour-suppressor reading. No publication tests truncating AURKB variants in human tumours either way."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting structural disruption of AURKB in a human tumour was found under the symbol or any alias. Confidence is low because the search space for structural events is poorly covered by title-restricted queries. The flag has no support and no contradiction."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "The only AURKB amplification reports found are a single Burkitt lymphoma case report of co-amplified AURKA/AURKB and a case of segmental MLL amplification with high AURKA/AURKB expression. Neither establishes AURKB amplification as a recurrent driver event, and no cohort study was found. The flag is untested rather than refuted."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study reports homozygous deletion of AURKB as a driver event. AURKB is required for cytokinesis, so complete loss is expected to be poorly tolerated by a dividing cell, which makes a recurrent homozygous deletion biologically unlikely. Nothing was found that tests the claim directly."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cancer predisposition syndrome or germline risk association has been published for AURKB. The one germline-flavoured AURKB study found is a mutation screen in patients with reproductive problems, which is not a cancer phenotype, so the claim is unsupported."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 5 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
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
      "detail": "not in COSMIC CGC v99 per the OncoKB mirror",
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
      "status": "listed",
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:36871042",
      "type": "publication",
      "title": "Safety, tolerability, and pharmacokinetics of Aurora kinase B inhibitor AZD2811: a phase 1 dose-finding study in patients with advanced solid tumours.",
      "journal": "British journal of cancer",
      "year": 2023,
      "pmid": "36871042",
      "doi": "10.1038/s41416-023-02185-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36871042/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25529193",
      "type": "publication",
      "title": "A phase 1 dose escalation study of BI 831266, an inhibitor of Aurora kinase B, in patients with advanced solid tumors.",
      "journal": "Investigational new drugs",
      "year": 2015,
      "pmid": "25529193",
      "doi": "10.1007/s10637-014-0201-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25529193/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21976672",
      "type": "publication",
      "title": "Phase 1/2 study to assess the safety, efficacy, and pharmacokinetics of barasertib (AZD1152) in patients with advanced acute myeloid leukemia.",
      "journal": "Blood",
      "year": 2011,
      "pmid": "21976672",
      "doi": "10.1182/blood-2011-07-366930",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21976672/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23605952",
      "type": "publication",
      "title": "Stage I of a phase 2 study assessing the efficacy, safety, and tolerability of barasertib (AZD1152) versus low-dose cytosine arabinoside in elderly patients with acute myeloid leukemia.",
      "journal": "Cancer",
      "year": 2013,
      "pmid": "23605952",
      "doi": "10.1002/cncr.28113",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23605952/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26497213",
      "type": "publication",
      "title": "Aurora B kinase is a potent and selective target in MYCN-driven neuroblastoma.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "26497213",
      "doi": "10.18632/oncotarget.6208",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26497213/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20651058",
      "type": "publication",
      "title": "System-level analysis of neuroblastoma tumor-initiating cells implicates AURKB as a novel drug target for neuroblastoma.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2010,
      "pmid": "20651058",
      "doi": "10.1158/1078-0432.CCR-10-0627",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20651058/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39927464",
      "type": "publication",
      "title": "AURKB inhibition induces rhabdomyosarcoma apoptosis and ferroptosis through NPM1/SP1/ACSL5 axis.",
      "journal": "JCI insight",
      "year": 2025,
      "pmid": "39927464",
      "doi": "10.1172/jci.insight.182429",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39927464/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30733284",
      "type": "publication",
      "title": "Relapse-associated AURKB blunts the glucocorticoid sensitivity of B cell acute lymphoblastic leukemia.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2019,
      "pmid": "30733284",
      "doi": "10.1073/pnas.1816254116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30733284/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21475871",
      "type": "publication",
      "title": "BubR1 and AURKB overexpression are associated with a favorable prognosis in gastric cancer.",
      "journal": "Molecular medicine reports",
      "year": 2009,
      "pmid": "21475871",
      "doi": "10.3892/mmr_00000142",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21475871/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    }
  ]
}
```
