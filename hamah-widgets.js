/* ============================================================
   hamah-widgets.js — جمعية هامة (متجر زد hamh.sa)
   ملف واحد يبني: (1) صندوق «كلمات من أهل الخير» (2) «آخر التبرعات» صندوق في الرئيسية + إشعار في الداخلية
   الاستدعاء من لوحة زد → الإعدادات → الأكواد المخصصة (قبل </body>):
   <script src="https://cdn.jsdelivr.net/gh/Hamah11/hamah-widgets@main/hamah-widgets.js" defer></script>
   بعد أي تعديل في GitHub: افتح https://purge.jsdelivr.net/gh/Hamah11/hamah-widgets@main/hamah-widgets.js مرة واحدة لتحديث النسخة.
   ============================================================ */
/* HM-GEO-BLOCK 2026-12-06: زوار مصر واليمن يرون رسالة بدل المتجر (مراجعة موديل أعلى، ملف 240). للإيقاف: احذف هذه الكتلة أو ارجع للـcommit السابق 2a6a5e4b. */
(function(){try{
var p=location.pathname,h=location.hash||'';
if(/^\/(?:[a-z]{2}\/)?(?:checkout|payment|cart|auth|order-completed|orders|o|account-[a-z-]+|thank[a-z-]*)(?:\/|$)/i.test(p))return;
if(h.indexOf('#receipt=')===0||h.indexOf('#hadiya')===0)return;
var K='hmCC';
function show(){
if(document.getElementById('hm-geo-block'))return;
var s=document.createElement('style');
s.textContent='html.hm-geo,html.hm-geo body{overflow:hidden!important}html.hm-geo body>*:not(#hm-geo-block){display:none!important}';
(document.head||document.documentElement).appendChild(s);
document.documentElement.classList.add('hm-geo');
var d=document.createElement('div');d.id='hm-geo-block';d.setAttribute('role','alert');
d.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:inherit;direction:rtl';
var a=document.createElement('div');a.textContent='جمعية هامة لخدمة الحجاج والمعتمرين';a.style.cssText='font-size:15px;color:#666;margin-bottom:10px';
var t=document.createElement('div');t.textContent='عذراً، المتجر غير متاح حالياً';t.style.cssText='font-size:24px;font-weight:600;color:#0F6E56';
d.appendChild(a);d.appendChild(t);
document.body.appendChild(d);
}
function apply(c){if(c==='EG'||c==='YE'){if(document.body)show();else document.addEventListener('DOMContentLoaded',show);}}
var c=null;try{c=sessionStorage.getItem(K);}catch(e){}
if(c){apply(c);return;}
var x=new XMLHttpRequest();
x.open('GET','/cdn-cgi/trace',true);
x.timeout=8000;
x.onload=function(){if(x.status!==200)return;var m=/(?:^|\n)loc=([A-Z]{2})(?:\n|$)/.exec(x.responseText||'');if(m){try{sessionStorage.setItem(K,m[1]);}catch(e){}apply(m[1]);}};
x.send();
}catch(e){}})();
/* HM-FAVICON-LARGE 2026-11-27: زد تحفظ أيقونة المتجر 32px فقط فتظهر باهتة في قوقل؛ نضيف رابط أيقونة 512px شفافة (نفس ألوان الشعار) أول <head> ونوجّه روابط icon إليها (أيقونة الآيفون تبقى كما هي). للتراجع: احذف هذا السطر أو ارجع للإصدار السابق. */
(function(){try{var U='https://cdn.jsdelivr.net/gh/Hamah11/hamah-widgets@2516ec5b4ff4d8f4d6dda4b1800efb287c2c3eee/img/favicon-512.png',d=document,h=d.head;if(!h||h.querySelector('link[data-hamah-icon]'))return;h.querySelectorAll('link[rel~="icon"]').forEach(function(l){l.href=U;});var n=d.createElement('link');n.rel='icon';n.type='image/png';n.setAttribute('sizes','512x512');n.href=U;n.setAttribute('data-hamah-icon','1');h.insertBefore(n,h.firstChild);}catch(e){}})();
/* HM-BLOGS-REDIRECT 2026-11-16: صفحة /blogs (قائمة المقالات) فارغة، فتُحوَّل إلى الرئيسية. صفحات /blogs/<اسم> لا تتأثر. */
(function(){try{if(/^\/(ar\/)?blogs\/?$/.test(location.pathname))location.replace('/');}catch(e){}})();
(function () {
  'use strict';

  /* ===================== الإعدادات (عدّل هنا فقط) ===================== */
  var CFG = {
    orgName: 'جمعية هامة',
    color: '#1b8a7d',                 // اللون الأساسي للمتجر
    font: '"Tajawal","Cairo","Segoe UI",Tahoma,sans-serif',

    /* --- صندوق التقييمات --- */
    reviewsEnabled: true,
    reviewsTitle: 'كلمات من أهل الخير',
    reviewsTarget: 'footer',          // يُدرج الصندوق قبل هذا العنصر (CSS selector). غيّره إن احتجت مكاناً آخر
    reviewsLink: '',                  // فارغ = لا يظهر زر «المزيد من التقييمات» (الصندوق يبقى ظاهراً دائماً)
    reviewsPerWeek: 12,
    reviewsAutoMs: 4000,
    /* --- التقييمات المعتمدة من لوحة زد تظهر تلقائيا أول الصندوق (02e) --- */
    reviewsLive: true,                // false = إيقاف القراءة من زد (يبقى الصندوق بآراء القالب فقط)
    reviewsApi: '/api/v1/reviews/products/{id}/page/1',   // رابط عام بلا مفتاح، الصفحة 1 لكل فرصة
    reviewsProductsApi: '/api/v1/products',                // قائمة الفرص (للاسم والرابط)
    reviewProducts: [                 // احتياط: فرص الجمعية، تدمج مع قائمة المتجر بلا تكرار (الاسم والرابط من المتجر نفسه)
      { id: '62678171-3eb3-4e05-a6cc-d8a3c3b77168', slug: 'iftar-haram', name: 'فط\u0651ر صائم\u064Bا بالحرم' },
      { id: 'a14be9ee-2fec-4421-a429-e1e25f7a979b', slug: 'three-goods', name: 'ثلاثية الإحسان لضيوف الرحمن' },
      { id: '5fe539cf-adaa-4ccc-bec1-9ca744e6bede', slug: 'water-pilgrims', name: 'اسق\u0650 ضيوف الرحمن' },
      { id: '5988b9d4-f3fc-4918-8ddb-7b79aa7ccd6c', slug: 'umrah-badal-share', name: 'عمرة البدل' },
      { id: '0eeb6759-0720-423a-b050-f510667945da', slug: 'water-cooler', name: 'بر\u0651ادة الجمعة' },
      { id: 'ee1406d3-6af2-4295-9517-b44bf21d0cb9', slug: 'wheelchair', name: 'توفير عربة لضيوف الرحمن' },
      { id: '998953ed-47d4-4bb6-b80b-c9708510c09d', slug: 'mushaf', name: 'ور\u0650\u0651ث مصحف\u064Bا باسمك' },
      { id: 'aff7738a-1b15-4899-b507-b49a37c15864', slug: 'umrah', name: 'كفالة معتمر | ساهم في خدمة ضيوف الرحمن' }
    ],
    reviewsMinStars: 1,               // أقل نجوم تظهر (1 = كل التقييمات المعتمدة تظهر)
    reviewsMax: 12,                   // أقصى عدد للتقييمات الحقيقية فقط
    reviewsCacheMin: 10,              // مدة الحفظ في المتصفح (دقائق) قبل إعادة الجلب
    reviewsStaleMaxMin: 60,           // أقدم محفوظ يعرض عند فشل الجلب (دقائق)
    reviewsTimeoutMs: 6000,
    reviewsTextMax: 220,
    reviewsKeepEthar: true,           // آراء القالب اليدوية تبقى بعد التقييمات الحقيقية
    reviewsShowDate: false,           // true = يظهر تاريخ التقييم (الآراء اليدوية بلا تاريخ)
    reviewsShowProject: true,         // سطر «في مشروع …»
    reviewsKey: 'hamah_reviews_v1',   // مفتاح الحفظ في المتصفح (خاص بهامة)
    starsColor: '#F5B301',            // hex من 6 خانات، وإلا الذهبي
    reviewsFilter: false,             // false = لا حجب لأي تقييم معتمد بسبب نصه. true = يُفعّل حجب الروابط والبريد والجوال وقائمة reviewsBlock (الكود موجود)
    reviewsBlock: [],                 // كلمات ممنوعة (تعمل فقط مع reviewsFilter:true)، مقارنة بالكلمة الكاملة بعد التطبيع. لا تضع كلمة قد تكون اسم عائلة
    /* مصدر التقييمات من قسم «آراء العملاء» في قالب إيثار (تُعبّأ من لوحة زد).
       المحدّدات مأخوذة من صفحة hamh.sa الحيّة. اتركها فارغة لتعطيل هذا المصدر. */
    ethar: {
      section: '.type_testimonials',
      item:    '.quote_col',
      name:    '.quote_author',
      text:    '.quote_content p'
    },
    REVIEWS: [
      // تقييمات حقيقية فقط. مثال:
      // { name: "", stars: 5, text: "نص التقييم كما كتبه المتبرع", date: "2026-11-08" },
      { name: "همس", stars: 5, text: "ورث لي ولجدتي (الله يرحمها ) وأمي وأبي اريد فقط الدعاء .", pn: 'ور\u0650\u0651ث مصحف\u064Bا باسمك', ps: 'mushaf' },
      { name: "هيفاء", stars: 5, text: "دعواتكم لي ربي يبارك في عيالي واشوفهم في اعلى المناصب ويحقق احلامي", pn: 'كفالة معتمر', ps: 'umrah' },
      { name: "Soad", stars: 5, text: "صدقه جاريه عني وعن أبي وأمي واخواني واخواتي متوفين وعن موتانا وموتى المسلمين أجمعين يارب العالمين🤲", pn: 'اسق\u0650 ضيوف الرحمن', ps: 'water-pilgrims' },
      { name: "فاطمة", stars: 5, text: "دعواتكم لي بتوفيق وتيسر فاطمه", pn: 'اسق\u0650 ضيوف الرحمن', ps: 'water-pilgrims' },
      { name: "أحلام", stars: 5, text: "اللهم اشف اختي وعافها وطهر جسدها وجعل هذا الصدقه في ميزان نواف ابوفيصل السلمي الي قيام الساعه", pn: 'اسق\u0650 ضيوف الرحمن', ps: 'water-pilgrims' },
      { name: "Reem", stars: 5, text: "يارب تقبلها مني ومن ابوي واشفيه ورد ضالتي يارب واجمعني بها عاجلا غير اجل يارب اردد علي ضالتي يارب اردد علي ضالتي", pn: 'اسق\u0650 ضيوف الرحمن', ps: 'water-pilgrims' }, /* بدل نسخة إيثار التي بلا مشروع */
      { name: "مها", stars: 5, text: "عن أبو مساعد وابناءه", pn: 'ور\u0650\u0651ث مصحف\u064Bا باسمك', ps: 'mushaf' }, /* طلب 503590213 */
    ],

    /* --- آخر التبرعات --- */
    donationsEnabled: true,
    dataUrl: 'https://script.google.com/macros/s/AKfycbwIjJZfZR6aH4QJFXUDBhK7hssXYWRUiUbqFHzzc3EB1lYST8-ha9yBIaGByhCufzrF/exec',
    donationsTarget: 'after-reviews', // 'after-reviews' = مباشرة تحت صندوق التقييمات (أو قبل الفوتر إن لم يوجد)، أو CSS selector مثل 'footer'
    donateLink: '/products/umrah-badal-share',  // رابط زر «تبرّع الآن»
    homePaths: ['/'],
    skipPaths: ['/cart','/checkout','/payment','/thank','/orders','/account','/auth'],
    showName: false,                  // false = الكل يظهر «فاعل خير» (الأكثر أماناً). true = الاسم الأول إن وُجد
    hideAmount: false,
    show: 5, rotateMs: 3500, refreshMs: 60000,
    minAmount: 20, urgentWord: 'عاجل', timeMaxMin: 60,
    maxAgeHours: 72, fallback: true, fallbackDays: 90,
    toastFirst: 6000, toastEvery: 20000, toastStay: 6000, toastMax: 5,
    /* --- الإهداءات في الصندوق (من سكربت الإهداء، بلا أسماء: المشروع والمناسبة والوقت فقط) --- */
    giftFeedUrl: 'https://script.google.com/macros/s/AKfycbzhRIwPgUiUCsJ8GKARvrwhZsgpiL1jJTQjaSmbvhXpAegqRCA94CjUycXZci1uI61c/exec?a=feed',
    giftRefreshMs: 300000,
    // أسماء المناسبات بنفس ترتيب gift.js
    giftOcc: ['إهداء عام', 'مولود جديد', 'زواج', 'تخرّج', 'نجاح وتفوّق', 'وظيفة أو ترقية', 'منزل جديد', 'ختم القرآن', 'شكر وتقدير',
      'رمضان', 'عيد الفطر', 'عيد الأضحى', 'عشر ذي الحجة', 'حج أو عمرة', 'برّ الوالدين', 'صدقة عن متوفى', 'دعاء لمريض بالشفاء', 'الحمد لله على السلامة']
  };
  /* ===================================================================== */

  function esc(s){ return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
  function seeded(seed){ return function(){ seed=(seed*9301+49297)%233280; return seed/233280; }; }
  function shuffle(arr, rnd){ for(var i=arr.length-1;i>0;i--){ var j=Math.floor(rnd()*(i+1)); var t=arr[i]; arr[i]=arr[j]; arr[j]=t; } return arr; }
  function path(){ return location.pathname.replace(/\/+$/,'') || '/'; }
  function isHome(){ return CFG.homePaths.indexOf(path()) > -1; }
  function mount(target, node){ var t=document.querySelector(target); if(t && t.parentNode) t.parentNode.insertBefore(node, t); else document.body.appendChild(node); }

  /* ===================== CSS ===================== */
  var css = '\
.hm-reviews{--hm-main:'+CFG.color+';--hm-star:'+(/^#[0-9a-fA-F]{6}$/.test(CFG.starsColor)?CFG.starsColor:'#F5B301')+';font-family:'+CFG.font+';padding:48px 16px;background:#fff;overflow:hidden;direction:rtl}\
.hm-reviews *,.hm-live *,.hm-toast *{box-sizing:border-box}\
.hm-reviews h2{text-align:center;color:var(--hm-main);font-size:28px;margin:0 0 32px;font-weight:700}\
.hm-track-wrap{max-width:1240px;margin:0 auto;position:relative;overflow:hidden;padding:8px 8px 24px}\
.hm-track{display:flex;gap:24px;transition:transform .7s cubic-bezier(.4,0,.2,1)}\
.hm-card{flex:0 0 calc(25% - 18px);background:#fff;border-radius:16px;padding:26px 24px 22px;min-height:230px;box-shadow:0 4px 18px rgba(0,0,0,.06);border:1.5px solid transparent;display:flex;flex-direction:column;opacity:.9;transform:scale(.98);transition:all .5s}\
.hm-card.is-active{border-color:var(--hm-main);opacity:1;transform:scale(1)}\
.hm-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}\
.hm-stars{color:var(--hm-star);font-size:20px;letter-spacing:3px}.hm-stars .off{color:#ddd}\
.hm-quote{color:var(--hm-main);font-size:40px;line-height:.6;font-family:Georgia,serif;transform:scaleX(-1)}\
.hm-text{color:#333;font-size:15px;line-height:1.8;flex:1;font-style:italic}\
.hm-who{display:flex;align-items:center;gap:10px;margin-top:16px}\
.hm-proj{font-size:13px;line-height:1.6;color:#555;margin-top:12px}.hm-proj a{color:#2f3e46;font-weight:700;text-decoration:underline}\
.hm-avatar{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:20px;font-weight:700;overflow:hidden;flex:0 0 44px}.hm-avatar img{width:100%;height:100%;object-fit:cover;display:block}\
.hm-name{font-weight:700;color:#333;font-size:15px}.hm-date{color:#777;font-size:12px;margin-right:auto}\
.hm-dots{display:flex;justify-content:center;gap:10px;margin:28px 0 24px}\
.hm-dots button{width:12px!important;height:12px!important;min-width:0!important;min-height:0!important;max-height:12px!important;line-height:0!important;font-size:0!important;border-radius:50%!important;border:0!important;background:#cfcfcf!important;cursor:pointer;padding:0!important;margin:0!important;box-shadow:none!important;appearance:none;-webkit-appearance:none;flex:0 0 12px;display:block;transition:.3s}\
.hm-dots button.on{background:var(--hm-main)!important;transform:scale(1.15)}\
.hm-more{display:flex;justify-content:center}\
.hm-more a{display:inline-flex;align-items:center;justify-content:center;gap:10px;line-height:1;border:1.5px solid var(--hm-main);color:var(--hm-main);padding:15px 34px;border-radius:40px;text-decoration:none;font-size:17px;transition:.3s}\
.hm-more a:hover{background:var(--hm-main);color:#fff}\
.hm-empty{text-align:center;color:#777;padding:30px;font-size:16px}.hm-empty a{color:var(--hm-main);font-weight:700}\
@media(max-width:1024px){.hm-card{flex-basis:calc(50% - 12px)}}\
@media(max-width:600px){.hm-card{flex-basis:100%}.hm-card,.hm-card.is-active{transform:none}.hm-reviews h2{font-size:22px}}\
.hm-live{--c:'+CFG.color+';font-family:'+CFG.font+';max-width:1240px;margin:40px auto;padding:0 16px;direction:rtl}\
.hm-live-box{background:#f3faf8;border:1px solid #d6ebe6;border-radius:18px;padding:22px 24px;position:relative;overflow:hidden}\
.hm-live-head{display:flex;align-items:center;gap:10px;margin-bottom:16px}.hm-live-head h3{margin:0;color:var(--c);font-size:20px;font-weight:700}\
.hm-pulse{width:10px;height:10px;border-radius:50%;background:#2ecc71;position:relative}\
.hm-pulse::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid #2ecc71;animation:hmPulse 1.6s infinite}\
@keyframes hmPulse{0%{transform:scale(.5);opacity:1}100%{transform:scale(1.4);opacity:0}}\
.hm-live-list{display:flex;flex-direction:column;gap:10px;overflow:hidden}\
.hm-live-item{display:flex;align-items:center;gap:14px;background:#fff;border-radius:14px;padding:12px 16px;box-shadow:0 3px 12px rgba(0,0,0,.05);animation:hmIn .6s cubic-bezier(.2,.8,.2,1) both}\
@keyframes hmIn{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:none}}\
.hm-live-av{width:42px;height:42px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-size:18px;flex:0 0 42px}\
.hm-live-txt{flex:1;color:#333;font-size:15px;line-height:1.6}.hm-live-txt b{color:var(--c)}\
.hm-live-amt{font-weight:700;color:#222;font-size:17px;white-space:nowrap}.hm-live-time{color:#888;font-size:12px;white-space:nowrap;margin-right:8px}\
.hm-live-cta{text-align:center;margin-top:18px}\
.hm-live-cta a{display:inline-block;background:var(--c);color:#fff;text-decoration:none;padding:12px 32px;border-radius:40px;font-size:16px;transition:.3s}\
.hm-live-empty{color:#777;text-align:center;padding:30px 0;font-size:15px}\
@media(max-width:600px){.hm-live-item{flex-wrap:wrap}.hm-live-time{width:100%;margin:4px 0 0;text-align:left}}\
.hm-toast{position:fixed;bottom:24px;left:24px;z-index:99999;direction:rtl;font-family:'+CFG.font+';display:flex;align-items:center;gap:14px;background:#fff;border-radius:18px;padding:14px 23px 14px 34px;min-width:300px;max-width:min(420px,calc(100vw - 48px));box-shadow:0 10px 30px rgba(0,0,0,.14);overflow:hidden;transform:translateY(140%);opacity:0;transition:transform .55s cubic-bezier(.2,.9,.3,1.2),opacity .4s}\
.hm-toast.show{transform:none;opacity:1}\
.hm-gift-pulse{animation:hmGiftP 2.4s ease-in-out infinite}@keyframes hmGiftP{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}\
.hm-toast-ic{width:48px;height:48px;border-radius:50%;background:#e6f4f1;display:grid;place-items:center;font-size:22px;flex:0 0 48px}\
.hm-toast-body{flex:1;min-width:0}.hm-toast-t{color:#222;font-size:15px;line-height:1.5;font-weight:500}.hm-toast-t b{color:'+CFG.color+';font-weight:700}\
.hm-toast-s{color:#8a8a8a;font-size:12px;margin-top:3px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}\
.hm-toast-x{position:absolute;top:6px;left:8px;border:0;background:none;color:#bbb;font-size:16px;cursor:pointer;padding:2px 6px;line-height:1}\
.hm-toast-bar{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:inset -5px 0 0 '+CFG.color+';pointer-events:none;-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0);animation:hmBar linear forwards}\
.hm-av-gift{background:#FFF1E0!important}.hm-av-gift svg{width:62%;height:62%;display:block}\
@keyframes hmBar{from{-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)}to{-webkit-clip-path:inset(0 0 100% 0);clip-path:inset(0 0 100% 0)}}\
@media (prefers-reduced-motion:reduce){.hm-toast{transition:opacity .2s;transform:none}.hm-toast:not(.show){pointer-events:none}.hm-toast-bar{animation:none}}\
@media(max-width:600px){.hm-toast{left:12px;right:12px;bottom:12px;max-width:none;min-width:0}}';
  document.head.appendChild(el('style', null, css));

  /* ===================== 1) صندوق التقييمات ===================== */
  var AV_COLORS = [CFG.color, '#c9a24a', '#2f3e46'];
  function avatar(rv){
    var name = (rv.name || '').trim();
    if (rv.img) return '<span class="hm-avatar"><img src="'+esc(rv.img)+'" alt=""></span>';
    var first = name ? name.charAt(0) : '';
    var sum = 0; for (var i = 0; i < name.length; i++) sum += name.charCodeAt(i);
    var bg = AV_COLORS[sum % AV_COLORS.length];
    return '<span class="hm-avatar" style="background:'+bg+'">'+(first ? esc(first) : '🤲')+'</span>';
  }
  /* ---- التقييمات المعتمدة من لوحة زد (02e): قراءة، تنظيف، حجب، حفظ ---- */
  var HM_INV = /[\u00AD\u034F\u061Cᅟᅠ\u17B4\u17B5\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206Fㅤ\uFEFFﾠ]/g;
  var HM_STARS_FALLBACK = '#F5B301';
  function hmNum(v, d){ v = Number(v); return isFinite(v) && v > 0 ? v : d; }
  function hmIsArr(a){ return Object.prototype.toString.call(a) === '[object Array]'; }
  function hmClean(s){
    return String(s == null ? '' : s).replace(HM_INV, '').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').replace(/^ | $/g, '');
  }
  function hmDigits(s){
    return s.replace(/[٠-٩]/g, function(c){ return String(c.charCodeAt(0) - 0x660); })
            .replace(/[۰-۹]/g, function(c){ return String(c.charCodeAt(0) - 0x6F0); })
            .replace(/[０-９]/g, function(c){ return String(c.charCodeAt(0) - 0xFF10); });
  }
  /* توحيد الكتابة: حذف التشكيل والتطويل، توحيد الهمزات والياء والتاء المربوطة */
  function hmNorm(s){
    return hmDigits(String(s)).toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06EDـ]/g, '')
      .replace(/[آأإٱ]/g, 'ا')
      .replace(/[ىئی]/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ک/g, 'ك');
  }
  function hmWords(s){ return hmNorm(s).split(/[^a-z0-9ء-يٱ-ۓ]+/).filter(function(w){ return w; }); }
  var HM_BLOCK = null;
  function hmHasBlocked(s){
    if (!HM_BLOCK){
      HM_BLOCK = {};
      (hmIsArr(CFG.reviewsBlock) ? CFG.reviewsBlock : []).forEach(function(w){ var k = hmNorm(hmClean(w)); if (k) HM_BLOCK[k] = 1; });
    }
    return hmWords(s).some(function(w){ return HM_BLOCK[w] === 1; });
  }
  /* الاسم: أول كلمة فقط، وإلا «فاعل خير» (ترجع '') */
  function hmName(raw){
    var s = hmClean(raw); if (!s) return '';
    var n = hmNorm(s);
    if (/[0-9@.:\/\\]/.test(n) || n.indexOf('عميل') > -1) return '';
    if (CFG.reviewsFilter && hmHasBlocked(s)) return '';
    var w = s.split(' '), w0 = hmNorm(w[0]);
    var out = (w.length > 1 && (w0 === 'ام' || w0 === 'ابو' || w0 === 'عبد')) ? w[0] + ' ' + w[1] : w[0];
    if (out.length > 20) return '';
    if (!/^[ء-غف-ي\u064B-\u065Fـٱ-ۓA-Za-z \-']+$/.test(out)) return '';
    return out;
  }
  /* النص: يرجع '' (احذف التقييم كله) إن فيه رابط أو بريد أو جوال أو كلمة ممنوعة */
  function hmText(raw){
    var s = hmClean(raw); if (!s) return '';
    if (CFG.reviewsFilter){          /* حجب اختياري: مطفأ افتراضياً بقرار صاحب المتجر */
      var d = hmDigits(s), n = hmNorm(s);
      if (/(?:\d[\s\-.,()\/،٫٬_+]*){9,}/.test(d)) return '';
      if (/[@＠]/.test(s)) return '';
      if (/(https?:|ftp:|www\.|\/\/|\bwa\.me|\bt\.me|[a-z0-9\-]{2,}\.[a-z]{2,}\b)/i.test(n)) return '';
      if (hmHasBlocked(s)) return '';
    }
    var max = hmNum(CFG.reviewsTextMax, 220);
    if (s.length > max){
      var cut = s.slice(0, max);
      if (/[\uD800-\uDBFF]$/.test(cut)) cut = cut.slice(0, -1);
      var sp = cut.lastIndexOf(' '); if (sp > max * 0.6) cut = cut.slice(0, sp);
      s = cut.replace(/[\s.,،؛:!؟?\-]+$/, '') + '…';
    }
    return s;
  }
  /* تنظيف عنصر مضغوط {n,s,x,d,t,pn,ps} (يستعمل للرد الجديد وللمحفوظ في المتصفح معا) */
  function hmItem(o){
    if (!o || typeof o !== 'object') return null;
    var s = Math.round(Number(o.s));
    if (!(s >= 1 && s <= 5) || s < hmNum(CFG.reviewsMinStars, 1)) return null;
    var x = hmText(o.x); if (!x) return null;
    var pnFull = hmClean(o.pn), pn = hmClean(pnFull.split(/\s+-\s+|\s*\|\s*/)[0]) || pnFull; pn = pn.slice(0, 60);
    var ps = String(o.ps == null ? '' : o.ps);
    if (!/^[A-Za-z0-9_\-\u0600-\u06FF]{1,100}$/.test(ps)) ps = '';
    var t = Number(o.t);
    return { n: hmName(o.n), s: s, x: x, d: /^\d{4}-\d{2}-\d{2}$/.test(String(o.d)) ? String(o.d) : '', t: isFinite(t) ? t : 0, pn: pn, ps: pn ? ps : '' };
  }
  function hmList(arr){
    var out = [];
    arr.forEach(function(o){ var c = hmItem(o); if (c) out.push(c); });
    out.sort(function(a, b){ return b.t - a.t; });
    return out.slice(0, hmNum(CFG.reviewsMax, 12));
  }
  /* المحفوظ في المتصفح */
  function hmCacheRead(){
    try {
      var j = JSON.parse(localStorage.getItem(CFG.reviewsKey));
      if (!j || j.v !== 1 || typeof j.t !== 'number' || !isFinite(j.t) || !hmIsArr(j.items)) return null;
      var now = Date.now(); if (j.t > now) return null;        /* وقت مستقبلي = كأنه غير موجود */
      return { age: (now - j.t) / 60000, items: hmList(j.items) };
    } catch (e) { return null; }
  }
  function hmCacheWrite(items){
    try { localStorage.setItem(CFG.reviewsKey, JSON.stringify({ v: 1, t: Date.now(), items: items })); } catch (e) {}
  }
  function hmGet(url, ms, cb){
    var done = false, x;
    function fin(ok, j){ if (done) return; done = true; cb(ok, j); }
    try {
      x = new XMLHttpRequest(); x.open('GET', url, true); x.timeout = ms;
      x.onload = function(){ if (x.status !== 200) return fin(false); var j; try { j = JSON.parse(x.responseText); } catch (e) { return fin(false); } fin(true, j); };
      x.onerror = x.ontimeout = x.onabort = function(){ fin(false); };
      x.send();
      setTimeout(function(){ if (!done){ fin(false); try { x.abort(); } catch (e) {} } }, ms + 500);
    } catch (e) { fin(false); }
  }
  function hmParse(j, prod, seen){
    var list = j && j.data && j.data.reviews && j.data.reviews.data;
    if (!hmIsArr(list) || (j.status && j.status !== 'success')) return null;
    var out = [], now = Date.now();
    list.forEach(function(r){
      if (!r || r.status !== 'approved') return;
      var key = r.id == null ? '' : String(r.id); if (key){ if (seen[key]) return; seen[key] = 1; }
      var m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(String(r.created_at || ''));
      var t = m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4] || 0, +m[5] || 0, +m[6] || 0).getTime() : 0;
      if (t > now + 86400000) return;
      var named = r.is_anonymous === false || r.is_anonymous === 0;   /* المجهول يظهر «فاعل خير» دائما */
      var c = hmItem({ n: named && r.customer ? r.customer.name : '', s: r.rating, x: r.comment, d: m ? m[1] + '-' + m[2] + '-' + m[3] : '', t: t, pn: prod.name, ps: prod.slug });
      if (c) out.push(c);
    });
    return out;
  }
  function hmFetchLive(cb){
    var ms = hmNum(CFG.reviewsTimeoutMs, 6000), allOk = true, prods = {}, order = [];
    function add(p){
      if (!p || !/^[0-9a-f\-]{36}$/i.test(String(p.id)) || prods[p.id]) return;
      prods[p.id] = { id: p.id, name: p.name || '', slug: p.slug || '' }; order.push(p.id);
    }
    var home = {};
    try { [].forEach.call(document.querySelectorAll('a[href*="/products/"]'), function(a){ var m = /\/products\/([^\/?#]+)/.exec(a.getAttribute('href') || ''); if (m){ try { home[decodeURIComponent(m[1])] = 1; } catch (e) {} } }); } catch (e) {}
    hmGet(CFG.reviewsProductsApi, ms, function(ok, j){
      var arr = ok && j && j.data && j.data.products && j.data.products.data;
      if (hmIsArr(arr)){
        /* نجح طلب المنتجات: نطلب فقط الفرص التي فيها تقييمات (rating.total_count > 0) */
        var good = arr.filter(function(p){
          if (!p || p.is_draft) return false;
          var tc = p.rating && p.rating.total_count;
          return typeof tc === 'number' || (typeof tc === 'string' && tc !== '') ? Number(tc) > 0 : true;   /* شكل غير معروف: نطلبه احتياطاً */
        });
        good.filter(function(p){ return home[p.slug]; }).forEach(add);
        good.filter(function(p){ return !home[p.slug]; }).forEach(add);
        if (!order.length){ hmCacheWrite([]); return cb({ items: [], ok: true }); }   /* لا تقييمات: بلا طلبات أخرى، ونحفظ [] */
      } else {
        allOk = false;                                                                 /* فشل/شكل غير متوقع: الاحتياط reviewProducts ولا حفظ */
        (hmIsArr(CFG.reviewProducts) ? CFG.reviewProducts : []).forEach(function(p){ add(typeof p === 'string' ? { id: p } : p); });
      }
      var ids = order.slice(0, 30), pending = ids.length, items = [], seen = {}, okCount = 0;
      if (!pending) return cb(null);
      ids.forEach(function(id){
        hmGet(CFG.reviewsApi.replace('{id}', id), ms, function(ok2, j2){
          var r = ok2 ? hmParse(j2, prods[id], seen) : null;
          if (r){ okCount++; items = items.concat(r); } else allOk = false;
          if (--pending) return;
          if (!okCount) return cb(null);                      /* فشل كامل: الصندوق يبقى كما هو */
          items = hmList(items);
          if (allOk) hmCacheWrite(items);                     /* الفشل الجزئي لا يحفظ */
          cb({ items: items, ok: allOk });
        });
      });
    });
  }

  function buildReviews(){
    if (!CFG.reviewsEnabled || !isHome()) return;
    var prev = document.querySelector('section.hm-reviews');   /* تنفيذ الكود مرتين: لا نرسم صندوقا ثانيا */
    if (prev){ if (!CFG.donationsTarget || CFG.donationsTarget === 'after-reviews') CFG._afterReviews = prev; return; }
    var source = CFG.REVIEWS.slice(), etharSec = null;
    if (CFG.ethar && CFG.ethar.section && CFG.ethar.item){
      etharSec = document.querySelector(CFG.ethar.section);
      if (etharSec){
        var seen = {};
        source.forEach(function(r){ seen[String(r.text).trim().replace(/\s+/g,' ')] = 1; });   /* رأي موجود في REVIEWS لا يتكرر من إيثار */
        etharSec.querySelectorAll(CFG.ethar.item).forEach(function(it){
          var nameEl = CFG.ethar.name ? it.querySelector(CFG.ethar.name) : null, textEl = CFG.ethar.text ? it.querySelector(CFG.ethar.text) : null;
          var text = (textEl ? textEl.textContent : it.textContent).trim().replace(/\s+/g,' ');
          if (!text || seen[text]) return; seen[text] = 1;            /* إيثار يكرر العناصر في السلايدر */
          if (CFG.reviewsLive && CFG.reviewsKeepEthar === false) return;
          var imgEl = it.querySelector('img'), img = imgEl && imgEl.getAttribute('src') && !/placeholder|no-image|default/i.test(imgEl.src) && imgEl.naturalWidth > 2 ? imgEl.src : '';
          source.push({ name: nameEl ? nameEl.textContent.trim() : '', stars: 5, text: text, img: img });
        });
      }
    }
    var sec = el('section','hm-reviews'); sec.setAttribute('dir','rtl');
    sec.innerHTML = '<h2>'+esc(CFG.reviewsTitle)+'</h2><div class="hm-track-wrap"><div class="hm-track"></div></div><div class="hm-dots"></div>'+
      (CFG.reviewsLink ? '<div class="hm-more"><a href="'+esc(CFG.reviewsLink)+'"><span>★</span><span>المزيد من التقييمات</span></a></div>' : '');
    if (etharSec){ etharSec.parentNode.insertBefore(sec, etharSec); etharSec.style.display = 'none'; } else { mount(CFG.reviewsTarget, sec); }
    if (!CFG.donationsTarget || CFG.donationsTarget === 'after-reviews') { CFG._afterReviews = sec; }
    var track = sec.querySelector('.hm-track'), dots = sec.querySelector('.hm-dots');
    var week = Math.floor(Date.now()/(7*86400000));
    var manual = shuffle(source, seeded(week));
    if (!CFG.reviewsLive) manual = manual.slice(0, CFG.reviewsPerWeek);
    function stars(n){ var s=''; for(var k=1;k<=5;k++) s+='<span'+(k>n?' class="off"':'')+'>★</span>'; return s; }
    var cards = track.children, idx = 0, timer;
    function addCard(rv){
      var n = rv.stars || 5;
      var proj = CFG.reviewsShowProject && rv.pn ? '<div class="hm-proj">في مشروع '+(rv.ps ? '<a href="/products/'+esc(encodeURIComponent(rv.ps))+'">'+esc(rv.pn)+'</a>' : '<span>'+esc(rv.pn)+'</span>')+'</div>' : '';
      var a = el('article','hm-card','<div class="hm-top"><div class="hm-stars">'+stars(n)+'</div><span class="hm-quote">”</span></div>'+
        '<p class="hm-text">"'+esc(rv.text)+'"</p>'+proj+'<div class="hm-who">'+avatar(rv)+'<span class="hm-name">'+esc(rv.name||'فاعل خير')+'</span>'+(CFG.reviewsShowDate&&rv.date?'<span class="hm-date">'+esc(rv.date)+'</span>':'')+'</div>');
      a.setAttribute('aria-label','تقييم '+n+' من 5');
      track.appendChild(a);
    }
    function perView(){ var w=innerWidth; return w<=600?1:w<=1024?2:4; }
    function pages(){ return Math.max(1, cards.length-perView()+1); }
    function go(n){ idx=(n+pages())%pages(); var cw=cards[0].offsetWidth, gap=parseFloat(getComputedStyle(track).columnGap)||24; track.style.transform='translateX('+(idx*(cw+gap))+'px)';
      for(var c=0;c<cards.length;c++) cards[c].classList.toggle('is-active',c===idx); for(var d=0;d<dots.children.length;d++) dots.children[d].classList.toggle('on',d===idx); }
    function buildDots(){ dots.innerHTML=''; for(var p=0;p<pages();p++){ var b=el('button'); b.setAttribute('aria-label','تقييم '+(p+1)); b.onclick=(function(p){return function(){go(p);restart();};})(p); dots.appendChild(b);} }
    function restart(){ clearInterval(timer); timer=setInterval(function(){go(idx+1);},CFG.reviewsAutoMs); }
    /* الرسم قابل للتكرار: يفرغ المسار ويعاد بناؤه. الصندوق الفارغ يخفى ولا يحذف */
    function render(real){
      clearInterval(timer); track.innerHTML = ''; dots.innerHTML = '';
      real.forEach(function(r){ addCard({ name: r.n, stars: r.s, text: r.x, date: r.d, pn: r.pn, ps: r.ps }); });
      manual.forEach(addCard);
      if (!cards.length){ sec.style.display = 'none'; return; }
      sec.style.display = ''; idx = 0; buildDots(); go(0); restart();
    }
    track.parentNode.addEventListener('mouseenter',function(){clearInterval(timer);}); track.parentNode.addEventListener('mouseleave',restart);
    addEventListener('resize',function(){ if(cards.length){ buildDots(); go(0); } });
    var c0 = CFG.reviewsLive ? hmCacheRead() : null, fresh = c0 && c0.age < hmNum(CFG.reviewsCacheMin, 10);
    render(fresh ? c0.items : []);
    if (CFG.reviewsLive && !fresh){
      hmFetchLive(function(res){
        if (res) render(res.items);
        else if (c0 && c0.age <= hmNum(CFG.reviewsStaleMaxMin, 60) && c0.items.length) render(c0.items);   /* فشل: نعرض المحفوظ إن لم يكن قديما */
      });
    }
  }

  /* ===================== 2) آخر التبرعات ===================== */
  function buildDonations(){
    if (!CFG.donationsEnabled || !CFG.dataUrl) return;
    var p = path(); if (CFG.skipPaths.some(function(s){ return p.indexOf(s)===0; })) return;
    var home = isHome(), DON = [], GIFTS = [], items = [], pastMode = false, ptr = 0, timer, box, list, head;
    function isGift(d){ return d && d.t === 'gift'; }
    var GIFT_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect x="5" y="14" width="22" height="14" rx="2.2" fill="#E53935"/><rect x="3" y="9" width="26" height="6" rx="1.8" fill="#C62828"/><rect x="14" y="9" width="4" height="19" fill="#F5B52A"/><path d="M16 9C13.6 4.6 8.6 3.4 7.6 5.8 6.6 8.2 10.4 9 16 9ZM16 9C18.4 4.6 23.4 3.4 24.4 5.8 25.4 8.2 21.6 9 16 9Z" fill="none" stroke="#F5B52A" stroke-width="2" stroke-linejoin="round"/></svg>';
    function giftTxt(d){
      var p = d.project ? ' في «<b>'+esc(d.project)+'</b>»' : '';
      if (d.dead) return 'صدقة عن متوفى'+p;
      var o = CFG.giftOcc[d.occ], tail = '';
      if (d.occ === 8) tail = ' شكراً وتقديراً'; else if (d.occ === 14) tail = ' برّاً بالوالدين';
      else if (d.occ === 16) tail = ' مع دعاء لمريض بالشفاء'; else if (d.occ === 17) tail = ' حمداً لله على السلامة';
      else if (o && d.occ !== 0) tail = ' بمناسبة '+esc(o);
      return 'أهدى فاعل خير أجر تبرّعه'+p+tail;
    }
    function key(d){ return (isGift(d)?'g':'d')+'|'+(d.project||'')+'|'+(d.occ||'')+'|'+(d.amount||'')+'|'+new Date(d.time).getTime(); }
    function fmt(n){ return Number(n).toLocaleString('en-US')+' ريال'; }
    function ago(t){ var m=Math.max(0,Math.round((Date.now()-new Date(t))/60000)); if(m>CFG.timeMaxMin) return ''; if(m<1) return 'الآن'; return 'قبل '+m+' دقيقة'; }
    function urgent(d){ return !!(CFG.urgentWord && d.project && d.project.indexOf(CFG.urgentWord)>-1); }
    function rank(a,b){ var ua=(!isGift(a)&&urgent(a))?1:0, ub=(!isGift(b)&&urgent(b))?1:0; if(ua!==ub) return ub-ua; return new Date(b.time)-new Date(a.time); }
    function nm(d){ return CFG.showName && d.name ? d.name : 'فاعل خير'; }
    function compute(){
      var now = Date.now();
      var ok = DON.filter(function(d){ return d && d.time && (Number(d.amount)||0) >= CFG.minAmount; })
        .concat(GIFTS.filter(function(d){ return isGift(d) && d.time; }));
      items = ok.filter(function(d){ return (now-new Date(d.time)) < CFG.maxAgeHours*3600000; }).sort(rank);
      pastMode = false;
      if (!items.length && CFG.fallback){
        items = ok.filter(function(d){ return (now-new Date(d.time)) < CFG.fallbackDays*86400000; }).sort(rank); pastMode = items.length > 0;
      }
    }
    /* --- الصندوق (الرئيسية) --- */
    function card(d){
      var c;
      if (isGift(d)) c = el('div','hm-live-item','<span class="hm-live-av'+(d.dead?'':' hm-av-gift')+'">'+(d.dead?'🤲':GIFT_SVG)+'</span><span class="hm-live-txt">'+giftTxt(d)+'</span>'+
        (pastMode||!ago(d.time)?'':'<span class="hm-live-time">'+ago(d.time)+'</span>'));
      else c = el('div','hm-live-item','<span class="hm-live-av">🤲</span><span class="hm-live-txt"><b>'+esc(nm(d))+'</b> تبرّع'+(d.project?' لـ <b>'+esc(d.project)+'</b>':'')+'</span>'+
        (CFG.hideAmount||!d.amount?'':'<span class="hm-live-amt">'+fmt(d.amount)+'</span>')+(pastMode||!ago(d.time)?'':'<span class="hm-live-time">'+ago(d.time)+'</span>'));
      c.setAttribute('data-k', key(d));
      return c;
    }
    function addTop(d){ var c = card(d), k = c.getAttribute('data-k'), old = list.querySelectorAll('.hm-live-item');
      for (var q=0;q<old.length;q++){ if (old[q].getAttribute('data-k')===k) old[q].parentNode.removeChild(old[q]); }
      list.prepend(c); }
    function renderBox(){
      if (!box){ box = el('section','hm-live'); box.setAttribute('dir','rtl');
        box.innerHTML='<div class="hm-live-box"><div class="hm-live-head"><span class="hm-pulse"></span><h3>آخر التبرعات والإهداءات</h3></div><div class="hm-live-list"></div><div class="hm-live-cta"><a href="'+esc(CFG.donateLink)+'">شارك أهل الخير وتبرّع الآن</a></div></div>';
        if (CFG._afterReviews) CFG._afterReviews.parentNode.insertBefore(box, CFG._afterReviews); else mount(CFG.donationsTarget === 'after-reviews' ? 'footer' : CFG.donationsTarget, box);
        list = box.querySelector('.hm-live-list'); head = box.querySelector('h3');
        list.parentNode.addEventListener('mouseenter',function(){clearInterval(timer);}); list.parentNode.addEventListener('mouseleave',renderBox); }
      clearInterval(timer); list.innerHTML=''; head.textContent = pastMode ? 'من تبرعات وإهداءات الأيام الماضية' : 'آخر التبرعات والإهداءات';
      if (!items.length){ list.innerHTML='<p class="hm-live-empty">كن أول من يتبرّع أو يُهدي اليوم 🤍</p>'; return; }
      var n=Math.min(CFG.show, items.length); for(var i=n-1;i>=0;i--) addTop(items[i]); ptr=n%items.length;
      if (items.length>CFG.show) timer=setInterval(function(){ addTop(items[ptr]); ptr=(ptr+1)%items.length; while(list.children.length>CFG.show) list.removeChild(list.lastChild); }, CFG.rotateMs);
    }
    /* --- الإشعار (الداخلية) --- */
    var toastEl, toastTimer, count = 0, started = false;
    function showToast(d){
      if (!toastEl){ toastEl = el('div','hm-toast'); toastEl.setAttribute('role','status'); document.body.appendChild(toastEl); }
      var sub = []; if (d.city && !isGift(d)) sub.push('📍 '+esc(d.city)); sub.push(esc(CFG.orgName)); if (!pastMode && ago(d.time)) sub.push(ago(d.time));
      var g = isGift(d), tt = g ? giftTxt(d) : '<b>'+esc(nm(d))+'</b> تبرّع'+(CFG.hideAmount||!d.amount?'':' بـ <b>'+fmt(d.amount)+'</b>')+(d.project?' لـ <b>'+esc(d.project)+'</b>':'');
      toastEl.innerHTML = '<span class="hm-toast-ic'+(g&&!d.dead?' hm-gift-pulse hm-av-gift':'')+'">'+(g&&!d.dead?GIFT_SVG:'🤲')+'</span><div class="hm-toast-body"><div class="hm-toast-t">'+tt+'</div><div class="hm-toast-s">'+sub.join(' <span>•</span> ')+'</div></div>'+
        '<button class="hm-toast-x" aria-label="إغلاق">✕</button><span class="hm-toast-bar" style="animation-duration:'+CFG.toastStay+'ms"></span>';
      toastEl.querySelector('.hm-toast-x').onclick = function(){ toastEl.classList.remove('show'); count = CFG.toastMax; };
      requestAnimationFrame(function(){ toastEl.classList.add('show'); });
      clearTimeout(toastTimer); toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, CFG.toastStay);
    }
    function runToasts(){
      if (started || !items.length) return; started = true; var i = 0;
      (function next(){ if (count>=CFG.toastMax) return; if (!document.hidden){ showToast(items[i%items.length]); i++; count++; } setTimeout(next, CFG.toastEvery); })();
    }
    function show(){ compute(); home ? renderBox() : (setTimeout(runToasts, started?0:CFG.toastFirst)); }
    function load(){
      fetch(CFG.dataUrl, {cache:'no-store'}).then(function(r){ return r.json(); }).then(function(j){ DON = Array.isArray(j)?j:(j.data||[]); show(); }).catch(function(){});
    }
    function loadGifts(){
      if (!CFG.giftFeedUrl) return;
      fetch(CFG.giftFeedUrl, {cache:'no-store'}).then(function(r){ return r.json(); }).then(function(j){
        var a = Array.isArray(j)?j:(j.data||[]);
        GIFTS = a.filter(function(d){ return d && d.t === 'gift'; }).map(function(d){ return {t:'gift', project:String(d.project||''), occ:+d.occ||0, dead:d.dead?1:0, time:d.time}; });
        show();
      }).catch(function(){});
    }
    load(); setInterval(load, CFG.refreshMs);
    loadGifts(); setInterval(loadGifts, CFG.giftRefreshMs);
  }

  function init(){ try { buildReviews(); } catch(e){} try { buildDonations(); } catch(e){} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


/* HM-CARD-DESC 2026-11-09: يعرض نص الوصف المختصر (بدون ##share##) تحت اسم المشروع في بطاقات الفرص */
(function(){
  var busy=false;
  var NBSP=new RegExp(String.fromCharCode(160),'g');
  function run(){
    if(busy) return; busy=true;
    try{
      var cards=document.querySelectorAll('.product-inner[data-short-description]');
      for(var i=0;i<cards.length;i++){
        var el=cards[i];
        if(el.querySelector('.hm-card-desc')) continue;
        var info=el.querySelector('.product-info'); if(!info) continue;
        var raw=el.getAttribute('data-short-description')||'';
        var d=document.createElement('div');
        d.innerHTML=raw.replace(/##[\s\S]*?##/g,'');
        var txt=(d.textContent||'').replace(NBSP,' ').replace(/\s+/g,' ').trim();
        if(!txt) continue;
        var p=document.createElement('p'); p.className='hm-card-desc'; p.textContent=txt;
        info.insertBefore(p, info.firstChild);
      }
    }catch(e){}
    busy=false;
  }
  run();
  document.addEventListener('DOMContentLoaded',run);
  if(window.MutationObserver){ new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true}); }
})();


/* HM-DEDUPE 2026-11-09: يحذف أي صندوق «آخر التبرعات» قديم (يحوي hmLiveList) ويُبقي الصندوق الحالي فقط */
(function(){
   function clean(){ var a=document.querySelectorAll('.hm-live'); for(var i=0;i<a.length;i++){ if(a[i].querySelector('#hmLiveList') && a[i].parentNode){ a[i].parentNode.removeChild(a[i]); } } }
   clean();
   document.addEventListener('DOMContentLoaded',clean);
   if(window.MutationObserver){ var mo=new MutationObserver(clean); mo.observe(document.documentElement,{childList:true,subtree:true}); setTimeout(function(){ mo.disconnect(); },30000); }
})();

/* alt للصور الفارغة — تحسين الوصول ومحركات البحث */
(function(){
  var GEN='جمعية هامة لخدمة الحجاج والمعتمرين';
  function head(img){ var p=img.parentElement; for(var k=0;k<8&&p;k++){ var h=p.querySelector&&p.querySelector('h1,h2,h3'); if(h&&!h.contains(img)){ return (h.textContent||'').replace(/\s+/g,' ').trim(); } p=p.parentElement; } return ''; }
  function fixAlt(){
    var imgs=document.querySelectorAll('img');
    for(var i=0;i<imgs.length;i++){
      var im=imgs[i]; if((im.getAttribute('alt')||'').trim()) continue;
      var h=head(im), a=GEN;
      if(im.closest('.img_slider_block')){ a=GEN+' - تبرع آمن وعطاء دائم'; }
      else if(h.indexOf('الجهات الإشرافية')>-1){ a='شعار جهة إشرافية'; }
      else if(h.indexOf('شركاء النجاح')>-1){ a='شعار شريك نجاح'; }
      else if(h.indexOf('خيارات الدفع')>-1){ a='طرق الدفع المتاحة'; }
      else if(h && h.length<80){ a=h; }
      im.setAttribute('alt',a);
    }
  }
  fixAlt();
  document.addEventListener('DOMContentLoaded',fixAlt);
  window.addEventListener('load',fixAlt);
  if(window.MutationObserver){ var t; var mo=new MutationObserver(function(){ clearTimeout(t); t=setTimeout(fixAlt,200); }); mo.observe(document.documentElement,{childList:true,subtree:true}); setTimeout(function(){ mo.disconnect(); },30000); }
})();

/* HM-FIX-LINKS: footer logo index.html -> / and remove hidden loyalty popup (2026-11-09) */
(function(){
  function fixLinks(){
    document.querySelectorAll('a[href="index.html"],a[href$="/index.html"]').forEach(function(a){ a.setAttribute('href','/'); });
    document.querySelectorAll('.loyalty-rewards-popup').forEach(function(p){ p.remove(); });
    document.querySelectorAll('a[href*="loyalty-program-info"]').forEach(function(a){ a.remove(); });
  }
  if(document.readyState!=='loading') fixLinks(); else document.addEventListener('DOMContentLoaded',fixLinks);
  window.addEventListener('load',fixLinks);
  setTimeout(fixLinks,3000);
})();


/* HM-SCHEMA-FIX (2026-11-10) — تكملة بيانات الفرص لجوجل: شحن مجاني + لا استرجاع */
(function(){
  function fix(){
    var ss=document.querySelectorAll('script[type="application/ld+json"]');
    for(var i=0;i<ss.length;i++){
      var s=ss[i],d;
      try{d=JSON.parse(s.textContent);}catch(e){continue;}
      if(!d||String(d['@type']).toLowerCase()!=='product'||!d.offers)continue;
      d['@type']='Product';
      (Array.isArray(d.offers)?d.offers:[d.offers]).forEach(function(x){
        if(x.availability&&x.availability.indexOf('schema.org')<0)x.availability='https://schema.org/'+x.availability;
        x.shippingDetails={'@type':'OfferShippingDetails',
          shippingRate:{'@type':'MonetaryAmount',value:0,currency:'SAR'},
          shippingDestination:{'@type':'DefinedRegion',addressCountry:'SA'},
          deliveryTime:{'@type':'ShippingDeliveryTime',
            handlingTime:{'@type':'QuantitativeValue',minValue:0,maxValue:0,unitCode:'DAY'},
            transitTime:{'@type':'QuantitativeValue',minValue:0,maxValue:0,unitCode:'DAY'}}};
        x.hasMerchantReturnPolicy={'@type':'MerchantReturnPolicy',applicableCountry:'SA',
          returnPolicyCategory:'https://schema.org/MerchantReturnNotPermitted'};
      });
      s.textContent=JSON.stringify(d);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();


/* HM-CSS-SYNC: يطبّق CSS الرئيسية على الصفحات التي يقدّم لها زد نسخة قديمة. يُحفظ في المتصفح ساعة. v2 2026-11-21: الصفحة محدّثة فقط إن كان فيها كل كتل HM- الموجودة في نسخة الرئيسية، والرئيسية تحفظ نسختها ولا تجلب نفسها. */
(function(){
  var MARK='HM-HIDE-ETHAR-TESTIMONIALS', KEY='hm_css_sync_v1', TTL=3600000;
  function pageCss(){ var s=document.querySelectorAll('style'); for(var i=0;i<s.length;i++){ if(s[i].id!=='hm-css-sync' && s[i].textContent.indexOf(MARK)>-1) return s[i].textContent; } return ''; }
  function marks(css){ var re=/\/\*\s*(HM-[A-Z0-9-]+)/g, m, out={}; while((m=re.exec(css||''))) out[m[1]]=1; return out; }
  function hasCurrent(ref){ var page=pageCss(); if(!page) return false; if(!ref) return true; var need=marks(ref), have=marks(page); for(var k in need){ if(!have[k]) return false; } return true; }
  function apply(css){ if(!css) return; var el=document.getElementById('hm-css-sync'); if(!el){ el=document.createElement('style'); el.id='hm-css-sync'; } if(el.textContent!==css) el.textContent=css; (document.head||document.documentElement).appendChild(el); }
  function read(){ try{ return JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ return null; } }
  function save(css){ try{ localStorage.setItem(KEY, JSON.stringify({t:Date.now(), css:css})); }catch(e){} }
  function refresh(){
    fetch('/', {credentials:'same-origin', cache:'no-store'}).then(function(r){ return r.text(); }).then(function(html){
      var re=/<style[^>]*>([\s\S]*?)<\/style>/g, m;
      while((m=re.exec(html))){ if(m[1].indexOf(MARK)>-1){ save(m[1]); if(!hasCurrent(m[1])) apply(m[1]); return; } }
    }).catch(function(){});
  }
  function run(){ if(/^\/(checkout|payment|auth)(\/|$)/.test(location.pathname)) return; if(location.pathname==='/'){ var own=pageCss(); if(own) save(own); return; } var c=read(); if(c && c.css && !hasCurrent(c.css)) apply(c.css); if(!c || !c.css || (Date.now()-c.t)>TTL) refresh(); }
  if(document.head && document.querySelector('style')) run(); else document.addEventListener('DOMContentLoaded', run);
})();

/* HM-RESERVED-BAR v2: شريط الثيم بعد دفع لم يكتمل. زر الثيم أخضر على أخضر، ولا يفك الحجز للعميل المسجّل. */
(function(){
  var MSG='تبرعك السابق لم يتم.', T_GUEST='أكمل تبرعك', T_USER='ادخل كزائر وتبرّع';
  function setText(bar){
    var n=bar.childNodes;
    for(var i=0;i<n.length;i++){ if(n[i].nodeType===3 && /عملية شراء قائمة/.test(n[i].nodeValue)) n[i].nodeValue=' '+MSG+' '; }
  }
  function look(bar){
    bar.classList.add('hm-rbar');
    if(!document.getElementById('hm-rbar-css')){
      var st=document.createElement('style'); st.id='hm-rbar-css';
      st.textContent='.server-error.hm-rbar{background:#FDECEA!important;color:#7A1F1A!important;text-align:center!important;font-size:18px!important;font-weight:700!important;padding:14px 48px!important;position:relative!important;line-height:1.8!important;border-bottom:1px solid #f3c9c4!important}'
        +'.server-error.hm-rbar .closebtn{position:absolute!important;left:14px!important;right:auto!important;top:50%!important;transform:translateY(-50%)!important;float:none!important;margin:0!important;font-size:26px!important;line-height:1!important;color:#B3413A!important;cursor:pointer!important}'
        +'.server-error.hm-rbar form button{color:#fff!important;font-size:17px!important;font-weight:700!important;padding:8px 22px!important;margin:4px 10px!important;border-radius:8px!important}'
        +'@media(max-width:600px){.server-error.hm-rbar{font-size:15px!important;padding:10px 40px!important}.server-error.hm-rbar form button{font-size:15px!important;padding:7px 16px!important}}';
      document.head.appendChild(st);
    }
    var x=bar.querySelector('.closebtn');
    if(x) x.addEventListener('click',function(){ bar.style.setProperty('display','none','important'); });
  }
  function fix(){
    var bar=document.querySelector('.server-error'); if(!bar) return;
    var form=bar.querySelector('form[action="/cart/clone"]'); if(!form) return;
    var b=form.querySelector('button'); if(!b) return;
    b.style.setProperty('color','#fff','important');
    b.textContent=T_GUEST;
    setText(bar);
    look(bar);
    fetch('/account-orders?hm='+Date.now(),{credentials:'same-origin',cache:'no-store'}).then(function(r){ return r.text(); }).then(function(t){
      if(/Redirecting to/.test(t.slice(0,3000))) return; /* زائر: زر الثيم يفك الحجز */
      b.textContent=T_USER;
      form.addEventListener('submit',function(e){
        e.preventDefault();
        if(b.disabled) return;
        b.disabled=true; b.textContent='لحظة…';
        var tok=(form.querySelector('input[name="_token"]')||{}).value||'';
        var fd=new URLSearchParams(); fd.append('_token',tok);
        fetch('/auth/logout',{method:'POST',body:fd,credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded'}})
          .then(function(){ if(/^\/(cart|checkout)/.test(location.pathname)) location.href='/'; else location.reload(); },
                function(){ b.disabled=false; b.textContent=T_USER; });
      });
    }).catch(function(){});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();

/* أهدِ من تحب — يحمّل gift.js من نفس الـcommit */
(function () {
  try {
    var s = document.currentScript && document.currentScript.src;
    if (!s) {
      var all = document.getElementsByTagName('script');
      for (var i = all.length - 1; i >= 0; i--) {
        if (/hamah-widgets[^\/]*\/hamah-widgets\.js/.test(all[i].src || '')) { s = all[i].src; break; }
      }
    }
    if (!s || window.__hmGiftLoad) return;
    window.__hmGiftLoad = 1;
    var g = document.createElement('script');
    g.src = s.split('?')[0].replace(/hamah-widgets\.js$/, 'gift.js');
    g.async = true;
    (document.head || document.documentElement).appendChild(g);
  } catch (e) { /* لا يوقف باقي الودجات */ }
})();

/* HM-HAMZA 2026-11-13: تصحيح نصوص الثيم (همزات وخطأ إملائي). يبدّل النص فقط إن طابق النص الخاطئ تماماً،
   على عناصر بلا أبناء داخل a أو button أو عناوين التقييمات، وعلى placeholder. يراقب الصفحة 30 ثانية ثم يتوقف. */
(function(){
  var FIX = {
    'تبرع الان': 'تبرع الآن',
    'ادخل مبلغ آخر': 'تبرع بما تجود به نفسك',
    'اضف تقييم': 'أضف تقييماً',
    'ارسل تعلقيك': 'أرسل تعليقك'
  };
  var DESC_OLD = 'لتوثيق مساهمتك، أرسل إيصال التحويل عبر واتساب، ويمكنك طلب الإهداء من خلاله.';
  var DESC_NEW = 'لتوثيق مساهمتك، أرسل إيصال التحويل عبر واتساب. ولإهداء أجر تبرعك اضغط زر «أهدِ من تحب»، وإن تبرعت بالتحويل البنكي فاطلب الإهداء عبر واتساب.';
  function norm(t){ return String(t||'').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,''); }
  function run(){
    try{
      var els = document.querySelectorAll('a span, button span, a, button, .r--title-form span, [class*="review"] span');
      for (var i=0;i<els.length;i++){
        var e = els[i]; if (e.children.length) continue;
        var t = norm(e.textContent);
        if (FIX.hasOwnProperty(t)) e.textContent = FIX[t];
      }
      // جملة الإهداء في أوصاف المشاريع (عرض فقط، الوصف المحفوظ في زد لا يتغير)
      var ds = document.querySelectorAll('strong, span, p, td');
      for (var d=0; d<ds.length; d++){
        var de = ds[d]; if (de.children.length) continue;
        if (norm(de.textContent) === DESC_OLD) de.textContent = DESC_NEW;
      }
      var ins = document.querySelectorAll('input[placeholder],textarea[placeholder]');
      for (var j=0;j<ins.length;j++){
        var p = norm(ins[j].getAttribute('placeholder'));
        if (FIX.hasOwnProperty(p)) ins[j].setAttribute('placeholder', FIX[p]);
      }
    }catch(err){}
  }
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  if (window.MutationObserver){
    var busy = false, mo = new MutationObserver(function(){ if (busy) return; busy = true; setTimeout(function(){ busy = false; run(); }, 150); });
    mo.observe(document.documentElement, {childList:true, subtree:true});
    setTimeout(function(){ try{ mo.disconnect(); }catch(e){} }, 30000);
  }
})();

/* HM-WORDING 2026-11-15: نصوص «التبرع» بدل «الشراء» في صفحتي الدخول والسلة، وتصحيح إملائي.
   يعمل في /auth و/cart فقط (لا /checkout ولا /payment). يبدّل نص العقد فقط، بمطابقة حرفية بعد توحيد المسافات.
   يراقب الصفحة 60 ثانية ثم يتوقف، ويوقف مراقبه أثناء التبديل. أي خطأ لا يوقف باقي الملف. */
(function(){
  try{
    var p = location.pathname;
    var inAuth = /^\/auth(\/|$)/.test(p), inCart = /^\/cart(\/|$)/.test(p);
    if (!inAuth && !inCart) return;
    var AUTH = {
      'الشراء كزائر': 'التبرع كزائر',
      'ادخل معلوماتك للشراء كزائر': 'أدخل معلوماتك للتبرع كزائر',
      'الاسم كامل': 'الاسم الكامل'
    };
    var CART = {
      'الكمية': 'المبلغ',
      'اجمالي التبرعات': 'إجمالي التبرعات',
      'السلة فارغه!': 'السلة فارغة!'
    };
    var MAP = inAuth ? AUTH : CART;
    var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|OPTION|TEXTAREA)$/;
    var mo = null, timer = null;
    function norm(t){ return String(t || '').replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
    function swap(node, txt){ node.nodeValue = node.nodeValue.replace(/\S[\s\S]*\S|\S/, txt); }
    function work(){
      if (!document.body) return;
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
      while ((n = w.nextNode())) { if (n.parentNode && !SKIP.test(n.parentNode.nodeName)) list.push(n); }
      for (var i = 0; i < list.length; i++){
        var nd = list[i], t = norm(nd.nodeValue);
        if (!t) continue;
        if (MAP.hasOwnProperty(t)) { swap(nd, MAP[t]); continue; }
        if (inAuth && t.indexOf('ادناه ،') > -1 && t.indexOf('ارسال') > -1) {
          nd.nodeValue = nd.nodeValue.replace('ادناه ،', 'أدناه،').replace('ارسال', 'إرسال');
        }
      }
      if (inCart && document.title.indexOf('سلة المشتريات') > -1) document.title = document.title.replace('سلة المشتريات', 'سلة التبرعات');
    }
    function watch(){ if (mo && document.body) mo.observe(document.body, {childList:true, subtree:true, characterData:true}); }
    function run(){
      try{ if (mo) mo.disconnect(); work(); }catch(e){}
      watch();
    }
    function start(){
      run();
      if (window.MutationObserver){
        mo = new MutationObserver(function(){ clearTimeout(timer); timer = setTimeout(run, 100); });
        watch();
        setTimeout(function(){ try{ mo.disconnect(); mo = null; }catch(e){} }, 60000);
      }
    }
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }catch(err){}
})();

/* HM-STICKY-DONATE: on phones, a "تبرع الآن" bar at the bottom of opportunity pages until the real button is on screen. Color = the real button's own color (fallback #507a62). 2026-11-21 */
(function(){
  if (!/\/products\/[^\/]+/.test(location.pathname)) return;
  var mq = window.matchMedia('(max-width:767px)');
  function start(){
    var add = document.getElementById('add');
    if (!add || document.getElementById('hm-sticky-donate')) return;
    var cs = getComputedStyle(add);
    var bg = cs.backgroundColor;
    if (!bg || bg === 'transparent' || /rgba\(0, 0, 0, 0\)/.test(bg)) bg = '#507a62';
    var bar = document.createElement('div');
    bar.id = 'hm-sticky-donate';
    bar.setAttribute('aria-hidden', 'true');
    var b = document.createElement('button');
    b.type = 'button';
    b.tabIndex = -1;
    b.textContent = 'تبرع الآن';
    b.style.cssText = 'all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:100%;height:48px;border-radius:' + cs.borderRadius + ';background:' + bg + ';color:#fff;font-family:' + cs.fontFamily + ';font-weight:700;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.18);outline-offset:2px';
    b.style.setProperty('font-size', '20px', 'important');
    b.style.setProperty('line-height', '1.3', 'important');
    b.addEventListener('focus', function(){ b.style.outline = '2px solid ' + bg; });
    b.addEventListener('blur', function(){ b.style.outline = 'none'; });
    bar.appendChild(b);
    function place(){
      var tb = document.querySelector('.kalles_toolbar');
      var tbh = (tb && tb.offsetHeight) ? Math.max(0, window.innerHeight - tb.getBoundingClientRect().top) : 0;
      if (tbh > 120) tbh = 0;
      bar.style.bottom = (tbh + 8) + 'px';
    }
    bar.style.cssText = 'position:fixed;z-index:340;right:10px;left:76px;bottom:8px;transform:translateY(160%);opacity:0;transition:transform .35s,opacity .25s;pointer-events:none';
    document.body.appendChild(bar);
    b.addEventListener('click', function(){
      var f = add.closest('form');
      var form = (f && f.querySelector('.product-shares')) || add;
      form.scrollIntoView({behavior:'smooth', block:'center'});
    });
    var shown = false, last = false;
    function set(v){
      v = v && mq.matches;
      if (v === shown) return;
      shown = v;
      if (v) place();
      bar.style.transform = v ? 'none' : 'translateY(160%)';
      bar.style.opacity = v ? '1' : '0';
      bar.style.pointerEvents = v ? 'auto' : 'none';
      bar.setAttribute('aria-hidden', v ? 'false' : 'true');
      b.tabIndex = v ? 0 : -1;
      document.documentElement.classList.toggle('hm-sticky-on', v);
    }
    if (mq.addEventListener) mq.addEventListener('change', function(){ set(last); }); else if (mq.addListener) mq.addListener(function(){ set(last); });
    function check(){
      last = add.getBoundingClientRect().top > (window.innerHeight - 64);
      set(last);
    }
    var queued = false;
    function onScroll(){
      if (queued) return;
      queued = true;
      setTimeout(function(){ queued = false; check(); }, 60);
    }
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    check();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
/* HM-FOOTER-PAIR: on phones, the "—" of «روابط قد تهمك» or «المساعدة» opens or closes both lists together. 2026-11-21 */
(function(){
  function pair(){
    var c = document.querySelectorAll('.footer__top .row>.col-12');
    if (c.length < 4) return null;
    var a = c[1].querySelector('.widget'), b = c[2].querySelector('.widget');
    return a && b ? [a, b] : null;
  }
  var busy = false;
  document.addEventListener('click', function(e){
    if (busy || !window.matchMedia('(max-width:767px)').matches) return;
    var h = e.target.closest && e.target.closest('.footer__top h3.widget-title');
    if (!h) return;
    var p = pair(); if (!p) return;
    var me = h.closest('.widget');
    var other = me === p[0] ? p[1] : (me === p[1] ? p[0] : null);
    if (!other) return;
    setTimeout(function(){
      var open = me.classList.contains('footer_opened');
      if (other.classList.contains('footer_opened') !== open){
        var oh = other.querySelector('h3.widget-title');
        if (oh){ busy = true; oh.click(); busy = false; }
      }
    }, 80);
  }, true);
})();
/* HM-WA-LIFT: on phones, the WhatsApp button moves up when the bottom green strip reaches it, so it never covers the license line. 2026-11-21 */
(function(){
  var mq = window.matchMedia('(max-width:767px)');
  function check(){
    var wa = document.querySelector('.whatsappWrapper'), fb = document.querySelector('.footer__bot');
    if (!wa || !fb) return;
    if (!mq.matches){ wa.style.transform = ''; return; }
    var bottomEdge = window.innerHeight - (parseFloat(getComputedStyle(wa).bottom) || 0);
    var lift = Math.max(0, Math.round(bottomEdge - (fb.getBoundingClientRect().top - 12)));
    wa.style.transform = lift ? 'translateY(-' + lift + 'px)' : '';
  }
  var queued = false;
  function onScroll(){
    if (queued) return;
    queued = true;
    setTimeout(function(){ queued = false; check(); }, 60);
  }
  window.addEventListener('scroll', onScroll, {passive: true});
  window.addEventListener('resize', onScroll);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  window.addEventListener('load', check);
  setTimeout(check, 2000);
})();

/* ============================================================
   إخفاء «العناوين» نهائياً (متجر تبرعات لا يحتاج عناوين):
   1) إخفاء الرابط في القائمة والجوال وصفحة الحساب
   2) تحويل صفحة /account-addresses إلى /account-orders
   الإيقاف السريع: احذف هذا الجزء كاملاً.
   ============================================================ */
(function(){
  try {
    var pa = location.pathname;
    if (/^\/(?:[a-z]{2}\/)?account-addresses(\/|$)/.test(pa)) { location.replace('/account-orders'); return; }
    if (document.getElementById('hm-noaddr-css')) return;
    var st = document.createElement('style');
    st.id = 'hm-noaddr-css';
    st.appendChild(document.createTextNode('.sp-myaccount-nav-link--edit-address, a[href*="account-addresses"] { display: none !important; } ul.nt_mb_menu > li.menu-item:has(> a[href*="account-addresses"]), ul.pa.pe_none > li:has(> a[href*="account-addresses"]) { display: none !important; }'));
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();

/* ============================================================
   HM-RECEIPT-LOADER — يحمّل receipt.js («تحميل الإيصال» + صفحة التحقق + «طلباتي وإيصالاتي») من نفس رقم الـcommit
   يعمل فقط في صفحات الفاتورة والشكر وطلباتي، أو مع #receipt=
   الإيقاف السريع: RECEIPT_ON=0 في شيت «إيصالات هامة»، أو احذف هذا الجزء.
   ============================================================ */
(function(){
  try {
    if (document.getElementById('hm-receipt-js')) return;
    var p = location.pathname, h = location.hash || '';
    if (h === '#iysali') { location.replace('/account-orders'); return; }   /* «إيصالي»: صفحة طلباتي في زد */
    if (!/^\/(o\/[A-Za-z0-9]{6,24}\/inv|(order-completed|orders)\/[A-Za-z0-9]{6,24}\/invoice)/.test(p) && h.indexOf('#receipt=') !== 0 && !/^\/(order-completed|orders)\//.test(p) && h !== '#hadiya-complete' && p !== '/account-orders') return;
    var me = document.currentScript && document.currentScript.src;
    if (!me) { var s = document.querySelector('script[src*="hamah-widgets.js"]'); me = s && s.src; }
    if (!me || me.indexOf('hamah-widgets.js') < 0) return;
    var r = document.createElement('script');
    r.id = 'hm-receipt-js'; r.defer = true; r.charset = 'utf-8';
    r.src = me.replace(/hamah-widgets\.js(\?.*)?$/, 'receipt.js');
    (document.head || document.documentElement).appendChild(r);
  } catch (e) {}
})();

/* ============================================================
   HM-HIDE-ZID — يخفي «صنع بواسطة زد» وشريطه الرمادي في صفحات الدخول والدفع والشكر والفاتورة (مسموح للجمعية 2026-11-25)
   ويخفي نافذة «اختم شرائك بتبرع» (مزيد بلس) في صفحتي الشكر والفاتورة حتى يوقفها دعم زد.
   للإلغاء: احذف هذا الجزء.
   ============================================================ */
(function(){
  try {
    var css = 'a.footer-marketing-link{display:none!important}';
    if (/^\/(order-completed|orders|o)\//.test(location.pathname)) css += '#mazeedplus-bottom-sheet-container{display:none!important}';
    var s = document.createElement('style');
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
    var extra = function (p, a) {   /* هل في الأب صورة أو حقل أو زر خارج رابط زد؟ */
      var x = p.querySelectorAll('img,svg,input,button,select,iframe');
      for (var i = 0; i < x.length; i++) if (!a.contains(x[i])) return true;
      return false;
    };
    var hide = function () {
      document.querySelectorAll('a.footer-marketing-link').forEach(function (a) {
        var e = a, t = (a.textContent || '').trim(), n = 0;   /* حتى 6 مستويات */
        while (t && n < 6 && e.parentElement && e.parentElement !== document.body && (e.parentElement.textContent || '').trim() === t && !extra(e.parentElement, a)) { e = e.parentElement; n++; }
        e.style.setProperty('display', 'none', 'important');
      });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hide); else hide();
    setTimeout(hide, 1500); setTimeout(hide, 4000); setTimeout(hide, 8000);
  } catch (e) {}
})();

/* ============================================================
   HM-HIDE-FAB — يخفي زر التبرع السريع الجانبي (#quickDonationFab) في صفحات:
   الشكر والفاتورة والإيصال (/order-completed، /orders، /o)، «طلباتي» (/account-orders)، السلة (/cart)، والإهداء (#hadiya…)، وأثناء فتح نافذة الإهداء أو الإيصال.
   طلب عبدالله 2026-11-25 (كان يغطي زر «الإيصال» على الجوال). للإلغاء: احذف هذا الجزء.
   ============================================================ */
(function(){
  try {
    var s = document.createElement('style');
    s.textContent = 'html.hm-nofab #quickDonationFab,body:has(.hmg-ov) #quickDonationFab,body:has(.hmr-ov) #quickDonationFab{display:none!important}';
    (document.head || document.documentElement).appendChild(s);
    var set = function () {
      var p = location.pathname, h = location.hash || '';
      var off = /^\/(order-completed|orders|o)\//.test(p) || p === '/account-orders' || /^\/cart(\/|$)/.test(p) || h.indexOf('#hadiya') === 0;
      document.documentElement.classList.toggle('hm-nofab', off);
    };
    set();
    window.addEventListener('hashchange', set);
  } catch (e) {}
})();

/* ============================================================
   HM-SITENAME (2026-11-26) — اسم الموقع لقوقل + تصحيح شعار المنظمة، للصفحة الرئيسية فقط
   يضيف بيانات WebSite (الاسم الكامل + أسماء بديلة بلا كلمة «متجر») ويصحّح شعار Organization الذي يضعه زد.
   للإلغاء: احذف هذا الجزء.
   ============================================================ */
(function(){
  try {
    if (location.pathname !== '/' && location.pathname !== '') return;
    var LOGO = 'https://media.zid.store/a2fcf162-43b5-476a-bdf9-09216baee072/dab64269-9328-4c6e-9146-9ce41157ce99.png';
    if (!document.getElementById('hm-website-ld')) {
      var s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'hm-website-ld';
      s.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://hamh.sa/#website",
        "name": "جمعية هامة – تبرعات",
        "alternateName": ["جمعية هامة تبرعات", "جمعية هامة لخدمة الحجاج والمعتمرين", "جمعية هامة", "hamh.sa"],
        "url": "https://hamh.sa/",
        "inLanguage": "ar"
      });
      document.head.appendChild(s);
    }
    var og = document.querySelector('meta[property="og:site_name"]');
    if (og) og.setAttribute('content', 'جمعية هامة – تبرعات');
    var ss = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < ss.length; i++) {
      var d;
      try { d = JSON.parse(ss[i].textContent); } catch (e) { continue; }
      if (d && d['@type'] === 'Organization') {
        d.logo = LOGO;
        d.alternateName = ["جمعية هامة لخدمة الحجاج والمعتمرين", "جمعية هامة"];
        ss[i].textContent = JSON.stringify(d);
      }
    }
  } catch (e) {}
})();

/* HM-BANK-BOX — صندوق بيانات التحويل البنكي: يحمّل bank-box.js من نفس الـcommit */
(function () {
  try {
    var s = document.currentScript && document.currentScript.src;
    if (!s) {
      var all = document.getElementsByTagName('script');
      for (var i = all.length - 1; i >= 0; i--) {
        if (/hamah-widgets[^\/]*\/hamah-widgets\.js/.test(all[i].src || '')) { s = all[i].src; break; }
      }
    }
    if (!s || window.__hmBankLoad) return;
    window.__hmBankLoad = 1;
    var g = document.createElement('script');
    g.src = s.split('?')[0].replace(/hamah-widgets\.js$/, 'bank-box.js');
    g.async = true;
    (document.head || document.documentElement).appendChild(g);
  } catch (e) { /* لا يوقف باقي الودجات */ }
})();

/* HM-QUICK-AMOUNTS: restores the quick-donation window look: heart picture, ready amount buttons (50/150/300/500/1000) and payment logos. Visual only: never touches #quickDonationSubmit or its checks. */
(function () {
  try {
    if (/^\/([a-z]{2}\/)?(checkout|payment|auth)/.test(location.pathname)) return;
    function run() { try { runInner(); } catch (e) { /* never break the page */ } }
    function runInner() {
      var M = document.querySelector('.quick-donation-modal');
      if (!M) return;
      var body = M.querySelector('.quick-donation-modal__body');
      if (!body) return;
      var hero = body.querySelector('.quick-donation-hero');
      var info = body.querySelector('.quick-donation-info');
      var custom = body.querySelector('.quick-donation-custom');
      var sub = body.querySelector('#quickDonationSubmit');
      var inp = M.querySelector('#quickDonationInput');
      if (!hero || !info || !custom || !sub || !inp) return;
      if (!(inp instanceof HTMLInputElement)) return;
      /* if the theme (or an earlier run) already drew the buttons or logos, do nothing */
      if (body.querySelector('.quick-donation-amounts') || body.querySelector('.quick-donation-payments')) return;

      if (!document.getElementById('hm-qd-style')) {
        var st = document.createElement('style');
        st.id = 'hm-qd-style';
        st.textContent =
          'html body .quick-donation-modal .quick-donation-hero__placeholder{display:none!important}' +
          'html body .quick-donation-modal .quick-donation-modal__title{font-size:26px!important;line-height:1.35!important}' +
          'html body .quick-donation-modal .hm-qd-heart{display:block;margin:0 auto;grid-area:1/1/4;place-self:center;width:70px;height:72px;background:url(data:image/webp;base64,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) center/contain no-repeat}' +
          'html body .quick-donation-modal{max-height:min(560px,calc(100dvh - 24px))!important;overflow-y:auto!important;overscroll-behavior:contain;border-radius:16px!important}' +
          'html body .quick-donation-modal .quick-donation-amounts{display:flex!important;flex-wrap:wrap;gap:8px;margin-bottom:10px!important}' +
          'html body .quick-donation-modal .quick-donation-amount{flex:1 1 calc(33.333% - 8px)!important;min-width:0!important;height:42px;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:0 8px!important;font-family:inherit;font-size:16px!important;font-weight:700!important;color:#222!important;background:#f3f3f3!important;border:2px solid transparent!important;border-radius:40px!important;cursor:pointer}' +
          'html body .quick-donation-modal .quick-donation-amount svg{width:13px;height:14px;fill:currentColor}' +
          'html body .quick-donation-modal .quick-donation-amount.hm-qd-named{flex:1 1 calc(50% - 8px)!important;flex-direction:column!important;gap:2px!important;height:auto!important;min-height:62px;padding:8px 6px!important;background:#fff!important;border:1.5px solid #E3E7E5!important;border-radius:14px!important}' +
          'html body .quick-donation-modal .quick-donation-amount.hm-qd-named:last-child:nth-child(odd){flex-basis:100%!important}' +
          'html body .quick-donation-modal .quick-donation-amount.hm-qd-named.is-selected{background:#fff!important;border-color:#0E6B58!important;box-shadow:inset 0 0 0 1px #0E6B58}' +
          'html body .quick-donation-modal .quick-donation-amount.hm-qd-named .hm-qd-name{color:#A8864A!important;font-size:15px;font-weight:700;line-height:1.4;text-align:center}' +
          'html body .quick-donation-modal .quick-donation-amount.hm-qd-named .hm-qd-amt{color:#6B7280!important;font-size:13px;font-weight:500;line-height:1.4}' +
          'html body .quick-donation-modal .quick-donation-amount.is-selected{background:#507a62!important;border-color:#507a62!important;color:#fff!important}' +
          'html body .quick-donation-modal .quick-donation-amount:focus-visible{outline:2px solid #2e6b63!important;outline-offset:2px}' +
          'html body .quick-donation-modal .quick-donation-payments{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin-top:12px;padding:0}' +
          'html body .quick-donation-modal .quick-donation-payments__icon{height:24px;width:auto;max-width:52px;object-fit:contain}';
        document.head.appendChild(st);
      }

      if (!hero.querySelector('.hm-qd-heart')) {
        var h = document.createElement('span');
        h.className = 'hm-qd-heart';
        h.setAttribute('aria-hidden', 'true');
        hero.insertBefore(h, hero.firstChild);
      }

      var riyal = document.querySelector('svg.riyal-svg');
      var box = document.createElement('div');
      box.className = 'quick-donation-amounts';
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', 'مبالغ جاهزة');
      function setVal(v) {
        try {
        var d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
        d.set.call(inp, String(v));
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
        } catch (e) { /* ignore */ }
      }
      function sync() {
        try {
        var cur = String(Number(inp.value));
        box.querySelectorAll('.quick-donation-amount').forEach(function (x) {
          var on = x.getAttribute('data-amount') === cur;
          x.classList.toggle('is-selected', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        } catch (e) { /* ignore */ }
      }
      var amts = [50, 150, 300, 500, 1000], names = null, snapDef = 0;
      try {
        /* HM-SNAP-MODE: زائر سناب (نفس مفتاح gift.js) يرى أزراراً بأسماء تبدأ من 40، والمختار 120 */
        var SNAP_ON = true; /* نفس مفتاح الإيقاف في gift.js */
        if (!SNAP_ON || /[?&]hm_snap=0(&|$)/.test(location.search)) throw 0;
        var sv = JSON.parse(localStorage.getItem('hm_snap') || 'null');
        var snapUrl = /[?&](utm_source=snap(chat)?(&|$)|sccid=|hm_snap=1(&|$))/i.test(location.search);
        if (snapUrl || (sv && sv.ts && Date.now() - sv.ts < 24 * 3600e3)) {
          amts = [40, 80, 120, 500, 1000];
          names = ['صدقة الفرد', 'عنك وعن زوجتك', 'عنك وعن والديك', 'عن أهل بيتك', 'سهم الجود'];
          snapDef = 120;
        }
      } catch (e) { /* المبالغ العادية */ }
      amts.forEach(function (v, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'quick-donation-amount';
        b.setAttribute('data-amount', v);
        b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-label', (names ? names[i] + ' ' : '') + v + ' ريال');
        if (names) {
          b.className += ' hm-qd-named';
          var nm = document.createElement('span');
          nm.className = 'hm-qd-name';
          nm.textContent = names[i];
          b.appendChild(nm);
        }
        var s = document.createElement('span');
        s.textContent = names ? v + ' ريال' : String(v);
        if (names) s.className = 'hm-qd-amt';
        b.appendChild(s);
        if (riyal && !names) {
          var c = riyal.cloneNode(true);
          c.removeAttribute('width');
          c.removeAttribute('height');
          c.removeAttribute('id');
          c.setAttribute('aria-hidden', 'true');
          c.setAttribute('focusable', 'false');
          b.appendChild(c);
        }
        b.addEventListener('click', function () { setVal(v); });
        box.appendChild(b);
      });
      inp.addEventListener('input', sync);
      inp.addEventListener('change', sync);
      var ov = M.closest('.quick-donation-overlay');
      if (ov && window.MutationObserver) new MutationObserver(sync).observe(ov, { attributes: true, attributeFilter: ['class', 'aria-hidden'] });
      body.insertBefore(box, custom);
      if (snapDef && (!inp.value || inp.value === '0')) setVal(snapDef); /* زائر سناب: الخانة تبدأ بالمبلغ المختار */
      sync();

      var pay = document.createElement('div');
      pay.className = 'quick-donation-payments';
      pay.setAttribute('aria-hidden', 'true');
      ['apple_pay.svg', 'samsung_pay.png', 'visa-circle.png', 'mastercard-circle.png', 'mada-circle.png'].forEach(function (f) {
        var i = document.createElement('img');
        i.className = 'quick-donation-payments__icon';
        i.alt = '';
        i.loading = 'lazy';
        i.decoding = 'async';
        i.height = 24;
        i.src = 'https://media.zid.store/static/' + f;
        pay.appendChild(i);
      });
      sub.insertAdjacentElement('afterend', pay);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
    setTimeout(run, 2000);
    document.addEventListener('click', function () { setTimeout(run, 60); }, true);
  } catch (e) { /* never break the page */ }
})();

/* HM-TEXT-FIX 2026-12-14 (ملف 275، باعتماد عبدالله): تصحيح نصوص القالب الثابتة في كل الصفحات.
   يطابق النص كاملاً فقط (عقد النص وplaceholder وaria-label وtitle وقيمة أزرار input)، ويراقب ما يُضاف بعد التحميل. */
(function () {
  'use strict';
  if (window.__hamahTextFix) return;
  var FIX = {
    'تبرع الان': 'تبرع الآن',
    'ادخل المبلغ': 'أدخل المبلغ',
    /* HM-OTHER-AMOUNT 2026-12-30: قاعدة عبدالله لكل المتاجر، خانة المبلغ الحر */
    'او ادخل مبلغ اخر': 'تبرع بما تجود به نفسك',
    'أو أدخل مبلغاً آخر': 'تبرع بما تجود به نفسك',
    'ادخل مبلغ اخر': 'تبرع بما تجود به نفسك',
    'أدخل مبلغاً آخر': 'تبرع بما تجود به نفسك',
    'تبرع بمبلغ اخر': 'تبرع بما تجود به نفسك',
    'تبرع بمبلغ آخر': 'تبرع بما تجود به نفسك',
    'اضف تقييم': 'أضف تقييماً',
    'ارسل تعلقيك': 'أرسل تعليقك',
    'تم اكتمال الحالة و الحمد لله': 'تم اكتمال الحالة والحمد لله',
    'الاقسام': 'الأقسام',
    'الاسئلة الشائعة': 'الأسئلة الشائعة',
    'عذرا لم نجد تبرعات تطابق كلمات البحث المدخله': 'عذراً، لم نجد تبرعات تطابق كلمات البحث المدخلة',
    'ارفاق رسالة:': 'إرفاق رسالة:',
    'ارفاق رسالة': 'إرفاق رسالة',
    'اغلاق': 'إغلاق',
    'إستبدل نقاطك بمكافات': 'استبدل نقاطك بمكافآت',
    'إعرف المزيد': 'اعرف المزيد',
    'الاكثر تداولاً': 'الأكثر تداولاً',
    'الاكثر تداولا': 'الأكثر تداولاً',
    'الأقل سعر': 'الأقل سعراً',
    'الأعلى سعر': 'الأعلى سعراً',
    'تسجيل دخول': 'تسجيل الدخول',
    'مكة المكرمة - السعودية - 2907 حي حي الصفاء': 'مكة المكرمة - السعودية - 2907 حي الصفاء'
  };
  var ATTRS = ['placeholder', 'aria-label', 'title', 'value'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, TITLE: 1 };
  var hits = window.__hamahTextFix = {};
  function fixed(s, keepSpace) {
    if (!s || s.length > 400) return null;
    var k = s.replace(/\s+/g, ' ').trim();
    if (!k || k.length > 60 || !Object.prototype.hasOwnProperty.call(FIX, k)) return null;
    hits[k] = (hits[k] || 0) + 1;
    return keepSpace ? s.match(/^\s*/)[0] + FIX[k] + s.match(/\s*$/)[0] : FIX[k];
  }
  function fixText(n) {
    var p = n.parentNode;
    if (p && SKIP[p.nodeName]) return;
    var r = fixed(n.nodeValue, true);
    if (r !== null && r !== n.nodeValue) n.nodeValue = r;
  }
  function fixAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (a === 'value' && !(el.nodeName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type))) continue;
      var v = el.getAttribute(a);
      if (!v) continue;
      var r = fixed(v, false);
      if (r !== null && r !== v) { el.setAttribute(a, r); if (a === 'value') el.value = r; }
    }
  }
  function scan(root) {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    fixAttrs(root);
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],input[value]');
    for (var i = 0; i < els.length; i++) fixAttrs(els[i]);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) fixText(n);
  }
  try {
    scan(document.documentElement);
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) scan(m.addedNodes[j]); }
        else if (m.type === 'characterData') { fixText(m.target); }
        else { fixAttrs(m.target); }
      }
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { scan(document.documentElement); });
  } catch (e) { /* لا يوقف المتجر */ }
})();

/* HM-TYPE-SCALE 2026-12-16 (معتمد من عبدالله، ملفات 299–301): أحجام موحدة لكل الصفحات + السلة + القائمة العريضة +
   الشريط الرسمي سطر واحد + توحيد الأخضر + الأزرار العائمة + إخفاء الإشعار في المشروع والسلة (جوال).
   تنسيق فقط، لا يغيّر أي نص. لا يعمل في الدفع والدخول. للإيقاف: ON = false */
(function () {
  var ON = true;
  try {
    var path = location.pathname.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';
    if (!ON || /^\/(checkout|payment|auth)(\/|$)/.test(path) || document.getElementById('hm-type-scale')) return;
    var N = '#nt_wrapper ', D = N + '.main-product-info-sticky.mt__30 ', C = N + '.cart-product-row .cart-product-col-details';
    var B = 'html body .hg-bar ', M = '#ntheader li.menu_wid_cus>a.lh__1';
    var css = [
      '#nt_wrapper{--hm-h1:clamp(25px,22.9px + .8vw,34px);--hm-h2:clamp(22px,20.3px + .7vw,30px);--hm-h3:clamp(18px,17.8px + .3vw,22px);--hm-b2:clamp(17px,16.6px + .1vw,18px)}',
      /* العناوين */
      N + '.page-head h1,' + N + 'h1.product_title{font-size:var(--hm-h1)!;line-height:1.3!;font-weight:700!;text-wrap:balance}',
      N + 'h1.product_title{font-size:min(6.15vw,var(--hm-h1))!}',
      N + 'h3.section-title:not(.flex),' + N + '.hm-reviews h2{font-size:var(--hm-h2)!;line-height:1.3!;font-weight:700!}',
      N + 'h3.hm-title{line-height:1.4!}',
      /* البطاقات والخانات */
      N + '.nt_pr .hm-card-desc{padding-inline:0!;margin-inline:0!}',
      N + '.hm-sa{font-size:15px!;font-weight:400!;color:#5F6B66!}',
      N + 'input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]):not([type=range]),' + N + 'textarea,' + N + 'select{font-size:16px!}',
      N + 'input::placeholder,' + N + 'textarea::placeholder{color:#5F6B66!;opacity:1!}',
      /* الأزرار */
      N + '.nt_pr .single_add_to_cart_button .txt_add,' + N + 'a#add.single_add_to_cart_button,' + N + 'a#add.single_add_to_cart_button .txt_add,' + N + '.cart_page_section a.btn_checkout.button{font-size:var(--hm-h3)!;font-weight:700!;line-height:1.2!;white-space:nowrap!}',
      N + '.nt_pr a.hmg-clink span,' + D + '.hm-desc-wa,' + D + '.hm-desc-wa *,' + N + '.hm-body a.hm-btn,' + N + '.txt_h_tab{font-size:var(--hm-b2)!;font-weight:700!;line-height:1.3!}',
      N + 'a#add.single_add_to_cart_button,' + N + '.cart_page_section a.btn_checkout.button,' + N + 'a.hmg-pbtn{min-height:48px!}',
      /* زر الإهداء ينسخ حجم زر التبرع (copyLook في gift.js)؛ نثبت نصه أصغر ليبقى ثانوياً */
      N + 'a.hmg-pbtn span{font-size:16px!}',
      N + '.txt_h_tab{color:#0F1F19!}',
      /* وصف المشروع والصفحات النصية والتذييل */
      D + 'h2,' + D + 'h2 strong{font-size:clamp(19px,6vw,30px)!}',
      D + 'h2{line-height:1.35!;text-wrap:balance}',
      D + '.hm-desc-note,' + D + '.hm-desc-note *{font-size:15px!;font-weight:400!;line-height:1.7!;color:#5F6B66!}',
      N + 'pre p.hm-doc-h,' + N + 'pre p.hm-doc-h *{font-size:var(--hm-h3)!;font-weight:700!;line-height:1.4!;color:#0F1F19!}',
      N + 'pre h5{font-size:14px!;font-weight:400!;line-height:1.6!;color:#5F6B66!}',
      N + '.footer__top .footer-contact p,' + N + '.footer__top li.menu-item a{font-size:16px!;color:#5F6B66!}',
      /* السلة */
      N + '.cart_page_section .cart_tot_price,' + N + '.cart_page_section .cart_tot_price *{font-size:var(--hm-h3)!;font-weight:700!;color:#116661!}',
      N + '.cart_page_section .cart__footer .col-12.col-md-auto>strong{font-size:16px!;font-weight:700!;color:#0F1F19!}',
      C + ' h1{font-size:clamp(14px,4.4vw,22px)!;line-height:1.35!;margin:0!;text-wrap:balance;overflow-wrap:break-word}',
      C + ' h1 a{font-size:inherit!;line-height:inherit!}',
      N + '.cart_page_section:has(.cart-product-row){margin-top:16px!}',
      N + '.cart-product-row-wrapper{padding-top:12px!;padding-bottom:12px!}',
      N + '.cart_page_section .cart__footer{margin-top:16px!}',
      '@media (min-width:768px){' + N + '.cart_page_section:has(.cart-product-row){margin-top:0!}' + N + '.cart-product-row-wrapper{padding-top:16px!;padding-bottom:16px!}' + N + '.cart_page_section .cart__footer{margin-top:24px!}}',
      '@media (min-width:768px) and (max-width:991px){' + C + ' h1{font-size:clamp(14.5px,1.9vw,16.4px)!}' + N + 'h1.product_title{font-size:25px!}' + D + 'h2,' + D + 'h2 strong{font-size:24px!}}',
      '@media (max-width:767px){' + C + '{flex-grow:1!;min-width:0!;max-width:none!;padding-bottom:6px!}' + C + ' h1{width:auto!;max-width:none!}}',
      '@media (max-width:359px){' + N + '.nt_pr .product-inner h3.product-title{font-size:16px!}}',
      /* القائمة العلوية */
      M + '{font-weight:700!}',
      '@media (min-width:1025px) and (max-width:1199px){' + M + '{padding-left:8px!;padding-right:8px!;font-size:14px!}}',
      /* الشريط الرسمي سطر واحد (جوال): علم 27×18 وعبارة أقصر. 20.8 = عرض العبارة عند خط 1px */
      '@media (max-width:768.9px){' + B + '.hg-head{display:grid!;align-items:center!;grid-template-columns:auto minmax(0,1fr) auto!;gap:7px!;position:relative!;min-height:40px!;margin-inline:-4px!}' + B + '.hg-flag{grid-area:1/1!;width:27px!;height:18px!}' + B + '.hg-title{grid-area:1/2!;white-space:nowrap!;font-size:min(14px,calc((84.4vw - 72px)/20.8),calc((100vw - 127px)/20.8))!}' + B + '.hg-btn{grid-area:1/3!;width:auto!;margin:0!;padding:0!;gap:3px!}' + B + '.hg-btn span{font-size:max(8px,calc(.75 * min(14px,calc((84.4vw - 72px)/20.8),calc((100vw - 127px)/20.8))))!;white-space:nowrap!}' + B + '.hg-btn::after{content:""!;position:absolute!;inset:0!}}',
      /* قياس بعرض الشريط نفسه: لا يلتصق إن وُجد شريط تمرير جانبي */
      '@supports (width:1cqi){html body .hg-bar{container-type:inline-size}@media (max-width:768.9px){' + B + '.hg-title{font-size:min(14px,calc((84.4cqi - 72px)/20.8),calc((100cqi - 127px)/20.8))!}' + B + '.hg-btn span{font-size:max(8px,calc(.75 * min(14px,calc((84.4cqi - 72px)/20.8),calc((100cqi - 127px)/20.8))))!}}}',
      '@media (min-width:769px){' + B + '.hg-btn,' + B + '.hg-btn span{font-size:11px!}}' + B + '.hg-btn,' + B + '.hg-btn span{font-weight:400!}',
      /* أخضر الشعار (الهدية hm-av-gift لا تُلمس) */
      N + '.hm-live-head h3,' + N + '.hm-reviews h2,' + N + '.hm-live-txt b,' + N + '.hm-quote{color:#116661!}',
      N + '.hm-live-cta a,' + N + '.hm-bk-fold-btn,' + N + '.hm-live-av:not(.hm-av-gift){background:#116661!}',
      /* الأزرار العائمة والإشعار في الجوال */
      '@media (max-width:767px){.whatsappWrapper{left:4px!}#quickDonationFab{scale:.8!;transform-origin:left center}html.hm-notoast .hm-toast{display:none!}}',
      /* الإشعار مخفي هنا، فلا يختفي زر واتساب معه؛ وزر التبرع الثابت أعرض بجانبه */
      '@media (max-width:767px){html.hm-notoast body:has(.hm-toast.show) .whatsappWrapper{opacity:1!;visibility:visible!;pointer-events:auto!}#hm-sticky-donate{left:54px!}}'
    ].join('\n').replace(/!(?=[;}])/g, '!important');
    if (/^\/(products\/[^\/]+|cart(\/|$))/.test(path)) document.documentElement.classList.add('hm-notoast');
    var st = document.createElement('style');
    st.id = 'hm-type-scale';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);

    /* يضيف أصنافاً فقط */
    var cl = function (s) { return (s || '').replace(/\s+/g, ' ').trim(); };
    var tag = function () {
      var w = document.getElementById('nt_wrapper'); if (!w) return;
      var d = w.querySelector('.main-product-info-sticky.mt__30');
      if (d) {
        var a = d.querySelector('a[href*="wa.me"],a[href*="whatsapp"]');
        if (a) a.classList.add('hm-desc-wa');
        d.querySelectorAll('p').forEach(function (p) {
          if (cl(p.textContent).indexOf('لتوثيق مساهمتك') === 0 && !(a && p.contains(a))) p.classList.add('hm-desc-note');
        });
      }
      w.querySelectorAll('pre p').forEach(function (p) {
        if (p.querySelector('a,button,img')) return;
        var s = p.querySelector('strong,b'), t = cl(p.textContent);
        if (s && t && t.length <= 90 && cl(s.textContent) === t) p.classList.add('hm-doc-h');
      });
    };
    tag();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tag);
    window.addEventListener('load', function () { tag(); setTimeout(tag, 1500); });
  } catch (e) { /* لا يوقف المتجر */ }
})();

/* HM-CART-AMOUNT 2026-12-16 (معتمد من عبدالله): القالب يعيد رسم صفوف السلة بعد أي تغيير (مبلغ، حذف، «زِد أجرك»)
   ولا يربط خانات المبلغ الجديدة، فيظهر المبلغ المكتوب ولا يُحفظ. نربطها بدالة القالب نفسها بعد كل رسم. */
(function () {
  if (!/^\/(?:(?:ar|en)\/)?cart(\/|$)/.test(location.pathname)) return;
  var inputs = function () { return [].slice.call(document.querySelectorAll('.cart-donation-input')); };
  var mark = function () { inputs().forEach(function (i) { i.__hmBound = 1; }); };
  function rebind() {
    try {
      var all = inputs();
      /* خانة مربوطة من قبل = لم يُعد الرسم، فلا نربط مرتين */
      if (!all.length || all.some(function (i) { return i.__hmBound; })) return;
      if (typeof window.setDonationFormInputListener === 'function') { window.setDonationFormInputListener(); mark(); }
    } catch (e) { /* لا يوقف السلة */ }
  }
  function install() {
    var orig = window.cartProductsHtmlChanged;
    if (typeof orig !== 'function') return false;
    if (orig.__hmAmt) return true;
    mark();
    var w = function () { var r = orig.apply(this, arguments); rebind(); return r; };
    w.__hmAmt = 1;
    if (orig.__hmAj) w.__hmAj = 1;
    window.cartProductsHtmlChanged = w;
    return true;
  }
  var n = 0;
  (function wait() { if (!install() && n++ < 100) setTimeout(wait, 150); })();
})();

/* HM-TOPBAR-PHRASE 2026-12-16 (معتمد من عبدالله): عبارة أقصر في الشريط الرسمي على الجوال فقط؛ الكمبيوتر يبقى بالعبارة الكاملة. */
(function () {
  var SHORT = 'موقع رسمي لجمعية أهلية مسجلة في السعودية';
  try {
    var mq = window.matchMedia('(max-width:768.9px)'), full = null, n = 0;
    var apply = function () {
      var t = document.querySelector('.hg-bar .hg-title');
      if (!t) return false;
      if (full === null) full = t.textContent;
      var want = mq.matches ? SHORT : full;
      if (t.textContent !== want) t.textContent = want;
      return true;
    };
    (function wait() { if (!apply() && n++ < 200) setTimeout(wait, 50); })();
    if (mq.addEventListener) mq.addEventListener('change', apply); else if (mq.addListener) mq.addListener(apply);
  } catch (e) { /* يبقى النص الأصلي */ }
})();

/* HM-AMOUNT-CLIP 2026-12-16: حروف نص خانة المبلغ كانت مقصوصة داخل الخانة (ارتفاع سطر القالب 18 لا يكفي خط Almarai) */
(function () {
  try {
    var s = document.createElement('style'); s.id = 'hm-amount-clip';
    s.textContent = 'input[name="quantity"]::placeholder,#quickDonationInput::placeholder{line-height:1.7!important;overflow:visible!important}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { /* لا شيء */ }
})();

/* HM-NCNP-BAR 2026-12-20 (معتمد من عبدالله 21:56، ملف 324، مراجعة Fable): الشريط الرسمي والنافذة بخط المركز الوطني
   (IBM Plex Sans Arabic، ملفات woff2 في fonts/plex، رخصة OFL) وبأحجامه وسماكاته، ورمز المركز في أول سطر التسجيل.
   الخط يُطبّق فقط بعد تحميله (الصنف hm-plex)؛ قبله يبقى الشريط كما كان. لا يعمل في الدفع والدخول. للإيقاف: ON = false */
(function () {
  var ON = true;
  try {
    var path = location.pathname.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';
    if (!ON || /^\/(checkout|payment|auth)(\/|$)/.test(path) || document.getElementById('hm-ncnp-bar')) return;
    var me = document.currentScript && document.currentScript.src;
    if (!me) { var sc = document.querySelector('script[src*="hamah-widgets.js"]'); me = sc && sc.src; }
    if (!me || me.indexOf('hamah-widgets.js') < 0) return;
    var base = me.replace(/hamah-widgets\.js(\?.*)?$/, '');
    /* خط مصغّر (17KB للوزن: الحروف العربية والأرقام والعلامات في ملف واحد، pyftsubset من خط IBM الرسمي، OFL).
       font-display:block = لا يظهر الخط القديم؛ النص ينتظر الخط حتى 3 ثوانٍ كحد أقصى من المتصفح نفسه. */
    /* نفس العنوان المكتوب في «كود Css الخاص» (HM-PLEX-HEAD) حتى لا يُنزَّل الخط مرتين */
    var FONTS = 'https://cdn.jsdelivr.net/gh/Hamah11/hamah-widgets@03e9953c76197a9d268715bf46292f40ca2c921d/fonts/plex-sub/';
    var ff = '';
    [400, 500, 600].forEach(function (w) {
      ff += '@font-face{font-family:"IBM Plex Sans Arabic";font-style:normal;font-weight:' + w + ';font-display:block;src:url(' + FONTS + 'plex-' + w + '.woff2) format("woff2")}';
    });
    var B = 'html body .hg-bar ', P = 'html.hm-plex body .hg-bar ';
    var css = ff + [
      /* رمز المركز: لا يعتمد على الخط */
      B + '.hg-reg{display:block!;position:relative!;padding-inline-start:50px!}',
      B + '.hg-reg>*:not(.hm-ncnp){display:inline!}',
      B + '.hg-reg>a{margin-inline-start:6px!}',
      B + '.hm-ncnp{display:block!;position:absolute!;inset-inline-start:16px!;top:50%!;transform:translateY(-50%)!;width:22px!;height:30px!;background:url(' + base + 'img/site/ncnp-mark.svg) center/contain no-repeat!}',
      /* أيقونتا الصندوقين بخط رفيع مثل شريط سدايا (Hugeicons المجانية، MIT): مشبك ثم قفل */
      B + '.hg-ic.hm-ic i{display:none!}',
      B + '.hg-ic.hm-ic{background:center/24px 24px no-repeat!}',
      B + '.hg-ic.hm-ic-link{background-image:url(' + base + 'img/site/ic-link.svg)!}',
      B + '.hg-ic.hm-ic-lock{background-image:url(' + base + 'img/site/ic-lock.svg)!}',
      /* زر «كيف تتحقق؟» بلا خلفية عند المرور أو اللمس، مثل المركز الوطني (القالب يلوّن الأزرار) */
      B + '.hg-btn,' + B + '.hg-btn:hover,' + B + '.hg-btn:focus,' + B + '.hg-btn:active{background:none!;background-color:transparent!;color:#1B8354!;box-shadow:none!;border:0!}',
      B + '.hg-btn:hover span,' + B + '.hg-btn:focus span,' + B + '.hg-btn:active span{color:#1B8354!}',
      B + '.hg-btn:focus-visible{outline:2px solid #1B8354!;outline-offset:2px!}',
      /* خط المركز وأحجامه بعد تحميل الخط فقط */
      P + ',' + P + '*:not(i){font-family:"IBM Plex Sans Arabic",system-ui,sans-serif!}',
      P + '.hg-title{font-size:14px!;font-weight:500!;line-height:20px!}',
      P + '.hg-btn,' + P + '.hg-btn span{font-size:14px!;font-weight:400!;line-height:20px!}',
      P + 'h4,' + P + 'h4 span{font-size:16px!;font-weight:600!;line-height:24px!}',
      P + '.hg-box p{font-size:14px!;font-weight:400!;line-height:21px!}',
      P + '.hg-reg,' + P + '.hg-reg *{font-size:14px!;font-weight:400!;line-height:24px!}',
      /* الجوال سطر واحد: العبارة والزر بحجم واحد. 22.4 = عرض العبارة القصيرة + الزر بخط 1px */
      '@media (max-width:768.9px){' + P + '.hg-title,' + P + '.hg-btn span{font-size:min(14px,calc((100vw - 90px)/22.4))!}}',
      '@supports (width:1cqi){@media (max-width:768.9px){' + P + '.hg-title,' + P + '.hg-btn span{font-size:min(14px,calc((100cqi - 90px)/22.4))!}}}',
      /* سطر التسجيل سطر واحد دائماً (بعد تحميل الخط فقط؛ قبله يلتف كما كان). 18.2 = عرض «مسجلة لدى المركز الوطني برقم: 1000688400» بخط 1px (المقاس 17.9)،
         مقيس في المعاينة: الصندوق الداخلي = عرض الشريط − 94، والشريط = الشاشة − 15؛ +8 أمان → 102 (cqi) و117 (vw) */
      P + '.hg-reg,' + P + '.hg-reg *{white-space:nowrap!}',
      '@media (max-width:768.9px){' + P + '.hg-reg,' + P + '.hg-reg *{font-size:min(14px,max(10.5px,calc((100vw - 117px)/18.2)))!}}',
      '@supports (width:1cqi){@media (max-width:768.9px){' + P + '.hg-reg,' + P + '.hg-reg *{font-size:min(14px,max(10.5px,calc((100cqi - 102px)/18.2)))!}}}'
    ].join('\n').replace(/!(?=[;}])/g, '!important');
    var st = document.createElement('style');
    st.id = 'hm-ncnp-bar';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
    /* الخط يُطلب فوراً (لا ينتظر ظهور النص)، والصنف يُضاف بلا انتظار: font-display:block يمنع ظهور الخط القديم */
    if (document.fonts && document.fonts.load) { document.fonts.load('500 14px "IBM Plex Sans Arabic"', 'م1'); document.fonts.load('400 14px "IBM Plex Sans Arabic"', 'ك1'); }
    document.documentElement.classList.add('hm-plex');
    var n = 0;
    (function wait() {
      var reg = document.querySelector('.hg-bar .hg-reg');
      if (!reg) { if (n++ < 200) setTimeout(wait, 50); return; }
      /* نص السطر مثل المركز الوطني: «مسجلة لدى المركز الوطني برقم:» ثم الرقم كما هو. النص الأصلي محفوظ في data-hm-full */
      var REG = 'مسجلة لدى المركز الوطني برقم:';
      for (var i = 0, c = reg.children; i < c.length; i++) {
        var el = c[i];
        if (el.tagName !== 'SPAN' || el.className === 'hm-ncnp' || el.hasAttribute('data-hm-full')) continue;
        if (el.textContent.indexOf('المركز الوطني') < 0) continue;
        el.setAttribute('data-hm-full', el.textContent);
        el.textContent = REG;
        break;
      }
      [].forEach.call(document.querySelectorAll('.hg-bar .hg-box'), function (bx) {
        var ic = bx.querySelector('.hg-ic'); if (!ic || ic.classList.contains('hm-ic')) return;
        ic.classList.add('hm-ic', /HTTPS/.test(bx.textContent) ? 'hm-ic-lock' : 'hm-ic-link');
      });
      if (reg.querySelector('.hm-ncnp')) return;
      var m = document.createElement('span');
      m.className = 'hm-ncnp';
      m.setAttribute('aria-hidden', 'true');
      reg.insertBefore(m, reg.firstChild);
    })();
  } catch (e) { /* لا يوقف المتجر */ }
})();

/* HM-DONATE-PREP v1: قبل «تبرع الآن» نفحص السلة.
   1) سلة محجوزة بدفع لم يكتمل: نفك الحجز (cart.clone) بدل رسالة «لوجود عملية قائمة» التي تتكرر في الصفحات المخزنة.
   2) بعد ضغط Apple Pay ثم إلغائه يبقى المبلغ في السلة، و«تبرع الآن» يضيفه مرة ثانية (40 تصير 80): نحذف سطر نفس المشروع أولاً.
   غير ذلك لا يتغير شيء. أي فشل أو تأخر فوق 4 ثوانٍ: نكمل بزر الثيم الأصلي كما هو. */
(function () {
  try {
    var KEY = 'hmApTap';
    function pid(s) { return String(s || '').replace('product-form-', '').replace(/-/g, ''); }
    function asP(x) { return (x && typeof x.then === 'function') ? x : Promise.resolve(x); }
    document.addEventListener('click', function (e) {
      try {
        var t = e.target;
        if (!t || !t.closest || !t.closest('.apple-pay, #mysr-apple-pay-button')) return;
        var f = document.querySelector('form[id^="product-form-"]');
        if (f) sessionStorage.setItem(KEY, pid(f.id));
      } catch (x) {}
    }, true);
    function prep(formId) {
      var C = window.zid.store.cart, p = pid(formId), tap = '';
      try { tap = sessionStorage.getItem(KEY) || ''; } catch (x) {}
      var work = asP(C.fetch()).then(function (r) {
        var c = r && r.data && r.data.cart;
        if (!c) return;
        var res = !!c.is_reserved;
        if (!res && tap !== p) return;
        var s = res
          ? asP(C.clone()).then(function () { return asP(C.fetch()); }).then(function (r2) { return r2 && r2.data && r2.data.cart; })
          : Promise.resolve(c);
        return s.then(function (c2) {
          if (!c2 || c2.is_reserved) return;
          var ps = c2.products || [];
          for (var i = 0; i < ps.length; i++) {
            if (pid(ps[i].product_id) === p) return asP(C.removeProduct(ps[i].id));
          }
        });
      }).then(function () { try { sessionStorage.removeItem(KEY); } catch (x) {} });
      var timer = new Promise(function (ok) { setTimeout(ok, 4000); });
      return Promise.race([work, timer]);
    }
    var tries = 0;
    function wrap() {
      var o = window.singleProductAddToCartRedirect;
      if (typeof o !== 'function') { if (tries++ < 40) setTimeout(wrap, 500); return; }
      if (o.__hm || typeof Promise !== 'function' || !window.zid || !window.zid.store || !window.zid.store.cart) return;
      var busy = false;
      var w = function (id) {
        if (busy) return;
        busy = true;
        var go = function () { busy = false; o(id); };
        try { prep(id).then(go, go); } catch (x) { go(); }
      };
      w.__hm = 1;
      window.singleProductAddToCartRedirect = w;
    }
    wrap();
  } catch (e) { /* لا يوقف المتجر */ }
})();
