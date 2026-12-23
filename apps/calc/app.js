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

  /* ---------- الأجهزة (من catalog.js) ---------- */
  var V_METER = '7xR0dA_zxJY';
  var CATALOG = window.CATALOG || { items: [], categories: [] };
  var APPLIANCES = CATALOG.items;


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
    var base = ['fridge_16ft', 'washer_8', 'tv_32', 'ac_1_5_c'];
    var res = [];
    for (var j = 0; j < base.length; j++) {
      var dd = byId(base[j]);
      if (dd) res.push({ id: dd.id, watts: dd.watts, hours: dd.hours });
    }
    return res;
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
      '<div class="save" id="save"></div>' +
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
          '<div class="eff" data-eff="' + i + '"></div>' +
          '<div class="acts">' +
            '<a class="play" href="https://www.youtube.com/watch?v=' + d.video +
              '" target="_blank" rel="noopener">شوف فيديو عن الجهاز</a>' +
            '<button class="tipsbtn" data-tips="' + i + '">إزاي تقلّل الفاتورة</button>' +
            '<button class="del" data-del="' + i + '">امسح</button>' +
          '</div>' +
          '<div class="tips" data-tipsbox="' + i + '" hidden></div>' +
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

      var rate = total > 0 ? bill / total : 0;
      var effBox = card.querySelector('.eff');
      var d2 = byId(items[j].id);
      if (effBox) {
        if (d2.eff && items[j].watts > d2.eff.watts) {
          var saveM = (items[j].watts - d2.eff.watts) * items[j].hours * 30 / 1000 * rate;
          effBox.textContent = 'لو غيّرته لـ' + d2.eff.name + ': توفير حوالى ' +
            money(saveM) + ' ج.م في الشهر (' + money(saveM * 12) + ' ج.م في السنة)';
        } else {
          effBox.textContent = '';
        }
      }
      var tipsBox = card.querySelector('.tips');
      if (tipsBox && !tipsBox.hidden) {
        var html = '';
        for (var t = 0; t < d2.tips.length; t++) {
          var sv = k * d2.tips[t].pct * rate;
          html += '<div class="tip">' + d2.tips[t].text +
            (sv > 0.05 ? ' <b>حوالى ' + money(sv) + ' ج.م في الشهر</b>' : '') + '</div>';
        }
        tipsBox.innerHTML = html;
      }
    }
    renderSavings(total, bill, total > 0 ? bill / total : 0);
  }

  /* ---------- بلوك إزاي تقلّل الفاتورة ---------- */
  function renderSavings(total, bill, rate) {
    var box = document.getElementById('save');
    if (!box) return;

    if (!items.length) {
      box.innerHTML =
        '<div class="saveh">إزاي تقلّل الفاتورة</div>' +
        '<div class="saveact" style="margin-bottom:8px">ضيف أجهزتك الأول، وهنحسب لك أكبر ٣ بنود في فاتورتك وأكبر توفير في كل واحد.</div>' +
        '<div class="saverow"><div class="row"><div class="savename">تكييف</div><div class="savenum">حوالي 40%</div></div>' +
          '<div class="saveact">ضبط الترمومتر على 25 درجة بدل 18 يوفّر حوالى 20% من كهرباء التكييف</div></div>' +
        '<div class="saverow"><div class="row"><div class="savename">ثلاجة</div><div class="savenum">حوالي 20%</div></div>' +
          '<div class="saveact">تنظيف الوش الخلفي من التراب مرة كل شهر بيقلل ساعات تشغيل الموتور</div></div>' +
        '<div class="saverow"><div class="row"><div class="savename">سخان كهرباء</div><div class="savenum">حوالي 15%</div></div>' +
          '<div class="saveact">افصل السخان وشغله قبل الاستخدام بنص ساعة بدل ما يفضل شغال</div></div>';
      return;
    }

    var rows = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i], d = byId(it.id), k = kwh(it);
      var cost = total > 0 ? bill * k / total : 0;
      var best = null;
      for (var t = 0; t < d.tips.length; t++) {
        var sv = k * d.tips[t].pct * rate;
        if (sv > 0.05 && (!best || sv > best.save)) best = { save: sv, act: d.tips[t].text };
      }
      if (d.eff && it.watts > d.eff.watts) {
        var se = (it.watts - d.eff.watts) * it.hours * 30 / 1000 * rate;
        if (se > 0.05 && (!best || se > best.save)) {
          best = { save: se, act: 'غيّره لـ' + d.eff.name + ': نفس الشغل بكهرباء أقل' };
        }
      }
      rows.push({ name: d.name, cost: cost, pct: bill > 0 ? Math.round(cost * 100 / bill) : 0, best: best });
    }
    rows.sort(function (a, b) { return b.cost - a.cost; });
    var top = rows.slice(0, 3), sum = 0, html = '<div class="saveh">إزاي تقلّل الفاتورة</div>';
    for (var j = 0; j < top.length; j++) {
      var r = top[j];
      if (r.best) sum += r.best.save;
      html += '<div class="saverow"><div class="row"><div class="savename">' + r.name +
        '</div><div class="savenum">' + money(r.cost) + ' ج.م • ' + r.pct + '%</div></div>' +
        '<div class="saveact">' + (r.best
          ? r.best.act + ' <b>توفير ' + money(r.best.save) + ' ج.م في الشهر</b>'
          : 'استهلاكه صغير، مفيش توفير كبير فيه') + '</div></div>';
    }
    if (sum > 0) {
      html += '<div class="savetot">لو عملت التلاتة دول، توفر ' + money(sum) + ' ج.م في الشهر = ' +
        money(sum * 12) + ' ج.م في السنة</div>';
    }
    box.innerHTML = html;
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
    var tipsBtn = e.target.closest ? e.target.closest('[data-tips]') : null;
    if (tipsBtn) {
      var ti = parseInt(tipsBtn.getAttribute('data-tips'), 10);
      var box = document.querySelector('.tips[data-tipsbox="' + ti + '"]');
      if (box) { box.hidden = !box.hidden; update(); }
      return;
    }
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
    for (var c = 0; c < CATALOG.categories.length; c++) {
      html += '<div class="cathead">' + CATALOG.categories[c] + '</div>';
      for (var i = 0; i < APPLIANCES.length; i++) {
        if (APPLIANCES[i].cat !== CATALOG.categories[c]) continue;
        html += '<button class="pick" data-add="' + APPLIANCES[i].id + '">' +
          APPLIANCES[i].name + '<span class="pw">' + APPLIANCES[i].watts + ' واط</span></button>';
      }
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
