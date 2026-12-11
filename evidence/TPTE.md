# TPTE — evidence as a cancer driver

Four successive adult-solid revisions list TPTE as a **TSG** with `deletion` set. **No publication was found proposing TPTE as a tumour suppressor, and none reporting somatic TPTE deletion as a driver event in any cancer.** The entire cancer literature for this gene is immunological: TPTE is a cancer/testis antigen, one of the four tumour-associated antigens in the BNT111 melanoma mRNA vaccine ([PMID:38890171](https://pubmed.ncbi.nlm.nih.gov/38890171/)), and a serological and IHC biomarker ([PMID:26350112](https://pubmed.ncbi.nlm.nih.gov/26350112/), [PMID:38546751](https://pubmed.ncbi.nlm.nih.gov/38546751/)). Its one established biological function is spermatogenesis ([PMID:41881971](https://pubmed.ncbi.nlm.nih.gov/41881971/)).

The deletion flag should be read against what this locus is. TPTE sits in the juxtacentromeric region of 21p — the short arm of an acrocentric chromosome — and the original mapping paper states that it has **highly homologous copies on chromosomes 13, 15, 22 and Y as well as 21**, with an estimated **minimum of seven copies in the male haploid genome and six in the female**, and that it was then "the gene located closest to the human centromeric sequences" ([PMID:10598804](https://pubmed.ncbi.nlm.nih.gov/10598804/)). The 1.5-Mb domain it lies in is "a patchwork of chromosome duplications" sharing sequence with several chromosomes and interleaved with gene fragments and retrotransposed pseudogenes, with heterochromatic properties ([PMID:12909339](https://pubmed.ncbi.nlm.nih.gov/12909339/)). TPTE copy number also varies with constitutional karyotype: it was used as a *dosage marker* for 21p in Robertsonian Down syndrome ([PMID:18074101](https://pubmed.ncbi.nlm.nih.gov/18074101/)).

That is an artefact profile. Before any TPTE copy-number call is read as somatic, mappability at a multi-copy pericentromeric locus and the patient's germline copy number both have to be excluded — and neither is something a driver flag can do on its own.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-04

## Aliases searched

Aliases read from NCBI Gene on 2026-12-04, not recalled. This gene has a severe symbol-collision problem and the table records it so the next reviewer does not repeat the work.

| Query | Yield |
| --- | --- |
| `TPTE[Title] OR TPTE2[Title] OR PTEN2[Title]` | 41 records. **The majority are not about this gene**: "Tp-Te" / "TpTe" is the electrocardiographic T-peak-to-T-end interval, and it dominates the title search (ventricular arrhythmia, sepsis, sleep apnoea, heart failure). |
| `TPTE[Title] AND cancer` | **6** records, and two of those are Tp-Te ECG papers. Four real cancer papers in total, all expression/serology. |
| `TPTE[Title] AND (tumor OR tumour OR carcinoma OR melanoma OR leukemia)` | 8 records, same four cancer papers plus mapping work. |
| `TPTE AND cancer testis antigen` | 7 records — the CT-antigen literature, including medulloblastoma and head-and-neck CT-antigen surveys and the identification of novel CT antigens in hepatocellular carcinoma. |
| `TPTE AND (copy number variation OR segmental duplication OR pericentromeric OR deletion)` | 22 records. Almost all are about **PTEN**, pulled in because PubMed maps TPTE to PTEN-related concepts. The genuinely TPTE-specific hits are the 1999/2000/2003 mapping papers. This is the paralogue trap in action — a PTEN paper is not evidence about TPTE. |
| `PTEN2[Title]` | 2 records, **neither about this gene** (one is inorganic platinum chemistry, `[Pt(en)2]`). Checked, effectively empty. |
| `CT44[Title]` | Checked, **empty** (0 records). |
| `TPTE1[Title]` | Checked, **empty** (0 records). |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 1 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | absent | — | not in the OncoKB cancer gene list |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | absent | — | not in the OncoKB cancer gene list |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT | absent | — | not in the OncoKB cancer gene list |
| MSK-IMPACT Heme | absent | — | not in the OncoKB cancer gene list |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | absent | — | not in the membership table |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | not in the OncoKB cancer gene list |
| FoundationOne Heme | absent | — | not in the OncoKB cancer gene list |

## Gene class by cancer type

### Adult solid tumours — no class supported by the evidence; the panel says TSG

**Nothing found supports a tumour-suppressor role.** TPTE is PTEN-*related* by sequence — the original paper notes "significant homology to tumor suppressor PTEN/MMAC1 protein" ([PMID:10598804](https://pubmed.ncbi.nlm.nih.gov/10598804/)) — and that homology is the most likely reason a classifier placed it in the TSG column. Homology is not evidence of function. TPTE's actual demonstrated activity is the opposite of PTEN's: it **generates** PI(4,5)P₂ and thereby *inhibits* AKT/mTOR signalling in spermatocytes, with knockout causing reduced sperm count, impaired double-strand-break repair and flagellar defects ([PMID:41881971](https://pubmed.ncbi.nlm.nih.gov/41881971/)). That is a reproductive phenotype, studied in testis, with no tumour readout.

The cancer literature that exists points the other way from a tumour suppressor. TPTE is a **cancer/testis antigen**: it is expressed in tumours and silent in normal adult tissue except testis. In prostate cancer, TPTE protein is **over-expressed** relative to benign prostatic hyperplasia, with cytoplasmic expression correlating with Gleason score and PSA ([PMID:38546751](https://pubmed.ncbi.nlm.nih.gov/38546751/)). Over-expression, not loss, is what is reported. TPTE autoantibodies were found in 41 of 307 lung cancer sera (13.4%) and — pointedly — seropositivity was associated with **prolonged** survival ([PMID:26350112](https://pubmed.ncbi.nlm.nih.gov/26350112/)), which is an immune-recognition effect, not a driver effect.

And it is a drug target of a kind no genomic flag can address: TPTE is one of the four antigens encoded by BNT111, an mRNA cancer vaccine in clinical testing, and is expressed by IHC in 48.3% of adult melanomas and 44.0% of paediatric melanomas ([PMID:38890171](https://pubmed.ncbi.nlm.nih.gov/38890171/)).

So the honest class statement is: the evidence supports no somatic driver class for TPTE. Its cancer relevance is as an antigen and a protein biomarker.

### Paediatric and haematological — not listed, and nothing found that would justify listing

No panel lists TPTE outside adult solid tumours, and nothing found here argues for adding it. The one paediatric-relevant finding is antigen expression in paediatric melanoma ([PMID:38890171](https://pubmed.ncbi.nlm.nih.gov/38890171/)), which is a vaccine-eligibility observation, not a driver call.

### Haematological — not reviewed

No panel in this repository lists TPTE in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that TPTE has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists TPTE in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that TPTE has no paediatric role.

## Events

### deletion — refuting (moderate)

Groups: adult_solid

**Supporting**

- **None.** No study was found reporting recurrent somatic deletion of TPTE in any tumour type, nor any functional work showing that losing TPTE promotes tumour growth. The TSG + deletion call appears to rest on PTEN sequence homology ([PMID:10598804](https://pubmed.ncbi.nlm.nih.gov/10598804/)) rather than on observed cancer genetics.

**Refuting** — the published structural work argues directly against reading a TPTE copy-number call as a somatic driver event:

- TPTE has highly homologous copies on chromosomes 13, 15, 21, 22 and Y, with an estimated minimum of **7 copies per male haploid genome and 6 per female**, and it was unknown at the time of mapping which copies are genes and which are pseudogenes ([PMID:10598804](https://pubmed.ncbi.nlm.nih.gov/10598804/)). A short-read copy-number caller cannot distinguish loss of the 21p copy from redistribution of reads among paralogues.
- The 21p copy spans ~87 kb on the **short arm of an acrocentric chromosome**, and its description was "the first description of the genomic sequence of a non-RNR gene on the short arm of human acrocentric chromosomes" ([PMID:11030409](https://pubmed.ncbi.nlm.nih.gov/11030409/)) — a region that is poorly represented in standard reference assemblies and poorly covered by capture panels.
- The 1.5-Mb juxtacentromeric domain containing TPTE is a patchwork of chromosome duplications sharing sequence with several chromosomes, interleaved with truncated gene fragments and retrotransposed pseudogenes, and has heterochromatic properties ([PMID:12909339](https://pubmed.ncbi.nlm.nih.gov/12909339/)).
- TPTE copy number varies with **constitutional** chromosome 21 structure: it was used as a qPCR dosage marker for 21p in Robertsonian Down syndrome, where the 21p:21q copy ratio differed between translocation types ([PMID:18074101](https://pubmed.ncbi.nlm.nih.gov/18074101/)). Germline copy number at this locus is therefore not a fixed baseline of two.
- The TPTE family carries expressed and non-expressed copies on different chromosomes, with the chromosome 22 copy transcribed from an endogenous retroviral LTR ([PMID:14659893](https://pubmed.ncbi.nlm.nih.gov/14659893/)) — more paralogous sequence for reads to land on.
- Lawrence 2013 is the general warning that genes reaching significance in cancer genome analyses include implausible ones for technical reasons ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). The mechanism here is copy-number mapping rather than mutation-rate heterogeneity, but the lesson is the same: a locus's technical profile has to be excluded before its recurrence is believed.

**Was the "lost negative regulator" trap checked?** Yes, and it does not apply. That trap requires published evidence that losing the gene drives tumours despite looking like loss of function. For TPTE there is no published evidence that losing it does anything in a tumour at all — in either direction. The direction here is not inverted; it is absent.

## Sources

Resolved through PubMed on 2026-12-04. Aliases read from NCBI Gene (GeneID:7179) on the same date. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | A testis-specific gene, TPTE, encodes a putative transmembrane tyrosine phosphatase and maps to the pericentromeric region of human chromosomes 21 and 13, and to chromosomes 15, 22, and Y. *Hum Genet* | 1999 | [PMID:10598804](https://pubmed.ncbi.nlm.nih.gov/10598804/) · [doi](https://doi.org/10.1007/s004390051122) |
| 2 | Genomic structure of a copy of the human TPTE gene which encompasses 87 kb on the short arm of chromosome 21. *Hum Genet* | 2000 | [PMID:11030409](https://pubmed.ncbi.nlm.nih.gov/11030409/) · [doi](https://doi.org/10.1007/s004390000343) |
| 3 | Juxtacentromeric region of human chromosome 21: a boundary between centromeric heterochromatin and euchromatic chromosome arms. *Gene* | 2003 | [PMID:12909339](https://pubmed.ncbi.nlm.nih.gov/12909339/) · [doi](https://doi.org/10.1016/s0378-1119(03)00530-4) |
| 4 | The TPTE gene family: cellular expression, subcellular localization and alternative splicing. *Gene* | 2003 | [PMID:14659893](https://pubmed.ncbi.nlm.nih.gov/14659893/) · [doi](https://doi.org/10.1016/j.gene.2003.09.038) |
| 5 | Gene dosage change of TPTE and BAGE2 and breakpoint analysis in Robertsonian Down syndrome. *J Hum Genet* | 2008 | [PMID:18074101](https://pubmed.ncbi.nlm.nih.gov/18074101/) · [doi](https://doi.org/10.1007/s10038-007-0229-z) |
| 6 | TPTE, a testis-specific PTEN family member, drives spermatogenesis via PI(4,5)P2 synthesis. *Cell Death Dis* | 2026 | [PMID:41881971](https://pubmed.ncbi.nlm.nih.gov/41881971/) · [doi](https://doi.org/10.1038/s41419-026-08614-3) |
| 7 | Humoral immune responses of lung cancer patients against the Transmembrane Phosphatase with TEnsin homology (TPTE). *Lung Cancer* | 2015 | [PMID:26350112](https://pubmed.ncbi.nlm.nih.gov/26350112/) · [doi](https://doi.org/10.1016/j.lungcan.2015.07.012) |
| 8 | Overexpression of Transmembrane Phosphatase with Tensin homology (TPTE) in prostate cancer is clinically significant, suggesting its potential as a valuable biomarker. *J Cancer Res Clin Oncol* | 2024 | [PMID:38546751](https://pubmed.ncbi.nlm.nih.gov/38546751/) · [doi](https://doi.org/10.1007/s00432-024-05694-6) |
| 9 | Expression of the tumor antigens NY-ESO-1, tyrosinase, MAGE-A3, and TPTE in pediatric and adult melanoma: a retrospective case control study. *Virchows Arch* | 2024 | [PMID:38890171](https://pubmed.ncbi.nlm.nih.gov/38890171/) · [doi](https://doi.org/10.1007/s00428-024-03846-0) |
| 10 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "TPTE",
  "hgnc_id": "HGNC:12023",
  "aliases": [
    "PTEN2",
    "TPTE1",
    "CT44"
  ],
  "aliases_source": "NCBI Gene GeneID:7179, read 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "insufficient",
  "summary": "No publication was found proposing TPTE as a tumour suppressor or reporting somatic TPTE deletion as a driver; its entire cancer literature is as a cancer/testis antigen and BNT111 vaccine target. The gene sits in juxtacentromeric 21p with six to seven paralogous copies across five chromosomes and karyotype-dependent germline dosage, so a copy-number call there has an artefact profile that must be excluded before it is read as somatic.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "melanoma",
        "prostate",
        "lung"
      ],
      "note": "No somatic driver class is supported; the only cancer evidence is over-expression as a cancer/testis antigen, which is recorded here as onco at low confidence to mark the direction as gain rather than the loss the panel flags."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists TPTE in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that TPTE has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists TPTE in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that TPTE has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:10598804",
        "PMID:11030409",
        "PMID:12909339",
        "PMID:18074101",
        "PMID:14659893",
        "PMID:23770567"
      ],
      "note": "Nothing supports somatic TPTE deletion as a driver. Published structural work argues against reading a copy-number call here as somatic at all: six to seven paralogous copies on chromosomes 13, 15, 21, 22 and Y, a juxtacentromeric duplication patchwork on an acrocentric short arm, and germline dosage that varies with chromosome 21 karyotype."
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
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cacao",
      "status": "absent",
      "role": "",
      "detail": "no entry in cacao.grch38.bed (all four entry kinds)",
      "url": "https://github.com/sigven/cacao",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cpsr",
      "status": "absent",
      "role": "",
      "detail": "not in the membership table",
      "url": "https://sigven.github.io/cpsr/articles/virtual_panels.html",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier2",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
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
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.oncokb.org/cancer-genes",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_impact",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.mskcc.org/msk-impact",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "mskcc_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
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
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "not in the OncoKB cancer gene list",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:10598804",
      "type": "publication",
      "title": "A testis-specific gene, TPTE, encodes a putative transmembrane tyrosine phosphatase and maps to the pericentromeric region of human chromosomes 21 and 13, and to chromosomes 15, 22, and Y.",
      "journal": "Human genetics",
      "year": 1999,
      "pmid": "10598804",
      "doi": "10.1007/s004390051122",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10598804/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11030409",
      "type": "publication",
      "title": "Genomic structure of a copy of the human TPTE gene which encompasses 87 kb on the short arm of chromosome 21.",
      "journal": "Human genetics",
      "year": 2000,
      "pmid": "11030409",
      "doi": "10.1007/s004390000343",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11030409/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:12909339",
      "type": "publication",
      "title": "Juxtacentromeric region of human chromosome 21: a boundary between centromeric heterochromatin and euchromatic chromosome arms.",
      "journal": "Gene",
      "year": 2003,
      "pmid": "12909339",
      "doi": "10.1016/s0378-1119(03)00530-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12909339/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:14659893",
      "type": "publication",
      "title": "The TPTE gene family: cellular expression, subcellular localization and alternative splicing.",
      "journal": "Gene",
      "year": 2003,
      "pmid": "14659893",
      "doi": "10.1016/j.gene.2003.09.038",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14659893/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:18074101",
      "type": "publication",
      "title": "Gene dosage change of TPTE and BAGE2 and breakpoint analysis in Robertsonian Down syndrome.",
      "journal": "Journal of human genetics",
      "year": 2008,
      "pmid": "18074101",
      "doi": "10.1007/s10038-007-0229-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18074101/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:41881971",
      "type": "publication",
      "title": "TPTE, a testis-specific PTEN family member, drives spermatogenesis via PI(4,5)P_2_ synthesis.",
      "journal": "Cell death & disease",
      "year": 2026,
      "pmid": "41881971",
      "doi": "10.1038/s41419-026-08614-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41881971/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26350112",
      "type": "publication",
      "title": "Humoral immune responses of lung cancer patients against the Transmembrane Phosphatase with TEnsin homology (TPTE).",
      "journal": "Lung cancer (Amsterdam, Netherlands)",
      "year": 2015,
      "pmid": "26350112",
      "doi": "10.1016/j.lungcan.2015.07.012",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26350112/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38546751",
      "type": "publication",
      "title": "Overexpression of Transmembrane Phosphatase with Tensin homology (TPTE) in prostate cancer is clinically significant, suggesting its potential as a valuable biomarker.",
      "journal": "Journal of cancer research and clinical oncology",
      "year": 2024,
      "pmid": "38546751",
      "doi": "10.1007/s00432-024-05694-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38546751/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:38890171",
      "type": "publication",
      "title": "Expression of the tumor antigens NY-ESO-1, tyrosinase, MAGE-A3, and TPTE in pediatric and adult melanoma: a retrospective case control study.",
      "journal": "Virchows Archiv : an international journal of pathology",
      "year": 2024,
      "pmid": "38890171",
      "doi": "10.1007/s00428-024-03846-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38890171/",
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
