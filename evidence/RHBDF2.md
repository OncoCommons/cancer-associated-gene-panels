# RHBDF2 — evidence as a cancer driver

RHBDF2 (rhomboid 5 homolog 2, universally published as **iRhom2**) is a catalytically inactive rhomboid pseudoprotease that chaperones and activates the sheddase ADAM17/TACE. Its human cancer evidence is almost entirely **germline**, and it is strong: heterozygous missense variants clustered at codons 186–189 cause **tylosis with oesophageal cancer (TOC)**, an autosomal-dominant syndrome of palmoplantar keratoderma, oral precursor lesions and a high lifetime risk of oesophageal squamous cell carcinoma. Crucially, the mechanism is **gain of function** — TOC mutations increase ADAM17 maturation and substrate shedding, and removing part of the N-terminal cytoplasmic domain increases ADAM17 activity further. That last point is the recurring trap in this repository in its purest form: a truncation of iRhom2 deletes an inhibitory region and *activates* the pathway. The two curated calls split on exactly this. The adult solid call is **ONCO + germline** and is right. The paediatric call is **TSG + germline** with `deletion` on, and is wrong-sign.

**Verdict:** `established` · **Reviewed:** 2026-12-04

## Aliases searched

Aliases were read from NCBI Gene **GeneID:79651** on 2026-12-04 via E-utilities `esummary`, and cross-checked against **HGNC:20788** on the same day. The symbol alone really does find very little, so the alias work carried this review.

| Alias | Query | Yield |
| --- | --- | --- |
| RHBDF2 (HGNC symbol) | `RHBDF2[Title] AND (tylosis OR esophageal OR oesophageal OR mutations)[Title]` | 9 records — the TOC literature, including the founding paper and the Finnish replication |
| iRhom2 | `iRhom2[Title] AND (tylosis OR gain-of-function OR ADAM17 OR cancer OR tumor)[Title]` | 22 records — this is where the mechanism lives, and it is almost all under the alias, not the symbol |
| RHBDF2, iRhom2 | with expression/overexpression/promotes/prognostic/amplification in the title | 9 records; one cervical cancer expression series, no amplification paper |
| RHBDF2, iRhom2, "TOC syndrome" | with pediatric/paediatric/childhood/amplification/copy number/deletion in the title | 3 records, and **none is about RHBDF2 in cancer**: a mouse obesity knockout, and — the alias hazard — a 1995 paediatric case report of thoracic **outlet** compression syndrome, which also abbreviates to TOC |
| RHBDL5, RHBDL6, TOCG | pooled title search | **checked, empty** — PubMed dropped these terms from the translation; no records |
| bare symbol, no `[Title]` | `(RHBDF2 OR iRhom2) AND (pediatric OR paediatric OR childhood OR amplification OR copy number)` | 13 records via the `rhbdf2 protein human` supplementary concept; none establishes a paediatric cancer role or a somatic amplification |

**TOC and TOCG are listed by NCBI as aliases of RHBDF2.** TOC is also the standard abbreviation for thoracic outlet compression syndrome, so a future reviewer searching the alias list literally will pull unrelated records. Recorded here so nobody has to discover it twice.

OncoKB does not carry RHBDF2 (1155-gene curated list read on 2026-12-04).

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | absent | — | no non-Driver entry in CancerMine (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | absent | — | not in NCG |
| COSMIC CGC tier 1 | absent | — | not in the OncoKB cancer gene list |
| CACAO hotspots | listed | — | ClinVar pathogenic: 2 locus/loci (p.P189, p.I186) |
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

### Adult solid tumours — germline predisposition, gain-of-function; ONCO is the right sign

Three independent lines, in order of weight:

1. **The syndrome.** Targeted capture and next-generation sequencing of the previously mapped 17q25 TOC locus identified missense mutations c.557T>C (p.Ile186Thr) and c.566C>T (p.Pro189Leu) in RHBDF2 as the cause of tylosis with oesophageal cancer. RHBDF2 distribution in tylotic skin is altered, immortalised tylotic keratinocytes have decreased total EGFR and increased proliferative and migratory potential even relative to EGF-stimulated normal cells, and RHBDF2 localisation is also altered in sporadic squamous oesophageal tumours ([PMID:22265016](https://pubmed.ncbi.nlm.nih.gov/22265016/)).
2. **Independent replication, and a tighter hotspot.** A previously unreported Finnish TOC family carried p.Asp188Asn, segregating with disease — a codon sitting *between* the two already-reported sites, which the authors read as evidence that TOC mutations are specific to that particular region of the gene ([PMID:22638770](https://pubmed.ncbi.nlm.nih.gov/22638770/)). Three populations, three variants, one four-codon window.
3. **The mechanism, and its direction.** In tissue from TOC patients, the mutations increase ADAM17 maturation and activity in epidermal keratinocytes, upregulating shedding of ADAM17 substrates including EGF-family growth factors and pro-inflammatory cytokines, with increased EGFR activity downstream ([PMID:24643277](https://pubmed.ncbi.nlm.nih.gov/24643277/)). A genetic screen then showed that iRhom1 or iRhom2 lacking part of the extended N-terminal cytoplasmic domain *increases* ADAM17 activity, TNF receptor shedding and resistance to TNF-induced cell death, and that TOC keratinocytes show increased TNFR1 shedding relative to healthy donors ([PMID:26535007](https://pubmed.ncbi.nlm.nih.gov/26535007/)).

Point 3 is the one to carry away. **Losing part of iRhom2 makes it more active, not less.** Any classifier that maps "truncation" to "loss of function" will mis-call this gene.

The somatic side is much thinner. One series of 83 cervical cancers found iRhom2 higher in tumour than adjacent normal tissue by immunohistochemistry, with expression associated with stage, size and parametrium invasion, cancer stage and iRhom2 expression as independent prognostic indicators, and knockdown in HeLa inhibiting proliferation and inducing apoptosis ([PMID:31661139](https://pubmed.ncbi.nlm.nih.gov/31661139/)). That supports an oncogene *direction* and supports `expression` weakly; it does not make RHBDF2 a somatic driver.

### Haematological — not reviewed

No panel in this repository lists RHBDF2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that RHBDF2 has no haematological role.

### Paediatric — germline only, low confidence; the TSG call is unsupported

TOC is inherited and the skin phenotype presents early, but the malignancy is adult-onset oesophageal squamous carcinoma. No publication found reports RHBDF2 as a driver in any paediatric tumour. Searching the symbol, the iRhom2 alias and the TOC alias with paediatric terms returned three records, none of them about RHBDF2 in childhood cancer. The germline part of the paediatric entry is defensible as predisposition screening; the TSG class and the loss-of-function event types are not.

## Events

### germline — mixed (moderate)

Groups: adult_solid, paediatric

**Supporting**

- Missense mutations p.Ile186Thr and p.Pro189Leu in RHBDF2 identified as the cause of TOC. *American journal of human genetics* 2012 — [PMID:22265016](https://pubmed.ncbi.nlm.nih.gov/22265016/)
- Independent Finnish family with p.Asp188Asn segregating with TOC, between the two known sites. *Familial cancer* 2012 — [PMID:22638770](https://pubmed.ncbi.nlm.nih.gov/22638770/)
- TOC mutations increase ADAM17 maturation and substrate shedding in patient keratinocytes. *Human molecular genetics* 2014 — [PMID:24643277](https://pubmed.ncbi.nlm.nih.gov/24643277/)

**Refuting**

- Against the loss-of-function germline event types specifically: removing part of the N-terminal cytoplasmic domain *increases* ADAM17 activity and TNF receptor shedding, and TOC keratinocytes show increased TNFR1 shedding. *Science signaling* 2015 — [PMID:26535007](https://pubmed.ncbi.nlm.nih.gov/26535007/)
- The only published iRhom2 deletion phenotype is metabolic, in mice. *Molecular metabolism* 2020 — [PMID:31918923](https://pubmed.ncbi.nlm.nih.gov/31918923/)

The germline claim itself is the strongest thing in this file — three populations, three variants, one four-codon window, mechanism worked out. The direction is `mixed` because the two calls ask for different things. The adult solid setting, which reports a germline variant or hotspot only when the variant is retained, is exactly right for a dominant gain-of-function allele. Paediatric reporting additionally switches on germline disruption and deletion, which asks for loss of a gene whose pathogenic mechanism is gain.

### truncating — supporting (low)

Groups: adult_solid

**Supporting**

- Deletions in the cytoplasmic N-terminal domain of iRhom1 and iRhom2 increase ADAM17 activity and TNF receptor shedding. *Science signaling* 2015 — [PMID:26535007](https://pubmed.ncbi.nlm.nih.gov/26535007/)

**Refuting**

- None found.

Read this one carefully. The flag is supportable, but **not** because truncation inactivates the gene — because it activates it. This is the negative-regulatory-element pattern that has already caught TP53, CSF1, EPOR, JUN and PDGFB in this repository. The adult solid ONCO class means a truncating call would be interpreted correctly; under the paediatric TSG class the same variant would be read backwards. Confidence is low because no truncating RHBDF2 variant has actually been reported in a patient tumour.

### hotspot — untested (low)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

RHBDF2 has as tight a hotspot as any gene in this repository — codons 186, 188 and 189 — but every variant reported there is **germline**. No somatic hotspot has been described in sporadic tumours. The germline hotspot event, which adult solid reporting also carries, is where this finding belongs.

### missense — untested (low)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

Same split as hotspot. Checked, empty for somatic missense recurrence.

### amplification — untested (low)

Groups: adult_solid

**Supporting**

- none

**Refuting**

- none

No publication found reports amplification or somatic copy gain of RHBDF2 in any cancer. Searched the symbol and the iRhom2 alias with `amplification` and `copy number`, both title-restricted and unrestricted. Checked, empty.

### expression — supporting (low)

Groups: adult_solid

**Supporting**

- iRhom2 higher in cervical tumour than adjacent normal tissue in 83 patients, an independent prognostic indicator; knockdown inhibits proliferation and induces apoptosis. *Oncology reports* 2020 — [PMID:31661139](https://pubmed.ncbi.nlm.nih.gov/31661139/)
- Altered RHBDF2 localisation in sporadic squamous oesophageal tumours as well as tylotic ones. *American journal of human genetics* 2012 — [PMID:22265016](https://pubmed.ncbi.nlm.nih.gov/22265016/)

**Refuting**

- None found.

Single cohort, immunohistochemistry, one tumour type — hence low confidence. It is nonetheless the only somatic flag in the adult set with direct tissue evidence behind it, and the direction (high is bad) matches the gain-of-function mechanism.

### deletion — refuting (moderate)

Groups: paediatric

**Supporting**

- none

**Refuting**

- Loss of the N-terminal region increases rather than decreases activity. *Science signaling* 2015 — [PMID:26535007](https://pubmed.ncbi.nlm.nih.gov/26535007/)
- The disease mechanism is a dominant gain-of-function missense cluster. *American journal of human genetics* 2012 — [PMID:22265016](https://pubmed.ncbi.nlm.nih.gov/22265016/)
- The only published iRhom2 deletion phenotype is a mouse knockout protected against diet-induced obesity through increased thermogenesis — metabolic, not oncogenic. *Molecular metabolism* 2020 — [PMID:31918923](https://pubmed.ncbi.nlm.nih.gov/31918923/)

Wrong sign, and the one flag in the paediatric entry that should come off.

## Sources

Resolved through PubMed on 2026-12-04. The OncoKB entry was read on the same date; its content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | RHBDF2 mutations are associated with tylosis, a familial esophageal cancer syndrome. *American journal of human genetics* | 2012 | [PMID:22265016](https://pubmed.ncbi.nlm.nih.gov/22265016/) · [doi](https://doi.org/10.1016/j.ajhg.2011.12.008) |
| 2 | Analysis of a Finnish family confirms RHBDF2 mutations as the underlying factor in tylosis with esophageal cancer. *Familial cancer* | 2012 | [PMID:22638770](https://pubmed.ncbi.nlm.nih.gov/22638770/) · [doi](https://doi.org/10.1007/s10689-012-9532-8) |
| 3 | iRHOM2-dependent regulation of ADAM17 in cutaneous disease and epidermal barrier function. *Human molecular genetics* | 2014 | [PMID:24643277](https://pubmed.ncbi.nlm.nih.gov/24643277/) · [doi](https://doi.org/10.1093/hmg/ddu120) |
| 4 | Deletions in the cytoplasmic domain of iRhom1 and iRhom2 promote shedding of the TNF receptor by the protease ADAM17. *Science signaling* | 2015 | [PMID:26535007](https://pubmed.ncbi.nlm.nih.gov/26535007/) · [doi](https://doi.org/10.1126/scisignal.aac5356) |
| 5 | Association of iRhom1 and iRhom2 expression with prognosis in patients with cervical cancer and possible signaling pathways. *Oncology reports* | 2020 | [PMID:31661139](https://pubmed.ncbi.nlm.nih.gov/31661139/) · [doi](https://doi.org/10.3892/or.2019.7389) |
| 6 | Deletion of iRhom2 protects against diet-induced obesity by increasing thermogenesis. *Molecular metabolism* | 2020 | [PMID:31918923](https://pubmed.ncbi.nlm.nih.gov/31918923/) · [doi](https://doi.org/10.1016/j.molmet.2019.10.006) |
| 7 | OncoKB — RHBDF2 absent from the curated gene list | — | [oncokb.org](https://www.oncokb.org/gene/RHBDF2) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "RHBDF2",
  "hgnc_id": "HGNC:20788",
  "aliases": [
    "iRhom2",
    "RHBDL5",
    "RHBDL6",
    "TOC",
    "TOCG"
  ],
  "aliases_source": "NCBI Gene GeneID:79651, read 2026-12-04 (otheraliases via E-utilities esummary); cross-checked against HGNC:20788 via rest.genenames.org on 2026-12-04",
  "generated": "2026-12-04",
  "verdict": "established",
  "summary": "RHBDF2 (iRhom2) is an established autosomal-dominant cancer predisposition gene: germline missense variants clustered at codons 186-189 cause tylosis with oesophageal cancer, and they act by gain of function through increased ADAM17 maturation and shedding. The adult solid ONCO + germline call is right; the paediatric TSG class with deletion is the wrong sign for a gene where even N-terminal truncation is activating.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "germline",
        "onco"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "oesophageal squamous cell carcinoma",
        "palmoplantar keratoderma (tylosis)"
      ],
      "note": "Germline predisposition is high-confidence and gain-of-function (three independent TOC families across the UK/US, Germany and Finland, with the mechanism traced to increased ADAM17 activity); the somatic oncogene claim rests on a single 83-patient cervical cancer expression series and is low-confidence."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists RHBDF2 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that RHBDF2 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [
        "germline"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "TOC is inherited and the keratoderma presents early, but the cancer risk it confers is adult-onset oesophageal carcinoma; no publication found reports RHBDF2 as a driver in any paediatric malignancy, and the paediatric TSG class contradicts the gain-of-function mechanism."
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
      "refuting": [],
      "note": "RHBDF2 does have a tight mutational hotspot — codons 186 to 189 — but every reported variant there is germline, not somatic. No series reports recurrent somatic hotspot mutation of RHBDF2 in sporadic tumours, so a hotspot flag is untested in its own right while the germline flag covers the real finding."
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
      "note": "Same split as hotspot: the disease-causing missense changes (p.Ile186Thr, p.Asp188Asn, p.Pro189Leu) are germline. Somatic missense variation in RHBDF2 has not been reported as recurrent in any tumour cohort."
    },
    {
      "event": "truncating",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:26535007"
      ],
      "refuting": [],
      "note": "The negative-regulatory-element trap in its clearest form: deleting part of the extended N-terminal cytoplasmic domain of iRhom2 INCREASES ADAM17 activity and TNF receptor shedding, so truncation here is activating, not inactivating. The event is defensible only because adult solid curation classes the gene ONCO and the call would be read with the right sign; under the paediatric TSG class the same variant would be read backwards. Low confidence because no truncating RHBDF2 variant has been reported in a patient tumour."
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
      "note": "No publication found reports somatic amplification or copy gain of RHBDF2 in any cancer. Searched the symbol and the iRhom2 alias with amplification and copy number, restricted and unrestricted. Checked, empty."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "mixed",
      "confidence": "moderate",
      "supporting": [
        "PMID:22265016",
        "PMID:22638770",
        "PMID:24643277"
      ],
      "refuting": [
        "PMID:26535007",
        "PMID:31918923"
      ],
      "note": "Reporting germline RHBDF2 variation is well supported: heterozygous missense variants at codons 186-189 segregate with tylosis with oesophageal cancer in independent UK/US, German and Finnish families, acting through increased ADAM17 maturation and shedding. The adult solid setting, which reports a germline variant or hotspot only when the variant is retained, matches a dominant gain-of-function allele exactly, which is why the direction here is mixed rather than supporting. Paediatric reporting additionally switches on germline disruption and deletion, and loss of the gene is not the mechanism — N-terminal loss increases activity, and the only published deletion phenotype is a mouse metabolic knockout."
    },
    {
      "event": "expression",
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "low",
      "supporting": [
        "PMID:31661139",
        "PMID:22265016"
      ],
      "refuting": [],
      "note": "One 83-patient cervical cancer series found iRhom2 higher in tumour than adjacent normal tissue, an independent prognostic indicator, with knockdown inhibiting proliferation; the original TOC paper separately reports altered RHBDF2 localisation in sporadic squamous oesophageal tumours, which is distribution rather than level. Thin, single-cohort, but it is the only flag in the adult set with any direct somatic-tissue support."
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
        "PMID:26535007",
        "PMID:22265016",
        "PMID:31918923"
      ],
      "note": "Wrong sign. The disease mechanism is gain of function, N-terminal truncation increases rather than decreases activity, and the only published iRhom2 deletion phenotype is a mouse metabolic knockout that protects against diet-induced obesity. No cancer deletion of RHBDF2 has been reported."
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
      "status": "listed",
      "role": "",
      "detail": "ClinVar pathogenic: 2 locus/loci (p.P189, p.I186)",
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
      "id": "PMID:22265016",
      "type": "publication",
      "title": "RHBDF2 mutations are associated with tylosis, a familial esophageal cancer syndrome.",
      "journal": "American journal of human genetics",
      "year": 2012,
      "pmid": "22265016",
      "doi": "10.1016/j.ajhg.2011.12.008",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22265016/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22638770",
      "type": "publication",
      "title": "Analysis of a Finnish family confirms RHBDF2 mutations as the underlying factor in tylosis with esophageal cancer.",
      "journal": "Familial cancer",
      "year": 2012,
      "pmid": "22638770",
      "doi": "10.1007/s10689-012-9532-8",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22638770/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:24643277",
      "type": "publication",
      "title": "iRHOM2-dependent regulation of ADAM17 in cutaneous disease and epidermal barrier function.",
      "journal": "Human molecular genetics",
      "year": 2014,
      "pmid": "24643277",
      "doi": "10.1093/hmg/ddu120",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24643277/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:26535007",
      "type": "publication",
      "title": "Deletions in the cytoplasmic domain of iRhom1 and iRhom2 promote shedding of the TNF receptor by the protease ADAM17.",
      "journal": "Science signaling",
      "year": 2015,
      "pmid": "26535007",
      "doi": "10.1126/scisignal.aac5356",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26535007/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31661139",
      "type": "publication",
      "title": "Association of iRhom1 and iRhom2 expression with prognosis in patients with cervical cancer and possible signaling pathways.",
      "journal": "Oncology reports",
      "year": 2020,
      "pmid": "31661139",
      "doi": "10.3892/or.2019.7389",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31661139/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:31918923",
      "type": "publication",
      "title": "Deletion of iRhom2 protects against diet-induced obesity by increasing thermogenesis.",
      "journal": "Molecular metabolism",
      "year": 2020,
      "pmid": "31918923",
      "doi": "10.1016/j.molmet.2019.10.006",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31918923/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "DB:oncokb-RHBDF2",
      "type": "database",
      "title": "OncoKB — RHBDF2 is absent from the curated gene list (1155 genes retrieved from allCuratedGenes on 2026-12-04); OncoKB makes no oncogene or TSG annotation for this gene.",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.oncokb.org/gene/RHBDF2",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    }
  ]
}
```
