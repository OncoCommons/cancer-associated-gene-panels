# UGT1A8 — evidence as a cancer driver

UGT1A8 is one of thirteen UDP-glucuronosyltransferase exon-1 units in the
UGT1A tandem array on 2q37.1. It is an extrahepatic enzyme, expressed mainly
in the gastrointestinal tract. It appears in three adult-solid revisions
with a single event — `pgx` — and no somatic event at all; it is in
the five-gene PGX set alongside CYP2D6, CYP3A4, CYP3A5 and DPYD. There is no
somatic cancer-driver literature for UGT1A8 in any tumour type, and no
oncology pharmacogenomic literature either: **UGT1A8's genuine PGX evidence is
about mycophenolic acid in renal transplant patients, not about any cancer
drug**, and the one experiment that measured its contribution to SN-38
glucuronidation assigned it a *minor* role while naming UGT1A1, UGT1A9 and
UGT1A7 as the major ones
([PMID:12181437](https://pubmed.ncbi.nlm.nih.gov/12181437/)). The single most
important thing in this file: adult solid curation replaced UGT1A8 with UGT1A1 in the
PGX set, and that was a correction, not a lateral move.

**This gene is deliberately not `treatment` class.** The rule that a gene
whose only evidenced class is `treatment` takes the verdict `established`
exists to stop a drug target being graded down for driver evidence it was
never going to have. It does not apply here, because UGT1A8 is not a drug
target, a resistance determinant or a selection biomarker **in oncology** —
its status changes nobody's cancer treatment. The honest reading is that the
published work argues this gene has no cancer role and that the panel flag
belongs to its neighbour, which is a `mixed-signals` verdict: people looked,
published, and what they published points away from the claim.

**Verdict:** `mixed-signals` · **Reviewed:** 2026-12-08

## Why UGT1A8 was probably standing in for UGT1A1

This is mechanical, and both halves can be checked against NCBI directly.

The UGT1 complex encodes thirteen isoforms from thirteen unique exon 1 units
arranged in a tandem array, each with its own proximal TATA box, all spliced
onto four shared exons; UGT1A1's TATA element is `A(TA)7A` — the \*28 repeat
itself ([PMID:11434514](https://pubmed.ncbi.nlm.nih.gov/11434514/)). The exon-1
units sit in order along the locus with UGT1A1's closest to the shared exons,
so a RefSeq gene record for an upstream member spans everything downstream of
it:

| Gene | NCBI GeneID | GRCh38 interval | Span |
| --- | --- | --- | --- |
| UGT1A8 | 54576 | chr2:233,617,632–233,773,299 | 155.7 kb |
| UGT1A1 | 54658 | chr2:233,760,269–233,773,299 | 13.0 kb |

The UGT1A8 record **contains the whole UGT1A1 record**, and it also contains
rs8175347 at chr2:233,760,234. dbSNP maps that variant to nine UGT1A genes at
once — UGT1A1, UGT1A3, UGT1A4, UGT1A5, UGT1A6, UGT1A7, UGT1A8, UGT1A9 and
UGT1A10 ([dbSNP rs8175347](https://www.ncbi.nlm.nih.gov/snp/rs8175347)). Any
tool that attributes the \*28 repeat to a gene by interval overlap will return
several UGT1A symbols, UGT1A8 among them. That is a plausible origin for a PGX
row keyed on UGT1A8, and it is why the v2.3.0 change matters: the gene that
*owns* the promoter repeat is UGT1A1.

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

### Adult solid tumours — no class supported (low confidence)

UGT1A8 is a real pharmacogene. Its characterised allele, UGT1A8\*2 (518C>G,
A173G), has been studied in renal transplant recipients on mycophenolate
mofetil: in a 256-patient cohort, non-carriers had a higher risk of diarrhoea
than carriers (HR 1.876, 95% CI 1.109–3.175, P = 0.0192)
([PMID:20565459](https://pubmed.ncbi.nlm.nih.gov/20565459/)), while a
72-patient Japanese cohort found no effect of UGT1A8\*2 on mycophenolic acid
pharmacokinetics at all
([PMID:17211619](https://pubmed.ncbi.nlm.nih.gov/17211619/)). Neither drug nor
setting is oncology. For the oncology drug that the UGT1A locus is on a cancer
panel for, UGT1A8 is a bystander: measured against all human UGT1A and UGT2B
isoforms, intrinsic clearance predicted "a minor role … for UGT1A6, UGT1A8,
and UGT1A10", with hepatic UGT1A1 and UGT1A9 and extrahepatic UGT1A7 the major
contributors to SN-38 glucuronidation
([PMID:12181437](https://pubmed.ncbi.nlm.nih.gov/12181437/)).

No somatic class is supported. There is no oncogene or tumour-suppressor
literature for UGT1A8 whatsoever, and **no `treatment` class is supported
either**: a pharmacogene whose drug is an immunosuppressant used after kidney
transplantation does not become cancer-associated by sitting next to one that
is. The class is `none` — reviewed, and the evidence supports no role.

### Haematological — reviewed, no class supported

Searched on its own terms rather than skipped. `UGT1A8 AND (leukemia OR
lymphoma OR pediatric OR paediatric OR childhood)` returns thirteen records
(run 2026-12-08) and not one of them is a haematological cancer study: they
are mycophenolate transplant pharmacology
([PMID:24792322](https://pubmed.ncbi.nlm.nih.gov/24792322/)), anticonvulsant
clearance, and general UGT enzymology. No recurrent somatic UGT1A8 alteration
is reported in any haematological malignancy, and no haematological drug has a
UGT1A8 dosing recommendation. No panel here lists UGT1A8 in this group —
correctly, on this evidence. Class `none`.

### Paediatric — reviewed, no class supported

The same search is the paediatric search, and it answers the paediatric
question directly: the paediatric UGT1A8 literature is **valproic acid
clearance in 290 children with epilepsy**, where a UGT1A8 variant (rs1042597)
contributes to a population-pharmacokinetic model for an anticonvulsant
([PMID:29666902](https://pubmed.ncbi.nlm.nih.gov/29666902/)). That is a real
pharmacogenetic finding about a real gene, and it has nothing to do with
cancer. No paediatric cohort reports UGT1A8 alteration as a driver, and no
paediatric panel in this repository lists the gene. Class `none`.

## Events

### pgx — refuting (moderate)

Groups: adult_solid

**Supporting**

- None in an oncology context. UGT1A8\*2 has a mycophenolate-diarrhoea
  association in renal transplantation
  ([PMID:20565459](https://pubmed.ncbi.nlm.nih.gov/20565459/)), but
  mycophenolate is not a cancer drug and this panel is a cancer driver panel.

**Refuting**

- UGT1A8 contributes only minimally to SN-38 glucuronidation; UGT1A1, UGT1A9
  and UGT1A7 are the major isoforms
  ([PMID:12181437](https://pubmed.ncbi.nlm.nih.gov/12181437/)).
- The irinotecan dosing marker is UGT1A1's own promoter TATA box, `A(TA)7A`,
  not UGT1A8's ([PMID:11434514](https://pubmed.ncbi.nlm.nih.gov/11434514/));
  the DPWG guideline that makes genotyping mandatory names UGT1A1 and its
  \*6/\*28/\*37 alleles
  ([PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/)).
- Even UGT1A8's own non-oncology PGX claim does not replicate: no effect on
  mycophenolic acid pharmacokinetics in 72 Japanese renal transplant
  recipients ([PMID:17211619](https://pubmed.ncbi.nlm.nih.gov/17211619/)).

Searched also for a UGT1A8–irinotecan link without a title restriction
(`UGT1A8 AND irinotecan AND toxicity`): three records, of which the only
functional one is PMID:12181437 above, and it is the refuting one.

### Is UGT1A8 a driver at all?

No event in these panels asks that, because no somatic flag is set for
UGT1A8. For completeness: searching every form of the symbol returns 34 papers
in total, of which three touch cancer, and all three are germline
association studies rather than somatic driver work —

- predicted-low-activity UGT1A8 genotypes more frequent in oesophageal
  squamous cell carcinoma, OR 0.36 for the high-activity genotype, in a
  351-case/592-control study
  ([PMID:22367021](https://pubmed.ncbi.nlm.nih.gov/22367021/));
- UGT1A8 and UGT2B7 expression downregulated in endometrial cancer tissue
  with a genotype-frequency difference at rs1042597, in 100 cases and 100
  controls ([PMID:32592099](https://pubmed.ncbi.nlm.nih.gov/32592099/));
- germline haplotype-tagging SNPs across the whole UGT1 locus associated with
  biochemical recurrence after prostatectomy in 526 men — a *locus-level*
  result, explicitly not resolvable to one UGT1A gene
  ([PMID:25452636](https://pubmed.ncbi.nlm.nih.gov/25452636/)).

None of these is a somatic driver claim, none replicates independently, and
the last illustrates the assay problem directly: when the signal is a shared
haplotype across a 218 kb array, "UGT1A8" is a label for a region, not a
finding about a gene. None of them is a cancer predisposition claim either, so
no `germline` class is recorded.

## Aliases searched

Aliases re-read from NCBI Gene GeneID:54576 on 2026-12-08 and cross-checked
against HGNC:12540 via `rest.genenames.org` the same date (alias_symbol
`UGT1H`, no previous symbols). All seven belong to UGT1A8 at 2q37.1 and the
list is unchanged from the previous review.

| Query | Yield |
| --- | --- |
| `UGT1A8[Title]` | 34 — mostly enzymology and mycophenolate PGX |
| `UGT1A8[Title] AND (cancer OR tumor OR carcinoma OR irinotecan OR colorectal)[Title]` | 3 — two germline association studies and one news item; no driver claim |
| `UGT1A8 AND (leukemia OR lymphoma OR pediatric OR paediatric OR childhood)` | 13, run 2026-12-08 — mycophenolate transplant pharmacology, valproic acid clearance in children with epilepsy, general UGT enzymology. **Checked: no haematological or paediatric cancer record at all.** |
| `UGT1A8[Title] AND (mycophenolic OR pharmacogenetic OR polymorphism OR variant)[Title]` | 7 — transplant pharmacogenetics |
| `UGT1H[Title] OR UGT-1H[Title] OR UGT1A8S[Title] OR UGT1-08[Title]` | 0 — checked, empty |
| `UGT1A8 AND irinotecan AND toxicity` (no `[Title]`, MeSH-mapped) | 3 — the only functional one, PMID:12181437, is refuting |
| `(GNT1 OR HUG-BR1 OR UGT1 OR UDPGT)[Title] AND (cancer OR tumor OR carcinoma)[Title]` | 3 — UGT1-locus germline associations, no gene-level resolution |
| `UGT1A[Title] AND (driver OR somatic OR oncogene OR amplification)[Title]` | 1 — a mouse Crigler-Najjar gene-editing paper, not cancer |

`UDPGT` and `UDPGT 1-8` are family-level terms and return the same enzymology
literature; `UGT1.8` cannot be searched as a distinct string in PubMed.
"Checked, empty" above means the query was run and returned nothing, not that
it was skipped.

## Sources

Publications 1–8 were resolved through PubMed on 2026-12-04 and are carried
over unchanged; 9 and 10 were resolved in this session on 2026-12-08, as were
the NCBI Gene aliases (GeneID:54576) and the HGNC record. The dbSNP record was
fetched on 2026-12-04; database content can change under a stable URL.

| # | Source | Year | Link |
| --- | --- | --- | --- |
| 1 | Common human UGT1A polymorphisms and the altered metabolism of irinotecan active metabolite 7-ethyl-10-hydroxycamptothecin (SN-38). *Mol Pharmacol* | 2002 | [PMID:12181437](https://pubmed.ncbi.nlm.nih.gov/12181437/) · [doi](https://doi.org/10.1124/mol.62.3.608) |
| 2 | Thirteen UDPglucuronosyltransferase genes are encoded at the human UGT1 gene complex locus. *Pharmacogenetics* | 2001 | [PMID:11434514](https://pubmed.ncbi.nlm.nih.gov/11434514/) · [doi](https://doi.org/10.1097/00008571-200106000-00011) |
| 3 | Dutch pharmacogenetics working group (DPWG) guideline for the gene-drug interaction between UGT1A1 and irinotecan. *Eur J Hum Genet* | 2023 | [PMID:36443464](https://pubmed.ncbi.nlm.nih.gov/36443464/) · [doi](https://doi.org/10.1038/s41431-022-01243-2) |
| 4 | Risk of diarrhoea in a long-term cohort of renal transplant patients given mycophenolate mofetil: the significant role of the UGT1A8 2 variant allele. *Br J Clin Pharmacol* | 2010 | [PMID:20565459](https://pubmed.ncbi.nlm.nih.gov/20565459/) · [doi](https://doi.org/10.1111/j.1365-2125.2010.03625.x) |
| 5 | Influence of UGT1A8 and UGT2B7 genetic polymorphisms on mycophenolic acid pharmacokinetics in Japanese renal transplant recipients. *Eur J Clin Pharmacol* | 2007 | [PMID:17211619](https://pubmed.ncbi.nlm.nih.gov/17211619/) · [doi](https://doi.org/10.1007/s00228-006-0248-2) |
| 6 | High enzyme activity UGT1A1 or low activity UGT1A8 and UGT2B4 genotypes increase esophageal cancer risk. *Int J Oncol* | 2012 | [PMID:22367021](https://pubmed.ncbi.nlm.nih.gov/22367021/) · [doi](https://doi.org/10.3892/ijo.2012.1385) |
| 7 | The function of uterine UDP-glucuronosyltransferase 1A8 (UGT1A8) and UDP-glucuronosyltransferase 2B7 (UGT2B7) is involved in endometrial cancer based on estrogen metabolism regulation. *Hormones (Athens)* | 2020 | [PMID:32592099](https://pubmed.ncbi.nlm.nih.gov/32592099/) · [doi](https://doi.org/10.1007/s42000-020-00213-x) |
| 8 | The UGT1 locus is a determinant of prostate cancer recurrence after prostatectomy. *Endocr Relat Cancer* | 2015 | [PMID:25452636](https://pubmed.ncbi.nlm.nih.gov/25452636/) · [doi](https://doi.org/10.1530/ERC-14-0423) |
| 9 | Effect of CYP2C19, UGT1A8, and UGT2B7 on valproic acid clearance in children with epilepsy: a population pharmacokinetic model. *Eur J Clin Pharmacol* | 2018 | [PMID:29666902](https://pubmed.ncbi.nlm.nih.gov/29666902/) · [doi](https://doi.org/10.1007/s00228-018-2440-6) |
| 10 | Pharmacology and toxicology of mycophenolate in organ transplant recipients: an update. *Arch Toxicol* | 2014 | [PMID:24792322](https://pubmed.ncbi.nlm.nih.gov/24792322/) · [doi](https://doi.org/10.1007/s00204-014-1247-1) |
| 11 | NCBI Gene — UGT1A8, GeneID:54576 | — | [ncbi.nlm.nih.gov/gene/54576](https://www.ncbi.nlm.nih.gov/gene/54576) |
| 12 | NCBI dbSNP — rs8175347 (merged into rs3064744) | — | [ncbi.nlm.nih.gov/snp/rs8175347](https://www.ncbi.nlm.nih.gov/snp/rs8175347) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "UGT1A8",
  "hgnc_id": "HGNC:12540",
  "aliases": [
    "UDPGT",
    "UDPGT 1-8",
    "UGT-1H",
    "UGT1-08",
    "UGT1.8",
    "UGT1A8S",
    "UGT1H"
  ],
  "aliases_source": "NCBI Gene GeneID:54576, re-read 2026-12-08 via E-utilities esummary (otheraliases); cross-checked against HGNC:12540 via rest.genenames.org the same date (alias_symbol UGT1H, no previous symbols)",
  "generated": "2026-12-08",
  "verdict": "mixed-signals",
  "summary": "UGT1A8 has no somatic cancer-driver literature and no oncology pharmacogenomic evidence; it contributes only minimally to SN-38 glucuronidation, where UGT1A1 is the relevant gene, and its own PGX evidence is mycophenolic acid in renal transplantation and valproic acid in childhood epilepsy. Its PGX event in the earlier adult solid revisions was almost certainly standing in for UGT1A1*28, whose repeat lies inside the 155 kb UGT1A8 gene interval, and a later revision corrected this by swapping in UGT1A1. No treatment class is recorded: the gene's status changes nobody's cancer treatment.",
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
      "note": "The class is none: UGT1A8 is a genuine pharmacogene, but its evidence is for mycophenolic acid in renal transplantation and it does not replicate. It has no oncology pharmacogenomic role, no somatic driver role, and so no treatment class either - a pharmacogene whose drug is an immunosuppressant does not become cancer-associated by sitting next to one that is."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "low",
      "assessed": true,
      "entities": [],
      "note": "Searched on its own terms and reviewed: the thirteen records returned are transplant mycophenolate pharmacology, anticonvulsant clearance and UGT enzymology, with no haematological cancer study among them. No recurrent somatic UGT1A8 alteration and no haematological drug with a UGT1A8 dosing recommendation."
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
      "note": "Reviewed: the paediatric UGT1A8 literature is valproic acid clearance in 290 children with epilepsy, a real pharmacogenetic finding with no connection to cancer. No paediatric cohort reports UGT1A8 as a driver and no paediatric panel here lists the gene."
    }
  ],
  "events": [
    {
      "event": "pgx",
      "groups": [
        "adult_solid"
      ],
      "direction": "refuting",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [
        "PMID:12181437",
        "PMID:11434514",
        "PMID:36443464",
        "PMID:17211619"
      ],
      "note": "UGT1A8 contributes only minimally to SN-38 glucuronidation - UGT1A1, UGT1A9 and UGT1A7 are the major isoforms - and the irinotecan dosing marker is UGT1A1's own promoter TATA box, named by the DPWG guideline. UGT1A8's only genuine PGX claim is for mycophenolate in renal transplantation, which is not oncology, and even that does not replicate."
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
      "id": "PMID:12181437",
      "type": "publication",
      "title": "Common human UGT1A polymorphisms and the altered metabolism of irinotecan active metabolite 7-ethyl-10-hydroxycamptothecin (SN-38).",
      "journal": "Molecular pharmacology",
      "year": 2002,
      "pmid": "12181437",
      "doi": "10.1124/mol.62.3.608",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12181437/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:11434514",
      "type": "publication",
      "title": "Thirteen UDPglucuronosyltransferase genes are encoded at the human UGT1 gene complex locus.",
      "journal": "Pharmacogenetics",
      "year": 2001,
      "pmid": "11434514",
      "doi": "10.1097/00008571-200106000-00011",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11434514/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:36443464",
      "type": "guideline",
      "title": "Dutch pharmacogenetics working group (DPWG) guideline for the gene-drug interaction between UGT1A1 and irinotecan.",
      "journal": "European journal of human genetics : EJHG",
      "year": 2023,
      "pmid": "36443464",
      "doi": "10.1038/s41431-022-01243-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36443464/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:20565459",
      "type": "publication",
      "title": "Risk of diarrhoea in a long-term cohort of renal transplant patients given mycophenolate mofetil: the significant role of the UGT1A8 2 variant allele.",
      "journal": "British journal of clinical pharmacology",
      "year": 2010,
      "pmid": "20565459",
      "doi": "10.1111/j.1365-2125.2010.03625.x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20565459/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:17211619",
      "type": "publication",
      "title": "Influence of UGT1A8 and UGT2B7 genetic polymorphisms on mycophenolic acid pharmacokinetics in Japanese renal transplant recipients.",
      "journal": "European journal of clinical pharmacology",
      "year": 2007,
      "pmid": "17211619",
      "doi": "10.1007/s00228-006-0248-2",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17211619/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:22367021",
      "type": "publication",
      "title": "High enzyme activity UGT1A1 or low activity UGT1A8 and UGT2B4 genotypes increase esophageal cancer risk.",
      "journal": "International journal of oncology",
      "year": 2012,
      "pmid": "22367021",
      "doi": "10.3892/ijo.2012.1385",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22367021/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:32592099",
      "type": "publication",
      "title": "The function of uterine UDP-glucuronosyltransferase 1A8 (UGT1A8) and UDP-glucuronosyltransferase 2B7 (UGT2B7) is involved in endometrial cancer based on estrogen metabolism regulation.",
      "journal": "Hormones (Athens, Greece)",
      "year": 2020,
      "pmid": "32592099",
      "doi": "10.1007/s42000-020-00213-x",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32592099/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:25452636",
      "type": "publication",
      "title": "The UGT1 locus is a determinant of prostate cancer recurrence after prostatectomy.",
      "journal": "Endocrine-related cancer",
      "year": 2015,
      "pmid": "25452636",
      "doi": "10.1530/ERC-14-0423",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25452636/",
      "verified": "pubmed",
      "verified_on": "2026-12-04"
    },
    {
      "id": "NCBIGene:54576",
      "type": "database",
      "title": "NCBI Gene — UGT1A8 (UDP glucuronosyltransferase family 1 member A8), GeneID:54576, 2q37.1, chr2:233617632-233773299 (GRCh38)",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/gene/54576",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "dbSNP:rs8175347",
      "type": "database",
      "title": "NCBI dbSNP — rs8175347 (merged into rs3064744), UGT1A1*28 (TA)n repeat, GRCh38 chr2:233760234, snp_class delins, mapped to nine UGT1A genes including UGT1A8",
      "journal": "",
      "year": 2026,
      "pmid": "",
      "doi": "",
      "url": "https://www.ncbi.nlm.nih.gov/snp/rs8175347",
      "verified": "fetched",
      "verified_on": "2026-12-04"
    },
    {
      "id": "PMID:29666902",
      "type": "publication",
      "title": "Effect of CYP2C19, UGT1A8, and UGT2B7 on valproic acid clearance in children with epilepsy: a population pharmacokinetic model.",
      "journal": "European journal of clinical pharmacology",
      "year": 2018,
      "pmid": "29666902",
      "doi": "10.1007/s00228-018-2440-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29666902/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24792322",
      "type": "publication",
      "title": "Pharmacology and toxicology of mycophenolate in organ transplant recipients: an update.",
      "journal": "Archives of toxicology",
      "year": 2014,
      "pmid": "24792322",
      "doi": "10.1007/s00204-014-1247-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24792322/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    }
  ]
}
```
