/* app.overview.js -- the Overview tab. */
(function (A) {
  'use strict';

  /* Defined by a file loaded before this one. Aliased rather than
     written A.x at every call site: those files have finished
     running, so the value is fixed, and the code stays readable.
     A forward reference -- a renderer in a LATER file -- is the
     one case that must stay A.x, so it resolves when called. */
  var ovFilterStat = A.ovFilterStat, copy = A.copy, D = A.D, state = A.state,
      el = A.el, $ = A.$, clear = A.clear, keepFocus = A.keepFocus,
      displayName = A.displayName, byId = A.byId;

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

    var errs = D.errors(panel.issues);
    var warns = D.warnings(panel.issues);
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


  /* What this file publishes: for the files after it, and for
     scripts/test-app.js, which calls the renderers directly. */
  A.renderOverview = renderOverview;
  A.renderMetaCard = renderMetaCard;
})(window.APP = window.APP || {});
