# EPOR — evidence as a cancer driver

EPOR encodes the erythropoietin receptor. It is a real and well-characterised cancer gene, but in leukaemia: rearrangements that truncate its cytoplasmic tail produce a hyperactive receptor and cause B-cell acute lymphoblastic leukaemia in mice. Four Hartwig adult solid panels list EPOR as a tumour suppressor with a single flag, `reportNonsense`. That call has the mechanism backwards — EPOR truncation is a gain of function, which is precisely why it was first described in a congenital polycythemia, a disease of too much signalling. The ITCC paediatric panel calls it ONCO, which is right, and then attaches four more flags that nothing supports.

**Verdict:** `established` · **Reviewed:** 2026-12-02, haematological section added 2026-12-07 · **Panels listing it:** 5

## Panel claims

`gene_context.py` reports that the panels do not agree on this gene's class, and the split runs along the group boundary.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | TSG | truncating (`reportNonsense` only) |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification, deletion |

EPOR is absent from Hartwig_AS 5.34, from TSO500_AS 2.3.0, and — the omission that matters most — from the IntOGen haematological panel.

## Gene class by cancer type

### Haematological — ONCO, germline and treatment (high confidence)

This is the gene's main literature and it is the strongest evidence in the file. Genomic profiling of 1,725 patients with precursor B-cell ALL, with detailed analysis of 154 Ph-like cases, placed EPOR rearrangement among the recurrent kinase-activating lesions that define Philadelphia chromosome-like ALL — a subtype rising from 10% of children with standard-risk ALL to 27% of young adults and carrying a poor outcome — and found EPOR- and JAK2-rearranged leukaemic cells sensitive to ruxolitinib [PMID:25207766](https://pubmed.ncbi.nlm.nih.gov/25207766/). The lesion does two things at once. It juxtaposes EPOR to an immunoglobulin locus, classically as t(14;19)(q32;p13.1) with IGH, so a B-cell enhancer drives a receptor that has no business being expressed there, and in the same stroke it truncates the cytoplasmic tail; the result is deregulated EPOR expression, hypersensitivity to erythropoietin and heightened JAK-STAT activation [PMID:26859458](https://pubmed.ncbi.nlm.nih.gov/26859458/). It is not a paediatric-only lesion and it is not a mild one: in a series of six patients with IGH/EPOR B-ALL the median age was 39, four of six reached complete remission, all relapsed, and five died with a median survival of 12 months [PMID:24030742](https://pubmed.ncbi.nlm.nih.gov/24030742/).

**Truncation here is gain of function, not loss, and the mechanism has been settled for thirty years.** The phosphatase SH-PTP1 (SHP-1) docks on the phosphorylated receptor at Y429 and inactivates JAK2; receptors lacking Y429 cannot bind it, and cells expressing them are hypersensitive to EPO with prolonged JAK2 autophosphorylation [PMID:7889566](https://pubmed.ncbi.nlm.nih.gov/7889566/). That is the domain a truncation removes. A germline nonsense variant predicted to remove the 70 C-terminal amino acids cosegregated with erythrocytosis in all 29 affected members of a large kindred and in no unaffected member or control [PMID:8506290](https://pubmed.ncbi.nlm.nih.gov/8506290/), and cells engineered to express wild-type and familial-erythrocytosis receptors together are hypersensitive to EPO-stimulated proliferation and JAK2/STAT5 activation — the truncated allele is dominant over the intact one, which is the opposite of how a lost tumour suppressor behaves [PMID:10498627](https://pubmed.ncbi.nlm.nih.gov/10498627/). Some frameshifts add a second activating mechanism on top, a novel C-terminal peptide that increases receptor dimerisation, stability and surface localisation [PMID:29269524](https://pubmed.ncbi.nlm.nih.gov/29269524/). A classifier that reads "EPOR nonsense" as loss of function has the sign inverted, in the haematological setting as much as in the adult solid one.

Beyond ALL, the gene reappears as a copy-number lesion in myeloid disease. Sequencing of 121 acute erythroid leukaemias found gains and amplifications of EPOR/JAK2 at high frequency in TP53-mutated cases, in 10 of 13 pure erythroid leukaemias, associated with a very poor prognosis even against other TP53-mutated AEL and with sensitivity to ruxolitinib in vitro and in xenografts [PMID:35839275](https://pubmed.ncbi.nlm.nih.gov/35839275/); a seven-patient series of TP53-mutated MDS and AML with complex karyotypes describes the same focal EPOR and JAK2 amplification, as homogeneously staining regions [PMID:42568049](https://pubmed.ncbi.nlm.nih.gov/42568049/). This cuts across the `amplification` event below, which was written against the paediatric panel's flag and is left as it stands; in the haematological setting EPOR amplification is not untested.

In MPN the honest answer is that EPOR is the scaffold rather than the driver. JAK2 V617F cannot transform haematopoietic cells to growth-factor independence without coexpression of a homodimeric type I cytokine receptor, and EPOR mutations that impair EPO-mediated JAK2 or STAT5 activation also impair V617F-mediated transformation, which is why the mutation produces myeloid and not lymphoid disease [PMID:16365288](https://pubmed.ncbi.nlm.nih.gov/16365288/). Inherited EPOR variation may modify that risk: a gain-of-function EPOR allele was identified in one large family with JAK2 V617F-positive polycythaemia vera and essential thrombocythaemia [PMID:35355248](https://pubmed.ncbi.nlm.nih.gov/35355248/). That is a single family and should be read as a lead, not a predisposition gene call. The germline class is carried here mostly by a quieter clinical use: an EPOR truncation is what tells you an erythrocytosis is inherited and benign rather than polycythaemia vera.

**On `treatment`, the claim is narrow and worth stating exactly.** EPOR rearrangement status selects who gets a JAK inhibitor added to chemotherapy: EPOR-rearranged cells were ruxolitinib-sensitive in the defining cohort [PMID:25207766](https://pubmed.ncbi.nlm.nih.gov/25207766/), ruxolitinib and ponatinib were active against EPOR-rearranged Ph-like ALL in patient-derived models [PMID:34196168](https://pubmed.ncbi.nlm.nih.gov/34196168/), and treated patients are now reported [PMID:41020996](https://pubmed.ncbi.nlm.nih.gov/41020996/). That is a selection biomarker, supported preclinically and at case level rather than by a randomised trial. It is **not** the ESA argument: erythropoiesis-stimulating agents act on the EPOR protein, but no EPOR genotype or rearrangement status decides who receives one, so the ESA literature does not support a `treatment` class and is not being used to.

Searched and empty: no driver-level EPOR literature was found in lymphoma or in myeloma — what exists there is surface-receptor expression work and ESA supportive-care trials — and in MDS outside the TP53-mutated amplified cases above, EPOR appears only in expression studies.

### Paediatric — ONCO (high confidence)

This is where the evidence is, and it is strong. Four different rearrangements of EPOR were described in Philadelphia chromosome-like ALL. All of them truncate the cytoplasmic tail of EPOR at residues similar to those mutated in primary familial congenital polycythemia, preserving the proximal tyrosine essential for receptor activation and removing the distal regulatory residues. The consequences were deregulated EPOR expression, hypersensitivity to erythropoietin stimulation and heightened JAK-STAT activation; expressing truncated EPOR in mouse B cell progenitors induced ALL in vivo; and human leukaemic cells carrying the rearrangements were sensitive to JAK-STAT inhibition [PMID:26859458](https://pubmed.ncbi.nlm.nih.gov/26859458/).

Recurrence, a mechanism, an animal model and a therapeutic consequence — all four legs. The gain-of-function interpretation is not new either. A heterozygous frameshift in EPOR truncating the last 64 amino acids was shown in 1995 to segregate with primary familial polycythemia, with patients' erythroid colonies larger and more EPO-sensitive, and Ba/F3 cells expressing the mutant receptor more EPO-sensitive than those expressing wild type [PMID:7795221](https://pubmed.ncbi.nlm.nih.gov/7795221/). Truncating the C terminus of EPOR has been known to *activate* the receptor for three decades.

Note that EPOR is not among the findings reported for the 961-tumour paediatric solid and brain tumour landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/); the paediatric evidence is leukaemia evidence.

### Adult solid tumours — the panels say TSG; nothing supports that, and the live question is a different one

No publication was found in which loss of EPOR function drives a solid tumour. The question that has actually been argued in the literature is whether EPOR signalling is oncogenic in solid tumours, and it arose from oncology trials in which the erythropoiesis-stimulating agent arm did worse.

**For.** EPO induced PI3K/AKT and MAPK activation in human breast cancer cell lines; EPOR knockdown abrogated growth, induced apoptosis through Bim, reduced invasiveness and downregulated MYC; and in a xenotransplantation model designed to simulate ESA therapy, EPOR knockdown markedly reduced tumour growth [PMID:28418910](https://pubmed.ncbi.nlm.nih.gov/28418910/). In 144 patients with locally advanced head and neck squamous cell carcinoma, absence of EPO-R expression was independently associated with improved overall survival [PMID:23700207](https://pubmed.ncbi.nlm.nih.gov/23700207/).

**Against.** EpoR mRNA was low in 209 human cell lines representing 16 tumour types relative to ESA-responsive controls; 54 of 61 lines had fewer than 100 EpoR dimers per cell against 10,000–100,000 in positive controls; the lines with the highest levels showed no ESA-induced receptor activation, with no increase in phosphorylation of STAT5, AKT, ERK or S6RP; and EpoR knockdown did not affect viability in two lines previously reported to express functional EpoR [PMID:20124514](https://pubmed.ncbi.nlm.nih.gov/20124514/). The authors note explicitly that earlier supporting work often used unvalidated reagents.

That study was performed at Amgen, which manufactures the agents whose safety was in question. The conflict is worth stating; the methods are nonetheless the most thorough on the question.

Whichever way that argument settles, it does not produce a tumour suppressor. The class recorded here for adult solid tumours is `onco` with low confidence, meaning contested-and-probably-not-relevant, and the gap from the panels' `tsg` is the point of this file.

## Events

### truncating — mixed (high)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- Four EPOR rearrangements truncating the cytoplasmic tail in Ph-like ALL, causing EPO hypersensitivity, JAK-STAT activation and ALL in mice — [PMID:26859458](https://pubmed.ncbi.nlm.nih.gov/26859458/)
- A germline frameshift truncating the last 64 amino acids of EPOR segregates with primary familial polycythemia and increases erythroid progenitor sensitivity to EPO — [PMID:7795221](https://pubmed.ncbi.nlm.nih.gov/7795221/)

**Refuting**

- No functional EpoR detectable in 209 human tumour cell lines across 16 tumour types; no ESA-induced receptor activation in the highest-expressing lines — [PMID:20124514](https://pubmed.ncbi.nlm.nih.gov/20124514/)

`mixed` because the same event is well supported in one group and unsupported in the other. The sentence the maintainers need is this: **EPOR truncation is activating.** `reportNonsense` under `likelihoodType=TSG` is not a marginal call, it is the wrong sign.

### disruption — supporting (high)

Flags: `reportDisruption` · Groups: paediatric

**Supporting**

- The EPOR driver event in Ph-like ALL is a structural rearrangement, described in four distinct forms — [PMID:26859458](https://pubmed.ncbi.nlm.nih.gov/26859458/)

**Refuting**

- None found.

The best-supported flag on any panel for this gene, and only the paediatric panel sets it. An adult panel that sets `reportNonsense` alone cannot see the event that actually defines EPOR as a cancer gene.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: paediatric

**Supporting / Refuting**

- None found either way.

There is no published EPOR hotspot residue in cancer. What recurs is the region at which the tail is lost, reached by rearrangement rather than substitution.

### missense — untested (low)

Flags: `reportMissense` · Groups: paediatric

**Supporting / Refuting**

- None found either way in cancer.

EPOR missense mutations are published, but as germline causes of congenital erythrocytosis — a benign erythroid phenotype, not a malignancy [PMID:27982410](https://pubmed.ncbi.nlm.nih.gov/27982410/). No cancer cohort reporting recurrent somatic EPOR missense was found.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: paediatric

**Supporting / Refuting**

- None found either way.

Raised EPOR levels in ALL come from rearrangement to an immunoglobulin locus and consequent deregulated expression, not from copy-number gain.

### deletion — untested (moderate)

Flags: `reportDeletion` · Groups: paediatric

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent EPOR deletion in cancer was found, and a deletion call is hard to reconcile with a gene whose driver mechanism is receptor hyperactivation.

## Evidence against

Searched deliberately, and in this case the refuting evidence is the better-developed half of the literature. The thorough negative study of EpoR in solid tumours is cited above [PMID:20124514](https://pubmed.ncbi.nlm.nih.gov/20124514/), with its authorship noted. For the TSG claim specifically, no publication supporting it was found at all: EPOR with `amplification`, `deletion`, `hotspot` and `missense` in the title returns four papers, all about congenital erythrocytosis; EPOR with `carcinoma`, `breast cancer` or `solid tumors` returns the ESA debate, not a somatic mutation cohort.

The gene is not a candidate for the recurrence-artefact problem [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) in its leukaemia setting, where the evidence is functional and includes an animal model. For the adult solid setting the artefact argument does not even apply, because no recurrence claim was found to test.

## Sources

Resolved through PubMed on 2026-12-02, and rows 10-21 on 2026-12-07 for the haematological review; titles, journals, years and DOIs are as the API returned them. PMID:7795221 predates DOI assignment for that journal and the API returned none, so the PubMed link is the only identifier given; the same is true of PMID:10498627. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Truncating Erythropoietin Receptor Rearrangements in Acute Lymphoblastic Leukemia. *Cancer cell* | 2016 | [PMID:26859458](https://pubmed.ncbi.nlm.nih.gov/26859458/) · [doi](https://doi.org/10.1016/j.ccell.2015.12.013) |
| 2 | Primary familial polycythemia: a frameshift mutation in the erythropoietin receptor gene and increased sensitivity of erythroid progenitors to erythropoietin. *Blood* | 1995 | [PMID:7795221](https://pubmed.ncbi.nlm.nih.gov/7795221/) |
| 3 | Absence of functional EpoR expression in human tumor cell lines. *Blood* | 2010 | [PMID:20124514](https://pubmed.ncbi.nlm.nih.gov/20124514/) · [doi](https://doi.org/10.1182/blood-2009-10-248674) |
| 4 | Erythropoietin drives breast cancer progression by activation of its receptor EPOR. *Oncotarget* | 2017 | [PMID:28418910](https://pubmed.ncbi.nlm.nih.gov/28418910/) · [doi](https://doi.org/10.18632/oncotarget.16368) |
| 5 | Prognosis of patients with locally advanced squamous cell carcinoma of the head and neck. Impact of tumor cell expression of EPO and EPO-R. *Strahlentherapie und Onkologie* | 2013 | [PMID:23700207](https://pubmed.ncbi.nlm.nih.gov/23700207/) · [doi](https://doi.org/10.1007/s00066-013-0320-7) |
| 6 | Two novel missense mutations in EPOR gene causes erythrocytosis in two unrelated patients. *British journal of haematology* | 2018 | [PMID:27982410](https://pubmed.ncbi.nlm.nih.gov/27982410/) · [doi](https://doi.org/10.1111/bjh.14486) |
| 7 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 8 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | Targetable kinase-activating lesions in Ph-like acute lymphoblastic leukemia. *The New England journal of medicine* | 2014 | [PMID:25207766](https://pubmed.ncbi.nlm.nih.gov/25207766/) · [doi](https://doi.org/10.1056/NEJMoa1403088) |
| 11 | B acute lymphoblastic leukemia with t(14;19)(q32;p13.1) involving IGH/EPOR: a clinically aggressive subset of disease. *Modern pathology* | 2014 | [PMID:24030742](https://pubmed.ncbi.nlm.nih.gov/24030742/) · [doi](https://doi.org/10.1038/modpathol.2013.149) |
| 12 | Specific recruitment of SH-PTP1 to the erythropoietin receptor causes inactivation of JAK2 and termination of proliferative signals. *Cell* | 1995 | [PMID:7889566](https://pubmed.ncbi.nlm.nih.gov/7889566/) · [doi](https://doi.org/10.1016/0092-8674(95)90351-8) |
| 13 | Truncated erythropoietin receptor causes dominantly inherited benign human erythrocytosis. *Proceedings of the National Academy of Sciences of the United States of America* | 1993 | [PMID:8506290](https://pubmed.ncbi.nlm.nih.gov/8506290/) · [doi](https://doi.org/10.1073/pnas.90.10.4495) |
| 14 | Erythropoietin receptor mutations associated with familial erythrocytosis cause hypersensitivity to erythropoietin in the heterozygous state. *Blood* | 1999 | [PMID:10498627](https://pubmed.ncbi.nlm.nih.gov/10498627/) |
| 15 | New pathogenic mechanisms induced by germline erythropoietin receptor mutations in primary erythrocytosis. *Haematologica* | 2018 | [PMID:29269524](https://pubmed.ncbi.nlm.nih.gov/29269524/) · [doi](https://doi.org/10.3324/haematol.2017.176370) |
| 16 | Amplified EPOR/JAK2 Genes Define a Unique Subtype of Acute Erythroid Leukemia. *Blood cancer discovery* | 2022 | [PMID:35839275](https://pubmed.ncbi.nlm.nih.gov/35839275/) · [doi](https://doi.org/10.1158/2643-3230.BCD-21-0192) |
| 17 | Complex Genomic Alterations in TP53-Mutated Myelodysplastic Syndrome and Acute Myeloid Leukemia Involving EPOR/JAK2 Amplification, ERG Copy Gains, and TCF3 Deletion. *Genes, chromosomes & cancer* | 2026 | [PMID:42568049](https://pubmed.ncbi.nlm.nih.gov/42568049/) · [doi](https://doi.org/10.1002/gcc.70159) |
| 18 | Expression of a homodimeric type I cytokine receptor is required for JAK2V617F-mediated transformation. *Proceedings of the National Academy of Sciences of the United States of America* | 2005 | [PMID:16365288](https://pubmed.ncbi.nlm.nih.gov/16365288/) · [doi](https://doi.org/10.1073/pnas.0509714102) |
| 19 | An inherited gain-of-function risk allele in EPOR predisposes to familial JAK2V617F myeloproliferative neoplasms. *British journal of haematology* | 2022 | [PMID:35355248](https://pubmed.ncbi.nlm.nih.gov/35355248/) · [doi](https://doi.org/10.1111/bjh.18165) |
| 20 | Therapeutic potential of ruxolitinib and ponatinib in patients with EPOR-rearranged Philadelphia chromosome-like acute lymphoblastic leukemia. *Haematologica* | 2021 | [PMID:34196168](https://pubmed.ncbi.nlm.nih.gov/34196168/) · [doi](https://doi.org/10.3324/haematol.2021.278697) |
| 21 | Treatment of EPOR-rearranged acute lymphoblastic leukemia with ruxolitinib: case reports and review of the literature. *Annals of hematology* | 2025 | [PMID:41020996](https://pubmed.ncbi.nlm.nih.gov/41020996/) · [doi](https://doi.org/10.1007/s00277-025-06596-4) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "EPOR",
  "hgnc_id": "",
  "aliases": [
    "EpoR",
    "EPO-R"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "established",
  "summary": "EPOR is an established cancer gene in haematological malignancy: rearrangements that truncate its cytoplasmic tail and place it under immunoglobulin-enhancer control define a subset of Philadelphia chromosome-like B-ALL in children and adults, cause ALL in mice and select patients for a JAK inhibitor, and EPOR/JAK2 amplification marks a TP53-mutated pure erythroid leukaemia. The truncation is a gain of function — it removes the SHP-1-binding negative regulatory domain — so the Hartwig adult solid panels' TSG call with reportNonsense has the mechanism backwards, and the adult solid claim itself is unsupported.",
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
        "breast carcinoma (contested)",
        "head and neck squamous cell carcinoma (contested)"
      ],
      "note": "The panels call EPOR a TSG in adult solid tumours; nothing found supports that. The live argument in solid tumours is whether EPOR signalling is oncogenic at all, and it is unresolved: EPOR knockdown reduced breast tumour growth in xenografts, while a survey of 209 human tumour cell lines across 16 tumour types found EpoR mRNA low and no ESA-induced receptor activation. Whichever way that resolves, the direction of effect is oncogenic or null, never suppressive."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "germline",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "Philadelphia chromosome-like (BCR::ABL1-like) B-cell acute lymphoblastic leukaemia",
        "acute erythroid leukaemia, TP53-mutated with EPOR/JAK2 amplification",
        "primary familial and congenital polycythaemia (germline, non-malignant)",
        "JAK2 V617F myeloproliferative neoplasms (receptor scaffold; one germline risk-allele family)"
      ],
      "note": "ONCO is established here: EPOR rearrangement is a recurrent kinase-activating lesion of Ph-like B-ALL that truncates the cytoplasmic tail and puts the receptor under immunoglobulin-enhancer control, producing EPO hypersensitivity, JAK-STAT activation and ALL in mice, and EPOR/JAK2 amplification defines a TP53-mutated pure erythroid leukaemia with very poor prognosis. The truncation is a gain of function, not a loss: the removed C-terminal domain carries the SHP-1 docking site at Y429, which is why germline truncations cause primary familial and congenital polycythaemia (too much signalling) rather than anything resembling tumour suppressor loss. Germline is the weaker leg — PFCP itself is benign, the one cancer-predisposition report is a single family with a gain-of-function EPOR allele and familial JAK2 V617F MPN, and in MPN generally EPOR is the receptor scaffold JAK2 V617F needs rather than the driver — but EPOR genotype is cancer-associated at least as the result that separates inherited erythrocytosis from polycythaemia vera. Treatment is a selection claim, not a target claim: EPOR rearrangement status selects who gets a JAK inhibitor (ruxolitinib) added, shown in the defining cohort, in patient-derived models and in treated case reports but not in a randomised trial; erythropoiesis-stimulating agents act on the EPOR protein, which is a different claim and does not support this class."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "Philadelphia chromosome-like B-cell acute lymphoblastic leukaemia"
      ],
      "note": "Four distinct EPOR rearrangements in Ph-like ALL truncate the cytoplasmic tail at residues similar to those mutated in primary familial congenital polycythemia, preserving the proximal activating tyrosine and removing distal regulatory residues; the result is deregulated expression, hypersensitivity to erythropoietin, heightened JAK-STAT activation, ALL in mice, and sensitivity to JAK-STAT inhibition. ONCO is clearly right."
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
      "confidence": "high",
      "supporting": [
        "PMID:26859458",
        "PMID:7795221"
      ],
      "refuting": [
        "PMID:20124514"
      ],
      "note": "Supporting, emphatically, in leukaemia: truncation of the EPOR cytoplasmic tail removes the receptor's negative regulatory domain, and expressing truncated EPOR in mouse B cell progenitors induced ALL in vivo; the same class of C-terminal truncation had established that gain-of-function mechanism twenty years earlier as the cause of primary familial and congenital polycythemia, by increasing erythroid progenitor sensitivity to EPO. Refuting in adult solid tumours: no functional EpoR was detectable in 209 human tumour cell lines, so there is no substrate there for a truncation to act on. The crucial point for the panels is that EPOR truncation is activating, which makes reportNonsense under likelihoodType=TSG a mode-of-action error rather than a borderline call."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:26859458"
      ],
      "refuting": [],
      "note": "The best-supported flag on the paediatric panel, and arguably the most important one for this gene: the driver event in Ph-like ALL is a structural rearrangement of EPOR, not a point mutation. Four different rearrangements were described. Only the paediatric panel sets this flag; the adult panels, which set reportNonsense alone, would miss the event entirely."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent EPOR hotspot residue has been published in cancer. The recurrent feature is the position at which the cytoplasmic tail is truncated, which is a region rather than a residue and is reached by rearrangement rather than by substitution."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "EPOR missense mutations are published, but in congenital erythrocytosis rather than in cancer: germline variants causing a benign, non-malignant erythroid phenotype. No cancer cohort reporting recurrent somatic EPOR missense was found."
    },
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "A title search for EPOR with amplification returns nothing about genomic amplification in cancer. The published mechanism for raised EPOR levels in ALL is deregulated expression following rearrangement to an immunoglobulin locus, not copy-number gain."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent EPOR deletion in cancer was found, and a deletion flag is mechanistically hard to reconcile with the gain-of-function role established in ALL."
    }
  ],
  "panel_claims": {
    "gene": "EPOR",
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "true"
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
            "event": "truncating",
            "label": "Nonsense / frameshift / splice (loss of function)",
            "columns": {
              "reportNonsense": "TRUE"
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
          "truncating"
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
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:26859458",
      "type": "publication",
      "title": "Truncating Erythropoietin Receptor Rearrangements in Acute Lymphoblastic Leukemia.",
      "journal": "Cancer cell",
      "year": 2016,
      "pmid": "26859458",
      "doi": "10.1016/j.ccell.2015.12.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26859458/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:7795221",
      "type": "publication",
      "title": "Primary familial polycythemia: a frameshift mutation in the erythropoietin receptor gene and increased sensitivity of erythroid progenitors to erythropoietin.",
      "journal": "Blood",
      "year": 1995,
      "pmid": "7795221",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7795221/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20124514",
      "type": "publication",
      "title": "Absence of functional EpoR expression in human tumor cell lines.",
      "journal": "Blood",
      "year": 2010,
      "pmid": "20124514",
      "doi": "10.1182/blood-2009-10-248674",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20124514/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:28418910",
      "type": "publication",
      "title": "Erythropoietin drives breast cancer progression by activation of its receptor EPOR.",
      "journal": "Oncotarget",
      "year": 2017,
      "pmid": "28418910",
      "doi": "10.18632/oncotarget.16368",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28418910/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23700207",
      "type": "publication",
      "title": "Prognosis of patients with locally advanced squamous cell carcinoma of the head and neck. Impact of tumor cell expression of EPO and EPO-R.",
      "journal": "Strahlentherapie und Onkologie : Organ der Deutschen Rontgengesellschaft ... [et al]",
      "year": 2013,
      "pmid": "23700207",
      "doi": "10.1007/s00066-013-0320-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23700207/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:27982410",
      "type": "publication",
      "title": "Two novel missense mutations in EPOR gene causes erythrocytosis in two unrelated patients.",
      "journal": "British journal of haematology",
      "year": 2018,
      "pmid": "27982410",
      "doi": "10.1111/bjh.14486",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27982410/",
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
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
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
    },
    {
      "id": "PMID:25207766",
      "type": "publication",
      "title": "Targetable kinase-activating lesions in Ph-like acute lymphoblastic leukemia.",
      "journal": "The New England journal of medicine",
      "year": 2014,
      "pmid": "25207766",
      "doi": "10.1056/NEJMoa1403088",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25207766/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:24030742",
      "type": "publication",
      "title": "B acute lymphoblastic leukemia with t(14;19)(q32;p13.1) involving IGH/EPOR: a clinically aggressive subset of disease.",
      "journal": "Modern pathology : an official journal of the United States and Canadian Academy of Pathology, Inc",
      "year": 2014,
      "pmid": "24030742",
      "doi": "10.1038/modpathol.2013.149",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24030742/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:7889566",
      "type": "publication",
      "title": "Specific recruitment of SH-PTP1 to the erythropoietin receptor causes inactivation of JAK2 and termination of proliferative signals.",
      "journal": "Cell",
      "year": 1995,
      "pmid": "7889566",
      "doi": "10.1016/0092-8674(95)90351-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7889566/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:8506290",
      "type": "publication",
      "title": "Truncated erythropoietin receptor causes dominantly inherited benign human erythrocytosis.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 1993,
      "pmid": "8506290",
      "doi": "10.1073/pnas.90.10.4495",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8506290/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:10498627",
      "type": "publication",
      "title": "Erythropoietin receptor mutations associated with familial erythrocytosis cause hypersensitivity to erythropoietin in the heterozygous state.",
      "journal": "Blood",
      "year": 1999,
      "pmid": "10498627",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10498627/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:29269524",
      "type": "publication",
      "title": "New pathogenic mechanisms induced by germline erythropoietin receptor mutations in primary erythrocytosis.",
      "journal": "Haematologica",
      "year": 2018,
      "pmid": "29269524",
      "doi": "10.3324/haematol.2017.176370",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29269524/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:35839275",
      "type": "publication",
      "title": "Amplified EPOR/JAK2 Genes Define a Unique Subtype of Acute Erythroid Leukemia.",
      "journal": "Blood cancer discovery",
      "year": 2022,
      "pmid": "35839275",
      "doi": "10.1158/2643-3230.BCD-21-0192",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35839275/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:42568049",
      "type": "publication",
      "title": "Complex Genomic Alterations in TP53-Mutated Myelodysplastic Syndrome and Acute Myeloid Leukemia Involving EPOR/JAK2 Amplification, ERG Copy Gains, and TCF3 Deletion.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2026,
      "pmid": "42568049",
      "doi": "10.1002/gcc.70159",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42568049/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:16365288",
      "type": "publication",
      "title": "Expression of a homodimeric type I cytokine receptor is required for JAK2V617F-mediated transformation.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2005,
      "pmid": "16365288",
      "doi": "10.1073/pnas.0509714102",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16365288/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:35355248",
      "type": "publication",
      "title": "An inherited gain-of-function risk allele in EPOR predisposes to familial JAK2V617F myeloproliferative neoplasms.",
      "journal": "British journal of haematology",
      "year": 2022,
      "pmid": "35355248",
      "doi": "10.1111/bjh.18165",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35355248/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:34196168",
      "type": "publication",
      "title": "Therapeutic potential of ruxolitinib and ponatinib in patients with EPOR-rearranged Philadelphia chromosome-like acute lymphoblastic leukemia.",
      "journal": "Haematologica",
      "year": 2021,
      "pmid": "34196168",
      "doi": "10.3324/haematol.2021.278697",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34196168/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:41020996",
      "type": "publication",
      "title": "Treatment of EPOR-rearranged acute lymphoblastic leukemia with ruxolitinib: case reports and review of the literature.",
      "journal": "Annals of hematology",
      "year": 2025,
      "pmid": "41020996",
      "doi": "10.1007/s00277-025-06596-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41020996/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
