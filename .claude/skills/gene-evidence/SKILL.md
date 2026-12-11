---
name: gene-evidence
description: Review the published literature on whether a gene is a cancer driver or otherwise cancer-associated, and write the result to evidence/<GENE>.md in this repository. Use it whenever someone asks for the evidence behind a gene, why a gene is on a panel, whether it really drives, whether it acts as an oncogene or a tumour suppressor, how it behaves in adult vs paediatric vs haematological disease, or which publications support or contradict reporting a hotspot, amplification, deletion, truncating, germline or PGX event - and whenever a panel's call for a gene looks wrong or two panels disagree about one. Triggers on a gene symbol alongside words like evidence, literature, publications, driver, ONCO, TSG, justify, curate, review or panel inclusion. Produces a verified, link-out-rich Markdown file; never cites from memory.
---

# Gene evidence review

## What this is for

Somebody has to be able to point at a gene and ask "says who?" and get an
answer.

This skill answers that question for one gene, and it answers it in two parts
that come from two different places.

**Is this gene cancer-associated?** The curated expert sources decide — COSMIC's
Cancer Gene Census, OncoKB, NCG, CancerMine, CPSR and the clinical panels other
groups ship. They are curated by people with more data and more scrutiny than
one review can bring, and when they carry a gene the file trusts them. That is
the `verdict`.

**What should be reported about it?** The literature decides — which variant
types carry the signal, in which cancer types, and which way each flag points.
That is `cancer_types` and `events`, and it is where a review earns its keep: a
catalogue listing tells you a gene matters and tells you nothing about whether
`reportNonsense` under `likelihoodType=TSG` will invert the meaning of a
PEST-domain truncation.

The output is `evidence/<GENE>.md`: the curated-source coverage, the supporting
(+) and refuting (−) publications, the gene's class per cancer type, and a
short summary the app shows as an evidence tab.

The output is a curation aid, not a clinical determination. Treat it as a draft
that a curator checks.

### The question is "cancer-associated", not only "driver"

A gene earns its place on a panel if knowing about it changes something, and
driving the tumour is only one way to do that. `reportPGX` has always been the
proof: a UGT1A1 genotype drives nothing and still belongs on the panel, because
it changes the dose. A gene that is the target of an approved or trialled
therapy, that determines resistance to one, or whose status selects who gets
treated, is **cancer-associated** even where no cohort calls it a driver.

So the class vocabulary carries `treatment` alongside `onco`, `tsg` and
`germline`. Say which kind in the note — target, resistance determinant, or
selection biomarker — and hold it to the same citation standard as the rest:
naming a drug is not the same as showing the gene's status changes who gets
it. Pharmacogenomic genes are `treatment` of the selection kind; there is no
separate `pgx` class, though `pgx` remains an event type.

**A gene whose only evidenced class is `treatment` gets the verdict
`established`,** where that treatment evidence reaches **moderate confidence or
better**. The verdict answers "is this gene cancer-associated", and for a drug
target that question is already settled — the empty driver column is the shape
of the case, not a weakness in it. DLL3 makes it concrete: tarlatamab is
approved against it, no cohort has ever called it a driver, and a file scoring
it as doubtful has told the reader the opposite of what is true. Below moderate
confidence the verdict stays lower and the note says the weakness is in the
drug evidence rather than in a missing driver literature. `references/format.md`
argues it out and names the files that sit either side; the checker enforces it.

Two traps worth naming. A gene's driver claim can land at `mixed-signals` while
the gene is still class `treatment` — those answer different questions and the
file should say both rather than rounding one into the other. And a target
whose biology is real can still be `untested` for an event type nobody has
studied; `treatment` describes the gene, not every claim made about it.

## The two things that make this worth doing

**Every source is resolved, never recalled.** A fabricated PMID is the one
failure that destroys the file's value, because a wrong citation reads exactly
like a right one. Resolve every publication through the PubMed tools in this
session and copy the title, journal, year and DOI the API returned.

**Refuting evidence is searched for on purpose.** The `−` column is empty in
most literature reviews because nobody looked, not because nothing is there.
Budget real effort for it; `references/sources.md` says how.

## Workflow

### 1. Establish what the gene is, and what it is also called

Enough to orient: what the gene does, its HGNC symbol, and **every alias the
cancer literature might use instead**.

Resolve the aliases before you search, not after a thin result. Curated
sources record HGNC symbols, but authors publish under whatever the field
called the gene when the work was done, and the two often differ. Searching
the approved symbol alone then returns nothing, which reads exactly like
absence of evidence.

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

`gene-database` owns NCBI Gene; use it for the identity, location and GeneID.
It stops short of the alias list, so `references/sources.md` carries the one
command that reads `otheraliases` — together with the `SSL_CERT_FILE` export
that every vendored script needs in this environment.

**Gate.** A verdict of `insufficient` or `mixed-signals` requires that you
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

### 2. Ask the curated sources — this sets the verdict

**The verdict comes from here, not from your reading of the literature.**
COSMIC's Cancer Gene Census, OncoKB, NCG, CancerMine, CPSR and the clinical
panels other groups ship are curated by experts with more data and more
scrutiny than one review can bring. When they carry a gene, trust them: the
question *is this gene cancer-associated* is one they have already answered.

```bash
python3 .claude/skills/gene-evidence/scripts/resource_hits.py <GENE>
```

Sixteen resources in two tiers, following the criteria UMCCR uses to build its
own panel. **One qualifying resource, or two or more supporting ones, makes the
verdict `established`.** `references/sources.md` names them all with each
one's threshold; the script reports every row at once, `--json` emits the block
ready to paste.

Record every resource, including the ones you could not reach — `unchecked` is
a finding and a silently omitted row is not. A `listed` row needs a `detail`
saying what the resource actually asserts: the role it assigns, the tier, the
counts. "Listed" alone is unusable, because the Census calling a gene a
recessive tumour suppressor and OncoKB calling it a therapy target are both
"listed" and they mean different things.

Two cautions that do **not** override the verdict but belong in the prose.
Six catalogues can inherit one cohort between them, so where a listing is
carrying real weight, follow it to the paper underneath and cite that. And
read what the listing is actually about: CACAO lists NOTCH3, but 92 of its 105
entries are cysteine changes in the EGF repeats — CADASIL alleles, not cancer
hotspots. A `listed` row that turns out to be a constitutional disease is worth
saying out loud.

Where no resource carries the gene, the verdict falls to `emerging` or
`insufficient` depending on what the literature holds, and that is worth
stating plainly: a gene that **no** curated source carries is the finding a
maintainer most needs to hear.

### 3. Work out what should be reported

This is what the literature is for. The verdict is already set; the open
question is **what to report about the gene** — which variant types carry the
signal, in which cancer types, and which way each flag points.

Work through the event vocabulary in `references/format.md`, per cancer type
group. For each, the question is narrow: **does the literature support
reporting this kind of event in this gene, in this setting?** Cover the events
the literature has something to say about and record the rest as `untested`;
an event nobody has studied in this gene is a finding worth writing down.

Four honest answers:

- `supporting` — cohorts or functional work back it.
- `refuting` — published work argues against it.
- `mixed` — real evidence both ways. Say what divides them.
- `untested` — nobody has tested this event in this setting.

`untested` is a finding, not a failure, and it is common when an adult call
has been carried across to paediatric or haematological disease. Record it
rather than borrowing the adult evidence to fill the gap.

**Keep each event note to three sentences at most.** The note says what the
evidence shows and what undercuts it, and that fits in three; a note that grows
past them has turned into the argument, and the argument belongs in the prose
section above where a reader can follow it. The checker fails a file whose note runs past three.

**A gene that points one way in one cancer type and the other way in another
is not a doubtful gene — it is a gene that needs different reporting rules per
cancer type.** That belongs in `cancer_types` and in the per-event notes,
never in a lowered verdict. NKX2-1
is amplified as a lineage oncogene in lung adenocarcinoma and suppresses
metastasis when lost; NOTCH3 is activated by PEST truncation in ovarian cancer
and inactivated in small cell lung cancer. Both are `established`. Say which
direction each flag assumes, and say it per group.

Per cancer type group, keep the groups genuinely separate. Paediatric cancers
carry far fewer coding drivers than adult ones; a gene that is beyond doubt in
adult solid tumours may have no paediatric evidence at all.

**Write all three groups, every time**, in the order `adult_solid`,
`haematological`, `paediatric` — including the ones the gene has no obvious
connection to. A group you leave out reads, later, exactly like a group you searched
and came up empty in, and those are opposite findings. Set `assessed: false`
with `classes: []` and `confidence: "none"` for a group you did not review,
and say in the note why not. If you did review it and the literature supports
no driver role, that is `assessed: true` with `classes: ["none"]` — a real
finding, and a different one.

Do not skip haematological because the gene "is a solid tumour gene". Several
genes known for solid tumours have a substantial haematological literature
under a different disease name (NSD2 in myeloma, MYB and PTPN2 in T-ALL, PRC2
components in T-ALL), and the same alias trap from step 2 applies here: search
the haematological literature on its own terms before concluding there is
none.

`references/sources.md` holds the search recipes, the verified landmark
cohorts, and the database link patterns. Read it before searching.

Where the literature and the catalogues pull against each other, or where a
`treatment` claim needs more than "a drug exists", three sibling skills answer
from measurements rather than from somebody else's curation:
`cbioportal-database` for how often the gene is actually altered and in what
pattern, `depmap` for whether cancer cells depend on it and whether that
dependency is selective or pan-essential, `opentargets-database` for genetic
support and tractability. `sources.md` says when each is worth the detour and
how to record it. They are not a routine fourth step; an unambiguous gene does
not need them.

### 3b. Ask Driverspec what the alterations are

```bash
python3 .claude/skills/gene-evidence/scripts/driverspec.py <GENE>
```

The curated sources answer *is this gene cancer-associated*.
[Driverspec](https://driverspec.org/) answers *which alteration, and so what*
— it specifies driver alterations on the genome with a relevance class that
cites its source. It is the only resource here that addresses single
mutations, so it is where a per-mutation link-out comes from, and it is worth
reading for every gene.

Carry three things into the file:

- the **release string** beside any link, because Driverspec is a pre-release
  draft that changes under a stable URL — the checker enforces this;
- the **link-outs for the events whose item ids name them** (`TP53.lof.001` on
  `truncating`, `MYCN.amp.001` on `amplification`). A plain numeric id does not
  say whether it is hotspot or missense, so it stays on the gene page;
- its **relevance classes**, where they cross over: `predisposition` is a
  germline claim, `pharmacogenomic` is a PGX one. `oncogenic` is a driver call
  that does not separate ONCO from TSG, so it settles nothing about class.

It annotates, it does not adjudicate: Driverspec is built on CIViC, ClinVar
and cancerhotspots, which this skill counts already, so it sits at annotation
tier and takes no part in the verdict. And it has **no paediatric axis** —
`solid` says nothing about childhood tumours.

`references/sources.md` has the link patterns, the vocabularies and the
licence; note that its hash-routed URLs return HTTP 200 for anything, so an
identifier is verified against `data/index.json`, never by fetching it.

### 4. Go looking for the counter-argument

Still worth doing, but it is now aimed at the **claim**, not at the gene.
Search `passenger`, `false positive`, `artefact`, `reappraisal`, `revisited`,
and test any single-cohort recurrence claim against Lawrence 2013
(PMID 23770567), which showed that long, late-replicating and highly expressed
genes reach significance by artefact.

For a gene labelled an oncogene, ask whether what was actually observed was
dominant-negative or loss-of-function behaviour that a mode-of-action
classifier read as activating. That is the usual explanation when a
statistically-derived call disagrees with the mechanistic consensus, and it
changes which event should be reported — not whether the gene belongs.

**What counts as a counter-argument is narrow.** A paper arguing the gene is a
passenger counts. A curated authority refuting the gene–disease relationship —
ClinGen's `Refuted` for PMS1–Lynch — counts, and is the one thing that earns a
`mixed-signals` verdict against curated listings. Different modes of action in
different tumours do **not** count; neither does a mechanism dispute. Those
shape the reporting rules and leave the verdict alone.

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

Lead with the verdict and what carries it, then the reporting consequences:
which event types the evidence supports in which cancer types, and where the
sign differs between them. A gene whose evidence is uniform needs two
sentences. A gene whose mode of action changes by tumour type is the
interesting case — say so, with the citation.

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

**This skill writes `evidence/` and nothing else.** It does not read or
reason about the panel files in this repository — those are loaded dynamically
by the app, and comparing a gene against them is a separate job. Review the
gene on its own terms: what the curated sources say it is, and what the
literature says should be reported about it.

**Never name a panel anywhere in the file — not in the prose, not in the JSON.**
No vendor or panel identifier (Hartwig, ITCC, TSO500, UMCCR, IntOGen,
`*_AS`, `*_PEAD`, `DriverGenePanel`), no panel version, and no hmftools column
name (`reportSomaticHotspot`, `reportGermlineVariant`, ...). Those belong to
the panels, which change under the file's feet; the evidence does not. Write
about **events and classes** — "hotspot reporting", "a `tsg` call",
"germline reporting" — not about who flagged them. Sentences of the form
"panel X says x but the literature says y" have no place here: say what the
literature supports and let the app do the comparison.

## Files

| Path | What it holds |
| --- | --- |
| `scripts/resource_hits.py` | Which curated catalogues and clinical panels list a gene. `--json`, `--offline`, `--census` for a downloaded COSMIC Census. |
| `scripts/driverspec.py` | What Driverspec specifies for the gene: scope, kinds, relevance classes, and a link-out per alteration. `--items`, `--json`. |
| `scripts/check_evidence.py` | Validates a finished file. `--all` for the folder. |
| `references/format.md` | Section order, vocabularies, JSON schema. |
| `references/sources.md` | Search recipes, verified landmark cohorts, database links. |
| `references/vocabulary.json` | The shared vocabularies: the curated resources (id, tier, label, link-out), the tier glossary, the link patterns, the three cancer-type groups and the verdict scale. Read by both scripts and copied into `evidence/index.json` for the app, so a label, a tier or a verdict is changed here and nowhere else. |
| `assets/TEMPLATE.md` | The file shape, filled in. Copy this to start. |

Eight database skills are vendored beside this one and own their sources
outright — `gene-database`, `pubmed-database`, `clinvar-database`,
`cosmic-database`, `clinpgx-database`, `cbioportal-database`, `depmap` and
`opentargets-database`. Read the owning skill instead of re-deriving its API;
`references/sources.md` maps question to skill. Their scripts need
`export SSL_CERT_FILE=/etc/ssl/cert.pem` in this environment, or Python
rejects the intercepted TLS chain that `curl` accepts.
