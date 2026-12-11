# LRIG2 — evidence as a cancer driver

LRIG2 encodes a transmembrane glycoprotein with 15 leucine-rich repeats and three immunoglobulin-like domains, 47% identical to LRIG1 and encoded at 1p13. LRIG1 is a negative regulator of EGFR and behaves as a tumour suppressor; LRIG2 does not, and the clearest finding in its small literature is that the two paralogues work in opposite directions. Knocking LRIG2 down in glioma cells reduces proliferation, induces apoptosis and suppresses angiogenesis through EGFR and VEGF-A, and LRIG2 expression rises with cervical intraepithelial neoplasia grade. On that basis `likelihoodType=ONCO` is the right sign, and the `expression` event added in the latest adult solid revision is the best-supported claim made about this gene. Two other claims are not supported. There is no published LRIG2 hotspot, and paediatric reporting sets `deletion` under `likelihoodType=ONCO` — a deletion event on an oncogene, pointing the wrong way against evidence that LRIG2 loss is anti-tumorigenic and that biallelic germline LRIG2 loss in children causes a urological developmental disease rather than cancer.

**Verdict:** `emerging` · **Reviewed:** 2026-12-03

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 5 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — ONCO, moderate confidence

The functional work is small, single-group in places, and consistent in direction. In the human glioma line GL15, RNA interference against LRIG2 caused rapid EGF-mediated loss of EGFR, decreased proliferation, G0/G1 arrest and increased spontaneous apoptosis; the authors concluded that LRIG2 has functions distinct from LRIG1 and is attractive as a therapeutic target [PMID:19421009](https://pubmed.ncbi.nlm.nih.gov/19421009/). In 50 glioma and 20 normal brain samples, LRIG2, EGFR, VEGF-A and CD31 were all upregulated in tumour, LRIG2 expression correlated with microvessel density, and knocking LRIG2 down in U87 and U251 cells inhibited endothelial cell migration and tube formation in co-culture, with reduced EGFR and VEGF-A — effects reversed by EGF [PMID:28943909](https://pubmed.ncbi.nlm.nih.gov/28943909/).

Human tissue series point the same way. Across 171 cervical biopsies spanning normal epithelium, low-grade and high-grade CIN, LRIG2 expression increased with lesion grade and correlated negatively with retinoblastoma protein expression; the paper describes LRIG2 as a tumour promoter in contrast to LRIG1 [PMID:21632100](https://pubmed.ncbi.nlm.nih.gov/21632100/). In non-small cell lung cancer, patients with high LRIG2 cytoplasmic protein expression had worse five-year survival, 27.8% against 38.8% [PMID:25013483](https://pubmed.ncbi.nlm.nih.gov/25013483/).

Two caveats keep this at `moderate` rather than `high`. The NSCLC study found LRIG2 *mRNA* decreased in tumour tissue while high cytoplasmic *protein* predicted poor survival [PMID:25013483](https://pubmed.ncbi.nlm.nih.gov/25013483/), which is not a clean dose-response story. And the first glioma knockdown paper reported that LRIG2 depletion simultaneously decreased proliferation and *enhanced* adhesion and invasion [PMID:19421009](https://pubmed.ncbi.nlm.nih.gov/19421009/) — the growth and invasion axes came apart. The gene is also, from its original characterisation, broadly expressed across tissues rather than restricted [PMID:15145052](https://pubmed.ncbi.nlm.nih.gov/15145052/).

Crucially, all of this is expression-level evidence. None of it establishes a somatic mutational driver event, which is what `hotspot` asserts.

### Haematological — not reviewed

No panel in this repository lists LRIG2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LRIG2 has no haematological role.

### Paediatric — ONCO by inheritance, low confidence, and the flag points the wrong way

No paediatric cancer cohort evidence for LRIG2 was found. LRIG2 is not among the drivers reported in the 961-tumour pan-cancer analysis of childhood cancers [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/).

What the paediatric literature on LRIG2 does contain is a developmental disease. Biallelic LRIG2 mutations cause urofacial (Ochoa) syndrome, an autosomal recessive disorder of congenital bladder dysfunction with an abnormal facial expression on smiling; LRIG2 was immunodetected in nerve fascicles of the human fetal bladder [PMID:23313374](https://pubmed.ncbi.nlm.nih.gov/23313374/). Mice homozygous for targeted Lrig2 mutations reproduce the urinary defects with altered bladder nerve patterning and no anatomical outflow blockage, and two children among 155 with chronic kidney disease and urinary symptoms carried novel homozygous pathogenic LRIG2 missense variants with non-syndromic bladder outlet obstruction [PMID:30885509](https://pubmed.ncbi.nlm.nih.gov/30885509/). Neither paper reports malignancy.

That is directly relevant to the one flag the paediatric panel sets. Complete loss of LRIG2 function in children is a characterised genotype, and its phenotype is a peripheral neuropathy of the bladder, not cancer.

## Events

### hotspot — untested (moderate)

Groups: adult_solid

**Supporting / Refuting**

- None found either way. No recurrent somatic LRIG2 residue has been published in any tumour type.

Four adult solid revisions report this event and no paper supports it. A free-text search combining LRIG2 with somatic mutation, hotspot or driver returns a single result, a CellMiner pharmacogenomic mining study of NCI-60 cell lines in which LRIG2 appears among variants correlating with 5-FU and oxaliplatin response — a drug-sensitivity correlation in cell lines, not a cancer hotspot, and not cited here.

The mechanistic objection is the same one that applies to a hotspot in any gene whose cancer relevance is dosage: everything published about LRIG2 in cancer is about how much of it there is, not about which residue it carries. If the panel's intent is to capture LRIG2 as an oncogene, `expression` does that and `hotspot` does not. Marked `untested` rather than `refuting` because no one has looked and reported a negative; this is an absence, not a disproof. The expression-driven significance artefact described by Lawrence 2013 is the obvious candidate explanation for how a gene with no published hotspot acquired a hotspot flag [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/).

### expression — supporting (moderate)

Groups: adult_solid

**Supporting**

- LRIG2 expression is elevated in glioma relative to normal brain and correlates with microvessel density; knockdown reduces EGFR and VEGF-A and suppresses endothelial migration and tube formation [PMID:28943909](https://pubmed.ncbi.nlm.nih.gov/28943909/)
- LRIG2 knockdown in GL15 glioma cells decreases proliferation, causes G0/G1 arrest and increases apoptosis [PMID:19421009](https://pubmed.ncbi.nlm.nih.gov/19421009/)
- LRIG2 expression increases with cervical intraepithelial neoplasia grade across 171 biopsies and is characterised there as a tumour promoter, in contrast to LRIG1 [PMID:21632100](https://pubmed.ncbi.nlm.nih.gov/21632100/)
- High cytoplasmic LRIG2 protein expression predicts worse five-year survival in non-small cell lung cancer [PMID:25013483](https://pubmed.ncbi.nlm.nih.gov/25013483/)

**Refuting**

- In the same NSCLC series, LRIG2 mRNA was *decreased* in tumour tissue relative to normal, so the mRNA and protein readouts disagree [PMID:25013483](https://pubmed.ncbi.nlm.nih.gov/25013483/)
- LRIG2 knockdown in GL15 cells enhanced cell adhesion and *increased* invasion even as it reduced proliferation, so the direction of effect is not uniform across malignant phenotypes [PMID:19421009](https://pubmed.ncbi.nlm.nih.gov/19421009/)

This is the best-evidenced event for LRIG2 and the only one in this batch of five genes where a curated choice matches the published mechanism. The latest adult solid revision added it; the earlier ones did not have it. `moderate` rather than `high` because the supporting series are small, two of the four come from the same group working on glioma, and the two refuting observations are real.

### deletion — refuting (moderate)

Groups: paediatric

**Supporting**

- None found. No cohort reporting recurrent LRIG2 deletion in any cancer, adult or paediatric, was found.

**Refuting**

- Reducing LRIG2 reduces glioma cell proliferation, induces apoptosis and suppresses angiogenesis — losing LRIG2 is anti-tumorigenic in the only functional system tested [PMID:19421009](https://pubmed.ncbi.nlm.nih.gov/19421009/), [PMID:28943909](https://pubmed.ncbi.nlm.nih.gov/28943909/)
- Biallelic loss of LRIG2 function in humans causes urofacial syndrome, a congenital bladder disorder, with no reported malignancy [PMID:23313374](https://pubmed.ncbi.nlm.nih.gov/23313374/)
- Homozygous Lrig2-mutant mice have bladder nerve patterning defects and urinary dysfunction, and homozygous pathogenic LRIG2 missense variants were found in two children with non-syndromic bladder outlet obstruction; again, no tumours [PMID:30885509](https://pubmed.ncbi.nlm.nih.gov/30885509/)
- No LRIG2 driver event of any kind is reported in the 961-tumour childhood cancer landscape [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)

This is the sign error on this gene, and it is internal to a single panel row: `likelihoodType=ONCO` with `deletion`. A deletion is loss, an oncogene acts by gain, and the two cannot both be right. The literature resolves it against the deletion flag — LRIG2 loss is the therapeutic direction people are pursuing in glioma, not the oncogenic one.

## Evidence against

Searched deliberately. No publication was found arguing that LRIG2 is a passenger, that its reported associations are artefactual, or reappraising it. What the search produced instead were two genuine internal inconsistencies, both recorded above as refuting entries on the `expression` event: the mRNA/protein disagreement in NSCLC and the proliferation/invasion split in the glioma knockdown [PMID:25013483](https://pubmed.ncbi.nlm.nih.gov/25013483/), [PMID:19421009](https://pubmed.ncbi.nlm.nih.gov/19421009/).

The strongest counter-evidence in this file is directed not at the gene but at one flag: the germline loss-of-function phenotype [PMID:23313374](https://pubmed.ncbi.nlm.nih.gov/23313374/), [PMID:30885509](https://pubmed.ncbi.nlm.nih.gov/30885509/) is non-malignant, which is hard to reconcile with reporting LRIG2 deletion as a paediatric driver event.

The Lawrence 2013 artefact argument [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) is the natural explanation for the hotspot flag — a gene with no published recurrent residue acquiring one in a statistically-derived panel — but no cohort analysis specifically testing LRIG2 against it was found, so it is offered as a hypothesis rather than a result.

## Sources

Resolved through PubMed on 2026-12-03; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Characterization and tissue-specific expression of human LRIG2. *Gene* | 2004 | [PMID:15145052](https://pubmed.ncbi.nlm.nih.gov/15145052/) · [doi](https://doi.org/10.1016/j.gene.2004.02.002) |
| 2 | LRIG2 mutations cause urofacial syndrome. *American journal of human genetics* | 2013 | [PMID:23313374](https://pubmed.ncbi.nlm.nih.gov/23313374/) · [doi](https://doi.org/10.1016/j.ajhg.2012.12.002) |
| 3 | Lrig2 and Hpse2, mutated in urofacial syndrome, pattern nerves in the urinary bladder. *Kidney international* | 2019 | [PMID:30885509](https://pubmed.ncbi.nlm.nih.gov/30885509/) · [doi](https://doi.org/10.1016/j.kint.2018.11.040) |
| 4 | Downregulation of LRIG2 expression by RNA interference inhibits glioblastoma cell (GL15) growth, causes cell cycle redistribution, increases cell apoptosis and enhances cell adhesion and invasion in vitro. *Cancer biology & therapy* | 2009 | [PMID:19421009](https://pubmed.ncbi.nlm.nih.gov/19421009/) · [doi](https://doi.org/10.4161/cbt.8.11.8375) |
| 5 | Downregulation of LRIG2 expression inhibits angiogenesis of glioma via EGFR/VEGF-A pathway. *Oncology letters* | 2017 | [PMID:28943909](https://pubmed.ncbi.nlm.nih.gov/28943909/) · [doi](https://doi.org/10.3892/ol.2017.6671) |
| 6 | Correlation between LRIG1 and LRIG2 expressions and expression of 11 tumor markers, with special reference to tumor suppressors, in CIN and normal cervical epithelium. *Gynecologic oncology* | 2011 | [PMID:21632100](https://pubmed.ncbi.nlm.nih.gov/21632100/) · [doi](https://doi.org/10.1016/j.ygyno.2011.04.049) |
| 7 | LRIG2 expression and prognosis in non-small cell lung cancer. *Oncology letters* | 2014 | [PMID:25013483](https://pubmed.ncbi.nlm.nih.gov/25013483/) · [doi](https://doi.org/10.3892/ol.2014.2157) |
| 8 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "LRIG2",
  "hgnc_id": "",
  "aliases": [
    "LIG2"
  ],
  "aliases_source": "NCBI Gene (E-utilities esummary), cross-checked against this file by repository audit 2026-12-04",
  "generated": "2026-12-03",
  "verdict": "emerging",
  "summary": "LRIG2 behaves as a tumour promoter and the ONCO call is the right sign: knocking it down in glioma cells reduces proliferation and suppresses EGFR/VEGF-A-driven angiogenesis, and its expression rises with cervical neoplasia grade. The expression event added in the latest adult solid revision matches that mechanism and is the best-supported claim in this batch. Two claims do not hold — there is no published LRIG2 hotspot, and paediatric reporting sets deletion on a gene it calls an oncogene, against evidence that LRIG2 loss is anti-tumorigenic and that biallelic germline loss causes urofacial syndrome rather than cancer.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "glioma / glioblastoma",
        "cervical intraepithelial neoplasia",
        "non-small cell lung cancer"
      ],
      "note": "Consistent direction across small studies: LRIG2 knockdown in glioma lines reduces proliferation, induces apoptosis and suppresses endothelial migration and tube formation via EGFR and VEGF-A; LRIG2 expression rises with CIN grade and is described there as a tumour promoter in contrast to its paralogue LRIG1; high cytoplasmic LRIG2 protein predicts worse survival in NSCLC. Held at moderate because the series are small, two glioma studies share a group, and the evidence is dosage-level rather than mutational."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists LRIG2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that LRIG2 has no haematological role."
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
      "note": "No paediatric cancer cohort evidence for LRIG2 was found, and it is not among the drivers of the 961-tumour childhood cancer landscape. The paediatric literature on LRIG2 is developmental: biallelic loss of function causes urofacial (Ochoa) syndrome, a congenital bladder disorder with altered bladder nerve patterning in Lrig2-mutant mice, and homozygous pathogenic missense variants were found in two children with non-syndromic bladder outlet obstruction. No malignancy reported."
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
      "note": "No recurrent somatic LRIG2 residue has been published in any tumour type, yet four adult solid revisions report this event. Everything known about LRIG2 in cancer concerns how much protein is present, not which residue it carries, so expression captures the published mechanism and hotspot does not. Marked untested rather than refuting because nobody has looked and reported a negative; the expression-driven significance artefact described by Lawrence 2013 is the obvious candidate explanation."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:28943909",
        "PMID:19421009",
        "PMID:21632100",
        "PMID:25013483"
      ],
      "refuting": [
        "PMID:25013483",
        "PMID:19421009"
      ],
      "note": "The best-evidenced flag for this gene and the only flag change in this batch of five genes that moves a panel towards the published mechanism: LRIG2 is elevated in glioma and correlates with microvessel density, knockdown is anti-proliferative and anti-angiogenic, expression rises with CIN grade, and high protein predicts worse NSCLC survival. Two real inconsistencies keep it at moderate: in the same NSCLC series LRIG2 mRNA was decreased in tumour while high cytoplasmic protein predicted poor survival, and glioma knockdown reduced proliferation while enhancing adhesion and invasion."
    },
    {
      "event": "deletion",
      "groups": [
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:19421009",
        "PMID:28943909",
        "PMID:23313374",
        "PMID:30885509",
        "PMID:29489754"
      ],
      "note": "The sign error on this gene, and it is internal to one panel row: likelihoodType=ONCO with deletion. Deletion is loss, an oncogene acts by gain, and the literature breaks the tie against the deletion flag — reducing LRIG2 is anti-proliferative and anti-angiogenic in the only functional system tested, biallelic human LRIG2 loss causes urofacial syndrome rather than cancer, Lrig2-null mice have urinary rather than neoplastic phenotypes, and no LRIG2 event appears in the childhood cancer driver landscape. No cohort reporting recurrent LRIG2 deletion in any cancer was found."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 5 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:15145052",
      "type": "publication",
      "title": "Characterization and tissue-specific expression of human LRIG2.",
      "journal": "Gene",
      "year": 2004,
      "pmid": "15145052",
      "doi": "10.1016/j.gene.2004.02.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15145052/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:23313374",
      "type": "publication",
      "title": "LRIG2 mutations cause urofacial syndrome.",
      "journal": "American journal of human genetics",
      "year": 2013,
      "pmid": "23313374",
      "doi": "10.1016/j.ajhg.2012.12.002",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23313374/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:30885509",
      "type": "publication",
      "title": "Lrig2 and Hpse2, mutated in urofacial syndrome, pattern nerves in the urinary bladder.",
      "journal": "Kidney international",
      "year": 2019,
      "pmid": "30885509",
      "doi": "10.1016/j.kint.2018.11.040",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30885509/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:19421009",
      "type": "publication",
      "title": "Downregulation of LRIG2 expression by RNA interference inhibits glioblastoma cell (GL15) growth, causes cell cycle redistribution, increases cell apoptosis and enhances cell adhesion and invasion in vitro.",
      "journal": "Cancer biology & therapy",
      "year": 2009,
      "pmid": "19421009",
      "doi": "10.4161/cbt.8.11.8375",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19421009/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:28943909",
      "type": "publication",
      "title": "Downregulation of LRIG2 expression inhibits angiogenesis of glioma via EGFR/VEGF-A pathway.",
      "journal": "Oncology letters",
      "year": 2017,
      "pmid": "28943909",
      "doi": "10.3892/ol.2017.6671",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28943909/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:21632100",
      "type": "publication",
      "title": "Correlation between LRIG1 and LRIG2 expressions and expression of 11 tumor markers, with special reference to tumor suppressors, in CIN and normal cervical epithelium.",
      "journal": "Gynecologic oncology",
      "year": 2011,
      "pmid": "21632100",
      "doi": "10.1016/j.ygyno.2011.04.049",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21632100/",
      "verified": "pubmed",
      "verified_on": "2026-12-03"
    },
    {
      "id": "PMID:25013483",
      "type": "publication",
      "title": "LRIG2 expression and prognosis in non-small cell lung cancer.",
      "journal": "Oncology letters",
      "year": 2014,
      "pmid": "25013483",
      "doi": "10.3892/ol.2014.2157",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25013483/",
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
