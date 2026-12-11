/* app.export.js -- the Export tab: set operations, the Venn, the preview. */
(function (A) {
  'use strict';

  /* Defined by a file loaded before this one. Aliased rather than
     written A.x at every call site: those files have finished
     running, so the value is fixed, and the code stays readable.
     A forward reference -- a renderer in a LATER file -- is the
     one case that must stay A.x, so it resolves when called. */
  var stat = A.stat, sel = A.sel, th = A.th, download = A.download,
      copy = A.copy, D = A.D, state = A.state, el = A.el, $ = A.$,
      clear = A.clear, keepFocus = A.keepFocus, byMetaKey = A.byMetaKey,
      vtag = A.vtag, displayName = A.displayName, sideIndex = A.sideIndex,
      selectedPanels = A.selectedPanels;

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
    var errors = D.errors(issues);
    var warns = D.warnings(issues);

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
      keepFocus(renderExport, byMetaKey);
    }, 300);
  }

  /* ------------------------------------------------------------------ venn */

  var vennSeq = 0;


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

  function opt(value, label, cur) {
    var o = el('option', { value: value, text: label });
    if (cur === value) o.setAttribute('selected', '');
    return o;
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


  /* What this file publishes: for the files after it, and for
     scripts/test-app.js, which calls the renderers directly. */
  A.renderExport = renderExport;
  A.metaRenderTimer = metaRenderTimer;
  A.scheduleExportRender = scheduleExportRender;
  A.vennSeq = vennSeq;
  A.VENN_GEOMETRY = VENN_GEOMETRY;
  A.subsetsOf = subsetsOf;
  A.renderVenn = renderVenn;
  A.renderMetaForm = renderMetaForm;
  A.mergeRulesBox = mergeRulesBox;
  A.buildTsv = buildTsv;
  A.suggestName = suggestName;
  A.opt = opt;
  A.renderPanelBar = renderPanelBar;
})(window.APP = window.APP || {});
