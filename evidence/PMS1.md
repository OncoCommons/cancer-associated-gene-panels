# PMS1 — evidence as a cancer driver

PMS1 is the MutL homologue that gets carried along by the Lynch syndrome literature
because of its name and its 1994 debut, and it is the clearest wrong-call in this set.
Six panels list it as a tumour suppressor and switch on loss-of-function reporting —
nonsense, splice, structural disruption and homozygous deletion — across adult solid
tumours and paediatric cancers. **ClinGen classifies the PMS1–Lynch syndrome
gene–disease relationship as `Refuted`** (SOP9, classified 2023-12-20), the same
framework that calls PMS2 `Definitive`. The original HNPCC kindred was re-examined and
found to carry a large hMSH2 deletion, with the PMS1 variant present in only one of the
two affected members ([PMID:11691795](https://pubmed.ncbi.nlm.nih.gov/11691795/)).
Worse for the panel's framing, the one mechanism with experimental support runs the
other way: specific **missense** changes in PMS1 act as a *dominant* mutator, with the
mutant MLH1–PMS1 complex forming a roadblock on DNA that blocks mismatch repair
([PMID:33303966](https://pubmed.ncbi.nlm.nih.gov/33303966/)). Deleting the gene does
not do that — PMS1 is a non-essential accessory factor and its loss alone does not
produce a repair defect ([PMID:24811092](https://pubmed.ncbi.nlm.nih.gov/24811092/),
[PMID:10542278](https://pubmed.ncbi.nlm.nih.gov/10542278/)). The panels flag the
event classes with no support and, in the paediatric panel, omit the one with support.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-09

*Verdict kept at `mixed-signals` on 2026-12-09* after re-testing against the rule that curated sources set the verdict. Six of them carry PMS1 — NCG as a known driver, OncoKB as a TSG, CPSR, both MSK panels and Illumina TSO500 — and that would normally make it `established`. It does not here, because **ClinGen formally classifies the PMS1–Lynch syndrome gene–disease relationship as `Refuted`**, which is exactly the curated conflict `mixed-signals` now exists for. The six listings are very largely downstream of the same 1994 kindred that was later reassigned to an hMSH2 deletion.

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 3 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | absent | — | — |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — TSG not supported, low confidence

PMS1 heterodimerises with MLH1 to form hMutLβ, but recombinant hMutLβ **failed** to
complement mismatch-repair-deficient extracts in vitro under conditions where hMutLα
(MLH1–PMS2) fully complemented
([PMID:10542278](https://pubmed.ncbi.nlm.nih.gov/10542278/)). The yeast orthologue —
and the phylogeny matters here, see the nomenclature note below — behaves as a
non-essential accessory factor: deleting it raised mutation rates only *synergistically*
with loss of Msh6 or reduced Pms1, not on its own
([PMID:24811092](https://pubmed.ncbi.nlm.nih.gov/24811092/)). A gene whose complete
loss does not break mismatch repair is a poor candidate for a loss-of-function driver.

The class below is recorded as `tsg` to mirror the panels, at `low` confidence, so that
the gap between the panel call and the evidence is visible rather than hidden; the
retrieved literature supports neither a somatic TSG role nor, as written, any somatic
driver role.

CIViC holds a gene record for PMS1 (gene 4363) with **zero curated variants**, read
2026-12-04.

### Haematological — not reviewed

No panel in this repository lists PMS1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PMS1 has no haematological role.

### Paediatric — TSG not supported, low confidence; the claim is also untested in this setting

Paediatric reporting carries the adult TSG call into childhood cancers and flags truncating,
disruption and deletion. No paediatric cohort retrieved in this review implicates PMS1
in any childhood tumour. Constitutional mismatch repair deficiency, the paediatric
MMR syndrome, is a biallelic disease of MLH1, MSH2, MSH6 and PMS2; PMS1 is not part of
that gene set in anything retrieved here. This is a carried-over adult call, and the
adult call is itself refuted.

### Haematological — not claimed by any panel

No panel lists PMS1 for haematological disease.

## Events

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting**

- None. No recurrent PMS1 codon is reported in any retrieved publication.

**Refuting**

- Nothing addresses it directly. Note the event is reported under one competing adult
  classification only; the four adult solid revisions do not report it, which is an
  inconsistency on a gene they all call TSG.

### missense — mixed (moderate)

Groups: adult_solid

**Supporting**

- Specific missense changes in the MutL homologue MLH2 confer a *dominant* mutator
  phenotype in yeast, elevating frameshift mutation rates, and the authors show that
  the homologous mutation in human **hPMS1** also produces a dominant mutator
  phenotype; the proposed mechanism is a mutant MLH1–PMS1 complex acting as a roadblock
  on DNA that prevents repair
  ([PMID:33303966](https://pubmed.ncbi.nlm.nih.gov/33303966/)). This is the only
  experimental result retrieved that connects a PMS1 sequence change to a cancer-relevant
  phenotype, and it is explicitly **not** loss of function.

**Refuting**

- Eighty-four HNPCC and HNPCC-like kindreds without mutations in the other MMR genes
  were screened for germline hPMS1 and hPMS2 mutations: no clear-cut pathogenic
  mutations were found, and the kindred in which the original hPMS1 mutation was
  reported was shown to carry a large hMSH2 deletion, with the hPMS1 variant present in
  only one of the two affected individuals
  ([PMID:11691795](https://pubmed.ncbi.nlm.nih.gov/11691795/)).
- ClinGen classifies PMS1–Lynch syndrome as **Refuted**
  ([ClinGen gene–disease validity](https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_7aa5e58f-5778-4b62-9279-a3da77ca79c0-2023-12-20T180000.000Z),
  read 2026-12-04).

`mixed` because the two sides are about different things: the dominant-missense mutator
mechanism is real experimental work, and the refutation is of a *germline, Lynch,
loss-of-function* role. Neither establishes that a somatic PMS1 missense call in a
tumour report means anything clinically.

### truncating — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- The 1994 report that put PMS1 on these panels: hPMS1 and hPMS2 were described as
  mutated in the germline of HNPCC patients
  ([PMID:8072530](https://pubmed.ncbi.nlm.nih.gov/8072530/)). This is the origin of
  the claim and it has since been withdrawn by the evidence below; it is listed here
  for provenance, not as current support.

**Refuting**

- The original kindred's disease tracked to an hMSH2 deletion, and no hPMS1 mutation
  segregated in 84 HNPCC families
  ([PMID:11691795](https://pubmed.ncbi.nlm.nih.gov/11691795/)).
- hMutLβ (MLH1–PMS1) had no detectable mismatch-repair activity in vitro
  ([PMID:10542278](https://pubmed.ncbi.nlm.nih.gov/10542278/)), so abolishing it has no
  established repair consequence.
- The orthologue is a non-essential accessory factor whose deletion alone does not
  cause an MMR defect ([PMID:24811092](https://pubmed.ncbi.nlm.nih.gov/24811092/)).
- ClinGen: PMS1–Lynch syndrome **Refuted**.

### disruption — refuting (low)

Groups: adult_solid, paediatric

**Supporting**

- None.

**Refuting**

- No publication tests PMS1 structural variants specifically; the direction is carried
  from the loss-of-function argument above — complete loss of PMS1 does not break
  mismatch repair ([PMID:24811092](https://pubmed.ncbi.nlm.nih.gov/24811092/),
  [PMID:10542278](https://pubmed.ncbi.nlm.nih.gov/10542278/)). Confidence is `low`
  precisely because the inference is mechanistic rather than from structural-variant data.

### deletion — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None. No homozygous PMS1 deletion is reported as a driver in any retrieved paper.

**Refuting**

- Deletion of the orthologue raised mutation rates only in combination with loss of
  Msh6 or reduced Pms1 (the human PMS2 orthologue), not on its own
  ([PMID:24811092](https://pubmed.ncbi.nlm.nih.gov/24811092/)).
- hMutLβ is dispensable for mismatch repair in vitro
  ([PMID:10542278](https://pubmed.ncbi.nlm.nih.gov/10542278/)).

## Sources

Resolved through PubMed on 2026-12-04. The ClinGen and CIViC records were read the same
day; their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Mutations of two PMS homologues in hereditary nonpolyposis colon cancer. *Nature* | 1994 | [PMID:8072530](https://pubmed.ncbi.nlm.nih.gov/8072530/) · [doi](https://doi.org/10.1038/371075a0) |
| 2 | The role of hPMS1 and hPMS2 in predisposing to colorectal cancer. *Cancer Res* | 2001 | [PMID:11691795](https://pubmed.ncbi.nlm.nih.gov/11691795/) |
| 3 | Identification of hMutLbeta, a heterodimer of hMLH1 and hPMS1. *J Biol Chem* | 1999 | [PMID:10542278](https://pubmed.ncbi.nlm.nih.gov/10542278/) · [doi](https://doi.org/10.1074/jbc.274.45.32368) |
| 4 | Identification of MLH2/hPMS1 dominant mutations that prevent DNA mismatch repair function. *Commun Biol* | 2020 | [PMID:33303966](https://pubmed.ncbi.nlm.nih.gov/33303966/) · [doi](https://doi.org/10.1038/s42003-020-01481-4) |
| 5 | Mlh2 is an accessory factor for DNA mismatch repair in Saccharomyces cerevisiae. *PLoS Genet* | 2014 | [PMID:24811092](https://pubmed.ncbi.nlm.nih.gov/24811092/) · [doi](https://doi.org/10.1371/journal.pgen.1004327) |
| 6 | Cloning, characterization and chromosomal assignment of the human genes homologous to yeast PMS1, a member of mismatch repair genes. *Biochem Biophys Res Commun* | 1994 | [PMID:7980603](https://pubmed.ncbi.nlm.nih.gov/7980603/) · [doi](https://doi.org/10.1006/bbrc.1994.2598) |
| 7 | Structure of the MutLα C-terminal domain reveals how Mlh1 contributes to Pms1 endonuclease site. *Nat Struct Mol Biol* | 2013 | [PMID:23435383](https://pubmed.ncbi.nlm.nih.gov/23435383/) · [doi](https://doi.org/10.1038/nsmb.2511) |
| 8 | Analysis of the MLH1, MLH2, MLH6, PMS2 genes and their correlations with clinical data in rectal mucinous adenocarcinoma. *Ann Ital Chir* | 2022 | [PMID:34807001](https://pubmed.ncbi.nlm.nih.gov/34807001/) |
| 9 | ClinGen gene–disease validity — PMS1 / Lynch syndrome (MONDO:0005835), AD, SOP9: **Refuted**, classified 2023-12-20 | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_7aa5e58f-5778-4b62-9279-a3da77ca79c0-2023-12-20T180000.000Z) |
| 10 | CIViC — PMS1 (gene 4363): 0 curated variants | — | [civicdb.org](https://civicdb.org/genes/4363) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PMS1",
  "hgnc_id": "HGNC:9121",
  "aliases": [
    "hPMS1",
    "MLH2",
    "PMSL1",
    "HNPCC3"
  ],
  "aliases_source": "NCBI Gene GeneID:5378 (otheraliases), read 2026-12-04; cross-checked against HGNC:9121 (alias_symbol MLH2, prev_symbol PMSL1)",
  "generated": "2026-12-09",
  "verdict": "mixed-signals",
  "summary": "ClinGen classifies PMS1-Lynch syndrome as Refuted: the original 1994 HNPCC kindred was shown to carry an hMSH2 deletion, and no PMS1 mutation segregated in 84 further families. The only mechanism with experimental support is a dominant missense roadblock on DNA (PMID:33303966), not loss of function — so the truncating, disruption and deletion flags all six panels set are the wrong event class, and the paediatric panel omits the only class with support.",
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
      "note": "Recorded as tsg to mirror the panels; the evidence does not support it. hMutLβ (MLH1-PMS1) has no detectable mismatch-repair activity in vitro (PMID:10542278) and the orthologue is a non-essential accessory factor whose deletion alone causes no repair defect (PMID:24811092), so complete loss of PMS1 is a poor candidate for a loss-of-function driver."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists PMS1 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that PMS1 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "A carried-over adult call. No paediatric cohort retrieved implicates PMS1 in any childhood tumour, and constitutional mismatch repair deficiency is a biallelic disease of MLH1, MSH2, MSH6 and PMS2 in everything retrieved here."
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
      "refuting": [],
      "note": "No recurrent PMS1 codon is published. Reported under one competing adult classification only; the four adult solid revisions leave it off, which is an inconsistency on a gene they all call TSG."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:33303966"
      ],
      "refuting": [
        "PMID:11691795",
        "CLINGEN:PMS1-lynch"
      ],
      "note": "Specific hPMS1 missense changes produce a dominant mutator phenotype, the mutant MLH1-PMS1 complex acting as a roadblock that prevents repair (PMID:33303966) — explicitly not loss of function. Against that, no pathogenic germline PMS1 mutation was found in 84 HNPCC kindreds (PMID:11691795) and ClinGen refutes the Lynch relationship. The two sides address different claims; neither shows that a somatic PMS1 missense call in a tumour report is clinically meaningful."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [
        "PMID:8072530"
      ],
      "refuting": [
        "PMID:11691795",
        "PMID:10542278",
        "PMID:24811092",
        "CLINGEN:PMS1-lynch"
      ],
      "note": "The 1994 origin paper (PMID:8072530) is listed for provenance only; it has been overturned. The original kindred's disease tracked to an hMSH2 deletion and no hPMS1 mutation segregated in 84 HNPCC families, hMutLβ has no mismatch-repair activity in vitro, the orthologue's deletion alone causes no MMR defect, and ClinGen calls the relationship Refuted."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:24811092",
        "PMID:10542278",
        "CLINGEN:PMS1-lynch"
      ],
      "note": "No publication tests PMS1 structural variants specifically; the direction is inferred from the loss-of-function argument, since complete loss of PMS1 does not break mismatch repair. Confidence is low because the inference is mechanistic rather than from structural-variant data."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:24811092",
        "PMID:10542278",
        "CLINGEN:PMS1-lynch"
      ],
      "note": "Deleting the orthologue raised mutation rates only synergistically with loss of Msh6 or reduced Pms1 (the human PMS2 orthologue), not on its own, and hMutLβ is dispensable for repair in vitro. No homozygous PMS1 deletion is reported as a driver in any retrieved paper."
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
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 3 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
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
      "detail": "the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry",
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
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:8072530",
      "type": "publication",
      "title": "Mutations of two PMS homologues in hereditary nonpolyposis colon cancer.",
      "journal": "Nature",
      "year": 1994,
      "pmid": "8072530",
      "doi": "10.1038/371075a0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8072530/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11691795",
      "type": "publication",
      "title": "The role of hPMS1 and hPMS2 in predisposing to colorectal cancer.",
      "journal": "Cancer research",
      "year": 2001,
      "pmid": "11691795",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11691795/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:10542278",
      "type": "publication",
      "title": "Identification of hMutLbeta, a heterodimer of hMLH1 and hPMS1.",
      "journal": "The Journal of biological chemistry",
      "year": 1999,
      "pmid": "10542278",
      "doi": "10.1074/jbc.274.45.32368",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10542278/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:33303966",
      "type": "publication",
      "title": "Identification of MLH2/hPMS1 dominant mutations that prevent DNA mismatch repair function.",
      "journal": "Communications biology",
      "year": 2020,
      "pmid": "33303966",
      "doi": "10.1038/s42003-020-01481-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33303966/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24811092",
      "type": "publication",
      "title": "Mlh2 is an accessory factor for DNA mismatch repair in Saccharomyces cerevisiae.",
      "journal": "PLoS genetics",
      "year": 2014,
      "pmid": "24811092",
      "doi": "10.1371/journal.pgen.1004327",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24811092/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:7980603",
      "type": "publication",
      "title": "Cloning, characterization and chromosomal assignment of the human genes homologous to yeast PMS1, a member of mismatch repair genes.",
      "journal": "Biochemical and biophysical research communications",
      "year": 1994,
      "pmid": "7980603",
      "doi": "10.1006/bbrc.1994.2598",
      "url": "https://pubmed.ncbi.nlm.nih.gov/7980603/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:23435383",
      "type": "publication",
      "title": "Structure of the MutLα C-terminal domain reveals how Mlh1 contributes to Pms1 endonuclease site.",
      "journal": "Nature structural & molecular biology",
      "year": 2013,
      "pmid": "23435383",
      "doi": "10.1038/nsmb.2511",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23435383/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:34807001",
      "type": "publication",
      "title": "Analysis of the MLH1, MLH2, MLH6, PMS2 genes and their correlations with clinical data in rectal mucinous adenocarcinoma.",
      "journal": "Annali italiani di chirurgia",
      "year": 2022,
      "pmid": "34807001",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34807001/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CLINGEN:PMS1-lynch",
      "type": "database",
      "title": "ClinGen gene-disease validity: PMS1 / Lynch syndrome (MONDO:0005835), autosomal dominant, SOP9 — Refuted, classified 2023-12-20",
      "journal": "ClinGen",
      "year": 2023,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_7aa5e58f-5778-4b62-9279-a3da77ca79c0-2023-12-20T180000.000Z",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CIVIC:4363",
      "type": "database",
      "title": "CIViC gene record for PMS1 (gene 4363): 0 curated variants",
      "journal": "CIViC",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/genes/4363",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
