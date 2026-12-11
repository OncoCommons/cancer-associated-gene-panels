/*
 * Conformance tests for whatever is in genepanels/.  Run:
 *   node scripts/test-panels.js
 *
 * Nothing here names a panel. Every check is a property that must hold for
 * any panel in the repository, so a panel added by dropping a file in is
 * covered on arrival and a panel removed takes its checks with it. The
 * number of assertions scales with the number of panels; the code does not.
 *
 * scripts/test-panel.js is the other half: the behaviour of panel.js itself,
 * on fixtures built in the test file.
 */
var fs = require('fs');
var path = require('path');
var D = require(path.join(__dirname, '..', 'panel.js'));

var ROOT = path.join(__dirname, '..', 'genepanels');
var SUFFIX = '.DriverGenePanel.tsv';
var fails = 0, passes = 0;

function ok(cond, label, detail) {
  if (cond) { passes++; console.log('  ok   ' + label); }
  else { fails++; console.log('  FAIL ' + label + (detail ? '  -> ' + detail : '')); }
}
function eq(a, b, label) { ok(a === b, label, JSON.stringify(a) + ' !== ' + JSON.stringify(b)); }

function walk(dir, out) {
  out = out || [];
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    var full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.name.endsWith(SUFFIX)) out.push(full);
  });
  return out;
}

var files = walk(ROOT).sort();
var rel = function (f) { return path.relative(ROOT, f).split(path.sep).join('/'); };

console.log('\ndiscovery');
ok(files.length > 0, 'genepanels/ holds at least one panel', 'found none');
console.log('       ' + files.length + ' panel(s): ' + files.map(rel).join(', '));

var manifestPath = path.join(ROOT, 'manifest.json');
ok(fs.existsSync(manifestPath), 'manifest.json exists');
var manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
var byFile = {};
(manifest.panels || []).forEach(function (p) { byFile[p.file] = p; });

eq(manifest.panels.length, files.length,
  'the manifest lists exactly the panels on disk');

// Known column names: the canonical gene columns plus the metadata columns.
var CANONICAL = D.COLUMNS.map(function (c) { return c.name; });
var META_COLUMNS = D.META_KEYS.map(function (m) { return m.column; });
var CANONICAL_HEADER = D.toTsv([]).trim();

var seenIds = {};

files.forEach(function (file) {
  var name = rel(file);
  var text = fs.readFileSync(file, 'utf8');
  var panel = D.makePanel(name, text, name);
  var meta = panel.meta || {};
  var segments = name.split('/');

  console.log('\n' + name);

  // --- it loads -----------------------------------------------------------
  var errs = panel.issues.filter(function (i) { return i.level === 'error'; });
  ok(errs.length === 0, 'parses with no errors',
    errs.map(function (e) { return e.msg; }).join('; '));
  ok(panel.genes.length > 0, 'has at least one gene');

  // --- it says who it is --------------------------------------------------
  ['panel.id', 'panel.version', 'panel.creator', 'panel.cancerType'].forEach(function (k) {
    ok(!!meta[k], 'carries ' + k);
  });
  ok(!seenIds[meta['panel.id']], 'its panel.id is unique in the repository',
    'duplicate: ' + meta['panel.id']);
  seenIds[meta['panel.id']] = name;

  // The manifest is derived from these, so a panel that does not state its
  // own name would be listed under its id instead -- allowed, but worth
  // knowing, so it is checked rather than assumed.
  ok(!!(meta['panel.name'] || meta['panel.id']), 'has something to be called');

  // --- it is filed where it says it belongs -------------------------------
  if (segments.length > 1) {
    var declared = (meta['panel.cancerType'] || '').split(',').map(function (s) { return s.trim(); });
    ok(declared.indexOf(segments[0]) >= 0,
      'its folder "' + segments[0] + '" is one of its declared cancer types',
      meta['panel.cancerType']);
    ok(segments.length <= 3, 'is at most <group>/<vendor>/<panel>.tsv');
  }

  // --- its columns are ones the reader knows ------------------------------
  var header = text.split('\n')[0].split('\t').map(function (h) { return h.trim(); });
  var unknown = header.filter(function (h) {
    return CANONICAL.indexOf(h) < 0 && META_COLUMNS.indexOf(h) < 0;
  });
  eq(unknown.length, 0, 'every column is canonical or known metadata',
    unknown.join(', '));
  eq(header[0], 'gene', 'the first column is gene');

  // --- its genes are usable -----------------------------------------------
  var names = panel.genes.map(function (g) { return g.gene; });
  eq(new Set(names).size, names.length, 'gene names are unique');
  ok(names.every(function (n) { return n && !/\s/.test(n); }),
    'no gene name is empty or holds whitespace');

  // --- it survives a round trip through the writer ------------------------
  var out = D.toTsv(panel.genes, { meta: meta, metaMode: 'columns' });
  eq(out.split('\n')[0].split('\t').slice(0, CANONICAL.length).join('\t'), CANONICAL_HEADER,
    'an export of it is written in DriverGeneFile.Columns order');
  var back = D.makePanel('rt', out, 'rt');
  eq(back.issues.filter(function (i) { return i.level === 'error'; }).length, 0,
    'that export re-imports with no errors');
  eq(back.genes.length, panel.genes.length, 'and keeps every gene');
  eq(back.genes.map(function (g) { return g.gene; }).join(','), names.join(','),
    'and keeps them in the same order');
  ok(out.indexOf('\tTRUE\t') < 0 && out.indexOf('\tFALSE\t') < 0,
    'and is written with lower-case booleans whatever the source used');

  // --- it does not claim a spec this app cannot write ---------------------
  var spec = meta['panel.oncoanalyser'];
  if (spec) {
    ok(D.compareVersions(spec, D.SPEC_VERSION) <= 0,
      'its oncoanalyser version is one this app can write (' + spec + ')');
  }

  // --- the manifest agrees with the file ----------------------------------
  var entry = byFile[name];
  ok(!!entry, 'is listed in manifest.json');
  if (entry) {
    eq(entry.id, meta['panel.id'], 'manifest id matches panelId');
    eq(entry.genes, panel.genes.length, 'manifest gene count matches the file');
    eq(entry.version, meta['panel.version'] || '', 'manifest version matches panelVersion');
    if (segments.length > 1) eq(entry.group, segments[0], 'manifest group matches the folder');
    if (segments.length > 2) eq(entry.vendor, segments[1], 'manifest vendor matches the folder');
    eq(entry.name, meta['panel.name'] || meta['panel.id'],
      'manifest name is the one the file asks for');
  }
});

// --- every pair must compare and merge --------------------------------------
// This is where a new panel earns its coverage of the diff and set-operation
// paths without anyone writing a test for it.
console.log('\nevery pair compares and merges');
var panels = files.map(function (f) { return D.makePanel(rel(f), fs.readFileSync(f, 'utf8'), rel(f)); });
var pairs = 0;

for (var i = 0; i < panels.length; i++) {
  for (var j = i + 1; j < panels.length; j++) {
    var a = panels[i], b = panels[j];
    var label = a.name + ' vs ' + b.name;
    var d = D.diff(a, b);
    var counts = d.counts;
    var total = counts.added + counts.removed + counts.modified + counts.same;
    var union = D.combine('union', [a, b], 'permissive').genes.length;
    var inter = D.combine('intersect', [a, b], 'permissive').genes.length;

    // Every gene of either panel lands in exactly one bucket, and the set
    // operations agree with the diff about how big the overlap is.
    var allOk = total === union
      && inter === counts.same + counts.modified
      && union === a.genes.length + b.genes.length - inter
      && D.combine('overlapAB', [a, b], 'permissive').genes.length === a.genes.length
      && D.combine('overlapBA', [a, b], 'permissive').genes.length === b.genes.length;
    ok(allOk, label + ': diff and set operations agree',
      'rows ' + total + ' union ' + union + ' intersect ' + inter);

    // Whatever their column sets, the merge writes the current layout and
    // re-imports cleanly.
    var merged = D.toTsv(D.combine('union', [a, b], 'permissive').genes,
      { meta: D.deriveMeta('union', [a, b], {}), metaMode: 'columns' });
    var reread = D.makePanel('m', merged, 'm');
    ok(reread.issues.filter(function (x) { return x.level === 'error'; }).length === 0
      && reread.genes.length === union,
      label + ': their union exports and re-imports cleanly');
    pairs++;
  }
}
console.log('       ' + pairs + ' pair(s) checked');

console.log('\n' + passes + ' passed, ' + fails + ' failed\n');
process.exit(fails ? 1 : 0);
