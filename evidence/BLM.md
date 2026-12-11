# BLM — evidence as a cancer driver

BLM encodes a RecQ-family DNA helicase that dissolves double Holliday junctions and restrains inappropriate homologous recombination. Biallelic loss-of-function causes **Bloom syndrome**, a prototypical chromosomal-instability disorder whose defining laboratory feature is a pathognomonic excess of sister chromatid exchanges and whose defining clinical feature is early-onset cancer of many types ([PMID:28232778](https://pubmed.ncbi.nlm.nih.gov/28232778/)). That part is not in dispute, and it is the reason BLM belongs on a germline-reporting panel. Two things in this repository's claims are less secure. First, **monoallelic** carrier risk — the thing a tumour-normal pipeline actually encounters — has been argued both ways for twenty years and the largest study is negative. Second, both adult solid panels set `likelihoodType=TSG` with a full set of somatic flags, and no cohort was found showing recurrent somatic BLM inactivation driving a sporadic tumour; the sporadic solid-tumour literature is mostly about BLM being **over**-expressed, which is the opposite direction.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | ClinVar pathogenic: 179 locus/loci (c.98+1G, c.99-1G, p.E69, p.S72fs, ...) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — `germline` only; the somatic TSG call is unsupported (moderate confidence)

**The germline half holds.** Bloom syndrome carries a greatly increased risk of early-onset cancer and of multiple primaries, with colorectal carcinoma, skin cancer and breast cancer among the adult-type tumours; loss-of-function missense, nonsense, frameshift and multiexonic deletion alleles are all described, and the blm^Ash^ founder allele is carried by roughly 1 in 100 people of Eastern European Jewish ancestry ([PMID:28232778](https://pubmed.ncbi.nlm.nih.gov/28232778/)).

**The heterozygous question is contested, and that matters here** because a tumour-normal panel reports heterozygous carriers, not Bloom syndrome patients. In favour: the BLM p.Q548X founder allele was found in 1.1% of 1,498 Russian breast cancer cases versus 0.2% of 1,093 controls ([PMID:21815139](https://pubmed.ncbi.nlm.nih.gov/21815139/)); a four-population Slavic replication gave a Mantel–Haenszel OR of 5.1 and a meta-analysis of all published truncating alleles an OR of 3.3 ([PMID:23225144](https://pubmed.ncbi.nlm.nih.gov/23225144/)); deleterious BLM alleles were enriched in early-onset colorectal cancer (1.6% of 185 cases vs 0.2% of 532 controls) with moderate-to-low penetrance ([PMID:26358404](https://pubmed.ncbi.nlm.nih.gov/26358404/)); 7 of 155 mesothelioma patients carried pathogenic heterozygous BLM alleles against gnomAD expectation, with a supporting *Blm*^+/−^ mouse asbestos experiment ([PMID:33318203](https://pubmed.ncbi.nlm.nih.gov/33318203/)); and exome sequencing of high-risk breast cancer families found truncating BLM alleles absent from 464 controls ([PMID:23028338](https://pubmed.ncbi.nlm.nih.gov/23028338/)).

Against: genotyping 14,804 unselected breast cancer cases and 4,698 cancer-free women for p.Q548X gave 0.55% in both groups, OR 1.0 (95% CI 0.6–1.6), with no loss of the wild-type BLM allele in carrier cancers and no excess of any cancer in carriers' relatives — the authors state that the finding "casts doubt on the designation of BLM as an autosomal dominant breast cancer susceptibility gene" ([PMID:31614901](https://pubmed.ncbi.nlm.nih.gov/31614901/)). Screening 2,333 Jewish individuals for blm^Ash^ found the allele at 0.80% in colorectal neoplasia and 0.85% in controls ([PMID:12702560](https://pubmed.ncbi.nlm.nih.gov/12702560/)), and an independent Russian series found p.Q548X no more frequent in breast cancer patients than in the general population ([PMID:25399228](https://pubmed.ncbi.nlm.nih.gov/25399228/)).

**The somatic TSG call is the part that fails.** No cohort was found reporting recurrent somatic BLM inactivation as a driver of a sporadic adult solid tumour. Somatic BLM frameshifts are frequent in microsatellite-unstable sporadic gastric carcinoma ([PMID:11532193](https://pubmed.ncbi.nlm.nih.gov/11532193/)), but that is a coding mononucleotide repeat being hit in a mutator background rather than selection on BLM. Breast tumours arising in BLM mutation carriers do not commonly inactivate the wild-type allele ([PMID:24415413](https://pubmed.ncbi.nlm.nih.gov/24415413/)), and none of the BLM-associated breast cancers in the Russian series showed LOH at the locus ([PMID:21815139](https://pubmed.ncbi.nlm.nih.gov/21815139/)) — so the classical two-hit mechanism a TSG flag assumes is not what is observed. Meanwhile high BLM expression, not loss, is what associates with poor outcome in breast cancer ([PMID:25673821](https://pubmed.ncbi.nlm.nih.gov/25673821/), [PMID:30584360](https://pubmed.ncbi.nlm.nih.gov/30584360/)). The class recorded is therefore `germline` alone.

### Haematological — reviewed; `germline` at low confidence, and no panel here lists it

The haematological group is not where BLM is usually reported, but the literature was searched rather than skipped, because leukaemia and lymphoma are among the earliest and commonest cancers in Bloom syndrome. The evidence is a cancer-predisposition review ([PMID:28232778](https://pubmed.ncbi.nlm.nih.gov/28232778/)) plus a scatter of single-patient reports — Burkitt lymphoma in a child with Bloom syndrome ([PMID:26774895](https://pubmed.ncbi.nlm.nih.gov/26774895/)), mature B-cell lymphoma treated with rituximab-based chemotherapy ([PMID:27966805](https://pubmed.ncbi.nlm.nih.gov/27966805/)), and refractory juvenile AML with RUNX1-PRDM16 in Bloom syndrome ([PMID:32458418](https://pubmed.ncbi.nlm.nih.gov/32458418/)). That is a real germline association reported through case series rather than cohorts, so the class is `germline` at low confidence. No somatic BLM driver role in any haematological malignancy was found, which is consistent with it not being carried as a haematological driver.

### Paediatric — `germline`, moderate confidence; the event choice is the right one

Bloom syndrome presents in childhood and the cancers start early: the syndrome's defining risk is early onset and multiplicity rather than one tumour type ([PMID:28232778](https://pubmed.ncbi.nlm.nih.gov/28232778/)). The paediatric case literature is dominated by lymphoma and leukaemia ([PMID:26774895](https://pubmed.ncbi.nlm.nih.gov/26774895/), [PMID:32458418](https://pubmed.ncbi.nlm.nih.gov/32458418/), [PMID:24932421](https://pubmed.ncbi.nlm.nih.gov/24932421/)), and management is complicated by hypersensitivity to ionising radiation and conventional chemotherapy, which is a reason the germline call matters clinically ([PMID:18359209](https://pubmed.ncbi.nlm.nih.gov/18359209/)). The paediatric call is TSG + germline with exactly two events, `germline` and `deletion`; the germline half is supported and is the half that will fire. The `tsg` half is not supported by any paediatric somatic cohort found here, so the class recorded is `germline` alone.

## Events

### germline — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Bloom syndrome: biallelic loss-of-function causes chromosomal instability and a greatly increased risk of early onset and of multiple cancers — [PMID:28232778](https://pubmed.ncbi.nlm.nih.gov/28232778/)
- BLM p.Q548X in 1.1% of 1,498 Russian breast cancer cases vs 0.2% of 1,093 controls (p = 0.004) — [PMID:21815139](https://pubmed.ncbi.nlm.nih.gov/21815139/)
- Four-population Slavic replication, Mantel–Haenszel OR 5.1; meta-analysis of truncating alleles OR 3.3 (95% CI 1.9–5.6) — [PMID:23225144](https://pubmed.ncbi.nlm.nih.gov/23225144/)
- Deleterious BLM alleles in 1.6% of 185 early-onset colorectal cancers vs 0.2% of 532 controls, moderate-to-low penetrance — [PMID:26358404](https://pubmed.ncbi.nlm.nih.gov/26358404/)
- 7 of 155 mesothelioma patients carried pathogenic heterozygous BLM alleles (p = 6.7 × 10⁻¹⁰ vs gnomAD), with *Blm*^+/−^ mice showing shorter survival and higher mesothelioma incidence after asbestos — [PMID:33318203](https://pubmed.ncbi.nlm.nih.gov/33318203/)
- Exome sequencing of high-risk breast cancer families found truncating BLM alleles in 2 of 438 families and in none of 464 controls — [PMID:23028338](https://pubmed.ncbi.nlm.nih.gov/23028338/)

**Refuting**

- p.Q548X in 0.55% of 14,804 unselected breast cancers and 0.55% of 4,698 controls (OR 1.0, 95% CI 0.6–1.6), no wild-type allele loss in carrier tumours, no excess cancer in relatives — [PMID:31614901](https://pubmed.ncbi.nlm.nih.gov/31614901/)
- blm^Ash^ carried by 0.80% of 622 colorectal neoplasia cases and 0.85% of 944 controls among 2,333 Jewish individuals — [PMID:12702560](https://pubmed.ncbi.nlm.nih.gov/12702560/)
- An independent Russian series found p.Q548X no more frequent in breast cancer patients than in the general population — [PMID:25399228](https://pubmed.ncbi.nlm.nih.gov/25399228/)

This is the event that carries the gene, and the honest reading is that zygosity decides everything. Reporting a heterozygous BLM truncating variant as a cancer predisposition allele is defensible for colorectal and mesothelioma contexts and is actively disputed for breast cancer; reporting biallelic loss is not disputed at all.

### truncating — mixed (low)

Groups: adult_solid

**Supporting**

- Somatic frameshift mutations in BLM are frequent in sporadic gastric carcinomas with the microsatellite mutator phenotype — [PMID:11532193](https://pubmed.ncbi.nlm.nih.gov/11532193/)

**Refuting**

- Breast tumours arising in CHEK2, NBN/NBS1 and BLM mutation carriers do not commonly involve somatic inactivation of the wild-type allele — [PMID:24415413](https://pubmed.ncbi.nlm.nih.gov/24415413/)
- No LOH at the BLM locus in any of the BLM-associated breast cancers in the Russian founder-allele series — [PMID:21815139](https://pubmed.ncbi.nlm.nih.gov/21815139/)

The MSI point is worth stating carefully, because it is the standard trap for DNA-repair genes with coding repeats: in a mismatch-repair-deficient tumour, a frameshift in BLM is expected whether or not it does anything. A somatic truncating BLM call in an MSI-high tumour should be read with that in mind.

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None found for somatic missense. Germline missense alleles are an established cause of Bloom syndrome ([PMID:28232778](https://pubmed.ncbi.nlm.nih.gov/28232778/)) and a recurrent germline missense allele was found twice among mesothelioma patients ([PMID:33318203](https://pubmed.ncbi.nlm.nih.gov/33318203/)), but these are germline findings reported by a different flag.

**Refuting**

- None found.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found for somatic deletion. Multiexonic germline deletions are an established Bloom syndrome mutation class ([PMID:28232778](https://pubmed.ncbi.nlm.nih.gov/28232778/)).

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found.

The over-expression work is worth a curator's attention even though it does not support this flag: high BLM transcript and protein associate with adverse clinicopathology in breast cancer ([PMID:25673821](https://pubmed.ncbi.nlm.nih.gov/25673821/), [PMID:30584360](https://pubmed.ncbi.nlm.nih.gov/30584360/)), BLM over-expression increases platinum sensitivity in triple-negative breast and serous ovarian cancer ([PMID:29452344](https://pubmed.ncbi.nlm.nih.gov/29452344/)), and it has been proposed as a predictive biomarker for CHK1 inhibitor response in PARP-inhibitor-resistant *BRCA*-mutant ovarian cancer ([PMID:37343085](https://pubmed.ncbi.nlm.nih.gov/37343085/)). None of these panels sets an expression flag for BLM, so none of this is currently reportable, and the evidence is not yet strong enough to record a `treatment` class.

## Evidence against

Searched deliberately, and for BLM the counter-evidence is substantial and specific rather than absent.

For the **germline heterozygous** claim, three studies argue against: [PMID:31614901](https://pubmed.ncbi.nlm.nih.gov/31614901/) (OR 1.0 in 14,804 breast cancers, and the authors say so explicitly), [PMID:12702560](https://pubmed.ncbi.nlm.nih.gov/12702560/) (no association for blm^Ash^ with colorectal or any cancer in 2,333 Jewish individuals, and no relationship with age at diagnosis, tumour multiplicity or family history), and [PMID:25399228](https://pubmed.ncbi.nlm.nih.gov/25399228/) (p.Q548X frequency in Russian breast cancer patients no higher than population). The positive studies are not refuted by these, but the field has not converged, and the direction of the disagreement correlates with population and with whether cases were selected for family history.

For the **somatic TSG** claim the argument is mechanistic as well as evidential: carrier tumours do not take a second hit ([PMID:24415413](https://pubmed.ncbi.nlm.nih.gov/24415413/), [PMID:21815139](https://pubmed.ncbi.nlm.nih.gov/21815139/)), the somatic truncating events that are reported sit in a coding repeat in mismatch-repair-deficient tumours ([PMID:11532193](https://pubmed.ncbi.nlm.nih.gov/11532193/)), and what correlates with poor outcome in sporadic breast cancer is high BLM, not low ([PMID:25673821](https://pubmed.ncbi.nlm.nih.gov/25673821/)). BLM is also a long, broadly expressed gene, the profile most likely to reach significance by artefact in a frequency-based driver scan ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

## Aliases searched

Alias list from NCBI Gene GeneID:641, read 2026-12-08.

| Alias | Searched as | Yield |
| --- | --- | --- |
| BS | `Bloom syndrome[Title] AND (cancer OR registry OR malignancy)[Title]`; `Bloom syndrome[Title] AND (leukemia OR leukaemia OR lymphoma)[Title]` | 49 and 27 papers — the syndrome literature is indexed under the disease name, not the symbol, and `BLM[Title]` alone misses it |
| RECQ2, RECQL2, RECQL3 | searched alongside the symbol in the RecQ-family prognosis work | no cancer-genetics literature specific to BLM appears under these symbols; RECQL2/RECQL3 usage is largely historical |
| MGRISCE1 | searched | no cancer literature |

## Sources

Resolved through PubMed on 2026-12-08; titles, journals, years and DOIs are as the API returned them. [PMID:12702560](https://pubmed.ncbi.nlm.nih.gov/12702560/) predates DOI assignment in PubMed's record and carries none. No curated-database page was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Bloom's Syndrome: Clinical Spectrum, Molecular Pathogenesis, and Cancer Predisposition. *Molecular syndromology* | 2017 | [PMID:28232778](https://pubmed.ncbi.nlm.nih.gov/28232778/) · [doi](https://doi.org/10.1159/000452082) |
| 2 | High prevalence and breast cancer predisposing role of the BLM c.1642 C>T (Q548X) mutation in Russia. *International journal of cancer* | 2012 | [PMID:21815139](https://pubmed.ncbi.nlm.nih.gov/21815139/) · [doi](https://doi.org/10.1002/ijc.26342) |
| 3 | Nonsense mutation p.Q548X in BLM, the gene mutated in Bloom's syndrome, is associated with breast cancer in Slavic populations. *Breast cancer research and treatment* | 2013 | [PMID:23225144](https://pubmed.ncbi.nlm.nih.gov/23225144/) · [doi](https://doi.org/10.1007/s10549-012-2357-1) |
| 4 | Deleterious Germline BLM Mutations and the Risk for Early-onset Colorectal Cancer. *Scientific reports* | 2015 | [PMID:26358404](https://pubmed.ncbi.nlm.nih.gov/26358404/) · [doi](https://doi.org/10.1038/srep14060) |
| 5 | Heterozygous germline BLM mutations increase susceptibility to asbestos and mesothelioma. *Proceedings of the National Academy of Sciences of the United States of America* | 2020 | [PMID:33318203](https://pubmed.ncbi.nlm.nih.gov/33318203/) · [doi](https://doi.org/10.1073/pnas.2019652117) |
| 6 | Exome sequencing identifies rare deleterious mutations in DNA repair genes FANCC and BLM as potential breast cancer susceptibility alleles. *PLoS genetics* | 2012 | [PMID:23028338](https://pubmed.ncbi.nlm.nih.gov/23028338/) · [doi](https://doi.org/10.1371/journal.pgen.1002894) |
| 7 | Inherited Variants in BLM and the Risk and Clinical Characteristics of Breast Cancer. *Cancers* | 2019 | [PMID:31614901](https://pubmed.ncbi.nlm.nih.gov/31614901/) · [doi](https://doi.org/10.3390/cancers11101548) |
| 8 | Heterozygosity for the BLM(Ash) mutation and cancer risk. *Cancer research* | 2003 | [PMID:12702560](https://pubmed.ncbi.nlm.nih.gov/12702560/) |
| 9 | The frequency of the BLM p.Q548X (c.1642C>T) mutation in breast cancer patients from Russia is no higher than in the general population. *Breast cancer research and treatment* | 2014 | [PMID:25399228](https://pubmed.ncbi.nlm.nih.gov/25399228/) · [doi](https://doi.org/10.1007/s10549-014-3187-0) |
| 10 | Somatic frameshift mutations in the Bloom syndrome BLM gene are frequent in sporadic gastric carcinomas with microsatellite mutator phenotype. *BMC genetics* | 2001 | [PMID:11532193](https://pubmed.ncbi.nlm.nih.gov/11532193/) · [doi](https://doi.org/10.1186/1471-2156-2-14) |
| 11 | Development of breast tumors in CHEK2, NBN/NBS1 and BLM mutation carriers does not commonly involve somatic inactivation of the wild-type allele. *Medical oncology (Northwood, London, England)* | 2014 | [PMID:24415413](https://pubmed.ncbi.nlm.nih.gov/24415413/) · [doi](https://doi.org/10.1007/s12032-013-0828-9) |
| 12 | Transcriptomic and Protein Expression Analysis Reveals Clinicopathological Significance of Bloom Syndrome Helicase (BLM) in Breast Cancer. *Molecular cancer therapeutics* | 2015 | [PMID:25673821](https://pubmed.ncbi.nlm.nih.gov/25673821/) · [doi](https://doi.org/10.1158/1535-7163.MCT-14-0939) |
| 13 | Distinct prognosis of mRNA expression of the five RecQ DNA-helicase family members - RECQL, BLM, WRN, RECQL4, and RECQL5 - in patients with breast cancer. *Cancer management and research* | 2018 | [PMID:30584360](https://pubmed.ncbi.nlm.nih.gov/30584360/) · [doi](https://doi.org/10.2147/CMAR.S185769) |
| 14 | Overexpression of BLM promotes DNA damage and increased sensitivity to platinum salts in triple-negative breast and serous ovarian cancers. *Annals of oncology : official journal of the European Society for Medical Oncology* | 2018 | [PMID:29452344](https://pubmed.ncbi.nlm.nih.gov/29452344/) · [doi](https://doi.org/10.1093/annonc/mdy049) |
| 15 | BLM overexpression as a predictive biomarker for CHK1 inhibitor response in PARP inhibitor-resistant BRCA-mutant ovarian cancer. *Science translational medicine* | 2023 | [PMID:37343085](https://pubmed.ncbi.nlm.nih.gov/37343085/) · [doi](https://doi.org/10.1126/scitranslmed.add7872) |
| 16 | Surveillance and treatment of malignancy in Bloom syndrome. *Clinical oncology (Royal College of Radiologists (Great Britain))* | 2008 | [PMID:18359209](https://pubmed.ncbi.nlm.nih.gov/18359209/) · [doi](https://doi.org/10.1016/j.clon.2008.01.007) |
| 17 | Burkitt lymphoma in a child with Bloom syndrome. *Archives de pediatrie : organe officiel de la Societe francaise de pediatrie* | 2016 | [PMID:26774895](https://pubmed.ncbi.nlm.nih.gov/26774895/) · [doi](https://doi.org/10.1016/j.arcped.2015.12.004) |
| 18 | Successful treatment of mature B-cell lymphoma with rituximab-based chemotherapy in a patient with Bloom syndrome. *Pediatric blood & cancer* | 2017 | [PMID:27966805](https://pubmed.ncbi.nlm.nih.gov/27966805/) · [doi](https://doi.org/10.1002/pbc.26385) |
| 19 | Complete remission of refractory juvenile acute myeloid leukaemia with RUNX1-PRDM16 in Bloom syndrome after haematopoietic stem cell transplantation. *British journal of haematology* | 2020 | [PMID:32458418](https://pubmed.ncbi.nlm.nih.gov/32458418/) · [doi](https://doi.org/10.1111/bjh.16789) |
| 20 | Acute myeloid leukaemia after treatment for acute lymphoblastic leukaemia in girl with Bloom syndrome. *Journal of genetic syndromes & gene therapy* | 2013 | [PMID:24932421](https://pubmed.ncbi.nlm.nih.gov/24932421/) · [doi](https://doi.org/10.4172/2157-7412.1000177) |
| 21 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "BLM",
  "hgnc_id": "",
  "aliases": [
    "BS",
    "RECQ2",
    "RECQL2",
    "RECQL3",
    "MGRISCE1"
  ],
  "aliases_source": "NCBI Gene GeneID:641, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "BLM is an established cancer predisposition gene through Bloom syndrome: biallelic loss-of-function causes chromosomal instability, excessive sister chromatid exchange and a greatly increased risk of early-onset and multiple cancers, including leukaemia and lymphoma in childhood. Whether a single mutated allele raises cancer risk is genuinely contested - positive case-control studies in Slavic breast cancer, early-onset colorectal cancer and mesothelioma sit against a 14,804-case breast cancer study finding OR 1.0 and no loss of the wild-type allele in carrier tumours. The somatic TSG call the adult solid panels make is the weakest part: BLM is more often over-expressed than inactivated in sporadic solid tumours, and the recurrent somatic truncating events reported are coding-repeat frameshifts in microsatellite-unstable gastric cancer.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "colorectal",
        "breast",
        "mesothelioma",
        "skin"
      ],
      "note": "Biallelic BLM loss (Bloom syndrome) is an established predisposition to early-onset and multiple adult-type cancers, so the germline class is secure. Monoallelic carrier risk is contested: positive case-control series in Slavic breast cancer, early-onset colorectal cancer and mesothelioma are opposed by a 14,804-case breast cancer study giving OR 1.0 with no wild-type allele loss in carrier tumours. The TSG label both adult solid panels apply is not supported somatically - no sporadic solid-tumour cohort shows recurrent BLM inactivation, carrier tumours do not take a second hit, and high BLM expression rather than loss tracks with poor outcome."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "acute leukaemia",
        "non-Hodgkin lymphoma"
      ],
      "note": "No panel here lists BLM in this group, but the literature was searched because leukaemia and lymphoma are among the earliest cancers in Bloom syndrome. The evidence is a cancer-predisposition review plus single-patient reports of Burkitt lymphoma, mature B-cell lymphoma and juvenile AML in Bloom syndrome, which supports a germline class at low confidence. No somatic BLM driver role in haematological malignancy was found."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "lymphoma",
        "acute leukaemia"
      ],
      "note": "Bloom syndrome is a paediatric-onset predisposition and the childhood case literature is dominated by lymphoma and leukaemia, with radiation and chemotherapy hypersensitivity making the germline call clinically consequential. Only germline and deletion are reported, which is the right pair for this gene. The tsg half is not supported by any paediatric somatic cohort found here, so only germline is recorded."
    }
  ],
  "events": [
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:28232778",
        "PMID:21815139",
        "PMID:23225144",
        "PMID:26358404",
        "PMID:33318203",
        "PMID:23028338"
      ],
      "refuting": [
        "PMID:31614901",
        "PMID:12702560",
        "PMID:25399228"
      ],
      "note": "Biallelic BLM loss causing Bloom syndrome is an uncontested predisposition to early-onset and multiple cancers, and that alone justifies the flag. What divides the literature is monoallelic risk: Slavic breast cancer case-control series, early-onset colorectal cancer and mesothelioma cohorts report two- to five-fold enrichment, while the largest breast cancer study (14,804 cases) gives OR 1.0 and a 2,333-person Ashkenazi colorectal study finds carrier frequencies identical to controls. A germline BLM variant should therefore be reported with its zygosity and its risk estimate, not as a settled dominant predisposition allele."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:11532193"
      ],
      "refuting": [
        "PMID:24415413"
      ],
      "note": "Somatic BLM frameshifts are frequent in sporadic gastric carcinomas with the microsatellite mutator phenotype, so recurrent somatic truncation does occur. What divides the evidence is whether it is selected: a coding mononucleotide repeat in a mismatch-repair-deficient tumour accumulates frameshifts without selection, and breast tumours in BLM mutation carriers do not commonly inactivate the remaining wild-type allele. No study was found showing somatic BLM truncation driving a sporadic solid tumour."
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
      "note": "No recurrent somatic BLM hotspot residue has been published in any cancer. The recurrent BLM alleles in the literature are germline founder mutations such as p.Q548X and blm^Ash^, which a somatic hotspot caller is not looking for. Set by both adult solid panels."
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
      "note": "Missense alleles matter in BLM, but as germline Bloom syndrome alleles and as the mesothelioma-associated c.968A>G p.K323R, not as recurrent somatic events in sporadic tumours. No cohort reporting recurrent somatic BLM missense variants as drivers was found. Interpreting a somatic BLM missense call would in any case require a functional assay that the panel flag does not imply."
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
      "note": "No recurrent structural disruption of BLM in sporadic tumours was found in any cohort. Multiexonic deletions are a known BLM mutation class but in the germline, where they cause Bloom syndrome. This flag is set only by the adult solid panels."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study reporting recurrent somatic homozygous deletion of BLM as a driver event was found. Multiexonic BLM deletions are well described as germline Bloom syndrome alleles, which `germline` rather than `deletion` would catch. Deletion is reported in children, where the realistic finding is a germline deletion in a Bloom syndrome patient rather than a somatic one."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No publication reporting recurrent BLM amplification as a driver was found. There is a real literature on BLM over-expression - it tracks with poor prognosis in breast cancer and osteosarcoma and predicts platinum and CHK1-inhibitor sensitivity - but none of it is copy-number-driven and none of it is a TSG claim. Amplifying a gene called a tumour suppressor is internally inconsistent in any case."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 3 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 1 supporting entries",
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
      "detail": "ClinVar pathogenic: 179 locus/loci (c.98+1G, c.99-1G, p.E69, p.S72fs, ...)",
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
      "status": "absent",
      "role": "",
      "detail": "",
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
      "id": "PMID:28232778",
      "type": "publication",
      "title": "Bloom's Syndrome: Clinical Spectrum, Molecular Pathogenesis, and Cancer Predisposition.",
      "journal": "Molecular syndromology",
      "year": 2017,
      "pmid": "28232778",
      "doi": "10.1159/000452082",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28232778/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:21815139",
      "type": "publication",
      "title": "High prevalence and breast cancer predisposing role of the BLM c.1642 C>T (Q548X) mutation in Russia.",
      "journal": "International journal of cancer",
      "year": 2012,
      "pmid": "21815139",
      "doi": "10.1002/ijc.26342",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21815139/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23225144",
      "type": "publication",
      "title": "Nonsense mutation p.Q548X in BLM, the gene mutated in Bloom's syndrome, is associated with breast cancer in Slavic populations.",
      "journal": "Breast cancer research and treatment",
      "year": 2013,
      "pmid": "23225144",
      "doi": "10.1007/s10549-012-2357-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23225144/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26358404",
      "type": "publication",
      "title": "Deleterious Germline BLM Mutations and the Risk for Early-onset Colorectal Cancer.",
      "journal": "Scientific reports",
      "year": 2015,
      "pmid": "26358404",
      "doi": "10.1038/srep14060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26358404/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33318203",
      "type": "publication",
      "title": "Heterozygous germline BLM mutations increase susceptibility to asbestos and mesothelioma.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2020,
      "pmid": "33318203",
      "doi": "10.1073/pnas.2019652117",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33318203/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23028338",
      "type": "publication",
      "title": "Exome sequencing identifies rare deleterious mutations in DNA repair genes FANCC and BLM as potential breast cancer susceptibility alleles.",
      "journal": "PLoS genetics",
      "year": 2012,
      "pmid": "23028338",
      "doi": "10.1371/journal.pgen.1002894",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23028338/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31614901",
      "type": "publication",
      "title": "Inherited Variants in BLM and the Risk and Clinical Characteristics of Breast Cancer.",
      "journal": "Cancers",
      "year": 2019,
      "pmid": "31614901",
      "doi": "10.3390/cancers11101548",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31614901/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:12702560",
      "type": "publication",
      "title": "Heterozygosity for the BLM(Ash) mutation and cancer risk.",
      "journal": "Cancer research",
      "year": 2003,
      "pmid": "12702560",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12702560/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25399228",
      "type": "publication",
      "title": "The frequency of the BLM p.Q548X (c.1642C>T) mutation in breast cancer patients from Russia is no higher than in the general population.",
      "journal": "Breast cancer research and treatment",
      "year": 2014,
      "pmid": "25399228",
      "doi": "10.1007/s10549-014-3187-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25399228/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11532193",
      "type": "publication",
      "title": "Somatic frameshift mutations in the Bloom syndrome BLM gene are frequent in sporadic gastric carcinomas with microsatellite mutator phenotype.",
      "journal": "BMC genetics",
      "year": 2001,
      "pmid": "11532193",
      "doi": "10.1186/1471-2156-2-14",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11532193/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24415413",
      "type": "publication",
      "title": "Development of breast tumors in CHEK2, NBN/NBS1 and BLM mutation carriers does not commonly involve somatic inactivation of the wild-type allele.",
      "journal": "Medical oncology (Northwood, London, England)",
      "year": 2014,
      "pmid": "24415413",
      "doi": "10.1007/s12032-013-0828-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24415413/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25673821",
      "type": "publication",
      "title": "Transcriptomic and Protein Expression Analysis Reveals Clinicopathological Significance of Bloom Syndrome Helicase (BLM) in Breast Cancer.",
      "journal": "Molecular cancer therapeutics",
      "year": 2015,
      "pmid": "25673821",
      "doi": "10.1158/1535-7163.MCT-14-0939",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25673821/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30584360",
      "type": "publication",
      "title": "Distinct prognosis of mRNA expression of the five RecQ DNA-helicase family members - RECQL, BLM, WRN, RECQL4, and RECQL5 - in patients with breast cancer.",
      "journal": "Cancer management and research",
      "year": 2018,
      "pmid": "30584360",
      "doi": "10.2147/CMAR.S185769",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30584360/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29452344",
      "type": "publication",
      "title": "Overexpression of BLM promotes DNA damage and increased sensitivity to platinum salts in triple-negative breast and serous ovarian cancers.",
      "journal": "Annals of oncology : official journal of the European Society for Medical Oncology",
      "year": 2018,
      "pmid": "29452344",
      "doi": "10.1093/annonc/mdy049",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29452344/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37343085",
      "type": "publication",
      "title": "BLM overexpression as a predictive biomarker for CHK1 inhibitor response in PARP inhibitor-resistant BRCA-mutant ovarian cancer.",
      "journal": "Science translational medicine",
      "year": 2023,
      "pmid": "37343085",
      "doi": "10.1126/scitranslmed.add7872",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37343085/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:18359209",
      "type": "publication",
      "title": "Surveillance and treatment of malignancy in Bloom syndrome.",
      "journal": "Clinical oncology (Royal College of Radiologists (Great Britain))",
      "year": 2008,
      "pmid": "18359209",
      "doi": "10.1016/j.clon.2008.01.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18359209/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26774895",
      "type": "publication",
      "title": "Burkitt lymphoma in a child with Bloom syndrome.",
      "journal": "Archives de pediatrie : organe officiel de la Societe francaise de pediatrie",
      "year": 2016,
      "pmid": "26774895",
      "doi": "10.1016/j.arcped.2015.12.004",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26774895/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27966805",
      "type": "publication",
      "title": "Successful treatment of mature B-cell lymphoma with rituximab-based chemotherapy in a patient with Bloom syndrome.",
      "journal": "Pediatric blood & cancer",
      "year": 2017,
      "pmid": "27966805",
      "doi": "10.1002/pbc.26385",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27966805/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32458418",
      "type": "publication",
      "title": "Complete remission of refractory juvenile acute myeloid leukaemia with RUNX1-PRDM16 in Bloom syndrome after haematopoietic stem cell transplantation.",
      "journal": "British journal of haematology",
      "year": 2020,
      "pmid": "32458418",
      "doi": "10.1111/bjh.16789",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32458418/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24932421",
      "type": "publication",
      "title": "Acute myeloid leukaemia after treatment for acute lymphoblastic leukaemia in girl with Bloom syndrome.",
      "journal": "Journal of genetic syndromes & gene therapy",
      "year": 2013,
      "pmid": "24932421",
      "doi": "10.4172/2157-7412.1000177",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24932421/",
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
