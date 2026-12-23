(function () {
  'use strict';

  /* ---------- شرائح الكهرباء المنزلية (مراجعة 23 ديسمبر 2026) ---------- */
  var RATES = [0.68, 0.8736, 1.064, 1.736, 2.184, 2.352, 2.89];
  var FEES  = [3, 6, 12, 20, 50, 60, 100];
  var BOUNDS = [50, 100, 200, 350, 650, 1000, Infinity];
  var SLAB_NAMES = [
    'الشريحة الأولى (حتى 50 ك.و.س)',
    'الشريحة الثانية (51 - 100 ك.و.س)',
    'الشريحة الثالثة (101 - 200 ك.و.س)',
    'الشريحة الرابعة (201 - 350 ك.و.س)',
    'الشريحة الخامسة (351 - 650 ك.و.س)',
    'الشريحة السادسة (651 - 1000 ك.و.س)',
    'الشريحة السابعة (أكتر من 1000 ك.و.س)'
  ];

  function energyCost(k) {
    if (k <= 0) return 0;
    if (k <= 50) return k * RATES[0];
    if (k <= 100) return 50 * RATES[0] + (k - 50) * RATES[1];
    if (k <= 200) return k * RATES[2];
    if (k <= 350) return 200 * RATES[2] + (k - 200) * RATES[3];
    if (k <= 650) return 200 * RATES[2] + 150 * RATES[3] + (k - 350) * RATES[4];
    if (k <= 1000) return k * RATES[5];
    return k * RATES[6];
  }

  function slabIndex(k) {
    if (k <= 0) return 0;
    for (var i = 0; i < BOUNDS.length; i++) if (k <= BOUNDS[i]) return i;
    return BOUNDS.length - 1;
  }

  function serviceFee(k) { return k <= 0 ? 0 : FEES[slabIndex(k)]; }
  function totalBill(k) { return energyCost(k) + serviceFee(k); }

  /* ---------- الأجهزة ---------- */
  var V_METER = '7xR0dA_zxJY';
  var APPLIANCES = [
    { id: 'fridge', name: 'ثلاجة', watts: 150, hours: 8, note: 'الموتور بيشتغل حوالى 8 ساعات في اليوم. اكتب عدد الساعات الفعلية', video: 'ja7cf8dk3LY' },
    { id: 'freezer', name: 'ديب فريزر', watts: 200, hours: 8, note: 'الموتور بيشتغل حوالى 8 ساعات في اليوم', video: 'g0XRfRnH07Y' },
    { id: 'washer', name: 'غسالة ملابس أوتوماتيك', watts: 500, hours: 1, note: 'من غير تسخين المية. لو بتستخدم برنامج سخن، ارفع القدرة لـ 2000', video: 'M0T7Kl3pq-c' },
    { id: 'topload', name: 'غسالة فوق أوتوماتيك', watts: 400, hours: 1, note: '', video: 'M0T7Kl3pq-c' },
    { id: 'ac15', name: 'تكييف 1.5 حصان', watts: 1300, hours: 8, note: 'على وضع التبريد', video: 'ZzEe03YPSv4' },
    { id: 'ac225', name: 'تكييف 2.25 حصان', watts: 1900, hours: 8, note: 'على وضع التبريد', video: 'ZzEe03YPSv4' },
    { id: 'ac3', name: 'تكييف 3 حصان', watts: 2600, hours: 8, note: 'على وضع التبريد', video: 'ZzEe03YPSv4' },
    { id: 'heater', name: 'سخان كهرباء', watts: 2000, hours: 2, note: 'ساعتين تشغيل فعلى في اليوم', video: '9qQ4rxfAEXY' },
    { id: 'roomheater', name: 'دفاية كهربائية', watts: 2000, hours: 4, note: '', video: 'L5z_bQX7NLA' },
    { id: 'microwave', name: 'ميكروويف', watts: 1200, hours: 0.3, note: 'حوالى 20 دقيقة في اليوم', video: 'XtbznYlPT3g' },
    { id: 'oven', name: 'فرن كهربائي', watts: 2000, hours: 1, note: '', video: '8i9OoXyNkmE' },
    { id: 'dishwasher', name: 'غسالة أطباق', watts: 1500, hours: 1, note: 'برنامج واحد في اليوم', video: '9M7wP52yskU' },
    { id: 'iron', name: 'مكواة', watts: 1200, hours: 0.5, note: 'حوالى نص ساعة في اليوم', video: 'UbUdh9zl3Pg' },
    { id: 'kettle', name: 'غلاية مية', watts: 1500, hours: 0.3, note: 'حوالى 20 دقيقة في اليوم', video: 'D3bA7KgmuDw' },
    { id: 'dryer', name: 'مجفف ملابس', watts: 2500, hours: 1, note: '', video: '7eQSdyAigD0' },
    { id: 'vacuum', name: 'مكنسة كهربائية', watts: 1200, hours: 0.5, note: '', video: 'MBj5O3tP3T4' },
    { id: 'pump', name: 'موتور مياه', watts: 750, hours: 1, note: '', video: 'hn1VDTeAAYQ' },
    { id: 'tv', name: 'تلفزيون', watts: 100, hours: 5, note: '', video: 'sLYsYKUPs8I' },
    { id: 'fan', name: 'مروحة', watts: 60, hours: 8, note: '', video: 'JTJ-aY8Nu70' },
    { id: 'lamps', name: 'لمبات ليد', watts: 10, hours: 6, note: 'القدرة بتاعة اللمبة الواحدة. ضيف عدد اللمبات اللي عندك', video: V_METER }
  ];

  function byId(id) {
    for (var i = 0; i < APPLIANCES.length; i++) if (APPLIANCES[i].id === id) return APPLIANCES[i];
    return null;
  }

  /* ---------- الحالة ---------- */
  var STORE = 'electricity_items_v1';
  var items = [];

  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var a = JSON.parse(raw);
        if (a && a.length) {
          var out = [];
          for (var i = 0; i < a.length; i++) {
            var d = byId(a[i].id);
            if (!d) continue;
            out.push({ id: d.id, watts: clamp(a[i].watts, d.watts), hours: clamp(a[i].hours, d.hours) });
          }
          if (out.length) return out;
        }
      }
    } catch (e) {}
    return ['fridge', 'washer', 'tv', 'ac15'].map(function (id) {
      var d = byId(id);
      return { id: id, watts: d.watts, hours: d.hours };
    });
  }

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(items)); } catch (e) {}
  }

  function clamp(v, fallback) {
    var n = parseFloat(String(v).replace(',', '.'));
    if (isNaN(n) || n < 0) return fallback;
    return Math.min(n, 100000);
  }

  /* ---------- تنسيق الأرقام ---------- */
  function fixed(v, d) { return v.toFixed(d); }

  function money(v) {
    if (v >= 100) return fixed(v, 0);
    if (v >= 10) return fixed(v, 1);
    return fixed(v, 2);
  }

  function kwh(it) { return it.watts * it.hours * 30 / 1000; }

  /* ---------- الواجهة ---------- */
  var app = document.getElementById('app');

  function render() {
    app.innerHTML =
      '<div class="head">' +
        '<div class="h1">فاتورتك المتوقعة في الشهر</div>' +
        '<div class="h2" id="tot">0 ج.م</div>' +
        '<div class="h3" id="sub"></div>' +
      '</div>' +
      '<div class="hint">اختار الأجهزة اللي عندك واكتب ساعات التشغيل في اليوم</div>' +
      '<div class="list" id="list"></div>' +
      '<button class="add" id="add">+ ضيف جهاز تاني</button>' +
      '<div class="two">' +
        '<button class="half" id="src">مصادر الأسعار</button>' +
        '<button class="half" id="vids">أجهزة بتاكل كهرباء</button>' +
      '</div>' +
      '<div class="foot">الأرقام تقديرية ومحسوبة على شرائح الكهرباء المنزلية. ' +
      'فاتورتك الرسمية ممكن تختلف بسبب رسوم وضرائب وتواريخ القراءة.</div>';
    renderList();
    document.getElementById('add').addEventListener('click', pickAppliance);
    document.getElementById('src').addEventListener('click', showTariff);
    document.getElementById('vids').addEventListener('click', function () { openVideo(V_METER); });
    update();
  }

  function renderList() {
    var list = document.getElementById('list');
    var html = '';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var d = byId(it.id);
      html +=
        '<div class="card" data-i="' + i + '">' +
          '<div class="row"><div class="name">' + d.name + '</div><div class="cost"></div></div>' +
          '<div class="kwh"></div>' +
          '<div class="row2">' +
            '<span class="lbl">ساعات في اليوم</span>' +
            '<input class="inp" type="number" inputmode="decimal" min="0" step="0.5" ' +
              'value="' + trim(it.hours) + '" data-i="' + i + '" data-f="hours" aria-label="ساعات التشغيل في اليوم">' +
            '<span class="lbl lbl2">القدرة (واط)</span>' +
            '<input class="inp" type="number" inputmode="decimal" min="1" step="10" ' +
              'value="' + trim(it.watts) + '" data-i="' + i + '" data-f="watts" aria-label="قدرة الجهاز بالواط">' +
          '</div>' +
          (d.note ? '<div class="note">' + d.note + '</div>' : '') +
          '<div class="acts">' +
            '<a class="play" href="https://www.youtube.com/watch?v=' + d.video +
              '" target="_blank" rel="noopener">شوف فيديو عن الجهاز</a>' +
            '<button class="del" data-del="' + i + '">امسح</button>' +
          '</div>' +
        '</div>';
    }
    list.innerHTML = html;
  }

  function trim(v) {
    return (Math.abs(v - Math.round(v)) < 0.001) ? String(Math.round(v)) : String(v);
  }

  function update() {
    var total = 0;
    for (var i = 0; i < items.length; i++) total += kwh(items[i]);
    var bill = totalBill(total);

    var tot = document.getElementById('tot');
    var sub = document.getElementById('sub');
    if (tot) tot.textContent = money(bill) + ' ج.م';
    if (sub) {
      sub.textContent = total > 0
        ? 'استهلاك البيت ' + Math.round(total) + ' ك.و.س في الشهر • ' + SLAB_NAMES[slabIndex(total)]
        : 'لسه مفيش أجهزة';
    }

    for (var j = 0; j < items.length; j++) {
      var k = kwh(items[j]);
      var share = total > 0 ? bill * k / total : 0;
      var card = document.querySelector('.card[data-i="' + j + '"]');
      if (!card) continue;
      card.querySelector('.cost').textContent = money(share) + ' ج.م';
      card.querySelector('.kwh').textContent = fixed(k, 1) + ' ك.و.س في الشهر' +
        (bill > 0 ? ' • ' + Math.round(share * 100 / bill) + '% من الفاتورة' : '');
    }
  }

  /* ---------- أحداث القايمة ---------- */
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el.classList || !el.classList.contains('inp')) return;
    var i = parseInt(el.getAttribute('data-i'), 10);
    var f = el.getAttribute('data-f');
    if (!items[i]) return;
    items[i][f] = clamp(el.value, 0);
    save();
    update();
  });

  document.addEventListener('click', function (e) {
    var del = e.target.closest ? e.target.closest('[data-del]') : null;
    if (del) {
      var i = parseInt(del.getAttribute('data-del'), 10);
      items.splice(i, 1);
      save();
      renderList();
      update();
    }
  });

  /* ---------- شاشة ضيف جهاز ---------- */
  function pickAppliance() {
    var html = '<div class="panel" role="dialog" aria-modal="true">' +
      '<div class="ptitle">ضيف جهاز</div>';
    for (var i = 0; i < APPLIANCES.length; i++) {
      html += '<button class="pick" data-add="' + APPLIANCES[i].id + '">' + APPLIANCES[i].name + '</button>';
    }
    html += '<button class="close" data-close="1">إلغاء</button></div>';
    var ov = overlay(html, false);
    ov.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (b) {
        var d = byId(b.getAttribute('data-add'));
        items.push({ id: d.id, watts: d.watts, hours: d.hours });
        save();
        renderList();
        update();
        close(ov);
        return;
      }
      if (e.target.closest('[data-close]') || e.target === ov) close(ov);
    });
  }

  /* ---------- شاشة مصادر الأسعار ---------- */
  function showTariff() {
    var rows = [
      ['حتى 50 ك.و.س', '68 قرش للك.و.س'],
      ['من 51 إلى 100', 'أول 50 بـ 68 قرش، والباقي 87.36 قرش'],
      ['من 101 إلى 200', 'الـ200 كلهم بـ 1.064 جنيه'],
      ['من 201 إلى 350', 'أول 200 بـ 1.064 جنيه، والباقي 1.736'],
      ['من 351 إلى 650', 'أول 200 بـ 1.064، و201-350 بـ 1.736، والباقي 2.184'],
      ['من 651 إلى 1000', 'الاستهلاك كله بـ 2.352 جنيه'],
      ['أكتر من 1000', 'الاستهلاك كله بـ 2.89 جنيه']
    ];
    var html = '<div class="panel round" role="dialog" aria-modal="true">' +
      '<div class="ptitle">شرائح الكهرباء المنزلية</div>' +
      '<div class="psub">مش حساب تصاعدي عادي: استهلاك الشهر هو اللي بيحدد فئتك، وبعض الفئات ' +
      'بتعيد حساب أول كيلووات بسعر أعلى. عشان كده الفاتورة بتقفز لما تعدي حدود فئة.</div>';
    for (var i = 0; i < rows.length; i++) {
      html += '<div class="trow"><div class="tn">' + rows[i][0] + '</div><div class="tv">' + rows[i][1] + '</div></div>';
    }
    html +=
      '<div class="tgrey">بيتضاف رسوم خدمة العملاء في الشهر حسب الفئة: 3 جنيه للفئة الأولى، ' +
        '6، 12، 20، 50، 60، ولحد 100 جنيه للفئة السابعة.</div>' +
      '<div class="tgrey">نصيب كل جهاز في الشاشة الرئيسية محسوب بنسبة استهلاكه من إجمالي البيت، ' +
        'عشان مجموع الأجهزة يساوي الفاتورة.</div>' +
      '<div class="tsrc">المصدر: جدول شرائح الاستخدام المنزلي المنشور على موقع جهاز تنظيم مرفق ' +
        'الكهرباء وحماية المستهلك، وبيان وزارة الكهرباء والطاقة المتجددة عن تعريفة أغسطس 2026. ' +
        'آخر مراجعة للأرقام: 23 ديسمبر 2026.</div>' +
      '<div class="twarn">كل الأرقام في التطبيق تقديرية. الفاتورة الرسمية بتتأثر برسوم النظافة ' +
        'والدمغات وتاريخ القراءة، فممكن تختلف عن الحساب ده.</div>' +
      '<a class="tbtn" href="https://egyptera.org/ar/TarrifApril2026.aspx" target="_blank" rel="noopener">' +
        'افتح صفحة التعريفة الرسمية</a>' +
      '<button class="close" data-close="1">تمام</button></div>';
    var ov = overlay(html, true);
    ov.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]') || e.target === ov) close(ov);
    });
  }

  function overlay(inner, center) {
    var ov = document.createElement('div');
    ov.className = 'overlay' + (center ? ' center' : '');
    ov.innerHTML = inner;
    document.body.appendChild(ov);
    return ov;
  }

  function close(el) {
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function openVideo(id) {
    window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener');
  }

  /* ---------- تشغيل ---------- */
  items = load();
  render();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
