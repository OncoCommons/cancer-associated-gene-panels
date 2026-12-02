# cancer-associated-gene-panels

Versioned gene panel definitions for use in
[oncoanalyser](https://github.com/nf-core/oncoanalyser), and this web app for
comparing and merging them.

The panels live in [`genepanels/`](genepanels/), one
[hmftools](https://github.com/hartwigmedical/hmftools) `DriverGenePanel.tsv` per panel, 
each maintained by a community of practice, a panel has to have an intended cancer type and version.
The **Panel Workbench** at the repository root reads the panels, shows the
differences between any two, can resolve conflicts and exports the combination to use in oncoanalyser.

OncoCommons partners run one toolset at every site, so a panel used for a joint
analysis has to mean the same thing everywhere. This repository is where those panels are 
agreed, versioned and reconciled for and by the community.

The app is four static files — so a fork with its own `genepanels/` works with no configuration at all.

**Contents** · [What the app does](#what-the-app-does) ·
[Merge rules](#merge-rules) · [Panel metadata](#panel-metadata) ·
[Adding a panel](#adding-a-panel-to-this-repository) ·
[Releases and versioning](#releases-and-versioning) ·
[Review](#review) · [The file format](#the-file-format)

## What the app does

**The panel bar.** Every loaded panel, its cancer type and its size sit in a bar
pinned above the tabs — `A · … 530 genes`, `B · … 514 genes`, `C · …` — each with it's own colours. 
A loaded panel is referred to by letter and colour throughout the app.

**Overview.** A tab to view one panel at a time. 
It shows metadata, then a row of counts per type and the total,
ONCO, TSG, germline-reported, PGX — and the gene list itself as colour-coded
chips. .

**Compare.** Loaded panels can be compared as A vs B. 
The counts across the top are the filtered counts,
and *only in B*, *only in A*, *settings changed* and *identical*. 
The "Gene view" shows adiitions and changes across the panels and can be expanded for details.
The "Unified patch" shows a tagular layout of the entire merged set color matching the 
panels of origin or modified vs identical settings.

**Merge and export.** Combine panels and resolve differences:

| Operation | Result                                                                                       |
| --- |----------------------------------------------------------------------------------------------|
| Union `A ∪ B` | every gene in ANY loaded panel                                                               |
| Intersection `A ∩ B` | only genes present in ALL selected panel                                                     |
| A + B overlap `A + B` | every gene in A and nothing else; the genes A shares with another panel take merged settings |
| B + A overlap `B + A` | every gene in B and nothing else; the genes B shares with another panel take merged settings |

The (non proportional size) venn regions are filled by the colors the panels they belong to,
this helps understand what selection is being made and exported.
The result is validated and written out with all 23 standard columns in
`DriverGeneFile.Columns` order, so oncoanalyser can load it unchanged.

## Merge rules

A gene can appear in several panels with different settings. Three rules are
available; **most permissive** is the default and resolves field by field:

| Field | Resolution |
| --- | --- |
| boolean `report*` flags | OR — any panel that reports it wins |
| `hetDeletionThreshold` | highest value (reports more het deletions) |
| `amplificationRatio` | lowest value (reports more amplifications) |
| germline enums | widest setting; `WILDTYPE_LOST` + `VARIANT_NOT_LOST` widen to `ANY` |
| `additionalReportedTranscripts` | union of the transcript lists |
| `likelihoodType` | **cannot** be combined — the first panel's `ONCO`/`TSG` call is kept and the gene is flagged |

The other two rules take the first or the last selected panel's record wholesale.
Whichever rule is active, every gene that differs between its source panels is
listed, and any one of them can be pinned to a specific panel with the
**force source** dropdown button.

## Panel metadata

A panel file should say who made it, what it is for and which version it is.
`DriverGenePanel.tsv` has no place for that, so this repository defines one.

### The keys

| Key | Column | Required | Notes |
| --- | --- | --- | --- |
| `panel.id` | `panelId` | yes | stable identifier, matches the file name |
| `panel.version` | `panelVersion` | yes | the git release tag, e.g. `v1.4.0` |
| `panel.creator` | `panelCreator` | yes | team or person responsible |
| `panel.cancerType` | `panelCancerType` | yes | `adult_solid`, `haematological` or `paediatric`; comma-separate if a panel covers more than one |
| `panel.contact` | `panelContact` | no | email or distribution list |
| `panel.refGenome` | `panelRefGenome` | no | `GRCh37` or `GRCh38`, see [Reference assembly naming](#reference-assembly-naming) |
| `panel.created` | `panelCreated` | no | ISO date, `YYYY-MM-DD` |
| `panel.description` | `panelDescription` | no | one line |
| `panel.source` | `panelSource` | no | URL, normally the release this came from |
| `panel.derivedFrom` | `panelDerivedFrom` | no | provenance, filled in automatically for a merged panel |
| `panel.oncoanalyser` | `panelOncoanalyser` | no | the oncoanalyser release whose column layout this file is written in |

`panel.version` is the tie to git: it is the release tag this panel was cut in,
without the `genepanels/` prefix. See
[Releases and versioning](#releases-and-versioning) — CI enforces it on every
panel release. Panels merged in the app get `panel.derivedFrom` filled in with the
operation and the source panels at their versions, so a merged file says where
it came from:

```
hartwig-wgts-panel-5.34@5.34 ∪ hartwig-wgts-panel-2.0.0@2.0.0
```

### The oncoanalyser version, and what drifts between releases

The `DriverGenePanel` column set is not fixed. It has drifted between
oncoanalyser releases, so a file is only fully interpretable next to the
version it was written for — which is what `panel.oncoanalyser` records.

Comparing the headers of every released panel this repository carries shows
exactly where that has happened:

| Line | 1.0.0 (5.34) → 2.2.0 | 2.3.0 | 3.0.0 |
| --- | --- | --- | --- |
| `Hartwig_AS` | 15 columns, unchanged across all four releases | unchanged | **22 columns, booleans upper-cased** |
| `TSO500_AS` | 15 columns, **no `reportGermlineDeletion`**, plus a non-canonical `InPanel` | 16 columns: `reportHetDeletion` and `reportGermlineDeletion` added, `InPanel` dropped | **GRCh38 dropped entirely** |

Four separate drifts:

* **A column became required.** `DriverGeneFile` read `reportGermlineDeletion`
  into an `Integer` and fell back to `reportGermlineDisruption` when it was
  missing, until commit `0c019626bd` (2025-08-16) made it a required `int`.
  From that point a file without the column throws a `NullPointerException`
  rather than degrading. The 2.3.0 TSO500 bundle adds the column, which lines
  up exactly with that change.
* **Boolean literals changed case — twice, in opposite directions.** The 2.0.0
  and 2.2.0 TSO500 files write `TRUE` / `FALSE` and 2.3.0 writes
  `true` / `false`; the `Hartwig_AS` line then goes the other way, writing
  `true` / `false` through 2.3.0 and `TRUE` / `FALSE` at 3.0.0.
  `Boolean.parseBoolean` is case-insensitive so all of them load, but the
  validator and the app flag the upper-case form once per file, because
  anything that is not exactly `true` silently reads as false in looser
  readers. Exports written here are always lower case.
* **The `Hartwig_AS` layout widened at 3.0.0.** After four releases at 15 columns it
  goes to 22, adding `reportHetDeletion`, `hetDeletionThreshold`, `reportLoh`,
  `amplificationRatio`, `reportGermlineAmplification`, `reportHighExpression`
  and `reportNovelSpliceJunction`. `reportLowExpression` is still absent, and
  `hetDeletionThreshold` and `reportLoh` appear in the opposite order to
  `DriverGeneFile.Columns` — harmless, because the reader builds a field-index
  map from the header rather than reading by position.
* **GRCh38 TSO500 ended at 2.3.0.** oncoanalyser 3.0.0 lists "Removed support
  for GRCh38 TSO500" as a breaking change, and publishes only a `tso500.37`
  panel bundle; `hmf_panel_resources.tso500.38_v3.0.0--8.tar.gz` returns 404.
  The 2.3.0 file carried here is therefore the last GRCh38 TSO500 panel there
  will be, not merely the newest.

**Comparing and merging always normalise to the latest spec.** Columns a
source file omits are filled with the same defaults hmftools uses, the export
is written with all 23 canonical columns in `DriverGeneFile.Columns` order,
and `panel.oncoanalyser` on the result records the layout actually written
rather than being inherited from any input. Merging the 15-column 5.34 panel
with the 22-column 3.0.0 panel therefore produces a clean 3.0.0 file with all
23 canonical columns, and tests assert that end to end. A file declaring a
version newer than the app knows is flagged, since columns added since then
would be dropped on export.

### Reference assembly naming

`panelRefGenome` uses Genome Reference Consortium names — **`GRCh37`** and
**`GRCh38`** — not hmftools' `V37` / `V38`.

The two namings are not interchangeable everywhere, though:
> **Do not pass this value to a pipeline.** hmftools'
> `RefGenomeVersion.from()` accepts `V37`, `37`, `HG37`, `V38`, `38` and
> `HG38`, and throws on anything else — including `GRCh38`. The
> `-ref_genome_version` flag wants `37` or `38`.

Reading is lenient, committing is strict:

* **This app** accepts any of `GRCh37`, `GRCh38`, `V37`, `V38`, `37`, `38`,
  `HG37`, `HG38` (case-insensitive), rewrites it to the canonical form, and
  says so in the Overview tab's parse warnings. An export always carries the
  `GRCh` form.
* **The validator** treats a legacy name in a committed panel as an error, so
  files in `genepanels/` stay consistent. An unrecognised assembly is an error
  in both, not a warning — `additionalReportedTranscripts` are
  assembly-specific, so a wrong label is a real hazard rather than a cosmetic
  one.

To convert an existing panel, load it in the app and re-export it; the rewrite
happens on read.

### Two ways to carry it

> ** The `#` comment block is not ignored by hmftools today.**
> `DriverGeneFile.fromLines()` takes `lines.get(0)` as the column header and
> `createFieldsIndexMap()` strips nothing — there is no comment handling
> anywhere in the file utils. A `#` block is read *as* the header, no required
> column is found, and the load fails. Every consumer (PURPLE, LINX, PAVE,
> Isofox, ORANGE, compar, patient-db, gene-utils) goes through that one method.

**Metadata columns — works today.** Extra columns after the 23 standard ones,
the same value on every row. The reader looks columns up by name and never
touches ones it does not know, so this survives `DriverGeneFile.read()` intact.
This is the default in the app and what the bundled panels use.

```
gene  reportMissense  …  reportNovelSpliceJunction  panelId  panelVersion  panelCreator  panelCancerType
TP53  true            …  false                      my-panel v1.4.0       Genomics team adult_solid
```

Provenance is one `cut` away, and `head -2 panel.tsv | cut -f24-` reads it
without parsing the whole file. The cost is the repetition.

**`#` header block — needs a small hmftools change.** The form everyone expects,
and what the app writes in `# header block` mode:

```
##driver-gene-panel-version=1
##panel.id=my-panel
##panel.version=v1.4.0
##panel.creator=Genomics team
##panel.cancerType=adult_solid
gene  reportMissense  …
```

`##key=value` is metadata; a line starting with a single `#` is a free comment.
Making this safe is four lines in
`hmf-common/.../driver/panel/DriverGeneFile.java`:

```java
 public static List<DriverGene> fromLines(final List<String> lines)
 {
     List<DriverGene> driverGenes = Lists.newArrayList();

-    String header = lines.get(0);
+    int headerIndex = 0;
+    while(headerIndex < lines.size() && lines.get(headerIndex).startsWith("#"))
+        ++headerIndex;
+
+    String header = lines.get(headerIndex);
     Map<String,Integer> fieldsIndexMap = createFieldsIndexMap(header, TSV_DELIM);
-    lines.remove(0);
+    lines.subList(0, headerIndex + 1).clear();
```

Until that lands, the app and the validator both treat a `#` block as an error
on export and on commit. Once it has, pass `--allow-comment-header` to the
validator and switch the app's metadata mode.

Both carriers are read on load either way, so a file using either form shows its
metadata in the Overview tab.

### Where it does not survive

`GenerateDriverGeneFiles` re-writes panels through `DriverGeneFile.write()`,
which emits only the 23 standard columns. Metadata — in either form — is dropped
when a panel is regenerated. Keep the authored panel in this repository as the
source of truth.

## Adding a panel to this repository

1. Drop the `.tsv` into `<group>/<vendor>/`, where the group is one of
   `adult_solid`, `haematological` or `paediatric` and the vendor folder is
   whoever produced it. The name **must** end `.DriverGenePanel.tsv` — the
   manifest generator and the conformance tests match on that suffix, so a
   file named otherwise is validated but never listed.
2. Give it at least `panelId`, `panelVersion`, `panelCreator` and
   `panelCancerType` as metadata columns — CI rejects a panel without them.
   Add `panelName` and `panelSeries` to say how it should be listed: the name
   is what the app shows, and panels sharing a series become one sidebar box.
   Without them it is listed under its `panelId`.
3. Regenerate the manifest:

```bash
python3 scripts/build_manifest.py
```

   Nothing else needs editing. `genepanels/manifest.json` is derived by
   scanning the panel files — id, name, series, version, group, vendor,
   reference genome, description and gene count all come from the file and
   its path, so the app lists the panel without a code change.

4. Check it the way CI will:

```bash
python3 scripts/validate_panels.py
python3 scripts/build_manifest.py --check
node scripts/test-panel.js
node scripts/test-panels.js
```

`--check` writes nothing and fails if the manifest is stale, which is how a
forgotten step 3 is caught. `test-panels.js` names no panel — it discovers
whatever is in `genepanels/` and checks each one parses, round-trips through
the writer, agrees with its manifest entry, and diffs and merges against every
other panel. A new panel is covered on arrival; no test needs editing.

Removing a panel is the reverse: delete the file, run step 3.

A new **cancer type** is not covered by any of this. `pancancer`, say, has to
be added to `CANCER_TYPES` in both `panel.js` and `scripts/validate_panels.py`,
to `GROUP_LABELS` in `app.js`, and to `GROUP_ORDER` in
`scripts/build_manifest.py` for ordering.

### Groups

Panels are filed by the cancer types they are for, and the three folders are
the three values `panelCancerType` takes:

```
genepanels/
  adult_solid/
  haematological/
  paediatric/
  pancancer/
  manifest.json
```

Inside each group, panels are filed by the entity that produced them, one
folder per vendor:

```
genepanels/adult_solid/hartwig/hartwig-wgts-panel-2.3.0.DriverGenePanel.tsv
genepanels/paediatric/oncocommons/intogen-paediatric.DriverGenePanel.tsv
```

The vendor level is optional — `<group>/<panel>.tsv` still validates — but
nothing deeper is allowed, because the group a panel belongs to has to stay
readable from its path. A vendor with panels for two cancer types gets a
folder under each.

In the sidebar a vendor's releases collapse into **one box per series** with a
row per version, each with its own Add button, rather than a card per file.
`series` in the manifest is what names a box, so Hartwig's WGS and TSO500
panels sit in separate boxes under Adult solid even though they share a vendor
folder. Without a `series` a panel is simply its own box.

The sidebar shows these as collapsible groups, always all three, so an empty
group is visible rather than absent. Three things have to agree and CI checks
each one:

* the **folder** a panel sits in must be one of the cancer types the file
  itself declares in `panelCancerType`;
* the manifest entry's **`group`** must match that folder;
* every group named in the manifest's `groups` list must be a known cancer type.

A panel covering more than one type (`panelCancerType` of
`adult_solid, paediatric`) is filed under whichever of them is its primary
home; the folder just has to be one of the declared types. It appears once in
the sidebar, under that group.

A panel sitting loose in `genepanels/` is an error — it has no group, and the
sidebar would have nowhere to put it. The app is more forgiving than CI here:
anything it cannot place still appears under an **Ungrouped** heading rather
than vanishing.

## Releases and versioning

Panel data and app code live in one repository but are released separately, so
a tag always means one thing. Both kinds use prefixed tags:

| Tag | Means | Triggers |
| --- | --- | --- |
| `genepanels/v2.1.0` | a panel release — these are the agreed panels as of this point | the `release-version` CI job |
| `app/v1.3.0` | an app release — no panel content changed | nothing beyond the normal checks |

A panel release is cut like this:

```bash
git tag genepanels/v2.1.0
git push origin genepanels/v2.1.0
```

On that push CI finds the previous `genepanels/v*` tag, lists the panel files
changed between the two, and requires each of them to declare `v2.1.0` in
`panelVersion`. Panels deliberately left at an older version are untouched and
are not flagged. An `app/v*` tag skips the job entirely, because no app change
should alter panel metadata.

The `--match 'genepanels/v*'` on the `git describe` in the workflow is what
keeps an app tag from being mistaken for the previous panel release. Without it
the diff would start from the wrong point and quietly check nothing.


## Running it locally

Any static file server works, because the app fetches `genepanels/manifest.json`
relative to the page:

```bash
python3 -m http.server 8731
```

Then open <http://localhost:8731>.

To publish it, enable GitHub Pages on your repository with **Deploy from a
branch → main → / (root)**. No workflow is needed; the app and the panels are
then served from the same origin, with no CORS and no GitHub API rate limit.

## Reading panels from a different repository

**Panel source…** in the header takes an `owner/name`, a ref and a path. The app
reads `manifest.json` from that folder, or falls back to the GitHub contents API.
The same can be set by URL, which makes a shareable link:

```
?repo=OncoCommons/cancer-associated-gene-panels&ref=main&path=genepanels
```

That is how a partner compares their own internal panels against the ones here
without copying anything. Only public repositories work — the app sends no
credentials.

## The file format

`DriverGenePanel.tsv` is a tab-separated file with a header row. The reference
implementation is
[`DriverGeneFile.java`](https://github.com/hartwigmedical/hmftools/blob/master/hmf-common/src/main/java/com/hartwig/hmftools/common/driver/panel/DriverGeneFile.java).
Columns are looked up **by header name**, so order does not matter on input;
this app always writes them in the canonical order.

Fifteen columns are required — `DriverGeneFile.read()` throws without them:

```
gene  reportMissense  reportNonsense  reportSplice  reportDeletion
reportDisruption  reportAmplification  reportSomaticHotspot  likelihoodType
reportGermlineVariant  reportGermlineHotspot  reportGermlineDisruption
reportGermlineDeletion  additionalReportedTranscripts  reportPGX
```

Eight are optional and fall back to defaults:

| Column | Default |
| --- | --- |
| `reportHetDeletion` | `false` |
| `reportLoh` | `false` |
| `hetDeletionThreshold` | `0.6` |
| `amplificationRatio` | `3` |
| `reportGermlineAmplification` | `false` |
| `reportHighExpression` | `false` |
| `reportLowExpression` | `false` |
| `reportNovelSpliceJunction` | `false` |

`likelihoodType` is `ONCO` or `TSG`. The germline columns take
`NONE`, `WILDTYPE_LOST`, `VARIANT_NOT_LOST` or `ANY`;
`reportGermlineDisruption` also accepts `true`/`false` for files written before
pipeline v5.32. `additionalReportedTranscripts` is a `;`-separated list of
Ensembl transcript ids.

### Case sensitivity traps the validator catches

* `likelihoodType` and `reportGermlineDeletion` are passed straight to
  `valueOf()`, so `tsg` or `none` throws at load time.
* `reportGermlineVariant` and `reportGermlineHotspot` *are* upper-cased first,
  so those tolerate any case.
* Booleans go through `Boolean.parseBoolean()`, which silently reads anything
  that is not `true` as `false` — `1`, `yes` and `TRUE ` all become `false`
  without an error. The validator warns about any value that is not exactly
  `true` or `false`. A file written entirely in `TRUE` / `FALSE`, as the 3.0.0
  `Hartwig_AS` panel is, gets **one** warning for the file rather than one per cell;
  a value that is not a boolean in any case still gets its own line and its
  own line number.

## Layout

```
genepanels/                 the panel library — the point of this repository
  manifest.json             what the app offers in the sidebar, and its groups
  adult_solid/              one folder per cancer type group
    hartwig/                  then one per vendor
      *.DriverGenePanel.tsv
    illumina/
  haematological/
    oncocommons/
  paediatric/
    oncocommons/

index.html                  the app shell, served from the Pages root
panel.js                    parse / validate / diff / set operations (no DOM)
app.js                      UI
styles.css                  light and dark themes

scripts/validate_panels.py  schema validator, also run in CI
scripts/test-panel.js       tests for panel.js, also run in CI
.github/workflows/          validation, tests, release-tag check
CODEOWNERS                  who approves panels vs app
```

`panel.js` has no DOM dependency and loads under Node as a CommonJS module, so
the same parsing and merge logic the app uses is what the tests exercise.

## The bundled panels

The nine files in `genepanels/` come from published or supplied sources. None of them is
hand-edited: each is generated, and every row carries a `panelSource` naming
the exact upstream file it came from.

### adult_solid — the Hartwig driver panel, version by version, plus Illumina TSO500

`DriverGenePanel.38.tsv` exactly as shipped in the HMF pipeline resource
bundles that successive [nf-core/oncoanalyser](https://github.com/nf-core/oncoanalyser)
releases pin. Gene rows are passed through unmodified; only the panel metadata
columns are appended.

| Panel | Genes | Resource bundle | Pinned by |
| --- | --- | --- | --- |
| `hartwig-wgts-panel-5.34` | 474 | `5.34_38--2` | oncoanalyser 1.0.0 |
| `hartwig-wgts-panel-2.0.0` | 531 | `hmf_pipeline_resources.38_v2.0.0--3` | oncoanalyser 2.0.0 and 2.1.0 |
| `hartwig-wgts-panel-2.2.0` | 530 | `hmf_pipeline_resources.38_v2.2.0--3` | oncoanalyser 2.2.0 |
| `hartwig-wgts-panel-2.3.0` | 530 | `hmf_pipeline_resources.38_v2.3.0--2` | oncoanalyser 2.3.0 |
| `hartwig-wgts-panel-3.0.0` | 514 | `hmf_pipeline_resources.38_v3.0.0--8` | oncoanalyser 3.0.0 |
| `tso500-2.3.0` | 523 | `hmf_panel_resources.tso500.38_v2.3.0--2` | oncoanalyser 2.3.0 |

oncoanalyser 3.0.0 serves its bundles from
`data.oncoanalyser.com/r2/reference/dist/v1/hartwig/pipeline_resources/`; the
2.x bundles stay on the `pub-cf6ba019…r2.dev` bucket. Both base URLs are in
`local/build_panels.py`, and `panelSource` on every row records which one the
file came from.

#### Why only one TSO500 version is here

The TSO500 panel ships in three bundles (2.0.0, 2.2.0 and 2.3.0) and the gene
set is identical in all three — 523 genes, unchanged. What changed is the
columns, and only the 2.3.0 file is loadable by a current hmftools:

| Bundle | Columns | `reportGermlineDeletion` |
| --- | --- | --- |
| 2.0.0, 2.2.0 | 15, including a non-canonical `InPanel` | **absent** |
| 2.3.0 | 16, `InPanel` dropped, `reportHetDeletion` added | present |


### paediatric — ITCC_PEAD

**`ITCC_PEAD`** is a paediatric cancer driver panel maintained by **ITCC**, who
supplied it directly. At **1,844 genes** it is by some way the largest panel
here. It currently has no PGx entries.

| | |
| --- | --- |
| Maintainer | ITCC |
| Supplied as | `DriverGenePanel_ITCC-PedCan_fixed.38.tsv` |
| Genes | 1,844 (986 ONCO / 858 TSG, 197 germline-reported) |
| Columns | the 15 hmftools requires |
| Reference genome | GRCh38 |

### haematological  — derived from IntOGen

This is an example derived from the [IntOGen](https://www.intogen.org) driver compendium,
release 2024-06-18, which is published under CC0 1.0. A gene is included when
IntOGen calls it a driver in at least one cohort of the group.

| Panel | Genes | Selection |
| --- | --- | --- |
| `intogen-haematological` | 235 (116 ONCO / 119 TSG) | cohorts whose `CANCER_TYPE` is one of 10 haematological codes: AML, MDS, ALL, CLLSLL, DLBCLNOS, BL, MLYM, NHL, PCM, LNM |


## Licence

GPL-3.0, see [LICENSE](LICENSE). This covers the app code and the panel
definitions authored here. The `adult_solid` files are Hartwig Medical
Foundation's published resource files, redistributed unmodified; the
IntOGen-derived panels are built from a CC0 1.0 source.
