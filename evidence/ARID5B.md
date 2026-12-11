# ARID5B — evidence as a cancer driver

ARID5B is an ARID-family DNA-binding transcription factor that partners the
histone demethylase PHF2. It is **not** a BAF or PBAF subunit, which makes it
the odd one out among the ARID genes on these panels and means nothing learned
about ARID1A, ARID1B or ARID2 transfers to it. Its cancer literature is large,
consistent and almost entirely about one thing: common germline variants at the
ARID5B locus are among the strongest and most replicated susceptibility signals
for childhood B-cell precursor acute lymphoblastic leukaemia, with a selective
effect on the high-hyperdiploid subtype. Two genome-wide association studies
found it independently in 2009, replication followed in at least two further
populations, a 26-study meta-analysis confirmed it, and the same variants carry
risk in adult-onset ALL. On the question this file actually answers — is
ARID5B cancer-associated — that is settled, and the verdict is `established`.
What is **not** established is anything the panels in this repository claim.
Seven adult-solid panels list ARID5B and between them assign ONCO, TSG *and*
germline while flagging hotspot, amplification and expression; no cohort
supports a somatic driver role for ARID5B in an adult solid tumour, and the one
functional solid-tumour study points in the tumour-suppressor direction, which
is the opposite of the ONCO call.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 1 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 7 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
| COSMIC CGC tier 1 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | absent | — | not in COSMIC CGC v99 per the OncoKB mirror |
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

### Adult solid tumours — no driver role found, low confidence

This is where the received calls and the literature disagree most sharply, and the disagreement is worth stating plainly. In adult solid tumours ARID5B is assigned ONCO in some settings and TSG in others, with `hotspot`, `amplification` and `expression` reporting switched on. A title search for ARID5B with carcinoma, tumour or cancer returns three papers in total. One is a mechanistic study in ovarian cancer showing that ARID5B and PHF2 are both **under**-expressed in tumour tissue and that the ARID5B–PHF2 complex suppresses epithelial–mesenchymal transition ([PMID:37948999](https://pubmed.ncbi.nlm.nih.gov/37948999/)) — tumour-suppressor behaviour, the opposite of ONCO. One is a circular-RNA study in prostate cancer in which ARID5B appears downstream of a miR-188-3p sponge rather than as a mutated driver ([PMID:35939970](https://pubmed.ncbi.nlm.nih.gov/35939970/)). One is a single-population case-control study of 180 colorectal cancer cases and 390 controls reporting an association with the germline SNP rs10740055, whose own authors state that a larger sample is needed ([PMID:34803080](https://pubmed.ncbi.nlm.nih.gov/34803080/)).

None of that establishes a somatic driver role, and a single small case-control association is not enough to record `germline` for adult solid tumours either. The honest class is `none`: the group was reviewed and the evidence supports no driver role here. ARID5B is a long gene expressed broadly, which is exactly the profile Lawrence *et al.* showed will reach statistical significance by artefact in large exome cohorts ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)); if the panels' ONCO/TSG calls derive from a statistical driver-detection method rather than from a specific publication, that is the first explanation a maintainer should rule out.

### Haematological — germline, high confidence

Two independent genome-wide association studies published back to back in 2009 identified ARID5B as a susceptibility locus for childhood acute lymphoblastic leukaemia. Treviño *et al.* found two ARID5B SNPs differing between ALL cases and non-ALL controls (rs10821936, P = 1.4 × 10⁻¹⁵, OR 1.91) that also distinguished B-hyperdiploid ALL from other subtypes and replicated in an independent cohort ([PMID:19684603](https://pubmed.ncbi.nlm.nih.gov/19684603/)). Papaemmanuil *et al.*, analysing 907 cases and 2,398 controls, independently identified 10q21.2/ARID5B (rs7089424, OR 1.65, P = 6.69 × 10⁻¹⁹) alongside IKZF1 and CEBPE, again with the effect selective for hyperdiploid B-cell precursor ALL ([PMID:19684604](https://pubmed.ncbi.nlm.nih.gov/19684604/)). Replication followed quickly in a French-Canadian cohort ([PMID:20460642](https://pubmed.ncbi.nlm.nih.gov/20460642/)) and in an independent Polish series of 398 cases and 731 controls ([PMID:21889209](https://pubmed.ncbi.nlm.nih.gov/21889209/)), and a meta-analysis of 26 studies confirmed the association across Caucasian and Asian populations with the strongest evidence in B-cell ALL ([PMID:31111395](https://pubmed.ncbi.nlm.nih.gov/31111395/)). The same germline variants are risk factors for **adult-onset** ALL in the GMALL study group's analysis ([PMID:24497567](https://pubmed.ncbi.nlm.nih.gov/24497567/)), which is why this row is scored as haematological rather than only paediatric. Multiple independent cohorts, uncontested in the field: this is what drives the whole-gene verdict.

A somatic signal is now emerging but is not yet established. Ragnarsson *et al.* examined 1,335 BCP-ALL cases and found somatic ARID5B deletions in 16 (1.2%), enriched in high hyperdiploidy (2.2% vs 0.4%, P = 0.002), with reduced ARID5B expression in deleted cases and 3.6% of hyperdiploid cases carrying some somatic ARID5B aberration ([PMID:38738968](https://pubmed.ncbi.nlm.nih.gov/38738968/)). That is one study, at low frequency, and it is recorded below as an emerging rather than an established finding. Note also a negative result worth keeping: ARID5B polymorphisms were **not** convincingly associated with childhood acute *myeloblastic* leukaemia in the ESCALE study ([PMID:22922568](https://pubmed.ncbi.nlm.nih.gov/22922568/)), so the association is specific to lymphoblastic disease — a boundary on the claim, not a contradiction of it.

A GWAS susceptibility locus is a `germline` class and nothing else. It is not evidence that ARID5B is an oncogene or a somatic tumour suppressor, and it must not be read across into the somatic event flags.

### Paediatric — germline, high confidence

Childhood B-cell precursor ALL is both a haematological malignancy and a paediatric one, so the same evidence is recorded in both rows deliberately rather than being assigned to one and silently dropped from the other. The paediatric reading is if anything the primary one: Treviño and Papaemmanuil were both studies of childhood ALL ([PMID:19684603](https://pubmed.ncbi.nlm.nih.gov/19684603/), [PMID:19684604](https://pubmed.ncbi.nlm.nih.gov/19684604/)), the replications are of childhood ALL ([PMID:20460642](https://pubmed.ncbi.nlm.nih.gov/20460642/), [PMID:21889209](https://pubmed.ncbi.nlm.nih.gov/21889209/)), the meta-analysis is of childhood ALL ([PMID:31111395](https://pubmed.ncbi.nlm.nih.gov/31111395/)), and the somatic deletion work is in paediatric BCP-ALL ([PMID:38738968](https://pubmed.ncbi.nlm.nih.gov/38738968/)).

The paediatric call is `TSG`, with hotspot, missense, truncating, disruption and deletion reporting. Only `deletion` has any paediatric support, and that from a single 2024 study at 1.2% frequency. Hotspot and missense reporting has nothing behind it in any setting. If the intent was to capture the ALL susceptibility signal, germline reporting would be the one to use, and even then a common low-penetrance risk allele is not the kind of variant a somatic driver panel normally reports. This mismatch between the claim and the evidence is the main thing to look at.

## Events

### hotspot — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None.

**Refuting**

- No recurrent somatic ARID5B codon is described anywhere in the literature reviewed. The recurrent variants at this locus are common germline intronic SNPs, not somatic hotspots ([PMID:19684603](https://pubmed.ncbi.nlm.nih.gov/19684603/), [PMID:19684604](https://pubmed.ncbi.nlm.nih.gov/19684604/)).
- The one study that looked for somatic ARID5B events in a large ALL cohort found deletions, not point hotspots ([PMID:38738968](https://pubmed.ncbi.nlm.nih.gov/38738968/)).

### missense — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None.

**Refuting**

- None. No study reviewed addressed somatic ARID5B missense variants one way or the other; this is a genuine gap rather than a negative result.

### truncating — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None.

**Refuting**

- None found. Searched the ARID5B title literature and the MRF2/DESRT aliases; no cohort reports recurrent truncating ARID5B mutation in any tumour type.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None.

**Refuting**

- None. Ragnarsson *et al.* did identify additional somatic structural events involving ARID5B in hyperdiploid BCP-ALL by whole-genome and RNA sequencing, but reported them as part of a 3.6% aggregate rather than as a disruption statistic ([PMID:38738968](https://pubmed.ncbi.nlm.nih.gov/38738968/)).

### deletion — supporting (low)

Groups: adult_solid, paediatric

**Supporting**

- Somatic ARID5B deletions in 16/1,335 BCP-ALL (1.2%), enriched in high hyperdiploidy (2.2% vs 0.4%) and accompanied by reduced expression ([PMID:38738968](https://pubmed.ncbi.nlm.nih.gov/38738968/)).

**Refuting**

- Nothing against, but this is a single study at low frequency and in a paediatric leukaemia, not in the adult solid tumours where most of the panels sit.

### amplification — refuting (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- The only somatic copy-number event reported for ARID5B is **deletion** with loss of expression ([PMID:38738968](https://pubmed.ncbi.nlm.nih.gov/38738968/)), and the only solid-tumour functional study finds ARID5B under-expressed and growth-suppressive ([PMID:37948999](https://pubmed.ncbi.nlm.nih.gov/37948999/)). Amplification is the wrong direction.

### expression — mixed (low)

Groups: adult_solid

**Supporting**

- ARID5B expression is prognostically informative in ovarian cancer, where low expression associates with worse diagnosis and prognosis ([PMID:37948999](https://pubmed.ncbi.nlm.nih.gov/37948999/)).

**Refuting**

- The panels pair `expression` with an ONCO call, implying over-expression; the published direction is loss of expression ([PMID:37948999](https://pubmed.ncbi.nlm.nih.gov/37948999/), [PMID:38738968](https://pubmed.ncbi.nlm.nih.gov/38738968/)).

### germline — supporting (high)

Groups: adult_solid

**Supporting**

- Two independent 2009 GWAS identified ARID5B as a childhood ALL susceptibility locus, selective for hyperdiploid B-cell precursor ALL ([PMID:19684603](https://pubmed.ncbi.nlm.nih.gov/19684603/), [PMID:19684604](https://pubmed.ncbi.nlm.nih.gov/19684604/)), replicated in French-Canadian and Polish cohorts ([PMID:20460642](https://pubmed.ncbi.nlm.nih.gov/20460642/), [PMID:21889209](https://pubmed.ncbi.nlm.nih.gov/21889209/)) and in a 26-study meta-analysis ([PMID:31111395](https://pubmed.ncbi.nlm.nih.gov/31111395/)); the same variants are risk factors in adult-onset ALL ([PMID:24497567](https://pubmed.ncbi.nlm.nih.gov/24497567/)).

**Refuting**

- The disease is ALL, not an adult solid tumour, so the flag as set on the adult-solid panels is supported by evidence from a different disease group. The only adult-solid germline association found is a single 180-case colorectal study whose authors call for replication ([PMID:34803080](https://pubmed.ncbi.nlm.nih.gov/34803080/)), and ARID5B SNPs were not convincingly associated with childhood AML ([PMID:22922568](https://pubmed.ncbi.nlm.nih.gov/22922568/)).

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Germline genomic variants associated with childhood acute lymphoblastic leukemia. *Nat Genet* | 2009 | [PMID:19684603](https://pubmed.ncbi.nlm.nih.gov/19684603/) · [doi](https://doi.org/10.1038/ng.432) |
| 2 | Loci on 7p12.2, 10q21.2 and 14q11.2 are associated with risk of childhood acute lymphoblastic leukemia. *Nat Genet* | 2009 | [PMID:19684604](https://pubmed.ncbi.nlm.nih.gov/19684604/) · [doi](https://doi.org/10.1038/ng.430) |
| 3 | Replication analysis confirms the association of ARID5B with childhood B-cell acute lymphoblastic leukemia. *Haematologica* | 2010 | [PMID:20460642](https://pubmed.ncbi.nlm.nih.gov/20460642/) · [doi](https://doi.org/10.3324/haematol.2010.022459) |
| 4 | ARID5B gene polymorphisms and the risk of childhood acute lymphoblastic leukemia: a meta-analysis. *Int J Hematol* | 2019 | [PMID:31111395](https://pubmed.ncbi.nlm.nih.gov/31111395/) · [doi](https://doi.org/10.1007/s12185-019-02658-2) |
| 5 | Germline variants in IKZF1, ARID5B, and CEBPE as risk factors for adult-onset acute lymphoblastic leukemia: an analysis from the GMALL study group. *Haematologica* | 2014 | [PMID:24497567](https://pubmed.ncbi.nlm.nih.gov/24497567/) · [doi](https://doi.org/10.3324/haematol.2013.090720) |
| 6 | Constitutional and acquired genetic variants in ARID5B in pediatric B-cell precursor acute lymphoblastic leukemia. *Genes Chromosomes Cancer* | 2024 | [PMID:38738968](https://pubmed.ncbi.nlm.nih.gov/38738968/) · [doi](https://doi.org/10.1002/gcc.23242) |
| 7 | Are ARID5B and IKZF1 polymorphisms also associated with childhood acute myeloblastic leukemia: the ESCALE study (SFCE)? *Leukemia* | 2013 | [PMID:22922568](https://pubmed.ncbi.nlm.nih.gov/22922568/) · [doi](https://doi.org/10.1038/leu.2012.244) |
| 8 | ARID5B promoted the histone demethylation of SORBS2 and hampered the metastasis of ovarian cancer. *Pathol Res Pract* | 2023 | [PMID:37948999](https://pubmed.ncbi.nlm.nih.gov/37948999/) · [doi](https://doi.org/10.1016/j.prp.2023.154911) |
| 9 | Hsa_circ_0102485 inhibits the growth of cancer cells by regulating the miR-188-3p/ARID5B/AR axis in prostate carcinoma. *Pathol Res Pract* | 2022 | [PMID:35939970](https://pubmed.ncbi.nlm.nih.gov/35939970/) · [doi](https://doi.org/10.1016/j.prp.2022.154052) |
| 10 | Genetic association of ARID5B with the risk of colorectal cancer within Jammu and Kashmir, India. *Genes Genet Syst* | 2021 | [PMID:34803080](https://pubmed.ncbi.nlm.nih.gov/34803080/) · [doi](https://doi.org/10.1266/ggs.21-00010) |
| 11 | Associations of variations in the MRF2/ARID5B gene with susceptibility to type 2 diabetes in the Japanese population. *J Hum Genet* | 2012 | [PMID:22971728](https://pubmed.ncbi.nlm.nih.gov/22971728/) · [doi](https://doi.org/10.1038/jhg.2012.101) |
| 12 | Neonatal mortality and leanness in mice lacking the ARID transcription factor Mrf-2. *Biochem Biophys Res Commun* | 2003 | [PMID:14651970](https://pubmed.ncbi.nlm.nih.gov/14651970/) · [doi](https://doi.org/10.1016/j.bbrc.2003.11.026) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 14 | Role of 657del5 NBN mutation and 7p12.2 (IKZF1), 9p21 (CDKN2A), 10q21.2 (ARID5B) and 14q11.2 (CEBPE) variation and risk of childhood ALL in the Polish population. *Leuk Res* | 2011 | [PMID:21889209](https://pubmed.ncbi.nlm.nih.gov/21889209/) · [doi](https://doi.org/10.1016/j.leukres.2011.07.034) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ARID5B",
  "hgnc_id": "HGNC:17362",
  "aliases": [
    "DESRT",
    "MRF-2",
    "MRF2"
  ],
  "aliases_source": "NCBI Gene GeneID:84159, \"Also known as\" field, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ARID5B is an established cancer-associated gene through one route only: common germline variants at 10q21.2 are a replicated susceptibility signal for B-cell precursor ALL, found independently by two 2009 GWAS, replicated in further populations and confirmed by a 26-study meta-analysis. It is not a somatic driver in adult solid tumours, where the seven panels listing it assign ONCO and TSG simultaneously and the only functional study points the opposite way to ONCO.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "ovarian",
        "prostate",
        "colorectal"
      ],
      "note": "Reviewed and empty: three solid-tumour papers exist, none reports somatic ARID5B driver events, and the ovarian study finds the gene under-expressed and growth-suppressive, which contradicts the ONCO call seven panels make here."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "B-cell precursor acute lymphoblastic leukaemia",
        "high-hyperdiploid ALL",
        "adult-onset ALL"
      ],
      "note": "Two independent 2009 GWAS, replication in French-Canadian and Polish cohorts, a 26-study meta-analysis and an adult-onset ALL cohort make this a germline susceptibility locus; the association does not extend to childhood AML."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "childhood B-cell precursor acute lymphoblastic leukaemia"
      ],
      "note": "The same childhood-ALL evidence is recorded here deliberately rather than assigned to one group, with an emerging somatic deletion signal at 1.2% in hyperdiploid BCP-ALL; paediatric hotspot and missense reporting has nothing behind it."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:19684603",
        "PMID:19684604",
        "PMID:38738968"
      ],
      "note": "The recurrent variants at this locus are common germline intronic SNPs, not somatic hotspots. The one study that searched a large ALL cohort for somatic ARID5B events found deletions, not recurrent codons."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study reviewed addresses somatic ARID5B missense variants one way or the other. This is a genuine gap rather than a negative result."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Searched the ARID5B title literature and the MRF2 and DESRT aliases; no cohort reports recurrent truncating ARID5B mutation in any tumour type."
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
      "refuting": [
        "PMID:38738968"
      ],
      "note": "Somatic structural events involving ARID5B were seen in hyperdiploid BCP-ALL by whole-genome and RNA sequencing, but reported inside a 3.6% aggregate rather than as a disruption statistic. Nothing addresses disruption in adult solid tumours."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:38738968"
      ],
      "refuting": [],
      "note": "Somatic ARID5B deletions occur in 1.2% of BCP-ALL and 2.2% of high-hyperdiploid cases, with reduced expression in deleted cases. It is one study at low frequency, and it is in a paediatric leukaemia rather than the adult solid tumours where most of these panels sit."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:38738968",
        "PMID:37948999"
      ],
      "note": "The only somatic copy-number event reported for ARID5B is deletion with loss of expression, and the only solid-tumour functional study finds it under-expressed and growth-suppressive. Amplification is the wrong direction."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:37948999"
      ],
      "refuting": [
        "PMID:38738968"
      ],
      "note": "ARID5B expression is prognostically informative in ovarian cancer, so the flag fires on something real. But low expression is the adverse state, while the panels pair the flag with an ONCO call implying over-expression."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:19684603",
        "PMID:19684604",
        "PMID:20460642",
        "PMID:21889209",
        "PMID:31111395",
        "PMID:24497567"
      ],
      "refuting": [
        "PMID:34803080",
        "PMID:22922568"
      ],
      "note": "The germline association with B-cell precursor ALL is as well replicated as germline findings get. But the disease is ALL, not an adult solid tumour, so the flag as set on the adult-solid panels rests on evidence from a different disease group."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 1 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "in NCG as a CANDIDATE only -- 7 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:19684603",
      "type": "publication",
      "title": "Germline genomic variants associated with childhood acute lymphoblastic leukemia.",
      "journal": "Nature genetics",
      "year": 2009,
      "pmid": "19684603",
      "doi": "10.1038/ng.432",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19684603/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19684604",
      "type": "publication",
      "title": "Loci on 7p12.2, 10q21.2 and 14q11.2 are associated with risk of childhood acute lymphoblastic leukemia.",
      "journal": "Nature genetics",
      "year": 2009,
      "pmid": "19684604",
      "doi": "10.1038/ng.430",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19684604/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20460642",
      "type": "publication",
      "title": "Replication analysis confirms the association of ARID5B with childhood B-cell acute lymphoblastic leukemia.",
      "journal": "Haematologica",
      "year": 2010,
      "pmid": "20460642",
      "doi": "10.3324/haematol.2010.022459",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20460642/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:31111395",
      "type": "publication",
      "title": "ARID5B gene polymorphisms and the risk of childhood acute lymphoblastic leukemia: a meta-analysis.",
      "journal": "International journal of hematology",
      "year": 2019,
      "pmid": "31111395",
      "doi": "10.1007/s12185-019-02658-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31111395/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24497567",
      "type": "publication",
      "title": "Germline variants in IKZF1, ARID5B, and CEBPE as risk factors for adult-onset acute lymphoblastic leukemia: an analysis from the GMALL study group.",
      "journal": "Haematologica",
      "year": 2014,
      "pmid": "24497567",
      "doi": "10.3324/haematol.2013.090720",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24497567/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38738968",
      "type": "publication",
      "title": "Constitutional and acquired genetic variants in ARID5B in pediatric B-cell precursor acute lymphoblastic leukemia.",
      "journal": "Genes, chromosomes & cancer",
      "year": 2024,
      "pmid": "38738968",
      "doi": "10.1002/gcc.23242",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38738968/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22922568",
      "type": "publication",
      "title": "Are ARID5B and IKZF1 polymorphisms also associated with childhood acute myeloblastic leukemia: the ESCALE study (SFCE)?",
      "journal": "Leukemia",
      "year": 2013,
      "pmid": "22922568",
      "doi": "10.1038/leu.2012.244",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22922568/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:37948999",
      "type": "publication",
      "title": "ARID5B promoted the histone demethylation of SORBS2 and hampered the metastasis of ovarian cancer.",
      "journal": "Pathology, research and practice",
      "year": 2023,
      "pmid": "37948999",
      "doi": "10.1016/j.prp.2023.154911",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37948999/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35939970",
      "type": "publication",
      "title": "Hsa_circ_0102485 inhibits the growth of cancer cells by regulating the miR-188-3p/ARID5B/AR axis in prostate carcinoma.",
      "journal": "Pathology, research and practice",
      "year": 2022,
      "pmid": "35939970",
      "doi": "10.1016/j.prp.2022.154052",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35939970/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34803080",
      "type": "publication",
      "title": "Genetic association of ARID5B with the risk of colorectal cancer within Jammu and Kashmir, India.",
      "journal": "Genes & genetic systems",
      "year": 2021,
      "pmid": "34803080",
      "doi": "10.1266/ggs.21-00010",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34803080/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22971728",
      "type": "publication",
      "title": "Associations of variations in the MRF2/ARID5B gene with susceptibility to type 2 diabetes in the Japanese population.",
      "journal": "Journal of human genetics",
      "year": 2012,
      "pmid": "22971728",
      "doi": "10.1038/jhg.2012.101",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22971728/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:14651970",
      "type": "publication",
      "title": "Neonatal mortality and leanness in mice lacking the ARID transcription factor Mrf-2.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2003,
      "pmid": "14651970",
      "doi": "10.1016/j.bbrc.2003.11.026",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14651970/",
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
      "id": "PMID:21889209",
      "type": "publication",
      "title": "Role of 657del5 NBN mutation and 7p12.2 (IKZF1), 9p21 (CDKN2A), 10q21.2 (ARID5B) and 14q11.2 (CEBPE) variation and risk of childhood ALL in the Polish population.",
      "journal": "Leukemia research",
      "year": 2011,
      "pmid": "21889209",
      "doi": "10.1016/j.leukres.2011.07.034",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21889209/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
