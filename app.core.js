/* app.core.js -- shared state, DOM helpers, panel sources, theme.
 *
 * app.js was one 2,200-line IIFE holding every tab's rendering, the Venn
 * geometry, the evidence viewer and init(). Finding the Review tab's code
 * meant scrolling past the Venn; changing the Compare table meant first
 * establishing that nothing else touched state.openRows. There is no build
 * step and that is right for this project, but no build step does not mean
 * one file: seven <script> tags in index.html cost nothing and the browser
 * runs them in order.
 *
 * This file loads first and owns everything the others share. They alias
 * what they need from APP at the top of their own closure, which is safe
 * because this file has finished running by then. The two references that
 * point the other way -- at a renderer defined in a later file -- are
 * written APP.renderX() so they resolve at call time rather than load time.
 */
(function (A) {
  'use strict';

  /* Cancer-type group labels. The evidence index carries these (from the
     skill's references/vocabulary.json, which is also what the validator and
     the manifest builder read); this literal is the fallback for an index
     built before that, and for the panels tab when no index has loaded. */
  var GROUP_LABELS = {
    adult_solid: 'Adult solid',
    haematological: 'Haematological',
    paediatric: 'Paediatric'
  };

  /** A label from a map the index supplies, falling back to a local literal
   *  and then to the raw key, so an unknown value is shown rather than lost. */
  function labelFrom(indexKey, fallback, id) {
    var fromIndex = state.evidence && state.evidence[indexKey];
    if (fromIndex && fromIndex[id]) return fromIndex[id];
    return fallback[id] || id;
  }

  function groupLabel(id) { return labelFrom('groupLabels', GROUP_LABELS, id); }
  function verdictLabel(id) { return labelFrom('verdictLabels', VERDICT_LABELS, id); }

  // A plain readout by default. Given an onclick it becomes a button instead,
  // which is how the Overview's counts double as the gene-type filter; the
  // Compare and validation tiles pass none and stay non-interactive.
  function stat(cls, n, label, onclick, selected) {
    var kids = [el('div', { class: 'n', text: n }), el('div', { class: 'l', text: label })];
    if (!onclick) return el('div', { class: 'stat ' + cls }, kids);
    return el('button', {
      class: 'stat ' + cls + (selected ? ' sel' : ''),
      'aria-pressed': selected ? 'true' : 'false',
      onclick: onclick
    }, kids);
  }

  // Clicking the active category clears back to all, so one set of buttons
  // both selects and deselects.
  function ovFilterStat(key, cls, n, label) {
    var on = state.ovFilter === key;
    return stat(cls, n, label, function () {
      state.ovFilter = (on && key !== 'all') ? 'all' : key;
      state.ovGene = null;
      A.renderOverview();
    }, on);
  }

  // Here rather than with the Venn that draws most of the SVG: sel() is
  // the shared element helper and cannot be split from the namespace it
  // creates elements in.
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function sel(tag, props, kids) {
    var n = document.createElementNS(SVG_NS, tag);
    if (props) Object.keys(props).forEach(function (k) {
      if (k === 'text') n.textContent = props[k];
      else if (props[k] != null) n.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function th(text) { return el('th', { text: text }); }

  function download(text, name) {
    var blob = new Blob([text], { type: 'text/tab-separated-values' });
    var url = URL.createObjectURL(blob);
    var a = el('a', { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('Saved ' + name);
  }

  function copy(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(msg); }, function () { toast('Copy failed'); });
    } else {
      var ta = el('textarea', { style: 'position:fixed;opacity:0' });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast(msg); } catch (e) { toast('Copy failed'); }
      document.body.removeChild(ta);
    }
  }

  // Strongest-positive to strongest-negative, with 'insufficient' as the
  // neutral middle. The filter tiles read left to right in this order and the
  // colour scale runs green -> white -> magenta along it, so position and
  // colour say the same thing twice. build_evidence_index.py emits the index
  // in this order too; this copy is what the app falls back to.
  var VERDICT_ORDER = ['established', 'likely', 'emerging',
                       'insufficient', 'mixed-signals'];
  // Fallback only; the index supplies these. See verdictLabel().
  var VERDICT_LABELS = {
    'established': 'Established', 'likely': 'Likely', 'emerging': 'Emerging',
    'insufficient': 'Insufficient', 'mixed-signals': 'Mixed signals'
  };

  /* The curated expert sources. These set the verdict -- the question "is this
     gene cancer-associated" is one COSMIC, OncoKB, NCG and the clinical panels
     have already answered -- so the ones that carry a gene are rendered as
     evidence in their own right, not as a footnote to the publications. */
  /* index.json carries `resources` -- id, tier, label, url -- generated from
     the skill's references/vocabulary.json, which is also what writes the
     evidence files. Read it from there. The literals below are the fallback
     for an index built before that field existed, the same arrangement
     VERDICT_ORDER uses above; they are not a second source of truth, and when
     they disagree with the index the index wins. They did disagree: six of
     these labels had drifted, 'Peter Mac CCP' among them, which asserts an
     identity the skill's own sources reference says is unproven. */
  var RESOURCE_LABELS = {
    'cancermine': 'CancerMine', 'ncg': 'Network of Cancer Genes',
    'cgc_tier1': 'COSMIC Cancer Gene Census, tier 1',
    'cacao': 'CACAO hotspots',
    'cpsr': 'CPSR predisposition superpanel',
    'cgc_tier2': 'COSMIC Cancer Gene Census, tier 2',
    'az300': 'AZ300', 'familial_cancer': 'Familial Cancer',
    'oncokb': 'OncoKB annotated', 'mskcc_impact': 'MSK-IMPACT',
    'mskcc_heme': 'MSK-IMPACT Heme', 'pmcc_ccp': 'Peter Mac (pmcc_fcc list)',
    'illumina_ts500': 'Illumina TruSight Oncology 500', 'tempus': 'Tempus xT',
    'foundation_one': 'FoundationOne CDx', 'foundation_heme': 'FoundationOne Heme'
  };
  // Four that qualify a gene on their own; the rest count towards a quorum.
  var RESOURCE_QUALIFYING = ['cancermine', 'ncg', 'cgc_tier1', 'cacao'];

  /** The index's resource rows as {id: row}, or null when the index predates
   *  the field. Recomputed per call: the index is swapped wholesale on load. */
  function resourceTable() {
    var rows = state.evidence && state.evidence.resources;
    if (!rows || !rows.length) return null;
    var by = {};
    rows.forEach(function (r) { if (r && r.id) by[r.id] = r; });
    return by;
  }

  function resourceLabel(id) {
    var by = resourceTable();
    if (by && by[id] && by[id].label) return by[id].label;
    return RESOURCE_LABELS[id] || id;
  }

  function resourceIsQualifying(id) {
    var by = resourceTable();
    if (by) return !!(by[id] && by[id].tier === 'qualifying');
    return RESOURCE_QUALIFYING.indexOf(id) >= 0;
  }

  /** The index's verdicts in scale order, with anything unrecognised kept at
   *  the end rather than dropped -- a stray value should be visible. */
  function orderedVerdicts(list) {
    var seen = list || [];
    var known = VERDICT_ORDER.filter(function (v) { return seen.indexOf(v) >= 0; });
    var rest = seen.filter(function (v) { return VERDICT_ORDER.indexOf(v) < 0; });
    return known.concat(rest.sort());
  }

  var DIR_SIGN = { supporting: '+', refuting: '\u2212', mixed: '\u00b1', untested: '?' };

  var D = window.DGP;

  var state = {
    panels: [],
    sideA: null,
    sideB: null,
    order: [],            // panel ids selected for set operations, in click order
    op: 'union',
    rule: 'permissive',
    overrides: {},        // gene -> panel id
    diffFilter: 'changes',
    diffView: 'gene',
    search: '',
    openRows: {},
    repoPanels: [],
    repoGroups: [],
    collapsedGroups: {},
    expandedSeries: {},
    tab: 'overview',
    ovSide: 'A',          // which of A / B the Overview tab shows
    metaOpen: false,      // the metadata card starts collapsed
    ovSearch: '',
    ovFilter: 'all',      // all | onco | tsg | germline | pgx
    ovGene: null,         // gene whose full settings are expanded
    evidence: null,       // evidence/index.json, fetched on first visit
    evLoading: false,
    evStatus: '',         // why the index is not showing, when it is not
    evSearch: '',
    evVerdict: 'all',
    evOnlyLoaded: false,  // hide reviewed genes no selected panel names
    evGene: null,         // gene whose evidence file is open
    evDoc: {},            // gene -> parsed summary, so reopening costs nothing
    metaMode: 'columns',  // export carrier: columns | comment | none
    metaEdits: {},        // user-entered metadata for the exported panel
    abPinned: false,      // true once the user has chosen A/B explicitly
    source: { repo: '', ref: 'main', path: 'genepanels' }
  };

  // Panels are fetched in parallel, so order them by when they were asked for,
  // not by whichever download happens to finish first.
  var reqSeq = 0;

  /* ------------------------------------------------------------------ dom util */

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      if (k === 'class') n.className = props[k];
      else if (k === 'text') n.textContent = props[k];
      else if (k === 'html') n.innerHTML = props[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), props[k]);
      else if (props[k] === true) n.setAttribute(k, '');
      else if (props[k] !== false && props[k] != null) n.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  function $(id) { return document.getElementById(id); }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  /* The render functions rebuild their whole subtree, which destroys the very
     input the user is typing in: focus and caret go with it, so the second
     keystroke lands nowhere and the box has to be clicked again. Full
     re-rendering is worth keeping, so instead the focused element is found
     again afterwards and its caret restored. Pass the render, not its result
     -- the active element has to be read before the rebuild.

     `locate` turns the element that had focus into a selector for finding it
     again, and defaults to its id. The metadata form has no ids on its
     inputs and passes one keyed on data-meta-key; it used to carry a second
     copy of this whole function for that, which restored a collapsed caret
     rather than a range, so selecting text in a metadata field and
     re-rendering lost the selection while doing the same in a search box did
     not. One implementation, one behaviour. */
  function keepFocus(render, locate) {
    var a = document.activeElement;
    var find = locate ? locate(a) : (a && a.id ? '#' + a.id : null);
    var start = null, end = null;
    if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) {
      try { start = a.selectionStart; end = a.selectionEnd; } catch (e) { /* unsupported type */ }
    }
    render();
    if (!find) return;
    var n = document.querySelector(find);
    if (!n || n === document.activeElement) return;
    n.focus();
    if (start !== null && n.setSelectionRange) {
      try { n.setSelectionRange(start, end); } catch (e) { /* unsupported type */ }
    }
  }

  /** Locator for the metadata form, whose inputs carry data-meta-key, not id. */
  function byMetaKey(a) {
    var k = (a && a.getAttribute) ? a.getAttribute('data-meta-key') : null;
    return k ? '[data-meta-key="' + k + '"]' : null;
  }

  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  function recall(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* --------------------------------------------------------------------- theme */

  function initTheme() {
    var saved = recall('dgp-theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
    $('btn-theme').addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var isDark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      var next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store('dgp-theme', next);
    });
  }

  /* ------------------------------------------------------------ panel sources */

  function sourceBase() {
    var s = state.source;
    if (!s.repo) return { base: 'genepanels/', remote: false };
    return {
      base: 'https://raw.githubusercontent.com/' + s.repo + '/' + encodeURIComponent(s.ref) + '/' + s.path.replace(/^\/+|\/+$/g, '') + '/',
      remote: true
    };
  }

  // Empty text takes the line out of the flow rather than leaving a gap.
  function setStatus(node, text) {
    node.textContent = text;
    node.hidden = !text;
  }

  /** The panel's version, written as a tag: "#v3.0.0". Empty when a file
   *  carries no version, which dropped and pasted panels usually do not. */
  function vtag(p) {
    var v = (p.meta && p.meta['panel.version']) || p.version || '';
    v = String(v).trim();
    return v ? '#v' + v.replace(/^v/i, '') : '';
  }

  /** Name plus tag, for the places that can only take one string. */
  function displayName(p) {
    var t = vtag(p);
    return t ? p.name + ' ' + t : p.name;
  }

  function loadRepoIndex() {
    var sb = sourceBase();
    var status = $('repo-status');
    setStatus(status, 'Loading…');
    state.repoPanels = [];
    A.renderRepoList();

    fetch(sb.base + 'manifest.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('no manifest (' + r.status + ')'); return r.json(); })
      .then(function (m) {
        state.repoGroups = m.groups && m.groups.length ? m.groups : D.CANCER_TYPES;
        state.repoPanels = (m.panels || []).map(function (p) {
          return {
            id: p.id || p.file,
            name: p.name || p.file,
            file: p.file,
            group: p.group || groupFromPath(p.file),
            vendor: p.vendor || vendorFromPath(p.file),
            vendorName: p.vendorName || '',
            // One block per series; without one a panel is its own block, so
            // a manifest that predates this still renders sensibly.
            series: p.series || p.vendorName || p.name || p.file,
            version: p.version || '',
            // Needed to pick the newest release. Version strings cannot do
            // it: Hartwig's 5.34 is from 2024 and its 3.0.0 from 2026,
            // because the series was renumbered when oncoanalyser took over.
            created: p.created || '',
            genes: typeof p.genes === 'number' ? p.genes : null,
            description: p.description || '',
            refGenome: p.refGenome || '',
            url: sb.base + p.file
          };
        });
        // Nothing to say when it worked: the list below is the answer. The
        // line stays for the cases that need one, which are all failures.
        setStatus(status, '');
        A.renderRepoList();
      })
      .catch(function () { return listViaApi(sb, status); });
  }

  /** Group a panel by the folder it sits in, when the manifest does not say.
   *  Layout is <cancer type>/<vendor>/<panel>.tsv, vendor level optional. */
  function groupFromPath(file) {
    var parts = String(file || '').split('/');
    return parts.length > 1 ? parts[0] : '';
  }

  /** The vendor folder, when there is one. */
  function vendorFromPath(file) {
    var parts = String(file || '').split('/');
    return parts.length > 2 ? parts[1] : '';
  }

  function listViaApi(sb, status) {
    var s = state.source;
    if (!s.repo) {
      setStatus(status, 'No genepanels/manifest.json next to this page. Set a GitHub repository under "Panel source…", or upload a file.');
      return;
    }
    var root = s.path.replace(/^\/+|\/+$/g, '');
    state.repoGroups = D.CANCER_TYPES;

    // The contents API lists one directory at a time, and the tree is
    // <cancer type>/<vendor>/<panel>.tsv, so this takes two rounds: the root
    // and the group folders, then whatever vendor folders those turned up.
    function listDir(dir) {
      var path = dir ? root + '/' + dir : root;
      var api = 'https://api.github.com/repos/' + s.repo + '/contents/' + path + '?ref=' + encodeURIComponent(s.ref);
      return fetch(api, { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (r) { return r.ok ? r.json() : []; })
        .then(function (items) {
          if (!Array.isArray(items)) return { files: [], dirs: [] };
          return {
            files: items.filter(function (f) { return f.type === 'file' && /\.tsv$/i.test(f.name); })
              .map(function (f) { return entryFor(dir, f); }),
            dirs: items.filter(function (f) { return f.type === 'dir'; })
              .map(function (f) { return (dir ? dir + '/' : '') + f.name; })
          };
        })
        .catch(function () { return { files: [], dirs: [] }; });
    }

    function entryFor(dir, f) {
      var rel = (dir ? dir + '/' : '') + f.name;
      var parts = rel.split('/');
      var vendor = parts.length > 2 ? parts[1] : '';
      return {
        id: rel,
        name: f.name.replace(/\.DriverGenePanel\.tsv$/i, '').replace(/\.tsv$/i, ''),
        file: rel,
        group: parts.length > 1 ? parts[0] : '',
        vendor: vendor,
        vendorName: '',
        // No manifest means no series names, so the vendor folder is the
        // next best block label; a flat file stands alone.
        series: vendor || f.name.replace(/\.DriverGenePanel\.tsv$/i, '').replace(/\.tsv$/i, ''),
        version: '',
        genes: null,
        description: '',
        refGenome: '',
        url: f.download_url
      };
    }

    Promise.all([''].concat(D.CANCER_TYPES).map(listDir)).then(function (tops) {
      var files = [];
      var nested = [];
      tops.forEach(function (t) {
        files = files.concat(t.files);
        // Only descend into group folders, never into the root's own
        // subfolders, which are the rest of the repository.
        t.dirs.forEach(function (d) { if (d.indexOf('/') > 0) nested.push(d); });
      });
      if (!nested.length) return files;
      return Promise.all(nested.map(listDir)).then(function (subs) {
        subs.forEach(function (sdir) { files = files.concat(sdir.files); });
        return files;
      });
    }).then(function (found) {
      state.repoPanels = found;
      if (!state.repoPanels.length) {
        setStatus(status, 'No panels found under ' + root + ' in ' + s.repo +
          '. Check the repository, ref and path — or upload a file.');
      } else {
        // Worth saying only because it means the manifest is missing.
        setStatus(status, 'Listed from ' + s.repo + ' without a manifest.json.');
      }
      A.renderRepoList();
    });
  }

  function addFromRepo(entry) {
    if (state.panels.some(function (p) { return p.source === entry.url; })) { toast('Already loaded.'); return; }
    var seq = ++reqSeq;
    fetch(entry.url, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (text) { addPanel(D.makePanel(entry.name, text, entry.url), seq); })
      .catch(function (e) { toast('Load failed: ' + e.message); });
  }

  /* -------------------------------------------------------------- panel state */

  /** A, B and C — three is the most a Venn can show honestly, and the most
   *  the A/B/C colouring can name. Enforced here because every load path
   *  (repository, upload, paste) funnels through this one function. */
  var MAX_PANELS = 3;

  /**
   * A panel's identity: 0 = A, 1 = B, 2 = C. A and B are the two compare
   * roles the user picks; with at most three panels loaded, whatever is left
   * over is C. The sidebar, the gene difference and the Venn all read from
   * this, so a colour names the same panel wherever it appears.
   */
  function sideIndex(p) {
    if (!p) return -1;
    if (state.sideA === p.id) return 0;
    if (state.sideB === p.id) return 1;
    return 2;
  }

  function addPanel(p, seq) {
    if (state.panels.length >= MAX_PANELS) {
      toast('Three panels at a time — remove one before adding ' + p.name + '.');
      return;
    }
    p._seq = (seq === undefined) ? ++reqSeq : seq;
    state.panels.push(p);
    state.panels.sort(function (a, b) { return a._seq - b._seq; });

    if (state.order.indexOf(p.id) < 0) {
      state.order.push(p.id);
      state.order.sort(function (a, b) {
        var x = byId(a), y = byId(b);
        return (x ? x._seq : 0) - (y ? y._seq : 0);
      });
    }

    // Until the user picks sides, A and B follow the first two panels added.
    if (!state.abPinned) {
      state.sideA = state.panels[0] ? state.panels[0].id : null;
      state.sideB = state.panels[1] ? state.panels[1].id : null;
    }

    var errs = D.errorCount(p.issues);
    toast(errs ? p.name + ' loaded with ' + errs + ' error(s)' : p.name + ' loaded — ' + p.genes.length + ' genes');
    A.renderAll();
  }

  function removePanel(id) {
    state.panels = state.panels.filter(function (p) { return p.id !== id; });
    state.order = state.order.filter(function (x) { return x !== id; });
    if (state.sideA === id) state.sideA = null;
    if (state.sideB === id) state.sideB = null;
    A.renderAll();
  }

  function byId(id) { return state.panels.filter(function (p) { return p.id === id; })[0] || null; }
  function selectedPanels() { return state.order.map(byId).filter(Boolean); }


  /* What this file publishes: for the files after it, and for
     scripts/test-app.js, which calls the renderers directly. */
  A.GROUP_LABELS = GROUP_LABELS;
  A.labelFrom = labelFrom;
  A.groupLabel = groupLabel;
  A.verdictLabel = verdictLabel;
  A.stat = stat;
  A.ovFilterStat = ovFilterStat;
  A.SVG_NS = SVG_NS;
  A.sel = sel;
  A.th = th;
  A.download = download;
  A.copy = copy;
  A.VERDICT_ORDER = VERDICT_ORDER;
  A.VERDICT_LABELS = VERDICT_LABELS;
  A.RESOURCE_LABELS = RESOURCE_LABELS;
  A.RESOURCE_QUALIFYING = RESOURCE_QUALIFYING;
  A.resourceTable = resourceTable;
  A.resourceLabel = resourceLabel;
  A.resourceIsQualifying = resourceIsQualifying;
  A.orderedVerdicts = orderedVerdicts;
  A.DIR_SIGN = DIR_SIGN;
  A.D = D;
  A.state = state;
  A.reqSeq = reqSeq;
  A.el = el;
  A.$ = $;
  A.clear = clear;
  A.keepFocus = keepFocus;
  A.byMetaKey = byMetaKey;
  A.toastTimer = toastTimer;
  A.toast = toast;
  A.store = store;
  A.recall = recall;
  A.initTheme = initTheme;
  A.sourceBase = sourceBase;
  A.setStatus = setStatus;
  A.vtag = vtag;
  A.displayName = displayName;
  A.loadRepoIndex = loadRepoIndex;
  A.groupFromPath = groupFromPath;
  A.vendorFromPath = vendorFromPath;
  A.listViaApi = listViaApi;
  A.addFromRepo = addFromRepo;
  A.MAX_PANELS = MAX_PANELS;
  A.sideIndex = sideIndex;
  A.addPanel = addPanel;
  A.removePanel = removePanel;
  A.byId = byId;
  A.selectedPanels = selectedPanels;
})(window.APP = window.APP || {});
