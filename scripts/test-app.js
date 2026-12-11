/*
 * Smoke tests for the app layer.  Run: node scripts/test-app.js
 *
 * panel.js has had two suites and app.js none, because it needs a browser.
 * It needs less of one than that suggests: scripts/dom-stub.js is enough to
 * load every app file and call every render function, which is what catches
 * the failure the split into seven files made possible — a helper that moved
 * to another file and was never exported, or one called before the file that
 * defines it has run. Those fail silently in a browser (one dead tab) and
 * loudly here.
 *
 * This is not a UI test. Nothing here knows what the page looks like. It
 * asserts that the code runs, that the renderers put something in the
 * element they own, and that they survive the states the app actually
 * reaches: nothing loaded, one panel, two panels, an evidence index.
 */
'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');
var T = require(path.join(__dirname, 'tiny-test.js'));
var stub = require(path.join(__dirname, 'dom-stub.js'));

var t = T.harness();
var ok = t.ok, eq = t.eq;
var ROOT = path.join(__dirname, '..');

/** The <script> tags in index.html, in order, as the browser would run them. */
function appScripts() {
  var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  var out = [], re = /<script src="([^"]+)"><\/script>/g, m;
  while ((m = re.exec(html)) !== null) out.push(m[1]);
  return out;
}

/** The element ids index.html declares, which the app looks up by name. */
function declaredIds() {
  var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  var out = [], re = /id="([A-Za-z0-9_-]+)"/g, m;
  while ((m = re.exec(html)) !== null) if (out.indexOf(m[1]) < 0) out.push(m[1]);
  return out;
}

/** Load every app script into one context, the way the page does. */
function boot() {
  var doc = stub.makeDocument();
  declaredIds().forEach(function (id) { doc.provide(id); });

  var win = stub.makeWindow(doc);
  var sandbox = win;
  sandbox.console = console;
  sandbox.module = undefined;
  vm.createContext(sandbox);

  var loaded = [];
  appScripts().forEach(function (src) {
    var file = path.join(ROOT, src);
    if (!fs.existsSync(file)) throw new Error('index.html loads a missing file: ' + src);
    vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: src });
    loaded.push(src);
  });
  return { win: win, doc: doc, loaded: loaded };
}

console.log('\nloading');
var app = null;
try {
  app = boot();
  ok(true, 'every script in index.html loads without throwing');
  console.log('       ' + app.loaded.join(', '));
} catch (e) {
  ok(false, 'every script in index.html loads without throwing', e.message);
  t.done();
}

ok(!!app.win.DGP, 'panel.js published window.DGP');

/* The app's own namespace. A single-file app.js has none, and that is a
   legitimate shape; when it is split, every renderer the other files call
   has to be on it, so the tests below ask the namespace when there is one
   and fall back to the window when there is not. */
var A = app.win.APP || app.win;

console.log('\nrenderers');
var RENDERERS = ['renderRepoList', 'renderLoaded', 'renderPanelBar', 'renderOverview',
                 'renderCompare', 'renderExport', 'renderReview', 'renderAll'];
var missing = RENDERERS.filter(function (n) { return typeof A[n] !== 'function'; });
ok(missing.length === 0,
   'every renderer is reachable across files', 'not exported: ' + missing.join(', '));

/* With nothing loaded, which is the state the page opens in. Each of these
   would throw on a cross-file reference that was never exported. */
RENDERERS.forEach(function (name) {
  if (typeof A[name] !== 'function') return;
  var threw = null;
  try { A[name](); } catch (e) { threw = e; }
  ok(!threw, name + '() runs with nothing loaded', threw && (threw.message + '\n' + threw.stack.split('\n')[1]));
});

console.log('\nwith panels loaded');
var D = app.win.DGP;
var tsv = [
  'gene\treportMissense\treportNonsense\treportSplice\treportDeletion\treportDisruption\t'
    + 'reportAmplification\treportSomaticHotspot\tlikelihoodType\treportGermlineVariant\t'
    + 'reportGermlineHotspot\treportGermlineDisruption\treportGermlineDeletion\t'
    + 'additionalReportedTranscripts\treportPGX',
  'TP53\ttrue\ttrue\ttrue\ttrue\tfalse\tfalse\ttrue\tTSG\tANY\tANY\tANY\tANY\t\tfalse',
  'KRAS\ttrue\tfalse\tfalse\tfalse\tfalse\ttrue\ttrue\tONCO\tNONE\tNONE\tNONE\tNONE\t\tfalse'
].join('\n') + '\n';

var state = A.state;
ok(!!state, 'the shared state object is reachable');

if (state) {
  state.panels = [D.makePanel('alpha', tsv, 'alpha.tsv'), D.makePanel('beta', tsv, 'beta.tsv')];
  state.panels[0].selected = true;
  state.panels[1].selected = true;
  state.sideA = state.panels[0].id !== undefined ? state.panels[0].id : 0;
  state.sideB = state.panels[1].id !== undefined ? state.panels[1].id : 1;

  RENDERERS.forEach(function (name) {
    if (typeof A[name] !== 'function') return;
    var threw = null;
    try { A[name](); } catch (e) { threw = e; }
    ok(!threw, name + '() runs with two panels loaded',
       threw && (threw.message + '\n' + threw.stack.split('\n')[1]));
  });

  console.log('\nwith an evidence index');
  var indexPath = path.join(ROOT, 'evidence', 'index.json');
  if (!fs.existsSync(indexPath)) {
    t.skip('no evidence/index.json — run scripts/build_evidence_index.py');
  } else {
    state.evidence = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
    var threw = null;
    try { A.renderReview(); } catch (e) { threw = e; }
    ok(!threw, 'renderReview() runs against the real index',
       threw && (threw.message + '\n' + threw.stack.split('\n')[1]));

    /* 1.2 and 1.6: the app must take its labels from the index rather than
       from its own copies, so a resource renamed in the vocabulary shows the
       new name without an app change. */
    if (typeof A.resourceLabel === 'function') {
      var first = state.evidence.resources && state.evidence.resources[0];
      if (first) {
        eq(A.resourceLabel(first.id), first.label,
           'resource labels come from the index, not a literal');
      }
    }
    if (typeof A.verdictLabel === 'function' && state.evidence.verdictLabels) {
      eq(A.verdictLabel('mixed-signals'), state.evidence.verdictLabels['mixed-signals'],
         'verdict labels come from the index, not a literal');
    }
    eq(A.verdictLabel ? A.verdictLabel('no-such-verdict') : 'no-such-verdict',
       'no-such-verdict', 'an unknown verdict falls back to its raw key');
  }

  console.log('\nthe panels each renderer owns');
  [['renderOverview', 'overview-body'], ['renderCompare', 'compare-body'],
   ['renderExport', 'export-body'], ['renderReview', 'review-body'],
   ['renderRepoList', 'repo-list'], ['renderLoaded', 'loaded-list']].forEach(function (pair) {
    if (typeof A[pair[0]] !== 'function') return;
    var host = app.doc.getElementById(pair[1]);
    if (!host) { ok(false, pair[0] + ' has its element, ' + pair[1]); return; }
    try { A[pair[0]](); } catch (e) { /* already reported above */ }
    ok(host.childNodes.length > 0 || host.textContent.length > 0,
       pair[0] + '() puts something in #' + pair[1]);
  });
}

t.done();
