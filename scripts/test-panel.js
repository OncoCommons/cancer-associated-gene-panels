/*
 * Node smoke tests for panel.js.  Run: node scripts/test-panel.js
 */
var fs = require('fs');
var path = require('path');
var D = require(path.join(__dirname, '..', 'panel.js'));

var PANELS = path.join(__dirname, '..', 'genepanels');
var fails = 0, passes = 0;

function ok(cond, label, detail) {
  if (cond) { passes++; console.log('  ok   ' + label); }
  else { fails++; console.log('  FAIL ' + label + (detail ? '  -> ' + detail : '')); }
}
function eq(a, b, label) { ok(a === b, label, JSON.stringify(a) + ' !== ' + JSON.stringify(b)); }

/** Find a panel by file name anywhere under genepanels/, group folders included. */
function resolve(file) {
  var stack = [PANELS];
  while (stack.length) {
    var dir = stack.pop();
    var entries = fs.readdirSync(dir, { withFileTypes: true });
    for (var i = 0; i < entries.length; i++) {
      var full = path.join(dir, entries[i].name);
      if (entries[i].isDirectory()) stack.push(full);
      else if (entries[i].name === file) return full;
    }
  }
  throw new Error('no such panel: ' + file);
}

/* Panel-specific sections below are gated on the panels they name still
 * being here. Adding a panel never touches this file; removing one makes the
 * sections that named it skip rather than fail, and scripts/test-panels.js
 * goes on covering whatever is present. */
var skipped = 0;

function load(file) {
  try {
    var full = resolve(file);
    return D.makePanel(file.replace(/\.DriverGenePanel\.tsv$/, ''), fs.readFileSync(full, 'utf8'), file);
  } catch (e) {
    return null;
  }
}

// The 23 columns, in DriverGeneFile.Columns order.
var EXPECTED_HEADER = [
  'gene', 'reportMissense', 'reportNonsense', 'reportSplice', 'reportDeletion',
  'reportHetDeletion', 'reportLoh', 'hetDeletionThreshold', 'reportDisruption',
  'reportAmplification', 'amplificationRatio', 'reportSomaticHotspot', 'likelihoodType',
  'reportGermlineVariant', 'reportGermlineHotspot', 'reportGermlineDisruption',
  'reportGermlineDeletion', 'reportGermlineAmplification', 'additionalReportedTranscripts',
  'reportPGX', 'reportHighExpression', 'reportLowExpression', 'reportNovelSpliceJunction'
].join('\t');

console.log('\nschema');
eq(D.toTsv([]).trim(), EXPECTED_HEADER, 'written header matches DriverGeneFile.Columns order');

console.log('\nparsing the bundled panels');
// v1 and v2 are consecutive Hartwig_AS releases, so the diff and set-operation
// assertions below are checking real version-to-version movement.
var v1 = load('hartwig-wgts-panel-5.34.DriverGenePanel.tsv');
var v2 = load('hartwig-wgts-panel-2.0.0.DriverGenePanel.tsv');
var core = load('hartwig-wgts-panel-2.3.0.DriverGenePanel.tsv');
// The first release off the 15-column layout: 22 columns, upper-case
// booleans, and hetDeletionThreshold/reportLoh in the opposite order to
// DriverGeneFile.Columns.
var v3 = load('hartwig-wgts-panel-3.0.0.DriverGenePanel.tsv');
var haem = load('intogen-haematological.DriverGenePanel.tsv');
// Supplied by its maintainer rather than fetched from a bundle, and the
// largest panel here by some way.
var itcc = load('itcc-pedcan.DriverGenePanel.tsv');

var BUNDLED = [v1, v2, core, v3, haem, itcc].every(Boolean);
if (!BUNDLED) {
  skipped++;
  console.log('  skip  the sections naming specific bundled panels — one of them '
    + 'is no longer in genepanels/. scripts/test-panels.js still covers what is.');
}

if (BUNDLED) {
[v1, v2, core, v3, haem, itcc].forEach(function (p) {
  var errs = p.issues.filter(function (i) { return i.level === 'error'; });
  ok(errs.length === 0, p.name + ' parses with no errors', errs.map(function (e) { return e.msg; }).join('; '));
});
eq(v1.genes.length, 474, 'Hartwig_AS #v5.34 gene count');
eq(v2.genes.length, 531, 'Hartwig_AS #v2.0.0 gene count');
eq(core.genes.length, 530, 'Hartwig_AS #v2.3.0 gene count');
eq(v3.genes.length, 514, 'Hartwig_AS #v3.0.0 gene count');
eq(haem.genes.length, 235, 'IntOGen haematological gene count');
eq(itcc.genes.length, 1844, 'ITCC_PEAD #v1.0.0 gene count');
eq(itcc.meta['panel.creator'], 'ITCC', 'ITCC_PEAD records its maintainer');
eq(itcc.meta['panel.cancerType'], 'paediatric', 'and files under paediatric');
// It arrives in the 15 required columns with upper-case booleans, like the
// 3.0.0 Hartwig panel, so it carries exactly one warning and no errors.
eq(itcc.issues.length, 1, 'ITCC_PEAD is flagged only for its boolean case');
ok(/Booleans are spelled/.test(itcc.issues[0].msg), 'and that is what the warning says');
ok(D.toTsv(itcc.genes).indexOf('TRUE') < 0, 'an export of it is written in lower case');

console.log('\ngene categories and the colour cardinality');
eq(D.CATEGORY_ORDER.join(' '), 'pgx germline tsg onco',
  'the cardinality is PGX, germline, TSG, ONCO');
// Germline is listed as a category but never fills a chip: it is orthogonal
// to ONCO/TSG, so it is drawn as a dotted outline over whichever fill wins.
eq(D.FILL_CATEGORIES.join(' '), 'pgx tsg onco',
  'but only PGX, TSG and ONCO are fills');
eq(D.FILL_CATEGORIES.indexOf('germline'), -1, 'germline is not one of them');
eq([D.CATEGORY_LABELS.onco, D.CATEGORY_LABELS.germline,
    D.CATEGORY_LABELS.tsg, D.CATEGORY_LABELS.pgx].join(' '),
  'ONCO Germline TSG PGX', 'and the labels that go with it');

function gene(over) {
  var g = {
    gene: 'X', likelihoodType: 'TSG', reportPGX: false,
    reportGermlineVariant: 'NONE', reportGermlineHotspot: 'NONE',
    reportGermlineDisruption: 'NONE', reportGermlineDeletion: 'NONE',
    reportGermlineAmplification: false
  };
  Object.keys(over || {}).forEach(function (k) { g[k] = over[k]; });
  return g;
}

eq(D.geneCategory(gene({ likelihoodType: 'ONCO' })), 'onco', 'a plain oncogene colours ONCO');
eq(D.geneCategory(gene({})), 'tsg', 'a plain TSG colours TSG');
// The point of the outline: a germline gene keeps saying which of the two it
// is, where a germline fill used to cover that up.
eq(D.geneCategory(gene({ reportGermlineVariant: 'ANY' })), 'tsg',
  'a germline TSG still colours TSG');
eq(D.geneCategory(gene({ likelihoodType: 'ONCO', reportGermlineVariant: 'ANY' })), 'onco',
  'and a germline oncogene still colours ONCO');
eq(D.geneCategory(gene({ reportPGX: true })), 'pgx', 'PGX outranks TSG');
eq(D.geneCategory(gene({ reportPGX: true, reportGermlineVariant: 'ANY' })), 'pgx',
  'and still wins outright over a germline gene');
eq(D.geneCategories(gene({ reportPGX: true, reportGermlineHotspot: 'ANY', likelihoodType: 'ONCO' })).join(' '),
  'pgx germline onco', 'every category it is in is still listed, in the same order');

// Each germline column on its own is enough, including the boolean one.
['reportGermlineVariant', 'reportGermlineHotspot',
 'reportGermlineDisruption', 'reportGermlineDeletion'].forEach(function (col) {
  var o = {}; o[col] = 'ANY';
  ok(D.isGermline(gene(o)), col + ' alone makes a gene germline-reported');
});
ok(D.isGermline(gene({ reportGermlineAmplification: true })),
  'reportGermlineAmplification alone does too');
ok(!D.isGermline(gene({})), 'and all-NONE is not germline-reported');

// The predicate behind the stat tile and the one behind the colour agree.
var tally = { pgx: 0, tsg: 0, onco: 0 };
var outlined = 0;
core.genes.forEach(function (g) {
  tally[D.geneCategory(g)]++;
  if (D.isGermline(g)) outlined++;
});
var sum = D.summarise(core);
eq(tally.pgx, sum.pgx, 'every PGX gene in 2.3.0 colours PGX');
eq(tally.pgx + tally.tsg + tally.onco, core.genes.length,
  'every gene gets exactly one fill');
ok(core.genes.every(function (g) { return D.FILL_CATEGORIES.indexOf(D.geneCategory(g)) >= 0; }),
  'and that fill is always one of the three');
// The outline is counted separately from the fill, which is what lets a gene
// be germline and an oncogene at the same time.
eq(outlined, sum.germline, 'the germline outline is drawn on exactly the genes the tile counts');
ok(outlined > 0 && outlined < core.genes.length,
  'and in 2.3.0 that is some genes but not all');

console.log('\nthe 3.0.0 layout');
// Position moved but the names did not, and the reader keys on the header.
eq(v3.extraColumns.length, 0, 'every 3.0.0 column is a canonical one');
var tp53v3 = v3.genes.filter(function (g) { return g.gene === 'TP53'; })[0];
eq(tp53v3.hetDeletionThreshold, 0.6,
  'hetDeletionThreshold reads correctly despite sitting where reportLoh does in the enum');
eq(tp53v3.amplificationRatio, 3, 'amplificationRatio reads from the file, not the default');
// 3.0.0 writes TRUE/FALSE. Boolean.parseBoolean() accepts it, so the values
// must come through, and the app must say so exactly once rather than 6682
// times -- a per-cell warning would bury everything else in the list.
var brafV3 = v3.genes.filter(function (g) { return g.gene === 'BRAF'; })[0];
eq(brafV3.reportAmplification, true, 'an upper-case TRUE parses as true');
var caseWarnings = v3.issues.filter(function (i) { return /Booleans are spelled/.test(i.msg); });
eq(caseWarnings.length, 1, 'upper-case booleans are reported once for the file');
eq(v3.issues.length, 1, 'and are the only thing 3.0.0 is flagged for');
ok(/6682 cell/.test(caseWarnings[0].msg), 'the one warning counts every affected cell');
// Exports are always written lower case, whatever the source used.
ok(D.toTsv(v3.genes).indexOf('TRUE') < 0, 'an export of it is written in lower case');

console.log('\nround trip');
var again = D.makePanel('rt', D.toTsv(v2.genes), 'rt');
eq(again.genes.length, v2.genes.length, 'round trip keeps every gene');
var drift = D.diff(v2, again);
eq(drift.counts.added + drift.counts.removed + drift.counts.modified, 0, 'round trip is byte-stable in value terms');
eq(D.toTsv(again.genes), D.toTsv(v2.genes), 'round trip is idempotent');

console.log('\ndiff');
var d = D.diff(v1, v2);
eq(d.counts.added, 62, 'genes added 5.34 -> 2.0.0');
eq(d.counts.removed, 5, 'genes removed 5.34 -> 2.0.0');
eq(d.counts.modified, 16, 'genes whose settings changed 5.34 -> 2.0.0');
var epha2 = d.rows.filter(function (r) { return r.gene === 'EPHA2'; })[0];
eq(epha2.status, 'modified', 'EPHA2 is modified');
ok(epha2.fields.some(function (f) { return f.field === 'likelihoodType' && f.from === 'TSG' && f.to === 'ONCO'; }),
  'EPHA2 being reclassified TSG -> ONCO is reported');

console.log('\nunified patch');
var patch = D.unifiedDiff(v1, v2, 3);
ok(patch.some(function (l) { return l.t === '+'; }), 'patch has additions');
ok(patch.some(function (l) { return l.t === '-'; }), 'patch has removals');
ok(patch.filter(function (l) { return l.t === 'hunk'; }).length > 0, 'patch is split into hunks');
eq(D.unifiedDiff(v2, v2).filter(function (l) { return l.t === '+' || l.t === '-'; }).length, 0, 'identical panels produce no +/- lines');
}

if (BUNDLED) {

console.log('\nset operations');
function names(res) { return res.genes.map(function (g) { return g.gene; }); }
var u = D.combine('union', [v1, v2], 'permissive');
var i = D.combine('intersect', [v1, v2], 'permissive');
var ab = D.combine('overlapAB', [v1, v2], 'permissive');
var ba = D.combine('overlapBA', [v1, v2], 'permissive');
eq(u.genes.length, 536, 'union size');
eq(i.genes.length, 469, 'intersection size');
ok(names(i).indexOf('TP53') >= 0, 'TP53 is in both');

// An overlap changes settings, never membership: the result is exactly the
// base panel's gene list.
eq(ab.genes.length, v1.genes.length, 'A + B keeps every gene in A and adds none');
eq(ba.genes.length, v2.genes.length, 'B + A keeps every gene in B and adds none');
eq(names(ab).join(','), names(D.combine('union', [v1], 'permissive')).join(','),
  'A + B is A’s gene list exactly');
ok(names(ab).indexOf('GSK3B') >= 0, 'GSK3B is in A, so A + B keeps it');
ok(names(ba).indexOf('GSK3B') < 0, 'GSK3B is not in B, so B + A does not gain it');

// A gene unique to the base is untouched; a shared one takes merged settings.
function recOf(res, gene) {
  return res.genes.filter(function (g) { return g.gene === gene; })[0];
}
var soleA = recOf(ab, 'GSK3B');
var fromV1 = v1.genes.filter(function (g) { return g.gene === 'GSK3B'; })[0];
eq(D.toTsv([soleA]), D.toTsv([fromV1]), 'a gene only A has passes through unchanged');
var sharedAB = recOf(ab, 'EPHA2');
var sharedUnion = recOf(u, 'EPHA2');
eq(D.toTsv([sharedAB]), D.toTsv([sharedUnion]),
  'a shared gene takes the same merged settings the union would give it');

// "first" on an overlap means the base panel wins, whichever side it is.
var baFirst = D.combine('overlapBA', [v1, v2], 'first');
var fromV2 = v2.genes.filter(function (g) { return g.gene === 'EPHA2'; })[0];
eq(D.toTsv([recOf(baFirst, 'EPHA2')]), D.toTsv([fromV2]),
  '"first" on B + A keeps B’s own settings');

// Fewer than two panels leaves B undefined, so B + A has no base.
eq(D.combine('overlapBA', [v1], 'permissive').genes.length, 0,
  'B + A with only one panel yields nothing');
var tri = D.combine('intersect', [v1, v2, core], 'permissive');
ok(tri.genes.length <= i.genes.length, 'three-way intersection is no larger than two-way');

console.log('\nvenn regions');

var rc2 = D.regionCounts([v1, v2]);
eq(rc2['0'], 5, 'two-panel Venn: genes only in 5.34');
eq(rc2['1'], 62, 'two-panel Venn: genes only in 2.0.0');
eq(rc2['0,1'], 469, 'two-panel Venn: genes in both');
eq(rc2['0'] + rc2['1'] + rc2['0,1'], 536, 'regions sum to the union');

var rc3 = D.regionCounts([v1, v2, haem]);
var sum3 = Object.keys(rc3).reduce(function (t, k) { return t + rc3[k]; }, 0);
eq(sum3, D.combine('union', [v1, v2, haem], 'permissive').genes.length,
  'three-panel regions sum to the union');
ok(Object.keys(rc3).every(function (k) { return k.split(',').length <= 3; }),
  'no region names more panels than there are');
eq(rc3['0,1,2'], D.combine('intersect', [v1, v2, haem], 'permissive').genes.length,
  'the centre region is the three-way intersection');

// Every region the diagram highlights must add up to what is exported.
[[v1, v2], [v1, v2, haem], [v2, haem, itcc]].forEach(function (panels) {
  var counts = D.regionCounts(panels);
  ['union', 'intersect', 'overlapAB', 'overlapBA'].forEach(function (op) {
    var shaded = Object.keys(counts).reduce(function (total, key) {
      var members = key.split(',').map(Number);
      return total + (D.regionIncluded(op, members, panels.length) ? counts[key] : 0);
    }, 0);
    var actual = D.combine(op, panels, 'permissive').genes.length;
    eq(shaded, actual, op + ' on ' + panels.length + ' panels: shaded regions match the export');
  });
});

eq(D.regionIncluded('intersect', [0], 2), false, 'intersect excludes a single-panel region');
eq(D.regionIncluded('intersect', [0, 1], 2), true, 'intersect includes the shared region');
eq(D.regionIncluded('overlapAB', [0], 2), true, 'A + B shades the A-only lobe');
eq(D.regionIncluded('overlapAB', [1], 2), false, 'A + B leaves the B-only lobe unshaded');
eq(D.regionIncluded('overlapAB', [0, 1], 2), true, 'A + B shades the shared lens');
eq(D.regionIncluded('overlapBA', [1], 2), true, 'B + A shades the B-only lobe');
eq(D.regionIncluded('overlapBA', [0], 2), false, 'B + A leaves the A-only lobe unshaded');
eq(D.regionIncluded('overlapAB', [1, 2], 3), false, 'A + B ignores a region A is not in');
eq(D.regionIncluded('overlapAB', [0, 2], 3), true, 'A + B shades any region A is in');
eq(D.regionIncluded('union', [0, 1, 2], 3), true, 'union includes everything');
eq(Object.keys(D.regionCounts([v2])).join('|'), '0', 'a single panel has one region');
eq(D.regionCounts([v2])['0'], 531, 'that region holds every gene');

} // end of the bundled-panel sections

console.log('\nmerge rules');

// The released Hartwig files carry only the 15 required columns, so the rules
// for the optional ones get purpose-built fixtures instead of riding on
// whatever the bundled panels happen to contain.
var DEFAULT_ROW = {
  gene: 'X', reportMissense: 'true', reportNonsense: 'true', reportSplice: 'true',
  reportDeletion: 'true', reportHetDeletion: 'false', reportLoh: 'false',
  hetDeletionThreshold: '0.6', reportDisruption: 'true', reportAmplification: 'false',
  amplificationRatio: '3', reportSomaticHotspot: 'true', likelihoodType: 'TSG',
  reportGermlineVariant: 'NONE', reportGermlineHotspot: 'NONE',
  reportGermlineDisruption: 'NONE', reportGermlineDeletion: 'NONE',
  reportGermlineAmplification: 'false', additionalReportedTranscripts: '',
  reportPGX: 'false', reportHighExpression: 'false', reportLowExpression: 'false',
  reportNovelSpliceJunction: 'false'
};

function fixture(id, rows) {
  var columns = EXPECTED_HEADER.split('\t');
  var lines = [EXPECTED_HEADER];
  rows.forEach(function (over) {
    var row = {};
    columns.forEach(function (c) { row[c] = DEFAULT_ROW[c]; });
    Object.keys(over).forEach(function (c) { row[c] = over[c]; });
    lines.push(columns.map(function (c) { return row[c]; }).join('\t'));
  });
  return D.makePanel(id, lines.join('\n') + '\n', id);
}

console.log('\nunified patch — context collapsing');
// This used to be asserted as "patch.length < a.genes + b.genes", which is
// true even when nothing collapses at all. Bound it by the number of changes
// instead: a change can pull in at most `context` lines either side.
var CTX = 3;
var plain = [];
for (var pi = 0; pi < 40; pi++) plain.push({ gene: 'G' + (pi < 10 ? '0' + pi : pi) });
function patchBody(changedIdx) {
  var left = fixture('left', plain);
  var right = fixture('right', plain.map(function (g, i) {
    return changedIdx.indexOf(i) >= 0 ? { gene: g.gene, reportAmplification: 'true' } : g;
  }));
  var out = D.unifiedDiff(left, right, CTX);
  return {
    rows: out.filter(function (l) { return l.t === '+' || l.t === '-' || l.t === ' '; }).length,
    hunks: out.filter(function (l) { return l.t === 'hunk'; }).length
  };
}
// One change at the start: itself (as - and +) plus CTX lines after it.
var one = patchBody([0]);
eq(one.rows, 2 + CTX, 'one change at the start emits itself plus its trailing context');
eq(one.hunks, 1, 'and forms a single hunk');
var mid = patchBody([20]);
eq(mid.rows, 2 + 2 * CTX, 'one change in the middle emits context on both sides');
eq(mid.hunks, 1, 'still one hunk');
// Far apart: two separate hunks, and nowhere near the whole file.
var far = patchBody([0, 30]);
eq(far.hunks, 2, 'two distant changes make two hunks');
ok(far.rows < plain.length / 2, 'and leave most of the file out', far.rows + ' of ' + plain.length);
// Close together: context overlaps, so they share a hunk.
eq(patchBody([10, 12]).hunks, 1, 'two changes within the context window share a hunk');

var mergeA = fixture('mergeA', [
  { gene: 'TP53', reportHetDeletion: 'false', hetDeletionThreshold: '0.6' },
  { gene: 'MET', likelihoodType: 'ONCO', reportAmplification: 'true',
    amplificationRatio: '3', additionalReportedTranscripts: 'ENST00000397752' },
  { gene: 'BRCA2', reportGermlineHotspot: 'WILDTYPE_LOST' }
]);
var mergeB = fixture('mergeB', [
  { gene: 'TP53', reportHetDeletion: 'true', hetDeletionThreshold: '0.8' },
  { gene: 'MET', likelihoodType: 'ONCO', reportAmplification: 'true',
    amplificationRatio: '2.5', additionalReportedTranscripts: '' },
  { gene: 'BRCA2', reportGermlineHotspot: 'VARIANT_NOT_LOST' }
]);

var mu = D.combine('union', [mergeA, mergeB], 'permissive');
function picked(res, gene) {
  return res.genes.filter(function (g) { return g.gene === gene; })[0];
}
var mTp53 = picked(mu, 'TP53');
eq(mTp53.reportHetDeletion, true, 'permissive union ORs reportHetDeletion');
eq(mTp53.hetDeletionThreshold, 0.8, 'permissive union takes the higher hetDeletionThreshold');
var mMet = picked(mu, 'MET');
eq(mMet.amplificationRatio, 2.5, 'permissive union takes the lower amplificationRatio');
eq(mMet.additionalReportedTranscripts.join(';'), 'ENST00000397752', 'transcript lists are unioned');
eq(picked(mu, 'BRCA2').reportGermlineHotspot, 'ANY', 'germline enum widens to the most permissive value');

eq(D.widenGermline(['NONE', 'VARIANT_NOT_LOST']), 'VARIANT_NOT_LOST', 'NONE + VARIANT_NOT_LOST -> VARIANT_NOT_LOST');
eq(D.widenGermline(['WILDTYPE_LOST', 'VARIANT_NOT_LOST']), 'ANY', 'incomparable germline settings widen to ANY');
eq(D.widenGermline(['ANY', 'NONE']), 'ANY', 'ANY absorbs NONE');

var first = D.combine('union', [mergeA, mergeB], 'first');
eq(picked(first, 'TP53').hetDeletionThreshold, 0.6, '"first" rule keeps panel A values');
var last = D.combine('union', [mergeA, mergeB], 'last');
eq(picked(last, 'TP53').hetDeletionThreshold, 0.8, '"last" rule keeps panel B values');

var ov = D.combine('union', [mergeA, mergeB], 'permissive', { TP53: mergeA.id });
eq(picked(ov, 'TP53').hetDeletionThreshold, 0.6, 'per-gene override forces that panel');

// A missing optional column must read back as the hmftools default, not as
// absent. Stated on a file written here rather than on a bundled panel, so
// the rule is pinned down whatever panels the repository happens to hold.
var minimal = D.makePanel('minimal',
  'gene\treportMissense\treportNonsense\treportSplice\treportDeletion\t' +
  'reportDisruption\treportAmplification\treportSomaticHotspot\tlikelihoodType\t' +
  'reportGermlineVariant\treportGermlineHotspot\treportGermlineDisruption\t' +
  'reportGermlineDeletion\tadditionalReportedTranscripts\treportPGX\n' +
  'TP53\ttrue\ttrue\ttrue\ttrue\ttrue\tfalse\ttrue\tTSG\t' +
  'NONE\tNONE\tNONE\tNONE\t\tfalse\n', 'minimal');
eq(minimal.issues.filter(function (x) { return x.level === 'error'; }).length, 0,
  'the 15 required columns alone are enough to load');
eq(minimal.genes[0].hetDeletionThreshold, 0.6, 'an omitted hetDeletionThreshold defaults to 0.6');
eq(minimal.genes[0].amplificationRatio, 3, 'an omitted amplificationRatio defaults to 3');
eq(minimal.genes[0].reportLoh, false, 'an omitted reportLoh defaults to false');
eq(minimal.genes[0].reportGermlineAmplification, false,
  'an omitted reportGermlineAmplification defaults to false');

// Conflict reporting, on the synthetic pair rather than on bundled panels:
// mergeA and mergeB disagree on several fields by construction.
var conflicted = D.combine('union', [mergeA, mergeB], 'permissive');
ok(conflicted.conflicts.length > 0, 'conflicting genes are reported');
ok(conflicted.conflicts.every(function (c) { return c.fields.length > 0; }),
  'every conflict names at least one field');

// A few realistic rows to mutate in the checks below. Built here rather than
// taken from a bundled panel, so these rules hold whatever genepanels/ holds.
var sample = fixture('sample', [
  { gene: 'TP53', likelihoodType: 'TSG' },
  { gene: 'KRAS', likelihoodType: 'ONCO', reportAmplification: 'true' },
  { gene: 'BRCA2', likelihoodType: 'TSG', reportGermlineVariant: 'ANY',
    reportGermlineHotspot: 'ANY', reportGermlineDisruption: 'ANY',
    reportGermlineDeletion: 'ANY' }
]);

console.log('\nconflict reporting');
// values is one entry per source record, in the sources' own order, so the
// UI can put a value under the panel it came from. It used to be the set of
// distinct values, which silently misattributed them whenever two panels
// agreed.
var cf1 = fixture('cf1', [{ gene: 'TP53', reportMissense: 'true' }]);
var cf2 = fixture('cf2', [{ gene: 'TP53', reportMissense: 'true' }]);
var cf3 = fixture('cf3', [{ gene: 'TP53', reportMissense: 'false' }]);
var threeWay = D.combine('union', [cf1, cf2, cf3], 'permissive').conflicts[0];
var mis = threeWay.fields.filter(function (f) { return f.field === 'reportMissense'; })[0];
eq(mis.values.length, threeWay.sourceIds.length,
  'one value per source panel, even where two of them agree');
eq(mis.values.join(','), 'true,true,false', 'and each value sits at its own panel\'s index');
eq(mis.distinct.join(','), 'true,false', 'distinct still says what the options were');
[cf1, cf2, cf3].forEach(function (p) {
  var k = threeWay.sourceIds.indexOf(p.id);
  eq(mis.values[k], String(p.genes[0].reportMissense),
    p.id + ' reads back its own value');
});

console.log('\nvalidation');
eq(D.validate(conflicted.genes).filter(function (x) { return x.level === 'error'; }).length, 0,
  'a union validates clean');
var bad = D.parseTsv('gene\tlikelihoodType\nFOO\tONCO\n');
ok(bad.issues.some(function (x) { return /Missing required column/.test(x.msg); }), 'missing required columns are errors');
var lower = D.parseTsv(D.toTsv(sample.genes).replace(/\tNONE\tNONE\tNONE\tNONE\t/, '\tNONE\tNONE\tNONE\tnone\t'));
ok(lower.issues.some(function (x) { return /must be upper case/.test(x.msg); }), 'lower-case reportGermlineDeletion is flagged (valueOf is case sensitive)');
var boolish = D.parseTsv(D.toTsv(sample.genes).replace('\ttrue\t', '\tTRUE\t'));
ok(boolish.issues.some(function (x) { return /Boolean.parseBoolean/.test(x.msg); }), 'non-canonical boolean literals are flagged');
var dup = D.parseTsv(D.toTsv(sample.genes) + D.toTsv(sample.genes).split('\n')[1] + '\n');
ok(dup.issues.some(function (x) { return /Duplicate gene/.test(x.msg); }), 'duplicate genes are flagged');

console.log('\npre-v5.32 compatibility');
var legacy = D.toTsv(sample.genes).split('\n');
var hdr = legacy[0].split('\t');
var gdIdx = hdr.indexOf('reportGermlineDisruption');
legacy = legacy.map(function (l, n) {
  if (n === 0 || !l) return l;
  var c = l.split('\t');
  c[gdIdx] = c[gdIdx] === 'ANY' ? 'true' : 'false';
  return c.join('\t');
}).join('\n');
var lp = D.parseTsv(legacy);
eq(lp.issues.filter(function (x) { return x.level === 'error'; }).length, 0, 'boolean reportGermlineDisruption parses without error');
ok(lp.genes.some(function (g) { return g.reportGermlineDisruption === 'ANY'; }), 'true maps to ANY');

console.log('\noptional columns');
var minimal = D.toTsv(sample.genes).split('\n');
var keep = ['gene', 'reportMissense', 'reportNonsense', 'reportSplice', 'reportDeletion', 'reportDisruption',
  'reportAmplification', 'reportSomaticHotspot', 'likelihoodType', 'reportGermlineVariant',
  'reportGermlineHotspot', 'reportGermlineDisruption', 'reportGermlineDeletion',
  'additionalReportedTranscripts', 'reportPGX'];
var idx = keep.map(function (k) { return minimal[0].split('\t').indexOf(k); });
var trimmed = minimal.filter(Boolean).map(function (l) {
  var c = l.split('\t');
  return idx.map(function (n) { return c[n]; }).join('\t');
}).join('\n');
var tp = D.parseTsv(trimmed);
eq(tp.issues.filter(function (x) { return x.level === 'error'; }).length, 0, 'a file with only the required columns parses');
eq(tp.genes[0].amplificationRatio, 3, 'amplificationRatio defaults to 3');
eq(tp.genes[0].hetDeletionThreshold, 0.6, 'hetDeletionThreshold defaults to 0.6');
eq(D.toTsv(tp.genes).split('\n')[0], EXPECTED_HEADER, 'export fills the optional columns back in');

// Metadata carriers, built here rather than borrowed from a bundled panel.
function withMeta(id, meta, genes) {
  return D.makePanel(id, D.toTsv(genes, { meta: meta, metaMode: 'columns' }), id);
}
var metaA = withMeta('metaA', {
  'panel.id': 'metaA', 'panel.version': '2.0.0',
  'panel.creator': 'Hartwig Medical Foundation',
  'panel.cancerType': 'adult_solid', 'panel.refGenome': 'GRCh38'
}, sample.genes);
var metaB = withMeta('metaB', {
  'panel.id': 'metaB', 'panel.version': '1.0.0', 'panel.creator': 'OncoCommons',
  'panel.cancerType': 'haematological', 'panel.refGenome': 'GRCh38'
}, mergeB.genes);

console.log('\npanel metadata — reading');

eq(metaA.metaMode, 'columns', 'metadata columns are detected');
eq(metaA.meta['panel.version'], '2.0.0', 'panel.version read from columns');
eq(metaA.meta['panel.cancerType'], 'adult_solid', 'panel.cancerType read from columns');
eq(metaA.meta['panel.creator'], 'Hartwig Medical Foundation', 'panel.creator read from columns');
eq(metaB.meta['panel.cancerType'], 'haematological', 'a panel declaring another cancer type reads it back');
eq(metaA.extraColumns.length, 0, 'metadata columns are not reported as unknown extra columns');
eq(metaA.issues.filter(function (x) { return x.level === 'error'; }).length, 0, 'metadata columns cause no errors');

console.log('\npanel metadata — writing');
var metaOut = D.toTsv(metaA.genes, { meta: metaA.meta, metaMode: 'columns' });
var back = D.parseTsv(metaOut);
eq(back.meta['panel.version'], '2.0.0', 'columns mode round trips panel.version');
eq(back.meta['panel.creator'], 'Hartwig Medical Foundation', 'columns mode round trips panel.creator');
eq(back.genes.length, metaA.genes.length, 'columns mode keeps every gene');
eq(back.issues.filter(function (x) { return x.level === 'error'; }).length, 0, 'columns mode output parses clean');
ok(metaOut.split('\n')[0].indexOf('\tpanelVersion\t') > 0, 'metadata columns come after the standard ones');
eq(metaOut.split('\n')[0].split('\t').slice(0, 23).join('\t'), EXPECTED_HEADER,
  'the first 23 columns are still exactly the standard header');

var commentOut = D.toTsv(metaA.genes, { meta: metaA.meta, metaMode: 'comment' });
ok(commentOut.indexOf('##' + D.FORMAT_KEY + '=' + D.FORMAT_VERSION) === 0, 'comment mode starts with the format marker');
ok(commentOut.indexOf('##panel.version=2.0.0') > 0, 'comment mode writes panel.version');
var cb = D.parseTsv(commentOut);
eq(cb.metaMode, 'comment', 'comment block is detected on read');
eq(cb.meta['panel.version'], '2.0.0', 'comment mode round trips panel.version');
eq(cb.genes.length, metaA.genes.length, 'comment mode keeps every gene');
ok(cb.issues.some(function (x) { return /DriverGeneFile.read\(\) does not skip them/.test(x.msg); }),
  'comment mode warns that hmftools cannot read it');
eq(cb.issues.filter(function (x) { return x.level === 'error'; }).length, 0, 'comment mode is otherwise clean');

eq(D.toTsv(metaA.genes, { meta: {}, metaMode: 'columns' }).split('\n')[0], EXPECTED_HEADER,
  'empty metadata adds no columns');
eq(D.toTsv(metaA.genes, { meta: metaA.meta, metaMode: 'none' }).split('\n')[0], EXPECTED_HEADER,
  '"none" mode writes no metadata');

console.log('\npanel metadata — validation');
function metaErrs(m) { return D.validateMeta(m).filter(function (x) { return x.level === 'error'; }); }
function metaWarns(m) { return D.validateMeta(m).filter(function (x) { return x.level === 'warn'; }); }
eq(metaErrs(metaA.meta).length, 0, 'a complete metadata set validates clean');
eq(metaErrs({ 'panel.cancerType': 'lung' }).length, 1, 'an unknown cancer type is an error');
eq(metaErrs({ 'panel.cancerType': 'adult_solid' }).length, 0, 'adult_solid is accepted');
eq(metaErrs({ 'panel.cancerType': 'haematological' }).length, 0, 'haematological is accepted');
eq(metaErrs({ 'panel.cancerType': 'paediatric' }).length, 0, 'paediatric is accepted');
eq(metaErrs({ 'panel.cancerType': 'adult_solid, paediatric' }).length, 0, 'a comma-separated list is accepted');
eq(metaErrs({ 'panel.creator': 'a\tb' }).length, 1, 'a tab in a metadata value is an error');
eq(metaWarns({ 'panel.version': 'v1.4.0' }).length, 0, 'a git-tag-shaped version is accepted');
eq(metaWarns({ 'panel.version': 'latest' }).length, 1, 'a non-tag version is a warning');
eq(metaWarns({ 'panel.created': '30-11-2026' }).length, 1, 'a non-ISO date is a warning');
ok(D.parseTsv('##panel.nonsense=1\n' + D.toTsv(sample.genes)).issues
  .some(function (x) { return /Unknown metadata key/.test(x.msg); }), 'an unknown metadata key is flagged');

console.log('\nreference assembly naming');
eq(D.REF_GENOMES.join(','), 'GRCh37,GRCh38', 'canonical names are the GRC ones');
eq(metaA.meta['panel.refGenome'], 'GRCh38', 'a declared refGenome reads back');
eq(D.normaliseRefGenome('GRCh38').value, 'GRCh38', 'GRCh38 is canonical');
eq(D.normaliseRefGenome('GRCh38').legacy, false, 'GRCh38 is not flagged as legacy');
eq(D.normaliseRefGenome('GRCh37').value, 'GRCh37', 'GRCh37 is canonical');
['V38', 'v38', '38', 'HG38', 'hg38', 'grch38'].forEach(function (alias) {
  var n = D.normaliseRefGenome(alias);
  ok(n && n.value === 'GRCh38' && n.legacy, '"' + alias + '" normalises to GRCh38 as legacy');
});
['V37', '37', 'HG37'].forEach(function (alias) {
  var n = D.normaliseRefGenome(alias);
  ok(n && n.value === 'GRCh37' && n.legacy, '"' + alias + '" normalises to GRCh37 as legacy');
});
eq(D.normaliseRefGenome('hg19'), null, 'hg19 is not accepted as a GRCh37 alias');
eq(D.normaliseRefGenome('GRCh38.p14'), null, 'a patch-level name is not accepted');
eq(D.normaliseRefGenome(''), null, 'an empty value is not an assembly');
eq(D.normaliseRefGenome(undefined), null, 'a missing value is not an assembly');

// A panel written with the hmftools name is read, rewritten and flagged.
var legacyTsv = D.toTsv(metaA.genes, {
  meta: Object.assign({}, metaA.meta, { 'panel.refGenome': 'V38' }), metaMode: 'columns'
});
var legacyPanel = D.parseTsv(legacyTsv);
eq(legacyPanel.meta['panel.refGenome'], 'GRCh38', 'a legacy V38 panel is rewritten on read');
ok(legacyPanel.issues.some(function (x) { return /canonical name is the Genome Reference Consortium one/.test(x.msg); }),
  'the rewrite is reported as a warning');
eq(legacyPanel.issues.filter(function (x) { return x.level === 'error'; }).length, 0,
  'a legacy name is not an error in the app');
eq(D.parseTsv(D.toTsv(legacyPanel.genes, { meta: legacyPanel.meta, metaMode: 'columns' }))
    .meta['panel.refGenome'], 'GRCh38', 're-export carries the canonical name');

eq(metaErrs({ 'panel.refGenome': 'GRCh38' }).length, 0, 'GRCh38 validates clean');
eq(metaWarns({ 'panel.refGenome': 'GRCh38' }).length, 0, 'GRCh38 raises no warning');
eq(metaWarns({ 'panel.refGenome': 'V38' }).length, 1, 'a legacy name is a warning');
eq(metaErrs({ 'panel.refGenome': 'V38' }).length, 0, 'a legacy name does not block export');
eq(metaErrs({ 'panel.refGenome': 'GRCh39' }).length, 1, 'an unrecognised assembly is an error');
eq(metaErrs({ 'panel.refGenome': 'hg19' }).length, 1, 'hg19 is an error, not silently mapped');

console.log('\npanel metadata — derived on merge');
var dm = D.deriveMeta('union', [metaA, metaB], {});
ok(/metaA@2\.0\.0 ∪ metaB@1\.0\.0/.test(dm['panel.derivedFrom']),
  'derivedFrom names both sources with their versions', dm['panel.derivedFrom']);
eq(dm['panel.refGenome'], 'GRCh38', 'refGenome is inherited when every source agrees');
eq(D.deriveMeta('union', [metaA, metaA], {})['panel.cancerType'], 'adult_solid',
  'cancerType is inherited when every source agrees');
eq(D.deriveMeta('union', [metaA, metaB], {})['panel.cancerType'], undefined,
  'cancerType is NOT inherited when sources disagree');
ok(/^\d{4}-\d{2}-\d{2}$/.test(dm['panel.created']), 'created defaults to today');
eq(D.deriveMeta('union', [metaA, metaB], { 'panel.version': 'v3.0.0' })['panel.version'], 'v3.0.0',
  'a user-set version is kept');
eq(D.deriveMeta('union', [metaA, metaB], { 'panel.derivedFrom': 'hand written' })['panel.derivedFrom'], 'hand written',
  'a user-set derivedFrom is not overwritten');

console.log('\noncoanalyser spec version');

eq(D.SPEC_VERSION, '3.0.0', 'the writer claims the newest release it knows');

if (BUNDLED) {
// The bundled panels each record the release they were published in.
eq(v1.meta['panel.oncoanalyser'], '1.0.0', 'the 5.34 panel records oncoanalyser 1.0.0');
eq(core.meta['panel.oncoanalyser'], '2.3.0', 'the 2.3.0 panel records oncoanalyser 2.3.0');
eq(v3.meta['panel.oncoanalyser'], '3.0.0', 'the 3.0.0 panel records oncoanalyser 3.0.0');
}

eq(D.compareVersions('2.3.0', '2.3.0'), 0, 'equal versions compare equal');
eq(D.compareVersions('1.0.0', '2.3.0'), -1, 'an older version sorts first');
eq(D.compareVersions('2.10.0', '2.9.0'), 1, 'version parts compare numerically, not as text');
eq(D.compareVersions('v2.3.0', '2.3.0'), 0, 'a leading v is ignored');

if (BUNDLED) {
// Merging never inherits the sources' spec version: the file written is in
// this writer's layout, so that is what it must claim.
var mixedMeta = D.deriveMeta('union', [v1, core], {});
eq(mixedMeta['panel.oncoanalyser'], D.SPEC_VERSION,
  'an export stamps the current spec even when every source is older');
eq(D.deriveMeta('union', [v1], { 'panel.oncoanalyser': '9.9.9' })['panel.oncoanalyser'], '9.9.9',
  'a user-set oncoanalyser version is kept');

// Whatever the inputs' layout, the export is the full canonical column set in
// DriverGeneFile.Columns order.
var mixed = D.combine('union', [v1, core], 'permissive');
var mixedOut = D.toTsv(mixed.genes, { meta: mixedMeta, metaMode: 'columns' });
eq(mixedOut.split('\n')[0].split('\t').slice(0, 23).join('\t'), EXPECTED_HEADER,
  'merging panels from different spec versions still writes the current layout');
var mixedBack = D.makePanel('rt', mixedOut, 'rt');
eq(mixedBack.issues.filter(function (x) { return x.level === 'error'; }).length, 0,
  'that export re-imports with no errors');
eq(mixedBack.meta['panel.oncoanalyser'], D.SPEC_VERSION, 'and carries the spec version back');

// Comparing across a column-set change: a column 2.3.0 does not have reads
// as its default, so it shows up as a difference. Only six genes actually
// changed in a column both releases carry.
var across = D.diff(core, v3);
var coreHeader = core.raw.split('\n')[0].split('\t');
var sharedChanged = across.rows.filter(function (r) {
  return r.status === 'modified' && r.fields.some(function (f) {
    return coreHeader.indexOf(f.field) >= 0;
  });
});
eq(sharedChanged.length, 6, '2.3.0 -> 3.0.0 changes six genes in shared columns');
eq(sharedChanged.map(function (r) { return r.gene; }).sort().join(' '),
  'CCND2 CCND3 CTNNA1 EGFR KRAS MET', 'and names them');
ok(across.counts.modified > sharedChanged.length,
  'the rest of the modified rows are columns 2.3.0 never had');

var mergedAcross = D.combine('union', [core, v3], 'permissive');
var acrossOut = D.toTsv(mergedAcross.genes,
  { meta: D.deriveMeta('union', [core, v3], {}), metaMode: 'columns' });
eq(acrossOut.split('\n')[0].split('\t').slice(0, 23).join('\t'), EXPECTED_HEADER,
  'merging a 15-column release with a 22-column one writes all 23');

} // end of the panel-specific spec-version checks

var ahead = D.validateMeta({ 'panel.oncoanalyser': '99.0.0' });
ok(ahead.some(function (x) { return /newer than/.test(x.msg); }),
  'a spec version newer than this app knows is flagged');
eq(D.validateMeta({ 'panel.oncoanalyser': D.SPEC_VERSION }).length, 0,
  'the current spec version is accepted silently');

console.log('\nmetadata survives a set operation end to end');
if (BUNDLED) {
var merged = D.combine('union', [v1, v2], 'permissive');
var mergedTsv = D.toTsv(merged.genes, { meta: D.deriveMeta('union', [v1, v2], {}), metaMode: 'columns' });
var reread = D.parseTsv(mergedTsv);
eq(reread.genes.length, 536, 'merged export keeps all 536 genes');
eq(reread.meta['panel.refGenome'], 'GRCh38', 'merged export carries the inherited refGenome');
ok(reread.meta['panel.derivedFrom'].indexOf('∪') > 0, 'merged export records its provenance');
eq(reread.issues.filter(function (x) { return x.level === 'error'; }).length, 0, 'merged export parses clean');
} // end of the bundled-panel end-to-end check

console.log('\n' + passes + ' passed, ' + fails + ' failed'
  + (skipped ? ', ' + skipped + ' section group skipped' : '') + '\n');
process.exit(fails ? 1 : 0);
