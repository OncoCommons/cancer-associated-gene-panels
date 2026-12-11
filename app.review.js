/* app.review.js -- the Review tab: the evidence index and one gene's review. */
(function (A) {
  'use strict';

  /* Defined by a file loaded before this one. Aliased rather than
     written A.x at every call site: those files have finished
     running, so the value is fixed, and the code stays readable.
     A forward reference -- a renderer in a LATER file -- is the
     one case that must stay A.x, so it resolves when called. */
  var verdictLabel = A.verdictLabel, stat = A.stat, sel = A.sel, th = A.th,
      resourceLabel = A.resourceLabel,
      resourceIsQualifying = A.resourceIsQualifying,
      orderedVerdicts = A.orderedVerdicts, DIR_SIGN = A.DIR_SIGN, D = A.D,
      state = A.state, el = A.el, $ = A.$, clear = A.clear,
      keepFocus = A.keepFocus, sourceBase = A.sourceBase,
      displayName = A.displayName, sideIndex = A.sideIndex, byId = A.byId,
      selectedPanels = A.selectedPanels;

  /* --------------------------------------------------------------- review */

  /** Evidence sits beside genepanels/ rather than inside it, so it cannot
   *  reuse sourceBase(). */
  function evidenceBase() {
    var s = state.source;
    if (!s.repo) return 'evidence/';
    return 'https://raw.githubusercontent.com/' + s.repo + '/' +
      encodeURIComponent(s.ref) + '/evidence/';
  }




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
      tiles.push(vstat(v, verdictLabel(v)));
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
        title: verdictLabel(g.verdict) +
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
      el('span', { class: 'badge v-' + d.verdict, text: verdictLabel(d.verdict) }),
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
    // a wall of "absent" cards would bury the three that mean something.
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


  /* What this file publishes: for the files after it, and for
     scripts/test-app.js, which calls the renderers directly. */
  A.evidenceBase = evidenceBase;
  A.lastJsonFence = lastJsonFence;
  A.loadEvidenceIndex = loadEvidenceIndex;
  A.openEvidence = openEvidence;
  A.renderReview = renderReview;
  A.activePanelGenes = activePanelGenes;
  A.panelCallRows = panelCallRows;
  A.pmidLinks = pmidLinks;
  A.evidenceCard = evidenceCard;
})(window.APP = window.APP || {});
