/*
  Removes the leading emoji from the shared daily widgets and ecosystem dock.
  Those components are vendored and keep their own markup; the hand-set pages
  use words and typographic marks, so this small runtime pass keeps the
  borrowed chrome from bringing its icon font back into the page.
*/
(function () {
  'use strict';

  var SELECTOR = [
    '.daily-strip-tab',
    '.daily-strip-reveal-btn',
    '.daily-strip-listen-btn',
    '.daily-strip-card-done',
    '.daily-directory-chip',
    '.daily-directory-more',
    '.cosy-eco-trigger'
  ].join(',');

  function clean(el) {
    if (!el || el.dataset.handmadeClean === '1') return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !node.nodeValue.trim()) continue;
      var next = node.nodeValue.replace(/^[^\p{L}\p{N}]+/u, '');
      if (next !== node.nodeValue) node.nodeValue = next;
    }
    el.dataset.handmadeClean = '1';
  }

  function run(root) {
    var scope = root && root.querySelectorAll ? root : document;
    if (scope.matches && scope.matches(SELECTOR)) clean(scope);
    scope.querySelectorAll(SELECTOR).forEach(clean);
  }

  function boot() {
    run(document);
    var observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        record.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) run(node);
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
