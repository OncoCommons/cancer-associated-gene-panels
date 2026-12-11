# ZFYVE19 — evidence as a cancer driver

ZFYVE19 encodes ANCHR, a FYVE-domain protein that retains VPS4 at the midbody
and so enforces the Aurora-B-dependent abscission checkpoint. It is listed
as a **TSG** in adult solid tumours. **ZFYVE19 has essentially no cancer
literature.** A bare, unrestricted PubMed search for the symbol returns 22
records in total, and all but one of the human-disease papers are about
`PFIC9` — biallelic loss-of-function ZFYVE19 causing congenital hepatic
fibrosis, sclerosing cholangiopathy and high-GGT cholestasis, a recessive
paediatric liver disease. No cohort reports a somatic ZFYVE19 alteration in any
tumour.

The one cancer record exists only because the alias was searched. Under the
alias **MPFYVE**, a 2003 *Oncogene* paper reports that a rare but recurring
t(11;15)(q23;q14) fuses MLL (KMT2A) to this gene in a leukaemia patient
([PMID:12618766](https://pubmed.ncbi.nlm.nih.gov/12618766/)). That is a single
patient, in a haematological malignancy, in which the oncogenic driver is KMT2A —
and it is invisible to any search on the approved symbol.

**Verdict:** `insufficient` · **Reviewed:** 2026-12-08

## Aliases searched

Aliases read from NCBI Gene (GeneID:84936, ZFYVE19 at 15q15.1) and HGNC:20758 on
2026-12-08. This gene is the clearest example in the batch of why the
alias step is not optional.

| Query | Yield |
| --- | --- |
| `ZFYVE19` (bare, unrestricted — maps through MeSH and gene annotations) | **22 records in all of PubMed.** Twelve are PFIC9/cholestasis case reports, series and mouse work; the rest are unrelated (a neutrophil proteome, a Salmonella CRISPR screen, a dental-caries Mendelian randomisation, a dairy-cow rumen study). |
| `(ZFYVE19 OR ANCHR OR MPFYVE OR PFIC9)[Title] AND (cancer OR tumor OR carcinoma OR abscission OR cholestasis OR variants)[Title]` | 9 records: eight cholestasis, one the ANCHR abscission-checkpoint paper. **No cancer record.** |
| `MPFYVE` (via the bare search above) | **The only cancer record in the gene's entire literature** — the MLL fusion paper, which uses `MPFYVE` and never the symbol `ZFYVE19`. A review keyed on the approved symbol alone would have reported "no cancer literature whatsoever" for a gene that has exactly one paper, and would have missed it. |
| `ANCHR[Title]` | Returns the cell-biology paper plus unrelated hits (`ANCHR` is also a trial acronym and a common word fragment); checked individually. |
| `ZFYVE19[Title] AND (passenger OR artefact OR false positive OR reappraisal OR revisited)[Title]` | Checked, empty. |

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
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

### Adult solid tumours — reviewed, no driver role supported; the panel says TSG

There is no adult solid tumour evidence for ZFYVE19 of any kind — no cohort, no
model, no expression study, no copy-number report. The class is `none`:
reviewed, and the evidence supports no driver role. The panel's TSG call is not
contradicted so much as unfounded; nothing has been published that could support
or refute it in this setting.

What is known about the protein is suggestive rather than evidential. ANCHR
mediates Aurora-B-dependent abscission checkpoint control through retention of
VPS4 ([PMID:24814515](https://pubmed.ncbi.nlm.nih.gov/24814515/)), and ZFYVE19
deficiency has been characterised as a ciliopathy involving failure of cell
division with cell death
([PMID:38816193](https://pubmed.ncbi.nlm.nih.gov/38816193/)). A gene that
enforces a mitotic checkpoint is a plausible tumour suppressor on paper. But
"plausible on paper" is exactly the kind of claim this repository exists to
distinguish from evidence, and the second finding cuts the other way: ZFYVE19
loss causes cell **death**, not uncontrolled division.

The germline-disease literature deserves one note for the maintainer. Biallelic
loss-of-function ZFYVE19 causes congenital hepatic fibrosis and sclerosing
cholangiopathy ([PMID:32737136](https://pubmed.ncbi.nlm.nih.gov/32737136/)), with
long-term outcomes now described in a patient series
([PMID:39894731](https://pubmed.ncbi.nlm.nih.gov/39894731/)). Chronic biliary
disease is a recognised risk context for cholangiocarcinoma in general, but no
reviewed publication located reports malignancy in ZFYVE19 patients, so this is
flagged as an open question rather than as evidence.

### Haematological — reviewed, no driver class supported

One record, found only under the alias. A rare but recurring t(11;15)(q23;q14)
produced in-frame `MLL-AF15q14` **and** `MLL-MPFYVE` fusion transcripts in a
single patient sample, with the authors concluding the MLL-MPFYVE fusion "may be
functionally important in the leukaemia process in at least some patients"
carrying the translocation
([PMID:12618766](https://pubmed.ncbi.nlm.nih.gov/12618766/)). MPFYVE sits roughly
170 kb telomeric to AF15q14 on chromosome 15, which is why one translocation
produced both.

This is a *KMT2A*-rearrangement finding. ZFYVE19 is a 3' partner contributing
sequence to a fusion whose oncogenic activity comes from MLL; one patient does not
establish a class, and no subsequent cohort has reported `KMT2A::ZFYVE19`. Class
`none`, confidence low. No panel in this repository lists ZFYVE19 in this group.

### Paediatric — reviewed, no driver class supported

The MLL fusion patient is indexed under the MeSH term "Child", and KMT2A
rearrangement is characteristically an infant and paediatric lesion, so the single
cancer record above is as much a paediatric finding as a haematological one. The
much larger paediatric ZFYVE19 literature is **not** oncological: it is PFIC9, a
recessive cholestatic liver disease of infancy and childhood
([PMID:32737136](https://pubmed.ncbi.nlm.nih.gov/32737136/),
[PMID:39894731](https://pubmed.ncbi.nlm.nih.gov/39894731/)). No paediatric tumour
cohort reports ZFYVE19 alteration. No panel here lists ZFYVE19 in this group.

## Events

### disruption — untested (low)

Groups: adult_solid

**Supporting**

- None **in adult solid tumours**, the group this flag is set in.

**Refuting**

- The single structural event ever reported for this gene is an `MLL-MPFYVE` fusion from a t(11;15) in one leukaemia patient ([PMID:12618766](https://pubmed.ncbi.nlm.nih.gov/12618766/)), where the oncogenic driver is KMT2A. It is haematological, unreplicated, and does not support reporting ZFYVE19 disruption in an adult solid tumour.

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic ZFYVE19 mutation of any kind has been reported in any tumour.

**Refuting**

- There is nothing to refute: the gene's entire PubMed footprint is 22 records, of which one concerns cancer. Lawrence 2013 is the standing caution should single-analysis recurrence ever be offered as support ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)).

### missense — untested (low)

Groups: adult_solid

**Supporting**

- None in cancer.

**Refuting**

- The only characterised ZFYVE19 variants are germline and biallelic, and they cause cholestatic liver disease rather than a tumour phenotype ([PMID:32737136](https://pubmed.ncbi.nlm.nih.gov/32737136/)). A somatic ZFYVE19 missense call has no published oncological interpretation.

### truncating — untested (low)

Groups: adult_solid

**Supporting**

- None. No somatic truncating ZFYVE19 mutation has been reported in a tumour.

**Refuting**

- Biallelic loss of function is well characterised — as a recessive developmental liver disease, not as cancer ([PMID:32737136](https://pubmed.ncbi.nlm.nih.gov/32737136/)). At the cellular level ZFYVE19 deficiency causes failure of cell division **with cell death** ([PMID:38816193](https://pubmed.ncbi.nlm.nih.gov/38816193/)), which is the opposite of what a tumour-suppressor loss is expected to produce.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- None. No focal gain at 15q15.1 has been attributed to ZFYVE19.

**Refuting**

- None found.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None.

**Refuting**

- No homozygous somatic ZFYVE19 deletion has been reported, and the cell-death phenotype on loss argues against biallelic loss being tolerated in a growing tumour ([PMID:38816193](https://pubmed.ncbi.nlm.nih.gov/38816193/)).

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None for cancer predisposition.

**Refuting**

- The germline ZFYVE19 phenotype is **PFIC9**: biallelic loss-of-function causing congenital hepatic fibrosis, sclerosing cholangiopathy and high-GGT cholestasis ([PMID:32737136](https://pubmed.ncbi.nlm.nih.gov/32737136/)), with long-term outcomes described in a patient series ([PMID:39894731](https://pubmed.ncbi.nlm.nih.gov/39894731/)). It is recessive and hepatological; a germline ZFYVE19 variant returned from a tumour-normal pair is a carrier or liver-disease finding, not a cancer predisposition call. Whether chronic ZFYVE19-related cholangiopathy carries cholangiocarcinoma risk is an open question that no reviewed publication answers.

## Sources

Publications resolved through PubMed on 2026-12-08. Aliases and map location read
from NCBI Gene and HGNC on the same date; database content can change under a
stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | A t(11;15) fuses MLL to two different genes, AF15q14 and a novel gene MPFYVE on chromosome 15. *Oncogene* | 2003 | [PMID:12618766](https://pubmed.ncbi.nlm.nih.gov/12618766/) · [doi](https://doi.org/10.1038/sj.onc.1206273) |
| 2 | ANCHR mediates Aurora-B-dependent abscission checkpoint control through retention of VPS4. *Nature cell biology* | 2014 | [PMID:24814515](https://pubmed.ncbi.nlm.nih.gov/24814515/) · [doi](https://doi.org/10.1038/ncb2959) |
| 3 | Biallelic loss-of-function ZFYVE19 mutations are associated with congenital hepatic fibrosis, sclerosing cholangiopathy and high-GGT cholestasis. *Journal of medical genetics* | 2021 | [PMID:32737136](https://pubmed.ncbi.nlm.nih.gov/32737136/) · [doi](https://doi.org/10.1136/jmedgenet-2019-106706) |
| 4 | ZFYVE19 deficiency: a ciliopathy involving failure of cell division, with cell death. *Journal of medical genetics* | 2024 | [PMID:38816193](https://pubmed.ncbi.nlm.nih.gov/38816193/) · [doi](https://doi.org/10.1136/jmg-2023-109779) |
| 5 | Clinical features and long-term outcomes of patients with ZFYVE19 variants. *Digestive and liver disease : official journal of the Italian Society of Gastroenterology and the Italian Association for the Study of the Liver* | 2025 | [PMID:39894731](https://pubmed.ncbi.nlm.nih.gov/39894731/) · [doi](https://doi.org/10.1016/j.dld.2025.01.183) |
| 6 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 7 | NCBI Gene — ZFYVE19 (GeneID:84936), 15q15.1, aliases ANCHR, MPFYVE, PFIC9 | — | [ncbi.nlm.nih.gov/gene/84936](https://www.ncbi.nlm.nih.gov/gene/84936) |
| 8 | HGNC — ZFYVE19 (HGNC:20758), alias_symbol FLJ14840, ANCHR, MPFYVE | — | [genenames.org](https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:20758) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ZFYVE19",
  "hgnc_id": "HGNC:20758",
  "aliases": [
    "ANCHR",
    "MPFYVE",
    "PFIC9",
    "FLJ14840"
  ],
  "aliases_source": "NCBI Gene GeneID:84936 ('Also known as') and HGNC:20758 (alias_symbol), both read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "insufficient",
  "summary": "ZFYVE19 has 22 PubMed records in total and essentially no cancer literature: the gene is known for PFIC9, a recessive paediatric cholestatic liver disease, and for ANCHR's role in the abscission checkpoint, and no cohort reports a somatic ZFYVE19 alteration in any tumour. The single cancer record is visible only under the alias MPFYVE - an MLL-MPFYVE fusion from a t(11;15) in one leukaemia patient, where the driver is KMT2A.",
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
      "note": "Reviewed under ZFYVE19, ANCHR and MPFYVE and no adult solid evidence of any kind exists - no cohort, model, expression or copy-number report - so the panel's TSG call is unfounded rather than contradicted; ANCHR's abscission-checkpoint role makes a tumour suppressor plausible on paper, but ZFYVE19 loss causes cell death rather than uncontrolled division."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [
        "MLL/KMT2A-rearranged acute leukaemia"
      ],
      "note": "The gene's only cancer record is an in-frame MLL-MPFYVE fusion from a rare recurring t(11;15) in a single patient, in which the oncogenic driver is KMT2A and ZFYVE19 is the 3' partner; one unreplicated patient does not establish a class."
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
        "MLL/KMT2A-rearranged acute leukaemia",
        "PFIC9"
      ],
      "note": "The single MLL fusion patient is indexed as a child and KMT2A rearrangement is characteristically paediatric, but it remains one case with KMT2A as the driver; the substantial paediatric ZFYVE19 literature is PFIC9 cholestatic liver disease and is not oncological."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:12618766"
      ],
      "note": "The only structural event ever reported for this gene is an MLL-MPFYVE fusion from a t(11;15) in one leukaemia patient, where KMT2A is the oncogenic driver. It is haematological and unreplicated, so it does not support reporting ZFYVE19 disruption in an adult solid tumour."
    },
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
      "note": "No somatic ZFYVE19 mutation of any kind has been reported in any tumour, and the gene's entire PubMed footprint is 22 records of which one concerns cancer. Lawrence 2013 is the standing caution should single-analysis recurrence ever be offered as support."
    },
    {
      "event": "missense",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:32737136"
      ],
      "note": "No cancer-associated ZFYVE19 missense substitution has been described. The only characterised variants are germline and biallelic and cause cholestatic liver disease, so a somatic missense call here has no published oncological interpretation."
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
        "PMID:32737136",
        "PMID:38816193"
      ],
      "note": "No somatic truncating ZFYVE19 mutation has been reported in a tumour. Biallelic loss of function is well characterised as a recessive developmental liver disease, and at the cellular level ZFYVE19 deficiency causes failed cell division with cell death, the opposite of a tumour-suppressor loss phenotype."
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
      "note": "No focal gain at 15q15.1 has been attributed to ZFYVE19, and nothing published addresses the question either way."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:38816193"
      ],
      "note": "No homozygous somatic ZFYVE19 deletion has been reported. The cell-death phenotype on loss argues against biallelic loss being tolerated in a growing tumour."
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
        "PMID:32737136",
        "PMID:39894731"
      ],
      "note": "The germline ZFYVE19 phenotype is PFIC9, a recessive cholestatic liver disease, so a germline variant from a tumour-normal pair is a carrier or liver-disease finding rather than a cancer predisposition call. Whether chronic ZFYVE19-related cholangiopathy carries cholangiocarcinoma risk is an open question no reviewed publication answers."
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
      "id": "PMID:12618766",
      "type": "publication",
      "title": "A t(11;15) fuses MLL to two different genes, AF15q14 and a novel gene MPFYVE on chromosome 15.",
      "journal": "Oncogene",
      "year": 2003,
      "pmid": "12618766",
      "doi": "10.1038/sj.onc.1206273",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12618766/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24814515",
      "type": "publication",
      "title": "ANCHR mediates Aurora-B-dependent abscission checkpoint control through retention of VPS4.",
      "journal": "Nature cell biology",
      "year": 2014,
      "pmid": "24814515",
      "doi": "10.1038/ncb2959",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24814515/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:32737136",
      "type": "publication",
      "title": "Biallelic loss-of-function ZFYVE19 mutations are associated with congenital hepatic fibrosis, sclerosing cholangiopathy and high-GGT cholestasis.",
      "journal": "Journal of medical genetics",
      "year": 2021,
      "pmid": "32737136",
      "doi": "10.1136/jmedgenet-2019-106706",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32737136/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38816193",
      "type": "publication",
      "title": "ZFYVE19 deficiency: a ciliopathy involving failure of cell division, with cell death.",
      "journal": "Journal of medical genetics",
      "year": 2024,
      "pmid": "38816193",
      "doi": "10.1136/jmg-2023-109779",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38816193/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:39894731",
      "type": "publication",
      "title": "Clinical features and long-term outcomes of patients with ZFYVE19 variants.",
      "journal": "Digestive and liver disease : official journal of the Italian Society of Gastroenterology and the Italian Association for the Study of the Liver",
      "year": 2025,
      "pmid": "39894731",
      "doi": "10.1016/j.dld.2025.01.183",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39894731/",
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
      "id": "NCBIGene:84936",
      "type": "database",
      "title": "NCBI Gene - ZFYVE19 (GeneID:84936), approved symbol, map location and 'Also known as' alias list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/84936",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    },
    {
      "id": "HGNC:20758",
      "type": "database",
      "title": "HGNC - ZFYVE19 (HGNC:20758), approved symbol, map location and alias_symbol list",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:20758",
      "verified": "fetched",
      "verified_on": "2026-12-08"
    }
  ]
}
```
