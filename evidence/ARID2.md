# ARID2 — evidence as a cancer driver

ARID2 (BAF200) is the ARID-domain subunit that defines the PBAF form of the SWI/SNF chromatin-remodelling complex. The panels in this repository call it a tumour suppressor, and for adult solid tumours that is the right call and an uncontroversial one: recurrent inactivating mutations were first reported in hepatocellular carcinoma and have since been found in non-small-cell lung cancer, microsatellite-unstable and early-onset colorectal cancer, and cutaneous melanoma, with functional work showing that ARID2 loss promotes HCC metastasis. The single most important caveat is the `germline` flag. ARID2 does have a real germline disease — heterozygous loss-of-function variants cause a Coffin–Siris-like syndrome with intellectual disability — but that is a developmental disorder, and a PubMed search for ARID2 germline cancer predisposition returns nothing at all. Reporting a germline ARID2 variant as a cancer-predisposition finding is not supported by anything published. The paediatric panel's TSG call is likewise carried over from the adult setting with no paediatric cancer evidence behind it.

**Verdict:** `established` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 12 entries, best 10 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 38 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | in COSMIC CGC v99 per the OncoKB mirror, but the tier is not given there -- open the Census entry to split tier 1 from tier 2 Confirmed present in the ICGC Census export too. |
| CACAO hotspots | listed | — | cancerhotspots v2: codon S297 q=2.23e-12; codon R314 q=0.00383 |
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

### Adult solid tumours — TSG (+ treatment), high confidence

The founding observation is Li *et al.* 2011, who sequenced ten HCV-associated hepatocellular carcinomas and then extended to further cases, finding inactivating ARID2 mutations across four aetiological subtypes of HCC and in 18.2% of HCV-associated HCC in the US and Europe ([PMID:21822264](https://pubmed.ncbi.nlm.nih.gov/21822264/)). Recurrent inactivating mutations were then reported in non-small-cell lung carcinoma ([PMID:23047306](https://pubmed.ncbi.nlm.nih.gov/23047306/)), in microsatellite-unstable colorectal cancer alongside ARID1A and ARID1B ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/)), and as a near-significant driver in a 47-sample exome study of early-onset sporadic rectal cancer ([PMID:33262464](https://pubmed.ncbi.nlm.nih.gov/33262464/)). A 1,577-sample next-generation sequencing series of cutaneous melanoma found ARID2 mutations marking a distinct subset with different outcomes ([PMID:38341515](https://pubmed.ncbi.nlm.nih.gov/38341515/)). Mechanistic support is direct rather than inferred: ARID2 expression is reduced in metastatic HCC and ARID2 restrains migration, invasion and metastasis through a DNMT1–Snail axis ([PMID:32071245](https://pubmed.ncbi.nlm.nih.gov/32071245/)). This is loss-of-function biology established in more than one tumour type by more than one group, which is why the verdict is `established` rather than `likely`.

A second, weaker class is `treatment`, of the selection-biomarker kind. A pooled analysis of six published cohorts totalling 3,416 patients reported that ARID1A, ARID1B and ARID2 mutations are associated with benefit from immune checkpoint blockade in non-small-cell lung cancer ([PMID:34512623](https://pubmed.ncbi.nlm.nih.gov/34512623/)), and ARID2 knockout sensitises melanoma to checkpoint inhibitors in mice through STAT1-driven T-cell chemokine upregulation ([PMID:33333124](https://pubmed.ncbi.nlm.nih.gov/33333124/)). This is enough to record the class but not enough to call it settled: the human data are retrospective and pooled across cohorts that were not designed for the question, and ARID2 is analysed together with its paralogues rather than on its own.

The received calls and the literature part company on `germline`. Germline reporting is switched on for ARID2 in adult solid tumours, and germline ARID2 loss-of-function variants certainly exist — they cause a Coffin–Siris-like syndrome with intellectual disability and short stature ([PMID:28124119](https://pubmed.ncbi.nlm.nih.gov/28124119/), [PMID:26238514](https://pubmed.ncbi.nlm.nih.gov/26238514/), [PMID:38243407](https://pubmed.ncbi.nlm.nih.gov/38243407/)). But a developmental syndrome is not a cancer predisposition syndrome, and `ARID2[Title] AND (germline[Title] OR predisposition[Title])` returns zero papers. No cancer risk estimate for germline ARID2 carriers has been published that this review could find, so `germline` is not recorded as a supported class here.

### Haematological — TSG, low confidence

No panel in this repository claims ARID2 in the haematological group, but the group was reviewed rather than skipped, and it is not empty. Conditional deletion of *Baf200* (the mouse ARID2 orthologue) impairs haematopoietic stem cell function and, importantly, **accelerates** tumour burden and shortens survival in an MLL-AF9 leukaemogenesis model — tumour-suppressor behaviour in a leukaemia context ([PMID:29482581](https://pubmed.ncbi.nlm.nih.gov/29482581/)). On the human side, targeted sequencing of 31 alimentary-canal MALT lymphomas found recurrent ARID2 mutations alongside MTOR ([PMID:39054516](https://pubmed.ncbi.nlm.nih.gov/39054516/)). That is one mouse model and one small series; it justifies recording `tsg` at low confidence and nothing more. The class is recorded for completeness, not as a recommendation that a haematological panel should add the gene.

### Paediatric — no driver role found, low confidence

This group was reviewed and came up empty of *cancer* evidence. The paediatric ARID2 literature that exists is entirely about Coffin–Siris syndrome and intellectual disability ([PMID:28124119](https://pubmed.ncbi.nlm.nih.gov/28124119/), [PMID:38243407](https://pubmed.ncbi.nlm.nih.gov/38243407/), [PMID:33051312](https://pubmed.ncbi.nlm.nih.gov/33051312/)), which is a developmental phenotype in children rather than a childhood tumour. A search for ARID2 in hepatoblastoma returned a single record, and no paediatric tumour cohort identifying ARID2 as a driver was found. The paediatric TSG call and its five events therefore appear to be inherited from the adult setting rather than derived from paediatric data. This matters because the paediatric driver landscape overlaps the adult one poorly — Gröbner *et al.* analysed 961 childhood, adolescent and young-adult tumours and found marked differences in mutation frequency and in which genes are significantly mutated compared with adult cancers ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)) — so carrying an adult call across is exactly the inference that landscape warns against.

## Events

### hotspot — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None. No recurrent ARID2 hotspot codon is described in any of the cohorts reviewed.

**Refuting**

- Every primary report describes ARID2 as **inactivated** by nonsense, frameshift and splice mutations distributed across the gene, not by recurrent missense at a hotspot ([PMID:21822264](https://pubmed.ncbi.nlm.nih.gov/21822264/), [PMID:23047306](https://pubmed.ncbi.nlm.nih.gov/23047306/), [PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/)).

### missense — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- Melanoma series classify pathogenic/likely-pathogenic ARID2 variants including missense and associate them with a distinct clinical subset ([PMID:38341515](https://pubmed.ncbi.nlm.nih.gov/38341515/)).

**Refuting**

- The mutation spectrum in HCC, NSCLC and MSI colorectal cancer is dominated by truncating events; missense variants are not the recurrent class ([PMID:21822264](https://pubmed.ncbi.nlm.nih.gov/21822264/), [PMID:23047306](https://pubmed.ncbi.nlm.nih.gov/23047306/)).

### truncating — supporting (high)

Groups: adult_solid, paediatric

**Supporting**

- Inactivating (nonsense/frameshift) ARID2 mutations in 18.2% of HCV-associated HCC and across four HCC subtypes ([PMID:21822264](https://pubmed.ncbi.nlm.nih.gov/21822264/)).
- Recurrent inactivating mutations in non-small-cell lung carcinoma ([PMID:23047306](https://pubmed.ncbi.nlm.nih.gov/23047306/)).
- Frequent inactivating mutations in microsatellite-unstable colorectal cancer ([PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/)) and near-significant driver status in early-onset rectal cancer ([PMID:33262464](https://pubmed.ncbi.nlm.nih.gov/33262464/)).

**Refuting**

- Nothing found. Searched `ARID2 AND (passenger OR reappraisal OR revisited OR artifact)`; four records, none reassessing ARID2's driver status. ARID2 is not the profile Lawrence *et al.* warn about — the support is loss-of-function recurrence across independent tumour types and groups, not a single-cohort significance call ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### disruption — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Structural disruption of the gene body is the same biallelic-inactivation route as truncation for a tumour suppressor whose cohorts report loss-of-function across the gene ([PMID:21822264](https://pubmed.ncbi.nlm.nih.gov/21822264/), [PMID:32071245](https://pubmed.ncbi.nlm.nih.gov/32071245/)).

**Refuting**

- None found.

### deletion — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- ARID2 expression is significantly reduced in metastatic HCC and loss drives migration, invasion and metastasis, so homozygous loss is the expected mechanism-consistent event ([PMID:32071245](https://pubmed.ncbi.nlm.nih.gov/32071245/)).

**Refuting**

- None found, but no cohort reviewed here reported recurrent **focal homozygous deletion** of ARID2 specifically; the support is mechanistic consistency rather than a copy-number recurrence statistic.

### amplification — refuting (moderate)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- ARID2 is a loss-of-function tumour suppressor in every cohort and every functional study reviewed; amplification is the wrong direction for this gene ([PMID:21822264](https://pubmed.ncbi.nlm.nih.gov/21822264/), [PMID:32071245](https://pubmed.ncbi.nlm.nih.gov/32071245/), [PMID:29482581](https://pubmed.ncbi.nlm.nih.gov/29482581/)).

### germline — refuting (moderate)

Groups: adult_solid

**Supporting**

- None for cancer predisposition.

**Refuting**

- Germline ARID2 loss-of-function causes a Coffin–Siris-like developmental syndrome with intellectual disability, with no cancer risk reported in these series ([PMID:28124119](https://pubmed.ncbi.nlm.nih.gov/28124119/), [PMID:26238514](https://pubmed.ncbi.nlm.nih.gov/26238514/), [PMID:38243407](https://pubmed.ncbi.nlm.nih.gov/38243407/)).

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Inactivating mutations of the chromatin remodeling gene ARID2 in hepatocellular carcinoma. *Nat Genet* | 2011 | [PMID:21822264](https://pubmed.ncbi.nlm.nih.gov/21822264/) · [doi](https://doi.org/10.1038/ng.903) |
| 2 | Recurrent inactivating mutations of ARID2 in non-small cell lung carcinoma. *Int J Cancer* | 2013 | [PMID:23047306](https://pubmed.ncbi.nlm.nih.gov/23047306/) · [doi](https://doi.org/10.1002/ijc.27900) |
| 3 | Exome sequencing reveals frequent inactivating mutations in ARID1A, ARID1B, ARID2 and ARID4A in microsatellite unstable colorectal cancer. *Int J Cancer* | 2014 | [PMID:24382590](https://pubmed.ncbi.nlm.nih.gov/24382590/) · [doi](https://doi.org/10.1002/ijc.28705) |
| 4 | Exome sequencing identifies ARID2 as a novel tumor suppressor in early-onset sporadic rectal cancer. *Oncogene* | 2021 | [PMID:33262464](https://pubmed.ncbi.nlm.nih.gov/33262464/) · [doi](https://doi.org/10.1038/s41388-020-01537-z) |
| 5 | ARID2 mutations may relay a distinct subset of cutaneous melanoma patients with different outcomes. *Sci Rep* | 2024 | [PMID:38341515](https://pubmed.ncbi.nlm.nih.gov/38341515/) · [doi](https://doi.org/10.1038/s41598-024-54136-3) |
| 6 | Chromatin remodeling factor ARID2 suppresses hepatocellular carcinoma metastasis via DNMT1-Snail axis. *Proc Natl Acad Sci U S A* | 2020 | [PMID:32071245](https://pubmed.ncbi.nlm.nih.gov/32071245/) · [doi](https://doi.org/10.1073/pnas.1914937117) |
| 7 | ARID1A, ARID1B, and ARID2 Mutations Serve as Potential Biomarkers for Immune Checkpoint Blockade in Patients With Non-Small Cell Lung Cancer. *Front Immunol* | 2021 | [PMID:34512623](https://pubmed.ncbi.nlm.nih.gov/34512623/) · [doi](https://doi.org/10.3389/fimmu.2021.670040) |
| 8 | ARID2 Deficiency Correlates with the Response to Immune Checkpoint Blockade in Melanoma. *J Invest Dermatol* | 2021 | [PMID:33333124](https://pubmed.ncbi.nlm.nih.gov/33333124/) · [doi](https://doi.org/10.1016/j.jid.2020.11.026) |
| 9 | Heterozygosity for ARID2 loss-of-function mutations in individuals with a Coffin-Siris syndrome-like phenotype. *Hum Genet* | 2017 | [PMID:28124119](https://pubmed.ncbi.nlm.nih.gov/28124119/) · [doi](https://doi.org/10.1007/s00439-017-1757-z) |
| 10 | Mutations in ARID2 are associated with intellectual disabilities. *Neurogenetics* | 2015 | [PMID:26238514](https://pubmed.ncbi.nlm.nih.gov/26238514/) · [doi](https://doi.org/10.1007/s10048-015-0454-0) |
| 11 | ARID2, a milder cause of Coffin-Siris Syndrome? Broadening the phenotype with 17 additional individuals. *Am J Med Genet A* | 2024 | [PMID:38243407](https://pubmed.ncbi.nlm.nih.gov/38243407/) · [doi](https://doi.org/10.1002/ajmg.a.63540) |
| 12 | Association between ARID2 and RAS-MAPK pathway in intellectual disability and short stature. *J Med Genet* | 2021 | [PMID:33051312](https://pubmed.ncbi.nlm.nih.gov/33051312/) · [doi](https://doi.org/10.1136/jmedgenet-2020-107111) |
| 13 | The chromatin remodeling subunit Baf200 promotes normal hematopoiesis and inhibits leukemogenesis. *J Hematol Oncol* | 2018 | [PMID:29482581](https://pubmed.ncbi.nlm.nih.gov/29482581/) · [doi](https://doi.org/10.1186/s13045-018-0567-7) |
| 14 | Revealing the clinical impact of MTOR and ARID2 gene mutations on MALT lymphoma of the alimentary canal using targeted sequencing. *Diagn Pathol* | 2024 | [PMID:39054516](https://pubmed.ncbi.nlm.nih.gov/39054516/) · [doi](https://doi.org/10.1186/s13000-024-01525-x) |
| 15 | BAF200 is required for heart morphogenesis and coronary artery development. *PLoS One* | 2014 | [PMID:25299188](https://pubmed.ncbi.nlm.nih.gov/25299188/) · [doi](https://doi.org/10.1371/journal.pone.0109493) |
| 16 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 17 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ARID2",
  "hgnc_id": "HGNC:18037",
  "aliases": [
    "BAF200",
    "CSS6",
    "SMARCF3",
    "ZIPZAP",
    "p200"
  ],
  "aliases_source": "NCBI Gene GeneID:196528, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "ARID2 is an established tumour suppressor in adult solid tumours, inactivated by truncating mutation in hepatocellular carcinoma, non-small-cell lung cancer, colorectal cancer and melanoma. The panels' germline flag is not supported: germline ARID2 loss causes a Coffin-Siris-like developmental syndrome, not a published cancer predisposition, and the paediatric TSG call rests on no paediatric cancer data.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "treatment"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "hepatocellular carcinoma",
        "non-small-cell lung cancer",
        "colorectal cancer (MSI and early-onset rectal)",
        "cutaneous melanoma"
      ],
      "note": "Recurrent inactivating mutations across several independent tumour types with supporting loss-of-function biology make TSG high-confidence; treatment is the weaker, selection-biomarker kind (checkpoint-blockade benefit in pooled NSCLC cohorts and mouse melanoma), and the panels' germline flag is not supported by any published cancer-risk evidence."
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
        "MALT lymphoma",
        "myeloid leukaemia (mouse model)"
      ],
      "note": "No panel here claims this group, but it was reviewed and is not empty: Baf200 loss accelerates MLL-AF9 leukaemogenesis in mice and ARID2 is recurrently mutated in a 31-case MALT lymphoma series, which supports tsg at low confidence only."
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
      "note": "Reviewed and empty of paediatric cancer evidence; the paediatric ARID2 literature is Coffin-Siris syndrome and intellectual disability, so the paediatric TSG call and its five events appear carried over from the adult setting rather than derived from childhood tumour data."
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
        "PMID:21822264",
        "PMID:23047306",
        "PMID:24382590"
      ],
      "note": "Every primary cohort describes ARID2 inactivation by nonsense, frameshift and splice events spread across the gene. No recurrent hotspot codon has been reported. The flag has no published basis."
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
        "PMID:38341515"
      ],
      "refuting": [
        "PMID:21822264",
        "PMID:23047306"
      ],
      "note": "A 1,577-sample melanoma series counts pathogenic ARID2 variants including missense when defining a distinct clinical subset. The mutation spectrum elsewhere is dominated by truncating events, so missense is not the recurrent class."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:21822264",
        "PMID:23047306",
        "PMID:24382590",
        "PMID:33262464"
      ],
      "refuting": [],
      "note": "Inactivating mutations recur in 18.2% of HCV-associated HCC and across NSCLC, MSI colorectal and early-onset rectal cancer. Support comes from independent groups and tumour types, so this is not the single-cohort recurrence artefact Lawrence 2013 warns about. The paediatric half of the flag is untested."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:21822264",
        "PMID:32071245"
      ],
      "refuting": [],
      "note": "Structural disruption of the gene body is the same inactivation route as truncation for a tumour suppressor whose cohorts report loss of function throughout the gene. No study measured structural variant frequency at ARID2 directly, so the support is mechanistic consistency."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:32071245"
      ],
      "refuting": [],
      "note": "ARID2 expression is significantly reduced in metastatic HCC and its loss drives invasion and metastasis, making homozygous loss mechanism-consistent. No cohort reviewed here reported recurrent focal homozygous deletion of ARID2 as a statistic."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:21822264",
        "PMID:32071245",
        "PMID:29482581"
      ],
      "note": "Every cohort and every functional study reviewed describes ARID2 as a loss-of-function tumour suppressor. Amplification is the wrong direction for this gene and no gain-of-function report was found."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:28124119",
        "PMID:26238514",
        "PMID:38243407"
      ],
      "note": "Germline ARID2 loss-of-function variants cause a Coffin-Siris-like syndrome with intellectual disability, and none of these series report cancer risk. A title search for ARID2 germline or predisposition returns zero records. Reporting these as cancer-predisposition findings has no published support."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 12 entries, best 10 citation(s), 1 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 3 Canonical Cancer Driver row(s) across 38 supporting entries",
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
      "detail": "cancerhotspots v2: codon S297 q=2.23e-12; codon R314 q=0.00383",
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
      "id": "PMID:21822264",
      "type": "publication",
      "title": "Inactivating mutations of the chromatin remodeling gene ARID2 in hepatocellular carcinoma.",
      "journal": "Nature genetics",
      "year": 2011,
      "pmid": "21822264",
      "doi": "10.1038/ng.903",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21822264/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23047306",
      "type": "publication",
      "title": "Recurrent inactivating mutations of ARID2 in non-small cell lung carcinoma.",
      "journal": "International journal of cancer",
      "year": 2013,
      "pmid": "23047306",
      "doi": "10.1002/ijc.27900",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23047306/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24382590",
      "type": "publication",
      "title": "Exome sequencing reveals frequent inactivating mutations in ARID1A, ARID1B, ARID2 and ARID4A in microsatellite unstable colorectal cancer.",
      "journal": "International journal of cancer",
      "year": 2014,
      "pmid": "24382590",
      "doi": "10.1002/ijc.28705",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24382590/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33262464",
      "type": "publication",
      "title": "Exome sequencing identifies ARID2 as a novel tumor suppressor in early-onset sporadic rectal cancer.",
      "journal": "Oncogene",
      "year": 2021,
      "pmid": "33262464",
      "doi": "10.1038/s41388-020-01537-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33262464/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38341515",
      "type": "publication",
      "title": "ARID2 mutations may relay a distinct subset of cutaneous melanoma patients with different outcomes.",
      "journal": "Scientific reports",
      "year": 2024,
      "pmid": "38341515",
      "doi": "10.1038/s41598-024-54136-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38341515/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32071245",
      "type": "publication",
      "title": "Chromatin remodeling factor ARID2 suppresses hepatocellular carcinoma metastasis via DNMT1-Snail axis.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "year": 2020,
      "pmid": "32071245",
      "doi": "10.1073/pnas.1914937117",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32071245/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34512623",
      "type": "publication",
      "title": "ARID1A, ARID1B, and ARID2 Mutations Serve as Potential Biomarkers for Immune Checkpoint Blockade in Patients With Non-Small Cell Lung Cancer.",
      "journal": "Frontiers in immunology",
      "year": 2021,
      "pmid": "34512623",
      "doi": "10.3389/fimmu.2021.670040",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34512623/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33333124",
      "type": "publication",
      "title": "ARID2 Deficiency Correlates with the Response to Immune Checkpoint Blockade in Melanoma.",
      "journal": "The Journal of investigative dermatology",
      "year": 2021,
      "pmid": "33333124",
      "doi": "10.1016/j.jid.2020.11.026",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33333124/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:28124119",
      "type": "publication",
      "title": "Heterozygosity for ARID2 loss-of-function mutations in individuals with a Coffin-Siris syndrome-like phenotype.",
      "journal": "Human genetics",
      "year": 2017,
      "pmid": "28124119",
      "doi": "10.1007/s00439-017-1757-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28124119/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26238514",
      "type": "publication",
      "title": "Mutations in ARID2 are associated with intellectual disabilities.",
      "journal": "Neurogenetics",
      "year": 2015,
      "pmid": "26238514",
      "doi": "10.1007/s10048-015-0454-0",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26238514/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38243407",
      "type": "publication",
      "title": "ARID2, a milder cause of Coffin-Siris Syndrome? Broadening the phenotype with 17 additional individuals.",
      "journal": "American journal of medical genetics. Part A",
      "year": 2024,
      "pmid": "38243407",
      "doi": "10.1002/ajmg.a.63540",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38243407/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33051312",
      "type": "publication",
      "title": "Association between ARID2 and RAS-MAPK pathway in intellectual disability and short stature.",
      "journal": "Journal of medical genetics",
      "year": 2021,
      "pmid": "33051312",
      "doi": "10.1136/jmedgenet-2020-107111",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33051312/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29482581",
      "type": "publication",
      "title": "The chromatin remodeling subunit Baf200 promotes normal hematopoiesis and inhibits leukemogenesis.",
      "journal": "Journal of hematology & oncology",
      "year": 2018,
      "pmid": "29482581",
      "doi": "10.1186/s13045-018-0567-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29482581/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39054516",
      "type": "publication",
      "title": "Revealing the clinical impact of MTOR and ARID2 gene mutations on MALT lymphoma of the alimentary canal using targeted sequencing.",
      "journal": "Diagnostic pathology",
      "year": 2024,
      "pmid": "39054516",
      "doi": "10.1186/s13000-024-01525-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39054516/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25299188",
      "type": "publication",
      "title": "BAF200 is required for heart morphogenesis and coronary artery development.",
      "journal": "PloS one",
      "year": 2014,
      "pmid": "25299188",
      "doi": "10.1371/journal.pone.0109493",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25299188/",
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
      "id": "PMID:29489754",
      "type": "publication",
      "title": "The landscape of genomic alterations across childhood cancers.",
      "journal": "Nature",
      "year": 2018,
      "pmid": "29489754",
      "doi": "10.1038/nature25480",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29489754/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```

