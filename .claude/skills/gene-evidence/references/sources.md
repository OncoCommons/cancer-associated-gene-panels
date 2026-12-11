# Where the evidence comes from, and how to cite it

## The one rule

Never write a citation you have not resolved in this session. Not a PMID, not
a year, not a journal. Recalled citations are plausible and wrong in ways a
reader cannot detect, and this file will be used to justify putting a gene on a
diagnostic panel.

Every publication goes through `search_articles` to get a PMID, then
`get_article_metadata` to get the title, journal, year and DOI. Copy those
fields as the API returned them. If a paper you are sure exists will not
resolve, leave it out and say in the file that you could not find it — an
honest gap is a usable finding.

PubMed's terms require that you cite PubMed and include the DOI whenever you
use its metadata, which the `sources` block does by construction.

## Sibling skills own the sources

This repository vendors eight database skills next to this one. They hold the
query syntax, the API semantics and the interpretation rules for the resources
below, and they are maintained upstream. **Read the owning skill rather than
re-deriving its API here.** This file keeps only what is specific to reviewing
a gene for a panel: which source answers which question, the thresholds this
repository applies, and the landmark papers.

| Question | Skill that owns it |
| --- | --- |
| What is this gene, where is it, what are its aliases | `gene-database` |
| How do I phrase a PubMed query | `pubmed-database` |
| Is this germline variant pathogenic, and how well reviewed | `clinvar-database` |
| What tier does the Cancer Gene Census give this gene | `cosmic-database` |
| Does genotype govern dosing or toxicity for this drug | `clinpgx-database` |
| How often is this gene altered, in which cohorts | `cbioportal-database` |
| Do cancer cells actually depend on this gene | `depmap` |
| Is this a tractable target, and what is the genetic support | `opentargets-database` |

Invoke one the way you would any skill, by name. Each ships its own reference
files; several ship scripts under `scripts/`.

**Python networking needs the system certificate bundle in this environment.**
TLS is intercepted here, so `urllib` rejects the chain that `curl` accepts, and
every one of those skills' scripts fails with `CERTIFICATE_VERIFY_FAILED`
unless you tell Python where the real bundle is:

```bash
export SSL_CERT_FILE=/etc/ssl/cert.pem
```

Set it once per shell before running any vendored script. `certifi`'s bundle
does not carry the intercepting CA; `/etc/ssl/cert.pem` does.

## Using the PubMed tools well

These are rules about the MCP PubMed tools in this session, not about PubMed
itself. For field tags, MeSH, proximity, filters and automatic term mapping,
read `pubmed-database` — `references/search_syntax.md` is the complete list and
there is no reason to restate it here.

**Call them one at a time.** Parallel calls hit the rate limit and all of them
fail together. One call per turn, and retry once after a `RATE_LIMIT_EXCEEDED`.

**Keep queries short.** PubMed joins every term with AND, so a full paper title
usually returns nothing — numbers with commas ("1,699", "10,389") are the
worst offenders. Three or four distinctive words with `[Title]` works:
`pan-cancer[Title] AND paediatric leukaemias[Title]` finds the paper that the
complete title misses.

**Extract metadata rather than reading it.** `get_article_metadata` returns
full abstracts and will blow past the output limit on about five PMIDs. When it
spills to a file, pull the fields out with python or jq instead of reading the
whole thing:

```bash
python3 -c "
import json
d=json.load(open('<saved file>'))
for a in d['articles']:
    print(a['identifiers']['pmid'], a['publication_date']['year'],
          a['journal']['title'], a['doi'])
    print('  ', ' '.join(a['title'].split()))
"
```

**Link-outs.** Give every publication `https://pubmed.ncbi.nlm.nih.gov/<pmid>/`
as its `url`, and record the DOI separately. `https://doi.org/<doi>` is the
better link when there is no PMID.

## Searching for one gene

Start narrow and widen. A gene symbol alone returns tens of thousands of
papers, most of them irrelevant mechanism work.

| What you want | Query shape |
| --- | --- |
| Is it a driver at all | `TP53[Title] AND driver[Title]` |
| In a cancer type | `TP53[Title] AND neuroblastoma[Title]` |
| A specific event | `MYCN[Title] AND amplification[Title]` |
| Germline role | `TP53[Title] AND germline[Title]` |
| Recent cohorts | add `date_from: "2018"` |

Review articles are good for orientation and poor as evidence. Prefer the
primary cohort paper; cite a review when what you are reporting is that the
field has reached consensus.

### Search the aliases too

`<SYMBOL>[Title]` is a string match, not a concept match. PubMed will not
silently widen it to the gene's other names, so a gene whose cancer literature
was published under an older symbol looks like a gene with no cancer
literature.

Before concluding that a gene is unstudied:

1. Look up the aliases in NCBI Gene ("Also known as") — `gene-database` owns
   this source. Note that its `query_gene.py` prints symbol, location and
   description but **drops `otheraliases`**, which is the one field you need,
   so read it from the esummary payload directly:

   ```bash
   curl -s -G --data-urlencode 'db=gene' --data-urlencode 'id=<GENEID>' \
     --data-urlencode 'retmode=json' \
     'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi' \
     | python3 -c 'import json,sys; r=json.load(sys.stdin)["result"]; \
       print([r[u]["otheraliases"] for u in r["uids"]])'
   ```
2. Repeat the driver and event queries for each plausible alias.
3. Try the symbol **without** `[Title]` once. The unrestricted search maps
   through MeSH and gene annotations, so it often surfaces the papers that use
   a name you had not thought to try. Read the titles for unfamiliar symbols.

Worked example: `LRRN3[Title]` -> five papers, no cancer. `NLRR3[Title]` ->
the neuroblastoma literature for the same gene. The HGNC symbol was the one
the panel recorded; the alias was the one the field published under.

Aliases cut the other way too. A symbol may be shared, reused, or close enough
to another gene's to pull in papers that are not about your gene at all --
check that the paper's gene is the one you are reviewing before you cite it.
Confusing a gene with its paralogue is the same error in a different coat: a
47%-identical neighbour can behave oppositely, so a paper about LRIG1 is not
evidence about LRIG3.

## Landmark cohorts, verified

These are the papers a driver-gene claim is usually tested against. The PMIDs,
titles, journals and DOIs below were resolved through PubMed on 2026-12-02 —
but re-resolve any you actually cite, so the file records your own check rather
than inheriting this one.

### Pan-cancer, adult

| Paper | PMID | DOI | Use it for |
| --- | --- | --- | --- |
| Comprehensive Characterization of Cancer Driver Genes and Mutations. *Cell* 2018 | 29625053 | 10.1016/j.cell.2018.02.060 | The TCGA consensus driver list; per-gene oncogene/TSG calls. |
| Pan-cancer analysis of whole genomes. *Nature* 2020 | 32025007 | 10.1038/s41586-020-1969-6 | PCAWG; non-coding and structural drivers. |
| Pan-cancer whole-genome analyses of metastatic solid tumours. *Nature* 2019 | 31645765 | 10.1038/s41586-019-1689-y | Hartwig's own metastatic cohort — the one the Hartwig panels derive from. |

### The refuting reference

| Paper | PMID | DOI | Use it for |
| --- | --- | --- | --- |
| Mutational heterogeneity in cancer and the search for new cancer-associated genes. *Nature* 2013 | 23770567 | 10.1038/nature12213 | Long, late-replicating and highly expressed genes come out significant by artefact. Reach for this whenever a gene's only support is recurrence in one cohort. |

### Paediatric

| Paper | PMID | DOI | Use it for |
| --- | --- | --- | --- |
| The landscape of genomic alterations across childhood cancers. *Nature* 2018 | 29489754 | 10.1038/nature25480 | Paediatric driver landscape; how little it overlaps the adult one. |
| Pan-cancer genome and transcriptome analyses of 1,699 paediatric leukaemias and solid tumours. *Nature* 2018 | 29489755 | 10.1038/nature25795 | Paediatric drivers across leukaemia and solid tumours. |

Paediatric cancers carry far fewer coding drivers than adult ones and lean on
fusions, copy number and germline predisposition. A gene that is an established
adult driver often has no paediatric evidence at all — say so plainly rather
than carrying the adult call across.

### Haematological

| Paper | PMID | DOI | Use it for |
| --- | --- | --- | --- |
| Genomic Classification and Prognosis in Acute Myeloid Leukemia. *NEJM* 2016 | 27276561 | 10.1056/NEJMoa1516192 | Driver classes and co-mutation structure in AML. |

### Germline

| Paper | PMID | DOI | Use it for |
| --- | --- | --- | --- |
| Pathogenic Germline Variants in 10,389 Adult Cancers. *Cell* 2018 | 29625052 | 10.1016/j.cell.2018.03.039 | Which genes carry real pan-cancer germline burden. |

### Curated databases

| Paper | PMID | DOI | Use it for |
| --- | --- | --- | --- |
| The COSMIC Cancer Gene Census. *Nat Rev Cancer* 2018 | 30293088 | 10.1038/s41568-018-0060-1 | Cite this for the Census as a resource; cite the gene's own page for what it says about that gene. |

## Database resources

These are not publications. Give them `"type": "database"`, link to the gene's
own page, and record `verified_on` as the date you looked, because their
content changes under a stable URL.

| Resource | Gene page | Holds |
| --- | --- | --- |
| COSMIC Cancer Gene Census | `https://cancer.sanger.ac.uk/census` | Tier 1/2, oncogene/TSG/fusion role, tumour types, somatic vs germline. Login-walled; `cosmic-database` fetches it with credentials — see below. |
| IntOGen | `https://www.intogen.org/search?gene=<GENE>` | Driver calls per cohort, and the inferred mode of action the haematological panel in this repo is built on. |
| OncoKB | `https://www.oncokb.org/gene/<GENE>` | Oncogene/TSG annotation and therapeutic levels. Check licence terms before quoting content. |
| CIViC | `https://civicdb.org/genes/<GENE>` | Open, curated clinical interpretations, each with its own citation to follow. |
| ClinGen | `https://search.clinicalgenome.org/kb/genes` | Gene–disease validity for germline predisposition. |
| ClinPGx (was PharmGKB) | `https://www.pharmgkb.org/gene/<GENE>` | PGX. The only sensible source for a `reportPGX` claim. `clinpgx-database` owns it, CPIC guidelines included. |
| ClinVar | `https://www.ncbi.nlm.nih.gov/clinvar/?term=<GENE>[gene]` | Germline pathogenicity and review status. `clinvar-database` owns it, star ratings included. |

A database tells you what a curator concluded. Where it matters, follow it to
the paper underneath and cite that too — IntOGen's mode-of-action call in
particular is a statistical inference, not an experimental result, and should
never be reported as though a wet-lab study established it.

## The curated sources — these set the verdict

These answer the question the verdict asks. PubMed says what the literature
found; these say **whether expert curators have concluded the gene is
cancer-associated** — which catalogues carry it, and which diagnostic panels
other groups actually ship it on. They did that work with more data and more
scrutiny than one review can bring, so the file takes their answer: one
qualifying resource, or two or more supporting ones, means `established`.
The literature's job begins after that, saying what to report about the gene.

The two tiers below follow the criteria UMCCR uses to build its own somatic
panel: a gene qualifies on any one of the first four, or on two or more of the
rest.

Record each one in the file's `resources` block as `listed`, `absent` or
`unchecked`, and say in `detail` what a `listed` resource actually asserts —
the role, the tier, the counts. "Listed" with nothing behind it cannot be
checked by the next reader and does not distinguish a tier 1 Census tumour
suppressor from an OncoKB therapy target.

**`listed` means the criterion is met, not that the gene appears somewhere in
the resource.** Where a resource carries a threshold — CancerMine's two
publications at three citations, NCG's known-versus-candidate split, the
Census tier — a gene that appears but falls short is `absent`, with the counts
in `detail` so the near-miss stays visible. This is not pedantry: DLL3 and
CTLA4 each have five CancerMine entries and every one of them has a single
citation, so text-mining has picked up the therapeutic literature and labelled
it "oncogene". Counting that as a qualifying hit would let a gene qualify on
the strength of the very inference the review exists to test.

### Qualifying on its own

| id | Resource | Where to look | What counts |
| --- | --- | --- | --- |
| `cancermine` | CancerMine — cancer gene roles text-mined from the literature | [bionlp.bcgsc.ca/cancermine](http://bionlp.bcgsc.ca/cancermine/) · [data on Zenodo](https://zenodo.org/records/7689627) | At least **2 entries reaching 3 citations**, ignoring CancerMine's third "Driver" role. Record the role and the counts. `resource_hits.py` applies this to the raw collated table and says which side of the line the gene falls. |
| `ncg` | Network of Cancer Genes — manually curated from sequencing screens | [network-cancer-genes.org](http://network-cancer-genes.org/) | A **known** cancer gene, marked by a `Canonical Cancer Driver` row in NCG's annotation table. A gene nominated only by screens is a *candidate* and does not qualify: TP53 has three such rows, IGLL5 and KANSL1 have none. |
| `cgc_tier1` | COSMIC Cancer Gene Census, tier 1 | [cancer.sanger.ac.uk/census](https://cancer.sanger.ac.uk/census) | Tier 1 only here. Record the role, tumour types, and somatic vs germline. |
| `cacao` | CACAO — hotspots curated from ClinVar, CIViC and cancerhotspots | [github.com/sigven/cacao](https://github.com/sigven/cacao) · [`data/cacao.grch38.bed`](https://raw.githubusercontent.com/sigven/cacao/master/data/cacao.grch38.bed) | **All three sources count**, so check all four entry kinds in the BED: `hotspot:` (cancerhotspots), `clinvar_path:`, `civic:`, and a few bare `<GENE>:` promoter rows. Only 1,023 of its 27,551 lines are `hotspot:` — matching that prefix alone misses every predisposition gene, HOXB13 included. Say which source supplied the hit. |

### Qualifying as a quorum — two or more

| id | Resource | Where to look |
| --- | --- | --- |
| `cpsr` | CPSR cancer predisposition superpanel | [sigven.github.io/cpsr](https://sigven.github.io/cpsr/articles/virtual_panels.html) |
| `cgc_tier2` | COSMIC Cancer Gene Census, tier 2 | [cancer.sanger.ac.uk/census](https://cancer.sanger.ac.uk/census) — login-walled; membership only, via the OncoKB list's CGC column |
| `az300` | AZ300 — AstraZeneca's 300 cancer gene list | distributed with UMCCR's gene bundles; no standalone public page |
| `familial_cancer` | Familial Cancer gene list | distributed with UMCCR's gene bundles; no standalone public page |
| `oncokb` | OncoKB annotated cancer gene list | [oncokb.org/cancer-genes](https://www.oncokb.org/cancer-genes) · [API](https://www.oncokb.org/api/v1/utils/cancerGeneList.txt) |
| `mskcc_impact` | MSK-IMPACT | the OncoKB list's `MSK-IMPACT` column · [mskcc.org/msk-impact](https://www.mskcc.org/msk-impact) |
| `mskcc_heme` | MSK-IMPACT Heme | the OncoKB list's `MSK-HEME` column · [mskcc.org/msk-impact](https://www.mskcc.org/msk-impact) |
| `pmcc_ccp` | Peter MacCallum Comprehensive Cancer Panel | UMCCR's `pmcc_fcc` list, in **both** gene_panels source tables — 73 genes on the somatic side, 86 on the germline side · [petermac.org](https://www.petermac.org/) |
| `illumina_ts500` | Illumina TruSight Oncology 500 | [illumina.com](https://emea.illumina.com/products/by-type/clinical-research-products/trusight-oncology-500.html) |
| `tempus` | Tempus xT | [tempus.com](https://www.tempus.com/oncology/genomic-profiling/) |
| `foundation_one` | FoundationOne CDx | the OncoKB list's `FOUNDATION ONE` column · [foundationmedicine.com](https://www.foundationmedicine.com/test/foundationone-cdx) |
| `foundation_heme` | FoundationOne Heme | the OncoKB list's `FOUNDATION ONE HEME` column · [foundationmedicine.com](https://www.foundationmedicine.com/test/foundationone-heme) |

Four of the clinical panels — both MSK assays and both Foundation assays —
are answerable without visiting a vendor page at all, because OncoKB's public
gene list carries a membership column for each. The next section does that in
one fetch.

Three have no public per-gene list under a stable URL: `az300` and
`familial_cancer` ship inside UMCCR's gene bundles rather than as resources of
their own, and `tempus` publishes its content in assay documentation. If you
cannot get at a list, that is `unchecked`, not `absent` — the difference is
the whole reason the three-state shape exists.

### Answering most of it with one command

```bash
python3 .claude/skills/gene-evidence/scripts/resource_hits.py <GENE>
```

It reads three places and prints all sixteen rows, `unchecked` ones included:

**OncoKB's public cancer gene list** (`cancerGeneList.txt`) is the find that
makes this cheap. One fetch carries a column each for OncoKB itself,
MSK-IMPACT, MSK-IMPACT Heme, FoundationOne, FoundationOne Heme **and COSMIC
CGC v99** — six resources, authoritative, no login. It also gives `Gene Type`
(ONCOGENE / TSG / INSUFFICIENT_EVIDENCE), which is worth recording in
`detail`: OncoKB declining to type a gene is itself a finding, and it has
disagreed with panels in this repository more than once.

**CACAO's hotspot BED** (`data/cacao.grch38.bed` on GitHub) gives the gene,
the codon, and a number. **That number is cancerhotspots.org's q-value, not a
mutation frequency.** Read it the wrong way and the meaning inverts: TP53
codons sit at 1e-85 and a marginal call sits at 0.02. Say "q=" when you write
it into a file.

**UMCCR's `gene_panels` membership tables**, if a checkout is on this
machine, answer CancerMine, NCG, CPSR, TSO500 and Peter Mac, plus several
catalogues outside this list (CIViC, IntOGen, ICGC, TCGA, Hartwig, OncoVar).
Note the plural: there are **two** source tables, one under `somatic_panel/`
and one under `germline_panel/`, and the Peter Mac list lives mostly in the
germline one. Reading only the somatic table reported MLH3 and MSH3 as absent
from a test that carries both. The script reads both; if you ever query these
tables by hand, do the same. Pass `--dir` if the checkout is somewhere
unusual; `--offline` skips the two fetches.

One honesty note on that row: UMCCR's source is named `pmcc_fcc`, the
*Familial Cancer Centre* list, which is not necessarily the same assay as the
PMCC-CCP somatic panel the criteria name. Where it matters, say which list you
actually checked in `detail` rather than letting the id imply the other one.

Three cautions, all of them learned the hard way:

- **The local table goes stale.** It reports DLL3 as not OncoKB-annotated
  when the live list types it ONCOGENE. Where the two overlap the script
  prefers the live answer and prints the disagreement, because a stale
  "absent" is the one wrong answer here that reads exactly like a right one.
- **The Census tier needs a COSMIC login.** `cancer.sanger.ac.uk` redirects
  automated fetches to a login, so the OncoKB mirror can tell you a gene **is**
  in CGC v99 but not whether it is tier 1 or tier 2. Without credentials a
  Census *presence* is `unchecked` with the reason, and only an absence is
  `absent`. Do not guess the tier.

  With credentials the tier is one download, and `cosmic-database` owns it:

  ```bash
  export SSL_CERT_FILE=/etc/ssl/cert.pem
  python3 ../cosmic-database/scripts/download_cosmic.py <email> \
      --data-type gene_census -o ~/.cache/cosmic/cancer_gene_census.csv
  ```

  That CSV carries a `Tier` column. Put it anywhere and point
  `resource_hits.py --census <path>` at it, or leave it at the default
  `~/.cache/cosmic/cancer_gene_census.csv` where the script finds it on its
  own; `cgc_tier1` and `cgc_tier2` then resolve properly instead of collapsing
  to `unchecked`. The file is licensed to the account that downloaded it —
  cache it outside the repository and do not commit it.
- **And the two Census mirrors disagree.** EED is in the ICGC Census export
  that ships in `gene_panels` and absent from OncoKB's CGC v99 column, so
  neither alone settles a Census absence either. The script cross-checks them
  and records `unchecked` where they conflict rather than picking a
  favourite.
- **The thresholds are not identical.** UMCCR's CancerMine filter is
  citation-based (≥5, then ≥8) rather than the 2-publications/3-citations
  rule above, so a CancerMine hit from the table is a pointer to check, not
  the criterion met. `az300`, `familial_cancer` and `tempus` have no public
  per-gene list at all and stay `unchecked` from here.

### Trust them, and still read what they say

These sources **set the verdict**. They are curated by experts, and the
question *is this gene cancer-associated* is one they have already answered
with more data than a single review can assemble. One qualifying resource, or
two or more supporting ones, makes the verdict `established`. Do not talk
yourself out of that with a literature search.

Two things still need a reader, and both belong in the prose rather than in the
verdict:

**Sources overlap.** Several are built fully or partly from the same underlying
data — COSMIC, ICGC and TCGA run through most of them — so six listings can be
one cohort wearing six hats. UMCCR's own README names this bias in its panel
construction. Where a listing is carrying real weight in your argument, follow
it to the paper underneath and cite that too.

**A listing can be about something other than cancer.** CACAO lists NOTCH3, but
92 of its 105 entries are cysteine substitutions in the EGF-like repeats —
CADASIL alleles — and only 10 sit in the PEST domain where the activating
cancer truncations are. The row is `listed` and it is honest, but reading it as
a cancer hotspot would be wrong. Say so when you find it.

Neither of these lowers the verdict. They change what the file tells a panel
maintainer to do about the gene.

## Driverspec — alterations, not just genes

[driverspec.org](https://driverspec.org/) specifies cancer driver alterations
on the genome and gives each a relevance class that cites its published
source. Every other resource in this file answers *is this gene cancer-
associated*. Driverspec answers *which alteration, where, and so what* — which
is why it is the only one that can produce a link-out for a single mutation.

Read it for every gene:

```bash
python3 .claude/skills/gene-evidence/scripts/driverspec.py <GENE>
python3 .claude/skills/gene-evidence/scripts/driverspec.py <GENE> --items
```

### Annotation tier: linked, never counted

Driverspec is built on CIViC, ClinVar, cancerhotspots, 3D Hotspots, the GDC
and PubMed. Several of those this skill already counts in its own right, so
letting Driverspec vote toward the quorum would count one body of curation
twice — the same double-counting the CancerMine threshold exists to stop.

So it sits at `annotation` tier: record it in `resources` like any other, link
it from the events, and leave the verdict arithmetic to the sixteen above. The
checker enforces this by leaving the annotation tier out of the quorum.

### It is a pre-release draft

The site says so itself: *"Pre-release; not reviewed and not for clinical or
production use."* It is © 2026 Markus Mayrhofer, Johan Lindberg, Felix Haglund
and Hannes Olauson at Karolinska Institutet.

Two consequences, both enforced by `check_evidence.py`:

- **Record the release beside every link.** `data/index.json` carries a
  `release` string — `2026-12-10h` at the time of writing. Content changes
  under a stable URL, so an undated Driverspec link cannot be checked later.
- **Never let it outrank a peer-reviewed cohort.** Where it disagrees with a
  published study, the study wins and the disagreement is worth recording.

### Link-out patterns, verified

| What | Pattern | Example |
| --- | --- | --- |
| Gene | `https://driverspec.org/#<GENE>` | [`#TP53`](https://driverspec.org/#TP53) |
| One alteration | `https://driverspec.org/#<item_id>` | [`#TP53.lof.001`](https://driverspec.org/#TP53.lof.001) |
| Diagnosis | `https://driverspec.org/#/diagnosis/<DOID>` | [`#/diagnosis/DOID:1612`](https://driverspec.org/#/diagnosis/DOID:1612) |

**You cannot verify these by fetching them.** Driverspec is a single-page app
with hash routing, so every one of those URLs returns the same 280 KB shell
with HTTP 200 — a wrong gene symbol looks exactly like a right one. Verify an
identifier against `data/index.json` instead, which is what `driverspec.py`
does. This is the one place in this skill where a 200 means nothing.

### Item ids name their own kind

An item id is `<GENE>.<nnn>`, or `<GENE>.<kind>.<nnn>` where the alteration has
a kind:

| Segment | Event | Example |
| --- | --- | --- |
| `lof` | `truncating` | `TP53.lof.001` |
| `amp` | `amplification` | `MYCN.amp.001` |
| `homdel` | `deletion` | — |
| `sv` | `disruption` | — |
| `excl` | not an event; a carve-out | `ABCB1.excl.001` |
| plain number | one specified variant | `TP53.001` |

A plain numeric id does **not** say whether the variant is a hotspot or a
missense; that lives on the item's own page, not in the index. Link those from
the gene page rather than assigning them to an event you have not checked.

### Its vocabularies against ours

`scope` — `solid`, `haematological`, `both`, `not_tumour_specific`.

**Driverspec has no paediatric axis.** `solid` is not a claim about childhood
solid tumours, and reading it as one invents a claim the resource never made.
Leave the paediatric group to the paediatric sources.

`kinds` — `variant`, `amp`, `loss`, `fusion`, `partner`.

`classes` — `diagnostic`, `oncogenic`, `risk_stratification`,
`therapy_sensitivity`, `therapy_resistance`, `predisposition`,
`immune_evasion`, `pharmacogenomic`, `synthetic_lethality_target`. Only three
cross over to this skill's gene classes: `predisposition` → `germline`,
`pharmacogenomic` → `pgx`, and `oncogenic` is a driver call that does *not*
distinguish ONCO from TSG. The rest are clinical relevance, not mode of action.

`data/index.json`'s per-gene `classes` list is **not complete**: the fuller
record is `data/gene_classes.json`. TP53 is the case that found it — the index
omits `predisposition`, so a reviewer trusting it alone would miss Li-Fraumeni.
`driverspec.py` merges the two.

### Licence

Data under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/); text,
the statement sentences included, under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It also carries
cancerhotspots.org and 3D Hotspots content under the ODbL.

Linking and citing is uncontroversial. Copying its statement sentences into an
evidence file is CC BY and needs attribution. **Bulk-importing its tables into
this repository would engage ODbL share-alike on the result**, which is a
decision for the repository's maintainers and not one to take while writing a
review. Link out; do not vendor the data.

## Primary data, when the catalogues are not enough

The sixteen resources above are all curation: somebody read the literature and
decided. That is their value and their weakness — six of them can inherit one
cohort between them, which is the inheritance trap the section above warns
about. Three sources break it, because they are measurements rather than
opinions, and each is owned by a sibling skill.

| Source | The question it answers | Skill |
| --- | --- | --- |
| cBioPortal | How often is this gene altered, in which tumour types, and is the pattern the one the panel claims (hotspot vs truncating vs amplification)? | `cbioportal-database` |
| DepMap | Do cancer cells actually need this gene, and is the dependency selective or pan-essential? | `depmap` |
| Open Targets | What is the genetic support for the target–disease link, and is the gene tractable? | `opentargets-database` |

**Reach for these when the literature and the catalogues disagree**, which is
exactly the `mixed-signals` case, and when a `treatment` claim needs testing
beyond "a drug exists". They are not a routine fourth step — a gene whose
literature is unambiguous does not need them.

Three things they settle that PubMed does not:

- **Is the recurrence real?** cBioPortal gives the mutation frequency and the
  lollipop in one place. A gene called recurrent by one cohort and sitting at
  0.3% across GENIE is the Lawrence 2013 artefact in its natural habitat.
- **Is the dependency selective?** DepMap's distinction between a
  *pan-essential* gene and a *selectively essential* one is the one that
  matters for a panel. A pan-essential gene is required by every cell line,
  cancerous or not, so its dependency score says nothing about cancer — and it
  is a poor target for the same reason. Say which kind you found; "DepMap
  shows a dependency" alone is close to meaningless.
- **Is the target tractable?** Open Targets scores genetic support and
  tractability separately, which is the distinction a `treatment` class needs:
  a gene can be a sound biological target and have nothing in the clinic
  against it.

**Record them as `type: "database"`, never as publications.** Give the gene's
own page as the URL, date `verified_on`, and put the number you read in the
`detail` — a frequency, a Chronos score, a tractability bucket. An unquantified
"DepMap supports this" is not checkable and will not survive the next reviewer.
And where one of these is carrying your argument, follow it to the study
underneath: DepMap is a screen with a citation, not an oracle.

## Looking for evidence against

Supporting evidence arrives on its own; refuting evidence has to be hunted, and
the `−` column is empty in most reviews purely because nobody went looking.
Spend real effort here:

- search the gene with `passenger[Title]`, `artefact`, `false positive`,
  `not a driver`, `reappraisal`, `revisited`;
- check whether the only support is recurrence in one cohort, and if so test it
  against Lawrence 2013 (PMID 23770567);
- for a gene called an oncogene, ask whether the evidence is really
  dominant-negative or loss-of-function behaviour that a mode-of-action
  classifier read as activating;
- for a paediatric or haematological claim carried over from adult solid
  tumours, look for the paper that actually tested it in that setting — often
  there is none, and `untested` is the honest direction.

Finding nothing against a well-established gene is a legitimate outcome. Write
that you looked and what you searched, so the next reader knows the empty
column means "checked" rather than "skipped".
