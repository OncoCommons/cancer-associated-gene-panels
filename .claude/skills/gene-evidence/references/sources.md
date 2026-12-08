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

## Using the PubMed tools well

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

1. Look up the aliases in NCBI Gene ("Also known as").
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
| COSMIC Cancer Gene Census | `https://cancer.sanger.ac.uk/census` | Tier 1/2, oncogene/TSG/fusion role, tumour types, somatic vs germline. |
| IntOGen | `https://www.intogen.org/search?gene=<GENE>` | Driver calls per cohort, and the inferred mode of action the haematological panel in this repo is built on. |
| OncoKB | `https://www.oncokb.org/gene/<GENE>` | Oncogene/TSG annotation and therapeutic levels. Check licence terms before quoting content. |
| CIViC | `https://civicdb.org/genes/<GENE>` | Open, curated clinical interpretations, each with its own citation to follow. |
| ClinGen | `https://search.clinicalgenome.org/kb/genes` | Gene–disease validity for germline predisposition. |
| PharmGKB | `https://www.pharmgkb.org/gene/<GENE>` | PGX. The only sensible source for a `reportPGX` claim. |
| CPIC | `https://cpicpgx.org/genes-drugs/` | PGX dosing guidelines; `"type": "guideline"`. |

A database tells you what a curator concluded. Where it matters, follow it to
the paper underneath and cite that too — IntOGen's mode-of-action call in
particular is a statistical inference, not an experimental result, and should
never be reported as though a wet-lab study established it.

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
