/* app.js — UI for the Driver Gene Panel Workbench. Depends on panel.js (window.DGP). */
(function () {
  'use strict';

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
     re-rendering is worth keeping, so instead the input carries a stable id
     and its focus and caret are put back afterwards. Pass the render, not its
     result -- the active element has to be read before the rebuild. */
  function keepFocus(render) {
    var a = document.activeElement;
    var id = a && a.id;
    var start = null, end = null;
    if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) {
      try { start = a.selectionStart; end = a.selectionEnd; } catch (e) { /* unsupported type */ }
    }
    render();
    if (!id) return;
    var n = document.getElementById(id);
    if (!n || n === document.activeElement) return;
    n.focus();
    if (start !== null && n.setSelectionRange) {
      try { n.setSelectionRange(start, end); } catch (e) { /* unsupported type */ }
    }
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
    renderRepoList();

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
        renderRepoList();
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
      renderRepoList();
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

    var errs = p.issues.filter(function (i) { return i.level === 'error'; }).length;
    toast(errs ? p.name + ' loaded with ' + errs + ' error(s)' : p.name + ' loaded — ' + p.genes.length + ' genes');
    renderAll();
  }

  function removePanel(id) {
    state.panels = state.panels.filter(function (p) { return p.id !== id; });
    state.order = state.order.filter(function (x) { return x !== id; });
    if (state.sideA === id) state.sideA = null;
    if (state.sideB === id) state.sideB = null;
    renderAll();
  }

  function byId(id) { return state.panels.filter(function (p) { return p.id === id; })[0] || null; }
  function selectedPanels() { return state.order.map(byId).filter(Boolean); }

  /* ---------------------------------------------------------------- rendering */

  var GROUP_LABELS = {
    adult_solid: 'Adult solid',
    haematological: 'Haematological',
    paediatric: 'Paediatric'
  };

  function renderRepoList() {
    var box = $('repo-list');
    clear(box);

    var groups = (state.repoGroups && state.repoGroups.length) ? state.repoGroups.slice() : D.CANCER_TYPES.slice();

    // Anything filed outside a known group still has to be reachable.
    var ungrouped = state.repoPanels.filter(function (p) { return groups.indexOf(p.group) < 0; });
    var sections = groups.map(function (g) {
      return { key: g, label: GROUP_LABELS[g] || g, panels: state.repoPanels.filter(function (p) { return p.group === g; }) };
    });
    if (ungrouped.length) sections.push({ key: '', label: 'Ungrouped', panels: ungrouped });

    sections.forEach(function (section) {
      var collapsed = state.collapsedGroups[section.key];
      box.appendChild(el('div', {
        class: 'grouphead' + (collapsed ? ' collapsed' : ''),
        role: 'button', tabindex: '0',
        onclick: function () { state.collapsedGroups[section.key] = !collapsed; renderRepoList(); },
        onkeydown: function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); state.collapsedGroups[section.key] = !collapsed; renderRepoList(); }
        }
      }, [
        el('span', { class: 'caret', text: '▶' }),
        el('span', { class: 'glabel', text: section.label }),
        el('span', { class: 'badge', text: String(section.panels.length) })
      ]));

      if (collapsed) return;

      if (!section.panels.length) {
        box.appendChild(el('p', { class: 'note groupempty', text: 'No panels in this group yet.' }));
        return;
      }

      // One block per series, in the order the manifest lists them, with a
      // row per release inside it. Five Hartwig releases are one box, not
      // five.
      var order = [];
      var bySeries = {};
      section.panels.forEach(function (entry) {
        var key = entry.series || entry.name;
        if (!bySeries[key]) { bySeries[key] = []; order.push(key); }
        bySeries[key].push(entry);
      });

      order.forEach(function (key) {
        var releases = bySeries[key];
        var block = el('div', { class: 'series ingroup' }, [
          el('div', { class: 'series-head' }, [
            el('span', { class: 'series-name', text: key }),
            el('span', { class: 'badge', text: String(releases.length) })
          ])
        ]);

        // Only the newest release is worth showing by default; the rest are
        // history. "Newest" is by release date, never by version string --
        // Hartwig's 5.34 predates its 3.0.0. With no dates at all, the
        // manifest's own order is the only signal, and it runs oldest first.
        var dated = releases.filter(function (e) { return e.created; });
        var latest = dated.length
          ? dated.reduce(function (a, b) { return b.created > a.created ? b : a; })
          : releases[releases.length - 1];

        // A release the user has loaded stays visible even when it is old,
        // so the sidebar never hides something the rest of the app is using.
        var shown = releases.filter(function (e) {
          return e === latest || state.panels.some(function (p) { return p.source === e.url; });
        });
        var hidden = releases.filter(function (e) { return shown.indexOf(e) < 0; });
        var open = state.expandedSeries[key];

        (open ? releases : shown).forEach(function (entry) {
          var loaded = state.panels.some(function (p) { return p.source === entry.url; });
          var full = !loaded && state.panels.length >= MAX_PANELS;
          var facts = [];
          if (entry.genes != null) facts.push(entry.genes + ' genes');
          if (entry.refGenome) facts.push(entry.refGenome);

          block.appendChild(el('div', {
            class: 'release' + (loaded ? ' isloaded' : ''),
            title: entry.description || displayName(entry)
          }, [
            // The row is inside its series block, so the tag alone names it.
            el('span', { class: 'release-label', text: vtag(entry) || entry.name }),
            el('span', { class: 'release-meta', text: facts.join(' · ') }),
            el('button', {
              class: 'btn sm' + (loaded || full ? '' : ' primary'),
              disabled: loaded || full,
              title: full ? 'Three panels at a time — remove one first' : null,
              'aria-label': (loaded ? 'Already loaded: ' : 'Add ') + displayName(entry),
              onclick: function () { addFromRepo(entry); }
            }, [loaded ? 'Loaded' : 'Add'])
          ]));
        });

        if (hidden.length) {
          var toggle = function () { state.expandedSeries[key] = !open; renderRepoList(); };
          block.appendChild(el('div', {
            class: 'series-more' + (open ? ' on' : ''),
            role: 'button', tabindex: '0',
            onclick: toggle,
            onkeydown: function (e) {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
            }
          }, [
            el('span', { class: 'caret', text: '\u25b6' }),
            open ? 'Hide older releases'
                 : hidden.length + (hidden.length === 1 ? ' older release' : ' older releases')
          ]));
        }

        box.appendChild(block);
      });
    });
  }

  function renderLoaded() {
    var box = $('loaded-list');
    clear(box);
    $('loaded-count').textContent = String(state.panels.length);

    if (!state.panels.length) { box.appendChild(el('p', { class: 'note', text: 'Nothing loaded yet.' })); return; }

    state.panels.forEach(function (p) {
      var s = D.summarise(p);
      var errs = p.issues.filter(function (i) { return i.level === 'error'; }).length;
      var warns = p.issues.filter(function (i) { return i.level === 'warn'; }).length;
      var cls = 'panel-item' + ['', ' sel-a', ' sel-b', ' sel-c'][sideIndex(p) + 1];
      var inSet = state.order.indexOf(p.id) >= 0;
      var pos = state.order.indexOf(p.id);

      box.appendChild(el('div', { class: cls }, [
        // The version rides with the name as a tag, so it is not also a
        // badge on the line below.
        el('div', { class: 'pname' }, [
          el('span', { text: p.name }),
          vtag(p) ? el('span', { class: 'vt', text: vtag(p) }) : null
        ]),
        el('div', { class: 'pmeta', text: s.total + ' genes · ' + s.onco + ' ONCO / ' + s.tsg + ' TSG · ' + s.germline + ' germline' }),
        (p.meta || {})['panel.cancerType'] ? el('div', { class: 'pmeta' }, [
          el('span', { class: 'badge', text: p.meta['panel.cancerType'] })
        ]) : null,
        (errs || warns) ? el('div', { class: 'pmeta' }, [
          errs ? el('span', { class: 'badge del', text: errs + ' error' + (errs > 1 ? 's' : '') }) : null,
          warns ? el('span', { class: 'badge warn', text: warns + ' warning' + (warns > 1 ? 's' : '') }) : null
        ]) : null,
        el('div', { class: 'pacts' }, [
          el('div', { class: 'ab-toggle' }, [
            el('button', {
              'data-side': 'A', class: state.sideA === p.id ? 'on' : '', title: 'Compare as A (left)',
              onclick: function () {
                if (state.sideB === p.id) state.sideB = state.sideA;
                state.sideA = p.id; state.abPinned = true; renderAll();
              }
            }, ['A']),
            el('button', {
              'data-side': 'B', class: state.sideB === p.id ? 'on' : '', title: 'Compare as B (right)',
              onclick: function () {
                if (state.sideA === p.id) state.sideA = state.sideB;
                state.sideB = p.id; state.abPinned = true; renderAll();
              }
            }, ['B'])
          ]),
          el('label', { class: 'chk', title: 'Include in the set operation' }, [
            el('input', {
              type: 'checkbox', checked: inSet,
              onchange: function (e) {
                if (e.target.checked) { if (state.order.indexOf(p.id) < 0) state.order.push(p.id); }
                else state.order = state.order.filter(function (x) { return x !== p.id; });
                state.overrides = {};
                renderAll();
              }
            }),
            inSet ? ('set #' + (pos + 1)) : 'in set'
          ]),
          el('button', { class: 'btn sm', title: 'Remove', onclick: function () { removePanel(p.id); } }, ['✕'])
        ])
      ]));
    });
  }

  /* ---------------------------------------------------------- overview tab */

  function renderOverview() {
    var box = $('overview-body');
    clear(box);

    var a = byId(state.sideA), b = byId(state.sideB);
    var panel = state.ovSide === 'B' ? (b || a) : (a || b);

    if (!panel) {
      box.appendChild(el('div', { class: 'card empty' }, [
        el('div', { text: 'No panel loaded yet.' }),
        el('div', { class: 'note', style: 'margin-top:6px', text: 'Add one from the repository list, drop a .tsv, or paste one.' })
      ]));
      return;
    }

    // Which of the two this tab is showing. The names live in the sticky bar
    // above now, so this only has to say A or B.
    if (a && b && a.id !== b.id) {
      box.appendChild(el('div', { class: 'row', style: 'margin-bottom:14px' }, [
        el('span', { class: 'note', text: 'Showing' }),
        el('div', { class: 'ab-toggle big' }, [
          el('button', {
            'data-side': 'A', class: state.ovSide === 'A' ? 'on' : '',
            onclick: function () { state.ovSide = 'A'; state.ovGene = null; renderOverview(); }
          }, ['A']),
          el('button', {
            'data-side': 'B', class: state.ovSide === 'B' ? 'on' : '',
            onclick: function () { state.ovSide = 'B'; state.ovGene = null; renderOverview(); }
          }, ['B'])
        ]),
        el('h2', { class: 'section', style: 'margin:0', text: displayName(panel) })
      ]));
    } else {
      box.appendChild(el('h2', { class: 'section', text: displayName(panel) }));
    }

    var s = D.summarise(panel);

    box.appendChild(renderMetaCard(panel));

    var errs = panel.issues.filter(function (i) { return i.level === 'error'; });
    var warns = panel.issues.filter(function (i) { return i.level === 'warn'; });
    if (errs.length || warns.length) {
      box.appendChild(el('details', { class: 'banner' + (errs.length ? ' error' : '') }, [
        el('summary', { style: 'cursor:pointer;font-weight:600' },
          [errs.length ? errs.length + ' error(s), ' + warns.length + ' warning(s) parsing this file'
                       : warns.length + ' warning(s) parsing this file']),
        el('ul', { class: 'issues' }, panel.issues.slice(0, 40).map(function (i) {
          return el('li', { class: i.level === 'error' ? 'err' : 'warn', text: i.msg });
        }))
      ]));
    }

    // The counts are the filter: one set of buttons, each showing how many
    // genes picking it would leave.
    box.appendChild(el('div', { class: 'stats' }, [
      ovFilterStat('all', '', String(s.total), 'genes'),
      ovFilterStat('onco', 'onco', String(s.onco), D.CATEGORY_LABELS.onco),
      ovFilterStat('tsg', 'tsg', String(s.tsg), D.CATEGORY_LABELS.tsg),
      ovFilterStat('germline', 'germline', String(s.germline), D.CATEGORY_LABELS.germline + ' reported'),
      ovFilterStat('pgx', 'pgx', String(s.pgx), D.CATEGORY_LABELS.pgx)
    ]));

    var genes = panel.genes.filter(function (g) {
      if (state.ovSearch && g.gene.toUpperCase().indexOf(state.ovSearch.toUpperCase()) < 0) return false;
      switch (state.ovFilter) {
        // Membership, not the single colour: filtering on TSG shows every
        // TSG, including the ones a chip paints germline or PGX.
        case 'onco': return g.likelihoodType === 'ONCO';
        case 'tsg': return g.likelihoodType === 'TSG';
        case 'germline': return D.isGermline(g);
        case 'pgx': return g.reportPGX;
        default: return true;
      }
    });

    box.appendChild(el('div', { class: 'row wrap', style: 'margin:14px 0 8px' }, [
      el('span', { class: 'note', text: genes.length + ' of ' + panel.genes.length + ' gene(s) shown' }),
      el('div', { style: 'flex:1' }),
      el('input', {
        type: 'search', placeholder: 'find a gene…', value: state.ovSearch, id: 'ov-search', style: 'width:180px',
        oninput: function (e) { state.ovSearch = e.target.value; keepFocus(renderOverview); }
      }),
      el('button', {
        class: 'btn sm',
        onclick: function () { copy(genes.map(function (g) { return g.gene; }).join('\n'), genes.length + ' gene names copied'); }
      }, ['Copy list']),
      el('button', {
        class: 'btn sm',
        onclick: function () { copy(genes.map(function (g) { return g.gene; }).join(', '), genes.length + ' gene names copied'); }
      }, ['Copy comma-separated'])
    ]));

    if (!genes.length) {
      box.appendChild(el('div', { class: 'card empty', text: 'No gene matches that filter.' }));
      return;
    }

    var chips = el('div', { class: 'chips' });
    genes.forEach(function (g) {
      var open = state.ovGene === g.gene;
      chips.appendChild(el('button', {
        class: 'chip ' + D.geneCategory(g) + (D.isGermline(g) ? ' gl' : '') + (open ? ' on' : ''),
        // Colour says ONCO/TSG/PGX and the dotted outline says germline, so
        // between them the chip carries every category. The title spells them
        // out anyway, for anyone who would rather read than decode.
        title: D.geneCategories(g).map(function (c) { return D.CATEGORY_LABELS[c]; }).join(' · '),
        onclick: function () { state.ovGene = open ? null : g.gene; renderOverview(); }
      }, [g.gene]));
    });
    box.appendChild(chips);

    if (state.ovGene) {
      var g = panel.genes.filter(function (x) { return x.gene === state.ovGene; })[0];
      if (g) {
        var f = el('div', { class: 'card', style: 'margin-top:14px;padding:12px 14px' }, [
          el('div', { class: 'row', style: 'margin-bottom:8px' }, [
            el('strong', { class: 'mono', text: g.gene }),
            // Every category it is in, so the one colour on its chip is
            // accounted for rather than left to be guessed at.
            el('div', { class: 'row', style: 'gap:4px' }, D.geneCategories(g).map(function (c) {
              return el('span', { class: 'badge ' + c, text: D.CATEGORY_LABELS[c] });
            })),
            el('div', { style: 'flex:1' }),
            el('button', { class: 'btn sm', onclick: function () { state.ovGene = null; renderOverview(); } }, ['Close'])
          ])
        ]);
        var grid = el('div', { class: 'dfields', style: 'padding-left:0' });
        D.COLUMNS.forEach(function (c) {
          if (c.name === 'gene') return;
          var v = D.fmtValue(c, g[c.name]);
          var off = v === 'false' || v === 'NONE' || v === '';
          grid.appendChild(el('div', { class: 'dfield' }, [
            el('span', { class: 'fname', text: c.name }),
            el('span', { class: off ? 'faint' : 'new', text: v || '∅' })
          ]));
        });
        f.appendChild(grid);
        box.appendChild(f);
      }
    }
  }

  function renderMetaCard(panel) {
    var meta = panel.meta || {};
    var present = D.META_KEYS.filter(function (m) { return meta[m.key]; });

    if (!present.length) {
      return el('div', { class: 'banner', style: 'margin-bottom:4px' }, [
        'No panel metadata in this file — no creator, cancer type or version. ',
        el('span', { class: 'note', text: 'The Merge & export tab can add a header block.' })
      ]);
    }

    // Collapsed by default: of ten fields only the identity is wanted at a
    // glance, and the rest pushed the gene list off the first screen. The
    // open/closed choice is held in state so a re-render does not undo it.
    var card = el('details', {
      class: 'card metacard',
      open: state.metaOpen,
      ontoggle: function (e) { state.metaOpen = e.target.open; }
    }, [
      el('summary', { class: 'metahead' }, [
        el('span', { class: 'mono mt', text: displayName(panel) }),
        meta['panel.cancerType']
          ? el('span', { class: 'badge', text: meta['panel.cancerType'] }) : null,
        el('span', { style: 'flex:1' }),
        el('span', { class: 'badge', text: panel.metaMode === 'comment' ? '# header block' : 'metadata columns' })
      ])
    ]);
    var dl = el('div', { class: 'metagrid' });
    present.forEach(function (m) {
      dl.appendChild(el('span', { class: 'mk', text: m.label }));
      dl.appendChild(el('span', { class: 'mv mono', text: meta[m.key] }));
    });
    card.appendChild(dl);
    return card;
  }

  /* ----------------------------------------------------------- compare tab */

  function renderCompare() {
    var box = $('compare-body');
    clear(box);

    var a = byId(state.sideA), b = byId(state.sideB);
    if (!a || !b) {
      box.appendChild(el('div', { class: 'card empty' }, [
        el('div', {}, ['Load two panels, then mark one ', el('strong', { text: 'A' }), ' and one ', el('strong', { text: 'B' }), ' in the sidebar.']),
        el('div', { class: 'note', style: 'margin-top:6px' }, ['Panels come from the repository list, a dropped file, or pasted text.'])
      ]));
      return;
    }
    if (a.id === b.id) {
      box.appendChild(el('div', { class: 'card empty', text: 'A and B are the same panel.' }));
      return;
    }

    var d = D.diff(a, b);

    // The counts are the filter here too. 'changes' is the base state -- the
    // three kinds of change together -- and each other tile narrows to one
    // kind; clicking the active tile returns to it.
    var changed = d.counts.added + d.counts.removed + d.counts.modified;
    box.appendChild(el('div', { class: 'stats' }, [
      diffFilterStat('changes', '', String(changed), 'changed'),
      diffFilterStat('added', 'sideb', '+' + d.counts.added, 'only in B'),
      diffFilterStat('removed', 'sidea', '−' + d.counts.removed, 'only in A'),
      diffFilterStat('modified', 'mod', '~' + d.counts.modified, 'settings changed'),
      diffFilterStat('same', '', String(d.counts.same), 'identical')
    ]));

    // controls
    box.appendChild(el('div', { class: 'row wrap', style: 'margin-bottom:12px' }, [
      el('div', { class: 'tabs', style: 'border:0;margin:0' }, [
        viewBtn('gene', 'Gene view'),
        viewBtn('patch', 'Unified patch')
      ]),
      el('div', { style: 'flex:1' }),
      el('input', {
        type: 'search', placeholder: 'filter genes…', value: state.search, id: 'cmp-search', style: 'width:180px',
        oninput: function (e) { state.search = e.target.value; keepFocus(renderCompare); }
      })
    ]));

    if (state.diffView === 'patch') {
      // The patch view is a real unified diff, so it keeps the ---/+++ bar
      // that a patch is expected to carry. The gene view is a table and
      // names its panels in the header instead.
      box.appendChild(el('div', { class: 'diff-head' }, [
        el('span', { class: 'fa', text: '--- a/' + displayName(a) }),
        el('span', { class: 'fb', text: '+++ b/' + displayName(b) })
      ]));
      box.appendChild(renderPatch(a, b));
      return;
    }

    var rows = d.rows.filter(function (r) {
      if (state.diffFilter === 'changes') { if (r.status === 'same') return false; }
      else if (r.status !== state.diffFilter) return false;
      if (state.search && r.gene.toUpperCase().indexOf(state.search.toUpperCase()) < 0) return false;
      return true;
    });

    // Four columns: the gene, the category it holds on each side, and what
    // kind of change it is. The per-side categories make a reclassification
    // readable without expanding the row.
    var table = el('table', { class: 'genetable' });
    // Two header rows: the side letters, then which panel each one is. The
    // letters alone were only resolvable against the bar at the top of the
    // page, and in a table the answer belongs over its own column.
    function sideHead(side, panel) {
      return el('th', { class: 'c' + side.toLowerCase() + ' pcol' }, [
        el('span', { class: 'pn', text: panel.name }),
        vtag(panel) ? el('span', { class: 'vt', text: vtag(panel) }) : null
      ]);
    }
    table.appendChild(el('thead', {}, [
      el('tr', {}, [
        el('th', { text: 'gene' }),
        el('th', { class: 'ca', text: 'A' }),
        el('th', { class: 'cb', text: 'B' }),
        el('th', { class: 'cchange', text: 'change' })
      ]),
      el('tr', { class: 'panelrow' }, [
        el('th', {}),
        sideHead('A', a),
        sideHead('B', b),
        el('th', {})
      ])
    ]));
    var tbody = el('tbody');
    table.appendChild(tbody);

    function catCell(g) {
      if (!g) return el('span', { class: 'none', text: '—' });
      var k = D.geneCategory(g);
      return el('span', {
        class: 'badge ' + k + (D.isGermline(g) ? ' gl' : ''),
        title: D.geneCategories(g).map(function (c) { return D.CATEGORY_LABELS[c]; }).join(' · '),
        text: D.CATEGORY_LABELS[k]
      });
    }

    var list = el('div', { class: 'difflist' });
    if (!rows.length) {
      list.appendChild(el('div', { class: 'empty', text: state.search ? 'No gene matches that filter.' : 'Nothing in this category.' }));
    } else {
      list.appendChild(table);
    }

    rows.slice(0, 1500).forEach(function (r) {
      var sign = r.status === 'added' ? '+' : r.status === 'removed' ? '−' : r.status === 'modified' ? '~' : ' ';
      var rec = r.b || r.a;
      var open = !!state.openRows[r.gene];
      var expandable = r.status === 'modified' || r.status === 'added' || r.status === 'removed';
      var change = r.status === 'modified'
        ? r.fields.length + ' field' + (r.fields.length > 1 ? 's' : '')
        : r.status === 'added' ? 'only in B'
        : r.status === 'removed' ? 'only in A' : 'identical';

      tbody.appendChild(el('tr', {
        class: 'drow ' + r.status + (open ? ' open' : '') + (expandable ? '' : ' flat'),
        onclick: function () {
          if (!expandable) return;
          state.openRows[r.gene] = !state.openRows[r.gene];
          renderCompare();
        }
      }, [
        el('td', { class: 'gene' }, [
          el('span', { class: 'caret', text: expandable ? '▶' : '' }),
          el('span', { class: 'sign', text: sign }),
          el('span', { text: r.gene })
        ]),
        el('td', {}, [catCell(r.a)]),
        el('td', {}, [catCell(r.b)]),
        el('td', { class: 'hint', text: change })
      ]));

      if (open) {
        var f = el('div', { class: 'dfields' });
        // One column per panel, headed A and B, so a value is read off the
        // side it belongs to rather than inferred from arrow direction.
        f.appendChild(el('div', { class: 'dfield dfhead' }, [
          el('span', { class: 'fname', text: 'field' }),
          el('span', { class: 'sideA', text: 'A' }),
          el('span', { class: 'sideB', text: 'B' })
        ]));

        function cell(side, value) {
          var empty = !value;
          return el('span', {
            class: 'side' + side + (empty ? ' none' : ''),
            text: empty ? '—' : value
          });
        }

        if (r.status === 'modified') {
          r.fields.forEach(function (x) {
            f.appendChild(el('div', { class: 'dfield' }, [
              el('span', { class: 'fname', text: x.field }),
              cell('A', x.from),
              cell('B', x.to)
            ]));
          });
        } else {
          // Present in one panel only: its column carries the value, the
          // other shows an em dash so the columns still line up.
          var inB = r.status === 'added';
          D.COLUMNS.forEach(function (c) {
            if (c.name === 'gene') return;
            var v = D.fmtValue(c, rec[c.name]);
            f.appendChild(el('div', { class: 'dfield' }, [
              el('span', { class: 'fname', text: c.name }),
              cell('A', inB ? '' : v),
              cell('B', inB ? v : '')
            ]));
          });
        }
        tbody.appendChild(el('tr', { class: 'ddetail ' + r.status }, [
          el('td', { colspan: '4' }, [f])
        ]));
      }
    });

    if (rows.length > 1500) list.appendChild(el('div', { class: 'empty', text: 'Showing the first 1500 of ' + rows.length + ' rows.' }));
    // Half the page, since four narrow columns do not need more than that.
    box.appendChild(el('div', { class: 'genecmp' }, [list]));
  }

  function viewBtn(key, label) {
    return el('button', {
      class: state.diffView === key ? 'on' : '',
      onclick: function () { state.diffView = key; renderCompare(); }
    }, [label]);
  }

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

  // The Compare tab's equivalent. Its base state is 'changes' rather than
  // 'all', because the identical rows are the great majority and showing
  // them by default buries the thing you came to look at.
  function diffFilterStat(key, cls, n, label) {
    var on = state.diffFilter === key;
    return stat(cls, n, label, function () {
      state.diffFilter = (on && key !== 'changes') ? 'changes' : key;
      renderCompare();
    }, on);
  }

  // Clicking the active category clears back to all, so one set of buttons
  // both selects and deselects.
  function ovFilterStat(key, cls, n, label) {
    var on = state.ovFilter === key;
    return stat(cls, n, label, function () {
      state.ovFilter = (on && key !== 'all') ? 'all' : key;
      state.ovGene = null;
      renderOverview();
    }, on);
  }

  function renderPatch(a, b) {
    var lines = D.unifiedDiff(a, b, 3);
    var names = D.COLUMNS.map(function (c) { return c.name; });

    // A table rather than a <pre>: the column names then stay with their
    // values instead of scrolling away, and a row's colour runs the full
    // width of the table rather than stopping where its text does. The
    // headings are set vertically, because 23 columns of prose-length names
    // across the top is unreadable at any sensible width.
    var table = el('table', { class: 'patchtable' });
    table.appendChild(el('thead', {}, [el('tr', {},
      [el('th', { class: 'psign' }, [el('span', { text: ' ' })])].concat(
        names.map(function (n) { return el('th', {}, [el('span', { text: n })]); })
      )
    )]));

    var tbody = el('tbody');
    var span = names.length + 1;
    lines.forEach(function (l) {
      if (l.t === 'hdr' || l.t === 'hunk') {
        // The patch's own preamble is all shown elsewhere now: the file names
        // by the bar above, the column names by the table header. Dropping it
        // here is display only -- the copied text still carries every line,
        // because there it is the only column key there is.
        if (l.t === 'hdr' && (l.s.indexOf('--- ') === 0 || l.s.indexOf('+++ ') === 0 ||
                              (l.s.indexOf('# ') === 0 && l.s.indexOf('\t') > 0))) return;
        tbody.appendChild(el('tr', { class: 'prow ' + (l.t === 'hunk' ? 'hunk' : 'hdr') }, [
          el('td', { colspan: String(span), text: l.s })
        ]));
        return;
      }
      var cls = l.t === '+' ? 'add' : l.t === '-' ? 'del' : 'ctx';
      var cells = l.s.split('\t');
      tbody.appendChild(el('tr', { class: 'prow ' + cls },
        [el('td', { class: 'psign', text: l.t })].concat(
          names.map(function (n, i) {
            var v = cells[i];
            return el('td', { class: v ? '' : 'none', text: v || '·' });
          })
        )
      ));
    });
    table.appendChild(tbody);

    var pre = el('div', { class: 'patch' }, [table]);
    var wrap = el('div', {}, [
      el('div', { class: 'row', style: 'margin:10px 0' }, [
        el('button', {
          class: 'btn sm',
          onclick: function () {
            var txt = lines.map(function (l) { return ((l.t === '+' || l.t === '-' || l.t === ' ') ? l.t : '') + l.s; }).join('\n');
            copy(txt, 'Patch copied');
          }
        }, ['Copy patch'])
      ]),
      pre
    ]);
    return wrap;
  }

  /* ------------------------------------------------------------ export tab */

  function renderExport() {
    var box = $('export-body');
    clear(box);

    var panels = selectedPanels();

    box.appendChild(el('h2', { class: 'section', text: 'Set operation' }));
    var grid = el('div', { class: 'opgrid' });
    // Each operation declares how many operands it needs; see OPERATIONS in
    // panel.js. Deciding it here instead would let the card and the result
    // disagree, which is how "B + A" came to be the only one greyed out.
    var needed = function (key) { return D.OPERATIONS[key].minPanels || 1; };
    var short = function (key) { return panels.length < needed(key); };
    if (short(state.op)) state.op = 'union';

    Object.keys(D.OPERATIONS).forEach(function (key) {
      var o = D.OPERATIONS[key];
      var off = short(key);
      grid.appendChild(el('div', {
        class: 'opcard' + (state.op === key ? ' on' : '') + (off ? ' off' : ''),
        role: 'button', tabindex: off ? '-1' : '0',
        'aria-disabled': off ? 'true' : null,
        title: off ? (needed(key) > 1 ? 'Tick ' + needed(key) + ' panels to use this'
                                      : 'Tick a panel to use this') : null,
        onclick: function () { if (off) return; state.op = key; renderExport(); },
        onkeydown: function (e) {
          if (off) return;
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); state.op = key; renderExport(); }
        }
      }, [
        el('div', { class: 'opname' }, [el('span', { class: 'opglyph', text: o.glyph }), o.label]),
        el('div', { class: 'opdesc', text: o.desc })
      ]));
    });
    box.appendChild(grid);

    if (panels.length < 1) {
      box.appendChild(el('div', { class: 'card empty', text: 'Tick at least one panel in the sidebar to include it in the set operation.' }));
      return;
    }

    box.appendChild(el('p', { class: 'note', style: 'margin:10px 0 14px' }, [
      'Operands, in order: ',
      el('span', { class: 'mono', text: panels.map(displayName).join('  ·  ') }),
      state.op === 'overlapAB' ? '  (A supplies the gene list)'
        : state.op === 'overlapBA' ? '  (B supplies the gene list)' : ''
    ]));

    // conflict rule
    box.appendChild(el('div', { class: 'row wrap', style: 'margin-bottom:14px' }, [
      el('label', { class: 'field', style: 'margin:0;max-width:280px' }, [
        el('span', {}, ['When a gene appears in several panels']),
        el('select', {
          onchange: function (e) { state.rule = e.target.value; state.overrides = {}; renderExport(); }
        }, [
          opt('permissive', 'Most permissive (widen)', state.rule),
          opt('first', 'Take the first panel\'s settings', state.rule),
          opt('last', 'Take the last panel\'s settings', state.rule)
        ])
      ])
    ]));

    var result = D.combine(state.op, panels, state.rule, state.overrides);
    var meta = D.deriveMeta(state.op, panels, state.metaEdits);
    var metaIssues = state.metaMode === 'none' ? [] : D.validateMeta(meta);
    // The merged records have already been through coerce(), so a bad value
    // reads back as its default and validates clean. The sources' own parse
    // errors have to carry through or they would export silently.
    var sourceIssues = [];
    panels.forEach(function (p) {
      p.issues.forEach(function (i) {
        if (i.level !== 'error') return;
        sourceIssues.push({ level: 'error', msg: displayName(p) + ': ' + i.msg });
      });
    });
    var issues = sourceIssues.concat(D.validate(result.genes)).concat(metaIssues);
    var errors = issues.filter(function (i) { return i.level === 'error'; });
    var warns = issues.filter(function (i) { return i.level === 'warn'; });

    box.appendChild(el('div', { class: 'vennrow' }, [
      renderVenn(panels, state.op),
      el('div', { class: 'vennstats' }, [
        el('div', { class: 'stats' }, [
          stat('', String(result.genes.length), 'genes in result'),
          stat(result.conflicts.length ? 'mod' : '', String(result.conflicts.length), 'genes with differences'),
          stat(errors.length ? 'err' : 'ok', String(errors.length), 'validation errors'),
          stat(warns.length ? 'warn' : '', String(warns.length), 'warnings')
        ]),
        mergeRulesBox()
      ])
    ]));

    // conflicts
    if (result.conflicts.length) {
      var hard = result.conflicts.filter(function (c) { return c.fields.some(function (f) { return f.hard; }); });
      var det = el('details', { class: 'card', style: 'padding:10px 12px;margin-bottom:14px' }, [
        el('summary', { style: 'cursor:pointer;font-weight:600' }, [
          result.conflicts.length + ' gene(s) differ between source panels',
          hard.length ? el('span', { class: 'badge del', style: 'margin-left:8px', text: hard.length + ' ONCO/TSG clash' }) : null
        ])
      ]);
      var tw = el('div', { class: 'tablewrap', style: 'margin-top:10px' });
      var tbl = el('table', { class: 'preview' });
      // One column per selected panel, headed by its letter, so a differing
      // value sits under the panel it came from instead of in a "a | b" string.
      tbl.appendChild(el('tr', {}, [th('gene'), th('field')]
        .concat(panels.map(function (p) {
          var si = sideIndex(p);
          return el('th', {
            class: 'sidehead s' + si, title: p.name,
            text: String.fromCharCode(65 + si)
          });
        }))
        .concat([th('resolved as'), th('force source')])));

      result.conflicts.slice(0, 400).forEach(function (c) {
        var sel = el('select', {
          style: 'min-width:150px',
          onchange: function (e) {
            if (e.target.value) state.overrides[c.gene] = e.target.value;
            else delete state.overrides[c.gene];
            renderExport();
          }
        }, [el('option', { value: '', text: '(use rule)' })].concat(c.sourceIds.map(function (id, i) {
          var o = el('option', { value: id, text: c.sources[i] });
          if (state.overrides[c.gene] === id) o.setAttribute('selected', '');
          return o;
        })));
        // One row per differing field; the gene, the resolution and the
        // override control span them.
        var span = String(c.fields.length);
        c.fields.forEach(function (f, fi) {
          var cells = [];
          if (fi === 0) cells.push(el('td', { rowspan: span, text: c.gene }));
          cells.push(el('td', { class: 'fieldname', text: f.field }));

          panels.forEach(function (p) {
            var k = c.sourceIds.indexOf(p.id);
            var v = k >= 0 ? f.values[k] : '';
            cells.push(el('td', {
              class: 'sidecell s' + sideIndex(p) + (v ? '' : ' none'),
              text: v || '—'
            }));
          });

          if (fi === 0) {
            cells.push(el('td', { rowspan: span, text: state.overrides[c.gene] ? 'forced' : state.rule }));
            cells.push(el('td', { rowspan: span }, [sel]));
          }
          tbl.appendChild(el('tr', { class: f.hard ? 'conflict' : '' }, cells));
        });
      });
      tw.appendChild(tbl);
      det.appendChild(tw);
      if (result.conflicts.length > 400) det.appendChild(el('p', { class: 'note', text: 'Showing the first 400.' }));
      box.appendChild(det);
    }

    // validation
    if (errors.length || warns.length) {
      box.appendChild(el('div', { class: 'banner' + (errors.length ? ' error' : '') }, [
        el('strong', { text: errors.length ? 'Export blocked — fix these first:' : 'Valid, with warnings:' }),
        el('ul', { class: 'issues' }, issues.slice(0, 50).map(function (i) {
          return el('li', { class: i.level === 'error' ? 'err' : 'warn', text: i.msg });
        })),
        issues.length > 50 ? el('p', { class: 'note', text: '…and ' + (issues.length - 50) + ' more.' }) : null
      ]));
    } else {
      box.appendChild(el('div', { class: 'banner ok', text: 'Valid — every required column is present and every value parses the way DriverGeneFile.read() expects.' }));
    }

    // metadata for the exported panel
    box.appendChild(renderMetaForm(meta));

    // export controls
    var defaultName = suggestName(panels);
    box.appendChild(el('div', { class: 'row wrap', style: 'margin:14px 0 10px;align-items:flex-end' }, [
      el('label', { class: 'field', style: 'margin:0;flex:1;min-width:260px;max-width:460px' }, [
        el('span', {}, ['File name']),
        el('input', { type: 'text', id: 'out-name', value: defaultName, spellcheck: 'false' })
      ]),
      el('button', {
        class: 'btn primary', disabled: errors.length > 0,
        onclick: function () { download(buildTsv(result, meta), $('out-name').value || defaultName); }
      }, ['Download TSV']),
      el('button', {
        class: 'btn', disabled: errors.length > 0,
        onclick: function () { copy(buildTsv(result, meta), 'TSV copied'); }
      }, ['Copy'])
    ]));

    if (result.extraColumns.length) {
      box.appendChild(el('p', { class: 'note', style: 'margin-bottom:10px' }, [
        'Non-standard columns carried through after the ' + D.COLUMNS.length + ' standard ones: ',
        el('span', { class: 'mono', text: result.extraColumns.join(', ') }),
        '. hmftools ignores them.'
      ]));
    }

    // preview
    box.appendChild(el('h2', { class: 'section', text: 'Preview' }));
    var conflictGenes = {};
    result.conflicts.forEach(function (c) { conflictGenes[c.gene] = 1; });
    var metaCols = state.metaMode === 'columns'
      ? D.META_KEYS.filter(function (m) { return meta[m.key]; })
      : [];
    var wrap = el('div', { class: 'tablewrap' });
    var t = el('table', { class: 'preview' });
    t.appendChild(el('tr', {}, D.COLUMNS.map(function (c) { return th(c.name); })
      .concat(metaCols.map(function (m) { return el('th', { class: 'metacol', text: m.column }); }))));
    result.genes.slice(0, 300).forEach(function (g) {
      t.appendChild(el('tr', { class: conflictGenes[g.gene] ? 'conflict' : '' },
        D.COLUMNS.map(function (c) { return el('td', { text: D.fmtValue(c, g[c.name]) }); })
          .concat(metaCols.map(function (m) { return el('td', { class: 'metacol', text: meta[m.key] }); }))));
    });
    wrap.appendChild(t);
    box.appendChild(wrap);
    if (result.genes.length > 300) box.appendChild(el('p', { class: 'note', text: 'Showing the first 300 of ' + result.genes.length + ' genes; the download contains all of them.' }));
  }

  /*
   * Metadata edits change the preview, the validation list and the derived
   * fields, so the tab has to re-render — but re-rendering on blur destroys the
   * button the user is mid-click on, and the click is then lost. Debounce
   * instead, and put the caret back where it was.
   */
  var metaRenderTimer;
  function scheduleExportRender() {
    clearTimeout(metaRenderTimer);
    metaRenderTimer = setTimeout(function () {
      var active = document.activeElement;
      var key = (active && active.getAttribute) ? active.getAttribute('data-meta-key') : null;
      var caret = key ? active.selectionStart : null;

      renderExport();

      if (key) {
        var again = document.querySelector('[data-meta-key="' + key + '"]');
        if (again) {
          again.focus();
          try { again.setSelectionRange(caret, caret); } catch (e) { /* not a text input */ }
        }
      }
    }, 300);
  }

  /* ------------------------------------------------------------------ venn */

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var vennSeq = 0;

  function sel(tag, props, kids) {
    var n = document.createElementNS(SVG_NS, tag);
    if (props) Object.keys(props).forEach(function (k) {
      if (k === 'text') n.textContent = props[k];
      else if (props[k] != null) n.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  // Circle centres and per-region label positions, per panel count.
  var VENN_GEOMETRY = {
    1: {
      viewBox: '0 0 260 170', r: 62,
      circles: [{ cx: 130, cy: 85 }],
      labels: { '0': [130, 85] },
      letters: [{ x: 130, y: 18, anchor: 'middle' }]
    },
    2: {
      viewBox: '0 0 260 170', r: 60,
      circles: [{ cx: 100, cy: 88 }, { cx: 160, cy: 88 }],
      labels: { '0': [72, 88], '1': [188, 88], '0,1': [130, 88] },
      letters: [{ x: 52, y: 40, anchor: 'middle' }, { x: 208, y: 40, anchor: 'middle' }]
    },
    3: {
      viewBox: '0 0 260 220', r: 56,
      circles: [{ cx: 102, cy: 82 }, { cx: 158, cy: 82 }, { cx: 130, cy: 132 }],
      labels: {
        '0': [74, 66], '1': [186, 66], '2': [130, 175],
        '0,1': [130, 60], '0,2': [92, 123], '1,2': [168, 123],
        '0,1,2': [130, 103]
      },
      letters: [
        { x: 54, y: 40, anchor: 'middle' },
        { x: 206, y: 40, anchor: 'middle' },
        { x: 130, y: 203, anchor: 'middle' }
      ]
    }
  };

  function subsetsOf(n) {
    var out = [];
    for (var mask = 1; mask < (1 << n); mask++) {
      var members = [];
      for (var i = 0; i < n; i++) if (mask & (1 << i)) members.push(i);
      out.push(members);
    }
    return out;
  }

  function renderVenn(panels, op) {
    var n = panels.length;
    var counts = D.regionCounts(panels);

    var g = VENN_GEOMETRY[n];
    var uid = 'v' + (++vennSeq);
    var svg = sel('svg', {
      viewBox: g.viewBox, class: 'vennsvg', role: 'img',
      'aria-label': D.OPERATIONS[op].label + ' of ' + n + ' panels'
    });

    var defs = sel('defs');
    g.circles.forEach(function (c, i) {
      defs.appendChild(sel('clipPath', { id: uid + 'c' + i }, [sel('circle', { cx: c.cx, cy: c.cy, r: g.r })]));
    });

    var vb = g.viewBox.split(' ');
    var subsets = subsetsOf(n);

    subsets.forEach(function (members, idx) {
      var outside = [];
      for (var i = 0; i < n; i++) if (members.indexOf(i) < 0) outside.push(i);
      if (!outside.length) return;
      defs.appendChild(sel('mask', { id: uid + 'm' + idx }, [
        sel('rect', { x: vb[0], y: vb[1], width: vb[2], height: vb[3], fill: 'white' })
      ].concat(outside.map(function (i) {
        return sel('circle', { cx: g.circles[i].cx, cy: g.circles[i].cy, r: g.r, fill: 'black' });
      }))));
    });
    svg.appendChild(defs);

    // One filled region per subset. Members intersect through nested clips,
    // non-members are subtracted by the mask.
    subsets.forEach(function (members, idx) {
      var key = members.join(',');
      var included = D.regionIncluded(op, members, n);
      var count = counts[key] || 0;

      var rect = sel('rect', {
        x: vb[0], y: vb[1], width: vb[2], height: vb[3],
        // Fill from the panels the region belongs to, by their A/B/C
        // identity rather than their position in the selection.
        class: 'vregion r' + members.map(function (m) { return sideIndex(panels[m]); }).sort().join('') +
          (included ? ' on' : '') + (count ? '' : ' zero'),
        mask: members.length === n ? null : 'url(#' + uid + 'm' + idx + ')'
      });

      var node = rect;
      for (var i = members.length - 1; i >= 0; i--) {
        node = sel('g', { 'clip-path': 'url(#' + uid + 'c' + members[i] + ')' }, [node]);
      }
      svg.appendChild(node);
    });

    g.circles.forEach(function (c, i) {
      svg.appendChild(sel('circle', {
        cx: c.cx, cy: c.cy, r: g.r, class: 'voutline s' + sideIndex(panels[i])
      }));
    });

    subsets.forEach(function (members) {
      var key = members.join(',');
      var pos = g.labels[key];
      if (!pos) return;
      var count = counts[key] || 0;
      var included = D.regionIncluded(op, members, n);
      svg.appendChild(sel('text', {
        x: pos[0], y: pos[1] + 4, 'text-anchor': 'middle',
        class: 'vcount' + (included ? ' on' : '') + (count ? '' : ' zero'),
        text: String(count)
      }));
    });

    // Only the letter goes in the diagram — panel names are long enough to
    // collide, so they live in an HTML legend underneath where they can wrap.
    g.letters.forEach(function (pos, i) {
      var si = sideIndex(panels[i]);
      svg.appendChild(sel('text', {
        x: pos.x, y: pos.y, 'text-anchor': pos.anchor, class: 'vletter s' + si,
        text: String.fromCharCode(65 + si)
      }));
    });

    var legend = el('ul', { class: 'vlegend' }, panels.map(function (p) {
      var si = sideIndex(p);
      return el('li', { title: p.name }, [
        el('span', { class: 'vkey s' + si, text: String.fromCharCode(65 + si) }),
        el('span', { class: 'vlabel', text: p.name })
      ]);
    }));

    return el('div', { class: 'venn' }, [svg, legend]);
  }

  /* Beyond three panels a Venn cannot be drawn honestly, so show how many
   * genes are shared by how many panels, and which of those the op keeps. */

  function renderMetaForm(meta) {
    var card = el('div', { class: 'card metacard', style: 'margin:16px 0' }, [
      el('div', { class: 'metahead' }, [
        el('span', { text: 'Panel metadata' }),
        el('div', { style: 'flex:1' }),
        el('select', {
          style: 'width:auto',
          onchange: function (e) { state.metaMode = e.target.value; renderExport(); }
        }, [
          opt('columns', 'as metadata columns (safe today)', state.metaMode),
          opt('comment', 'as a # header block', state.metaMode),
          opt('none', 'no metadata', state.metaMode)
        ])
      ])
    ]);

    if (state.metaMode === 'comment') {
      card.appendChild(el('div', { class: 'banner error', style: 'margin:10px 0 0' }, [
        el('strong', { text: 'hmftools cannot read this yet. ' }),
        'DriverGeneFile.fromLines() takes the first line as the column header and strips no comments, so a "#" block ' +
        'breaks the load. Use metadata columns until the reader skips leading "#" lines — the README has the patch.'
      ]));
    } else if (state.metaMode === 'columns') {
      card.appendChild(el('p', { class: 'note', style: 'margin:8px 0 0' },
        ['Written as extra columns after the ' + D.COLUMNS.length + ' standard ones, repeated on every row. ' +
         'hmftools looks columns up by name and ignores these.']));
    }

    if (state.metaMode !== 'none') {
      var form = el('div', { class: 'metaform' });
      D.META_KEYS.forEach(function (m) {
        var value = state.metaEdits[m.key] !== undefined ? state.metaEdits[m.key] : (meta[m.key] || '');
        var derived = state.metaEdits[m.key] === undefined && meta[m.key];
        var input;

        if (m.key === 'panel.cancerType') {
          input = el('select', {
            onchange: function (e) { state.metaEdits[m.key] = e.target.value; renderExport(); }
          }, [el('option', { value: '', text: '(not set)' })].concat(D.CANCER_TYPES.map(function (t) {
            return opt(t, t, value);
          })));
        } else if (m.key === 'panel.refGenome') {
          input = el('select', {
            onchange: function (e) { state.metaEdits[m.key] = e.target.value; renderExport(); }
          }, [el('option', { value: '', text: '(not set)' })].concat(D.REF_GENOMES.map(function (t) {
            return opt(t, t, value);
          })));
        } else {
          input = el('input', {
            type: 'text', value: value, spellcheck: 'false',
            'data-meta-key': m.key,
            placeholder: m.key === 'panel.version' ? 'v1.0.0 — the git release tag' : '',
            oninput: function (e) { state.metaEdits[m.key] = e.target.value; scheduleExportRender(); }
          });
        }

        form.appendChild(el('label', { class: 'field', style: 'margin:0' }, [
          el('span', {}, [m.label, derived ? el('span', { class: 'badge', style: 'margin-left:6px', text: 'derived' }) : null]),
          input
        ]));
      });
      card.appendChild(form);

      var mIssues = D.validateMeta(meta);
      if (mIssues.length) {
        card.appendChild(el('ul', { class: 'issues', style: 'margin-top:8px' }, mIssues.map(function (i) {
          return el('li', { class: i.level === 'error' ? 'err' : 'warn', text: i.msg });
        })));
      }

      if (state.metaMode === 'comment') {
        var preview = ['##' + D.FORMAT_KEY + '=' + D.FORMAT_VERSION];
        D.META_KEYS.forEach(function (m) { if (meta[m.key]) preview.push('##' + m.key + '=' + meta[m.key]); });
        card.appendChild(el('pre', { class: 'patch', style: 'margin-top:10px;max-height:180px' },
          preview.map(function (l) { return el('span', { class: 'pl hdr', text: l }); })));
      }
    }

    return card;
  }

  function mergeRulesBox() {
    var rows = [
      ['boolean flags', 'OR across panels — any panel that reports it wins.'],
      ['hetDeletionThreshold', 'highest value (reports more het deletions).'],
      ['amplificationRatio', 'lowest value (reports more amplifications).'],
      ['germline enums', 'widest setting; WILDTYPE_LOST + VARIANT_NOT_LOST widen to ANY.'],
      ['additionalReportedTranscripts', 'union of the transcript lists.'],
      ['likelihoodType', 'ONCO and TSG cannot be combined — the first panel\'s call is kept and the gene is flagged.']
    ];
    return el('details', { class: 'rules' }, [
      el('summary', { text: 'How "most permissive" resolves each field' }),
      el('table', {}, rows.map(function (r) {
        return el('tr', {}, [el('td', { text: r[0] }), el('td', { text: r[1] })]);
      }))
    ]);
  }

  function buildTsv(result, meta) {
    return D.toTsv(result.genes, {
      extraColumns: result.extraColumns,
      meta: meta,
      metaMode: state.metaMode
    });
  }

  function suggestName(panels) {
    var tag = { union: 'union', intersect: 'intersect', overlapAB: 'a-plus-b', overlapBA: 'b-plus-a' }[state.op];
    var slug = panels.map(function (p) { return p.name.replace(/\.DriverGenePanel\.tsv$/i, '').replace(/[^A-Za-z0-9._-]+/g, '-'); }).join('_');
    if (slug.length > 60) slug = panels.length + '-panels';
    return tag + '_' + slug + '.DriverGenePanel.tsv';
  }

  function th(text) { return el('th', { text: text }); }
  function opt(value, label, cur) {
    var o = el('option', { value: value, text: label });
    if (cur === value) o.setAttribute('selected', '');
    return o;
  }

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

  // Which panels are loaded and what role each holds. Shown above the tabs on
  // every tab, because A and B are referred to by letter and colour all over
  // the app and the names behind them were only ever on the Overview.
  function renderPanelBar() {
    var bar = $('panelbar');
    clear(bar);
    if (!state.panels.length) { bar.hidden = true; return; }
    bar.hidden = false;

    state.panels.slice().sort(function (p, q) { return sideIndex(p) - sideIndex(q); })
      .forEach(function (p) {
        var i = sideIndex(p);
        var tag = vtag(p);
        bar.appendChild(el('span', { class: 'pslot s' + i, title: displayName(p) }, [
          el('span', { class: 'sl', text: 'ABC'.charAt(i) }),
          el('span', { class: 'pn', text: p.name }),
          tag ? el('span', { class: 'vt', text: tag }) : null,
          el('span', { class: 'pc', text: p.genes.length + ' genes' })
        ]));
      });
  }

  /* --------------------------------------------------------------- review */

  /** Evidence sits beside genepanels/ rather than inside it, so it cannot
   *  reuse sourceBase(). */
  function evidenceBase() {
    var s = state.source;
    if (!s.repo) return 'evidence/';
    return 'https://raw.githubusercontent.com/' + s.repo + '/' +
      encodeURIComponent(s.ref) + '/evidence/';
  }

  // Strongest-positive to strongest-negative, with 'insufficient' as the
  // neutral middle. The filter tiles read left to right in this order and the
  // colour scale runs green -> white -> magenta along it, so position and
  // colour say the same thing twice. build_evidence_index.py emits the index
  // in this order too; this copy is what the app falls back to.
  var VERDICT_ORDER = ['established', 'likely', 'emerging',
                       'insufficient', 'mixed-signals'];
  var VERDICT_LABELS = {
    'established': 'Established', 'likely': 'Likely', 'emerging': 'Emerging',
    'insufficient': 'Insufficient', 'mixed-signals': 'Mixed signals'
  };

  /* The curated expert sources. These set the verdict -- the question "is this
     gene cancer-associated" is one COSMIC, OncoKB, NCG and the clinical panels
     have already answered -- so the ones that carry a gene are rendered as
     evidence in their own right, not as a footnote to the publications. */
  /* index.json carries `resources` -- id, tier, label, url -- generated from
     the skill's references/resources.json, which is also what writes the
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

  /** The format reference pins this: the machine-readable summary is the LAST
   *  ```json fence in the file, which is why nothing else in one may use a
   *  json fence. Throws on malformed JSON, and the caller reports it. */
  function lastJsonFence(text) {
    var re = /```json\s*\n([\s\S]*?)\n```/g, m, last = null;
    while ((m = re.exec(text)) !== null) last = m[1];
    return last === null ? null : JSON.parse(last);
  }

  function loadEvidenceIndex() {
    if (state.evLoading) return;
    state.evLoading = true;
    state.evStatus = '';
    fetch(evidenceBase() + 'index.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('index.json returned ' + r.status);
        return r.json();
      })
      .then(function (idx) { state.evidence = idx; })
      .catch(function (e) {
        // No index is a legitimate state rather than a failure: nobody has
        // reviewed a gene yet. Fail soft and say what to run.
        state.evidence = { count: 0, genes: [], verdicts: [] };
        state.evStatus = 'Could not load the evidence index (' + e.message +
          '). Generate it with: python3 scripts/build_evidence_index.py';
      })
      .then(function () {
        state.evLoading = false;
        if (state.tab === 'review') renderReview();
      });
  }

  /** The index carries only enough to list and filter; the review itself is
   *  fetched when a gene is opened, and kept once fetched. */
  function openEvidence(gene) {
    if (state.evDoc[gene]) { renderReview(); return; }
    state.evDoc[gene] = { loading: true };
    renderReview();
    fetch(evidenceBase() + gene + '.md', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error(gene + '.md returned ' + r.status);
        return r.text();
      })
      .then(function (text) {
        var doc = lastJsonFence(text);
        if (!doc) throw new Error('no machine-readable summary in ' + gene + '.md');
        state.evDoc[gene] = { doc: doc };
      })
      .catch(function (e) { state.evDoc[gene] = { error: e.message }; })
      .then(function () { renderReview(); });
  }

  function renderReview() {
    var box = $('review-body');
    clear(box);

    if (!state.evidence && !state.evLoading) loadEvidenceIndex();
    if (!state.evidence) {
      box.appendChild(el('div', { class: 'empty', text: 'Loading evidence\u2026' }));
      return;
    }
    if (state.evStatus) {
      box.appendChild(el('div', { class: 'warnbar', text: state.evStatus }));
    }

    var all = state.evidence.genes || [];
    if (!all.length) {
      box.appendChild(el('div', { class: 'empty' }, [
        el('div', {}, [el('strong', { text: 'No gene has been reviewed yet.' })]),
        el('div', { style: 'margin-top:6px' }, [
          'Run the gene-evidence skill on a gene, then rebuild the index with ',
          el('code', { text: 'python3 scripts/build_evidence_index.py' })
        ])
      ]));
      return;
    }

    // Everything downstream counts off `base`, so when "loaded panels only" is
    // on the tile numbers are the numbers of what you can actually see. Tiles
    // that still counted the hidden genes would be a lie with arithmetic.
    var onPanel = activePanelGenes();
    var base = all;
    if (state.evOnlyLoaded && onPanel) {
      base = all.filter(function (g) { return !!onPanel[g.gene]; });
    }

    var counts = { all: base.length };
    base.forEach(function (g) { counts[g.verdict] = (counts[g.verdict] || 0) + 1; });

    // Same tiles-as-filters pattern the Overview uses, so "click a count to
    // narrow the list" means one thing across the app.
    function vstat(key, label) {
      var sel = state.evVerdict === key;
      return el('button', {
        class: 'stat v-' + key + (sel ? ' sel' : ''),
        onclick: function () {
          state.evVerdict = (sel && key !== 'all') ? 'all' : key;
          state.evGene = null;
          renderReview();
        }
      }, [
        el('div', { class: 'n', text: String(counts[key] || 0) }),
        el('div', { class: 'l', text: label })
      ]);
    }
    // The total stands apart from the six-step scale below it. Mixed into one
    // row it became a seventh step, which it is not -- and seven tiles wrapped,
    // breaking the one thing the scale is for: reading left to right.
    box.appendChild(el('div', { class: 'stats total' }, [vstat('all', 'reviewed')]));

    // Sits under the total because it narrows the same set they count.
    // Disabled rather than hidden when nothing is loaded: the option should
    // not appear and disappear as panels come and go.
    box.appendChild(el('label', {
      class: 'onlyloaded' + (onPanel ? '' : ' disabled'),
      title: onPanel ? 'Show only reviewed genes that a selected panel names'
                     : 'Load a panel to use this'
    }, [
      el('input', {
        type: 'checkbox',
        checked: !!(state.evOnlyLoaded && onPanel),
        disabled: !onPanel,
        onchange: function (e) {
          state.evOnlyLoaded = e.target.checked;
          state.evGene = null;
          renderReview();
        }
      }),
      el('span', { text: 'Loaded panels only' }),
      onPanel ? null : el('span', { class: 'note', text: '\u00b7 nothing loaded' })
    ]));

    var tiles = [];
    orderedVerdicts(state.evidence.verdicts || []).forEach(function (v) {
      tiles.push(vstat(v, VERDICT_LABELS[v] || v));
    });
    box.appendChild(el('div', { class: 'stats scale' }, tiles));

    var q = state.evSearch.trim().toUpperCase();
    var shown = base.filter(function (g) {
      if (state.evVerdict !== 'all' && g.verdict !== state.evVerdict) return false;
      return !q || g.gene.toUpperCase().indexOf(q) >= 0;
    });

    // A reviewed gene no selected panel names is not wrong, it is just out of
    // scope for what is loaded. Fade it rather than hide it, unless the reader
    // has asked for them gone -- then `base` has already dropped them and
    // there is nothing left to fade.
    var offCount = 0;
    if (onPanel) {
      shown.forEach(function (g) { if (!onPanel[g.gene]) offCount++; });
    }

    box.appendChild(el('div', { class: 'row wrap', style: 'margin:14px 0 8px' }, [
      el('span', { class: 'note', text: shown.length + ' of ' + all.length + ' reviewed gene(s) shown' }),
      (state.evOnlyLoaded && onPanel && all.length !== base.length)
        ? el('span', { class: 'note dim-note',
            text: '\u00b7 ' + (all.length - base.length) + ' hidden (in no selected panel)' })
        : null,
      offCount ? el('span', { class: 'note dim-note',
        text: '\u00b7 ' + offCount + ' faded (in no selected panel)' }) : null,
      el('div', { style: 'flex:1' }),
      el('span', { class: 'note', text: 'index generated ' + (state.evidence.generated || '\u2014') }),
      el('input', {
        type: 'search', placeholder: 'find a gene\u2026', value: state.evSearch, id: 'ev-search', style: 'width:180px',
        oninput: function (e) { state.evSearch = e.target.value; keepFocus(renderReview); }
      })
    ]));

    var chips = el('div', { class: 'chips' });
    shown.forEach(function (g) {
      var open = state.evGene === g.gene;
      var off = !!(onPanel && !onPanel[g.gene]);
      chips.appendChild(el('button', {
        class: 'chip v-' + g.verdict + (open ? ' on' : '') + (off ? ' off-panel' : ''),
        title: (VERDICT_LABELS[g.verdict] || g.verdict) +
          (off ? ' \u00b7 not in any selected panel' : '') +
          (g.summary ? ' \u2014 ' + g.summary : ''),
        onclick: function () {
          state.evGene = open ? null : g.gene;
          if (open) renderReview(); else openEvidence(g.gene);
        }
      }, [g.gene]));
    });
    box.appendChild(chips);

    if (state.evGene) box.appendChild(evidenceCard(state.evGene));
  }

  /** Every gene named by the panels currently in the working set. Null when
   *  nothing is loaded, so the Review tab reads as a plain list on its own. */
  function activePanelGenes() {
    var panels = selectedPanels();
    if (!panels.length) return null;
    var set = {};
    panels.forEach(function (p) {
      p.genes.forEach(function (g) { set[g.gene] = true; });
    });
    return set;
  }

  /** What the loaded panels say about this gene, so the evidence can be read
   *  against the thing it is judging rather than in isolation. */
  function panelCallRows(gene) {
    var rows = [];
    state.panels.forEach(function (p) {
      var g = p.genes.filter(function (x) { return x.gene === gene; })[0];
      if (!g) return;
      rows.push({
        panel: displayName(p),
        side: sideIndex(p),
        classes: D.geneCategories(g)
      });
    });
    return rows;
  }

  function pmidLinks(ids, sources) {
    var byId = {};
    (sources || []).forEach(function (s) { byId[s.id] = s; });
    if (!ids || !ids.length) return [el('span', { class: 'none', text: '\u2014' })];
    return ids.map(function (id) {
      var s = byId[id] || {};
      var pm = id.replace(/^PMID:/, '');
      return el('a', {
        class: 'pmid',
        href: s.url || ('https://pubmed.ncbi.nlm.nih.gov/' + pm + '/'),
        target: '_blank', rel: 'noopener',
        title: s.title ? s.title + (s.journal ? ' \u00b7 ' + s.journal : '') +
          (s.year ? ' ' + s.year : '') : id,
        text: pm
      });
    });
  }

  function evidenceCard(gene) {
    var slot = state.evDoc[gene] || {};
    var card = el('div', { class: 'card evcard' });

    if (slot.loading) {
      card.appendChild(el('div', { class: 'empty', text: 'Loading ' + gene + '\u2026' }));
      return card;
    }
    if (slot.error) {
      card.appendChild(el('div', { class: 'empty', text: slot.error }));
      return card;
    }
    var d = slot.doc;
    if (!d) return card;

    card.appendChild(el('div', { class: 'row wrap', style: 'margin-bottom:8px' }, [
      el('strong', { class: 'mono', style: 'font-size:15px', text: d.gene }),
      el('span', { class: 'badge v-' + d.verdict, text: VERDICT_LABELS[d.verdict] || d.verdict }),
      el('span', { class: 'note', text: 'reviewed ' + (d.generated || '\u2014') +
        ' \u00b7 ' + ((d.sources || []).length) + ' source(s)' }),
      el('div', { style: 'flex:1' }),
      el('a', {
        class: 'btn sm', href: evidenceBase() + d.gene + '.md',
        target: '_blank', rel: 'noopener'
      }, ['Full review']),
      el('button', {
        class: 'btn sm',
        onclick: function () { state.evGene = null; renderReview(); }
      }, ['Close'])
    ]));

    if (d.summary) card.appendChild(el('p', { class: 'evsum', text: d.summary }));

    // --- curated sources ---------------------------------------------------
    // One card per resource that carries the gene: these are what the verdict
    // rests on. The ones that do not carry it collapse to a single line --
    // sixteen "absent" cards would bury the three that mean something.
    var resAll = d.resources || [];
    if (resAll.length) {
      var listed = resAll.filter(function (r) { return r.status === 'listed'; });
      var absent = resAll.filter(function (r) { return r.status === 'absent'; });
      var unchk  = resAll.filter(function (r) { return r.status === 'unchecked'; });
      var qual = listed.filter(function (r) {
        return resourceIsQualifying(r.resource);
      });

      card.appendChild(el('h4', { class: 'evh' }, [
        'Curated sources',
        el('span', {
          class: 'note',
          text: ' \u00b7 ' + listed.length + ' of ' + resAll.length +
                ' carry this gene' +
                (qual.length ? ' (' + qual.length + ' qualifying on its own)' : '')
        })
      ]));

      if (listed.length) {
        // One square button per carrying source, linking out, with the
        // resource's own ONCO/TSG call after the name where it makes one.
        // The verbatim detail rides on the title so the row stays scannable.
        card.appendChild(el('div', { class: 'srcbtns' }, listed.map(function (r) {
          var isQual = resourceIsQualifying(r.resource);
          var name = resourceLabel(r.resource);
          var kids = [el('span', { text: name })];
          if (r.role) kids.push(el('span', { class: 'srcrole', text: r.role }));
          var tip = (isQual ? 'Qualifies this gene on its own. ' : '') +
                    (r.detail || '') +
                    (r.checked_on ? ' (checked ' + r.checked_on + ')' : '');
          var attrs = { class: 'srcbtn' + (isQual ? ' qual' : ''), title: tip.trim() };
          if (r.url) {
            attrs.href = r.url; attrs.target = '_blank'; attrs.rel = 'noopener';
            return el('a', attrs, kids);
          }
          return el('span', attrs, kids);
        })));
      } else {
        card.appendChild(el('div', { class: 'empty srcnone',
          text: 'No curated source carries this gene \u2014 the verdict rests on ' +
                'the published literature alone.' }));
      }

      if (absent.length || unchk.length) {
        var tail = [];
        if (absent.length) {
          tail.push(el('span', { text: 'Absent from: ' }));
          tail.push(el('span', { class: 'resmuted', text: absent.map(function (r) {
            return resourceLabel(r.resource);
          }).join(', ') }));
        }
        if (unchk.length) {
          tail.push(el('span', { text: (absent.length ? ' \u00b7 ' : '') + 'Not checked: ' }));
          tail.push(el('span', { class: 'resmuted', text: unchk.map(function (r) {
            return resourceLabel(r.resource);
          }).join(', ') }));
        }
        card.appendChild(el('div', { class: 'note resrest' }, tail));
      }
    }

    // --- class by cancer type, against what the loaded panels say ---------
    var calls = panelCallRows(gene);
    if ((d.cancer_types || []).length) {
      card.appendChild(el('h4', { class: 'evh', text: 'Gene class by cancer type' }));
      var t1 = el('table', { class: 'evtable' }, [
        el('thead', {}, [el('tr', {}, [
          el('th', { text: 'Cancer type' }), el('th', { text: 'Evidence supports' }),
          el('th', { text: 'Confidence' }), el('th', { text: 'Why' })
        ])])
      ]);
      var b1 = el('tbody');
      // All three groups are always present now, so a row saying "not
      // reviewed" is the point rather than a defect: an unexamined group and
      // a group with no driver evidence must not look the same.
      d.cancer_types.forEach(function (ct) {
        var unassessed = ct.assessed === false;
        b1.appendChild(el('tr', { class: unassessed ? 'unassessed' : '' }, [
          el('td', {}, [el('strong', { text: ct.label || ct.group })]),
          el('td', {}, unassessed
            ? [el('span', { class: 'badge unassessed', text: 'not reviewed' })]
            : (ct.classes || []).map(function (c) {
                return el('span', { class: 'badge ' + (c === 'germline' ? 'germline' : c === 'none' ? 'unassessed' : c),
                                    text: c === 'none' ? 'no driver role' : (D.CATEGORY_LABELS[c] || c) });
              })),
          el('td', {}, [el('span', {
            class: unassessed ? 'note' : 'conf c-' + ct.confidence,
            text: unassessed ? '\u2014' : (ct.confidence || '\u2014')
          })]),
          el('td', { class: 'evnote', text: ct.note || '' })
        ]));
      });
      t1.appendChild(b1);
      card.appendChild(t1);
    }

    if (calls.length) {
      var cmp = el('div', { class: 'evcalls' }, [
        el('span', { class: 'note', text: 'Loaded panels call it:' })
      ]);
      calls.forEach(function (c) {
        cmp.appendChild(el('span', { class: 'evcall' }, [
          el('span', { class: 'vkey s' + c.side, text: 'ABC'.charAt(c.side) }),
          el('span', { class: 'note', text: c.panel }),
          el('span', { class: 'mono', text: c.classes.map(function (k) {
            return D.CATEGORY_LABELS[k] || k;
          }).join(' + ') })
        ]));
      });
      card.appendChild(cmp);
    }

    // --- events ------------------------------------------------------------
    if ((d.events || []).length) {
      card.appendChild(el('h4', { class: 'evh', text: 'Event types' }));
      var t2 = el('table', { class: 'evtable' }, [
        el('thead', {}, [el('tr', {}, [
          el('th', { text: 'Event' }), el('th', { text: 'Direction' }),
          el('th', { text: 'Confidence' }),
          el('th', { text: 'Supporting' }), el('th', { text: 'Refuting' }),
          el('th', { text: 'Note' })
        ])])
      ]);
      var b2 = el('tbody');
      d.events.forEach(function (ev) {
        b2.appendChild(el('tr', {}, [
          el('td', {}, [
            el('strong', { class: 'mono', text: ev.event }),
            el('div', { class: 'note', text: (ev.panel_columns || []).join(', ') })
          ]),
          el('td', {}, [el('span', { class: 'dir d-' + ev.direction },
            [ (DIR_SIGN[ev.direction] || '?') + ' ' + (ev.direction || '') ])]),
          el('td', {}, [el('span', { class: 'conf c-' + ev.confidence, text: ev.confidence || '\u2014' })]),
          el('td', { class: 'pmids' }, pmidLinks(ev.supporting, d.sources)),
          el('td', { class: 'pmids' }, pmidLinks(ev.refuting, d.sources)),
          el('td', { class: 'evnote', text: ev.note || '' })
        ]));
      });
      t2.appendChild(b2);
      card.appendChild(t2);
    }

    // --- sources -----------------------------------------------------------
    if ((d.sources || []).length) {
      card.appendChild(el('h4', { class: 'evh', text: 'Publications' }));
      card.appendChild(el('ul', { class: 'evsources' }, d.sources.map(function (s) {
        return el('li', {}, [
          el('a', { href: s.url, target: '_blank', rel: 'noopener', text: s.title || s.id }),
          el('span', { class: 'note', text: ' ' + [s.journal, s.year].filter(Boolean).join(' ') }),
          s.verified && s.verified !== 'not-verified'
            ? el('span', { class: 'vok', title: 'resolved via ' + s.verified, text: '\u2713' })
            : el('span', { class: 'vbad', title: 'not verified', text: '!' })
        ]);
      })));
    }

    return card;
  }

  function renderAll() {
    renderRepoList();
    renderLoaded();
    renderPanelBar();
    if (state.tab === 'overview') renderOverview();
    else if (state.tab === 'compare') renderCompare();
    else if (state.tab === 'review') renderReview();
    else renderExport();
  }

  /* --------------------------------------------------------------------- init */

  function readFiles(files) {
    Array.prototype.forEach.call(files, function (f) {
      var r = new FileReader();
      r.onload = function () { addPanel(D.makePanel(f.name.replace(/\.DriverGenePanel\.tsv$/i, '').replace(/\.tsv$/i, ''), String(r.result), 'upload')); };
      r.onerror = function () { toast('Could not read ' + f.name); };
      r.readAsText(f);
    });
  }

  function init() {
    initTheme();

    // tabs
    document.querySelectorAll('.tabs button[data-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tab = b.getAttribute('data-tab');
        document.querySelectorAll('.tabs button[data-tab]').forEach(function (x) { x.classList.toggle('on', x === b); });
        $('tab-overview').hidden = state.tab !== 'overview';
        $('tab-compare').hidden = state.tab !== 'compare';
        $('tab-review').hidden = state.tab !== 'review';
        $('tab-export').hidden = state.tab !== 'export';
        renderAll();
      });
    });

    // source config
    $('btn-source').addEventListener('click', function () {
      var c = $('source-config');
      c.hidden = !c.hidden;
    });
    $('btn-load-repo').addEventListener('click', function () {
      state.source = {
        repo: $('src-repo').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/+$/, ''),
        ref: $('src-ref').value.trim() || 'main',
        path: $('src-path').value.trim() || 'genepanels'
      };
      store('dgp-source', JSON.stringify(state.source));
      loadRepoIndex();
    });
    $('btn-reset-repo').addEventListener('click', function () {
      state.source = { repo: '', ref: 'main', path: 'genepanels' };
      $('src-repo').value = '';
      store('dgp-source', JSON.stringify(state.source));
      loadRepoIndex();
    });

    // uploads
    var dz = $('dropzone'), fi = $('file-input');
    dz.addEventListener('click', function () { fi.click(); });
    fi.addEventListener('change', function () { readFiles(fi.files); fi.value = ''; });
    ['dragenter', 'dragover'].forEach(function (ev) {
      dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('over'); });
    });
    dz.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files) readFiles(e.dataTransfer.files); });

    $('btn-paste').addEventListener('click', function () {
      var txt = $('paste-text').value;
      if (!txt.trim()) { toast('Nothing to add.'); return; }
      addPanel(D.makePanel($('paste-name').value.trim() || 'pasted panel', txt, 'paste'));
      $('paste-text').value = '';
    });

    // source from URL params, then localStorage
    var qs = new URLSearchParams(location.search);
    var saved = recall('dgp-source');
    if (qs.get('repo')) {
      state.source = { repo: qs.get('repo'), ref: qs.get('ref') || 'main', path: qs.get('path') || 'genepanels' };
    } else if (saved) {
      try { state.source = JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    $('src-repo').value = state.source.repo || '';
    $('src-ref').value = state.source.ref || 'main';
    $('src-path').value = state.source.path || 'genepanels';
    if (state.source.repo) $('source-config').hidden = false;

    loadRepoIndex();
    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
