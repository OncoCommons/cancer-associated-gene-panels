# PTCH2 — evidence as a cancer driver

PTCH2 is the PTCH1 paralogue, and almost everything that makes Hedgehog signalling a
cancer story belongs to PTCH1. Five panels list PTCH2 as a tumour suppressor with the
loss-of-function event set. On re-review the literature is genuinely two-sided rather
than simply thin, which is why the verdict is `mixed-signals` rather than
`insufficient`. Pulling against the panels: a dedicated reassessment concluded that **it
is untenable that PTCH2 is a Gorlin syndrome gene and that PTCH2 should not be included
in panels** for its genetic diagnosis, because loss-of-function variants are frequent in
the general population — including **homozygous** loss-of-function carriers with no
clinical phenotype ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)) — and
ClinGen grades PTCH2–nevoid basal cell carcinoma syndrome `Limited` against `Definitive`
for PTCH1. Pulling for them: PTCH2 is reduced in glioma and re-expressing it suppresses
proliferation and invasion through PTEN/AKT
([PMID:36027694](https://pubmed.ncbi.nlm.nih.gov/36027694/)), and a targeted
next-generation-sequencing study of 877 reproductive-cancer patients found two
deleterious PTCH2 frameshifts in cancer patients only
([PMID:34990798](https://pubmed.ncbi.nlm.nih.gov/34990798/)). The single most important
caveat is one of sign: PTCH2 is itself a **transcriptional target** of the Hedgehog
pathway ([PMID:29274272](https://pubmed.ncbi.nlm.nih.gov/29274272/)), so raised PTCH2
marks a pathway that is already on, and the one medulloblastoma model implicating Ptch2
does so through **amplification**, not loss
([PMID:16707443](https://pubmed.ncbi.nlm.nih.gov/16707443/)).

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-09

*Verdict kept at `mixed-signals` on 2026-12-09* after re-testing against the rule that curated sources set the verdict. CACAO and one further source carry PTCH2, which would normally make it `established`. It does not here, because a dedicated reassessment concluded it is **untenable that PTCH2 is a Gorlin syndrome gene and that it should not be on diagnostic panels** ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)), loss-of-function variants being common in healthy people including homozygous carriers, and ClinGen rates the relationship `Limited`. That is a refutation of the gene–disease relationship, not a difference in mode of action.

## Aliases searched

Aliases read from **NCBI Gene GeneID:8643** on 2026-12-08 via E-utilities `esummary`
(`otheraliases`: `PTC2`, `SLC65B2`), and the record was confirmed to be *patched 2* at
1p34.1 before any alias was used.

| Alias | Searched | Yield |
| --- | --- | --- |
| PTCH2 (HGNC symbol) | `PTCH2[Title]` | 39 records; `PTCH2[Title]` restricted to 2021+ gave 30, which is where the two new two-sided papers came from |
| PTC2 | `PTC2[Title]` with cancer terms | Noisy and mostly **not this gene**: `PTC2` in titles is usually the RET/PTC2 thyroid fusion or the yeast Ptc2 phosphatase. Every hit was checked for gene identity; nothing usable that `PTCH2[Title]` had not already returned. |
| SLC65B2 | `SLC65B2` with cancer terms | Checked, empty (0). |
| bare symbol, no `[Title]` | `PTCH2 AND germline AND cancer predisposition`, `PTCH2 AND amplification` | Mapped through the `PTCH2` gene annotation; surfaced the reproductive-cancer germline screen and the glioma reports |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 3 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in the OncoKB cancer gene list |
| CACAO hotspots | listed | — | ClinVar pathogenic: 1 locus/loci (p.R719) |
| CPSR superpanel | listed | — | listed, no role assigned |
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

### Adult solid tumours — TSG, low confidence

The gene entered the literature explicitly as a *putative* tumour suppressor: Smyth and
colleagues cloned PTCH2, screened NBCCS patients, basal cell carcinomas and
medulloblastomas, and found **one** truncating mutation in a medulloblastoma and **one**
splice-donor change in a basal cell carcinoma
([PMID:9931336](https://pubmed.ncbi.nlm.nih.gov/9931336/)). A single NBCCS family with a
functionally inactivating R719Q missense was reported later
([PMID:18285427](https://pubmed.ncbi.nlm.nih.gov/18285427/)) — the same residue CACAO
carries as a ClinVar pathogenic locus, so the catalogue hit and the publication are the
same observation rather than two.

Since the last review, two results have put real weight on the supporting side. In
glioma, PTCH2 expression is reduced in TCGA and in clinical samples and tracks with poor
prognosis; overexpressing PTCH2 suppressed proliferation and invasion of LN229 and
U87-MG, acting through upregulation of PTEN and suppression of AKT
([PMID:36027694](https://pubmed.ncbi.nlm.nih.gov/36027694/)). And targeted sequencing of
877 reproductive-cancer patients against 296 healthy subjects found two deleterious
PTCH2 frameshifts (p.Ser391\*, p.Cys101Alafs\*48) in four cancer patients and none in
controls ([PMID:34990798](https://pubmed.ncbi.nlm.nih.gov/34990798/)). A germline
p.Ser391\* has since been reported again, in a glioma family
([PMID:39800815](https://pubmed.ncbi.nlm.nih.gov/39800815/)).

The same two papers also carry the counter-argument, which is why this is
`mixed-signals` and not `likely`. In that 877-patient study the healthy controls showed
a *higher* overall rate of rare PTCH2/PTCH1 variants than the cancer patients
(P = 0.017), and common minor alleles at three PTCH2 sites were associated with
*decreased* risk. Loss-of-function PTCH2 variants are frequent in the general
population, homozygous carriers included
([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)), and Ptch2 is dispensable
for embryogenesis, acting as a partially redundant Shh receptor alongside Ptch1
([PMID:25448692](https://pubmed.ncbi.nlm.nih.gov/25448692/)). PTCH2 is also long
(1203 amino acids) and broadly expressed, the profile Lawrence 2013 showed reaches
statistical significance by artefact unless mutational heterogeneity is modelled
([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

The one somatic recurrence claim remains a 2019 ultra-deep sequencing study of 38
well-differentiated pancreatic neuroendocrine neoplasms, which reported recurrent
same-position ("hotspot") mutations in DAXX, PTCH2 and CYFIP2, many of them
low-abundance subclonal calls
([PMID:30021865](https://pubmed.ncbi.nlm.nih.gov/30021865/)). One small cohort, no
replication retrieved.

CIViC holds a gene record for PTCH2 (gene 6848) with **zero curated variants**. For
contrast, PTCH1 (gene 4645) carries eight, including Deletion, LOH and Loss-of-function
entries — the paralogue asymmetry is visible in the curation itself.

### Haematological — TSG, low confidence (and no panel claims it)

Ptch2-deficient mice develop a myeloproliferative phenotype, and loss of Ptch2 in either
the niche or the haematopoietic compartment dramatically accelerated JAK2V617F-driven
disease, converting non-lethal chronic MPN into aggressive lethal leukaemia
([PMID:26834157](https://pubmed.ncbi.nlm.nih.gov/26834157/)). This is the clearest
loss-of-function tumour-suppressor result for PTCH2 anywhere in the retrieved
literature. It is murine, it is a single study, and no panel in this repository lists
PTCH2 for haematological disease — so the repository flags PTCH2 loss in the two groups
where the human evidence is weakest and not in the one where the functional evidence is
strongest.

### Paediatric — no driver class supported, low confidence

Reviewed, and the honest answer is `none` rather than the adult TSG call carried across.
Paediatric reporting flags PTCH2 missense and deletion in childhood cancers, but the medulloblastoma
Hedgehog story runs through PTCH1. The one mouse model that implicates Ptch2 in
medulloblastoma does so through **amplification of N-Myc and Ptch2** in Rb/p53-null
cerebellar precursors ([PMID:16707443](https://pubmed.ncbi.nlm.nih.gov/16707443/)) — a
copy-number *gain*, which a deletion event cannot report and whose sign is the
reverse of a TSG call. This is consistent with PTCH2 being a direct target gene of the
Hedgehog pathway, so that its level rises when the pathway is activated
([PMID:29274272](https://pubmed.ncbi.nlm.nih.gov/29274272/)): high PTCH2 in a SHH
medulloblastoma is a *readout* of pathway activation, typically caused by PTCH1 loss,
not evidence that PTCH2 is the driver. No paediatric cohort reporting recurrent somatic
PTCH2 alteration was retrieved.

## Events

### hotspot — mixed (low)

Groups: adult_solid

**Supporting**

- Recurrent same-position PTCH2 mutations reported alongside DAXX and CYFIP2 in 38
  pancreatic neuroendocrine neoplasms sequenced to ~2663× mean coverage; many calls were
  low-abundance (<10% of reads)
  ([PMID:30021865](https://pubmed.ncbi.nlm.nih.gov/30021865/)).

**Refuting**

- A single small cohort with subclonal calls is exactly the recurrence claim Lawrence
  2013 warns about, and PTCH2 is long and broadly expressed
  ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)). No replication cohort
  was retrieved.

### missense — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- PTCH2 R719Q segregated in a Chinese NBCCS family, was absent from 520 controls, and
  functionally failed to inhibit cell proliferation or Hedgehog reporter activity
  ([PMID:18285427](https://pubmed.ncbi.nlm.nih.gov/18285427/)). CACAO carries the same
  residue as a ClinVar pathogenic locus.
- A dual germline PTCH2 change [Ser391\*, Leu104Pro] segregated in a glioma family, and
  the authors propose PTCH2 as a glioma risk factor in a Chinese population
  ([PMID:39800815](https://pubmed.ncbi.nlm.nih.gov/39800815/)).

**Refuting**

- None of the previously published PTCH2 variants in Gorlin families or cases can be
  considered pathogenic or likely pathogenic under current guidelines, and 21
  PTCH1/SUFU-negative Gorlin families carried no pathogenic or likely pathogenic PTCH2
  variant ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)).
- Common PTCH2 minor alleles at rs3795720, rs11573590 and rs11211040 were associated
  with *decreased* reproductive-cancer risk, and healthy controls carried rare variants
  at a higher rate than cancer patients
  ([PMID:34990798](https://pubmed.ncbi.nlm.nih.gov/34990798/)).
- ClinGen grades PTCH2–nevoid basal cell carcinoma syndrome `Limited` (SOP6, classified
  2018-10-12), against `Definitive` for PTCH1.

### truncating — mixed (low)

Groups: adult_solid

**Supporting**

- One truncating mutation in a medulloblastoma and one splice-donor change in a basal
  cell carcinoma, in the gene's original characterisation
  ([PMID:9931336](https://pubmed.ncbi.nlm.nih.gov/9931336/)).
- Two deleterious PTCH2 frameshifts (p.Ser391\*, p.Cys101Alafs\*48) were found in four
  reproductive-cancer patients and in none of 296 healthy subjects
  ([PMID:34990798](https://pubmed.ncbi.nlm.nih.gov/34990798/)).

**Refuting**

- Loss-of-function PTCH2 variants are frequent in the general population
  ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)), so a truncating PTCH2
  call is a weak signal on its own — and in the same reproductive-cancer study the
  control group's overall rare-variant rate was the *higher* of the two
  ([PMID:34990798](https://pubmed.ncbi.nlm.nih.gov/34990798/)).
- Ptch2 is dispensable for embryogenesis and functionally redundant with Ptch1
  ([PMID:25448692](https://pubmed.ncbi.nlm.nih.gov/25448692/)).

### disruption — untested (moderate)

Groups: adult_solid

**Supporting**

- None. No publication retrieved reports a structural variant disrupting PTCH2 as a
  driver event.

**Refuting**

- Nothing addresses it directly. Searched `PTCH2[Title]` (39 hits, 30 of them 2021 or
  later), `PTCH2 AND amplification AND cancer`, `PTCH2 AND germline AND cancer
  predisposition` and the two aliases; no structural-variant report appeared.

### deletion — refuting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- None. No homozygous PTCH2 deletion is reported as a driver event in any retrieved
  publication.

**Refuting**

- **Homozygous loss-of-function PTCH2 carriers exist in the general population with no
  clinical phenotype** ([PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/)).
  Complete biallelic loss of this gene is tolerated in healthy people; reporting it as a
  driver event is hard to justify.
- Ptch2 is dispensable for embryogenesis
  ([PMID:25448692](https://pubmed.ncbi.nlm.nih.gov/25448692/)).
- Where a PTCH2 copy-number event *has* been implicated in a tumour, it was
  **amplification**, in Rb/p53-null mouse medulloblastoma
  ([PMID:16707443](https://pubmed.ncbi.nlm.nih.gov/16707443/)) — the opposite direction
  to the flag, and consistent with PTCH2 being a Hedgehog target gene whose level rises
  with pathway activity ([PMID:29274272](https://pubmed.ncbi.nlm.nih.gov/29274272/)).

## Sources

Resolved through PubMed on 2026-12-08 (PMID:36027694, PMID:34990798, PMID:39800815) and
on 2026-12-04 for the sources carried forward from the previous review. The ClinGen and
CIViC records were read on 2026-12-04; their content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | PTCH2 is not a strong candidate gene for gorlin syndrome predisposition. *Fam Cancer* | 2022 | [PMID:34170463](https://pubmed.ncbi.nlm.nih.gov/34170463/) · [doi](https://doi.org/10.1007/s10689-021-00269-7) |
| 2 | Isolation and characterization of human patched 2 (PTCH2), a putative tumour suppressor gene inbasal cell carcinoma and medulloblastoma on chromosome 1p32. *Hum Mol Genet* | 1999 | [PMID:9931336](https://pubmed.ncbi.nlm.nih.gov/9931336/) · [doi](https://doi.org/10.1093/hmg/8.2.291) |
| 3 | A missense mutation in PTCH2 underlies dominantly inherited NBCCS in a Chinese family. *J Med Genet* | 2008 | [PMID:18285427](https://pubmed.ncbi.nlm.nih.gov/18285427/) · [doi](https://doi.org/10.1136/jmg.2007.055343) |
| 4 | Ptch2 shares overlapping functions with Ptch1 in Smo regulation and limb development. *Dev Biol* | 2015 | [PMID:25448692](https://pubmed.ncbi.nlm.nih.gov/25448692/) · [doi](https://doi.org/10.1016/j.ydbio.2014.10.023) |
| 5 | Ptch2 loss drives myeloproliferation and myeloproliferative neoplasm progression. *J Exp Med* | 2016 | [PMID:26834157](https://pubmed.ncbi.nlm.nih.gov/26834157/) · [doi](https://doi.org/10.1084/jem.20150556) |
| 6 | Lack of Rb and p53 delays cerebellar development and predisposes to large cell anaplastic medulloblastoma through amplification of N-Myc and Ptch2. *Cancer Res* | 2006 | [PMID:16707443](https://pubmed.ncbi.nlm.nih.gov/16707443/) · [doi](https://doi.org/10.1158/0008-5472.CAN-05-3545) |
| 7 | Hotspot DAXX, PTCH2 and CYFIP2 mutations in pancreatic neuroendocrine neoplasms. *Endocr Relat Cancer* | 2019 | [PMID:30021865](https://pubmed.ncbi.nlm.nih.gov/30021865/) · [doi](https://doi.org/10.1530/ERC-18-0120) |
| 8 | The role of the Hedgehog signaling pathway in cancer: A comprehensive review. *Bosn J Basic Med Sci* | 2018 | [PMID:29274272](https://pubmed.ncbi.nlm.nih.gov/29274272/) · [doi](https://doi.org/10.17305/bjbms.2018.2756) |
| 9 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 10 | Reduced PTCH2 expression is associated with glioma development through its regulation of the PTEN/AKT signaling pathway. *Biochem Biophys Res Commun* | 2022 | [PMID:36027694](https://pubmed.ncbi.nlm.nih.gov/36027694/) · [doi](https://doi.org/10.1016/j.bbrc.2022.08.043) |
| 11 | Inherited rare and common variants in PTCH1 and PTCH2 contributing to the predisposition to reproductive cancers. *Gene* | 2022 | [PMID:34990798](https://pubmed.ncbi.nlm.nih.gov/34990798/) · [doi](https://doi.org/10.1016/j.gene.2021.146157) |
| 12 | Dual PTCH2 mutation [Ser391*, Leu104Pro]: unveiling a potential new genetic susceptibility factor for glioma development. *Invest New Drugs* | 2025 | [PMID:39800815](https://pubmed.ncbi.nlm.nih.gov/39800815/) · [doi](https://doi.org/10.1007/s10637-024-01491-7) |
| 13 | ClinGen gene–disease validity — PTCH2 / nevoid basal cell carcinoma syndrome (MONDO:0007187), AD, SOP6: **Limited**, classified 2018-10-12 (PTCH1 on the same disease: **Definitive**) | — | [search.clinicalgenome.org](https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_d189ca00-ba80-49af-9b2e-8523c8d29a44-2018-10-12T213908.660Z) |
| 14 | CIViC — PTCH2 (gene 6848): 0 curated variants; PTCH1 (gene 4645): 8 | — | [civicdb.org](https://civicdb.org/genes/6848) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "PTCH2",
  "hgnc_id": "HGNC:9586",
  "aliases": [
    "PTC2",
    "SLC65B2"
  ],
  "aliases_source": "NCBI Gene GeneID:8643 (otheraliases: PTC2, SLC65B2), read 2026-12-08 via E-utilities esummary; the record was confirmed to be 'patched 2' at 1p34.1. Caution: PTC2 as a search term returns RET/PTC2 thyroid fusion and yeast Ptc2 phosphatase papers, not this gene.",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "The published work on PTCH2 pulls both ways: a dedicated reassessment concluded it is untenable that PTCH2 is a Gorlin syndrome gene and that it should not be on diagnostic panels, because loss-of-function variants are common in healthy people including homozygous carriers (PMID:34170463), while glioma functional work and a reproductive-cancer germline screen support a tumour-suppressor role (PMID:36027694, PMID:34990798). The same germline screen found healthy controls carrying rare variants at a higher rate than cancer patients, the one medulloblastoma model implicating Ptch2 found amplification rather than loss, and the clearest loss-of-function result is murine and haematological - the one group no panel here lists.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "basal cell carcinoma",
        "glioma",
        "pancreatic neuroendocrine neoplasm"
      ],
      "note": "The tumour-suppressor direction has functional support in glioma, where PTCH2 is reduced and its re-expression suppresses proliferation through PTEN/AKT (PMID:36027694), and two deleterious frameshifts were seen in reproductive-cancer patients only (PMID:34990798). Confidence stays low because the same study found a higher rare-variant rate in healthy controls, loss-of-function alleles are common in the population including homozygotes (PMID:34170463), and PTCH2 is long and broadly expressed - the Lawrence 2013 artefact profile."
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
        "myeloproliferative neoplasm"
      ],
      "note": "Reviewed although no panel claims it: Ptch2-deficient mice develop a myeloproliferative phenotype and Ptch2 loss in niche or haematopoietic cells converts chronic JAK2V617F MPN into lethal leukaemia (PMID:26834157). This is the clearest loss-of-function result for PTCH2 anywhere retrieved, but it is murine and singular, and no human haematological cohort was found."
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
      "note": "Reviewed and recorded as none rather than carrying the adult TSG call across: no paediatric cohort reporting recurrent somatic PTCH2 alteration was retrieved, the medulloblastoma Hedgehog story belongs to PTCH1, and the one mouse model implicating Ptch2 found amplification of N-Myc and Ptch2 (PMID:16707443) - a copy-number gain whose sign is the reverse of the panel's deletion flag."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:30021865"
      ],
      "refuting": [
        "PMID:23770567"
      ],
      "note": "Recurrent same-position PTCH2 mutations were reported alongside DAXX and CYFIP2 in 38 pancreatic neuroendocrine neoplasms, many of them low-abundance subclonal calls. One small cohort with no replication retrieved, in a long broadly expressed gene - the recurrence claim Lawrence 2013 warns about."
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
        "PMID:18285427",
        "PMID:39800815"
      ],
      "refuting": [
        "PMID:34170463",
        "PMID:34990798",
        "CLINGEN:PTCH2-nbccs"
      ],
      "note": "PTCH2 R719Q segregated in one Chinese NBCCS family, was absent from 520 controls and was functionally inactivating, and CACAO carries that residue as a ClinVar pathogenic locus; a dual germline change was later proposed as a glioma risk factor in one family. Against that, the 2022 reassessment judged that no published PTCH2 variant in a Gorlin family meets current pathogenicity criteria, common PTCH2 minor alleles tracked with decreased reproductive-cancer risk, and ClinGen grades the relationship Limited."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:9931336",
        "PMID:34990798"
      ],
      "refuting": [
        "PMID:34170463",
        "PMID:25448692"
      ],
      "note": "One truncating mutation in a medulloblastoma and one splice-donor change in a basal cell carcinoma in the 1999 characterisation, plus two deleterious frameshifts seen in four reproductive-cancer patients and no healthy control. Against that, loss-of-function PTCH2 variants are frequent in the general population and Ptch2 is dispensable for embryogenesis and functionally redundant with Ptch1, so a truncating call carries little weight on its own."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No publication retrieved reports a structural variant disrupting PTCH2 as a driver event. Searched PTCH2[Title] (39 records, 30 of them 2021 or later), the two NCBI aliases with cancer terms, and bare-symbol searches for amplification and germline predisposition; nothing on structural variants appeared."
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
        "PMID:34170463",
        "PMID:25448692",
        "PMID:16707443"
      ],
      "note": "Homozygous loss-of-function PTCH2 carriers exist in the general population with no clinical phenotype, and Ptch2 is dispensable for embryogenesis - complete biallelic loss is tolerated. Where a PTCH2 copy-number event has been implicated in a tumour it was amplification, in Rb/p53-null mouse medulloblastoma, consistent with PTCH2 being a Hedgehog target gene whose level rises with pathway activity (PMID:29274272)."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 3 entries, best 2 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "absent",
      "role": "",
      "detail": "not in NCG",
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
      "status": "listed",
      "role": "",
      "detail": "ClinVar pathogenic: 1 locus/loci (p.R719)",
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
      "id": "PMID:34170463",
      "type": "publication",
      "title": "PTCH2 is not a strong candidate gene for gorlin syndrome predisposition.",
      "journal": "Familial cancer",
      "year": 2022,
      "pmid": "34170463",
      "doi": "10.1007/s10689-021-00269-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34170463/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:9931336",
      "type": "publication",
      "title": "Isolation and characterization of human patched 2 (PTCH2), a putative tumour suppressor gene inbasal cell carcinoma and medulloblastoma on chromosome 1p32.",
      "journal": "Human molecular genetics",
      "year": 1999,
      "pmid": "9931336",
      "doi": "10.1093/hmg/8.2.291",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9931336/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:18285427",
      "type": "publication",
      "title": "A missense mutation in PTCH2 underlies dominantly inherited NBCCS in a Chinese family.",
      "journal": "Journal of medical genetics",
      "year": 2008,
      "pmid": "18285427",
      "doi": "10.1136/jmg.2007.055343",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18285427/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25448692",
      "type": "publication",
      "title": "Ptch2 shares overlapping functions with Ptch1 in Smo regulation and limb development.",
      "journal": "Developmental biology",
      "year": 2015,
      "pmid": "25448692",
      "doi": "10.1016/j.ydbio.2014.10.023",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25448692/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26834157",
      "type": "publication",
      "title": "Ptch2 loss drives myeloproliferation and myeloproliferative neoplasm progression.",
      "journal": "The Journal of experimental medicine",
      "year": 2016,
      "pmid": "26834157",
      "doi": "10.1084/jem.20150556",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26834157/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:16707443",
      "type": "publication",
      "title": "Lack of Rb and p53 delays cerebellar development and predisposes to large cell anaplastic medulloblastoma through amplification of N-Myc and Ptch2.",
      "journal": "Cancer research",
      "year": 2006,
      "pmid": "16707443",
      "doi": "10.1158/0008-5472.CAN-05-3545",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16707443/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:30021865",
      "type": "publication",
      "title": "Hotspot DAXX, PTCH2 and CYFIP2 mutations in pancreatic neuroendocrine neoplasms.",
      "journal": "Endocrine-related cancer",
      "year": 2019,
      "pmid": "30021865",
      "doi": "10.1530/ERC-18-0120",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30021865/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29274272",
      "type": "publication",
      "title": "The role of the Hedgehog signaling pathway in cancer: A comprehensive review.",
      "journal": "Bosnian journal of basic medical sciences",
      "year": 2018,
      "pmid": "29274272",
      "doi": "10.17305/bjbms.2018.2756",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29274272/",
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
    },
    {
      "id": "PMID:36027694",
      "type": "publication",
      "title": "Reduced PTCH2 expression is associated with glioma development through its regulation of the PTEN/AKT signaling pathway.",
      "journal": "Biochemical and biophysical research communications",
      "year": 2022,
      "pmid": "36027694",
      "doi": "10.1016/j.bbrc.2022.08.043",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36027694/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34990798",
      "type": "publication",
      "title": "Inherited rare and common variants in PTCH1 and PTCH2 contributing to the predisposition to reproductive cancers.",
      "journal": "Gene",
      "year": 2022,
      "pmid": "34990798",
      "doi": "10.1016/j.gene.2021.146157",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34990798/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39800815",
      "type": "publication",
      "title": "Dual PTCH2 mutation [Ser391*, Leu104Pro]: unveiling a potential new genetic susceptibility factor for glioma development.",
      "journal": "Investigational new drugs",
      "year": 2025,
      "pmid": "39800815",
      "doi": "10.1007/s10637-024-01491-7",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39800815/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "CLINGEN:PTCH2-nbccs",
      "type": "database",
      "title": "ClinGen gene-disease validity - PTCH2 / nevoid basal cell carcinoma syndrome (MONDO:0007187), AD, SOP6: Limited, classified 2018-10-12",
      "journal": "ClinGen",
      "year": 2018,
      "pmid": "",
      "doi": "",
      "url": "https://search.clinicalgenome.org/kb/gene-validity/CGGV:assertion_d189ca00-ba80-49af-9b2e-8523c8d29a44-2018-10-12T213908.660Z",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "CIVIC:PTCH2",
      "type": "database",
      "title": "CIViC - PTCH2 (gene 6848): 0 curated variants; PTCH1 (gene 4645): 8",
      "journal": "CIViC",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://civicdb.org/genes/6848",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
