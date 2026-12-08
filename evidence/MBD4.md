# MBD4 — evidence as a cancer driver

MBD4 is a methyl-CpG binding domain glycosylase that excises thymine from G:T mismatches created when 5-methylcytosine deaminates. Losing it does not make a cell grow; it makes a cell *mutate*. Biallelic germline loss produces a hypermutator with a near-pure C>T-at-CpG spectrum and predisposes to adenomatous colorectal polyposis, early-onset AML and uveal melanoma — a genuine, well-replicated, autosomal-recessive predisposition syndrome. The panels in this repository get the class right (TSG + germline) and the mechanism is honestly supported. The caveat worth putting first is that the somatic flags in the adult solid panel rest on a much weaker literature than the germline ones: the recurrent somatic MBD4 event in the published record is a frameshift in a coding poly(A) tract of microsatellite-unstable tumours, and the one study that looked specifically concluded MBD4 is a *bystander* target there, not a driver.

**Verdict:** `likely` · **Reviewed:** 2026-12-03 · **Panels listing it:** 2

## Panel claims

`gene_context.py` reports MBD4 on two panels, both calling it TSG with a germline class attached. The panels agree on class and differ only in how much they switch on.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 3.0.0 | germline, TSG | hotspot, missense, truncating, disruption, deletion, germline |
| `paediatric` | ITCC_PEAD 1.0.0 | germline, TSG | germline only |

The germline flags differ in an interesting way. Hartwig 3.0.0 uses a two-hit reporting model — `reportGermlineVariant=VARIANT_NOT_LOST`, `reportGermlineDeletion=WILDTYPE_LOST` — which reports a germline variant only when the tumour has kept the variant allele or lost the wild-type one. ITCC_PEAD uses `ANY` throughout, reporting the germline finding regardless of what the tumour did to the second allele. For MBD4 the ITCC setting is arguably the more defensible one, for reasons set out under `germline` below. MBD4 is absent from Hartwig_AS 2.0.0, 2.2.0, 2.3.0 and 5.34, from TSO500_AS 2.3.0, and from the IntOGen haematological panel.

## Gene class by cancer type

### Adult solid tumours — germline + TSG (moderate confidence)

The germline half is solid and replicated across three independent groups and three tumour types. Five individuals in four families with biallelic loss-of-function germline MBD4 variants had a personal or family history of adenomatous colorectal polyposis, acute myeloid leukaemia and uveal melanoma; their colorectal adenomas showed a mutator phenotype attributable to mutational signature SBS1, exactly what a glycosylase that repairs 5-methylcytosine deamination damage should produce when it is lost ([PMID:35460607](https://pubmed.ncbi.nlm.nih.gov/35460607/)). Targeted sequencing of 1,093 consecutive primary uveal melanoma patients found eight deleterious germline MBD4 mutations, a 9.15-fold increased incidence over the general population (95% CI 4.24–19.73), and every MBD4-mutated tumour had high tumour mutation burden and a CpG>TpG hypermutator phenotype ([PMID:32239153](https://pubmed.ncbi.nlm.nih.gov/32239153/)). The mechanism was established in mice twenty years earlier: Mbd4-/- animals showed a three-fold increase in C→T transitions at CpG sites, and on an Apc(Min/+) background showed accelerated tumour formation with CpG→TpG mutations in Apc ([PMID:12130785](https://pubmed.ncbi.nlm.nih.gov/12130785/)).

The somatic half is thinner and older. MBD4 was first reported as somatically mutated in MSI carcinomas in 1999 ([PMID:10545939](https://pubmed.ncbi.nlm.nih.gov/10545939/)) and the frequency was revised upward in microdissected MSI colorectal tumours a year later ([PMID:11104560](https://pubmed.ncbi.nlm.nih.gov/11104560/)). But those mutations sit in a poly(A)10 tract that is a predictable casualty of mismatch-repair deficiency, and the one study that tested selection rather than frequency concluded that "MBD4 is likely to be a bystander target gene in MSI-H tumors" ([PMID:12935920](https://pubmed.ncbi.nlm.nih.gov/12935920/)). The entity where somatic MBD4 loss is unambiguously consequential is one where it is biallelic and produces the hypermutator phenotype: an outlier anti-PD1 responder with metastatic uveal melanoma carried a germline deleterious MBD4 variant with somatic MBD4 inactivation in the tumour, and additional TCGA tumours with germline MBD4 mutations plus somatic loss of heterozygosity showed the same hypermutator profile ([PMID:29760383](https://pubmed.ncbi.nlm.nih.gov/29760383/)).

Confidence is `moderate` rather than `high` only because the somatic flags are carrying a weaker argument than the germline ones; for the germline claim alone the confidence would be high.

### Haematological — not reviewed

No panel in this repository lists MBD4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MBD4 has no haematological role.

### Paediatric — germline + TSG (low confidence)

No publication was found that tested MBD4 in a paediatric cancer cohort. The clinical presentations in the published series are adult: a 42-year-old with oligopolyposis ([PMID:31322271](https://pubmed.ncbi.nlm.nih.gov/31322271/)), AML described as "early-onset" in adults ([PMID:30049810](https://pubmed.ncbi.nlm.nih.gov/30049810/)), uveal melanoma in a series with median age well into adulthood ([PMID:32239153](https://pubmed.ncbi.nlm.nih.gov/32239153/)). MBD4 does not appear among the findings reported for the 961-tumour childhood cancer landscape, which notes that 7–8% of children in that cohort carry an unambiguous predisposing germline variant ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)) — MBD4 is not named among them in the abstract.

That said, listing a recessive DNA-repair predisposition gene on a paediatric germline panel is a defensible prospective choice rather than an evidential claim, and the biology gives a reason to expect paediatric presentations: a rhesus macaque homozygous for an MBD4 frameshift transmitted a four- to six-fold increased de novo mutation burden to her six offspring, predominantly C>T at CpG, which is direct evidence that MBD4 loss raises the germline mutation rate in a primate ([PMID:37984997](https://pubmed.ncbi.nlm.nih.gov/37984997/)). The class is recorded as `germline` + `tsg` with `low` confidence, meaning plausible and untested rather than contradicted.

## Events

### germline — supporting (high)

Flags: `reportGermlineVariant`, `reportGermlineHotspot`, `reportGermlineDisruption`, `reportGermlineDeletion`, `reportGermlineAmplification` · Groups: adult_solid, paediatric

**Supporting**

- Biallelic loss-of-function germline MBD4 variants in five individuals from four families cause a multi-organ tumour predisposition syndrome of adenomatous colorectal polyposis, AML and uveal melanoma, with an SBS1 mutator phenotype in the polyps — [PMID:35460607](https://pubmed.ncbi.nlm.nih.gov/35460607/)
- Germ-line MBD4 loss in three early-onset AMLs produced a 33-fold higher mutation burden than AML generally, with more than 95% of mutations C>T in a CG dinucleotide context, and repeated expansion of DNMT3A-mutant blood progenitors — [PMID:30049810](https://pubmed.ncbi.nlm.nih.gov/30049810/)
- Eight deleterious germline MBD4 mutations in 1,093 consecutive uveal melanoma patients, a 9.15-fold enrichment over the general population (p = 2.00 × 10⁻⁵) — [PMID:32239153](https://pubmed.ncbi.nlm.nih.gov/32239153/)
- Germline deleterious MBD4 with somatic inactivation in an exceptional anti-PD1 responder, plus further germline-MBD4 TCGA tumours with somatic LOH and the same hypermutator profile — [PMID:29760383](https://pubmed.ncbi.nlm.nih.gov/29760383/)
- Heterozygous germline nonsense p.Gln73* with loss of the remaining allele in the tumour, absent MBD4 protein by immunohistochemistry, and a C>T-at-CpG somatic signature, in early-onset colorectal cancer with oligopolyposis — [PMID:31322271](https://pubmed.ncbi.nlm.nih.gov/31322271/)

**Refuting**

- None found. The germline claim was searched directly (`MBD4[Title] AND germline[Title]` returns twelve papers, all consistent) and no study arguing against MBD4 germline predisposition was identified.

Two details matter for how the flag should behave. First, the syndrome described by Palles and colleagues is **autosomal recessive** — the pathogenic state is biallelic. A single heterozygous germline MBD4 variant with an intact second allele is not, on this evidence, a predisposition finding, and reporting it as one risks the same over-call that monoallelic MUTYH reporting produced. Second, the two routes to biallelic loss both exist: constitutional homozygosity or compound heterozygosity in the recessive families, and germline heterozygosity plus a somatic second hit in the uveal melanoma and colorectal cases ([PMID:29760383](https://pubmed.ncbi.nlm.nih.gov/29760383/), [PMID:31322271](https://pubmed.ncbi.nlm.nih.gov/31322271/)). Hartwig's `VARIANT_NOT_LOST` / `WILDTYPE_LOST` settings capture the second route and will also fire on a constitutionally homozygous carrier; ITCC's `ANY` captures both routes and also fires on a plain heterozygote. Neither setting distinguishes monoallelic from biallelic, which is the distinction that actually determines whether the finding means anything.

`reportGermlineAmplification=TRUE` on Hartwig 3.0.0 is the one germline sub-flag with nothing behind it. No publication reporting germline MBD4 amplification in any setting was found, and amplifying a glycosylase whose pathogenic state is absence is not a coherent mechanism.

### truncating — supporting (high)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid

**Supporting**

- Nonsense and frameshift MBD4 alleles are the variant class in which the predisposition syndrome was defined — [PMID:35460607](https://pubmed.ncbi.nlm.nih.gov/35460607/)
- A germline nonsense allele with somatic loss of the second allele, confirmed by absent protein, in early-onset colorectal cancer — [PMID:31322271](https://pubmed.ncbi.nlm.nih.gov/31322271/)
- Frameshift truncation of Mbd4 in a macaque caused measurable germline hypermutation, confirming that truncation is loss of function in a primate — [PMID:37984997](https://pubmed.ncbi.nlm.nih.gov/37984997/)

**Refuting**

- Somatic MBD4 frameshifts in MSI-H tumours were found in 1 of 22 MSI-H gastric carcinomas and 12 of 126 MSI-H colon carcinomas, with the conclusion that MBD4 is a bystander target gene in MSI-H tumours — [PMID:12935920](https://pubmed.ncbi.nlm.nih.gov/12935920/)

Direction is `supporting` because truncation is unambiguously loss of function and unambiguously the pathogenic mechanism — but the supporting evidence is germline and the refuting evidence is somatic, and that split is the thing to notice. A somatic truncating MBD4 call in an MSI-H tumour is much more likely to be a consequence of the MMR defect than a driver of anything. A somatic truncating call in a microsatellite-stable tumour with a CpG>TpG-dominated signature is the opposite — that is the real finding, and it is interpretable as a second hit.

### deletion — supporting (moderate)

Flags: `reportDeletion` · Groups: adult_solid

**Supporting**

- Somatic loss of heterozygosity at MBD4 on a germline deleterious background produced the hypermutator phenotype in uveal melanoma and in further TCGA tumours — [PMID:29760383](https://pubmed.ncbi.nlm.nih.gov/29760383/)
- Loss of the remaining MBD4 allele in the tumour, demonstrated by sequencing and copy-number analysis, with absent protein — [PMID:31322271](https://pubmed.ncbi.nlm.nih.gov/31322271/)
- Deleterious MBD4 mutations in a cohort of uveal melanomas selected for monosomy 3, a whole-chromosome loss background — [PMID:32239153](https://pubmed.ncbi.nlm.nih.gov/32239153/)

**Refuting**

- None found.

Confidence is `moderate` rather than `high` because the published deletions are second hits on a germline background rather than recurrent somatic homozygous deletions identified by a copy-number driver analysis; no cohort reporting MBD4 as a recurrently deleted region was found.

### missense — mixed (low)

Flags: `reportMissense` · Groups: adult_solid

**Supporting**

- Variants of unknown pathogenicity found in the uveal melanoma series were functionally assessed, and the deleterious ones tracked with high tumour mutation burden and the CpG>TpG hypermutator phenotype — [PMID:32239153](https://pubmed.ncbi.nlm.nih.gov/32239153/)

**Refuting**

- Seven sequence variants found across the entire MBD4 coding sequence in sporadic gastric carcinoma were all of polymorphic nature — [PMID:12935920](https://pubmed.ncbi.nlm.nih.gov/12935920/)

`mixed` and low confidence. MBD4 missense variants are mostly benign polymorphisms; a minority are functionally deleterious, and the only way the published literature tells them apart is a functional assay plus the mutational signature of the tumour. A missense call reported without that context is close to uninterpretable, and the signature evidence — SBS1 / CpG>TpG dominance — is the discriminator that matters more than the variant annotation.

### hotspot — refuting (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- The recurrent somatic MBD4 event in the literature is a frameshift in an exonic poly(A)10 tract of MSI tumours, judged a bystander rather than a selected target — [PMID:12935920](https://pubmed.ncbi.nlm.nih.gov/12935920/)
- The same tract was the site of the originally described somatic mutations in MSI carcinomas, i.e. the recurrence is a property of the repeat, not of a selected residue — [PMID:10545939](https://pubmed.ncbi.nlm.nih.gov/10545939/)
- A long mononucleotide tract in a hypermutable context is precisely the shape of recurrence that statistical driver detection mistakes for selection — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

No recurrent MBD4 hotspot residue under positive selection has been published. What exists is a homopolymer that mutates reproducibly whenever mismatch repair fails. That will look like a hotspot to a position-frequency method and is not one. This is the weakest flag on the gene.

### disruption — untested (low)

Flags: `reportDisruption` · Groups: adult_solid

**Supporting / Refuting**

- None found either way.

No publication reporting a structural rearrangement disrupting MBD4 in cancer was found. A structural event removing MBD4 would be mechanistically coherent — any route to biallelic loss should produce the same hypermutator phenotype — but nothing has reported one, so `untested` is the honest direction rather than a borrowed `supporting`.

## Evidence against

Searched deliberately. `MBD4` with `bystander`, `no evidence`, `passenger` and `secondary` returned twenty-two papers, of which the material one is the gastric/colorectal MSI series concluding bystander status ([PMID:12935920](https://pubmed.ncbi.nlm.nih.gov/12935920/)). The somatic recurrence claim was tested against the mutational-heterogeneity argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) and fails it for the hotspot flag specifically: a poly(A)10 tract in an MMR-deficient genome will recur without selection.

The mode-of-action question — whether a classifier has read a gain of function as a loss — does not apply here. MBD4's pathogenic state is loss, confirmed by knockout mouse ([PMID:12130785](https://pubmed.ncbi.nlm.nih.gov/12130785/)), by a natural primate knockout ([PMID:37984997](https://pubmed.ncbi.nlm.nih.gov/37984997/)), by absent protein on immunohistochemistry in a human tumour ([PMID:31322271](https://pubmed.ncbi.nlm.nih.gov/31322271/)) and by the signature its absence leaves. The TSG call is right. No publication arguing that MBD4 is not a predisposition gene was found.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Germline MBD4 deficiency causes a multi-tumor predisposition syndrome. *American journal of human genetics* | 2022 | [PMID:35460607](https://pubmed.ncbi.nlm.nih.gov/35460607/) · [doi](https://doi.org/10.1016/j.ajhg.2022.03.018) |
| 2 | MBD4 guards against methylation damage and germ line deficiency predisposes to clonal hematopoiesis and early-onset AML. *Blood* | 2018 | [PMID:30049810](https://pubmed.ncbi.nlm.nih.gov/30049810/) · [doi](https://doi.org/10.1182/blood-2018-05-852566) |
| 3 | Germline MBD4 Mutations and Predisposition to Uveal Melanoma. *Journal of the National Cancer Institute* | 2021 | [PMID:32239153](https://pubmed.ncbi.nlm.nih.gov/32239153/) · [doi](https://doi.org/10.1093/jnci/djaa047) |
| 4 | Outlier response to anti-PD1 in uveal melanoma reveals germline MBD4 mutations in hypermutated tumors. *Nature communications* | 2018 | [PMID:29760383](https://pubmed.ncbi.nlm.nih.gov/29760383/) · [doi](https://doi.org/10.1038/s41467-018-04322-5) |
| 5 | MBD4 deficiency is predictive of response to immune checkpoint inhibitors in metastatic uveal melanoma patients. *European journal of cancer (Oxford, England : 1990)* | 2022 | [PMID:35863105](https://pubmed.ncbi.nlm.nih.gov/35863105/) · [doi](https://doi.org/10.1016/j.ejca.2022.06.033) |
| 6 | Enhanced CpG mutability and tumorigenesis in MBD4-deficient mice. *Science (New York, N.Y.)* | 2002 | [PMID:12130785](https://pubmed.ncbi.nlm.nih.gov/12130785/) · [doi](https://doi.org/10.1126/science.1073354) |
| 7 | A naturally occurring variant of MBD4 causes maternal germline hypermutation in primates. *Genome research* | 2023 | [PMID:37984997](https://pubmed.ncbi.nlm.nih.gov/37984997/) · [doi](https://doi.org/10.1101/gr.277977.123) |
| 8 | A germline MBD4 mutation was identified in a patient with colorectal oligopolyposis and early-onset cancer: A case report. *Oncology reports* | 2019 | [PMID:31322271](https://pubmed.ncbi.nlm.nih.gov/31322271/) · [doi](https://doi.org/10.3892/or.2019.7239) |
| 9 | The DNA repair gene MBD4 (MED1) is mutated in human carcinomas with microsatellite instability. *Nature genetics* | 1999 | [PMID:10545939](https://pubmed.ncbi.nlm.nih.gov/10545939/) · [doi](https://doi.org/10.1038/15443) |
| 10 | Most microsatellite unstable sporadic colorectal carcinomas carry MBD4 mutations. *British journal of cancer* | 2000 | [PMID:11104560](https://pubmed.ncbi.nlm.nih.gov/11104560/) · [doi](https://doi.org/10.1054/bjoc.2000.1482) |
| 11 | MBD4 mutations are rare in gastric carcinomas with microsatellite instability. *Cancer genetics and cytogenetics* | 2003 | [PMID:12935920](https://pubmed.ncbi.nlm.nih.gov/12935920/) · [doi](https://doi.org/10.1016/s0165-4608(03)00062-1) |
| 12 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MBD4",
  "hgnc_id": "",
  "aliases": [
    "MED1"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "likely",
  "summary": "MBD4 is a genuine autosomal-recessive cancer predisposition gene: biallelic germline loss of this methyl-CpG glycosylase produces a CpG>TpG hypermutator and predisposes to adenomatous polyposis, early-onset AML and uveal melanoma, with the mechanism confirmed in knockout mice. Its effect is mutational rather than growth-promoting, so the useful output is the signature and TMB; the somatic hotspot flag, by contrast, is unsupported and most likely fires on a poly(A) tract that MMR deficiency mutates without selection.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "adenomatous colorectal polyposis",
        "colorectal carcinoma",
        "uveal melanoma"
      ],
      "note": "The germline half is strong and replicated across three groups and three tumour types: biallelic loss-of-function variants cause a multi-organ predisposition syndrome with an SBS1 mutator phenotype, germline MBD4 is enriched 9.15-fold in 1,093 uveal melanomas, and Mbd4-null mice show three-fold higher CpG C-to-T transitions with accelerated Apc-driven tumours. The somatic half is weaker: the recurrent somatic event is a frameshift in a coding poly(A)10 tract of MSI tumours, judged a bystander rather than a selected driver."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists MBD4 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that MBD4 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric cancer cohort evidence for MBD4 was found; the published cases are adult-onset. Listing a recessive DNA-repair predisposition gene on a paediatric germline panel is a defensible prospective choice, and MBD4 loss demonstrably raises the germline mutation rate in a primate, but the class here rests on biology rather than on a paediatric cohort."
    }
  ],
  "events": [
    {
      "event": "germline",
      "panel_columns": [
        "reportGermlineVariant",
        "reportGermlineHotspot",
        "reportGermlineDisruption",
        "reportGermlineDeletion",
        "reportGermlineAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:35460607",
        "PMID:30049810",
        "PMID:32239153",
        "PMID:29760383",
        "PMID:31322271"
      ],
      "refuting": [],
      "note": "The best-supported flag on the gene, and the reason MBD4 belongs on a panel at all: biallelic germline loss causes a replicated multi-organ predisposition syndrome of adenomatous polyposis, early-onset AML and uveal melanoma. The syndrome is autosomal recessive and both routes to biallelic loss are published, but neither panel's setting distinguishes monoallelic from biallelic, so a heterozygous variant with an intact second allele can be reported as a risk finding when the evidence does not make it one. reportGermlineAmplification=TRUE has no literature behind it and is not a coherent mechanism for a glycosylase whose pathogenic state is absence."
    },
    {
      "event": "truncating",
      "panel_columns": [
        "reportNonsense",
        "reportSplice"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:35460607",
        "PMID:31322271",
        "PMID:37984997"
      ],
      "refuting": [
        "PMID:12935920"
      ],
      "note": "Truncation is unambiguously loss of function and unambiguously the pathogenic mechanism, confirmed by absent protein on immunohistochemistry in a human tumour and by germline hypermutation in a frameshift-homozygous macaque. The split to notice is that the supporting evidence is germline and the refuting evidence is somatic: a somatic truncating call in an MSI-H tumour is more likely a consequence of the MMR defect than a driver, while the same call in a microsatellite-stable tumour with a CpG>TpG-dominated signature is the real finding."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:29760383",
        "PMID:31322271",
        "PMID:32239153"
      ],
      "refuting": [],
      "note": "Somatic loss of the second MBD4 allele on a germline deleterious background is published in uveal melanoma, in further TCGA tumours and in colorectal cancer, and it produces the hypermutator phenotype. Confidence is moderate rather than high because these are second hits rather than recurrent homozygous deletions identified by a copy-number driver analysis; no cohort reporting MBD4 as a recurrently deleted region was found."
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
        "PMID:32239153"
      ],
      "refuting": [
        "PMID:12935920"
      ],
      "note": "Most MBD4 missense variants are benign polymorphisms; a minority are functionally deleterious and track with high TMB and the CpG>TpG hypermutator phenotype, but the published studies separated them only with a functional assay plus the tumour's mutational signature. A missense call reported without that context is close to uninterpretable."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:12935920",
        "PMID:10545939",
        "PMID:23770567"
      ],
      "note": "No recurrent MBD4 hotspot residue under positive selection has been published. What recurs is a frameshift in an exonic poly(A)10 tract that mismatch-repair-deficient tumours mutate reproducibly, and the study that tested selection rather than frequency concluded MBD4 is a bystander target in MSI-H tumours. A long mononucleotide tract in a hypermutable context is exactly the shape of recurrence that position-frequency methods mistake for selection, which makes this the weakest flag on the gene."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting a structural rearrangement disrupting MBD4 in cancer was found. Such an event would be mechanistically coherent, since any route to biallelic loss should give the same hypermutator phenotype, but nothing has reported one."
    }
  ],
  "panel_claims": {
    "gene": "MBD4",
    "panels": [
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
          "germline",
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
          },
          {
            "event": "germline",
            "label": "Germline predisposition variant",
            "columns": {
              "reportGermlineVariant": "VARIANT_NOT_LOST",
              "reportGermlineHotspot": "VARIANT_NOT_LOST",
              "reportGermlineDisruption": "VARIANT_NOT_LOST",
              "reportGermlineDeletion": "WILDTYPE_LOST",
              "reportGermlineAmplification": "TRUE"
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
          "germline",
          "tsg"
        ],
        "events": [
          {
            "event": "germline",
            "label": "Germline predisposition variant",
            "columns": {
              "reportGermlineVariant": "ANY",
              "reportGermlineHotspot": "ANY",
              "reportGermlineDisruption": "ANY",
              "reportGermlineDeletion": "ANY"
            }
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-3.0.0"
        ],
        "classes": [
          "germline",
          "tsg"
        ],
        "events": [
          "hotspot",
          "missense",
          "truncating",
          "disruption",
          "deletion",
          "germline"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "germline",
          "tsg"
        ],
        "events": [
          "germline"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:35460607",
      "type": "publication",
      "title": "Germline MBD4 deficiency causes a multi-tumor predisposition syndrome.",
      "journal": "American journal of human genetics",
      "year": 2022,
      "pmid": "35460607",
      "doi": "10.1016/j.ajhg.2022.03.018",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35460607/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30049810",
      "type": "publication",
      "title": "MBD4 guards against methylation damage and germ line deficiency predisposes to clonal hematopoiesis and early-onset AML.",
      "journal": "Blood",
      "year": 2018,
      "pmid": "30049810",
      "doi": "10.1182/blood-2018-05-852566",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30049810/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:32239153",
      "type": "publication",
      "title": "Germline MBD4 Mutations and Predisposition to Uveal Melanoma.",
      "journal": "Journal of the National Cancer Institute",
      "year": 2021,
      "pmid": "32239153",
      "doi": "10.1093/jnci/djaa047",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32239153/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:29760383",
      "type": "publication",
      "title": "Outlier response to anti-PD1 in uveal melanoma reveals germline MBD4 mutations in hypermutated tumors.",
      "journal": "Nature communications",
      "year": 2018,
      "pmid": "29760383",
      "doi": "10.1038/s41467-018-04322-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29760383/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:35863105",
      "type": "publication",
      "title": "MBD4 deficiency is predictive of response to immune checkpoint inhibitors in metastatic uveal melanoma patients.",
      "journal": "European journal of cancer (Oxford, England : 1990)",
      "year": 2022,
      "pmid": "35863105",
      "doi": "10.1016/j.ejca.2022.06.033",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35863105/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12130785",
      "type": "publication",
      "title": "Enhanced CpG mutability and tumorigenesis in MBD4-deficient mice.",
      "journal": "Science (New York, N.Y.)",
      "year": 2002,
      "pmid": "12130785",
      "doi": "10.1126/science.1073354",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12130785/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:37984997",
      "type": "publication",
      "title": "A naturally occurring variant of MBD4 causes maternal germline hypermutation in primates.",
      "journal": "Genome research",
      "year": 2023,
      "pmid": "37984997",
      "doi": "10.1101/gr.277977.123",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37984997/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:31322271",
      "type": "publication",
      "title": "A germline MBD4 mutation was identified in a patient with colorectal oligopolyposis and early-onset cancer: A case report.",
      "journal": "Oncology reports",
      "year": 2019,
      "pmid": "31322271",
      "doi": "10.3892/or.2019.7239",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31322271/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:10545939",
      "type": "publication",
      "title": "The DNA repair gene MBD4 (MED1) is mutated in human carcinomas with microsatellite instability.",
      "journal": "Nature genetics",
      "year": 1999,
      "pmid": "10545939",
      "doi": "10.1038/15443",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10545939/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:11104560",
      "type": "publication",
      "title": "Most microsatellite unstable sporadic colorectal carcinomas carry MBD4 mutations.",
      "journal": "British journal of cancer",
      "year": 2000,
      "pmid": "11104560",
      "doi": "10.1054/bjoc.2000.1482",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11104560/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12935920",
      "type": "publication",
      "title": "MBD4 mutations are rare in gastric carcinomas with microsatellite instability.",
      "journal": "Cancer genetics and cytogenetics",
      "year": 2003,
      "pmid": "12935920",
      "doi": "10.1016/s0165-4608(03)00062-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12935920/",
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
