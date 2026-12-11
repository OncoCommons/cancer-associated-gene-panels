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

## Resource coverage
## Gene class by cancer type
## Events
### <event> — <supporting | refuting | mixed | untested>
## Aliases searched
## Sources
## Machine-readable summary
```

`assets/TEMPLATE.md` is this shape filled in; copy it and work from there.

`check_evidence.py` enforces this: a missing, repeated or out-of-order heading
is an error. A file may carry extra `##` sections between these — several
older reviews have an `## Evidence against` — but the five above must appear
once each and in this sequence. "Aliases searched" is a warning rather than an
error, because the older half of the corpus predates it.

## Vocabularies

Keep to these, because the app will branch on them and a free-text value is a
silent bug rather than a loud one.

**verdict** — the whole-gene call: **is this gene cancer-associated?**

That question is answered by the **curated expert sources**, not by the
reviewer's reading of the literature. COSMIC's Cancer Gene Census, OncoKB, NCG,
CancerMine, CPSR and the clinical panels exist because expert curators already
did this work, with more data and more scrutiny than one review can bring. When
they carry a gene, the file trusts them.

| value | means |
| --- | --- |
| `established` | A curated source carries it: **one qualifying resource**, or **two or more supporting** ones. |
| `likely` | Exactly one supporting resource, with primary literature behind it. |
| `emerging` | No curated source carries it yet, but primary literature supports a cancer role. |
| `insufficient` | No curated source, and too little published to judge. |
| `mixed-signals` | A curated authority has **refuted** the gene–disease relationship, or the curated sources contradict each other about whether the gene is cancer-associated at all. |

The tiers are the ones `references/sources.md` lists and `resource_hits.py`
reports: four resources qualify a gene on their own (CancerMine above its
threshold, NCG known drivers, Census tier 1, CACAO), twelve qualify it as a
quorum of two or more. Run the script, read the block, then set the verdict.

### Differing modes of action are not evidence against

**A gene that acts as an oncogene in one cancer type and a tumour suppressor in
another is not a contested gene. It is a gene that needs different reporting
rules per cancer type,** which is a finding about how to report it, not a
doubt about the gene. Record both signs in `cancer_types` and say per event which
direction the flag assumes. Do not let it drag the verdict down.

This used to be the single most common way a file went wrong. NKX2-1 is
amplified as a lineage-survival oncogene in lung adenocarcinoma and suppresses
metastasis when lost, and the authors themselves call it a dual-function
lineage factor; NOTCH3 is activated by PEST truncation in ovarian and breast
cancer and inactivated in small cell lung cancer. Both were once scored as
though the field were in disagreement. The field is not in disagreement — it
agrees the gene does two things — and both now read `established`, with the two
signs carried per cancer type, where a reporting rule can act on them.

`mixed-signals` is therefore narrow, and deliberately so. It is for a genuine
curated conflict: ClinGen classifying PMS1–Lynch syndrome as `Refuted` while
six other resources still carry PMS1 is the worked example. "Two papers
disagree about mechanism" is not that. "The gene behaves differently in blood
than in solid tumours" is not that either.

Keep the line against `insufficient` sharp: `insufficient` means **nobody has
published enough to judge**, `mixed-signals` means **a curated authority has
said no while others say yes**.

### What the literature is for

Literature does not decide whether the gene is cancer-associated. It decides
**what to report about it**: which variant types carry the signal, in which
cancer types, and which way each one points. That is the work in
`cancer_types` and `events`, and it is where the review earns its keep — a
catalogue listing tells you a gene matters, and tells you nothing about whether
`reportNonsense` under `likelihoodType=TSG` will invert the meaning of a
PEST-domain truncation.

So a thin literature does not block `established` when the curated sources are
clear; it means the events carry `untested` and the file says so.

**direction** (per event) — `supporting`, `refuting`, `mixed`, `untested`.
`untested` is for an event type the literature does not address one way or the
other in this gene and setting; it is a useful finding, not a gap to paper over.

**confidence** — `high`, `moderate`, `low`. Say what it rests on in the note.

**classes** — `onco`, `tsg`, `germline`, `treatment`, `none`. A gene can hold
several at once: `germline` is orthogonal to `onco`/`tsg` (a gene can be a
tumour suppressor somatically and a predisposition gene in the germline), and
`treatment` is orthogonal to both. A pharmacogenomic role is recorded as
`treatment` of the selection kind, not as a `pgx` class.

**group** — `adult_solid`, `haematological`, `paediatric`. These are the top
folders under `genepanels/`. Use `label` for the human spelling ("Adult solid
tumours", "Paediatric").

**event** — `hotspot`, `missense`, `truncating`, `disruption`, `amplification`,
`deletion`, `het_deletion`, `loh`, `germline`, `expression`, `splice_junction`,
`pgx`. This is the whole vocabulary — work through it and record what the
literature supports, leaving the rest `untested`.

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
                                       // is insufficient or mixed-signals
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
      "classes": ["tsg", "germline"],   // what the EVIDENCE supports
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
      "note": "Not reviewed: ... "
    },
    { "group": "paediatric", "label": "Paediatric", ... }
  ],
  "events": [
    {
      "event": "hotspot",
      "groups": ["adult_solid", "paediatric"],
      "direction": "supporting",
      "confidence": "high",
      "supporting": ["PMID:29625053"],
      "refuting": [],
      "note": "...",
      "driverspec": [                  // optional per-mutation link-outs; only
        {                              // items whose id names this event
          "item_id": "TP53.lof.001",
          "url": "https://driverspec.org/#TP53.lof.001"
        }
      ]
    }
  ],
  "driverspec": {                      // optional; required if any event links
    "status": "listed",                // listed | absent | unchecked
    "release": "2026-12-10h",          // REQUIRED beside any link
    "url": "https://driverspec.org/#TP53",
    "scope": "both",                   // solid | haematological | both |
                                       // not_tumour_specific
    "kinds": ["variant", "loss"],
    "classes": ["oncogenic", "predisposition"],
    "items": 152,
    "checked_on": "2026-12-11"
  },
  "resources": [                       // who else carries this gene; one row
    {                                  // per resource in references/sources.md
      "resource": "cancermine",        // the id from that file's tables
      "status": "listed",              // listed | absent | unchecked
      "detail": "Oncogene, 7 publications / 31 citations",
      "url": "http://bionlp.bcgsc.ca/cancermine/",
      "checked_on": "2026-12-08"
    }
  ],
  // "panel_claims" appears in files written before this skill stopped
  // reading the panel files. It is optional and no longer produced.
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

**`germline` means germline predisposition to cancer** — nothing else. Plenty
of genes cause inherited disease that is not neoplastic, and recording those
here tells the evidence tab something false about cancer risk. KRT5 is the
worked example: its germline diseases are epidermolysis bullosa simplex and
Dowling-Degos, neither of them a tumour syndrome, and the file carried
`germline` until a re-review caught that it contradicted the gene's own prose.
If the inherited phenotype is not cancer, the class is not `germline`.

`treatment` is for a therapeutic rather than a causal role — the gene is the
target of an approved or trialled drug, determines resistance to one, or its
status selects who is treated. It exists because the question is whether a gene
is **cancer-associated**, which is wider than whether it drives: pharmacogenomic
genes have always been on panels for the same reason, and they are recorded
here as `treatment` of the selection kind rather than as a class of their own.
The note should say which kind of treatment role it is.

**A gene whose only evidenced class is `treatment` takes the verdict
`established`,** and the checker enforces it. This reads wrong for about a
second and then reads obviously right: the verdict answers *is this gene
cancer-associated*, and for a drug target, a resistance determinant or a
selection biomarker the absent driver evidence is not a hole in the case — the
case is complete without it. Grading such a gene down to `insufficient`
reports the empty driver column as though somebody had failed to fill it in.
DLL3 is the example that makes it concrete: tarlatamab is approved against it
and no cohort has ever called it a driver, and a file that calls DLL3
"refuted" has told the reader the opposite of what is true.

The verdict still grades the treatment claim on the ordinary citation
standard, and that is the rule's one qualifier. It bites where the treatment
evidence reaches **moderate confidence or better**; a gene whose therapeutic
case is a single preclinical study is weakly evidenced on its own terms, and
that is a different complaint from the one the rule exists to stop. Below
moderate the file keeps a lower verdict and the note says plainly that the
weakness is in the drug evidence, not in a driver literature nobody was ever
going to find. TNKS2, VMP1 and WDR48 are the files that sit there: a phase I
with no objective responses, one preclinical venetoclax study, and a complex
whose clinical-stage inhibitor targets the other subunit.

Every file carries **all three groups, in the order `adult_solid`,
`haematological`, `paediatric`** — even when the gene has no obvious
connection to two of them. A missing row used to be unreadable: it could mean "searched and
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

`cancer_types[].classes` is the class **the literature supports**. Where the
sign differs between cancer types, record both and say in the note what divides
them — that is a reporting rule, and it is usually the most useful thing in the
file.

## Resource coverage

`resources` records which of the curated catalogues and clinical panels in
`references/sources.md` carry this gene. **This block decides the verdict.**
PubMed tells you what the literature found; these tell you whether expert
curators concluded the gene is cancer-associated, and that is the question
`verdict` answers. A gene with three good papers that no catalogue carries is
not `established` — it is `emerging`, and the file should say plainly that
nobody has adopted it yet.

Same three-state shape as `assessed`, for the same reason:

| `status` | means |
| --- | --- |
| `listed` | The gene **meets the resource's criterion**. `detail` says what the resource asserts. |
| `absent` | The resource was opened and does not carry the gene. |
| `unchecked` | Nobody looked, or the resource could not be reached. |

Where a resource carries a threshold — CancerMine's citation counts, NCG's
known-versus-candidate split, the Census tier — a gene that appears but falls
short is `absent`, not `listed`, with the counts in `detail` so the near-miss
is still visible. `listed` answers "does this gene qualify", not "does the
string occur in the file".

A resource left out of the array is read as unchecked, but write the row
anyway — an omission and a deliberate "I could not get at this one" look
identical afterwards, and only one of them is a finding.

`detail` is required when the status is `listed`, because "listed" on its own
is unusable: the Census listing a gene in tier 1 as a recessive tumour
suppressor and OncoKB listing it as a therapy target are both "listed" and
they say different things.

**Quote the resource; do not interpret it.** `detail` is what the resource
says — the role it assigns, the tier, the counts, the q-value — reproduced as
it reads, with `checked_on` the date you looked, since all of these change
under stable URLs. `resource_hits.py` already emits `detail` in this form, so
the normal thing is to paste its `--json` output unchanged. Do not summarise
across resources, do not rank them, and do not explain in this block what the
listing means for the gene: a reader comparing two files needs the same field
to mean the same thing in both, and that only works if nobody has editorialised
it. Whatever the coverage implies belongs in the summary and the per-event
notes, where it is clearly the reviewer talking.

`role` carries the resource's own call where it makes one, normalised to
`ONCO`, `TSG` or `ONCO/TSG`, and is empty otherwise. Most clinical panels ship
a gene list rather than a call, so an empty `role` is the common case and is
not a gap. `resource_hits.py` derives it from `detail`.

In the prose, `## Resource coverage` is **a table and nothing else** — one row
per resource, in the order the script emits them, with the status, the role and
the resource's own words. No paragraph introducing it, no reading of what the
pattern means. The table is a record, and it is most useful when it is boring.

The block is optional, because the files written before it existed are still
good reviews; the checker warns rather than fails when it is missing. New
reviews carry it.

## Driverspec link-outs

`driverspec` is optional, and carries the per-mutation link-outs that no other
resource in this skill can give. `references/sources.md` has the full picture;
three rules matter for the file itself.

**The release is not optional once a link is.** Driverspec is a pre-release
draft whose content changes under a stable URL, so `driverspec.release` must
be recorded as soon as any Driverspec link appears anywhere in the file. The
checker treats a link without a release as an error, because an undated link
into a moving resource cannot be checked by the next reader.

**Only link an item whose id names the event.** `TP53.lof.001` is loss of
function and belongs on `truncating`; `MYCN.amp.001` belongs on
`amplification`. A plain numeric id such as `TP53.001` is one specified
variant whose kind is not in the index, so it belongs on the gene page, not on
a guess. The checker verifies that every linked `item_id` starts with the
file's gene and that its `url` is exactly
`https://driverspec.org/#<item_id>`.

**It annotates; it does not adjudicate.** Driverspec sits at `annotation` tier
and takes no part in the qualifying/supporting arithmetic, because it is built
on CIViC, ClinVar and cancerhotspots, which are counted already. Record it in
`resources` like any other row, and leave the verdict to the sixteen.

Get the values from the script rather than the website:

```bash
python3 .claude/skills/gene-evidence/scripts/driverspec.py <GENE> --json
```

Its hash-routed URLs all return HTTP 200 whatever you put after the `#`, so a
fetch cannot tell a real identifier from a typo. The script checks against
`data/index.json`, which can.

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
- a source has no `url`, or carries `verified: "not-verified"`;
- a `resources[]` row holds a `resource` or `status` outside its vocabulary,
  repeats a resource, or claims `status: "listed"` with no `detail`;
- a Driverspec link appears with no `driverspec.release` recorded;
- a linked Driverspec `item_id` does not belong to this gene, or its `url` is
  not `https://driverspec.org/#<item_id>`;
- the only class the evidence supports anywhere is `treatment` and the verdict
  is not `established`.

That last one is the point of the whole exercise. A citation nobody resolved is
worse than no citation, because it reads as authority.
