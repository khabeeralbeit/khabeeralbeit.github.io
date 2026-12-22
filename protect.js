/* kbFrameBust: منع تضمين صفحات الموقع جوه iframe على مواقع تانية (clickjacking). */
(function(){try{if(window.top!==window.self){window.top.location=window.self.location.href;}}catch(e){document.documentElement.style.display='none';}})();
/* خبير البيت — حماية النسخ (ردع، مش منع مطلق) */
(function () {
  'use strict';
  var allow = function (el) {
    if (!el) return false;
    var t = (el.tagName || '').toLowerCase();
    return t === 'input' || t === 'textarea' || (el.isContentEditable === true);
  };
  // right click
  document.addEventListener('contextmenu', function (e) {
    if (!allow(e.target)) e.preventDefault();
  }, { passive: false });
  // selection + copy + cut
  document.addEventListener('selectstart', function (e) {
    if (!allow(e.target)) e.preventDefault();
  }, { passive: false });
  document.addEventListener('copy', function (e) {
    if (!allow(e.target)) { e.preventDefault(); e.clipboardData && e.clipboardData.setData('text/plain', ''); }
  });
  document.addEventListener('cut', function (e) {
    if (!allow(e.target)) e.preventDefault();
  });
  document.addEventListener('dragstart', function (e) {
    if (!allow(e.target)) e.preventDefault();
  });
  // keyboard shortcuts
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    var mod = e.ctrlKey || e.metaKey;
    if (mod && (k === 'c' || k === 'x' || k === 's' || k === 'u' || k === 'p' || k === 'a')) {
      if (!allow(e.target)) { e.preventDefault(); }
      return;
    }
    if (k === 'f12') e.preventDefault();
  });
})();
