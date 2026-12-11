# CBL — evidence as a cancer driver

CBL encodes a RING-finger E3 ubiquitin ligase that terminates receptor tyrosine
kinase signalling by marking activated receptors for degradation. The received
calls disagree in an interesting and resolvable way: ONCO in some settings, TSG
in others. The literature says both descriptions are capturing the same biology
from different ends. CBL mutations
cluster in the RING finger and linker, destroy ligase activity, and thereby
*increase* downstream signalling — a loss-of-function lesion with a
gain-of-function phenotype ([PMID:20237427](https://pubmed.ncbi.nlm.nih.gov/20237427/),
[PMID:33512474](https://pubmed.ncbi.nlm.nih.gov/33512474/)). The caveat to put
at the top is one of setting rather than of mechanism: essentially all of this
evidence is myeloid, and an adult solid-tumour ONCO call with hotspot,
missense and amplification reporting is extrapolating from haematological
disease.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 6 of 33 entries reach the threshold, best 19 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 10 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon C384 q=0.0781; ClinVar pathogenic: 18 locus/loci (p.Y102, p.D359_K362, c.1096-4_1096-1del, c.1096-2A, ...) |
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
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — none (low confidence)

Six adult solid panels list CBL and most call it ONCO with hotspot, missense
and amplification flags. The solid-tumour literature does not support a driver
claim of any class. What exists is mechanism: c-Cbl ubiquitinates and degrades
EGFR, KDR and PD-L1, so manipulating it changes signalling in cell lines
([PMID:29364514](https://pubmed.ncbi.nlm.nih.gov/29364514/)), and a long tail
of microRNA and lncRNA papers report CBL as a downstream node. None of that is
a statement about recurrent somatic CBL alteration in patients.

Two traps are worth naming explicitly, because both inflate the apparent
evidence. First, the paralogues: a large fraction of "Cbl" cancer papers are
about CBLB or CBLC, including a paper titled *Loss of function Cbl-c mutations
in solid tumors* ([PMID:31260484](https://pubmed.ncbi.nlm.nih.gov/31260484/)),
which is a different gene. Second, MET: lung adenocarcinomas with MET exon 14
skipping lose the juxtamembrane CBL binding site, and such cases are sometimes
described as "altered CBL" signalling
([PMID:28835699](https://pubmed.ncbi.nlm.nih.gov/28835699/),
[PMID:31809977](https://pubmed.ncbi.nlm.nih.gov/31809977/)). The actionable
lesion there is in MET, and reporting it as a CBL event would mislead.

The class recorded is therefore `none` — reviewed, and the evidence supports no
driver role in this group.

### Haematological — onco, germline (high confidence)

This is where CBL is established, and where the ONCO/TSG split resolves. CBL
mutations in myeloid neoplasms cluster in the linker and RING finger, are
typically rendered homozygous by acquired uniparental disomy of 11q
([PMID:20237427](https://pubmed.ncbi.nlm.nih.gov/20237427/),
[PMID:24147083](https://pubmed.ncbi.nlm.nih.gov/24147083/)), and the resulting
protein has lost ligase activity while retaining adaptor function. The
phenotype is increased signalling: mutant CBL drives PI3K/AKT through enhanced
interaction with LYN and PIK3R1 ([PMID:33512474](https://pubmed.ncbi.nlm.nih.gov/33512474/)),
and the mutants transform in vivo ([PMID:28408421](https://pubmed.ncbi.nlm.nih.gov/28408421/)).
So the TSG call describes the mutation *type* correctly and the
*consequence* incorrectly; the ONCO call has it the other way round. Tyrosine
371 mutations have now been characterised in their own right
([PMID:42486998](https://pubmed.ncbi.nlm.nih.gov/42486998/)) and non-canonical
mutations define a distinct myeloid phenotype
([PMID:39755843](https://pubmed.ncbi.nlm.nih.gov/39755843/)).

The clinical weight is real: CBL mutation predicts inferior survival in advanced
systemic mastocytosis ([PMID:26628266](https://pubmed.ncbi.nlm.nih.gov/26628266/))
and resistance to JAK inhibitors in myelofibrosis
([PMID:32777067](https://pubmed.ncbi.nlm.nih.gov/32777067/)).

A germline class sits alongside this, not instead of it: heterozygous germline
CBL mutations cause a Noonan-syndrome-like disorder with a JMML predisposition
([PMID:20694012](https://pubmed.ncbi.nlm.nih.gov/20694012/),
[PMID:20619386](https://pubmed.ncbi.nlm.nih.gov/20619386/),
[PMID:25952305](https://pubmed.ncbi.nlm.nih.gov/25952305/)).

### Paediatric — onco, germline (high confidence)

The paediatric ONCO call with germline reporting is the best-matched
call in this batch, because the paediatric CBL story is specifically JMML. CBL
is a canonical JMML/paediatric-MDS gene
([PMID:20357823](https://pubmed.ncbi.nlm.nih.gov/20357823/)) and CBL syndrome
now has its own childhood cancer surveillance recommendations
([PMID:39196581](https://pubmed.ncbi.nlm.nih.gov/39196581/)). The two-hit
pattern — germline mutation, somatic 11q uniparental disomy — means a
tumour-only assay will frequently see a homozygous CBL variant that is
constitutional in origin, which is an argument for germline reporting rather
than against it.

The limit is worth stating plainly: CBL mutations are *not* frequent in
paediatric AML ([PMID:23025505](https://pubmed.ncbi.nlm.nih.gov/23025505/)), and
nothing supports CBL as a driver in paediatric solid tumours. Amplification
and deletion are also reported, neither of which has published support in any
setting.

## Events

### hotspot — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Gain-of-function c-CBL mutations with 11q uniparental disomy in myeloid neoplasms. ([PMID:20237427](https://pubmed.ncbi.nlm.nih.gov/20237427/))
- Molecular and clinical analysis of mutations affecting tyrosine 371. ([PMID:42486998](https://pubmed.ncbi.nlm.nih.gov/42486998/))
- Mutant CBL drives PI3K/AKT via LYN and PIK3R1. ([PMID:33512474](https://pubmed.ncbi.nlm.nih.gov/33512474/))

**Refuting**

- No adult solid-tumour cohort reports these codons recurrently; the hotspot is myeloid.

### missense — supporting (high)

Groups: adult_solid, haematological, paediatric

**Supporting**

- Mutations of c-Cbl in myeloid malignancies. ([PMID:26028666](https://pubmed.ncbi.nlm.nih.gov/26028666/))
- Modelling CBL activating mutations in vivo. ([PMID:28408421](https://pubmed.ncbi.nlm.nih.gov/28408421/))
- Mechanism of the activated phenotype. ([PMID:33512474](https://pubmed.ncbi.nlm.nih.gov/33512474/))

**Refuting**

- No solid-tumour series establishes recurrent driver missense in CBL.

### truncating — mixed (moderate)

Groups: adult_solid, haematological

**Supporting**

- Splice and truncating CBL variants are part of the myeloid mutation spectrum. ([PMID:26028666](https://pubmed.ncbi.nlm.nih.gov/26028666/))

**Refuting**

- The characterised oncogenic allele keeps its adaptor domains, so whole-protein loss is not equivalent to the modelled mutants. ([PMID:33512474](https://pubmed.ncbi.nlm.nih.gov/33512474/))

### disruption — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- none

**Refuting**

- KMT2A-CBL is a single case report, not a recurrent lesion. ([PMID:35933946](https://pubmed.ncbi.nlm.nih.gov/35933946/))

### amplification — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- none

**Refuting**

- The recurrent copy-number event at CBL is copy-neutral 11q uniparental disomy. ([PMID:20237427](https://pubmed.ncbi.nlm.nih.gov/20237427/))
- Chromosome 11 aberrations target CBL by UPD and deletion patterns, not amplification. ([PMID:24147083](https://pubmed.ncbi.nlm.nih.gov/24147083/))

### deletion — untested (low)

Groups: adult_solid, haematological, paediatric

**Supporting**

- none

**Refuting**

- Complex chromosome 11 aberrations target the CBL region, but the driver mechanism described is UPD. ([PMID:24147083](https://pubmed.ncbi.nlm.nih.gov/24147083/))

### germline — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Germline CBL mutations cause developmental abnormalities and predispose to JMML. ([PMID:20694012](https://pubmed.ncbi.nlm.nih.gov/20694012/))
- Heterozygous germline CBL mutations cause a Noonan-syndrome-like phenotype. ([PMID:20619386](https://pubmed.ncbi.nlm.nih.gov/20619386/))
- Molecular diversity and phenotypic spectrum of germline CBL mutations. ([PMID:25952305](https://pubmed.ncbi.nlm.nih.gov/25952305/))

**Refuting**

- No germline CBL contribution to adult solid tumour risk has been demonstrated.

### expression — untested (low)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- CBL expression work in solid tumours is cell-line mechanism, for example EGFR and PD-L1 degradation. ([PMID:29364514](https://pubmed.ncbi.nlm.nih.gov/29364514/))

### splice_junction — untested (low)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- Splice-site CBL mutations exist in myeloid disease but novel-junction reporting has not been evaluated for this gene. ([PMID:26028666](https://pubmed.ncbi.nlm.nih.gov/26028666/))

## Sources

Resolved through PubMed on 2026-12-08. Databases were read on the same date; their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Germline CBL mutations cause developmental abnormalities and predispose to juvenile myelomonocytic leukemia. *Nature genetics* | 2010 | [PMID:20694012](https://pubmed.ncbi.nlm.nih.gov/20694012/) · [doi](https://doi.org/10.1038/ng.641) |
| 2 | Heterozygous germline mutations in the CBL tumor-suppressor gene cause a Noonan syndrome-like phenotype. *American journal of human genetics* | 2010 | [PMID:20619386](https://pubmed.ncbi.nlm.nih.gov/20619386/) · [doi](https://doi.org/10.1016/j.ajhg.2010.06.015) |
| 3 | Molecular Diversity and Associated Phenotypic Spectrum of Germline CBL Mutations. *Human mutation* | 2015 | [PMID:25952305](https://pubmed.ncbi.nlm.nih.gov/25952305/) · [doi](https://doi.org/10.1002/humu.22809) |
| 4 | CBL mutations in juvenile myelomonocytic leukemia and pediatric myelodysplastic syndrome. *Leukemia* | 2010 | [PMID:20357823](https://pubmed.ncbi.nlm.nih.gov/20357823/) · [doi](https://doi.org/10.1038/leu.2010.49) |
| 5 | Update on Pediatric Cancer Surveillance Recommendations for Patients with Neurofibromatosis Type 1, Noonan Syndrome, CBL Syndrome, Costello Syndrome, and Related RASopathies. *Clinical cancer research : an official journal of the American Association for Cancer Research* | 2024 | [PMID:39196581](https://pubmed.ncbi.nlm.nih.gov/39196581/) · [doi](https://doi.org/10.1158/1078-0432.CCR-24-1611) |
| 6 | CBL mutations do not frequently occur in paediatric acute myeloid leukaemia. *British journal of haematology* | 2012 | [PMID:23025505](https://pubmed.ncbi.nlm.nih.gov/23025505/) · [doi](https://doi.org/10.1111/bjh.12068) |
| 7 | Gain-of-function c-CBL mutations associated with uniparental disomy of 11q in myeloid neoplasms. *Cell cycle (Georgetown, Tex.)* | 2010 | [PMID:20237427](https://pubmed.ncbi.nlm.nih.gov/20237427/) · [doi](https://doi.org/10.4161/cc.9.6.11034) |
| 8 | Complex patterns of chromosome 11 aberrations in myeloid malignancies target CBL, MLL, DDB1 and LMO2. *PloS one* | 2013 | [PMID:24147083](https://pubmed.ncbi.nlm.nih.gov/24147083/) · [doi](https://doi.org/10.1371/journal.pone.0077819) |
| 9 | CBL mutations drive PI3K/AKT signaling via increased interaction with LYN and PIK3R1. *Blood* | 2021 | [PMID:33512474](https://pubmed.ncbi.nlm.nih.gov/33512474/) · [doi](https://doi.org/10.1182/blood.2020006528) |
| 10 | Modeling CBL activating mutations in vivo. *Blood* | 2017 | [PMID:28408421](https://pubmed.ncbi.nlm.nih.gov/28408421/) · [doi](https://doi.org/10.1182/blood-2017-03-770222) |
| 11 | Mutations of c-Cbl in myeloid malignancies. *Oncotarget* | 2015 | [PMID:26028666](https://pubmed.ncbi.nlm.nih.gov/26028666/) · [doi](https://doi.org/10.18632/oncotarget.3986) |
| 12 | Molecular and clinical analyses of c-CBL mutations affecting tyrosine 371 in myelodysplastic and proliferative disorders. *Leukemia* | 2026 | [PMID:42486998](https://pubmed.ncbi.nlm.nih.gov/42486998/) · [doi](https://doi.org/10.1038/s41375-026-03072-4) |
| 13 | Non canonical c-CBL mutations define a specific phenotype of myeloid neoplasia. *Leukemia* | 2025 | [PMID:39755843](https://pubmed.ncbi.nlm.nih.gov/39755843/) · [doi](https://doi.org/10.1038/s41375-024-02429-x) |
| 14 | ASXL1 and CBL mutations are independently predictive of inferior survival in advanced systemic mastocytosis. *British journal of haematology* | 2016 | [PMID:26628266](https://pubmed.ncbi.nlm.nih.gov/26628266/) · [doi](https://doi.org/10.1111/bjh.13865) |
| 15 | RAS/CBL mutations predict resistance to JAK inhibitors in myelofibrosis and are associated with poor prognostic features. *Blood advances* | 2020 | [PMID:32777067](https://pubmed.ncbi.nlm.nih.gov/32777067/) · [doi](https://doi.org/10.1182/bloodadvances.2020002175) |
| 16 | KMT2A-CBL fusion in rapidly progressive myeloid disorder. *Cancer genetics* | 2022 | [PMID:35933946](https://pubmed.ncbi.nlm.nih.gov/35933946/) · [doi](https://doi.org/10.1016/j.cancergen.2022.07.005) |
| 17 | Loss of function Cbl-c mutations in solid tumors. *PloS one* | 2019 | [PMID:31260484](https://pubmed.ncbi.nlm.nih.gov/31260484/) · [doi](https://doi.org/10.1371/journal.pone.0219143) |
| 18 | Clinical response to crizotinib and emergence of resistance in lung adenocarcinoma harboring a MET c-Cbl binding site mutation. *Lung cancer (Amsterdam, Netherlands)* | 2020 | [PMID:31809977](https://pubmed.ncbi.nlm.nih.gov/31809977/) · [doi](https://doi.org/10.1016/j.lungcan.2019.11.020) |
| 19 | Differential responsiveness of MET inhibition in non-small-cell lung cancer with altered CBL. *Scientific reports* | 2017 | [PMID:28835699](https://pubmed.ncbi.nlm.nih.gov/28835699/) · [doi](https://doi.org/10.1038/s41598-017-09078-4) |
| 20 | E3 ubiquitin ligases Cbl-b and c-Cbl downregulate PD-L1 in EGFR wild-type non-small cell lung cancer. *FEBS letters* | 2018 | [PMID:29364514](https://pubmed.ncbi.nlm.nih.gov/29364514/) · [doi](https://doi.org/10.1002/1873-3468.12985) |
| 21 | COSMIC Cancer Gene Census — CBL | — | [link](https://cancer.sanger.ac.uk/census) |
| 22 | IntOGen Compendium of Cancer Genes — CBL | — | [link](https://www.intogen.org/search?gene=CBL) |
| 23 | OncoKB gene page — CBL | — | [link](https://www.oncokb.org/gene/CBL) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CBL",
  "hgnc_id": "HGNC:1541",
  "aliases": [
    "C-CBL",
    "CBL2",
    "FRA11B",
    "NSLL",
    "RNF55"
  ],
  "aliases_source": "NCBI Gene GeneID:867, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "CBL is an established driver in myeloid disease, where RING-finger and linker mutations with 11q acquired uniparental disomy abolish E3 ubiquitin-ligase activity and act as gain of function on receptor tyrosine kinase signalling, and an established germline predisposition gene for CBL syndrome and juvenile myelomonocytic leukaemia; in adult solid tumours the published work is mechanistic and expression-based, with no cohort calling CBL a driver.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Searching CBL with lung, carcinoma, solid tumour, amplification and passenger terms returned mechanism and expression studies only — EGFR and PD-L1 ubiquitination, MET degradation, microRNA axes — and no cohort nominating CBL as a solid-tumour driver. Two read-across traps make this literature look larger than it is: most hits are about the paralogues CBLB and CBLC (for example PMID:31260484, which is Cbl-c and not CBL), and MET exon 14 skipping removes the CBL binding site on MET, which is a MET lesion rather than a CBL one (PMID:31809977)."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "juvenile myelomonocytic leukaemia",
        "chronic myelomonocytic leukaemia",
        "myelodysplastic syndrome",
        "myeloproliferative neoplasms",
        "systemic mastocytosis"
      ],
      "note": "Somatic RING-finger and linker mutations, usually homozygous through 11q acquired uniparental disomy, abolish ligase activity and behave as gain of function on PI3K/AKT and LYN signalling (PMID:20237427, PMID:33512474, PMID:42486998), and carry prognostic weight in advanced systemic mastocytosis (PMID:26628266) and myelofibrosis (PMID:32777067). The germline class is separate and equally solid: heterozygous CBL mutations cause a Noonan-like developmental syndrome with a strong JMML predisposition (PMID:20694012, PMID:20619386), which is why a tumour-only truncating call here risks reporting a constitutional variant."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco",
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "juvenile myelomonocytic leukaemia",
        "CBL syndrome"
      ],
      "note": "CBL is one of the canonical JMML predisposition genes, with germline mutation plus somatic 11q uniparental disomy as the usual two-hit mechanism (PMID:20694012, PMID:20357823), and childhood cancer surveillance guidance treats CBL syndrome as a defined entity (PMID:39196581). The important negative is that CBL mutations are *not* frequent in paediatric AML (PMID:23025505), so paediatric reporting should be read as JMML/MDS-specific rather than as a general paediatric myeloid claim."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:20237427",
        "PMID:42486998",
        "PMID:33512474"
      ],
      "refuting": [],
      "note": "RING-finger and linker codons, including tyrosine 371, are genuine recurrent hotspots in myeloid neoplasms with functional characterisation behind them. The restriction is setting: these hotspots were defined in myeloid disease and no solid-tumour cohort reports them recurrently."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:26028666",
        "PMID:28408421",
        "PMID:33512474"
      ],
      "refuting": [],
      "note": "Missense is the dominant CBL mutation class in myeloid malignancy and in germline CBL syndrome, with in vivo modelling confirming transformation. Confidence is high for haematological disease and does not transfer to adult solid tumours."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "haematological"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:26028666"
      ],
      "refuting": [
        "PMID:33512474"
      ],
      "note": "Truncating and splice variants affecting the RING finger do occur in myeloid disease, so the flag is not empty. The mechanistic caveat is that the oncogenic CBL allele retains its adaptor domains while losing ligase activity, so a variant that removes the whole protein is not obviously equivalent to the characterised mutants."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "A KMT2A-CBL fusion has been reported in a rapidly progressive myeloid disorder (PMID:35933946), but as a single case rather than a recurrent lesion. No cohort supports reporting CBL structural disruption as a driver event."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:20237427",
        "PMID:24147083"
      ],
      "note": "Six panels ask for CBL amplification and no publication supports it. The recurrent copy-number event at the CBL locus is the opposite: 11q acquired uniparental disomy, a copy-neutral change that renders a mutant allele homozygous, which an amplification caller will not see and should not report as gain."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "haematological",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Chromosome 11 aberrations in myeloid malignancy do target the CBL region (PMID:24147083), but the characterised mechanism is uniparental disomy rather than focal deletion. No cohort reports CBL deletion as a driver."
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
        "PMID:20694012",
        "PMID:20619386",
        "PMID:25952305"
      ],
      "refuting": [],
      "note": "Heterozygous germline CBL mutations cause a Noonan-like developmental syndrome predisposing to juvenile myelomonocytic leukaemia, with a characterised phenotypic spectrum. This is one of the strongest claims in the file and applies to the haematological and paediatric groups, not to adult solid tumours."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Solid-tumour CBL expression papers are cell-line mechanism studies with no cohort establishing that an expression change is a driver event."
    },
    {
      "event": "splice_junction",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Splice-site CBL mutations are described in myeloid disease (PMID:26028666), but no study has tested novel splice junction detection as a reporting criterion for this gene."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 6 of 33 entries reach the threshold, best 19 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 10 supporting entries",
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
      "detail": "cancerhotspots v2: codon C384 q=0.0781; ClinVar pathogenic: 18 locus/loci (p.Y102, p.D359_K362, c.1096-4_1096-1del, c.1096-2A, ...)",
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
      "id": "PMID:20694012",
      "type": "publication",
      "title": "Germline CBL mutations cause developmental abnormalities and predispose to juvenile myelomonocytic leukemia.",
      "journal": "Nature genetics",
      "year": 2010,
      "pmid": "20694012",
      "doi": "10.1038/ng.641",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20694012/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20619386",
      "type": "publication",
      "title": "Heterozygous germline mutations in the CBL tumor-suppressor gene cause a Noonan syndrome-like phenotype.",
      "journal": "American journal of human genetics",
      "year": 2010,
      "pmid": "20619386",
      "doi": "10.1016/j.ajhg.2010.06.015",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20619386/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25952305",
      "type": "publication",
      "title": "Molecular Diversity and Associated Phenotypic Spectrum of Germline CBL Mutations.",
      "journal": "Human mutation",
      "year": 2015,
      "pmid": "25952305",
      "doi": "10.1002/humu.22809",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25952305/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20357823",
      "type": "publication",
      "title": "CBL mutations in juvenile myelomonocytic leukemia and pediatric myelodysplastic syndrome.",
      "journal": "Leukemia",
      "year": 2010,
      "pmid": "20357823",
      "doi": "10.1038/leu.2010.49",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20357823/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39196581",
      "type": "publication",
      "title": "Update on Pediatric Cancer Surveillance Recommendations for Patients with Neurofibromatosis Type 1, Noonan Syndrome, CBL Syndrome, Costello Syndrome, and Related RASopathies.",
      "journal": "Clinical cancer research : an official journal of the American Association for Cancer Research",
      "year": 2024,
      "pmid": "39196581",
      "doi": "10.1158/1078-0432.CCR-24-1611",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39196581/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23025505",
      "type": "publication",
      "title": "CBL mutations do not frequently occur in paediatric acute myeloid leukaemia.",
      "journal": "British journal of haematology",
      "year": 2012,
      "pmid": "23025505",
      "doi": "10.1111/bjh.12068",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23025505/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20237427",
      "type": "publication",
      "title": "Gain-of-function c-CBL mutations associated with uniparental disomy of 11q in myeloid neoplasms.",
      "journal": "Cell cycle (Georgetown, Tex.)",
      "year": 2010,
      "pmid": "20237427",
      "doi": "10.4161/cc.9.6.11034",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20237427/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24147083",
      "type": "publication",
      "title": "Complex patterns of chromosome 11 aberrations in myeloid malignancies target CBL, MLL, DDB1 and LMO2.",
      "journal": "PloS one",
      "year": 2013,
      "pmid": "24147083",
      "doi": "10.1371/journal.pone.0077819",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24147083/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33512474",
      "type": "publication",
      "title": "CBL mutations drive PI3K/AKT signaling via increased interaction with LYN and PIK3R1.",
      "journal": "Blood",
      "year": 2021,
      "pmid": "33512474",
      "doi": "10.1182/blood.2020006528",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33512474/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28408421",
      "type": "publication",
      "title": "Modeling CBL activating mutations in vivo.",
      "journal": "Blood",
      "year": 2017,
      "pmid": "28408421",
      "doi": "10.1182/blood-2017-03-770222",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28408421/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26028666",
      "type": "publication",
      "title": "Mutations of c-Cbl in myeloid malignancies.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "26028666",
      "doi": "10.18632/oncotarget.3986",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26028666/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42486998",
      "type": "publication",
      "title": "Molecular and clinical analyses of c-CBL mutations affecting tyrosine 371 in myelodysplastic and proliferative disorders.",
      "journal": "Leukemia",
      "year": 2026,
      "pmid": "42486998",
      "doi": "10.1038/s41375-026-03072-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42486998/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39755843",
      "type": "publication",
      "title": "Non canonical c-CBL mutations define a specific phenotype of myeloid neoplasia.",
      "journal": "Leukemia",
      "year": 2025,
      "pmid": "39755843",
      "doi": "10.1038/s41375-024-02429-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39755843/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26628266",
      "type": "publication",
      "title": "ASXL1 and CBL mutations are independently predictive of inferior survival in advanced systemic mastocytosis.",
      "journal": "British journal of haematology",
      "year": 2016,
      "pmid": "26628266",
      "doi": "10.1111/bjh.13865",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26628266/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32777067",
      "type": "publication",
      "title": "RAS/CBL mutations predict resistance to JAK inhibitors in myelofibrosis and are associated with poor prognostic features.",
      "journal": "Blood advances",
      "year": 2020,
      "pmid": "32777067",
      "doi": "10.1182/bloodadvances.2020002175",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32777067/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35933946",
      "type": "publication",
      "title": "KMT2A-CBL fusion in rapidly progressive myeloid disorder.",
      "journal": "Cancer genetics",
      "year": 2022,
      "pmid": "35933946",
      "doi": "10.1016/j.cancergen.2022.07.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35933946/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31260484",
      "type": "publication",
      "title": "Loss of function Cbl-c mutations in solid tumors.",
      "journal": "PloS one",
      "year": 2019,
      "pmid": "31260484",
      "doi": "10.1371/journal.pone.0219143",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31260484/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31809977",
      "type": "publication",
      "title": "Clinical response to crizotinib and emergence of resistance in lung adenocarcinoma harboring a MET c-Cbl binding site mutation.",
      "journal": "Lung cancer (Amsterdam, Netherlands)",
      "year": 2020,
      "pmid": "31809977",
      "doi": "10.1016/j.lungcan.2019.11.020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31809977/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28835699",
      "type": "publication",
      "title": "Differential responsiveness of MET inhibition in non-small-cell lung cancer with altered CBL.",
      "journal": "Scientific reports",
      "year": 2017,
      "pmid": "28835699",
      "doi": "10.1038/s41598-017-09078-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28835699/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29364514",
      "type": "publication",
      "title": "E3 ubiquitin ligases Cbl-b and c-Cbl downregulate PD-L1 in EGFR wild-type non-small cell lung cancer.",
      "journal": "FEBS letters",
      "year": 2018,
      "pmid": "29364514",
      "doi": "10.1002/1873-3468.12985",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29364514/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "CGC",
      "type": "database",
      "title": "COSMIC Cancer Gene Census — CBL",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://cancer.sanger.ac.uk/census",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "INTOGEN",
      "type": "database",
      "title": "IntOGen Compendium of Cancer Genes — CBL",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.intogen.org/search?gene=CBL",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "ONCOKB",
      "type": "database",
      "title": "OncoKB gene page — CBL",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/CBL",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
