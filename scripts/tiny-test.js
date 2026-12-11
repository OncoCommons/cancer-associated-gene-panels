/*
 * The plumbing the two node suites share: an assertion harness and the two
 * questions both of them ask about genepanels/.
 *
 * It was duplicated — `ok` and `eq` byte-identical in both files, plus two
 * different walkers over the same tree (an iterative stack search for one
 * filename, a recursive collector of everything) and two closing summary
 * lines that had already drifted: one printed "N passed, M failed, K section
 * group skipped" and the other "N passed, M failed".
 *
 * No dependency and no runner. Each suite stays a plain script you run with
 * `node scripts/test-panel.js`; this is just the part that is the same.
 */
'use strict';

var fs = require('fs');
var path = require('path');

var PANELS = path.join(__dirname, '..', 'genepanels');
var SUFFIX = '.DriverGenePanel.tsv';

/**
 * A counting assertion harness.
 *
 * Returns { ok, eq, skip, done }. `done()` prints the summary and exits
 * non-zero if anything failed, so a suite's last line is `t.done()`.
 */
function harness() {
  var passes = 0, fails = 0, skipped = 0;

  function ok(cond, label, detail) {
    if (cond) { passes++; console.log('  ok   ' + label); }
    else { fails++; console.log('  FAIL ' + label + (detail ? '  -> ' + detail : '')); }
  }

  function eq(a, b, label) {
    ok(a === b, label, JSON.stringify(a) + ' !== ' + JSON.stringify(b));
  }

  /** Record that a group of assertions did not run, and say why. */
  function skip(why) {
    skipped++;
    console.log('  skip ' + why);
  }

  function done() {
    console.log('\n' + passes + ' passed, ' + fails + ' failed'
      + (skipped ? ', ' + skipped + ' skipped' : '') + '\n');
    process.exit(fails ? 1 : 0);
  }

  return { ok: ok, eq: eq, skip: skip, done: done };
}

/** Every panel file under genepanels/, group folders included, sorted. */
function panelFiles(root) {
  var out = [];
  (function walk(dir) {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
      var full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.slice(-SUFFIX.length) === SUFFIX) out.push(full);
    });
  })(root || PANELS);
  return out.sort();
}

/** One panel by file name, wherever it sits. Throws if it is not there. */
function findPanel(file, root) {
  var hit = panelFiles(root).filter(function (f) {
    return path.basename(f) === file;
  })[0];
  if (!hit) throw new Error('no such panel: ' + file);
  return hit;
}

/** A panel path as the repository refers to it: relative, forward slashes. */
function relative(file, root) {
  return path.relative(root || PANELS, file).split(path.sep).join('/');
}

module.exports = {
  harness: harness,
  panelFiles: panelFiles,
  findPanel: findPanel,
  relative: relative,
  PANELS: PANELS,
  SUFFIX: SUFFIX
};
