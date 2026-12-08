# HGF — evidence as a cancer driver

HGF (HGNC:4893, hepatocyte growth factor, also scatter factor, 7q21.11) encodes the secreted ligand of the MET receptor tyrosine kinase. It is not a kinase, not a chromatin factor, and not a nuclear protein: it is a diffusible agonist, and that single fact decides most of this review. The HGF/MET axis is unambiguously oncogenic and unambiguously druggable, but the selection pressure on the *HGF gene* in tumours runs toward **more** HGF, not less. Five adult solid panels and one paediatric panel list the gene, and they do not agree about it: the four Hartwig panels call it `ONCO` and flag amplification, while TSO500_AS 2.3.0 calls it `TSG` and flags hotspot, missense, truncating, disruption and deletion. The `TSG` call is the finding worth acting on — this review found no publication supporting it, and the one well-characterised somatic HGF mutation in human cancer is a promoter truncation that *activates* the gene.

**Verdict:** `emerging` · **Reviewed:** 2026-12-02 · **Panels listing it:** 6

## Panel claims

`gene_context.py` flags the class disagreement. Within `adult_solid` the two vendors are making opposite claims about the same gene in the same setting.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0, 2.2.0, 2.3.0, 3.0.0 | ONCO | amplification; expression (3.0.0 only) |
| `adult_solid` | TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, truncating, disruption, amplification |

HGF was **added** at Hartwig_AS 2.0.0 (absent from 5.34), with `reportHighExpression=TRUE` added at 3.0.0. The ITCC panel also flags `reportNonsense` while calling the gene `ONCO`.

## Gene class by cancer type

### Adult solid tumours — ONCO (moderate confidence); TSO500_AS says TSG, and nothing supports that

Every line of evidence found here points the same way: HGF drives MET, and tumours benefit from having more of it.

The clearest tumour-intrinsic genomic event is a non-coding one. A 30-deoxyadenosine mononucleotide repeat 750 bp upstream of the HGF transcription start site acts as a transcriptional **repressor**, and somatic truncation of that element — not of the coding sequence — constitutively activates the HGF promoter. Truncated alleles were found in 51% of African American and 15% of mixed-European-descent breast tumours, associated with aberrant HGF expression and with younger age at diagnosis [PMID:19188684](https://pubmed.ncbi.nlm.nih.gov/19188684/). That is a gain-of-function somatic alteration in HGF, and it is the opposite of what a `TSG` call predicts.

The clinically dominant HGF signal is paracrine rather than genomic. Systematic co-culture of 23 stromal cell types against 45 cancer lines showed that stromal secretion of HGF activates MET, reactivates MAPK and PI3K-AKT signalling, and confers immediate innate resistance to RAF inhibition in BRAF-mutant melanoma; stromal HGF expression in patient tissue correlated significantly with innate resistance, and dual RAF plus HGF or MET inhibition reversed it, with a similar mechanism in BRAF-mutant colorectal and glioblastoma lines [PMID:22763439](https://pubmed.ncbi.nlm.nih.gov/22763439/). Tumour-derived HGF does the same job cell-autonomously: NSCLC cells with an activating EGFR mutation engineered to secrete HGF become gefitinib-resistant to the same degree as cells with MET amplification, and an anti-HGF antibody reverses it [PMID:20716641](https://pubmed.ncbi.nlm.nih.gov/20716641/).

No evidence that HGF acts as a tumour suppressor was found. A targeted search for hepatocyte growth factor with *tumor suppressor* in the title returned only papers about **other** tumour suppressors — VHL and NF2 — that interact with the HGF/MET pathway or with an unrelated protein whose name begins "hepatocyte growth factor-regulated" (HRS/HGS). This is a plausible route to a mis-assignment, and it is worth checking whether the TSO500 `TSG` call has a similar origin.

### Haematological — ONCO + TREATMENT (moderate confidence); a drug target, not a reportable somatic event

No panel in this repository places HGF in the haematological group, so no claim here was under test — but the literature is not empty, and it runs the same way the adult solid evidence does: toward more ligand. A loss-of-function RNA interference screen in acute myeloid leukaemia identified aberrant HGF expression as a crucial element of AML pathogenesis, with autocrine HGF activating MET in nearly half of the AML cell lines and clinical samples studied; genetic depletion of HGF or MET inhibited growth and survival, and resistance to the MET inhibitor crizotinib arose through compensatory upregulation of HGF itself [PMID:22683780](https://pubmed.ncbi.nlm.nih.gov/22683780/). The same autocrine arrangement is documented in multiple myeloma, where immunomagnetically purified plasma cells expressed HGF and c-met mRNA and secreted HGF in 17 of 20 primary cultures while normal marrow mononuclear cells did not [PMID:8916966](https://pubmed.ncbi.nlm.nih.gov/8916966/), and in lymph-node adult T-cell leukaemia/lymphoma, where HGF is upregulated relative to the peripheral-blood compartment and knockdown reduces proliferation and invasion in vitro and in vivo [PMID:32747750](https://pubmed.ncbi.nlm.nih.gov/32747750/). None of that is a somatic alteration of the *HGF gene*. Searching mutation, amplification, deletion and fusion against leukaemia, lymphoma, myeloma, MDS and MPN returned no report of a recurrent somatic HGF event in any of them, so `onco` here describes the direction of effect — gain, never loss — and not a variant class a sequencing panel would call.

`treatment` is the stronger of the two classes, and what is being drugged is the ligand, not the receptor. Ficlatuzumab, a first-in-class anti-HGF antibody, was combined with cytarabine in a phase Ib trial in AML refractory to induction or relapsed within a year: 20 mg/kg was established as the recommended phase II dose, p-MET was suppressed on target, and the overall response rate among 17 evaluable patients was 53%, all complete remissions [PMID:34514432](https://pubmed.ncbi.nlm.nih.gov/34514432/). In relapsed or refractory myeloma, MP0250 — a DARPin that inhibits VEGF-A and HGF simultaneously — gave a 32.1% overall response rate on a bortezomib/dexamethasone backbone in a phase 1b/2 study [PMID:39415900](https://pubmed.ncbi.nlm.nih.gov/39415900/). So HGF is the target of a trialled agent in AML and in myeloma, and preclinically a determinant of resistance to MET inhibition in AML. Neither trial selected patients on HGF status, so HGF is **not** a selection biomarker in this setting, and the `treatment` class should be read as "target, and resistance determinant", not as "companion diagnostic".

**The myeloma serum literature is a different claim and must not be collapsed into this one.** Serum HGF was elevated at diagnosis in 43% of 398 myeloma patients in the Nordic Myeloma Study Group series, was higher at diagnosis and relapse than at response, and predicted shorter survival (median 21 vs 32 months) [PMID:9446640](https://pubmed.ncbi.nlm.nih.gov/9446640/); HGF also inhibits BMP-induced osteoblastogenesis and correlates inversely with bone-specific alkaline phosphatase in patient sera, a plausible mechanism for myeloma bone disease [PMID:17138824](https://pubmed.ncbi.nlm.nih.gov/17138824/). Those are findings about a circulating protein measured by ELISA that tracks tumour burden and the marrow microenvironment. They argue for an immunoassay, not for a line in a variant report, and they carry no information about whether the HGF gene is somatically altered. The same distinction is visible within a single study: plasma HGF was prognostic in AML but not in MDS [PMID:11480557](https://pubmed.ncbi.nlm.nih.gov/11480557/).

Evidence against was looked for. Single-agent tivantinib, a c-MET inhibitor, produced no responses in relapsed/refractory myeloma — four of 11 evaluable patients had stable disease and the rest progressed — so the axis is not a dominant dependency in unselected myeloma [PMID:28337527](https://pubmed.ncbi.nlm.nih.gov/28337527/). In B-cell lymphoma, administered HGF/SF increased dissemination of c-MET-positive cells in SCID mice but c-MET transduction of negative cells did not reproduce the effect, and the authors concluded the interaction plays only a minor role [PMID:10487611](https://pubmed.ncbi.nlm.nih.gov/10487611/). And the trap that governs this whole file applies here with full force: **MET is the receptor and HGF is the ligand.** Almost everything the haematological literature calls "the HGF/MET pathway" was established by manipulating the secreted protein or the receptor kinase — MET amplification, MET inhibitors, anti-HGF antibodies — and none of it is evidence that the HGF gene is altered in blood cancers.

### Paediatric — ONCO (low confidence)

HGF/MET is an active pathway in paediatric brain tumours. In medulloblastoma, HGF induces c-Myc at transcriptional and post-transcriptional levels and drives cell cycle progression, proliferation and increased cell size in a c-Myc-dependent manner, with all the mediating molecules expressed in human large-cell medulloblastoma tissue [PMID:18059365](https://pubmed.ncbi.nlm.nih.gov/18059365/). HGF stimulation also protects medulloblastoma cells from etoposide-induced apoptosis through MET-dependent induction of tissue factor [PMID:19921488](https://pubmed.ncbi.nlm.nih.gov/19921488/). The direction is `ONCO` and the pathway matters. What is missing is any report of a recurrent somatic HGF gene alteration in a paediatric tumour, which is what the panel's five event flags assert is worth reporting.

## Events

### expression — mixed (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Tumour-derived HGF confers EGFR-TKI resistance in EGFR-mutant NSCLC as strongly as MET amplification does, and is reversible with an anti-HGF antibody. *Molecular Cancer Therapeutics* 2010 — [PMID:20716641](https://pubmed.ncbi.nlm.nih.gov/20716641/)
- Somatic truncation of an upstream repressor element constitutively activates the HGF promoter in breast cancer, linking high HGF expression to a selected somatic event. *Journal of Clinical Investigation* 2009 — [PMID:19188684](https://pubmed.ncbi.nlm.nih.gov/19188684/)

**Refuting**

- The clinically validated HGF signal in melanoma comes from **stromal** cells, not from the tumour cell, and was demonstrated by stromal immunohistochemistry rather than by tumour expression. *Nature* 2012 — [PMID:22763439](https://pubmed.ncbi.nlm.nih.gov/22763439/)

This is the most interesting flag on the gene and the hardest to get right. High HGF is genuinely actionable — it predicts resistance to RAF inhibition in BRAF-mutant melanoma and to EGFR inhibition in EGFR-mutant lung cancer, and anti-HGF and anti-MET agents reverse both. But the compartment matters: the best-documented source is the microenvironment. Bulk tumour RNA contains stroma, so a high `HGF` call may be reporting stromal content, not a tumour-intrinsic driver event, and conversely a tumour-purity-corrected measure could miss exactly the biology that predicts resistance. The flag is defensible as a therapy-resistance marker; it is not established as a driver event, and whoever reads it needs to know which of the two it is being used as.

### amplification — untested (moderate)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No study of focal amplification of the **HGF ligand gene** was found. The only PubMed title match for HGF with amplification is about the receptor: overexpression and amplification of the *met/HGF receptor* gene in colorectal cancer progression, where amplification was seen in 10% of carcinomas and 8 of 9 liver metastases [PMID:9815967](https://pubmed.ncbi.nlm.nih.gov/9815967/). That is MET, at 7q31, not HGF at 7q21.11. The two genes sit on the same chromosome arm and the older literature often writes "HGF receptor" for MET, which makes this a very easy conflation to make and worth ruling out explicitly as the origin of the amplification flag.

### truncating — refuting (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- The selected somatic truncation in HGF is in the upstream repressor element and **increases** HGF transcription; the direction of selection on this gene is toward more ligand. *Journal of Clinical Investigation* 2009 — [PMID:19188684](https://pubmed.ncbi.nlm.nih.gov/19188684/)
- The oncogenic activity attributed to HGF is the presence of secreted ligand activating MET, which a coding truncation would remove. *Nature* 2012 — [PMID:22763439](https://pubmed.ncbi.nlm.nih.gov/22763439/)

HGF works by being secreted and binding MET. A nonsense or splice variant that destroys the protein removes the oncogenic signal rather than creating one, and no publication reporting recurrent coding truncation of HGF in cancer was found. This flag is set by TSO500_AS, which calls the gene `TSG`, and by the ITCC panel, which calls it `ONCO` — the latter being internally inconsistent on its own terms.

### deletion — refuting (moderate)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- The one documented somatic deletion in HGF is a promoter-element truncation that activates the gene, not a gene-body loss that silences it. *Journal of Clinical Investigation* 2009 — [PMID:19188684](https://pubmed.ncbi.nlm.nih.gov/19188684/)

`reportDeletion` in these panels means homozygous loss of the gene, which for a secreted MET agonist would abolish the oncogenic signal. The word "deletion" appearing in the HGF literature refers to something quite different and smaller, and in the opposite functional direction.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No recurrent somatic coding hotspot in HGF has been reported. PubMed title searches for HGF with *mutation* return six papers in total, none of which describes a recurrent coding position in cancer; the one that is about somatic mutation is the promoter DATE study.

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No recurrent or functionally characterised somatic HGF missense variant in cancer was found.

### disruption — untested (moderate)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

No publication describing structural disruption of the HGF gene body as a driver event was found. As with truncating, breaking the gene would remove the ligand.

## Evidence against

Searched deliberately. PubMed was queried for HGF with *amplification*, *mutation*, and paediatric tumour types in the title; for hepatocyte growth factor with *tumor suppressor* in the title; and for HGF secretion and RAF inhibitor resistance. Two negative results matter.

First, the `TSG` claim has no support. The `hepatocyte growth factor[Title] AND tumor suppressor[Title]` search returned six papers and not one of them proposes HGF as a tumour suppressor; they are about VHL inhibiting HGF-induced invasion in renal carcinoma and about merlin's binding partner HRS. An empty result here is a real finding, not a failed search.

Second, the amplification claim does not survive a check on which gene the literature is talking about. The single title-level hit pairs HGF with amplification only because MET is called the HGF receptor (PMID:9815967).

What this review did **not** test is whether HGF reaches significance by recurrence in any single cohort, because no cohort nominating it was found — so the standard significance-artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) has nothing to be applied to here.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. PMID:9815967 has no DOI in the PubMed record. Sources 8-17, added by the haematological review, were resolved through PubMed on 2026-12-07; PMID:9446640 and PMID:8916966 have no DOI in the PubMed record.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Somatic mutation and functional polymorphism of a novel regulatory element in the HGF gene promoter causes its aberrant expression in human breast cancer *Journal of Clinical Investigation* | 2009 | [PMID:19188684](https://pubmed.ncbi.nlm.nih.gov/19188684/) · [doi](https://doi.org/10.1172/JCI36640) |
| 2 | Tumour micro-environment elicits innate resistance to RAF inhibitors through HGF secretion *Nature* | 2012 | [PMID:22763439](https://pubmed.ncbi.nlm.nih.gov/22763439/) · [doi](https://doi.org/10.1038/nature11183) |
| 3 | TAK-701, a humanized monoclonal antibody to hepatocyte growth factor, reverses gefitinib resistance induced by tumor-derived HGF in non-small cell lung cancer with an EGFR mutation *Molecular Cancer Therapeutics* | 2010 | [PMID:20716641](https://pubmed.ncbi.nlm.nih.gov/20716641/) · [doi](https://doi.org/10.1158/1535-7163.MCT-10-0481) |
| 4 | Overexpression and amplification of the met/HGF receptor gene during the progression of colorectal cancer *Clinical Cancer Research* | 1995 | [PMID:9815967](https://pubmed.ncbi.nlm.nih.gov/9815967/) · no DOI in record |
| 5 | Functional and molecular interactions between the HGF/c-Met pathway and c-Myc in large-cell medulloblastoma *Laboratory Investigation* | 2008 | [PMID:18059365](https://pubmed.ncbi.nlm.nih.gov/18059365/) · [doi](https://doi.org/10.1038/labinvest.3700702) |
| 6 | Tissue factor mediates the HGF/Met-induced anti-apoptotic pathway in DAOY medulloblastoma cells *Journal of Neuro-Oncology* | 2010 | [PMID:19921488](https://pubmed.ncbi.nlm.nih.gov/19921488/) · [doi](https://doi.org/10.1007/s11060-009-0041-z) |
| 7 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 8 | Autocrine activation of the MET receptor tyrosine kinase in acute myeloid leukemia *Nature medicine* | 2012 | [PMID:22683780](https://pubmed.ncbi.nlm.nih.gov/22683780/) · [doi](https://doi.org/10.1038/nm.2819) |
| 9 | Inhibition of MET Signaling with Ficlatuzumab in Combination with Chemotherapy in Refractory AML: Clinical Outcomes and High-Dimensional Analysis *Blood cancer discovery* | 2021 | [PMID:34514432](https://pubmed.ncbi.nlm.nih.gov/34514432/) · [doi](https://doi.org/10.1158/2643-3230.BCD-21-0055) |
| 10 | Elevated serum concentrations of hepatocyte growth factor in patients with multiple myeloma. The Nordic Myeloma Study Group *Blood* | 1998 | [PMID:9446640](https://pubmed.ncbi.nlm.nih.gov/9446640/) · no DOI in record |
| 11 | Hepatocyte growth factor and its receptor c-met in multiple myeloma *Blood* | 1996 | [PMID:8916966](https://pubmed.ncbi.nlm.nih.gov/8916966/) · no DOI in record |
| 12 | HGF inhibits BMP-induced osteoblastogenesis: possible implications for the bone disease of multiple myeloma *Blood* | 2007 | [PMID:17138824](https://pubmed.ncbi.nlm.nih.gov/17138824/) · [doi](https://doi.org/10.1182/blood-2006-07-034884) |
| 13 | A phase 1b/2 study evaluating efficacy and safety of MP0250, a designed ankyrin repeat protein (DARPin) simultaneously targeting vascular endothelial growth factor (VEGF) and hepatocyte growth factor (HGF), in combination with bortezomib and dexamethasone, in patients with relapsed or refractory multiple myeloma *EJHaem* | 2024 | [PMID:39415900](https://pubmed.ncbi.nlm.nih.gov/39415900/) · [doi](https://doi.org/10.1002/jha2.968) |
| 14 | Phase II study of the c-MET inhibitor tivantinib (ARQ 197) in patients with relapsed or relapsed/refractory multiple myeloma *Annals of hematology* | 2017 | [PMID:28337527](https://pubmed.ncbi.nlm.nih.gov/28337527/) · [doi](https://doi.org/10.1007/s00277-017-2980-3) |
| 15 | Plasma hepatocyte growth factor is a prognostic factor in patients with acute myeloid leukemia but not in patients with myelodysplastic syndrome *Leukemia* | 2001 | [PMID:11480557](https://pubmed.ncbi.nlm.nih.gov/11480557/) · [doi](https://doi.org/10.1038/sj.leu.2402182) |
| 16 | Autocrine HGF/c-Met signaling pathway confers aggressiveness in lymph node adult T-cell leukemia/lymphoma *Oncogene* | 2020 | [PMID:32747750](https://pubmed.ncbi.nlm.nih.gov/32747750/) · [doi](https://doi.org/10.1038/s41388-020-01393-x) |
| 17 | HGF/SF and its receptor c-MET play a minor role in the dissemination of human B-lymphoma cells in SCID mice *British journal of cancer* | 1999 | [PMID:10487611](https://pubmed.ncbi.nlm.nih.gov/10487611/) · [doi](https://doi.org/10.1038/sj.bjc.6690649) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "HGF",
  "hgnc_id": "HGNC:4893",
  "aliases": [
    "SF",
    "F-TCF",
    "HGFB",
    "HPTA",
    "DFNB39"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-02",
  "verdict": "emerging",
  "summary": "HGF encodes the secreted MET ligand, and every documented selection pressure on it runs toward more ligand, not less: the one characterised somatic HGF mutation is a promoter-repressor truncation that activates the gene, and high HGF - tumour-derived or stromal - predicts resistance to RAF and EGFR inhibitors. TSO500_AS calls HGF a tumour suppressor and flags five loss-type events; no publication supporting that was found, and the HGF amplification flag may be a conflation with MET, the HGF receptor.",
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
        "breast",
        "melanoma (BRAF-mutant)",
        "non-small cell lung (EGFR-mutant)"
      ],
      "note": "Somatic truncation of the upstream repressor element constitutively activates the HGF promoter in breast cancer, and HGF from tumour or stroma drives MET to confer resistance to RAF and EGFR inhibition; no tumour-suppressor evidence for HGF was found."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "acute myeloid leukaemia",
        "multiple myeloma",
        "adult T-cell leukaemia/lymphoma"
      ],
      "note": "treatment: HGF is the direct target of trialled agents in blood cancers - the anti-HGF antibody ficlatuzumab with cytarabine gave a 53% complete remission rate in refractory AML (PMID:34514432) and the VEGF/HGF DARPin MP0250 a 32% response rate in relapsed myeloma (PMID:39415900) - and compensatory HGF upregulation is a determinant of crizotinib resistance in AML (PMID:22683780); no trial selects patients on HGF status, so it is a target and resistance determinant, not a selection biomarker. onco: aberrant HGF expression drives autocrine MET activation in about half of AML samples and in myeloma and ATL cells, always by gain and never by loss. No recurrent somatic HGF mutation, amplification, deletion or fusion was found reported in any leukaemia, lymphoma, myeloma, MDS or MPN, and the large myeloma serum-HGF literature (PMID:9446640, PMID:17138824) concerns a circulating protein measured by ELISA that tracks disease burden and bone disease, not an alteration a variant report would carry."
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
        "medulloblastoma"
      ],
      "note": "HGF/MET is an active oncogenic pathway in medulloblastoma, inducing c-Myc and protecting cells from etoposide, but no recurrent somatic HGF gene alteration has been reported in a paediatric tumour."
    }
  ],
  "events": [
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
        "PMID:20716641",
        "PMID:19188684"
      ],
      "refuting": [
        "PMID:22763439"
      ],
      "note": "High HGF is genuinely actionable as a resistance marker and can be tumour-intrinsic, including via a selected promoter-activating somatic event - but the best-documented clinical source is stromal, so a bulk tumour expression call may be measuring the microenvironment rather than a driver event."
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
      "note": "No study of focal amplification of the HGF ligand gene was found; the only PubMed title match pairs HGF with amplification because MET is called the HGF receptor, and that study is about MET at 7q31, not HGF at 7q21.11."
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
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:19188684",
        "PMID:22763439"
      ],
      "note": "HGF acts by being secreted and binding MET, so a coding truncation removes the oncogenic signal; the only selected truncation reported in this gene is in the upstream repressor element and increases transcription."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:19188684"
      ],
      "note": "Homozygous loss of a secreted MET agonist would abolish the oncogenic signal; the deletion documented in HGF is a small promoter-element truncation with the opposite functional effect."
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
      "note": "No recurrent somatic coding hotspot in HGF has been reported; title searches for HGF with mutation return six papers in total and none describes one."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent or functionally characterised somatic HGF missense variant in cancer was found."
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
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication describes structural disruption of the HGF gene body as a driver event; as with truncating, breaking the gene would remove the ligand."
    }
  ],
  "panel_claims": {
    "gene": "HGF",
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
          "amplification",
          "expression",
          "hotspot",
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
      "id": "PMID:19188684",
      "type": "publication",
      "title": "Somatic mutation and functional polymorphism of a novel regulatory element in the HGF gene promoter causes its aberrant expression in human breast cancer.",
      "journal": "The Journal of clinical investigation",
      "year": 2009,
      "pmid": "19188684",
      "doi": "10.1172/JCI36640",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19188684/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:22763439",
      "type": "publication",
      "title": "Tumour micro-environment elicits innate resistance to RAF inhibitors through HGF secretion.",
      "journal": "Nature",
      "year": 2012,
      "pmid": "22763439",
      "doi": "10.1038/nature11183",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22763439/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20716641",
      "type": "publication",
      "title": "TAK-701, a humanized monoclonal antibody to hepatocyte growth factor, reverses gefitinib resistance induced by tumor-derived HGF in non-small cell lung cancer with an EGFR mutation.",
      "journal": "Molecular cancer therapeutics",
      "year": 2010,
      "pmid": "20716641",
      "doi": "10.1158/1535-7163.MCT-10-0481",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20716641/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:9815967",
      "type": "publication",
      "title": "Overexpression and amplification of the met/HGF receptor gene during the progression of colorectal cancer.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 1995,
      "pmid": "9815967",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9815967/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18059365",
      "type": "publication",
      "title": "Functional and molecular interactions between the HGF/c-Met pathway and c-Myc in large-cell medulloblastoma.",
      "journal": "Laboratory investigation; a journal of technical methods and pathology",
      "year": 2008,
      "pmid": "18059365",
      "doi": "10.1038/labinvest.3700702",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18059365/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:19921488",
      "type": "publication",
      "title": "Tissue factor mediates the HGF/Met-induced anti-apoptotic pathway in DAOY medulloblastoma cells.",
      "journal": "Journal of neuro-oncology",
      "year": 2010,
      "pmid": "19921488",
      "doi": "10.1007/s11060-009-0041-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19921488/",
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
      "id": "PMID:22683780",
      "type": "publication",
      "title": "Autocrine activation of the MET receptor tyrosine kinase in acute myeloid leukemia.",
      "journal": "Nature medicine",
      "year": 2012,
      "pmid": "22683780",
      "doi": "10.1038/nm.2819",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22683780/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:34514432",
      "type": "publication",
      "title": "Inhibition of MET Signaling with Ficlatuzumab in Combination with Chemotherapy in Refractory AML: Clinical Outcomes and High-Dimensional Analysis.",
      "journal": "Blood cancer discovery",
      "year": 2021,
      "pmid": "34514432",
      "doi": "10.1158/2643-3230.BCD-21-0055",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34514432/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:9446640",
      "type": "publication",
      "title": "Elevated serum concentrations of hepatocyte growth factor in patients with multiple myeloma. The Nordic Myeloma Study Group.",
      "journal": "Blood",
      "year": 1998,
      "pmid": "9446640",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9446640/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:8916966",
      "type": "publication",
      "title": "Hepatocyte growth factor and its receptor c-met in multiple myeloma.",
      "journal": "Blood",
      "year": 1996,
      "pmid": "8916966",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8916966/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:17138824",
      "type": "publication",
      "title": "HGF inhibits BMP-induced osteoblastogenesis: possible implications for the bone disease of multiple myeloma.",
      "journal": "Blood",
      "year": 2007,
      "pmid": "17138824",
      "doi": "10.1182/blood-2006-07-034884",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17138824/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:39415900",
      "type": "publication",
      "title": "A phase 1b/2 study evaluating efficacy and safety of MP0250, a designed ankyrin repeat protein (DARPin) simultaneously targeting vascular endothelial growth factor (VEGF) and hepatocyte growth factor (HGF), in combination with bortezomib and dexamethasone, in patients with relapsed or refractory multiple myeloma.",
      "journal": "EJHaem",
      "year": 2024,
      "pmid": "39415900",
      "doi": "10.1002/jha2.968",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39415900/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:28337527",
      "type": "publication",
      "title": "Phase II study of the c-MET inhibitor tivantinib (ARQ 197) in patients with relapsed or relapsed/refractory multiple myeloma.",
      "journal": "Annals of hematology",
      "year": 2017,
      "pmid": "28337527",
      "doi": "10.1007/s00277-017-2980-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28337527/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:11480557",
      "type": "publication",
      "title": "Plasma hepatocyte growth factor is a prognostic factor in patients with acute myeloid leukemia but not in patients with myelodysplastic syndrome.",
      "journal": "Leukemia",
      "year": 2001,
      "pmid": "11480557",
      "doi": "10.1038/sj.leu.2402182",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11480557/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:32747750",
      "type": "publication",
      "title": "Autocrine HGF/c-Met signaling pathway confers aggressiveness in lymph node adult T-cell leukemia/lymphoma.",
      "journal": "Oncogene",
      "year": 2020,
      "pmid": "32747750",
      "doi": "10.1038/s41388-020-01393-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32747750/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:10487611",
      "type": "publication",
      "title": "HGF/SF and its receptor c-MET play a minor role in the dissemination of human B-lymphoma cells in SCID mice.",
      "journal": "British journal of cancer",
      "year": 1999,
      "pmid": "10487611",
      "doi": "10.1038/sj.bjc.6690649",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10487611/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
