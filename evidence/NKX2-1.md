# NKX2-1 — evidence as a cancer driver

NKX2-1 — better known in pathology as TTF-1 — is the master transcription factor of lung and thyroid lineage, and it is the clearest genuine dual-role gene in this batch. Amplified at 14q13.3 it is a lineage-survival oncogene that lung adenocarcinoma cells depend on; lost, it releases the same tumours into a poorly differentiated, metastatic, mucinous state. Both readings are supported by primary work, and the panels in this repository have split along exactly that line: four Hartwig adult panels call it ONCO and flag amplification, while TSO500_AS and the ITCC paediatric panel call it TSG and flag the loss events. Neither is wrong. What is missing is anywhere in the panel files that says which direction a given flag assumes — and a second problem that only bites the tumour-only assay: every characterised NKX2-1 *point* mutation and whole-gene deletion in the published literature is **germline**, causing brain–lung–thyroid syndrome.

**Verdict:** `contested` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

`gene_context.py` reports the class disagreement, and it runs between vendors and groups rather than between versions.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0 | ONCO | amplification; expression (`reportHighExpression`, 3.0.0 only) |
| `adult_solid` | TSO500_AS 2.3.0 | TSG | hotspot, missense, truncating, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | TSG | hotspot, missense, truncating, disruption, deletion |

NKX2-1 is absent from Hartwig_AS 5.34 (created 2024-08-26) and present from 2.0.0 (2025-04-10) onwards: it was **added**, and the whole-genome and targeted panels from the same creator then disagreed about what it is. It is absent from the IntOGen haematological panel.

## Gene class by cancer type

### Adult solid tumours — ONCO **and** TSG (high confidence, genuinely both)

**The oncogene reading.** Copy-number analysis of 371 primary lung adenocarcinomas found 57 significantly recurrent events, and the most common was amplification of chromosome 14q13.3 in approximately 12% of samples; NKX2-1 lies in the minimal amplified interval and was nominated as a candidate proto-oncogene on genomic and functional grounds [PMID:17982442](https://pubmed.ncbi.nlm.nih.gov/17982442/). Profiling 128 lung cancer cell lines and tumours showed the same focal amplicon, explicitly **not** amplified in other tumour types, with raised RNA and protein when amplified and reduced proliferation, slowed cell-cycle progression and increased apoptosis on siRNA knockdown — the paper that named it a lineage-specific oncogene [PMID:18212743](https://pubmed.ncbi.nlm.nih.gov/18212743/). Independently, RNAi against TTF-1 specifically induced growth inhibition and apoptosis in TTF-1-expressing adenocarcinoma lines, with increased gene dosage in a fraction of 214 NSCLC cases and a tendency to higher frequency at metastatic than at primary sites [PMID:17616654](https://pubmed.ncbi.nlm.nih.gov/17616654/). This is a dependency, not just a correlation.

**The suppressor reading.** In a Kras(LSL-G12D/+);p53(flox/flox) mouse model, Nkx2-1 was identified by cross-species analysis as a candidate suppressor of malignant progression; Nkx2-1 negativity marks high-grade poorly differentiated tumours, and gain- and loss-of-function experiments showed that Nkx2-1 controls differentiation and limits metastatic potential in vivo, partly by repressing Hmga2. The authors state the conclusion plainly: the oncogenic and suppressive functions of Nkx2-1 in the same tumour type substantiate its role as a dual function lineage factor [PMID:21471965](https://pubmed.ncbi.nlm.nih.gov/21471965/). Nkx2-1 deletion causes not only loss of pulmonary identity but conversion to a gastric lineage, and Nkx2-1-negative murine tumours mimic mucinous human lung adenocarcinomas [PMID:23523371](https://pubmed.ncbi.nlm.nih.gov/23523371/). Haploinsufficiency of Nkx2-1 with oncogenic Kras(G12D) — but not with EGFR(L858R) — produces mucinous adenocarcinoma, and NKX2-1 expression inhibits Kras(G12D)-driven tumorigenesis; the same paper shows the effect is context-dependent, enhancing Kras-driven progression while reducing EGFR-driven progression [PMID:23143308](https://pubmed.ncbi.nlm.nih.gov/23143308/).

So the honest class for adult solid tumours is `onco` **and** `tsg`, and which one applies depends on the event and the histology, not on the panel vendor.

### Haematological — not reviewed

No panel in this repository lists NKX2-1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NKX2-1 has no haematological role.

### Paediatric — no cancer evidence found (low confidence)

No paediatric cancer cohort implicating NKX2-1 was found, and NKX2-1 does not appear among the findings reported for the 961-tumour paediatric pan-cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/). The ITCC TSG call is recorded here as `tsg` because that is the direction the adult loss-of-function literature points, but it should be read as **untested in children** rather than as supported. The paediatric NKX2-1 literature that does exist is constitutional and non-malignant: heterozygous loss-of-function variants — one complete gene deletion, one missense and three nonsense — cause choreoathetosis, hypothyroidism and pulmonary disease presenting in infancy and early childhood [PMID:11854319](https://pubmed.ncbi.nlm.nih.gov/11854319/). That is the opposite of a reason to report NKX2-1 loss as a paediatric somatic driver.

## Events

### amplification — supporting (high)

Flags: `reportAmplification` · Groups: adult_solid

**Supporting**

- 14q13.3 amplification is the most common focal event in 371 lung adenocarcinomas, ~12% of samples, with NKX2-1 in the minimal interval — [PMID:17982442](https://pubmed.ncbi.nlm.nih.gov/17982442/)
- Focal 14q13.3 amplification across 128 lung cancer cell lines and tumours, absent in other tumour types; knockdown reduces proliferation and increases apoptosis — [PMID:18212743](https://pubmed.ncbi.nlm.nih.gov/18212743/)
- Lineage-specific dependency: RNAi against TTF-1 induces growth inhibition and apoptosis in TTF-1-expressing adenocarcinoma lines; increased gene dosage in NSCLC — [PMID:17616654](https://pubmed.ncbi.nlm.nih.gov/17616654/)

**Refuting**

- None found. The suppressor literature argues about *loss* of NKX2-1, never that the amplicon is a passenger.

This flag assumes gain of function, it is set only by the four Hartwig adult panels, and it is the best-supported claim made about this gene anywhere in the repository. It is also tumour-type specific: the amplification is a lung (and to a lesser extent thyroid) event, not a pan-cancer one.

### expression — supporting (high)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- TTF-1-expressing adenocarcinoma lines depend on sustained TTF-1 expression for survival — [PMID:17616654](https://pubmed.ncbi.nlm.nih.gov/17616654/)
- Amplification raises TITF1 RNA and protein, and knockdown of the overexpressed protein is anti-proliferative — [PMID:18212743](https://pubmed.ncbi.nlm.nih.gov/18212743/)

**Refuting**

- None found, but read the direction carefully: *low* NKX2-1 is the adverse feature in the progression literature [PMID:21471965](https://pubmed.ncbi.nlm.nih.gov/21471965/), [PMID:23523371](https://pubmed.ncbi.nlm.nih.gov/23523371/).

`reportHighExpression=TRUE` in Hartwig_AS 3.0.0 is well supported as a dependency marker. The thing worth writing down is that this gene's expression is informative in **both** directions and the panel can only flag one of them: a high call means a lineage-dependent, probably amplified, well-differentiated tumour; the absence of a call in an NKX2-1-negative tumour is also meaningful and is invisible to the flag.

### deletion — mixed (moderate)

Flags: `reportDeletion` · Groups: adult_solid, paediatric

**Supporting**

- Nkx2-1 deletion in normal and neoplastic mouse lung causes loss of pulmonary identity and gastric conversion, producing tumours that mimic mucinous human lung adenocarcinoma — [PMID:23523371](https://pubmed.ncbi.nlm.nih.gov/23523371/)
- Nkx2-1 loss of function drives loss of differentiation, enhanced tumour seeding and increased metastatic proclivity in vivo — [PMID:21471965](https://pubmed.ncbi.nlm.nih.gov/21471965/)
- Nkx2-1 haploinsufficiency with Kras(G12D) induces mucinous adenocarcinoma; NKX2-1 expression inhibits Kras-driven tumorigenesis — [PMID:23143308](https://pubmed.ncbi.nlm.nih.gov/23143308/)

**Refuting**

- Complete germline deletion of NKX2-1 is an established cause of brain–lung–thyroid syndrome, so an NKX2-1 deletion call in a tumour-only assay can be a constitutional 14q13 event rather than a somatic one — [PMID:11854319](https://pubmed.ncbi.nlm.nih.gov/11854319/)

`mixed` because the biology supports it and the assay context can defeat it. Functional loss of NKX2-1 is a real driver of progression — but the human evidence for that is loss of **expression** in mucinous and poorly differentiated adenocarcinoma, not recurrent somatic homozygous deletion; the recurrent somatic copy-number event at this locus in human lung adenocarcinoma is amplification [PMID:17982442](https://pubmed.ncbi.nlm.nih.gov/17982442/).

### truncating — mixed (moderate)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, paediatric

**Supporting**

- Loss of Nkx2-1 function promotes dedifferentiation and metastasis in vivo — [PMID:21471965](https://pubmed.ncbi.nlm.nih.gov/21471965/)
- Nkx2-1 loss converts lung epithelium to a gastric program and produces mucinous tumours — [PMID:23523371](https://pubmed.ncbi.nlm.nih.gov/23523371/)

**Refuting**

- The published NKX2-1 nonsense variants are germline: three nonsense and one frameshift-type insertion among five patients with choreoathetosis, hypothyroidism and pulmonary disease — [PMID:11854319](https://pubmed.ncbi.nlm.nih.gov/11854319/)

The mechanism is right — truncating NKX2-1 is loss of function, and loss of function is tumour-promoting in the mouse models — so this is *not* the activating-truncation trap that catches NOTCH and EPOR. The problem is different and more mundane: there is no published somatic NKX2-1 truncating cohort in human cancer, while there is a well-populated germline one. In a tumour-only assay such as TSO500, an NKX2-1 nonsense call is more likely to be a constitutional brain–lung–thyroid allele than a somatic driver.

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid, paediatric

**Supporting**

- A germline TITF-1/NKX2.1 missense variant, A339V, was found in 4 of 20 patients with multinodular goitre and papillary thyroid carcinoma and in none of 349 controls or 284 PTC patients without goitre; it was dominantly inherited in two families and increased proliferation, including thyrotropin-independent growth, with enhanced STAT3 activation — [PMID:19176457](https://pubmed.ncbi.nlm.nih.gov/19176457/)

**Refuting**

- An NKX2-1 missense variant (G2626T) in the same gene causes brain–lung–thyroid syndrome by loss of function, among a series in which the other four patients carried a deletion or nonsense alleles — [PMID:11854319](https://pubmed.ncbi.nlm.nih.gov/11854319/)

Both characterised NKX2-1 missense variants are **germline**, and they point in opposite directions — one gain of proliferative function associated with thyroid cancer predisposition, one loss of function causing a developmental syndrome. No somatic NKX2-1 missense driver has been reported in a cancer cohort. A tumour-only panel reporting NKX2-1 missense under `likelihoodType=TSG` is therefore making a claim with no somatic evidence behind it, and is most likely to surface a constitutional allele.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No recurrent somatic NKX2-1 hotspot residue has been published. The one recurrent NKX2-1 residue in the literature, A339V, recurs in the germline of multinodular goitre families [PMID:19176457](https://pubmed.ncbi.nlm.nih.gov/19176457/), which is a predisposition finding rather than a somatic hotspot.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No publication describing a recurrent structural rearrangement of NKX2-1 in cancer was found. The structural events at this locus that are described are copy-number: the 14q13.3 amplicon.

## Evidence against

Searched deliberately and under aliases, since this gene's cancer literature is split across three names. `NKX2-1`, `Nkx2-1`, `TITF1` and `TTF-1` were each searched with `oncogene`, `tumor suppressor`, `lung adenocarcinoma`, `amplification`, `mutation`, `haploinsufficiency` and `thyroid carcinoma` in the title; `NKX2-1[Title] AND lung adenocarcinoma[Title] AND mutations[Title]` returns nothing at all, which is itself the finding behind the three `untested` and two `mixed` directions above.

No publication arguing that NKX2-1 is a passenger was found, and the gene is not a candidate for the recurrence-artefact problem [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/): the amplification claim rests on focal copy number plus RNAi dependency in two independent laboratories, not on a mutation-recurrence p-value. NKX2-1 is also not among the 299 consensus driver genes reported from 9,423 TCGA tumour exomes [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) — which is consistent rather than contradictory, because that analysis catalogues drivers from exome *mutation* data and NKX2-1's driver event is copy number.

The genuine negative finding is the one recorded throughout: there is no somatic NKX2-1 point-mutation literature in cancer, and the point-mutation literature that exists is germline.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Characterizing the cancer genome in lung adenocarcinoma. *Nature* | 2007 | [PMID:17982442](https://pubmed.ncbi.nlm.nih.gov/17982442/) · [doi](https://doi.org/10.1038/nature06358) |
| 2 | Genomic profiling identifies TITF1 as a lineage-specific oncogene amplified in lung cancer. *Oncogene* | 2008 | [PMID:18212743](https://pubmed.ncbi.nlm.nih.gov/18212743/) · [doi](https://doi.org/10.1038/sj.onc.1211012) |
| 3 | Lineage-specific dependency of lung adenocarcinomas on the lung development regulator TTF-1. *Cancer research* | 2007 | [PMID:17616654](https://pubmed.ncbi.nlm.nih.gov/17616654/) · [doi](https://doi.org/10.1158/0008-5472.CAN-06-4774) |
| 4 | Suppression of lung adenocarcinoma progression by Nkx2-1. *Nature* | 2011 | [PMID:21471965](https://pubmed.ncbi.nlm.nih.gov/21471965/) · [doi](https://doi.org/10.1038/nature09881) |
| 5 | Nkx2-1 represses a latent gastric differentiation program in lung adenocarcinoma. *Molecular cell* | 2013 | [PMID:23523371](https://pubmed.ncbi.nlm.nih.gov/23523371/) · [doi](https://doi.org/10.1016/j.molcel.2013.02.018) |
| 6 | Kras(G12D) and Nkx2-1 haploinsufficiency induce mucinous adenocarcinoma of the lung. *The Journal of clinical investigation* | 2012 | [PMID:23143308](https://pubmed.ncbi.nlm.nih.gov/23143308/) · [doi](https://doi.org/10.1172/JCI64048) |
| 7 | Choreoathetosis, hypothyroidism, and pulmonary alterations due to human NKX2-1 haploinsufficiency. *The Journal of clinical investigation* | 2002 | [PMID:11854319](https://pubmed.ncbi.nlm.nih.gov/11854319/) · [doi](https://doi.org/10.1172/JCI14341) |
| 8 | A germline mutation (A339V) in thyroid transcription factor-1 (TITF-1/NKX2.1) in patients with multinodular goiter and papillary thyroid carcinoma. *Journal of the National Cancer Institute* | 2009 | [PMID:19176457](https://pubmed.ncbi.nlm.nih.gov/19176457/) · [doi](https://doi.org/10.1093/jnci/djn471) |
| 9 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 10 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 11 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "NKX2-1",
  "hgnc_id": "",
  "aliases": [
    "TTF-1",
    "TTF1",
    "TITF1",
    "TITF-1",
    "NKX2.1",
    "NKX2A",
    "TEBP",
    "BCH",
    "Nkx2-1"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "contested",
  "summary": "NKX2-1 (TTF-1) is a genuine dual-role gene: amplified at 14q13.3 in about 12% of lung adenocarcinomas it is a lineage-survival oncogene those tumours depend on, while loss of its function drives dedifferentiation, a mucinous gastric-like program and metastasis in mouse models. The panels have split along that line - Hartwig ONCO with amplification, TSO500 and ITCC TSG with the loss events - and neither is wrong, but nothing records which direction each flag assumes. Separately, every characterised NKX2-1 point mutation and whole-gene deletion in the literature is germline, causing brain-lung-thyroid syndrome.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco",
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "lung adenocarcinoma (14q13.3 amplification, lineage dependency)",
        "invasive mucinous adenocarcinoma of the lung (loss of NKX2-1)",
        "papillary thyroid carcinoma with multinodular goitre (germline A339V)"
      ],
      "note": "Both classes are supported by primary work and they apply to different events in the same tumour type. Amplification of 14q13.3 is the most common focal event in lung adenocarcinoma, NKX2-1 sits in the minimal interval, and knockdown kills the cells that carry it - a lineage-survival oncogene. In mouse models, loss of Nkx2-1 causes loss of pulmonary identity, conversion to a gastric program, mucinous histology with Kras(G12D), and increased metastatic proclivity - a suppressor of progression. The source paper calls it a dual function lineage factor explicitly."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists NKX2-1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that NKX2-1 has no haematological role."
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
      "note": "Recorded as tsg because that is the direction the adult loss-of-function literature points, but it should be read as untested in children: no paediatric cancer cohort implicating NKX2-1 was found and it does not appear among the findings reported for the 961-tumour paediatric pan-cancer landscape. The paediatric NKX2-1 literature that does exist is constitutional and non-malignant - heterozygous deletion, missense and nonsense alleles causing choreoathetosis, hypothyroidism and pulmonary disease from infancy."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:17982442",
        "PMID:18212743",
        "PMID:17616654"
      ],
      "refuting": [],
      "note": "The best-supported claim made about this gene anywhere in the repository, and it assumes gain of function. 14q13.3 amplification is the most common focal event among 57 recurrent events in 371 lung adenocarcinomas, at about 12% of samples; the amplicon is specific to lung among tumour types; amplified lines overexpress the protein and are killed by siRNA knockdown; and TTF-1-expressing adenocarcinoma lines show a lineage-specific survival dependency on sustained expression. Set only by the four Hartwig adult panels."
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
      "confidence": "high",
      "supporting": [
        "PMID:17616654",
        "PMID:18212743"
      ],
      "refuting": [],
      "note": "Well supported as a dependency marker: adenocarcinoma lines that express TTF-1 require it for survival, and amplification raises both RNA and protein. The caveat worth recording is that NKX2-1 expression is informative in both directions and a high-expression flag can only see one of them - low or absent NKX2-1 marks the poorly differentiated, mucinous, metastasis-prone tumours, and that signal is invisible to this flag. Set only by Hartwig_AS 3.0.0."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:23523371",
        "PMID:21471965",
        "PMID:23143308"
      ],
      "refuting": [
        "PMID:11854319"
      ],
      "note": "The biology supports it and the assay context can defeat it. Nkx2-1 deletion in mouse lung causes loss of pulmonary identity, gastric conversion and tumours resembling human mucinous adenocarcinoma, and loss of function increases metastatic proclivity. But in human tumours NKX2-1 loss is observed as loss of expression rather than as recurrent somatic homozygous deletion, the recurrent somatic copy-number event at this locus is amplification, and complete germline NKX2-1 deletion is an established cause of brain-lung-thyroid syndrome - so a deletion call from a tumour-only assay may be constitutional."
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
      "confidence": "moderate",
      "supporting": [
        "PMID:21471965",
        "PMID:23523371"
      ],
      "refuting": [
        "PMID:11854319"
      ],
      "note": "Mechanistically consistent rather than inverted: truncating NKX2-1 is loss of function, and loss of function is tumour-promoting in the mouse models, so this is not the activating-truncation trap seen with NOTCH or EPOR. The problem is evidential \u2014 no somatic NKX2-1 truncating cohort in human cancer was found, while the germline series is well populated, with three nonsense alleles and an insertion among five patients with choreoathetosis, hypothyroidism and pulmonary disease. In a tumour-only assay an NKX2-1 nonsense call is more likely constitutional than somatic."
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
        "PMID:19176457"
      ],
      "refuting": [
        "PMID:11854319"
      ],
      "note": "Both characterised NKX2-1 missense variants are germline and they point in opposite directions. A339V was found in 4 of 20 multinodular goitre patients with papillary thyroid carcinoma, in none of 349 controls or 284 PTC patients without goitre, was dominantly inherited in two families, and increased proliferation including thyrotropin-independent growth; a different missense allele causes brain-lung-thyroid syndrome by loss of function. No somatic NKX2-1 missense driver has been reported in any cancer cohort, so a tumour-only panel reporting NKX2-1 missense under likelihoodType=TSG is most likely to surface a constitutional allele."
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
      "note": "No recurrent somatic NKX2-1 hotspot residue has been published in cancer. The single recurrent NKX2-1 residue in the literature, A339V, recurs in the germline of multinodular goitre families, which is a predisposition finding rather than a somatic hotspot."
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
      "note": "No publication describing a recurrent structural rearrangement of NKX2-1 in cancer was found under NKX2-1, TITF1 or TTF-1. The structural events described at this locus are copy-number events, principally the 14q13.3 amplicon."
    }
  ],
  "panel_claims": {
    "gene": "NKX2-1",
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
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:17982442",
      "type": "publication",
      "title": "Characterizing the cancer genome in lung adenocarcinoma.",
      "journal": "Nature",
      "year": 2007,
      "pmid": "17982442",
      "doi": "10.1038/nature06358",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17982442/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:18212743",
      "type": "publication",
      "title": "Genomic profiling identifies TITF1 as a lineage-specific oncogene amplified in lung cancer.",
      "journal": "Oncogene",
      "year": 2008,
      "pmid": "18212743",
      "doi": "10.1038/sj.onc.1211012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18212743/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:17616654",
      "type": "publication",
      "title": "Lineage-specific dependency of lung adenocarcinomas on the lung development regulator TTF-1.",
      "journal": "Cancer research",
      "year": 2007,
      "pmid": "17616654",
      "doi": "10.1158/0008-5472.CAN-06-4774",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17616654/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21471965",
      "type": "publication",
      "title": "Suppression of lung adenocarcinoma progression by Nkx2-1.",
      "journal": "Nature",
      "year": 2011,
      "pmid": "21471965",
      "doi": "10.1038/nature09881",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21471965/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23523371",
      "type": "publication",
      "title": "Nkx2-1 represses a latent gastric differentiation program in lung adenocarcinoma.",
      "journal": "Molecular cell",
      "year": 2013,
      "pmid": "23523371",
      "doi": "10.1016/j.molcel.2013.02.018",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23523371/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:23143308",
      "type": "publication",
      "title": "Kras(G12D) and Nkx2-1 haploinsufficiency induce mucinous adenocarcinoma of the lung.",
      "journal": "The Journal of clinical investigation",
      "year": 2012,
      "pmid": "23143308",
      "doi": "10.1172/JCI64048",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23143308/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:11854319",
      "type": "publication",
      "title": "Choreoathetosis, hypothyroidism, and pulmonary alterations due to human NKX2-1 haploinsufficiency.",
      "journal": "The Journal of clinical investigation",
      "year": 2002,
      "pmid": "11854319",
      "doi": "10.1172/JCI14341",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11854319/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:19176457",
      "type": "publication",
      "title": "A germline mutation (A339V) in thyroid transcription factor-1 (TITF-1/NKX2.1) in patients with multinodular goiter and papillary thyroid carcinoma.",
      "journal": "Journal of the National Cancer Institute",
      "year": 2009,
      "pmid": "19176457",
      "doi": "10.1093/jnci/djn471",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19176457/",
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
      "id": "PMID:29625053",
      "type": "publication",
      "title": "Comprehensive Characterization of Cancer Driver Genes and Mutations.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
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
