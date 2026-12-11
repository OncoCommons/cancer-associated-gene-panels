#!/usr/bin/env node
/*
 * Write schema/columns.json from panel.js.
 *
 * The DriverGenePanel column set was written out twice -- 23 rows in
 * panel.js and the same 23 in validate_panels.py, in the same order, plus
 * SPEC_VERSION, the metadata key table, the cancer types and the reference
 * genomes. They agreed, and nothing kept them agreeing: adding a column
 * meant remembering a file in another language, and the failure mode was a
 * validator that silently stopped checking a column the app had started
 * writing.
 *
 * panel.js is the source, because it is the thing that writes the files and
 * because it carries the per-column detail (defaults, merge rules) the
 * Python side does not need. This dumps what the two have in common into
 * schema/columns.json, which is committed, and validate_panels.py reads
 * that. CI regenerates it and fails if the committed copy has drifted, so
 * the duplication that is left is one generated file rather than a second
 * declaration somebody has to remember.
 *
 *     node scripts/dump-schema.js            # write schema/columns.json
 *     node scripts/dump-schema.js --check    # CI: is the committed copy current?
 *
 * Exit 0 when written or current, 1 when --check finds it stale.
 */
'use strict';

var fs = require('fs');
var path = require('path');

var ROOT = path.dirname(__dirname);
var OUT = path.join(ROOT, 'schema', 'columns.json');
var DGP = require(path.join(ROOT, 'panel.js'));

function build() {
  return {
    schema: 'driver-gene-panel-columns/v1',
    description: 'Generated from panel.js by scripts/dump-schema.js. Do not edit ' +
      'by hand: change panel.js and re-run. scripts/validate_panels.py reads this ' +
      'file so that the column set is declared once.',
    specVersion: DGP.SPEC_VERSION,
    formatKey: DGP.FORMAT_KEY,
    formatVersion: DGP.FORMAT_VERSION,
    categories: DGP.CATEGORIES,
    germline: DGP.GERMLINE,
    cancerTypes: DGP.CANCER_TYPES,
    refGenomes: DGP.REF_GENOMES,
    // key is what a '##key=value' line says, column is the equivalent column
    // header. Both carriers are legal, so both tools need both names.
    // `required` is the house rule -- what a panel committed here must
    // declare. validate_panels.py and test-panels.js each used to carry
    // their own copy of that subset.
    metaKeys: DGP.META_KEYS.map(function (m) {
      var out = { key: m.key, column: m.column };
      if (m.required) out.required = true;
      return out;
    }),
    // Legacy assembly spellings hmftools' RefGenomeVersion accepts. The app
    // warns on one and the validator errors on it -- a deliberate split, the
    // app reading other people's files and the validator guarding this
    // repository's -- but the table itself must not drift between them.
    refGenomeAliases: DGP.REF_GENOME_ALIASES,
    // Order is the order a file is written in, so it is part of the contract
    // and not an implementation detail. lenientCase and allowsBoolean are
    // per-column leniencies the validator has to honour to agree with the app.
    columns: DGP.COLUMNS.map(function (c) {
      var out = { name: c.name, type: c.type, required: !!c.required };
      if (c.lenientCase) out.lenientCase = true;
      if (c.allowsBoolean) out.allowsBoolean = true;
      return out;
    })
  };
}

function render(obj) {
  return JSON.stringify(obj, null, 2) + '\n';
}

function main() {
  var check = process.argv.indexOf('--check') >= 0;
  var text = render(build());
  var current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';

  if (check) {
    if (current === text) {
      console.log('schema/columns.json is current (' + build().columns.length + ' column(s))');
      return 0;
    }
    console.error('schema/columns.json is out of date. Run: node scripts/dump-schema.js');
    return 1;
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, text);
  console.log('wrote schema/columns.json (' + build().columns.length + ' column(s))');
  return 0;
}

process.exit(main());
