/* app.compare.js -- the Compare tab: the diff table and its filters. */
(function (A) {
  'use strict';

  /* Defined by a file loaded before this one. Aliased rather than
     written A.x at every call site: those files have finished
     running, so the value is fixed, and the code stays readable.
     A forward reference -- a renderer in a LATER file -- is the
     one case that must stay A.x, so it resolves when called. */
  var stat = A.stat, th = A.th, copy = A.copy, D = A.D, state = A.state,
      el = A.el, $ = A.$, clear = A.clear, keepFocus = A.keepFocus,
      vtag = A.vtag, displayName = A.displayName, byId = A.byId;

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
      diffFilterStat('added', 's1', '+' + d.counts.added, 'only in B'),
      diffFilterStat('removed', 's0', '−' + d.counts.removed, 'only in A'),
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
        el('span', { class: 's0', text: '--- a/' + displayName(a) }),
        el('span', { class: 's1', text: '+++ b/' + displayName(b) })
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


  /* What this file publishes: for the files after it, and for
     scripts/test-app.js, which calls the renderers directly. */
  A.renderCompare = renderCompare;
  A.viewBtn = viewBtn;
  A.diffFilterStat = diffFilterStat;
  A.renderPatch = renderPatch;
})(window.APP = window.APP || {});
