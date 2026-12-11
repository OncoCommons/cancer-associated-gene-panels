# AKT2 — evidence as a cancer driver

AKT2 encodes one of the three AKT serine/threonine kinases, the central downstream effectors of PI3K signalling. Its credentials as an oncogene are old and solid, but they are credentials of one specific kind: AKT2 was discovered *because* it is amplified and overexpressed in ovarian and pancreatic carcinoma, and that is what thirty years of work supports. The oncogene call is right. What is much weaker is the mutation side. No AKT2 somatic hotspot is established: a purified-tumour study found no somatic kinase-domain AKT2 mutations in 65 ovarian tumours, a gastric series found low-frequency point mutations with explicitly no hotspot, and the one AKT2 variant that has been proved constitutively activating — E17K — is published in children with hypoinsulinaemic hypoglycaemia, not in cancer patients. The important caveat is therefore the split: amplification is well evidenced, hotspot reporting is not.

**Verdict:** `established` · **Reviewed:** 2026-12-02

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO | Oncogene; 6 of 27 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 7 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | absent | — | no entry in cacao.grch38.bed (all four entry kinds) |
| CPSR superpanel | absent | — | not in the membership table |
| COSMIC CGC tier 2 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | ONCO | Gene Type: ONCOGENE |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | listed | — | on the panel's gene list (via OncoKB list) |

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence)

AKT2 was identified as a putative oncogene on the strength of amplification: it was amplified and overexpressed in 2 of 8 ovarian carcinoma cell lines and 2 of 15 primary ovarian tumours, mapped to 19q13.1–q13.2, with the amplified sequences localised within homogeneously staining regions [PMID:1409633](https://pubmed.ncbi.nlm.nih.gov/1409633/). The pancreatic evidence came next and from independent groups: amplification in roughly 10% of pancreatic carcinomas with 30- and 50-fold amplification in PANC1 and ASPC1, and antisense knockdown markedly reducing tumorigenicity in nude mice and invasiveness in a rat tracheal xenotransplant assay [PMID:8622988](https://pubmed.ncbi.nlm.nih.gov/8622988/); amplification in 3 of 12 pancreatic cancer cell lines and 3 of 20 primary pancreatic cancers by an entirely separate restriction-landmark approach [PMID:8780719](https://pubmed.ncbi.nlm.nih.gov/8780719/); and amplification in 7 of 35 (20%) pancreatic ductal adenocarcinomas with concordant protein overexpression in 8 of 41 (20%) by immunohistochemistry [PMID:9496907](https://pubmed.ncbi.nlm.nih.gov/9496907/). A later FISH study on purified tumour cells found AKT2 amplified in 18.2% of high-grade ovarian serous carcinomas, with high-level amplification more frequent for AKT2 than for PIK3CA [PMID:16721043](https://pubmed.ncbi.nlm.nih.gov/16721043/). OncoKB carries AKT2 as ONCOGENE ([OncoKB, read 2026-12-02](https://www.oncokb.org/gene/AKT2)).

This is a clean oncogene call for the amplification/overexpression axis. It carries no therapeutic level: OncoKB records `highestSensitiveLevel` and `highestResistanceLevel` both empty for AKT2, so the gene is reportable as biology rather than as an actionable target.

### Haematological — not reviewed

No panel in this repository lists AKT2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that AKT2 has no haematological role.

### Paediatric — ONCO (low confidence)

No paediatric tumour study of AKT2 was found. An oncogene call in this group is a carry-over from the adult literature, and the relevant warning is quantitative: of 142 driver genes identified across 1,699 paediatric leukaemias and solid tumours, only 45% match those found in adult pan-cancer studies [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/). The paediatric AKT2 literature that does exist is developmental rather than oncological — de novo heterozygous and mosaic *AKT2* p.Glu17Lys in children with severe fasting hypoglycaemia and asymmetrical growth [PMID:21979934](https://pubmed.ncbi.nlm.nih.gov/21979934/), a second such case [PMID:24285683](https://pubmed.ncbi.nlm.nih.gov/24285683/), and a third presenting as MORFAN syndrome [PMID:26003998](https://pubmed.ncbi.nlm.nih.gov/26003998/). None of these children is reported to have developed a tumour. The class is recorded as `onco`, but the confidence is low and the basis is adult.

## Events

### amplification — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- AKT2, a putative oncogene encoding a member of a subfamily of protein-serine/threonine kinases, is amplified in human ovarian carcinomas *PNAS* 1992 — [PMID:1409633](https://pubmed.ncbi.nlm.nih.gov/1409633/)
- Amplification of AKT2 in human pancreatic cells and inhibition of AKT2 expression and tumorigenicity by antisense RNA *PNAS* 1996 — [PMID:8622988](https://pubmed.ncbi.nlm.nih.gov/8622988/)
- Isolation of DNA sequences amplified at chromosome 19q13.1-q13.2 including the AKT2 locus in human pancreatic cancer *BBRC* 1996 — [PMID:8780719](https://pubmed.ncbi.nlm.nih.gov/8780719/)
- Amplification and overexpression of the AKT2 oncogene in a subset of human pancreatic ductal adenocarcinomas *Molecular Carcinogenesis* 1998 — [PMID:9496907](https://pubmed.ncbi.nlm.nih.gov/9496907/)
- Sequence mutations and amplification of PIK3CA and AKT2 genes in purified ovarian serous neoplasms *Cancer Biology & Therapy* 2006 — [PMID:16721043](https://pubmed.ncbi.nlm.nih.gov/16721043/)

**Refuting**

- None found.

Four independent groups across two tumour types, with copy number, transcript, protein and functional knockdown all pointing the same way. The paediatric arm of this event is a carry-over — no paediatric cohort has tested it — but the adult evidence is as good as an amplification claim gets.

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- Amplification and overexpression of the AKT2 oncogene in a subset of human pancreatic ductal adenocarcinomas *Molecular Carcinogenesis* 1998 — [PMID:9496907](https://pubmed.ncbi.nlm.nih.gov/9496907/)
- Amplification of AKT2 in human pancreatic cells and inhibition of AKT2 expression and tumorigenicity by antisense RNA *PNAS* 1996 — [PMID:8622988](https://pubmed.ncbi.nlm.nih.gov/8622988/)

**Refuting**

- None found.

AKT2 protein overexpression by immunohistochemistry paralleled genomic amplification status in every case where both were measured, and reducing AKT2 expression by antisense reduced tumorigenicity and invasiveness. Moderate rather than high because the published overexpression is nearly always downstream of amplification; overexpression without amplification has not been separately validated as a driver event.

### missense — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- AKT1 and AKT2 mutations in lung cancer in a Japanese population *Molecular Medicine Reports* 2008 — [PMID:21479466](https://pubmed.ncbi.nlm.nih.gov/21479466/)
- MEK1 and AKT2 mutations in Japanese lung cancer *Journal of Thoracic Oncology* 2010 — [PMID:20354455](https://pubmed.ncbi.nlm.nih.gov/20354455/)

**Refuting**

- Sequence mutations and amplification of PIK3CA and AKT2 genes in purified ovarian serous neoplasms *Cancer Biology & Therapy* 2006 — [PMID:16721043](https://pubmed.ncbi.nlm.nih.gov/16721043/)
- Occurrence of low frequency PIK3CA and AKT2 mutations in gastric cancer *Mutation Research* 2014 — [PMID:25771729](https://pubmed.ncbi.nlm.nih.gov/25771729/)

Genuinely two-sided, and the frequencies are what divide it. The same kinase-domain variant, R371H, was reported in 1 of 124 and 1 of 273 Japanese non-small-cell lung cancers by overlapping groups — recurrent, but at 0.4–0.8% and co-occurring with EGFR and PIK3CA mutations in both cases, which is not the pattern of an initiating driver. Against that, somatic sequence mutations in the AKT2 kinase domain were *not* detected in any of 65 purified ovarian serous tumours, and in 100 primary gastric cancers only three carried an AKT2 point mutation with no hotspot variation detected. Reporting an AKT2 missense variant is defensible as a finding; treating it as a driver call is not.

### hotspot — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- An activating mutation of AKT2 and human hypoglycemia *Science* 2011 — [PMID:21979934](https://pubmed.ncbi.nlm.nih.gov/21979934/)

**Refuting**

- Sequence mutations and amplification of PIK3CA and AKT2 genes in purified ovarian serous neoplasms *Cancer Biology & Therapy* 2006 — [PMID:16721043](https://pubmed.ncbi.nlm.nih.gov/16721043/)
- Occurrence of low frequency PIK3CA and AKT2 mutations in gastric cancer *Mutation Research* 2014 — [PMID:25771729](https://pubmed.ncbi.nlm.nih.gov/25771729/)

This is the flag worth arguing about, and the citation is listed on the supporting side for a precise and limited reason. AKT2 p.Glu17Lys is unambiguously activating: in heterologous cells the mutant was constitutively recruited to the plasma membrane and drove insulin-independent activation of downstream signalling. So the residue is real and the mechanism is real. But the three published human carriers of it are unrelated children with recurrent severe fasting hypoglycaemia and asymmetrical growth, carrying the variant de novo in heterozygous or mosaic form — a systemic metabolic disease, not a tumour. On the cancer side, the two cohorts that looked for recurrent somatic AKT2 mutations found none in ovary and no hotspot in stomach. A `hotspot` flag for AKT2 is asserting something the cancer literature has not shown, and the one place the analogous AKT E17K hotspot *is* established is AKT1, not AKT2.

### splice_junction — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None. Searched PubMed for AKT2 with `splicing`, `splice` and `isoform` in the title; the hits concern isoform-selective signalling and isoform-selective inhibitors, not novel splice junctions in tumours.

The literature does not address this event. Note that the equivalent claim for AKT3 *does* have a publication behind it (see `evidence/AKT3.md`), so this is a gap specific to AKT2 rather than to the flag.

### disruption — untested (low)

Groups: paediatric

**Supporting**

- None.

**Refuting**

- None.

No study of structural disruption of AKT2 in any tumour, paediatric or adult, was found. For an oncogene, an intragenic disruption would in any case usually be inactivating rather than activating unless it produced a fusion, and no AKT2 fusion has been described.

## Evidence against

Searched deliberately: PubMed for AKT2 with `passenger`, `artefact`, `artifact`, `reappraisal` and `revisited` in the title (no hits); AKT2 with `mutation`, `mutations` and `E17K` in the title, which is where the negative cohort results came from; and AKT2 with `amplification` and `amplified` in the title, which returned nothing arguing against the amplification claim.

AKT2 was tested against the significance-artefact argument — that long, late-replicating and highly expressed genes reach significance spuriously [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/). It is not vulnerable to it on the amplification axis, because the support there is copy number, protein and functional knockdown rather than a mutation recurrence p-value. On the *mutation* axis the argument is live: the only recurrence is one residue at sub-1% frequency in two overlapping Japanese lung cohorts, always alongside an established EGFR or PIK3CA driver.

The real negative findings are the two cohorts that looked and found nothing: no somatic AKT2 kinase-domain mutations in 65 purified ovarian serous tumours [PMID:16721043](https://pubmed.ncbi.nlm.nih.gov/16721043/), and no hotspot variation among 100 primary gastric cancers and 10 cell lines [PMID:25771729](https://pubmed.ncbi.nlm.nih.gov/25771729/). No publication arguing that AKT2 is not an oncogene was found — the gene's status is not in dispute, only the event types used to call it.

## Sources

Resolved through PubMed on 2026-12-02; titles, journals, years and DOIs are as the API returned them. Database entries were read on the same date and can change under a stable URL.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | AKT2, a putative oncogene encoding a member of a subfamily of protein-serine/threonine kinases, is amplified in human ovarian carcinomas *PNAS* | 1992 | [PMID:1409633](https://pubmed.ncbi.nlm.nih.gov/1409633/) · [doi](https://doi.org/10.1073/pnas.89.19.9267) |
| 2 | Amplification of AKT2 in human pancreatic cells and inhibition of AKT2 expression and tumorigenicity by antisense RNA *PNAS* | 1996 | [PMID:8622988](https://pubmed.ncbi.nlm.nih.gov/8622988/) · [doi](https://doi.org/10.1073/pnas.93.8.3636) |
| 3 | Isolation of DNA sequences amplified at chromosome 19q13.1-q13.2 including the AKT2 locus in human pancreatic cancer *Biochemical and Biophysical Research Communications* | 1996 | [PMID:8780719](https://pubmed.ncbi.nlm.nih.gov/8780719/) · [doi](https://doi.org/10.1006/bbrc.1996.1280) |
| 4 | Amplification and overexpression of the AKT2 oncogene in a subset of human pancreatic ductal adenocarcinomas *Molecular Carcinogenesis* | 1998 | [PMID:9496907](https://pubmed.ncbi.nlm.nih.gov/9496907/) · no DOI returned by PubMed |
| 5 | Sequence mutations and amplification of PIK3CA and AKT2 genes in purified ovarian serous neoplasms *Cancer Biology & Therapy* | 2006 | [PMID:16721043](https://pubmed.ncbi.nlm.nih.gov/16721043/) · [doi](https://doi.org/10.4161/cbt.5.7.2751) |
| 6 | AKT1 and AKT2 mutations in lung cancer in a Japanese population *Molecular Medicine Reports* | 2008 | [PMID:21479466](https://pubmed.ncbi.nlm.nih.gov/21479466/) · [doi](https://doi.org/10.3892/mmr_00000009) |
| 7 | MEK1 and AKT2 mutations in Japanese lung cancer *Journal of Thoracic Oncology* | 2010 | [PMID:20354455](https://pubmed.ncbi.nlm.nih.gov/20354455/) · [doi](https://doi.org/10.1097/JTO.0b013e3181d35236) |
| 8 | Occurrence of low frequency PIK3CA and AKT2 mutations in gastric cancer *Mutation Research* | 2014 | [PMID:25771729](https://pubmed.ncbi.nlm.nih.gov/25771729/) · [doi](https://doi.org/10.1016/j.mrfmmm.2014.07.007) |
| 9 | An activating mutation of AKT2 and human hypoglycemia *Science* | 2011 | [PMID:21979934](https://pubmed.ncbi.nlm.nih.gov/21979934/) · [doi](https://doi.org/10.1126/science.1210878) |
| 10 | Activating AKT2 mutation: hypoinsulinemic hypoketotic hypoglycemia *The Journal of Clinical Endocrinology and Metabolism* | 2014 | [PMID:24285683](https://pubmed.ncbi.nlm.nih.gov/24285683/) · [doi](https://doi.org/10.1210/jc.2013-3228) |
| 11 | MORFAN Syndrome: An Infantile Hypoinsulinemic Hypoketotic Hypoglycemia Due to an AKT2 Mutation *The Journal of Pediatrics* | 2015 | [PMID:26003998](https://pubmed.ncbi.nlm.nih.gov/26003998/) · [doi](https://doi.org/10.1016/j.jpeds.2015.04.069) |
| 12 | Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours *Nature* | 2018 | [PMID:29489755](https://pubmed.ncbi.nlm.nih.gov/29489755/) · [doi](https://doi.org/10.1038/nature25795) |
| 13 | Mutational heterogeneity in cancer and the search for new cancer-associated genes *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 14 | Pan-cancer whole-genome analyses of metastatic solid tumours *Nature* | 2019 | [PMID:31645765](https://pubmed.ncbi.nlm.nih.gov/31645765/) · [doi](https://doi.org/10.1038/s41586-019-1689-y) |
| 15 | OncoKB — AKT2, geneType ONCOGENE, no therapeutic level | — | [oncokb.org](https://www.oncokb.org/gene/AKT2) |
| 16 | CIViC — AKT2, 5 curated variants (Amplification, D324H, EXPRESSION, L78_Q79ins, Mutation) | — | [civicdb.org](https://civicdb.org/features/254) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "AKT2",
  "hgnc_id": "HGNC:392",
  "aliases": [
    "PKBβ"
  ],
  "generated": "2026-12-02",
  "verdict": "established",
  "summary": "AKT2 is an established oncogene in adult solid tumours, but specifically as an amplified and overexpressed gene in ovarian and pancreatic carcinoma, supported by four independent groups with copy-number, protein and functional knockdown data. Hotspot reporting is not supported: no somatic AKT2 hotspot has been found in cancer, and the one proven activating variant, E17K, is published in children with hypoinsulinaemic hypoglycaemia rather than in tumours.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "ovarian high-grade serous",
        "pancreatic ductal adenocarcinoma",
        "non-small-cell lung"
      ],
      "note": "Amplification and overexpression are documented by four independent groups across ovarian and pancreatic carcinoma, with antisense knockdown reducing tumorigenicity and invasiveness in vivo. OncoKB records no therapeutic level, so the gene is reportable as biology rather than as an actionable target."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists AKT2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that AKT2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "No paediatric tumour study of AKT2 was found; the ONCO call is carried over from the adult literature, against a background in which only 45% of paediatric driver genes match adult ones. The paediatric AKT2 literature that exists is developmental — de novo E17K causing hypoinsulinaemic hypoglycaemia, with no tumours reported in those children."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:1409633",
        "PMID:8622988",
        "PMID:8780719",
        "PMID:9496907",
        "PMID:16721043"
      ],
      "refuting": [],
      "note": "Four independent groups across ovarian and pancreatic carcinoma, with copy number, transcript, protein and functional knockdown all concordant; 18.2% of purified high-grade ovarian serous carcinomas carried AKT2 amplification. The paediatric arm is an untested carry-over, but the adult evidence is as strong as an amplification claim gets."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:9496907",
        "PMID:8622988"
      ],
      "refuting": [],
      "note": "AKT2 protein overexpression by IHC paralleled genomic amplification in every case where both were measured, and antisense reduction of AKT2 expression reduced tumorigenicity and invasiveness. Moderate because overexpression without amplification has not been separately validated as a driver event."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:21479466",
        "PMID:20354455"
      ],
      "refuting": [
        "PMID:16721043",
        "PMID:25771729"
      ],
      "note": "The same kinase-domain variant R371H recurs in two overlapping Japanese NSCLC series, but at 0.4-0.8% and always alongside an established EGFR or PIK3CA driver. Against that, no somatic AKT2 kinase-domain mutations were found in 65 purified ovarian tumours and only 3 of 100 gastric cancers carried any AKT2 point mutation."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:21979934"
      ],
      "refuting": [
        "PMID:16721043",
        "PMID:25771729"
      ],
      "note": "AKT2 E17K is proven constitutively activating in heterologous cells, which is why it is listed as supporting — but the only published human carriers are three unrelated children with severe fasting hypoglycaemia and asymmetrical growth, not cancer patients. The cancer cohorts that looked for recurrent somatic AKT2 mutations found none in ovary and no hotspot in stomach. The established AKT E17K cancer hotspot is in AKT1, not AKT2."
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
      "note": "Searched PubMed for AKT2 with splicing, splice and isoform in the title; the hits concern isoform-selective signalling and inhibitors, not novel splice junctions in tumours. The equivalent claim for AKT3 does have a publication behind it, so this is a gap specific to AKT2."
    },
    {
      "event": "disruption",
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study of structural disruption of AKT2 in any tumour was found, and no AKT2 fusion has been described. For an oncogene, intragenic disruption would usually be inactivating unless it produced a fusion."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO",
      "detail": "Oncogene; 6 of 27 entries reach the threshold, best 8 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 2 Canonical Cancer Driver row(s) across 7 supporting entries",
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
      "role": "ONCO",
      "detail": "Gene Type: ONCOGENE",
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
      "id": "PMID:1409633",
      "type": "publication",
      "title": "AKT2, a putative oncogene encoding a member of a subfamily of protein-serine/threonine kinases, is amplified in human ovarian carcinomas.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 1992,
      "pmid": "1409633",
      "doi": "10.1073/pnas.89.19.9267",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1409633/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:8622988",
      "type": "publication",
      "title": "Amplification of AKT2 in human pancreatic cells and inhibition of AKT2 expression and tumorigenicity by antisense RNA.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 1996,
      "pmid": "8622988",
      "doi": "10.1073/pnas.93.8.3636",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8622988/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:8780719",
      "type": "publication",
      "title": "Isolation of DNA sequences amplified at chromosome 19q13.1-q13.2 including the AKT2 locus in human pancreatic cancer.",
      "journal": "Biochemical and biophysical research communications",
      "year": 1996,
      "pmid": "8780719",
      "doi": "10.1006/bbrc.1996.1280",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8780719/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:9496907",
      "type": "publication",
      "title": "Amplification and overexpression of the AKT2 oncogene in a subset of human pancreatic ductal adenocarcinomas.",
      "journal": "Molecular carcinogenesis",
      "year": 1998,
      "pmid": "9496907",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9496907/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:16721043",
      "type": "publication",
      "title": "Sequence mutations and amplification of PIK3CA and AKT2 genes in purified ovarian serous neoplasms.",
      "journal": "Cancer biology & therapy",
      "year": 2006,
      "pmid": "16721043",
      "doi": "10.4161/cbt.5.7.2751",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16721043/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21479466",
      "type": "publication",
      "title": "AKT1 and AKT2 mutations in lung cancer in a Japanese population.",
      "journal": "Molecular medicine reports",
      "year": 2008,
      "pmid": "21479466",
      "doi": "10.3892/mmr_00000009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21479466/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:20354455",
      "type": "publication",
      "title": "MEK1 and AKT2 mutations in Japanese lung cancer.",
      "journal": "Journal of thoracic oncology : official publication of the International Association for the Study of Lung Cancer",
      "year": 2010,
      "pmid": "20354455",
      "doi": "10.1097/JTO.0b013e3181d35236",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20354455/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:25771729",
      "type": "publication",
      "title": "Occurrence of low frequency PIK3CA and AKT2 mutations in gastric cancer.",
      "journal": "Mutation research",
      "year": 2014,
      "pmid": "25771729",
      "doi": "10.1016/j.mrfmmm.2014.07.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25771729/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:21979934",
      "type": "publication",
      "title": "An activating mutation of AKT2 and human hypoglycemia.",
      "journal": "Science (New York, N.Y.)",
      "year": 2011,
      "pmid": "21979934",
      "doi": "10.1126/science.1210878",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21979934/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:24285683",
      "type": "publication",
      "title": "Activating AKT2 mutation: hypoinsulinemic hypoketotic hypoglycemia.",
      "journal": "The Journal of clinical endocrinology and metabolism",
      "year": 2014,
      "pmid": "24285683",
      "doi": "10.1210/jc.2013-3228",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24285683/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:26003998",
      "type": "publication",
      "title": "MORFAN Syndrome: An Infantile Hypoinsulinemic Hypoketotic Hypoglycemia Due to an AKT2 Mutation.",
      "journal": "The Journal of pediatrics",
      "year": 2015,
      "pmid": "26003998",
      "doi": "10.1016/j.jpeds.2015.04.069",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26003998/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:oncokb-AKT2",
      "type": "database",
      "title": "OncoKB — AKT2, geneType ONCOGENE, highestSensitiveLevel and highestResistanceLevel both empty (read from the curated gene list on 2026-12-02).",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/AKT2",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    },
    {
      "id": "DB:civic-AKT2",
      "type": "database",
      "title": "CIViC — AKT2 (entrez 208), 5 curated variants: Amplification, D324H, EXPRESSION, L78_Q79ins, Mutation.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/features/254",
      "verified": "fetched",
      "verified_on": "2026-12-02"
    }
  ]
}
```
