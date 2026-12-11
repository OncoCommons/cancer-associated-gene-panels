/* app.sidebar.js -- the panel list, the loaded list and the panel bar. */
(function (A) {
  'use strict';

  /* Defined by a file loaded before this one. Aliased rather than
     written A.x at every call site: those files have finished
     running, so the value is fixed, and the code stays readable.
     A forward reference -- a renderer in a LATER file -- is the
     one case that must stay A.x, so it resolves when called. */
  var groupLabel = A.groupLabel, D = A.D, state = A.state, el = A.el,
      $ = A.$, clear = A.clear, vtag = A.vtag, displayName = A.displayName,
      addFromRepo = A.addFromRepo, MAX_PANELS = A.MAX_PANELS,
      sideIndex = A.sideIndex, removePanel = A.removePanel;

  /* ---------------------------------------------------------------- rendering */




  function renderRepoList() {
    var box = $('repo-list');
    clear(box);

    var groups = (state.repoGroups && state.repoGroups.length) ? state.repoGroups.slice() : D.CANCER_TYPES.slice();

    // Anything filed outside a known group still has to be reachable.
    var ungrouped = state.repoPanels.filter(function (p) { return groups.indexOf(p.group) < 0; });
    var sections = groups.map(function (g) {
      return { key: g, label: groupLabel(g), panels: state.repoPanels.filter(function (p) { return p.group === g; }) };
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
      var errs = D.errorCount(p.issues);
      var warns = D.warningCount(p.issues);
      var cls = 'panel-item' + ['', ' s0', ' s1', ' s2'][sideIndex(p) + 1];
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
                state.sideA = p.id; state.abPinned = true; A.renderAll();
              }
            }, ['A']),
            el('button', {
              'data-side': 'B', class: state.sideB === p.id ? 'on' : '', title: 'Compare as B (right)',
              onclick: function () {
                if (state.sideA === p.id) state.sideA = state.sideB;
                state.sideB = p.id; state.abPinned = true; A.renderAll();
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
                A.renderAll();
              }
            }),
            inSet ? ('set #' + (pos + 1)) : 'in set'
          ]),
          el('button', { class: 'btn sm', title: 'Remove', onclick: function () { removePanel(p.id); } }, ['✕'])
        ])
      ]));
    });
  }


  /* What this file publishes: for the files after it, and for
     scripts/test-app.js, which calls the renderers directly. */
  A.renderRepoList = renderRepoList;
  A.renderLoaded = renderLoaded;
})(window.APP = window.APP || {});
