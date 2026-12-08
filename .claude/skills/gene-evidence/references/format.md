# The evidence file format

One gene, one file: `evidence/<GENE>.md`, using the HGNC symbol exactly as the
panels spell it (`evidence/TP53.md`, `evidence/CDKN2A.md`).

The file has two audiences, so it has two halves.

Humans read the prose and tables. They want to know whether a gene earns its
place on a panel, and the reasoning has to be visible — a verdict with no
argument behind it is worth nothing to a curator deciding whether to keep a
gene.

The app reads a single fenced ```json block at the end, under the heading
`## Machine-readable summary`. The extraction rule is **the last ```json fence
in the file**, which is why nothing else in the file may use a ```json fence.
This keeps the repository free of a YAML dependency: `json.loads` reads it in
Python, `JSON.parse` in the browser, and GitHub renders it as a plain code
block rather than as broken front matter.

The two halves must agree. When they drift, the JSON is the one the app shows,
so treat it as the thing you are really writing and let the prose explain it.

## Section order

```
# <GENE> — evidence as a cancer driver
<one-paragraph verdict in plain language>

## Panel claims
## Gene class by cancer type
## Events
### <event> — <supporting | refuting | mixed | untested>
## Sources
## Machine-readable summary
```

`assets/TEMPLATE.md` is this shape filled in; copy it and work from there.

## Vocabularies

Keep to these, because the app will branch on them and a free-text value is a
silent bug rather than a loud one.

**verdict** — the whole-gene call:

| value | means |
| --- | --- |
| `established` | Multiple independent cohorts; uncontested in the field. |
| `likely` | Good evidence, but one cohort dominates or replication is thin. |
| `emerging` | Early reports only; plausible, not yet settled. |
| `contested` | Real evidence on both sides, or significance is disputed. |
| `insufficient` | Too little published to judge. Not the same as refuted. |
| `refuted` | Positive evidence that it is a passenger in this setting. |

**direction** (per event) — `supporting`, `refuting`, `mixed`, `untested`.
`untested` is for an event the panels flag but the literature does not address
one way or the other; it is a useful finding, not a gap to paper over.

**confidence** — `high`, `moderate`, `low`. Say what it rests on in the note.

**classes** — `onco`, `tsg`, `germline`, `treatment`, `none`. A gene can hold
several at once: `germline` is orthogonal to `onco`/`tsg` (a gene can be a
tumour suppressor somatically and a predisposition gene in the germline), and
`treatment` is orthogonal to both. They no longer mirror `geneCategories()` in
`panel.js`, which describes the panel's own columns: a pharmacogenomic role is
recorded as `treatment` of the selection kind, not as a `pgx` class.

**group** — `adult_solid`, `haematological`, `paediatric`. These are the top
folders under `genepanels/`. Use `label` for the human spelling ("Adult solid
tumours", "Paediatric").

**event** — `hotspot`, `missense`, `truncating`, `disruption`, `amplification`,
`deletion`, `het_deletion`, `loh`, `germline`, `expression`, `splice_junction`,
`pgx`. `scripts/gene_context.py` emits exactly these names from the panel
columns, so an event in the file can always be traced back to the flag that
raised it.

## JSON schema

`schema` is `"gene-evidence/v1"`. Everything below is required unless marked
optional, because a consumer that has to test for missing keys ends up
rendering half a story.

```
{
  "schema": "gene-evidence/v1",
  "gene": "TP53",                      // HGNC symbol, matches the filename
  "hgnc_id": "HGNC:11998",             // optional, "" if not looked up
  "aliases": ["p53"],                  // other symbols the literature
                                       // uses; required when the verdict
                                       // is insufficient or refuted
  "aliases_source": "NCBI Gene GeneID:7157, read 2026-12-04",
                                       // where the alias list came from;
                                       // required whenever aliases is
                                       // non-empty. Look them up, never
                                       // recall them -- a wrong alias
                                       // points at a different gene.
  "generated": "2026-12-02",           // ISO date the review was run
  "verdict": "established",
  "summary": "...",                    // 1-2 sentences; this is the app tab's header
  "cancer_types": [                  // ALL THREE groups, ALWAYS, in this
    {                                // order: adult_solid, haematological,
      "group": "adult_solid",        // paediatric
      "label": "Adult solid tumours",
      "classes": ["tsg", "germline"],   // what the EVIDENCE supports, which
                                        // is not always what the panel says
      "confidence": "high",
      "assessed": true,              // was this group actually reviewed?
      "entities": ["colorectal", "ovarian high-grade serous"],   // optional
      "note": "..."                    // why this class, in one sentence
    },
    {
      "group": "haematological",
      "label": "Haematological",
      "classes": [],                 // assessed false => classes MUST be []
      "confidence": "none",          // assessed false => confidence "none"
      "assessed": false,
      "entities": [],
      "note": "No panel here lists the gene in this group and the ... "
    },
    { "group": "paediatric", "label": "Paediatric", ... }
  ],
  "events": [
    {
      "event": "hotspot",
      "panel_columns": ["reportSomaticHotspot"],
      "groups": ["adult_solid", "paediatric"],
      "direction": "supporting",
      "confidence": "high",
      "supporting": ["PMID:29625053"],
      "refuting": [],
      "note": "..."
    }
  ],
  "panel_claims": { ... },             // gene_context.py --json, unedited
                                       // or with the literature; [] if none
  "sources": [
    {
      "id": "PMID:29625053",
      "type": "publication",           // publication | database | guideline
      "title": "...",                  // exactly as the API returned it
      "journal": "...",
      "year": 2018,
      "pmid": "29625053",
      "doi": "10.1016/j.cell.2018.02.060",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29625053/",
      "verified": "pubmed",            // pubmed | fetched | not-verified
      "verified_on": "2026-12-02"
    }
  ]
}
```

`classes` vocabulary: `onco`, `tsg`, `germline`, `treatment`, `none`.

`treatment` is for a therapeutic rather than a causal role — the gene is the
target of an approved or trialled drug, determines resistance to one, or its
status selects who is treated. It exists because the question is whether a gene
is **cancer-associated**, which is wider than whether it drives: pharmacogenomic
genes have always been on panels for the same reason, and they are recorded
here as `treatment` of the selection kind rather than as a class of their own. A gene may be `refuted` by
verdict and `treatment` by class; those answer different questions, and the
note should say which kind of treatment role it is.

Every file carries **all three groups, in the order `adult_solid`,
`haematological`, `paediatric`** — even when the gene appears on no panel in
two of them. A missing row used to be unreadable: it could mean "searched and
found nothing" or "nobody looked", and those are opposite findings. `assessed`
carries that distinction and the row has to exist to carry it:

| `assessed` | `classes` | `confidence` | means |
| --- | --- | --- | --- |
| `true` | `["onco"]`, `["tsg"]`, … | `high`/`moderate`/`low` | reviewed; the evidence supports this class |
| `true` | `["none"]` | `high`/`moderate`/`low` | reviewed; the evidence supports **no** driver role here |
| `false` | `[]` | `"none"` | **not reviewed** — an open question, not a negative finding |

Never write `assessed: false` with a class. An unreviewed group cannot support
one, and borrowing the adult call to fill a paediatric or haematological row is
exactly the error this field exists to stop.

`cancer_types[].classes` is the class **the literature supports**, which is the
whole point of the exercise and is not always the class the panel assigns. The
panel's own call stays in `panel_claims`, and any gap between the two belongs
in `cancer_types[].note` and in the prose under *Gene class by cancer type* —
that gap is usually the most useful thing in the file, so state it there
plainly rather than leaving the reader to diff the two.

`panel_claims` is the output of `gene_context.py --json` pasted in unchanged.
It is bulky, but it is what makes the file auditable: a reader can see the
exact flags that were being tested without opening eight TSVs, and a later
re-run can diff it to notice that a panel changed underneath the review.

## Rules a checker enforces

`scripts/check_evidence.py` fails the file when:

- the last ```json fence is missing or does not parse;
- a required key is absent, or `verdict` / `direction` / `confidence` /
  `classes` / `group` / `event` holds a value outside its vocabulary;
- `cancer_types` does not carry all three groups, or carries them out of the
  order `adult_solid` > `haematological` > `paediatric`;
- `assessed` is false but a class or a real confidence is recorded, or
  `assessed` is true with no class;
- an `events[].note` runs past **three sentences** — the note states the
  evidence and its limit; the reasoning belongs in the prose section;
- `gene` does not match the filename;
- a `PMID:` referenced in `events[].supporting` or `events[].refuting` has no
  entry in `sources`;
- a source has no `url`, or carries `verified: "not-verified"`.

That last one is the point of the whole exercise. A citation nobody resolved is
worse than no citation, because it reads as authority.
