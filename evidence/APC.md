# APC — evidence as a cancer driver

APC is as close to a settled tumour suppressor as this repository contains: a 1991 positional cloning result, a somatic mutation spectrum that is 95% protein-truncating, and a germline syndrome — familial adenomatous polyposis — whose natural history is measured in hundreds to thousands of colonic adenomas. The tumour-suppressor call is settled, and the adult solid and paediatric rows need no defence. Two things in this file are worth real attention. The **haematological** row, usually asserted with the same coding-mutation events used everywhere else, rests on a different mechanism entirely: APC in blood cancers is silenced by promoter hypermethylation and lost as one copy within del(5q), not mutated in its coding sequence — so coding-variant reporting will not detect the lesion being called. And the `hotspot` event, which looks wrong for a tumour suppressor, is actually the best-evidenced hotspot claim in the batch, because APC has a genuine mutation cluster region.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 19 of 81 entries reach the threshold, best 158 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 35 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon R213 q=0.00809; codon Y935 q=2.58e-06; codon Q1294 q=0.00829; codon Q1303 q=0.00829 (+11 more); ClinVar pathogenic: 880 locus/loci (., p.S5fs, p.Q8, p.L9fs, ...) |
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
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — TSG and germline, high confidence

The gene was found by looking for it. Three candidate genes in a 100 kb region deleted in two polyposis patients were screened across 61 unrelated patients; single-strand conformation polymorphism analysis of DP2.5 found four patient-specific mutations — two nonsense substitutions and two small frameshifting deletions — with one shown to be a new mutation transmitted onward to two children, establishing DP2.5 as the APC gene ([PMID:1651174](https://pubmed.ncbi.nlm.nih.gov/1651174/)). The parallel contig-walking paper positioned APC and MCC on 5q21 and noted that APC encodes an unusually large protein ([PMID:1651562](https://pubmed.ncbi.nlm.nih.gov/1651562/)).

The somatic spectrum was characterised almost immediately and still governs how the gene should be reported. In 63 colorectal tumours, 43 somatic mutations were found alongside loss of heterozygosity at the APC locus in 30; **41 of 43 (95%) resulted in truncation of the APC protein**; more than 60% of them clustered in a small part of exon 15 the authors named the **mutation cluster region (MCR)**, accounting for under 10% of the coding sequence; and more than 80% of tumours carried at least one APC mutation ([PMID:1338904](https://pubmed.ncbi.nlm.nih.gov/1338904/)). Modern cohorts have not disturbed this. APC heads the list of significantly mutated genes in the TCGA genome-scale analysis of 276 colorectal carcinomas ([PMID:22810696](https://pubmed.ncbi.nlm.nih.gov/22810696/)), and the gene is carried in the 299-gene pan-cancer consensus driver catalogue built from 9,423 TCGA exomes with 26 computational tools ([PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)). The metastatic whole-genome cohort reports that up to 80% of tumour suppressor genes are inactivated biallelically by different mutational mechanisms ([PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)), which is the two-hit pattern APC shows as truncation plus LOH.

Nothing was found arguing APC is a passenger. Searches for `passenger`, `reappraisal`, `revisited` and `false positive` against APC return work on the anaphase-promoting complex and on antigen-presenting cells, not on this gene's driver status. The Lawrence artefact argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) is the one that could in principle bite — APC is an unusually long gene, exactly the profile that inflates significance — and it does not, because the evidence here is not statistical recurrence but a positionally cloned germline syndrome with a mechanistically coherent truncating spectrum.

The germline class is not in question. Pan-cancer analysis of 10,389 adult cancers across 33 types found 853 pathogenic or likely pathogenic predisposition variants in 8% of cases, with tumour suppressor predisposition variants showing low gene expression and frequent loss of heterozygosity or biallelic two-hit events ([PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/)) — the mechanism APC exemplifies. Genotype–phenotype correlation is established well enough to be clinically used: attenuated disease associates with variants at the 5′ and 3′ ends of APC, severe disease with variants in the MCR, where patients carpet the colon with adenomas and have a high propensity to colorectal cancer ([PMID:33926505](https://pubmed.ncbi.nlm.nih.gov/33926505/)).

### Haematological — TSG, low confidence, and the mechanism is not the one the flags will catch

The haematological call is TSG with the full coding-variant set: hotspot, missense, nonsense, splice, disruption and deletion. Reviewed on its own terms, the group has real evidence — but of a kind those events do not report.

**Epigenetic silencing.** In adult T-cell leukaemia/lymphoma, APC promoter methylation was found in 15 of 31 (48%) primary samples and 2 of 4 cell lines, significantly more often in acute than chronic ATL (57% vs 13%, p = 0.03); the methylated cell line did not express APC, and 5-azacytidine restored expression ([PMID:15541474](https://pubmed.ncbi.nlm.nih.gov/15541474/)). That is loss of a tumour suppressor in a haematological malignancy, demonstrated and reversed — and entirely invisible to a somatic variant caller.

**Copy-number haploinsufficiency.** APC sits in the commonly deleted region of chromosome 5q associated with myelodysplastic syndrome. Mice carrying the Apc^min loss-of-function allele showed no steady-state haematopoietic abnormality but enhanced primary repopulation, loss of the quiescent HSC pool on secondary transplant, and development of an MDS/myeloproliferative phenotype; the authors concluded that loss of APC function may contribute to the phenotype seen in patients with MDS and del(5q) ([PMID:20197553](https://pubmed.ncbi.nlm.nih.gov/20197553/)). Again: a *heterozygous* dosage effect, not a biallelic coding knockout.

**What was not found.** No human cohort was found reporting recurrent somatic APC coding mutation as a driver in AML, MDS, ALL, lymphoma or myeloma. Searching APC against leukaemia, myelodysplastic, lymphoma and haematopoietic terms returned 22 titles, of which the two above are the substantive ones; the remainder are largely about the anaphase-promoting complex or antigen-presenting cells, which share the acronym.

So the class is `tsg` and the confidence is `low`, and the gap is specific rather than general: **the class call is probably right and the event set is probably wrong.** Expression or copy-number reporting, rather than coding-variant reporting, is what APC needs in the haematological setting.

### Paediatric — TSG and germline, high confidence

The paediatric case is predominantly a germline case, and it is strong enough to drive surveillance programmes.

**Hepatoblastoma.** In a series of 93 patients with hepatoblastoma, 8 (8.6%) reported family histories suggestive of FAP, and the authors reviewed reported FAP kindreds with hepatoblastoma for the purpose of counselling families ([PMID:16126064](https://pubmed.ncbi.nlm.nih.gov/16126064/)). The association was documented alongside APC mutation in FAP earlier ([PMID:9378405](https://pubmed.ncbi.nlm.nih.gov/9378405/)).

**WNT-activated medulloblastoma.** A child treated for WNT-activated medulloblastoma developed multiple pilomatrixomas three years later; investigation found a heterozygous germline APC mutation and FAP, and screening endoscopy found numerous precancerous polyps that were excised ([PMID:28792655](https://pubmed.ncbi.nlm.nih.gov/28792655/)). This is a case report and is cited as one — but it illustrates the clinical point better than a cohort would, because the paediatric value of reporting APC is identifying a syndrome that changes the child's and the family's surveillance.

Somatic APC truncation drives the same WNT pathway in children as in adults; the mutational mechanics established in colorectal tumours ([PMID:1338904](https://pubmed.ncbi.nlm.nih.gov/1338904/)) are not group-specific. The paediatric event set, including germline, is well matched to the evidence.

## Aliases searched

Aliases from NCBI Gene GeneID:324, read 2026-12-08.

| Alias | Searched | Yield |
| --- | --- | --- |
| `APC` (HGNC symbol) | yes | the full literature, with heavy contamination from *anaphase-promoting complex* and *antigen-presenting cell*, both abbreviated APC — every hit was checked for which APC it meant |
| `DP2.5` | yes | the symbol the gene carried in the cloning paper, where it is named in the abstract as the gene established to be APC |
| `DP2`, `DP3` | yes | the neighbouring candidate genes from the same screen; nothing about this gene's cancer role under those symbols |
| `GS` | not searched as a gene symbol | it stands for Gardner syndrome, an allelic FAP phenotype; searched as a disease concept instead |
| `BTPS2`, `DESMD`, `PPP1R46` | yes | nothing relevant; `BTPS2` and `DESMD` are phenotype acronyms (brain tumour polyposis syndrome 2, desmoid disease) with no separate cancer-gene literature |

The acronym collision is the trap here rather than a missing alias: `APC[Title]` returns a large literature about the anaphase-promoting complex, and a reviewer skimming titles can easily cite the wrong molecule.

## Events

### truncating — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- 41 of 43 somatic APC mutations in 63 colorectal tumours (95%) truncate the protein; over 80% of tumours carry at least one APC mutation — [PMID:1338904](https://pubmed.ncbi.nlm.nih.gov/1338904/)
- The germline mutations that established the gene were two nonsense substitutions and two frameshifting deletions — [PMID:1651174](https://pubmed.ncbi.nlm.nih.gov/1651174/)
- APC among the significantly mutated genes in 276 colorectal carcinomas — [PMID:22810696](https://pubmed.ncbi.nlm.nih.gov/22810696/)

**Refuting**

- None found in adult solid or paediatric disease. In the haematological setting no cohort reports recurrent somatic APC truncation at all, which is an absence rather than a contradiction.

### germline — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Germline APC mutations in unrelated polyposis patients, with transmission demonstrated — [PMID:1651174](https://pubmed.ncbi.nlm.nih.gov/1651174/)
- Genotype–phenotype correlation used clinically: 5′/3′ variants give attenuated disease, MCR variants severe disease with high colorectal cancer propensity — [PMID:33926505](https://pubmed.ncbi.nlm.nih.gov/33926505/)
- Pan-cancer germline analysis of 10,389 adult cancers; tumour suppressor predisposition variants show frequent LOH or biallelic two-hit events — [PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/)
- Paediatric: hepatoblastoma in 8.6% of a 93-patient series with FAP-suggestive family history — [PMID:16126064](https://pubmed.ncbi.nlm.nih.gov/16126064/); WNT-activated medulloblastoma leading to an FAP diagnosis — [PMID:28792655](https://pubmed.ncbi.nlm.nih.gov/28792655/)

**Refuting**

- None found.

Omitting germline reporting for APC would be the single most consequential gap in this file.

### hotspot — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- The mutation cluster region: over 60% of somatic APC mutations fall in a part of exon 15 comprising under 10% of the coding sequence — [PMID:1338904](https://pubmed.ncbi.nlm.nih.gov/1338904/)
- The MCR is clinically meaningful, not just statistical: variants there define the severe FAP phenotype — [PMID:33926505](https://pubmed.ncbi.nlm.nih.gov/33926505/)

**Refuting**

- None found.

Moderate rather than high for a reason worth stating. A hotspot call normally asserts recurrence at a *residue*, and what APC has is a recurrent *region* of truncating change — the clustering is real and well documented, but the underlying lesion is loss of function, not a gain-of-function hotspot. Hotspot reporting catches true positives here for the right biological reason under a slightly wrong label. In the haematological group it is untested.

### missense — mixed (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Pan-cancer driver analysis identified over 3,400 putative missense driver mutations across its 299-gene catalogue, of which 60–85% validated experimentally — [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/)

**Refuting**

- Of 21 somatic APC point mutations in colorectal tumours, 16 were nonsense and only **two** were missense; 95% of all mutations truncated the protein — [PMID:1338904](https://pubmed.ncbi.nlm.nih.gov/1338904/)

The prior probability that a given APC missense change is a driver is much lower than for a truncating one, and a report that presents the two alongside each other without that weighting will overcall missense variants of uncertain significance.

### disruption — supporting (moderate)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Loss of heterozygosity at the APC locus in 30 of 63 colorectal tumours, as the second hit alongside truncating mutation — [PMID:1338904](https://pubmed.ncbi.nlm.nih.gov/1338904/)
- Up to 80% of tumour suppressors are inactivated biallelically by differing mechanisms in metastatic whole genomes — [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/)

**Refuting**

- None found.

Moderate because the documented second hit is allelic loss rather than recurrent structural rearrangement with mapped breakpoints; the flag is justified by the two-hit requirement rather than by a described fusion or inversion.

### deletion — supporting (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- APC lies in the 5q commonly deleted region in MDS; Apc haploinsufficiency in mice causes loss of HSC quiescence and an MDS/myeloproliferative phenotype — [PMID:20197553](https://pubmed.ncbi.nlm.nih.gov/20197553/)

**Refuting**

- None found.

Low confidence, and the direction needs care. The supporting evidence is a **heterozygous** dosage effect in a mouse model of del(5q) myeloid disease, not a recurrent homozygous APC deletion in human tumours; the established human somatic mechanism is truncating mutation plus loss of heterozygosity ([PMID:1338904](https://pubmed.ncbi.nlm.nih.gov/1338904/)). Deletion reporting calibrated to homozygous loss will rarely fire on APC.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None found.

No publication describes focal APC amplification as a driver event, and amplifying a negative regulator of WNT signalling has no proposed mechanism.

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed; DOIs copied as the API returned them — note that the DOI PubMed carries for [PMID:1651174](https://pubmed.ncbi.nlm.nih.gov/1651174/) reads `10.1016/0092-8674(81)90021-0` despite the 1991 publication date, and is reproduced here unaltered rather than silently corrected.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Identification and characterization of the familial adenomatous polyposis coli gene. *Cell* | 1991 | [PMID:1651174](https://pubmed.ncbi.nlm.nih.gov/1651174/) · [doi](https://doi.org/10.1016/0092-8674(81)90021-0) |
| 2 | Identification of FAP locus genes from chromosome 5q21. *Science* | 1991 | [PMID:1651562](https://pubmed.ncbi.nlm.nih.gov/1651562/) · [doi](https://doi.org/10.1126/science.1651562) |
| 3 | Somatic mutations of the APC gene in colorectal tumors: mutation cluster region in the APC gene. *Hum Mol Genet* | 1992 | [PMID:1338904](https://pubmed.ncbi.nlm.nih.gov/1338904/) · [doi](https://doi.org/10.1093/hmg/1.4.229) |
| 4 | Hepatoblastoma and APC gene mutation in familial adenomatous polyposis. *Gut* | 1997 | [PMID:9378405](https://pubmed.ncbi.nlm.nih.gov/9378405/) · [doi](https://doi.org/10.1136/gut.41.3.417) |
| 5 | Methylation analysis of the adenomatous polyposis coli (APC) gene in adult T-cell leukemia/lymphoma. *Leuk Res* | 2005 | [PMID:15541474](https://pubmed.ncbi.nlm.nih.gov/15541474/) · [doi](https://doi.org/10.1016/j.leukres.2004.05.004) |
| 6 | The spectrum of APC mutations in children with hepatoblastoma from familial adenomatous polyposis kindreds. *J Pediatr* | 2005 | [PMID:16126064](https://pubmed.ncbi.nlm.nih.gov/16126064/) · [doi](https://doi.org/10.1016/j.jpeds.2005.04.019) |
| 7 | The Apc(min) mouse has altered hematopoietic stem cell function and provides a model for MPD/MDS. *Blood* | 2010 | [PMID:20197553](https://pubmed.ncbi.nlm.nih.gov/20197553/) · [doi](https://doi.org/10.1182/blood-2009-11-251728) |
| 8 | Comprehensive molecular characterization of human colon and rectal cancer. *Nature* | 2012 | [PMID:22810696](https://pubmed.ncbi.nlm.nih.gov/22810696/) · [doi](https://doi.org/10.1038/nature11252) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | Multiple pilomatrixomas in a survivor of WNT-activated medulloblastoma leading to the discovery of a germline APC mutation and the diagnosis of familial adenomatous polyposis. *Pediatr Blood Cancer* | 2018 | [PMID:28792655](https://pubmed.ncbi.nlm.nih.gov/28792655/) · [doi](https://doi.org/10.1002/pbc.26756) |
| 11 | Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* | 2018 | [PMID:29625053](https://pubmed.ncbi.nlm.nih.gov/29625053/) · [doi](https://doi.org/10.1016/j.cell.2018.02.060) |
| 12 | Pathogenic Germline Variants in 10,389 Adult Cancers. *Cell* | 2018 | [PMID:29625052](https://pubmed.ncbi.nlm.nih.gov/29625052/) · [doi](https://doi.org/10.1016/j.cell.2018.03.039) |
| 13 | Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 14 | CD36 polymorphisms and the age of disease onset in patients with pathogenic variants within the mutation cluster region of APC. *Hered Cancer Clin Pract* | 2021 | [PMID:33926505](https://pubmed.ncbi.nlm.nih.gov/33926505/) · [doi](https://doi.org/10.1186/s13053-021-00183-0) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "APC",
  "hgnc_id": "HGNC:583",
  "aliases": [
    "DP2.5",
    "DP2",
    "DP3",
    "GS",
    "BTPS2",
    "DESMD",
    "PPP1R46"
  ],
  "aliases_source": "NCBI Gene GeneID:324, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "APC is an uncontested tumour suppressor in colorectal and paediatric disease: 95% of its somatic mutations truncate the protein, over 60% cluster in a defined mutation cluster region, and germline loss causes familial adenomatous polyposis. The weak point is the haematological row, where APC is inactivated by promoter methylation and 5q haploinsufficiency rather than by coding mutation.",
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
        "desmoid"
      ],
      "note": "Positionally cloned from polyposis families in 1991, mutated in over 80% of colorectal tumours with a 95% truncating spectrum plus loss of heterozygosity, and top of the TCGA colorectal significantly-mutated list; germline loss causes familial adenomatous polyposis with an established genotype-phenotype correlation, and omitting germline reporting would be the one gap worth acting on."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "adult T-cell leukaemia/lymphoma",
        "myelodysplastic syndrome with del(5q)"
      ],
      "note": "APC is genuinely inactivated in haematological malignancy - promoter methylation in 48% of adult T-cell leukaemia/lymphoma, and haploinsufficiency within the 5q commonly deleted region producing an MDS/MPD phenotype in mice - but by epigenetic silencing and copy-number dosage rather than by coding mutation, so the class call is defensible while coding-variant reporting will not detect the lesion."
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
        "hepatoblastoma",
        "WNT-activated medulloblastoma",
        "familial adenomatous polyposis"
      ],
      "note": "Germline APC predisposes children to hepatoblastoma, found in 8.6% of a 93-patient hepatoblastoma series with FAP-suggestive family history, and to WNT-activated medulloblastoma; the TSG plus germline call is correct, and the paediatric value of reporting the gene is identifying a syndrome that changes family surveillance."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:1338904",
        "PMID:1651174",
        "PMID:22810696"
      ],
      "refuting": [],
      "note": "Truncation is the gene's defining lesion: 41 of 43 somatic mutations in colorectal tumours truncate the protein, and the germline mutations that established the gene were nonsense and frameshift changes. Modern cohorts place APC at the top of the colorectal significantly-mutated list. In the haematological group no cohort reports recurrent somatic truncation, so the support there is absent rather than contradicted."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:1651174",
        "PMID:33926505",
        "PMID:29625052",
        "PMID:16126064",
        "PMID:28792655"
      ],
      "refuting": [],
      "note": "Germline APC loss causes familial adenomatous polyposis, with a genotype-phenotype correlation strong enough to guide clinical management and paediatric risks of hepatoblastoma and WNT-activated medulloblastoma. Pan-cancer germline analysis confirms the two-hit pattern of loss of heterozygosity on a predisposing allele. Omitting germline reporting for this gene would be the most consequential gap in the file."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:1338904",
        "PMID:33926505"
      ],
      "refuting": [],
      "note": "APC has a documented mutation cluster region: over 60% of somatic mutations fall within under 10% of the coding sequence, and MCR variants define the severe FAP phenotype. Confidence is moderate because the clustering is regional truncating loss of function rather than residue-level gain of function, so the flag fires for the right biological reason under a slightly wrong label. Untested in the haematological group."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:29625053"
      ],
      "refuting": [
        "PMID:1338904"
      ],
      "note": "Pan-cancer analysis supports missense driver mutations across its driver catalogue, but only two of 21 somatic APC point mutations in colorectal tumours were missense against 16 nonsense. The prior probability that an APC missense change is a driver is therefore much lower than for a truncating one. Reporting the two without that weighting will overcall variants of uncertain significance."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:1338904",
        "PMID:31645765"
      ],
      "refuting": [],
      "note": "Loss of heterozygosity at the APC locus was found in 30 of 63 colorectal tumours as the second hit alongside truncating mutation, and metastatic whole genomes show biallelic inactivation of most tumour suppressors by mixed mechanisms. Confidence is moderate because the documented second hit is allelic loss rather than recurrent structural rearrangement with mapped breakpoints."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:20197553"
      ],
      "refuting": [],
      "note": "APC lies in the 5q commonly deleted region of MDS, and Apc haploinsufficiency in mice causes loss of HSC quiescence and an MDS/myeloproliferative phenotype. That is a heterozygous dosage effect, not a recurrent homozygous deletion in human tumours. A deletion flag calibrated to homozygous loss will rarely fire on this gene."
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
      "note": "No publication describes focal APC amplification as a driver event. Amplifying a negative regulator of WNT signalling has no proposed mechanism."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 19 of 81 entries reach the threshold, best 158 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 35 supporting entries",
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
      "detail": "cancerhotspots v2: codon R213 q=0.00809; codon Y935 q=2.58e-06; codon Q1294 q=0.00829; codon Q1303 q=0.00829 (+11 more); ClinVar pathogenic: 880 locus/loci (., p.S5fs, p.Q8, p.L9fs, ...)",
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
      "id": "PMID:1338904",
      "type": "publication",
      "title": "Somatic mutations of the APC gene in colorectal tumors: mutation cluster region in the APC gene.",
      "journal": "Hum Mol Genet",
      "year": 1992,
      "pmid": "1338904",
      "doi": "10.1093/hmg/1.4.229",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1338904/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:1651174",
      "type": "publication",
      "title": "Identification and characterization of the familial adenomatous polyposis coli gene.",
      "journal": "Cell",
      "year": 1991,
      "pmid": "1651174",
      "doi": "10.1016/0092-8674(81)90021-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1651174/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:1651562",
      "type": "publication",
      "title": "Identification of FAP locus genes from chromosome 5q21.",
      "journal": "Science (New York, N.Y.)",
      "year": 1991,
      "pmid": "1651562",
      "doi": "10.1126/science.1651562",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1651562/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:9378405",
      "type": "publication",
      "title": "Hepatoblastoma and APC gene mutation in familial adenomatous polyposis.",
      "journal": "Gut",
      "year": 1997,
      "pmid": "9378405",
      "doi": "10.1136/gut.41.3.417",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9378405/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15541474",
      "type": "publication",
      "title": "Methylation analysis of the adenomatous polyposis coli (APC) gene in adult T-cell leukemia/lymphoma.",
      "journal": "Leuk Res",
      "year": 2005,
      "pmid": "15541474",
      "doi": "10.1016/j.leukres.2004.05.004",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15541474/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:16126064",
      "type": "publication",
      "title": "The spectrum of APC mutations in children with hepatoblastoma from familial adenomatous polyposis kindreds.",
      "journal": "J Pediatr",
      "year": 2005,
      "pmid": "16126064",
      "doi": "10.1016/j.jpeds.2005.04.019",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16126064/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20197553",
      "type": "publication",
      "title": "The Apc(min) mouse has altered hematopoietic stem cell function and provides a model for MPD/MDS.",
      "journal": "Blood",
      "year": 2010,
      "pmid": "20197553",
      "doi": "10.1182/blood-2009-11-251728",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20197553/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22810696",
      "type": "publication",
      "title": "Comprehensive molecular characterization of human colon and rectal cancer.",
      "journal": "Nature",
      "year": 2012,
      "pmid": "22810696",
      "doi": "10.1038/nature11252",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22810696/",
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
    },
    {
      "id": "PMID:28792655",
      "type": "publication",
      "title": "Multiple pilomatrixomas in a survivor of WNT-activated medulloblastoma leading to the discovery of a germline APC mutation and the diagnosis of familial adenomatous polyposis.",
      "journal": "Pediatr Blood Cancer",
      "year": 2018,
      "pmid": "28792655",
      "doi": "10.1002/pbc.26756",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28792655/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29625052",
      "type": "publication",
      "title": "Pathogenic Germline Variants in 10,389 Adult Cancers.",
      "journal": "Cell",
      "year": 2018,
      "pmid": "29625052",
      "doi": "10.1016/j.cell.2018.03.039",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625052/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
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
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31645765",
      "type": "publication",
      "title": "Pan-cancer whole-genome analyses of metastatic solid tumours.",
      "journal": "Nature",
      "year": 2019,
      "pmid": "31645765",
      "doi": "10.1038/s41586-019-1689-y",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31645765/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33926505",
      "type": "publication",
      "title": "CD36 polymorphisms and the age of disease onset in patients with pathogenic variants within the mutation cluster region of APC.",
      "journal": "Hered Cancer Clin Pract",
      "year": 2021,
      "pmid": "33926505",
      "doi": "10.1186/s13053-021-00183-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33926505/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
