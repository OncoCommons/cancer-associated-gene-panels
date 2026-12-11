# ATR — evidence as a cancer driver

ATR is the apical kinase of the replication-stress checkpoint. Its standing as a cancer gene rests on
two quite different things: a modest, dosage-dependent tumour-suppressor role that shows up almost
entirely on a mismatch-repair-deficient background, and a much larger body of work treating the kinase
as a drug target whose usefulness is decided by *other* genes' lesions. Separating the two matters,
because the second body of work is what most people mean when they say ATR is "important in cancer",
and it is not evidence that an ATR variant in a tumour is a driver.

**Verdict:** `established` · **Reviewed:** 2026-12-10

## Resource coverage

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent |  | in CancerMine but BELOW the threshold: 6 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| NCG (known) | listed |  | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 6 supporting entries |
| CGC tier 1 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO | listed |  | ClinVar pathogenic: 19 locus/loci (c.7761+2T, p.R2425, c.6897+464C, c.6687+2T, ...); CIViC: 1 evidence locus/loci (p.I774) |
| CPSR | listed |  | listed, no role assigned |
| CGC tier 2 | unchecked |  | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked |  | no public per-gene list under a stable URL |
| Familial Cancer | unchecked |  | no public per-gene list under a stable URL |
| OncoKB annotated | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed |  | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed |  | on the panel's gene list (via OncoKB list) |
| Peter Mac (pmcc_fcc list) | listed |  | listed, no role assigned |
| Illumina TSO500 | listed |  | listed, no role assigned |
| Tempus xT | unchecked |  | no public per-gene list under a stable URL |
| FoundationOne CDx | listed |  | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed |  | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — tumour suppressor on an MMR-deficient background, plus treatment selector

The tumour-suppressor claim is specific and well made. A mouse gene-dosage experiment showed ATR
haploinsufficiency promotes tumours only when mismatch repair is also lost ([PMID:15282542](https://pubmed.ncbi.nlm.nih.gov/15282542/)), a cell-line
study showed heterozygous ATR mutations in MMR-deficient cancers are functionally consequential
([PMID:16103057](https://pubmed.ncbi.nlm.nih.gov/16103057/)), and an endometrial cohort found recurrent ATR mutations arising through the same
MMR-dependent mechanism ([PMID:19470916](https://pubmed.ncbi.nlm.nih.gov/19470916/)). Separately, a large body of trial and preclinical work uses
ATR as a drug target in ovarian, endometrial and small-cell disease, where sensitivity is set by CCNE1
copy number ([PMID:34622231](https://pubmed.ncbi.nlm.nih.gov/34622231/)), PPP2R1A mutation ([PMID:39939726](https://pubmed.ncbi.nlm.nih.gov/39939726/)) or MMR deficiency ([PMID:37932012](https://pubmed.ncbi.nlm.nih.gov/37932012/)).
That second strand justifies a treatment class but says nothing about ATR itself being altered.

### Haematological — treatment selector only, thin evidence

Thin and old. An ATR alteration survey in Hodgkin lymphoma ([PMID:18357388](https://pubmed.ncbi.nlm.nih.gov/18357388/)) and an R-loop-directed ATR
inhibitor rationale in myelodysplastic syndrome ([PMID:31080550](https://pubmed.ncbi.nlm.nih.gov/31080550/)) are the substantive hits; neither
nominates a recurrent somatic ATR lesion. The class recorded here is therefore treatment only, at low
confidence.

### Paediatric — treatment selector only

Entirely therapeutic. ATR inhibition is an active preclinical strategy in alveolar rhabdomyosarcoma
([PMID:35879366](https://pubmed.ncbi.nlm.nih.gov/35879366/)) and in ALK-driven neuroblastoma ([PMID:38154064](https://pubmed.ncbi.nlm.nih.gov/38154064/)) ([PMID:40220294](https://pubmed.ncbi.nlm.nih.gov/40220294/)), in each case
because the tumour carries high replication stress, not because ATR is mutated. No paediatric series
reports recurrent somatic ATR alteration.

## Events

### truncating — supporting (moderate)

Groups: adult_solid

**Supporting**

- ATR haploinsufficiency promotes tumours only on an MMR-deficient background. ([PMID:15282542](https://pubmed.ncbi.nlm.nih.gov/15282542/))
- Heterozygous ATR mutations in MMR-deficient cancer cells are functionally consequential. ([PMID:16103057](https://pubmed.ncbi.nlm.nih.gov/16103057/))
- Recurrent ATR mutation in endometrial cancer, through the MMR-dependent mechanism. ([PMID:19470916](https://pubmed.ncbi.nlm.nih.gov/19470916/))

**Refuting**

- None found. Searched ATR and its aliases against passenger, artefact, false positive and reappraisal; nothing argues the MMR-context truncations are inert.

### germline — mixed (moderate)

Groups: adult_solid

**Supporting**

- Germline ATR mutation in an autosomal-dominant oropharyngeal cancer syndrome. ([PMID:22341969](https://pubmed.ncbi.nlm.nih.gov/22341969/))

**Refuting**

- The founding germline ATR disorder is Seckel syndrome 1, caused by a splicing mutation that lowers ATR expression. ([PMID:12640452](https://pubmed.ncbi.nlm.nih.gov/12640452/))
- Further Seckel syndrome 1 sibpair attributed to ATR variants. ([PMID:34625935](https://pubmed.ncbi.nlm.nih.gov/34625935/))
- The ATR-Seckel mouse shows replicative stress and accelerated ageing, not tumour predisposition. ([PMID:19620979](https://pubmed.ncbi.nlm.nih.gov/19620979/))

### missense — untested (none)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- None found. Searched ATR, FRP1, SCKL and SCKL1 against hotspot, recurrent and missense; the hits were either the mononucleotide tract or off-target organisms.

### amplification — untested (none)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- None found. Searched ATR against amplification, copy number and gain; nothing located.

## Aliases searched

| Symbol | Returned |
| --- | --- |
| ATR | Primary symbol; most usable evidence came from here. |
| FRP1 | Off target. Returns fungal FRP1 genes in Fusarium and Candida; discarded. |
| MEC1 | Off target. Returns the budding-yeast MEC1 kinase and the MEC1 chronic lymphocytic leukaemia cell line; discarded. |
| SCKL / SCKL1 | Seckel syndrome case reports and the ATR-Seckel mouse. Used, but as germline counter-evidence rather than cancer evidence. |
| FCTCS | The single dominant oropharyngeal cancer family; reached through a targeted search rather than the alias sweep. |
| ATRX-adjacent hits | Excluded. Title searches around ATR repeatedly return ATRX papers, which concern a different gene and were not cited. |

## Sources

Resolved through PubMed on 2026-12-10. Databases were read on the same date;
their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | ATR functions as a gene dosage-dependent tumor suppressor on a mismatch repair-deficient background. *EMBO J* | 2004 | [PMID:15282542](https://pubmed.ncbi.nlm.nih.gov/15282542/) · [doi](https://doi.org/10.1038/sj.emboj.7600315) |
| 2 | Heterozygous ATR mutations in mismatch repair-deficient cancer cells have functional significance. *Cancer Res* | 2005 | [PMID:16103057](https://pubmed.ncbi.nlm.nih.gov/16103057/) · [doi](https://doi.org/10.1158/0008-5472.CAN-05-1019) |
| 3 | ATR mutations in endometrial cancer: a window into the role of mismatch repair defects. *J Clin Oncol* | 2009 | [PMID:19470916](https://pubmed.ncbi.nlm.nih.gov/19470916/) · [doi](https://doi.org/10.1200/JCO.2009.22.2125) |
| 4 | Germline mutation in ATR in autosomal- dominant oropharyngeal cancer syndrome. *Am J Hum Genet* | 2012 | [PMID:22341969](https://pubmed.ncbi.nlm.nih.gov/22341969/) · [doi](https://doi.org/10.1016/j.ajhg.2012.01.007) |
| 5 | A splicing mutation affecting expression of ataxia-telangiectasia and Rad3-related protein (ATR) results in Seckel syndrome. *Nat Genet* | 2003 | [PMID:12640452](https://pubmed.ncbi.nlm.nih.gov/12640452/) · [doi](https://doi.org/10.1038/ng1129) |
| 6 | [Siblings Seckel's syndrome 1 caused by ATR gene variants in a sibpair]. *Zhonghua Yi Xue Yi Chuan Xue Za Zhi* | 2021 | [PMID:34625935](https://pubmed.ncbi.nlm.nih.gov/34625935/) · [doi](https://doi.org/10.3760/cma.j.cn511374-20200415-00268) |
| 7 | A mouse model of ATR-Seckel shows embryonic replicative stress and accelerated aging. *Nat Genet* | 2009 | [PMID:19620979](https://pubmed.ncbi.nlm.nih.gov/19620979/) · [doi](https://doi.org/10.1038/ng.420) |
| 8 | ATR/CHK1 inhibitors and cancer therapy. *Radiother Oncol* | 2018 | [PMID:29054375](https://pubmed.ncbi.nlm.nih.gov/29054375/) · [doi](https://doi.org/10.1016/j.radonc.2017.09.043) |
| 9 | The Novel ATR Inhibitor M1774 Induces Replication Protein Overexpression and Broad Synergy with DNA-targeted Anticancer Drugs. *Mol Cancer Ther* | 2024 | [PMID:38466804](https://pubmed.ncbi.nlm.nih.gov/38466804/) · [doi](https://doi.org/10.1158/1535-7163.MCT-23-0402) |
| 10 | CCNE1 copy number is a biomarker for response to combination WEE1-ATR inhibition in ovarian and endometrial cancer models. *Cell Rep Med* | 2021 | [PMID:34622231](https://pubmed.ncbi.nlm.nih.gov/34622231/) · [doi](https://doi.org/10.1016/j.xcrm.2021.100394) |
| 11 | PPP2R1A mutations cause ATR inhibitor sensitivity in ovarian clear cell carcinoma. *Oncogene* | 2025 | [PMID:39939726](https://pubmed.ncbi.nlm.nih.gov/39939726/) · [doi](https://doi.org/10.1038/s41388-024-03265-0) |
| 12 | Targeting a non-oncogene addiction to the ATR/CHK1 axis for the treatment of small cell lung cancer. *Sci Rep* | 2017 | [PMID:29138515](https://pubmed.ncbi.nlm.nih.gov/29138515/) · [doi](https://doi.org/10.1038/s41598-017-15840-5) |
| 13 | ATR inhibition induces synthetic lethality in mismatch repair-deficient cells and augments immunotherapy. *Genes Dev* | 2023 | [PMID:37932012](https://pubmed.ncbi.nlm.nih.gov/37932012/) · [doi](https://doi.org/10.1101/gad.351084.123) |
| 14 | Ataxia telangiectasia and Rad3-related (ATR) inhibitor camonsertib dose optimization in patients with biomarker-selected advanced solid tumors (TRESR study). *J Natl Cancer Inst* | 2024 | [PMID:38710487](https://pubmed.ncbi.nlm.nih.gov/38710487/) · [doi](https://doi.org/10.1093/jnci/djae098) |
| 15 | ATR alterations in Hodgkin's lymphoma. *Oncol Rep* | 2008 | [PMID:18357388](https://pubmed.ncbi.nlm.nih.gov/18357388/) |
| 16 | Targeting R-loop-associated ATR response in myelodysplastic syndrome. *Oncotarget* | 2019 | [PMID:31080550](https://pubmed.ncbi.nlm.nih.gov/31080550/) · [doi](https://doi.org/10.18632/oncotarget.26851) |
| 17 | Therapeutic targeting of ATR in alveolar rhabdomyosarcoma. *Nat Commun* | 2022 | [PMID:35879366](https://pubmed.ncbi.nlm.nih.gov/35879366/) · [doi](https://doi.org/10.1038/s41467-022-32023-7) |
| 18 | ALK signaling primes the DNA damage response sensitizing ALK-driven neuroblastoma to therapeutic ATR inhibition. *Proc Natl Acad Sci U S A* | 2024 | [PMID:38154064](https://pubmed.ncbi.nlm.nih.gov/38154064/) · [doi](https://doi.org/10.1073/pnas.2315242121) |
| 19 | DNA damage response deficiency enhances neuroblastoma progression and sensitivity to combination PARP and ATR inhibition. *Cell Rep* | 2025 | [PMID:40220294](https://pubmed.ncbi.nlm.nih.gov/40220294/) · [doi](https://doi.org/10.1016/j.celrep.2025.115537) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ATR",
  "hgnc_id": "HGNC:882",
  "aliases": [
    "FCTCS",
    "FRP1",
    "MEC1",
    "SCKL",
    "SCKL1"
  ],
  "aliases_source": "NCBI Gene GeneID:545, read 2026-12-10",
  "generated": "2026-12-10",
  "verdict": "established",
  "summary": "ATR is an established cancer gene, but its driver role is narrow: biallelic-equivalent loss of the coding mononucleotide tract behaves as a gene-dosage tumour suppressor on a mismatch-repair-deficient background, chiefly in endometrial and MSI colorectal carcinoma. Most ATR literature concerns ATR inhibitors, whose sensitising lesions sit in other genes, so the gene is a treatment selector rather than a reportable somatic driver. Germline ATR is mixed: one dominant oropharyngeal cancer family is described, while the well-replicated germline phenotype is Seckel syndrome, which is not a cancer predisposition.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "endometrial carcinoma",
        "mismatch-repair-deficient colorectal carcinoma",
        "high-grade serous ovarian carcinoma",
        "ovarian clear cell carcinoma"
      ],
      "note": "Tumour suppressor, but only in the mismatch-repair-deficient setting where the coding mononucleotide tract is unstable. The treatment class is carried by ATR inhibitors, whose sensitising lesions sit in CCNE1, PPP2R1A or the MMR genes rather than in ATR itself."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "Hodgkin lymphoma",
        "myelodysplastic syndrome"
      ],
      "note": "Two substantive papers, one an alteration survey and one a therapeutic rationale. Neither nominates a recurrent somatic ATR lesion, so only a treatment class is recorded."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "treatment"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "alveolar rhabdomyosarcoma",
        "neuroblastoma"
      ],
      "note": "Purely therapeutic. ATR inhibition is pursued because these tumours carry high replication stress, not because ATR is altered in them."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:15282542",
        "PMID:16103057",
        "PMID:19470916"
      ],
      "refuting": [],
      "note": "Loss-of-function ATR arises mainly through slippage in its coding mononucleotide tract, so it is essentially restricted to mismatch-repair-deficient tumours. In that context the evidence that it contributes to tumorigenesis is direct and includes an in vivo dosage experiment."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22341969"
      ],
      "refuting": [
        "PMID:12640452",
        "PMID:34625935",
        "PMID:19620979"
      ],
      "note": "One autosomal-dominant oropharyngeal cancer family carries a germline ATR mutation, which is the only cancer-predisposition report located. Against it stands a much larger and better-replicated germline literature in which ATR loss causes Seckel syndrome, a microcephalic primordial dwarfism with no established cancer excess."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "none",
      "supporting": [],
      "refuting": [],
      "note": "No cohort was located that separates recurrent ATR missense alleles from the truncating tract mutations, and no functional series nominates a specific activating or dominant-negative residue."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "none",
      "supporting": [],
      "refuting": [],
      "note": "Copy-number searches returned no cohort nominating ATR gain as a recurrent event."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 6 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "detail": "ClinVar pathogenic: 19 locus/loci (c.7761+2T, p.R2425, c.6897+464C, c.6687+2T, ...); CIViC: 1 evidence locus/loci (p.I774)",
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
      "detail": "listed, no role assigned",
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
      "id": "PMID:15282542",
      "type": "publication",
      "title": "ATR functions as a gene dosage-dependent tumor suppressor on a mismatch repair-deficient background.",
      "journal": "EMBO J",
      "year": 2004,
      "pmid": "15282542",
      "doi": "10.1038/sj.emboj.7600315",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15282542/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:16103057",
      "type": "publication",
      "title": "Heterozygous ATR mutations in mismatch repair-deficient cancer cells have functional significance.",
      "journal": "Cancer Res",
      "year": 2005,
      "pmid": "16103057",
      "doi": "10.1158/0008-5472.CAN-05-1019",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16103057/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:19470916",
      "type": "publication",
      "title": "ATR mutations in endometrial cancer: a window into the role of mismatch repair defects.",
      "journal": "J Clin Oncol",
      "year": 2009,
      "pmid": "19470916",
      "doi": "10.1200/JCO.2009.22.2125",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19470916/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:22341969",
      "type": "publication",
      "title": "Germline mutation in ATR in autosomal- dominant oropharyngeal cancer syndrome.",
      "journal": "Am J Hum Genet",
      "year": 2012,
      "pmid": "22341969",
      "doi": "10.1016/j.ajhg.2012.01.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22341969/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:12640452",
      "type": "publication",
      "title": "A splicing mutation affecting expression of ataxia-telangiectasia and Rad3-related protein (ATR) results in Seckel syndrome.",
      "journal": "Nat Genet",
      "year": 2003,
      "pmid": "12640452",
      "doi": "10.1038/ng1129",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12640452/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34625935",
      "type": "publication",
      "title": "[Siblings Seckel's syndrome 1 caused by ATR gene variants in a sibpair].",
      "journal": "Zhonghua Yi Xue Yi Chuan Xue Za Zhi",
      "year": 2021,
      "pmid": "34625935",
      "doi": "10.3760/cma.j.cn511374-20200415-00268",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34625935/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:19620979",
      "type": "publication",
      "title": "A mouse model of ATR-Seckel shows embryonic replicative stress and accelerated aging.",
      "journal": "Nat Genet",
      "year": 2009,
      "pmid": "19620979",
      "doi": "10.1038/ng.420",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19620979/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:29054375",
      "type": "publication",
      "title": "ATR/CHK1 inhibitors and cancer therapy.",
      "journal": "Radiother Oncol",
      "year": 2018,
      "pmid": "29054375",
      "doi": "10.1016/j.radonc.2017.09.043",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29054375/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38466804",
      "type": "publication",
      "title": "The Novel ATR Inhibitor M1774 Induces Replication Protein Overexpression and Broad Synergy with DNA-targeted Anticancer Drugs.",
      "journal": "Mol Cancer Ther",
      "year": 2024,
      "pmid": "38466804",
      "doi": "10.1158/1535-7163.MCT-23-0402",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38466804/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:34622231",
      "type": "publication",
      "title": "CCNE1 copy number is a biomarker for response to combination WEE1-ATR inhibition in ovarian and endometrial cancer models.",
      "journal": "Cell Rep Med",
      "year": 2021,
      "pmid": "34622231",
      "doi": "10.1016/j.xcrm.2021.100394",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34622231/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:39939726",
      "type": "publication",
      "title": "PPP2R1A mutations cause ATR inhibitor sensitivity in ovarian clear cell carcinoma.",
      "journal": "Oncogene",
      "year": 2025,
      "pmid": "39939726",
      "doi": "10.1038/s41388-024-03265-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39939726/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:29138515",
      "type": "publication",
      "title": "Targeting a non-oncogene addiction to the ATR/CHK1 axis for the treatment of small cell lung cancer.",
      "journal": "Sci Rep",
      "year": 2017,
      "pmid": "29138515",
      "doi": "10.1038/s41598-017-15840-5",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29138515/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:37932012",
      "type": "publication",
      "title": "ATR inhibition induces synthetic lethality in mismatch repair-deficient cells and augments immunotherapy.",
      "journal": "Genes Dev",
      "year": 2023,
      "pmid": "37932012",
      "doi": "10.1101/gad.351084.123",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37932012/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38710487",
      "type": "publication",
      "title": "Ataxia telangiectasia and Rad3-related (ATR) inhibitor camonsertib dose optimization in patients with biomarker-selected advanced solid tumors (TRESR study).",
      "journal": "J Natl Cancer Inst",
      "year": 2024,
      "pmid": "38710487",
      "doi": "10.1093/jnci/djae098",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38710487/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:18357388",
      "type": "publication",
      "title": "ATR alterations in Hodgkin's lymphoma.",
      "journal": "Oncol Rep",
      "year": 2008,
      "pmid": "18357388",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18357388/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:31080550",
      "type": "publication",
      "title": "Targeting R-loop-associated ATR response in myelodysplastic syndrome.",
      "journal": "Oncotarget",
      "year": 2019,
      "pmid": "31080550",
      "doi": "10.18632/oncotarget.26851",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31080550/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:35879366",
      "type": "publication",
      "title": "Therapeutic targeting of ATR in alveolar rhabdomyosarcoma.",
      "journal": "Nat Commun",
      "year": 2022,
      "pmid": "35879366",
      "doi": "10.1038/s41467-022-32023-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35879366/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:38154064",
      "type": "publication",
      "title": "ALK signaling primes the DNA damage response sensitizing ALK-driven neuroblastoma to therapeutic ATR inhibition.",
      "journal": "Proc Natl Acad Sci U S A",
      "year": 2024,
      "pmid": "38154064",
      "doi": "10.1073/pnas.2315242121",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38154064/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    },
    {
      "id": "PMID:40220294",
      "type": "publication",
      "title": "DNA damage response deficiency enhances neuroblastoma progression and sensitivity to combination PARP and ATR inhibition.",
      "journal": "Cell Rep",
      "year": 2025,
      "pmid": "40220294",
      "doi": "10.1016/j.celrep.2025.115537",
      "url": "https://pubmed.ncbi.nlm.nih.gov/40220294/",
      "verified": "pubmed",
      "verified_on": "2026-12-10"
    }
  ]
}
```
