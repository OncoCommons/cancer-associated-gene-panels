/*
 * panel.js — Driver Gene Panel model: parse, validate, diff, set operations, serialise.
 *
 * Pure logic, no DOM. Mirrors
 * hmftools/hmf-common/src/main/java/com/hartwig/hmftools/common/driver/panel/DriverGeneFile.java
 * so that anything exported here is readable by DriverGeneFile.read().
 *
 * Usable both as a browser global (window.DGP) and as a CommonJS module (for tests).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DGP = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ------------------------------------------------------------------ schema */

  // Order matches DriverGeneFile.Columns — this is the order we write.
  var COLUMNS = [
    { name: 'gene',                          type: 'string',   required: true,  def: '' },
    { name: 'reportMissense',                type: 'bool',     required: true,  def: false },
    { name: 'reportNonsense',                type: 'bool',     required: true,  def: false },
    { name: 'reportSplice',                  type: 'bool',     required: true,  def: false },
    { name: 'reportDeletion',                type: 'bool',     required: true,  def: false },
    { name: 'reportHetDeletion',             type: 'bool',     required: false, def: false },
    { name: 'reportLoh',                     type: 'bool',     required: false, def: false },
    { name: 'hetDeletionThreshold',          type: 'number',   required: false, def: 0.6, merge: 'max' },
    { name: 'reportDisruption',              type: 'bool',     required: true,  def: false },
    { name: 'reportAmplification',           type: 'bool',     required: true,  def: false },
    { name: 'amplificationRatio',            type: 'number',   required: false, def: 3, merge: 'min' },
    { name: 'reportSomaticHotspot',          type: 'bool',     required: true,  def: false },
    { name: 'likelihoodType',                type: 'category', required: true,  def: 'TSG' },
    { name: 'reportGermlineVariant',         type: 'germline', required: true,  def: 'NONE', lenientCase: true },
    { name: 'reportGermlineHotspot',         type: 'germline', required: true,  def: 'NONE', lenientCase: true },
    { name: 'reportGermlineDisruption',      type: 'germline', required: true,  def: 'NONE', lenientCase: true, allowsBoolean: true },
    { name: 'reportGermlineDeletion',        type: 'germline', required: true,  def: 'NONE' },
    { name: 'reportGermlineAmplification',   type: 'bool',     required: false, def: false },
    { name: 'additionalReportedTranscripts', type: 'list',     required: true,  def: [] },
    { name: 'reportPGX',                     type: 'bool',     required: true,  def: false },
    { name: 'reportHighExpression',          type: 'bool',     required: false, def: false },
    { name: 'reportLowExpression',           type: 'bool',     required: false, def: false },
    { name: 'reportNovelSpliceJunction',     type: 'bool',     required: false, def: false }
  ];

  var COLUMN_BY_NAME = {};
  COLUMNS.forEach(function (c) { COLUMN_BY_NAME[c.name] = c; });

  /* The four DriverGeneGermlineReporting columns, derived rather than typed
     out. This list was written three times in this file -- in validate(), in
     validate()'s "does this gene report anything" predicate, and in
     isGermline() -- two of them inside long boolean chains. A fifth germline
     column in a future oncoanalyser release would have meant finding all
     three. reportGermlineAmplification is NOT one of them: it is a plain
     boolean, which is why isGermline() still names it separately. */
  var GERMLINE_COLUMNS = COLUMNS.filter(function (c) {
    return c.type === 'germline';
  }).map(function (c) { return c.name; });

  var CATEGORIES = ['ONCO', 'TSG'];
  var GERMLINE = ['NONE', 'WILDTYPE_LOST', 'VARIANT_NOT_LOST', 'ANY'];
  // Permissiveness ordering. WILDTYPE_LOST and VARIANT_NOT_LOST are siblings, not
  // nested — widening across both can only be expressed as ANY.
  var GERMLINE_RANK = { NONE: 0, WILDTYPE_LOST: 1, VARIANT_NOT_LOST: 1, ANY: 2 };

  var TRANSCRIPT_DELIM = ';';
  var TSV = '\t';

  /* ----------------------------------------------------------- panel metadata
   *
   * DriverGeneFile.fromLines() takes lines.get(0) verbatim as the column header
   * and createFieldsIndexMap() strips nothing, so a '#' block above the header
   * is NOT ignored today — it is read AS the header and the load fails. Until
   * hmftools skips leading '#' lines, 'columns' mode is the safe carrier: the
   * reader looks columns up by name and never touches ones it does not know.
   */

  var FORMAT_KEY = 'driver-gene-panel-version';
  var FORMAT_VERSION = '1';

  /* `required: true` marks what a panel committed to THIS repository must
     declare. The app does not enforce it -- it accepts other people's files,
     and validateMeta() below checks none of these for presence. It is here
     because it is a fact about the metadata vocabulary, and because
     validate_panels.py and test-panels.js both enforce it and used to each
     carry their own copy of the list. */
  var META_KEYS = [
    { key: 'panel.id',          column: 'panelId',          label: 'Identifier', required: true },
    // How the panel wants to be called, and which block it belongs in. They
    // live in the file so that dropping one into genepanels/ is all it takes
    // to list it -- nothing about a panel is held in the app or the manifest
    // that the panel does not state itself.
    { key: 'panel.name',        column: 'panelName',        label: 'Name' },
    { key: 'panel.series',      column: 'panelSeries',      label: 'Series' },
    { key: 'panel.version',     column: 'panelVersion',     label: 'Version (git tag)', required: true },
    { key: 'panel.creator',     column: 'panelCreator',     label: 'Creator', required: true },
    { key: 'panel.contact',     column: 'panelContact',     label: 'Contact' },
    { key: 'panel.cancerType',  column: 'panelCancerType',  label: 'Cancer type', required: true },
    { key: 'panel.refGenome',   column: 'panelRefGenome',   label: 'Reference genome' },
    { key: 'panel.created',     column: 'panelCreated',     label: 'Created' },
    { key: 'panel.description', column: 'panelDescription', label: 'Description' },
    { key: 'panel.source',      column: 'panelSource',      label: 'Source' },
    { key: 'panel.derivedFrom', column: 'panelDerivedFrom', label: 'Derived from' },
    { key: 'panel.oncoanalyser', column: 'panelOncoanalyser', label: 'oncoanalyser version' }
  ];

  /**
   * The oncoanalyser release whose DriverGenePanel layout this writer targets.
   *
   * The column set drifts between releases — the TSO500 panel gained
   * reportHetDeletion and reportGermlineDeletion and lost a non-canonical
   * InPanel column at 2.3.0 — so a file is only fully interpretable next to
   * the version it was written for. Every export records this, and every
   * export is written in this version's layout: comparing and merging
   * normalise their inputs to it rather than preserving whatever the source
   * files happened to use.
   */
  var SPEC_VERSION = '3.0.0';

  /** Compare two dotted versions numerically: -1, 0 or 1. */
  function compareVersions(a, b) {
    var x = String(a).replace(/^v/, '').split('.');
    var y = String(b).replace(/^v/, '').split('.');
    for (var i = 0; i < Math.max(x.length, y.length); i++) {
      var n = parseInt(x[i], 10) || 0;
      var m = parseInt(y[i], 10) || 0;
      if (n !== m) return n < m ? -1 : 1;
    }
    return 0;
  }

  var META_BY_KEY = {}, META_BY_COLUMN = {};
  META_KEYS.forEach(function (m) { META_BY_KEY[m.key] = m; META_BY_COLUMN[m.column] = m; });

  var CANCER_TYPES = ['adult_solid', 'haematological', 'paediatric'];
  var TAG_RE = /^v?\d+(\.\d+)*([.-][0-9A-Za-z.-]+)?$/;

  /* Reference assemblies are named the Genome Reference Consortium way.
   * hmftools' own RefGenomeVersion enum uses V37 / V38 (and accepts 37, 38,
   * HG37, HG38), so those are read as legacy aliases and rewritten. Note that
   * panelRefGenome is metadata of ours — it is NOT the value to pass to
   * hmftools' -ref_genome_version flag, which wants 37 or 38. */
  var REF_GENOMES = ['GRCh37', 'GRCh38'];
  var REF_GENOME_ALIASES = {
    GRCH37: 'GRCh37', V37: 'GRCh37', HG37: 'GRCh37', '37': 'GRCh37',
    GRCH38: 'GRCh38', V38: 'GRCh38', HG38: 'GRCh38', '38': 'GRCh38'
  };

  /**
   * @returns {{value: string, legacy: boolean}|null} null when unrecognised.
   */
  function normaliseRefGenome(raw) {
    if (raw === undefined || raw === null) return null;
    var trimmed = String(raw).trim();
    if (!trimmed) return null;
    var canonical = REF_GENOME_ALIASES[trimmed.toUpperCase()];
    if (!canonical) return null;
    return { value: canonical, legacy: canonical !== trimmed };
  }

  /* ------------------------------------------------------------------ parsing */

  function parseBool(raw) { return String(raw).trim().toLowerCase() === 'true'; }

  function parseList(raw) {
    return String(raw).split(TRANSCRIPT_DELIM)
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 0; });
  }

  /**
   * Parse a DriverGenePanel TSV.
   * @returns {{genes: Array, extraColumns: Array, issues: Array, header: Array}}
   */
  /** One warning for the whole file, however many cells carry the spelling. */
  function flushBoolCase(ctx) {
    var spellings = Object.keys(ctx.boolCase).sort();
    if (!spellings.length) return;
    var cells = spellings.reduce(function (n, s) { return n + ctx.boolCase[s]; }, 0);
    ctx.issues.push({
      level: 'warn',
      msg: 'Booleans are spelled ' + spellings.map(function (s) { return '"' + s + '"'; }).join(', ') +
           ' rather than "true"/"false" in ' + cells + ' cell(s). Boolean.parseBoolean() reads them ' +
           'correctly, so hmftools loads the file, but a case-sensitive reader will not. ' +
           'Exports from here are written in lower case.'
    });
  }

  function parseTsv(text) {
    /* The third implementation of this format, and necessarily so: the app is
       dependency-free and runs from a file:// URL, so it cannot import the
       Python one. scripts/panel_tsv.py is where the format is decided, and
       this must agree with it -- a repeated '##key=' takes the LAST value,
       and metadata carried in a column must hold one value down the whole
       file. Change the format there first, then mirror it here. */
    var issues = [];
    /* Per-file state coerce() accumulates while it runs. It used to be hung
       off `issues` itself -- an array that was also, for part of its life, a
       dictionary -- so anything that copied the array with slice() or
       concat() between the tally and the flush would have dropped it
       silently. validate_panels.py has had this as Report.bool_case all
       along; this is the same shape. */
    var ctx = { issues: issues, boolCase: {} };
    var lines = String(text).replace(/\r\n?/g, '\n').split('\n');
    while (lines.length && lines[lines.length - 1].trim() === '') lines.pop();

    if (!lines.length) {
      issues.push({ level: 'error', msg: 'File is empty.' });
      return { genes: [], extraColumns: [], issues: issues, header: [], meta: {}, comments: [], metaMode: 'none' };
    }

    // Leading '#' lines: '##key=value' is metadata, a bare '#' line is a comment.
    var meta = {};
    var comments = [];
    var consumed = 0;
    while (consumed < lines.length && lines[consumed].charAt(0) === '#') {
      var raw = lines[consumed];
      if (raw.slice(0, 2) === '##') {
        var body = raw.slice(2);
        var eq = body.indexOf('=');
        if (eq > 0) {
          var k = body.slice(0, eq).trim();
          var v = body.slice(eq + 1).trim();
          if (k !== FORMAT_KEY && !META_BY_KEY[k]) {
            issues.push({ level: 'warn', msg: 'Unknown metadata key "' + k + '" in the header block.' });
          }
          meta[k] = v;
        } else {
          comments.push(raw);
        }
      } else {
        comments.push(raw);
      }
      consumed++;
    }

    var metaMode = consumed > 0 ? 'comment' : 'none';
    if (consumed > 0) {
      lines = lines.slice(consumed);
      issues.push({
        level: 'warn',
        msg: consumed + ' line(s) of "#" header found. DriverGeneFile.read() does not skip them — it would read the ' +
             'first one as the column header and fail. Export in "metadata columns" mode, or patch hmftools first.'
      });
      if (!lines.length) {
        issues.push({ level: 'error', msg: 'File has a header block but no column header or gene rows.' });
        return { genes: [], extraColumns: [], issues: issues, header: [], meta: meta, comments: comments, metaMode: metaMode };
      }
    }

    var header = lines[0].split(TSV).map(function (h) { return h.trim(); });
    var index = {};
    header.forEach(function (h, i) {
      if (Object.prototype.hasOwnProperty.call(index, h)) {
        issues.push({ level: 'error', msg: 'Duplicate column in header: "' + h + '".' });
      }
      index[h] = i;
    });

    COLUMNS.forEach(function (c) {
      if (c.required && !(c.name in index)) {
        issues.push({ level: 'error', msg: 'Missing required column "' + c.name + '" — DriverGeneFile.read() would fail on this file.' });
      }
    });

    var metaColumns = header.filter(function (h) { return h && META_BY_COLUMN[h]; });
    var extraColumns = header.filter(function (h) { return h && !COLUMN_BY_NAME[h] && !META_BY_COLUMN[h]; });
    if (extraColumns.length) {
      issues.push({ level: 'warn', msg: 'Non-standard column(s) kept but ignored by hmftools: ' + extraColumns.join(', ') + '.' });
    }
    if (metaColumns.length) metaMode = 'columns';

    var genes = [];
    var seen = {};

    for (var ln = 1; ln < lines.length; ln++) {
      var line = lines[ln];
      if (line.trim() === '') continue;
      var values = line.split(TSV);
      var rowNo = ln + 1;

      if (values.length !== header.length) {
        issues.push({ level: 'error', msg: 'Line ' + rowNo + ': has ' + values.length + ' fields, header has ' + header.length + '.' });
        continue;
      }

      var rec = { _extra: {} };

      COLUMNS.forEach(function (c) {
        var i = index[c.name];
        var raw = (i === undefined) ? null : values[i];
        if (raw === null || raw === undefined) { rec[c.name] = cloneDefault(c); return; }
        raw = raw.trim();
        rec[c.name] = coerce(c, raw, rowNo, ctx);
      });

      extraColumns.forEach(function (h) { rec._extra[h] = values[index[h]]; });

      if (!rec.gene) {
        issues.push({ level: 'error', msg: 'Line ' + rowNo + ': empty gene name.' });
        continue;
      }
      if (/\s/.test(rec.gene)) {
        issues.push({ level: 'warn', msg: 'Line ' + rowNo + ': gene "' + rec.gene + '" contains whitespace.' });
      }
      if (seen[rec.gene]) {
        issues.push({ level: 'error', msg: 'Duplicate gene "' + rec.gene + '" (lines ' + seen[rec.gene] + ' and ' + rowNo + ').' });
      } else {
        seen[rec.gene] = rowNo;
      }
      genes.push(rec);
    }

    flushBoolCase(ctx);

    // Metadata carried in columns is repeated on every row; lift it to the panel.
    metaColumns.forEach(function (h) {
      var m = META_BY_COLUMN[h];
      var distinct = [];
      for (var r = 1; r < lines.length; r++) {
        if (!lines[r].trim()) continue;
        var v = (lines[r].split(TSV)[index[h]] || '').trim();
        if (v && distinct.indexOf(v) < 0) distinct.push(v);
      }
      if (distinct.length === 1) {
        meta[m.key] = distinct[0];
      } else if (distinct.length > 1) {
        issues.push({
          level: 'warn',
          msg: 'Column "' + h + '" holds file-level metadata but has ' + distinct.length +
               ' different values; the first one is used (' + distinct[0] + ').'
        });
        meta[m.key] = distinct[0];
      }
    });

    // Rewrite a legacy assembly name to its Genome Reference Consortium form.
    if (meta['panel.refGenome']) {
      var assembly = normaliseRefGenome(meta['panel.refGenome']);
      if (assembly && assembly.legacy) {
        issues.push({
          level: 'warn',
          msg: 'panel.refGenome "' + meta['panel.refGenome'] + '" read as "' + assembly.value +
               '"; the canonical name is the Genome Reference Consortium one. Exports use ' + assembly.value + '.'
        });
      }
      if (assembly) meta['panel.refGenome'] = assembly.value;
    }

    genes.sort(byGene);
    return {
      genes: genes, extraColumns: extraColumns, issues: issues, header: header,
      meta: meta, comments: comments, metaMode: metaMode
    };
  }

  function cloneDefault(c) { return c.type === 'list' ? [] : c.def; }

  function coerce(c, raw, rowNo, ctx) {
    switch (c.type) {
      case 'string':
        return raw;

      case 'bool':
        if (raw !== 'true' && raw !== 'false') {
          // A file written with upper-case booleans has one in every boolean
          // cell, so warning per row would bury everything else. Record the
          // spelling and let the caller say it once for the file.
          if (raw.toLowerCase() === 'true' || raw.toLowerCase() === 'false') {
            ctx.boolCase[raw] = (ctx.boolCase[raw] || 0) + 1;
          } else {
            ctx.issues.push({
              level: 'warn',
              msg: 'Line ' + rowNo + ': ' + c.name + '="' + raw + '" is not "true"/"false"; ' +
                   'Boolean.parseBoolean() reads it as ' + (parseBool(raw) ? 'true' : 'false') + '.'
            });
          }
        }
        return parseBool(raw);

      case 'number': {
        var n = parseFloat(raw);
        if (raw === '' || isNaN(n)) {
          ctx.issues.push({ level: 'error', msg: 'Line ' + rowNo + ': ' + c.name + '="' + raw + '" is not a number.' });
          return c.def;
        }
        return n;
      }

      case 'category': {
        var up = raw.toUpperCase();
        if (CATEGORIES.indexOf(up) < 0) {
          ctx.issues.push({ level: 'error', msg: 'Line ' + rowNo + ': likelihoodType="' + raw + '" is not ONCO or TSG.' });
          return c.def;
        }
        if (up !== raw) {
          ctx.issues.push({ level: 'error', msg: 'Line ' + rowNo + ': likelihoodType="' + raw + '" must be upper case — DriverCategory.valueOf() is case sensitive.' });
        }
        return up;
      }

      case 'germline': {
        var u = raw.toUpperCase();
        if (c.allowsBoolean && (u === 'TRUE' || u === 'FALSE')) {
          return u === 'TRUE' ? 'ANY' : 'NONE';  // pre-v5.32 compatibility
        }
        if (GERMLINE.indexOf(u) < 0) {
          ctx.issues.push({ level: 'error', msg: 'Line ' + rowNo + ': ' + c.name + '="' + raw + '" is not one of ' + GERMLINE.join(', ') + '.' });
          return c.def;
        }
        if (u !== raw && !c.lenientCase) {
          ctx.issues.push({
            level: 'error',
            msg: 'Line ' + rowNo + ': ' + c.name + '="' + raw + '" must be upper case — this field is not upper-cased before valueOf().'
          });
        }
        return u;
      }

      case 'list':
        return parseList(raw);
    }
    return raw;
  }

  function byGene(a, b) { return a.gene < b.gene ? -1 : a.gene > b.gene ? 1 : 0; }

  /* --------------------------------------------------------------- serialising */

  function fmtNumber(n) {
    if (!isFinite(n)) return String(n);
    // Compact but round-trippable: 3 -> "3", 0.6 -> "0.6". Java parses both.
    return String(parseFloat(n.toFixed(6)));
  }

  function fmtValue(c, v) {
    switch (c.type) {
      case 'bool': return v ? 'true' : 'false';
      case 'number': return fmtNumber(v);
      case 'list': return (v || []).join(TRANSCRIPT_DELIM);
      default: return v === undefined || v === null ? '' : String(v);
    }
  }

  /**
   * Serialise genes to a DriverGenePanel TSV string.
   * @param {Array} genes
   * @param {{extraColumns?: Array}} [opts] extra columns are appended after the
   *        canonical ones; hmftools ignores them, other tooling may not.
   */
  function toTsv(genes, opts) {
    opts = opts || {};
    var extra = opts.extraColumns || [];
    var meta = opts.meta || {};
    var mode = opts.metaMode || 'none';

    // Keys actually carrying a value, in the canonical order.
    var present = META_KEYS.filter(function (m) {
      var v = meta[m.key];
      return v !== undefined && v !== null && String(v).trim() !== '';
    });
    if (!present.length) mode = 'none';

    var out = [];

    if (mode === 'comment') {
      out.push('##' + FORMAT_KEY + '=' + FORMAT_VERSION);
      present.forEach(function (m) { out.push('##' + m.key + '=' + scrub(meta[m.key])); });
      (opts.comments || []).forEach(function (c) { out.push(c.charAt(0) === '#' ? c : '# ' + c); });
    }

    var metaCols = mode === 'columns' ? present.map(function (m) { return m.column; }) : [];
    var names = COLUMNS.map(function (c) { return c.name; }).concat(extra, metaCols);
    out.push(names.join(TSV));

    var sorted = genes.slice().sort(byGene);
    sorted.forEach(function (g) {
      var cells = COLUMNS.map(function (c) { return fmtValue(c, g[c.name]); });
      extra.forEach(function (h) { cells.push((g._extra && g._extra[h] !== undefined) ? g._extra[h] : ''); });
      present.forEach(function (m) { if (mode === 'columns') cells.push(scrub(meta[m.key])); });
      out.push(cells.join(TSV));
    });
    return out.join('\n') + '\n';
  }

  /** Tabs and newlines in a metadata value would corrupt the file. */
  function scrub(v) { return String(v).replace(/[\t\r\n]+/g, ' ').trim(); }

  /* ---------------------------------------------------------------- comparison */

  function valueEquals(c, a, b) {
    if (c.type === 'list') return (a || []).join(TRANSCRIPT_DELIM) === (b || []).join(TRANSCRIPT_DELIM);
    if (c.type === 'number') return fmtNumber(a) === fmtNumber(b);
    return a === b;
  }

  function fieldDiffs(a, b) {
    var out = [];
    COLUMNS.forEach(function (c) {
      if (c.name === 'gene') return;
      if (!valueEquals(c, a[c.name], b[c.name])) {
        out.push({ field: c.name, from: fmtValue(c, a[c.name]), to: fmtValue(c, b[c.name]) });
      }
    });
    return out;
  }

  function indexByGene(genes) {
    var m = Object.create(null);
    genes.forEach(function (g) { m[g.gene] = g; });
    return m;
  }

  /**
   * Compare two panels gene by gene.
   * @returns {{rows: Array, counts: Object}}
   */
  function diff(panelA, panelB) {
    var A = indexByGene(panelA.genes);
    var B = indexByGene(panelB.genes);
    var names = Object.keys(A).concat(Object.keys(B))
      .filter(function (v, i, arr) { return arr.indexOf(v) === i; })
      .sort();

    var rows = [];
    var counts = { added: 0, removed: 0, modified: 0, same: 0 };

    names.forEach(function (name) {
      var a = A[name], b = B[name];
      if (a && !b) { rows.push({ gene: name, status: 'removed', a: a, b: null, fields: [] }); counts.removed++; }
      else if (!a && b) { rows.push({ gene: name, status: 'added', a: null, b: b, fields: [] }); counts.added++; }
      else {
        var f = fieldDiffs(a, b);
        if (f.length) { rows.push({ gene: name, status: 'modified', a: a, b: b, fields: f }); counts.modified++; }
        else { rows.push({ gene: name, status: 'same', a: a, b: b, fields: [] }); counts.same++; }
      }
    });

    return { rows: rows, counts: counts };
  }

  /**
   * Unified-diff text of two panels, keyed by gene, with N lines of context.
   */
  function unifiedDiff(panelA, panelB, context) {
    context = context === undefined ? 3 : context;
    var d = diff(panelA, panelB);
    var names = COLUMNS.map(function (c) { return c.name; });

    var lines = [];
    function row(g) { return COLUMNS.map(function (c) { return fmtValue(c, g[c.name]); }).join(TSV); }

    d.rows.forEach(function (r) {
      if (r.status === 'same') lines.push({ t: ' ', s: row(r.a) });
      else if (r.status === 'removed') lines.push({ t: '-', s: row(r.a) });
      else if (r.status === 'added') lines.push({ t: '+', s: row(r.b) });
      else { lines.push({ t: '-', s: row(r.a) }); lines.push({ t: '+', s: row(r.b) }); }
    });

    var out = [
      { t: 'hdr', s: '--- a/' + panelA.name },
      { t: 'hdr', s: '+++ b/' + panelB.name },
      { t: 'hdr', s: '# ' + names.join(TSV) }
    ];

    // Collapse long runs of context into hunks. Expansion reads `changed`,
    // not `keep`: growing context around context would cascade to the end of
    // the file and emit the lot as one hunk.
    var changed = lines.map(function (l) { return l.t !== ' '; });
    var keep = changed.slice();
    for (var i = 0; i < lines.length; i++) {
      if (!changed[i]) continue;
      for (var j = Math.max(0, i - context); j <= Math.min(lines.length - 1, i + context); j++) keep[j] = true;
    }

    var prevKept = false, hunk = 0;
    for (var k = 0; k < lines.length; k++) {
      if (!keep[k]) { prevKept = false; continue; }
      if (!prevKept) { hunk++; out.push({ t: 'hunk', s: '@@ hunk ' + hunk + ' @@' }); }
      out.push({ t: lines[k].t, s: lines[k].s });
      prevKept = true;
    }

    if (hunk === 0) out.push({ t: 'hdr', s: '# panels are identical' });
    return out;
  }

  /* ------------------------------------------------------------ set operations */

  /**
   * minPanels is how many operands the operation actually needs. The set
   * operations are defined on one panel (they return it unchanged); the
   * overlap operations are not, because "the genes A shares with another
   * panel" needs that other panel to exist. The view reads this rather than
   * deciding for itself, so a card cannot be offered that returns nothing.
   */
  var OPERATIONS = {
    union:     { minPanels: 1, glyph: 'A ∪ B', label: 'Union',          desc: 'Every gene in any selected panel.' },
    intersect: { minPanels: 1, glyph: 'A ∩ B', label: 'Intersection',   desc: 'Only genes present in every selected panel.' },
    overlapAB: { minPanels: 2, glyph: 'A + B', label: 'A + B overlap',  desc: 'Every gene in A, nothing added. Only genes A shares with another panel take merged settings; genes unique to A keep A’s exactly.' },
    overlapBA: { minPanels: 2, glyph: 'B + A', label: 'B + A overlap',  desc: 'Every gene in B, nothing added. Only genes B shares with another panel take merged settings; genes unique to B keep B’s exactly.' }
  };

  /**
   * For the overlap operations, which selected panel supplies the gene list.
   * Everything else merges across all panels equally and has no base.
   */
  function baseIndex(op) {
    if (op === 'overlapAB') return 0;
    if (op === 'overlapBA') return 1;
    return -1;
  }

  function geneSets(panels) {
    return panels.map(function (p) { return indexByGene(p.genes); });
  }

  function resultGeneNames(op, panels) {
    var sets = geneSets(panels);
    if (!sets.length) return [];
    var all = {};
    sets.forEach(function (s) { Object.keys(s).forEach(function (g) { all[g] = (all[g] || 0) + 1; }); });
    var names = Object.keys(all).sort();

    switch (op) {
      case 'union':      return names;
      case 'intersect':  return names.filter(function (g) { return all[g] === sets.length; });
      case 'overlapAB':
      case 'overlapBA': {
        // The base panel's gene list, unchanged. Nothing is added or dropped;
        // only the settings of shared genes move.
        var base = sets[baseIndex(op)];
        if (!base) return [];
        return names.filter(function (g) { return base[g]; });
      }
      default:           return names;
    }
  }

  /**
   * How many genes fall in each region of a Venn of these panels.
   *
   * Keyed by exact membership: "0" is genes only in the first panel, "0,2" is
   * genes in the first and third but not the second. Regions with no genes are
   * absent from the result.
   */
  function regionCounts(panels) {
    var sets = geneSets(panels);
    var membership = Object.create(null);
    sets.forEach(function (set, i) {
      Object.keys(set).forEach(function (gene) {
        (membership[gene] = membership[gene] || []).push(i);
      });
    });
    var counts = {};
    Object.keys(membership).forEach(function (gene) {
      var key = membership[gene].join(',');
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }

  /** Does `op` include the region whose members are these panel indices? */
  function regionIncluded(op, members, panelCount) {
    switch (op) {
      case 'union':      return true;
      case 'intersect':  return members.length === panelCount;
      case 'overlapAB':  return members.indexOf(0) >= 0;
      case 'overlapBA':  return members.indexOf(1) >= 0;
      default:           return false;
    }
  }

  function widenGermline(values) {
    var distinct = values.filter(function (v, i, a) { return a.indexOf(v) === i; });
    if (distinct.length === 1) return distinct[0];
    // WILDTYPE_LOST and VARIANT_NOT_LOST do not contain one another.
    if (distinct.indexOf('WILDTYPE_LOST') >= 0 && distinct.indexOf('VARIANT_NOT_LOST') >= 0) return 'ANY';
    return distinct.reduce(function (best, v) {
      return GERMLINE_RANK[v] > GERMLINE_RANK[best] ? v : best;
    }, distinct[0]);
  }

  function mergeRecords(records, rule) {
    if (records.length === 1) return { gene: shallow(records[0]), conflicts: [] };
    if (rule === 'first') return { gene: shallow(records[0]), conflicts: collectConflicts(records) };
    if (rule === 'last') return { gene: shallow(records[records.length - 1]), conflicts: collectConflicts(records) };

    // 'permissive'
    var out = { gene: records[0].gene, _extra: {} };
    records.forEach(function (r) {
      Object.keys(r._extra || {}).forEach(function (k) {
        if (out._extra[k] === undefined || out._extra[k] === '') out._extra[k] = r._extra[k];
      });
    });

    COLUMNS.forEach(function (c) {
      if (c.name === 'gene') return;
      var vals = records.map(function (r) { return r[c.name]; });
      switch (c.type) {
        case 'bool':
          out[c.name] = vals.some(Boolean);
          break;
        case 'number':
          out[c.name] = c.merge === 'min' ? Math.min.apply(null, vals) : Math.max.apply(null, vals);
          break;
        case 'germline':
          out[c.name] = widenGermline(vals);
          break;
        case 'list': {
          var seen = {};
          var merged = [];
          vals.forEach(function (v) {
            (v || []).forEach(function (t) { if (!seen[t]) { seen[t] = 1; merged.push(t); } });
          });
          merged.sort();
          out[c.name] = merged;
          break;
        }
        case 'category':
          // ONCO and TSG cannot be combined — keep the first panel's call.
          out[c.name] = vals[0];
          break;
        default:
          out[c.name] = vals[0];
      }
    });

    return { gene: out, conflicts: collectConflicts(records) };
  }

  function shallow(r) {
    var o = {};
    Object.keys(r).forEach(function (k) {
      o[k] = Array.isArray(r[k]) ? r[k].slice() : (k === '_extra' ? Object.assign({}, r[k]) : r[k]);
    });
    return o;
  }

  /**
   * Fields the records disagree on.
   *
   * `values` holds one entry per record, in the records' own order, so a
   * caller can line a value up with the panel that supplied it. `distinct`
   * is the set, for anything that only wants to know what the options were.
   */
  function collectConflicts(records) {
    var out = [];
    COLUMNS.forEach(function (c) {
      if (c.name === 'gene') return;
      var values = records.map(function (r) { return fmtValue(c, r[c.name]); });
      var distinct = [];
      values.forEach(function (v) { if (distinct.indexOf(v) < 0) distinct.push(v); });
      if (distinct.length > 1) {
        out.push({ field: c.name, values: values, distinct: distinct, hard: c.type === 'category' });
      }
    });
    return out;
  }

  /**
   * Combine panels with a set operation.
   * @param {string} op one of OPERATIONS
   * @param {Array} panels in selection order; panels[0] is "A", panels[1] "B"
   * @param {string} rule 'permissive' | 'first' | 'last'
   * @param {Object} [overrides] gene name -> panel id, forcing that panel's record
   */
  function combine(op, panels, rule, overrides) {
    overrides = overrides || {};
    var sets = geneSets(panels);
    var names = resultGeneNames(op, panels);

    // For an overlap the base panel merges first, so "first" keeps the base's
    // own settings and "last" lets the other panels win.
    var order = panels.map(function (_, i) { return i; });
    var base = baseIndex(op);
    if (base > 0) { order.splice(base, 1); order.unshift(base); }

    var genes = [];
    var conflicts = [];

    names.forEach(function (name) {
      var contributors = [];
      var sources = [];
      order.forEach(function (i) {
        if (sets[i][name]) { contributors.push(sets[i][name]); sources.push(panels[i]); }
      });

      var forced = overrides[name];
      var merged;
      if (forced) {
        var idx = sources.findIndex(function (p) { return p.id === forced; });
        if (idx >= 0) merged = { gene: shallow(contributors[idx]), conflicts: collectConflicts(contributors) };
      }
      if (!merged) merged = mergeRecords(contributors, rule);

      if (merged.conflicts.length) {
        conflicts.push({
          gene: name,
          sources: sources.map(function (p) { return p.name; }),
          sourceIds: sources.map(function (p) { return p.id; }),
          fields: merged.conflicts,
          resolvedBy: forced ? 'override' : rule
        });
      }
      genes.push(merged.gene);
    });

    genes.sort(byGene);

    var extraColumns = [];
    panels.forEach(function (p) {
      (p.extraColumns || []).forEach(function (h) { if (extraColumns.indexOf(h) < 0) extraColumns.push(h); });
    });

    return { genes: genes, conflicts: conflicts, extraColumns: extraColumns };
  }

  /* ---------------------------------------------------------------- validation */

  /** Validate a built panel just before export. */
  function validate(genes) {
    var issues = [];
    var seen = {};

    if (!genes.length) issues.push({ level: 'error', msg: 'Result is empty — no genes to export.' });

    genes.forEach(function (g) {
      if (!g.gene) { issues.push({ level: 'error', msg: 'A record has an empty gene name.' }); return; }
      if (seen[g.gene]) issues.push({ level: 'error', msg: 'Duplicate gene "' + g.gene + '" in result.' });
      seen[g.gene] = 1;

      if (/[\s"']/.test(g.gene)) issues.push({ level: 'error', msg: 'Gene "' + g.gene + '" contains whitespace or quotes.' });
      if (CATEGORIES.indexOf(g.likelihoodType) < 0) issues.push({ level: 'error', msg: g.gene + ': likelihoodType "' + g.likelihoodType + '" is not ONCO/TSG.' });

      GERMLINE_COLUMNS.forEach(function (f) {
        if (GERMLINE.indexOf(g[f]) < 0) issues.push({ level: 'error', msg: g.gene + ': ' + f + ' "' + g[f] + '" is not a DriverGeneGermlineReporting value.' });
      });

      if (!(g.hetDeletionThreshold > 0 && g.hetDeletionThreshold <= 1)) {
        issues.push({ level: 'warn', msg: g.gene + ': hetDeletionThreshold ' + fmtNumber(g.hetDeletionThreshold) + ' is outside the usual (0, 1] range.' });
      }
      if (!(g.amplificationRatio > 0)) {
        issues.push({ level: 'warn', msg: g.gene + ': amplificationRatio ' + fmtNumber(g.amplificationRatio) + ' is not positive.' });
      }
      (g.additionalReportedTranscripts || []).forEach(function (t) {
        if (!/^ENST\d+(\.\d+)?$/.test(t)) {
          issues.push({ level: 'warn', msg: g.gene + ': additionalReportedTranscripts "' + t + '" does not look like an Ensembl transcript id.' });
        }
      });

      /* Every reporting column, by type: 'NONE' is off for a germline enum,
         falsy is off for everything else. The hand-written chain this
         replaces happened to name all seventeen, but nothing made it stay
         complete as columns were added. */
      var reports = COLUMNS.some(function (c) {
        if (c.name.slice(0, 6) !== 'report') return false;
        return c.type === 'germline' ? g[c.name] !== 'NONE' : !!g[c.name];
      });
      if (!reports) issues.push({ level: 'warn', msg: g.gene + ': every reporting flag is off — the gene contributes nothing.' });
    });

    return issues;
  }

  /* -------------------------------------------------------------------- panel */

  var uid = 0;

  /** Build a panel object from raw TSV text. */
  function makePanel(name, text, source) {
    var parsed = parseTsv(text);
    return {
      id: 'p' + (++uid),
      name: name,
      source: source || 'upload',
      genes: parsed.genes,
      extraColumns: parsed.extraColumns,
      issues: parsed.issues.concat(validateMeta(parsed.meta)),
      meta: parsed.meta,
      comments: parsed.comments,
      metaMode: parsed.metaMode,
      raw: text
    };
  }

  /* --------------------------------------------------------- metadata helpers */

  /* `issues.filter(i => i.level === 'error').length` was the single most
     repeated expression in the repository -- 22 occurrences across app.js and
     the two suites, written with three different parameter names. In the
     tests especially it made assertions about behaviour read as assertions
     about filtering. */
  function errors(issues) {
    return (issues || []).filter(function (i) { return i.level === 'error'; });
  }
  function warnings(issues) {
    return (issues || []).filter(function (i) { return i.level === 'warn'; });
  }
  function errorCount(issues) { return errors(issues).length; }
  function warningCount(issues) { return warnings(issues).length; }

  function validateMeta(meta) {
    var issues = [];
    if (!meta) return issues;

    Object.keys(meta).forEach(function (k) {
      if (/[\t\r\n]/.test(String(meta[k]))) {
        issues.push({ level: 'error', msg: 'Metadata "' + k + '" contains a tab or newline.' });
      }
    });

    var v = meta['panel.version'];
    if (v && !TAG_RE.test(v)) {
      issues.push({ level: 'warn', msg: 'panel.version "' + v + '" is not shaped like a git release tag (e.g. v1.4.0).' });
    }

    var oa = meta['panel.oncoanalyser'];
    if (oa && !TAG_RE.test(oa)) {
      issues.push({ level: 'warn', msg: 'panel.oncoanalyser "' + oa + '" is not shaped like a version (e.g. 2.3.0).' });
    } else if (oa && compareVersions(oa, SPEC_VERSION) > 0) {
      issues.push({
        level: 'warn',
        msg: 'panel.oncoanalyser "' + oa + '" is newer than the ' + SPEC_VERSION +
             ' layout this app writes — columns added since then would be dropped on export.'
      });
    }

    var ct = meta['panel.cancerType'];
    if (ct) {
      ct.split(',').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (t) {
        if (CANCER_TYPES.indexOf(t) < 0) {
          issues.push({ level: 'error', msg: 'panel.cancerType "' + t + '" is not one of ' + CANCER_TYPES.join(', ') + '.' });
        }
      });
    }

    var rg = meta['panel.refGenome'];
    if (rg) {
      var assembly = normaliseRefGenome(rg);
      if (!assembly) {
        // A wrong assembly label is dangerous: additionalReportedTranscripts
        // are assembly-specific, so this blocks export rather than warning.
        issues.push({
          level: 'error',
          msg: 'panel.refGenome "' + rg + '" is not a recognised assembly — use ' + REF_GENOMES.join(' or ') + '.'
        });
      } else if (assembly.legacy) {
        issues.push({
          level: 'warn',
          msg: 'panel.refGenome "' + rg + '" is the hmftools form; the canonical name is "' + assembly.value + '".'
        });
      }
    }

    var created = meta['panel.created'];
    if (created && !/^\d{4}-\d{2}-\d{2}$/.test(created)) {
      issues.push({ level: 'warn', msg: 'panel.created "' + created + '" is not an ISO date (YYYY-MM-DD).' });
    }

    return issues;
  }

  /** Metadata for a panel built from a set operation: provenance, not invention. */
  function deriveMeta(op, panels, base) {
    var meta = {};
    Object.keys(base || {}).forEach(function (k) { meta[k] = base[k]; });

    var glyph = { union: '∪', intersect: '∩', overlapAB: '+', overlapBA: '+' }[op] || op;
    if (meta['panel.derivedFrom'] === undefined) {
      // An overlap is directional, so the base panel is named first.
      var ordered = panels.slice();
      var baseIdx = baseIndex(op);
      if (baseIdx > 0 && ordered[baseIdx]) ordered.unshift(ordered.splice(baseIdx, 1)[0]);
      meta['panel.derivedFrom'] = ordered.map(function (p) {
        var v = p.meta && p.meta['panel.version'];
        return p.name + (v ? '@' + v : '');
      }).join(' ' + glyph + ' ');
    }

    if (meta['panel.created'] === undefined) meta['panel.created'] = new Date().toISOString().slice(0, 10);

    // Not inherited: the export is written in this writer's layout whatever
    // the sources used, so it records the spec it actually conforms to.
    if (meta['panel.oncoanalyser'] === undefined) meta['panel.oncoanalyser'] = SPEC_VERSION;

    // Inherit a value only when every source panel agrees on it.
    ['panel.refGenome', 'panel.cancerType', 'panel.creator', 'panel.contact'].forEach(function (k) {
      if (meta[k]) return;
      var vals = panels.map(function (p) { return (p.meta || {})[k]; }).filter(Boolean);
      var distinct = vals.filter(function (v, i, a) { return a.indexOf(v) === i; });
      if (distinct.length === 1 && vals.length === panels.length) meta[k] = distinct[0];
    });

    return meta;
  }

  // A gene is germline-reported if any germline column says anything other
  // than NONE. reportGermlineAmplification is a plain boolean, the rest are
  // the NONE/WILDTYPE_LOST/VARIANT_NOT_LOST/ANY enum.
  function isGermline(g) {
    return GERMLINE_COLUMNS.some(function (n) { return g[n] !== 'NONE'; }) ||
           !!g.reportGermlineAmplification;   // plain boolean, not the enum
  }

  // The categories a gene is in overlap: a TSG can be germline-reported and
  // a PGx gene at the same time. Where one colour has to stand for the gene,
  // this is the order that decides it -- rarest first, so the categories you
  // would otherwise have to hunt for are the ones that win.
  var CATEGORY_ORDER = ['pgx', 'germline', 'tsg', 'onco'];

  // Germline is left out of the fill because it is orthogonal to the rest: a
  // germline-reported gene is still an ONCO or a TSG, and painting it a third
  // colour hid which one. It is drawn as a dotted outline over the fill
  // instead, so a gene can be read as both at once.
  var FILL_CATEGORIES = ['pgx', 'tsg', 'onco'];

  var CATEGORY_LABELS = {
    onco: 'ONCO', germline: 'Germline', tsg: 'TSG', pgx: 'PGX',
    // Not a panel column: only the evidence files use it, for a gene whose
    // role is therapeutic rather than causal.
    treatment: 'Treatment'
  };

  // The one category that fills the gene's chip. Germline is not among them;
  // isGermline() drives the outline separately.
  function geneCategory(g) {
    if (g.reportPGX) return 'pgx';
    return g.likelihoodType === 'ONCO' ? 'onco' : 'tsg';
  }

  // Every category the gene is in, in the same order, for labelling.
  function geneCategories(g) {
    var out = [];
    if (g.reportPGX) out.push('pgx');
    if (isGermline(g)) out.push('germline');
    out.push(g.likelihoodType === 'ONCO' ? 'onco' : 'tsg');
    return out;
  }

  function summarise(panel) {
    var onco = 0, tsg = 0, germline = 0, pgx = 0;
    panel.genes.forEach(function (g) {
      if (g.likelihoodType === 'ONCO') onco++; else tsg++;
      if (isGermline(g)) germline++;
      if (g.reportPGX) pgx++;
    });
    return { total: panel.genes.length, onco: onco, tsg: tsg, germline: germline, pgx: pgx };
  }

  return {
    COLUMNS: COLUMNS,
    CATEGORIES: CATEGORIES,
    GERMLINE: GERMLINE,
    OPERATIONS: OPERATIONS,
    META_KEYS: META_KEYS,
    CANCER_TYPES: CANCER_TYPES,
    REF_GENOMES: REF_GENOMES,
    REF_GENOME_ALIASES: REF_GENOME_ALIASES,
    FORMAT_KEY: FORMAT_KEY,
    FORMAT_VERSION: FORMAT_VERSION,
    errors: errors,
    warnings: warnings,
    errorCount: errorCount,
    warningCount: warningCount,
    validateMeta: validateMeta,
    deriveMeta: deriveMeta,
    normaliseRefGenome: normaliseRefGenome,
    parseTsv: parseTsv,
    toTsv: toTsv,
    diff: diff,
    unifiedDiff: unifiedDiff,
    combine: combine,
    regionCounts: regionCounts,
    regionIncluded: regionIncluded,
    validate: validate,
    makePanel: makePanel,
    summarise: summarise,
    isGermline: isGermline,
    geneCategory: geneCategory,
    geneCategories: geneCategories,
    CATEGORY_ORDER: CATEGORY_ORDER,
    FILL_CATEGORIES: FILL_CATEGORIES,
    CATEGORY_LABELS: CATEGORY_LABELS,
    fmtValue: fmtValue,
    widenGermline: widenGermline,
    SPEC_VERSION: SPEC_VERSION,
    compareVersions: compareVersions
  };
});
