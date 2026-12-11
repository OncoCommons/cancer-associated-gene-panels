# CDKN1A — evidence as a cancer driver

CDKN1A (cyclin dependent kinase inhibitor 1A, p21^WAF1/CIP1, 6p21.2, HGNC:1784) is the CIP/KIP-family CDK inhibitor and the principal effector of p53-mediated G1 arrest. It is **not** CDKN1B or CDKN1C, both of which are also in this batch and have distinct disease associations (MEN4 and Beckwith-Wiedemann respectively); and it is not an INK4 gene, so the CDKN2A/2B/2C evidence is not transferable to it. Eight panels list it, all eight call it TSG, and the TSG call is right — but the evidence that makes it a *reportable somatic driver* rather than a textbook tumour suppressor comes from one tumour type.

That tumour type is urothelial carcinoma. Whole-genome sequencing of bladder cancers identified recurrent **protein-inactivating** CDKN1A mutations, and the paper makes the point that matters for a panel: these are **not** mutually exclusive with TP53 mutation or MDM2 amplification, so CDKN1A dysfunction is not simply an alternative route to p53 pathway inactivation and carries information of its own ([PMID:24777035](https://pubmed.ncbi.nlm.nih.gov/24777035/)). Outside the urinary tract the somatic mutation evidence thins out quickly — a dedicated mutation screen of TP53, CDKN1A, CDKN2A and CDKN2B in melanoma found CDKN1A essentially unmutated ([PMID:15819981](https://pubmed.ncbi.nlm.nih.gov/15819981/)) — and the gene's wider cancer literature is about p21 as a *downstream effector* of other drivers, which is a different claim from being a driver itself. The honest reading is `likely`, concentrated in urothelial carcinoma.

The caveat to name up front: p21 is one of the few tumour suppressors with a documented **context-dependent tumour-promoting** role, particularly when cytoplasmic, and the field describes this explicitly as a paradigm shift ([PMID:19449443](https://pubmed.ncbi.nlm.nih.gov/19449443/), [PMID:11880176](https://pubmed.ncbi.nlm.nih.gov/11880176/)). A loss-of-function CDKN1A call is interpretable; an expression-based or missense call is not.

**Verdict:** `likely` · **Reviewed:** 2026-12-08

## Resource coverage

Checked on 2026-12-10 with `scripts/resource_hits.py`. Each row is what the resource itself says, quoted rather than interpreted.

| Resource | Status | Role | What it says |
| --- | --- | --- | --- |
| CancerMine | listed | ONCO/TSG | Oncogene/Tumor_Suppressor; 16 of 79 entries reach the threshold, best 11 citations (rule: >=2 entries at >=3 citations) |
| Network of Cancer Genes | listed | — | NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 14 supporting entries |
| COSMIC CGC tier 1 | unchecked | — | the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry |
| CACAO hotspots | listed | — | cancerhotspots v2: codon M1 q=0.0534 |
| CPSR superpanel | listed | — | listed, no role assigned |
| COSMIC CGC tier 2 | unchecked | — | the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry |
| AZ300 | unchecked | — | no public per-gene list under a stable URL |
| Familial Cancer | unchecked | — | no public per-gene list under a stable URL |
| OncoKB | listed | TSG | Gene Type: TSG |
| MSK-IMPACT | listed | — | on the panel's gene list (via OncoKB list) |
| MSK-IMPACT Heme | listed | — | on the panel's gene list (via OncoKB list) |
| Peter Mac CCP | absent | — | not in the membership table |
| Illumina TSO500 | listed | — | listed, no role assigned |
| Tempus xT | unchecked | — | no public per-gene list under a stable URL |
| FoundationOne CDx | listed | — | on the panel's gene list (via OncoKB list) |
| FoundationOne Heme | absent | — | — |

## Gene class by cancer type

### Adult solid tumours — TSG (+ weak germline), moderate confidence

The strongest and most specific evidence is urothelial. WGS of 14 bladder cancers of different grades and stages recovered the known bladder drivers and additionally identified recurrent protein-inactivating mutations in CDKN1A and FAT1, with the explicit finding that CDKN1A mutation co-occurs with TP53 mutation and MDM2 amplification rather than excluding them ([PMID:24777035](https://pubmed.ncbi.nlm.nih.gov/24777035/)). Follow-up work has characterised the mutation spectrum as predominantly **truncating** and tied it to the urinary tract's mutational context: CDKN1A loss-of-function is permissive for APOBEC3-induced mutagenesis in urothelial carcinoma ([PMID:35693069](https://pubmed.ncbi.nlm.nih.gov/35693069/)), and truncating CDKN1A mutations have been examined as a distinguishing feature of urinary tract carcinomas ([PMID:35018253](https://pubmed.ncbi.nlm.nih.gov/35018253/), [PMID:34873472](https://pubmed.ncbi.nlm.nih.gov/34873472/)).

There is a therapeutic reading too, and it is at an earlier stage than the driver reading: combined CDKN1A/TP53 mutation in bladder cancer has been proposed as a therapeutic target ([PMID:25349305](https://pubmed.ncbi.nlm.nih.gov/25349305/)), and the position of the truncation has been reported to differentiate cisplatin sensitivity ([PMID:33272936](https://pubmed.ncbi.nlm.nih.gov/33272936/)). **That last paper now carries an Editor's Note** ([PMID:41479295](https://pubmed.ncbi.nlm.nih.gov/41479295/)); the note itself has no abstract and its content was not established in this session, so the N- versus C-terminal cisplatin claim is cited here as reported-and-flagged, not as settled, and no `treatment` class is assigned on the strength of it.

Beyond the urinary tract the picture is thinner. Mutation analysis of the G1/S controllers in melanoma covered CDKN1A alongside TP53, CDKN2A and CDKN2B and did not establish CDKN1A as a mutated driver there ([PMID:15819981](https://pubmed.ncbi.nlm.nih.gov/15819981/)); epigenetic silencing of CDKN1A has been reported in cholangiocarcinoma, driven in trans by a lncRNA rather than by a CDKN1A lesion ([PMID:29970899](https://pubmed.ncbi.nlm.nih.gov/29970899/)). The class is `tsg`, the confidence is `moderate`, and the entity it is anchored in is bladder/urothelial carcinoma.

**Germline.** The evidence is real but weak and is in an unexpected tissue. Sequencing of seven CDKI genes across 85 sporadic parathyroid adenomas found two distinct heterozygous CDKN1A changes — one confirmed germline, one of undetermined germline status — with the corresponding protein abnormality demonstrable in vitro; the authors conclude germline rare variants in CDKN1A, CDKN2B and CDKN2C likely contribute to a subgroup of parathyroid adenomas ([PMID:23715670](https://pubmed.ncbi.nlm.nih.gov/23715670/)). Against that, a dedicated search for CDKN1A germline mutations in TP53-negative Li-Fraumeni and Li-Fraumeni-like families found **none** in the coding region ([PMID:27714481](https://pubmed.ncbi.nlm.nih.gov/27714481/)). Germline reporting therefore has some support, in parathyroid adenoma and in no established cancer predisposition syndrome.

### Haematological — no driver role, moderate confidence

Reviewed and the answer is negative, which is a finding rather than a gap. No panel here lists CDKN1A in this group, and searching the haematological literature on its own terms returned a coherent body of work in which CDKN1A is consistently the **target** of other drivers rather than a mutated gene: PLZF-RARα is an oncogenic transcriptional repressor of CDKN1A and TP53 in acute promyelocytic leukaemia ([PMID:24821728](https://pubmed.ncbi.nlm.nih.gov/24821728/), with the PLZF arm at [PMID:24821727](https://pubmed.ncbi.nlm.nih.gov/24821727/)); CDKN1A expression level mediates the response of MLL-AF4-positive ALL to Aurora-A inhibitors ([PMID:24382688](https://pubmed.ncbi.nlm.nih.gov/24382688/)) and of lymphoma models to HDAC inhibitors ([PMID:25671298](https://pubmed.ncbi.nlm.nih.gov/25671298/)); CDKN1A is downregulated in adult T-cell leukaemia/lymphoma ([PMID:20444901](https://pubmed.ncbi.nlm.nih.gov/20444901/)); and surface CDKN1A has been proposed as a phagocytosis-based immunotherapy target in acute leukaemia ([PMID:36347876](https://pubmed.ncbi.nlm.nih.gov/36347876/)).

None of that is a recurrent somatic CDKN1A alteration. The class recorded is `none`: reviewed, and the literature supports no driver role in haematological malignancy.

### Paediatric — no driver role, low confidence

The paediatric call is TSG with five event types. No paediatric cohort reporting recurrent somatic CDKN1A mutation, deletion or disruption as a driver was found, and CDKN1A does not appear among the putative drivers in the childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). The paediatric hits that exist are again effector biology — for example OVCA2 acting as an oncogene in paediatric AML by negatively regulating CDKN1A ([PMID:42050364](https://pubmed.ncbi.nlm.nih.gov/42050364/)) — which is evidence about OVCA2, not about CDKN1A.

`none` with `low` confidence: low because the absence rests on not finding a paediatric CDKN1A mutation survey rather than on a survey that looked and reported nothing.

## Events

### truncating — supporting (moderate)

Groups: adult_solid, paediatric

**Supporting**

- WGS of bladder cancers identified recurrent protein-inactivating CDKN1A mutations, not mutually exclusive with TP53 mutation or MDM2 amplification. *Nat Commun* 2014 — [PMID:24777035](https://pubmed.ncbi.nlm.nih.gov/24777035/)
- Loss-of-function CDKN1A mutations are permissive for APOBEC3-induced mutagenesis in urothelial carcinoma. *Am J Cancer Res* 2022 — [PMID:35693069](https://pubmed.ncbi.nlm.nih.gov/35693069/)
- Truncating CDKN1A mutations examined as a characteristic feature of urinary tract carcinomas. *Am J Cancer Res* 2021 — [PMID:35018253](https://pubmed.ncbi.nlm.nih.gov/35018253/); mutation-pattern analysis across urinary tract tumours [PMID:34873472](https://pubmed.ncbi.nlm.nih.gov/34873472/)

**Refuting**

- None found. The counter-evidence that exists is about tissue scope, not about the event: a G1/S mutation screen in melanoma did not establish CDKN1A as mutated there. *BMC Cancer* 2005 — [PMID:15819981](https://pubmed.ncbi.nlm.nih.gov/15819981/)

This is the best-supported flag on the gene, and it is tumour-type-specific. Outside urothelial carcinoma the same flag has little behind it.

### missense — mixed (low)

Groups: adult_solid, paediatric

**Supporting**

- Heterozygous CDKN1A sequence changes with demonstrable in vitro protein abnormality in sporadic parathyroid adenoma. *Horm Cancer* 2013 — [PMID:23715670](https://pubmed.ncbi.nlm.nih.gov/23715670/)

**Refuting**

- p21 has documented tumour-promoting activity in some contexts, so a missense variant's direction of effect cannot be assumed. *Cancer Lett* 2002 — [PMID:11880176](https://pubmed.ncbi.nlm.nih.gov/11880176/); *BioFactors* 2009 — [PMID:19449443](https://pubmed.ncbi.nlm.nih.gov/19449443/)
- No recurrent somatic CDKN1A missense hotspot was reported in the bladder WGS series, where the mutations were protein-inactivating. *Nat Commun* 2014 — [PMID:24777035](https://pubmed.ncbi.nlm.nih.gov/24777035/)

The driver mutations in this gene are truncating. A missense call is low-confidence in both directions, which is the point of recording it as `mixed` rather than `supporting`.

### deletion — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. No cohort reporting recurrent focal homozygous CDKN1A deletion as a driver event was identified.

CDKN1A at 6p21.2 is not in a recurrently deleted focal region comparable to 9p21. Silencing of CDKN1A where reported is epigenetic or in trans ([PMID:29970899](https://pubmed.ncbi.nlm.nih.gov/29970899/)), which a copy-number flag will not detect.

### hotspot — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. No recurrent somatic CDKN1A hotspot residue has been published.

Seven panels set this flag. The gene's somatic mutation spectrum as published is dispersed and inactivating, which is the opposite of a hotspot distribution.

### disruption — untested (low)

Groups: adult_solid, paediatric

**Supporting / Refuting**

- None found either way. No recurrent CDKN1A fusion or structural rearrangement was found in any cancer.

### amplification — refuting (moderate)

Groups: adult_solid

**Supporting**

- None found.

**Refuting**

- CDKN1A is the effector of p53-mediated G1 arrest and its cancer-associated lesions are inactivating, so copy gain is the wrong direction for the established mechanism. *Nat Commun* 2014 — [PMID:24777035](https://pubmed.ncbi.nlm.nih.gov/24777035/)
- Where elevated p21 is associated with worse outcome, the mechanism described is mislocalisation and context-dependent tumour promotion rather than gene amplification. *Breast Cancer (Tokyo)* 2019 — [PMID:30255294](https://pubmed.ncbi.nlm.nih.gov/30255294/); *Int J Mol Sci* 2023 — [PMID:38139316](https://pubmed.ncbi.nlm.nih.gov/38139316/)

Amplification is reported alongside a TSG call. No published series reports CDKN1A focal amplification as a driver event. This is the clearest candidate for removal in the file.

### germline — mixed (low)

Groups: adult_solid

**Supporting**

- Germline/rare CDKN1A variants likely contribute to a subgroup of sporadic parathyroid adenomas, with the protein abnormality demonstrated in vitro. *Horm Cancer* 2013 — [PMID:23715670](https://pubmed.ncbi.nlm.nih.gov/23715670/)

**Refuting**

- No CDKN1A coding-region mutations were found in TP53-negative Li-Fraumeni and Li-Fraumeni-like families, despite CDKN1A being the obvious candidate as the main p53 effector. *Fam Cancer* 2017 — [PMID:27714481](https://pubmed.ncbi.nlm.nih.gov/27714481/)

There is no CDKN1A cancer predisposition syndrome. The parathyroid finding is two variants in 85 adenomas; the LFS/LFL result is a negative test of the most intuitive hypothesis. `mixed` with `low` confidence is the honest reading, and a curator should expect these flags to produce far more incidental variants than diagnoses.

## Evidence against

Searched deliberately with `paradox`, `oncogenic` and `cytoplasmic` terms against p21's alias set, and the search was productive — which is unusual for a textbook tumour suppressor and is the reason this gene needs a caveat rather than a rubber stamp. p21 has documented tumour-promoting activities, including in senescent stromal fibroblasts ([PMID:11880176](https://pubmed.ncbi.nlm.nih.gov/11880176/)), and the field has described the resulting picture as a shifting paradigm ([PMID:19449443](https://pubmed.ncbi.nlm.nih.gov/19449443/)) and as paradoxical in breast cancer specifically ([PMID:30255294](https://pubmed.ncbi.nlm.nih.gov/30255294/), [PMID:38139316](https://pubmed.ncbi.nlm.nih.gov/38139316/)). These are reviews and are cited as evidence that the ambiguity is acknowledged, not as primary cohort data.

Lawrence 2013 ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) was considered as the artefact test. CDKN1A is short and not late-replicating, so the long-gene artefact does not apply; more to the point, the bladder claim rests on a protein-inactivating mutation spectrum rather than on a bare recurrence *P* value, which is the stronger form of the argument.

One integrity caveat is recorded above rather than buried: [PMID:33272936](https://pubmed.ncbi.nlm.nih.gov/33272936/) now carries an Editor's Note ([PMID:41479295](https://pubmed.ncbi.nlm.nih.gov/41479295/)) whose content was not resolved here.

## Aliases searched

NCBI Gene GeneID:1026 lists eight aliases, and this gene is a case where the alias search genuinely changes the result — most of the mechanistic and the whole "oncogenic p21" literature is published under `p21` or `WAF1`, not `CDKN1A`.

| Alias | Searched | Yield |
| --- | --- | --- |
| `CDKN1A` (HGNC symbol) | yes | the bladder/urothelial somatic mutation literature |
| `p21` / `p21CIP1` / `CIP1` | yes | the cell-biology and tumour-promotion literature; `p21` alone also pulls in unrelated RAS-family p21 proteins, which were excluded by inspection |
| `WAF1` | yes | the paradox/oncogenic-function reviews cited above |
| `SDI1`, `CAP20`, `MDA-6`, `CDKN1` | yes | historical designations; nothing in cancer that the above do not return |

The `p21` collision is worth flagging for the next reviewer: "p21ras" and "p21-activated kinase" are different proteins entirely, and nothing from those searches is cited here.

## Sources

Resolved through PubMed on 2026-12-08; titles, journals, years and DOIs are as the API returned them. PMID:35693069, PMID:35018253 and PMID:34873472 are in a journal for which the API returned no DOI, so the PubMed link is the only identifier given.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | Whole-genome sequencing of bladder cancers reveals somatic CDKN1A mutations and clinicopathological associations with mutation burden. *Nat Commun* | 2014 | [PMID:24777035](https://pubmed.ncbi.nlm.nih.gov/24777035/) · [doi](https://doi.org/10.1038/ncomms4756) |
| 2 | Loss of function mutations in CDKN1A are permissive for APOBEC3-induced mutagenesis in urothelial carcinoma. *Am J Cancer Res* | 2022 | [PMID:35693069](https://pubmed.ncbi.nlm.nih.gov/35693069/) |
| 3 | Truncating CDKN1A mutations: an insight into the biology of urinary tract carcinomas? *Am J Cancer Res* | 2021 | [PMID:35018253](https://pubmed.ncbi.nlm.nih.gov/35018253/) |
| 4 | CDKN1A/p21(WAF1), RB1, ARID1A, FLG, and HRNR mutation patterns provide insights into urinary tract environmental exposure carcinogenesis and potential treatment strategies. *Am J Cancer Res* | 2021 | [PMID:34873472](https://pubmed.ncbi.nlm.nih.gov/34873472/) |
| 5 | Combined CDKN1A/TP53 mutation in bladder cancer is a therapeutic target. *Mol Cancer Ther* | 2015 | [PMID:25349305](https://pubmed.ncbi.nlm.nih.gov/25349305/) · [doi](https://doi.org/10.1158/1535-7163.MCT-14-0622-T) |
| 6 | Differential Effects of Clinically Relevant N- versus C-Terminal Truncating CDKN1A Mutations on Cisplatin Sensitivity in Bladder Cancer. *Mol Cancer Res* | 2021 | [PMID:33272936](https://pubmed.ncbi.nlm.nih.gov/33272936/) · [doi](https://doi.org/10.1158/1541-7786.MCR-19-1200) |
| 7 | Editor's Note: Differential Effects of Clinically Relevant N- versus C-Terminal Truncating CDKN1A Mutations on Cisplatin Sensitivity in Bladder Cancer. *Mol Cancer Res* | 2026 | [PMID:41479295](https://pubmed.ncbi.nlm.nih.gov/41479295/) · [doi](https://doi.org/10.1158/1541-7786.MCR-25-1186) |
| 8 | Mutation analysis of genes that control the G1/S cell cycle in melanoma: TP53, CDKN1A, CDKN2A, and CDKN2B. *BMC Cancer* | 2005 | [PMID:15819981](https://pubmed.ncbi.nlm.nih.gov/15819981/) · [doi](https://doi.org/10.1186/1471-2407-5-36) |
| 9 | Germline and somatic mutations in cyclin-dependent kinase inhibitor genes CDKN1A, CDKN2B, and CDKN2C in sporadic parathyroid adenomas. *Horm Cancer* | 2013 | [PMID:23715670](https://pubmed.ncbi.nlm.nih.gov/23715670/) · [doi](https://doi.org/10.1007/s12672-013-0147-9) |
| 10 | TP53 and CDKN1A mutation analysis in families with Li-Fraumeni and Li-Fraumeni like syndromes. *Fam Cancer* | 2017 | [PMID:27714481](https://pubmed.ncbi.nlm.nih.gov/27714481/) · [doi](https://doi.org/10.1007/s10689-016-9935-z) |
| 11 | Epigenetic silencing of tumor suppressor gene CDKN1A by oncogenic long non-coding RNA SNHG1 in cholangiocarcinoma. *Cell Death Dis* | 2018 | [PMID:29970899](https://pubmed.ncbi.nlm.nih.gov/29970899/) · [doi](https://doi.org/10.1038/s41419-018-0768-6) |
| 12 | Oncogenic functions of tumour suppressor p21(Waf1/Cip1/Sdi1): association with cell senescence and tumour-promoting activities of stromal fibroblasts. *Cancer Lett* | 2002 | [PMID:11880176](https://pubmed.ncbi.nlm.nih.gov/11880176/) · [doi](https://doi.org/10.1016/s0304-3835(01)00847-3) |
| 13 | p21(WAF1/CIP1) and cancer: a shifting paradigm? *BioFactors* | 2009 | [PMID:19449443](https://pubmed.ncbi.nlm.nih.gov/19449443/) · [doi](https://doi.org/10.1002/biof.26) |
| 14 | p21(Waf1/Cip1): its paradoxical effect in the regulation of breast cancer. *Breast Cancer (Tokyo)* | 2019 | [PMID:30255294](https://pubmed.ncbi.nlm.nih.gov/30255294/) · [doi](https://doi.org/10.1007/s12282-018-0913-1) |
| 15 | CDKN1A/p21 in Breast Cancer: Part of the Problem, or Part of the Solution? *Int J Mol Sci* | 2023 | [PMID:38139316](https://pubmed.ncbi.nlm.nih.gov/38139316/) · [doi](https://doi.org/10.3390/ijms242417488) |
| 16 | Promyelocytic leukemia zinc finger-retinoic acid receptor α (PLZF-RARα), an oncogenic transcriptional repressor of cyclin-dependent kinase inhibitor 1A (p21WAF/CDKN1A) and tumor protein p53 (TP53) genes. *J Biol Chem* | 2014 | [PMID:24821728](https://pubmed.ncbi.nlm.nih.gov/24821728/) · [doi](https://doi.org/10.1074/jbc.M113.538777) |
| 17 | Role of promyelocytic leukemia zinc finger (PLZF) in cell proliferation and cyclin-dependent kinase inhibitor 1A (p21WAF/CDKN1A) gene repression. *J Biol Chem* | 2014 | [PMID:24821727](https://pubmed.ncbi.nlm.nih.gov/24821727/) · [doi](https://doi.org/10.1074/jbc.M113.538751) |
| 18 | CDKN1A-mediated responsiveness of MLL-AF4-positive acute lymphoblastic leukemia to Aurora kinase-A inhibitors. *Int J Cancer* | 2014 | [PMID:24382688](https://pubmed.ncbi.nlm.nih.gov/24382688/) · [doi](https://doi.org/10.1002/ijc.28708) |
| 19 | Novel HDAC inhibitors exhibit pre-clinical efficacy in lymphoma models and point to the importance of CDKN1A expression levels in mediating their anti-tumor response. *Oncotarget* | 2015 | [PMID:25671298](https://pubmed.ncbi.nlm.nih.gov/25671298/) · [doi](https://doi.org/10.18632/oncotarget.3239) |
| 20 | Downregulation of CDKN1A in adult T-cell leukemia/lymphoma despite overexpression of CDKN1A in human T-lymphotropic virus 1-infected cell lines. *J Virol* | 2010 | [PMID:20444901](https://pubmed.ncbi.nlm.nih.gov/20444901/) · [doi](https://doi.org/10.1128/JVI.00073-10) |
| 21 | CDKN1A is a target for phagocytosis-mediated cellular immunotherapy in acute leukemia. *Nat Commun* | 2022 | [PMID:36347876](https://pubmed.ncbi.nlm.nih.gov/36347876/) · [doi](https://doi.org/10.1038/s41467-022-34548-3) |
| 22 | OVCA2 acts as an oncogene in pediatric AML by negatively regulating CDKN1A to drive cell cycle progression. *Hematology* | 2026 | [PMID:42050364](https://pubmed.ncbi.nlm.nih.gov/42050364/) · [doi](https://doi.org/10.1080/16078454.2026.2665020) |
| 23 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 24 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |

Citation metadata from PubMed.

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "CDKN1A",
  "hgnc_id": "HGNC:1784",
  "aliases": [
    "p21",
    "p21CIP1",
    "CIP1",
    "WAF1",
    "SDI1",
    "CAP20",
    "MDA-6",
    "CDKN1"
  ],
  "aliases_source": "NCBI Gene GeneID:1026, read 2026-12-08",
  "generated": "2026-12-08",
  "verdict": "established",
  "summary": "CDKN1A is a tumour suppressor whose reportable somatic driver evidence is concentrated in urothelial carcinoma, where whole-genome sequencing found recurrent protein-inactivating mutations that co-occur with rather than substitute for TP53 loss. Outside the urinary tract the somatic evidence is thin, p21 has a documented context-dependent tumour-promoting role, and amplification reporting runs against the established mechanism.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "tsg",
        "germline"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [
        "bladder/urothelial carcinoma",
        "upper urinary tract carcinoma",
        "parathyroid adenoma"
      ],
      "note": "Recurrent protein-inactivating, predominantly truncating mutations in bladder cancer that are not mutually exclusive with TP53 or MDM2 events give CDKN1A independent standing as a urothelial tumour suppressor; the germline class is weak, resting on rare variants in sporadic parathyroid adenoma, with a negative screen in Li-Fraumeni-like families."
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [
        "none"
      ],
      "confidence": "moderate",
      "assessed": true,
      "entities": [],
      "note": "Reviewed on its own terms and the answer is negative: the substantial haematological literature treats CDKN1A as the target of other drivers such as PLZF-RARalpha and as a determinant of drug response, not as a recurrently altered gene, and no panel here lists it in this group."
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
      "note": "Five event types are reported but no paediatric cohort reporting recurrent somatic CDKN1A alterations was found and the gene is absent from the childhood cancer driver landscape; confidence is low because this rests on the absence of a paediatric CDKN1A survey rather than on a survey that found nothing."
    }
  ],
  "events": [
    {
      "event": "truncating",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:24777035",
        "PMID:35693069",
        "PMID:35018253",
        "PMID:34873472"
      ],
      "refuting": [],
      "note": "Recurrent protein-inactivating CDKN1A mutations were identified by whole-genome sequencing of bladder cancers and are predominantly truncating across urinary tract series. The support is tumour-type-specific; outside urothelial carcinoma the same flag has little behind it."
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
        "PMID:23715670"
      ],
      "refuting": [
        "PMID:11880176",
        "PMID:19449443",
        "PMID:24777035"
      ],
      "note": "Heterozygous CDKN1A sequence changes with demonstrated protein abnormality occur in parathyroid adenoma, but the driver mutations in this gene are truncating rather than missense. p21 has documented tumour-promoting activity in some contexts, so the direction of effect of a missense variant cannot be assumed."
    },
    {
      "event": "deletion",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent focal homozygous CDKN1A deletion as a driver event was found. Where CDKN1A silencing is reported it is epigenetic or driven in trans, which a copy-number flag will not detect."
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
      "note": "No recurrent somatic CDKN1A hotspot residue has been published. The published somatic spectrum is dispersed and inactivating, which is the opposite of a hotspot distribution, yet seven panels set this flag."
    },
    {
      "event": "disruption",
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent CDKN1A fusion or structural rearrangement was found in any cancer."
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
        "PMID:24777035",
        "PMID:30255294",
        "PMID:38139316"
      ],
      "note": "No published series reports focal CDKN1A amplification as a driver event, and copy gain is the wrong direction for a gene whose cancer-associated lesions are inactivating. Where high p21 is associated with poor outcome the described mechanism is mislocalisation, not amplification. Amplification is reported alongside a TSG call."
    },
    {
      "event": "germline",
      "groups": [
        "adult_solid"
      ],
      "direction": "mixed",
      "confidence": "low",
      "supporting": [
        "PMID:23715670"
      ],
      "refuting": [
        "PMID:27714481"
      ],
      "note": "Rare germline CDKN1A variants likely contribute to a subgroup of sporadic parathyroid adenomas, with the protein defect shown in vitro. Against that, a dedicated screen found no CDKN1A coding mutations in TP53-negative Li-Fraumeni and Li-Fraumeni-like families. There is no recognised CDKN1A cancer predisposition syndrome."
    }
  ],
  "resources": [
    {
      "resource": "cancermine",
      "status": "listed",
      "role": "ONCO/TSG",
      "detail": "Oncogene/Tumor_Suppressor; 16 of 79 entries reach the threshold, best 11 citations (rule: >=2 entries at >=3 citations)",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "ncg",
      "status": "listed",
      "role": "",
      "detail": "NCG known cancer gene: 1 Canonical Cancer Driver row(s) across 14 supporting entries",
      "url": "http://network-cancer-genes.org/",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "cgc_tier1",
      "status": "unchecked",
      "role": "",
      "detail": "the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry",
      "url": "https://cancer.sanger.ac.uk/census",
      "checked_on": ""
    },
    {
      "resource": "cacao",
      "status": "listed",
      "role": "",
      "detail": "cancerhotspots v2: codon M1 q=0.0534",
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
      "detail": "the two Census mirrors disagree: absent from the OncoKB CGC v99 column, present in the ICGC Census export -- neither settles it, so open the Census entry",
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
      "status": "listed",
      "role": "",
      "detail": "on the panel's gene list (via OncoKB list)",
      "url": "https://www.foundationmedicine.com/test/foundationone-cdx",
      "checked_on": "2026-12-10"
    },
    {
      "resource": "foundation_heme",
      "status": "absent",
      "role": "",
      "detail": "",
      "url": "https://www.foundationmedicine.com/test/foundationone-heme",
      "checked_on": "2026-12-10"
    }
  ],
  "sources": [
    {
      "id": "PMID:24777035",
      "type": "publication",
      "title": "Whole-genome sequencing of bladder cancers reveals somatic CDKN1A mutations and clinicopathological associations with mutation burden.",
      "journal": "Nature communications",
      "year": 2014,
      "pmid": "24777035",
      "doi": "10.1038/ncomms4756",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24777035/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35693069",
      "type": "publication",
      "title": "Loss of function mutations in CDKN1A are permissive for APOBEC3-induced mutagenesis in urothelial carcinoma.",
      "journal": "American journal of cancer research",
      "year": 2022,
      "pmid": "35693069",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35693069/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:35018253",
      "type": "publication",
      "title": "Truncating CDKN1A mutations: an insight into the biology of urinary tract carcinomas?",
      "journal": "American journal of cancer research",
      "year": 2021,
      "pmid": "35018253",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35018253/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:34873472",
      "type": "publication",
      "title": "CDKN1A/p21(WAF1), RB1, ARID1A, FLG, and HRNR mutation patterns provide insights into urinary tract environmental exposure carcinogenesis and potential treatment strategies.",
      "journal": "American journal of cancer research",
      "year": 2021,
      "pmid": "34873472",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/34873472/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25349305",
      "type": "publication",
      "title": "Combined CDKN1A/TP53 mutation in bladder cancer is a therapeutic target.",
      "journal": "Molecular cancer therapeutics",
      "year": 2015,
      "pmid": "25349305",
      "doi": "10.1158/1535-7163.MCT-14-0622-T",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25349305/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:33272936",
      "type": "publication",
      "title": "Differential Effects of Clinically Relevant N- versus C-Terminal Truncating CDKN1A Mutations on Cisplatin Sensitivity in Bladder Cancer.",
      "journal": "Molecular cancer research : MCR",
      "year": 2021,
      "pmid": "33272936",
      "doi": "10.1158/1541-7786.MCR-19-1200",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33272936/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:41479295",
      "type": "publication",
      "title": "Editor's Note: Differential Effects of Clinically Relevant N- versus C-Terminal Truncating CDKN1A Mutations on Cisplatin Sensitivity in Bladder Cancer.",
      "journal": "Molecular cancer research : MCR",
      "year": 2026,
      "pmid": "41479295",
      "doi": "10.1158/1541-7786.MCR-25-1186",
      "url": "https://pubmed.ncbi.nlm.nih.gov/41479295/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:15819981",
      "type": "publication",
      "title": "Mutation analysis of genes that control the G1/S cell cycle in melanoma: TP53, CDKN1A, CDKN2A, and CDKN2B.",
      "journal": "BMC cancer",
      "year": 2005,
      "pmid": "15819981",
      "doi": "10.1186/1471-2407-5-36",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15819981/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:23715670",
      "type": "publication",
      "title": "Germline and somatic mutations in cyclin-dependent kinase inhibitor genes CDKN1A, CDKN2B, and CDKN2C in sporadic parathyroid adenomas.",
      "journal": "Hormones & cancer",
      "year": 2013,
      "pmid": "23715670",
      "doi": "10.1007/s12672-013-0147-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23715670/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:27714481",
      "type": "publication",
      "title": "TP53 and CDKN1A mutation analysis in families with Li-Fraumeni and Li-Fraumeni like syndromes.",
      "journal": "Familial cancer",
      "year": 2017,
      "pmid": "27714481",
      "doi": "10.1007/s10689-016-9935-z",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27714481/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:29970899",
      "type": "publication",
      "title": "Epigenetic silencing of tumor suppressor gene CDKN1A by oncogenic long non-coding RNA SNHG1 in cholangiocarcinoma.",
      "journal": "Cell death & disease",
      "year": 2018,
      "pmid": "29970899",
      "doi": "10.1038/s41419-018-0768-6",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29970899/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:11880176",
      "type": "publication",
      "title": "Oncogenic functions of tumour suppressor p21(Waf1/Cip1/Sdi1): association with cell senescence and tumour-promoting activities of stromal fibroblasts.",
      "journal": "Cancer letters",
      "year": 2002,
      "pmid": "11880176",
      "doi": "10.1016/s0304-3835(01)00847-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11880176/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:19449443",
      "type": "publication",
      "title": "p21(WAF1/CIP1) and cancer: a shifting paradigm?",
      "journal": "BioFactors (Oxford, England)",
      "year": 2009,
      "pmid": "19449443",
      "doi": "10.1002/biof.26",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19449443/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:30255294",
      "type": "publication",
      "title": "p21(Waf1/Cip1): its paradoxical effect in the regulation of breast cancer.",
      "journal": "Breast cancer (Tokyo, Japan)",
      "year": 2019,
      "pmid": "30255294",
      "doi": "10.1007/s12282-018-0913-1",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30255294/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:38139316",
      "type": "publication",
      "title": "CDKN1A/p21 in Breast Cancer: Part of the Problem, or Part of the Solution?",
      "journal": "International journal of molecular sciences",
      "year": 2023,
      "pmid": "38139316",
      "doi": "10.3390/ijms242417488",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38139316/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24821728",
      "type": "publication",
      "title": "Promyelocytic leukemia zinc finger-retinoic acid receptor α (PLZF-RARα), an oncogenic transcriptional repressor of cyclin-dependent kinase inhibitor 1A (p21WAF/CDKN1A) and tumor protein p53 (TP53) genes.",
      "journal": "The Journal of biological chemistry",
      "year": 2014,
      "pmid": "24821728",
      "doi": "10.1074/jbc.M113.538777",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24821728/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24821727",
      "type": "publication",
      "title": "Role of promyelocytic leukemia zinc finger (PLZF) in cell proliferation and cyclin-dependent kinase inhibitor 1A (p21WAF/CDKN1A) gene repression.",
      "journal": "The Journal of biological chemistry",
      "year": 2014,
      "pmid": "24821727",
      "doi": "10.1074/jbc.M113.538751",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24821727/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:24382688",
      "type": "publication",
      "title": "CDKN1A-mediated responsiveness of MLL-AF4-positive acute lymphoblastic leukemia to Aurora kinase-A inhibitors.",
      "journal": "International journal of cancer",
      "year": 2014,
      "pmid": "24382688",
      "doi": "10.1002/ijc.28708",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24382688/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:25671298",
      "type": "publication",
      "title": "Novel HDAC inhibitors exhibit pre-clinical efficacy in lymphoma models and point to the importance of CDKN1A expression levels in mediating their anti-tumor response.",
      "journal": "Oncotarget",
      "year": 2015,
      "pmid": "25671298",
      "doi": "10.18632/oncotarget.3239",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25671298/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:20444901",
      "type": "publication",
      "title": "Downregulation of CDKN1A in adult T-cell leukemia/lymphoma despite overexpression of CDKN1A in human T-lymphotropic virus 1-infected cell lines.",
      "journal": "Journal of virology",
      "year": 2010,
      "pmid": "20444901",
      "doi": "10.1128/JVI.00073-10",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20444901/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:36347876",
      "type": "publication",
      "title": "CDKN1A is a target for phagocytosis-mediated cellular immunotherapy in acute leukemia.",
      "journal": "Nature communications",
      "year": 2022,
      "pmid": "36347876",
      "doi": "10.1038/s41467-022-34548-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36347876/",
      "verified": "pubmed",
      "verified_on": "2026-12-08"
    },
    {
      "id": "PMID:42050364",
      "type": "publication",
      "title": "OVCA2 acts as an oncogene in pediatric AML by negatively regulating CDKN1A to drive cell cycle progression.",
      "journal": "Hematology (Amsterdam, Netherlands)",
      "year": 2026,
      "pmid": "42050364",
      "doi": "10.1080/16078454.2026.2665020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42050364/",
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
    }
  ]
}
```
