# SUZ12 — evidence as a cancer driver

SUZ12 is a core subunit of Polycomb repressive complex 2 (PRC2), the complex that writes H3K27me3; it is the structural scaffold of PRC2, distinct from the catalytic subunit EZH2 and from EED, which binds the H3K27me3 product. That it is a cancer driver is not in doubt. Loss-of-function alterations of EED or SUZ12 inactivate PRC2 in **92% of sporadic, 70% of NF1-associated and 90% of radiotherapy-associated malignant peripheral nerve sheath tumours** ([PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)), and loss-of-function mutations and deletions of EZH2 and SUZ12 occur in **25% of T-cell acute lymphoblastic leukaemias** ([PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/)). Both are loss-of-function. Seven panels list the gene and six of them get the sign right.

The seventh does not, and it is the one that matters most for the diseases where SUZ12 loss is best documented. **ITCC_PEAD calls SUZ12 `ONCO` in paediatric cancer and, consequently, sets no `reportNonsense`/`reportSplice` flag.** T-ALL and NF1-associated MPNST are paediatric diseases, and in both the driving lesion is truncating loss of function. The paediatric panel is the only one of the seven that cannot report it, and it instead flags `reportAmplification`, for which no literature was found at all.

A second, separate problem affects every panel. SUZ12 sits at 17q11.2 inside the NF1 microdeletion region, immediately beside its own pseudogene **SUZ12P**, and SUZ12/SUZ12P harbour the breakpoints of the type-2 1.2-Mb NF1 deletions ([PMID:24385046](https://pubmed.ncbi.nlm.nih.gov/24385046/)). The real first hit in NF1-associated MPNST is therefore often a *heterozygous* deletion of SUZ12 carried along with NF1, germline or somatic. No panel here sets `reportGermline`, `reportHetDeletion` or `reportLOH` for SUZ12, so that event is invisible, while the paralogue makes the locus a known alignment hazard.

**Verdict:** `established` · **Reviewed:** 2026-12-04 · **Panels listing it:** 7

## Panel claims

`gene_context.py` finds SUZ12 in all three cancer type groups, and reports that **the panels do not agree on this gene's class**.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0, TSO500_AS 2.3.0 | TSG | hotspot, missense, **truncating**, disruption, deletion |
| `haematological` | IntOGen haematological 1.0.0 | TSG | hotspot, missense, **truncating**, disruption, deletion |
| `paediatric` | ITCC_PEAD 1.0.0 | **ONCO** | hotspot, missense, disruption, **amplification**, deletion |

The event sets are not just differently labelled — they are differently *shaped*. The paediatric panel trades `truncating` for `amplification`. That is the direct consequence of the ONCO class, and it is the wrong trade for this gene.

## Aliases searched

Aliases read from NCBI Gene on 2026-12-04, not recalled.

| Query | Yield |
| --- | --- |
| `SUZ12[Title]` + MPNST/NF1 terms | 7 papers, including both 2014 *Nat Genet* MPNST papers and the NF1-microdeletion chimeric-gene reports. |
| **`JJAZ1`** | **The decisive alias.** 29 records, 11 with `JJAZ1[Title]` — an entire endometrial stromal sarcoma literature that the symbol search never returns, because the fusion was named before SUZ12 was. The founding paper calls the gene JJAZ1 throughout ([PMID:11371647](https://pubmed.ncbi.nlm.nih.gov/11371647/)). |
| `CHET9` / `CHET9[Title]` | Checked, **empty** (0 records). |
| `IMMAS` | 6 records, 0 in title. All Imagawa-Matsumoto syndrome, the germline overgrowth disorder; no oncology. |
| `SUZ12` (bare, no `[Title]`, via MeSH/gene mapping) | 159 records for the PRC2/leukaemia query alone. This is where the T-ALL, prostate, sarcoma, cholangiocarcinoma and neuroblastoma material came from — none of it has SUZ12 in the title. |
| `SUZ12[Title] AND overgrowth` / `AND germline` | 11 / 7 records: Imagawa-Matsumoto syndrome, Weaver-like syndrome, 17q11.2 haploinsufficiency. Germline, not neoplastic. |
| `SUZ12 AND (amplification OR overexpression OR copy number)[Title]` | 10 records. **Not one reports SUZ12 amplification.** All are protein over-expression (IHC) or NF1-region copy-number work. |

## Gene class by cancer type

### Adult solid tumours — TSG, high confidence; ONCO on a separate over-expression axis

The TSG call is as well evidenced as this field gets. Comprehensive genomic profiling found loss-of-function somatic alterations of EED or SUZ12 in 92%/70%/90% of sporadic, NF1-associated and radiotherapy-associated MPNSTs, with complete loss of H3K27me3 and aberrant activation of PRC2-repressed homeobox regulators ([PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)). Independently, genome-wide or targeted sequencing of 50 cases found somatic SUZ12 mutations in 16 MPNSTs and in **none of the neurofibromas tested**, which places the lesion at malignant transformation rather than at tumour initiation ([PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/)). The mechanism is that PRC2 loss amplifies Ras-driven transcription ([PMID:25352098](https://pubmed.ncbi.nlm.nih.gov/25352098/)), and CRISPR inactivation of both zebrafish *suz12* orthologues on a *p53*/*nf1*-deficient background accelerated MPNST onset, raised penetrance, and expanded the tumour spectrum to leukaemia, soft tissue sarcoma and pancreatic adenocarcinoma ([PMID:32651197](https://pubmed.ncbi.nlm.nih.gov/32651197/)). Recurrence, specificity, mechanism and an in vivo model all point the same way.

A review of PRC2 in prostate cancer states the asymmetry plainly: mutating EZH2 can be oncogenic or tumour-suppressive, whereas **mutations of SUZ12 and EED are reported to have tumour-suppressive functions** ([PMID:27000413](https://pubmed.ncbi.nlm.nih.gov/27000413/)). For the *mutational* events the adult panels flag, `tsg` is the right label.

The oncogenic arm is real but runs through protein abundance, not sequence. Combined high expression of EZH2 with SUZ12/EED marks short survival in cholangiocarcinoma ([PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/)); SUZ12 over-expression by IHC in 72 tongue squamous carcinomas associated with cervical node metastasis and unfavourable prognosis ([PMID:28228691](https://pubmed.ncbi.nlm.nih.gov/28228691/)); and PRC2 protein expression carries prognostic weight across 105 sarcomas ([PMID:29415665](https://pubmed.ncbi.nlm.nih.gov/29415665/)). None of these is a DNA event, and none of the adult panels sets `reportHighExpression` for SUZ12, so this axis is unreportable here — which is the correct outcome, but worth stating so nobody reads a SUZ12 mutation call as a proxy for it.

**The endometrial stromal sarcoma exception.** The recurrent t(7;17)(p15;q21) fuses JAZF1 to SUZ12, and the fusion is present in all types of endometrial stromal tumour ([PMID:11371647](https://pubmed.ncbi.nlm.nih.gov/11371647/)); JAZF1/SUZ12 is the defining and diagnostically used rearrangement of low-grade ESS ([PMID:26879382](https://pubmed.ncbi.nlm.nih.gov/26879382/)). Mechanistically, loss of the SUZ12 N-terminus in the fusion protein abrogates interaction with PRC2 accessory factors, reduces occupancy at PRC2 targets and diminishes H3K27me3 ([PMID:35649353](https://pubmed.ncbi.nlm.nih.gov/35649353/)). So the fusion is *also* a PRC2-hypomorph — the sign is consistent — but the clinically actionable fact is that this is a **named diagnostic fusion**, not a generic tumour-suppressor disruption, and reporting it as "SUZ12 disrupted, TSG" loses the diagnosis.

### Haematological — TSG, high confidence

The IntOGen haematological panel's TSG call is correct and well supported. Loss-of-function mutations and deletions of EZH2 and SUZ12 occur in 25% of T-ALL, and the work showed activating NOTCH1 and PRC2 loss converge on the same epigenetic programme ([PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/)). Across 419 T-ALL cases, SUZ12 mutations associate significantly with JAK3 mutations, and CRISPR inactivation of *Suz12* cooperated with mutant JAK3 to drive T-cell transformation and T-ALL in vivo ([PMID:31492675](https://pubmed.ncbi.nlm.nih.gov/31492675/)) — cohort association plus functional cooperation, the pairing that settles a direction. PRC2 loss also has a therapy-relevant consequence: in T-ALL clinical specimens, loss-of-function mutations of EZH2, EED or SUZ12 were associated with mitochondrial apoptosis resistance and chemoresistance ([PMID:30404791](https://pubmed.ncbi.nlm.nih.gov/30404791/)).

The opposite sign exists here too but again at the protein level: in adult T-cell leukaemia/lymphoma, EZH2 is up-regulated with correlated SUZ12 expression by IHC ([PMID:38339397](https://pubmed.ncbi.nlm.nih.gov/38339397/)). That is a different disease and a different measurement from the LOF mutations the panel flags.

SUZ12 does not appear among the driver genes used for genomic classification in the AML cohort that defines that disease's driver classes ([PMID:27276561](https://pubmed.ncbi.nlm.nih.gov/27276561/)); the haematological evidence found here is T-lineage, not myeloid. The panel's class is right; its breadth across all haematological entities is broader than the evidence located.

### Paediatric — TSG, not ONCO (moderate confidence) — the panel has the sign inverted

Every strong paediatric-relevant finding is loss of function.

- **T-ALL** is predominantly a childhood leukaemia, and PRC2 inactivation including SUZ12 is found in 25% of cases ([PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/)), with functional confirmation ([PMID:31492675](https://pubmed.ncbi.nlm.nih.gov/31492675/)) and a chemoresistance phenotype ([PMID:30404791](https://pubmed.ncbi.nlm.nih.gov/30404791/)).
- **MPNST in NF1** arises in children and adolescents, and SUZ12 loss is the transforming event ([PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/), [PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/)), with the zebrafish model built in a paediatric oncology laboratory ([PMID:32651197](https://pubmed.ncbi.nlm.nih.gov/32651197/)).

What exists on the oncogenic side in children is thin and indirect: in neuroblastoma, a GATA2-AS1/FUBP3 axis suppresses tumour progression by modulating SUZ12 activity, implying PRC2 activity is pro-tumour in that context ([PMID:37537343](https://pubmed.ncbi.nlm.nih.gov/37537343/)); and PRC2 protein expression is prognostic across a sarcoma series that includes rhabdomyosarcoma, Ewing sarcoma and osteosarcoma ([PMID:29415665](https://pubmed.ncbi.nlm.nih.gov/29415665/)). Both are expression/activity findings. Neither is a genomic gain, and neither supports an `ONCO` *mutational* classification.

The paediatric pan-cancer landscape papers do not report SUZ12 amplification ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/), [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)).

### Germline — not a predisposition call

Rare heterozygous SUZ12 variants cause a Weaver-like overgrowth phenotype, now named Imagawa-Matsumoto syndrome ([PMID:31736240](https://pubmed.ncbi.nlm.nih.gov/31736240/)), and SUZ12 haploinsufficiency from a 1.4-Mb 17q11.2 deletion produces overgrowth with intellectual disability ([PMID:36544348](https://pubmed.ncbi.nlm.nih.gov/36544348/)). This is useful corroboration that SUZ12 hypofunction is tolerated and consequential, and it is **not** grounds for a germline cancer flag: no established tumour risk for Imagawa-Matsumoto syndrome was found. No panel sets `reportGermline` on SUZ12, which is the right call on current evidence. NF1-region deletions are a separate matter, where a germline event does matter for a different reason.

## Events

### truncating — supporting (high)

Flags: `reportNonsense`, `reportSplice` · Groups: adult_solid, haematological — **not paediatric**

**Supporting**

- LOF alterations of EED or SUZ12 inactivate PRC2 in 92%/70%/90% of sporadic/NF1-associated/radiotherapy-associated MPNSTs, with complete H3K27me3 loss — [PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)
- Somatic SUZ12 mutations in 16 of 50 MPNSTs and in no neurofibroma — the lesion marks malignant transformation — [PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/)
- LOF mutations and deletions of EZH2 and SUZ12 in 25% of T-ALL — [PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/)
- SUZ12 mutations associate with JAK3 mutations across 419 T-ALL cases; *Suz12* knockout cooperates with mutant JAK3 to cause T-ALL in vivo — [PMID:31492675](https://pubmed.ncbi.nlm.nih.gov/31492675/)
- *suz12* knockout accelerates MPNST and broadens the tumour spectrum in *p53*/*nf1*-deficient zebrafish — [PMID:32651197](https://pubmed.ncbi.nlm.nih.gov/32651197/)
- PRC2 loss amplifies Ras-driven transcription, giving a mechanism and a BRD4-inhibitor vulnerability — [PMID:25352098](https://pubmed.ncbi.nlm.nih.gov/25352098/)

**Refuting**

- None found. Searched for passenger/artefact/reappraisal framings and for the loss-of-a-negative-regulator trap (where deleting a repressive element reads as LOF but is activating). The trap does **not** apply: PRC2 is itself a repressor, so losing SUZ12 *derepresses* its targets — the literature establishes the direction directly through H3K27me3 loss and target derepression ([PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)) rather than by inference from the variant class. SUZ12 is also not a Lawrence-2013-style long-gene artefact candidate; its support is functional, not recurrence-only ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).
- The one genuine counter-signal is therapeutic rather than aetiological: PRC2-loss T-ALL is chemoresistant ([PMID:30404791](https://pubmed.ncbi.nlm.nih.gov/30404791/)), so a truncating SUZ12 call carries prognostic weight that a "tumour suppressor lost" report does not convey.

**The paediatric gap.** ITCC_PEAD does not set these flags. Every citation above that bears on a childhood cancer is a truncating or deletion event, so the paediatric panel is blind to SUZ12's actual paediatric lesion.

### deletion — supporting (high)

Flags: `reportDeletion` · Groups: adult_solid, haematological, paediatric

**Supporting**

- Deletions of SUZ12 are part of the 25% PRC2-inactivation rate in T-ALL — [PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/)
- PRC2 inactivation in MPNST includes loss as well as mutation — [PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)

**Refuting**

- Not refuting, but a hard caveat on calling it: SUZ12 and its pseudogene SUZ12P flank the breakpoints of type-2 (1.2-Mb) NF1 deletions in 17q11.2 and undergo ongoing interparalog gene conversion ([PMID:24385046](https://pubmed.ncbi.nlm.nih.gov/24385046/)). Copy-number and variant calls at this locus are subject to paralogue misalignment, and a copy-number change at SUZ12 may be a passenger of an NF1 deletion rather than an independently selected event.

### disruption — mixed (high)

Flags: `reportDisruption` · Groups: adult_solid, haematological, paediatric

**Supporting**

- The recurrent t(7;17)(p15;q21) JAZF1-JJAZ1(SUZ12) fusion is present across endometrial stromal tumour types — [PMID:11371647](https://pubmed.ncbi.nlm.nih.gov/11371647/)
- JAZF1/SUZ12 is the defining rearrangement of low-grade endometrial stromal sarcoma — [PMID:26879382](https://pubmed.ncbi.nlm.nih.gov/26879382/)
- The fusion reduces PRC2 occupancy and H3K27me3, so the SUZ12 end is functionally hypomorphic — consistent with the TSG sign — [PMID:35649353](https://pubmed.ncbi.nlm.nih.gov/35649353/)
- NF1-region microdeletions can generate an RNF135-SUZ12 chimeric gene with deregulated PRC2 target expression — [PMID:37145209](https://pubmed.ncbi.nlm.nih.gov/37145209/)

**Refuting**

- `reportDisruption` reports gene-body breakage as loss of function. For SUZ12 the clinically dominant structural event is a **named, diagnostic fusion** that classifies the tumour as low-grade ESS ([PMID:26879382](https://pubmed.ncbi.nlm.nih.gov/26879382/)). A disruption call at the SUZ12 breakpoint is not wrong about the sign, but it reports the wrong fact — a fusion flag is what this gene needs.
- Breakpoints in the 17q11.2 paralogous region recur for architectural reasons ([PMID:24385046](https://pubmed.ncbi.nlm.nih.gov/24385046/)), so not every SUZ12 structural call is a selected driver event.

### missense — supporting (moderate)

Flags: `reportMissense` · Groups: adult_solid, haematological, paediatric

**Supporting**

- Point mutations are part of the SUZ12 lesion spectrum in MPNST ([PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/)) and T-ALL ([PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/)), and the reported direction in both is loss of function.
- Germline missense SUZ12 variants are functionally consequential and hypofunctional in the overgrowth syndromes ([PMID:31736240](https://pubmed.ncbi.nlm.nih.gov/31736240/)), independent support that SUZ12 missense can abolish function.
- A PRC2 review states that mutations of SUZ12 and EED are reported to have tumour-suppressive functions, in contrast to EZH2 which can go either way — [PMID:27000413](https://pubmed.ncbi.nlm.nih.gov/27000413/)

**Refuting**

- No study was found establishing a recurrent activating SUZ12 missense. On the paediatric panel, where the class is `ONCO`, a missense call would be interpreted as activating; nothing supports that reading.

### hotspot — untested (low)

Flags: `reportSomaticHotspot` · Groups: adult_solid, haematological, paediatric

**Supporting**

- None. No recurrent SUZ12 codon hotspot was found in any setting. SUZ12's lesions are dispersed loss-of-function events, which is what a tumour suppressor looks like and the opposite of what a hotspot flag describes.

**Refuting**

- Nothing published argues against a hotspot because nobody has reported one. The flag is set on all seven panels and is, on the evidence located, inert for this gene.

### amplification — untested (low)

Flags: `reportAmplification` · Groups: paediatric only

**Supporting**

- None. A dedicated search (`SUZ12 AND (amplification OR overexpression OR copy number)[Title]`) returned 10 records, **none** reporting SUZ12 amplification. The nearest findings are protein over-expression by IHC in cholangiocarcinoma ([PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/)), tongue SCC ([PMID:28228691](https://pubmed.ncbi.nlm.nih.gov/28228691/)) and sarcoma ([PMID:29415665](https://pubmed.ncbi.nlm.nih.gov/29415665/)) — none of which is a copy-number gain, and none paediatric-specific.

**Refuting**

- The paediatric pan-cancer landscape studies do not report SUZ12 among amplified drivers ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/), [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/)).
- The direction of SUZ12 alteration in the two paediatric diseases where it is established — T-ALL and NF1-associated MPNST — is loss, not gain ([PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/), [PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/)).

## Sources

Resolved through PubMed on 2026-12-04. Aliases read from NCBI Gene (GeneID:23512) on the same date. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | PRC2 is recurrently inactivated through EED or SUZ12 loss in malignant peripheral nerve sheath tumors. *Nat Genet* | 2014 | [PMID:25240281](https://pubmed.ncbi.nlm.nih.gov/25240281/) · [doi](https://doi.org/10.1038/ng.3095) |
| 2 | Somatic mutations of SUZ12 in malignant peripheral nerve sheath tumors. *Nat Genet* | 2014 | [PMID:25305755](https://pubmed.ncbi.nlm.nih.gov/25305755/) · [doi](https://doi.org/10.1038/ng.3116) |
| 3 | PRC2 loss amplifies Ras signaling in cancer. *Nat Genet* | 2014 | [PMID:25352098](https://pubmed.ncbi.nlm.nih.gov/25352098/) · [doi](https://doi.org/10.1038/ng.3124) |
| 4 | Genetic inactivation of the polycomb repressive complex 2 in T cell acute lymphoblastic leukemia. *Nat Med* | 2012 | [PMID:22237151](https://pubmed.ncbi.nlm.nih.gov/22237151/) · [doi](https://doi.org/10.1038/nm.2651) |
| 5 | Suz12 inactivation cooperates with JAK3 mutant signaling in the development of T-cell acute lymphoblastic leukemia. *Blood* | 2019 | [PMID:31492675](https://pubmed.ncbi.nlm.nih.gov/31492675/) · [doi](https://doi.org/10.1182/blood.2019000015) |
| 6 | PRC2 loss induces chemoresistance by repressing apoptosis in T cell acute lymphoblastic leukemia. *J Exp Med* | 2018 | [PMID:30404791](https://pubmed.ncbi.nlm.nih.gov/30404791/) · [doi](https://doi.org/10.1084/jem.20180570) |
| 7 | suz12 inactivation in p53- and nf1-deficient zebrafish accelerates the onset of malignant peripheral nerve sheath tumors and expands the spectrum of tumor types. *Dis Model Mech* | 2020 | [PMID:32651197](https://pubmed.ncbi.nlm.nih.gov/32651197/) · [doi](https://doi.org/10.1242/dmm.042341) |
| 8 | Frequent fusion of the JAZF1 and JJAZ1 genes in endometrial stromal tumors. *PNAS* | 2001 | [PMID:11371647](https://pubmed.ncbi.nlm.nih.gov/11371647/) · [doi](https://doi.org/10.1073/pnas.101132598) |
| 9 | JAZF1/SUZ12 gene fusion in endometrial stromal sarcomas. *Orphanet J Rare Dis* | 2016 | [PMID:26879382](https://pubmed.ncbi.nlm.nih.gov/26879382/) · [doi](https://doi.org/10.1186/s13023-016-0400-8) |
| 10 | JAZF1-SUZ12 dysregulates PRC2 function and gene expression during cell differentiation. *Cell Rep* | 2022 | [PMID:35649353](https://pubmed.ncbi.nlm.nih.gov/35649353/) · [doi](https://doi.org/10.1016/j.celrep.2022.110889) |
| 11 | Population-specific differences in gene conversion patterns between human SUZ12 and SUZ12P are indicative of the dynamic nature of interparalog gene conversion. *Hum Genet* | 2014 | [PMID:24385046](https://pubmed.ncbi.nlm.nih.gov/24385046/) · [doi](https://doi.org/10.1007/s00439-013-1410-4) |
| 12 | Deregulated expression of polycomb repressive complex 2 target genes in a NF1 patient with microdeletion generating the RNF135-SUZ12 chimeric gene. *Neurogenetics* | 2023 | [PMID:37145209](https://pubmed.ncbi.nlm.nih.gov/37145209/) · [doi](https://doi.org/10.1007/s10048-023-00718-8) |
| 13 | Identification of SUZ12 Haploinsufficiency due to a 1.4-Mb Deletion at 17q11.2 in a Child With Overgrowth and Intellectual Disability Syndrome. *Ann Lab Med* | 2023 | [PMID:36544348](https://pubmed.ncbi.nlm.nih.gov/36544348/) · [doi](https://doi.org/10.3343/alm.2023.43.3.319) |
| 14 | Rare SUZ12 variants commonly cause an overgrowth phenotype. *Am J Med Genet C Semin Med Genet* | 2019 | [PMID:31736240](https://pubmed.ncbi.nlm.nih.gov/31736240/) · [doi](https://doi.org/10.1002/ajmg.c.31748) |
| 15 | Overexpression of polycomb repressive complex 2 key components EZH2/SUZ12/EED as an unfavorable prognostic marker in cholangiocarcinoma. *Pathol Res Pract* | 2019 | [PMID:31126817](https://pubmed.ncbi.nlm.nih.gov/31126817/) · [doi](https://doi.org/10.1016/j.prp.2019.152451) |
| 16 | Overexpression of suppressor of zest 12 is associated with cervical node metastasis and unfavorable prognosis in tongue squamous cell carcinoma. *Cancer Cell Int* | 2017 | [PMID:28228691](https://pubmed.ncbi.nlm.nih.gov/28228691/) · [doi](https://doi.org/10.1186/s12935-017-0395-9) |
| 17 | Prognostic implications of polycomb proteins ezh2, suz12, and eed1 and histone modification by H3K27me3 in sarcoma. *BMC Cancer* | 2018 | [PMID:29415665](https://pubmed.ncbi.nlm.nih.gov/29415665/) · [doi](https://doi.org/10.1186/s12885-018-4066-6) |
| 18 | Upregulation of Enhancer of Zeste Homolog 2 (EZH2) with Associated pERK Co-Expression and PRC2 Complex Protein SUZ12 Correlation in Adult T-Cell Leukemia/Lymphoma. *Cancers* | 2024 | [PMID:38339397](https://pubmed.ncbi.nlm.nih.gov/38339397/) · [doi](https://doi.org/10.3390/cancers16030646) |
| 19 | Therapeutic targeting of FUBP3 phase separation by GATA2-AS1 inhibits malate-aspartate shuttle and neuroblastoma progression via modulating SUZ12 activity. *Oncogene* | 2023 | [PMID:37537343](https://pubmed.ncbi.nlm.nih.gov/37537343/) · [doi](https://doi.org/10.1038/s41388-023-02798-0) |
| 20 | Mutations and deletions of PRC2 in prostate cancer. *BioEssays* | 2016 | [PMID:27000413](https://pubmed.ncbi.nlm.nih.gov/27000413/) · [doi](https://doi.org/10.1002/bies.201500162) |
| 21 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 22 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 23 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 24 | Genomic Classification and Prognosis in Acute Myeloid Leukemia. *NEJM* | 2016 | [PMID:27276561](https://pubmed.ncbi.nlm.nih.gov/27276561/) · [doi](https://doi.org/10.1056/NEJMoa1516192) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "SUZ12",
  "hgnc_id": "HGNC:17101",
  "aliases": [
    "JJAZ1",
    "CHET9",
    "IMMAS"
  ],
  "aliases_source": "NCBI Gene GeneID:23512, read 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "SUZ12 is an established tumour suppressor: loss-of-function inactivates PRC2 in up to 92% of malignant peripheral nerve sheath tumours and in 25% of T-ALL. Six of seven panels get the sign right; ITCC_PEAD calls it ONCO in paediatric cancer and therefore sets no truncating flag, so the paediatric panel cannot report the loss-of-function event that defines SUZ12 in childhood T-ALL and NF1-associated MPNST, while flagging an amplification for which no literature exists.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "malignant peripheral nerve sheath tumour",
        "low-grade endometrial stromal sarcoma"
      ],
      "note": "PRC2 inactivation through SUZ12 loss is the transforming event in MPNST, with recurrence, neurofibroma-negative specificity, mechanism and an in vivo model all pointing to loss of function."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "T-cell acute lymphoblastic leukaemia"
      ],
      "note": "Loss-of-function mutations and deletions of EZH2/SUZ12 occur in 25% of T-ALL, with Suz12 knockout cooperating with mutant JAK3 to cause the disease in vivo."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "T-cell acute lymphoblastic leukaemia",
        "NF1-associated malignant peripheral nerve sheath tumour"
      ],
      "note": "The evidence in childhood disease is loss of function in T-ALL and NF1-associated MPNST; the panel's ONCO call is not supported, and the only pro-tumour paediatric findings are activity/expression-level in neuroblastoma and sarcoma."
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
        "haematological"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:25240281",
        "PMID:25305755",
        "PMID:22237151",
        "PMID:31492675",
        "PMID:32651197",
        "PMID:25352098"
      ],
      "refuting": [
        "PMID:30404791"
      ],
      "note": "Strongly supported in adult solid and haematological settings; the negative-regulator trap does not apply because PRC2 is itself a repressor and the direction is established directly through H3K27me3 loss. ITCC_PEAD does not set these flags, which is the central finding of this review."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:22237151",
        "PMID:25240281"
      ],
      "refuting": [
        "PMID:24385046"
      ],
      "note": "Deletion is part of the established LOF spectrum, but SUZ12 sits beside its pseudogene SUZ12P at the type-2 NF1 deletion breakpoints, so calls here are mappability-sensitive and may be NF1-deletion passengers."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:11371647",
        "PMID:26879382",
        "PMID:35649353",
        "PMID:37145209"
      ],
      "refuting": [
        "PMID:24385046"
      ],
      "note": "The dominant SUZ12 structural event is the JAZF1-SUZ12 fusion that defines low-grade endometrial stromal sarcoma; a disruption flag reports the sign correctly but the wrong fact, and 17q11.2 breakpoints also recur for architectural reasons."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:25305755",
        "PMID:22237151",
        "PMID:31736240",
        "PMID:27000413"
      ],
      "refuting": [],
      "note": "Point mutations are part of the established loss-of-function spectrum in MPNST and T-ALL, and a PRC2 review states that SUZ12 and EED mutations are reported to be tumour-suppressive. No recurrent activating SUZ12 missense exists, so on the ONCO paediatric panel a missense call would be read in the wrong direction."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent SUZ12 codon hotspot was found in any setting; the lesions are dispersed loss-of-function events, so the flag is effectively inert on all seven panels."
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
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:29489754",
        "PMID:29489755",
        "PMID:22237151",
        "PMID:25240281",
        "PMID:31126817",
        "PMID:28228691",
        "PMID:29415665",
        "PMID:38339397"
      ],
      "note": "A dedicated search returned no report of SUZ12 amplification in any tumour; every pro-tumour finding is IHC protein over-expression rather than a copy-number gain, and the paediatric direction in T-ALL and MPNST is loss."
    }
  ],
  "panel_claims": {
    "gene": "SUZ12",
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
        "panel": "intogen-haematological",
        "name": "IntOGen haematological drivers",
        "version": "1.0.0",
        "group": "haematological",
        "vendor": "oncocommons",
        "creator": "OncoCommons",
        "file": "haematological/oncocommons/intogen-haematological.DriverGenePanel.tsv",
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
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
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
      },
      {
        "group": "haematological",
        "panels": [
          "intogen-haematological"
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
          "disruption",
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:25240281",
      "type": "publication",
      "title": "PRC2 is recurrently inactivated through EED or SUZ12 loss in malignant peripheral nerve sheath tumors.",
      "journal": "Nature genetics",
      "year": 2014,
      "pmid": "25240281",
      "doi": "10.1038/ng.3095",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25240281/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25305755",
      "type": "publication",
      "title": "Somatic mutations of SUZ12 in malignant peripheral nerve sheath tumors.",
      "journal": "Nature genetics",
      "year": 2014,
      "pmid": "25305755",
      "doi": "10.1038/ng.3116",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25305755/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25352098",
      "type": "publication",
      "title": "PRC2 loss amplifies Ras signaling in cancer.",
      "journal": "Nature genetics",
      "year": 2014,
      "pmid": "25352098",
      "doi": "10.1038/ng.3124",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25352098/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22237151",
      "type": "publication",
      "title": "Genetic inactivation of the polycomb repressive complex 2 in T cell acute lymphoblastic leukemia.",
      "journal": "Nature medicine",
      "year": 2012,
      "pmid": "22237151",
      "doi": "10.1038/nm.2651",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22237151/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31492675",
      "type": "publication",
      "title": "Suz12 inactivation cooperates with JAK3 mutant signaling in the development of T-cell acute lymphoblastic leukemia.",
      "journal": "Blood",
      "year": 2019,
      "pmid": "31492675",
      "doi": "10.1182/blood.2019000015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31492675/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30404791",
      "type": "publication",
      "title": "PRC2 loss induces chemoresistance by repressing apoptosis in T cell acute lymphoblastic leukemia.",
      "journal": "The Journal of experimental medicine",
      "year": 2018,
      "pmid": "30404791",
      "doi": "10.1084/jem.20180570",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30404791/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32651197",
      "type": "publication",
      "title": "suz12 inactivation in p53- and nf1-deficient zebrafish accelerates the onset of malignant peripheral nerve sheath tumors and expands the spectrum of tumor types.",
      "journal": "Disease models & mechanisms",
      "year": 2020,
      "pmid": "32651197",
      "doi": "10.1242/dmm.042341",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32651197/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11371647",
      "type": "publication",
      "title": "Frequent fusion of the JAZF1 and JJAZ1 genes in endometrial stromal tumors.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2001,
      "pmid": "11371647",
      "doi": "10.1073/pnas.101132598",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11371647/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26879382",
      "type": "publication",
      "title": "JAZF1/SUZ12 gene fusion in endometrial stromal sarcomas.",
      "journal": "Orphanet journal of rare diseases",
      "year": 2016,
      "pmid": "26879382",
      "doi": "10.1186/s13023-016-0400-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26879382/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:35649353",
      "type": "publication",
      "title": "JAZF1-SUZ12 dysregulates PRC2 function and gene expression during cell differentiation.",
      "journal": "Cell reports",
      "year": 2022,
      "pmid": "35649353",
      "doi": "10.1016/j.celrep.2022.110889",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35649353/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24385046",
      "type": "publication",
      "title": "Population-specific differences in gene conversion patterns between human SUZ12 and SUZ12P are indicative of the dynamic nature of interparalog gene conversion.",
      "journal": "Human genetics",
      "year": 2014,
      "pmid": "24385046",
      "doi": "10.1007/s00439-013-1410-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24385046/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37145209",
      "type": "publication",
      "title": "Deregulated expression of polycomb repressive complex 2 target genes in a NF1 patient with microdeletion generating the RNF135-SUZ12 chimeric gene.",
      "journal": "Neurogenetics",
      "year": 2023,
      "pmid": "37145209",
      "doi": "10.1007/s10048-023-00718-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37145209/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36544348",
      "type": "publication",
      "title": "Identification of SUZ12 Haploinsufficiency due to a 1.4-Mb Deletion at 17q11.2 in a Child With Overgrowth and Intellectual Disability Syndrome.",
      "journal": "Annals of laboratory medicine",
      "year": 2023,
      "pmid": "36544348",
      "doi": "10.3343/alm.2023.43.3.319",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36544348/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31736240",
      "type": "publication",
      "title": "Rare SUZ12 variants commonly cause an overgrowth phenotype.",
      "journal": "American journal of medical genetics. Part C, Seminars in medical genetics",
      "year": 2019,
      "pmid": "31736240",
      "doi": "10.1002/ajmg.c.31748",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31736240/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31126817",
      "type": "publication",
      "title": "Overexpression of polycomb repressive complex 2 key components EZH2/SUZ12/EED as an unfavorable prognostic marker in cholangiocarcinoma.",
      "journal": "Pathology, research and practice",
      "year": 2019,
      "pmid": "31126817",
      "doi": "10.1016/j.prp.2019.152451",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31126817/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:28228691",
      "type": "publication",
      "title": "Overexpression of suppressor of zest 12 is associated with cervical node metastasis and unfavorable prognosis in tongue squamous cell carcinoma.",
      "journal": "Cancer cell international",
      "year": 2017,
      "pmid": "28228691",
      "doi": "10.1186/s12935-017-0395-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28228691/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29415665",
      "type": "publication",
      "title": "Prognostic implications of polycomb proteins ezh2, suz12, and eed1 and histone modification by H3K27me3 in sarcoma.",
      "journal": "BMC cancer",
      "year": 2018,
      "pmid": "29415665",
      "doi": "10.1186/s12885-018-4066-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29415665/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38339397",
      "type": "publication",
      "title": "Upregulation of Enhancer of Zeste Homolog 2 (EZH2) with Associated pERK Co-Expression and PRC2 Complex Protein SUZ12 Correlation in Adult T-Cell Leukemia/Lymphoma.",
      "journal": "Cancers",
      "year": 2024,
      "pmid": "38339397",
      "doi": "10.3390/cancers16030646",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38339397/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37537343",
      "type": "publication",
      "title": "Therapeutic targeting of FUBP3 phase separation by GATA2-AS1 inhibits malate-aspartate shuttle and neuroblastoma progression via modulating SUZ12 activity.",
      "journal": "Oncogene",
      "year": 2023,
      "pmid": "37537343",
      "doi": "10.1038/s41388-023-02798-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37537343/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27000413",
      "type": "publication",
      "title": "Mutations and deletions of PRC2 in prostate cancer.",
      "journal": "BioEssays : news and reviews in molecular, cellular and developmental biology",
      "year": 2016,
      "pmid": "27000413",
      "doi": "10.1002/bies.201500162",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27000413/",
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
      "id": "PMID:29489754",
      "type": "publication",
      "title": "The landscape of genomic alterations across childhood cancers.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489754",
      "doi": "10.1038/nature25480",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489754/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29489755",
      "type": "publication",
      "title": "Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489755",
      "doi": "10.1038/nature25795",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489755/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:27276561",
      "type": "publication",
      "title": "Genomic Classification and Prognosis in Acute Myeloid Leukemia.",
      "journal": "The New England journal of medicine",
      "year": 2016,
      "pmid": "27276561",
      "doi": "10.1056/NEJMoa1516192",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27276561/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    }
  ]
}
```
