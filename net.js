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

/* عدّاد لكل صفحة ولكل مصدر — من غير كوكيز ولا حساب.
   بيبدأ يجمع من دلوقتي، فمفيش تاريخ قديم: الأرقام دي بتبدأ من الصفر. */
(function () {
  'use strict';
  try {
    var ua = navigator.userAgent || '';
    if (/bot|crawl|spider|slurp|bingpreview|headless|lighthouse|python|curl|wget|facebookexternalhit|embedly|preview|monitor/i.test(ua)) return;
    var base = 'https://abacus.jasoncameron.dev/hit/khabeeralbeit.com/';
    var day = new Date().toISOString().slice(0, 10);
    var p = function (k) { try { var i = new Image(); i.src = base + encodeURIComponent(k) + '?t=' + Date.now(); } catch (e) {} };
    // الصفحة: أول ٣ أجزاء من المسار كفاية (ماركة/جهاز/كود)
    var parts = location.pathname.split('/').filter(function (x) { return x; }).slice(0, 3);
    var page = parts.length ? decodeURIComponent(parts.join('-')) : 'home';
    // عدّاد abacus بيقبل حروف إنجليزي وأرقام و - _ . بس، فالمسارات العربي بتترفض
    var okKey = /^[A-Za-z0-9_.\-]{1,40}$/.test(page);
    if (okKey) {
      p('p-' + day + '-' + page);
      p('p-' + page);
    }
    // المصدر: جوجل، بينج، سوشيال، مباشر، غيرها
    var r = document.referrer || '';
    var src = 'direct';
    if (/google\./i.test(r)) src = 'google';
    else if (/bing\.|msn\./i.test(r)) src = 'bing';
    else if (/facebook|instagram|twitter|x\.com|tiktok|whatsapp|telegram|youtube|linkedin|pinterest/i.test(r)) src = 'social';
    else if (r) src = 'other';
    p('r-' + day + '-' + src);
    p('r-' + src);
  } catch (e) {}
})();
