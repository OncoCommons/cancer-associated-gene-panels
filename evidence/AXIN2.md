# AXIN2 — evidence as a cancer driver

AXIN2 (axin 2, also called conductin, HGNC:904, 17q24.1) is the paralogue of
AXIN1 in the β-catenin destruction complex, and it is simultaneously a direct
**target gene** of Wnt signalling — a fact that colours every expression-based
claim about it. Its cancer evidence comes in two independent strands, and the
panels in this repository flag both. Somatically, AXIN2 is inactivated by
frameshift mutation of its coding mononucleotide repeats in mismatch-repair
deficient colorectal ([PMID:11017067](https://pubmed.ncbi.nlm.nih.gov/11017067/))
and gastric ([PMID:18755497](https://pubmed.ncbi.nlm.nih.gov/18755497/)) cancers,
and by promoter hypermethylation specifically in MSI+ colorectal carcinoma
([PMID:16247484](https://pubmed.ncbi.nlm.nih.gov/16247484/)). In the germline, a
nonsense mutation segregating with oligodontia and colorectal neoplasia in a
Finnish family defined the oligodontia–colorectal cancer syndrome
([PMID:15042511](https://pubmed.ncbi.nlm.nih.gov/15042511/)), and a consecutive
French diagnostic series of 3,322 patients put loss-of-function AXIN2 variants at
0.24% frequency with an odds ratio of 11.89 against controls
([PMID:36502525](https://pubmed.ncbi.nlm.nih.gov/36502525/)). The refuting side is
equally specific and must be carried with the claim: germline AXIN2 mutations are
*not* associated with nonsyndromic colorectal cancer
([PMID:15841489](https://pubmed.ncbi.nlm.nih.gov/15841489/)), are rare in multiple
polyposis ([PMID:16941501](https://pubmed.ncbi.nlm.nih.gov/16941501/)) and are
rare in familial melanoma
([PMID:21294210](https://pubmed.ncbi.nlm.nih.gov/21294210/)). Do not read AXIN1's
file across to this one; they are different genes with different tumour spectra,
and only AXIN2 has a germline syndrome.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 6 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 6 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | ClinVar pathogenic: 41 locus/loci (p.Y777, p.F770fs, p.Y768fs, p.Q713, ...) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | listed | — | listed, no role assigned (on the germline panel's source list) |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — TSG + germline, high confidence

The somatic case is specific to a molecular subtype rather than general. AXIN2
frameshift mutations activate β-catenin/TCF signalling in colorectal cancers with
defective mismatch repair ([PMID:11017067](https://pubmed.ncbi.nlm.nih.gov/11017067/)); in gastric carcinoma the same
mononucleotide-repeat frameshifts were found in 28.1% of MSI-high tumours and in
**none** of the MSI-low or microsatellite-stable tumours ([PMID:18755497](https://pubmed.ncbi.nlm.nih.gov/18755497/)); and in
MSI+ colorectal carcinoma AXIN2 is silenced by promoter methylation, with forced
re-expression causing rapid cell death in an MSI+ line ([PMID:16247484](https://pubmed.ncbi.nlm.nih.gov/16247484/)). Outside MSI
tumours the somatic signal is thin: 2 of 73 hepatocellular carcinomas ([PMID:12101426](https://pubmed.ncbi.nlm.nih.gov/12101426/)).
A curator should read "AXIN2 truncating" as an MSI-context finding first.

The germline case is the stronger of the two and is the reason AXIN2 sits on
hereditary cancer panels. The index Finnish family carried Arg656Stop segregating
with oligodontia and colorectal neoplasia in eight of eleven affected members
([PMID:15042511](https://pubmed.ncbi.nlm.nih.gov/15042511/)). The French diagnostic cohort found 10 distinct pathogenic variants
in 11 unrelated individuals, 0.24% of 3,322 consecutive patients, with an odds
ratio of 11.89 (95% CI 5.10–28.93) versus controls, adenomatous polyposis in 91%
of carriers scoped, and multiple tooth agenesis in at least 60% ([PMID:36502525](https://pubmed.ncbi.nlm.nih.gov/36502525/)). An
independent polyposis study found four pathogenic variants in four families with
loss of heterozygosity as a second hit in two tumours ([PMID:34817745](https://pubmed.ncbi.nlm.nih.gov/34817745/)).

What the germline evidence does **not** support is unselected testing: AXIN2
germline mutations are not associated with nonsyndromic colorectal cancer
([PMID:15841489](https://pubmed.ncbi.nlm.nih.gov/15841489/)), occur at low frequency in multiple polyposis compared with MUTYH
([PMID:16941501](https://pubmed.ncbi.nlm.nih.gov/16941501/)), and are rare in familial melanoma ([PMID:21294210](https://pubmed.ncbi.nlm.nih.gov/21294210/)). Germline variant
reporting is correct; the interpretation attached to it should
be "rare, syndromic, high penetrance when real", not "a common CRC risk gene".

### Haematological — no driver role found, low confidence

Reviewed on its own terms. No panel here lists AXIN2 in the haematological group,
and `AXIN2[Title] AND (leukemia OR leukaemia OR lymphoma OR myeloma)[Title]`
returns two records, both cell-line microRNA studies in which AXIN2 is the
*target* of a miRNA rather than a mutated gene: miR-222-3p promoting AML cell
proliferation by targeting Axin2 ([PMID:35780585](https://pubmed.ncbi.nlm.nih.gov/35780585/)) and miR-1246 targeting AXIN2 and
GSK-3β in chemoresistant leukaemia lines ([PMID:34093820](https://pubmed.ncbi.nlm.nih.gov/34093820/)). Neither reports an AXIN2
mutation, deletion or amplification in a patient sample. The class recorded is
`none` — reviewed, nothing found — rather than an unassessed gap.

### Paediatric — TSG, low confidence; the germline flag is adult-onset in its cancer phenotype

Two paediatric tumours have been screened. In hepatoblastoma, 2 of 37 tumours
carried larger frameshift deletions (52 bp and 1,624 bp) and one carried a
somatic point mutation ([PMID:15538750](https://pubmed.ncbi.nlm.nih.gov/15538750/)). In sporadic medulloblastoma, a screen of 116
biopsies and 11 cell lines found a single tumour-specific 2 bp insertion in exon
5 causing C-terminal truncation, in a tumour with nuclear β-catenin; two further
"mutations" turned out to be predicted germline variants and rare polymorphisms,
and overexpressing DIX-domain-deleted AXIN2 activated Wnt signalling ([PMID:17373666](https://pubmed.ncbi.nlm.nih.gov/17373666/)).
One somatic hit in 116 tumours is a real but small number, which is why the
confidence here is low rather than moderate.

The hepatoblastoma paper also contains the trap that matters most for this gene.
Conductin/AXIN2 mRNA and protein were **up**-regulated in hepatoblastomas relative
to adjacent liver, and highest in tumours with activating β-catenin mutations,
because AXIN2 is a direct Wnt target gene ([PMID:15538750](https://pubmed.ncbi.nlm.nih.gov/15538750/)). High AXIN2 expression in
a tumour is therefore evidence that the Wnt pathway is on, not evidence that
AXIN2 is an oncogene — a distinction any expression- or copy-number-derived call
for this gene has to respect. Germline reporting in paediatric disease is
defensible for ascertainment (oligodontia presents in childhood) but the cancer phenotype it
predicts is adult-onset colorectal disease, mean age at diagnosis 52.5 years in
the polyposis families ([PMID:34817745](https://pubmed.ncbi.nlm.nih.gov/34817745/)).

## Events

### hotspot — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Worth being explicit, because a repeat-tract frameshift can look like a
hotspot in a variant table: in MSI-high gastric cancer the AXIN2 events are
frameshifts in exon 8 mononucleotide repeats ([PMID:18755497](https://pubmed.ncbi.nlm.nih.gov/18755497/)), and their recurrence
is a property of the repair defect as much as of selection on AXIN2.

### missense — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- The germline missense variant c.2405G>C p.Arg802Thr creates an alternate splice form producing a frameshift, and the proband carrier was affected by CRC/polyposis — [PMID:34817745](https://pubmed.ncbi.nlm.nih.gov/34817745/)

**Refuting**

- Two of the three AXIN2 "mutations" found in a 116-tumour medulloblastoma screen (Glu408Lys, Ser738Phe) were due to predicted germline mutations and rare polymorphisms, not somatic drivers — [PMID:17373666](https://pubmed.ncbi.nlm.nih.gov/17373666/)

A bare AXIN2 missense variant has little published interpretation. The one
mechanism that is demonstrated — a missense change that destroys the DIX domain
and converts AXIN2 into a Wnt activator in reporter assays ([PMID:17373666](https://pubmed.ncbi.nlm.nih.gov/17373666/)) — argues
that domain context, not the substitution itself, is what should drive the
call.

### truncating — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Frameshift AXIN2 mutations cause colorectal cancer with defective mismatch repair by activating β-catenin/TCF signalling — [PMID:11017067](https://pubmed.ncbi.nlm.nih.gov/11017067/)
- AXIN2 frameshifts in 9 of 32 MSI-high gastric carcinomas (28.1%) and in none of the 60 MSI-low or MSS tumours — [PMID:18755497](https://pubmed.ncbi.nlm.nih.gov/18755497/)
- Loss-of-function germline AXIN2 variants: 0.24% of 3,322 consecutive patients, odds ratio 11.89 (95% CI 5.10–28.93) versus controls, adenomatous polyposis in 91% of those scoped — [PMID:36502525](https://pubmed.ncbi.nlm.nih.gov/36502525/)
- Arg656Stop segregating with oligodontia and colorectal neoplasia in a Finnish family, plus a de novo frameshift in an unrelated patient — [PMID:15042511](https://pubmed.ncbi.nlm.nih.gov/15042511/)

**Refuting**

- None found.

The MSI qualifier is the practical point. A truncating AXIN2 call in an
MSI-high tumour sits in a background where mononucleotide-repeat frameshifts are
common, so it is better read as consistent with the tumour's biology than as an
independent driver finding; a truncating call in a microsatellite-stable tumour
is the rarer and more informative one.

### disruption — supporting (low)

Groups: adult_solid, paediatric

**Supporting**

- Larger deletions of 52 bp and 1,624 bp leading to frameshifts in 2 of 37 hepatoblastomas, plus one somatic point mutation — [PMID:15538750](https://pubmed.ncbi.nlm.nih.gov/15538750/)

**Refuting**

- None found.

The AXIN1 review found that historical RT-PCR-based reports of large AXIN
deletions in brain tumours were artefacts of the gene's inverted repeats; AXIN2
is a different locus and that specific artefact has not been shown here, but the
same methodological caution applies to a 2004 RT-PCR result.

### deletion — untested (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found.

Two mechanisms of biallelic AXIN2 loss *are* documented and both are invisible
to deletion reporting: LOH as the second hit in germline carriers' tumours
([PMID:34817745](https://pubmed.ncbi.nlm.nih.gov/34817745/)) and extensive promoter methylation specific to MSI+ colorectal
carcinoma, with forced re-expression causing rapid cell death ([PMID:16247484](https://pubmed.ncbi.nlm.nih.gov/16247484/)).
If the aim is to catch AXIN2 loss, methylation and LOH are where it is.

### amplification — untested (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

This flag carries a specific hazard rather than merely being unsupported.
AXIN2 is a direct transcriptional **target** of Wnt signalling, so AXIN2 mRNA and
protein are elevated in tumours with activating CTNNB1 mutations ([PMID:15538750](https://pubmed.ncbi.nlm.nih.gov/15538750/));
any pipeline that infers gain from expression will systematically mark
Wnt-activated tumours as AXIN2-high when the causal lesion is elsewhere in the
pathway.

### germline — mixed (high)

Groups: adult_solid, paediatric

**Supporting**

- Arg656Stop segregates with oligodontia and colorectal neoplasia; first evidence of a new hereditary colorectal cancer gene — [PMID:15042511](https://pubmed.ncbi.nlm.nih.gov/15042511/)
- 11 unrelated carriers of 10 pathogenic variants; OR 11.89 (95% CI 5.10–28.93); 91% with adenomatous polyposis, 40% with digestive cancer, ≥60% with tooth agenesis — [PMID:36502525](https://pubmed.ncbi.nlm.nih.gov/36502525/)
- Four pathogenic variants in four polyposis families, with LOH as a second hit in two carriers' tumours and mean age at CRC/polyposis of 52.5 years — [PMID:34817745](https://pubmed.ncbi.nlm.nih.gov/34817745/)

**Refuting**

- Germline AXIN2 mutations are **not** associated with nonsyndromic colorectal cancer — [PMID:15841489](https://pubmed.ncbi.nlm.nih.gov/15841489/)
- Low frequency of AXIN2 mutations, against a high frequency of MUTYH mutations, in patients with multiple polyposis — [PMID:16941501](https://pubmed.ncbi.nlm.nih.gov/16941501/)
- AXIN2 germline mutations are rare in familial melanoma — [PMID:21294210](https://pubmed.ncbi.nlm.nih.gov/21294210/)

This is the clearest `mixed` in the batch and the split is not a conflict: the
supporting studies ascertained on polyposis or oligodontia, the refuting ones on
unselected or differently-selected cancer. Reporting a germline AXIN2
loss-of-function variant is justified; reporting it as a general colorectal risk
factor is not.

## Evidence against

Searched deliberately, and the refuting literature for AXIN2 is substantial
enough to shape the claim rather than merely decorate it. Three studies argue
against a general germline role — [PMID:15841489](https://pubmed.ncbi.nlm.nih.gov/15841489/) (not associated with nonsyndromic
CRC), [PMID:16941501](https://pubmed.ncbi.nlm.nih.gov/16941501/) (low frequency in multiple polyposis, where MUTYH dominates)
and [PMID:21294210](https://pubmed.ncbi.nlm.nih.gov/21294210/) (rare in familial melanoma) — and all three are cited in the
germline event above rather than hidden here.

Two further cautions emerged that are methodological rather than epidemiological.
AXIN2 is a direct Wnt target gene, so its expression rises when the pathway is
activated by lesions elsewhere ([PMID:15538750](https://pubmed.ncbi.nlm.nih.gov/15538750/)); any expression- or
inference-derived call for this gene inherits that confound. And the recurrent
somatic AXIN2 event is a mononucleotide-repeat frameshift in mismatch-repair
deficient tumours ([PMID:18755497](https://pubmed.ncbi.nlm.nih.gov/18755497/)), a context in which repeat-tract frameshifts
accumulate for reasons unrelated to selection on the individual gene.

Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) applies here in its specific form: AXIN2's somatic
recurrence is concentrated in hypermutated MSI tumours, which is precisely the
background against which recurrence is least informative. The counterweight is
that the MSI gastric series found the frameshifts in 28.1% of MSI-high tumours
and **zero** of 60 non-MSI-high tumours, and that AXIN2 re-expression kills MSI+
colorectal cells ([PMID:16247484](https://pubmed.ncbi.nlm.nih.gov/16247484/)) — functional evidence that does not depend on
frequency.

**Aliases searched.** NCBI Gene GeneID:8313 lists AXIL and ODCRCS. **Conductin** is the name much of
the European literature publishes under and is not in NCBI's alias field; it was
added from the titles PubMed returned, and it is the alias that produced the
hepatoblastoma and medulloblastoma evidence used above. ODCRCS is the syndrome
acronym (oligodontia–colorectal cancer syndrome) rather than a gene name in use.

| Alias | Searched | Yield |
| --- | --- | --- |
| conductin | `conductin[Title]`, `conductin AND hepatoblastoma` | Produced the hepatoblastoma series ({p15538750}) and the medulloblastoma screen ({p17373666}) — both missed by `AXIN2[Title]` alone in some queries. |
| AXIL | `AXIL[Title]` | Nothing relevant; the string also matches unrelated words in truncated indexing. |
| ODCRCS | `ODCRCS[Title]` | Nothing — used as a syndrome abbreviation in text, not in titles. |
| AXIN1 / axin | checked, excluded | The paralogue. All AXIN1 hits were routed to the AXIN1 review and none is cited here. |

## Sources

Every publication below was resolved through PubMed E-utilities on 2026-12-08 and its title, journal, year and DOI copied from the API response.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Mutations in AXIN2 cause colorectal cancer with defective mismatch repair by activating beta-catenin/TCF signalling. *Nature genetics* | 2000 | [PMID:11017067](https://pubmed.ncbi.nlm.nih.gov/11017067/) · [doi](https://doi.org/10.1038/79859) |
| 2 | Frameshift mutations of Wnt pathway genes AXIN2 and TCF7L2 in gastric carcinomas with high microsatellite instability. *Human pathology* | 2009 | [PMID:18755497](https://pubmed.ncbi.nlm.nih.gov/18755497/) · [doi](https://doi.org/10.1016/j.humpath.2008.06.006) |
| 3 | Epigenetic silencing of AXIN2 in colorectal carcinoma with microsatellite instability. *Oncogene* | 2006 | [PMID:16247484](https://pubmed.ncbi.nlm.nih.gov/16247484/) · [doi](https://doi.org/10.1038/sj.onc.1209009) |
| 4 | Mutations and elevated transcriptional activity of conductin (AXIN2) in hepatoblastomas. *The Journal of pathology* | 2004 | [PMID:15538750](https://pubmed.ncbi.nlm.nih.gov/15538750/) · [doi](https://doi.org/10.1002/path.1662) |
| 5 | Mutations of the Wnt antagonist AXIN2 (Conductin) result in TCF-dependent transcription in medulloblastomas. *International journal of cancer* | 2007 | [PMID:17373666](https://pubmed.ncbi.nlm.nih.gov/17373666/) · [doi](https://doi.org/10.1002/ijc.22675) |
| 6 | Mutational spectrum of beta-catenin, AXIN1, and AXIN2 in hepatocellular carcinomas and hepatoblastomas. *Oncogene* | 2002 | [PMID:12101426](https://pubmed.ncbi.nlm.nih.gov/12101426/) · [doi](https://doi.org/10.1038/sj.onc.1205591) |
| 7 | Mutations in AXIN2 cause familial tooth agenesis and predispose to colorectal cancer. *American journal of human genetics* | 2004 | [PMID:15042511](https://pubmed.ncbi.nlm.nih.gov/15042511/) · [doi](https://doi.org/10.1086/386293) |
| 8 | AXIN2 germline testing in a French cohort validates pathogenic variants as a rare cause of predisposition to colorectal polyposis and cancer. *Genes, chromosomes & cancer* | 2023 | [PMID:36502525](https://pubmed.ncbi.nlm.nih.gov/36502525/) · [doi](https://doi.org/10.1002/gcc.23112) |
| 9 | Rare germline variants in the AXIN2 gene in families with colonic polyposis and colorectal cancer. *Familial cancer* | 2022 | [PMID:34817745](https://pubmed.ncbi.nlm.nih.gov/34817745/) · [doi](https://doi.org/10.1007/s10689-021-00283-9) |
| 10 | Germline mutations of AXIN2 are not associated with nonsyndromic colorectal cancer. *Human mutation* | 2005 | [PMID:15841489](https://pubmed.ncbi.nlm.nih.gov/15841489/) · [doi](https://doi.org/10.1002/humu.20189) |
| 11 | Low frequency of AXIN2 mutations and high frequency of MUTYH mutations in patients with multiple polyposis. *Human mutation* | 2006 | [PMID:16941501](https://pubmed.ncbi.nlm.nih.gov/16941501/) · [doi](https://doi.org/10.1002/humu.9460) |
| 12 | AXIN2 germline mutations are rare in familial melanoma. *Genes, chromosomes & cancer* | 2011 | [PMID:21294210](https://pubmed.ncbi.nlm.nih.gov/21294210/) · [doi](https://doi.org/10.1002/gcc.20855) |
| 13 | miRNA-222-3p enhances the proliferation and suppresses the apoptosis of acute myeloid leukemia cells by targeting Axin2 and modulating the Wnt/β-catenin pathway. *Biochemical and biophysical research communications* | 2022 | [PMID:35780585](https://pubmed.ncbi.nlm.nih.gov/35780585/) · [doi](https://doi.org/10.1016/j.bbrc.2022.06.054) |
| 14 | MicroRNA-1246 by Targeting AXIN2 and GSK-3β Overcomes Drug Resistance and Induces Apoptosis in Chemo-resistant Leukemia Cells. *Journal of Cancer* | 2021 | [PMID:34093820](https://pubmed.ncbi.nlm.nih.gov/34093820/) · [doi](https://doi.org/10.7150/jca.58522) |
| 15 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AXIN2",
  "hgnc_id": "HGNC:904",
  "aliases": [
    "AXIL",
    "ODCRCS",
    "conductin",
    "axin2",
    "Axin2"
  ],
  "aliases_source": "NCBI Gene GeneID:8313, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "AXIN2 is an established Wnt-pathway tumour suppressor with two distinct claims behind it: somatic frameshift inactivation in mismatch-repair-deficient colorectal and gastric cancer, and a rare autosomal dominant predisposition syndrome (oligodontia–colorectal cancer syndrome) with an odds ratio near 12 for colorectal predisposition in a consecutive diagnostic series. The germline claim is specifically supported for syndromic/polyposis presentations and specifically refuted for nonsyndromic colorectal cancer and for familial melanoma.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "mismatch-repair-deficient colorectal cancer",
        "MSI-high gastric carcinoma",
        "colorectal polyposis (germline)"
      ],
      "note": "Somatic frameshift inactivation confined to MSI tumours plus a rare high-penetrance germline predisposition syndrome with an odds ratio near 12; the germline claim is supported for syndromic/polyposis ascertainment and explicitly refuted for nonsyndromic colorectal cancer and familial melanoma."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Searched under the symbol and under conductin; the only haematological records are two cell-line microRNA studies in which AXIN2 is a miRNA target, with no mutation, deletion or amplification reported in patient samples."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "hepatoblastoma",
        "medulloblastoma"
      ],
      "note": "Three somatic events in 37 hepatoblastomas and one in 116 medulloblastomas — real but sparse; germline reporting here predicts an adult-onset colorectal phenotype whose childhood manifestation is tooth agenesis rather than cancer."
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
      "note": "No recurrent AXIN2 hotspot codon has been published. The recurrent somatic site in AXIN2 is a coding mononucleotide repeat that slips in mismatch-repair-deficient tumours, which is a different phenomenon and is captured by the truncating flag. Nothing tests a hotspot claim either way."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:34817745"
      ],
      "refuting": [
        "PMID:17373666"
      ],
      "note": "Only one AXIN2 missense variant with evidence behind it was found: p.Arg802Thr, which segregated with colorectal cancer or polyposis and acts by creating an alternative splice form that frameshifts. Against that, the two AXIN2 missense changes reported in medulloblastoma were predicted germline variants and rare polymorphisms rather than somatic drivers. There is no systematic functional annotation of AXIN2 missense variants comparable to the one available for AXIN1."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:11017067",
        "PMID:18755497",
        "PMID:36502525",
        "PMID:15042511"
      ],
      "refuting": [],
      "note": "Truncating AXIN2 mutations activate β-catenin/TCF signalling in mismatch-repair-deficient colorectal cancer and occur in 28.1% of MSI-high gastric carcinomas and in none without MSI. In the germline, loss-of-function variants carry an odds ratio of 11.89 for colorectal predisposition and define the oligodontia–colorectal cancer syndrome. Both the somatic and germline arms are truncating-variant claims, which makes this the best-supported event in the file."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:15538750"
      ],
      "refuting": [],
      "note": "Two of 37 hepatoblastomas carried larger intragenic deletions of 52 bp and 1,624 bp producing frameshifts. That is the only direct evidence found for structural disruption of AXIN2 in a tumour, and it is one small series detected by RT-PCR and SSCP rather than by structural variant calling. Confidence is low accordingly."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No study reporting focal homozygous deletion of AXIN2 as a driver event was found. The documented second-hit mechanisms are loss of heterozygosity in germline carriers' tumours and promoter hypermethylation in MSI+ colorectal carcinoma, neither of which a homozygous-deletion caller detects. The flag is unsupported rather than contradicted."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting AXIN2 amplification as a cancer event was found. AXIN2 is a negative regulator of Wnt signalling, so gain of the gene has no obvious oncogenic reading."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:15042511",
        "PMID:36502525",
        "PMID:34817745"
      ],
      "refuting": [
        "PMID:15841489",
        "PMID:16941501",
        "PMID:21294210"
      ],
      "note": "Germline loss-of-function AXIN2 variants define the oligodontia–colorectal cancer syndrome and carry an odds ratio of 11.89 for colorectal predisposition in a consecutive diagnostic series, with LOH as a demonstrated second hit. What divides the evidence is ascertainment: the same gene is not associated with nonsyndromic colorectal cancer, is a low-frequency finding in multiple polyposis relative to MUTYH, and is rare in familial melanoma. The flag is right; the interpretation attached to it must be syndrome-specific."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 6 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 6 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
    },
    {
      "resource": "cacao",
      "status": "listed",
      "role": "",
      "detail": "ClinVar pathogenic: 41 locus/loci (p.Y777, p.F770fs, p.Y768fs, p.Q713, ...)",
      "url": "https://github.com/sigven/cacao",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cpsr",
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned",
      "url": "https://sigven.github.io/cpsr/articles/virtual_panels.html",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier2",
      "status": "unchecked",
      "role": "",
      "detail": "in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too.",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "role": "TSG",
      "detail": "Gene Type: TSG",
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
      "status": "listed",
      "role": "",
      "detail": "listed, no role assigned (on the germline panel's source list)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:11017067",
      "type": "publication",
      "title": "Mutations in AXIN2 cause colorectal cancer with defective mismatch repair by activating beta-catenin/TCF signalling.",
      "journal": "Nature genetics",
      "year": 2000,
      "pmid": "11017067",
      "doi": "10.1038/79859",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11017067/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18755497",
      "type": "publication",
      "title": "Frameshift mutations of Wnt pathway genes AXIN2 and TCF7L2 in gastric carcinomas with high microsatellite instability.",
      "journal": "Human pathology",
      "year": 2009,
      "pmid": "18755497",
      "doi": "10.1016/j.humpath.2008.06.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18755497/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16247484",
      "type": "publication",
      "title": "Epigenetic silencing of AXIN2 in colorectal carcinoma with microsatellite instability.",
      "journal": "Oncogene",
      "year": 2006,
      "pmid": "16247484",
      "doi": "10.1038/sj.onc.1209009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16247484/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15538750",
      "type": "publication",
      "title": "Mutations and elevated transcriptional activity of conductin (AXIN2) in hepatoblastomas.",
      "journal": "The Journal of pathology",
      "year": 2004,
      "pmid": "15538750",
      "doi": "10.1002/path.1662",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15538750/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:17373666",
      "type": "publication",
      "title": "Mutations of the Wnt antagonist AXIN2 (Conductin) result in TCF-dependent transcription in medulloblastomas.",
      "journal": "International journal of cancer",
      "year": 2007,
      "pmid": "17373666",
      "doi": "10.1002/ijc.22675",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17373666/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12101426",
      "type": "publication",
      "title": "Mutational spectrum of beta-catenin, AXIN1, and AXIN2 in hepatocellular carcinomas and hepatoblastomas.",
      "journal": "Oncogene",
      "year": 2002,
      "pmid": "12101426",
      "doi": "10.1038/sj.onc.1205591",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12101426/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15042511",
      "type": "publication",
      "title": "Mutations in AXIN2 cause familial tooth agenesis and predispose to colorectal cancer.",
      "journal": "American journal of human genetics",
      "year": 2004,
      "pmid": "15042511",
      "doi": "10.1086/386293",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15042511/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36502525",
      "type": "publication",
      "title": "AXIN2 germline testing in a French cohort validates pathogenic variants as a rare cause of predisposition to colorectal polyposis and cancer.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2023,
      "pmid": "36502525",
      "doi": "10.1002/gcc.23112",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36502525/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34817745",
      "type": "publication",
      "title": "Rare germline variants in the AXIN2 gene in families with colonic polyposis and colorectal cancer.",
      "journal": "Familial cancer",
      "year": 2022,
      "pmid": "34817745",
      "doi": "10.1007/s10689-021-00283-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34817745/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15841489",
      "type": "publication",
      "title": "Germline mutations of AXIN2 are not associated with nonsyndromic colorectal cancer.",
      "journal": "Human mutation",
      "year": 2005,
      "pmid": "15841489",
      "doi": "10.1002/humu.20189",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15841489/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16941501",
      "type": "publication",
      "title": "Low frequency of AXIN2 mutations and high frequency of MUTYH mutations in patients with multiple polyposis.",
      "journal": "Human mutation",
      "year": 2006,
      "pmid": "16941501",
      "doi": "10.1002/humu.9460",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16941501/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21294210",
      "type": "publication",
      "title": "AXIN2 germline mutations are rare in familial melanoma.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2011,
      "pmid": "21294210",
      "doi": "10.1002/gcc.20855",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21294210/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35780585",
      "type": "publication",
      "title": "miRNA-222-3p enhances the proliferation and suppresses the apoptosis of acute myeloid leukemia cells by targeting Axin2 and modulating the Wnt/β-catenin pathway.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2022,
      "pmid": "35780585",
      "doi": "10.1016/j.bbrc.2022.06.054",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35780585/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34093820",
      "type": "publication",
      "title": "MicroRNA-1246 by Targeting AXIN2 and GSK-3β Overcomes Drug Resistance and Induces Apoptosis in Chemo-resistant Leukemia Cells.",
      "journal": "Journal of Cancer",
      "year": 2021,
      "pmid": "34093820",
      "doi": "10.7150/jca.58522",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34093820/",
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
