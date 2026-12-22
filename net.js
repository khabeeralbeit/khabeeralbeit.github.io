/* خبير البيت — التطبيق محتاج نت على طول. لو الشبكة مقطوعة بنقولها بوضوح بدل شاشة فاضية. */
(function () {
  'use strict';
  var box = null;
  function build() {
    if (box) return box;
    box = document.createElement('div');
    box.id = 'kbNoNet';
    box.setAttribute('role', 'alertdialog');
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:#f6f8fb;display:none;' +
      'align-items:center;justify-content:center;padding:24px;text-align:center;direction:rtl';
    box.innerHTML =
      '<div style="max-width:520px;font-family:system-ui,sans-serif;line-height:1.9;color:#15202b">' +
      '<div style="font-size:44px;line-height:1">📡</div>' +
      '<h1 style="font-size:22px;margin:12px 0 6px">محتاج نت</h1>' +
      '<p style="margin:0 0 4px">التطبيق ده بيجيب الأكواد من الموقع كل مرة، فمحتاج إنترنت شغال.</p>' +
      '<p style="margin:0 0 16px">اتأكد من الواي فاي أو بيانات الموبايل، وبعدين جرّب تاني.</p>' +
      '<hr style="border:none;border-top:1px solid #e3e9f0;margin:14px 0">' +
      '<p style="direction:ltr;text-align:center;color:#5a6b7b;font-size:14px;margin:0 0 16px">' +
      'This app needs an internet connection. Check your Wi-Fi or mobile data, then try again.</p>' +
      '<button id="kbRetry" style="font:inherit;padding:12px 22px;border-radius:10px;border:0;' +
      'background:#0d3b66;color:#fff;cursor:pointer">جرّب تاني · Try again</button></div>';
    document.body.appendChild(box);
    box.querySelector('#kbRetry').addEventListener('click', function () { location.reload(); });
    return box;
  }
  function show() { try { build().style.display = 'flex'; } catch (e) {} }
  function hide() { if (box) box.style.display = 'none'; }
  if (!navigator.onLine) show();
  window.addEventListener('offline', show);
  window.addEventListener('online', function () { hide(); location.reload(); });
  var f = window.fetch;
  if (f) {
    window.fetch = function () {
      return f.apply(this, arguments).then(function (r) { hide(); return r; },
        function (err) { if (!navigator.onLine) show(); throw err; });
    };
  }
})();
