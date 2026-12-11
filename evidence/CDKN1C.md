# CDKN1C — evidence as a cancer driver

CDKN1C (cyclin dependent kinase inhibitor 1C, p57^Kip2, 11p15.5, HGNC:1786) is the third CIP/KIP CDK inhibitor and the only **imprinted** gene in this batch: it is expressed from the maternal allele, it sits in the 11p15.5 imprinted domain, and its dosage is controlled by the KCNQ1OT1 imprinting centre. That one fact reorganises everything a panel needs to know about it. CDKN1C is a genuine cancer predisposition gene — loss-of-function variants cause Beckwith-Wiedemann spectrum, which carries embryonal tumour risk — but in sporadic adult tumours it is silenced by **promoter methylation and loss of imprinting**, not by mutation or deletion. Seven event types are reported in adults; only `deletion` and the germline set in children. **The paediatric set is the better-calibrated one**, and that is the operational finding of this review.

The second finding is specific enough to change screening advice and is worth stating plainly. CDKN1C-mediated Beckwith-Wiedemann spectrum has a **different tumour risk profile from the other BWS molecular subtypes**: across 113 literature cases plus a registry cohort, reported tumours were neuroblastoma, acute lymphocytic leukaemia, superficial spreading melanoma and intratubular germ cell neoplasia, with the authors concluding that the **absence of Wilms tumour and hepatoblastoma** suggests screening for those may not be needed while neuroblastoma risk warrants screening ([PMID:38822599](https://pubmed.ncbi.nlm.nih.gov/38822599/)). A separate registry series of 21 CDKN1C-BWSp cases found tumour development infrequent, with one mediastinal ganglioneuroma ([PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)). So: a real germline cancer predisposition gene, with a modest and tissue-skewed risk that is not the textbook BWS risk.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | TSG | Tumor_Suppressor; 2 of 30 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | listed | — | ClinVar pathogenic: 48 locus/loci (c.391+2T, p.P302fs, p.S282, p.D93, ...) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | absent | — | — |
| MSK-IMPACT Heme | absent | — | — |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — TSG + germline, moderate confidence; but the mechanism is epigenetic

The tumour suppressor function is not in doubt — CDKN1C negatively regulates cell proliferation and its reduced expression is associated with poor outcome across tumour types, reviewed as "the hallmarks of CDKN1C in cancer" ([PMID:21447370](https://pubmed.ncbi.nlm.nih.gov/21447370/)). What matters for a panel is **how** it is lost, and the consistent answer is transcriptional silencing rather than coding lesion:

- In breast cancer, CDKN1C is a candidate tumour suppressor inactivated by promoter hypermethylation ([PMID:18325103](https://pubmed.ncbi.nlm.nih.gov/18325103/)); downregulated CDKN1C drives tumorigenesis and associates with poor overall survival ([PMID:29428729](https://pubmed.ncbi.nlm.nih.gov/29428729/)) and correlates with immune infiltrate and therapy response ([PMID:34464504](https://pubmed.ncbi.nlm.nih.gov/34464504/)).
- In cervical squamous carcinoma, promoter methylation together with elevated SKP2 downregulates CDKN1C ([PMID:37257769](https://pubmed.ncbi.nlm.nih.gov/37257769/)).
- In small cell lung cancer, CDYL promotes chemoresistance by placing H3K27me3 at the CDKN1C promoter ([PMID:31367252](https://pubmed.ncbi.nlm.nih.gov/31367252/)).
- In hepatocellular and colorectal carcinoma, CDKN1C is suppressed post-transcriptionally by miR-221 ([PMID:18521080](https://pubmed.ncbi.nlm.nih.gov/18521080/), [PMID:21278784](https://pubmed.ncbi.nlm.nih.gov/21278784/)).

None of those is a hotspot, a missense variant, a truncation or a homozygous deletion. A DNA-level panel will see a wild-type CDKN1C in each of them.

**Germline in adults.** The germline evidence is BWS and its adult-ascertainable relatives. CDKN1C pathogenic variants account for 5–10% of BWS spectrum, with higher incidence in familial cases ([PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)); familial transmission is documented ([PMID:41577651](https://pubmed.ncbi.nlm.nih.gov/41577651/), [PMID:18395877](https://pubmed.ncbi.nlm.nih.gov/18395877/)); and CDKN1C variants in the mothers of BWS patients are associated with HELLP syndrome and pre-eclampsia ([PMID:19386358](https://pubmed.ncbi.nlm.nih.gov/19386358/)) — an adult phenotype that can be the first clue to a family's CDKN1C status.

**The interpretation trap.** CDKN1C variants are bidirectional: loss-of-function causes the overgrowth disorder BWS, while **gain-of-function** mutations in the PCNA-binding domain cause the growth-*restriction* disorders IMAGe syndrome and Silver-Russell syndrome ([PMID:25262539](https://pubmed.ncbi.nlm.nih.gov/25262539/), [PMID:33076988](https://pubmed.ncbi.nlm.nih.gov/33076988/), [PMID:33443097](https://pubmed.ncbi.nlm.nih.gov/33443097/)). A CDKN1C missense variant therefore cannot be interpreted by consequence type alone; its position matters, and a PCNA-domain variant means the opposite of a BWS variant.

### Haematological — no driver role, low confidence

Reviewed, and no evidence was found that CDKN1C is a recurrently altered driver in any haematological malignancy; no panel here lists it in this group. The haematological hits are effector biology: dual EZH1/EZH2 inhibition arrests B-ALL cells through upregulation of CDKN1C and TP53INP1 ([PMID:36280659](https://pubmed.ncbi.nlm.nih.gov/36280659/)), which says CDKN1C is Polycomb-repressed in B-ALL — consistent with the epigenetic silencing theme above, and a mechanism no DNA flag detects. Acute lymphocytic leukaemia does appear among tumours reported in CDKN1C-BWSp patients ([PMID:38822599](https://pubmed.ncbi.nlm.nih.gov/38822599/)), but that is germline predisposition, counted in the paediatric row.

`none` with `low` confidence: low because the conclusion rests on the absence of a haematological CDKN1C mutation survey rather than on one that looked and reported nothing.

### Paediatric — TSG + germline, high confidence

This is where CDKN1C belongs, and the paediatric two-event set matches the evidence closely.

**Germline.** Beckwith-Wiedemann spectrum is a paediatric overgrowth and tumour-predisposition disorder of the 11p15.5 imprinted locus; CDKN1C loss-of-function variants cause 5–10% of it ([PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)), with genotype–phenotype correlations, novel mutations and functional characterisation established across cohorts ([PMID:20503313](https://pubmed.ncbi.nlm.nih.gov/20503313/), [PMID:26077438](https://pubmed.ncbi.nlm.nih.gov/26077438/)) and a mouse model reproducing fetal overgrowth ([PMID:21729874](https://pubmed.ncbi.nlm.nih.gov/21729874/)). The CDKN1C-specific tumour spectrum — neuroblastoma, ALL, melanoma, intratubular germ cell neoplasia, and notably **not** Wilms tumour or hepatoblastoma — is set out in [PMID:38822599](https://pubmed.ncbi.nlm.nih.gov/38822599/), with the caveat from a second series that tumours are infrequent in this subtype ([PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)).

**Somatic, in a paediatric tumour.** Imprinted CDKN1C is a tumour suppressor in **rhabdoid tumour**, where it is reactivated by restoration of SMARCB1 and by histone deacetylase inhibitors ([PMID:19221586](https://pubmed.ncbi.nlm.nih.gov/19221586/)). Again the lesion is epigenetic silencing downstream of another driver, not a CDKN1C mutation — which is why reporting `deletion` but not hotspot, missense or truncating is defensible, even though a deletion flag will also miss a methylation event.

A further mechanism specific to this locus: CDKN1C silencing in BWS is associated with hypomethylation at KvDMR1 ([PMID:14627666](https://pubmed.ncbi.nlm.nih.gov/14627666/)), and CDKN1C sits in an imprinted gene network with ZAC and KCNQ1OT1/LIT1 ([PMID:15888726](https://pubmed.ncbi.nlm.nih.gov/15888726/)). About 60% of BWS spectrum is caused by KCNQ1OT1:TSS-DMR hypomethylation rather than by a CDKN1C variant ([PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)) — so a negative CDKN1C sequencing result does not exclude the syndrome, and a panel reporting CDKN1C should say so.

## Events

### germline — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- CDKN1C pathogenic variants cause 5–10% of Beckwith-Wiedemann spectrum, more in familial cases; 21-case registry series with tumour risk analysis. *Cancers* 2022 — [PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)
- 113 literature cases plus registry cohort define the CDKN1C-BWSp tumour spectrum: neuroblastoma, ALL, melanoma, intratubular germ cell neoplasia; Wilms tumour and hepatoblastoma absent. *Am J Med Genet A* 2024 — [PMID:38822599](https://pubmed.ncbi.nlm.nih.gov/38822599/)
- Clinical spectrum and functional characterisation of CDKN1C mutations in BWS. *Hum Mutat* 2015 — [PMID:26077438](https://pubmed.ncbi.nlm.nih.gov/26077438/); genotype–phenotype correlations [PMID:20503313](https://pubmed.ncbi.nlm.nih.gov/20503313/)
- Mouse Cdkn1c model reproduces the fetal overgrowth phenotype. *Dis Model Mech* 2011 — [PMID:21729874](https://pubmed.ncbi.nlm.nih.gov/21729874/)

**Refuting**

- Tumour development in CDKN1C-associated BWSp is **infrequent** — one tumour (mediastinal ganglioneuroma) in 21 cases — so the predisposition is real but low-penetrance for malignancy. *Cancers* 2022 — [PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)
- Gain-of-function CDKN1C variants in the PCNA domain cause IMAGe and Silver-Russell syndromes, the opposite phenotype, so not every rare germline CDKN1C variant indicates BWS or tumour risk. *Trends Mol Med* 2014 — [PMID:25262539](https://pubmed.ncbi.nlm.nih.gov/25262539/)

Both panels set these flags and both are right to. Note that imprinting makes inheritance parent-of-origin dependent: the pathogenic allele is expressed only when maternally inherited, so a germline report must carry the inheritance caveat to be actionable.

### deletion — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- CDKN1C is a tumour suppressor in rhabdoid tumour, with reduced expression reversed by SMARCB1 restoration — loss of CDKN1C function is tumour-promoting in a paediatric tumour. *PLoS One* 2009 — [PMID:19221586](https://pubmed.ncbi.nlm.nih.gov/19221586/)
- Reduced CDKN1C expression drives tumorigenesis and predicts poor survival in breast cancer. *Biochem Biophys Res Commun* 2018 — [PMID:29428729](https://pubmed.ncbi.nlm.nih.gov/29428729/)

**Refuting**

- The dominant inactivation route is promoter hypermethylation and loss of imprinting, not copy loss: breast cancer [PMID:18325103](https://pubmed.ncbi.nlm.nih.gov/18325103/), cervical carcinoma [PMID:37257769](https://pubmed.ncbi.nlm.nih.gov/37257769/), small cell lung cancer [PMID:31367252](https://pubmed.ncbi.nlm.nih.gov/31367252/)
- Roughly 60% of BWS spectrum is caused by KCNQ1OT1:TSS-DMR hypomethylation rather than any CDKN1C DNA lesion. *Cancers* 2022 — [PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)

`mixed` is the right call and `low` is the right confidence: the functional consequence of losing CDKN1C is well established, but no cohort was found reporting recurrent focal homozygous CDKN1C deletion as a driver event, and the published mechanism is epigenetic. A further wrinkle from imprinting: because only the maternal allele is expressed, **loss of the single active allele is functionally complete inactivation**, so a heterozygous deletion can matter here in a way it would not for a non-imprinted tumour suppressor — which argues for `heterozygous deletion`/LOH-aware handling rather than for a homozygous-deletion flag.

### missense — mixed (moderate)

Groups: adult_solid

**Supporting**

- CDKN1C missense variants are functionally characterised and genotype–phenotype correlated in BWS. *Hum Mutat* 2015 — [PMID:26077438](https://pubmed.ncbi.nlm.nih.gov/26077438/); *Am J Med Genet A* 2010 — [PMID:20503313](https://pubmed.ncbi.nlm.nih.gov/20503313/)

**Refuting**

- PCNA-domain missense variants are **gain-of-function** and cause growth restriction, not overgrowth or tumour predisposition — the same event type with the opposite meaning. *Trends Mol Med* 2014 — [PMID:25262539](https://pubmed.ncbi.nlm.nih.gov/25262539/); Silver-Russell hotspot [PMID:33076988](https://pubmed.ncbi.nlm.nih.gov/33076988/)
- No cohort of sporadic adult tumours reporting recurrent somatic CDKN1C missense was found.

This event is not reported in children. The evidence that exists is germline and developmental; a somatic missense call in an adult tumour has nothing behind it, and even in the germline the direction of effect depends on the domain.

### truncating — mixed (moderate)

Groups: adult_solid

**Supporting**

- Truncating and splice-disrupting CDKN1C variants cause BWS; one such variant reduces RNA splicing efficiency and identified a splicing enhancer. *Am J Med Genet A* 2004 — [PMID:15150778](https://pubmed.ncbi.nlm.nih.gov/15150778/); clinical series [PMID:31804259](https://pubmed.ncbi.nlm.nih.gov/31804259/)

**Refuting**

- No cohort reporting recurrent **somatic** truncating CDKN1C mutation in sporadic tumours was found; the silencing mechanism in sporadic cancer is epigenetic. *Biochim Biophys Acta* 2011 — [PMID:21447370](https://pubmed.ncbi.nlm.nih.gov/21447370/); *BMC Cancer* 2008 — [PMID:18325103](https://pubmed.ncbi.nlm.nih.gov/18325103/)

The event is real in the germline and unevidenced somatically — a distinction the single `nonsense` flag cannot express, and the reason this row is `mixed` rather than `supporting`.

### hotspot — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way for a **somatic** hotspot.

The only recurrent-residue claim in the CDKN1C literature is a germline **Silver-Russell** hotspot in the PCNA-binding domain ([PMID:33076988](https://pubmed.ncbi.nlm.nih.gov/33076988/)) — a growth-restriction syndrome, not cancer. Reporting a somatic hotspot in this gene on the strength of that would be a category error.

### disruption — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way. No recurrent CDKN1C fusion or structural rearrangement was found in cancer.

Structural events at 11p15.5 that matter in BWS act on the imprinting centre and the wider domain rather than on the CDKN1C gene body ([PMID:15888726](https://pubmed.ncbi.nlm.nih.gov/15888726/), [PMID:11414765](https://pubmed.ncbi.nlm.nih.gov/11414765/)).

### amplification — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- CDKN1C is a CDK inhibitor whose cancer-associated state is reduced expression; the published lesions are silencing and loss, never gain. *Biochim Biophys Acta* 2011 — [PMID:21447370](https://pubmed.ncbi.nlm.nih.gov/21447370/); *Biochem Biophys Res Commun* 2018 — [PMID:29428729](https://pubmed.ncbi.nlm.nih.gov/29428729/)

Amplification is reported alongside a TSG call. The same pattern appears on CDKN1A, CDKN1B and CDKN2C in this batch, which suggests a default rather than a gene-specific claim — worth raising once rather than four times.

## Evidence against

Searched deliberately. The counter-evidence here is not that CDKN1C is a passenger — it clearly is not — but that **the panels' DNA-level event flags are aimed at the wrong mechanism**, and that is a more actionable finding:

1. **Sporadic inactivation is epigenetic.** Promoter hypermethylation, H3K27me3 deposition, Polycomb repression and miR-221 all silence CDKN1C with the gene intact ([PMID:18325103](https://pubmed.ncbi.nlm.nih.gov/18325103/), [PMID:31367252](https://pubmed.ncbi.nlm.nih.gov/31367252/), [PMID:36280659](https://pubmed.ncbi.nlm.nih.gov/36280659/), [PMID:18521080](https://pubmed.ncbi.nlm.nih.gov/18521080/)).
2. **Most BWS is not a CDKN1C variant.** About 60% is KCNQ1OT1:TSS-DMR hypomethylation ([PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)), so a negative CDKN1C result does not exclude the syndrome.
3. **Variant direction is domain-dependent.** PCNA-domain gain-of-function causes the opposite phenotype ([PMID:25262539](https://pubmed.ncbi.nlm.nih.gov/25262539/)).
4. **Tumour penetrance in CDKN1C-BWSp is low and the spectrum is not the classic one** ([PMID:38822599](https://pubmed.ncbi.nlm.nih.gov/38822599/), [PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/)).

The Lawrence 2013 artefact test ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) does not apply: no CDKN1C claim here rests on a mutation-recurrence *P* value in a sequencing cohort.

## Aliases searched

NCBI Gene GeneID:1028 lists six aliases, including two disease abbreviations. The disease aliases matter more than usual for this gene, since the germline literature is indexed by syndrome.

| Alias | Searched | Yield |
| --- | --- | --- |
| `CDKN1C` (HGNC symbol) | yes | both the BWS and the sporadic-cancer literature |
| `p57` / `p57Kip2` / `KIP2` | yes | the methylation, miRNA and rhabdoid tumour literature |
| `BWS` / `BWCR` | yes | the Beckwith-Wiedemann clinical and tumour-risk literature |
| `WBS` | yes | **a collision, not a yield** — `WBS` is also used for Williams-Beuren syndrome, an unrelated 7q11.23 disorder; nothing from those hits is cited here |

The `WBS` collision is recorded because it is exactly the trap this skill warns about: the alias is real, and most of what it returns is a different disease.

## Sources

Resolved through PubMed on 2026-12-08; titles, journals, years and DOIs are as the API returned them.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Expanded phenotype and cancer risk in patients with Beckwith-Wiedemann spectrum caused by CDKN1C variants. *Am J Med Genet A* | 2024 | [PMID:38822599](https://pubmed.ncbi.nlm.nih.gov/38822599/) · [doi](https://doi.org/10.1002/ajmg.a.63777) |
| 2 | Clinical Spectrum and Tumour Risk Analysis in Patients with Beckwith-Wiedemann Syndrome Due to CDKN1C Pathogenic Variants. *Cancers* | 2022 | [PMID:35954470](https://pubmed.ncbi.nlm.nih.gov/35954470/) · [doi](https://doi.org/10.3390/cancers14153807) |
| 3 | Mutations of the Imprinted CDKN1C Gene as a Cause of the Overgrowth Beckwith-Wiedemann Syndrome: Clinical Spectrum and Functional Characterization. *Hum Mutat* | 2015 | [PMID:26077438](https://pubmed.ncbi.nlm.nih.gov/26077438/) · [doi](https://doi.org/10.1002/humu.22824) |
| 4 | CDKN1C (p57(Kip2)) analysis in Beckwith-Wiedemann syndrome (BWS) patients: Genotype-phenotype correlations, novel mutations, and polymorphisms. *Am J Med Genet A* | 2010 | [PMID:20503313](https://pubmed.ncbi.nlm.nih.gov/20503313/) · [doi](https://doi.org/10.1002/ajmg.a.33453) |
| 5 | CDKN1C mutations: two sides of the same coin. *Trends Mol Med* | 2014 | [PMID:25262539](https://pubmed.ncbi.nlm.nih.gov/25262539/) · [doi](https://doi.org/10.1016/j.molmed.2014.09.001) |
| 6 | Novel mutation points to a hot spot in CDKN1C causing Silver-Russell syndrome. *Clin Epigenetics* | 2020 | [PMID:33076988](https://pubmed.ncbi.nlm.nih.gov/33076988/) · [doi](https://doi.org/10.1186/s13148-020-00945-y) |
| 7 | Deep exploration of a CDKN1C mutation causing a mixture of Beckwith-Wiedemann and IMAGe syndromes revealed a novel transcript associated with developmental delay. *J Med Genet* | 2022 | [PMID:33443097](https://pubmed.ncbi.nlm.nih.gov/33443097/) · [doi](https://doi.org/10.1136/jmedgenet-2020-107401) |
| 8 | CDKN1C mutation in Wiedemann-Beckwith syndrome patients reduces RNA splicing efficiency and identifies a splicing enhancer. *Am J Med Genet A* | 2004 | [PMID:15150778](https://pubmed.ncbi.nlm.nih.gov/15150778/) · [doi](https://doi.org/10.1002/ajmg.a.30020) |
| 9 | Rare clinical findings in three sporadic cases of Beckwith-Wiedemann syndrome due to novel mutations in the CDKN1C gene. *Clin Dysmorphol* | 2020 | [PMID:31804259](https://pubmed.ncbi.nlm.nih.gov/31804259/) · [doi](https://doi.org/10.1097/MCD.0000000000000307) |
| 10 | Fetal overgrowth in the Cdkn1c mouse model of Beckwith-Wiedemann syndrome. *Dis Model Mech* | 2011 | [PMID:21729874](https://pubmed.ncbi.nlm.nih.gov/21729874/) · [doi](https://doi.org/10.1242/dmm.007328) |
| 11 | A Case of Familial CDKN1C-Related Beckwith-Wiedemann Syndrome. *Prenat Diagn* | 2026 | [PMID:41577651](https://pubmed.ncbi.nlm.nih.gov/41577651/) · [doi](https://doi.org/10.1002/pd.70075) |
| 12 | Familial Beckwith-Wiedemann syndrome due to CDKN1C mutation manifesting with recurring omphalocele. *Prenat Diagn* | 2008 | [PMID:18395877](https://pubmed.ncbi.nlm.nih.gov/18395877/) · [doi](https://doi.org/10.1002/pd.1991) |
| 13 | CDKN1C mutations in HELLP/preeclamptic mothers of Beckwith-Wiedemann Syndrome (BWS) patients. *Placenta* | 2009 | [PMID:19386358](https://pubmed.ncbi.nlm.nih.gov/19386358/) · [doi](https://doi.org/10.1016/j.placenta.2009.03.013) |
| 14 | Silencing of CDKN1C (p57KIP2) is associated with hypomethylation at KvDMR1 in Beckwith-Wiedemann syndrome. *J Med Genet* | 2003 | [PMID:14627666](https://pubmed.ncbi.nlm.nih.gov/14627666/) · [doi](https://doi.org/10.1136/jmg.40.11.797) |
| 15 | ZAC, LIT1 (KCNQ1OT1) and p57KIP2 (CDKN1C) are in an imprinted gene network that may play a role in Beckwith-Wiedemann syndrome. *Nucleic Acids Res* | 2005 | [PMID:15888726](https://pubmed.ncbi.nlm.nih.gov/15888726/) · [doi](https://doi.org/10.1093/nar/gki555) |
| 16 | Imprinting status of 11p15 genes in Beckwith-Wiedemann syndrome patients with CDKN1C mutations. *Genomics* | 2001 | [PMID:11414765](https://pubmed.ncbi.nlm.nih.gov/11414765/) · [doi](https://doi.org/10.1006/geno.2001.6549) |
| 17 | Imprinted CDKN1C is a tumor suppressor in rhabdoid tumor and activated by restoration of SMARCB1 and histone deacetylase inhibitors. *PLoS One* | 2009 | [PMID:19221586](https://pubmed.ncbi.nlm.nih.gov/19221586/) · [doi](https://doi.org/10.1371/journal.pone.0004482) |
| 18 | The hallmarks of CDKN1C (p57, KIP2) in cancer. *Biochim Biophys Acta* | 2011 | [PMID:21447370](https://pubmed.ncbi.nlm.nih.gov/21447370/) · [doi](https://doi.org/10.1016/j.bbcan.2011.03.002) |
| 19 | CDKN1C/p57kip2 is a candidate tumor suppressor gene in human breast cancer. *BMC Cancer* | 2008 | [PMID:18325103](https://pubmed.ncbi.nlm.nih.gov/18325103/) · [doi](https://doi.org/10.1186/1471-2407-8-68) |
| 20 | Downregulated CDKN1C/p57(kip2) drives tumorigenesis and associates with poor overall survival in breast cancer. *Biochem Biophys Res Commun* | 2018 | [PMID:29428729](https://pubmed.ncbi.nlm.nih.gov/29428729/) · [doi](https://doi.org/10.1016/j.bbrc.2018.02.052) |
| 21 | CDKN1C as a prognostic biomarker correlated with immune infiltrates and therapeutic responses in breast cancer patients. *J Cell Mol Med* | 2021 | [PMID:34464504](https://pubmed.ncbi.nlm.nih.gov/34464504/) · [doi](https://doi.org/10.1111/jcmm.16880) |
| 22 | Promoter methylation and enhanced SKP2 are associated with the downregulation of CDKN1C in cervical squamous cell carcinoma. *Cell Signal* | 2023 | [PMID:37257769](https://pubmed.ncbi.nlm.nih.gov/37257769/) · [doi](https://doi.org/10.1016/j.cellsig.2023.110735) |
| 23 | CDYL promotes the chemoresistance of small cell lung cancer by regulating H3K27 trimethylation at the CDKN1C promoter. *Theranostics* | 2019 | [PMID:31367252](https://pubmed.ncbi.nlm.nih.gov/31367252/) · [doi](https://doi.org/10.7150/thno.33680) |
| 24 | MiR-221 controls CDKN1C/p57 and CDKN1B/p27 expression in human hepatocellular carcinoma. *Oncogene* | 2008 | [PMID:18521080](https://pubmed.ncbi.nlm.nih.gov/18521080/) · [doi](https://doi.org/10.1038/onc.2008.178) |
| 25 | MicroRNA-221 inhibits CDKN1C/p57 expression in human colorectal carcinoma. *Acta Pharmacol Sin* | 2011 | [PMID:21278784](https://pubmed.ncbi.nlm.nih.gov/21278784/) · [doi](https://doi.org/10.1038/aps.2010.206) |
| 26 | Dual inhibition of EZH1/2 induces cell cycle arrest of B cell acute lymphoblastic leukemia cells through upregulation of CDKN1C and TP53INP1. *Int J Hematol* | 2023 | [PMID:36280659](https://pubmed.ncbi.nlm.nih.gov/36280659/) · [doi](https://doi.org/10.1007/s12185-022-03469-8) |
| 27 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CDKN1C",
  "hgnc_id": "HGNC:1786",
  "aliases": [
    "p57",
    "p57Kip2",
    "KIP2",
    "BWS",
    "BWCR",
    "WBS"
  ],
  "aliases_source": "NCBI Gene GeneID:1028, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "CDKN1C is an imprinted tumour suppressor at 11p15.5 and an established germline cancer predisposition gene: loss-of-function variants cause 5-10% of Beckwith-Wiedemann spectrum, with a CDKN1C-specific tumour risk skewed to neuroblastoma and notably lacking Wilms tumour and hepatoblastoma. In sporadic tumours it is inactivated by promoter methylation and loss of imprinting rather than by mutation or deletion, so the paediatric two events are better calibrated than the adult seven.",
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
        "breast",
        "cervical squamous cell carcinoma",
        "small cell lung cancer",
        "hepatocellular carcinoma",
        "colorectal"
      ],
      "note": "Reduced CDKN1C expression is tumour-promoting and prognostic across several adult carcinomas, but the published mechanism is promoter hypermethylation, H3K27me3 and miRNA repression with the gene intact, so hotspot, missense, truncating, disruption and amplification reporting is aimed at lesions that have not been shown to occur somatically."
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
      "note": "Reviewed and no recurrently altered driver role was found; no panel here lists CDKN1C in this group. The haematological literature shows CDKN1C as a Polycomb-repressed target de-repressed by EZH1/2 inhibition in B-ALL, which is effector biology rather than a CDKN1C lesion."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "Beckwith-Wiedemann spectrum",
        "neuroblastoma",
        "rhabdoid tumour",
        "acute lymphoblastic leukaemia"
      ],
      "note": "Germline loss-of-function causes Beckwith-Wiedemann spectrum with a documented tumour spectrum of neuroblastoma, ALL, melanoma and intratubular germ cell neoplasia but not Wilms tumour or hepatoblastoma, and CDKN1C is an epigenetically silenced tumour suppressor in rhabdoid tumour reactivated by SMARCB1 restoration."
    }
  ],
  "events": [
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:35954470",
        "PMID:38822599",
        "PMID:26077438",
        "PMID:20503313",
        "PMID:21729874"
      ],
      "refuting": [
        "PMID:25262539"
      ],
      "note": "CDKN1C loss-of-function causes 5-10% of Beckwith-Wiedemann spectrum with a defined, modest and tissue-skewed tumour risk. The refuting entry is a direction problem rather than a denial: PCNA-domain gain-of-function variants cause IMAGe and Silver-Russell syndromes instead. Because the gene is imprinted, pathogenicity is parent-of-origin dependent and a report must say so."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:19221586",
        "PMID:29428729"
      ],
      "refuting": [
        "PMID:18325103",
        "PMID:37257769",
        "PMID:31367252",
        "PMID:35954470"
      ],
      "note": "Losing CDKN1C function is clearly tumour-promoting, including in paediatric rhabdoid tumour, but no cohort reporting recurrent focal homozygous CDKN1C deletion as a driver was found and the documented route is epigenetic silencing. Because only the maternal allele is expressed, loss of one active allele is functionally complete, so LOH-aware handling fits this gene better than a homozygous-deletion flag."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:26077438",
        "PMID:20503313"
      ],
      "refuting": [
        "PMID:25262539",
        "PMID:33076988"
      ],
      "note": "Functionally characterised CDKN1C missense variants exist but all of them are germline and developmental, and PCNA-domain missense variants are gain-of-function causing the opposite phenotype. No cohort of sporadic adult tumours reporting recurrent somatic CDKN1C missense was found. This event is not reported in children."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:15150778",
        "PMID:31804259"
      ],
      "refuting": [
        "PMID:21447370",
        "PMID:18325103"
      ],
      "note": "Truncating and splice-disrupting CDKN1C variants cause Beckwith-Wiedemann syndrome, so the event is real in the germline. No cohort reporting recurrent somatic truncating CDKN1C mutation in sporadic tumours was found, where the mechanism is epigenetic. The single flag cannot express that split."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No somatic CDKN1C hotspot has been published. The only recurrent-residue claim in this gene is a germline Silver-Russell hotspot in the PCNA-binding domain, which is a growth-restriction syndrome rather than cancer."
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
      "note": "No recurrent CDKN1C fusion or structural rearrangement was found in cancer. Structural events at 11p15.5 that matter act on the imprinting centre and the wider domain rather than on the CDKN1C gene body."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:21447370",
        "PMID:29428729"
      ],
      "note": "No published series reports focal CDKN1C amplification as a driver event, and the gene's cancer-associated state is reduced expression. The same event is reported on CDKN1A, CDKN1B and CDKN2C, which suggests a default rather than a gene-specific claim."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "TSG",
      "detail": "Tumor_Suppressor; 2 of 30 entries reach the threshold, best 6 citations (rule: >=2 entries at >=3 citations)",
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
      "detail": "ClinVar pathogenic: 48 locus/loci (c.391+2T, p.P302fs, p.S282, p.D93, ...)",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "",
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
      "id": "PMID:38822599",
      "type": "publication",
      "title": "Expanded phenotype and cancer risk in patients with Beckwith-Wiedemann spectrum caused by CDKN1C variants.",
      "journal": "American journal of medical genetics. Part A",
      "year": 2024,
      "pmid": "38822599",
      "doi": "10.1002/ajmg.a.63777",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38822599/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35954470",
      "type": "publication",
      "title": "Clinical Spectrum and Tumour Risk Analysis in Patients with Beckwith-Wiedemann Syndrome Due to CDKN1C Pathogenic Variants.",
      "journal": "Cancers",
      "year": 2022,
      "pmid": "35954470",
      "doi": "10.3390/cancers14153807",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35954470/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26077438",
      "type": "publication",
      "title": "Mutations of the Imprinted CDKN1C Gene as a Cause of the Overgrowth Beckwith-Wiedemann Syndrome: Clinical Spectrum and Functional Characterization.",
      "journal": "Human mutation",
      "year": 2015,
      "pmid": "26077438",
      "doi": "10.1002/humu.22824",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26077438/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20503313",
      "type": "publication",
      "title": "CDKN1C (p57(Kip2)) analysis in Beckwith-Wiedemann syndrome (BWS) patients: Genotype-phenotype correlations, novel mutations, and polymorphisms.",
      "journal": "American journal of medical genetics. Part A",
      "year": 2010,
      "pmid": "20503313",
      "doi": "10.1002/ajmg.a.33453",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20503313/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25262539",
      "type": "publication",
      "title": "CDKN1C mutations: two sides of the same coin.",
      "journal": "Trends in molecular medicine",
      "year": 2014,
      "pmid": "25262539",
      "doi": "10.1016/j.molmed.2014.09.001",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25262539/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33076988",
      "type": "publication",
      "title": "Novel mutation points to a hot spot in CDKN1C causing Silver-Russell syndrome.",
      "journal": "Clinical epigenetics",
      "year": 2020,
      "pmid": "33076988",
      "doi": "10.1186/s13148-020-00945-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33076988/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33443097",
      "type": "publication",
      "title": "Deep exploration of a CDKN1C mutation causing a mixture of Beckwith-Wiedemann and IMAGe syndromes revealed a novel transcript associated with developmental delay.",
      "journal": "Journal of medical genetics",
      "year": 2022,
      "pmid": "33443097",
      "doi": "10.1136/jmedgenet-2020-107401",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33443097/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15150778",
      "type": "publication",
      "title": "CDKN1C mutation in Wiedemann-Beckwith syndrome patients reduces RNA splicing efficiency and identifies a splicing enhancer.",
      "journal": "American journal of medical genetics. Part A",
      "year": 2004,
      "pmid": "15150778",
      "doi": "10.1002/ajmg.a.30020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15150778/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31804259",
      "type": "publication",
      "title": "Rare clinical findings in three sporadic cases of Beckwith-Wiedemann syndrome due to novel mutations in the CDKN1C gene.",
      "journal": "Clinical dysmorphology",
      "year": 2020,
      "pmid": "31804259",
      "doi": "10.1097/MCD.0000000000000307",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31804259/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21729874",
      "type": "publication",
      "title": "Fetal overgrowth in the Cdkn1c mouse model of Beckwith-Wiedemann syndrome.",
      "journal": "Disease models & mechanisms",
      "year": 2011,
      "pmid": "21729874",
      "doi": "10.1242/dmm.007328",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21729874/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41577651",
      "type": "publication",
      "title": "A Case of Familial CDKN1C-Related Beckwith-Wiedemann Syndrome.",
      "journal": "Prenatal diagnosis",
      "year": 2026,
      "pmid": "41577651",
      "doi": "10.1002/pd.70075",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41577651/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18395877",
      "type": "publication",
      "title": "Familial Beckwith-Wiedemann syndrome due to CDKN1C mutation manifesting with recurring omphalocele.",
      "journal": "Prenatal diagnosis",
      "year": 2008,
      "pmid": "18395877",
      "doi": "10.1002/pd.1991",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18395877/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19386358",
      "type": "publication",
      "title": "CDKN1C mutations in HELLP/preeclamptic mothers of Beckwith-Wiedemann Syndrome (BWS) patients.",
      "journal": "Placenta",
      "year": 2009,
      "pmid": "19386358",
      "doi": "10.1016/j.placenta.2009.03.013",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19386358/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:14627666",
      "type": "publication",
      "title": "Silencing of CDKN1C (p57KIP2) is associated with hypomethylation at KvDMR1 in Beckwith-Wiedemann syndrome.",
      "journal": "Journal of medical genetics",
      "year": 2003,
      "pmid": "14627666",
      "doi": "10.1136/jmg.40.11.797",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14627666/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15888726",
      "type": "publication",
      "title": "ZAC, LIT1 (KCNQ1OT1) and p57KIP2 (CDKN1C) are in an imprinted gene network that may play a role in Beckwith-Wiedemann syndrome.",
      "journal": "Nucleic acids research",
      "year": 2005,
      "pmid": "15888726",
      "doi": "10.1093/nar/gki555",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15888726/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11414765",
      "type": "publication",
      "title": "Imprinting status of 11p15 genes in Beckwith-Wiedemann syndrome patients with CDKN1C mutations.",
      "journal": "Genomics",
      "year": 2001,
      "pmid": "11414765",
      "doi": "10.1006/geno.2001.6549",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11414765/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19221586",
      "type": "publication",
      "title": "Imprinted CDKN1C is a tumor suppressor in rhabdoid tumor and activated by restoration of SMARCB1 and histone deacetylase inhibitors.",
      "journal": "PloS one",
      "year": 2009,
      "pmid": "19221586",
      "doi": "10.1371/journal.pone.0004482",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19221586/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21447370",
      "type": "publication",
      "title": "The hallmarks of CDKN1C (p57, KIP2) in cancer.",
      "journal": "Biochimica et biophysica acta",
      "year": 2011,
      "pmid": "21447370",
      "doi": "10.1016/j.bbcan.2011.03.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21447370/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18325103",
      "type": "publication",
      "title": "CDKN1C/p57kip2 is a candidate tumor suppressor gene in human breast cancer.",
      "journal": "BMC cancer",
      "year": 2008,
      "pmid": "18325103",
      "doi": "10.1186/1471-2407-8-68",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18325103/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29428729",
      "type": "publication",
      "title": "Downregulated CDKN1C/p57(kip2) drives tumorigenesis and associates with poor overall survival in breast cancer.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2018,
      "pmid": "29428729",
      "doi": "10.1016/j.bbrc.2018.02.052",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29428729/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34464504",
      "type": "publication",
      "title": "CDKN1C as a prognostic biomarker correlated with immune infiltrates and therapeutic responses in breast cancer patients.",
      "journal": "Journal of cellular and molecular medicine",
      "year": 2021,
      "pmid": "34464504",
      "doi": "10.1111/jcmm.16880",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34464504/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37257769",
      "type": "publication",
      "title": "Promoter methylation and enhanced SKP2 are associated with the downregulation of CDKN1C in cervical squamous cell carcinoma.",
      "journal": "Cellular signalling",
      "year": 2023,
      "pmid": "37257769",
      "doi": "10.1016/j.cellsig.2023.110735",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37257769/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31367252",
      "type": "publication",
      "title": "CDYL promotes the chemoresistance of small cell lung cancer by regulating H3K27 trimethylation at the CDKN1C promoter.",
      "journal": "Theranostics",
      "year": 2019,
      "pmid": "31367252",
      "doi": "10.7150/thno.33680",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31367252/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18521080",
      "type": "publication",
      "title": "MiR-221 controls CDKN1C/p57 and CDKN1B/p27 expression in human hepatocellular carcinoma.",
      "journal": "Oncogene",
      "year": 2008,
      "pmid": "18521080",
      "doi": "10.1038/onc.2008.178",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18521080/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21278784",
      "type": "publication",
      "title": "MicroRNA-221 inhibits CDKN1C/p57 expression in human colorectal carcinoma.",
      "journal": "Acta pharmacologica Sinica",
      "year": 2011,
      "pmid": "21278784",
      "doi": "10.1038/aps.2010.206",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21278784/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36280659",
      "type": "publication",
      "title": "Dual inhibition of EZH1/2 induces cell cycle arrest of B cell acute lymphoblastic leukemia cells through upregulation of CDKN1C and TP53INP1.",
      "journal": "International journal of hematology",
      "year": 2023,
      "pmid": "36280659",
      "doi": "10.1007/s12185-022-03469-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36280659/",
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
