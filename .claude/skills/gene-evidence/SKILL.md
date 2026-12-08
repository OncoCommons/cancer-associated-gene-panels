---
name: gene-evidence
description: Review the published literature on whether a gene is a cancer driver, and write the result to evidence/<GENE>.md in this repository. Use this whenever someone asks about the evidence for a gene, why a gene is on a panel, whether a gene is really a driver, whether it acts as an oncogene or a tumour suppressor, how a gene behaves in adult vs paediatric vs haematological disease, or which publications support or contradict reporting a given event type (hotspot, amplification, deletion, truncating, germline, PGX) for that gene. Use it for any request naming a gene symbol alongside words like evidence, literature, publications, driver, ONCO, TSG, justify, curate, review or panel inclusion — and whenever a panel's call for a gene looks wrong or two panels disagree about one. Produces a verified, link-out-rich Markdown file; never cite from memory.
---

# Gene evidence review

## What this is for

This repository ships driver gene panels. Each panel is a stack of **claims**:
`reportSomaticHotspot=TRUE` for BRAF in `adult_solid` says *a hotspot in this
gene, in an adult solid tumour, is worth reporting*. Somebody has to be able to
ask "says who?" and get an answer.

This skill answers that question for one gene. It reads the claims the panels
make, tests each against the published literature, and writes
`evidence/<GENE>.md` holding the supporting (+) and refuting (−) publications,
the gene's class per cancer type, and a short summary the app will later show
as an evidence tab.

The output is a curation aid, not a clinical determination. Treat it as a draft
that a curator checks.

### The question is "cancer-associated", not only "driver"

A gene earns its place on a panel if knowing about it changes something, and
driving the tumour is only one way to do that. `reportPGX` has always been the
proof: a UGT1A1 genotype drives nothing and still belongs on the panel, because
it changes the dose. Drug targets are the same kind of claim. A gene that is
the target of an approved or trialled therapy, that determines resistance to
one, or whose status selects who gets treated, is **cancer-associated** even
where no cohort calls it a driver.

So the class vocabulary carries `treatment` alongside `onco`, `tsg` and
`germline`. Use it when the evidence supports a therapeutic rather than a causal
role, and say which kind in the note: target, resistance determinant, or
selection biomarker. `treatment` is a class like any other — it needs the same
resolved citations, and naming a drug is not the same as showing the gene's
status changes who gets it.

**Pharmacogenomic genes are `treatment`, of the selection kind.** There is no
separate `pgx` class. A gene whose genotype governs dosing or toxicity was
never a driver claim in the first place, so recording it as `treatment` says
what it actually is instead of giving it an axis of its own. UGT1A1 is the
worked example: `reportPGX` is still the panel flag and `pgx` is still the
event type, but the class the review records is `treatment`.

Two traps worth naming. A gene's driver claim can be `refuted` while the gene
is still class `treatment` — those answer different questions and the file should say both
rather than round one into the other. And a target whose biology is real but
whose panel flag is for an event type nobody has tested is still `untested` for
that event; `treatment` describes the gene, not every claim made about it.

## The two things that make this worth doing

**Every source is resolved, never recalled.** A fabricated PMID is the one
failure that destroys the file's value, because a wrong citation reads exactly
like a right one. Resolve every publication through the PubMed tools in this
session and copy the title, journal, year and DOI the API returned.

**Refuting evidence is searched for on purpose.** The `−` column is empty in
most literature reviews because nobody looked, not because nothing is there.
Budget real effort for it; `references/sources.md` says how.

## Workflow

### 1. Find out what the panels claim

```bash
python3 .claude/skills/gene-evidence/scripts/gene_context.py <GENE>
```

This is the first call, before any searching, because it sets the agenda: the
cancer type groups the gene appears in, the class each panel assigns, and the
event flags that are on. Those are the claims to test. Exit code 2 means no
panel lists the gene — stop and tell the user rather than reviewing a gene the
repository has no stake in.

Read the output for disagreements. When one panel calls a gene ONCO and another
calls it TSG, that is the most interesting thing on the page and usually the
reason someone asked.

Keep the `--json` output; it goes into the file verbatim as `panel_claims`.

### 2. Establish what the gene is, and what it is also called

Enough to orient: what the gene does, the HGNC symbol the panels use, and
**every alias the cancer literature might use instead**.

Resolve the aliases before you search, not after a thin result. The panels
record HGNC symbols, but authors publish under whatever the field called the
gene when the work was done, and the two often differ. Searching the panel's
symbol alone then returns nothing, which reads exactly like absence of
evidence.

This is not hypothetical. `LRRN3[Title]` returns five papers, none of them
about cancer. The same gene under its alias **NLRR3** has a coherent
neuroblastoma literature: repressed by a MYCN-Miz-1 complex, with low NLRR3
and high MYCN marking poor prognosis. A review keyed on the approved symbol
would have reported "no evidence whatsoever" about a gene that has plenty.

Get the alias list from NCBI Gene (the "Also known as" field), and treat the
titles PubMed returns as a second source: when papers on the same protein keep
using a symbol you did not search, add it.

**Look the aliases up; do not recall them.** Fetch them from NCBI Gene and
record the GeneID you read them from. An alias written from memory is worse
than no alias at all: it makes the file look as though the wider search was
done, and it can send the next reader to a different gene entirely. This has
already happened here -- an early review listed `C5orf36` as an alias of
LMBRD2, when that symbol belongs to KIAA0825 on a different chromosome arm.

NCBI's web pages are behind a bot check and Python's urllib fails on TLS
interception in this environment, so use `curl` against E-utilities:

```
curl -s -G --data-urlencode 'db=gene' \
  --data-urlencode 'term=<GENE>[sym] AND human[orgn]' \
  --data-urlencode 'retmode=json' \
  'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi'
```

then `esummary.fcgi` with the returned id; the aliases are in `otheraliases`.
Beware your shell: zsh reads `[sym]` as a subscript, so quote the term or
drive curl from a script.

**Gate.** A verdict of `insufficient` or `refuted` requires that you
searched at least one alias as well as the HGNC symbol, or established that
the symbol has none. Record which aliases you searched in the `aliases` field,
and where the list came from in `aliases_source`, so the next reader can see
both that the search was wider than one string and that the list was real. A
negative verdict backed by a single-symbol search is not a finding about the
gene; it is a finding about the query.

Record what each alias *yielded*, too, in an "Aliases searched" table in the
prose. An alias that returned nothing is a result worth keeping -- it stops
the next reviewer repeating the search, and it distinguishes "checked, empty"
from "never tried".

Then check the curated databases in `references/sources.md` — Cancer Gene
Census, IntOGen, OncoKB, CIViC, and PharmGKB if `reportPGX` is set. They tell
you where the consensus sits before you start reading papers.

### 3. Test each claim

Work through the events `gene_context.py` listed, per cancer type group. For
each, the question is narrow: **does the literature support reporting this kind
of event in this gene, in this setting?**

Four honest answers:

- `supporting` — cohorts or functional work back it.
- `refuting` — published work argues against it.
- `mixed` — real evidence both ways. Say what divides them.
- `untested` — the panels flag it, nobody has tested it in this setting.

`untested` is a finding, not a failure, and it is common when an adult call has
been carried into a paediatric or haematological panel. Record it rather than
borrowing the adult evidence to fill the gap.

**Keep each event note to three sentences at most.** The note says what the
evidence shows and what undercuts it, and that fits in three; a note that grows
past them has turned into the argument, and the argument belongs in the prose
section above where a reader can follow it. The checker fails a file whose note runs past three.

Per cancer type group, keep the groups genuinely separate. Paediatric cancers
carry far fewer coding drivers than adult ones; a gene that is beyond doubt in
adult solid tumours may have no paediatric evidence at all.

**Write all three groups, every time**, in the order `adult_solid`,
`haematological`, `paediatric` — including the ones no panel here lists the
gene in. A group you leave out reads, later, exactly like a group you searched
and came up empty in, and those are opposite findings. Set `assessed: false`
with `classes: []` and `confidence: "none"` for a group you did not review,
and say in the note why not. If you did review it and the literature supports
no driver role, that is `assessed: true` with `classes: ["none"]` — a real
finding, and a different one.

Do not skip haematological because the gene "is a solid tumour gene". Several
genes on adult solid panels have a substantial haematological literature under
a different disease name (NSD2 in myeloma, MYB and PTPN2 in T-ALL, PRC2
components in T-ALL), and the same alias trap from step 2 applies here: search
the haematological literature on its own terms before concluding there is
none.

`references/sources.md` holds the search recipes, the verified landmark
cohorts, and the database link patterns. Read it before searching.

### 4. Go looking for the counter-argument

Separately and deliberately, search for evidence the gene is *not* a driver, or
not in the way the panel says: `passenger`, `false positive`, `artefact`,
`reappraisal`, `revisited`. Test any single-cohort recurrence claim against
Lawrence 2013 (PMID 23770567), which showed that long, late-replicating and
highly expressed genes reach significance by artefact.

For a gene labelled an oncogene, ask whether what was actually observed was
dominant-negative or loss-of-function behaviour that a mode-of-action
classifier read as activating. This is the usual explanation when a
statistically-derived panel disagrees with the mechanistic consensus.

If you look and find nothing, say what you searched. An empty `−` column then
means "checked", which is information.

### 5. Write the file

Copy `assets/TEMPLATE.md` to `evidence/<GENE>.md` and fill it in.
`references/format.md` is the specification: section order, the controlled
vocabularies, and the JSON schema.

The file is human-first prose and tables, ending in one fenced ```json block
under `## Machine-readable summary`. The app will read **the last ```json fence
in the file**, so no other part of the file may use a ```json fence.

Write the summary field as if it were the first thing a user sees on an
evidence tab, because it will be: one or two sentences, the verdict and the
reason for it, no hedging padding.

### 6. Check it

```bash
python3 .claude/skills/gene-evidence/scripts/check_evidence.py evidence/<GENE>.md
```

It fails on unverified or unlinked sources, on a PMID cited in an event but
missing from `sources`, on vocabulary values outside the allowed sets, and on a
direction asserted with no citation behind it. Fix what it reports rather than
loosening the file. `--all` checks everything in `evidence/`.

### 7. Tell the user what you found

Lead with the verdict and anything that contradicts the panels. A gene where
everything agrees needs two sentences. A gene where a panel looks wrong is the
reason the skill exists — say so, with the citation.

## Working rules

**One PubMed call at a time.** Parallel calls hit the rate limit and fail
together, costing more time than they save. Retry once after
`RATE_LIMIT_EXCEEDED`.

**Short queries.** PubMed ANDs every term, so a full paper title usually
returns nothing; numbers with commas are the worst. Three or four distinctive
words with `[Title]` is the reliable shape.

**Don't read abstracts you don't need.** `get_article_metadata` on more than a
few PMIDs overflows into a file. Pull the citation fields out with python or
jq rather than reading the whole thing.

**Say when you don't know.** `insufficient` as a verdict and `untested` as a
direction are both real answers. A confident file built on thin evidence is
worse than a thin file that admits it.

**Don't edit the panels.** This skill reads `genepanels/` and writes
`evidence/`. If the review concludes a panel is wrong, report that — changing a
panel is the maintainer's call and goes through the normal process.

## Files

| Path | What it holds |
| --- | --- |
| `scripts/gene_context.py` | What the panels claim about a gene. Run first. `--json`, `--list-genes`. |
| `scripts/check_evidence.py` | Validates a finished file. `--all` for the folder. |
| `references/format.md` | Section order, vocabularies, JSON schema. |
| `references/sources.md` | Search recipes, verified landmark cohorts, database links. |
| `assets/TEMPLATE.md` | The file shape, filled in. Copy this to start. |
