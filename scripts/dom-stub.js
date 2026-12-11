/*
 * Just enough DOM to load the app in node and call its render functions.
 *
 * The app had no test of any kind: panel.js is covered by two suites and
 * app.js by nothing, because it needs a browser. It does not need much of
 * one. Every render function builds its subtree through el()/sel() and
 * looks things up with getElementById, so a few hundred lines of stub are
 * enough to execute them and catch the failures that matter most in a
 * dependency-free app loaded from seven <script> tags: a function that moved
 * to another file and was never exported, a typo'd global, a helper called
 * before the file that defines it has run.
 *
 * It is deliberately not a DOM. Nothing here lays anything out, and a test
 * that passes says the code ran, not that the page looks right.
 */
'use strict';

function Node(tag, ns) {
  this.tagName = String(tag || '').toUpperCase();
  this.namespaceURI = ns || null;
  this.childNodes = [];
  this.parentNode = null;
  this.attributes = {};
  this.style = {};
  this.dataset = {};
  this._text = '';
  this.hidden = false;
  this.value = '';
  this.checked = false;
  this.selectionStart = 0;
  this.selectionEnd = 0;
}

Object.defineProperty(Node.prototype, 'firstChild', {
  get: function () { return this.childNodes[0] || null; }
});
Object.defineProperty(Node.prototype, 'children', {
  get: function () { return this.childNodes.filter(function (n) { return n.tagName; }); }
});
Object.defineProperty(Node.prototype, 'textContent', {
  get: function () {
    return this._text + this.childNodes.map(function (c) {
      return c.textContent === undefined ? '' : c.textContent;
    }).join('');
  },
  set: function (v) { this._text = String(v); this.childNodes = []; }
});
Object.defineProperty(Node.prototype, 'className', {
  get: function () { return this.attributes['class'] || ''; },
  set: function (v) { this.attributes['class'] = String(v); }
});
Object.defineProperty(Node.prototype, 'classList', {
  get: function () {
    var self = this;
    function list() { return (self.attributes['class'] || '').split(/\s+/).filter(Boolean); }
    return {
      add: function (c) { var l = list(); if (l.indexOf(c) < 0) l.push(c); self.className = l.join(' '); },
      remove: function (c) { self.className = list().filter(function (x) { return x !== c; }).join(' '); },
      toggle: function (c, on) { if (on === undefined) on = list().indexOf(c) < 0; return on ? this.add(c) : this.remove(c); },
      contains: function (c) { return list().indexOf(c) >= 0; }
    };
  }
});

Node.prototype.appendChild = function (c) {
  if (!c) return c;
  c.parentNode = this;
  this.childNodes.push(c);
  return c;
};
Node.prototype.removeChild = function (c) {
  this.childNodes = this.childNodes.filter(function (x) { return x !== c; });
  if (c) c.parentNode = null;
  return c;
};
Node.prototype.insertBefore = function (c, ref) {
  var i = this.childNodes.indexOf(ref);
  if (i < 0) return this.appendChild(c);
  c.parentNode = this;
  this.childNodes.splice(i, 0, c);
  return c;
};
Node.prototype.setAttribute = function (k, v) { this.attributes[k] = String(v); };
Node.prototype.getAttribute = function (k) {
  return Object.prototype.hasOwnProperty.call(this.attributes, k) ? this.attributes[k] : null;
};
Node.prototype.removeAttribute = function (k) { delete this.attributes[k]; };
Node.prototype.hasAttribute = function (k) {
  return Object.prototype.hasOwnProperty.call(this.attributes, k);
};
Node.prototype.addEventListener = function () {};
Node.prototype.removeEventListener = function () {};
Node.prototype.focus = function () {};
Node.prototype.blur = function () {};
Node.prototype.click = function () {};
Node.prototype.setSelectionRange = function () {};
Node.prototype.scrollIntoView = function () {};
Node.prototype.getBoundingClientRect = function () {
  return { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
};
Node.prototype.closest = function () { return null; };

/** Depth-first walk, used by the very small selector engine below. */
function descendants(root, out) {
  out = out || [];
  root.childNodes.forEach(function (c) {
    if (!c.tagName) return;
    out.push(c);
    descendants(c, out);
  });
  return out;
}

/** Supports '#id', '.cls', 'tag', '[attr="v"]' and a space-separated pair. */
function matches(node, sel) {
  sel = sel.trim();
  if (!sel) return false;
  if (sel.charAt(0) === '#') return node.attributes.id === sel.slice(1);
  if (sel.charAt(0) === '.') return node.classList.contains(sel.slice(1));
  if (sel.charAt(0) === '[') {
    var m = /^\[([\w-]+)(?:=["']?([^\]"']*)["']?)?\]$/.exec(sel);
    if (!m) return false;
    if (m[2] === undefined) return node.hasAttribute(m[1]);
    return node.getAttribute(m[1]) === m[2];
  }
  return node.tagName === sel.toUpperCase();
}

function queryAll(root, sel) {
  var parts = sel.split(/\s+/).filter(Boolean);
  var last = parts[parts.length - 1];
  return descendants(root).filter(function (n) { return matches(n, last); });
}

function makeDocument() {
  var doc = new Node('#document');
  var ids = {};

  doc.documentElement = new Node('html');
  doc.body = new Node('body');
  doc.documentElement.appendChild(doc.body);
  doc.appendChild(doc.documentElement);
  doc.readyState = 'complete';
  doc.activeElement = null;

  doc.createElement = function (tag) { return new Node(tag); };
  doc.createElementNS = function (ns, tag) { return new Node(tag, ns); };
  doc.createTextNode = function (text) {
    var n = new Node(null);
    n._text = String(text);
    return n;
  };
  doc.createDocumentFragment = function () { return new Node('#fragment'); };
  doc.getElementById = function (id) {
    if (ids[id]) return ids[id];
    var hit = descendants(doc).filter(function (n) { return n.attributes.id === id; })[0];
    return hit || null;
  };
  doc.querySelector = function (sel) { return queryAll(doc, sel)[0] || null; };
  doc.querySelectorAll = function (sel) { return queryAll(doc, sel); };
  doc.addEventListener = function () {};
  doc.removeEventListener = function () {};

  /** Register an element the page is expected to provide, by id. */
  doc.provide = function (id, tag) {
    var n = new Node(tag || 'div');
    n.attributes.id = id;
    ids[id] = n;
    doc.body.appendChild(n);
    return n;
  };

  return doc;
}

/** A window with the globals the app touches. */
function makeWindow(doc) {
  var win = {
    document: doc,
    location: { href: 'file:///app/index.html', search: '', hash: '' },
    navigator: { clipboard: { writeText: function () { return Promise.resolve(); } },
                 userAgent: 'node' },
    localStorage: (function () {
      var m = {};
      return {
        getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
        setItem: function (k, v) { m[k] = String(v); },
        removeItem: function (k) { delete m[k]; }
      };
    })(),
    matchMedia: function () { return { matches: false, addEventListener: function () {} }; },
    addEventListener: function () {},
    removeEventListener: function () {},
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    requestAnimationFrame: function (fn) { return setTimeout(fn, 0); },
    fetch: function () { return Promise.reject(new Error('no network in the stub')); },
    URL: { createObjectURL: function () { return 'blob:stub'; }, revokeObjectURL: function () {} },
    Blob: function () {},
    getComputedStyle: function () { return { getPropertyValue: function () { return ''; } }; },
    // Globals node has but a fresh vm context does not.
    URLSearchParams: URLSearchParams,
    TextEncoder: TextEncoder,
    TextDecoder: TextDecoder,
    Promise: Promise,
    JSON: JSON,
    Math: Math,
    Date: Date
  };
  win.self = win;
  win.window = win;
  return win;
}

module.exports = { Node: Node, makeDocument: makeDocument, makeWindow: makeWindow };
