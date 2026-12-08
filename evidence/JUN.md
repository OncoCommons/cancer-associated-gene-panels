# JUN — evidence as a cancer driver

JUN encodes c-Jun, the founding component of the AP-1 transcription factor complex and the cellular counterpart of the v-jun oncogene of avian sarcoma virus 17. Despite being one of the oldest proto-oncogenes, it was for a long time not directly implicated in a human cancer; that changed in 2007 with the demonstration that JUN is highly amplified and overexpressed in undifferentiated, aggressive human sarcomas blocked at an early step of adipocyte differentiation, with cellular and xenograft models confirming that the differentiation block depends on the amplification. Five adult solid panels call JUN ONCO and flag amplification; Hartwig_AS 3.0.0 adds high expression, and both are well supported in dedifferentiated liposarcoma. The flags without evidence are the point-mutation ones on TSO500_AS and ITCC_PEAD, and — the one that matters — `reportDeletion` on the paediatric panel, which is set on the same row as `reportAmplification` for a gene whose transforming allele is defined by escape from degradation.

**Verdict:** `likely` · **Reviewed:** 2026-12-03 · **Panels listing it:** 6

## Panel claims

`gene_context.py` finds JUN in two groups, both ONCO. All six panels agree on the class; they differ substantially on which events they report.

| Cancer type group | Panels | Class | Events flagged |
| --- | --- | --- | --- |
| `adult_solid` | Hartwig_AS 2.0.0 / 2.2.0 / 2.3.0 / 3.0.0, TSO500_AS 2.3.0 | ONCO | amplification (all), expression (3.0.0 only), hotspot + missense (TSO500 only) |
| `paediatric` | ITCC_PEAD 1.0.0 | ONCO | hotspot, missense, disruption, amplification, deletion |

JUN is absent from Hartwig_AS 5.34 — it was dropped after 3.0.0. For the amplification claim specifically that looks like a loss.

## Gene class by cancer type

### Adult solid tumours — ONCO (high confidence), concentrated in one entity

JUN is amplified and overexpressed in undifferentiated and aggressive human sarcomas that are blocked at an early step of adipocyte differentiation, and cellular and xenograft mouse models recapitulating the sarcoma genetics confirmed that the failure to differentiate depends on JUN amplification and overexpression ([PMID:17418412](https://pubmed.ncbi.nlm.nih.gov/17418412/)). The authors note explicitly that before this work JUN had never been directly implicated in a human cancer despite extensive functional study — which is the right frame for reading the panel claim: the evidence is specific, recent and entity-bound, not an inheritance from the proto-oncogene literature.

A second, independent series of 81 liposarcomas replicated and refined it. c-Jun protein is expressed in 91% of dedifferentiated liposarcomas and in 59% of their well-differentiated components, but in only 27% of pure well-differentiated liposarcomas — the gradient expected if JUN activation accompanies dedifferentiation. shRNA against c-Jun in c-Jun-amplified liposarcoma cells reduced cell number in vitro and inhibited tumour formation in vivo ([PMID:19449367](https://pubmed.ncbi.nlm.nih.gov/19449367/)). That knockdown result is what makes the amplification a driver claim rather than a correlation.

The same paper supplies the main caution, and it is a copy-number one: when c-Jun is amplified in dedifferentiated liposarcoma, it is interspersed with amplified MDM2 on ring and giant marker chromosomes, which the authors read as evidence that c-Jun was amplified at a similar time to MDM2 in the tumour's evolution. MDM2 amplification is the defining lesion of the well-differentiated/dedifferentiated liposarcoma family. A JUN amplification call in such a tumour is therefore physically entangled with the diagnostic amplicon, and the independent functional support comes from the knockdown rather than from the co-occurrence.

### Haematological — no driver role (moderate confidence)

Reviewed, and the answer is negative: no recurrent somatic JUN alteration — mutation, focal amplification, deletion or fusion — has been reported as a driver in any leukaemia, lymphoma, myeloma, MDS or MPN. What the blood literature holds instead is AP-1 biology. Constitutively activated AP-1 with robust c-Jun and JunB overexpression is present in all tumour cells of classical Hodgkin lymphoma and in anaplastic large cell lymphoma, but the paper that established this says in its own abstract that no recurrent alterations of AP-1 activities had been described in human cancers, and attributes the c-Jun excess to an autoregulatory loop rather than to a genomic lesion ([PMID:12145210](https://pubmed.ncbi.nlm.nih.gov/12145210/)). The functional work that followed is real and consistent: shRNA against c-Jun slows classical Hodgkin lymphoma lines through G1 ([PMID:30375407](https://pubmed.ncbi.nlm.nih.gov/30375407/)); JUN is overexpressed across AML genetic subtypes and its knockdown reduces AML cell survival and propagation in vivo by collapsing the unfolded protein response ([PMID:27840425](https://pubmed.ncbi.nlm.nih.gov/27840425/)); elevated c-Jun in AML blasts binds C/EBPα through the leucine zipper and blocks its DNA binding, promoting proliferation over granulocytic differentiation ([PMID:12879022](https://pubmed.ncbi.nlm.nih.gov/12879022/)); activated Jun signalling promotes dissemination and microenvironment interaction in DLBCL ([PMID:25533033](https://pubmed.ncbi.nlm.nih.gov/25533033/)); and c-Jun is required for proliferation of BCR-ABL-transformed B-lymphoid cells in mice, through demethylation of the Cdk6 promoter ([PMID:21300982](https://pubmed.ncbi.nlm.nih.gov/21300982/)). Every one of those is a dependency on a structurally normal gene acting downstream of someone else's lesion — NF-κB, NPM-ALK, FLT3, BCR-ABL — which nominates c-Jun as a target but gives a panel no JUN event to report.

The sign is not even constant across the group. In multiple myeloma, JUN expression is *lower* in late-stage and high-risk disease than in healthy plasma cells, MGUS or low-risk myeloma, patients with low-JUN myeloma die earlier, and enforced JUN expression induces myeloma cell death through EGR-1 ([PMID:19837979](https://pubmed.ncbi.nlm.nih.gov/19837979/)) — tumour-suppressor-like behaviour in the same lineage compartment where the AML work calls c-Jun pro-survival. A single haematological class would have to average those, which is the argument for recording `none` rather than borrowing the adult solid `onco` call.

Searching was done under the aliases as well as the symbol (c-Jun, cJUN, AP-1, AP1, p39; NCBI Gene GeneID:3725). It added nothing: `cJUN` with blood-cancer terms returns 204 papers that are almost entirely c-Jun **N-terminal kinase** pharmacology — JNK is the dominant string in this gene's haematological literature and most of it is not about JUN the gene at all — `AP-1` returns HTLV-1 Tax and CD30-promoter work keyed on JUNB rather than JUN, and `p39` returns a myelomonocytic cell line of that name, not this gene. Title searches for JUN with mutation, amplification, copy number, rearrangement, myeloma, myelodysplastic, myeloproliferative, driver and passenger produced no haematological driver claim; the MPN query returned zero papers. The frequently-mutated AP-1 member in lymphoid disease is **JUNB**, not JUN — recurrent in nodular lymphocyte predominant Hodgkin lymphoma and T-cell/histiocyte-rich large B-cell lymphoma — and those papers must not be read across to this gene. One positional caution is worth recording for copy-number calls: JUN lies at 1p32, a region with frequent clonal LOH in childhood T-ALL, where the lesion maps to the TAL1 region and the authors invoke an unidentified suppressor there rather than JUN ([PMID:9067574](https://pubmed.ncbi.nlm.nih.gov/9067574/)). No panel in this repository lists JUN in the haematological group, and nothing found here argues that one should.

### Paediatric — ONCO (low confidence), carried over, not tested

No paediatric cohort reporting JUN as a driver was found, and JUN does not appear among the findings reported for the childhood cancer landscape ([PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/)). Dedifferentiated liposarcoma, where the adult evidence lives, is a tumour of middle-aged and older adults. The ONCO class is very likely right on general grounds — c-Jun is a proto-oncogene with a retroviral transforming counterpart — but all five ITCC flags are inherited rather than demonstrated in this group.

## Events

### amplification — supporting (high)

Flags: `reportAmplification` · Groups: adult_solid, paediatric

**Supporting**

- JUN highly amplified and overexpressed in undifferentiated aggressive human sarcomas; cellular and xenograft models show the adipocytic differentiation block depends on the amplification/overexpression — [PMID:17418412](https://pubmed.ncbi.nlm.nih.gov/17418412/)
- Replicated across 81 liposarcomas, with FISH-confirmed amplification and shRNA knockdown reducing cell number in vitro and inhibiting tumour formation in vivo — [PMID:19449367](https://pubmed.ncbi.nlm.nih.gov/19449367/)

**Refuting**

- None found arguing JUN amplification is not a driver. The caveat is within the supporting work: amplified c-Jun is interspersed with amplified MDM2 on ring and giant marker chromosomes in dedifferentiated liposarcoma, so the amplification co-occurs with the entity-defining MDM2 amplicon — [PMID:19449367](https://pubmed.ncbi.nlm.nih.gov/19449367/)

Well supported, and entity-bound. The knockdown experiments are what carry it past the co-amplification objection. Worth noting that the two papers disagree on one point of mechanism — the second found that shRNA reduced tumour formation *without* an observable effect on the differentiation state, concluding that c-Jun amplification is oncogenic in liposarcoma but not always sufficient to inhibit adipocytic differentiation. That disagreement is about how JUN acts, not about whether the amplification matters, so the direction stays `supporting`.

### expression — supporting (moderate)

Flags: `reportHighExpression` · Groups: adult_solid

**Supporting**

- Overexpression accompanies amplification in undifferentiated aggressive sarcomas and is required for the differentiation block in model systems — [PMID:17418412](https://pubmed.ncbi.nlm.nih.gov/17418412/)
- c-Jun protein expressed in 91% of dedifferentiated liposarcomas versus 27% of pure well-differentiated liposarcomas; expression tracks dedifferentiation and shRNA knockdown inhibits tumour formation — [PMID:19449367](https://pubmed.ncbi.nlm.nih.gov/19449367/)

**Refuting**

- None found.

`moderate` rather than `high` because the expression evidence is immunohistochemical and tightly coupled to the amplification; there is no independent demonstration that high JUN expression without amplification is a driver event. In a tumour type where expression is measured against the 27%/91% gradient it is informative; pan-solid it is a weaker claim than the amplification flag it accompanies. Only Hartwig_AS 3.0.0 sets it.

### hotspot — untested (moderate)

Flags: `reportSomaticHotspot` · Groups: adult_solid (TSO500_AS only), paediatric

**Supporting / Refuting**

- None found either way.

No recurrent somatic JUN hotspot residue has been published in cancer. A title search for JUN or c-Jun combined with somatic mutation, hotspot or missense returns no papers at all. JUN is a small, highly expressed, immediate-early gene — not a point-mutation target, and its one well-characterised transforming allele is structural rather than substitutional (see below).

### missense — untested (moderate)

Flags: `reportMissense` · Groups: adult_solid (TSO500_AS only), paediatric

**Supporting / Refuting**

- None found either way in cancer.

As for hotspot. A missense flag on a gene whose known cancer mechanism is copy-number gain adds noise without adding a detectable driver class.

### disruption — untested (moderate), and the interpretation is not obvious

Flags: `reportDisruption` · Groups: paediatric

**Supporting / Refuting**

- None found either way in cancer.

No cohort reporting recurrent structural disruption of JUN as a driver was found. The flag is nevertheless the most interesting one on the paediatric panel, because JUN is the textbook case of a gene whose transforming allele is made by *removing* a regulatory element. The retroviral oncoprotein v-Jun differs from c-Jun by deletion of the delta domain, a stretch of 27 amino acids. Using tagged ubiquitin and c-Jun proteins in vivo, c-Jun but not v-Jun was shown to be efficiently multiubiquitinated, v-Jun has a longer half-life, and the reason is precisely that delta-domain deletion; c-Jun sequences containing the delta domain act as a transferable cis-acting ubiquitination and degradation signal when fused to β-galactosidase. The authors describe the correlation between transforming ability and escape from ubiquitin-dependent degradation as a novel route to oncogenesis ([PMID:8087846](https://pubmed.ncbi.nlm.nih.gov/8087846/)).

So an intragenic JUN deletion or breakpoint that removed the delta domain would be *activating*, not inactivating. The panels get the sign right by calling JUN ONCO, which is the correct outcome — but the reasoning only works if a classifier knows that the delta domain is a degron. It is the same class of trap as the EPOR truncation, with the opposite result: here the mechanistic consensus and the panel agree.

### deletion — untested (low)

Flags: `reportDeletion` · Groups: paediatric

**Supporting / Refuting**

- None found either way.

No cohort reporting recurrent whole-gene JUN deletion as a driver was found, and none is expected: `reportDeletion` in the Hartwig schema means homozygous loss, which for a gene whose driver event is amplification is the opposite lesion. The ITCC paediatric panel sets `reportAmplification` and `reportDeletion` on the same `likelihoodType=ONCO` row. If the intention was to catch an intragenic deletion of the delta-domain degron ([PMID:8087846](https://pubmed.ncbi.nlm.nih.gov/8087846/)), that is a disruption-level event, not a gene deletion, and the flag as written will not find it. Confidence is `low` because no cohort has actually tested JUN deletion either way.

## Evidence against

Searched deliberately. No paper arguing that JUN is a passenger in the liposarcoma amplicon was found, and the obvious version of that objection — co-amplification with MDM2 — is raised and partly answered inside the supporting literature itself by the shRNA experiments ([PMID:19449367](https://pubmed.ncbi.nlm.nih.gov/19449367/)). Searches for JUN or c-Jun with somatic mutation, hotspot or missense in the title returned nothing, which is itself the finding that supports `untested` for those two flags rather than `supporting`. A search for JUN or c-Jun with tumour suppressor or suppressor in the title returns 158 papers, but on inspection these are overwhelmingly "c-Jun suppresses X" mechanism papers rather than claims that JUN is a tumour suppressor gene; no cohort evidence that somatic JUN loss drives a human cancer was found. Combined searches with passenger, artefact, false positive and reappraisal returned nothing specific to this gene — PubMed parses the bare symbol "JUN" unhelpfully, so that line of search was not productive and is recorded as attempted rather than as informative.

The Lawrence 2013 argument ([PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/)) applies weakly here. JUN is small, which cuts against the length artefact, but it is a very highly expressed immediate-early gene, which is one of the covariates Lawrence identified — relevant if a JUN driver call ever rests on mutation recurrence. It does not: the claim rests on focal amplification with functional validation, which is a different kind of evidence.

## Sources

Sources 1–5 were resolved through PubMed on 2026-12-02 and sources 6–13 (the haematological review) on 2026-12-07; titles, journals, years and DOIs are as the API returned them. No curated-database page is cited: none was fetched in this session. Citation metadata from PubMed.

| # | Source | Year | Links |
| --- | --- | --- | --- |
| 1 | JUN oncogene amplification and overexpression block adipocytic differentiation in highly aggressive sarcomas. *Cancer cell* | 2007 | [PMID:17418412](https://pubmed.ncbi.nlm.nih.gov/17418412/) · [doi](https://doi.org/10.1016/j.ccr.2007.02.007) |
| 2 | c-Jun amplification and overexpression are oncogenic in liposarcoma but not always sufficient to inhibit the adipocytic differentiation programme. *The Journal of pathology* | 2009 | [PMID:19449367](https://pubmed.ncbi.nlm.nih.gov/19449367/) · [doi](https://doi.org/10.1002/path.2564) |
| 3 | Ubiquitin-dependent c-Jun degradation in vivo is mediated by the delta domain. *Cell* | 1994 | [PMID:8087846](https://pubmed.ncbi.nlm.nih.gov/8087846/) · [doi](https://doi.org/10.1016/s0092-8674(94)90502-9) |
| 4 | The landscape of genomic alterations across childhood cancers. *Nature* | 2018 | [PMID:29489754](https://pubmed.ncbi.nlm.nih.gov/29489754/) · [doi](https://doi.org/10.1038/nature25480) |
| 5 | Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* | 2013 | [PMID:23770567](https://pubmed.ncbi.nlm.nih.gov/23770567/) · [doi](https://doi.org/10.1038/nature12213) |
| 6 | Aberrantly expressed c-Jun and JunB are a hallmark of Hodgkin lymphoma cells, stimulate proliferation and synergize with NF-kappa B. *The EMBO journal* | 2002 | [PMID:12145210](https://pubmed.ncbi.nlm.nih.gov/12145210/) · [doi](https://doi.org/10.1093/emboj/cdf389) |
| 7 | The c-Jun and JunB transcription factors facilitate the transit of classical Hodgkin lymphoma tumour cells through G(1). *Scientific reports* | 2018 | [PMID:30375407](https://pubmed.ncbi.nlm.nih.gov/30375407/) · [doi](https://doi.org/10.1038/s41598-018-34199-9) |
| 8 | JUN is a key transcriptional regulator of the unfolded protein response in acute myeloid leukemia. *Leukemia* | 2017 | [PMID:27840425](https://pubmed.ncbi.nlm.nih.gov/27840425/) · [doi](https://doi.org/10.1038/leu.2016.329) |
| 9 | Elevated c-Jun expression in acute myeloid leukemias inhibits C/EBPalpha DNA binding via leucine zipper domain interaction. *Oncogene* | 2003 | [PMID:12879022](https://pubmed.ncbi.nlm.nih.gov/12879022/) · [doi](https://doi.org/10.1038/sj.onc.1206664) |
| 10 | Jun-regulated genes promote interaction of diffuse large B-cell lymphoma with the microenvironment. *Blood* | 2015 | [PMID:25533033](https://pubmed.ncbi.nlm.nih.gov/25533033/) · [doi](https://doi.org/10.1182/blood-2014-04-568188) |
| 11 | c-JUN promotes BCR-ABL-induced lymphoid leukemia by inhibiting methylation of the 5' region of Cdk6. *Blood* | 2011 | [PMID:21300982](https://pubmed.ncbi.nlm.nih.gov/21300982/) · [doi](https://doi.org/10.1182/blood-2010-07-299644) |
| 12 | Identification of early growth response protein 1 (EGR-1) as a novel target for JUN-induced apoptosis in multiple myeloma. *Blood* | 2010 | [PMID:19837979](https://pubmed.ncbi.nlm.nih.gov/19837979/) · [doi](https://doi.org/10.1182/blood-2009-03-210526) |
| 13 | Frequent clonal loss of heterozygosity (LOH) in the chromosomal region 1p32 occurs in childhood T cell acute lymphoblastic leukemia (T-ALL) carrying rearrangements of the TAL1 gene. *Leukemia* | 1997 | [PMID:9067574](https://pubmed.ncbi.nlm.nih.gov/9067574/) · [doi](https://doi.org/10.1038/sj.leu.2400596) |

## Machine-readable summary

```json
{
  "schema": "gene-evidence/v1",
  "gene": "JUN",
  "hgnc_id": "",
  "aliases": [
    "AP-1",
    "AP1",
    "c-Jun",
    "cJUN",
    "p39"
  ],
  "aliases_source": "NCBI Gene GeneID:3725 (E-utilities esummary, otheraliases field), read 2026-12-07",
  "generated": "2026-12-03",
  "verdict": "likely",
  "summary": "JUN amplification and overexpression are established drivers in dedifferentiated liposarcoma, supported by two independent series and by shRNA knockdown that inhibits tumour formation in vivo, so the adult solid ONCO call with reportAmplification and reportHighExpression is sound — though the evidence is entity-bound to sarcoma and the amplified gene sits on the same ring chromosomes as the diagnostic MDM2 amplicon. The hotspot, missense, disruption and deletion flags have no cohort evidence, and reportDeletion under likelihoodType=ONCO on the paediatric panel is set alongside reportAmplification for a gene whose transforming allele is defined by escape from degradation.",
  "cancer_types": [
    {
      "group": "adult_solid",
      "label": "Adult solid tumours",
      "classes": [
        "onco"
      ],
      "confidence": "high",
      "assessed": true,
      "entities": [
        "dedifferentiated liposarcoma",
        "undifferentiated pleomorphic sarcoma"
      ],
      "note": "JUN is highly amplified and overexpressed in undifferentiated aggressive sarcomas blocked at an early step of adipocyte differentiation, with cellular and xenograft models showing the differentiation block depends on the amplification; an independent series of 81 liposarcomas found c-Jun protein in 91% of dedifferentiated versus 27% of pure well-differentiated tumours and showed shRNA knockdown inhibits tumour formation in vivo. The claim is specific to this sarcoma family; nothing found extends it to carcinomas."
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
        "classical Hodgkin lymphoma",
        "anaplastic large cell lymphoma",
        "diffuse large B-cell lymphoma",
        "acute myeloid leukaemia",
        "multiple myeloma",
        "BCR-ABL1 B-lymphoblastic leukaemia"
      ],
      "note": "Reviewed under the symbol and its aliases: no recurrent somatic JUN mutation, amplification, deletion or fusion has been reported as a driver in any leukaemia, lymphoma, myeloma, MDS or MPN, and what exists instead is AP-1 dependency biology on a structurally normal gene downstream of other lesions (NF-kappaB in classical Hodgkin lymphoma, NPM-ALK in ALCL, BCR-ABL in lymphoid leukaemia, the unfolded protein response in AML), with the sign reversed in multiple myeloma where low JUN marks high-risk disease and enforced JUN expression kills the cells."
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
      "note": "No paediatric cohort reporting JUN as a driver was found and it is not among the findings reported for the childhood cancer landscape. Dedifferentiated liposarcoma, where the adult evidence lives, is a tumour of middle-aged and older adults. ONCO is very likely right on general grounds for a proto-oncogene with a retroviral transforming counterpart, but all five flags are carried across rather than tested."
    }
  ],
  "events": [
    {
      "event": "amplification",
      "panel_columns": [
        "reportAmplification"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "supporting",
      "confidence": "high",
      "supporting": [
        "PMID:17418412",
        "PMID:19449367"
      ],
      "refuting": [],
      "note": "The best-supported flag on this gene and the one all five adult solid panels set. JUN amplification and overexpression block adipocytic differentiation in aggressive sarcomas, confirmed in cellular and xenograft models and replicated in 81 liposarcomas with FISH and shRNA knockdown that inhibited tumour formation in vivo. The caveat sits inside the supporting work rather than against it: amplified c-Jun is interspersed with amplified MDM2 on ring and giant marker chromosomes, so in dedifferentiated liposarcoma the JUN amplification is physically entangled with the entity-defining MDM2 amplicon, and it is the knockdown data that make it a driver claim rather than a co-occurrence."
    },
    {
      "event": "expression",
      "panel_columns": [
        "reportHighExpression"
      ],
      "groups": [
        "adult_solid"
      ],
      "direction": "supporting",
      "confidence": "moderate",
      "supporting": [
        "PMID:17418412",
        "PMID:19449367"
      ],
      "refuting": [],
      "note": "Overexpression accompanies the amplification and is required for the differentiation block in model systems, and c-Jun protein expression tracks dedifferentiation across liposarcoma subtypes — 91% of dedifferentiated versus 27% of pure well-differentiated tumours. Moderate rather than high because the evidence is immunohistochemical and tightly coupled to amplification: there is no independent demonstration that high JUN expression without amplification is a driver event, and JUN is an immediate-early gene whose transcript responds to many stimuli. Only Hartwig_AS 3.0.0 sets this flag."
    },
    {
      "event": "hotspot",
      "panel_columns": [
        "reportSomaticHotspot"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No recurrent somatic JUN hotspot residue has been published in cancer; a title search for JUN or c-Jun combined with somatic mutation, hotspot or missense returns no papers at all. JUN is a small immediate-early gene, not a point-mutation target, and its one well-characterised transforming allele is structural rather than substitutional. Set by TSO500_AS 2.3.0 and the ITCC paediatric panel."
    },
    {
      "event": "missense",
      "panel_columns": [
        "reportMissense"
      ],
      "groups": [
        "adult_solid",
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cancer cohort reporting recurrent somatic JUN missense was found. A missense flag on a gene whose known cancer mechanism is focal copy-number gain adds noise without adding a detectable driver class."
    },
    {
      "event": "disruption",
      "panel_columns": [
        "reportDisruption"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "moderate",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent structural disruption of JUN as a driver was found, but this is the flag whose interpretation is least obvious. The retroviral oncoprotein v-Jun differs from c-Jun by deletion of the 27-amino-acid delta domain, which acts as a transferable cis-acting ubiquitination and degradation signal, so an intragenic JUN deletion or breakpoint removing it would be activating rather than inactivating. The panels get the sign right by calling JUN ONCO, but only because the class was assigned from the proto-oncogene literature rather than inferred from the lesion."
    },
    {
      "event": "deletion",
      "panel_columns": [
        "reportDeletion"
      ],
      "groups": [
        "paediatric"
      ],
      "direction": "untested",
      "confidence": "low",
      "supporting": [],
      "refuting": [],
      "note": "No cohort reporting recurrent whole-gene JUN deletion as a driver was found, and none would be expected: reportDeletion means homozygous loss, which for a gene whose driver event is focal amplification is the opposite lesion. The ITCC paediatric panel sets reportAmplification and reportDeletion on the same likelihoodType=ONCO row. If the intent was to catch loss of the delta-domain degron, that is an intragenic disruption rather than a gene deletion and this flag will not find it."
    }
  ],
  "panel_claims": {
    "gene": "JUN",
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
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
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
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-2.3.0",
        "name": "Hartwig_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-2.3.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      },
      {
        "panel": "hartwig-wgts-panel-3.0.0",
        "name": "Hartwig_AS",
        "version": "3.0.0",
        "group": "adult_solid",
        "vendor": "hartwig",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/hartwig/hartwig-wgts-panel-3.0.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
            }
          },
          {
            "event": "expression",
            "label": "Expression outlier",
            "columns": {
              "reportHighExpression": "TRUE"
            }
          }
        ]
      },
      {
        "panel": "tso500-2.3.0",
        "name": "TSO500_AS",
        "version": "2.3.0",
        "group": "adult_solid",
        "vendor": "illumina",
        "creator": "Hartwig Medical Foundation",
        "file": "adult_solid/illumina/tso500-2.3.0.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "true"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "true"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "true"
            }
          }
        ]
      },
      {
        "panel": "itcc-pedcan",
        "name": "ITCC_PEAD",
        "version": "1.0.0",
        "group": "paediatric",
        "vendor": "itcc",
        "creator": "ITCC",
        "file": "paediatric/itcc/itcc-pedcan.DriverGenePanel.tsv",
        "likelihoodType": "ONCO",
        "classes": [
          "onco"
        ],
        "events": [
          {
            "event": "hotspot",
            "label": "Recurrent somatic hotspot",
            "columns": {
              "reportSomaticHotspot": "TRUE"
            }
          },
          {
            "event": "missense",
            "label": "Missense variant",
            "columns": {
              "reportMissense": "TRUE"
            }
          },
          {
            "event": "disruption",
            "label": "Structural disruption of the gene body",
            "columns": {
              "reportDisruption": "TRUE"
            }
          },
          {
            "event": "amplification",
            "label": "Focal amplification",
            "columns": {
              "reportAmplification": "TRUE"
            }
          },
          {
            "event": "deletion",
            "label": "Homozygous deletion",
            "columns": {
              "reportDeletion": "TRUE"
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
          "hartwig-wgts-panel-2.3.0",
          "hartwig-wgts-panel-3.0.0",
          "tso500-2.3.0"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "amplification",
          "expression",
          "hotspot",
          "missense"
        ]
      },
      {
        "group": "paediatric",
        "panels": [
          "itcc-pedcan"
        ],
        "classes": [
          "onco"
        ],
        "events": [
          "hotspot",
          "missense",
          "disruption",
          "amplification",
          "deletion"
        ]
      }
    ]
  },
  "sources": [
    {
      "id": "PMID:17418412",
      "type": "publication",
      "title": "JUN oncogene amplification and overexpression block adipocytic differentiation in highly aggressive sarcomas.",
      "journal": "Cancer cell",
      "year": 2007,
      "pmid": "17418412",
      "doi": "10.1016/j.ccr.2007.02.007",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17418412/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:19449367",
      "type": "publication",
      "title": "c-Jun amplification and overexpression are oncogenic in liposarcoma but not always sufficient to inhibit the adipocytic differentiation programme.",
      "journal": "The Journal of pathology",
      "year": 2009,
      "pmid": "19449367",
      "doi": "10.1002/path.2564",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19449367/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:8087846",
      "type": "publication",
      "title": "Ubiquitin-dependent c-Jun degradation in vivo is mediated by the delta domain.",
      "journal": "Cell",
      "year": 1994,
      "pmid": "8087846",
      "doi": "10.1016/s0092-8674(94)90502-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8087846/",
      "verified": "pubmed",
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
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
      "verified_on": "2026-12-02"
    },
    {
      "id": "PMID:12145210",
      "type": "publication",
      "title": "Aberrantly expressed c-Jun and JunB are a hallmark of Hodgkin lymphoma cells, stimulate proliferation and synergize with NF-kappa B.",
      "journal": "The EMBO journal",
      "year": 2002,
      "pmid": "12145210",
      "doi": "10.1093/emboj/cdf389",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12145210/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:30375407",
      "type": "publication",
      "title": "The c-Jun and JunB transcription factors facilitate the transit of classical Hodgkin lymphoma tumour cells through G(1).",
      "journal": "Scientific reports",
      "year": 2018,
      "pmid": "30375407",
      "doi": "10.1038/s41598-018-34199-9",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30375407/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:27840425",
      "type": "publication",
      "title": "JUN is a key transcriptional regulator of the unfolded protein response in acute myeloid leukemia.",
      "journal": "Leukemia",
      "year": 2017,
      "pmid": "27840425",
      "doi": "10.1038/leu.2016.329",
      "url": "https://pubmed.ncbi.nlm.nih.gov/27840425/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:12879022",
      "type": "publication",
      "title": "Elevated c-Jun expression in acute myeloid leukemias inhibits C/EBPalpha DNA binding via leucine zipper domain interaction.",
      "journal": "Oncogene",
      "year": 2003,
      "pmid": "12879022",
      "doi": "10.1038/sj.onc.1206664",
      "url": "https://pubmed.ncbi.nlm.nih.gov/12879022/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:25533033",
      "type": "publication",
      "title": "Jun-regulated genes promote interaction of diffuse large B-cell lymphoma with the microenvironment.",
      "journal": "Blood",
      "year": 2015,
      "pmid": "25533033",
      "doi": "10.1182/blood-2014-04-568188",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25533033/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:21300982",
      "type": "publication",
      "title": "c-JUN promotes BCR-ABL-induced lymphoid leukemia by inhibiting methylation of the 5' region of Cdk6.",
      "journal": "Blood",
      "year": 2011,
      "pmid": "21300982",
      "doi": "10.1182/blood-2010-07-299644",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21300982/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:19837979",
      "type": "publication",
      "title": "Identification of early growth response protein 1 (EGR-1) as a novel target for JUN-induced apoptosis in multiple myeloma.",
      "journal": "Blood",
      "year": 2010,
      "pmid": "19837979",
      "doi": "10.1182/blood-2009-03-210526",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19837979/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    },
    {
      "id": "PMID:9067574",
      "type": "publication",
      "title": "Frequent clonal loss of heterozygosity (LOH) in the chromosomal region 1p32 occurs in childhood T cell acute lymphoblastic leukemia (T-ALL) carrying rearrangements of the TAL1 gene.",
      "journal": "Leukemia",
      "year": 1997,
      "pmid": "9067574",
      "doi": "10.1038/sj.leu.2400596",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9067574/",
      "verified": "pubmed",
      "verified_on": "2026-12-07"
    }
  ]
}
```
