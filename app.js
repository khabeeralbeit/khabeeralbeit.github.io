const I18N={
 ar:{statBrands:"ماركة",statApps:"نوع جهاز",uiOnlyNote:"واجهة ومحتوى مترجمين آليًا",mtNote:"الأصل العربي هو المرجع",loadingData:'بنجهّز القاعدة…',devTitle:'أجهزة وأدوات',bestTitle:'أفضل الأجهزة',bestAll:'كل الموديلات بأسعارها',bestUpdated:'آخر تحديث للأسعار',bestCatsN:'فئة',devEmpty:'القسم ده بيتفتح لما يكون فيه صفوف بمصدرها.',jobsTitle:'شغل وحرف',jobsSub:'فني بيدوّر على شغل، وصاحب بيت أو محل بيدوّر على حد يشتغل — الاتنين بيبعتوا الطلب، وإحنا بنراجعه قبل ما ينشر.',jobsOffer:'أنا فني وبادور على شغل',jobsNeed:'محتاج حد يشتغل',jobsHonest:'مفيش مطابقة آلية ومفيش وقت رد مضمون. الطلبات بتوصلنا وبتتراجع قبل النشر، وبنوصلها للفنيين المسجلين في نفس البلد.',jobsEmpty:'مفيش إعلانات منشورة لحد دلوقتي — أول ما نراجع طلب وننشره هيظهر هنا.',jobsSend:'ابعت الإعلان',jobsTrade:'الحرفة',jobsWork:'الشغل اللي بتقبله',jobsScope:'نطاق الشغل',footTitle:'تواصل وتابع',footEmail:'مراسلة',advTitle:'أعلن معنا',advSub:'مساحات إعلانية داخل التطبيق. الأسعار على الطلب — مفيش قائمة أسعار معلنة لحد ما تحددها الإدارة.',advTop:'بانر أعلى كل صفحة',advInSection:'مساحة داخل صفحة قسم',advHome:'مساحة مميزة في الرئيسية',advDur:'المدة',advWeek:'أسبوع',advMonth:'شهر',advQuarter:'٣ شهور',advPrice:'على الطلب',advNote:'مفيش أرقام مشاهدات مضمونة ومفيش ظهور فوري — بنرد على كل طلب بالمقاسات والمدة المتاحة قبل أي اتفاق.',advCompany:'اسم المعلن',advSend:'ابعت الطلب',offlineMsg:'مفيش اتصال بالإنترنت — بتشوف الصفحات اللي زرتها قبل كده. الطلبات والإعلانات محتاجة اتصال.',reqTitle:'اطلب خدمة',reqSub:'قول إيه اللي محتاجه — الطلب بيتبعت لفريقنا وللفنيين المسجلين في بلدك.',reqWhat:'إيه اللي محتاجه؟',reqPlace:'نوع المكان',reqApt:'شقة',reqVilla:'فيلا',reqShop:'محل',reqHonest:'مفيش توزيع آلي ومفيش وقت رد مضمون — إحنا بنوصّل الطلب للفنيين المسجلين في بلدك، والرد بيرجع منهم على طول.',reqCopy:'انسخ الطلب',reqWa:'ابعته واتساب',reqDone:'الطلب اتجهز — ابعته من برنامج الإيميل أو انسخه وابعته لأي فني.',preventTitle:'الوقاية والصيانة الدورية',preventSub:'إزاي تمنع القوارض والحشرات، وتنظيف البيت والحديقة — أدلة متحققة بمصادرها.',tradesTitle:'الحرف والمرافق',tradesSub:'أعطال السباكة والكهرباء والحرف — كل صف بمصدره، وبنفس شكل بطاقة الكود: المشكلة، السبب، الحل.',title:'خبير البيت',sub:'أكواد الأعطال وإصلاحات البيت: أجهزة، سباكة، كهرباء، حرف وخدمات — كل حاجة بمصدرها.',
   tabs:{home:'الرئيسية',code:'بحث بالكود',symptom:'بحث بالعطل',brands:'الماركات',appliances:'الأجهزة',topics:'مواضيع',signs:'إشارات اللمبات',diag:'وضع الأعطال',testmode:'وضع الاختبار',guides:'أدلة الأجهزة',tech:'فنيين',jobs:'شغل',comp:'الضواغط',courses:'كورسات'},
   codePh:'اكتب الكود… مثال: OE أو E15',
   symptomPh:'اكتب العَرَض… مثال: مش بتعصر',
   codeBtn:'ابحث بالكود',symptomBtn:'ابحث بالعطل',
   symptomHint:'اكتب العَرَض بكلامك: مصري، خليجي، أو إنجليزي. التطبيق بيطلع الأكواد اللي سببها بيشبه العَرَض ده.',
   codeHint:'الكود لوحده مالوش معنى — اكتب الكود وبعدين اختار الماركة الصح من النتائج.',
   meaning:'المعنى',cause:'السبب المحتمل',fix:'الحل',series:'السلسلة / الموديل',source:'المصدر',level:'مستوى التوثيق',
   user:'مستخدم',tech:'فني',results:n=>`${n} نتيجة`,codesN:n=>`${n} كود`,faultsN:n=>`${n} عطل`,
   none:'مفيش حاجة مطابقة. جرّب كلمة تانية أو اكتب الكود زي ما ظهر على الشاشة.',
   allBrands:'كل الماركات',allApps:'كل أنواع الأجهزة',allTopics:'المواضيع',
   byBrand:'الماركات',byApp:'الأجهزة',byTopic:'مواضيع',
   safetyGas:'⚠ العَرَض ده ممكن يكون خطر (غاز/كهرباء). افصل الغاز والكهرباء فورًا واتصل بفني — متحاولش تصلّحه بنفسك.',
   safetyGen:'⚠ افصل الكهرباء والمياه قبل أي فك. الأكواد المكتوب جنبها «فني» مش شغل مستخدم.',
   matched:'اتطابق مع',viewBrand:'كل أكواد الماركة',viewApp:'كل أكواد النوع',
   maint:'صيانة دورية',stains:'تنظيف البقع',
   foot:'كل كود هنا متسجّل من مستند رسمي للشركة المصنعة، والمصدر مذكور جانب الكود. الكود لوحده مالوش معنى — لازم الماركة + نوع الجهاز + الموديل.',
   notInSource:'الشركة مش كاتبة المعلومة دي في مستندها (مكتوب N/A).',
   share:'مشاركة',shareWa:'واتساب',shareTg:'تيليجرام',shareFb:'فيسبوك',shareX:'X',shareMail:'إيميل',shareCopy:'انسخ اللينك',shareMore:'تطبيقات تانية',copied:'اتنسخ',shareText:(c,b,a,m)=>`${c} — ${b}، ${a}: ${m}`,
   codePage:'صفحة الكود',openCode:'افتح صفحة الكود',
   roleLabel:'أنا',roleAll:'الكل',roleOwner:'صاحب الجهاز',roleTech:'فني',
   ownerFix:'لو إنت صاحب الجهاز',techFix:'لو إنت فني',
   ownerOnly:'الحل ده للمستخدم — مفيش فيه شغل فني.',
   techOnly:'الكود ده الشركة المصنعة صنّفته شغل فني. متحاولش تصلحه بنفسك: افصل الكهرباء والمياه، وسجّل الموديل، واتصل بفني.',
   both:'الخطوات دي للمستخدم، وأي شغل جوه الجهاز يسيبوه لفني.',
   roleFiltered:'بتشوف أكواد صاحب الجهاز بس (اللي الشركة قالت إن المستخدم يقدر يعملها).',
   courseTitle:'كورسات تعليم الإصلاح',courseSub:'كورس لكل جهاز، دروس مرقّمة بفيديو من القناة وشرح مكتوب.',
   courseLessons:'درس',courseStart:'ابدأ الكورس',courseProgress:'اتخلص',
   courseVideo:'الفيديو',courseWhat:'السبب',courseHow:'الحل',courseDone:'علّم كـمكتمل',courseUndone:'إلغاء التعليم',
   courseMore:'اعرض دروس أكتر',courseEmpty:'مفيش دروس في الكورس ده لسه.',
   courseNote:'كل درس فيديو من قناة خبير الأجهزة على يوتيوب، والشرح المكتوب مختصر من نفس الفيديو.',
   compTitle:'الضواغط (الكمبروسرات)',compSub:'ابحث بالحصان أو الفريون أو موديل الضاغط.',
   compHp:'الحصان',compRef:'الفريون',compModel:'موديل الضاغط',compSearch:'ابحث',
   compBtu:'القدرة BTU/س',compWatt:'القدرة بالوات',compDisp:'الإزاحة',compVolt:'الفولت والتردد',compApp:'الاستخدام',
   compNotStated:'مش مذكور في الكتالوج',compEmpty:'مفيش ضاغط مطابق. جرّب حصان تاني أو فريون تاني.',
   compSource:'المصدر',compModels:'الماركات اللي بيتركب عليها',
   compModelsNote:'الكتالوجات بتبيّن نوع الاستخدام (تبريد منخفض/متوسط/عالي) مش موديلات الأجهزة، عشان كده الخانة دي بتتكتب من دليل الصيانة لما يتوفر.',
   compAll:'الكل',
   techTitle:'فنيين معتمدين',techSub:'اختار نوع العطل ومنطقتك، وابعت طلب للرقم.',
   techJoin:'سجّل كفني',techSpecialty:'التخصص',techGov:"البلد",techArea:'المنطقة / المدينة',techName:'الاسم',techPhone:'رقم التواصل (مش هيظهر علنا)',techNote:'نبذة قصيرة (اختياري)',
   techConsent:'أوافق إن رقمي يتبعت للعميل اللي بيطلبه، ومش هيظهر علنًا في التطبيق.',techSend:'ابعت البيانات',techSearch:'ابحث',techEmpty:'مفيش فنيين مطابقين للاختيار ده لحد دلوقتي. الدليل بيتزوّد بعد التحقق من كل فني.',
   techAsk:'اطلب الرقم',techPrivacy:'أرقام الفنيين مش بتظهر في التطبيق. العميل بيبعت طلب، والفني هو اللي بيوافق ويبعت رقمه.',techAll:'الكل',techReqSubject:'طلب رقم فني',techJoinSubject:'تسجيل فني جديد',techNoConsent:'لازم توافق على شرط الرقم قبل الإرسال.'},

 tr:{statBrands:"marka",statApps:"cihaz türü",uiOnlyNote:"Makine çevirisi arayüz ve içerik",mtNote:"Arapça aslı referanstır",loadingData: "Veritabanı yükleniyor…",devTitle: "Cihazlar ve araçlar",bestTitle: "En iyi cihazlar",bestAll: "Fiyatları olan tüm modeller",bestUpdated: "En son kontrol edilen fiyatlar",bestCatsN: "kategoriler",devEmpty: "Bu bölüm, satır kaynaklı olduğunda açılır.",jobsTitle: "İşler ve esnaf",jobsSub: "İş arayan bir esnaf veya birini arayan bir ev veya dükkan sahibi - her ikisi de bir talep gönderir ve herhangi bir şey yayınlanmadan önce onu inceleriz.",jobsOffer: "İş arayan bir esnafım",jobsNeed: "İşi yapacak birine ihtiyacım var",jobsHonest: "Otomatik eşleştirme ve garantili yanıt süresi yok. Talepler bize ulaşıyor ve yayınlanmadan önce inceleniyor, ardından aynı ülkede listelenen esnaflara aktarılıyor.",jobsEmpty: "Henüz yayınlanmış gönderi yok; incelenen ilk gönderi burada görünür.",jobsSend: "Gönderiyi gönder",jobsTrade: "Ticaret",jobsWork: "Aldığınız iş",jobsScope: "İşin kapsamı",footTitle: "İletişim kurun ve takip edin",footEmail: "E-posta",advTitle: "Bize reklam verin",advSub: "Uygulama içindeki reklam yerleşimleri. Fiyatlar istek üzerine — ayarlanana kadar hiçbir ücret listesi yayınlanmaz.",advTop: "Her sayfanın üst kısmında banner",advInSection: "Bölüm sayfasının içindeki yuva",advHome: "Ana sayfada öne çıkan yerleşim",advDur: "Süre",advWeek: "Bir hafta",advMonth: "Bir ay",advQuarter: "Üç ay",advPrice: "Talep üzerine",advNote: "Garantili baskı sayısı ve anında yerleştirme yok — herhangi bir anlaşma öncesinde her talebe mevcut boyut ve tarihlerle yanıt veriyoruz.",advCompany: "Reklamverenin adı",advSend: "İsteği gönder",offlineMsg: "Çevrimdışısınız — daha önce açtığınız sayfaları gösteriyor. İstekler ve reklamların bir bağlantıya ihtiyacı vardır.",reqTitle: "Bir hizmet talep edin",reqSub: "Neye ihtiyacınız olduğunu söyleyin — talep ekibimize ve ülkenizdeki kayıtlı esnafa iletilir.",reqWhat: "Neye ihtiyacınız var?",reqPlace: "Yer türü",reqApt: "Apartman Dairesi",reqVilla: "Villa",reqShop: "Mağaza",reqHonest: "Otomatik gönderim yok ve yanıt süresi garantisi yok — talebinizi ülkenizde listelenen esnaflara iletiyoruz ve onlar size doğrudan yanıt veriyor.",reqCopy: "İsteği kopyalayın",reqWa: "WhatsApp'tan gönderin",reqDone: "Talebiniz hazır — posta uygulamanızdan gönderin veya kopyalayıp herhangi bir esnafa gönderin.",preventTitle: "Önleme ve bakım",preventSub: "Kemirgenleri ve böcekleri dışarıda tutmanın yanı sıra rutin ev ve bahçe bakımı — kılavuzlar kaynaklarına göre kontrol edilir.",tradesTitle: "Ticaret ve kamu hizmetleri",tradesSub: "Sıhhi tesisat, elektrik ve ticari arızalar — her satır kendi kaynağıyla birlikte, bir kodla aynı kart şeklindedir: sorun, neden, düzeltme.",title: "Ev Uzmanı",sub: "Evdeki arızalar ve düzeltmeler: aletler, sıhhi tesisat, elektrik, ticaret ve hizmetler — her öğe kaynağıyla birlikte.",tabs: {home: "Ev",code: "Koda göre ara",symptom: "Belirtiye göre ara",brands: "Markalar",appliances: "Aletler",topics: "Konular",signs: "Lamba açma",diag: "Teşhis modu",testmode: "Test modu",guides: "Cihaz kılavuzları",tech: "Teknisyenler",jobs: "İş İlanları",comp: "Kompresörler",courses: "Kurslar"},codePh: "Kodu yazın… ör. OE veya E15",symptomPh: "Belirtisini açıklayın… ör. dönmüyor",codeBtn: "Arama kodu",symptomBtn: "Arama semptomu",symptomHint: "Belirtiyi Mısır Arapçası, Körfez Arapçası veya İngilizce olarak yazın. Uygulama, birbiriyle eşleşen kodları döndürür.",codeHint: "Tek başına bir kod hiçbir şey ifade etmez; kodu arayın ve sonuçlardan doğru markayı seçin.",meaning: "Anlam",cause: "Muhtemel sebep",fix: "Düzelt",series: "Seri / model",source: "Kaynak",level: "Dokumantasyon düzeyi",user: "Mal sahibi",tech: "Teknisyen",none: "Hiçbir şey eşleşmiyor. Başka bir kelimeyi veya kodu tam olarak ekranda gösterilen gibi hata.",allBrands: "Tüm markalar",allApps: "Tüm cihaz türleri",allTopics: "Konular",byBrand: "Markalar",byApp: "Aletler",byTopic: "Konular",safetyGas: "⚠ Bu belirti tehlikeli olabilir (gaz/elektrik). Şimdi gazı ve elektriği kapatıp bir cihazı arayın; bunu kendi başınıza denemeyin.",safetyGen: "⚠ Herhangi bir sökmeden önce elektrik ve suyunu ayırın. “Teknisyen” olarak işaretlenen kodların sahibinin eseri değildir.",matched: "eşleşti",viewBrand: "Bu markaya ait tüm kodlar",viewApp: "Bu cihaza ait tüm kodlar",maint: "Periyodik bakım",stains: "Leke çıkarma",foot: "her kod, resmi bir üretici belgeden düzenlenmiştir ve kaynak, kodun yanında yer almaktadır. Tek başına bir kod hiçbir şey ifade etmez; marka + cihaz + model gereklidir.",notInSource: "Üretici bunu kendi belgesinde tanımlamamaktadır (Yok olarak işaretlenmiştir).",share: "Paylaşmak",shareWa: "WhatsApp",shareTg: "Telegram",shareFb: "Facebook",shareX: "X",shareMail: "E-posta",shareCopy: "Bağlantıyı kopyala",shareMore: "Daha fazla uygulama",copied: "Kopyalandı",codePage: "Kod sayfası",openCode: "Kod kopyalama aç",roleLabel: "ben",roleAll: "Herhangi biri",roleOwner: "Cihaz sahibi",roleTech: "Teknisyen",ownerFix: "Cihazın sahibiyseniz",techFix: "Eğer bir cihaz varsa",ownerOnly: "Bu düzeltme, sahip olduğu seviyededir; Hiçbir teknisyen bunda çalışmaz.",techOnly: "Üretici bu kodu teknisyeni işi olarak sınıflandırır. Bunu bireysel olarak denemeyin: Elektrik ve suyu kesin, modeli edinmeyin ve bir teknisyeni arayın.",both: "Bu adımların sahip olduğu düzeydedir; Cihazın içindeki her şey teknisyen işidir.",roleFiltered: "Yalnızca sahip olunan seviyedeki kodlar gösteriliyor (üreticinin, sahibinin yapabileceğini söylediği kodlar).",courseTitle: "Onarım kursları",courseSub: "Cihaz başına bir kurs: Kanaldan bir video ve kısa bir yazılı olmayan bakım dersleri.",courseLessons: "günler",courseStart: "Kursu başlat",courseProgress: "onların",courseVideo: "Video",courseWhat: "Neden",courseHow: "Düzelt",courseDone: "Tamamlandı olarak işaretle",courseUndone: "İşareti kaldır",courseMore: "Daha fazla ders göster",courseEmpty: "Bu kursta henüz ders yok.",courseNote: "Her ders Ahmed Ali DIY kanalından bir videodur; yazılı olmayan videonun kısa bir özetidir.",compTitle: "Kompresörler",compSub: "Beygir gücü, akışkan akışkanlar veya kompresör modeline göre arama yapın.",compHp: "Beygir gücü",compRef: "Soğutucu",compModel: "Kompresör modeli",compSearch: "Aramak",compBtu: "Kapasite BTU/saat",compWatt: "Kapasite (W)",compDisp: "Yer değiştirme",compVolt: "Gerilim / frekans",compApp: "Başvuru",compNotStated: "Katalogda belirtilmemiş",compEmpty: "Kompresör uyumluluğu yok. Başka bir beygir gücü veya akışkan sistemleri deneyleri.",compSource: "Kaynak",compModels: "Uygun cihaz modelleri",compModelsNote: "Kataloglar cihaz modellerini değil, uygulama sınıfını (LBP/MBP/HBP) belirtir; Bu alan mevcut olduğunda servis kılavuzlarından doldurulur.",compAll: "All",techTitle: "Doğrulanmış cihazlar",techSub: "Arıza bileşenini ve bölgenizi seçin, ardından numarayı isteyin.",techJoin: "Teknisyen olarak kaydolun",techSpecialty: "Uzmanlık",techGov: "Ülke",techArea: "Bölge / şehir",techName: "İsim",techPhone: "İrtibat numarası (hiçbir zaman kamuya açıklanmaz)",techNote: "Kısa özgeçmiş (isteğe bağlı)",techConsent: "Numaramın talep eden bir kısmını ve tamamının asla açık olarak gösterilmemesini kabul ediyorum.",techSend: "Ayrıntıları gönder",techSearch: "Aramak",techEmpty: "Henüz hiçbir cihaz buna uymuyor. Cihazı doğrulandıktan sonra rehber doldurulur.",techAsk: "Numarayı isteyin",techPrivacy: "Teknisyen numaralarını hiçbir zaman gösterilmez. Müşterinin bir istek göndermesi ve cihazın onaylanıp numarayı paylaşması.",techAll: "All",techReqSubject: "Teknisyen numarası talebi",techJoinSubject: "Yeni teknisyen kaydı",techNoConsent: "Göndermeden önce numara koşulunu kabul edildi.",results:n=>`${n} sonuç`,codesN:n=>`${n} kod`,faultsN:n=>`${n} arıza`,shareText:(c,b,a,m)=>`${c} — ${b}, ${a}: ${m}`},
 en:{statBrands:"brands",statApps:"appliance types",uiOnlyNote:"Machine-translated interface and content",mtNote:"the Arabic original is the reference",loadingData:'Loading the database…',devTitle:'Devices and tools',bestTitle:'Best appliances',bestAll:'All models with prices',bestUpdated:'Prices last checked',bestCatsN:'categories',devEmpty:'This section opens when it has sourced rows.',jobsTitle:'Jobs and trades',jobsSub:'A tradesman looking for work, or a home or shop owner looking for someone — both send a request and we review it before anything is published.',jobsOffer:'I am a tradesman looking for work',jobsNeed:'I need someone to do the work',jobsHonest:'No automatic matching and no guaranteed response time. Requests reach us and are reviewed before publishing, then passed to tradesmen listed in the same country.',jobsEmpty:'No published posts yet — the first reviewed post appears here.',jobsSend:'Send the post',jobsTrade:'Trade',jobsWork:'Work you take',jobsScope:'Scope of work',footTitle:'Contact and follow',footEmail:'Email',advTitle:'Advertise with us',advSub:'Ad placements inside the app. Prices on request — no rate card is published until it is set.',advTop:'Banner at the top of every page',advInSection:'Slot inside a section page',advHome:'Featured placement on the home page',advDur:'Duration',advWeek:'One week',advMonth:'One month',advQuarter:'Three months',advPrice:'On request',advNote:'No guaranteed impression numbers and no instant placement — we answer each request with the available sizes and dates before any agreement.',advCompany:'Advertiser name',advSend:'Send the request',offlineMsg:'You are offline — showing pages you opened before. Requests and ads need a connection.',reqTitle:'Request a service',reqSub:'Say what you need — the request goes to our team and to listed tradesmen in your country.',reqWhat:'What do you need?',reqPlace:'Place type',reqApt:'Apartment',reqVilla:"Villa",reqShop:'Shop',reqHonest:'No automatic dispatch and no guaranteed response time — we pass the request to tradesmen listed in your country, and they reply to you directly.',reqCopy:'Copy the request',reqWa:'Send on WhatsApp',reqDone:'Your request is ready — send it from your mail app, or copy it and send it to any tradesman.',preventTitle:'Prevention and upkeep',preventSub:'How to keep rodents and insects out, plus routine home and garden care — guides checked against their sources.',tradesTitle:'Trades and utilities',tradesSub:'Plumbing, electrical and trade faults — each row with its source, in the same card shape as a code: problem, cause, fix.',title:'Home Expert',sub:'Home faults and fixes: appliances, plumbing, electrical, trades and services — every item with its source.',
   tabs:{home:"Home",code:"Search by code",symptom:"Search by symptom",brands:"Brands",appliances:"Appliances",topics:"Topics",signs:"Indicator lights",diag:"Diagnostic mode",testmode:"Test mode",guides:"Device guides",tech:"Technician",jobs:"Jobs",comp:"Compressors",courses:"Courses"},
   codePh:"Type the code… e.g. OE or E15",
   symptomPh:"Write the offer... Example: You don't squeeze",
   codeBtn:"Search by code",symptomBtn:"Search by symptom",
   symptomHint:"Write the offer in your own words: Egyptian, Gulf, or English. The application displays the codes that cause this symptom.",
   codeHint:"A code means nothing on its own: type the code, then pick the right brand from the results.",
   meaning:"Meaning",cause:"Likely cause",fix:'Fix',series:"Series / model",source:"Source",level:'Dokümantasyon düzeyi',
   user:"Owner",tech:"Technician",results:n=>`${n} result${n===1?'':'s'}`,codesN:n=>`${n} codes`,faultsN:n=>`${n} faults`,
   none:"Nothing matches. Try another word or type the code as it appears on the screen.",
   allBrands:"All brands",allApps:"All appliance types",allTopics:"Topics",
   byBrand:"Brands",byApp:"Appliances",byTopic:"Topics",
   safetyGas:"⚠ This symptom could be dangerous (gas/electricity). Disconnect the gas and electricity immediately and call a technician — don't try to fix it yourself.",
   safetyGen:"⚠ Disconnect electricity and water before any disassembly. Codes with “technician” written next to them are not employed.",
   matched:"matched",viewBrand:"All codes for this brand",viewApp:"All codes for this appliance",
   maint:"Routine maintenance",stains:"Stain removal",
   foot:"Each code here is recorded from an official document of the manufacturer, and the source is mentioned next to the code. The code alone is meaningless - it requires the brand + type of device + model.",
   notInSource:"The manufacturer does not state this in its document (marked N/A).",
   share:"Share",shareWa:"WhatsApp",shareTg:"Telegram",shareFb:"Facebook",shareX:"X",shareMail:"Email",shareCopy:"Copy link",shareMore:"More apps",copied:"Copied",shareText:(c,b,a,m)=>`${c} — ${b}, ${a}: ${m}`,
   codePage:"Code page",openCode:"Open the code page",
   roleLabel:"I am",roleAll:"Anyone",roleOwner:"Appliance owner",roleTech:"Technician",
   ownerFix:"If you own the appliance",techFix:"If you are an technician",
   ownerOnly:"This solution is for the user - there is no technical work involved.",
   techOnly:"This code is classified by the manufacturer as a technical work. Don't try to fix it yourself: disconnect the electricity and water, register the model, and call a technician.",
   both:"These steps are for the user, and leave any work inside the device to a technician.",
   roleFiltered:"You only see the device owner's codes (what the company said the user can do).",
   courseTitle:"Repair courses",courseSub:"A course for each device, numbered lessons with video from the channel and a written explanation.",
   courseLessons:'dersler',courseStart:"Start the course",courseProgress:"I get rid of it",
   courseVideo:"Video",courseWhat:"Why",courseHow:'Fix',courseDone:"Mark as done",courseUndone:"Unmark",
   courseMore:"Show more lessons",courseEmpty:"No lessons in this course yet.",
   courseNote:"Each video lesson is from the Appliance Expert channel on YouTube, and the written explanation is abbreviated from the same video.",
   compTitle:"Compressors",compSub:"Search by horsepower, Freon, or compressor model.",
   compHp:"Horsepower",compRef:"Refrigerant",compModel:"Compressor model",compSearch:"Search",
   compBtu:"Capacity BTU/h",compWatt:"Capacity in watts",compDisp:"Displacement",compVolt:"Voltage and frequency",compApp:"Application",
   compNotStated:"Not stated in the catalogue",compEmpty:"There is no matching compressor. Try another horse or another Freon.",
   compSource:"Source",compModels:"Appliance models it fits",
   compModelsNote:"Catalogues give the application class (LBP/MBP/HBP), not appliance models, so this field is filled from the service manual when one is available.",
   compAll:"All",
   techTitle:"Certified technicians",techSub:"Choose the type of holiday and your region, and send a request to the number.",
   techJoin:"Register as a technician",techSpecialty:"Specialty",techGov:"Country",techArea:"Area / city",techName:"Name",techPhone:"Contact number (never shown publicly)",techNote:"Short history (optional)",
   techConsent:"I agree that my number belongs to the customer who requests it, and will not appear publicly in the application.",techSend:"Send details",techSearch:"Search",techEmpty:"There are no technicians matching this selection yet. The manual is provided after each technician has verified it.",
   techAsk:"Request the number",techPrivacy:"Technicians' numbers do not appear in the application. The customer sends a request, and the technician is the one who agrees and sends his number.",techAll:"All",techReqSubject:"Technician number request",techJoinSubject:"New technician registration",techNoConsent:"You must agree to the number requirement before sending."}
, hi:{statBrands:"ब्रांड",statApps:"उपकरण प्रकार",bestTitle:"सर्वोत्तम उपकरण",bestAll:"सभी मॉडल कीमतों के साथ",bestUpdated:"कीमतें अंतिम बार जाँची गईं",bestCatsN:"श्रेणियाँ",loadingData:'डेटाबेस तैयार हो रहा है…',devTitle:'उपकरण और औज़ार',devEmpty:'खुलता है जब स्रोत वाली पंक्तियाँ हों',jobsTitle:'काम और हुनर',jobsSub:'कारीगर काम ढूंढ रहा हो, या घर/दुकान का मालिक किसी को ढूंढ रहा हो — दोनों अनुरोध भेजते हैं और प्रकाशन से पहले हम उसकी समीक्षा करते हैं।',jobsOffer:'मैं कारीगर हूँ और काम ढूंढ रहा हूँ',jobsNeed:'मुझे काम के लिए किसी की ज़रूरत है',jobsHonest:'कोई स्वचालित मिलान नहीं और जवाब का कोई तय समय नहीं। अनुरोध हम तक आते हैं, प्रकाशन से पहले समीक्षा होती है, फिर उसी देश के सूचीबद्ध कारीगरों तक पहुँचाए जाते हैं।',jobsEmpty:'अभी कोई पोस्ट प्रकाशित नहीं — पहला समीक्षित पोस्ट यहाँ दिखेगा।',jobsSend:'पोस्ट भेजें',jobsTrade:'हुनर',jobsWork:'आप कौन सा काम लेते हैं',jobsScope:'काम का दायरा',footTitle:'संपर्क और फॉलो',footEmail:'ईमेल',advTitle:'हमारे साथ विज्ञापन',advSub:'ऐप के अंदर विज्ञापन जगहें। कीमत अनुरोध पर — कोई दर सूची प्रकाशित नहीं होती।',advTop:'हर पेज के ऊपर बैनर',advInSection:'सेक्शन पेज के अंदर जगह',advHome:'होम पेज पर विशेष जगह',advDur:'अवधि',advWeek:'एक सप्ताह',advMonth:'एक महीना',advQuarter:'तीन महीने',advPrice:'अनुरोध पर',advNote:'मनमाने इंप्रेशन या तुरंत प्लेसमेंट का कोई वादा नहीं — किसी भी समझौते से पहले हम उपलब्ध साइज़ और तारीखें बताते हैं।',advCompany:'विज्ञापनदाता का नाम',advSend:'अनुरोध भेजें',offlineMsg:'इंटरनेट नहीं है — पहले खोले गए पेज दिख रहे हैं। अनुरोध और विज्ञापन के लिए कनेक्शन चाहिए।',reqTitle:'सेवा मांगें',reqSub:'बताइए आपको क्या चाहिए — अनुरोध हमारी टीम और आपके देश के सूचीबद्ध कारीगरों तक जाता है।',reqWhat:'आपको क्या चाहिए?',reqPlace:'जगह का प्रकार',reqApt:'फ्लैट',reqVilla:"विला",reqShop:'दुकान',reqHonest:'कोई स्वचालित वितरण नहीं और जवाब का कोई तय समय नहीं — हम अनुरोध आपके देश के सूचीबद्ध कारीगरों तक पहुँचाते हैं और वे सीधे आपको जवाब देते हैं।',reqCopy:'अनुरोध कॉपी करें',reqWa:'व्हाट्सऐप पर भेजें',reqDone:'आपका अनुरोध तैयार है — मेल ऐप से भेजें, या कॉपी करके किसी भी कारीगर को भेजें।',preventTitle:'रोकथाम और देखभाल',preventSub:'चूहों और कीड़ों को बाहर कैसे रखें, और घर व बगीचे की नियमित देखभाल — स्रोत से जांची गई गाइड।',tradesTitle:'हुनर और यूटिलिटीज़',tradesSub:'प्लंबिंग, बिजली और हुनर की खराबियाँ — हर पंक्ति अपने स्रोत के साथ, कोड कार्ड जैसी: समस्या, कारण, हल।',title:"गृह विशेषज्ञ",sub:'घर की खराबियाँ और हल: उपकरण, प्लंबिंग, बिजली, हुनर और सेवाएँ — हर बात अपने स्रोत के साथ।',
   tabs:{home:"होम",code:"कोड से खोजें",symptom:"लक्षण से खोजें",brands:"ब्रांड",appliances:"उपकरण",topics:"विषय",signs:"लाइट सिग्नल",diag:"डायग्नोस्टिक मोड",testmode:"टेस्ट मोड",guides:"उपकरण गाइड",tech:"तकनीशियन",jobs:'काम',comp:"कंप्रेसर",courses:"कोर्स"},
   codePh:"कोड टाइप करें... उदा. OE या E15",
   symptomPh:"प्रस्ताव लिखें... उदाहरण: आप निचोड़ें नहीं",
   codeBtn:"कोड द्वारा खोजें",
   symptomBtn:"लक्षण के आधार पर खोजें",
   symptomHint:"प्रस्ताव को अपने शब्दों में लिखें: मिस्र, खाड़ी, या अंग्रेजी। एप्लिकेशन उन कोड को प्रदर्शित करता है जो इस लक्षण का कारण बनते हैं।",
   codeHint:"एक कोड का अपने आप में कोई मतलब नहीं है: कोड टाइप करें, फिर परिणामों से सही ब्रांड चुनें।",
   meaning:"अर्थ",
   cause:"संभावित कारण",
   fix:"समाधान",
   series:"शृंखला/मॉडल",
   source:"स्रोत",
   level:"दस्तावेज़ स्तर",
   user:"मालिक",
   tech:"तकनीशियन",
   none:"कुछ भी मेल नहीं खाता. कोई अन्य शब्द आज़माएं या स्क्रीन पर दिखाई देने वाला कोड टाइप करें।",
   allBrands:"सभी ब्रांडों",
   allApps:"सभी उपकरण प्रकार",
   allTopics:"विषय",
   byBrand:"ब्रांड्स",
   byApp:"उपकरण",
   byTopic:"विषय",
   safetyGas:"⚠यह लक्षण खतरनाक हो सकता है (गैस/बिजली)। गैस और बिजली को तुरंत डिस्कनेक्ट करें और एक तकनीशियन को बुलाएं - इसे स्वयं ठीक करने का प्रयास न करें।",
   safetyGen:"⚠ किसी भी जुदा करने से पहले बिजली और पानी काट दें। जिन कोडों के आगे \"तकनीशियन\" लिखा होता है उनका उपयोग नहीं किया जाता है।",
   matched:"मिलान",
   viewBrand:"इस ब्रांड के लिए सभी कोड",
   viewApp:"इस उपकरण के लिए सभी कोड",
   maint:"नियमित रखरखाव",
   stains:"दाग हटाना",
   foot:"यहां प्रत्येक कोड निर्माता के आधिकारिक दस्तावेज़ से रिकॉर्ड किया गया है, और कोड के आगे स्रोत का उल्लेख किया गया है। अकेले कोड का कोई मतलब नहीं है - इसके लिए ब्रांड + डिवाइस के प्रकार + मॉडल की आवश्यकता होती है।",
   notInSource:"निर्माता इसे अपने दस्तावेज़ (एन/ए चिह्नित) में नहीं बताता है।",
   share:"शेयर करना",
   shareWa:"WhatsApp",
   shareTg:"टेलीग्राम",
   shareFb:"फेसबुक",
   shareX:"X",
   shareMail:"ईमेल",
   shareCopy:"लिंक की प्रतिलिपि करें",
   shareMore:"और ऐप",
   copied:"कॉपी किया गया",
   codePage:"कोड पेज",
   openCode:"कोड पेज खोलें",
   roleLabel:"मैं हूँ",
   roleAll:"कोई भी",
   roleOwner:"उपकरण स्वामी",
   roleTech:"तकनीशियन",
   ownerFix:"यदि आपके पास उपकरण है",
   techFix:"यदि आप एक तकनीशियन हैं",
   ownerOnly:"यह समाधान उपयोगकर्ता के लिए है - इसमें कोई तकनीकी कार्य शामिल नहीं है।",
   techOnly:"इस कोड को निर्माता द्वारा तकनीकी कार्य के रूप में वर्गीकृत किया गया है। इसे स्वयं ठीक करने का प्रयास न करें: बिजली और पानी काट दें, मॉडल पंजीकृत करें, और एक तकनीशियन को बुलाएँ।",
   both:"ये चरण उपयोगकर्ता के लिए हैं, और डिवाइस के अंदर कोई भी काम तकनीशियन पर छोड़ दें।",
   roleFiltered:"आप केवल डिवाइस स्वामी के कोड देखते हैं (कंपनी ने कहा कि उपयोगकर्ता क्या कर सकता है)।",
   courseTitle:"मरम्मत पाठ्यक्रम",
   courseSub:"प्रत्येक डिवाइस के लिए एक पाठ्यक्रम, चैनल से वीडियो के साथ क्रमांकित पाठ और एक लिखित स्पष्टीकरण।",
   courseLessons:"पाठ",
   courseStart:"पाठ्यक्रम प्रारंभ करें",
   courseProgress:"मुझे इससे छुटकारा मिल गया",
   courseVideo:"वीडियो",
   courseWhat:"Why",
   courseHow:"समाधान",
   courseDone:"पूर्ण हुआ चिह्नित करें",
   courseUndone:"अचिह्नित",
   courseMore:"और पाठ दिखाएँ",
   courseEmpty:"इस पाठ्यक्रम में अभी तक कोई पाठ नहीं है.",
   courseNote:"प्रत्येक वीडियो पाठ YouTube पर उपकरण विशेषज्ञ चैनल से है, और लिखित स्पष्टीकरण उसी वीडियो से संक्षिप्त किया गया है।",
   compTitle:"कंप्रेसर",
   compSub:"हॉर्सपावर, फ़्रीऑन, या कंप्रेसर मॉडल द्वारा खोजें।",
   compHp:"घोड़े की शक्ति",
   compRef:"शीतल",
   compModel:"कंप्रेसर मॉडल",
   compSearch:"खोज",
   compBtu:"क्षमता बीटीयू/एच",
   compWatt:"क्षमता वाट में",
   compDisp:"विस्थापन",
   compVolt:"वोल्टेज और आवृत्ति",
   compApp:"आवेदन",
   compNotStated:"कैटलॉग में नहीं बताया गया है",
   compEmpty:"कोई मेल खाता कंप्रेसर नहीं है. कोई अन्य घोड़ा या कोई अन्य फ़्रीऑन आज़माएँ।",
   compSource:"स्रोत",
   compModels:"उपकरण मॉडल यह फिट बैठता है",
   compModelsNote:"कैटलॉग एप्लिकेशन क्लास (एलबीपी/एमबीपी/एचबीपी) देते हैं, उपकरण मॉडल नहीं, इसलिए यह फ़ील्ड सेवा मैनुअल से भरा जाता है जब कोई उपलब्ध होता है।",
   compAll:"All",
   techTitle:"प्रमाणित तकनीशियन",
   techSub:"छुट्टियों का प्रकार और अपना क्षेत्र चुनें, और नंबर पर अनुरोध भेजें।",
   techJoin:"एक तकनीशियन के रूप में पंजीकरण करें",
   techSpecialty:"स्पेशलिटी",
   techGov:"देश",
   techArea:"क्षेत्र/शहर",
   techName:"नाम",
   techPhone:"संपर्क नंबर (सार्वजनिक रूप से कभी नहीं दिखाया गया)",
   techNote:"संक्षिप्त इतिहास (वैकल्पिक)",
   techConsent:"मैं सहमत हूं कि मेरा नंबर उस ग्राहक का है जिसने इसका अनुरोध किया है, और यह एप्लिकेशन में सार्वजनिक रूप से दिखाई नहीं देगा।",
   techSend:"विवरण भेजें",
   techSearch:"खोज",
   techEmpty:"अभी तक इस चयन से मेल खाने वाला कोई तकनीशियन नहीं है। प्रत्येक तकनीशियन द्वारा इसे सत्यापित करने के बाद मैनुअल प्रदान किया जाता है।",
   techAsk:"नंबर का अनुरोध करें",
   techPrivacy:"आवेदन में तकनीशियनों के नंबर नहीं दिख रहे हैं। ग्राहक एक अनुरोध भेजता है, और तकनीशियन ही सहमत होता है और अपना नंबर भेजता है।",
   techAll:"All",
   techReqSubject:"तकनीशियन संख्या अनुरोध",
   techJoinSubject:"नये तकनीशियन का पंजीकरण",
   techNoConsent:"भेजने से पहले आपको संख्या की आवश्यकता से सहमत होना होगा।",
   langTitle:"भाषा",
   uiOnlyNote:"इंटरफ़ेस और अनुवाद मशीन से हैं; जिन कोड का अनुवाद नहीं हुआ वे अरबी में दिखते हैं।",
   mtNote:"मशीन अनुवाद — समीक्षा बाकी है।",
   results:n=>`${n} परिणाम`,
   codesN:n=>`${n} कोड`,faultsN:n=>`${n} खराबी`,
   shareText:(c,b,a,m)=>`${c} — ${b}, ${a}: ${m}`,codesN:n=>`${n} kod`,faultsN:n=>`${n} arıza`,results:n=>`${n} sonuç`,shareText:(c,b,a,m)=>`${c} — ${b}, ${a}: ${m}`},
 es:{bestTitle:"Mejores aparatos",bestAll:"Todos los modelos con precios",bestUpdated:"Precios revisados por última vez",bestCatsN:"categorías",statBrands:"marcas",statApps:"tipos de aparato",loadingData:'Preparando la base de datos…',devTitle:'Aparatos y herramientas',devEmpty:'Se abre cuando tiene filas con fuente',jobsTitle:'Trabajo y oficios',jobsSub:'Un profesional que busca trabajo, o un dueño de casa o local que busca a alguien — ambos envían una solicitud y la revisamos antes de publicar nada.',jobsOffer:'Soy profesional y busco trabajo',jobsNeed:'Necesito a alguien para el trabajo',jobsHonest:'Sin emparejamiento automático y sin tiempo de respuesta garantizado. Las solicitudes llegan a nosotros, se revisan antes de publicar y luego se pasan a los profesionales listados en el mismo país.',jobsEmpty:'Aún no hay publicaciones — la primera publicación revisada aparecerá aquí.',jobsSend:'Enviar la publicación',jobsTrade:'Oficio',jobsWork:'Trabajo que acepta',jobsScope:'Alcance del trabajo',footTitle:'Contacto y redes',footEmail:'Correo',advTitle:'Anúnciate con nosotros',advSub:'Espacios publicitarios dentro de la app. Precios a consultar — no se publica tarifa hasta que se defina.',advTop:'Banner en la parte superior de cada página',advInSection:'Espacio dentro de una página de sección',advHome:'Espacio destacado en la página de inicio',advDur:'Duración',advWeek:'Una semana',advMonth:'Un mes',advQuarter:'Tres meses',advPrice:'A consultar',advNote:'Sin cifras de impresiones garantizadas y sin publicación inmediata — respondemos cada solicitud con los tamaños y fechas disponibles antes de cualquier acuerdo.',advCompany:'Nombre del anunciante',advSend:'Enviar la solicitud',offlineMsg:'Sin conexión — mostrando las páginas que abrió antes. Las solicitudes y los anuncios necesitan conexión.',reqTitle:'Pedir un servicio',reqSub:'Diga qué necesita — la solicitud llega a nuestro equipo y a los profesionales listados en su país.',reqWhat:'¿Qué necesita?',reqPlace:'Tipo de lugar',reqApt:'Piso',reqVilla:"Villa",reqShop:'Local',reqHonest:'Sin reparto automático y sin tiempo de respuesta garantizado — pasamos la solicitud a los profesionales listados en su país y ellos le responden directamente.',reqCopy:'Copiar la solicitud',reqWa:'Enviar por WhatsApp',reqDone:'Su solicitud está lista — envíela desde su correo o cópiela y mándela a cualquier profesional.',preventTitle:'Prevención y mantenimiento',preventSub:'Cómo evitar roedores e insectos, y el cuidado rutinario del hogar y el jardín — guías verificadas con sus fuentes.',tradesTitle:'Oficios y suministros',tradesSub:'Averías de fontanería, electricidad y oficios — cada fila con su fuente, con la misma tarjeta que un código: problema, causa, solución.',title:"Home Expert",sub:'Averías y arreglos del hogar: electrodomésticos, fontanería, electricidad, oficios y servicios — todo con su fuente.',
   tabs:{home:"Inicio",code:"Buscar por código",symptom:"Buscar por síntoma",brands:"Marcas",appliances:"Aparatos",topics:"Temas",signs:"Señales de testigo",diag:"Modo averías",testmode:"Modo test",guides:"Guías de aparatos",tech:"Técnico",jobs:'Empleo',comp:"Compresores",courses:"Cursos","منقي مياه":"Purificador de agua","خلاط":"Batidora / licuadora"},
   codePh:"Escribe el código… p. ej. OE o E15",
   symptomPh:"Describe el síntoma… p. ej. no centrifuga",
   codeBtn:"Buscar código",
   symptomBtn:"Buscar síntoma",
   symptomHint:"Escribe el síntoma con tus palabras, en español o inglés. La app muestra los códigos cuya causa coincide con ese síntoma.",
   codeHint:"Un código solo no significa nada: busca el código y elige la marca correcta en los resultados.",
   meaning:"Significado",
   cause:"Causa probable",
   fix:"Solución",
   series:"Serie / modelo",
   source:"Fuente",
   level:"Nivel de documentación",
   user:"Usuario",
   tech:"Técnico",
   none:"No hay coincidencias. Prueba otra palabra o escribe el código tal como aparece en la pantalla.",
   allBrands:"Todas las marcas",
   allApps:"Todos los tipos de aparato",
   allTopics:"Temas",
   byBrand:"Marcas",
   byApp:"Aparatos",
   byTopic:"Temas",
   safetyGas:"⚠ Este síntoma puede ser peligroso (gas/electricidad). Corta el gas y la corriente ahora y llama a un técnico: no lo intentes tú.",
   safetyGen:"⚠ Corta la corriente y el agua antes de desmontar nada. Los códigos marcados «técnico» no son trabajo del usuario.",
   matched:"coincide",
   viewBrand:"Todos los códigos de esta marca",
   viewApp:"Todos los códigos de este aparato",
   maint:"Mantenimiento periódico",
   stains:"Quitar manchas",
   foot:"Cada código está tomado de un documento oficial del fabricante y la fuente aparece junto al código. Un código solo no significa nada: hacen falta marca, aparato y modelo.",
   notInSource:"El fabricante no define esto en su documento (N/A).",
   share:"Compartir",
   shareWa:"WhatsApp",
   shareTg:"Telegram",
   shareFb:"Facebook",
   shareX:"X",
   shareMail:"Correo",
   shareCopy:"Copiar enlace",
   shareMore:"Más apps",
   copied:"Copiado",
   codePage:"Página del código",
   openCode:"Abrir la página del código",
   roleLabel:"Soy",
   roleAll:"Todos",
   roleOwner:"Dueño del aparato",
   roleTech:"Técnico",
   ownerFix:"Si eres el dueño del aparato",
   techFix:"Si eres técnico",
   ownerOnly:"Esta solución es de nivel usuario: no incluye trabajo de técnico.",
   techOnly:"El fabricante clasifica este código como trabajo de técnico. No lo intentes tú: corta la corriente y el agua, apunta el modelo y llama a un técnico.",
   both:"Estos pasos son de nivel usuario; cualquier trabajo dentro de la máquina es de técnico.",
   roleFiltered:"Solo se muestran los códigos de nivel usuario (los que el fabricante permite hacer al dueño).",
   courseTitle:"Cursos de reparación",
   courseSub:"Un curso por aparato: lecciones numeradas con vídeo del canal y una nota escrita breve.",
   courseLessons:"lecciones",
   courseStart:"Empezar el curso",
   courseProgress:"completado",
   courseVideo:"Vídeo",
   courseWhat:"Causa",
   courseHow:"Solución",
   courseDone:"Marcar como hecho",
   courseUndone:"Quitar marca",
   courseMore:"Ver más lecciones",
   courseEmpty:"Todavía no hay lecciones en este curso.",
   courseNote:"Cada lección es un vídeo del canal Ahmed Ali DIY; la nota escrita es un resumen breve de ese mismo vídeo.",
   compTitle:"Compresores",
   compSub:"Busca por caballos, refrigerante o modelo de compresor.",
   compHp:"Caballos",
   compRef:"Refrigerante",
   compModel:"Modelo de compresor",
   compSearch:"Buscar",
   compBtu:"Capacidad BTU/h",
   compWatt:"Capacidad (W)",
   compDisp:"Cilindrada",
   compVolt:"Tensión / frecuencia",
   compApp:"Aplicación",
   compNotStated:"No indicado en el catálogo",
   compEmpty:"Ningún compresor coincide. Prueba otros caballos o refrigerante.",
   compSource:"Fuente",
   compModels:"Modelos de aparato compatibles",
   compModelsNote:"Los catálogos indican la clase de aplicación (LBP/MBP/HBP), no los modelos de aparato; este campo se rellena con los manuales de servicio.",
   compAll:"Todos",
   techTitle:"Técnicos verificados",
   techSub:"Elige el tipo de avería y tu zona, y pide el número.",
   techJoin:"Registrarme como técnico",
   techSpecialty:"Especialidad",
   techGov:"País",
   techArea:"Zona / ciudad",
   techName:"Nombre",
   techPhone:"Número de contacto (nunca se muestra en público)",
   techNote:"Breve descripción (opcional)",
   techConsent:"Acepto que mi número se envíe al cliente que lo pida y que nunca se muestre en público en la app.",
   techSend:"Enviar",
   techSearch:"Buscar",
   techEmpty:"No hay técnicos para esa selección. El directorio se llena tras verificar a cada técnico.",
   techAsk:"Pedir el número",
   techPrivacy:"Los números de los técnicos no se muestran en la app. El cliente envía una solicitud y el técnico la aprueba y comparte su número.",
   techAll:"Todos",
   techReqSubject:"Solicitud de número de técnico",
   techJoinSubject:"Registro de nuevo técnico",
   techNoConsent:"Debes aceptar la condición del número antes de enviar.",
   langTitle:"Idioma",
   uiOnlyNote:"La interfaz y la traducción son automáticas; los códigos sin traducir se muestran en árabe.",
   mtNote:"Traducción automática — pendiente de revisión.",
   results:n=>`${n} resultados`,
   codesN:n=>`${n} códigos`,faultsN:n=>`${n} averías`,
   shareText:(c,b,a,m)=>`${c} — ${b}, ${a}: ${m}`,},
 ur:{bestTitle:"بہترین آلات",bestAll:"تمام ماڈل قیمتوں کے ساتھ",bestUpdated:"قیمتیں آخری بار جانچی گئیں",bestCatsN:"زمرے",statBrands:"برانڈز",statApps:"آلات کی اقسام",loadingData:'ڈیٹا بیس تیار ہو رہا ہے…',devTitle:'آلات اور اوزار',devEmpty:'بند ہونے پر کھلے گا',jobsTitle:'کام اور ہنر',jobsSub:'کاریگر کام ڈھونڈ رہا ہو، یا گھر یا دکان کا مالک کسی کو ڈھونڈ رہا ہو — دونوں درخواست بھیجتے ہیں اور اشاعت سے پہلے ہم اس کا جائزہ لیتے ہیں۔',jobsOffer:'میں کاریگر ہوں اور کام ڈھونڈ رہا ہوں',jobsNeed:'مجھے کام کے لیے کسی کی ضرورت ہے',jobsHonest:'کوئی خودکار میچنگ نہیں اور جواب کا کوئی مقرر وقت نہیں۔ درخواستیں ہم تک آتی ہیں، اشاعت سے پہلے جائزہ ہوتا ہے، پھر اسی ملک کے رجسٹرڈ کاریگروں تک پہنچائی جاتی ہیں۔',jobsEmpty:'ابھی کوئی پوسٹ شائع نہیں — پہلی جائزہ شدہ پوسٹ یہاں دکھے گی۔',jobsSend:'پوسٹ بھیجیں',jobsTrade:'ہنر',jobsWork:'آپ کون سا کام لیتے ہیں',jobsScope:'کام کا دائرہ',footTitle:'رابطہ اور فالو',footEmail:'ای میل',advTitle:'ہمارے ساتھ اشتہار',advSub:'ایپ کے اندر اشتہاری جگہیں۔ قیمتیں طلب پر — کوئی ریٹ لسٹ شائع نہیں ہوتی۔',advTop:'ہر صفحے کے اوپر بینر',advInSection:'سیکشن صفحے کے اندر جگہ',advHome:'ہوم پیج پر نمایاں جگہ',advDur:'مدت',advWeek:'ایک ہفتہ',advMonth:'ایک ماہ',advQuarter:'تین ماہ',advPrice:'طلب پر',advNote:'کسی مقررہ امپریشن یا فوری جگہ کا وعدہ نہیں — کسی معاہدے سے پہلے ہم دستیاب سائز اور تاریخیں بتاتے ہیں۔',advCompany:'اشتہار دینے والے کا نام',advSend:'درخواست بھیجیں',offlineMsg:'انٹرنیٹ نہیں ہے — پہلے کھلے صفحات دکھ رہے ہیں۔ درخواستوں اور اشتہارات کے لیے کنکشن چاہیے۔',reqTitle:'سروس طلب کریں',reqSub:'بتائیں آپ کو کیا چاہیے — درخواست ہماری ٹیم اور آپ کے ملک کے رجسٹرڈ کاریگروں تک جاتی ہے۔',reqWhat:'آپ کو کیا چاہیے؟',reqPlace:'جگہ کی قسم',reqApt:'فلیٹ',reqVilla:"ولا",reqShop:'دکان',reqHonest:'کوئی خودکار تقسیم نہیں اور جواب کا کوئی مقرر وقت نہیں — ہم درخواست آپ کے ملک کے رجسٹرڈ کاریگروں تک پہنچاتے ہیں اور وہ سیدھا آپ کو جواب دیتے ہیں۔',reqCopy:'درخواست کاپی کریں',reqWa:'واٹس ایپ پر بھیجیں',reqDone:'آپ کی درخواست تیار ہے — میل ایپ سے بھیجیں، یا کاپی کر کے کسی بھی کاریگر کو بھیجیں۔',preventTitle:'روک تھام اور دیکھ بھال',preventSub:'چوہوں اور کیڑوں کو باہر کیسے رکھیں، اور گھر و باغ کی باقاعدہ دیکھ بھال — ماخذ سے جانچی گئی گائیڈز۔',tradesTitle:'ہنر اور یوٹیلیٹیز',tradesSub:'پلمبنگ، بجلی اور ہنر کی خرابیاں — ہر سطر اپنے ماخذ کے ساتھ، کوڈ کارڈ جیسی: مسئلہ، وجہ، حل۔',title:"Home Expert",sub:'گھر کی خرابیاں اور حل: آلات، پلمبنگ، بجلی، ہنر اور خدمات — ہر بات اپنے ماخذ کے ساتھ۔',
   tabs:{home:"ہوم",code:"کوڈ سے تلاش",symptom:"علامت سے تلاش",brands:"برانڈز",appliances:"آلات",topics:"موضوعات",signs:"لائٹ سگنل",diag:"ڈائیگناسٹک موڈ",testmode:"ٹیسٹ موڈ",guides:"آلات کی گائیڈ",tech:"ٹیکنیشن",jobs:'کام',comp:"کمپریسر",courses:"کورسز","منقي مياه":"واٹر پیوریفائر","خلاط":"مکسر / بلینڈر"},
   codePh:"کوڈ لکھیں… مثلاً OE یا E15",
   symptomPh:"علامت لکھیں… مثلاً اسپن نہیں کر رہی",
   codeBtn:"کوڈ تلاش کریں",
   symptomBtn:"علامت تلاش کریں",
   symptomHint:"علامت اپنے الفاظ میں لکھیں — اردو، عربی یا انگریزی۔ ایپ وہ کوڈ دکھائے گی جن کی وجہ اس علامت سے ملتی ہے۔",
   codeHint:"اکیلا کوڈ کچھ معنی نہیں رکھتا — کوڈ لکھیں، پھر نتائج میں صحیح برانڈ منتخب کریں۔",
   meaning:"مطلب",
   cause:"ممکنہ وجہ",
   fix:"حل",
   series:"سیریز / ماڈل",
   source:"ماخذ",
   level:"دستاویزی سطح",
   user:"مالک",
   tech:"ٹیکنیشن",
   none:"کچھ نہیں ملا۔ دوسرا لفظ آزمائیں یا کوڈ ویسے ہی لکھیں جیسے ڈسپلے پر آیا تھا۔",
   allBrands:"تمام برانڈز",
   allApps:"تمام آلات",
   allTopics:"موضوعات",
   byBrand:"برانڈز",
   byApp:"آلات",
   byTopic:"موضوعات",
   safetyGas:"⚠ یہ علامت خطرناک ہو سکتی ہے (گیس/بجلی)۔ گیس اور بجلی فوراً بند کریں اور ٹیکنیشن کو بلائیں — خود ٹھیک کرنے کی کوشش نہ کریں۔",
   safetyGen:"⚠ کوئی پرزہ کھولنے سے پہلے بجلی اور پانی بند کریں۔ «ٹیکنیشن» والے کوڈ مالک کے کام نہیں۔",
   matched:"ملا",
   viewBrand:"اس برانڈ کے تمام کوڈ",
   viewApp:"اس آلے کے تمام کوڈ",
   maint:"باقاعدہ دیکھ بھال",
   stains:"داغ صاف کرنا",
   foot:"یہاں ہر کوڈ کمپنی کی سرکاری دستاویز سے درج ہے اور ماخذ کوڈ کے ساتھ لکھا ہے۔ اکیلا کوڈ کچھ معنی نہیں رکھتا — برانڈ + آلہ + ماڈل ضروری ہیں۔",
   notInSource:"کمپنی نے یہ معلومات اپنی دستاویز میں نہیں لکھی (N/A)۔",
   share:"شیئر",
   shareWa:"WhatsApp",
   shareTg:"Telegram",
   shareFb:"Facebook",
   shareX:"X",
   shareMail:"ای میل",
   shareCopy:"لنک کاپی کریں",
   shareMore:"مزید ایپس",
   copied:"کاپی ہو گیا",
   codePage:"کوڈ صفحہ",
   openCode:"کوڈ صفحہ کھولیں",
   roleLabel:"میں",
   roleAll:"سب",
   roleOwner:"آلے کا مالک",
   roleTech:"ٹیکنیشن",
   ownerFix:"اگر آپ آلے کے مالک ہیں",
   techFix:"اگر آپ ٹیکنیشن ہیں",
   ownerOnly:"یہ حل مالک کی سطح کا ہے — اس میں کوئی ٹیکنیشن کام نہیں۔",
   techOnly:"کمپنی نے اس کوڈ کو ٹیکنیشن کا کام قرار دیا ہے۔ خود ٹھیک کرنے کی کوشش نہ کریں: بجلی اور پانی بند کریں، ماڈل نوٹ کریں اور ٹیکنیشن کو بلائیں۔",
   both:"یہ مراحل مالک کی سطح کے ہیں؛ مشین کے اندر کا کوئی بھی کام ٹیکنیشن کا ہے۔",
   roleFiltered:"صرف مالک کی سطح کے کوڈ دکھ رہے ہیں (جو کمپنی کے مطابق مالک خود کر سکتا ہے)۔",
   courseTitle:"مرمت کے کورسز",
   courseSub:"ہر آلے کے لیے ایک کورس: نمبر شدہ اسباق، چینل کی ویڈیو اور مختصر تحریری نوٹ۔",
   courseLessons:"اسباق",
   courseStart:"کورس شروع کریں",
   courseProgress:"مکمل",
   courseVideo:"ویڈیو",
   courseWhat:"وجہ",
   courseHow:"حل",
   courseDone:"مکمل نشان زد کریں",
   courseUndone:"نشان ہٹائیں",
   courseMore:"مزید اسباق دکھائیں",
   courseEmpty:"اس کورس میں ابھی کوئی سبق نہیں۔",
   courseNote:"ہر سبق احمد علی DIY چینل کی ویڈیو ہے؛ تحریری نوٹ اسی ویڈیو کا مختصر خلاصہ ہے۔",
   compTitle:"کمپریسر",
   compSub:"ہارس پاور، ریفریجرینٹ یا کمپریسر ماڈل سے تلاش کریں۔",
   compHp:"ہارس پاور",
   compRef:"ریفریجرینٹ",
   compModel:"کمپریسر ماڈل",
   compSearch:"تلاش",
   compBtu:"صلاحیت BTU/h",
   compWatt:"صلاحیت (W)",
   compDisp:"ڈسپلیسمنٹ",
   compVolt:"وولٹیج / فریکوئنسی",
   compApp:"استعمال",
   compNotStated:"کیٹلاگ میں درج نہیں",
   compEmpty:"کوئی کمپریسر نہیں ملا۔ دوسری ہارس پاور یا ریفریجرینٹ آزمائیں۔",
   compSource:"ماخذ",
   compModels:"کن آلات میں لگتا ہے",
   compModelsNote:"کیٹلاگ استعمال کی قسم (LBP/MBP/HBP) بتاتے ہیں، آلے کے ماڈل نہیں؛ یہ خانہ سروس مینوئل سے بھرا جاتا ہے۔",
   compAll:"سب",
   techTitle:"تصدیق شدہ ٹیکنیشن",
   techSub:"خرابی کی قسم اور اپنا علاقہ منتخب کریں، پھر نمبر کی درخواست کریں۔",
   techJoin:"بطور ٹیکنیشن رجسٹر کریں",
   techSpecialty:"مہارت",
   techGov:"ملک",
   techArea:"علاقہ / شہر",
   techName:"نام",
   techPhone:"رابطہ نمبر (عوامی طور پر نہیں دکھایا جائے گا)",
   techNote:"مختصر تعارف (اختیاری)",
   techConsent:"میں راضی ہوں کہ میرا نمبر درخواست کرنے والے گاہک کو بھیجا جائے، اور ایپ میں کبھی عوامی طور پر نہ دکھایا جائے۔",
   techSend:"بھیجیں",
   techSearch:"تلاش",
   techEmpty:"اس انتخاب سے کوئی ٹیکنیشن نہیں ملا۔ ڈائریکٹری ہر ٹیکنیشن کی تصدیق کے بعد بھری جاتی ہے۔",
   techAsk:"نمبر مانگیں",
   techPrivacy:"ٹیکنیشن کے نمبر ایپ میں نہیں دکھائے جاتے۔ گاہک درخواست بھیجتا ہے اور ٹیکنیشن منظوری دے کر نمبر بھیجتا ہے۔",
   techAll:"سب",
   techReqSubject:"ٹیکنیشن نمبر کی درخواست",
   techJoinSubject:"نئے ٹیکنیشن کی رجسٹریشن",
   techNoConsent:"بھیجنے سے پہلے نمبر کی شرط ماننی ہوگی۔",
   langTitle:"زبان",
   uiOnlyNote:"انٹرفیس اور ترجمہ مشینی ہیں؛ جن کوڈ کا ترجمہ نہیں ہوا وہ عربی میں دکھتے ہیں۔",
   mtNote:"مشینی ترجمہ — ابھی نظرثانی نہیں ہوئی۔",
   results:n=>`${n} نتائج`,
   codesN:n=>`${n} کوڈ`,faultsN:n=>`${n} خرابی`,
   shareText:(c,b,a,m)=>`${c} — ${b}، ${a}: ${m}`,},
};
const APP_ORDER=['غسالة ملابس','غسالة أطباق','مجفف ملابس','ثلاجة','فرن','ميكروويف','تكييف','تكييف سبليت','سطح طبخ','سخان مياه','سخان مية','غسالة ومجفف مدمجة','دراير','منقي مياه','خلاط'];
const APP_EN={'غسالة ملابس':'Washing machine','غسالة أطباق':'Dishwasher','مجفف ملابس':'Dryer','دراير':'Dryer','ثلاجة':'Refrigerator','فرن':'Oven / range','ميكروويف':'Microwave','تكييف':'Air conditioner','تكييف سبليت':'Split AC','سطح طبخ':'Cooktop','سخان مياه':'Water heater','سخان مية':'Water heater','غسالة ومجفف مدمجة':'Washer-dryer','منقي مياه':'Water purifier','خلاط':'Mixer / blender'};
const APP_FIX={'دراير':'مجفف ملابس','سخان مية':'سخان مياه','تكييف سبليت':'تكييف'};

/* ---- symptom dictionary: colloquial phrase -> technical terms ---- */
const SYMPTOMS=[
 {app:'غسالة ملابس',say:['مش بتعصر','مش عاصر','بتوقف قبل العصر','العصر ضعيف','not spinning','no spin'],terms:['عصر','سير','موتور','حمل غير متوازن','تصريف']},
 {app:'غسالة ملابس',say:['بتسرب مياه','تسريب','بتنقط','مية تحت الغسالة','leaking'],terms:['تسريب','سيل','خرطوم','حشو','طلمبة','صمام']},
 {app:'غسالة ملابس',say:['مش بتصرف','المية واقفة','مية في الحلة','not draining'],terms:['تصريف','فلتر','طلمبة','خرطوم','انسداد']},
 {app:'غسالة ملابس',say:['مش بتسحب مية','مش بتدخل مية','not filling','no water'],terms:['سحب','دخول','صمام','حنفية','فلتر','مستوى المياه']},
 {app:'غسالة ملابس',say:['صوت عالي','بتخبط','بتهز','رجة','بتنطط','loud','banging','vibration'],terms:['حمل غير متوازن','رمان','سير','مسامير','اهتزاز']},
 {app:'غسالة ملابس',say:['الباب مش بيقفل','باب مفتوح','door open'],terms:['الباب','قفل الباب','مفتاح الباب']},
 {app:'غسالة ملابس',say:['مش بتدور','مش بتشتغل','مش بتقوم','not starting','dead'],terms:['بوردة','فيوز','موتور','تغذية','تشغيل']},
 {app:'غسالة ملابس',say:['ريحة وحش','ريحة كريهة','عفن','smell'],terms:['رطوبة','عفن','فلتر','تنظيف']},
 {app:'غسالة ملابس',say:['مش بتنشف','الغسيل مبلول','wet clothes'],terms:['عصر','تنشيف','تصريف','حمل']},
 {app:'غسالة أطباق',say:['مش بتنضف','الأطباق مش نضيفة','not cleaning'],terms:['تنظيف','رشاش','صابون','حرارة','فلتر']},
 {app:'غسالة أطباق',say:['بتسرب مياه','تسريب','leaking'],terms:['تسريب','سيل','حشو','خرطوم','طلمبة']},
 {app:'غسالة أطباق',say:['مش بتصرف','مية واقفة','not draining'],terms:['تصريف','فلتر','طلمبة','انسداد']},
 {app:'ثلاجة',say:['مش بتبرد','مش بتثلج','سخنة','not cooling'],terms:['تبريد','كومبروسر','ثرمستات','فريون','مروحة','ديفروست']},
 {app:'ثلاجة',say:['بتلج جامد','تلج في الفريزر','تجميد زيادة','freezing'],terms:['ديفروست','تجميد','ثرمستات','مروحة']},
 {app:'ثلاجة',say:['بتسرب مياه','مية تحت الثلاجة','leaking'],terms:['تسريب','تصريف','خرطوم','ديفروست']},
 {app:'فرن',say:['مش بيسخن','مش بيشتغل','not heating'],terms:['سخان','ثرمستات','بوردة','تسخين']},
 {app:'فرن',say:['الحرارة غلط','بيحرق','مش مظبوط','temperature wrong'],terms:['حرارة','ثرمستات','حساس','معايرة']},
 {app:'ميكروويف',say:['مش بيسخن','not heating'],terms:['ماجنترون','انفرتر','سخان','بوردة']},
 {app:'تكييف',say:['مش بيبرد','مش بيسقع','هوا سخن','not cooling'],terms:['تبريد','فريون','كومبروسر','فلتر','مروحة']},
 {app:'تكييف',say:['بينقط مية','تسريب','leaking'],terms:['تسريب','تصريف','خرطوم','حوض']},
 {app:'تكييف',say:['صوت عالي','رجة','loud'],terms:['مروحة','اهتزاز','كومبروسر','رمان']},
 {app:'سخان مياه',say:['مش بتسخن','المية باردة','مش بيسخن','not heating'],terms:['سخان','ثرمستات','هيتر','تسخين']},
 {app:'سخان مياه',say:['بتسرب مياه','تسريب','leaking'],terms:['تسريب','حشو','صمام','خزان']},
 {app:'منقي مياه',say:['طعم وحش','طعم غريب','ريحة في المية','مية مش بتنزل','تنقيط','مش بيرشح','not purifying'],terms:['فلتر','غشاء','مضخة','لمبة','تنقية','تسريب']},
 {app:'خلاط',say:['مش بتدور','الشفرات مش بتلف','صوت عالي','ريحة شياط','بتسخن','not spinning','smell burning'],terms:['موتور','شفرات','سير','كربون','سخونة']},
 {app:'',say:['ريحة غاز','غاز','شرر','كهربا','بيدخن','حرق','gas smell','sparks','smoke'],terms:['غاز','كهرباء','بوردة','انفرتر'],safety:'gas'}
];

const GOVS=['القاهرة','الجيزة','الإسكندرية','الدقهلية','الشرقية','المنوفية','القليوبية','البحيرة','الغربية','بورسعيد','دمياط','الإسماعيلية','السويس','كفر الشيخ','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح','شمال سيناء','جنوب سيناء','بره مصر'];
const COUNTRIES=[['EG','مصر','Egypt'],['SA','السعودية','Saudi Arabia'],['AE','الإمارات','UAE'],['KW','الكويت','Kuwait'],['QA','قطر','Qatar'],['BH','البحرين','Bahrain'],['OM','عمان','Oman'],['JO','الأردن','Jordan'],['TR','تركيا','Türkiye'],['DZ','الجزائر','Algeria'],['MA','المغرب','Morocco'],['TN','تونس','Tunisia'],['LY','ليبيا','Libya'],['SD','السودان','Sudan'],['IQ','العراق','Iraq'],['SY','سوريا','Syria'],['LB','لبنان','Lebanon'],['PS','فلسطين','Palestine'],['YE','اليمن','Yemen'],['IN','الهند','India'],['PK','باكستان','Pakistan'],['NG','نيجيريا','Nigeria'],['KE','كينيا','Kenya'],['ZA','جنوب أفريقيا','South Africa'],['GB','بريطانيا','United Kingdom'],['DE','ألمانيا','Germany'],['FR','فرنسا','France'],['ES','إسبانيا','Spain'],['IT','إيطاليا','Italy'],['RU','روسيا','Russia'],['US','أمريكا','United States'],['BR','البرازيل','Brazil'],['OT','بلد تاني','Other']];
const COUNTRY_ALL={ar:'كل البلدان',en:'All countries',hi:'सभी देश',ur:'تمام ممالک',es:'Todos los países',tr:'Tüm ülkeler'};
const countryAllLabel=()=>COUNTRY_ALL[LANG]||COUNTRY_ALL.en;
const TECH_FREE={ar:'التسجيل والطلب مجاني بالكامل — مفيش اشتراك ولا رسوم على الفني ولا على صاحب الجهاز.',
 en:'Registration and requests are completely free — no subscription and no fees, for technicians or appliance owners.',
 hi:'रजिस्ट्रेशन और अनुरोध पूरी तरह मुफ़्त हैं — टेक्नीशियन या मालिक, किसी से कोई शुल्क नहीं।',
 ur:'رجسٹریشن اور درخواستیں مکمل مفت ہیں — نہ ٹیکنیشن سے کوئی فیس، نہ مالک سے۔',
 es:'El registro y las solicitudes son totalmente gratis: sin suscripción ni comisiones, ni para el técnico ni para el dueño.'};
const techFreeLabel=()=>TECH_FREE[LANG]||TECH_FREE.en;
const countryName=c=>{const r=COUNTRIES.find(x=>x[0]===c); if(!r) return c||''; return LANG==='ar'?r[1]:r[2];};
const SP_L10N={
 tr:{"سخانات":"Su ısıtıcıları","غسالات":"Çamaşır makineleri","ثلاجات":"buzdolapları","تكييف":"Klima","سباكة":"Sıhhi tesisat","كهرباء":"Elektrik","نقاشة":"Tablo","نجارة":"Marangozluk","محارة":"Sıvama","سيراميك وبلاط":"Fayans","ألوميتال":"Alüminyum pencereler","لحام":"Kaynak","تركيب وصيانة تكييف":"Klima kurulumu ve servisi","ستالايت / دش":"Uydu anteni","أقفال وأبواب":"Kilitler ve kapılar","رخام":"Mermer","عزل أسطح":"Çatı izolasyonu","مكافحة حشرات":"Haşere kontrolü","إلكترونيات":"Elektronik","تلفزيونات":"TV'ler","موبايلات وتابلت":"Telefonlar ve tabletler","كمبيوتر ولابتوب":"Bilgisayarlar ve dizüstü bilgisayarlar","أجهزة صوت":"Ses ekipmanı","كشف تسربات المياه":"Su sızıntısı tespiti","تسليك مجاري":"Drenaj tıkanıklığı açma","تركيب مطابخ":"Mutfak kurulumu","زجاج ومرايا":"Cam ve aynalar","حدادة":"Metal işleri","صيانة عامة وترميم":"Genel bakım","كاميرات وأنظمة أمن":"Kameralar ve güvenlik","طاقة شمسية":"Güneş enerjisi","شحن غاز تبريد":"Soğutucu şarjı","تركيب أجهزة منزلية":"Cihaz kurulumu","شغالة / تدبير منزلي":"Ev işçisi","تنظيف منازل":"Ev temizliği","تنظيف حدائق":"Bahçe temizliği","مكافحة قوارض":"Kemirgen kontrolü","تنظيف مسابح":"Havuz temizliği","صيانة وتنسيق حدائق":"Bahçe bakımı ve çevre düzenlemesi"},
 en:{'سخانات':'Water heaters','غسالات':'Washing machines','ثلاجات':'Refrigerators','تكييف':'Air conditioning','سباكة':'Plumbing','كهرباء':'Electrical','نقاشة':'Painting','نجارة':'Carpentry','محارة':'Plastering','سيراميك وبلاط':'Tiles','ألوميتال':'Aluminium windows','لحام':'Welding','تركيب وصيانة تكييف':'AC install and service','ستالايت / دش':'Satellite dish','أقفال وأبواب':'Locks and doors','رخام':'Marble','عزل أسطح':'Roof insulation','مكافحة حشرات':'Pest control','إلكترونيات':'Electronics','تلفزيونات':'TVs','موبايلات وتابلت':'Phones and tablets','كمبيوتر ولابتوب':'Computers and laptops','أجهزة صوت':'Audio equipment','كشف تسربات المياه':'Water leak detection','تسليك مجاري':'Drain unblocking','تركيب مطابخ':'Kitchen installation','زجاج ومرايا':'Glass and mirrors','حدادة':'Metalwork','صيانة عامة وترميم':'General maintenance','كاميرات وأنظمة أمن':'Cameras and security','طاقة شمسية':'Solar power','شحن غاز تبريد':'Refrigerant charging','تركيب أجهزة منزلية':'Appliance installation','شغالة / تدبير منزلي':'Domestic worker','تنظيف منازل':'Home cleaning','تنظيف حدائق':'Garden cleaning','مكافحة قوارض':'Rodent control','تنظيف مسابح':'Pool cleaning','صيانة وتنسيق حدائق':'Garden maintenance and landscaping'},
 hi:{statBrands:"ब्रांड",statApps:"उपकरण प्रकार",'سخانات':'वॉटर हीटर','غسالات':'वॉशिंग मशीन','ثلاجات':'फ्रिज','تكييف':'एयर कंडीशनिंग','سباكة':'प्लंबिंग','كهرباء':'बिजली का काम','نقاشة':'पेंटिंग','نجارة':'बढ़ईगीरी','محارة':'प्लास्टर का काम','سيراميك وبلاط':'टाइल्स','ألوميتال':'एल्युमिनियम खिड़कियां','لحام':'वेल्डिंग','تركيب وصيانة تكييف':'एसी इंस्टॉल और सर्विस','ستالايت / دش':'सैटेलाइट डिश','أقفال وأبواب':'ताले और दरवाज़े','رخام':'मार्बल','عزل أسطح':'छत की वॉटरप्रूफिंग','مكافحة حشرات':'कीट नियंत्रण','إلكترونيات':'इलेक्ट्रॉनिक्स','تلفزيونات':'टीवी','موبايلات وتابلت':'मोबाइल और टैबलेट','كمبيوتر ولابتوب':'कंप्यूटर और लैपटॉप','أجهزة صوت':'ऑडियो उपकरण','كشف تسربات المياه':'पानी के रिसाव की जांच','تسليك مجاري':'नाली खोलना','تركيب مطابخ':'रसोई फिटिंग','زجاج ومرايا':'कांच और शीशे','حدادة':'लोहे का काम','صيانة عامة وترميم':'सामान्य रखरखाव','كاميرات وأنظمة أمن':'कैमरे और सुरक्षा','طاقة شمسية':'सोलर पावर','شحن غاز تبريد':'रेफ्रिजरेंट गैस चार्जिंग','تركيب أجهزة منزلية':'घरेलू उपकरण इंस्टॉल','شغالة / تدبير منزلي':'घरेलू सहायक','تنظيف منازل':'घर की सफाई','تنظيف حدائق':'बगीचे की सफाई','مكافحة قوارض':'कृंतक नियंत्रण','تنظيف مسابح':'पूल की सफाई','صيانة وتنسيق حدائق':'बगीचे की देखभाल और लैंडस्केपिंग'},
 ur:{'سخانات':'واٹر ہیٹر','غسالات':'واشنگ مشین','ثلاجات':'فریج','تكييف':'ایئر کنڈیشننگ','سباكة':'پلمبنگ','كهرباء':'بجلی کا کام','نقاشة':'پینٹنگ','نجارة':'بڑھئی کا کام','محارة':'پلاسٹر کا کام','سيراميك وبلاط':'ٹائلز','ألوميتال':'ایلومینیم کھڑکیاں','لحام':'ویلڈنگ','تركيب وصيانة تكييف':'اے سی انسٹال اور سروس','ستالايت / دش':'سیٹلائٹ ڈش','أقفال وأبواب':'تالے اور دروازے','رخام':'ماربل','عزل أسطح':'چھت کی واٹر پروفنگ','مكافحة حشرات':'کیڑے مارنا','إلكترونيات':'الیکٹرانکس','تلفزيونات':'ٹی وی','موبايلات وتابلت':'موبائل اور ٹیبلٹ','كمبيوتر ولابتوب':'کمپیوٹر اور لیپ ٹاپ','أجهزة صوت':'آڈیو آلات','كشف تسربات المياه':'پانی کے رساؤ کی جانچ','تسليك مجاري':'نالی کھولنا','تركيب مطابخ':'کچن فٹنگ','زجاج ومرايا':'شیشہ اور آئینہ','حدادة':'لوہے کا کام','صيانة عامة وترميم':'عمومی مرمت','كاميرات وأنظمة أمن':'کیمرے اور سیکیورٹی','طاقة شمسية':'سولر پاور','شحن غاز تبريد':'ریفریجرنٹ گیس چارجنگ','تركيب أجهزة منزلية':'گھریلو آلات کی تنصیب','شغالة / تدبير منزلي':'گھریلو مددگار','تنظيف منازل':'گھر کی صفائی','تنظيف حدائق':'باغ کی صفائی','مكافحة قوارض':'چوہوں سے کنٹرول','تنظيف مسابح':'پول کی صفائی','صيانة وتنسيق حدائق':'باغ کی دیکھ بھال اور لینڈ اسکیپنگ'},
 es:{'سخانات':'Calentadores','غسالات':'Lavadoras','ثلاجات':'Refrigeradores','تكييف':'Aire acondicionado','سباكة':'Fontanería','كهرباء':'Electricidad','نقاشة':'Pintura','نجارة':'Carpintería','محارة':'Yeso y albañilería','سيراميك وبلاط':'Azulejos y baldosas','ألوميتال':'Aluminio y ventanas','لحام':'Soldadura','تركيب وصيانة تكييف':'Instalación y servicio de AC','ستالايت / دش':'Antena parabólica','أقفال وأبواب':'Cerraduras y puertas','رخام':'Mármol','عزل أسطح':'Impermeabilización de techos','مكافحة حشرات':'Control de plagas','إلكترونيات':'Electrónica','تلفزيونات':'Televisores','موبايلات وتابلت':'Móviles y tablets','كمبيوتر ولابتوب':'Ordenadores y portátiles','أجهزة صوت':'Equipos de audio','كشف تسربات المياه':'Detección de fugas','تسليك مجاري':'Desatascos','تركيب مطابخ':'Instalación de cocinas','زجاج ومرايا':'Cristales y espejos','حدادة':'Herrería','صيانة عامة وترميم':'Mantenimiento general','كاميرات وأنظمة أمن':'Cámaras y seguridad','طاقة شمسية':'Energía solar','شحن غاز تبريد':'Carga de gas refrigerante','تركيب أجهزة منزلية':'Instalación de electrodomésticos','شغالة / تدبير منزلي':'Empleada del hogar','تنظيف منازل':'Limpieza del hogar','تنظيف حدائق':'Limpieza de jardines','مكافحة قوارض':'Control de roedores','تنظيف مسابح':'Limpieza de piscinas','صيانة وتنسيق حدائق':'Mantenimiento y paisajismo de jardines'}
};
const spName=x=>{ if(LANG==='ar') return x; const m=SP_L10N[LANG]; return (m&&m[x])||x; };
const SPECIALTIES=['سخانات','غسالات','ثلاجات','تكييف','سباكة','كهرباء','نقاشة','نجارة','محارة','سيراميك وبلاط','ألوميتال','لحام','تركيب وصيانة تكييف','ستالايت / دش','أقفال وأبواب','رخام','عزل أسطح','مكافحة حشرات','إلكترونيات','تلفزيونات','موبايلات وتابلت','كمبيوتر ولابتوب','أجهزة صوت','كشف تسربات المياه','تسليك مجاري','تركيب مطابخ','زجاج ومرايا','حدادة','صيانة عامة وترميم','كاميرات وأنظمة أمن','طاقة شمسية','شحن غاز تبريد','تركيب أجهزة منزلية','شغالة / تدبير منزلي','تنظيف منازل','تنظيف حدائق','مكافحة قوارض','تنظيف مسابح','صيانة وتنسيق حدائق'];
const STORE_BUILD=(new URLSearchParams(location.search).get('store')==='1');
const CONTACT_EMAIL='ahmedhr.business@gmail.com';
let ROLE=(new URLSearchParams(location.search).get('role'))||localStorage.getItem('role')||'all';
let COMP_LOADING=false;
let JOBS=null,PREVENT=null,TRADES=null,DATA=null,DOMAINS=null,TOPICS=null,TECHS=null,COURSES=null,CARE=null,SIGNS=null,DIAG=null,TESTM=null,ZAN=null,ARI=null,ELAR=null,COMP=null,COMP_Q=null,COMP_HP=null,COMP_REF=null,LANG=(()=>{/* main 2026-12-29: home (/) is always Arabic - stored lang or ?lang must not change it */
  if(location.pathname==='/'||location.pathname==='/index.html'||location.pathname==='') return 'ar';
  /* main 2026-12-30: English tree is English - /en/ and /c/en/ always render the UI in English */
  if(/^\/(en|c\/en)(\/|$)/.test(location.pathname)) return 'en';
  const q=new URLSearchParams(location.search).get('lang');const ok=['ar','en','ur'];const pick=(q&&ok.includes(q))?q:(localStorage.getItem('lang')||'ar');if(!ok.includes(pick)) return 'ar'; try{if(q&&ok.includes(q)) localStorage.setItem('lang',q);}catch(e){} return pick;})(),FILTER=null,FILTER_SP=null,FILTER_GOV=null,FILTER_COUNTRY=null,FILTER_REGION=null;
const t=k=>I18N[LANG][k], T=k=>I18N[LANG].tabs[k];
const norm=s=>(s||'').toString().toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim();
const ckey=s=>(s==null?'':String(s)).toLowerCase().replace(/[^a-z0-9\u0621-\u064a]/g,'');
const APP_L10N={
 tr:{"غسالة ملابس":"Çamaşır makinesi","غسالة أطباق":"Bulaşık makinesi","مجفف ملابس":"Kurutma makinesi","دراير":"Kurutma makinesi","ثلاجة":"Buzdolabı","فرن":"Fırın / aralık","ميكروويف":"Mikrodalga","تكييف":"Klima","تكييف سبليت":"Klimayı böl","سطح طبخ":"Ocak","سخان مياه":"Su ısıtıcı","سخان مية":"Su ısıtıcı","غسالة ومجفف مدمجة":"Yıkama-kurutma makinesi","منقي مياه":"Su arıtma cihazı","خلاط":"Mikser / blender"},
 ur:{"غسالة ملابس":"واشنگ مشین","غسالة أطباق":"ڈش واشر","مجفف ملابس":"ڈرائر","ثلاجة":"فریج","فرن":"اوون","ميكروويف":"مائیکرو ویو","تكييف":"ایئر کنڈیشنر","سطح طبخ":"کوک ٹاپ","سخان مياه":"واٹر ہیٹر","غسالة ومجفف مدمجة":"واشر ڈرائر","منقي مياه":"واٹر پیوریفائر","خلاط":"مکسر / بلینڈر"},
 hi:{"غسالة ملابس":"वॉशिंग मशीन","غسالة أطباق":"डिशवॉशर","مجفف ملابس":"ड्रायर","ثلاجة":"फ्रिज","فرن":"ओवन","ميكروويف":"माइक्रोवेव","تكييف":"एयर कंडीशनर","سطح طبخ":"कुकटॉप","سخان مياه":"वॉटर हीटर","غسالة ومجفف مدمجة":"वॉशर-ड्रायर","منقي مياه":"वॉटर प्यूरीफायर","خلاط":"मिक्सर ग्राइंडर"},
 es:{"غسالة ملابس":"Lavadora","غسالة أطباق":"Lavavajillas","مجفف ملابس":"Secadora","ثلاجة":"Nevera","فرن":"Horno","ميكروويف":"Microondas","تكييف":"Aire acondicionado","سطح طبخ":"Encimera","سخان مياه":"Termo eléctrico","غسالة ومجفف مدمجة":"Lavadora-secadora"},
};
const LEVEL_L10N={
 'الشركة المصنعة':{en:'Manufacturer',hi:'निर्माता',ur:'مینوفیکچرر',es:'Fabricante'},
 'الفنيون':{en:'Technicians',hi:'टेक्नीशियन',ur:'ٹیکنیشن',es:'Técnicos'},
 'الفنيين':{en:'Technicians',hi:'टेक्नीशियन',ur:'ٹیکنیشن',es:'Técnicos'},
 'جهة رسمية':{en:'Official authority',hi:'आधिकारिक संस्था',ur:'سرکاری ادارہ',es:'Organismo oficial'},
 'مرجع فني معتمد':{en:'Accredited technical reference',hi:'मान्य तकनीकी संदर्भ',ur:'مستند فنی حوالہ',es:'Referencia técnica acreditada'},
 'شرح ميداني من فيديو أحمد علي':{en:"Field explanation from Ahmed Ali's video",hi:'अहमद अली के वीडियो से फ़ील्ड व्याख्या',ur:'احمد علی کی ویڈیو سے فیلڈ وضاحت',es:'Explicación de campo del vídeo de Ahmed Ali'}
};
const levelName=l=>{
  const v=(l||'').trim(); if(!v) return v;
  const m=v.match(/^(\d)\s*-\s*(.+)$/);
  if(!m) return v;
  const tr=LEVEL_L10N[m[2].trim()];
  if(!tr) return v;
  return m[1]+' - '+(tr[LANG]||tr.en);
};
const appName=a=>{const f=APP_FIX[a]||a; if(LANG==='ar') return f; if(APP_L10N[LANG]&&APP_L10N[LANG][f]) return APP_L10N[LANG][f]; return APP_EN[f]||f;};
const esc=s=>(s||'').toString().replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const LANGS=[['ar','العربية'],['en','English'],['ur','اردو']];
const LANGSHORT={ar:'ع',en:'EN',ur:'UR',hi:'हि',es:'ES',tr:'TR'};
function uiNote(){
  let e=document.getElementById('uiNote');
  if(!e){ e=document.createElement('div'); e.id='uiNote'; e.className='uinote';
    const v=document.getElementById('view'); v.parentNode.insertBefore(e,v); }
  if(LANG==='ar'||LANG==='en'){ e.style.display='none'; e.textContent=''; return; }
  e.style.display='block'; e.textContent=t('uiOnlyNote')+' — '+t('mtNote');
}
const BLOG=['المدونة · Blog','https://ahmedalihr.blogspot.com'];
const SOCIAL=[
 ['YouTube','https://www.youtube.com/@ahmedalidiy'],
 ['YouTube 2','https://www.youtube.com/@diyahmedali'],
 ['Facebook','https://facebook.com/ahmedalidiy'],
 ['Instagram','https://instagram.com/ahmedalidiy'],
 ['TikTok','https://tiktok.com/@ahmedalidiy'],
 ['LinkedIn','https://linkedin.com/in/ahmed-ali-hr-47214ab4'],
 ['X','https://x.com/ahmedalihr']
];
function renderFooter(){
  const box=document.getElementById('footContact'); if(!box) return;
  box.innerHTML=`<a href="${BLOG[1]}" target="_blank" rel="noopener noreferrer">${esc(BLOG[0])}</a>`
    +SOCIAL.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join('')
    +`<a href="mailto:${CONTACT_EMAIL}">${esc(t('footEmail'))}: ${esc(CONTACT_EMAIL)}</a>`
    +`<a href="#/advertise">${esc(t('advTitle'))}</a>`
    +`<a href="contact.html">${esc(LANG==='ar'?'اتصل بنا':LANG==='es'?'Contacto':LANG==='tr'?'İletişim':LANG==='hi'?'संपर्क':'Contact')}</a>`
    +`<a href="terms.html">${esc(LANG==='ar'?'شروط الاستخدام':LANG==='es'?'Términos de uso':LANG==='tr'?'Kullanım koşulları':LANG==='hi'?'उपयोग की शर्तें':'Terms of use')}</a>`
    +`<a href="about.html">${esc(LANG==='ar'?'من نحن':LANG==='es'?'Quiénes somos':LANG==='tr'?'Hakkımızda':LANG==='hi'?'हमारे बारे में':'About')}</a>`
    +`<a href="privacy.html">${esc(LANG==='ar'?'سياسة الخصوصية':'Privacy policy')}</a>`;
}
function offlineBar(){
  let e=document.getElementById('offBar');
  if(!e){ e=document.createElement('div'); e.id='offBar'; e.className='offbar';
    const h=document.querySelector('header')||document.body.firstChild;
    h.parentNode.insertBefore(e,h.nextSibling); }
  const off=(typeof navigator!=='undefined')&&navigator.onLine===false;
  e.style.display=off?'block':'none';
  e.textContent=off?t('offlineMsg'):'';
}
window.addEventListener('online',()=>{ try{offlineBar();}catch(e){} });
window.addEventListener('offline',()=>{ try{offlineBar();}catch(e){} });
function applyLang(){
  try{ document.title=(LANG==='ar')?'خبير البيت — Home Expert':'Home Expert — خبير البيت'; }catch(e){}
  document.documentElement.lang=LANG; document.documentElement.dir=(LANG==='ar'||LANG==='ur')?'rtl':'ltr';
  document.getElementById('appTitle').textContent=t('title');
  document.getElementById('appSub').textContent=t('sub');
  document.getElementById('langBtn').textContent=LANGSHORT[LANG]||'EN';
  document.getElementById('langBtn').setAttribute('aria-label',t('langTitle')||'اللغة / Language');
  const _fv=(META&&META.generated)?META.generated:'';
  document.getElementById('footNote').textContent=t('foot')+(_fv?' · '+((DATA&&DATA.rows&&DATA.rows.length)||(META&&META.rows)||0)+' · '+_fv:'');
  document.querySelectorAll('#tabs a').forEach(a=>{ if(!a.dataset.tab) return; a.textContent=T(a.dataset.tab); });
  uiNote();
  try{offlineBar();}catch(e){}
  try{renderFooter();}catch(e){}
  route();
}
let META=null, CACHE={}, SHARD_P={}, TRS={}, TRP={};
const needsTr=()=>LANG!=='ar';   // en included: English fault text is a real translation set now
function loadTr(s){
  if(!needsTr()) return Promise.resolve(null);
  if(TRS[s]) return Promise.resolve(TRS[s]);
  if(!TRP[s]) TRP[s]=fetch('data/tr/'+LANG+'/'+s+'.json').then(r=>r.ok?r.json():{}).then(o=>{ TRS[s]=o; return o; }).catch(()=>{ delete TRP[s]; return {}; });
  return TRP[s];
}
const shardOf=r=>Math.floor((r.i||0)/((META&&META.shard_size)||200));
function applyTr(s,o){
  if(!o) return;
  Object.keys(o).forEach(k=>{
    const row=CACHE[k]; if(!row) return;
    if(!row._ar) row._ar={m:row.m,k:row.k,f:row.f};
    const t=o[k]||{};
    row.m=t.m||row._ar.m; row.k=t.k||row._ar.k; row.f=t.f||row._ar.f;
  });
}
function trInto(r,after){
  if(!needsTr()||r._ar||r._trTried) return false;
  const s=shardOf(r);
  r._trTried=true;
  loadTr(s).then(o=>{ applyTr(s,o);
    const full=CACHE[r.i]; if(full&&r._lazy){ Object.assign(r,full); delete r._lazy; }
    if(after) after(); });
  return true;
}
function ensureRow(i){
  if(CACHE[i]) return Promise.resolve(CACHE[i]);
  const s=Math.floor(i/((META&&META.shard_size)||200));
  if(!SHARD_P[s]){
    SHARD_P[s]=fetch('data/shards/s'+s+'.json').then(r=>r.json()).then(o=>{ Object.assign(CACHE,o); return o; })
      .catch(()=>{ delete SHARD_P[s]; return {}; });
  }
  return SHARD_P[s].then(()=>loadTr(s)).then(o=>{ applyTr(s,o); return CACHE[i]; });
}
function hydrate(r){
  if(!r || !r._lazy) return Promise.resolve(r);
  return ensureRow(r.i).then(full=>{ if(full){ Object.assign(r, full); delete r._lazy; } return r; });
}
const EMPTY_IDX={byBrand:{},byApp:{},byCode:{}};
function idx(){
  if(!DATA || !Array.isArray(DATA.rows)) return EMPTY_IDX;
  if(DATA._i) return DATA._i;
  const byBrand={},byApp={},byCode={};
  DATA.rows.forEach(r=>{
    r.a=APP_FIX[r.a]||r.a;
    (byBrand[r.b]=byBrand[r.b]||[]).push(r);
    (byApp[r.a]=byApp[r.a]||[]).push(r);
    (byCode[ckey(r.c)]=byCode[ckey(r.c)]||[]).push(r);
  });
  DATA._i={byBrand,byApp,byCode};
  return DATA._i;
}
function isMissing(x){ return !x || !x.trim() || x.trim()==='—'; }
function steps(fix){
  const s=(fix||'').trim();
  if(isMissing(s)) return `<span class="muted">${t('notInSource')}</span>`;
  let parts=s.split(/\s*(?:\u061B|؛|\.\s+|\n+|\s+ثم\s+)\s*/).map(x=>x.trim()).filter(x=>x.length>10);
  if(parts.length<2) return esc(s);
  return '<ol class="steps">'+parts.map(p=>`<li>${esc(p.replace(/[.؛]$/,''))}</li>`).join('')+'</ol>';
}
function jobOf(r){ const j=(r.j||'').trim(); if(!j||j==='—') return 'tech'; if(j.includes('مستخدم')) return 'owner'; return 'tech'; }
function visible(r){ return ROLE==='owner' ? jobOf(r)==='owner' : true; }
function fixBlocks(r){
  const owner=jobOf(r)==='owner';
  const both=(r.j||'').includes('+');
  const ownerBody = owner ? steps(r.f) : `<span class="muted">${t('techOnly')}</span>`;
  const techBody  = owner ? `<span class="muted">${t('ownerOnly')}</span>` : steps(r.f);
  return `<div class="fixblock owner"><div class="fbhead">${t('ownerFix')}</div>${ownerBody}</div>
          <div class="fixblock tech"><div class="fbhead">${t('techFix')}</div>${techBody}</div>`;
}
function card(r){
  const tech=(r.j||'').includes('فني')&&!(r.j||'').includes('مستخدم');
  const el=document.createElement('article'); el.className='card';
  el.innerHTML=`<h3><span class="code">${esc(r.c)}</span> ${LANG==='ar'?esc(r.ba):esc(r.b)}
     <span class="badge ${tech?'b-tech':'b-user'}">${tech?t('tech'):t('user')}</span></h3>
   <p class="meta">${esc(appName(r.a))} · ${LANG==='ar'?esc(r.b):esc(r.ba)}</p>
   <p class="line"><b>${t('meaning')}:</b> ${esc(r.m)}</p>
   <p class="line"><b>${t('cause')}:</b> ${isMissing(r.k)?`<span class="muted">${t('notInSource')}</span>`:esc(r.k)}</p>
   ${fixBlocks(r)}
   <div class="cardfoot"><a class="tag" href="#/c/${encodeURIComponent(r.b)}/${encodeURIComponent(r.a)}/${encodeURIComponent(r.c)}">${t('openCode')}</a>
   <span class="tag sharemini">${t('share')}</span></div>`;
  el.onclick=e=>{ if(e.target.closest('a')) return; openSheet(r); };
  if(r._lazy){ hydrate(r).then(()=>{ if(el.parentNode){ const fresh=card(r); el.replaceWith(fresh); } }); }
  else trInto(r,()=>{ if(el.parentNode) el.replaceWith(card(r)); });
  return el;
}
function codeUrl(r){
  return location.origin+location.pathname+'#/c/'+encodeURIComponent(r.b)+'/'+encodeURIComponent(r.a)+'/'+encodeURIComponent(r.c);
}
function shareText(r){
  const brand=LANG==='ar'?r.ba:r.b;
  return t('shareText')(r.c,brand,appName(r.a),r.m)+'\n'+codeUrl(r);
}
function shareRow(r){
  const u=encodeURIComponent(codeUrl(r)), tx=encodeURIComponent(shareText(r));
  const b=(cls,label,href,onclick)=>onclick
    ? `<button class="sbtn ${cls}" data-copy="1">${label}</button>`
    : `<a class="sbtn ${cls}" href="${href}" target="_blank" rel="noopener">${label}</a>`;
  return `<div class="share"><span class="shlabel">${t('share')}:</span>
    ${b('wa',t('shareWa'),'https://wa.me/?text='+tx)}
    ${b('tg',t('shareTg'),'https://t.me/share/url?url='+u+'&text='+tx)}
    ${b('fb',t('shareFb'),'https://www.facebook.com/sharer/sharer.php?u='+u)}
    ${b('x',t('shareX'),'https://twitter.com/intent/tweet?text='+tx)}
    ${b('mail',t('shareMail'),'mailto:?subject='+encodeURIComponent(r.c+' — '+(LANG==='ar'?r.ba:r.b))+'&body='+tx)}
    ${b('cp',t('shareCopy'),'',true)}
    ${navigator.share?`<button class="sbtn more" data-native="1">${t('shareMore')}</button>`:''}
  </div>`;
}
function wireShare(container,r){
  container.querySelectorAll('[data-copy]').forEach(btn=>btn.onclick=async()=>{
    try{ await navigator.clipboard.writeText(shareText(r)); btn.textContent=t('copied'); setTimeout(()=>btn.textContent=t('shareCopy'),1500);}catch(e){ prompt('',codeUrl(r)); }
  });
  const nat=container.querySelector('[data-native]');
  if(nat) nat.onclick=()=>navigator.share({title:r.c+' — '+(LANG==='ar'?r.ba:r.b),text:shareText(r),url:codeUrl(r)}).catch(()=>{});
}
function openSheet(r){
  if(r._lazy){ hydrate(r).then(()=>openSheet(r)); return; }
  const tech=(r.j||'').includes('فني')&&!(r.j||'').includes('مستخدم');
  document.getElementById('sheetBody').innerHTML=`<h2><span class="code">${esc(r.c)}</span> ${LANG==='ar'?esc(r.ba):esc(r.b)}</h2>
    <p class="meta">${esc(appName(r.a))} · <span class="badge ${tech?'b-tech':'b-user'}">${tech?t('tech'):t('user')}</span></p>
    <p class="line"><b>${t('meaning')}:</b> ${esc(r.m)}</p>
    <p class="line"><b>${t('cause')}:</b> ${isMissing(r.k)?`<span class="muted">${t('notInSource')}</span>`:esc(r.k)}</p>
    ${fixBlocks(r)}
    ${r.x?`<p class="line"><b>${t('series')}:</b> ${esc(r.x)}</p>`:''}
    <p class="line"><b>${t('level')}:</b> ${esc(levelName(r.l))}</p>
    <p class="src"><b>${t('source')}:</b> ${r.u?`<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.s||r.u)}</a>`:esc(r.s||'—')}</p>
    ${shareRow(r)}
    <div class="tags"><a class="tag" href="#/brand/${encodeURIComponent(r.b)}">${t('viewBrand')}</a>
    <a class="tag" href="#/appliance/${encodeURIComponent(r.a)}">${t('viewApp')}</a></div>`;
  wireShare(document.getElementById('sheetBody'),r);
  const sh=document.getElementById('sheet'); sh.classList.remove('hidden');
  sh.onclick=e=>{ if(e.target.id==='sheet') sh.classList.add('hidden'); };
}
document.getElementById('closeSheet').onclick=()=>document.getElementById('sheet').classList.add('hidden');
document.getElementById('langBtn').onclick=()=>{
  const body=document.getElementById('sheetBody');
  body.innerHTML=`<h2>${esc(t('langTitle'))}</h2><div id="langList"></div>`;
  const list=document.getElementById('langList');
  LANGS.forEach(([code,name])=>{
    const b=document.createElement('button');
    b.textContent=name+(code===LANG?' ✓':'');
    b.style.cssText='display:block;width:100%;text-align:start;margin:6px 0;padding:12px;border:1px solid var(--line);border-radius:10px;background:'+(code===LANG?'var(--brand,#0b4a6f)':'#fff')+';color:'+(code===LANG?'#fff':'inherit')+';font:inherit;cursor:pointer';
    b.onclick=()=>{ LANG=code; localStorage.setItem('lang',code); location.reload(); };
    list.appendChild(b);
  });
  const sh=document.getElementById('sheet'); sh.classList.remove('hidden');
  sh.onclick=e=>{ if(e.target.id==='sheet') sh.classList.add('hidden'); };
};

function searchCode(q){
  const nq=ckey(q);
  if(!nq) return [];
  if(!DATA_READY && CODE_IDX && CODE_IDX.c){
    const exact=[], pre=[];
    CODE_IDX.c.forEach(e=>{ if(e[0]===nq) exact.push(e); else if(e[0].indexOf(nq)===0) pre.push(e); });
    return exact.concat(pre).slice(0,200).map(lazyRow);
  }
  const i=idx();
  let rows=i.byCode[nq]||[];
  if(!rows.length) rows=((DATA&&DATA.rows)||[]).filter(r=>ckey(r.c).startsWith(nq));
  return rows;
}
/* --- بحث بالعطل: تطبيع عربي + مرادفات + مطابقة بالكلمات (main 2026-12-29) --- */
const AR_SYN={'ماء':'ميه','مياه':'ميه','مية':'ميه','مويه':'ميه','مش':'مش','ما':'مش','لا':'مش','مو':'مش','مب':'مش',
 'يسحب':'سحب','بيسحب':'سحب','تسحب':'سحب','بتسحب':'سحب','نسحب':'سحب','سحب':'سحب','بتشفط':'سحب','يشفط':'سحب',
 'يبرد':'برد','بيبرد':'برد','تبرد':'برد','بتبرد':'برد','تبريد':'برد','برد':'برد','تبريده':'برد',
 'تنشف':'نشف','بتنشف':'نشف','ينشف':'نشف','تنشيف':'نشف','نشف':'نشف','مجفف':'نشف',
 'تصرف':'صرف','بتصرف':'صرف','يصرف':'صرف','تصريف':'صرف','صرف':'صرف',
 'تسريب':'تسريب','بتسرب':'تسريب','تسرب':'تسريب','بتنقط':'تسريب','ينقط':'تسريب','ترشيح':'تسريب',
 'صوت':'صوت','صوتا':'صوت','اصوات':'صوت','ضوضاء':'صوت','عالي':'عالي','عاليه':'عالي','عالية':'عالي',
 'دوران':'لف','بيلف':'لف','بتلف':'لف','يلف':'لف','لف':'لف','بتدور':'لف','بيدور':'لف',
 'سخونه':'سخن','سخونة':'سخن','بيسخن':'سخن','بتسخن':'سخن','سخن':'سخن','حرارة':'سخن',
 'كهربا':'كهربا','كهرباء':'كهربا','فيشه':'كهربا','فيشة':'كهربا'};
const AR_STOP=new Set(['من','في','على','عن','مع','ال','و','او','ان','الي','هو','هي','ده','دي','دا','بعد','قبل','تحت','فوق','جوه','كل','اي','ايه','ليه','ازاي','بس','بقي','كمان','بين']);
function arTok(w){
  w=norm(w).replace(/^ال+/,'');
  w=w.replace(/(ات|ين|ون|ها|هم|ه)$/,'');
  if(AR_SYN[w]) w=AR_SYN[w];
  return w;
}
function arTokens(s){
  return norm(s).split(' ').map(arTok).filter(w=>w && w.length>1 && !AR_STOP.has(w));
}
function searchSymptom(q){
  const nq=norm(q); if(!nq) return {rows:[],hits:[],safety:false,suggest:false};
  const qt=arTokens(q);
  const hits=[]; let safety=false, appHint=null, best=0;
  SYMPTOMS.forEach(s=>{
    const toks=s.say.map(arTokens);
    // مطابقة: كل كلمات عبارة العرض موجودة في السؤال (أو العكس) — مش النص كوحدة
    const hit=toks.some(pt=>pt.length && (pt.every(w=>qt.includes(w)) || (qt.length && qt.every(w=>pt.includes(w)))));
    if(hit){ hits.push(...s.terms); if(s.safety) safety=true; if(s.app&&!appHint) appHint=s.app; }
  });
  let pool=(DATA&&DATA.rows)||[];
  if(appHint) pool=pool.filter(r=>r.a===appHint);
  const prep=pool.map(r=>({r, m:norm(r.m), k:norm(r.k), f:norm(r.f)}));
  const score=(o,terms)=>{let sc=0; terms.forEach(term=>{const nt=norm(term); if(!nt) return;
      if(o.m.includes(nt)) sc+=3; if(o.k.includes(nt)) sc+=2; if(o.f.includes(nt)) sc+=1;}); return sc;};
  const terms=[...new Set([...hits,...qt])];
  // ١) AND: كل كلمات السؤال موجودة في نص الصف
  let out=prep.filter(o=>qt.length && qt.every(w=>o.m.includes(w)||o.k.includes(w)||o.f.includes(w)))
              .map(o=>[score(o,terms),o.r]);
  // ٢) لو أقل من ٣ نتايج: OR بالدرجة
  if(out.length<3){
    const or=prep.map(o=>[score(o,terms),o.r]).filter(x=>x[0]>0);
    const seen=new Set(out.map(x=>x[1]));
    or.forEach(x=>{ if(!seen.has(x[1])) out.push(x); });
  }
  out.sort((a,b)=>b[0]-a[0]);
  const rows=out.slice(0,50).map(x=>x[1]);
  return {rows,hits:terms.slice(0,8),safety,suggest:!rows.length};
}
function statLine(){
  const n=(META&&META.codes)||(DATA&&DATA.rows&&DATA.rows.length)||0, b=((DATA&&DATA.brands)||[]).length,
        a=Object.keys((META&&META.by_app)||{}).length||Object.keys(idx().byApp).length;
  if(LANG==='ar') return `${n} كود · ${b} ماركة · ${a} نوع جهاز — كلها من مستندات الشركات`;
  if(LANG==='en') return `${n} codes · ${b} brands · ${a} appliance types — all from manufacturer documents`;
  return `${t('codesN')(n)} · ${b} ${t('statBrands')} · ${a} ${t('statApps')}`;
}
function field(id,ph,btn,onSubmit){
  return `<form class="search" id="${id}"><div class="field">
    <input id="${id}q" type="search" placeholder="${ph}" autocomplete="off">
    <button type="submit">${btn}</button></div></form>`;
}
function faultsN(b){const m=(META&&META.fault_brand)||{};return m[b]||0;}
function brandLabel(b,codes){const f=faultsN(b),c=codes||0;if(c&&f)return t('codesN')(c)+' · '+t('faultsN')(f);if(c)return t('codesN')(c);if(f)return t('faultsN')(f);return t('codesN')(0);}
function viewHome(){
  const i=idx();
  const mb=(META&&META.by_brand)||{}, ma=(META&&META.by_app)||{};
  const topApps=(Object.keys(ma).length?Object.entries(ma):Object.entries(i.byApp).map(([k,rs])=>[k,new Set(rs.map(r=>r.c.toUpperCase())).size])).sort((a,b)=>b[1]-a[1]).slice(0,8);
  const topBrands=(Object.keys(mb).length?Object.entries(mb):Object.entries(i.byBrand).map(([k,rs])=>[k,new Set(rs.map(r=>r.c.toUpperCase())).size])).sort((a,b)=>b[1]-a[1]).slice(0,8);
  return `<p class="stats">${statLine()}</p>
  ${field('sc','',t('codeBtn'),false).replace('id="sc"','id="sc"').replace('placeholder=""','placeholder="'+t('codePh')+'"')}
  <div class="hintline">${t('codeHint')}</div>
  ${field('ss','',t('symptomBtn'),false).replace('placeholder=""','placeholder="'+t('symptomPh')+'"')}
  <div class="hintline">${t('symptomHint')}</div>
  <h2 class="sect-h">${t('statBrands')}</h2>
  <div class="grid">${topBrands.map(([b,n])=>`<a class="tile" href="#/brand/${encodeURIComponent(b)}"><b>${esc(b)}</b><span>${brandLabel(b,n)}</span></a>`).join('')}</div>
  <p class="hintline"><a href="#/brands">${t('allBrands')} →</a></p>
  <h2 class="sect-h">${t('statApps')}</h2>
  <div class="grid">${topApps.map(([a,n])=>`<a class="tile" href="#/appliance/${encodeURIComponent(a)}"><b>${esc(appName(a))}</b><span>${t('codesN')(n)}</span></a>`).join('')}</div>
  <p class="hintline"><a href="#/appliances">${t('allApps')} →</a></p>
  ${prevWithRows().length?`<h2 class="sect-h">${t('preventTitle')}</h2>
  <div class="grid">${prevWithRows().map(tp=>`<a class="tile" href="#/prevent/${encodeURIComponent(tp.id)}"><b>${esc(prevTitle(tp))}</b><span>${(PREVENT.guides||[]).filter(g=>g.t===tp.id).length}</span></a>`).join('')}</div>`:''}
  ${tradesWithRows().length?`<h2 class="sect-h">${t('tradesTitle')}</h2>
  <div class="grid">${tradesWithRows().map(sec=>`<a class="tile" href="#/trade/${encodeURIComponent(sec.id)}"><b>${esc(tradeTitle(sec))}</b><span>${t('codesN')((TRADES.rows||[]).filter(r=>r.t===sec.id).length)}</span></a>`).join('')}</div>`:''}
  ${devSections().length?`<h2 class="sect-h">${t('devTitle')}</h2>
  <div class="grid">${devSections().map(sec=>`<a class="tile" href="#/dev/${encodeURIComponent(sec.id)}"><b>${esc(sec.ar)}</b><span>${t('codesN')(devRows(sec.id).length)}</span></a>`).join('')}</div>`:''}
  ${bestCats().length?`<h2 class="sect-h">${t('bestTitle')} ${esc((BEST&&BEST.year)||'')}</h2>
  <div class="grid"><a class="tile" href="#/best"><b>${t('bestTitle')}</b><span>${bestCats().length} ${t('bestCatsN')}</span></a></div>`:''}
  <h2 class="sect-h">${t('byTopic')}</h2>
  <div class="grid"><a class="tile" href="#/topics"><b>${t('maint')} / ${t('stains')}</b><span>${t('allTopics')}</span></a></div>`;
}
function viewSearch(kind,q){
  const isCode=kind==='code';
  let body='';
  if(q){
    if(isCode){
      const rows=searchCode(q);
      body = rows.length? `<h2 class="sect-h">${t('results')(rows.length)}</h2><div class="results" id="res"></div>` :
        `<div class="empty">${t('none')}</div>`;
    }else{
      const {rows,hits,safety}=searchSymptom(q);
      body = (safety?`<div class="safety">${t('safetyGas')}</div>`:'')+
        (rows.length? `<div class="safety" style="background:#f6f8fb;border-color:#dfe6ee;color:#334">${t('safetyGen')}</div>
           <h2 class="sect-h">${t('results')(rows.length)}</h2>
           ${hits.length?`<div class="tags">${hits.map(h=>`<span class="tag">${esc(h)}</span>`).join('')}</div>`:''}
           <div class="results" id="res"></div>` : `<div class="empty">${t('none')}</div>`);
    }
  } else {
    body=`<div class="hintline">${isCode?t('codeHint'):t('symptomHint')}</div>`;
  }
  const ph=isCode?t('codePh'):t('symptomPh');
  return `${field(isCode?'fc':'fs',ph,isCode?t('codeBtn'):t('symptomBtn'),true)}
    ${isCode?'':`<div class="sugg">${SYMPTOMS.filter(s=>s.app).slice(0,8).map(s=>`<button data-say="${esc(s.say[0])}">${esc(s.say[0])}</button>`).join('')}</div>`}
    ${body}`;
}
function viewCodePage(brand,app,code){
  const rows=((DATA&&DATA.rows)||[]).filter(r=>r.b===brand&&r.a===app&&r.c.toUpperCase()===code.toUpperCase());
  if(!rows.length) return `<div class="empty">${t('none')}</div>`;
  const r=rows[0];
  if(r._lazy){ hydrate(r).then(()=>route()); return `<div class="empty">…</div>`; }
  trInto(r,()=>route());
  const tech=(r.j||'').includes('فني')&&!(r.j||'').includes('مستخدم');
  return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/brand/${encodeURIComponent(r.b)}">${esc(r.b)}</a> › ${esc(r.c)}</p>
   <article class="card open">
     <h2><span class="code">${esc(r.c)}</span> ${LANG==='ar'?esc(r.ba):esc(r.b)}</h2>
     <p class="meta">${esc(appName(r.a))} · <span class="badge ${tech?'b-tech':'b-user'}">${tech?t('tech'):t('user')}</span></p>
     <p class="line"><b>${t('meaning')}:</b> ${esc(r.m)}</p>
     <p class="line"><b>${t('cause')}:</b> ${isMissing(r.k)?`<span class="muted">${t('notInSource')}</span>`:esc(r.k)}</p>
     ${fixBlocks(r)}
     ${r.x?`<p class="line"><b>${t('series')}:</b> ${esc(r.x)}</p>`:''}
     <p class="line"><b>${t('level')}:</b> ${esc(levelName(r.l))}</p>
     <p class="src"><b>${t('source')}:</b> ${r.u?`<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.s||r.u)}</a>`:esc(r.s||'—')}</p>
   </article>
   ${shareRow(r)}
   ${STORE_BUILD?'':`<div id="cmt" data-key="${esc(r.b)}|${esc(r.a)}|${esc(r.c)}"></div>`}
   <p class="hintline"><a href="#/brand/${encodeURIComponent(r.b)}">${t('viewBrand')}</a> · <a href="#/appliance/${encodeURIComponent(r.a)}">${t('viewApp')}</a></p>`;
}
function viewAdvertise(){
  const slots=[['top',t('advTop')],['section',t('advInSection')],['home',t('advHome')]];
  const durs=[['week',t('advWeek')],['month',t('advMonth')],['quarter',t('advQuarter')]];
  return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('advTitle')}</p>
  <p class="hintline">${t('advSub')}</p>
  <h2 class="sect-h">${t('advTitle')}</h2>
  <div class="advlist">${slots.map(([id,label])=>`<div class="advrow"><span>${esc(label)}</span><b>${t('advPrice')}</b></div>`).join('')}</div>
  <div class="advlist">${durs.map(([id,label])=>`<div class="advrow"><span>${t('advDur')}: ${esc(label)}</span><b>${t('advPrice')}</b></div>`).join('')}</div>
  <div class="safety" style="background:#f6f8fb;border-color:#dfe6ee;color:#334">${t('advNote')}</div>
  <form id="advForm" class="join">
    <label>${t('advCompany')}<input name="company" required></label>
    <label>${t('reqPlace')}<select name="slot" class="sel">${slots.map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('')}</select></label>
    <label>${t('advDur')}<select name="dur" class="sel">${durs.map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('')}</select></label>
    <label>${t('techPhone')}<input name="contact" required></label>
    <label>${t('techNote')}<textarea name="note" rows="3"></textarea></label>
    <label class="consent"><input type="checkbox" name="consent" required> ${t('techConsent')}</label>
    <button type="submit" class="primary">${t('advSend')}</button>
    <p class="hintline" id="advMsg"></p>
    <div id="advOut" style="display:none">
      <textarea id="advText" rows="7" style="width:100%"></textarea>
      <p><button type="button" class="primary" id="advCopy">${t('reqCopy')}</button>
      <a class="tag" id="advWa" href="#" target="_blank" rel="noopener noreferrer">${t('reqWa')}</a></p>
    </div>
  </form>`;
}
function viewRequest(){
  return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/tech">${t('techTitle')}</a> › ${t('reqTitle')}</p>
  <p class="hintline">${t('reqSub')}</p>
  <div class="safety" style="background:#f6f8fb;border-color:#dfe6ee;color:#334">${t('reqHonest')}</div>
  <form id="reqForm" class="join">
    <label>${t('reqWhat')}<select name="what" class="sel">${SPECIALTIES.map(x=>`<option value="${esc(x)}">${esc(spName(x))}</option>`).join('')}</select></label>
    <label>${t('reqPlace')}<select name="place" class="sel"><option value="apt">${t('reqApt')}</option><option value="villa">${t('reqVilla')}</option><option value="shop">${t('reqShop')}</option></select></label>
    <label>${t('techGov')}<select name="country" class="sel">${COUNTRIES.map(([code,ar,en])=>`<option value="${code}">${esc(LANG==='ar'?ar:en)}</option>`).join('')}</select></label>
    <label>${t('techArea')}<input name="region" required placeholder="${esc(t('techArea'))}"></label>
    <label>${t('techPhone')}<input name="phone" inputmode="tel" required></label>
    <label>${t('techNote')}<textarea name="note" rows="3" placeholder="${esc(t('reqWhat'))}"></textarea></label>
    <p class="hintline">${techFreeLabel()}</p>
    <label class="consent"><input type="checkbox" name="consent" required> ${t('techConsent')}</label>
    <button type="submit" class="primary">${t('techSend')}</button>
    <p class="hintline" id="reqMsg"></p>
    <div id="reqOut" style="display:none">
      <textarea id="reqText" rows="8" style="width:100%"></textarea>
      <p><button type="button" class="primary" id="reqCopy">${t('reqCopy')}</button>
      <a class="tag" id="reqWa" href="#" target="_blank" rel="noopener">${t('reqWa')}</a></p>
    </div>
  </form>`;
}
function viewTechSearch(){
  const items=(TECHS&&TECHS.items)||[];
  const sp=FILTER_SP, ctry=FILTER_COUNTRY, reg=(FILTER_REGION||'').trim().toLowerCase();
  const rows=items.filter(x=>(!ctry||x.country===ctry)&&(!sp||(x.specialty||[]).includes(sp))
    &&(!reg||((x.region||'')+' '+(x.area||'')).toLowerCase().includes(reg)));
  const chip=(v,cur)=>`<button class="chip2${cur===v?' on':''}" data-sp="${v||''}">${esc(v?spName(v):t('techAll'))}</button>`;
  return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('techTitle')}</p>
   <p class="hintline">${t('techSub')}</p>
   <div class="field" style="margin:8px 0"><select id="countrySel" class="sel">
     <option value="">${countryAllLabel()}</option>
     ${COUNTRIES.map(([code,ar,en])=>`<option value="${code}" ${ctry===code?'selected':''}>${esc(LANG==='ar'?ar:en)}</option>`).join('')}
   </select></div>
   <div class="chips2">${chip(null,sp)}${SPECIALTIES.map(x=>chip(x,sp)).join('')}</div>
   <div class="field" style="margin:8px 0 12px"><input id="regionInp" type="search" placeholder="${esc(t('techArea'))}" value="${esc(FILTER_REGION||'')}" autocomplete="off"></div>
   <div class="safety" style="background:#eefaf0;border-color:#cfe8d5;color:#1d4d2b">${techFreeLabel()}</div>
   <div class="safety" style="background:#f6f8fb;border-color:#dfe6ee;color:#334">${t('techPrivacy')}</div>
   ${rows.length? `<h2 class="sect-h">${t('results')(rows.length)}</h2><div class="results">${rows.map(x=>`
      <article class="card"><h3>${esc(x.name)} <span class="badge b-user">${esc((x.specialty||[]).map(spName).join(' · '))}</span></h3>
      <p class="meta">${esc(countryName(x.country))} · ${esc(x.region||x.area||'')}</p>
      ${x.note?`<p class="line">${esc(x.note)}</p>`:''}
      <div class="cardfoot"><a class="tag" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t('techReqSubject')+': '+x.name)}&body=${encodeURIComponent((LANG==='ar'?'عايز أتواصل مع الفني: ':'I need the technician: ')+x.name+' — '+countryName(x.country)+' '+(x.region||''))}">${t('techAsk')}</a></div>
      </article>`).join('')}</div>`
    : `<div class="empty">${t('techEmpty')}</div>`}
   <p class="hintline"><a href="#/request"><b>${t('reqTitle')}</b></a> · <a href="#/tech/join">${t('techJoin')} →</a></p>`;
}
function viewTechJoin(){
  return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/tech">${t('techTitle')}</a> › ${t('techJoin')}</p>
  <form id="joinForm" class="join">
    <label>${t('techGov')}<select name="country" class="sel">${COUNTRIES.map(([code,ar,en])=>`<option value="${code}">${esc(LANG==='ar'?ar:en)}</option>`).join('')}</select></label>
    <label>${t('techArea')}<input name="region" required placeholder="${esc(t('techArea'))}"></label>
    <label>${t('techName')}<input name="name" required></label>
    <label>${t('techSpecialty')}<select name="specialty" class="sel">${SPECIALTIES.map(x=>`<option value="${esc(x)}">${esc(spName(x))}</option>`).join('')}</select></label>
    <label>${t('techPhone')}<input name="phone" inputmode="tel" required></label>
    <label>${t('techNote')}<textarea name="note" rows="3"></textarea></label>
    <p class="hintline">${techFreeLabel()}</p>
    <label class="consent"><input type="checkbox" name="consent" required> ${t('techConsent')}</label>
    <button type="submit" class="primary">${t('techSend')}</button>
    <p class="hintline" id="joinMsg"></p>
  </form>`;
}
const TRADES_EMPTY={ar:'القسم ده بيتفتح لما تكون فيه صفوف متحققة من مصدرها.',en:'This section opens when it has rows checked against their source.',hi:'यह सेक्शन तब खुलता है जब इसमें स्रोत से जांची हुई पंक्तियाँ हों।',ur:'یہ سیکشن تب کھلتا ہے جب اس میں ماخذ سے جانچی ہوئی سطریں ہوں۔',es:'Esta sección se abre cuando tiene filas verificadas con su fuente.'};
const tradesEmpty=()=>TRADES_EMPTY[LANG]||TRADES_EMPTY.en;
function prevTitle(tp){ if(!tp) return ''; return LANG==='ar'?tp.ar:(tp[LANG]||tp.en||tp.ar); }
function prevWithRows(){ const P=PREVENT||{topics:[],guides:[]}; return (P.topics||[]).filter(tp=>(P.guides||[]).some(g=>g.t===tp.id)); }
function viewPrevent(){
  const tps=prevWithRows();
  if(!tps.length) return `<p class="crumb"><a href="#/">${T('home')}</a></p><div class="empty">${tradesEmpty()}</div>`;
  return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('preventTitle')}</p>
   <p class="hintline">${t('preventSub')}</p>
   <div class="grid">${tps.map(tp=>`<a class="tile" href="#/prevent/${encodeURIComponent(tp.id)}"><b>${esc(prevTitle(tp))}</b><span>${(PREVENT.guides||[]).filter(g=>g.t===tp.id).length}</span></a>`).join('')}</div>`;
}
function viewPreventTopic(id){
  const tp=(PREVENT.topics||[]).find(x=>x.id===id);
  const gs=(PREVENT.guides||[]).filter(g=>g.t===id);
  if(!gs.length) return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/prevent">${t('preventTitle')}</a></p><div class="empty">${tradesEmpty()}</div>`;
  return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/prevent">${t('preventTitle')}</a> › ${esc(prevTitle(tp))}</p>
   ${gs.map(g=>`<article class="card">
     <h3>${esc(g.title||'')}</h3>
     ${g.m?`<p class="line"><b>${t('meaning')}:</b> ${esc(g.m)}</p>`:''}
     ${g.steps?`<p class="line"><b>${t('fix')}:</b> ${esc(g.steps)}</p>`:''}
     <p class="src"><b>${t('source')}:</b> ${g.u?`<a href="${esc(g.u)}" target="_blank" rel="noopener">${esc(g.s||g.u)}</a>`:esc(g.s||'—')}</p>
   </article>`).join('')}`;
}
function tradeTitle(sec){ if(!sec) return ''; return LANG==='ar'?sec.ar:(sec[LANG]||sec.en||sec.ar); }
function tradesWithRows(){ const T=TRADES||{sections:[],rows:[]}; return (T.sections||[]).filter(sec=>(T.rows||[]).some(r=>r.t===sec.id)); }
let TRTR={};
function tradesTr(){
  if(LANG==='ar'||LANG==='en') return Promise.resolve();
  if(TRTR[LANG]) return TRTR[LANG];
  TRTR[LANG]=fetch('data/tr/trades-'+LANG+'.json').then(r=>r.ok?r.json():{}).then(o=>{
    (TRADES.rows||[]).forEach(r=>{
      const e=o[r.t+'|'+r.c]; if(!e) return;
      if(!r._ar) r._ar={n:r.n,m:r.m,k:r.k,f:r.f};
      r.n=e.n||r._ar.n; r.m=e.m||r._ar.m; r.k=e.k||r._ar.k; r.f=e.f||r._ar.f;
    });
    TRADES._tr=LANG; return o;
  }).catch(()=>({}));
  return TRTR[LANG];
}
function viewJobs(){
  const items=(JOBS&&JOBS.items)||[];
  const kind=window.__jobKind||'offer';
  const isOffer=kind==='offer';
  const head=(v,label)=>`<button class="chip2${kind===v?' on':''}" data-jk="${v}">${esc(label)}</button>`;
  return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('jobsTitle')}</p>
  <p class="hintline">${t('jobsSub')}</p>
  <div class="safety" style="background:#f6f8fb;border-color:#dfe6ee;color:#334">${t('jobsHonest')}</div>
  <div class="chips2">${head('offer',t('jobsOffer'))}${head('need',t('jobsNeed'))}</div>
  <form id="jobForm" class="join">
    <label>${t('jobsTrade')}<select name="trade" class="sel">${SPECIALTIES.map(x=>`<option value="${esc(x)}">${esc(spName(x))}</option>`).join('')}</select></label>
    ${isOffer?'':`<label>${t('reqPlace')}<select name="place" class="sel"><option value="apt">${t('reqApt')}</option><option value="villa">${t('reqVilla')}</option><option value="shop">${t('reqShop')}</option></select></label>`}
    <label>${t('techGov')}<select name="country" class="sel">${COUNTRIES.map(([code,ar,en])=>`<option value="${code}">${esc(LANG==='ar'?ar:en)}</option>`).join('')}</select></label>
    <label>${t('techArea')}<input name="region" required placeholder="${esc(t('techArea'))}"></label>
    <label>${t('jobsScope')}<textarea name="scope" rows="3" required></textarea></label>
    <label>${t('techPhone')}<input name="contact" required></label>
    <label class="consent"><input type="checkbox" name="consent" required> ${t('techConsent')}</label>
    <button type="submit" class="primary">${t('jobsSend')}</button>
    <p class="hintline" id="jobMsg"></p>
    <div id="jobOut" style="display:none">
      <textarea id="jobText" rows="7" style="width:100%"></textarea>
      <p><button type="button" class="primary" id="jobCopy">${t('reqCopy')}</button>
      <a class="tag" id="jobWa" href="#" target="_blank" rel="noopener noreferrer">${t('reqWa')}</a></p>
    </div>
  </form>
  <h2 class="sect-h">${t('jobsTitle')}</h2>
  ${items.length?items.map(it=>`<article class="card"><h3>${esc(it.trade||'')} · ${esc(it.city||'')}</h3>
     <p class="meta">${esc(countryName(it.country))} · ${esc(it.kind==='offer'?t('jobsOffer'):t('jobsNeed'))}</p>
     ${it.scope?`<p class="line">${esc(it.scope)}</p>`:''}</article>`).join(''):`<div class="empty">${t('jobsEmpty')}</div>`}`;
}
function viewTrades(){
  const secs=tradesWithRows();
  if(!secs.length) return `<p class="crumb"><a href="#/">${T('home')}</a></p><div class="empty">${tradesEmpty()}</div>`;
  return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('tradesTitle')}</p>
   <div class="grid">${secs.map(sec=>`<a class="tile" href="#/trade/${encodeURIComponent(sec.id)}"><b>${esc(tradeTitle(sec))}</b><span>${t('codesN')((TRADES.rows||[]).filter(r=>r.t===sec.id).length)}</span></a>`).join('')}</div>`;
}
function viewTrade(id){
  const sec=(TRADES.sections||[]).find(x=>x.id===id);
  const rows=(TRADES.rows||[]).filter(r=>r.t===id);
  if(rows.length&&LANG!=='ar'&&LANG!=='en'&&TRADES._tr!==LANG){ tradesTr().then(()=>{ if(TRADES._tr===LANG) route(); }); }
  if(!rows.length) return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/trades">${t('tradesTitle')}</a></p><div class="empty">${tradesEmpty()}</div>`;
  return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/trades">${t('tradesTitle')}</a> › ${esc(tradeTitle(sec))}</p>
   <p class="hintline">${t('tradesSub')}</p>
   ${rows.map(r=>`<article class="card">
     <h3><span class="code">${esc(r.c||'')}</span> ${esc(r.n||'')}</h3>
     ${r.b?`<p class="meta">${esc(r.b)}</p>`:''}
     <p class="line"><b>${t('meaning')}:</b> ${esc(r.m||'')}</p>
     <p class="line"><b>${t('cause')}:</b> ${isMissing(r.k)?`<span class="muted">${t('notInSource')}</span>`:esc(r.k)}</p>
     <p class="line"><b>${t('fix')}:</b> ${esc(r.f||'')}</p>
     <p class="src"><b>${t('source')}:</b> ${r.u?`<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.s||r.u)}</a>`:esc(r.s||'—')}</p>
   </article>`).join('')}`;
}
function viewComp(){
 try{ return viewCompInner(); }
 catch(e){ return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('compTitle')}</p><div class="empty">مشكلة في عرض الضواغط: ${esc(e.message)}</div>`; }
}
function viewCompInner(){
  const items=(COMP&&COMP.items)||[];
  const loose=v=>norm(v).replace(/[\s\-_\/.]/g,'');
  const q=loose(COMP_Q||'');
  const all=items.filter(x=>(!COMP_HP||x.hp===COMP_HP)&&(!COMP_REF||x.refrigerant===COMP_REF)&&
     (!q||loose(x.model).includes(q)||loose(x.brand).includes(q)||loose(x.code||'').includes(q)));
  const LIMIT=60;
  const rows=all.slice(0,LIMIT);
  const hps=(COMP.hps||[]);
  const refs=(COMP.refrigerants||[]);
  return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('compTitle')}</p>
   <p class="hintline">${t('compSub')}</p>
   <form id="compForm" class="search"><div class="field">
     <input id="compQ" type="search" placeholder="اكتب كود الضاغط — مثل GL45 أو QD91H" value="${esc(COMP_Q||'')}">
     <button type="submit">${t('compSearch')}</button></div></form>
   <div class="chips2"><button class="chip2${!COMP_HP?' on':''}" data-hp="">${t('compHp')}: ${t('compAll')}</button>
     ${hps.map(h=>`<button class="chip2${COMP_HP===h?' on':''}" data-hp="${esc(h)}">${esc(h)} HP</button>`).join('')}</div>
   <div class="chips2"><button class="chip2${!COMP_REF?' on':''}" data-ref="">${t('compRef')}: ${t('compAll')}</button>
     ${refs.map(r=>`<button class="chip2${COMP_REF===r?' on':''}" data-ref="${esc(r)}">${esc(r)}</button>`).join('')}</div>
   ${rows.length? `<h2 class="sect-h">${t('results')(rows.length)}</h2><div class="results">${rows.map(x=>`
     ${(!x.hp && !x.disp && !x.btu && !x.w23 && !x.rla)
       ? `<article class="card">
       <h3>${esc(x.model)} <span class="badge b-user">${esc(x.brand)}</span></h3>
       <p class="line muted">موديل من جدول البدائل — البيانات التفصيلية مش في الكتالوج.</p>
       ${(x.alt&&x.alt.length)?`<p class="line"><b>بدائل تركب مكانه:</b> <span dir="ltr">${x.alt.slice(0,8).map(esc).join(' · ')}</span></p>`:''}
       <p class="src"><b>${t('compSource')}:</b> ${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.src)}</a>`:esc(x.src||'—')}</p>
     </article>`
       : `<article class="card">
       <h3><span class="code">${esc(x.hp? x.hp+' HP' : '—')}</span> ${esc(x.model)} <span class="badge b-user">${esc(x.brand)}</span></h3>
       <p class="meta"><span dir="ltr">${esc(x.refrigerant||'')}</span>${x.app?' · '+esc(x.app):''}${x.volt?' · <span dir="ltr">'+esc(x.volt)+' '+esc(x.freq||'')+'</span>':''}</p>
       <p class="line"><b>${t('compBtu')}:</b> <span dir="ltr">${(typeof x.btu==='number')?Math.round(x.btu).toLocaleString('en-US')+' BTU':t('compNotStated')}</span></p>
       <p class="line"><b>W -23C:</b> <span dir="ltr">${(typeof x.w23==='number')?Math.round(x.w23)+' W':t('compNotStated')}</span></p>
       <p class="line"><b>W -5C:</b> <span dir="ltr">${(typeof x.w5==='number')?Math.round(x.w5)+' W':t('compNotStated')}</span></p>
       <p class="line"><b>W +7.2C:</b> <span dir="ltr">${(typeof x.w72==='number')?Math.round(x.w72)+' W':t('compNotStated')}</span></p>
       <p class="line"><b>${t('compDisp')}:</b> <span dir="ltr">${x.disp?x.disp+' cm³':t('compNotStated')}</span></p>
       <p class="line"><b>RLA:</b> <span dir="ltr">${x.rla?x.rla+' A':t('compNotStated')}</span></p>
       ${x.hp?'' : `<p class="line muted">${t('compHp')}: ${t('compNotStated')}</p>`}
       ${(x.alt&&x.alt.length)?`<p class="line"><b>بدائل تركب مكانه:</b> <span dir="ltr">${x.alt.slice(0,8).map(esc).join(' · ')}</span></p>`:''}
       <p class="src"><b>${t('compSource')}:</b> ${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.src)}</a>`:esc(x.src||'—')}${x.pages?' · ص '+esc(x.pages):''}</p>
     </article>`}`).join('')}</div>`
     : `<div class="empty">${t('compEmpty')}</div>`}
   <p class="hintline">${t('compModelsNote')}</p>`;
}
function progKey(slug){ return 'course:'+slug; }
function progGet(slug){ try{ return JSON.parse(localStorage.getItem(progKey(slug))||'[]'); }catch(e){ return []; } }
function progSet(slug,arr){ localStorage.setItem(progKey(slug),JSON.stringify(arr)); }
function viewCourses(){
  const cs=(COURSES&&COURSES.courses)||[];
  return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('courseTitle')}</p>
   <p class="hintline">${t('courseSub')}</p>
   <div class="grid">${cs.map(c=>{
     const done=progGet(c.slug).length;
     const pct=c.lessons.length?Math.round(done/c.lessons.length*100):0;
     return `<a class="tile" href="#/course/${encodeURIComponent(c.slug)}"><b>${esc(c.title)}</b>
       <span>${c.lessons.length} ${t('courseLessons')}${done?` · ${done} ${t('courseProgress')} (${pct}%)`:''}</span></a>`;
   }).join('')}</div>
   <p class="hintline">${t('courseNote')}</p>`;
}
function viewCourse(slug){
  const c=((COURSES&&COURSES.courses)||[]).find(x=>x.slug===slug);
  if(!c) return `<div class="empty">${t('courseEmpty')}</div>`;
  const done=progGet(slug);
  const pct=c.lessons.length?Math.round(done.length/c.lessons.length*100):0;
  return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/courses">${t('courseTitle')}</a> › ${esc(c.title)}</p>
   <h2 class="sect-h">${esc(c.title)} — ${c.lessons.length} ${t('courseLessons')}</h2>
   <div class="prog"><div class="progbar" style="width:${pct}%"></div></div>
   <p class="hintline">${done.length} / ${c.lessons.length} ${t('courseProgress')}</p>
   <div id="lessonList"></div>
   <p class="hintline"><button class="chip2" id="moreLessons">${t('courseMore')}</button></p>`;
}
function renderLessons(slug, from, count){
  const c=((COURSES&&COURSES.courses)||[]).find(x=>x.slug===slug);
  const box=document.getElementById('lessonList');
  const done=progGet(slug);
  const slice=c.lessons.slice(from, from+count);
  slice.forEach(l=>{
    const isDone=done.includes(l.vid);
    const el=document.createElement('article'); el.className='card lesson';
    el.innerHTML=`<h3><span class="code">${l.n}</span> ${esc(l.title)}</h3>
      <p class="meta">${esc(l.brand||'')} · ${l.dur?l.dur+'s':''} · ${esc(l.pub||'')}</p>
      <div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(l.vid)}" loading="lazy"
        title="${esc(l.title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
      ${l.cause?`<p class="line"><b>${t('courseWhat')}:</b> ${esc(l.cause)}</p>`:''}
      ${l.fix?`<div class="line"><b>${t('courseHow')}:</b> ${steps(l.fix)}</div>`:''}
      <div class="cardfoot"><button class="chip2 done${isDone?' on':''}" data-vid="${esc(l.vid)}">${isDone?'✓ ':''}${t('courseDone')}</button></div>`;
    el.querySelector('[data-vid]').onclick=e=>{
      const arr=progGet(slug); const i=arr.indexOf(l.vid);
      if(i>=0) arr.splice(i,1); else arr.push(l.vid);
      progSet(slug,arr); route();
    };
    box.appendChild(el);
  });
}
function viewList(kind){
  const i=idx(); const src=kind==='brands'?i.byBrand:i.byApp;
  const items=Object.entries(src).sort((a,b)=>b[1].length-a[1].length);
  const tile=(k,rs)=>`<a class="tile" href="#/${kind==='brands'?'brand':'appliance'}/${encodeURIComponent(k)}">
     <b>${esc(kind==='brands'?k:appName(k))}</b><span>${kind==='brands'?brandLabel(k,new Set(rs.map(r=>r.c.toUpperCase())).size):t('codesN')(new Set(rs.map(r=>r.c.toUpperCase())).size)}</span></a>`;
  if(kind==='brands'){
    // brands that have fault rows but no codes still belong in this list
    const fb=(META&&META.fault_brand)||{};
    const have=new Set(items.map(([k])=>k.toLowerCase()));
    const extra=Object.keys(fb).filter(b=>!have.has(b.toLowerCase())).sort((a,b)=>fb[b]-fb[a]);
    const extraHtml=extra.map(b=>`<a class="tile" href="#/brand/${encodeURIComponent(b)}"><b>${esc(b)}</b><span>${brandLabel(b,0)}</span></a>`).join('');
    return `<h2 class="sect-h">${t('allBrands')}</h2><div class="grid">${items.map(([k,rs])=>tile(k,rs)).join('')}${extraHtml}</div>`;
  }
  // appliances grouped by domain; only domains that have rows are shown
  const doms=(DOMAINS&&DOMAINS.domains)||[];
  const used=new Set();
  let html=`<h2 class="sect-h">${t('allApps')}</h2>`;
  doms.forEach(d=>{
    const apps=d.apps.filter(a=>i.byApp[a]);
    if(!apps.length) return;
    apps.forEach(a=>used.add(a));
    const rows=apps.reduce((n,a)=>n+i.byApp[a].length,0);
    html+=`<h3 class="sect-h">${esc(LANG==='ar'?d.ar:d.en)} <span class="muted">· ${rows}</span></h3>
      <div class="grid">${apps.sort((x,y)=>i.byApp[y].length-i.byApp[x].length).map(a=>tile(a,i.byApp[a])).join('')}</div>`;
  });
  const rest=items.filter(([k])=>!used.has(k));
  if(rest.length) html+=`<h3 class="sect-h">${LANG==='ar'?'أخرى':'Other'}</h3><div class="grid">${rest.map(([k,rs])=>tile(k,rs)).join('')}</div>`;
  return html;
}
/* ===== العناية والتشغيل / أفضل الموديلات — كل سطر لازم يكون له مصدر مكتوب ===== */
const CARE_LV={'1':'مستوى 1 — دليل الشركة المصنعة','2':'مستوى 2 — دعم رسمي من الشركة المصنعة','3':'مستوى 3 — ملخّص تحريري'};
function careSrc(x){
  const lv=CARE_LV[String(x.level||'').charAt(0)]||(x.level?esc(x.level):'');
  const link=x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.source||x.url)}</a>`:esc(x.source||'');
  const pg=x.pages?` · صفحة ${esc(x.pages)}`:'';
  return `<p class="src">المصدر: ${link}${pg}${lv?' · '+esc(lv):''}</p>`;
}
function carePick(appFilter,brandFilter){
  const C=CARE||{}; const items=[],howto=[],models=[];
  (C.care||[]).forEach(g=>{
    if(appFilter && g.app!==appFilter) return;
    if(brandFilter && g.brand!=='*' && g.brand!==brandFilter) return;
    (g.items||[]).forEach(it=>items.push(Object.assign({},it,{app:g.app,brand:g.brand})));
  });
  (C.howto||[]).forEach(h=>{
    if(appFilter && h.app!==appFilter) return;
    if(brandFilter && h.brand!=='*' && h.brand!==brandFilter) return;
    howto.push(h);
  });
  (C.models||[]).forEach(m=>{
    if(appFilter && m.app!==appFilter) return;
    if(brandFilter && m.brand!==brandFilter) return;
    models.push(m);
  });
  return {items,howto,models};
}
function careSection(appFilter,brandFilter){
  const p=carePick(appFilter,brandFilter); const items=p.items,howto=p.howto,models=p.models;
  if(!items.length && !howto.length && !models.length) return '';
  let h=`<h2 class="sect-h">${LANG==='ar'?'العناية والتشغيل':'Care and operation'}</h2>`;
  h+=`<p class="hintline">${LANG==='ar'
    ?'كل حاجة هنا متاخدة من دليل أو ورقة بيانات الشركة المصنعة، ومكتوب تحت كل بند المصدر ورقم الصفحة ومستوى التوثيق. اللي ملوش مصدر مش موجود.'
    :'Every item here comes from a manufacturer manual or datasheet, with its source, page and documentation level printed under it. Anything unsourced is left out.'}</p>`;
  howto.forEach(x=>{
    h+=`<div class="card carecard"><h3>${esc(x.title)}</h3>
      <p class="hintline">${esc(x.brand==='*'?(LANG==='ar'?'كل الماركات':'all brands'):x.brand)} · ${esc(appName(x.app))}</p>
      <ol class="line">${(x.steps||[]).map(st=>`<li>${esc(st)}</li>`).join('')}</ol>${careSrc(x)}</div>`;
  });
  if(items.length){
    h+=`<h3 class="sect-h">${LANG==='ar'?'الصيانة الدورية والاستخدام الصح':'Periodic maintenance and correct use'}</h3>`;
    items.forEach(x=>{
      h+=`<details class="card carecard"><summary><b>${esc(x.title)}</b>${x.brand&&x.brand!=='*'?` <span class="tag">${esc(x.brand)}</span>`:''}</summary>
        ${x.what?`<p class="line">${esc(x.what)}</p>`:''}
        <ol class="line">${(x.how||[]).map(st=>`<li>${esc(st)}</li>`).join('')}</ol>
        ${x.note?`<p class="hintline">${esc(x.note)}</p>`:''}${careSrc(x)}</details>`;
    });
  }
  if(models.length){
    h+=`<h3 class="sect-h">${LANG==='ar'?'أفضل الموديلات':'Best models'}</h3>`;
    models.forEach(m=>{
      h+=`<div class="card carecard"><h3>${esc(m.model)}</h3>
        <p class="line">${esc(m.why||'')}</p>
        ${m.specs?`<ul class="line">${Object.entries(m.specs).map(([k,v])=>`<li>${esc(k)}: ${esc(v)}</li>`).join('')}</ul>`:''}
        ${(m.pros&&m.pros.length)?`<p class="line"><b>${LANG==='ar'?'مميزات':'Pros'}:</b> ${esc(m.pros.join(' · '))}</p>`:''}
        ${(m.cons&&m.cons.length)?`<p class="line"><b>${LANG==='ar'?'عيوب':'Cons'}:</b> ${esc(m.cons.join(' · '))}</p>`:''}
        ${careSrc({level:m.level,source:m.source,url:m.url})}</div>`;
    });
  }
  return h;
}
function viewGroup(kind,key){
  const i=idx(); const rows=kind==='brand'?i.byBrand[key]:i.byApp[key];
  if(!rows) return `<div class="empty">${t('none')}</div>`;
  const groups={};
  rows.forEach(r=>{ const g=kind==='brand'?r.a:r.b; (groups[g]=groups[g]||[]).push(r); });
  const order=Object.entries(groups).sort((a,b)=>b[1].length-a[1].length);
  return `<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/${kind==='brand'?'brands':'appliances'}">${kind==='brand'?t('byBrand'):t('byApp')}</a> › ${esc(kind==='brand'?key:appName(key))}</p>
   <h2 class="sect-h">${esc(kind==='brand'?key:appName(key))} — ${t('codesN')(new Set(rows.map(r=>r.c.toUpperCase())).size)}</h2>
   ${kind==='appliance'?careSection(key,null):careSection(null,key)}
   ${/^zanussi$/i.test(key.trim())?`<p class="hintline"><a href="#/zanussi">أدلة غسالات Zanussi — أكواد الأعطال</a></p>`:''}
   ${/^ariston$/i.test(key.trim())?`<p class="hintline"><a href="#/ariston">أدلة غسالات Ariston — استكشاف المشاكل</a></p>`:''}
   ${/elaraby|العربي/i.test(key.trim())?`<p class="hintline"><a href="#/elaraby">أكواد أعطال تكييف العربي (Free Stand) — من النشرة الفنية</a></p>`:''}
   ${(kind==='appliance'&&/ثلاج|براد/.test(key))?`<p class="hintline">شوف كمان: <a href="#/diag">وضع الأعطال (أكواد الخدمة)</a> · <a href="#/signs">أعطال من إشارات اللمبات</a>${/غسال|washer/.test(key)?' · <a href="#/testmode">وضع الاختبار (Test Mode)</a>':''}</p>`:''}
   ${(kind==='appliance'&&/تكييف/.test(key))?`<p class="hintline">شوف كمان: <a href="#/signs">أعطال من إشارات اللمبات</a> · <a href="#/comp">قاعدة الضواغط والبدائل</a></p>`:''}
   ${(kind==='appliance'&&/غسالة/.test(key))?`<p class="hintline">شوف كمان: <a href="#/courses">الكورسات</a> · <a href="#/tech">الفنيين</a></p>`:''}
   ${order.map(([g,rs])=>`<h3 class="sect-h">${esc(kind==='brand'?appName(g):g)} — ${t('codesN')(new Set(rs.map(r=>r.c.toUpperCase())).size)}</h3>
     <div class="results" data-group="1"></div>`).join('')}`;
}
function fillGroup(container,kind,key){
  const i=idx(); const rows=(kind==='brand'?i.byBrand[key]:i.byApp[key]||[]).filter(visible);
  const groups={}; rows.forEach(r=>{const g=kind==='brand'?r.a:r.b;(groups[g]=groups[g]||[]).push(r);});
  const order=Object.entries(groups).sort((a,b)=>b[1].length-a[1].length).filter(([,rs])=>rs.filter(visible).length);
  const boxes=container.querySelectorAll('[data-group]');
  order.forEach(([,rs],n)=>{ if(!boxes[n]) return;
    const seen=new Set();
    rs.forEach(r=>{ const kk=r.c.toUpperCase()+r.m; if(seen.has(kk))return; seen.add(kk); boxes[n].appendChild(card(r)); });
  });
}
function viewGuides(){
  const cards=[
    {h:'#/testmode',t:'وضع الاختبار (Test Mode)',d:'خطوات الدخول، وكل زرار بيعمل إيه، وأكواد كل موديل — غسالات Hoover / Sharp / Tornado / Toshiba.'},
    {h:'#/diag',t:'وضع الأعطال — ثلاجات Sharp',d:'74 كود خدمة بأوصافها ونقاط الفحص، لكل عائلة موديلات.'},
    {h:'#/signs',t:'أعطال من إشارات اللمبات',d:'أعطال من غير كود: إشارة لمبات الوحدة الداخلية (CME/HME و LHE/NHE).'},
    {h:'#/zanussi',t:'Zanussi — أدلة الغسالات',d:'ZWH 8100 E و ZWN 8120 E (أكواد E40/E10/E20 ورمز 7.10) و ZWF 650 E (مصباح الزر 5) + خطوات صيانة.'},
    {h:'#/ariston',t:'Ariston — أدلة الغسالات',d:'ARSL 85: 9 مشاكل من جدول استكشاف المشاكل وحلها.'},
    {h:'#/elaraby',t:'العربي — أكواد أعطال التكييف',d:'13 كود Free Stand مع عدد ومضات لمبة التشغيل وأسباب الفحص.'},
  ];
  return `<p class="crumb"><a href="#/">${T('home')}</a> › أدلة الأجهزة</p>
  <h2 class="sect-h">أدلة الأجهزة وأكواد الأعطال</h2>
  <p class="hintline">كل دليل مربوط بمصدره ومستوى توثيقه. اللي مش موثق مكتوب إنه مش موثق.</p>
  <div class="grid">${cards.map(c=>`<a class="tile" href="${c.h}"><b>${esc(c.t)}</b><span>${esc(c.d)}</span></a>`).join('')}</div>`;
}
function viewZan(){ return guideView(ZAN||{}); }
function viewAri(){ return guideView(ARI||{}); }
function guideView(D){
  const ms=D.models||[];
  const crumb=`<p class="crumb"><a href="#/">${T('home')}</a> › <a href="#/brand/${encodeURIComponent(D.brand||'')}">${esc(D.brand||'')}</a> › أدلة الغسالات</p>`;
  if(!ms.length) return crumb+`<div class="empty">${t('none')}</div>`;
  return crumb+`<h2 class="sect-h">${esc(D.title||'Zanussi — أدلة الغسالات')}</h2>
    <p class="hintline">${esc(D.note||'')}</p>
    ${ms.map(m=>`<div class="card carecard">
      <h3>${esc(D.brand||'')} ${esc(m.model)}${m.rpm&&m.rpm!=='—'?` — ${esc(m.rpm)} لفة`:''}</h3>
      <p class="line"><b>إشارة العطل:</b> ${esc(m.indicator_note||'')}</p>
      ${(m.codes&&m.codes.length&&m.display)?`<table class="line" style="width:100%;border-collapse:collapse;margin:6px 0">
        <thead><tr><th style="text-align:right;border-bottom:1px solid #dde;padding:4px">الكود</th><th style="text-align:right;border-bottom:1px solid #dde;padding:4px">المعنى</th></tr></thead>
        <tbody>${m.codes.map(c=>`<tr><td style="border-bottom:1px solid #eef;padding:4px;white-space:nowrap"><b>${esc(c.code)}</b></td><td style="border-bottom:1px solid #eef;padding:4px">${esc(c.desc)}</td></tr>`).join('')}</tbody></table>`:''}
      ${(m.problems||[]).map(p=>`<p class="line" style="margin-top:10px"><b>${esc(p.title)}</b>${p.code&&p.code!=='—'?` <span style="color:#a33">(${esc(p.code)})</span>`:''}</p>
        <ul class="line">${(p.causes||[]).map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`).join('')}
      <p class="src">المصدر: ${esc(m.file||'')} · ${esc(m.pages||'')}</p>
    </div>`).join('')}
    ${(D.howto||[]).map(h=>`<div class="card carecard"><h3>${esc(h.title)}</h3>
      ${h.models?`<p class="line"><b>الموديلات:</b> ${esc(h.models.join(' · '))}</p>`:''}
      <ol class="line">${(h.steps||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
      ${h.note?`<p class="hintline">${esc(h.note)}</p>`:''}
      <p class="src">المصدر: دليل المستخدم — ${esc(h.page||'')}</p></div>`).join('')}
    <p class="hintline">${esc(D.advice||'')}</p>
    <p class="src">مستوى التوثيق: ${esc(D.level||'')}</p>
    <p class="hintline">شوف كمان: <a href="#/testmode">وضع الاختبار (Test Mode)</a> · <a href="#/diag">وضع الأعطال (أكواد الخدمة)</a> · <a href="#/signs">أعطال من إشارات اللمبات</a></p>`;
}
function viewTestMode(){
  const D=TESTM||{}; const fams=D.families||[];
  const crumb=`<p class="crumb"><a href="#/">${T('home')}</a> › وضع الاختبار</p>`;
  if(!fams.length) return crumb+`<div class="empty">${t('none')}</div>`;
  const groups={}; fams.forEach(f=>{(groups[f.brand]=groups[f.brand]||[]).push(f);});
  return crumb+`<h2 class="sect-h">${esc(D.title||'وضع الاختبار')}</h2>
    <p class="hintline">${esc(D.note||'')}</p>
    ${Object.keys(groups).map(b=>`<h3 class="sect-h2">${esc(b)}</h3>`+groups[b].map(f=>`<div class="card carecard">
      <h3>${esc(f.brand)} ${esc(f.models.join(' · '))}</h3>
      ${f.app?`<p class="line"><b>النوع:</b> ${esc(f.app)}</p>`:''}
      <p class="line"><b>خطوات الدخول على وضع الاختبار:</b></p>
      <ol class="line">${(f.steps||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
      ${(f.images||[]).map(im=>`<figure style="margin:10px 0"><img src="${esc(im.src)}" alt="${esc(im.cap||'')}" loading="lazy" style="max-width:100%;height:auto;border:1px solid #e3eaee;border-radius:8px;background:#fff"><figcaption class="src" style="margin-top:4px">${esc(im.cap||'')}</figcaption></figure>`).join('')}
      ${(f.tests&&f.tests.length)?`<p class="line"><b>كل زرار بيعمل إيه:</b></p>
      <ul class="line">${f.tests.map(x=>`<li><b>${esc(x.name)}</b> — ${esc(x.action)}</li>`).join('')}</ul>`:''}
      ${(f.codes&&f.codes.length)?(()=>{const hc=f.codes.some(c=>c.check&&c.check!=='—');const cols=f.cols||(hc?['الكود','وصف العطل','نقاط الفحص']:['الكود','وصف العطل']);return `<p class="line"><b>أكواد العطل اللى تظهر فى وضع الاختبار:</b></p>
      <table class="line" style="width:100%;border-collapse:collapse;margin-top:6px">
        <thead><tr>${cols.map(h=>`<th style="text-align:right;border-bottom:1px solid #dde;padding:4px">${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${f.codes.map(c=>`<tr><td style="border-bottom:1px solid #eef;padding:4px;white-space:nowrap">${esc(c.code||'—')}</td><td style="border-bottom:1px solid #eef;padding:4px">${esc(c.desc||'')}</td>${cols.length>2?`<td style="border-bottom:1px solid #eef;padding:4px">${esc(c.check||'—')}</td>`:''}</tr>`).join('')}</tbody>
      </table>`;})():''}
      <p class="line"><b>الخروج من الوضع:</b> ${esc(f.exit||'مش مذكور فى المصدر.')}</p>
      <p class="src">المصدر: ${esc(f.src||'')}</p>
    </div>`).join('')).join('')}
    <p class="src">مستوى التوثيق: ${esc(D.level||'')}</p>
    <p class="hintline">شوف كمان: <a href="#/diag">وضع الأعطال (أكواد الخدمة)</a> · <a href="#/zanussi">أدلة غسالات Zanussi</a></p>`;
}
function viewDiag(){ return diagBody(DIAG||{}); }
function viewElar(){ return diagBody(ELAR||{}); }
function diagBody(D){
  const fams=D.families||[];
  const crumb=`<p class="crumb"><a href="#/">${T('home')}</a> › وضع الأعطال</p>`;
  if(!fams.length) return crumb+`<div class="empty">${t('none')}</div>`;
  return crumb+`<h2 class="sect-h">${esc(D.title||'وضع الأعطال')}</h2>
    <p class="hintline">${esc(D.note||'')}</p>
    ${fams.map(f=>`<div class="card carecard">
      <h3>${esc(D.brand)} ${esc(f.family)} — ${esc(f.models)}${f.suffix?' '+esc(f.suffix):''}</h3>
      <p class="line"><b>طريقة الدخول على وضع الأعطال:</b></p>
      <ol class="line">${(f.steps||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
      <table class="line" style="width:100%;border-collapse:collapse;margin-top:8px">
        <thead><tr><th style="text-align:right;border-bottom:1px solid #dde">الكود</th><th style="text-align:right;border-bottom:1px solid #dde">وصف العطل</th><th style="text-align:right;border-bottom:1px solid #dde">نقاط الفحص</th></tr></thead>
        <tbody>${(f.codes||[]).map(c=>`<tr><td style="border-bottom:1px solid #eef;padding:4px">${esc(c.code||'—')}</td><td style="border-bottom:1px solid #eef;padding:4px">${esc(c.desc)}</td><td style="border-bottom:1px solid #eef;padding:4px">${esc(c.check||'')}</td></tr>`).join('')}</tbody>
      </table>
    </div>`).join('')}
    <p class="src">المصدر: ${esc(D.source||'')} · مستوى التوثيق: ${esc(D.level||'')}</p>`;
}
function viewSigns(){
  const it=(SIGNS&&SIGNS.items)||[];
  const lg=(SIGNS&&SIGNS.legend)||{};
  const crumb=`<p class="crumb"><a href="#/">${T('home')}</a> › أعطال من إشارات اللمبات</p>`;
  if(!it.length) return crumb+`<div class="empty">${t('none')}</div>`;
  const fams={}; it.forEach(x=>{(fams[x.family]=fams[x.family]||[]).push(x);});
  return crumb+`<h2 class="sect-h">أعطال من إشارات اللمبات</h2>
   <p class="hintline">دي أعطال من غير كود: الجهاز بيعرّفك عليها من لمبات الوحدة الداخلية. دليل اللمبات: ${Object.entries(lg).map(([k,v])=>`<b>${esc(k)}</b> = ${esc(v)}`).join(' · ')}</p>
   ${Object.entries(fams).map(([f,rows])=>`<h3 class="sect-h">${esc(f)}</h3>`+rows.map(x=>`
     <details class="card carecard"><summary><b>${esc(x.title)}</b></summary>
       <p class="line"><b>الإشارة:</b> ${esc(x.signal)}</p>
       <p class="line"><b>سبب العطل:</b> ${esc(x.cause)}</p>
       <p class="line"><b>الفحص:</b></p><ol class="line">${(x.checks||[]).map(c=>`<li>${esc(c)}</li>`).join('')}</ol>
       <p class="line"><b>طريقة الإصلاح:</b> ${(x.fix||[]).map(esc).join(' · ')}</p>
       <p class="line"><b>لو إنت صاحب الجهاز:</b> ${esc(x.owner||'')}</p>
       <p class="line"><b>لو إنت فني:</b> ${esc(x.tech||'')}</p>
       ${x.img?`<figure style="margin:8px 0"><img src="${esc(x.img)}" alt="${esc(x.imgcap||'')}" loading="lazy" style="max-width:100%;height:auto;border:1px solid #e3eaee;border-radius:8px;background:#fff"><figcaption class="src" style="margin-top:4px">${esc(x.imgcap||'')}</figcaption></figure>`:''}
       ${careSrc({level:x.level,source:x.source,url:x.url,pages:x.pages})}
     </details>`).join('')).join('')}`;
}
function viewTopics(){
  const m=TOPICS.maintenance||[], s=TOPICS.stains||[];
  return `<p class="crumb"><a href="#/">${T('home')}</a> › ${t('byTopic')}</p>
  <h2 class="sect-h">${t('maint')}</h2>
  <div class="grid">${m.map(x=>`<a class="tile" href="#/topic/m/${x.id}"><b>${esc(x.title)}</b><span>${esc(appName(x.app||''))}</span></a>`).join('')}</div>
  <h2 class="sect-h">${t('stains')}</h2>
  <div class="grid">${s.map(x=>`<a class="tile" href="#/topic/s/${x.id}"><b>${esc(x.title)}</b><span></span></a>`).join('')}</div>`;
}
function viewTopic(kind,id){
  const list=kind==='m'?(TOPICS.maintenance||[]):(TOPICS.stains||[]);
  const x=list.find(y=>y.id===id);
  if(!x) return `<div class="empty">${t('none')}</div>`;
  if(kind==='m'){
    return `<p class="crumb"><a href="#/topics">${t('byTopic')}</a> › ${esc(x.title)}</p>
      <h2 class="sect-h">${esc(x.title)}</h2>
      ${x.what?`<p class="line">${esc(x.what)}</p>`:''}
      ${x.note?`<p class="hintline">${esc(x.note)}</p>`:''}
      <ol class="line">${(x.how||[]).map(h=>`<li>${esc(h)}</li>`).join('')}</ol>`;
  }
  return `<p class="crumb"><a href="#/topics">${t('byTopic')}</a> › ${esc(x.title)}</p>
    <h2 class="sect-h">${esc(x.title)}</h2>
    <p class="line"><b>${t('fix')}:</b> ${esc(x.removes)}</p>
    ${x.avoid?`<p class="line"><b>⚠</b> ${esc(x.avoid)}</p>`:''}
    ${x.setting?`<p class="line">${esc(x.setting)}</p>`:''}`;
}
function renderRoleBar(){
  const box=document.getElementById('roleBar');
  if(!box) return;
  const mk=(v,label)=>`<button class="chip2${ROLE===v?' on':''}" data-role="${v}">${label}</button>`;
  box.innerHTML=`<span class="shlabel">${t('roleLabel')}:</span>`
    + mk('all',t('roleAll')) + mk('owner',t('roleOwner')) + mk('tech',t('roleTech'))
    + (ROLE==='owner'?`<span class="muted" style="margin-inline-start:6px">${t('roleFiltered')}</span>`:'');
  box.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{ ROLE=b.dataset.role; localStorage.setItem('role',ROLE); renderRoleBar(); route(); });
}
function ensureComp(cb){
  if(COMP&&COMP.items) return cb();
  if(COMP_LOADING){ setTimeout(()=>ensureComp(cb),150); return; }
  COMP_LOADING=true;
  fetch('data/compressors.json').then(r=>r.json()).then(d=>{COMP=d;COMP_LOADING=false;cb();})
    .catch(()=>{COMP={items:[]};COMP_LOADING=false;cb();});
}

function devSections(){ return (DEVICES&&DEVICES.sections)||[]; }
function devRows(sec){ return ((DEVICES&&DEVICES.rows)||[]).filter(r=>r.sec===sec); }
/* a device row translated into the current language, falling back to the Arabic row */
function devT(r){
  if(!r) return r;
  const m=(DEV_L10N&&r.id)?DEV_L10N[r.id]:null;
  if(!m) return r;
  return Object.assign({},r,{sym:m.sym||r.sym,cause:m.cause||r.cause,steps:(m.steps&&m.steps.length)?m.steps:r.steps});
}
function devSectionName(id){
  const m=DEV_L10N&&DEV_L10N._sections&&DEV_L10N._sections[id]; if(m) return m;
  const s=devSections().find(x=>x.id===id); return s?(LANG==='en'?s.en:s.ar):id;
}
function devName(d){ const m=DEV_L10N&&DEV_L10N._devices&&DEV_L10N._devices[d]; return m||d; }
function viewDevIndex(){
  const rows=devSections().map(sec=>{
    const n=devRows(sec.id).length;
    return `<a class="tile" href="#/dev/${encodeURIComponent(sec.id)}"><b>${esc(sec.ar)}</b><span>${t('codesN')(n)}</span></a>`;
  }).join('');
  return `<h2 class="sect-h">${esc(t('devTitle'))}</h2><div class="grid">${rows}</div>`;
}
/* Care rows (kind:'care') are a separate kind of content from faults: the same device
   shows its faults first, then a clearly labelled cleaning/care group underneath. */
const CARE_LABEL={ar:'تنضيف وصيانة',en:'Cleaning and care',es:'Limpieza y cuidado',tr:'Temizlik ve bakım',hi:'सफ़ाई और देखभाल',ur:'صفائی اور دیکھ بھال'};
function careLabel(){ return CARE_LABEL[LANG]||CARE_LABEL.en; }
function devCard(raw){
  const r=devT(raw);
  return `<article class="card devcard" data-dev="${esc(r.dev)}" data-id="${esc(r.id)}" data-sym="${esc(r.sym)}">
        <h3>${esc(r.sym)}</h3>
        <p class="meta">${esc(r.brand||'')}${r.dev_en?' · '+esc(r.dev_en):''}</p>
        <p class="line"><b>${esc(t('cause'))}:</b> ${esc(r.cause||'')}</p>
        <div class="cardfoot"><span class="tag">${esc(t('openCode'))}</span></div>
      </article>`;
}
function viewDevSection(sec){
  const rs=devRows(sec);
  if(!rs.length) return `<div class="empty">${esc(t('devEmpty'))}</div>`;
  const byDev={};
  rs.forEach(r=>{ (byDev[r.dev]=byDev[r.dev]||[]).push(r); });
  let out=`<h2 class="sect-h">${esc(devSectionName(sec))}</h2>`;
  Object.keys(byDev).forEach(dev=>{
    const arr=byDev[dev];
    const faults=arr.filter(r=>(r.kind||'fault')!=='care');
    const care=arr.filter(r=>r.kind==='care');
    out+=`<h3 class="sect-h">${esc(devName(dev))}</h3>`;
    if(faults.length) out+=`<div class="results">`+faults.map(devCard).join('')+`</div>`;
    if(care.length) out+=`<h4 class="sect-h">${esc(careLabel())}</h4><div class="results">`+care.map(devCard).join('')+`</div>`;
  });
  return out;
}
function openDev(r){
  r=devT(r);
  const body=`<h2>${esc(devName(r.dev))} — ${esc(r.brand||'')}</h2>
    <p class="meta">${esc(devSectionName(r.sec))}</p>
    <h3>${esc(t('symptom'))}</h3><p>${esc(r.sym)}</p>
    ${r.cause?`<h3>${esc(t('cause'))}</h3><p>${esc(r.cause)}</p>`:''}
    <h3>${esc(t('fix'))}</h3><ol class="steps">${(r.steps||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
    ${r.level?`<p class="meta">${esc(r.level)}</p>`:''}
    <p class="src" style="font-size:13px">${esc(t('source'))}: <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.src)}</a></p>`;
  document.getElementById('sheetBody').innerHTML=body;
  document.getElementById('sheet').classList.remove('hidden');
}


function bestCats(){ return (BEST&&BEST.categories)||[]; }
function viewBest(){
  const cs=bestCats();
  if(!cs.length) return `<div class="empty">${esc(t('devEmpty'))}</div>`;
  const y=(BEST&&BEST.year)||'';
  const mk=(BEST&&BEST.market)||{};
  const cur=mk.symbol||mk.currency||'';
  let out=`<h2 class="sect-h">${esc(t('bestTitle'))} ${esc(y)}</h2>
    <p class="hintline">${esc(mk.label||'')} · ${esc(cur)} · ${esc(t('bestUpdated'))} ${esc((BEST&&BEST.generated)||'')}</p>`;
  cs.forEach(c=>{
    const items=(c.items||[]).slice().sort((a,b)=>a.price-b.price);
    const top=items.slice(0,3);
    out+=`<h3 class="sect-h">${esc(c.ar)}</h3><div class="advlist">`+
      top.map(i=>`<div class="advrow"><span>${esc(i.brand)} — ${esc((i.title||'').slice(0,60))}</span><b>${Math.round(i.price).toLocaleString('en-US')} ${esc(cur)}</b></div>`).join('')+
      `</div><p class="hintline"><a href="/best/${encodeURIComponent(y)}/${encodeURIComponent(c.id)}/" target="_blank" rel="noopener">${esc(t('bestAll'))} →</a></p>`;
  });
  return out;
}

function route(){
  const h=location.hash.replace(/^#/,'')||'/';
  const parts=h.split('/').filter(Boolean).map(decodeURIComponent);
  const view=document.getElementById('view');
  if(!DATA_READY && parts.length && parts[0]!=='code'){
    view.innerHTML='<div class="empty">'+t('loadingData')+'</div>';
    whenRows(route);
    return;
  }
  document.querySelectorAll('#tabs a').forEach(a=>{
    const tb=a.dataset.tab;
    const on=(tb==='home'&&parts.length===0)||(tb===parts[0])||(tb==='brands'&&parts[0]==='brand')||(tb==='appliances'&&parts[0]==='appliance')||(tb==='topics'&&parts[0]==='topic')||(tb==='tech'&&parts[0]==='tech')||(tb==='comp'&&parts[0]==='comp')||(tb==='courses'&&(parts[0]==='courses'||parts[0]==='course'));
    a.classList.toggle('on',on);
  });
  const q=new URLSearchParams(location.search);
  if(parts[0]==='code'||parts[0]==='symptom'){
    view.innerHTML=viewSearch(parts[0], parts[1]||'');
    const inp=view.querySelector('input'); if(inp){ inp.value=parts[1]||''; inp.focus(); }
    view.querySelector('form').onsubmit=e=>{e.preventDefault();const v=view.querySelector('input').value.trim(); location.hash=`#/${parts[0]}/${encodeURIComponent(v)}`;};
    if(parts[1]){ const res=view.querySelector('#res');
      const rows=(parts[0]==='code'?searchCode(parts[1]):searchSymptom(parts[1]).rows).filter(visible);
      rows.forEach(r=>res.appendChild(card(r)));
    }
    view.querySelectorAll('.sugg button').forEach(b=>b.onclick=()=>{ location.hash=`#/symptom/${encodeURIComponent(b.dataset.say)}`; });
  } else if(parts[0]==='brands'||parts[0]==='appliances'){
    view.innerHTML=viewList(parts[0]);
  } else if(parts[0]==='brand'||parts[0]==='appliance'){
    view.innerHTML=viewGroup(parts[0],parts[1]);
    fillGroup(view,parts[0],parts[1]);
  } else if(parts[0]==='c'&&parts.length>=4){
    view.innerHTML=viewCodePage(parts[1],parts[2],parts[3]);
    const row=((DATA&&DATA.rows)||[]).find(r=>r.b===parts[1]&&r.a===parts[2]&&r.c.toUpperCase()===parts[3].toUpperCase());
    if(row) wireShare(view,row);
  } else if(parts[0]==='advertise'){
    view.innerHTML=viewAdvertise();
    const f=view.querySelector('#advForm');
    f.onsubmit=e=>{
      e.preventDefault();
      if(!f.consent.checked){ view.querySelector('#advMsg').textContent=t('techNoConsent'); return; }
      if(navigator.onLine===false){ view.querySelector('#advMsg').textContent=t('offlineMsg'); }
      const slotLabel=({top:t('advTop'),section:t('advInSection'),home:t('advHome')})[f.slot.value]||f.slot.value;
      const durLabel=({week:t('advWeek'),month:t('advMonth'),quarter:t('advQuarter')})[f.dur.value]||f.dur.value;
      const body=[t('advCompany')+': '+f.company.value, t('reqPlace')+': '+slotLabel, t('advDur')+': '+durLabel,
        t('techPhone')+': '+f.contact.value, t('techNote')+': '+(f.note.value||'-'), t('techConsent')+' ✓'].join('\n');
      location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(t('advTitle')+' — '+f.company.value)+'&body='+encodeURIComponent(body);
      const out=view.querySelector('#advOut'); out.style.display='block';
      view.querySelector('#advText').value=body;
      view.querySelector('#advWa').href='https://wa.me/?text='+encodeURIComponent(body);
      view.querySelector('#advCopy').onclick=()=>{ const ta=view.querySelector('#advText'); ta.select(); try{document.execCommand('copy');}catch(err){} view.querySelector('#advMsg').textContent=t('reqDone'); };
      view.querySelector('#advMsg').textContent=t('reqDone');
    };
  } else if(parts[0]==='request'){
    view.innerHTML=viewRequest();
    const f=view.querySelector('#reqForm');
    f.onsubmit=e=>{
      e.preventDefault();
      if(!f.consent.checked){ view.querySelector('#reqMsg').textContent=t('techNoConsent'); return; }
      if(navigator.onLine===false){ view.querySelector('#reqMsg').textContent=t('offlineMsg'); }
      const place={apt:t('reqApt'),villa:t('reqVilla'),shop:t('reqShop')}[f.place.value]||f.place.value;
      const body=[t('reqWhat')+': '+spName(f.what.value), t('reqPlace')+': '+place,
        t('techGov')+': '+countryName(f.country.value)+' ('+f.country.value+')',
        t('techArea')+': '+f.region.value, t('techPhone')+': '+f.phone.value,
        t('techNote')+': '+(f.note.value||'-'), t('techConsent')+' ✓'].join('\n');
      location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(t('reqTitle')+' — '+countryName(f.country.value))+'&body='+encodeURIComponent(body);
      const out=view.querySelector('#reqOut'); out.style.display='block';
      view.querySelector('#reqText').value=body;
      view.querySelector('#reqWa').href='https://wa.me/?text='+encodeURIComponent(body);
      view.querySelector('#reqCopy').onclick=()=>{ const ta=view.querySelector('#reqText'); ta.select(); try{document.execCommand('copy');}catch(err){} view.querySelector('#reqMsg').textContent=t('reqDone'); };
      view.querySelector('#reqMsg').textContent=t('reqDone');
    };
  } else if(parts[0]==='tech'&&parts[1]==='join'){
    view.innerHTML=viewTechJoin();
    const f=view.querySelector('#joinForm');
    f.onsubmit=e=>{
      e.preventDefault();
      if(!f.consent.checked){ view.querySelector('#joinMsg').textContent=t('techNoConsent'); return; }
      const body=[t('techName')+': '+f.name.value, t('techSpecialty')+': '+f.specialty.value,
        t('techGov')+': '+countryName(f.country.value)+' ('+f.country.value+')', t('techArea')+': '+f.region.value,
        t('techPhone')+': '+f.phone.value, t('techNote')+': '+(f.note.value||'-'),
        t('techConsent')+' ✓'].join('\n');
      location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(t('techJoinSubject'))+'&body='+encodeURIComponent(body);
      view.querySelector('#joinMsg').textContent=(LANG==='ar'?'اتفتح برنامج الإيميل — ابعت الرسالة وهنراجع الطلب ونضيفك بعد التحقق.':'Your mail app opened — send it and we will verify and add you.');
    };
  } else if(parts[0]==='tech'){
    view.innerHTML=viewTechSearch();
    view.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{FILTER_SP=b.dataset.sp||null;route();});
    const cs=view.querySelector('#countrySel'); if(cs) cs.onchange=()=>{FILTER_COUNTRY=cs.value||null;route();};
    const ri=view.querySelector('#regionInp');
    if(ri){ let tm=null; ri.oninput=()=>{ clearTimeout(tm); const v=ri.value; tm=setTimeout(()=>{FILTER_REGION=v||null; const pos=ri.selectionStart; route(); const again=document.getElementById('regionInp'); if(again){ again.focus(); again.setSelectionRange(pos,pos);} },350); }; }
  } else if(parts[0]==='courses'){
    view.innerHTML=viewCourses();
  } else if(parts[0]==='course'&&parts[1]){
    view.innerHTML=viewCourse(parts[1]);
    let shown=0;
    const step=20;
    const add=()=>{ const before=shown; renderLessons(parts[1], shown, step); shown+=step;
      const btn=document.getElementById('moreLessons');
      if(btn){ btn.style.display = shown >= (((COURSES.courses.find(x=>x.slug===parts[1])||{}).lessons||[]).length) ? 'none':'inline-block'; } };
    add();
    const btn=document.getElementById('moreLessons'); if(btn) btn.onclick=add;
  } else if(parts[0]==='best'){
    view.innerHTML=viewBest();
  } else if(parts[0]==='dev'){
    if(parts[1]){
      view.innerHTML=viewDevSection(parts[1]);
      view.querySelectorAll('.devcard').forEach(el=>{
        const dev=el.dataset.dev, sym=el.dataset.sym;
        const row=devRows(parts[1]).find(r=>(el.dataset.id&&r.id===el.dataset.id)||(r.dev===dev&&r.sym===sym));
        if(row) el.onclick=()=>openDev(row);
      });
    } else {
      view.innerHTML=viewDevIndex();
    }
  } else if(parts[0]==='prevent'&&parts[1]){
    view.innerHTML=viewPreventTopic(parts[1]);
  } else if(parts[0]==='prevent'){
    view.innerHTML=viewPrevent();
  } else if(parts[0]==='jobs'){
    view.innerHTML=viewJobs();
    view.querySelectorAll('[data-jk]').forEach(b=>b.onclick=()=>{ window.__jobKind=b.dataset.jk; route(); });
    const f=view.querySelector('#jobForm');
    f.onsubmit=e=>{
      e.preventDefault();
      if(!f.consent.checked){ view.querySelector('#jobMsg').textContent=t('techNoConsent'); return; }
      if(navigator.onLine===false){ view.querySelector('#jobMsg').textContent=t('offlineMsg'); }
      const place=f.place?({apt:t('reqApt'),villa:t('reqVilla'),shop:t('reqShop')})[f.place.value]:null;
      const body=[t('jobsTitle')+': '+(window.__jobKind==='offer'?t('jobsOffer'):t('jobsNeed')),
        t('jobsTrade')+': '+spName(f.trade.value),
        place?(t('reqPlace')+': '+place):'',
        t('techGov')+': '+countryName(f.country.value)+' ('+f.country.value+')',
        t('techArea')+': '+f.region.value,
        t('jobsScope')+': '+f.scope.value,
        t('techPhone')+': '+f.contact.value,
        t('techConsent')+' ✓'].filter(Boolean).join('\n');
      location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(t('jobsTitle')+' — '+countryName(f.country.value))+'&body='+encodeURIComponent(body);
      const out=view.querySelector('#jobOut'); out.style.display='block';
      view.querySelector('#jobText').value=body;
      view.querySelector('#jobWa').href='https://wa.me/?text='+encodeURIComponent(body);
      view.querySelector('#jobCopy').onclick=()=>{ const ta=view.querySelector('#jobText'); ta.select(); try{document.execCommand('copy');}catch(err){} view.querySelector('#jobMsg').textContent=t('reqDone'); };
      view.querySelector('#jobMsg').textContent=t('reqDone');
    };
  } else if(parts[0]==='trades'){
    view.innerHTML=viewTrades();
  } else if(parts[0]==='trade'&&parts[1]){
    view.innerHTML=viewTrade(parts[1]);
  } else if(parts[0]==='comp'){
    if(!(COMP&&COMP.items)){ view.innerHTML='<div class="empty">بيتم تحميل جدول الضواغط…</div>'; renderRoleBar(); ensureComp(()=>route()); return; }
    view.innerHTML=viewComp();
    view.querySelectorAll('[data-hp]').forEach(b=>b.onclick=()=>{COMP_HP=b.dataset.hp||null;route();});
    view.querySelectorAll('[data-ref]').forEach(b=>b.onclick=()=>{COMP_REF=b.dataset.ref||null;route();});
    const f=view.querySelector('#compForm');
    f.onsubmit=e=>{e.preventDefault();COMP_Q=view.querySelector('#compQ').value.trim();route();};
  } else if(parts[0]==='ariston'){
    view.innerHTML=viewAri();
  } else if(parts[0]==='zanussi'){
    view.innerHTML=viewZan();
  } else if(parts[0]==='guides'){
    view.innerHTML=viewGuides();
  } else if(parts[0]==='testmode'){
    view.innerHTML=viewTestMode();
  } else if(parts[0]==='elaraby'){
    view.innerHTML=viewElar();
  } else if(parts[0]==='diag'){
    view.innerHTML=viewDiag();
  } else if(parts[0]==='signs'){
    view.innerHTML=viewSigns();
  } else if(parts[0]==='topics'){
    view.innerHTML=viewTopics();
  } else if(parts[0]==='topic'){
    view.innerHTML=viewTopic(parts[1],parts[2]);
  } else {
    view.innerHTML=viewHome();
    view.querySelector('#sc').onsubmit=e=>{e.preventDefault();const v=view.querySelector('#scq').value.trim(); if(v) location.hash=`#/code/${encodeURIComponent(v)}`;};
    view.querySelector('#ss').onsubmit=e=>{e.preventDefault();const v=view.querySelector('#ssq').value.trim(); if(v) location.hash=`#/symptom/${encodeURIComponent(v)}`;};
  }
  renderRoleBar();
  const cmt=view.querySelector('#cmt');
  if(cmt&&!STORE_BUILD){
    let tries=0;
    const boot=()=>{
      if(!cmt.isConnected) return;
      if(window.__mountComments){ window.__mountComments(cmt, cmt.dataset.key); return; }
      if(tries++<40) setTimeout(boot,150);
    };
    boot();
  }
  window.scrollTo(0,0);
}
/* ---------- phased boot: the shell and the home screen paint first, data follows ----------
   Before this, one Promise.all held the first paint until data/index.json (503KB) and 16
   other files were all in. Now: meta.json (1.4KB compressed) paints the shell and home,
   idx.json (about 15KB) makes code search work, and the rows plus every other file load
   after the paint, each re-rendering the view once it is in. */
let DATA_READY=false, CODE_IDX=null, DATA_WAIT=[];
let DEVICES=null, BEST=null, DEV_L10N=null;
const EMPTY_DATA={
  topics:{maintenance:[],stains:[]}, techs:{items:[]}, courses:{courses:[]}, domains:{domains:[]},
  care:{care:[],howto:[],models:[]}, signs:{items:[]}, diag:{families:[]}, testm:{families:[]},
  zan:{models:[]}, ari:{models:[]}, elar:{families:[]}, trades:{sections:[],rows:[]},
  prevent:{topics:[],guides:[]}, jobs:{items:[]}, devices:{sections:[],rows:[]}, best:{categories:[]}
};
function whenRows(cb){ if(DATA_READY){ try{cb();}catch(e){} } else DATA_WAIT.push(cb); }
function rowsReady(){ DATA_READY=true; const w=DATA_WAIT; DATA_WAIT=[]; w.forEach(f=>{try{f();}catch(e){}}); }
function placeholders(){
  TOPICS=EMPTY_DATA.topics; TECHS=EMPTY_DATA.techs; COURSES=EMPTY_DATA.courses; DOMAINS=EMPTY_DATA.domains;
  CARE=EMPTY_DATA.care; SIGNS=EMPTY_DATA.signs; DIAG=EMPTY_DATA.diag; TESTM=EMPTY_DATA.testm;
  ZAN=EMPTY_DATA.zan; ARI=EMPTY_DATA.ari; ELAR=EMPTY_DATA.elar; TRADES=EMPTY_DATA.trades;
  PREVENT=EMPTY_DATA.prevent; JOBS=EMPTY_DATA.jobs; DEVICES=EMPTY_DATA.devices; BEST=EMPTY_DATA.best;
}
function lazyRow(e){
  const b=(CODE_IDX.b||[])[e[2]]||'', a=(CODE_IDX.a||[])[e[3]]||'';
  return {i:e[1],c:String(e[0]).toUpperCase(),b:b,ba:((META&&META.brands_ar||{})[b]||b),a:a,j:'',m:'',k:'',f:'',_lazy:true};
}
function softRoute(){ const h=location.hash||''; const searching=h.indexOf('#/code')===0||h.indexOf('#/symptom')===0; const ae=document.activeElement; if(!searching && ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return; route(); }
function loadLater(){
  const one=(url,set)=>{ fetch(url).then(r=>r.json()).then(j=>{ if(j){ set(j); softRoute(); } }).catch(()=>{}); };
  one('data/topics.json',j=>{TOPICS=j;});
  one('data/technicians.json',j=>{TECHS=j;});
  one('data/courses.json',j=>{COURSES=j;});
  one('data/domains.json',j=>{DOMAINS=j;});
  one('data/care.json',j=>{CARE=j;});
  one('data/signs.json',j=>{SIGNS=j;});
  one('data/diag.json',j=>{DIAG=j;});
  one('data/testmode.json',j=>{TESTM=j;});
  one('data/zanussi.json',j=>{ZAN=j;});
  one('data/ariston.json',j=>{ARI=j;});
  one('data/elaraby.json',j=>{ELAR=j;});
  one('data/trades.json',j=>{TRADES=j;});
  one('data/prevent.json',j=>{PREVENT=j;});
  one('data/jobs.json',j=>{JOBS=j;});
  one('data/devices.json',j=>{DEVICES=j;});
  if(LANG!=='ar') one('data/dev/'+LANG+'.json',j=>{DEV_L10N=j;});
  one('data/bestof.json',j=>{BEST=j;});
}
function afterPaint(){
  fetch('data/idx.json').then(r=>r.json()).then(j=>{ CODE_IDX=j; if(location.hash.indexOf('#/code')===0) softRoute(); }).catch(()=>{});
  fetch('data/index.json').then(r=>r.json()).then(ix=>{
    DATA.rows=ix.map(a=>({i:a[0],c:a[1],b:a[2],ba:((META.brands_ar||{})[a[2]]||a[2]),a:a[3],j:a[4],m:a[5],k:'',f:'',_lazy:true}));
    DATA._i=null; rowsReady(); softRoute();
  }).catch(()=>{ rowsReady(); softRoute(); });
  loadLater();
}
fetch('data/meta.json').then(r=>r.json()).catch(()=>({rows:0,brands:[],appliances:[],codes:0,brands_ar:{}}))
 .then(m=>{
   META=m||{};
   DATA={rows:[],brands:META.brands||[],appliances:META.appliances||[],codes:META.codes||0};
   placeholders();
   try{ applyLang(); }catch(e){}
   setTimeout(afterPaint,60);
 });
/* مفيش أوفلاين: بنشيل أي service worker قديم بدل ما نسجّل واحد جديد */
if('serviceWorker' in navigator) window.addEventListener('load',()=>{
  try{
    navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister())).catch(()=>{});
    if(window.caches&&caches.keys) caches.keys().then(ks=>ks.forEach(k=>caches.delete(k))).catch(()=>{});
  }catch(e){}
});
window.addEventListener('hashchange',route);
/* a visitor arriving from the blog search box lands on ?q= and should see the search run,
   not the home screen: a short token is treated as a code, anything else as a symptom phrase */
(function(){
  try{
    const q=(new URLSearchParams(location.search).get('q')||'').trim();
    if(!q) return;
    if(location.hash && location.hash!=='#/' && location.hash!=='#' && location.hash!=='') return;
    const looksCode=/^[a-z0-9][a-z0-9\-:._]{0,7}$/i.test(q) && q.indexOf(' ')===-1;
    location.replace('#/'+(looksCode?'code':'symptom')+'/'+encodeURIComponent(q));
  }catch(e){}
})();
// perf probe: only runs with ?perf=1 (used for load-testing the index)
if(new URLSearchParams(location.search).get('perf')){
  setTimeout(()=>{
    const nav=performance.getEntriesByType('navigation')[0]||{};
    const res=performance.getEntriesByType('resource').filter(r=>r.name.includes('index.json')||r.name.includes('meta.json'));
    const bytes=res.reduce((n,r)=>n+(r.transferSize||0),0);
    let acc=0;
    const t0=performance.now();
    for(let k=0;k<500;k++){ acc+=searchSymptom('مش بتعصر').rows.length; }
    const t1=performance.now();
    for(let k=0;k<500;k++){ acc+=searchCode('OE').length; }
    const t3=performance.now();
    document.title='PERF rows='+(META?META.rows:0)+' idxKB='+Math.round(bytes/1024)+
      ' dcl='+Math.round(nav.domContentLoadedEventEnd||0)+
      ' sym500='+Math.round(t1-t0)+'ms code500='+Math.round(t3-t1)+'ms acc='+acc;
  }, 1500);
}
