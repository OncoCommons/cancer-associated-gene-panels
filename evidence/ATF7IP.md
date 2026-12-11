# ATF7IP — evidence as a cancer driver

ATF7IP (also MCAF1) is the obligate partner of the H3K9 methyltransferase
SETDB1, and its own cancer evidence sits almost entirely in **Philadelphia-like
B-cell acute lymphoblastic leukaemia**, where ATF7IP is the 5' partner of
recurrent ATF7IP–PDGFRB and ATF7IP–JAK2 fusions. That evidence is good: the
fusion transforms Ba/F3 cells to cytokine-independent growth, it is
tyrosine-kinase-inhibitor sensitive, and patients with it respond to TKI after
failing conventional chemotherapy. A `tsg` call in adult solid tumours and an
`onco` call in paediatric disease pull opposite ways, and on the evidence found
here **the oncogene reading is right and the tumour-suppressor one is not**.
Nothing located supports ATF7IP as a tumour
suppressor; the closest relevant experiment points the other way, since CRISPR
disruption of Atf7ip in tumour cells *restores* antigen expression and gets the
tumour rejected by T cells. The further problem is group assignment: the
substantive literature is a paediatric leukaemia, which is a haematological
entity.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | in NCG as a CANDIDATE only -- 5 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes |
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

### Adult solid tumours — no driver role found, low confidence

This is the row where the received call and the literature disagree, and it is
the main finding of this file. The adult solid call is `tsg`. This review found
no adult solid tumour cohort nominating ATF7IP as a driver, no recurrent
truncating or deletion pattern, and no functional work showing that ATF7IP loss
promotes tumour growth. The one directly relevant functional experiment runs
the other way: in a CRISPR-Cas9 screen for epigenetic regulators of tumour
antigen expression, disrupting *Atf7ip* or *Setdb1* **restored** antigen
expression, de-repressed endogenous retroviruses, triggered a type I interferon
response and increased T-cell infiltration, and the cells lacking intact Atf7ip
were rejected
([PMID:34462284](https://pubmed.ncbi.nlm.nih.gov/34462284/)). Losing a tumour
suppressor does not normally get your tumour killed. Separately, MCAF1 is
described as overexpressed in various cancers, and its *depletion* in human
fibroblasts induces premature senescence with cell cycle arrest and SAHF
formation ([PMID:23935871](https://pubmed.ncbi.nlm.nih.gov/23935871/)) — again
a pro-proliferative rather than a suppressive role. On this evidence `onco`, or
not reporting the gene in adult solid tumours at all, would both be better
supported than `tsg`.

Two caveats keep the confidence at `low` rather than higher. First, this is an
absence rather than a published refutation: nobody has written "ATF7IP is not a
tumour suppressor in adult solid tumours", so the negative is mine, not the
literature's. Second, the Atf7ip/Setdb1 work does make ATF7IP interesting in
adult solid tumours as a possible **immunotherapy target**; but it is
preclinical, there is no approved or trialled ATF7IP-directed agent, and the
claim is about knocking the gene out therapeutically rather than about a
patient's ATF7IP status selecting treatment. That is not enough for a
`treatment` class, so this row records `none` and the prose records the
interest.

### Haematological — ONCO and treatment, moderate confidence

**No panel in this repository lists ATF7IP in the haematological group, and
that is the gap worth flagging**, because it is where all the good evidence
lives. ATF7IP was identified as a novel PDGFRB fusion partner in B-progenitor
ALL in children, placing those cases within the Ph-like ALL subgroup
([PMID:24628626](https://pubmed.ncbi.nlm.nih.gov/24628626/)). Functionally,
introducing ATF7IP-PDGFRB into Ba/F3 cells confers interleukin-3-independent
proliferation — which wild-type PDGFRB alone does not — through constitutive
MAPK activation, and those cells undergo rapid apoptosis on TKI treatment with
an imatinib IC50 lower than BCR-ABL1-transformed controls
([PMID:26703895](https://pubmed.ncbi.nlm.nih.gov/26703895/)). A patient with a
variant ATF7IP exon 9 to PDGFRB exon 11 fusion responded poorly to chemotherapy
and well to TKI, and the variant fusion again conferred cytokine-independent
growth and glucocorticoid resistance in BaF3 cells
([PMID:29133777](https://pubmed.ncbi.nlm.nih.gov/29133777/)). The ATF7IP-JAK2
fusion is the other recurrent form: an ATF7IP-JAK2 patient-derived xenograft
was used to test JAK2/mTOR co-inhibition
([PMID:29487712](https://pubmed.ncbi.nlm.nih.gov/29487712/)), and a murine
pro-B model of ATF7IP-JAK2 was the system in which acquired JAK-inhibitor
resistance mutations were mapped
([PMID:34376782](https://pubmed.ncbi.nlm.nih.gov/34376782/)).

The `treatment` class here is of the **selection** kind: knowing that a B-ALL
carries an ATF7IP–PDGFRB or ATF7IP–JAK2 fusion is what puts the patient on a
TKI or a JAK inhibitor. Confidence is `moderate` rather than `high` because the
clinical evidence is case reports and preclinical models rather than a
randomised trial.

### Paediatric — ONCO and treatment, moderate confidence

The paediatric row rests on the same body of work, which is legitimate here
rather than a read-across, because Ph-like B-ALL is predominantly a childhood
leukaemia and the defining paper is explicitly about children
([PMID:24628626](https://pubmed.ncbi.nlm.nih.gov/24628626/)); the TKI-responsive
variant-fusion case was an infant
([PMID:29133777](https://pubmed.ncbi.nlm.nih.gov/29133777/)). The paediatric
`onco` call is therefore supported. What is *not* supported is reporting
hotspot, missense, nonsense or amplification: none of these has published
ATF7IP evidence in any setting. The event that matches the biology is
disruption, since a fusion breakpoint is what there is to find. Note also that
if the paediatric cases of interest are leukaemias, the gene arguably belongs
in the haematological group as well.

## Events

### disruption — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- ATF7IP identified as a novel PDGFRB fusion partner in paediatric B-progenitor ALL, within the Ph-like subgroup. ([PMID:24628626](https://pubmed.ncbi.nlm.nih.gov/24628626/))
- ATF7IP-PDGFRB confers IL-3-independent growth in Ba/F3 via constitutive MAPK activation, and is highly TKI-sensitive. ([PMID:26703895](https://pubmed.ncbi.nlm.nih.gov/26703895/))
- A variant ATF7IP exon 9–PDGFRB exon 11 fusion induced cytokine-independent growth and glucocorticoid resistance; the patient responded to TKI. ([PMID:29133777](https://pubmed.ncbi.nlm.nih.gov/29133777/))
- ATF7IP-JAK2 patient-derived xenograft used to test JAK2/mTOR co-inhibition in Ph-like B-ALL. ([PMID:29487712](https://pubmed.ncbi.nlm.nih.gov/29487712/))
- Murine pro-B ATF7IP-JAK2 model used to map acquired JAK-inhibitor resistance. ([PMID:34376782](https://pubmed.ncbi.nlm.nih.gov/34376782/))

**Refuting**

- None found for the fusion claim itself. The caveat is one of *setting*, not of validity: every one of these papers is about B-ALL, so disruption reporting in the adult solid and paediatric-at-large groups rests on evidence that does not directly cover them.

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. Searched the ATF7IP and MCAF1 title literature and the cancer/tumour cross-queries; no study reports recurrent ATF7IP point mutation in any tumour type.

### missense — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. No missense-level analysis of ATF7IP in tumours located.

### truncating — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- The nearest relevant experiment argues against the premise rather than being silent on it: CRISPR disruption of *Atf7ip* in tumour cells increased immunogenicity and led to rejection, which is not the phenotype expected of inactivating a tumour suppressor. ([PMID:34462284](https://pubmed.ncbi.nlm.nih.gov/34462284/))
- MCAF1/ATF7IP depletion in fibroblasts induces premature senescence and cell cycle arrest, again the opposite direction to tumour suppression. ([PMID:23935871](https://pubmed.ncbi.nlm.nih.gov/23935871/))

### amplification — untested (low)

Groups: adult_solid, paediatric

**Supporting**

- None found.

**Refuting**

- None found. MCAF1 is described as overexpressed in various cancers ([PMID:23935871](https://pubmed.ncbi.nlm.nih.gov/23935871/)), but that paper reports protein/transcript overexpression, not gene amplification, and no copy-number study of ATF7IP was located.

### deletion — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found specifically for homozygous deletion, though see the `truncating` row: the functional consequence of removing ATF7IP in tumour cells is immune rejection, not growth. ([PMID:34462284](https://pubmed.ncbi.nlm.nih.gov/34462284/))

### germline — untested (low)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- None found. No ATF7IP germline predisposition syndrome or cohort-level germline burden was located; as with several genes on this panel the flag looks like a default rather than a gene-specific claim.

## Sources

Resolved through PubMed on 2026-12-08. Citation metadata from PubMed.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | The transcriptional cofactor MCAF1/ATF7IP is involved in histone gene expression and cellular senescence. *PLoS One* | 2013 | [PMID:23935871](https://pubmed.ncbi.nlm.nih.gov/23935871/) · [doi](https://doi.org/10.1371/journal.pone.0068478) |
| 2 | ATF7IP as a novel PDGFRB fusion partner in acute lymphoblastic leukaemia in children. *Br J Haematol* | 2014 | [PMID:24628626](https://pubmed.ncbi.nlm.nih.gov/24628626/) · [doi](https://doi.org/10.1111/bjh.12834) |
| 3 | Ph-like ALL-related novel fusion kinase ATF7IP-PDGFRB exhibits high sensitivity to tyrosine kinase inhibitors in murine cells. *Exp Hematol* | 2016 | [PMID:26703895](https://pubmed.ncbi.nlm.nih.gov/26703895/) · [doi](https://doi.org/10.1016/j.exphem.2015.11.009) |
| 4 | Acute Lymphoblastic Leukemia Patient with Variant ATF7IP/PDGFRB Fusion and Favorable Response to Tyrosine Kinase Inhibitor Treatment: A Case Report. *Am J Case Rep* | 2017 | [PMID:29133777](https://pubmed.ncbi.nlm.nih.gov/29133777/) · [doi](https://doi.org/10.12659/ajcr.906300) |
| 5 | Inhibition of mTORC1/C2 signaling improves anti-leukemia efficacy of JAK/STAT blockade in CRLF2 rearranged and/or JAK driven Philadelphia chromosome-like acute B-cell lymphoblastic leukemia. *Oncotarget* | 2018 | [PMID:29487712](https://pubmed.ncbi.nlm.nih.gov/29487712/) · [doi](https://doi.org/10.18632/oncotarget.24261) |
| 6 | Acquired JAK2 mutations confer resistance to JAK inhibitors in cell models of acute lymphoblastic leukemia. *NPJ Precis Oncol* | 2021 | [PMID:34376782](https://pubmed.ncbi.nlm.nih.gov/34376782/) · [doi](https://doi.org/10.1038/s41698-021-00215-x) |
| 7 | Targeting the Atf7ip-Setdb1 Complex Augments Antitumor Immunity by Boosting Tumor Immunogenicity. *Cancer Immunol Res* | 2021 | [PMID:34462284](https://pubmed.ncbi.nlm.nih.gov/34462284/) · [doi](https://doi.org/10.1158/2326-6066.CIR-21-0543) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "ATF7IP",
  "hgnc_id": "HGNC:20092",
  "aliases": [
    "AM",
    "ATF-IP",
    "ATF7IP1",
    "MCAF",
    "MCAF1",
    "p621"
  ],
  "aliases_source": "NCBI Gene GeneID:55729, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "likely",
  "summary": "ATF7IP is a recurrent 5' fusion partner in Philadelphia-like B-ALL, where ATF7IP-PDGFRB and ATF7IP-JAK2 transform cells and confer TKI or JAK-inhibitor sensitivity. A tumour-suppressor call in adult solid tumours is not supported by any evidence found, and the closest functional work shows that removing ATF7IP makes tumours immunogenic rather than aggressive.",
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
      "note": "Reviewed and no driver role found, which directly contradicts a tumour-suppressor call: CRISPR disruption of Atf7ip in tumour cells restores antigen expression and gets them rejected, and MCAF1 depletion causes senescence, both the opposite of tumour suppression. Preclinical interest in the ATF7IP-SETDB1 complex as an immunotherapy target is real but falls short of a treatment class because no agent is approved or trialled and no patient ATF7IP status selects therapy."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "Philadelphia-like B-cell acute lymphoblastic leukaemia"
      ],
      "note": "All the substantive ATF7IP cancer evidence is here, yet no panel in this repository lists the gene in this group: the ATF7IP-PDGFRB and ATF7IP-JAK2 fusions transform cells and the treatment role is of the selection kind, since fusion status is what puts a patient on a TKI or JAK inhibitor."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "onco",
        "treatment"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "Philadelphia-like B-cell acute lymphoblastic leukaemia"
      ],
      "note": "The paediatric ONCO call is supported in its own right because Ph-like B-ALL is predominantly a childhood leukaemia and the defining fusion paper is explicitly a paediatric series; hotspot, missense, truncating and amplification reporting is not supported by anything found."
    }
  ],
  "events": [
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:24628626",
        "PMID:26703895",
        "PMID:29133777",
        "PMID:29487712",
        "PMID:34376782"
      ],
      "refuting": [],
      "note": "A breakpoint in ATF7IP is the only well-evidenced cancer event in this gene, producing ATF7IP-PDGFRB or ATF7IP-JAK2 fusions that transform Ba/F3 and pro-B cells and respond to kinase inhibitors. The limit is setting rather than validity: every supporting paper is about B-ALL, while the panels flag this event in the adult solid and general paediatric groups."
    },
    {
      "event": "hotspot",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No study located reports recurrent ATF7IP point mutation in any tumour type, under either the ATF7IP or the MCAF1 name. This is an untested flag rather than a refuted one."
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
      "note": "No missense-level analysis of ATF7IP in tumours was located. The gene's established cancer mechanism is a chimeric kinase, which gives no reason to expect a missense signal."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "refuting",
      "confidence": "low",
      "supporting": [],
      "refuting": [
        "PMID:34462284",
        "PMID:23935871"
      ],
      "note": "No cohort reports recurrent truncating ATF7IP variants, and the functional work points against the loss-of-function premise behind the flag. Disrupting Atf7ip in tumour cells boosts immunogenicity and causes rejection, and MCAF1 depletion drives senescence rather than growth. Confidence is low because these are model systems, not a tumour cohort that looked for truncating variants and found none."
    },
    {
      "event": "amplification",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No copy-number study of ATF7IP was located. MCAF1 is described as overexpressed in various cancers, but that is transcript and protein level, not amplification."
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
      "note": "Nothing found addressing ATF7IP homozygous deletion in tumours. The flag follows from the panel's TSG call, which this review does not support."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No ATF7IP germline predisposition syndrome or cohort-level germline burden was found. The flag appears to be a panel default rather than a gene-specific claim."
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
      "detail": "in NCG as a CANDIDATE only -- 5 supporting screen(s), no Canonical Cancer Driver row, and the criterion asks for known cancer genes",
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
      "id": "PMID:23935871",
      "type": "publication",
      "title": "The transcriptional cofactor MCAF1/ATF7IP is involved in histone gene expression and cellular senescence.",
      "journal": "PloS one",
      "year": 2013,
      "pmid": "23935871",
      "doi": "10.1371/journal.pone.0068478",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23935871/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24628626",
      "type": "publication",
      "title": "ATF7IP as a novel PDGFRB fusion partner in acute lymphoblastic leukaemia in children.",
      "journal": "British journal of haematology",
      "year": 2014,
      "pmid": "24628626",
      "doi": "10.1111/bjh.12834",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24628626/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:26703895",
      "type": "publication",
      "title": "Ph-like ALL-related novel fusion kinase ATF7IP-PDGFRB exhibits high sensitivity to tyrosine kinase inhibitors in murine cells.",
      "journal": "Experimental hematology",
      "year": 2016,
      "pmid": "26703895",
      "doi": "10.1016/j.exphem.2015.11.009",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26703895/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29133777",
      "type": "publication",
      "title": "Acute Lymphoblastic Leukemia Patient with Variant ATF7IP/PDGFRB Fusion and Favorable Response to Tyrosine Kinase Inhibitor Treatment: A Case Report.",
      "journal": "The American journal of case reports",
      "year": 2017,
      "pmid": "29133777",
      "doi": "10.12659/ajcr.906300",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29133777/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29487712",
      "type": "publication",
      "title": "Inhibition of mTORC1/C2 signaling improves anti-leukemia efficacy of JAK/STAT blockade in CRLF2 rearranged and/or JAK driven Philadelphia chromosome-like acute B-cell lymphoblastic leukemia.",
      "journal": "Oncotarget",
      "year": 2018,
      "pmid": "29487712",
      "doi": "10.18632/oncotarget.24261",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29487712/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34376782",
      "type": "publication",
      "title": "Acquired JAK2 mutations confer resistance to JAK inhibitors in cell models of acute lymphoblastic leukemia.",
      "journal": "NPJ precision oncology",
      "year": 2021,
      "pmid": "34376782",
      "doi": "10.1038/s41698-021-00215-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34376782/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34462284",
      "type": "publication",
      "title": "Targeting the Atf7ip-Setdb1 Complex Augments Antitumor Immunity by Boosting Tumor Immunogenicity.",
      "journal": "Cancer immunology research",
      "year": 2021,
      "pmid": "34462284",
      "doi": "10.1158/2326-6066.CIR-21-0543",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34462284/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
