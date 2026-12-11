# MSH3 — evidence as a cancer driver

MSH3 (mutS homolog 3, 5q14.1) partners MSH2 as MutSβ and repairs insertion/deletion loops. **The verdict on this gene changes in this revision, from `mixed-signals` to `established`,** because the germline case has been replicated far more widely than the previous review found and has now been tested at population scale. Biallelic germline loss of function causes a recessive subtype of colorectal adenomatous polyposis — reported in at least nine unrelated families by four independent groups, one of whose papers is titled "MSH3: a confirmed predisposing gene for adenomatous polyposis" and recommends adding MSH3 to diagnostic gene panels. In 2026, about 12,000 colorectal cancer and multiple-polyp cases against 460,000 controls showed that even **heterozygous** germline MSH3 loss of function raises colorectal cancer risk 2.2-fold (p=6.6×10⁻⁵), through somatic second hits that inactivate the wild-type allele and produce microsatellite-stable, hypermutant tumours carrying signature ID4.

What has *not* changed is the problem with the somatic claim the panels actually make. MSH3 contains a coding (A)₈ mononucleotide tract that is itself a frameshift target in microsatellite-unstable tumours, so a somatic MSH3 frameshift in an MSI-H cancer is at least as likely to be a consequence of the MSI phenotype as a cause of it — and silencing MSH3 in human colon epithelial cells produces the EMAST instability signature but no oncogenic transformation. The gene is established; the event-level reading still depends on MSI status and on whether the variant is germline.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 4 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | listed | — | ClinVar pathogenic: 113 locus/loci (p.K5fs, p.P49fs, p.H78fs, c.237+2T, ...) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | listed | — | listed, no role assigned (on the germline panel's source list) |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — TSG and germline predisposition (high confidence)

**The germline case, which is what moves the verdict.** Exome sequencing of 102 unrelated individuals with unexplained colorectal adenomatous polyposis identified two unrelated individuals with compound-heterozygous loss-of-function germline MSH3 mutations; impact was shown at RNA and protein level, tumour tissue showed EMAST, immunohistochemistry showed complete loss of nuclear MSH3 in normal *and* tumour tissue, and both index persons had an affected sibling with the same genotype. The tumour spectrum comprised colorectal and duodenal adenomas, colorectal cancer, gastric cancer and an early-onset astrocytoma ([PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/)). That report has since been replicated repeatedly and independently:

- Whole-exome analysis of nine adenomas from three patients in two MSH3-deficient families showed a characteristic somatic variant pattern — an excess of small indels, and APC indels in repetitive sequence contexts at rates significantly above FAP and sporadic adenomas — confirming that MSH3 deficiency leaves its own mutational fingerprint in the lesions ([PMID:34843512](https://pubmed.ncbi.nlm.nih.gov/34843512/)).
- A third and larger family: four compound-heterozygous siblings with right-sided attenuated adenomatous polyposis, EMAST in carcinoma, adenomas and normal mucosa, and no polyposis in the heterozygous or wild-type siblings ([PMID:35675019](https://pubmed.ncbi.nlm.nih.gov/35675019/)).
- Five further unrelated patients, with the paper titled "MSH3: a confirmed predisposing gene for adenomatous polyposis"; all had attenuated colorectal adenomatous polyposis, two had duodenal polyposis, both women had breast carcinomas, and EMAST was used as the functional confirmation of deficiency. The authors "recommend adding MSH3 to dedicated diagnostic gene panels" ([PMID:37402566](https://pubmed.ncbi.nlm.nih.gov/37402566/)).
- A further case ascertained incidentally through hereditary breast and ovarian cancer testing, with right-sided predominance and extraintestinal lesions ([PMID:37597744](https://pubmed.ncbi.nlm.nih.gov/37597744/)).

The one qualifier, and it is about frequency rather than causality: screening 177 unrelated polyposis patients found biallelic MSH3 mutations to be highly infrequent among European polyposis patients ([PMID:31243857](https://pubmed.ncbi.nlm.nih.gov/31243857/)). A rare cause is still a cause.

**And now the heterozygote.** In about 12,000 CRC and multiple-polyp cases against 460,000 controls, with 2,023 cancer genomes sequenced, heterozygous germline MSH3 loss-of-function carriers had a 2.2-fold increased CRC risk (p=6.6×10⁻⁵), driven by somatic second hits that inactivated the wild-type allele — and sometimes by a single second hit that inactivated both MSH3 and the nearby APC gene. The resulting cancers were microsatellite-stable but hypermutant, with deletions of two or more base pairs raised roughly twelve-fold and signature ID4 usually present; CRCs from heterozygotes without a second hit showed no hypermutation ([PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)). This is textbook Knudson behaviour measured directly in sequenced tumours.

**The older functional work still constrains what to expect.** Mouse genetics quantify the weakness: *Msh3*-null cells are defective in repair of insertion/deletion mismatches but can repair base–base mismatches, `Msh3-/-` mice develop tumours at a late age, and only `Msh3-/- Msh6-/-` phenocopies `Msh2-/-` or `Mlh1-/-` ([PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/)). *Msh3*-deficient mouse ES cells showed only a modest 16-fold rise in dinucleotide repeat instability and no change in HSV-*tk1* mutation rate ([PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/)). And silencing MSH3 in primary human colon epithelial cells produced EMAST, proteome changes and doubled double-strand breaks but **no oncogenic transformation**, concluding that "MSH3-deficiency alone is unlikely to drive human colon carcinogenesis" ([PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/)). None of this contradicts the germline genetics; it describes a weak, recessive, incompletely penetrant tumour suppressor, which is exactly what the human data now show.

**The commonest route to MSH3 loss in sporadic tumours is still invisible to these panels.** EMAST is reported in up to 60% of colorectal cancers and attributed to MSH3 dysfunction in the form of a reversible shift of the protein from nucleus to cytosol under oxidative stress and interleukin-6 ([PMID:25836926](https://pubmed.ncbi.nlm.nih.gov/25836926/)), with hypoxia down-regulating transcription through HIF-1α-bound response elements in the hMSH3 promoter ([PMID:22343000](https://pubmed.ncbi.nlm.nih.gov/22343000/)). No DNA-level flag can see either mechanism.

### Haematological — reviewed, no class supported (low confidence)

Searched rather than skipped, which matters here because MSH3 appears on both MSK-IMPACT Heme and FoundationOne Heme while no panel in this repository lists it in this group. The haematological literature is three papers and it does not support a driver role. An RT-PCR survey of bone marrow from 40 patients found hMSH3 mRNA undetectable in seven and significantly reduced in seventeen, with no change in gene structure or copy number by Southern blot — an expression observation from 1995 with no genomic lesion behind it ([PMID:7669036](https://pubmed.ncbi.nlm.nih.gov/7669036/)). The other two concern DHFR/MSH3 co-amplification and are covered under the amplification event below; the clinical one is negative.

### Paediatric — germline predisposition only, and weakly (low confidence)

The paediatric relevance of MSH3 is germline, not somatic. The index report includes an early-onset astrocytoma among the four affected persons and is MeSH-indexed for *Adolescent* and *Child, Preschool* ([PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/)), but every subsequent family has presented in middle age — first adenoma detection between 46 and 59 in the largest family ([PMID:35675019](https://pubmed.ncbi.nlm.nih.gov/35675019/)). MSH3 does not appear among the 149 putative cancer driver genes reported across 961 tumours from children, adolescents and young adults ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). Paediatric reporting lists MSH3 as a somatic TSG with truncating, disruption and deletion events and no germline event, which is the wrong half of the gene for this age group; the class recorded here is `germline` at low confidence, and every somatic paediatric event is `untested`.

## Events

### germline — supporting (high)

Groups: adult_solid

**Supporting**

- Biallelic germline MSH3 loss of function causes a recessive subtype of colorectal adenomatous polyposis, with EMAST and complete loss of nuclear MSH3 in the tumours — [PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/)
- Replicated in a third and larger family, four affected compound-heterozygous siblings — [PMID:35675019](https://pubmed.ncbi.nlm.nih.gov/35675019/)
- Replicated again in five further unrelated patients, in a paper recommending MSH3 be added to diagnostic gene panels — [PMID:37402566](https://pubmed.ncbi.nlm.nih.gov/37402566/)
- A further independent case — [PMID:37597744](https://pubmed.ncbi.nlm.nih.gov/37597744/)
- Heterozygous carriers: 2.2-fold CRC risk, p=6.6×10⁻⁵, with somatic second hits — [PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)

**Refuting**

- None of the direction; one of the frequency. Biallelic MSH3 mutations are highly infrequent among European polyposis patients — [PMID:31243857](https://pubmed.ncbi.nlm.nih.gov/31243857/)

This is the best-supported claim about MSH3 and only one panel in this repository makes it.

### truncating — mixed (high)

Groups: adult_solid, paediatric

**Supporting**

- The germline evidence above: two frameshifts and two splice-site variants in the index families, replicated in at least seven further unrelated patients — [PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/), [PMID:35675019](https://pubmed.ncbi.nlm.nih.gov/35675019/), [PMID:37402566](https://pubmed.ncbi.nlm.nih.gov/37402566/)
- Somatic second hits inactivating the wild-type allele in germline heterozygotes, producing MSS hypermutant tumours with signature ID4 — [PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)
- A somatic MSH3 frameshift in endometrial carcinoma produced a measurable mismatch-repair defect, partly reversed by restoring chromosome 5 — [PMID:8782829](https://pubmed.ncbi.nlm.nih.gov/8782829/)
- `Msh3-/-` mice develop tumours at a late age; `Msh3-/- Msh6-/-` phenocopies `Msh2-/-` — [PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/)

**Refuting**

- The recurrent somatic MSH3 truncating event in MSI tumours is a (−1) frameshift of a **coding A₈ tract**; recurrence at that position has a complete explanation in repeat slippage in an already mismatch-repair-deficient cell, without invoking selection — [PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/)
- Silencing MSH3 in primary human colon epithelial cells produced EMAST and double-strand breaks but **no oncogenic transformation** — [PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/)
- `Msh3`-deficient ES cells show only a modest rise in repeat instability, far below `Msh2`-deficient cells — [PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/)
- In 1,505 colorectal cancers, MSH3 mutation is enriched in the hypermutable subgroup where bystander frameshifts are expected: tumours both EMAST-positive and MSI-high carried higher frequencies of MLH1, MSH3, MSH6, PMS2 and EXO1 mutation than tumours with either feature alone — the co-occurrence pattern of a passenger — [PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/)

Still `mixed`, at `high` confidence, because both halves are solidly established and they divide cleanly by context. A curator needs three cases distinguished:

- A **germline** biallelic MSH3 truncating genotype is causal and clinically meaningful, and a heterozygous one now carries a measured risk. Only one adult solid setting reports germline here.
- A **somatic** MSH3 truncating variant in an MSI-high tumour is expected — a coding microsatellite in a cell that cannot repair coding microsatellites — and reporting it as a driver risks asserting cause where the arrow may run the other way.
- A **somatic** MSH3 truncating variant in a microsatellite-**stable** tumour is the informative case, and it is no longer untested: [PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/) shows MSS, ID4-hypermutant CRCs arising precisely this way in germline heterozygotes. An MSS MSH3 truncating call should prompt a germline question.

### deletion — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Somatic second hits inactivated the wild-type MSH3 allele in germline heterozygotes' colorectal cancers, and a single second hit sometimes inactivated both MSH3 and the nearby APC gene — [PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)

**Refuting**

- None directly. The context that limits the flag: MSH3 is commonly lost in colorectal cancer by routes no copy-number call can see — a reversible nuclear-to-cytosolic protein shift under oxidative stress and IL-6 ([PMID:25836926](https://pubmed.ncbi.nlm.nih.gov/25836926/)) and HIF-1α-mediated transcriptional down-regulation ([PMID:22343000](https://pubmed.ncbi.nlm.nih.gov/22343000/))

Upgraded from `untested`. The 2026 data give the two-hit mechanism a deletion flag is for, and the observation that one event can take out MSH3 and APC together is directly useful to anyone interpreting a 5q loss. The qualifier is that this is second-hit allelic loss in a germline carrier rather than recurrent focal homozygous deletion as a sporadic driver, which no cohort has reported.

### amplification — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. The only amplification literature for MSH3 is co-amplification with DHFR, and it is a passenger of the DHFR event.

**Refuting**

- MSH3 shares a bidirectional promoter with DHFR, so MSH3 is co-amplified as a coincident effect of DHFR amplification acquired under methotrexate selection; in cell line models the raised MSH3 perturbed MutSα and increased thiopurine resistance — [PMID:9294177](https://pubmed.ncbi.nlm.nih.gov/9294177/)
- Tested clinically and found wanting: in MTX-resistant leukaemic and lymphoblastoid cell lines the associated increased MSH3 was **insufficient** to perturb MutSα function, and in primary childhood ALL samples at diagnosis and relapse, co-amplification of MSH3 with DHFR was **rarely found** even after prolonged MTX therapy and never at a level sufficient to perturb mismatch repair — [PMID:17148505](https://pubmed.ncbi.nlm.nih.gov/17148505/)

A gene whose only published amplification mechanism is being next door to the real target is not an amplification driver. This flag is set by one panel and the clinical test of the hypothesis behind it was negative. Note also that this is the one place MSH3 comes close to a `treatment` claim — a resistance determinant for methotrexate and thiopurines — and the claim fails on the clinical data, so no `treatment` class is recorded.

### hotspot — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found. Searched for MSH3 hotspot and recurrent-mutation claims; what returns is the coding-microsatellite literature.

**Refuting**

- The recurrent position in MSH3 is a coding A₈ mononucleotide tract whose (−1) frameshift is a hallmark of MSI tumours — [PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/)
- MSH3 deficiency does not transform human colon epithelial cells — [PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/)
- MSH3 mutation clusters with MLH1/MSH6/PMS2/EXO1 mutation in the most microsatellite-unstable CRC subgroup — [PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/)

This is the clearest case in the file of a position that *looks* like a hotspot and is not one in the sense the flag intends. An indel at a homopolymer in an MMR-deficient tumour recurs because the sequence is unstable; calling it a somatic hotspot imports an assumption of positive selection the published explanation does not require. Neither the adult solid nor the paediatric settings report this event.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No study of structural-variant breakpoints within the MSH3 gene body was found. The flag is plausible on general grounds — a structural event destroying one allele of a recessive tumour suppressor is interpretable, and the 2026 second-hit data show such an allele being lost somatically — but nothing tests structural variants for this gene specifically. For a recessive gene, a monoallelic disruption is not by itself actionable without the germline context.

### missense — untested (low)

Groups: adult_solid

**Supporting / Refuting**

- None found either way as a driver class.

The pathogenic germline variants across all reported families are frameshifts and splice-site changes, not missense ([PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/), [PMID:37402566](https://pubmed.ncbi.nlm.nih.gov/37402566/)), and the 2026 population risk is carried by loss-of-function alleles ([PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)). No cohort establishes recurrent somatic MSH3 missense as a driver, and MSH3 is a large gene — the profile Lawrence 2013 warns produces apparent significance by artefact ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). One caveat on the other side: a missense change could in principle produce the cytosolic-mislocalisation phenotype that drives EMAST ([PMID:25836926](https://pubmed.ncbi.nlm.nih.gov/25836926/)) without truncating the protein, and no study was found testing whether any recurrent MSH3 missense variant does so.

## Evidence against

Searched deliberately. The refuting evidence for the **somatic driver** claim is strong, specific and mechanistic, and none of it is weakened by the germline upgrade: the human colon epithelial cell experiment showing EMAST without transformation ([PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/)); the mouse ES cell comparison putting *Msh3* far below *Msh2* in mutator strength ([PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/)); the identification of the recurrent MSH3 lesion as a coding-microsatellite frameshift ([PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/)); and the co-mutation pattern in 1,505 CRCs placing MSH3 alongside four other MMR genes in the most unstable subgroup ([PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/)). Edelmann's framing adds a fifth: MSH3 is named as the MutS/MutL family member that does *not* cause HNPCC ([PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/)) — still true, and not what the polyposis literature claims.

Against the **germline** claim, the search turned up exactly one qualifying finding, about rarity rather than causality ([PMID:31243857](https://pubmed.ncbi.nlm.nih.gov/31243857/)), and no paper disputing that biallelic MSH3 causes polyposis. The verdict change rests on that asymmetry.

Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) applies in two ways: MSH3 is a long gene, and separately its recurrence has a sequence-composition explanation. Both are reasons to require more than frequency before calling a *somatic* MSH3 event a driver — and neither touches a germline genotype.

## Sources

PMIDs 27476653, 8782829, 10706084, 23209772, 22110587, 10594017, 22343000, 25836926, 31292272, 29489754 and 23770567 were resolved through PubMed on 2026-12-04 and are carried forward unchanged. PMIDs 42728028, 37402566, 35675019, 37597744, 34843512, 31243857, 17148505, 9294177 and 7669036 were resolved through PubMed on 2026-12-08. PMID:10706084 predates DOI assignment for that journal volume and the API returned none.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Heterozygous germline mutations in MSH3, and probably MLH3, act as classical tumour suppressors, leading to excess somatic deletion mutations, signature ID4 and increased colorectal cancer risk. *Gut* | 2026 | [PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/) · [doi](https://doi.org/10.1136/gutjnl-2026-338390) |
| 2 | Exome Sequencing Identifies Biallelic MSH3 Germline Mutations as a Recessive Subtype of Colorectal Adenomatous Polyposis. *American journal of human genetics* | 2016 | [PMID:27476653](https://pubmed.ncbi.nlm.nih.gov/27476653/) · [doi](https://doi.org/10.1016/j.ajhg.2016.06.015) |
| 3 | MSH3: a confirmed predisposing gene for adenomatous polyposis. *Journal of medical genetics* | 2023 | [PMID:37402566](https://pubmed.ncbi.nlm.nih.gov/37402566/) · [doi](https://doi.org/10.1136/jmg-2023-109341) |
| 4 | A large family with MSH3-related polyposis. *Familial cancer* | 2023 | [PMID:35675019](https://pubmed.ncbi.nlm.nih.gov/35675019/) · [doi](https://doi.org/10.1007/s10689-022-00297-x) |
| 5 | MSH3-related adenomatous polyposis in a patient with the negative family history of colorectal polyps. *Gastroenterologia y hepatologia* | 2024 | [PMID:37597744](https://pubmed.ncbi.nlm.nih.gov/37597744/) · [doi](https://doi.org/10.1016/j.gastrohep.2023.08.006) |
| 6 | Variant profiling of colorectal adenomas from three patients of two families with MSH3-related adenomatous polyposis. *PloS one* | 2021 | [PMID:34843512](https://pubmed.ncbi.nlm.nih.gov/34843512/) · [doi](https://doi.org/10.1371/journal.pone.0259185) |
| 7 | Contribution to colonic polyposis of recently proposed predisposing genes and assessment of the prevalence of NTHL1- and MSH3-associated polyposes. *Human mutation* | 2019 | [PMID:31243857](https://pubmed.ncbi.nlm.nih.gov/31243857/) · [doi](https://doi.org/10.1002/humu.23853) |
| 8 | Mutation of MSH3 in endometrial cancer and evidence for its functional role in heteroduplex repair. *Nature genetics* | 1996 | [PMID:8782829](https://pubmed.ncbi.nlm.nih.gov/8782829/) · [doi](https://doi.org/10.1038/ng0996-102) |
| 9 | The DNA mismatch repair genes Msh3 and Msh6 cooperate in intestinal tumor suppression. *Cancer research* | 2000 | [PMID:10706084](https://pubmed.ncbi.nlm.nih.gov/10706084/) |
| 10 | MSH3-deficiency initiates EMAST without oncogenic transformation of human colon epithelial cells. *PloS one* | 2012 | [PMID:23209772](https://pubmed.ncbi.nlm.nih.gov/23209772/) · [doi](https://doi.org/10.1371/journal.pone.0050541) |
| 11 | An MSI tumor specific frameshift mutation in a coding microsatellite of MSH3 encodes for HLA-A0201-restricted CD8+ cytotoxic T cell epitopes. *PloS one* | 2011 | [PMID:22110587](https://pubmed.ncbi.nlm.nih.gov/22110587/) · [doi](https://doi.org/10.1371/journal.pone.0026517) |
| 12 | Genetic analysis of mouse embryonic stem cells bearing Msh3 and Msh2 single and compound mutations. *Molecular and cellular biology* | 2000 | [PMID:10594017](https://pubmed.ncbi.nlm.nih.gov/10594017/) · [doi](https://doi.org/10.1128/MCB.20.1.149-157.2000) |
| 13 | Down-regulation of MutS homolog 3 by hypoxia in human colorectal cancer. *Biochimica et biophysica acta* | 2012 | [PMID:22343000](https://pubmed.ncbi.nlm.nih.gov/22343000/) · [doi](https://doi.org/10.1016/j.bbamcr.2012.01.017) |
| 14 | EMAST is a Form of Microsatellite Instability That is Initiated by Inflammation and Modulates Colorectal Cancer Progression. *Genes* | 2015 | [PMID:25836926](https://pubmed.ncbi.nlm.nih.gov/25836926/) · [doi](https://doi.org/10.3390/genes6020185) |
| 15 | Combined Microsatellite Instability and Elevated Microsatellite Alterations at Selected Tetranucleotide Repeats (EMAST) Might Be a More Promising Immune Biomarker in Colorectal Cancer. *The oncologist* | 2019 | [PMID:31292272](https://pubmed.ncbi.nlm.nih.gov/31292272/) · [doi](https://doi.org/10.1634/theoncologist.2019-0171) |
| 16 | DHFR and MSH3 co-amplification in childhood acute lymphoblastic leukaemia, in vitro and in vivo. *Carcinogenesis* | 2007 | [PMID:17148505](https://pubmed.ncbi.nlm.nih.gov/17148505/) · [doi](https://doi.org/10.1093/carcin/bgl235) |
| 17 | DHFR/MSH3 amplification in methotrexate-resistant cells alters the hMutSalpha/hMutSbeta ratio and reduces the efficiency of base-base mismatch repair. *Proceedings of the National Academy of Sciences of the United States of America* | 1997 | [PMID:9294177](https://pubmed.ncbi.nlm.nih.gov/9294177/) · [doi](https://doi.org/10.1073/pnas.94.19.10144) |
| 18 | Loss of expression of the human MSH3 gene in hematological malignancies. *Biochemical and biophysical research communications* | 1995 | [PMID:7669036](https://pubmed.ncbi.nlm.nih.gov/7669036/) · [doi](https://doi.org/10.1006/bbrc.1995.2271) |
| 19 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 20 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MSH3",
  "hgnc_id": "HGNC:7326",
  "aliases": [
    "hMSH3",
    "DUP",
    "FAP4",
    "MRP1"
  ],
  "aliases_source": "NCBI Gene GeneID:4437 (otheraliases and otherdesignations) and HGNC:7326, read 2026-12-08. MRP1 is listed but was deliberately not searched: the symbol overwhelmingly denotes ABCC1.",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "MSH3 is an established cancer predisposition gene: biallelic germline loss of function causes a recessive subtype of colorectal adenomatous polyposis, reported in at least nine unrelated families by four independent groups, and in 2026 a study of ~12,000 colorectal cancer cases against 460,000 controls showed heterozygous carriers at 2.2-fold risk (p=6.6e-5) through somatic second hits producing microsatellite-stable, ID4-signature hypermutant tumours. The somatic claim is the contested half: MSH3 carries a coding A8 tract that frameshifts as a consequence of MSI, and MSH3 silencing produces EMAST without transforming human colon cells. Only one adult solid setting reports the germline case, and its amplification event is refuted by negative clinical data in childhood ALL.",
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
        "colorectal",
        "adenomatous polyposis",
        "duodenal adenoma",
        "endometrial"
      ],
      "note": "Biallelic germline MSH3 loss of function causes recessive colorectal adenomatous polyposis, replicated across at least nine unrelated families by four independent groups, with EMAST as the functional confirmation; heterozygous carriers now show 2.2-fold CRC risk through somatic second hits that inactivate the wild-type allele, sometimes together with the nearby APC gene. The somatic driver role is weaker and context-dependent: MSH3 silencing gives EMAST without transformation, and the commonest route to MSH3 loss in sporadic colorectal cancer is reversible protein mislocalisation rather than any genomic lesion."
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
      "note": "Searched rather than skipped, which matters because MSH3 is on MSK-IMPACT Heme and FoundationOne Heme while no panel here lists it in this group. The literature is three papers: a 1995 RT-PCR survey finding reduced hMSH3 mRNA in bone marrow with no genomic change, and two on DHFR/MSH3 co-amplification, the clinical one of which was negative in primary childhood ALL."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "astrocytoma (one early-onset case)"
      ],
      "note": "The paediatric relevance is germline and thin: the index report includes an early-onset astrocytoma and is MeSH-indexed for Adolescent and Child, but every subsequent family presented in middle age, with first adenoma detection between 46 and 59 in the largest. MSH3 is not among the 149 putative driver genes in the 961-tumour childhood cancer landscape, and paediatric reporting flags only somatic events, which is the wrong half of the gene for this age group."
    }
  ],
  "events": [
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:27476653",
        "PMID:35675019",
        "PMID:37402566",
        "PMID:37597744",
        "PMID:42728028"
      ],
      "refuting": [
        "PMID:31243857"
      ],
      "note": "Biallelic germline MSH3 loss of function causes recessive colorectal adenomatous polyposis, replicated by four independent groups across at least nine unrelated families, with one 2023 paper titled 'a confirmed predisposing gene' recommending MSH3 be added to diagnostic panels. Heterozygous carriers carry 2.2-fold CRC risk with demonstrated somatic second hits. The only qualifying finding is about frequency: biallelic MSH3 is highly infrequent among European polyposis patients."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "high",
      "supporting": [
        "PMID:27476653",
        "PMID:35675019",
        "PMID:37402566",
        "PMID:42728028",
        "PMID:8782829",
        "PMID:10706084"
      ],
      "refuting": [
        "PMID:22110587",
        "PMID:23209772",
        "PMID:10594017",
        "PMID:31292272"
      ],
      "note": "Germline biallelic truncating MSH3 is causal and a heterozygous one now carries measured risk, but a somatic truncating variant in an MSI-high tumour is expected without selection because MSH3 carries a coding A8 tract that slips in cells that cannot repair coding microsatellites. The informative somatic case is the microsatellite-stable one, and it is no longer untested: MSS ID4-hypermutant colorectal cancers arise this way in germline heterozygotes. An MSS MSH3 truncating call should prompt a germline question."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:42728028"
      ],
      "refuting": [],
      "note": "Upgraded from untested: somatic second hits inactivated the wild-type MSH3 allele in germline heterozygotes' colorectal cancers, and a single second hit sometimes took out both MSH3 and the nearby APC gene, which is directly useful when interpreting a 5q loss. The qualifier is that this is second-hit allelic loss in a carrier rather than recurrent focal homozygous deletion as a sporadic driver, which no cohort reports. MSH3 is also commonly lost by protein mislocalisation and HIF-1alpha-mediated down-regulation, which no copy-number call can see."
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
        "PMID:9294177",
        "PMID:17148505"
      ],
      "note": "The only published MSH3 amplification is co-amplification with DHFR, which shares a bidirectional promoter with it and is the actual target of methotrexate selection. The clinical test was negative: in primary childhood ALL at diagnosis and relapse, MSH3/DHFR co-amplification was rarely found even after prolonged methotrexate therapy and never at a level sufficient to perturb mismatch repair. This is also where a treatment class would have come from, and it fails."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:22110587",
        "PMID:23209772",
        "PMID:31292272"
      ],
      "note": "The recurrent position in MSH3 is a coding A8 mononucleotide tract whose (-1) frameshift is a hallmark of MSI tumours, so it recurs because the sequence is unstable rather than because it is selected. MSH3 deficiency does not transform human colon epithelial cells, and MSH3 mutation clusters with MLH1, MSH6, PMS2 and EXO1 in the most unstable colorectal subgroup. Neither the adult solid nor the paediatric settings report this event."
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
      "note": "No study of structural-variant breakpoints within the MSH3 gene body was found. The flag is plausible on general grounds and the 2026 second-hit data show a wild-type allele being lost somatically, but nothing tests structural variants for this gene specifically. For a recessive gene a monoallelic disruption is not actionable without the germline context."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Every pathogenic germline variant reported across the MSH3 polyposis families is a frameshift or splice-site change, and the 2026 population risk is carried by loss-of-function alleles, so missense has not been tested as a driver class. MSH3 is a large gene, the profile most likely to reach apparent significance by mutational-heterogeneity artefact. One untested possibility on the other side: a missense change could produce the cytosolic mislocalisation that drives EMAST without truncating the protein."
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
      "detail": "in NCG as a CANDIDATE only -- 4 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "detail": "ClinVar pathogenic: 113 locus/loci (p.K5fs, p.P49fs, p.H78fs, c.237+2T, ...)",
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
      "id": "PMID:42728028",
      "type": "publication",
      "title": "Heterozygous germline mutations in MSH3, and probably MLH3, act as classical tumour suppressors, leading to excess somatic deletion mutations, signature ID4 and increased colorectal cancer risk.",
      "journal": "Gut",
      "year": 2026,
      "pmid": "42728028",
      "doi": "10.1136/gutjnl-2026-338390",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42728028/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27476653",
      "type": "publication",
      "title": "Exome Sequencing Identifies Biallelic MSH3 Germline Mutations as a Recessive Subtype of Colorectal Adenomatous Polyposis.",
      "journal": "American journal of human genetics",
      "year": 2016,
      "pmid": "27476653",
      "doi": "10.1016/j.ajhg.2016.06.015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27476653/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:37402566",
      "type": "publication",
      "title": "MSH3: a confirmed predisposing gene for adenomatous polyposis.",
      "journal": "Journal of medical genetics",
      "year": 2023,
      "pmid": "37402566",
      "doi": "10.1136/jmg-2023-109341",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37402566/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35675019",
      "type": "publication",
      "title": "A large family with MSH3-related polyposis.",
      "journal": "Familial cancer",
      "year": 2023,
      "pmid": "35675019",
      "doi": "10.1007/s10689-022-00297-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35675019/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37597744",
      "type": "publication",
      "title": "MSH3-related adenomatous polyposis in a patient with the negative family history of colorectal polyps.",
      "journal": "Gastroenterologia y hepatologia",
      "year": 2024,
      "pmid": "37597744",
      "doi": "10.1016/j.gastrohep.2023.08.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37597744/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34843512",
      "type": "publication",
      "title": "Variant profiling of colorectal adenomas from three patients of two families with MSH3-related adenomatous polyposis.",
      "journal": "PloS one",
      "year": 2021,
      "pmid": "34843512",
      "doi": "10.1371/journal.pone.0259185",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34843512/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31243857",
      "type": "publication",
      "title": "Contribution to colonic polyposis of recently proposed predisposing genes and assessment of the prevalence of NTHL1- and MSH3-associated polyposes.",
      "journal": "Human mutation",
      "year": 2019,
      "pmid": "31243857",
      "doi": "10.1002/humu.23853",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31243857/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:8782829",
      "type": "publication",
      "title": "Mutation of MSH3 in endometrial cancer and evidence for its functional role in heteroduplex repair.",
      "journal": "Nature genetics",
      "year": 1996,
      "pmid": "8782829",
      "doi": "10.1038/ng0996-102",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8782829/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:10706084",
      "type": "publication",
      "title": "The DNA mismatch repair genes Msh3 and Msh6 cooperate in intestinal tumor suppression.",
      "journal": "Cancer research",
      "year": 2000,
      "pmid": "10706084",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10706084/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23209772",
      "type": "publication",
      "title": "MSH3-deficiency initiates EMAST without oncogenic transformation of human colon epithelial cells.",
      "journal": "PloS one",
      "year": 2012,
      "pmid": "23209772",
      "doi": "10.1371/journal.pone.0050541",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23209772/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22110587",
      "type": "publication",
      "title": "An MSI tumor specific frameshift mutation in a coding microsatellite of MSH3 encodes for HLA-A0201-restricted CD8+ cytotoxic T cell epitopes.",
      "journal": "PloS one",
      "year": 2011,
      "pmid": "22110587",
      "doi": "10.1371/journal.pone.0026517",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22110587/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:10594017",
      "type": "publication",
      "title": "Genetic analysis of mouse embryonic stem cells bearing Msh3 and Msh2 single and compound mutations.",
      "journal": "Molecular and cellular biology",
      "year": 2000,
      "pmid": "10594017",
      "doi": "10.1128/MCB.20.1.149-157.2000",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10594017/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22343000",
      "type": "publication",
      "title": "Down-regulation of MutS homolog 3 by hypoxia in human colorectal cancer.",
      "journal": "Biochimica et biophysica acta",
      "year": 2012,
      "pmid": "22343000",
      "doi": "10.1016/j.bbamcr.2012.01.017",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22343000/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25836926",
      "type": "publication",
      "title": "EMAST is a Form of Microsatellite Instability That is Initiated by Inflammation and Modulates Colorectal Cancer Progression.",
      "journal": "Genes",
      "year": 2015,
      "pmid": "25836926",
      "doi": "10.3390/genes6020185",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25836926/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31292272",
      "type": "publication",
      "title": "Combined Microsatellite Instability and Elevated Microsatellite Alterations at Selected Tetranucleotide Repeats (EMAST) Might Be a More Promising Immune Biomarker in Colorectal Cancer.",
      "journal": "The oncologist",
      "year": 2019,
      "pmid": "31292272",
      "doi": "10.1634/theoncologist.2019-0171",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31292272/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:17148505",
      "type": "publication",
      "title": "DHFR and MSH3 co-amplification in childhood acute lymphoblastic leukaemia, in vitro and in vivo.",
      "journal": "Carcinogenesis",
      "year": 2007,
      "pmid": "17148505",
      "doi": "10.1093/carcin/bgl235",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17148505/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:9294177",
      "type": "publication",
      "title": "DHFR/MSH3 amplification in methotrexate-resistant cells alters the hMutSalpha/hMutSbeta ratio and reduces the efficiency of base-base mismatch repair.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 1997,
      "pmid": "9294177",
      "doi": "10.1073/pnas.94.19.10144",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9294177/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:7669036",
      "type": "publication",
      "title": "Loss of expression of the human MSH3 gene in hematological malignancies.",
      "journal": "Biochemical and biophysical research communications",
      "year": 1995,
      "pmid": "7669036",
      "doi": "10.1006/bbrc.1995.2271",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7669036/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
    }
  ]
}
```
