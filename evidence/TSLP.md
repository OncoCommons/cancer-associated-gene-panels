# TSLP — evidence as a cancer driver

TSLP encodes thymic stromal lymphopoietin, an epithelium-derived cytokine that
primes dendritic cells for Th2 responses; it is best known in allergy, and the
anti-TSLP antibody tezepelumab is an approved **asthma** drug with ongoing
trials in COPD, not an oncology agent
([PMID:41791676](https://pubmed.ncbi.nlm.nih.gov/41791676/)). It is listed
as a **TSG** in adult solid tumours. Nothing supports that. No cohort reports
recurrent TSLP mutation, amplification, deletion or rearrangement in any tumour
type. What exists instead is a microenvironment literature that **contradicts
itself**: TSLP promotes breast cancer progression through a tumour–myeloid axis
in one study and is shown to be essentially absent from human breast cancer in
another; it promotes melanoma and cervical cancer in some hands and inhibits
colon tumour growth in others. *Nature Reviews Cancer* summarised the field's
position in a title — context is key. There is also a specific trap here worth
naming: TSLP's strongest haematological association is as the **ligand** of
CRLF2, and the driver in CRLF2-rearranged B-ALL is CRLF2, not TSLP.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Aliases searched

**TSLP has no alias.** The "Also known as" field for NCBI GeneID:85480 is empty,
and HGNC:30743 records no `alias_symbol` (both re-read 2026-12-08 through
E-utilities and `rest.genenames.org`). The symbol is also the universal
abbreviation of the protein name in the literature, so a `TSLP[Title]` search is
not narrow in the way a bare HGNC symbol usually is.

| Query | Yield |
| --- | --- |
| `TSLP[Title] AND (cancer OR tumor OR tumour OR carcinoma OR leukemia)[Title]` | 29 records. Entirely immunological and microenvironmental; no mutational or copy-number study among them. |
| `TSLP[Title] AND (passenger OR artefact OR false positive OR reappraisal OR revisited OR no evidence)[Title]` | 1 record — and it is the single most important paper in this file, a systematic negative replication in breast cancer. |
| `TSLP[Title] AND (tumor OR tumour OR cancer OR carcinoma)[Title] AND (target OR therapy OR blockade OR immunotherapy)[Title]` | 50 records, run 2026-12-08 to test the `treatment` class deliberately. All preclinical or microenvironmental; no oncology trial selects or doses patients on TSLP status. |
| Haematological and paediatric terms within the main query | Returned the CRLF2 B-ALL papers, in which TSLP is the receptor's ligand rather than the altered gene. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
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

### Adult solid tumours — no driver class supported; the panel says TSG

The positive claim and its refutation sit side by side, which is why the verdict
is `mixed-signals` rather than `insufficient`. **The distinction matters and is
the one the vocabulary keeps sharp:** `insufficient` would say nobody has
published enough to judge. People have published plenty about TSLP in cancer;
they disagree, and one of them replicated the leading positive claim and could
not find it.

**For.** A tumour–myeloid cell axis mediated by IL-1α and TSLP promotes the
progression of breast cancer ([PMID:29556001](https://pubmed.ncbi.nlm.nih.gov/29556001/)).
Keratinocyte-derived TSLP promotes growth and metastasis of melanoma by
regulating the tumour-associated immune microenvironment
([PMID:36107619](https://pubmed.ncbi.nlm.nih.gov/36107619/)).

**Against.** A systematic assessment of TSLP at mRNA and protein level across
human breast cancer cell lines, large-scale public transcriptomic datasets and
primary human breast tumours found TSLP production marginal, present in under
10% of tumours, **lower in breast cancer than in normal breast tissue**, and with
no functional TSLP receptor detectable on haematopoietic or stromal cells in the
tumour microenvironment; the authors conclude the pathway is not significantly
active in human breast cancer and that the data do not support targeting it
([PMID:27622057](https://pubmed.ncbi.nlm.nih.gov/27622057/)). Independently, TSLP
has been reported to **inhibit** human colon tumour growth by promoting apoptosis
of tumour cells ([PMID:26919238](https://pubmed.ncbi.nlm.nih.gov/26919238/)).
*Nature Reviews Cancer* had already flagged the problem
([PMID:23175117](https://pubmed.ncbi.nlm.nih.gov/23175117/)).

Note what the "against" column is not: it is not evidence that TSLP is a tumour
suppressor and so it does not rescue the panel's TSG call either. It is evidence
that the direction of TSLP's effect depends on tissue and model, and that the
best-known positive claim failed replication in primary human material. Neither
side reports a somatic TSLP alteration, so the class is `none` — reviewed, and
the evidence supports no driver role.

**And no `treatment` class.** This was tested deliberately, because a drug does
exist against the protein: tezepelumab, an anti-TSLP antibody, is approved for
severe asthma with trials ongoing in COPD and other inflammatory disease
([PMID:41791676](https://pubmed.ncbi.nlm.nih.gov/41791676/)). It is not an
oncology drug, no cancer trial selects or doses patients on TSLP status, and the
one systematic human assessment of the pathway in a tumour type concluded the
data do not support targeting it there
([PMID:27622057](https://pubmed.ncbi.nlm.nih.gov/27622057/)). Naming a drug is
not the same as showing the gene's status changes who gets treated, so the
`treatment` class is not recorded and the rule that would make a
treatment-only gene `established` does not apply.

One structural caveat applies to every expression finding above and matters for a
panel: TSLP is secreted by epithelium and acts on immune cells, so its measured
level in a tumour sample reflects stroma and infiltrate as much as the malignant
clone. That is an argument against reading TSLP as a tumour-cell-intrinsic gene
at all, which is what a driver gene panel is for.

### Haematological — reviewed, no driver class supported

TSLP's haematological prominence is real but belongs to a different gene. CRLF2
encodes the TSLP receptor α-chain, and CRLF2 rearrangement is the recurrent
driver lesion in Ph-like / CRLF2-rearranged B-ALL; TSLP appears in that
literature as the **ligand** that signals through the oncoprotein
([PMID:22915648](https://pubmed.ncbi.nlm.nih.gov/22915648/)), and has been
proposed as a *therapy* in CRLF2 B-ALL rather than as an altered gene
([PMID:36613920](https://pubmed.ncbi.nlm.nih.gov/36613920/)). That proposal is
preclinical and would use TSLP as the agent, not TSLP genotype as the
selector, so it does not make the gene `treatment` class either. No recurrent
somatic TSLP alteration is reported in any haematological malignancy. Class
`none`. No panel in this repository lists TSLP in this group — correctly, on this
evidence.

### Paediatric — reviewed, no driver class supported

The same CRLF2 point applies and is if anything sharper, since CRLF2-rearranged
B-ALL is largely a paediatric and adolescent disease. The altered gene there is
CRLF2; TSLP is its ligand. No paediatric cohort reports TSLP alteration. No panel
here lists TSLP in this group.

### A note on the germline flag

Germline reporting here was switched on indiscriminately, TSLP included.
The germline TSLP literature that exists is about **asthma and atopic disease**
— the review above is largely a survey of TSLP single-nucleotide polymorphisms
in allergic phenotypes ([PMID:41791676](https://pubmed.ncbi.nlm.nih.gov/41791676/)).
Atopy is not a neoplastic phenotype, so this is explicitly **not** a `germline`
class: in this schema `germline` means germline predisposition to cancer, and no
cancer predisposition has been described for TSLP.

## Events

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No recurrent TSLP codon has been described in any tumour type.

**Refuting**

- There is no TSLP mutation literature of any kind to weigh. Lawrence 2013 is the standing caution should recurrence in a single statistical analysis ever be offered as support ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).
- CACAO, which collates cancerhotspots, ClinVar pathogenic and CIViC entries, carries no TSLP row of any kind (checked 2026-12-08).

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None. No cancer-associated TSLP missense substitution has been described.

**Refuting**

- None found.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- The loss-of-function reading this flag encodes has no support and one direct counter-observation: TSLP is already expressed at lower levels in breast cancer than in normal breast, with no detectable receptor signalling in the microenvironment ([PMID:27622057](https://pubmed.ncbi.nlm.nih.gov/27622057/)), so low TSLP is the baseline state rather than a selected tumour event.

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None. No TSLP fusion or structural rearrangement has been reported in a tumour. The structurally rearranged gene in the TSLP pathway is **CRLF2**, which is a different gene.

**Refuting**

- None found.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal gain at 5q22.1 has been attributed to TSLP.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- None found; homozygous TSLP deletion has not been reported.

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None. The germline TSLP literature that exists is about asthma and atopic disease, not cancer predisposition ([PMID:41791676](https://pubmed.ncbi.nlm.nih.gov/41791676/)).

**Refuting**

- None found. No per-gene germline information is carried for TSLP. CPSR's predisposition superpanel does not carry TSLP (checked 2026-12-08).

## Sources

Publications 1–8 were resolved through PubMed on 2026-12-08 in the previous
review of this gene and are carried over unchanged; publication 9 was resolved
in this session on the same date. The empty alias fields and map location were
re-read from NCBI Gene and HGNC on 2026-12-08; database content can change
under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | A tumor-myeloid cell axis, mediated via the cytokines IL-1α and TSLP, promotes the progression of breast cancer. *Nature immunology* | 2018 | [PMID:29556001](https://pubmed.ncbi.nlm.nih.gov/29556001/) · [doi](https://doi.org/10.1038/s41590-018-0066-6) |
| 2 | No evidence for TSLP pathway activity in human breast cancer. *Oncoimmunology* | 2016 | [PMID:27622057](https://pubmed.ncbi.nlm.nih.gov/27622057/) · [doi](https://doi.org/10.1080/2162402X.2016.1178438) |
| 3 | Thymic stromal lymphopoietin (TSLP) inhibits human colon tumor growth by promoting apoptosis of tumor cells. *Oncotarget* | 2016 | [PMID:26919238](https://pubmed.ncbi.nlm.nih.gov/26919238/) · [doi](https://doi.org/10.18632/oncotarget.7614) |
| 4 | Keratinocyte-derived cytokine TSLP promotes growth and metastasis of melanoma by regulating the tumor-associated immune microenvironment. *JCI insight* | 2022 | [PMID:36107619](https://pubmed.ncbi.nlm.nih.gov/36107619/) · [doi](https://doi.org/10.1172/jci.insight.161438) |
| 5 | Tumour immunology: Context is key for TSLP. *Nature reviews. Cancer* | 2012 | [PMID:23175117](https://pubmed.ncbi.nlm.nih.gov/23175117/) · [doi](https://doi.org/10.1038/nrc3405) |
| 6 | Differences in signaling through the B-cell leukemia oncoprotein CRLF2 in response to TSLP and through mutant JAK2. *Blood* | 2012 | [PMID:22915648](https://pubmed.ncbi.nlm.nih.gov/22915648/) · [doi](https://doi.org/10.1182/blood-2012-02-413252) |
| 7 | TSLP as a Potential Therapy in the Treatment of CRLF2 B Cell Acute Lymphoblastic Leukemia. *International journal of molecular sciences* | 2022 | [PMID:36613920](https://pubmed.ncbi.nlm.nih.gov/36613920/) · [doi](https://doi.org/10.3390/ijms24010474) |
| 8 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 9 | Thymic stromal lymphopoietin (TSLP) - pro-inflammatory cytokine and antimicrobial peptide. *Biochim Biophys Acta Mol Cell Res* | 2026 | [PMID:41791676](https://pubmed.ncbi.nlm.nih.gov/41791676/) · [doi](https://doi.org/10.1016/j.bbamcr.2026.120127) |
| 10 | NCBI Gene — TSLP (GeneID:85480), 5q22.1, 'Also known as' field empty | — | [ncbi.nlm.nih.gov/gene/85480](https://www.ncbi.nlm.nih.gov/gene/85480) |
| 11 | HGNC — TSLP (HGNC:30743), no alias_symbol recorded | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:30743) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "TSLP",
  "hgnc_id": "HGNC:30743",
  "aliases": [],
  "aliases_source": "NCBI Gene GeneID:85480 ('Also known as' field is empty) and HGNC:30743 (no alias_symbol recorded), both re-read 2026-12-08; TSLP has no alternative symbol, so the single-symbol search is the complete search",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "No cohort reports recurrent TSLP mutation, amplification, deletion or rearrangement, so the panel's TSG call has no mutational basis; the published work is a microenvironment literature that contradicts itself, with a tumour-myeloid TSLP axis promoting breast cancer in one study and a systematic negative replication finding the pathway essentially inactive in human breast cancer in another. The only drug against TSLP, tezepelumab, is an asthma antibody rather than an oncology agent, so no treatment class is recorded either, and TSLP's strongest haematological association is as the ligand of CRLF2, where the driver is CRLF2.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "breast",
        "melanoma",
        "colorectal"
      ],
      "note": "Reviewed and no driver role supported: no somatic TSLP alteration is reported anywhere, the published effects run in opposite directions across breast, melanoma and colon, and the best-known positive claim failed a systematic replication in primary human breast tissue. A treatment class was tested for and not recorded: tezepelumab targets TSLP but is an asthma drug, and no oncology trial selects or doses on TSLP status."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "CRLF2-rearranged B-cell acute lymphoblastic leukaemia"
      ],
      "note": "TSLP appears prominently in the B-ALL literature only as the ligand of the CRLF2 receptor and as a proposed therapeutic agent; the recurrent driver lesion is CRLF2 rearrangement, and no recurrent somatic TSLP alteration is reported in any haematological malignancy. Using TSLP as an agent is not the same as TSLP status selecting treatment, so the class is none rather than treatment."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "CRLF2-rearranged B-cell acute lymphoblastic leukaemia"
      ],
      "note": "The CRLF2 point applies with more force because CRLF2-rearranged B-ALL is largely a paediatric and adolescent disease, but the altered gene is CRLF2 and no paediatric cohort reports TSLP alteration."
    }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:23770567"
      ],
      "note": "No recurrent TSLP codon has been described in any tumour type, and CACAO carries no TSLP entry of any kind. Lawrence 2013 is the standing caution should recurrence in a single statistical analysis ever be offered as support."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cancer-associated TSLP missense substitution has been described, and nothing published argues against one."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:27622057"
      ],
      "note": "No truncating TSLP mutation has been reported. The loss-of-function reading has one direct counter-observation: TSLP is already expressed at lower levels in breast cancer than in normal breast with no detectable receptor signalling, so low TSLP is the baseline rather than a selected tumour event."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No TSLP fusion or structural rearrangement has been reported in a tumour. The structurally rearranged gene in this pathway is CRLF2, a different gene."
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
      "note": "No focal gain at 5q22.1 has been attributed to TSLP, and nothing published addresses the question either way."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "Homozygous TSLP deletion has not been reported, and nothing published addresses the question either way."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:41791676"
      ],
      "note": "No cancer predisposition has been described for TSLP; the germline TSLP literature is single-nucleotide polymorphisms in asthma and atopic disease, which is not a neoplastic phenotype and so is not a germline class in this schema. Germline reporting here was switched on indiscriminately and carries no per-gene information."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "absent",
      "role": "",
      "detail": "in CancerMine but BELOW the threshold: 2 entries, best 1 citation(s), 0 reaching 3 (rule: >=2 entries at >=3 citations)",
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
      "id": "PMID:29556001",
      "type": "publication",
      "title": "A tumor-myeloid cell axis, mediated via the cytokines IL-1α and TSLP, promotes the progression of breast cancer.",
      "journal": "Nature immunology",
      "year": 2018,
      "pmid": "29556001",
      "doi": "10.1038/s41590-018-0066-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29556001/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27622057",
      "type": "publication",
      "title": "No evidence for TSLP pathway activity in human breast cancer.",
      "journal": "Oncoimmunology",
      "year": 2016,
      "pmid": "27622057",
      "doi": "10.1080/2162402X.2016.1178438",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27622057/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26919238",
      "type": "publication",
      "title": "Thymic stromal lymphopoietin (TSLP) inhibits human colon tumor growth by promoting apoptosis of tumor cells.",
      "journal": "Oncotarget",
      "year": 2016,
      "pmid": "26919238",
      "doi": "10.18632/oncotarget.7614",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26919238/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36107619",
      "type": "publication",
      "title": "Keratinocyte-derived cytokine TSLP promotes growth and metastasis of melanoma by regulating the tumor-associated immune microenvironment.",
      "journal": "JCI insight",
      "year": 2022,
      "pmid": "36107619",
      "doi": "10.1172/jci.insight.161438",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36107619/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23175117",
      "type": "publication",
      "title": "Tumour immunology: Context is key for TSLP.",
      "journal": "Nature reviews. Cancer",
      "year": 2012,
      "pmid": "23175117",
      "doi": "10.1038/nrc3405",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23175117/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:22915648",
      "type": "publication",
      "title": "Differences in signaling through the B-cell leukemia oncoprotein CRLF2 in response to TSLP and through mutant JAK2.",
      "journal": "Blood",
      "year": 2012,
      "pmid": "22915648",
      "doi": "10.1182/blood-2012-02-413252",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22915648/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36613920",
      "type": "publication",
      "title": "TSLP as a Potential Therapy in the Treatment of CRLF2 B Cell Acute Lymphoblastic Leukemia.",
      "journal": "International journal of molecular sciences",
      "year": 2022,
      "pmid": "36613920",
      "doi": "10.3390/ijms24010474",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36613920/",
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
      "id": "NCBIGene:85480",
      "type": "database",
      "title": "NCBI Gene - TSLP (GeneID:85480), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/85480",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:30743",
      "type": "database",
      "title": "HGNC - TSLP (HGNC:30743), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:30743",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41791676",
      "type": "publication",
      "title": "Thymic stromal lymphopoietin (TSLP) - pro-inflammatory cytokine and antimicrobial peptide.",
      "journal": "Biochimica et biophysica acta. Molecular cell research",
      "year": 2026,
      "pmid": "41791676",
      "doi": "10.1016/j.bbamcr.2026.120127",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41791676/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
