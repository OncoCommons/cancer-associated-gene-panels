# UGT1A8 — evidence as a cancer driver

UGT1A8 is one of thirteen UDP-glucuronosyltransferase exon-1 units in the
UGT1A tandem array on 2q37.1. It is an extrahepatic enzyme, expressed mainly
in the gastrointestinal tract. It appears on three Hartwig adult-solid panels
with a single flag — `reportPGX=true` — and no somatic flag at all; it is in
the five-gene PGX set alongside CYP2D6, CYP3A4, CYP3A5 and DPYD. There is no
somatic cancer-driver literature for UGT1A8 in any tumour type, and no
oncology pharmacogenomic literature either: **UGT1A8's genuine PGX evidence is
about mycophenolic acid in renal transplant patients, not about any cancer
drug**, and the one experiment that measured its contribution to SN-38
glucuronidation assigned it a *minor* role while naming UGT1A1, UGT1A9 and
UGT1A7 as the major ones
([PMID:12181437](https://pubmed.ncbi.nlm.nih.gov/12181437/)). The single most
important thing in this file: Hartwig replaced UGT1A8 with UGT1A1 in the PGX
set at v2.3.0, and that was a correction, not a lateral move.

**Verdict:** `refuted` · **Reviewed:** 2026-12-04 · **Panels listing it:** 3

## Panel claims

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| adult_solid | Hartwig_AS #v5.34, Hartwig_AS #v2.0.0, Hartwig_AS #v2.2.0 | PGX, ONCO | pgx |

Every somatic flag is `false` in all three rows. As with UGT1A1, the
`likelihoodType=ONCO` value is a required column, not a published claim —
nothing anywhere proposes UGT1A8 as an oncogene. UGT1A8 is listed by no
paediatric, haematological or TSO500 panel.

The version history is the finding:

| Panel | Created | PGX genes |
| --- | --- | --- |
| Hartwig_AS #v5.34 | 2024-08-26 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A8** |
| Hartwig_AS #v2.0.0 | 2025-04-10 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A8** |
| Hartwig_AS #v2.2.0 | 2025-08-02 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A8** |
| Hartwig_AS #v2.3.0 | 2025-12-11 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A1** |
| Hartwig_AS #v3.0.0 | 2026-09-01 | CYP2D6, CYP3A4, CYP3A5, DPYD, **UGT1A1** |

The other four PGX genes are unchanged across all five versions. UGT1A8 was
dropped and UGT1A1 added at v2.3.0.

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

## Gene class by cancer type

### Adult solid tumours — PGX only, and not for an oncology drug (low confidence)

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
literature for UGT1A8 whatsoever.

### Haematological — not reviewed

No panel in this repository lists UGT1A8 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that UGT1A8 has no haematological role.

### Paediatric — not reviewed

No panel in this repository lists UGT1A8 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that UGT1A8 has no paediatric role.

## Events

### pgx — refuting (moderate)

Flags: `reportPGX` · Groups: adult_solid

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
finding about a gene.

## Aliases searched

Aliases from NCBI Gene GeneID:54576 and HGNC:12540, both read 2026-12-04.

| Query | Yield |
| --- | --- |
| `UGT1A8[Title]` | 34 — mostly enzymology and mycophenolate PGX |
| `UGT1A8[Title] AND (cancer OR tumor OR carcinoma OR irinotecan OR colorectal)[Title]` | 3 — two germline association studies and one news item; no driver claim |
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

Publications resolved through PubMed on 2026-12-04. The NCBI records were
fetched through E-utilities and genenames.org on the same date; their content
can change under a stable URL.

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
| 9 | NCBI Gene — UGT1A8, GeneID:54576 | — | [ncbi.nlm.nih.gov/gene/54576](https://www.ncbi.nlm.nih.gov/gene/54576) |
| 10 | NCBI dbSNP — rs8175347 (merged into rs3064744) | — | [ncbi.nlm.nih.gov/snp/rs8175347](https://www.ncbi.nlm.nih.gov/snp/rs8175347) |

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
  "aliases_source": "NCBI Gene GeneID:54576, read 2026-12-04 via E-utilities esummary (otheraliases); cross-checked against HGNC:12540 via rest.genenames.org, same date (alias_symbol UGT1H, no previous symbols)",
  "generated": "2026-12-04",
  "verdict": "refuted",
  "summary": "UGT1A8 has no somatic cancer-driver literature and no oncology pharmacogenomic evidence; it contributes only minimally to SN-38 glucuronidation, where UGT1A1 is the relevant gene. Its PGX flag on Hartwig panels v5.34-v2.2.0 was almost certainly standing in for UGT1A1*28, whose repeat lies inside the 155 kb UGT1A8 gene interval, and Hartwig corrected this by swapping in UGT1A1 at v2.3.0.",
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
      "note": "The class is `none`: UGT1A8 is a genuine pharmacogene, but its evidence is for mycophenolic acid in renal transplantation and does not replicate. It has no oncology pharmacogenomic role and no somatic driver role, so neither `treatment` nor a driver class is supported here."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists UGT1A8 in the haematological group, so no haematological claim was under review and that literature was not searched. This row marks an open question, not a finding that UGT1A8 has no haematological role."
    },
    {
      "group": "paediatric",
      "label": "Paediatric",
      "classes": [],
      "confidence": "none",
      "assessed": false,
      "entities": [],
      "note": "No panel in this repository lists UGT1A8 in the paediatric group, so no paediatric claim was under review and that literature was not searched. This row marks an open question, not a finding that UGT1A8 has no paediatric role."
    }
  ],
  "events": [
    {
      "event": "pgx",
      "panel_columns": [
        "reportPGX"
      ],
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
      "note": "UGT1A8 is a minor contributor to SN-38 glucuronidation; the irinotecan marker is UGT1A1's own promoter TATA repeat and the DPWG guideline names UGT1A1. UGT1A8's own PGX evidence is for mycophenolate in transplantation and is inconsistent."
    }
  ],
  "panel_claims": {
    "gene": "UGT1A8",
    "panels": [
      {
        "panel": "hartwig-wgts-panel-2.0.0",
        "name": "Hartwig_AS",
        "version": "2.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "pgx",
          "onco"
        ],
        "events": [
          {
            "event": "pgx",
            "label": "Pharmacogenomic variant",
            "columns": {
              "reportPGX": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.2.0",
        "name": "Hartwig_AS",
        "version": "2.2.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.2.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "pgx",
          "onco"
        ],
        "events": [
          {
            "event": "pgx",
            "label": "Pharmacogenomic variant",
            "columns": {
              "reportPGX": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-5.34",
        "name": "Hartwig_AS",
        "version": "5.34",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-5.34.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "pgx",
          "onco"
        ],
        "events": [
          {
            "event": "pgx",
            "label": "Pharmacogenomic variant",
            "columns": {
              "reportPGX": "true"
            }
          }
        ]
      }
    ],
    "by_group": [
      {
        "group": "adult_solid",
        "panels": [
          "hartwig-wgts-panel-2.0.0",
          "hartwig-wgts-panel-2.2.0",
          "hartwig-wgts-panel-5.34"
        ],
        "classes": [
          "pgx",
          "onco"
        ],
        "events": [
          "pgx"
        ]
      }
    ]
  },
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
    }
  ]
}
```
