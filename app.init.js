/* app.init.js -- renderAll() and start-up. Loads last.
 *
 * renderAll is here rather than with any one tab because it is the only
 * function that calls into all of them; it was in the middle of the review
 * section, which is what first suggested the file had outgrown itself.
 */
(function (A) {
  'use strict';

  /* Defined by a file loaded before this one. Aliased rather than
     written A.x at every call site: those files have finished
     running, so the value is fixed, and the code stays readable.
     A forward reference -- a renderer in a LATER file -- is the
     one case that must stay A.x, so it resolves when called. */
  var D = A.D, state = A.state, $ = A.$, toast = A.toast, store = A.store,
      recall = A.recall, initTheme = A.initTheme,
      loadRepoIndex = A.loadRepoIndex, addPanel = A.addPanel,
      renderRepoList = A.renderRepoList, renderLoaded = A.renderLoaded,
      renderOverview = A.renderOverview, renderCompare = A.renderCompare,
      renderExport = A.renderExport, renderPanelBar = A.renderPanelBar,
      renderReview = A.renderReview;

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


  /* What this file publishes: for the files after it, and for
     scripts/test-app.js, which calls the renderers directly. */
  A.renderAll = renderAll;
  A.readFiles = readFiles;
  A.init = init;
})(window.APP = window.APP || {});
