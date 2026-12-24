(function(){
var LS='jobs.v1';
var db={listings:[],cv:null,free:null};
try{var raw=localStorage.getItem(LS); if(raw) db=JSON.parse(raw);}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(db));}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];});}
function toast(msg){var t=document.getElementById('toast'); if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);} t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(function(){t.classList.remove('show');},2200);}
function copy(text,msg){ if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast(msg||'اتنسخ');},function(){toast('مش قادر أنسخ — علّم على النص وانسخه بإيدك');}); } else { var ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy'); toast(msg||'اتنسخ');}catch(e){toast('مش قادر أنسخ');} document.body.removeChild(ta);} }
function share(text){ if(navigator.share){ navigator.share({text:text}).catch(function(){}); } else { window.location.href='https://wa.me/?text='+encodeURIComponent(text); } }

var SITES=[
 {n:'Wuzzuf',u:'https://wuzzuf.net/search/jobs/?q=',c:'مصر'},
 {n:'Bayt',u:'https://www.bayt.com/ar/egypt/jobs/?q=',c:'مصر والخليج'},
 {n:'LinkedIn',u:'https://www.linkedin.com/jobs/search/?keywords=',c:'الخليج والعالم'},
 {n:'Indeed',u:'https://eg.indeed.com/jobs?q=',c:'مصر'},
 {n:'Naukrigulf',u:'https://www.naukrigulf.com/jobs?q=',c:'الخليج'},
 {n:'GulfTalent',u:'https://www.gulftalent.com/jobs/search?q=',c:'الخليج'}
];
var SECTORS=['كل المجالات','محاسبة ومالية','هندسة وصيانة','مبيعات','تعليم','صحة','حاسبات وبرمجة','حرف وصناعة','إدارة ومكتبي','تسويق','لوجستيك ونقل','ضيافة ومطاعم'];
var CITIES=['كل المحافظات','القاهرة','الجيزة','الإسكندرية','المنوفية','الدقهلية','الشرقية','الغربية','البحيرة','أسيوط','المنيا','سوهاج','طنطا','بورسعيد','السويس','الإسماعيلية','أسوان','الأقصر','دمياط','كفر الشيخ','بني سويف','الفيوم','قنا','البحر الأحمر','مطروح','شمال سيناء','جنوب سيناء','الوادي الجديد'];

function view(html){document.getElementById('view').innerHTML=html;}

function screenSearch(){
  var q=localStorage.getItem('jobs.q')||'';
  var h='<div class="card"><h2>ابحث عن وظيفة</h2>'+
   '<label>الكلمة (وظيفة، شركة، مهارة)</label><input id="q" value="'+esc(q)+'" placeholder="مثال: محاسب، فني تكييف، كاشير">'+
   '<div class="row" style="margin-top:10px"><div style="flex:1"><label>المحافظة</label><select id="city">'+CITIES.map(function(c){return '<option>'+c+'</option>';}).join('')+'</select></div>'+
   '<div style="flex:1"><label>المجال</label><select id="sec">'+SECTORS.map(function(c){return '<option>'+c+'</option>';}).join('')+'</select></div></div>'+
   '<button class="btn" id="go">ابحث في الوظائف المنشورة هنا</button>'+
   '<p class="note">الوظائف المنشورة هنا هي اللي الشركات نشرتها من التطبيق على الموبايل ده.</p></div>'+
   '<div class="card"><h2>ابحث في مواقع التوظيف الكبيرة</h2><p class="note">هيفتح المتصفح على صفحة البحث في الموقع بالكلمة اللي كتبتها.</p><div class="row" id="sites"></div></div>'+
   '<div id="results"></div>';
  view(h);
  document.getElementById('sites').innerHTML=SITES.map(function(s,i){return '<button class="chip" data-i="'+i+'">'+s.n+' <small>('+s.c+')</small></button>';}).join('');
  document.getElementById('sites').addEventListener('click',function(e){
    var b=e.target.closest('[data-i]'); if(!b) return;
    var s=SITES[+b.dataset.i]; var qq=(document.getElementById('q').value||'').trim();
    var url=s.u+encodeURIComponent(qq||'وظائف');
    window.location.href=url;
  });
  document.getElementById('go').addEventListener('click',function(){
    var qq=(document.getElementById('q').value||'').trim().toLowerCase();
    localStorage.setItem('jobs.q',qq);
    var city=document.getElementById('city').value, sec=document.getElementById('sec').value;
    var list=db.listings.filter(function(l){
      var okQ=!qq||((l.title+' '+l.company+' '+l.desc+' '+l.skills).toLowerCase().indexOf(qq)>=0);
      var okC=city==='كل المحافظات'||l.city===city;
      var okS=sec==='كل المجالات'||l.sector===sec;
      return okQ&&okC&&okS;
    });
    renderResults(list);
  });
  renderResults(db.listings.slice().reverse());
}
function renderResults(list){
  var el=document.getElementById('results'); if(!el) return;
  if(!list.length){ el.innerHTML='<div class="card"><div class="empty">مفيش وظائف منشورة هنا لسه.<br>تقدر تنشر وظيفة من تبويب «أنشر وظيفة»، أو تدوّر في المواقع الكبيرة فوق.</div></div>'; return; }
  el.innerHTML='<div class="card"><h2>الوظائف ('+list.length+')</h2>'+list.map(function(l,i){
    return '<div class="item"><h3>'+esc(l.title)+'</h3><div class="meta">'+esc(l.company)+' · '+esc(l.city)+'</div>'+
      '<div>'+esc(l.desc).slice(0,240)+'</div>'+
      '<span class="tag">'+esc(l.sector)+'</span>'+(l.salary?'<span class="tag">'+esc(l.salary)+'</span>':'')+
      (l.phone?'<div class="meta" style="margin-top:8px">للتواصل: '+esc(l.phone)+'</div>':'')+
      '<div class="row" style="margin-top:10px"><button class="btn alt" data-share="'+db.listings.indexOf(l)+'">شير الوظيفة</button></div></div>';
  }).join('')+'</div>';
  el.addEventListener('click',function(e){
    var b=e.target.closest('[data-share]'); if(!b) return;
    var l=db.listings[+b.dataset.share]; if(!l) return;
    share(jobText(l));
  });
}
function jobText(l){
  return 'وظيفة: '+l.title+'\nالشركة: '+l.company+'\nالمكان: '+l.city+'\nالمجال: '+l.sector+(l.salary?'\nالراتب: '+l.salary:'')+'\n\n'+l.desc+(l.phone?'\n\nللتواصل: '+l.phone:'')+'\n\n— من تطبيق وظائف (خبير البيت)';
}

function screenCV(){
  var c=db.cv||{name:'',title:'',years:'',city:'',phone:'',email:'',skills:'',about:''};
  view('<div class="card"><h2>ملف الباحث عن عمل</h2>'+
   '<label>الاسم</label><input id="c_name" value="'+esc(c.name)+'">'+
   '<label>المسمى اللي بتدوّر عليه</label><input id="c_title" value="'+esc(c.title)+'" placeholder="فني تكييف، محاسب، مندوب مبيعات">'+
   '<div class="row"><div style="flex:1"><label>سنين الخبرة</label><input id="c_years" value="'+esc(c.years)+'" inputmode="numeric"></div><div style="flex:1"><label>المحافظة</label><select id="c_city">'+CITIES.map(function(x){return '<option'+(x===c.city?' selected':'')+'>'+x+'</option>';}).join('')+'</select></div></div>'+
   '<label>الموبايل</label><input id="c_phone" value="'+esc(c.phone)+'" inputmode="tel">'+
   '<label>الإيميل (اختياري)</label><input id="c_email" value="'+esc(c.email)+'" inputmode="email">'+
   '<label>المهارات (افصل بينهم بفاصلة)</label><input id="c_skills" value="'+esc(c.skills)+'">'+
   '<label>نبذة عنك</label><textarea id="c_about">'+esc(c.about)+'</textarea>'+
   '<button class="btn" id="save">احفظ الملف</button>'+
   '<button class="btn alt" id="share">شير ملفي (واتساب/أي تطبيق)</button>'+
   '<button class="btn alt" id="copy">انسخ الملف كنص</button>'+
   '<p class="note">الملف بيتحفظ على الموبايل بس. مفيش سيرفر ومفيش حد بيشوفه غيرك لما تبعته بنفسك.</p></div>');
  document.getElementById('save').onclick=function(){
    db.cv={name:v('c_name'),title:v('c_title'),years:v('c_years'),city:document.getElementById('c_city').value,phone:v('c_phone'),email:v('c_email'),skills:v('c_skills'),about:v('c_about')};
    save(); toast('الملف اتحفظ');
  };
  document.getElementById('share').onclick=function(){ db.cv=db.cv||{}; share(cvText()); };
  document.getElementById('copy').onclick=function(){ copy(cvText(),'الملف اتنسخ'); };
}
function v(id){var e=document.getElementById(id);return e?e.value:'';}
function cvText(){
  var c=db.cv||{};
  return (c.name||'')+(c.title?'\n'+c.title:'')+(c.city?'\n'+c.city:'')+(c.years?'\nخبرة: '+c.years+' سنة':'')+
   (c.phone?'\nموبايل: '+c.phone:'')+(c.email?'\nإيميل: '+c.email:'')+(c.skills?'\nمهارات: '+c.skills:'')+(c.about?'\n\n'+c.about:'')+'\n\n— من تطبيق وظائف (خبير البيت)';
}

function screenPost(){
  view('<div class="card"><h2>أنشر وظيفة (للشركات)</h2>'+
   '<label>اسم الشركة</label><input id="p_company">'+
   '<label>المسمى الوظيفي</label><input id="p_title" placeholder="محاسب، فني صيانة، كاشير">'+
   '<div class="row"><div style="flex:1"><label>المحافظة</label><select id="p_city">'+CITIES.map(function(x){return '<option>'+x+'</option>';}).join('')+'</select></div>'+
   '<div style="flex:1"><label>المجال</label><select id="p_sec">'+SECTORS.map(function(x){return '<option>'+x+'</option>';}).join('')+'</select></div></div>'+
   '<label>الراتب (اختياري)</label><input id="p_salary" placeholder="مثال: 8000 جنيه">'+
   '<label>تفاصيل الوظيفة</label><textarea id="p_desc" placeholder="الشروط، ساعات العمل، المكان بالتفصيل"></textarea>'+
   '<label>رقم للتواصل (اختياري)</label><input id="p_phone" inputmode="tel">'+
   '<button class="btn" id="pub">انشر وشير</button>'+
   '<p class="note">الوظيفة بتتحفظ على الموبايل وبتظهر في البحث هنا، وبتتبعت بالشير اللي تختاره. الخدمة مالهاش سيرفر — الإعلان مش بيظهر لباقي المستخدمين أوتوماتيك.</p></div>');
  document.getElementById('pub').onclick=function(){
    var l={company:v('p_company').trim(),title:v('p_title').trim(),city:document.getElementById('p_city').value,sector:document.getElementById('p_sec').value,salary:v('p_salary').trim(),desc:v('p_desc').trim(),phone:v('p_phone').trim(),ts:Date.now()};
    if(!l.title||!l.company){ toast('اكتب اسم الشركة والمسمى الوظيفي'); return; }
    db.listings.push(l); save(); toast('الوظيفة اتحفظت وظهرت في البحث');
    share(jobText(l));
  };
}

function screenFree(){
  var f=db.free||{name:'',skill:'',rate:'',city:'',phone:'',about:''};
  view('<div class="card"><h2>فريلانسر</h2>'+
   '<label>اسمك</label><input id="f_name" value="'+esc(f.name)+'">'+
   '<label>الخدمة اللي بتقدمها</label><input id="f_skill" value="'+esc(f.skill)+'" placeholder="كهرباء منازل، تركيب تكييفات، تصميم، محاسبة">'+
   '<div class="row"><div style="flex:1"><label>سعرك (تقديري)</label><input id="f_rate" value="'+esc(f.rate)+'" placeholder="مثال: 200 جنيه/زيارة"></div>'+
   '<div style="flex:1"><label>المحافظة</label><select id="f_city">'+CITIES.map(function(x){return '<option'+(x===f.city?' selected':'')+'>'+x+'</option>';}).join('')+'</select></div></div>'+
   '<label>موبايل للتواصل</label><input id="f_phone" value="'+esc(f.phone)+'" inputmode="tel">'+
   '<label>نبذة/شغل عملته</label><textarea id="f_about">'+esc(f.about)+'</textarea>'+
   '<button class="btn" id="save">احفظ</button>'+
   '<button class="btn gold" id="share">شير كارت الفريلانسر</button>'+
   '<p class="note">الكارت بيتحفظ على الموبايل، وبتشاركه بنفسك على واتساب أو فيسبوك.</p></div>');
  document.getElementById('save').onclick=function(){
    db.free={name:v('f_name'),skill:v('f_skill'),rate:v('f_rate'),city:document.getElementById('f_city').value,phone:v('f_phone'),about:v('f_about')};
    save(); toast('اتحفظ');
  };
  document.getElementById('share').onclick=function(){
    var f2=db.free||{}; share('فريلانسر: '+(f2.name||'')+'\nالخدمة: '+(f2.skill||'')+(f2.city?'\nالمكان: '+f2.city:'')+(f2.rate?'\nالسعر: '+f2.rate:'')+(f2.phone?'\nللتواصل: '+f2.phone:'')+(f2.about?'\n\n'+f2.about:'')+'\n\n— من تطبيق وظائف (خبير البيت)');
  };
}

var screens={search:screenSearch,cv:screenCV,post:screenPost,free:screenFree};
document.querySelector('.tabs').addEventListener('click',function(e){
  var b=e.target.closest('[data-tab]'); if(!b) return;
  document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('on',x===b);});
  screens[b.dataset.tab]();
});
screenSearch();
})();
