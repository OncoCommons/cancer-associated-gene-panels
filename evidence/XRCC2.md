# XRCC2 — evidence as a cancer driver

XRCC2 is a RAD51 paralogue and an obligate subunit of the BCDX2 complex, which nucleates and extends RAD51 filaments during homologous recombination. It is a tumour suppressor in the protein-complex sense, and that is not in doubt. What is in doubt is everything actually claimed for it here. Three adult solid settings list XRCC2 as a somatic TSG with up to seven event classes flagged, `hotspot` among them; no publication was found reporting XRCC2 as a somatic driver in any tumour type, and XRCC2 does not appear once in the IntOGen cancer gene compendium, in any cohort or cancer type, filtered or unfiltered. Paediatric reporting sets germline events, which is the right *shape* for this gene — but only for the biallelic case. The caveats to state up front are two: XRCC2 **is** a confirmed Fanconi anaemia gene (FANCU), on a single family, with a ClinGen gene–disease validity of "Limited"; and the **heterozygous** claim that put XRCC2 on cancer gene lists in the first place — monoallelic predisposition to breast cancer — has been contradicted by three larger studies and is classified **Refuted** by the ClinGen Hereditary Cancer Gene Curation Expert Panel.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-09

*Verdict kept at `mixed-signals` on 2026-12-09* after re-testing against the rule that curated sources set the verdict. CACAO and six further sources carry XRCC2, which would normally make it `established`. It does not here, because **ClinGen classifies the monoallelic XRCC2–breast cancer relationship as `Refuted`** — the claim that put the gene on cancer panels in the first place — and rates the biallelic Fanconi anaemia group U relationship `Limited` on a single family. A curated authority saying no while others still list the gene is the case this verdict is for.

## Aliases searched

Aliases were read from NCBI Gene GeneID:7516 on 2026-12-08 (`otheraliases`: FANCU, POF17, SPGF50) and cross-checked against HGNC:12829 (rest.genenames.org, 2026-12-04), which lists FANCU as the only alias symbol. XRCC2 maps to 7q36.1. All three alias symbols belong to this gene: `FANCU` is the Fanconi anaemia complementation group designation, `POF17` the premature-ovarian-failure locus designation, `SPGF50` the spermatogenic-failure one.

The paralogue trap for this gene is live and was respected throughout. RAD51, RAD51B, RAD51C, RAD51D and XRCC3 papers are *not* XRCC2 papers; none of the RAD51C/RAD51D ovarian-cancer predisposition literature is cited here as XRCC2 evidence, even though it shares the BCDX2 complex.

| Query | Yield |
| --- | --- |
| `XRCC2[Title] AND breast cancer[Title]` | 29 papers; the substantive case-control series, both directions |
| `XRCC2[Title]` + mutation / susceptibility / predisposition | 25 papers; almost all germline risk, no somatic driver claim |
| `XRCC2[Title]` + somatic / driver / oncogene / tumour suppressor | 7 papers; 4 are plant or *Drosophila* work, 1 a SNP study, 1 the BCDX2 structure paper, 1 immunoglobulin gene conversion. No human somatic driver cohort. |
| `XRCC2[Title] AND (amplification OR overexpression OR copy number)[Title]` | 12 papers — **the counter-current this pass added.** None reports amplification; several report that *high* XRCC2 is pro-tumour (HCC, glioma, colorectal, NSCLC chemo/radio-resistance). |
| `XRCC2 AND cancer driver gene` (unrestricted, MeSH-mapped) | 2 papers in total. XRCC2 is effectively absent from the somatic driver-gene literature. |
| `FANCU` (unrestricted) | 10 papers, all Fanconi anaemia gene-list, review or structural context; confirms the FA link, adds no somatic cancer claim |
| `FANCU[Title]` | 0 — checked, empty |
| `POF17` (unrestricted) | 0 — checked, empty |
| `SPGF50` (unrestricted) | 0 — checked, empty |
| `XRCC2` + paediatric / childhood / children + cancer | 25 papers; none is a paediatric tumour cohort implicating XRCC2 |
| `XRCC2` + passenger / artefact / false positive / reappraisal / revisited / "not associated" | 18 papers; the useful ones are the negative germline association studies cited below |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | listed | — | ClinVar pathogenic: 6 locus/loci (p.Y226, p.E164fs, p.R64, c.122-1G, ...) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — TSG in mechanism only, low confidence; no germline class

The mechanistic case is strong and recent. Cryo-EM, AlphaFold2 modelling and single-molecule work on the RAD51B–RAD51C–RAD51D–XRCC2 complex show that RAD51C–RAD51D–XRCC2 mimics three RAD51 protomers aligned within a nucleoprotein filament, and that BCDX2 stimulates RAD51 nucleation and extension in reactions the authors describe as critical for tumour avoidance ([PMID:37344587](https://pubmed.ncbi.nlm.nih.gov/37344587/)). On that basis XRCC2 loss of function is the biologically plausible direction, and `tsg` is recorded here.

What does not exist is the cohort layer. No study was found reporting recurrent somatic mutation, deletion or disruption of XRCC2 as a driver event in any adult solid tumour. XRCC2 returns **zero rows** in the IntOGen cancer gene compendium — neither in the 4,478 filtered gene–cohort driver calls (633 genes) nor in the 23,444 unfiltered candidate rows of the 2024-06-18 release, which includes the metastatic WGS 2023 cohorts. An unrestricted PubMed search for XRCC2 with driver-gene terms returns two records in total. Comparison against the TCGA consensus driver catalogue ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)) is the standard a driver claim is held to; its gene list could not be retrieved in this session, so the absence stated here rests on IntOGen and on the literature search, not on that paper. Confidence is `low`: the class is right in principle and unsupported in practice.

**The counter-current is larger than the previous review recorded, and it matters for the amplification flag.** A dedicated search for XRCC2 with amplification, overexpression and copy-number terms returns twelve records, and several of them argue that *more* XRCC2 is worse for the host: XRCC2 is overexpressed in hepatocellular carcinoma, repairs mitochondrial DNA damage, maintains complex I activity and fuels malignant behaviour, with depletion impairing tumour proliferation in vivo ([PMID:33964350](https://pubmed.ncbi.nlm.nih.gov/33964350/)); and in 212 colorectal cancer patients PARP1 was upregulated in tumour, bound XRCC2 by immunoprecipitation, and an XRCC2 inhibitor suppressed PARP1-driven proliferation ([PMID:38907095](https://pubmed.ncbi.nlm.nih.gov/38907095/)). None of this is mutational evidence and none of it makes XRCC2 an oncogene — it is expression and cell-line work. It does mean the field is not unanimous that less XRCC2 is worse for the host, and a `tsg` label with an amplification flag beside it is reporting both signs at once.

**No germline class is recorded for this group.** One adult solid call assigns one. The only germline XRCC2 claim ever made for adults is monoallelic predisposition to breast cancer, and it is refuted (below). A heterozygous XRCC2 truncation is carried by 0.24% of cancer-free women, which is not a predisposition finding.

### Haematological — not reviewed

No panel in this repository lists XRCC2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that XRCC2 has no haematological role. It is worth flagging for whoever does look: Fanconi anaemia as a syndrome carries myeloid leukaemia risk, so a haematological search here would not be starting from nothing.

### Paediatric — germline, low confidence, and the disease is Fanconi anaemia

Exome and autozygosity analysis of a patient with a classic Fanconi anaemia phenotype identified a novel truncating XRCC2 mutation ([PMID:22232082](https://pubmed.ncbi.nlm.nih.gov/22232082/)). That was converted from association to demonstration four years later: wild-type XRCC2 complemented all three FA cellular phenotypes in the patient's cells — mitomycin C sensitivity, chromosome breakage and G2–M accumulation — and the patient's own p.R215X product was shown to be unstable, with reduced levels of the other BCDX2 subunits ([PMID:27208205](https://pubmed.ncbi.nlm.nih.gov/27208205/)). The same paper records that, like other FA genes acting downstream of FANCD2, biallelic XRCC2 mutation has **not** been associated with bone marrow failure.

So the paediatric germline link is real but narrow, and it is **biallelic**: one family, one complementation study, an FA subtype that does not present with the marrow failure that usually brings an FA patient to attention. Fanconi anaemia is a cancer-predisposition syndrome, so `germline` is the right class — but at low confidence, and on the recessive inheritance only. ClinGen's Hereditary Cancer GCEP rates XRCC2 – Fanconi anemia complementation group U (autosomal recessive) as **Limited** (2023-10-27). No paediatric tumour cohort implicating XRCC2 was found.

**What the heterozygous evidence actually supports: nothing.** This is the distinction a germline flag set to `ANY` cannot make, and it is the most important sentence in this file. Rare non-truncating XRCC2 variants occur at near-identical frequency in 3,548 non-BRCA1/2 familial breast cancer cases (0.6%) and 1,435 healthy controls (0.6%), with the only protein-truncating variant found in a control ([PMID:23054243](https://pubmed.ncbi.nlm.nih.gov/23054243/)). In 13,087 cases and 5,488 controls, truncating XRCC2 gave OR 0.94 (95% CI 0.26–4.19) against PALB2 4.69, ATM 3.26 and CHEK2 3.11 in the same design, and the authors conclude a substantial risk can be excluded ([PMID:28779002](https://pubmed.ncbi.nlm.nih.gov/28779002/)). The Polish founder allele c.96delT was found in 29 of 12,617 unselected cases (0.23%) and 11 of 4,599 cancer-free women (0.24%), OR 0.96, with loss of the wild-type allele in only 1 of 8 carrier tumours ([PMID:31463769](https://pubmed.ncbi.nlm.nih.gov/31463769/)) — no second hit, so no two-hit suppressor mechanism in breast tissue.

And the constitutional phenotypes that *are* established for heterozygous and compound XRCC2 genotypes are **not neoplastic**: premature ovarian insufficiency and non-obstructive azoospermia ([PMID:30489636](https://pubmed.ncbi.nlm.nih.gov/30489636/)), which is why the alias list carries POF17 and SPGF50. Those phenotypes support no `germline` class here, because `germline` means predisposition to cancer.

## Events

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting**

- none. No recurrent somatic hotspot has been described in XRCC2 in any tumour type.

**Refuting**

- XRCC2 returns zero rows in the IntOGen cancer gene compendium, filtered and unfiltered, across every cohort and cancer type in the 2024-06-18 release — [IntOGen](https://www.intogen.org/search?gene=XRCC2)
- No hotspot is reported in any cohort; this is the kind of claim that would have to survive the mutational-heterogeneity correction before it counted — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

Searched: `XRCC2[Title]` with hotspot, driver, somatic, oncogene and tumour-suppressor terms; `XRCC2` unrestricted with driver-gene terms. Nothing. Note also the internal oddity: a hotspot flag asserts recurrent site-specific change, which is an oncogene signature, on a gene every row classifies `likelihoodType=TSG`.

### missense — untested (moderate)

Groups: adult_solid

**Supporting**

- none for somatic missense.

**Refuting**

- Rare non-truncating XRCC2 variants were found at near-identical frequency in 3,548 non-BRCA1/2 familial breast cancer cases (0.6%) and 1,435 healthy controls (0.6%), with damaging and neutral predictions evenly represented in both groups — [PMID:23054243](https://pubmed.ncbi.nlm.nih.gov/23054243/)
- In 13,087 breast cancer cases and 5,488 controls, neither truncating nor missense XRCC2 variants gave an elevated risk, unlike ATM, CHEK2 and PALB2 in the same assay — [PMID:28779002](https://pubmed.ncbi.nlm.nih.gov/28779002/)

The entire XRCC2 missense literature is germline risk classification, and the germline signal is negative. Nothing addresses somatic missense at all.

### truncating — untested (moderate)

Groups: adult_solid

**Supporting**

- Mechanistic only: XRCC2 is an obligate BCDX2 subunit, so a truncating allele is a loss-of-function allele and the direction the panel assumes is the right one — [PMID:37344587](https://pubmed.ncbi.nlm.nih.gov/37344587/)

**Refuting**

- The founder truncating allele XRCC2 c.96delT (p.Phe32fs) was found in 29 of 12,617 unselected breast cancer cases (0.23%) and 11 of 4,599 cancer-free women (0.24%), OR 0.96 (95% CI 0.48–1.93); loss of the wild-type allele was seen in only 1 of 8 tumours from carriers — [PMID:31463769](https://pubmed.ncbi.nlm.nih.gov/31463769/)

This is the direction check the recurring trap asks for, and it comes out clean — XRCC2 truncation is loss of function, not a disguised gain. The problem is not the sign, it is that no somatic cohort has reported recurrent XRCC2 truncation as a driver. The absence of second-hit LOH in carrier tumours ([PMID:31463769](https://pubmed.ncbi.nlm.nih.gov/31463769/)) argues against a classic two-hit tumour suppressor mechanism operating on XRCC2 in breast tissue.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

Searched: XRCC2 with structural variant, rearrangement, fusion and disruption terms, and the unrestricted driver-gene query. Nothing was found in either direction. "Checked, empty" — the flag rests on the general TSG classification, not on data.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- none. No cohort reports recurrent homozygous deletion of XRCC2.

**Refuting**

- Pre-emptive: if a homozygous-deletion claim for XRCC2 emerges from a single cohort, it should be tested against the mutational-heterogeneity artefact before being treated as a driver — [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- none. No cohort reports recurrent XRCC2 amplification in any tumour type.

**Refuting**

- The flag sits on a row the same panel classifies TSG, which is the opposite sign; and XRCC2's expression literature, which is the only thing that could motivate a gain claim, is cell-line and prognostic work, not copy number — XRCC2 overexpression fuels hepatocellular carcinoma via mitochondrial DNA repair ([PMID:33964350](https://pubmed.ncbi.nlm.nih.gov/33964350/)), and PARP1-bound XRCC2 promotes colorectal tumour progression ([PMID:38907095](https://pubmed.ncbi.nlm.nih.gov/38907095/)).

This event is new to this review because that adult solid call was not in the previous pass. It is a blanket setting rather than a per-gene judgement, and the other adult solid settings leave amplification off for XRCC2.

### germline — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Exome sequencing of families with multiple breast-cancer-affected individuals found XRCC2 mutations in two families; a population-based screen found six probably pathogenic coding variants in 1,308 early-onset cases and none in 1,120 controls; ten affected families with truncating or probably deleterious missense variants were identified in total — [PMID:22464251](https://pubmed.ncbi.nlm.nih.gov/22464251/)
- A truncating XRCC2 mutation in a patient with classic Fanconi anaemia — [PMID:22232082](https://pubmed.ncbi.nlm.nih.gov/22232082/)
- Functional complementation: wild-type XRCC2 corrects mitomycin C sensitivity, chromosome breakage and G2–M accumulation in the patient's cells, establishing XRCC2/FANCU as an FA gene — [PMID:27208205](https://pubmed.ncbi.nlm.nih.gov/27208205/)

**Refuting**

- No excess of rare XRCC2 variants in 3,548 familial breast cancer cases versus 1,435 controls; the only protein-truncating variant detected was in a control — [PMID:23054243](https://pubmed.ncbi.nlm.nih.gov/23054243/)
- 13,087 cases and 5,488 controls: truncating XRCC2 OR 0.94 (95% CI 0.26–4.19), against PALB2 4.69, ATM 3.26 and CHEK2 3.11 in the same sequencing design; the authors conclude a substantial breast cancer risk from truncating XRCC2 variants can be excluded — [PMID:28779002](https://pubmed.ncbi.nlm.nih.gov/28779002/)
- 12,617 cases and 4,599 controls genotyped for the Polish founder truncating allele: OR 0.96, no cancer type enriched in carriers' relatives, authors conclude it is premature to consider XRCC2 a breast cancer predisposing gene — [PMID:31463769](https://pubmed.ncbi.nlm.nih.gov/31463769/)
- The established constitutional phenotypes of XRCC2 mutation include premature ovarian insufficiency and non-obstructive azoospermia, which are not oncological and therefore support no germline cancer class — [PMID:30489636](https://pubmed.ncbi.nlm.nih.gov/30489636/)

`mixed`, not `refuting`, because the two claims bundled under one flag have opposite answers, and the dividing line is **zygosity**. **Biallelic** XRCC2 loss causes Fanconi anaemia group U, a cancer-predisposition syndrome. **Monoallelic** XRCC2 loss does not predispose to breast cancer, and ClinGen classifies that association as Refuted. The flag as set — `ANY` on four germline event types, in two different panels — cannot tell those apart, and the common case it will return is the heterozygote with no demonstrated cancer risk.

This review did not establish whether XRCC2 was among the 34 genes sequenced in 60,466 cases and 53,461 controls by the Breast Cancer Association Consortium ([PMID:33471991](https://pubmed.ncbi.nlm.nih.gov/33471991/)); the abstract does not name the panel and the full text was not retrievable here. That study is cited only as the benchmark it set — protein-truncating variants in just five genes reached p < 0.0001 — not as direct XRCC2 evidence. Stating the gap rather than filling it.

## Sources

Resolved through PubMed on 2026-12-04 and 2026-12-08. Databases were read on 2026-12-08; their content can change under a stable URL. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Rare mutations in XRCC2 increase the risk of breast cancer. *Am J Hum Genet* | 2012 | [PMID:22464251](https://pubmed.ncbi.nlm.nih.gov/22464251/) · [doi](https://doi.org/10.1016/j.ajhg.2012.02.027) |
| 2 | Rare variants in XRCC2 as breast cancer susceptibility alleles. *J Med Genet* | 2012 | [PMID:23054243](https://pubmed.ncbi.nlm.nih.gov/23054243/) · [doi](https://doi.org/10.1136/jmedgenet-2012-101191) |
| 3 | Rare, protein-truncating variants in ATM, CHEK2 and PALB2, but not XRCC2, are associated with increased breast cancer risks. *J Med Genet* | 2017 | [PMID:28779002](https://pubmed.ncbi.nlm.nih.gov/28779002/) · [doi](https://doi.org/10.1136/jmedgenet-2017-104588) |
| 4 | Inherited variants in XRCC2 and the risk of breast cancer. *Breast Cancer Res Treat* | 2019 | [PMID:31463769](https://pubmed.ncbi.nlm.nih.gov/31463769/) · [doi](https://doi.org/10.1007/s10549-019-05415-5) |
| 5 | Exome sequencing reveals a novel Fanconi group defined by XRCC2 mutation. *J Med Genet* | 2012 | [PMID:22232082](https://pubmed.ncbi.nlm.nih.gov/22232082/) · [doi](https://doi.org/10.1136/jmedgenet-2011-100585) |
| 6 | Complementation of hypersensitivity to DNA interstrand crosslinking agents demonstrates that XRCC2 is a Fanconi anaemia gene. *J Med Genet* | 2016 | [PMID:27208205](https://pubmed.ncbi.nlm.nih.gov/27208205/) · [doi](https://doi.org/10.1136/jmedgenet-2016-103847) |
| 7 | Structure and function of the RAD51B-RAD51C-RAD51D-XRCC2 tumour suppressor. *Nature* | 2023 | [PMID:37344587](https://pubmed.ncbi.nlm.nih.gov/37344587/) · [doi](https://doi.org/10.1038/s41586-023-06179-1) |
| 8 | XRCC2 mutation causes premature ovarian insufficiency as well as non-obstructive azoospermia in humans. *Clin Genet* | 2019 | [PMID:30489636](https://pubmed.ncbi.nlm.nih.gov/30489636/) · [doi](https://doi.org/10.1111/cge.13475) |
| 9 | PARP1 bound to XRCC2 promotes tumor progression in colorectal cancer. *Discov Oncol* | 2024 | [PMID:38907095](https://pubmed.ncbi.nlm.nih.gov/38907095/) · [doi](https://doi.org/10.1007/s12672-024-01112-y) |
| 10 | XRCC2 repairs mitochondrial DNA damage and fuels malignant behavior in hepatocellular carcinoma. *Cancer Lett* | 2021 | [PMID:33964350](https://pubmed.ncbi.nlm.nih.gov/33964350/) · [doi](https://doi.org/10.1016/j.canlet.2021.04.026) |
| 11 | Breast Cancer Risk Genes - Association Analysis in More than 113,000 Women. *N Engl J Med* | 2021 | [PMID:33471991](https://pubmed.ncbi.nlm.nih.gov/33471991/) · [doi](https://doi.org/10.1056/NEJMoa1913948) |
| 12 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 14 | OncoKB — XRCC2 (Gene Type TSG, no therapeutic level) | — | [oncokb.org](https://www.oncokb.org/gene/XRCC2) |
| 15 | ClinGen gene–disease validity — XRCC2: breast Refuted, ovarian No Known Disease Relationship, Fanconi anemia group U Limited | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity) |
| 16 | NCBI Gene GeneID:7516 — XRCC2, 7q36.1, aliases FANCU, POF17, SPGF50 | — | [ncbi.nlm.nih.gov](https://www.ncbi.nlm.nih.gov/gene/7516) |
| 17 | IntOGen cancer gene compendium (2024-06-18 release) — XRCC2 absent, filtered and unfiltered | — | [intogen.org](https://www.intogen.org/search?gene=XRCC2) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "XRCC2",
  "hgnc_id": "HGNC:12829",
  "aliases": [
    "FANCU",
    "POF17",
    "SPGF50"
  ],
  "aliases_source": "NCBI Gene GeneID:7516, read 2026-12-08 via E-utilities esummary (otheraliases: FANCU, POF17, SPGF50); cross-checked against HGNC:12829 via rest.genenames.org on 2026-12-04, which lists FANCU as the only alias symbol.",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "XRCC2 is a genuine homologous-recombination tumour suppressor at the protein level, as an obligate subunit of the BCDX2 complex, but it has no somatic driver evidence in any tumour type and its best-known cancer claim - monoallelic predisposition to breast cancer - has been contradicted by three larger studies and is classified Refuted by ClinGen. The germline class is carried on biallelic Fanconi anaemia group U only, rated Limited by ClinGen on one family, while three adult solid panels assert somatic event classes that nothing in the literature supports.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "TSG in the mechanistic sense that XRCC2 is an obligate BCDX2 subunit (PMID:37344587); no cohort has shown recurrent somatic inactivation driving an adult solid tumour, XRCC2 has no IntOGen driver call in any cohort, and a counter-current reports high XRCC2 as pro-tumour in hepatocellular and colorectal cancer. No germline class is recorded for adults, because the only adult germline claim - monoallelic breast predisposition - is refuted."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists XRCC2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, and a pointed one: Fanconi anaemia as a syndrome carries myeloid leukaemia risk, so a search here would not start from nothing."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline",
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "Fanconi anaemia complementation group U"
      ],
      "note": "The only paediatric link is biallelic XRCC2 loss causing Fanconi anaemia group U, a cancer-predisposition syndrome, demonstrated by functional complementation in one family and rated Limited by ClinGen; no paediatric tumour cohort implicates XRCC2. The class is carried on the recessive genotype only - heterozygous carriers have no demonstrated cancer risk, and the established heterozygous phenotypes, premature ovarian insufficiency and azoospermia, are not neoplastic."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "DB:intogen-XRCC2"
      ],
      "note": "No recurrent somatic hotspot has been described in XRCC2 in any tumour type, and XRCC2 returns zero rows in the IntOGen compendium, filtered and unfiltered. A hotspot flag also asserts an oncogene signature on a gene every panel row classifies as TSG."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:23054243",
        "PMID:28779002"
      ],
      "note": "Somatic missense variants in XRCC2 have never been shown to drive a tumour; the whole XRCC2 missense literature is germline risk classification, and that signal is negative."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [
        "PMID:37344587"
      ],
      "refuting": [
        "PMID:31463769"
      ],
      "note": "Direction checks out - XRCC2 truncation is loss of function, not a disguised gain - but no somatic cohort reports recurrent XRCC2 truncation as a driver, and carrier tumours mostly retain the wild-type allele, arguing against a two-hit mechanism."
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
      "note": "Searched for structural variant, rearrangement, fusion and disruption evidence in XRCC2 and found nothing in either direction; checked, empty."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "DB:intogen-XRCC2",
        "PMID:23770567"
      ],
      "note": "No cohort reports recurrent homozygous deletion of XRCC2; any future single-cohort claim should be tested against the mutational-heterogeneity artefact first."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:33964350",
        "PMID:38907095"
      ],
      "note": "No cohort reports recurrent XRCC2 amplification, and the event is a blanket setting rather than a per-gene judgement, while the other adult solid settings leave it off. The only literature that could motivate a gain claim is expression and cell-line work reporting high XRCC2 as pro-tumour, which is the opposite sign to the TSG label on the same row."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22464251",
        "PMID:22232082",
        "PMID:27208205"
      ],
      "refuting": [
        "PMID:23054243",
        "PMID:28779002",
        "PMID:31463769",
        "PMID:30489636"
      ],
      "note": "The dividing line is zygosity: biallelic XRCC2 loss causes Fanconi anaemia group U, a cancer-predisposition syndrome, while the monoallelic breast cancer claim has been contradicted by three larger studies and is Refuted by ClinGen. Set to ANY, these flags cannot tell the two apart and will mostly return heterozygous truncations carried by 0.24% of cancer-free women, or constitutional alleles whose real phenotype is premature ovarian insufficiency or azoospermia."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "status": "listed",
      "role": "",
      "detail": "ClinVar pathogenic: 6 locus/loci (p.Y226, p.E164fs, p.R64, c.122-1G, ...)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:22464251",
      "type": "publication",
      "title": "Rare mutations in XRCC2 increase the risk of breast cancer.",
      "journal": "American journal of human genetics",
      "year": 2012,
      "pmid": "22464251",
      "doi": "10.1016/j.ajhg.2012.02.027",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22464251/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23054243",
      "type": "publication",
      "title": "Rare variants in XRCC2 as breast cancer susceptibility alleles.",
      "journal": "Journal of medical genetics",
      "year": 2012,
      "pmid": "23054243",
      "doi": "10.1136/jmedgenet-2012-101191",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23054243/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28779002",
      "type": "publication",
      "title": "Rare, protein-truncating variants in ATM, CHEK2 and PALB2, but not XRCC2, are associated with increased breast cancer risks.",
      "journal": "Journal of medical genetics",
      "year": 2017,
      "pmid": "28779002",
      "doi": "10.1136/jmedgenet-2017-104588",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28779002/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31463769",
      "type": "publication",
      "title": "Inherited variants in XRCC2 and the risk of breast cancer.",
      "journal": "Breast cancer research and treatment",
      "year": 2019,
      "pmid": "31463769",
      "doi": "10.1007/s10549-019-05415-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31463769/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22232082",
      "type": "publication",
      "title": "Exome sequencing reveals a novel Fanconi group defined by XRCC2 mutation.",
      "journal": "Journal of medical genetics",
      "year": 2012,
      "pmid": "22232082",
      "doi": "10.1136/jmedgenet-2011-100585",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22232082/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27208205",
      "type": "publication",
      "title": "Complementation of hypersensitivity to DNA interstrand crosslinking agents demonstrates that XRCC2 is a Fanconi anaemia gene.",
      "journal": "Journal of medical genetics",
      "year": 2016,
      "pmid": "27208205",
      "doi": "10.1136/jmedgenet-2016-103847",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27208205/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37344587",
      "type": "publication",
      "title": "Structure and function of the RAD51B-RAD51C-RAD51D-XRCC2 tumour suppressor.",
      "journal": "Nature",
      "year": 2023,
      "pmid": "37344587",
      "doi": "10.1038/s41586-023-06179-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37344587/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30489636",
      "type": "publication",
      "title": "XRCC2 mutation causes premature ovarian insufficiency as well as non-obstructive azoospermia in humans.",
      "journal": "Clinical genetics",
      "year": 2019,
      "pmid": "30489636",
      "doi": "10.1111/cge.13475",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30489636/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38907095",
      "type": "publication",
      "title": "PARP1 bound to XRCC2 promotes tumor progression in colorectal cancer.",
      "journal": "Discover oncology",
      "year": 2024,
      "pmid": "38907095",
      "doi": "10.1007/s12672-024-01112-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38907095/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33964350",
      "type": "publication",
      "title": "XRCC2 repairs mitochondrial DNA damage and fuels malignant behavior in hepatocellular carcinoma.",
      "journal": "Cancer letters",
      "year": 2021,
      "pmid": "33964350",
      "doi": "10.1016/j.canlet.2021.04.026",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33964350/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33471991",
      "type": "publication",
      "title": "Breast Cancer Risk Genes - Association Analysis in More than 113,000 Women.",
      "journal": "The New England journal of medicine",
      "year": 2021,
      "pmid": "33471991",
      "doi": "10.1056/NEJMoa1913948",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33471991/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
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
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:intogen-XRCC2",
      "type": "database",
      "title": "IntOGen cancer gene compendium (2024-06-18 release) — XRCC2 absent from both the filtered driver calls and the unfiltered candidate table",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.intogen.org/search?gene=XRCC2",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:oncokb-XRCC2",
      "type": "database",
      "title": "OncoKB — XRCC2, Gene Type TSG, no therapeutic level",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/XRCC2",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "DB:clingen-XRCC2",
      "type": "database",
      "title": "ClinGen gene–disease validity — XRCC2: breast cancer Refuted, ovarian No Known Disease Relationship, Fanconi anemia complementation group U Limited (2023-10-27)",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/gene-validity",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:ncbi-gene-7516",
      "type": "database",
      "title": "NCBI Gene — XRCC2, GeneID:7516, 7q36.1, also known as FANCU, POF17, SPGF50",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/7516",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
