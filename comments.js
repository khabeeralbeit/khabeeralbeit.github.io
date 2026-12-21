/* تعليقات المستخدمين — Supabase (Auth + Postgres/RLS)
   الإعدادات في data/supabase-config.json. لو مش مفعّلة، القسم مش بيظهر خالص. */
const CFG_URL = 'data/supabase-config.json';
let CFG = null;

async function cfg() {
  if (CFG !== null) return CFG;
  try { CFG = await (await fetch(CFG_URL, { cache: 'no-store' })).json(); }
  catch (e) { CFG = { enabled: false }; }
  return CFG;
}

const esc = s => (s || '').toString().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SKEY = 'fc_sb_session';

function session() {
  try { return JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch (e) { return null; }
}
function setSession(s) { s ? localStorage.setItem(SKEY, JSON.stringify(s)) : localStorage.removeItem(SKEY); }

async function api(c, path, opts = {}) {
  const res = await fetch(c.url + path, {
    method: opts.method || 'GET',
    headers: {
      'apikey': c.anonKey,
      'Content-Type': 'application/json',
      ...(opts.token ? { Authorization: 'Bearer ' + opts.token } : {}),
      ...(opts.headers || {})
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  const txt = await res.text();
  let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  if (!res.ok) throw Object.assign(new Error('http ' + res.status), { data });
  return data;
}

export async function mountComments(el, key) {
  if (!el) return;
  const c = await cfg();
  if (!c || !c.enabled || !c.url || !c.anonKey) { el.innerHTML = ''; return; }

  const uidOf = s => { try { return JSON.parse(atob(s.access_token.split('.')[1])).sub; } catch (e) { return null; } };

  const view = async () => {
    const s = session();
    if (!s || !s.access_token) { authForm(); return; }
    const uid = uidOf(s);
    el.innerHTML = `<h2 class="sect-h">تعليقات</h2>
      <p class="hintline">مسجل بصفة: ${esc(s.email || '')} · <a href="#" id="cout">خروج</a></p>
      <div id="clist" class="card"><p class="hintline">…</p></div>
      <form id="cform" class="card">
        <textarea id="ctext" rows="3" maxlength="2000" placeholder="اكتب تعليقك أو تجربتك مع العطل ده" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px"></textarea>
        <div style="margin-top:8px"><button class="btn" type="submit">أضف التعليق</button></div>
        <p class="hintline" id="cerr"></p>
      </form>`;
    el.querySelector('#cout').onclick = (e) => { e.preventDefault(); setSession(null); view(); };
    el.querySelector('#cform').onsubmit = async (e) => {
      e.preventDefault();
      const body = el.querySelector('#ctext').value.trim();
      if (!body) return;
      try {
        await api(c, '/rest/v1/comments', { method: 'POST', token: s.access_token, body: { page_key: key, uid, email: s.email || '', body: body.slice(0, 2000) } });
        el.querySelector('#ctext').value = '';
        list();
      } catch (err) { el.querySelector('#cerr').textContent = 'مقدرناش نحفظ التعليق: ' + (err.data && (err.data.message || err.data.hint) || err.message); }
    };
    const list = async () => {
      const box = el.querySelector('#clist');
      try {
        const rows = await api(c, '/rest/v1/comments?page_key=eq.' + encodeURIComponent(key) + '&select=email,body,created_at&order=created_at.desc&limit=50');
        if (!rows || !rows.length) { box.innerHTML = '<p class="hintline">مفيش تعليقات لسه. كن أول واحد.</p>'; return; }
        box.innerHTML = rows.map(r => `<div style="border-top:1px solid #eef;padding:8px 0">
            <p class="hintline">${esc(r.email)} · ${esc((r.created_at || '').slice(0, 10))}</p>
            <p class="line">${esc(r.body)}</p></div>`).join('');
      } catch (err) { box.innerHTML = '<p class="hintline">مقدرناش نقرا التعليقات.</p>'; }
    };
    list();
  };

  const authForm = () => {
    el.innerHTML = `<h2 class="sect-h">تعليقات</h2>
      <p class="hintline">التعليقات للمستخدمين المسجلين. سجّل بإيميل وكلمة سر (6 حروف على الأقل).</p>
      <form id="cform" class="card">
        <input id="cemail" type="email" placeholder="الإيميل" required style="width:100%;padding:10px;margin:4px 0;border:1px solid #ccd;border-radius:8px">
        <input id="cpass" type="password" placeholder="كلمة السر" required minlength="6" style="width:100%;padding:10px;margin:4px 0;border:1px solid #ccd;border-radius:8px">
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn" type="submit">دخول</button>
          <button class="btn" type="button" id="csignup">حساب جديد</button>
        </div>
        <p class="hintline" id="cerr"></p>
      </form>`;
    const err = el.querySelector('#cerr');
    const creds = () => ({ email: el.querySelector('#cemail').value.trim(), password: el.querySelector('#cpass').value });
    el.querySelector('#cform').onsubmit = async (e) => {
      e.preventDefault();
      try {
        const r = await api(c, '/auth/v1/token?grant_type=password', { method: 'POST', body: creds() });
        setSession({ access_token: r.access_token, refresh_token: r.refresh_token, email: r.user && r.user.email });
        view();
      } catch (x) { err.textContent = 'الدخول مش ناجح: ' + (x.data && (x.data.error_description || x.data.msg) || x.message); }
    };
    el.querySelector('#csignup').onclick = async () => {
      try {
        const r = await api(c, '/auth/v1/signup', { method: 'POST', body: creds() });
        if (r && r.access_token) { setSession({ access_token: r.access_token, refresh_token: r.refresh_token, email: r.user && r.user.email }); view(); }
        else { err.textContent = 'اتعمل حساب. افتح إيميلك وأكد الحساب وبعدها سجّل دخول.'; }
      } catch (x) { err.textContent = 'إنشاء الحساب مش ناجح: ' + (x.data && (x.data.msg || x.data.error_description) || x.message); }
    };
  };

  view();
}
