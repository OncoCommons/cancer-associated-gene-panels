# MLH3 — evidence as a cancer driver

MLH3 is the MutL homolog that nobody was sure about. It partners MLH1 as MutLγ, and its dominant cellular job is resolving double Holliday junctions into crossovers during meiosis; its contribution to mismatch repair is real but minor. That biology predicted what the clinical literature found: MLH3 is the weakest of the MMR genes for Lynch syndrome, and the claim that it causes Lynch syndrome at all was made in 2001 and contradicted within two years by two independent groups. Two things have changed since this file was last written. A 2026 study of about 12,000 colorectal cancer and multiple-polyp cases against 460,000 controls reports that **heterozygous germline MLH3 loss-of-function raises colorectal cancer risk 1.6-fold, with somatic second hits inactivating the wild-type allele** — classical tumour-suppressor behaviour, in microsatellite-stable but hypermutant tumours carrying signature ID4. And a third biallelic case has been published. The gene is better evidenced than it was; it is still not a Lynch gene, and `missense` is still contradicted by case-control data.

**Verdict:** `established` · **Reviewed:** 2026-12-09

*Verdict changed from `mixed-signals` to `established` on 2026-12-09,* under the rule that the curated expert sources decide whether a gene is cancer-associated. CACAO carries it and three further sources list it. The disagreement this file documents is about **which events to report in which cancer type**, and that is recorded per group below rather than held against the gene.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | listed | — | ClinVar pathogenic: 4 locus/loci (c.3643+2T, p.L1052fs, p.T706fs, p.H296fs) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | absent | — | MSK-IMPACT column reads No in the OncoKB cancer gene list. |
| MSK-IMPACT Heme | absent | — | MSK-IMPACT Heme column reads No in the OncoKB cancer gene list. |
| Peter Mac CCP | listed | — | listed, no role assigned (on the germline panel's source list) |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | FoundationOne column reads No in the OncoKB cancer gene list. |
| FoundationOne Heme | absent | — | FoundationOne Heme column reads No in the OncoKB cancer gene list. |

## Gene class by cancer type

### Adult solid tumours — TSG (moderate confidence, raised from low)

MLH3 is a tumour suppressor in the trivial sense that every published pathogenic allele is loss of function, and nobody has proposed an activating MLH3 mutation. The hard question has always been whether loss of MLH3 does anything. Four strands:

**The Lynch claim, and its collapse.** MLH3 was proposed as an HNPCC gene in 2001, on ten germline variants (one frameshift, nine missense) found in twelve patients suspected of HNPCC out of 39 families and 288 patients — with the key qualifier that three of those twelve also carried an MSH6 mutation ([PMID:11586295](https://pubmed.ncbi.nlm.nih.gov/11586295/)). The following year an independent Finnish series sequenced 30 carefully selected CRC cases, found five missense variants of which four were also present in cancer-free controls, and could not find the previously reported frameshift in 30 cases or 700 controls; the paper is titled "Little evidence for involvement of MLH3 in colorectal cancer predisposition" ([PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/)). A case-control study of 467 sporadic CRC patients and 497 controls found the S845G variant in five patients and eight controls and concluded no association ([PMID:15193445](https://pubmed.ncbi.nlm.nih.gov/15193445/)).

**The somatic claim, tested twice with opposite results.** An NHGRI series screened 36 colon tumours and reported somatic MLH3 coding mutations in 25% of MSI-H tumours with evidence of biallelic inactivation in four of six, plus MLH3 nonsense mutations in two of twelve microsatellite-stable tumours carrying 14q24 loss of heterozygosity ([PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/)). A Finnish series the year before had screened eight exonic MLH3 mononucleotide repeats in 93 MSI-positive tumours, found somatic deletions in 8.6% — "a frequency similar to one detected in neutral noncoding mononucleotide repeats" — and concluded that no evidence of MLH3 involvement in MSI tumorigenesis was obtained ([PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)). The neutral-repeat comparison is the more rigorous test, because it controls for the thing that makes MLH3 look recurrent.

**Recessive polyposis, now three times over.** Exome sequencing of 40 unexplained FAP/AFAP cases from Finland found three homozygous carriers of a truncating MLH3 variant, c.3563C>G p.Ser1188Ter, with a fourth biallelic carrier in a Swedish series; all four shared a founder haplotype, and their polyps showed **no instability** at mono-, di-, tri- or tetranucleotide repeats, "in agreement with previous findings of a minor role of MLH3 in MMR" ([PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/)). That interpretation was promptly challenged in a letter to the same journal ([PMID:31043711](https://pubmed.ncbi.nlm.nih.gov/31043711/)). A second independent biallelic case — two likely-pathogenic frameshifts in trans, rectal adenocarcinoma and adenomas at 47, again without microsatellite instability — was published in 2025 ([PMID:39789695](https://pubmed.ncbi.nlm.nih.gov/39789695/)), and a third in 2026: a homozygous MLH3 splice-site variant with infertility, colon polyposis, synchronous multiple colon cancers and osteoma ([PMID:42569688](https://pubmed.ncbi.nlm.nih.gov/42569688/)). The infertility in that case is the meiotic phenotype MutLγ biology predicts, appearing alongside the tumour phenotype in one patient.

**The new population evidence, and the reason this class moves to moderate.** In about 12,000 CRC and multiple-polyp cases against 460,000 controls, with 2,023 patients undergoing cancer genome sequencing, heterozygous germline MLH3 loss-of-function carriers had a 1.6-fold increased CRC risk (p=0.028), driven by somatic second hits that inactivated the wild-type allele; the resulting cancers were microsatellite-stable but hypermutant, with deletions of two or more base pairs raised roughly twelve-fold and mutational signature ID4 usually present ([PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)). CRCs from heterozygotes *without* a second hit showed no hypermutation, which is the control the older MLH3 literature never had. The authors' own hedge is in their title — "and probably MLH3" — and the p-value is 0.028 against MSH3's 6.6×10⁻⁵, so this is supportive rather than decisive.

Class `tsg`, confidence `moderate`. The direction of effect was never in doubt; what was in doubt was whether there was an effect, and a two-hit mechanism demonstrated in sequenced tumours is a different quality of evidence from a variant list.

### Haematological — reviewed, no class supported (low confidence)

Searched rather than skipped: `MLH3[Title] AND (leukemia OR lymphoma OR myeloma OR myelodysplastic)` returns **zero** papers. No panel in this repository lists MLH3 in the haematological group either. This is now a negative finding rather than an unreviewed gap.

### Paediatric — reviewed, no class supported (low confidence)

No paediatric cohort evidence for MLH3 exists. The published biallelic cases present in adulthood ([PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/), [PMID:39789695](https://pubmed.ncbi.nlm.nih.gov/39789695/), [PMID:42569688](https://pubmed.ncbi.nlm.nih.gov/42569688/)), the Lynch-era series are adult CRC series, and MLH3 is not named among the findings reported for the 961-tumour childhood cancer landscape abstract ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). The paediatric setting where an MMR-family gene would be expected to matter most is constitutional mismatch repair deficiency, a biallelic childhood syndrome — and the 2026 population study does say that biallelic MSH3 and MLH3 phenotypes "resemble some patients with cMMRd" ([PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)). That is a phenotypic resemblance drawn in adults, not a paediatric observation, and the published biallelic MLH3 polyps do not show the MSI that defines cMMRd. The row is recorded as searched-and-empty, with the cMMRd resemblance flagged as the reason to look again when paediatric data appear. Direction `untested` on every paediatric flag.

## Events

### truncating — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Heterozygous germline MLH3 loss-of-function carriers had 1.6-fold increased CRC risk in ~12,000 cases vs 460,000 controls, with somatic second hits inactivating the wild-type allele and ID4-signature hypermutation in the resulting microsatellite-stable tumours — [PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)
- Biallelic germline nonsense p.Ser1188Ter in four unrelated index cases from Finland and Sweden sharing a founder haplotype, with classical or attenuated adenomatous polyposis — [PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/)
- A second independent biallelic case: two likely-pathogenic frameshift variants in trans, rectal adenocarcinoma with adenomas at 47 — [PMID:39789695](https://pubmed.ncbi.nlm.nih.gov/39789695/)
- A third: homozygous MLH3 splice-site variant with infertility, colon polyposis, synchronous multiple colon cancers and osteoma — [PMID:42569688](https://pubmed.ncbi.nlm.nih.gov/42569688/)
- Somatic MLH3 nonsense mutations in two of twelve microsatellite-stable colorectal tumours with 14q24 loss of heterozygosity, and biallelic inactivation in four of six MSI-H tumours with coding mutations — [PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/)

**Refuting**

- The interpretation of the biallelic truncating finding was formally challenged in a letter to the publishing journal — [PMID:31043711](https://pubmed.ncbi.nlm.nih.gov/31043711/)
- The originally reported MLH3 frameshift, "the most likely pathogenic MLH3 mutation observed so far", could not be found in 30 selected CRC cases or in 700 cancer-free controls — [PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/)
- Somatic deletions at eight exonic MLH3 mononucleotide repeats occurred in 8.6% of 93 MSI-positive tumours, a rate matching neutral noncoding repeats, yielding no evidence of MLH3 involvement in MSI tumorigenesis — [PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)

Still `mixed`, but the balance has shifted and the dividing line is now sharp enough to act on. **Germline** truncating MLH3 is supported: three independent biallelic families plus a population-scale heterozygote association with demonstrated second hits. **Somatic** truncating MLH3 in an MSI-H tumour remains as likely to be repeat-tract noise as a selected event, because MLH3 carries eight exonic mononucleotide repeats and the one study that compared them to neutral repeats found no excess. No panel here flags the germline case and every panel flags the somatic one.

### deletion — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- Somatic second hits inactivating the wild-type MLH3 allele in heterozygous carriers' colorectal cancers — the two-hit mechanism a deletion flag is meant to catch — [PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/)
- Multiple loci affected by loss of heterozygosity in polyps from biallelic MLH3 carriers, suggesting chromosomal instability as the mechanism — [PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/)
- MLH3 nonsense mutations in MSS tumours specifically with 14q24 loss of heterozygosity, consistent with two-hit inactivation at the MLH3 locus — [PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/)

**Refuting**

- Somatic MLH3 repeat deletions in MSI-positive tumours occur at the rate expected of neutral repeats — [PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)

The second-hit evidence is for allelic loss at 14q24 in a germline carrier, not for recurrent homozygous deletion of MLH3 as a sporadic driver event; no cohort identifying MLH3 within a recurrently deleted region was found. Note also that the LOH in the polyposis families was genome-wide rather than MLH3-specific ([PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/)). A deletion call in MLH3 is most informative when the germline genotype is known, which is precisely what a somatic-only flag set discards.

### missense — refuting (moderate)

Groups: adult_solid

**Supporting**

- Nine of the ten originally reported germline MLH3 variants in suspected HNPCC were missense — [PMID:11586295](https://pubmed.ncbi.nlm.nih.gov/11586295/)

**Refuting**

- In 30 selected Finnish CRC cases, four of five missense variants found were also present in cancer-free controls, and the fifth changed a residue outside the conserved region — [PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/)
- In 467 sporadic CRC patients and 497 controls, the S845G variant was found in five patients and eight controls — no increased risk — and P844L was "clearly a polymorphism" — [PMID:15193445](https://pubmed.ncbi.nlm.nih.gov/15193445/)
- Seven sequence variants across the MLH3 coding sequence in a separate series were all polymorphic in nature, and no definite germline MLH3 mutations were found in 60 probands at increased genetic risk — [PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/)

Direction `refuting`, and this remains the clearest actionable finding in the file. The 2026 population study does not rescue it: the risk it reports is for **loss-of-function** alleles, not missense. A reported MLH3 missense variant is still, on published evidence, more likely to be a population polymorphism than a driver. Paediatric reporting is right to leave this event off; the adult solid settings report it.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way.

No publication reporting a structural rearrangement disrupting MLH3 in cancer was found. Mechanistically a structural event ablating MLH3 would be equivalent to a truncating allele, so the flag is coherent — it simply has no cohort behind it.

## Evidence against

Searched deliberately. The refuting literature for MLH3 is unusually well developed and several of its papers announce themselves in their titles: "Little evidence for involvement of MLH3 in colorectal cancer predisposition" ([PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/)), "No association between two MLH3 variants (S845G and P844L) and colorectal cancer risk" ([PMID:15193445](https://pubmed.ncbi.nlm.nih.gov/15193445/)), a somatic analysis concluding that no evidence of MLH3 involvement in MSI tumorigenesis was obtained ([PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)), and a published challenge to the surviving biallelic interpretation ([PMID:31043711](https://pubmed.ncbi.nlm.nih.gov/31043711/)).

The recurrence-artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) applies directly: MLH3 carries eight exonic mononucleotide repeats including (A6)–(A9) tracts, so somatic indel recurrence in a hypermutable tumour is expected without any selection, and Loukola and colleagues made exactly that comparison against neutral noncoding repeats and found no excess ([PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/)).

The mode-of-action question does not arise: no activating or dominant-negative MLH3 allele has been proposed. What remains genuinely disputed is effect size. The 2026 population study is the strongest positive evidence this gene has ever had and its own authors qualify it — "probably MLH3", p=0.028 — so the honest reading is a weak, incompletely penetrant tumour suppressor rather than a vindication of the 2001 Lynch claim, which that paper does not revive.

## Sources

PMIDs 11586295, 11317354, 10934138, 12800209, 15193445, 30573798, 31043711, 39789695, 24403070, 28827832, 29489754 and 23770567 were resolved through PubMed on 2026-12-03 and are carried forward unchanged. PMIDs 42728028 and 42569688 were resolved through PubMed on 2026-12-08.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Heterozygous germline mutations in MSH3, and probably MLH3, act as classical tumour suppressors, leading to excess somatic deletion mutations, signature ID4 and increased colorectal cancer risk. *Gut* | 2026 | [PMID:42728028](https://pubmed.ncbi.nlm.nih.gov/42728028/) · [doi](https://doi.org/10.1136/gutjnl-2026-338390) |
| 2 | A case of homozygous germline mutation at the MLH3 splicing site causing infertility, colon polyposis with synchronous multiple colon cancers, and osteoma. *Gastroenterology report* | 2026 | [PMID:42569688](https://pubmed.ncbi.nlm.nih.gov/42569688/) · [doi](https://doi.org/10.1093/gastro/goag082) |
| 3 | A role for MLH3 in hereditary nonpolyposis colorectal cancer. *Nature genetics* | 2001 | [PMID:11586295](https://pubmed.ncbi.nlm.nih.gov/11586295/) · [doi](https://doi.org/10.1038/ng1001-137) |
| 4 | Germline and somatic mutation analyses in the DNA mismatch repair gene MLH3: Evidence for somatic mutation in colorectal cancers. *Human mutation* | 2001 | [PMID:11317354](https://pubmed.ncbi.nlm.nih.gov/11317354/) · [doi](https://doi.org/10.1002/humu.1114) |
| 5 | Germline and somatic mutation analysis of MLH3 in MSI-positive colorectal cancer. *The American journal of pathology* | 2000 | [PMID:10934138](https://pubmed.ncbi.nlm.nih.gov/10934138/) · [doi](https://doi.org/10.1016/S0002-9440(10)64546-4) |
| 6 | Little evidence for involvement of MLH3 in colorectal cancer predisposition. *International journal of cancer* | 2003 | [PMID:12800209](https://pubmed.ncbi.nlm.nih.gov/12800209/) · [doi](https://doi.org/10.1002/ijc.11218) |
| 7 | No association between two MLH3 variants (S845G and P844L)and colorectal cancer risk. *Cancer genetics and cytogenetics* | 2004 | [PMID:15193445](https://pubmed.ncbi.nlm.nih.gov/15193445/) · [doi](https://doi.org/10.1016/j.cancergencyto.2003.10.008) |
| 8 | Biallelic germline nonsense variant of MLH3 underlies polyposis predisposition. *Genetics in medicine* | 2019 | [PMID:30573798](https://pubmed.ncbi.nlm.nih.gov/30573798/) · [doi](https://doi.org/10.1038/s41436-018-0405-x) |
| 9 | How should we correctly interpret biallelic germline truncating variant of MLH3 in hereditary colorectal cancer? *Genetics in medicine* | 2019 | [PMID:31043711](https://pubmed.ncbi.nlm.nih.gov/31043711/) · [doi](https://doi.org/10.1038/s41436-019-0529-7) |
| 10 | A Novel Case of Biallelic MLH3 Variants in a Patient With Rectal Cancer and Polyps. *Clinical genetics* | 2025 | [PMID:39789695](https://pubmed.ncbi.nlm.nih.gov/39789695/) · [doi](https://doi.org/10.1111/cge.14689) |
| 11 | Mlh1-Mlh3, a meiotic crossover and DNA mismatch repair factor, is a Msh2-Msh3-stimulated endonuclease. *The Journal of biological chemistry* | 2014 | [PMID:24403070](https://pubmed.ncbi.nlm.nih.gov/24403070/) · [doi](https://doi.org/10.1074/jbc.M113.534644) |
| 12 | mlh3 mutations in baker's yeast alter meiotic recombination outcomes by increasing noncrossover events genome-wide. *PLoS genetics* | 2017 | [PMID:28827832](https://pubmed.ncbi.nlm.nih.gov/28827832/) · [doi](https://doi.org/10.1371/journal.pgen.1006974) |
| 13 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 14 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "MLH3",
  "hgnc_id": "HGNC:7128",
  "aliases": [
    "HNPCC7",
    "MutL homolog 3"
  ],
  "aliases_source": "NCBI Gene GeneID:27030 (otheraliases and otherdesignations), read 2026-12-08",
  "generated": "2026-12-09",
  "verdict": "established",
  "summary": "CACAO carries MLH3 and three further sources list it, so it is established as cancer-associated - though it is the weakest MutL homolog, its main role being meiotic crossover resolution with only a minor mismatch-repair contribution. The evidence has improved: three independent biallelic polyposis families, and a 2026 study of ~12,000 CRC cases finding heterozygous carriers at 1.6-fold risk through somatic second hits in microsatellite-stable, ID4-signature tumours - although that paper's own title says 'probably MLH3' and p=0.028. The 2001 Lynch syndrome claim was contradicted within two years by two independent groups. What remains actively refuted is the **event**, not the gene: the panels' missense flag is contradicted by case-control data, and no panel here flags the germline case that carries all the evidence.",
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
        "colorectal",
        "adenomatous polyposis"
      ],
      "note": "Raised from low confidence on one new paper: in ~12,000 CRC and multiple-polyp cases against 460,000 controls, heterozygous germline MLH3 loss-of-function carriers had 1.6-fold increased CRC risk through somatic second hits that inactivated the wild-type allele, producing microsatellite-stable but hypermutant tumours with signature ID4. Three independent biallelic families now report adenomatous polyposis without microsatellite instability. The germline class is added because every piece of evidence this gene has is germline, and no panel here flags it."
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
      "note": "Searched rather than skipped: MLH3[Title] AND (leukemia OR lymphoma OR myeloma OR myelodysplastic) returns zero papers, and no panel here lists MLH3 in this group. A negative finding rather than an unreviewed gap."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric cohort or case evidence exists: the three published biallelic carriers presented in adulthood and MLH3 is not named in the 961-tumour childhood cancer landscape. The 2026 population study notes that biallelic MLH3 phenotypes resemble some constitutional mismatch repair deficiency patients, but that is a resemblance drawn in adults and the biallelic MLH3 polyps lack the MSI that defines cMMRd."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:42728028",
        "PMID:30573798",
        "PMID:39789695",
        "PMID:42569688",
        "PMID:11317354"
      ],
      "refuting": [
        "PMID:31043711",
        "PMID:12800209",
        "PMID:10934138"
      ],
      "note": "Germline truncating MLH3 is now supported by three independent biallelic polyposis families and by a population-scale heterozygote association with demonstrated somatic second hits. Somatic truncating MLH3 in an MSI-H tumour remains as likely to be repeat-tract noise as selection, because the gene carries eight exonic mononucleotide repeats and the one study comparing them to neutral repeats found no excess. No panel here flags the germline case and every panel flags the somatic one."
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
        "PMID:42728028",
        "PMID:30573798",
        "PMID:11317354"
      ],
      "refuting": [
        "PMID:10934138"
      ],
      "note": "Somatic second hits inactivating the wild-type allele in germline heterozygotes are the two-hit mechanism a deletion flag is meant to catch, and MLH3 nonsense mutations cluster with 14q24 loss of heterozygosity. But no cohort identifies MLH3 within a recurrently deleted region as a sporadic event, and the LOH in the polyposis families was genome-wide rather than locus-specific. A deletion call here is most informative when the germline genotype is known."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [
        "PMID:11586295"
      ],
      "refuting": [
        "PMID:12800209",
        "PMID:15193445",
        "PMID:11317354"
      ],
      "note": "Two independent case-control datasets found the reported MLH3 missense variants at equal or higher frequency in cancer-free controls, and a third series found all its coding variants polymorphic. The 2026 population study does not rescue this flag: the risk it reports is carried by loss-of-function alleles, not missense. Paediatric reporting leaves this event off; the adult solid settings report it."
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
      "note": "No publication reporting a structural rearrangement disrupting MLH3 in cancer was found. Mechanistically a structural event ablating MLH3 would be equivalent to a truncating allele, so the flag is coherent; it simply has no cohort behind it."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "detail": "ClinVar pathogenic: 4 locus/loci (c.3643+2T, p.L1052fs, p.T706fs, p.H296fs)",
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
      "detail": "MSK-IMPACT column reads No in the OncoKB cancer gene list.",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "MSK-IMPACT Heme column reads No in the OncoKB cancer gene list.",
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
      "detail": "FoundationOne column reads No in the OncoKB cancer gene list.",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "FoundationOne Heme column reads No in the OncoKB cancer gene list.",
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
      "id": "PMID:42569688",
      "type": "publication",
      "title": "A case of homozygous germline mutation at the MLH3 splicing site causing infertility, colon polyposis with synchronous multiple colon cancers, and osteoma.",
      "journal": "Gastroenterology report",
      "year": 2026,
      "pmid": "42569688",
      "doi": "10.1093/gastro/goag082",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42569688/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11586295",
      "type": "publication",
      "title": "A role for MLH3 in hereditary nonpolyposis colorectal cancer.",
      "journal": "Nature genetics",
      "year": 2001,
      "pmid": "11586295",
      "doi": "10.1038/ng1001-137",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11586295/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:11317354",
      "type": "publication",
      "title": "Germline and somatic mutation analyses in the DNA mismatch repair gene MLH3: Evidence for somatic mutation in colorectal cancers.",
      "journal": "Human mutation",
      "year": 2001,
      "pmid": "11317354",
      "doi": "10.1002/humu.1114",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11317354/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:10934138",
      "type": "publication",
      "title": "Germline and somatic mutation analysis of MLH3 in MSI-positive colorectal cancer.",
      "journal": "The American journal of pathology",
      "year": 2000,
      "pmid": "10934138",
      "doi": "10.1016/S0002-9440(10)64546-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10934138/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:12800209",
      "type": "publication",
      "title": "Little evidence for involvement of MLH3 in colorectal cancer predisposition.",
      "journal": "International journal of cancer",
      "year": 2003,
      "pmid": "12800209",
      "doi": "10.1002/ijc.11218",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12800209/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:15193445",
      "type": "publication",
      "title": "No association between two MLH3 variants (S845G and P844L)and colorectal cancer risk.",
      "journal": "Cancer genetics and cytogenetics",
      "year": 2004,
      "pmid": "15193445",
      "doi": "10.1016/j.cancergencyto.2003.10.008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15193445/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30573798",
      "type": "publication",
      "title": "Biallelic germline nonsense variant of MLH3 underlies polyposis predisposition.",
      "journal": "Genetics in medicine : official journal of the American College of Medical Genetics",
      "year": 2019,
      "pmid": "30573798",
      "doi": "10.1038/s41436-018-0405-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30573798/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:31043711",
      "type": "publication",
      "title": "How should we correctly interpret biallelic germline truncating variant of MLH3 in hereditary colorectal cancer?",
      "journal": "Genetics in medicine : official journal of the American College of Medical Genetics",
      "year": 2019,
      "pmid": "31043711",
      "doi": "10.1038/s41436-019-0529-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31043711/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:39789695",
      "type": "publication",
      "title": "A Novel Case of Biallelic MLH3 Variants in a Patient With Rectal Cancer and Polyps.",
      "journal": "Clinical genetics",
      "year": 2025,
      "pmid": "39789695",
      "doi": "10.1111/cge.14689",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39789695/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:24403070",
      "type": "publication",
      "title": "Mlh1-Mlh3, a meiotic crossover and DNA mismatch repair factor, is a Msh2-Msh3-stimulated endonuclease.",
      "journal": "The Journal of biological chemistry",
      "year": 2014,
      "pmid": "24403070",
      "doi": "10.1074/jbc.M113.534644",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24403070/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28827832",
      "type": "publication",
      "title": "mlh3 mutations in baker's yeast alter meiotic recombination outcomes by increasing noncrossover events genome-wide.",
      "journal": "PLoS genetics",
      "year": 2017,
      "pmid": "28827832",
      "doi": "10.1371/journal.pgen.1006974",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28827832/",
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
