/*! أهدِ من تحب — جمعية هامة (hamh.sa) — gift.js */
(function () {
  'use strict';
  if (window.__hmGift) return;
  window.__hmGift = 1;

  /* ======================= الإعدادات ======================= */

  var API = 'https://script.google.com/macros/s/AKfycbzhRIwPgUiUCsJ8GKARvrwhZsgpiL1jJTQjaSmbvhXpAegqRCA94CjUycXZci1uI61c/exec';
  var SITE = 'https://hamh.sa';
  var ORG = 'جمعية هامة';
  var ORG_FULL = 'جمعية هامة لخدمة الحجاج والمعتمرين';
  var FIELD = 'بمكة المكرمة';
  var INVITE = 'شارك في خدمة ضيوف الرحمن';
  var C1 = '#126762', C2 = '#c9aa77', C2D = '#A8864A', SEL = '#DFF3E6', GOLD_D = '#F2D58A', GOLD_L = '#8A6D0B';
  var FONT = 'Almarai,Tajawal,Tahoma,Arial,sans-serif';
  var KEEP_MS = 48 * 3600 * 1000;
  var ORD_MS = 7 * 24 * 3600 * 1000;
  var DONE_MS = 90 * 24 * 3600 * 1000;

  // الرابط المختصر ← الاسم على البطاقة (نفس القائمة في السكربت)
  var PROJECTS = {
    'umrah': 'كفالة معتمر',
    'mushaf': 'ورّث مصحفاً',
    'umrah-badal-share': 'عمرة البدل',
    'iftar-haram': 'فطّر صائماً بالحرم',
    'three-goods': 'ثلاثية الإحسان',
    'water-pilgrims': 'اسقِ ضيوف الرحمن',
    'water-cooler': 'برّادة الجمعة',
    'wheelchair': 'توفير عربة'
  };

  // حقول زد الإجبارية في بعض الفرص: تُملأ من النافذة قبل الإضافة للسلة
  var EXTRA = {
    'umrah-badal-share': {
      title: 'بيانات عمرة البدل',
      name: {field: 'اسم المعتمر عنه', label: 'اسم المعتمر عنه', ph: 'مثال: محمد'},
      sex: {field: 'الجنس', label: 'الجنس', m: 'ذكر', f: 'أنثى'}
    }
  };

  var GROUPS = ['أفراح', 'مواسم', 'دعاء وصدقة'];

  // التصاميم — نفس الترتيب في السكربت
  var DS = [
    {k: 'general', l: 'عام'}, {k: 'boy', l: 'مولود'}, {k: 'wedding', l: 'زواج'}, {k: 'grad', l: 'تخرّج'},
    {k: 'home', l: 'منزل'}, {k: 'quran', l: 'مصحف'}, {k: 'ramadan', l: 'رمضان'}, {k: 'eid', l: 'عيد'},
    {k: 'hajj', l: 'حج'}, {k: 'calm', l: 'هادئ'}, {k: 'heal', l: 'شفاء'}, {k: 'girl', l: 'مولودة'},
    {k: 'thanks', l: 'شكر'}, {k: 'parents', l: 'والدان'},
    {k: 'mourn', l: 'عزاء'}
  ];
  var MOURN = 14;   // بطاقة المتوفى الوحيدة (أسود وأبيض وفضي)

  // المناسبات — نفس الترتيب في السكربت. الجديد يُضاف في الآخر فقط.
  var OCC = [
    {g: 0, e: '🎁', l: 'إهداء عام', d: 0,
      m: 'جعله الله في ميزان حسناتك', f: 'جعله الله في ميزان حسناتكِ',
      w: 'من قلبي أهديك صدقة في خدمة ضيوف الرحمن.. عسى فرحتها توصلك اليوم، وأجرها يدوم لك كل يوم.'},
    {g: 0, e: '👶', l: 'مولود جديد', d: 1,
      m: 'بارك الله لكم في ما وهبكم، وجعله قرة عين لكم',
      w: 'يا مرحبا باللي زادكم فرح.. حبّينا نشارككم فرحة قدومه بصدقة في خدمة ضيوف الرحمن بمكة. جعله الله قرّة عين لكم.'},
    {g: 0, e: '💍', l: 'زواج', d: 2,
      m: 'بارك الله لكما وبارك عليكما وجمع بينكما في خير',
      w: 'يا عسى عمركم كله أفراح.. ومع أول أيامكم سوا، حبّينا نشارككم الفرحة بصدقة عنكم في خدمة ضيوف الرحمن.'},
    {g: 0, e: '🎓', l: 'تخرّج', d: 3,
      m: 'مبارك تخرّجك، وجعل الله علمك نافعاً', f: 'مبارك تخرّجكِ، وجعل الله علمكِ نافعاً',
      w: 'تعب السنين صار فرحة تخرّج.. ومن فرحتي فيك اخترت لك هدية يبقى أجرها، صدقة عنك في خدمة ضيوف الرحمن بمكة.'},
    {g: 0, e: '⭐', l: 'نجاح وتفوّق', d: 3,
      m: 'مبارك نجاحك، وزادك الله توفيقاً', f: 'مبارك نجاحكِ، وزادكِ الله توفيقاً',
      w: 'فرحت لك من قلبي يوم سمعت بنجاحك، وحبّيت أبارك لك على تفوّقك بصدقة في خدمة ضيوف الرحمن.'},
    {g: 0, e: '💼', l: 'وظيفة أو ترقية', d: 12,
      m: 'وفّقك الله، وبارك لك في رزقك', f: 'وفّقكِ الله، وبارك لكِ في رزقكِ',
      w: 'مبارك لك هالخطوة، وعسى الله يفتح لك فيها أبواب الرزق. ومن فرحتي بهالبشارة أهديتك صدقة في خدمة ضيوف الرحمن.'},
    {g: 0, e: '🏠', l: 'منزل جديد', d: 4,
      m: 'بارك الله لك في دارك، وجعلها عامرة بذكره', f: 'بارك الله لكِ في داركِ، وجعلها عامرة بذكره',
      w: 'الله يعمّر بيتكم بالأُنس وراحة البال.. ولأنها فرحة دار جديدة، اخترت هديّتكم صدقة في خدمة ضيوف الرحمن بمكة.'},
    {g: 0, e: '📖', l: 'ختم القرآن', d: 5,
      m: 'جعل الله القرآن ربيع قلبك ونور صدرك', f: 'جعل الله القرآن ربيع قلبكِ ونور صدركِ',
      w: 'يا زينها من فرحة يوم ختمت القرآن.. حبّيت أشاركك فرحة الختم بصدقة عنك في خدمة ضيوف الرحمن. جعل الله القرآن نور قلبك.'},
    {g: 0, e: '🌷', l: 'شكر وتقدير', d: 12,
      m: 'جزاك الله خيراً، وشكر لك فضلك', f: 'جزاكِ الله خيراً، وشكر لكِ فضلكِ',
      w: 'لك في قلبي دعوة مع كل ما أذكر جميلك، واليوم ضمّيت لدعائي صدقة عنك في خدمة ضيوف الرحمن.'},
    {g: 1, e: '🌙', l: 'رمضان', d: 6,
      m: 'مبارك عليك الشهر، وتقبّل الله منك الصيام والقيام', f: 'مبارك عليكِ الشهر، وتقبّل الله منكِ الصيام والقيام',
      w: 'مبارك عليك الشهر.. حبّيت أبارك لك بصدقة في خدمة ضيوف الرحمن بمكة.'},
    {g: 1, e: '🎉', l: 'عيد الفطر', d: 7,
      m: 'تقبّل الله منا ومنكم، وعيدكم مبارك',
      w: 'عيدك مبارك.. وعيديّتك هالسنة صدقة في خدمة ضيوف الرحمن بمكة. عسى الله يعيده عليك بالفرح والقبول.'},
    {g: 1, e: '🐑', l: 'عيد الأضحى', d: 7,
      m: 'تقبّل الله منا ومنكم، وكل عام وأنتم بخير',
      w: 'عساك من عوّاده.. ومع تكبيرات العيد، أهديك منّي صدقة في خدمة ضيوف الرحمن. كل عام وأنت بخير.'},
    {g: 1, e: '🕋', l: 'عشر ذي الحجة', d: 8,
      m: 'تقبّل الله منك في خير أيام الدنيا', f: 'تقبّل الله منكِ في خير أيام الدنيا',
      w: 'في هالعشر المباركة وضيوف الرحمن في مكة، حبّيت يكون لك نصيب من صدقتي في خدمتهم. عسى الله يكتب لك أجرها ويتقبّل منّا ومنك.'},
    {g: 1, e: '🕋', l: 'حج أو عمرة', d: 8,
      m: 'تقبّل الله طاعتك، وجعل سعيك مشكوراً وذنبك مغفوراً', f: 'تقبّل الله طاعتكِ، وجعل سعيكِ مشكوراً وذنبكِ مغفوراً',
      w: 'الحمد لله اللي بلّغك بيته وأتمّ لك نُسكك.. وفرحاً بتمامه أهديتك صدقة في خدمة ضيوف الرحمن مثلك. تقبّل الله منك.'},
    {g: 2, e: '🤲', l: 'برّ الوالدين', s: 'لوالديّ', d: 13,
      m: 'برّاً بك، وجزاك الله عني خير الجزاء', f: 'برّاً بكِ، وجزاكِ الله عني خير الجزاء',
      w: 'أبي، منك تعلّمت العطاء، ومن أجمل ما أهديك صدقة عنك في خدمة ضيوف الرحمن. جزاك الله عنّي كل خير.',
      wf: 'أمي، عمري وأنا أفرح بدعواتك، واليوم أهديك مع دعائي صدقة عنك في خدمة ضيوف الرحمن.'},
    {g: 2, e: '🕊️', l: 'صدقة عن متوفى', d: 14, dead: 1,
      m: 'رحمه الله، وجعلها في ميزان حسناته', f: 'رحمها الله، وجعلها في ميزان حسناتها',
      w: 'غاليكم غالٍ علينا.. وهذي صدقة عنه في خدمة ضيوف الرحمن بمكة، الله يرحمه.',
      wf: 'غاليتكم غالية علينا.. وهذي صدقة عنها في خدمة ضيوف الرحمن بمكة، الله يرحمها.'},
    {g: 2, e: '💚', l: 'دعاء لمريض بالشفاء', s: 'دعاء بالشفاء', d: 10,
      m: 'نسأل الله أن يشفيك شفاءً لا يغادر سقماً', f: 'نسأل الله أن يشفيكِ شفاءً لا يغادر سقماً',
      w: 'طهور إن شاء الله.. تصدّقت عنك في خدمة ضيوف الرحمن، وعسى الله يلبسك ثوب العافية ويقرّ عيوننا بشوفتك بخير.'},
    {g: 0, e: '🌿', l: 'الحمد لله على السلامة', d: 10,
      m: 'الحمد لله على سلامتك، وألبسك الله ثوب الصحة والعافية', f: 'الحمد لله على سلامتكِ، وألبسكِ الله ثوب الصحة والعافية',
      w: 'الحمد لله على سلامتك.. يوم تطمّنت عليك تصدّقت عنك شكراً لله في خدمة ضيوف الرحمن. عسى أيامك كلها صحة وعافية.'}
  ];

  var TOP6 = [0, 14, 15, 16, 9, 3];
  var NS = [5.03, 6.18, 7.09];   // حجم الاسم في المعاينة بوحدة cqw (= 44 و54 و62 من 874)

  // أيقونة الهدية: صندوق أحمر بشريط وفيونكة ذهبية
  var ICON_BODY = '<rect x="5" y="14" width="22" height="14" rx="2.2" fill="#E53935"/>' +
    '<rect x="3" y="9" width="26" height="6" rx="1.8" fill="#C62828"/>' +
    '<rect x="14" y="9" width="4" height="19" fill="#F5B52A"/>' +
    '<path d="M16 9C13.6 4.6 8.6 3.4 7.6 5.8 6.6 8.2 10.4 9 16 9ZM16 9C18.4 4.6 23.4 3.4 24.4 5.8 25.4 8.2 21.6 9 16 9Z" fill="none" stroke="#F5B52A" stroke-width="2" stroke-linejoin="round"/>' +
    '';
  var ICON = '<svg class="hmg-ic" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' + ICON_BODY + '</svg>';
  var ICON_S = '<svg class="hmg-ic2" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' + ICON_BODY + '</svg>';
  // شعار واتساب: simple-icons 16.37.0 (CC0)
  var WA_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';
  function waIcon(c) { return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="' + c + '" d="' + WA_PATH + '"/></svg>'; }

  var ERR = {
    not_paid: 'لم يتأكد الدفع بعد. انتظر دقيقة ثم أعد المحاولة.',
    not_found: 'لم نجد التبرع. تأكد من الرابط، أو انتظر دقيقة ثم أعد المحاولة.',
    wrong_project: 'هذا التبرع ليس للمشروع المختار. اختر المشروع الصحيح.',
    max: 'أصدرت بطاقتين لهذا التبرع، وهو الحد الأعلى.',
    busy: 'البطاقة قيد التجهيز. انتظر دقيقة ثم أعد المحاولة.',
    locked: 'محاولات كثيرة. حاول بعد ساعة.',
    review: 'لم نتمكن من إصدار البطاقة بهذا الاسم. اكتب الاسم بطريقة أخرى، أو تواصل مع الجمعية.',
    paused: 'الإهداء متوقف مؤقتاً. حاول لاحقاً.',
    bad_name: 'الأسماء حروف فقط، حتى 25 حرفاً.',
    bad_order: 'رابط التبرع غير صحيح.',
    unavailable: 'هذه البطاقة غير متاحة.',
    bad_code: 'هذه البطاقة غير متاحة.',
    net: 'تعذّر الاتصال. تأكد من الإنترنت ثم أعد المحاولة.',
    other: 'حدث خطأ. أعد المحاولة بعد قليل.'
  };

  var ORDER_LINK_RX = /\/(?:order-completed|orders|o)\/([A-Za-z0-9]{6,24})\/inv(?:oice)?(?:[\/?#]|$)/;
  var THANK_PATH_RX = /^\/(?:order-completed|orders|o)\/([A-Za-z0-9]{6,24})\/inv(?:oice)?\/?$/;
  var FEM_RX = /^(?:أم|ام|الوالدة|والدة|ماما|يمه|والدتي|أمي|امي|زوجتي|أختي|اختي|ابنتي|بنتي|جدتي|خالتي|عمتي)(?: |$)/;

  /* أصل الصور: نفس مجلد gift.js (نفس الـcommit) */
  var IMG = (function () {
    var s = document.currentScript && document.currentScript.src;
    if (!s) {
      var all = document.getElementsByTagName('script');
      for (var i = all.length - 1; i >= 0; i--) {
        if (/gift\.js(\?|$)/.test(all[i].src || '')) { s = all[i].src; break; }
      }
    }
    s = String(s || '').split('?')[0].replace(/gift\.js$/, '');
    return s + 'img/gift/';
  })();

  /* ======================= أدوات صغيرة ======================= */

  function h(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined && txt !== null) e.textContent = txt;
    return e;
  }
  function btn(cls, txt, fn) {
    var b = h('button', cls, txt);
    b.type = 'button';
    if (fn) b.addEventListener('click', fn);
    return b;
  }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }

  function toEn(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 1632); })
      .replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); });
  }

  // يحذف التشكيل والتطويل وكل ما ليس حروفاً، ويوحّد المسافات، 25 حرفاً
  function cleanName(s) {
    s = String(s || '').replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '');
    s = s.replace(/[^ء-غف-يa-zA-Z ]+/g, ' ').replace(/\s+/g, ' ').replace(/^ /, '');
    return s.substr(0, 25).replace(/ $/, '');
  }
  function autoNs(name) {
    var n = cleanName(name).length;
    return n <= 9 ? 2 : (n <= 16 ? 1 : 0);
  }
  function hasFem(o) { var x = OCC[o]; return !!(x && (x.f || x.wf)); }
  function short(o) { return OCC[o].s || OCC[o].l; }
  function pretty(code) { code = String(code || ''); return code.substr(0, 4) + '-' + code.substr(4); }
  function isMobile() {
    var ua = navigator.userAgent || '';
    return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || ''));
  }
  function norm(s) {
    return String(s || '').replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
  }

  function lsGet(k, maxAge) {
    try {
      var v = JSON.parse(localStorage.getItem(k) || 'null');
      if (!v || typeof v !== 'object') return null;
      if (maxAge && (!v.ts || Date.now() - v.ts > maxAge)) { localStorage.removeItem(k); return null; }
      return v;
    } catch (e) { return null; }
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* التخزين ممتلئ أو ممنوع */ } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { /* لا شيء */ } }

  /* ======================= HM-SNAP-MODE: زوار إعلانات سناب ======================= */
  /* زائر جاء من سناب (utm_source=snapchat أو ScCid أو hm_snap=1) يبقى 24 ساعة في «وضع سناب»:
     لكل مشروع مجموعة أزرار خاصة (SNAP_SETS) وأقل مبلغ = أقل زر فيها، والتبرع السريع من 40 ريال.
     مشروع غير موجود في SNAP_SETS يبقى بأزراره العادية وحد زد.
     hm_snap=0 في الرابط يلغي الوضع. SNAP_ON=false يوقفه كله. */
  var SNAP_ON = true;
  var SNAP_KEY = 'hm_snap', SNAP_TTL = 24 * 3600e3, SNAP_QUICK_MIN = 40;
  /* m = أقل مبلغ لزائر سناب، d = الزر المختار تلقائياً، a = الأزرار [الاسم، المبلغ] */
  var SNAP_SETS = {
    'mushaf': {m: 40, d: 120, a: [['مصحف', 40], ['مصحفين', 80], ['3 مصاحف', 120], ['20 مصحف', 800], ['50 مصحف', 2000]]},
    'water-pilgrims': {m: 40, d: 100, a: [['اسقِ 40 حاج', 40], ['اسقِ 80 حاج', 80], ['100 حاج', 100], ['200 حاج', 200], ['500 حاج', 500]]},
    'iftar-haram': {m: 40, d: 100, a: [['4 صائمين', 40], ['8 صائمين', 80], ['10 صائمين', 100], ['20 صائم', 200], ['50 صائم', 500]]},
    'wheelchair': {m: 38, d: 150, a: [['سهم المشاركة', 38], ['سهمين', 76], ['150 ريال', 150], ['عربة لحاج', 250], ['عربتان', 500]]},
    'three-goods': {m: 45, d: 135, a: [['هدية حاج', 45], ['هدية ل 2 حجاج', 90], ['هدية 3 حجاج', 135], ['هدية 5 حجاج', 225], ['هدية 10 حجاج', 450]]},
    'water-cooler': {m: 56, d: 280, a: [['سهم الفرد', 56], ['سهمين', 112], ['5 أسهم', 280], ['عنك وعن والديك', 2500], ['سهم الجود', 5000]]},
    'umrah': {m: 89, d: 330, a: [['سهم الفرد', 89], ['سهمين', 178], ['سهم الإحسان', 330], ['سهم الكرم', 1100], ['كفالة معتمر', 3650]]},
    'umrah-badal-share': {m: 500, d: 500, a: [['عمرة بدل', 500], ['عمرة عن والديك', 1000]]}
  };
  var snapCache = null;
  function snapOn() {
    if (!SNAP_ON) return false;
    if (snapCache !== null) return snapCache;
    var s = location.search || '';
    if (/[?&]hm_snap=0(&|$)/.test(s)) { lsDel(SNAP_KEY); snapCache = false; return false; }
    var hit = /[?&](utm_source=snap(chat)?(&|$)|sccid=|hm_snap=1(&|$))/i.test(s);
    if (hit) lsSet(SNAP_KEY, {ts: Date.now()});
    snapCache = hit || !!lsGet(SNAP_KEY, SNAP_TTL);
    return snapCache;
  }
  /* مجموعة سناب لمشروع (بالرابط المختصر)، أو null لغير زائر سناب أو لمشروع خارج القائمة */
  function snapSet(slug) {
    return snapOn() && slug && SNAP_SETS.hasOwnProperty(slug) ? SNAP_SETS[slug] : null;
  }
  /* الرابط المختصر للمشروع الأقرب لعنصر: بطاقة في الرئيسية، وإلا صفحة المشروع نفسها */
  function slugNear(el) {
    var c = el && el.closest ? el.closest('.product-inner') : null;
    var a = c ? c.querySelector('a[href*="/products/"]') : null;
    var m = a ? (a.getAttribute('href') || '').match(/\/products\/([^\/?#]+)/) : null;
    if (!m) return pageSlug();
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
  }
  /* ======================= HM-META-MODE: زوار ميتا وواتساب ======================= */
  /* زائر جاء من إعلانات ميتا أو روابط واتساب (utm_source=meta/facebook/fb/instagram/ig/whatsapp/wa/messenger/msg/an/audience_network/threads،
     أو fbclid، أو hm_meta=1) يبقى 24 ساعة في «وضع ميتا»: أقل مبلغ 15 ريال (أو حد المشروع إن كان أعلى).
     لا يغيّر الأزرار ولا قسم «زِد أجرك» في السلة. hm_meta=0 يلغي الوضع. META_ON=false يوقفه كله. */
  var META_ON = true;
  var META_KEY = 'hm_meta', META_TTL = 24 * 3600e3, META_MIN = 15;
  /* مشاريع إعلاناتها تذكر «بـ10 ريالات»: لا يُرفع حدها لزائر ميتا (قرار عبدالله 14 ديسمبر) */
  var META_SKIP = {'water-pilgrims': 1, 'iftar-haram': 1};
  var metaCache = null;
  function metaOn() {
    if (!META_ON) return false;
    if (metaCache !== null) return metaCache;
    var s = location.search || '';
    if (/[?&]hm_meta=0(&|$)/.test(s)) { lsDel(META_KEY); metaCache = false; return false; }
    var hit = /[?&](utm_source=(meta|facebook|fb|instagram|ig|whatsapp|wa|messenger|msg|an|audience_network|threads)(&|$)|fbclid=|hm_meta=1(&|$))/i.test(s);
    if (hit) lsSet(META_KEY, {ts: Date.now()});
    metaCache = hit || !!lsGet(META_KEY, META_TTL);
    return metaCache;
  }
  function effMin(m, slug) {
    m = m || MIN_FLOOR;
    var s = snapSet(slug);
    var r = s ? Math.max(m, s.m) : m;
    return metaOn() && !(slug && META_SKIP[slug]) ? Math.max(r, META_MIN) : r;
  }
  /* شكل أزرار الأسهم (لكل الزوار، الصنف hm-sh-b): شبكة عمودين، الاسم فوق والمبلغ تحته، والزر الأخير بعرض السطر إن كان العدد فردياً */
  function snapCss() {
    if (document.getElementById('hm-snap-css')) return;
    var B = 'html body .product-shares.hm-sh-b', L = B + ' label.custom-checkbox-label';
    var st = h('style');
    st.id = 'hm-snap-css';
    st.textContent =
      B + '{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;min-width:0!important;gap:10px!important;width:100%!important;max-width:none!important;margin:0 0 12px!important;padding:0!important;height:auto!important;align-content:start!important}' +
      B + '.single{flex:0 0 100%!important}' +
      B + '.card-share{flex:0 0 auto!important}' +
      B + ' .form-group{display:block!important;width:auto!important;max-width:none!important;min-width:0!important;flex:none!important;float:none!important;margin:0!important;padding:0!important}' +
      B + ' .form-group:last-child:nth-child(odd){grid-column:1/-1!important}' +
      B + ' .checkbox-container{display:block!important;position:relative!important;width:100%!important;margin:0!important;padding:0!important}' +
      /* الزائر العادي فقط: بطاقات السطر الواحد بارتفاع متساوٍ (سناب لا يتغير) */
      B + ':not(.hm-snap-b) .form-group{display:flex!important}' + B + ':not(.hm-snap-b) .checkbox-container{display:flex!important;flex:1 1 auto!important}' +
      B + ' input[name="qnty_choose"]{position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;margin:0!important;opacity:0!important;z-index:2!important;cursor:pointer!important;-webkit-appearance:none!important;appearance:none!important}' +
      L + '{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;width:100%!important;height:auto!important;min-height:66px!important;margin:0!important;padding:10px 8px!important;border:1.5px solid #E3E7E5!important;border-radius:14px!important;background:#fff!important;box-shadow:none!important;text-align:center!important;white-space:normal!important;cursor:pointer!important}' +
      L + '::before,' + L + '::after{display:none!important;content:none!important}' +
      L + '>span{display:flex!important;flex-direction:column!important;align-items:center!important;gap:2px!important;margin:0!important;padding:0!important}' +
      L + ' .hm-sn{display:block!important;color:#A8864A!important;font-size:16px!important;font-weight:700!important;line-height:1.45!important}' +
      L + ' .hm-sa{display:block!important;color:#6B7280!important;font-size:13px!important;font-weight:500!important;line-height:1.4!important}' +
      B + ' input[name="qnty_choose"]:checked+label.custom-checkbox-label{border-color:#0E6B58!important;box-shadow:inset 0 0 0 1px #0E6B58!important;background:#fff!important}';
    (document.head || document.documentElement).appendChild(st);
  }
  /* نص الزر: الاسم في سطر والمبلغ «89 ريال» تحته. إن كان الاسم هو المبلغ نفسه يُكتب مرة واحدة */
  function snapLabel(sp, a) {
    var amt = a[1] + ' ريال';
    sp.textContent = '';
    if (a[0] !== amt) { sp.appendChild(h('span', 'hm-sn', a[0])); sp.appendChild(document.createTextNode(' ')); }
    sp.appendChild(h('span', a[0] !== amt ? 'hm-sa' : 'hm-sn', amt));
  }
  function snapUnhide() { try { document.documentElement.classList.remove('hm-sw'); } catch (e) { /* لا شيء */ } }

  /* يبدّل أزرار المبالغ إلى مجموعة سناب الخاصة بالمشروع، بنفس شكل القالب */
  function snapShares() {
    var boxes = document.querySelectorAll('.product-shares');
    var left = false;
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      if (box.querySelector('.hm-snap-g')) continue;
      var set = snapSet(slugNear(box));
      if (!set) continue; /* مشروع خارج القائمة: تبقى أسهمه العادية */
      var groups = box.querySelectorAll('.form-group');
      var first = null;
      for (var g = 0; g < groups.length; g++) if (groups[g].querySelector('input[name="qnty_choose"]')) { first = groups[g]; break; }
      if (!first) { left = true; continue; } /* القالب لم يرسم الأزرار بعد */
      var single = box.classList.contains('single');
      for (var g2 = 0; g2 < groups.length; g2++) if (groups[g2].querySelector('input[name="qnty_choose"]')) groups[g2].parentNode.removeChild(groups[g2]);
      snapCss();
      box.classList.add('hm-snap-b');
      box.classList.add('hm-sh-b');
      var defInp = null;
      for (var k = 0; k < set.a.length; k++) {
        var v = set.a[k][1];
        var grp = first.cloneNode(true);
        grp.className += ' hm-snap-g';
        var inp = grp.querySelector('input[name="qnty_choose"]');
        inp.value = String(v);
        inp.checked = false;
        inp.removeAttribute('checked');
        inp.setAttribute('oninput', single ? 'getAmount(' + v + ')' : 'getAmountProductCard(this,' + v + ')');
        var sp = grp.querySelector('label span') || grp.querySelector('label');
        if (sp) snapLabel(sp, set.a[k]);
        box.appendChild(grp);
        if (v === set.d) defInp = inp;
      }
      /* الزر المختار والخانة في صفحة المشروع فقط: أزرار بطاقات الرئيسية كلها مجموعة واحدة، فلا يبقى مختاراً إلا زر واحد في الصفحة */
      if (defInp && single) {
        defInp.checked = true;
        var q = document.getElementById('product-quantity') || document.querySelector('input[name="quantity"].qty');
        if (q) { q.value = String(set.d); try { q.dispatchEvent(new Event('change', {bubbles: true})); } catch (e) { /* لا شيء */ } }
      }
    }
    if (!left) snapUnhide();
  }

  /* HM-SHARES-LOOK: الزائر العادي — نفس شكل البطاقات بأسهمه العادية كما هي (الأسماء والمبالغ من الوصف المختصر بلا تغيير).
     لا يُحذف زر ولا يُضاف ولا تتغير قيمة زر: يُقسم نص الزر إلى اسم (hm-sn) ومبلغ (hm-sa)،
     وفي صفحة المشروع يُختار زر تلقائياً وتبدأ الخانة بمبلغه (defPick).
     NORM_LOOK=false يعيد الشكل القديم للزائر العادي. */
  var NORM_LOOK = true;
  /* [الاسم، المبلغ] من نص الزر وقيمته. اسم = المبلغ نفسه («89 ريال») يرجع اسماً فارغاً فيُكتب المبلغ مرة واحدة.
     «مصحف – 40 ريال» يرجع الاسم «مصحف» لأن المبلغ مكتوب تحته. */
  function shareParts(t, v) {
    var amt = v + ' ريال';
    var n = toEn(t).replace(/[,٬،]/g, '').replace(/\s+/g, ' ').trim();
    if (new RegExp('^' + v + '( ?(ريال|ر\\.?س\\.?|﷼))?$').test(n)) return ['', amt];
    var m = t.match(/^(.*?)\s*[–—\-:|]\s*([0-9٠-٩۰-۹,٬،]+)\s*(ريال|ر\.?س\.?|﷼)?\s*$/);
    if (m && m[1] && toEn(m[2]).replace(/[^0-9]/g, '') === String(v)) return [m[1].trim(), amt];
    return [t, amt];
  }
  /* HM-DEF-PICK: الزر المختار تلقائياً في صفحة المشروع للزائر العادي فقط (سناب له الحقل d في SNAP_SETS):
     الزر الثاني إن كان مبلغه 100 أو أكثر، وإلا أول زر بعده مبلغه 100 أو أكثر، وإن لم يوجد فالزر الثاني.
     NORM_DEF: استثناء لمشروع بعينه (الرابط المختصر: مبلغ الزر المختار). NORM_PICK=false يوقف الاختيار التلقائي. */
  var NORM_PICK = true, DEF_MIN = 100;
  var NORM_DEF = {'umrah-badal-share': 500};
  function defIdx(vals, slug) {
    if (slug && NORM_DEF.hasOwnProperty(slug)) {
      var x = vals.indexOf(NORM_DEF[slug]);
      if (x >= 0) return x;
    }
    if (vals.length < 2) return vals.length ? 0 : -1;
    if (vals[1] >= DEF_MIN) return 1;
    for (var i = 2; i < vals.length; i++) if (vals[i] >= DEF_MIN) return i;
    return 1;
  }
  /* defTouched: الزائر اختار زراً أو كتب مبلغاً بنفسه، فلا نختار عنه بعدها. defVal: آخر مبلغ وضعناه نحن في الخانة */
  var defTouched = false, defSelf = false, defVal = '', defOn = false;
  function defListen() {
    if (defOn) return;
    defOn = true;
    var fn = function (e) {
      if (defSelf || defTouched) return;
      var t = e.target;
      if (!t || !t.matches) return;
      if (t.matches('#product-quantity') || (t.matches('input[name="qnty_choose"]') && t.closest && t.closest('.product-shares.single'))) defTouched = true;
    };
    document.addEventListener('input', fn, true);
    document.addEventListener('change', fn, true);
  }
  /* في صفحة المشروع فقط (.single): أزرار بطاقات الرئيسية كلها مجموعة واحدة، فلا يبقى مختاراً إلا زر واحد في الصفحة */
  function defPick(box) {
    if (!NORM_PICK || !box.classList.contains('single')) return;
    defListen();
    if (defTouched) return;
    var ins = box.querySelectorAll('input[name="qnty_choose"]');
    var vals = [], k;
    for (k = 0; k < ins.length; k++) {
      if (ins[k].checked) return; /* مختار من قبل */
      var v = parseInt(toEn(ins[k].value), 10);
      if (!(v > 0)) return; /* زر بلا مبلغ: لا نختار شيئاً */
      vals.push(v);
    }
    var ix = defIdx(vals, pageSlug());
    if (ix < 0) return;
    var q = document.getElementById('product-quantity') || document.querySelector('input[name="quantity"].qty');
    var cur = q ? toEn(q.value || '').replace(/[^0-9]/g, '') : '';
    if (cur && cur !== defVal) return; /* في الخانة مبلغ لم نضعه نحن (كتبه الزائر أو أعاده المتصفح) */
    ins[ix].checked = true;
    if (!q) return;
    defVal = String(vals[ix]);
    q.value = defVal;
    defSelf = true;
    try { q.dispatchEvent(new Event('change', {bubbles: true})); } catch (e) { /* لا شيء */ }
    defSelf = false;
  }
  function normShares() {
    var boxes = document.querySelectorAll('.product-shares');
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      if (box.classList.contains('hm-snap-b')) continue;
      var ins = box.querySelectorAll('input[name="qnty_choose"]');
      if (!ins.length) continue; /* القالب لم يرسم الأزرار بعد */
      var done = 0;
      for (var k = 0; k < ins.length; k++) {
        var lb = ins[k].parentNode ? ins[k].parentNode.querySelector('label') : null;
        if (!lb) continue;
        if (lb.getAttribute('data-hm-t') !== null && lb.querySelector('.hm-sn')) { done++; continue; }
        var v = parseInt(toEn(ins[k].value), 10);
        var sp = lb.querySelector('span') || lb;
        var t = (lb.textContent || '').replace(/\s+/g, ' ').trim();
        if (!(v > 0) || !t) continue; /* زر بلا مبلغ أو بلا نص يبقى كما هو */
        var pr = shareParts(t, v);
        lb.setAttribute('data-hm-t', t); /* النص الأصلي كما كتبه صاحب المتجر (تقرأه نافذة الهدية) */
        sp.textContent = '';
        if (pr[0]) { sp.appendChild(h('span', 'hm-sn', pr[0])); sp.appendChild(document.createTextNode(' ')); }
        sp.appendChild(h('span', pr[0] ? 'hm-sa' : 'hm-sn', pr[1]));
        done++;
      }
      if (done === ins.length && !box.classList.contains('hm-sh-b')) { snapCss(); box.classList.add('hm-sh-b'); }
      if (done === ins.length) defPick(box);
    }
  }

  function dev() {
    var v = '';
    try { v = localStorage.getItem('hm_dev') || ''; } catch (e) { v = ''; }
    if (!/^[a-z0-9]{16}$/.test(v)) {
      v = '';
      var ch = 'abcdefghijklmnopqrstuvwxyz0123456789';
      for (var i = 0; i < 16; i++) v += ch.charAt(Math.floor(Math.random() * ch.length));
      try { localStorage.setItem('hm_dev', v); } catch (e2) { /* لا شيء */ }
    }
    return v;
  }

  // أي اختيار محفوظ خارج حدود القوائم يرجع للافتراضي
  function fixState(s) {
    s = (s && typeof s === 'object') ? s : {};
    var o = {};
    o.p = PROJECTS.hasOwnProperty(s.p) ? s.p : '';
    o.o = (s.o === +s.o && s.o >= 0 && s.o < OCC.length && s.o % 1 === 0) ? s.o : 0;
    o.oSet = !!s.oSet;
    o.d = (s.d === +s.d && s.d >= 0 && s.d < DS.length && s.d % 1 === 0) ? s.d : OCC[o.o].d;
    o.dSet = !!s.dSet;
    if (OCC[o.o].dead) o.d = MOURN;
    else if (o.d === MOURN) o.d = OCC[o.o].d;
    o.th = s.th === 0 ? 0 : 1;
    o.femSet = !!s.femSet;
    o.fem = !!s.fem && hasFem(o.o);
    o.anon = !!s.anon;
    o.to = cleanName(s.to);
    o.from = cleanName(s.from);
    o.ns = autoNs(o.to);
    o.amt = (+s.amt > 0) ? Math.floor(+s.amt) : 0;
    o.amtSet = !!s.amtSet;
    o.custom = !!s.custom;
    var ex = (s.ex && typeof s.ex === 'object') ? s.ex : {};
    o.ex = {name: String(ex.name || '').replace(/\s+/g, ' ').substr(0, 40), sex: (ex.sex === 'm' || ex.sex === 'f') ? ex.sex : ''};
    return o;
  }
  function isFull(st) {
    return !!(st && st.p && st.oSet && st.to.length >= 2 && (st.anon || st.from.length >= 2));
  }
  function saveState(st) {
    st.ns = autoNs(st.to);
    var c = fixState(st);
    c.ts = Date.now();
    lsSet('hm_gift', c);
  }
  function loadSaved() {
    var v = lsGet('hm_gift', KEEP_MS);
    return v ? fixState(v) : null;
  }
  function doneFor(order) {
    if (!order) return null;
    var d = lsGet('hm_gift_done', DONE_MS);
    if (!d || d.o !== order || !Array.isArray(d.c)) return null;
    d.t = d.t || {};
    d.x = d.x || {};
    return d;
  }

  /* ======================= الاتصال ======================= */

  // بلا ترويسة Content-Type حتى لا يرسل المتصفح طلب فحص مسبق
  function post(body) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 60000);
    var opt = {method: 'POST', body: JSON.stringify(body)};
    if (ctl) opt.signal = ctl.signal;
    return fetch(API, opt).then(function (r) { return r.json(); }).then(function (j) {
      clearTimeout(t);
      return (j && typeof j === 'object') ? j : {ok: false, error: 'other'};
    }, function () {
      clearTimeout(t);
      return {ok: false, error: 'net'};
    });
  }

  var evSent = {};
  function ev(e) {
    if (evSent[e]) return;
    evSent[e] = 1;
    try { post({a: 'ev', e: e, dev: dev()}); } catch (x) { /* العدّ ليس ضرورياً */ }
  }

  function errText(e) { return ERR[e] || ERR.other; }

  /* ======================= التنسيق ======================= */

  var cssDone = false;
  function css() {
    if (cssDone) return;
    cssDone = true;
    var I = ' !important';
    var r = [
      // إخفاء إهداء زد الجاهز (قرار الجمعية)
      'a[id^="btnVisibleGiftForm-"],#gift_card_preview_modal,.nt_pr .product-inner .product-inner-add-cart a.single_add_to_cart_button.small-add-to-cart[id^="btnVisibleGiftForm-"]{display:none' + I + '}',
      // HM-BTN-CENTER: توسيط نص «تبرع الآن» في السلة وصفحة المشروع (القالب يرفع النص) — مراجعة Fable 2026-12-14
      'a.btn_checkout.button,.single-product-template a#add.single_add_to_cart_button{display:flex' + I + ';align-items:center' + I + ';justify-content:center' + I + '}',
      '.single-product-template a#add.single_add_to_cart_button>i{display:none' + I + '}',
      '.hmg-mourn{display:flex;gap:10px;margin:10px 0}',
      '.hmg-ov .hmg-mz{flex:1 1 0;border:2px solid transparent' + I + ';border-radius:10px;padding:4px' + I + ';background:none' + I + ';cursor:pointer;text-align:center;font:inherit;color:inherit}',
      '.hmg-ov .hmg-mz.on{border-color:' + C1 + I + '}',
      '.hmg-mz img{display:block;width:100%;border-radius:6px}',
      '.hmg-mz span{display:block;margin-top:4px;font-size:14px;font-weight:700}',
      'html.hmg-lock,html.hmg-lock body{overflow:hidden' + I + '}',
      // زر صفحة المشروع
      '.hmg-row{flex-wrap:wrap' + I + ';gap:8px' + I + '}',
      '.hmg-pbtn,.hmg-clink{order:4;display:inline-flex' + I + ';align-items:center' + I + ';justify-content:center' + I + ';gap:6px' + I +
        ';direction:rtl' + I + ';background:#fff' + I + ';color:' + C1 + I + ';border:1.5px solid ' + C1 + I +
        ';padding:4px 16px' + I + ';text-decoration:none' + I + ';font-family:' + FONT + I + ';white-space:nowrap' + I +
        ';box-sizing:border-box' + I + ';cursor:pointer;line-height:1.2' + I + ';margin:0' + I + '}',
      '.hmg-pbtn:hover,.hmg-pbtn:focus,.hmg-pbtn:active,.hmg-clink:hover,.hmg-clink:focus,.hmg-clink:active{background:#fff' + I + ';color:' + C1 + I + '}',
      '.hmg-pbtn{animation:hmg-glow 2.6s ease-in-out infinite}',
      '.hmg-pbtn .hmg-ic{width:30px;height:30px;flex:0 0 30px}',
      '.hmg-clink .hmg-ic{width:28px;height:28px;flex:0 0 28px}',
      '.hmg-ic2{display:inline-block;width:1.3em;height:1.3em;vertical-align:-.28em;margin-left:6px}',
      '.hmg-te .hmg-ic2{width:32px;height:32px;margin:0;vertical-align:0}',
      '.hmg-ic{display:block;transform-origin:50% 80%;animation:hmg-hop 2.6s ease-in-out infinite}',
      '.hmg-clink{display:flex' + I + ';margin:8px auto 0' + I + ';max-width:100%' + I + '}',
      '.hmg-clink:hover,.hmg-clink:focus{box-shadow:0 0 0 4px rgba(18,103,98,.16)' + I + '}',
      '.hmg-pulse4{animation:hmg-pulse .8s ease-in-out 5' + I + '}',
      '@media (max-width:767px){.hmg-pbtn{flex:1 1 100%' + I + ';width:100%' + I + '}}',
      '@keyframes hmg-glow{0%,100%{box-shadow:0 0 0 0 rgba(18,103,98,.0)}50%{box-shadow:0 0 0 4px rgba(18,103,98,.18)}}',
      '@keyframes hmg-pulse{0%,100%{box-shadow:0 0 0 0 rgba(201,170,119,0);transform:none}50%{box-shadow:0 0 0 7px rgba(201,170,119,.45);transform:scale(1.03)}}',
      '@keyframes hmg-hop{0%,58%,100%{transform:none}66%{transform:translateY(-8%) scale(1.14) rotate(-9deg)}74%{transform:translateY(-8%) scale(1.14) rotate(8deg)}82%{transform:translateY(-4%) scale(1.07) rotate(-5deg)}90%{transform:rotate(2deg)}}',
      // النافذة
      '.hmg-ov{position:fixed' + I + ';inset:0' + I + ';z-index:2147483000' + I + ';background:rgba(15,25,24,.5)' + I +
        ';display:flex' + I + ';align-items:flex-end' + I + ';justify-content:center' + I + ';direction:rtl' + I + ';font-family:' + FONT + I + '}',
      '.hmg-ov *{box-sizing:border-box' + I + ';font-family:inherit;letter-spacing:0' + I + '}',
      '.hmg-sheet{background:#fff;width:100%;max-height:92vh;max-height:92dvh;border-radius:22px 22px 0 0;display:flex;flex-direction:column;' +
        'overflow:hidden;box-shadow:0 -10px 40px rgba(0,0,0,.18);animation:hmg-up .24s ease-out;color:#1C2226;text-align:right}',
      '@media (min-width:768px){.hmg-ov{align-items:center' + I + '}.hmg-sheet{width:460px;max-height:88vh;border-radius:18px;animation:hmg-in .2s ease-out}}',
      '@keyframes hmg-up{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}',
      '@keyframes hmg-in{from{transform:scale(.97);opacity:.4}to{transform:none;opacity:1}}',
      '.hmg-head{display:flex;align-items:center;gap:8px;padding:12px 12px 6px;flex:0 0 auto}',
      '.hmg-title{flex:1;text-align:center;font-weight:700;font-size:17px;color:' + C1 + '}',
      '.hmg-ov .hmg-back,.hmg-ov .hmg-x{width:40px' + I + ';height:40px' + I + ';border-radius:12px' + I + ';border:0' + I + ';background:#F2F5F4' + I +
        ';color:#33403D' + I + ';font-size:22px' + I + ';line-height:40px' + I + ';padding:0' + I + ';margin:0' + I + ';cursor:pointer;flex:0 0 40px;text-align:center' + I + '}',
      '.hmg-prog{display:flex;align-items:center;justify-content:center;gap:6px;padding:0 16px 8px;font-size:12px;color:#6B7672;flex:0 0 auto}',
      '.hmg-prog i{display:block;width:26px;height:4px;border-radius:4px;background:#E3E8E6}',
      '.hmg-prog i.on{background:' + C1 + '}',
      '.hmg-prog span{margin-right:6px}',
      '.hmg-body{overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1 1 auto;padding:4px 16px 0;position:relative;overscroll-behavior:contain}',
      '.hmg-q{font-size:20px;font-weight:800;color:#1C2226;margin:6px 0 12px;text-align:center;line-height:1.5}',
      '.hmg-lbl{display:block;font-size:14px;font-weight:700;color:#33403D;margin:12px 0 6px}',
      '.hmg-small{font-size:12.5px;color:#6B7672;line-height:1.7;margin:6px 0}',
      '.hmg-center{text-align:center}',
      '.hmg-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '.hmg-ov .hmg-tile{min-height:86px' + I + ';border-radius:12px' + I + ';border:1.5px solid #E1E7E5' + I + ';background:#fff' + I +
        ';color:#1C2226' + I + ';display:flex' + I + ';flex-direction:column' + I + ';align-items:center' + I + ';justify-content:center' + I +
        ';gap:6px' + I + ';padding:10px 6px' + I + ';cursor:pointer;font-size:15px' + I + ';font-weight:700' + I + ';margin:0' + I + ';line-height:1.35' + I + ';text-align:center' + I + '}',
      '.hmg-ov .hmg-tile.on{border-color:' + C1 + I + ';background:' + SEL + I + '}',
      '.hmg-te{font-size:28px;line-height:1}',
      '.hmg-ov .hmg-link{background:none' + I + ';border:0' + I + ';color:' + C1 + I + ';font-size:14.5px' + I + ';font-weight:700' + I +
        ';padding:10px 4px' + I + ';margin:4px auto' + I + ';display:block' + I + ';cursor:pointer;text-decoration:underline' + I + ';text-underline-offset:4px;text-align:center' + I + ';box-shadow:none' + I + ';height:auto' + I + '}',
      '.hmg-ov .hmg-in,.hmg-ov .hmg-sel,.hmg-ov .hmg-ta{width:100%' + I + ';height:50px' + I + ';border-radius:12px' + I + ';border:1.5px solid #D5DDDA' + I +
        ';background:#fff' + I + ';color:#1C2226' + I + ';font-size:16px' + I + ';padding:0 14px' + I + ';margin:0' + I + ';outline:none' + I + ';box-shadow:none' + I + ';direction:rtl;text-align:right}',
      '.hmg-ov .hmg-ta{height:120px' + I + ';padding:10px 14px' + I + ';line-height:1.7' + I + ';resize:vertical}',
      '.hmg-ov .hmg-in:focus,.hmg-ov .hmg-sel:focus,.hmg-ov .hmg-ta:focus{border-color:' + C1 + I + ';box-shadow:0 0 0 3px rgba(18,103,98,.14)' + I + '}',
      '.hmg-ov .hmg-in:disabled{background:#F2F5F4' + I + ';color:#9AA5A1' + I + '}',
      '.hmg-ov .hmg-ltr{direction:ltr' + I + ';text-align:left' + I + '}',
      '.hmg-two{display:flex;gap:10px}',
      '.hmg-ov .hmg-opt{flex:1;height:48px' + I + ';border-radius:12px' + I + ';border:1.5px solid #E1E7E5' + I + ';background:#fff' + I +
        ';color:#1C2226' + I + ';font-size:15px' + I + ';font-weight:700' + I + ';cursor:pointer;margin:0' + I + ';padding:0 8px' + I + '}',
      '.hmg-ov .hmg-opt.on{border-color:' + C1 + I + ';background:' + SEL + I + ';color:' + C1 + I + '}',
      '.hmg-ov .hmg-amt{height:52px' + I + '}',
      '.hmg-amtv{display:block;font-size:12px;font-weight:400;color:#6B7672;margin-top:2px}',
      '.hmg-full{grid-column:1 / -1}',
      '.hmg-chk{display:flex;align-items:center;gap:10px;margin:12px 0 4px;font-size:14.5px;cursor:pointer;color:#33403D}',
      '.hmg-ov .hmg-chk input{width:20px' + I + ';height:20px' + I + ';margin:0' + I + ';accent-color:' + C1 + ';flex:0 0 20px;appearance:auto' + I + ';-webkit-appearance:checkbox' + I + ';opacity:1' + I + ';position:static' + I + '}',
      '.hmg-box{border:1.5px solid ' + C2 + ';background:#FBF6EC;border-radius:12px;padding:4px 12px 12px;margin:14px 0 4px}',
      '.hmg-box .hmg-lbl:first-child{color:' + C2D + '}',
      // الزر الملتصق بالأسفل
      '.hmg-bar{position:sticky;bottom:0;margin:14px -16px 0;padding:18px 16px calc(12px + env(safe-area-inset-bottom));' +
        'background:linear-gradient(to bottom,rgba(255,255,255,0),#fff 18px,#fff)}',
      '.hmg-ov .hmg-pri{width:100%' + I + ';height:54px' + I + ';border-radius:14px' + I + ';border:0' + I + ';background:' + C1 + I +
        ';color:#fff' + I + ';font-size:17px' + I + ';font-weight:800' + I + ';cursor:pointer;margin:0' + I + ';padding:0 12px' + I +
        ';display:flex' + I + ';align-items:center' + I + ';justify-content:center' + I + ';gap:8px' + I + ';text-decoration:none' + I + ';box-shadow:none' + I + ';line-height:1.2' + I + '}',
      '.hmg-ov .hmg-pri:disabled{opacity:.7' + I + ';cursor:default}',
      '.hmg-ov .hmg-wa{background:#1FA855' + I + '}',
      '.hmg-ov .hmg-sec{width:100%' + I + ';height:50px' + I + ';border-radius:14px' + I + ';border:1.5px solid ' + C1 + I + ';background:#fff' + I +
        ';color:' + C1 + I + ';font-size:16px' + I + ';font-weight:700' + I + ';cursor:pointer;margin:8px 0 0' + I + ';padding:0 12px' + I +
        ';display:flex' + I + ';align-items:center' + I + ';justify-content:center' + I + ';text-decoration:none' + I + '}',
      '.hmg-err{color:#B3261E;font-size:14px;font-weight:700;line-height:1.6;text-align:center;min-height:0}',
      '.hmg-err:not(:empty){margin-top:8px}',
      '.hmg-lock-line{font-size:12px;color:#6B7672;text-align:center;margin-top:8px}',
      // المعاينة
      '.hmg-card{position:relative;width:100%;aspect-ratio:1748/1240;container-type:inline-size;border-radius:10px;overflow:hidden;' +
        'background:#0F4F4B center/cover no-repeat;box-shadow:0 4px 18px rgba(0,0,0,.14);--u:calc(100cqw / 874);direction:rtl}',
      '.hmg-card *{position:absolute}',
      '.hmg-card .hmg-t{display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-line;margin:0}',
      '.hmg-pv78{width:78%;margin:0 auto}',
      '.hmg-rib{position:absolute;top:0;left:0;right:0;text-align:center;font-size:2.6cqw;font-weight:700;color:#fff;background:rgba(0,0,0,.38);padding:.8cqw 0;letter-spacing:0;z-index:2}',
      '.hmg-designs{display:flex;gap:8px;overflow-x:auto;padding:8px 2px;-webkit-overflow-scrolling:touch}',
      '.hmg-ov .hmg-dz{flex:0 0 92px;border:2px solid transparent' + I + ';border-radius:10px' + I + ';padding:3px' + I + ';background:#fff' + I +
        ';cursor:pointer;margin:0' + I + ';display:flex' + I + ';flex-direction:column' + I + ';align-items:center' + I + ';gap:3px' + I + ';font-size:12px' + I + ';color:#33403D' + I + ';height:auto' + I + '}',
      '.hmg-ov .hmg-dz.on{border-color:' + C1 + I + ';background:' + SEL + I + '}',
      '.hmg-dz img{width:84px;height:60px;object-fit:cover;border-radius:6px;display:block}',
      '.hmg-sum{background:#F5F8F7;border-radius:12px;padding:10px 14px;margin:12px 0;font-size:15px;line-height:2}',
      '.hmg-sum b{color:' + C1 + '}',
      '.hmg-res-img{display:block;width:100%;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.14);-webkit-touch-callout:default;user-select:auto}',
      '.hmg-row3{display:flex;gap:8px;margin-top:10px}',
      '.hmg-ov .hmg-mini{flex:1;min-height:64px' + I + ';border-radius:12px' + I + ';border:1.5px solid #E1E7E5' + I + ';background:#fff' + I + ';color:#1C2226' + I +
        ';font-size:13px' + I + ';font-weight:700' + I + ';cursor:pointer;margin:0' + I + ';padding:6px 4px' + I + ';display:flex' + I + ';flex-direction:column' + I +
        ';align-items:center' + I + ';justify-content:center' + I + ';gap:4px' + I + ';line-height:1.3' + I + ';text-decoration:none' + I + '}',
      '.hmg-mini b{font-size:20px;line-height:1}',
      '.hmg-note{background:#FFF7E6;border:1px solid #F0D9A8;color:#6B5310;border-radius:10px;padding:8px 12px;font-size:13px;line-height:1.7;margin-top:10px}',
      '.hmg-foot{font-size:12px;color:#6B7672;text-align:center;line-height:1.8;margin:14px 0 6px}',
      '.hmg-ltrc{direction:ltr;unicode-bidi:embed;display:inline-block}',
      '.hmg-spin{width:34px;height:34px;border-radius:50%;border:3px solid #DCE5E2;border-top-color:' + C1 + ';margin:26px auto 12px;animation:hmg-rot .8s linear infinite}',
      '@keyframes hmg-rot{to{transform:rotate(360deg)}}',
      '.hmg-confirm{display:flex;gap:8px;margin-top:8px}',
      // شريط صفحة الشكر
      '.hmg-tbar{position:fixed' + I + ';left:12px' + I + ';right:12px' + I + ';bottom:12px' + I + ';z-index:2147482999' + I + ';display:flex' + I + ';align-items:center' + I +
        ';gap:8px' + I + ';background:#fff' + I + ';border:1.5px solid ' + C1 + I + ';border-radius:14px' + I + ';padding:6px 6px 6px 8px' + I +
        ';box-shadow:0 8px 28px rgba(0,0,0,.18)' + I + ';direction:rtl' + I + ';font-family:' + FONT + I + ';max-width:520px;margin:0 auto' + I + '}',
      '.hmg-tbar a{flex:1;display:flex;align-items:center;gap:6px;color:' + C1 + I + ';font-weight:800;font-size:15px;text-decoration:none' + I + ';padding:8px 6px}',
      '.hmg-tbar button{width:34px' + I + ';height:34px' + I + ';border:0' + I + ';background:#F2F5F4' + I + ';border-radius:10px' + I + ';color:#33403D' + I + ';font-size:18px' + I + ';padding:0' + I + ';cursor:pointer}',
      '.hmg-ov .hmg-x{display:flex' + I + ';align-items:center;justify-content:center;font-size:0' + I + '}',
      '@media (prefers-reduced-motion:reduce){.hmg-pbtn,.hmg-ic,.hmg-pulse4,.hmg-sheet,.hmg-spin{animation:none' + I + '}}'
    ];
    // تحسين النافذة (89): اللمس 44، والتباين، والتركيز، والمختار بعلامة. كل القواعد داخل .hmg-ov وبـ !important
    var r2 = [
      '.hmg-ov .hmg-head{padding:10px 10px 4px}',
      '.hmg-ov h3.hmg-title{flex:1;margin:0;padding:0;border:0;background:none;text-align:center;font-size:19px;font-weight:800;line-height:1.4;color:' + C1 + ';text-transform:none}',
      '.hmg-ov h3.hmg-title[tabindex]:focus{outline:none}',
      '.hmg-ov .hmg-back,.hmg-ov .hmg-x{width:44px;height:44px;line-height:44px;flex:0 0 44px}',
      '.hmg-ov .hmg-prog{font-size:12.5px;color:#5b6b80;padding:0 16px 6px}',
      '.hmg-ov .hmg-body{padding-top:8px;scroll-padding-bottom:96px}',
      '.hmg-ov .hmg-sub{font-size:14px;color:#5b6b80;text-align:center;margin:0 0 12px;line-height:1.6}',
      '.hmg-ov .hmg-hint,.hmg-ov .hmg-pvl,.hmg-ov .hmg-after{font-size:12.5px;color:#5b6b80;line-height:1.6;margin:5px 0 0}',
      '.hmg-ov .hmg-ferr+.hmg-minh{display:none}',
      '.hmg-ov .hmg-pvl{text-align:center;margin:10px 0 6px}',
      '.hmg-ov .hmg-after{text-align:center;margin-top:8px}',
      '.hmg-ov .hmg-pv62{width:62%;margin:0 auto}',
      '.hmg-ov .hmg-small{color:#5b6b80}',
      '.hmg-ov .hmg-link{display:flex;width:fit-content;max-width:100%;margin-inline:auto;min-height:44px;align-items:center;justify-content:center;padding:0 4px;color:' + C1 + ';text-decoration:underline;text-decoration-color:' + C2D + ';text-decoration-thickness:2px;text-underline-offset:4px}',
      '.hmg-ov .hmg-link.hmg-lk{text-decoration:none}',
      '.hmg-ov .hmg-more{width:100%;height:48px;margin:12px 0 0;border:0;border-radius:12px;background:#F0F8F4;color:' + C1 + ';font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 12px;cursor:pointer;box-shadow:none;text-decoration:none}',
      '.hmg-ov .hmg-chk{min-height:44px;margin:4px 0 0}',
      '.hmg-ov .hmg-chk input{width:22px;height:22px;flex:0 0 22px;-webkit-appearance:none;appearance:none;border:2px solid ' + C1 + ';border-radius:5px;background:#fff;cursor:pointer}',
      '.hmg-ov .hmg-chk input:checked{background:' + C1 + ' url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M3 8.5l3 3 7-7%27 fill=%27none%27 stroke=%27white%27 stroke-width=%272.2%27/%3E%3C/svg%3E") center/16px no-repeat}',
      '.hmg-ov .hmg-in,.hmg-ov .hmg-sel,.hmg-ov .hmg-ta{border:1px solid #667085}',
      '.hmg-ov .hmg-in::placeholder,.hmg-ov .hmg-ta::placeholder{color:#667085;opacity:1}',
      '.hmg-ov .hmg-in:focus,.hmg-ov .hmg-sel:focus,.hmg-ov .hmg-ta:focus{border:2px solid ' + C1 + ';box-shadow:0 0 0 3px ' + SEL + '}',
      '.hmg-ov .hmg-in[aria-invalid="true"],.hmg-ov .hmg-sel[aria-invalid="true"]{border:2px solid #b42318}',
      '.hmg-ov .hmg-ferr{font-size:13.5px;font-weight:700;color:#b42318;line-height:1.5;margin:5px 0 0;text-align:right}',
      '.hmg-ov .hmg-err{color:#b42318}',
      '.hmg-ov button,.hmg-ov a{touch-action:manipulation}',
      '.hmg-ov button:focus-visible,.hmg-ov a:focus-visible,.hmg-ov input[type=checkbox]:focus-visible{outline:3px solid ' + C1 + ';outline-offset:2px}',
      '.hmg-ov button:active{transform:scale(.98)}',
      '.hmg-ov .hmg-tile,.hmg-ov .hmg-opt,.hmg-ov .hmg-mz{position:relative;border:1px solid ' + C2D + '}',
      '.hmg-ov .hmg-dz{position:relative}',
      '.hmg-ov .hmg-tile.on,.hmg-ov .hmg-opt.on,.hmg-ov .hmg-mz.on,.hmg-ov .hmg-dz.on{border:2px solid ' + C1 + ';background:' + SEL + ';color:' + C1 + '}',
      '.hmg-ov .hmg-tile.on::after,.hmg-ov .hmg-opt.on::after,.hmg-ov .hmg-mz.on::after,.hmg-ov .hmg-dz.on::after{content:"✓";position:absolute;top:-7px;left:-7px;width:20px;height:20px;border-radius:50%;background:' + C1 + ';color:#fff;font-size:13px;font-weight:800;line-height:1;display:flex;align-items:center;justify-content:center;z-index:1;box-shadow:0 0 0 2px #fff}',
      '.hmg-ov .hmg-pri{height:auto;min-height:54px;line-height:1.4;padding:6px 12px}',
      '.hmg-ov .hmg-sec{height:auto;min-height:50px;gap:8px}',
      '.hmg-ov .hmg-bar{margin-top:16px;z-index:2}',
      '.hmg-ov .hmg-amtv{font-size:12.5px;color:#5b6b80}',
      '.hmg-ov .hmg-foot{font-size:12.5px;color:#5b6b80;line-height:1.7}',
      '.hmg-ov .hmg-rib{font-size:max(2.6cqw,11px)}',
      '.hmg-ov .hmg-sum{background:#F0F8F4}',
      '.hmg-ov .hmg-crow{display:flex;align-items:center;gap:12px;background:#F0F8F4;border-radius:12px;padding:10px;margin:14px 0 0}',
      '.hmg-ov .hmg-crow img{width:96px;height:68px;flex:0 0 96px;border-radius:6px;object-fit:cover;display:block}',
      '.hmg-ov .hmg-crt{flex:1 1 auto;min-width:0;line-height:1.5}',
      '.hmg-ov .hmg-crt b{display:block;font-size:15px;color:' + C1 + '}',
      '.hmg-ov .hmg-crt span{display:block;font-size:14px;color:#33403D;overflow-wrap:anywhere}',
      '.hmg-ov .hmg-crow .hmg-link{margin:0;flex:0 0 auto}',
      '.hmg-ov .hmg-msg{background:#F0F8F4;border-radius:12px;padding:10px 14px;margin:12px 0 0}',
      '.hmg-ov .hmg-msgh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;color:#5b6b80;font-weight:700}',
      '.hmg-ov .hmg-msgh .hmg-link{margin:-6px 0;font-size:14px}',
      '.hmg-ov .hmg-msgt{font-size:14.5px;line-height:1.7;margin:2px 0 0;white-space:pre-line;color:#1C2226;overflow-wrap:anywhere}',
      '.hmg-ov .hmg-msgl{font-size:13px;color:#5b6b80;margin:4px 0 0}',
      '.hmg-ov .hmg-wa svg,.hmg-ov .hmg-thx svg{width:24px;height:24px;flex:0 0 24px;display:block}',
      '.hmg-ov .hmg-thx{border-color:' + C2D + '}',
      '.hmg-ov .hmg-r2{display:flex;gap:8px;margin:8px 0 0}',
      '.hmg-ov .hmg-r2 .hmg-sec{flex:1 1 0;min-height:48px;margin:0;font-size:15px}',
      '.hmg-ov .hmg-hr{border:0;border-top:1px solid #E3E8E6;margin:8px 0;height:0}',
      '.hmg-ov .hmg-big{font-size:15px;font-weight:800;text-align:center;margin:14px 0 4px;line-height:1.7;color:#1C2226}',
      '.hmg-ov .hmg-gl{font-size:14px;color:#5b6b80;text-align:center;line-height:1.6;margin:0 0 10px}',
      '.hmg-ov .hmg-links{display:flex;justify-content:center;gap:22px;flex-wrap:wrap}',
      '.hmg-ov .hmg-links .hmg-link{margin:4px 0 0}'
    ];
    for (var j = 0; j < r2.length; j++) r.push(r2[j].replace(/([^{};]+:[^;{}]+)(?=[;}])/g, '$1' + I));
    var st = h('style');
    st.id = 'hmg-css';
    st.textContent = r.join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  var fontsDone = false;
  function loadFonts() {
    if (fontsDone) return;
    fontsDone = true;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Tajawal:wght@700;800&display=swap';
    (document.head || document.documentElement).appendChild(l);
  }

  /* ======================= النافذة ======================= */

  var openOv = null, ovN = 0;
  function overlay(title) {
    if (openOv) openOv.close();
    css();
    loadFonts();
    var opener = document.activeElement;
    var root = h('div', 'hmg-ov');
    root.setAttribute('dir', 'rtl');
    var sh = h('div', 'hmg-sheet');
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-modal', 'true');
    var head = h('div', 'hmg-head');
    var back = btn('hmg-back', '→');
    back.setAttribute('aria-label', 'رجوع');
    var tt = h('h3', 'hmg-title', title);
    tt.id = 'hmg-tt' + (++ovN);
    tt.setAttribute('tabindex', '-1');
    sh.setAttribute('aria-labelledby', tt.id);
    var x = btn('hmg-x', '');
    x.innerHTML = '<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true" style="display:block;margin:auto"><path d="M2 2L12 12M12 2L2 12" stroke="' + C1 + '" stroke-width="2" stroke-linecap="round"/></svg>';
    x.setAttribute('aria-label', 'إغلاق');
    add(head, back, tt, x);
    var prog = h('div', 'hmg-prog');
    var body = h('div', 'hmg-body');
    add(sh, head, prog, body);
    root.appendChild(sh);

    var o = {root: root, body: body, closed: false, onBack: null, onClose: null};
    o.title = function (t) { tt.textContent = t; };
    o.focusTitle = function () { try { tt.focus({preventScroll: true}); } catch (e) { tt.focus(); } };
    o.back = function (fn) { o.onBack = fn || null; back.style.visibility = fn ? 'visible' : 'hidden'; };
    o.progress = function (n, total) {
      prog.textContent = '';
      if (!n) { prog.style.display = 'none'; return; }
      prog.style.display = '';
      for (var i = 1; i <= total; i++) prog.appendChild(h('i', i <= n ? 'on' : ''));
      prog.appendChild(h('span', '', 'الخطوة ' + n + ' من ' + total));
    };
    // يفرّغ المحتوى. keep=true يحفظ مكان التمرير لإعادة رسم نفس الشاشة
    o.clear = function (keep) {
      var top = keep ? body.scrollTop : 0;
      body.textContent = '';
      return function () { body.scrollTop = top; };
    };
    function focusables() {
      return Array.prototype.filter.call(sh.querySelectorAll('button,a[href],input,select,textarea'), function (e) {
        return !e.disabled && (e.offsetWidth || e.offsetHeight) && getComputedStyle(e).visibility !== 'hidden';
      });
    }
    // من الصفحة كلها (بالالتقاط): التركيز قد يخرج من النافذة حين يتعطل زر
    function onKey(e) {
      if (o.closed) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        if (x.style.visibility !== 'hidden') { e.preventDefault(); o.close(); }
        return;
      }
      if (e.key !== 'Tab') return;
      var f = focusables(), a = document.activeElement;
      if (!f.length) { e.preventDefault(); o.focusTitle(); return; }
      var i = f.indexOf(a);
      if (e.shiftKey) {
        if (i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      } else if (a !== tt && (i < 0 || i === f.length - 1)) {
        e.preventDefault();
        f[0].focus();
      }
    }
    o.close = function () {
      if (o.closed) return;
      o.closed = true;
      clearInterval(timer);
      if (root.parentNode) root.parentNode.removeChild(root);
      document.documentElement.classList.remove('hmg-lock');
      document.removeEventListener('keydown', onKey, true);
      if (openOv === o) openOv = null;
      if (opener && opener.focus && opener !== document.body && document.documentElement.contains(opener)) {
        try { opener.focus({preventScroll: true}); } catch (e) { /* لا شيء */ }
      }
      if (o.onClose) { try { o.onClose(); } catch (e) { /* لا شيء */ } }
    };
    back.addEventListener('click', function () { if (o.onBack) o.onBack(); });
    x.addEventListener('click', function () { o.close(); });
    root.addEventListener('click', function (e) { if (e.target === root) o.close(); });
    document.addEventListener('keydown', onKey, true);
    o.back(null);
    o.progress(0);
    document.documentElement.appendChild(root);
    document.documentElement.classList.add('hmg-lock');
    o.focusTitle();
    // زد يعيد رسم الصفحة أحياناً فيمسح النافذة: نعيدها ما لم يغلقها الزائر
    var timer = setInterval(function () {
      if (o.closed) return;
      if (!root.parentNode) document.documentElement.appendChild(root);
      document.documentElement.classList.add('hmg-lock');
    }, 400);
    openOv = o;
    return o;
  }

  function stickyBar(button) {
    var bar = h('div', 'hmg-bar');
    var err = h('div', 'hmg-err');
    err.setAttribute('role', 'alert');
    add(bar, button, err);
    return {bar: bar, err: err, btn: button};
  }

  // مسار العنصر المركّز داخل الخطوة، لإرجاع التركيز إليه بعد إعادة الرسم
  function focusPath(root) {
    var a = document.activeElement, p = [];
    if (!a || a === root || !root.contains(a)) return null;
    while (a && a !== root) { p.unshift(Array.prototype.indexOf.call(a.parentNode.children, a)); a = a.parentNode; }
    return p;
  }
  function refocus(root, p) {
    var e = root;
    for (var i = 0; i < p.length && e; i++) e = e.children[p[i]];
    if (e && e.focus) { try { e.focus({preventScroll: true}); } catch (x) { e.focus(); } }
    return !!e;
  }
  function pressed(root) {
    var bs = root.querySelectorAll('.hmg-tile,.hmg-opt,.hmg-mz,.hmg-dz');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].classList.contains('on') ? 'true' : 'false');
  }
  // الخطأ تحت خانته
  function clearErr(inp) {
    if (!inp) return;
    if (inp._err && inp._err.parentNode) inp._err.parentNode.removeChild(inp._err);
    inp._err = null;
    inp.removeAttribute('aria-invalid');
    inp.removeAttribute('aria-describedby');
  }
  function fieldErr(inp, msg) {
    clearErr(inp);
    var e = h('div', 'hmg-ferr', msg);
    e.setAttribute('role', 'alert');
    e.id = (inp.id || 'hmg-f') + '-err';
    inp.setAttribute('aria-invalid', 'true');
    inp.setAttribute('aria-describedby', e.id);
    inp.parentNode.insertBefore(e, inp.nextSibling);
    inp._err = e;
    try { inp.focus({preventScroll: true}); } catch (x) { inp.focus(); }
    try { e.scrollIntoView({block: 'nearest'}); } catch (x) { /* لا شيء */ }
  }

  function waiting(ov, text) {
    ov.clear();
    add(ov.body, h('div', 'hmg-spin'), h('div', 'hmg-small hmg-center', text || 'لحظة…'));
  }

  function laterLink(ov) {
    var w = h('div', 'hmg-center');
    var a = btn('hmg-link', 'أكمل لاحقاً', function () {
      w.textContent = '';
      var lt = h('div', 'hmg-small', 'يمكنك إكمال الهدية لاحقاً من الرابط: ');
      lt.appendChild(h('span', 'hmg-ltrc', 'hamh.sa/#hadiya-complete'));
      add(w, lt,
        h('div', 'hmg-small', 'هل تريد الإغلاق الآن؟'));
      var row = h('div', 'hmg-confirm');
      add(row, btn('hmg-sec', 'نعم، أغلق', function () { ov.close(); }), btn('hmg-sec', 'لا', function () { w.textContent = ''; w.appendChild(a); a.focus(); }));
      w.appendChild(row);
      row.firstChild.focus();
    });
    w.appendChild(a);
    return w;
  }

  /* ======================= معاينة البطاقة ======================= */

  // نفس مقاسات السكربت (مقياس عرض 874)
  var L = {
    colX: 188, colW: 498, colTop: 96,
    qrX: 452, qrSize: 100, qrInner: 92, qrBottom: 33, qrR: 10, topLine: 23,
    qrTextX: 326, qrTextW: 118, qrTextDy: 18, qrTextFs: 14,
    l1Fs: 18, nameLh: 1.3, nameGap: 12,
    sepTop: 18, sepH: 8, sepBottom: 14, sepLine: 70,
    duaFs: 31, duaLh: 1.5,
    capGap: 24, capFs: 18.5, capPadY: 8, capPadX: 20,
    frGap: 18, frFs: 18.5
  };

  function palette(th, design) {
    var dark = th === 0;
    var p = {
      gold: dark ? GOLD_D : GOLD_L,
      name: dark ? '#FFFFFF' : C1,
      dua: dark ? GOLD_D : '#3A4247',
      sec: dark ? '#F2F4F5' : '#3A4247',
      capFill: dark ? 'rgba(0,0,0,.30)' : C1,
      capLine: dark ? C2 : C1
    };
    if (design === 'calm') p.gold = dark ? '#D5DDDA' : '#6F7C77';
    if (design === 'mourn') p = MONO[dark ? 0 : 1];
    return p;
  }
  // بطاقة المتوفى: أسود وأبيض وفضي فقط (نفس ألوان السكربت)
  var MONO = [
    {gold: '#D3D7DC', name: '#FFFFFF', dua: '#E4E7EA', sec: '#F2F4F5', capFill: 'rgba(0,0,0,.35)', capLine: '#C3C8CF',
      qrFill: '#FFFFFF', qrLine: '#C3C8CF', qrW: 1, code: '#B8BEC5'},
    {gold: '#666D75', name: '#1C2226', dua: '#3A4247', sec: '#3A4247', capFill: '#1C2226', capLine: '#1C2226',
      qrFill: '#FFFFFF', qrLine: '#A9AFB6', qrW: 1, code: '#62696F'}
  ];

  function splitHalf(s) {
    var mid = Math.floor(s.length / 2), best = -1;
    for (var i = 0; i < s.length; i++) {
      if (s.charAt(i) === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
    }
    if (best < 0) return [s];
    return [s.substr(0, best), s.substr(best + 1)];
  }
  function duaLines(t) {
    if (t.length <= 22) return [t];
    var k = t.indexOf('، ');
    if (k > 0) return [t.substr(0, k + 1), t.substr(k + 2)];
    if (t.length > 30) return splitHalf(t);
    return [t];
  }
  // درجات الحجم 62 و54 و44 و40 و36: الاسم الطويل يصغر درجتين كحد أعلى حتى يبقى سطراً واحداً (نفس السكربت)
  var NAME_STEPS = [62, 54, 44, 40, 36];
  function nameLayout(name, nsIdx) {
    var n = name.length;
    var si = NAME_STEPS.indexOf([44, 54, 62][nsIdx]), sMax = Math.min(NAME_STEPS.length - 1, si + 2);
    while (si < sMax && n * NAME_STEPS[si] * 0.56 > L.colW) si++;
    var fs = NAME_STEPS[si];
    if (n * fs * 0.56 > L.colW) return {fs: fs, lines: splitHalf(name)};
    return {fs: fs, lines: [name]};
  }

  function U(n) { return 'calc(var(--u) * ' + (Math.round(n * 100) / 100) + ')'; }
  function box(el, x, y, w, hh) {
    el.style.left = U(x);
    el.style.top = U(y);
    if (w !== null) el.style.width = U(w);
    if (hh !== null) el.style.height = U(hh);
    return el;
  }
  function textEl(t, x, y, w, hh, fs, fam, w8, color, lh, ltr) {
    var e = h('div', 'hmg-t', t);
    box(e, x, y - 6, w, hh + 12);
    e.style.fontFamily = fam === 'dua' ? 'Amiri,serif' : 'Tajawal,' + FONT;
    e.style.fontWeight = w8;
    e.style.fontSize = U(fs);
    e.style.lineHeight = String(((lh || 100) / 100) * 1.2);
    e.style.color = color;
    e.style.direction = ltr ? 'ltr' : 'rtl';
    return e;
  }

  var cqOk = !!(window.CSS && CSS.supports && CSS.supports('width', '1cqw'));
  function preview(st, ribbon) {
    var card = h('div', 'hmg-card');
    var lay = h('div', '');
    lay.style.cssText = 'position:absolute;inset:0';
    card.appendChild(lay);
    if (ribbon) card.appendChild(h('div', 'hmg-rib', ribbon));
    function fixU() { if (!cqOk && card.offsetWidth) card.style.setProperty('--u', (card.offsetWidth / 874) + 'px'); }
    card.update = function (s) {
      card.style.backgroundImage = 'url("' + IMG + (OCC[s.o].dead ? 'mourn' : DS[s.d].k) + '-' + (s.th === 1 ? 'l' : 'd') + '.jpg")';
      draw(lay, s);
      fixU();
    };
    card.update(st);
    if (!cqOk) {
      setTimeout(fixU, 0);
      window.addEventListener('resize', fixU);
    }
    return card;
  }

  function draw(lay, s) {
    lay.textContent = '';
    var occ = OCC[s.o], dead = !!occ.dead;
    var pal = palette(s.th, dead ? 'mourn' : DS[s.d].k);
    var to = s.to || (dead ? 'اسم المتوفى' : 'من تحب');
    var nm = nameLayout(to, autoNs(to));
    var dua = duaLines((s.fem && occ.f) ? occ.f : occ.m);
    var hh = {
      l1: L.l1Fs * 1.35, name: nm.lines.length * nm.fs * L.nameLh, sep: L.sepTop + L.sepH + L.sepBottom,
      dua: dua.length * L.duaFs * L.duaLh, cap: L.capFs * 1.3 + 2 * L.capPadY, fr: L.frFs * 1.35
    };
    var gN = Math.round(nm.fs * 0.2);   // فراغ تحت الاسم لذيل الياء
    var total = hh.l1 + L.nameGap + hh.name + gN + hh.sep + hh.dua + L.capGap + hh.cap + L.frGap + hh.fr;
    var qrTop = 620 - L.qrBottom - L.qrSize;
    var room = qrTop - L.topLine - 40;
    if (total > room) {
      var cut = Math.min(total - room, hh.name * 0.3);
      hh.name -= cut; total -= cut;
      nm.fs = hh.name / (L.nameLh * nm.lines.length);
      var gN2 = Math.round(nm.fs * 0.2); total -= gN - gN2; gN = gN2;
    }
    // الفراغ أعلى «إهداء إلى» = الفراغ بين «من:» وأعلى الباركود (20 على الأقل)
    var y = L.topLine + Math.max(20, (qrTop - L.topLine - total) / 2);
    var mid = L.colX + L.colW / 2;
    function line(x1, x2, yy, w, color) {
      var e = h('div');
      box(e, Math.min(x1, x2), yy - w / 2, Math.abs(x2 - x1), w);
      e.style.background = color;
      e.style.opacity = '.85';
      lay.appendChild(e);
    }
    var l1 = dead ? 'صدقة عن' : 'إهداء إلى';
    var l1W = l1.length * L.l1Fs * 0.55;
    lay.appendChild(textEl(l1, L.colX, y, L.colW, hh.l1, L.l1Fs, 'main', 700, pal.gold));
    line(mid - l1W / 2 - 44, mid - l1W / 2 - 10, y + hh.l1 / 2, 1.4, pal.gold);
    line(mid + l1W / 2 + 10, mid + l1W / 2 + 44, y + hh.l1 / 2, 1.4, pal.gold);
    y += hh.l1 + L.nameGap;
    var ne = textEl(nm.lines.join('\n'), L.colX - 20, y, L.colW + 40, hh.name, nm.fs, 'main', 800, pal.name, 100);
    if (!s.to) ne.style.opacity = '.6';
    lay.appendChild(ne);
    y += hh.name + gN + L.sepTop;
    line(mid - 8 - L.sepLine, mid - 8, y + L.sepH / 2, 1.2, pal.gold);
    line(mid + 8, mid + 8 + L.sepLine, y + L.sepH / 2, 1.2, pal.gold);
    var dm = h('div');
    box(dm, mid - L.sepH / 2, y, L.sepH, L.sepH);
    dm.style.background = pal.gold;
    dm.style.clipPath = 'polygon(50% 0,100% 50%,50% 100%,0 50%)';
    lay.appendChild(dm);
    y += L.sepH + L.sepBottom;
    lay.appendChild(textEl(dua.join('\n'), L.colX - 20, y, L.colW + 40, hh.dua, L.duaFs, 'dua', 700, pal.dua, 115));
    y += hh.dua + L.capGap;
    var capText = (dead ? 'في مشروع «' : 'أجر مشروع «') + (s.p ? PROJECTS[s.p] : 'اسم المشروع') + '» ' + FIELD;
    var capW = Math.min(L.colW, capText.length * L.capFs * 0.52 + 2 * L.capPadX);
    var cap = h('div', 'hmg-t', capText);
    box(cap, mid - capW / 2, y, capW, hh.cap);
    cap.style.cssText += ';border-radius:999px;box-sizing:border-box;white-space:nowrap;font-weight:700;color:#fff;direction:rtl';
    cap.style.background = pal.capFill;
    cap.style.border = U(1.3) + ' solid ' + pal.capLine;
    cap.style.fontFamily = 'Tajawal,' + FONT;
    cap.style.fontSize = U(L.capFs);
    cap.style.paddingTop = U(4.5);   // يُنزل الحروف 2.25 فتتوسط الكبسولة (قِيس في Chrome)
    lay.appendChild(cap);
    y += hh.cap + L.frGap;
    var from = s.anon ? 'فاعل خير' : (s.from || 'اسمك');
    lay.appendChild(textEl((dead ? 'من: ' : 'مُهداة من: ') + from, L.colX, y, L.colW, hh.fr, L.frFs, 'main', 700, pal.sec));
    // مكان الباركود (الباركود الحقيقي يُرسم بعد التبرع)
    var q = h('div');
    box(q, L.qrX, qrTop, L.qrSize, L.qrSize);
    q.style.cssText += ';box-sizing:border-box;background:' + (pal.qrFill || '#FBF6EC') + ';border:' + U(pal.qrW || 1.25) + ' solid ' + (pal.qrLine || C2) + ';border-radius:' + U(L.qrR);
    lay.appendChild(q);
    var qi = h('div');
    var ins = (L.qrSize - L.qrInner) / 2 + 10;
    box(qi, L.qrX + ins, qrTop + ins, L.qrSize - 2 * ins, L.qrSize - 2 * ins);
    qi.style.backgroundImage = 'repeating-linear-gradient(0deg,rgba(28,34,38,.10) 0 ' + U(6) + ',transparent ' + U(6) + ' ' + U(12) + '),' +
      'repeating-linear-gradient(90deg,rgba(28,34,38,.10) 0 ' + U(6) + ',transparent ' + U(6) + ' ' + U(12) + ')';
    lay.appendChild(qi);
    lay.appendChild(textEl('امسح الباركود\nلفتح البطاقة', L.qrTextX, qrTop + L.qrTextDy, L.qrTextW, L.qrTextFs * 2.9, L.qrTextFs, 'main', 700, pal.sec, 100));
    lay.appendChild(textEl('••••-••••', L.qrTextX, qrTop + L.qrTextDy + L.qrTextFs * 2.9, L.qrTextW, L.qrTextFs * 1.45, L.qrTextFs, 'main', 700, pal.code || pal.gold, 100, true));
  }

  /* ======================= صفحة المشروع ======================= */

  function pageSlug() {
    var m = location.pathname.match(/^\/products\/([^\/?#]+)\/?$/);
    if (!m) return '';
    var s = m[1];
    /* HM-UUID-SLUG: رابط الإعلان برقم المشروع الطويل: خذ الاسم المختصر من canonical */
    if (/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(s)) {
      var c = document.querySelector('link[rel="canonical"]');
      var k = c && (c.getAttribute('href') || '').match(/\/products\/([^\/?#]+)/);
      if (k) s = k[1];
    }
    try { return decodeURIComponent(s); } catch (e) { return s; }
  }
  function productForm() { return document.querySelector('form[id^="product-form-"]'); }

  function readAmounts() {
    var form = productForm();
    var root = form || document;
    var list = [], checked = 0;
    var rs = root.querySelectorAll('input[name="qnty_choose"]');
    for (var i = 0; i < rs.length; i++) {
      var v = parseInt(toEn(rs[i].value), 10);
      if (!(v > 0)) continue;
      var g = rs[i].closest ? rs[i].closest('.form-group') : null;
      var lb = g ? g.querySelector('label') : null;
      var t = lb ? (lb.getAttribute('data-hm-t') || lb.textContent).replace(/\s+/g, ' ').trim() : '';
      list.push({v: v, t: t || (v + ' ريال')});
      if (rs[i].checked) checked = v;
    }
    return {list: list, checked: checked};
  }

  /* أقل مبلغ يقبله الدفع في زد. حد المشروع من زد يُؤخذ إن كان أكبر. */
  var MIN_FLOOR = 3;
  var QUICK_MIN = 35; /* أقل مبلغ في نافذة «التبرع السريع» فقط */
  var minCache = null;
  function minAmount() {
    if (minCache) return minCache;
    var form = productForm();
    var idEl = form && form.querySelector('#product-id');
    var id = (idEl && idEl.value) || (form ? form.id.replace(/^product-form-/, '') : '');
    minCache = new Promise(function (res) {
      if (!id) return res(MIN_FLOOR);
      fetch('/api/v1/products/' + encodeURIComponent(id), {headers: {Accept: 'application/json'}}).then(function (r) { return r.json(); })
        .then(function (j) {
          var p = (j && j.data && j.data.product) || {};
          var pr = p.purchase_restrictions || {};
          var m = parseInt(pr.min_quantity_per_cart || p.min_quantity_per_cart, 10);
          res(m > MIN_FLOOR ? m : MIN_FLOOR);
        }, function () { res(MIN_FLOOR); });
    });
    return minCache;
  }

  function copyLook(from, to, keepWidth) {
    try {
      var cs = getComputedStyle(from);
      to.style.setProperty('border-radius', cs.borderTopLeftRadius, 'important');
      to.style.setProperty('min-height', cs.height, 'important');
      to.style.setProperty('height', cs.height, 'important');
      to.style.setProperty('font-size', cs.fontSize, 'important');
      to.style.setProperty('font-weight', cs.fontWeight, 'important');
      var c = cs.backgroundColor;
      if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') {
        to.style.setProperty('border-color', c, 'important');
        to.style.setProperty('color', c, 'important');
      }
      if (keepWidth) to.style.setProperty('width', keepWidth + 'px', 'important');
    } catch (e) { /* يبقى الشكل الافتراضي */ }
  }

  function makeBtn(cls, href) {
    var b = document.createElement('a');
    b.className = cls;
    b.href = href;
    b.setAttribute('role', 'button');
    b.appendChild(h('span', '', 'أهدِ من تحب'));
    b.insertAdjacentHTML('afterbegin', ICON);
    return b;
  }

  function productButton() {
    var slug = pageSlug();
    if (!slug || !PROJECTS.hasOwnProperty(slug)) return false;
    var form = productForm();
    var addBtn = form && form.querySelector('a#add');
    if (!addBtn) return false;
    var row = addBtn.parentNode;
    if (row.querySelector('.hmg-pbtn')) return true;
    css();
    var b = makeBtn('hmg-pbtn', '#');
    copyLook(addBtn, b);
    b.addEventListener('click', function (e) {
      e.preventDefault();
      ev('gift_click');
      openWizard(slug);
    });
    if (addBtn.nextSibling) row.insertBefore(b, addBtn.nextSibling); else row.appendChild(b);
    row.classList.add('hmg-row');
    if (location.hash === '#hadiya-open') {
      clearHash();
      setTimeout(function () {
        try { b.scrollIntoView({block: 'center', behavior: 'smooth'}); } catch (e) { b.scrollIntoView(); }
        b.classList.add('hmg-pulse4');
        setTimeout(function () { b.classList.remove('hmg-pulse4'); }, 4000);
      }, 300);
    }
    minAmount();
    return true;
  }

  function cardLinks() {
    var cards = document.querySelectorAll('.product-card-with-gift');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.querySelector('.hmg-clink')) continue;
      var a = c.querySelector('a[href*="/products/"]');
      if (!a) continue;
      var m = (a.getAttribute('href') || '').match(/\/products\/([^\/?#]+)/);
      if (!m) continue;
      var slug = m[1];
      try { slug = decodeURIComponent(slug); } catch (e) { /* كما هو */ }
      if (!PROJECTS.hasOwnProperty(slug)) continue;
      var row = c.querySelector('.checkout-buttons');
      if (!row) continue;
      css();
      var big = null, kids = row.children;
      for (var k = 0; k < kids.length; k++) {
        if (/تبرع/.test(kids[k].textContent || '')) { big = kids[k]; break; }
      }
      var l = makeBtn('hmg-clink', '/products/' + encodeURIComponent(slug) + '#hadiya-open');
      if (big) copyLook(big, l, Math.round(row.getBoundingClientRect().width) || 0);
      l.addEventListener('click', function () { ev('gift_click'); });
      row.parentNode.parentNode.insertBefore(l, row.parentNode.nextSibling);
    }
  }

  function watch(fn) {
    fn();
    if (!window.MutationObserver) return;
    var t = null;
    var mo = new MutationObserver(function () {
      if (t) return;
      t = setTimeout(function () { t = null; fn(); }, 150);
    });
    mo.observe(document.documentElement, {childList: true, subtree: true});
    if (fn !== snapShares && fn !== normShares) setTimeout(function () { mo.disconnect(); }, 30000);
  }

  function openWizard(slug) {
    var st = fixState(loadSaved() || {});
    st.p = slug;
    st.amtSet = false;
    st.custom = false;
    var ov = overlay('أهدِ من تحب');
    ev('panel_open');
    wizard(ov, st, {withAmount: true});
  }

  /* ======================= الخطوات ======================= */

  function wizard(ov, st, opts) {
    var step = opts.startStep || 1;
    var more = st.oSet && TOP6.indexOf(st.o) < 0;
    var showDesign = false;
    var total = opts.withAmount ? 3 : 2;
    var amounts = opts.withAmount ? readAmounts() : null;
    var minA = effMin(MIN_FLOOR, st.p);
    if (opts.withAmount) minAmount().then(function (m) { minA = effMin(m, st.p); });

    function go(n) { step = n; render(false); }
    function stepTitle() {
      if (step === 1) return 'ما مناسبة الهدية؟';
      if (step === 2) return OCC[st.o].dead ? 'عن مَن تتصدق؟' : 'لمن الهدية؟';
      return amounts && amounts.list.length ? 'كم تريد أن تتبرع؟' : 'بطاقتك';
    }
    function render(keep) {
      var path = keep ? focusPath(ov.body) : null;
      var restore = ov.clear(keep);
      ov.title(stepTitle());
      ov.progress(step, total);
      ov.back(step > 1 ? function () { go(step - 1); } : (opts.onBack || null));
      if (step === 1) s1(); else if (step === 2) s2(); else s3();
      restore();
      pressed(ov.body);
      if (!path || !refocus(ov.body, path)) ov.focusTitle();
    }

    function pick(i) {
      st.o = i;
      st.oSet = true;
      if (OCC[i].dead) st.d = MOURN;
      else if (!st.dSet || st.d === MOURN) st.d = OCC[i].d;
      if (!hasFem(i)) st.fem = false;
      else if (!st.femSet) st.fem = FEM_RX.test(st.to);
    }

    function s1() {
      var w = ov.body;
      var errEl = h('div', 'hmg-err', opts.err || '');
      errEl.setAttribute('role', 'alert');
      opts.err = '';
      if (opts.withAmount) w.appendChild(h('div', 'hmg-sub', 'تتبرع باسمه، وتصلك بطاقة ترسلها له في واتساب.'));
      var sel = null;
      if (opts.pickProject) {
        var pl = h('label', 'hmg-lbl', 'المشروع الذي تبرعت له');
        pl.htmlFor = 'hmg-proj';
        w.appendChild(pl);
        sel = h('select', 'hmg-sel');
        sel.id = 'hmg-proj';
        sel.appendChild(h('option', '', 'اختر المشروع')).value = '';
        for (var k in PROJECTS) {
          if (!PROJECTS.hasOwnProperty(k)) continue;
          var op = h('option', '', PROJECTS[k]);
          op.value = k;
          if (st.p === k) op.selected = true;
          sel.appendChild(op);
        }
        sel.addEventListener('change', function () { st.p = sel.value; errEl.textContent = ''; clearErr(sel); });
        w.appendChild(sel);
        errEl.className = 'hmg-ferr';
        w.appendChild(errEl);
        w.appendChild(h('div', 'hmg-lbl', ' '));
      }
      function tile(i) {
        var t = btn('hmg-tile' + (st.oSet && st.o === i ? ' on' : ''), null, function () {
          if (opts.pickProject && !st.p) { errEl.textContent = ''; fieldErr(sel, 'اختر المشروع الذي تبرعت له.'); return; }
          pick(i);
          if (opts.withAmount) saveState(st);
          go(2);
        });
        var te = h('span', 'hmg-te', i === 0 ? '' : OCC[i].e);
        if (i === 0) te.insertAdjacentHTML('afterbegin', ICON_S);
        add(t, te, h('span', '', short(i)));
        return t;
      }
      var g = h('div', 'hmg-grid');
      TOP6.forEach(function (i) { g.appendChild(tile(i)); });
      w.appendChild(g);
      var rest = OCC.length - TOP6.length;
      var mb = btn('hmg-more', more ? 'إخفاء المناسبات الأخرى ▴' : 'مناسبات أخرى (' + rest + ') ▾', function () {
        more = !more;
        render(true);
      });
      mb.setAttribute('aria-expanded', more ? 'true' : 'false');
      w.appendChild(mb);
      if (more) {
        var g2 = h('div', 'hmg-grid');
        g2.style.marginTop = '12px';
        for (var i = 0; i < OCC.length; i++) if (TOP6.indexOf(i) < 0) g2.appendChild(tile(i));
        w.appendChild(g2);
      }
      if (!opts.pickProject) w.appendChild(errEl);
      var sp = h('div');
      sp.style.height = '16px';
      w.appendChild(sp);
    }

    function s2() {
      var w = ov.body;
      var o = OCC[st.o], dead = !!o.dead;
      var l1 = h('label', 'hmg-lbl', dead ? 'اسم المتوفى' : 'اسم من تهديه');
      l1.htmlFor = 'hmg-to';
      w.appendChild(l1);
      var inTo = h('input', 'hmg-in');
      inTo.id = 'hmg-to';
      inTo.type = 'text';
      inTo.maxLength = 40;
      inTo.autocomplete = 'off';
      inTo.setAttribute('enterkeyhint', 'next');
      inTo.placeholder = 'مثال: ' + (dead ? 'محمد' : 'أبو تميم');
      inTo.value = st.to;
      w.appendChild(inTo);
      w.appendChild(h('div', 'hmg-hint', 'حروف فقط، حتى 25 حرفاً.'));

      var femBtns = null;
      if (hasFem(st.o)) {
        var gl = h('div', 'hmg-lbl', dead ? 'المتوفى' : 'الهدية لـ');
        gl.id = 'hmg-sexl';
        w.appendChild(gl);
        var two = h('div', 'hmg-two');
        two.setAttribute('role', 'group');
        two.setAttribute('aria-labelledby', 'hmg-sexl');
        var bm = btn('hmg-opt', 'رجل', function () { st.fem = false; st.femSet = true; upd(); });
        var bf = btn('hmg-opt', 'امرأة', function () { st.fem = true; st.femSet = true; upd(); });
        add(two, bm, bf);
        w.appendChild(two);
        femBtns = [bm, bf];
      } else {
        st.fem = false;
      }

      var l2 = h('label', 'hmg-lbl', 'اسمك');
      l2.htmlFor = 'hmg-from';
      w.appendChild(l2);
      var inFrom = h('input', 'hmg-in');
      inFrom.id = 'hmg-from';
      inFrom.type = 'text';
      inFrom.maxLength = 40;
      inFrom.autocomplete = 'off';
      inFrom.setAttribute('enterkeyhint', 'done');
      inFrom.placeholder = 'مثال: عبدالله';
      inFrom.value = st.from;
      inFrom.disabled = st.anon;
      w.appendChild(inFrom);
      var chk = h('label', 'hmg-chk');
      var cb = h('input');
      cb.type = 'checkbox';
      cb.checked = st.anon;
      add(chk, cb, h('span', '', 'لا تُظهر اسمي (يُكتب «فاعل خير»)'));
      w.appendChild(chk);

      w.appendChild(h('div', 'hmg-pvl', 'هكذا تظهر الأسماء على البطاقة'));
      var pv = preview(st, 'معاينة');
      var pw = h('div', 'hmg-pv62');
      pw.appendChild(pv);
      w.appendChild(pw);
      var lk2 = btn('hmg-link hmg-lk', showDesign ? 'إخفاء ▴' : 'غيّر الشكل ▾', function () { showDesign = !showDesign; render(true); });
      lk2.setAttribute('aria-expanded', showDesign ? 'true' : 'false');
      w.appendChild(lk2);
      if (showDesign) {
        if (dead) themeSeg(w);
        else lookPicker(w);
      }

      var b = btn('hmg-pri', opts.withAmount ? 'التالي: المبلغ' : (opts.doneText || 'التالي'));
      var sb = stickyBar(b);
      w.appendChild(sb.bar);

      function upd() {
        if (femBtns) {
          femBtns[0].className = 'hmg-opt' + (st.fem ? '' : ' on');
          femBtns[1].className = 'hmg-opt' + (st.fem ? ' on' : '');
          pressed(w);
        }
        pv.update(st);
        if (opts.withAmount) saveState(st);
      }
      inTo.addEventListener('input', function () {
        st.to = cleanName(inTo.value);
        if (hasFem(st.o) && !st.femSet) st.fem = FEM_RX.test(st.to);
        sb.err.textContent = '';
        clearErr(inTo);
        upd();
      });
      inFrom.addEventListener('input', function () { st.from = cleanName(inFrom.value); sb.err.textContent = ''; clearErr(inFrom); upd(); });
      cb.addEventListener('change', function () { st.anon = cb.checked; inFrom.disabled = st.anon; sb.err.textContent = ''; clearErr(inFrom); upd(); });
      inTo.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        if (!inFrom.disabled) inFrom.focus(); else b.click();
      });
      inFrom.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); b.click(); } });
      upd();

      b.addEventListener('click', function () {
        st.to = cleanName(inTo.value);
        st.from = cleanName(inFrom.value);
        var e = nameErr(st);
        if (e) { fieldErr(e.f === 'to' ? inTo : inFrom, e.m); return; }
        st.ns = autoNs(st.to);
        if (opts.withAmount) { saveState(st); showDesign = false; go(3); } else opts.onDone(st, sb);
      });
    }

    function keepSt() { if (opts.withAmount) saveState(st); }
    // التصاميم بلا تصميم المتوفى، ثم فاتحة/غامقة
    function lookPicker(w) {
      var row = h('div', 'hmg-designs');
      DS.forEach(function (d, i) {
        if (i === MOURN) return;
        var z = btn('hmg-dz' + (st.d === i ? ' on' : ''), null, function () {
          st.d = i; st.dSet = true; keepSt(); render(true);
        });
        var im = h('img');
        im.src = IMG + d.k + '-' + (st.th === 1 ? 'l' : 'd') + '.jpg';
        im.alt = '';
        im.loading = 'lazy';
        add(z, im, h('span', '', d.l));
        row.appendChild(z);
      });
      w.appendChild(row);
      themeSeg(w);
    }
    // «فاتحة» أولاً (يمين) لأنها التلقائية
    function themeSeg(w) {
      var two = h('div', 'hmg-two');
      [[1, '☀️ فاتحة'], [0, '🌙 غامقة']].forEach(function (x) {
        two.appendChild(btn('hmg-opt' + (st.th === x[0] ? ' on' : ''), x[1], function () { st.th = x[0]; keepSt(); render(true); }));
      });
      w.appendChild(two);
    }

    function s3() {
      var w = ov.body;
      var dead = !!OCC[st.o].dead;
      var list = amounts.list;
      if (!st.amtSet) {
        var now = readAmounts().checked;
        st.amt = now || (list.length ? list[0].v : 0);
        st.custom = false;
      }
      var b = btn('hmg-pri', '');
      var amtIn = null, exIn = null;
      function label() {
        b.textContent = 'تبرّع وأهدِ' + (st.amt > 0 ? ' · ' + st.amt + ' ريال' : '');
      }
      if (list.length) {
        var g = h('div', 'hmg-grid');
        list.forEach(function (a) {
          var on = !st.custom && st.amt === a.v;
          var t = btn('hmg-opt hmg-amt' + (on ? ' on' : ''), null, function () {
            st.amt = a.v; st.amtSet = true; st.custom = false; saveState(st); render(true);
          });
          t.appendChild(h('span', '', a.t));
          if (a.t.indexOf(String(a.v)) < 0) t.appendChild(h('span', 'hmg-amtv', a.v + ' ريال'));
          g.appendChild(t);
        });
        var other = btn('hmg-opt hmg-amt hmg-full' + (st.custom ? ' on' : ''), 'تبرع بما تجود به نفسك', function () {
          st.custom = true; st.amtSet = true; st.amt = 0; render(true);
          var x = ov.body.querySelector('.hmg-amtin');
          if (x) x.focus();
        });
        g.appendChild(other);
        w.appendChild(g);
      }
      if (st.custom || !list.length) {
        var al = h('label', 'hmg-lbl', 'المبلغ بالريال');
        al.htmlFor = 'hmg-amt';
        amtIn = h('input', 'hmg-in hmg-amtin hmg-ltr');
        amtIn.id = 'hmg-amt';
        amtIn.type = 'text';
        amtIn.setAttribute('dir', 'ltr');
        amtIn.setAttribute('inputmode', 'numeric');
        amtIn.setAttribute('enterkeyhint', 'done');
        amtIn.autocomplete = 'off';
        amtIn.value = st.amt > 0 ? String(st.amt) : '';
        amtIn.addEventListener('input', function () {
          var v = parseInt(toEn(amtIn.value).replace(/[^0-9]/g, ''), 10) || 0;
          st.amt = v; st.amtSet = true;
          clearErr(amtIn);
          label();
        });
        amtIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); b.click(); } });
        add(w, al, amtIn, h('div', 'hmg-hint hmg-minh', 'التبرع يبدأ من ' + minA + ' ريال أو أكثر'));
      }

      var ex = EXTRA[st.p];
      if (ex) { var xb = extraBox(ex); w.appendChild(xb); exIn = xb._in; }

      // صف البطاقة المختصر
      var crow = h('div', 'hmg-crow');
      var ci = h('img');
      ci.src = IMG + (dead ? 'mourn' : DS[st.d].k) + '-' + (st.th === 1 ? 'l' : 'd') + '.jpg';
      ci.alt = '';
      var ct = h('div', 'hmg-crt');
      add(ct, h('b', '', 'بطاقتك'), h('span', '', (dead ? 'عن ' : 'إلى ') + st.to));
      var cl = btn('hmg-link hmg-lk', showDesign ? 'إخفاء ▴' : 'غيّر الشكل', function () { showDesign = !showDesign; render(true); });
      cl.setAttribute('aria-expanded', showDesign ? 'true' : 'false');
      add(crow, ci, ct, cl);
      w.appendChild(crow);
      if (showDesign) {
        var pv = preview(st, 'شكل تقريبي، والبطاقة النهائية بعد التبرع');
        pv.style.marginTop = '10px';
        w.appendChild(pv);
        if (!dead) lookPicker(w);
      }
      if (dead) {
        var mrow = h('div', 'hmg-mourn');
        [1, 0].forEach(function (t) {
          var mz = btn('hmg-mz' + (st.th === t ? ' on' : ''), null, function () { st.th = t; saveState(st); render(true); });
          var mi = h('img');
          mi.src = IMG + 'mourn-' + (t === 1 ? 'l' : 'd') + '.jpg';
          mi.alt = '';
          add(mz, mi, h('span', '', t === 1 ? 'فاتحة' : 'غامقة'));
          mrow.appendChild(mz);
        });
        w.appendChild(mrow);
      }
      label();
      var sb = stickyBar(b);
      sb.bar.appendChild(h('div', 'hmg-after', 'بعد الدفع تصلك البطاقة هنا، وترسلها أنت. لا نطلب رقم جوالك.'));
      w.appendChild(sb.bar);
      sb.amtIn = amtIn;
      sb.exIn = exIn;
      b.addEventListener('click', function () { donate(ov, st, sb, minA); });
    }

    function extraBox(ex) {
      var dead = !!OCC[st.o].dead;
      var pf = pageExtra(ex);
      if (!st.ex.name) st.ex.name = (pf.nameEl && pf.nameEl.value.trim()) || (dead ? st.to : '');
      if (!st.ex.sex) {
        var pv = pf.sexEl ? pf.sexEl.value : '';
        st.ex.sex = pv === ex.sex.m ? 'm' : (pv === ex.sex.f ? 'f' : (dead && st.femSet ? (st.fem ? 'f' : 'm') : ''));
      }
      var bx = h('div', 'hmg-box');
      bx.appendChild(h('div', 'hmg-lbl', ex.title));
      var nl = h('label', 'hmg-lbl', ex.name.label);
      nl.htmlFor = 'hmg-exn';
      bx.appendChild(nl);
      var inN = h('input', 'hmg-in');
      inN.id = 'hmg-exn';
      inN.type = 'text';
      inN.maxLength = 40;
      inN.placeholder = ex.name.ph;
      inN.value = st.ex.name;
      inN.addEventListener('input', function () { st.ex.name = inN.value.replace(/\s+/g, ' ').substr(0, 40); clearErr(inN); saveState(st); });
      bx.appendChild(inN);
      bx.appendChild(h('div', 'hmg-lbl', ex.sex.label));
      var two = h('div', 'hmg-two');
      var bm = btn('hmg-opt' + (st.ex.sex === 'm' ? ' on' : ''), ex.sex.m, function () { st.ex.sex = 'm'; sync(); });
      var bf = btn('hmg-opt' + (st.ex.sex === 'f' ? ' on' : ''), ex.sex.f, function () { st.ex.sex = 'f'; sync(); });
      function sync() {
        bm.className = 'hmg-opt' + (st.ex.sex === 'm' ? ' on' : '');
        bf.className = 'hmg-opt' + (st.ex.sex === 'f' ? ' on' : '');
        pressed(bx);
        saveState(st);
      }
      add(two, bm, bf);
      bx.appendChild(two);
      bx._in = inN;
      return bx;
    }

    render(false);
  }

  function nameErr(st) {
    var dead = !!OCC[st.o].dead;
    if (st.to.length < 2) return {f: 'to', m: dead ? 'اكتب اسم المتوفى.' : 'اكتب اسم من تهديه.'};
    if (!st.anon && st.from.length < 2) return {f: 'from', m: 'اكتب اسمك، أو اختر «لا تُظهر اسمي».'};
    return null;
  }
  function checkNames(st) { var e = nameErr(st); return e ? e.m : ''; }

  function pageExtra(ex) {
    var form = productForm() || document;
    var out = {nameEl: null, sexEl: null};
    var els = form.querySelectorAll('input,select');
    for (var i = 0; i < els.length; i++) {
      var n = (els[i].getAttribute('name') || '').trim();
      if (n === ex.name.field && els[i].tagName === 'INPUT') out.nameEl = els[i];
      if (n === ex.sex.field && els[i].tagName === 'SELECT') out.sexEl = els[i];
    }
    return out;
  }

  function setVal(el, v) {
    el.value = v;
    try {
      el.dispatchEvent(new Event('input', {bubbles: true}));
      el.dispatchEvent(new Event('change', {bubbles: true}));
    } catch (e) { /* متصفح قديم */ }
  }

  function donate(ov, st, sb, minA) {
    var e = checkNames(st), fld = null;
    if (!e && !(st.amt >= minA)) { e = 'التبرع يبدأ من ' + minA + ' ريال أو أكثر'; fld = sb.amtIn; }
    var ex = EXTRA[st.p];
    if (!e && ex) {
      if (st.ex.name.trim().length < 2) { e = 'اكتب ' + ex.name.label + '.'; fld = sb.exIn; }
      else if (!st.ex.sex) e = 'اختر ' + ex.sex.label + '.';
    }
    if (e) { if (fld) fieldErr(fld, e); else sb.err.textContent = e; return; }
    st.ns = autoNs(st.to);
    saveState(st);
    ev('add_to_cart');
    sb.btn.disabled = true;
    sb.btn.textContent = 'جارٍ الإضافة للسلة…';
    sb.err.textContent = '';
    var form = productForm();
    if (ex) {
      var pf = pageExtra(ex);
      if (pf.nameEl) setVal(pf.nameEl, st.ex.name.trim());
      if (pf.sexEl) setVal(pf.sexEl, st.ex.sex === 'f' ? ex.sex.f : ex.sex.m);
    }
    var rs = (form || document).querySelectorAll('input[name="qnty_choose"]');
    var match = null, i;
    for (i = 0; i < rs.length; i++) if (parseInt(toEn(rs[i].value), 10) === st.amt) match = rs[i];
    if (match) {
      if (!match.checked) match.click();
      if (!match.checked) { match.checked = true; setVal(match, match.value); }
    } else {
      for (i = 0; i < rs.length; i++) rs[i].checked = false;
      var q = document.querySelector('#product-quantity');
      if (q) setVal(q, String(st.amt));
    }
    setTimeout(function () {
      var addBtn = form && form.querySelector('a#add');
      try {
        if (typeof window.singleProductAddToCartRedirect === 'function' && form && form.id) window.singleProductAddToCartRedirect(form.id);
        else if (addBtn) addBtn.click();
      } catch (x) {
        if (addBtn) addBtn.click();
      }
    }, 120);
    // إن بقي الزائر في الصفحة (رسالة من زد مثلاً) نغلق النافذة حتى تظهر له
    setTimeout(function () { if (!ov.closed) ov.close(); }, 6000);
  }

  /* ======================= صفحة الشكر ======================= */

  function thankPage(code) {
    lsSet('hm_gift_ord', {c: code, ts: Date.now()});
    var saved = loadSaved();
    var redir = lsGet('hm_gift_redir');
    var done = doneFor(code);
    if (saved && isFull(saved) && !(redir && redir.c === code) && !done) {
      var ov = overlay('شكراً لتبرعك 🤍');
      waiting(ov, 'نجهّز بطاقة إهدائك…');
      var t0 = Date.now(), gone = false;
      var go = function () {
        if (gone || ov.closed) return;
        gone = true;
        lsSet('hm_gift_redir', {c: code, ts: Date.now()});
        location.replace('/#hadiya-complete');
      };
      ov.onClose = function () { if (!gone) thankCards(code); };
      // ننتظر اكتمال الصفحة ثم ثانية ونصفاً حتى تسجّل أكواد الإعلانات الشراء
      var after = function () { setTimeout(go, Math.max(0, Math.min(1500, 6000 - (Date.now() - t0)))); };
      if (document.readyState === 'complete') after(); else window.addEventListener('load', after);
      setTimeout(go, 6000);
      return;
    }
    thankCards(code);
  }

  /* HM-THANKS (2026-11-25، معتمد 148c): بدل الشريط الثابت، بطاقتان داخل صفحة الشكر الأولى فقط تحت بطاقة الإيصال:
     الإهداء (إلا لمن أهدى قبل الدفع) ثم قناة هامة في واتساب. لا تظهر في الفاتورة ولا لتبرع غير مدفوع. */
  function thankCards(code) {
    if (!/^\/order-completed\//.test(location.pathname)) return;
    var tries = 0;
    (function place() {
      if (document.querySelector('.hmg-thx,.hmg-chn')) return;
      var after = document.querySelector('.hmr-card');
      if (!after || after.getAttribute('data-gift') === 'wait') {   /* ننتظر ردّ قوقل (data-gift) حتى 30 ث */
        if (++tries < 120) { setTimeout(place, 250); return; }
        if (!after) { var h1 = document.querySelector('.order-completed-content h1'); after = h1 && (h1.closest('.d-flex') || h1); }
        if (!after) return;
        var onlyChannel = true;                                     /* انتهت المدة: القناة فقط، لا نعرض الإهداء على من قد يكون أهدى */
      }
      var gifted = onlyChannel || after.getAttribute('data-gift') === 'yes' || /أكمل إرسال هديتك|أرسل البطاقة/.test(after.textContent || '');
      if (!document.getElementById('hmg-thx-css')) {
        var s = document.createElement('style'); s.id = 'hmg-thx-css';
        s.textContent = '.hmg-thx{direction:rtl;text-align:center;background:#fff;border:1px solid #E3ECE7;border-radius:16px;padding:16px;margin:0 0 14px;font-family:inherit}' +
          '.hmg-thx p{margin:10px 0 0;font-size:15px;color:#5b6b80}' +
          '.hmg-chn{display:flex;gap:12px;align-items:center;direction:rtl;text-align:right;background:#F0F8F4;border:1px solid #DFF3E6;border-radius:16px;padding:14px;margin:0 0 14px;text-decoration:none!important;font-family:inherit}' +
          '.hmg-chn-i{flex:none;width:42px;height:42px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}' +
          '.hmg-chn-t{flex:1;min-width:0}.hmg-chn-t b{display:block;font-size:15px;font-weight:700;color:#126762}.hmg-chn-t span{display:block;font-size:14px;color:#5b6b80}' +
          '.hmg-chn-b{flex:none;height:38px;padding:0 14px;border-radius:19px;background:#126762;color:#fff!important;font-size:14px;font-weight:700;display:flex;align-items:center}' +
          '.hmg-thx button{display:block;width:100%;height:46px;border-radius:12px;border:2px solid #126762;background:#fff;color:#126762;font:inherit;font-size:16px;font-weight:700;cursor:pointer}';
        document.head.appendChild(s);
      }
      if (!gifted) {
        var c = h('div', 'hmg-thx'), b = btn('', '🎁 أهدِ أجر تبرعك لمن تحب', function () { complete(); });
        add(c, b, h('p', '', 'اكتب اسم من تحب على بطاقة جاهزة، وأرسلها له.'));
        after.parentNode.insertBefore(c, after.nextSibling); after = c;
      }
      var ch = h('a', 'hmg-chn'); ch.href = 'https://whatsapp.com/channel/0029Vb9j9eQ9mrGjVOVI6l0B'; ch.target = '_blank'; ch.rel = 'noopener';
      ch.innerHTML = '<span class="hmg-chn-i"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A8864A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M18 6a8 8 0 0 1 0 12"/></svg></span>';
      var tx = h('span', 'hmg-chn-t'); add(tx, h('b', '', 'تابع أخبار مشاريعنا وأثر تبرعك'), h('span', '', 'على قناة هامة في واتساب'));
      add(ch, tx, h('span', 'hmg-chn-b', 'تابِع'));
      after.parentNode.insertBefore(ch, after.nextSibling);
    })();
  }

  /* ======================= أكمل هديتك ======================= */

  function complete() {
    var ov = overlay('شكراً لتبرعك 🤍');
    ev('complete_view');
    ov.onClose = function () { if (location.hash === '#hadiya-complete') clearHash(); };
    var ord = lsGet('hm_gift_ord', ORD_MS);
    if (!ord || !ord.c) {
      askOrder(ov, function (c) { afterOrder(ov, c); });
      return;
    }
    afterOrder(ov, ord.c);
  }

  function afterOrder(ov, c) {
    var done = doneFor(c);
    if (done && done.c.length) { prevCards(ov, c, done); return; }
    var saved = loadSaved();
    if (saved && isFull(saved)) { confirmScreen(ov, saved, c); return; }
    startPick(ov, c, saved, '');
  }

  function askOrder(ov, cb) {
    ov.clear();
    ov.title('شكراً لتبرعك 🤍');
    ov.progress(0);
    ov.back(null);
    var w = ov.body;
    w.appendChild(h('div', 'hmg-q', 'أكمل هديتك'));
    w.appendChild(h('div', 'hmg-small', 'ألصق رابط صفحة الشكر أو رابط «عرض الفاتورة» الذي وصلك بعد التبرع.'));
    var inp = h('input', 'hmg-in hmg-ltr');
    inp.type = 'url';
    inp.autocomplete = 'off';
    inp.placeholder = 'https://hamh.sa/…';
    w.appendChild(inp);
    var b = btn('hmg-pri', 'متابعة');
    var sb = stickyBar(b);
    w.appendChild(sb.bar);
    w.appendChild(laterLink(ov));
    b.addEventListener('click', function () {
      var m = String(inp.value || '').match(ORDER_LINK_RX);
      if (!m) { sb.err.textContent = 'الرابط غير صحيح. انسخه كما هو من صفحة الشكر أو الفاتورة.'; return; }
      lsSet('hm_gift_ord', {c: m[1], ts: Date.now()});
      cb(m[1]);
    });
  }

  // المتصفح يقرأ الفاتورة ليعرف المشروع فقط، ولا يحفظ منها شيئاً
  function guessProject(c) {
    return fetch('/api/v1/orders/' + encodeURIComponent(c) + '/invoice', {headers: {Accept: 'application/json'}})
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var names = [];
        (function walk(x, depth) {
          if (!x || typeof x !== 'object' || depth > 6) return;
          if (Array.isArray(x.products)) {
            x.products.forEach(function (p) {
              var n = p && p.name;
              if (n && typeof n === 'object') n = n.ar || n.en || '';
              if (n) names.push(norm(n));
            });
          }
          for (var k in x) if (x.hasOwnProperty(k) && x[k] && typeof x[k] === 'object') walk(x[k], depth + 1);
        })(j, 0);
        for (var s in PROJECTS) {
          if (!PROJECTS.hasOwnProperty(s)) continue;
          var want = norm(PROJECTS[s]);
          for (var i = 0; i < names.length; i++) if (names[i].indexOf(want) >= 0) return s;
        }
        return '';
      }, function () { return ''; });
  }

  function startPick(ov, c, base, err) {
    waiting(ov, 'لحظة…');
    guessProject(c).then(function (slug) {
      if (ov.closed) return;
      var st = fixState(base || {});
      if (slug) st.p = slug;
      editWizard(ov, st, c, {pickProject: !slug || !!err, err: err});
    });
  }

  function editWizard(ov, st, c, extra) {
    extra = extra || {};
    wizard(ov, st, {
      withAmount: false,
      title: 'شكراً لتبرعك 🤍',
      pickProject: extra.pickProject || !st.p,
      err: extra.err || '',
      doneText: 'صحيح، اصنع بطاقتي',
      onBack: extra.onBack || null,
      onDone: function (s, sb) { issue(ov, s, c, sb); }
    });
    ov.body.appendChild(laterLink(ov));
  }

  function confirmScreen(ov, st, c) {
    ov.clear();
    ov.title('تأكد من الأسماء');
    ov.progress(0);
    ov.back(null);
    var w = ov.body;
    var dead = !!OCC[st.o].dead;
    w.appendChild(h('div', 'hmg-sub', 'شكراً لتبرعك. بقيت خطوة واحدة.'));
    w.appendChild(preview(st, 'معاينة'));
    var sum = h('div', 'hmg-sum');
    function row(k, v) { var d = h('div'); add(d, h('b', '', k + ' '), h('span', '', v)); sum.appendChild(d); }
    row('المناسبة:', short(st.o));
    row(dead ? 'عن:' : 'إلى:', st.to);
    row('من:', st.anon ? 'فاعل خير' : st.from);
    w.appendChild(sum);
    var b = btn('hmg-pri', 'صحيح، اصنع بطاقتي');
    var sb = stickyBar(b);
    b.addEventListener('click', function () { issue(ov, st, c, sb); });
    sb.bar.appendChild(btn('hmg-sec', 'عدّل الأسماء', function () {
      editWizard(ov, st, c, {onBack: function () { confirmScreen(ov, st, c); }});
    }));
    w.appendChild(sb.bar);
    w.appendChild(laterLink(ov));
    ov.focusTitle();
  }

  function prevCards(ov, c, done) {
    ov.clear();
    ov.title('شكراً لتبرعك 🤍');
    ov.progress(0);
    ov.back(null);
    var w = ov.body;
    w.appendChild(h('div', 'hmg-q', 'أصدرت لهذا التبرع:'));
    done.c.forEach(function (code, i) {
      w.appendChild(btn('hmg-sec', 'افتح البطاقة ' + (i + 1), function () { reopen(ov, c, code); }));
    });
    if (done.c.length >= 2) {
      w.appendChild(h('div', 'hmg-small hmg-center', 'الحد بطاقتان لكل تبرع.'));
    } else {
      w.appendChild(h('div', 'hmg-small hmg-center', 'ويمكنك إهداء شخص ثانٍ من نفس التبرع:'));
      var b2 = btn('hmg-pri', 'بطاقة ثانية لشخص آخر', function () { second(ov, c, done); });
      b2.insertAdjacentHTML('afterbegin', ICON_S);
      w.appendChild(b2);
    }
    w.appendChild(h('div', 'hmg-foot', ' '));
  }

  function second(ov, c, done) {
    var last = done.last || {};
    var st = fixState({p: done.p, o: last.o, oSet: true, d: last.d, dSet: !!last.dSet, th: last.th, from: last.from, anon: last.anon});
    st.to = '';
    editWizard(ov, st, c, {onBack: function () { prevCards(ov, c, doneFor(c) || done); }});
  }

  function issue(ov, st, c, sb) {
    st.ns = autoNs(st.to);
    var old = sb.btn.textContent;
    sb.btn.disabled = true;
    sb.btn.textContent = 'نصنع بطاقتك… لا تغلق الصفحة';
    sb.err.textContent = '';
    post({
      a: 'issue', order: c, p: st.p, o: st.o, d: st.d, th: st.th, ns: st.ns, fem: st.fem ? 1 : 0,
      anon: st.anon ? 1 : 0, from: st.anon ? '' : st.from, to: st.to, dev: dev()
    }).then(function (r) {
      if (ov.closed) return;
      if (r && r.ok && r.code && r.img) {
        var code = String(r.code);
        var done = doneFor(c) || {o: c, c: [], t: {}, x: {}, ts: Date.now()};
        if (done.c.indexOf(code) < 0) done.c.push(code);
        done.p = st.p;
        done.last = {o: st.o, d: st.d, dSet: st.dSet, th: st.th, from: st.from, anon: st.anon};
        if (!done.x[code]) done.x[code] = {def: autoMsg(st), sms: smsText(st, code), l: 1, fem: st.fem ? 1 : 0, p: st.p, to: st.to, fr: st.anon ? '' : st.from, dd: OCC[st.o].dead ? 1 : 0};
        if (!done.t[code]) done.t[code] = done.x[code].def;
        lsSet('hm_gift_done', done);
        lsDel('hm_gift');
        result(ov, c, code, r.img);
        return;
      }
      sb.btn.disabled = false;
      sb.btn.textContent = old;
      var e = r && r.error;
      if (e === 'wrong_project') {
        st.p = '';
        editWizard(ov, st, c, {pickProject: true, err: ERR.wrong_project});
        return;
      }
      sb.err.textContent = errText(e);
    });
  }

  /* ======================= نصوص الرسائل ======================= */

  function autoMsg(st) {
    var o = OCC[st.o];
    if (o.w) return (st.fem && o.wf) ? o.wf : o.w;
    var from = st.anon ? 'فاعل خير' : st.from;
    var p = PROJECTS[st.p] || '';
    if (o.dead) return 'تصدّق ' + from + ' عن ' + st.to + ' بـ«' + p + '» ' + FIELD + '، ' + (st.fem ? 'رحمها' : 'رحمه') + ' الله';
    return st.to + '، ' + (st.fem ? 'أهداكِ ' : 'أهداك ') + from + ' أجر «' + p + '» ' + FIELD + ' 🤍';
  }
  function cardUrl(code) { return SITE + '/#hadiya=' + code; }
  function linkLine(code, fem) { return (fem ? 'بطاقتكِ: ' : 'بطاقتك: ') + cardUrl(code); }
  function smsText(st, code) {
    var from = st.anon ? 'فاعل خير' : st.from;
    if (OCC[st.o].dead) return 'تصدّق ' + from + ' عن ' + st.to + ' عبر ' + ORG + ': ' + cardUrl(code);
    return st.to + '، ' + (st.fem ? 'أهداكِ ' : 'أهداك ') + from + ' أجر «' + (PROJECTS[st.p] || '') + '» عبر ' + ORG + ': ' + cardUrl(code);
  }

  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return legacyCopy(t); });
    }
    return Promise.resolve(legacyCopy(t));
  }
  function legacyCopy(t) {
    try {
      var ta = h('textarea');
      ta.value = t;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function b64File(b64, name) {
    var bin = atob(b64), arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    try { return new File([arr], name, {type: 'image/png'}); } catch (e) { return null; }
  }

  /* ======================= شاشة الإرسال ======================= */

  function reopen(ov, c, code) {
    waiting(ov, 'لحظة…');
    post({a: 'card', c: code}).then(function (r) {
      if (ov.closed) return;
      if (r && r.ok && r.img) { result(ov, c, code, r.img); return; }
      var done = doneFor(c);
      if (done) prevCards(ov, c, done);
      ov.body.insertBefore(h('div', 'hmg-err', errText(r && r.error === 'bad_code' ? 'unavailable' : (r && r.error))), ov.body.firstChild);
    });
  }

  function result(ov, c, code, img) {
    ov.clear();
    ov.title('أرسل هديتك');
    ov.progress(0);
    ov.back(null);
    var w = ov.body;
    var done = doneFor(c) || {o: c, c: [code], t: {}, x: {}, ts: Date.now()};
    var x = done.x[code] || {def: 'وصلتك هدية خير عبر ' + ORG + ' 🤍', sms: 'وصلتك هدية خير عبر ' + ORG + ': ' + cardUrl(code), l: 1, fem: 0};
    if (!done.x[code]) done.x[code] = x;
    if (typeof done.t[code] !== 'string') done.t[code] = x.def;
    function save() { lsSet('hm_gift_done', done); }
    function body() { return done.t[code]; }
    function withLink() { return x.l !== 0; }
    function full() { return body() + (withLink() ? '\n' + linkLine(code, x.fem) : ''); }
    var name = 'hadiya-' + pretty(code) + '.png';
    var src = 'data:image/png;base64,' + img;

    var im = h('img', 'hmg-res-img');
    im.src = src;
    im.alt = x.to ? 'بطاقة إهداء ' + (x.dd ? 'عن ' : 'إلى ') + x.to + ' من ' + (x.fr || 'فاعل خير') : 'بطاقة الإهداء';
    w.appendChild(im);

    // صندوق الرسالة: يتغير فوراً مع كل تعديل
    var mb = h('div', 'hmg-msg');
    var mh = h('div', 'hmg-msgh');
    var edOpen = false;
    var edLink = btn('hmg-link', 'تعديل', function () {
      edOpen = !edOpen;
      edLink.textContent = edOpen ? 'إخفاء ▴' : 'تعديل';
      edLink.setAttribute('aria-expanded', edOpen ? 'true' : 'false');
      drawEd();
    });
    edLink.setAttribute('aria-expanded', 'false');
    add(mh, h('span', '', 'الرسالة في واتساب مع البطاقة'), edLink);
    var mt = h('div', 'hmg-msgt');
    var ml = h('div', 'hmg-msgl');
    function showMsg() {
      mt.textContent = body();
      ml.textContent = '';
      ml.style.display = withLink() ? '' : 'none';
      if (!withLink()) return;
      ml.appendChild(document.createTextNode(x.fem ? 'بطاقتكِ: ' : 'بطاقتك: '));
      var bd = h('bdi', '', cardUrl(code).replace(/^https?:\/\//, ''));
      bd.setAttribute('dir', 'ltr');
      ml.appendChild(bd);
    }
    add(mb, mh, mt, ml);
    w.appendChild(mb);

    var edWrap = h('div');
    function drawEd() {
      edWrap.textContent = '';
      if (!edOpen) return;
      var ta = h('textarea', 'hmg-ta');
      ta.id = 'hmg-msgta';
      ta.setAttribute('aria-label', 'نص الرسالة');
      ta.maxLength = 300;
      ta.value = body();
      ta.style.marginTop = '10px';
      var cnt = h('div', 'hmg-small', '');
      cnt.style.textAlign = 'left';
      cnt.style.direction = 'ltr';
      function count() { cnt.textContent = ta.value.length + ' / 300'; }
      ta.addEventListener('input', function () { done.t[code] = ta.value.substr(0, 300); save(); count(); showMsg(); });
      count();
      var rst = btn('hmg-link', 'إرجاع النص المقترح', function () { done.t[code] = x.def; save(); showMsg(); drawEd(); var n = edWrap.querySelector('.hmg-link'); if (n) n.focus(); });
      var chk = h('label', 'hmg-chk');
      var cb = h('input');
      cb.type = 'checkbox';
      cb.checked = withLink();
      add(chk, cb, h('span', '', 'أضِف رابط البطاقة في آخر الرسالة (يفتحها بضغطة)'));
      var stl = h('div', 'hmg-small');
      function st() {
        stl.textContent = withLink() ? 'سيُضاف في آخر الرسالة رابط يفتح البطاقة.' : 'لن يُضاف الرابط، ويبقى الباركود داخل البطاقة لفتحها.';
      }
      cb.addEventListener('change', function () { x.l = cb.checked ? 1 : 0; save(); st(); showMsg(); });
      st();
      add(edWrap, ta, cnt, rst, chk, stl);
    }
    w.appendChild(edWrap);

    var note = h('div', 'hmg-note');
    note.style.display = 'none';
    var mob = isMobile();

    var wa = btn('hmg-pri hmg-wa', null, function () {
      ev('sent_whatsapp');
      var file = mob ? b64File(img, name) : null;
      if (file && navigator.canShare && navigator.share && navigator.canShare({files: [file]})) {
        var t = full();
        copyText(t);
        navigator.share({files: [file], text: t}).then(function () { /* تم */ }, function () { /* ألغى */ });
        note.textContent = 'نسخنا نص الرسالة لك. إن وصلت الصورة بلا نص في واتساب، ألصقه في المحادثة.';
        note.style.display = '';
        return;
      }
      window.open('https://wa.me/?text=' + encodeURIComponent(full()), '_blank');
    });
    wa.insertAdjacentHTML('afterbegin', waIcon('#fff'));
    wa.appendChild(h('span', '', 'أرسل في واتساب'));
    wa.style.marginTop = '12px';
    w.appendChild(wa);
    w.appendChild(note);

    var tip = h('div', 'hmg-small hmg-center', 'أو اضغط مطوّلاً على الصورة ثم احفظها.');
    tip.style.display = 'none';
    var r2 = h('div', 'hmg-r2');
    var sv = btn('hmg-sec', 'احفظ الصورة', function () {
      ev('save_img');
      tip.style.display = '';
      var a = document.createElement('a');
      a.href = src;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
    var cpT = h('span', '', 'انسخ الرسالة');
    cpT.setAttribute('aria-live', 'polite');
    var cp = btn('hmg-sec', null, function () {
      ev('copy_msg');
      copyText(full()).then(function () {
        cpT.textContent = 'تم النسخ ✓';
        setTimeout(function () { cpT.textContent = 'انسخ الرسالة'; }, 2000);
      });
    });
    cp.appendChild(cpT);
    add(r2, sv, cp);
    w.appendChild(r2);
    w.appendChild(tip);
    if (mob) {
      w.appendChild(btn('hmg-link', 'أو ارسل برسالة نصية', function () {
        ev('sent_sms');
        location.href = 'sms:?&body=' + encodeURIComponent(x.sms);
      }));
    }

    if (done.c.length < 2) {
      w.appendChild(h('hr', 'hmg-hr'));
      var b3 = btn('hmg-link', 'بطاقة ثانية لشخص آخر (بلا تبرع جديد)', function () { second(ov, c, doneFor(c) || done); });
      b3.insertAdjacentHTML('afterbegin', ICON_S);
      w.appendChild(b3);
    }
    var foot = h('div', 'hmg-foot');
    add(foot, h('span', '', 'رابط البطاقة يعمل 90 يوماً، فاحفظ الصورة. · الرمز '),
      h('span', 'hmg-ltrc', pretty(code)));
    w.appendChild(foot);
    showMsg();
    save();
    ov.focusTitle();
  }

  /* ======================= صفحة المُهدى إليه ======================= */

  function recipient(code) {
    var ov = overlay('وصلتك بطاقة خير');
    ev('recipient_open');
    waiting(ov, 'نفتح البطاقة…');
    post({a: 'card', c: code}).then(function (r) {
      if (ov.closed) return;
      ov.clear();
      var w = ov.body;
      var p = r && r.p && PROJECTS.hasOwnProperty(r.p) ? r.p : '';
      if (!r || !r.ok) {
        w.appendChild(h('div', 'hmg-big', errText(r && r.error === 'bad_code' ? 'unavailable' : (r && r.error))));
        var rt = btn('hmg-pri', 'أعد المحاولة', function () { ov.close(); recipient(code); });
        rt.style.marginTop = '12px';
        w.appendChild(rt);
        var br = document.createElement('a');
        br.className = 'hmg-link';
        br.href = '/';
        br.textContent = 'تصفّح مشاريع الجمعية';
        br.addEventListener('click', function () { ov.close(); });
        w.appendChild(br);
        ov.focusTitle();
        return;
      }
      if (r.expired) {
        w.appendChild(h('div', 'hmg-q', 'انتهت مدة عرض هذه البطاقة. جزى الله من أهداها خيراً.'));
        w.appendChild(donateLink(p));
        footer(w, code);
        ov.focusTitle();
        return;
      }
      if (!r.dead) ov.title('وصلتك هدية خير');
      var im = h('img', 'hmg-res-img');
      im.src = 'data:image/png;base64,' + r.img;
      im.alt = 'بطاقة الإهداء';
      w.appendChild(im);
      var from = String(r.from || '').trim();
      if (from === 'فاعل خير') from = '';
      if (!r.dead && p) {
        w.appendChild(h('div', 'hmg-big', (from ? 'أهدى لك ' + from + ' ' : 'وصلك ') + 'أجر مشروع «' + PROJECTS[p] + '» ' + FIELD + '.'));
      }
      var gl = h('div', 'hmg-gl', from ? INVITE + ' كما شارك ' + from + '.' : INVITE + '.');
      if (r.dead || !p) gl.style.marginTop = '14px';
      w.appendChild(gl);
      w.appendChild(donateLink(p));
      if (!r.dead && from && p) {
        var th = document.createElement('a');
        th.className = 'hmg-sec hmg-thx';
        th.href = 'https://wa.me/?text=' + encodeURIComponent('جزاك الله خيراً يا ' + from + ' على إهدائي أجر «' + PROJECTS[p] + '» ' + FIELD + ' 💚');
        th.target = '_blank';
        th.rel = 'noopener';
        th.insertAdjacentHTML('afterbegin', waIcon('#25D366'));
        th.appendChild(h('span', '', 'اشكر ' + from + ' في واتساب'));
        th.addEventListener('click', function () { ev('thank_click'); });
        w.appendChild(th);
      }
      var lk = h('div', 'hmg-links');
      var sv = document.createElement('a');
      sv.className = 'hmg-link';
      sv.href = 'data:image/png;base64,' + r.img;
      sv.download = 'hadiya-' + pretty(code) + '.png';
      sv.textContent = 'احفظ البطاقة';
      var g = document.createElement('a');
      g.className = 'hmg-link';
      g.href = p ? '/products/' + encodeURIComponent(p) + '#hadiya-open' : '/';
      g.textContent = 'أهدِ من تحب';
      g.insertAdjacentHTML('afterbegin', ICON_S);
      g.addEventListener('click', function () { ev('recipient_gift'); ov.close(); });
      add(lk, sv, g);
      w.appendChild(lk);
      footer(w, code);
      ov.focusTitle();
    });
  }
  function donateLink(p) {
    var a = document.createElement('a');
    a.className = 'hmg-pri';
    a.href = p ? '/products/' + encodeURIComponent(p) : '/';
    a.textContent = 'تبرّع أنت أيضاً';
    a.style.marginTop = '12px';
    a.addEventListener('click', function () { ev('recipient_donate'); if (openOv) openOv.close(); });
    return a;
  }
  function footer(w, code) {
    var f = h('div', 'hmg-foot');
    add(f, h('span', '', 'بطاقة إهداء، وليست إيصال تبرع · الرمز '), h('span', 'hmg-ltrc', pretty(code)), h('span', '', ' · ' + ORG_FULL));
    w.appendChild(f);
  }

  /* ======================= حد المبلغ في زر «تبرع الآن» العادي ======================= */

  var minById = {};
  function minFor(id, cb) {
    if (!id) { cb(MIN_FLOOR); return; }
    if (minById[id]) { cb(minById[id]); return; }
    fetch('/api/v1/products/' + encodeURIComponent(id), {headers: {Accept: 'application/json'}}).then(function (r) { return r.json(); })
      .then(function (j) {
        var p = (j && j.data && j.data.product) || {};
        var pr = p.purchase_restrictions || {};
        var m = parseInt(pr.min_quantity_per_cart || p.min_quantity_per_cart, 10);
        minById[id] = m > MIN_FLOOR ? m : MIN_FLOOR;
        cb(minById[id]);
      }, function () { cb(MIN_FLOOR); });
  }

  function minText(m) { return 'التبرع يبدأ من ' + m + ' ريال أو أكثر'; }

  /* خانة المبلغ وزر التبرع في أقرب صندوق يجمعهما (صفحة المشروع أو بطاقة في الرئيسية) */
  function donateScope(el) {
    var n = el, i = 0;
    while (n && n !== document.body && i < 12) {
      var q = n.querySelector && n.querySelector('input[name="quantity"].qty');
      var b = n.querySelector && n.querySelector('a.single_add_to_cart_button[onclick]');
      if (q && b) return {q: q, b: b};
      n = n.parentNode; i++;
    }
    return null;
  }
  function scopeId(sc) {
    var m = (sc.b.getAttribute('onclick') || '').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/);
    return m ? m[0] : '';
  }
  function minMsg(q, text, at) {
    var old = q._hmErr;
    if (!text) {
      if (old && old.parentNode) old.parentNode.removeChild(old);
      q._hmErr = null;
      q.style.removeProperty('border-color');
      return;
    }
    if (!old) {
      var anchor = at || (q.closest && q.closest('.btn-atc')) || (q.parentNode && q.parentNode.parentNode);
      if (!anchor || !anchor.parentNode) return;
      old = h('div', 'hm-minerr');
      old.setAttribute('role', 'alert');
      old.style.cssText = 'display:block;width:100%;clear:both;margin:8px 4px 0;color:#c62828;font-size:14px;font-weight:600;line-height:1.6;text-align:right;direction:rtl';
      anchor.parentNode.insertBefore(old, anchor.nextSibling);
      q._hmErr = old;
    }
    old.textContent = text;
    q.style.setProperty('border-color', '#c62828', 'important');
  }

  function normalMin() {
    document.addEventListener('focusin', function (e) {
      var t = e.target;
      if (!t || !t.matches || !t.matches('input[name="quantity"].qty')) return;
      var sc = donateScope(t);
      if (sc) minFor(scopeId(sc), function () { /* تجهيز الحد قبل الضغط */ });
    });
    document.addEventListener('input', function (e) {
      var t = e.target;
      if (t && t.matches && t.matches('input[name="quantity"].qty,#quickDonationInput')) minMsg(t, '');
    });
    document.addEventListener('click', function (e) {
      var t = e.target;
      var qb = t && t.closest && t.closest('#quickDonationSubmit');
      if (qb) {
        /* نافذة «التبرع السريع»: أقل مبلغ 35 ريال، ولزائر سناب 40 */
        var qi = document.getElementById('quickDonationInput');
        if (!qi) return;
        var qv = parseInt(toEn(qi.value || '').replace(/[^0-9]/g, ''), 10) || 0;
        var qm = snapOn() ? SNAP_QUICK_MIN : QUICK_MIN;
        if (qv >= qm) { minMsg(qi, ''); return; }
        e.preventDefault();
        e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        minMsg(qi, minText(qm), qi);
        return;
      }
      var ap = t && t.closest && t.closest('.apple-pay, #apple-pay-full-form');
      if (ap && (snapOn() || metaOn()) && !/^\/cart(\/|$)/.test(location.pathname)) {
        var aq = document.getElementById('product-quantity');
        if (aq) {
          var av = parseInt(toEn(aq.value || '').replace(/[^0-9]/g, ''), 10) || 0;
          var asc = donateScope(aq);
          var am = effMin(asc && minById[scopeId(asc)], pageSlug());
          if (av < am) {
            e.preventDefault();
            e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            minMsg(aq, minText(am));
            return;
          }
        }
      }
      var b = t && t.closest && t.closest('a.single_add_to_cart_button[onclick]');
      if (!b) return;
      var sc = donateScope(b);
      if (!sc) return;
      var raw = toEn(sc.q.value || '').replace(/[^0-9]/g, '');
      if (!raw && !snapOn()) return;
      var v = parseInt(raw, 10) || 0;
      var m = effMin(minById[scopeId(sc)], slugNear(b));
      if (v >= m) { minMsg(sc.q, ''); return; }
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      minMsg(sc.q, minText(m));
      try { sc.q.focus({preventScroll: true}); } catch (x) { /* لا شيء */ }
    }, true);
  }

  /* إشعار زد «الحد الأدنى لكمية المنتج…» يُعاد بصياغة التبرع */
  function toastWording() {
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      var jq = window.jQuery;
      if (jq && typeof jq.toast === 'function' && !jq.toast._hm) {
        var orig = jq.toast;
        var w = function (o) {
          try {
            if (o && typeof o.text === 'string') {
              o.text = o.text.replace(/الحد الأدنى لكمية المنتج في الطلب الواحد\s*([0-9٠-٩]+)/, 'الحد الأدنى لهذا المشروع $1 ريال');
            }
          } catch (x) { /* النص كما هو */ }
          return orig.apply(this, arguments);
        };
        for (var k in orig) if (Object.prototype.hasOwnProperty.call(orig, k)) w[k] = orig[k];
        w._hm = 1;
        jq.toast = w;
      }
      if ((jq && jq.toast && jq.toast._hm) || tries > 40) clearInterval(t);
    }, 250);
  }

  /* ======================= التوجيه ======================= */

  function clearHash() {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* لا شيء */ }
  }

  function onHash() {
    var hs = location.hash || '';
    var m = hs.match(/^#hadiya=([A-Za-z0-9]{4})-?([A-Za-z0-9]{4})$/);
    if (m) {
      clearHash();
      recipient((m[1] + m[2]).toUpperCase());
      return true;
    }
    if (hs === '#hadiya-complete') { complete(); return true; }
    return false;
  }

  /* ===== HM-AJRAK: قسم «زِد أجرك» في السلة ===== */
  /* في صفحة السلة فقط: يقترح مشروعين آخرين (غير الموجودين في السلة) بأزرار مبالغ سريعة.
     الإضافة تتم بـ zid.store.cart.addProduct، والتراجع بـ removeProduct، وتحديث السلة بـ html-view الخاص بالقالب.
     AJRAK_ON=false يوقفه كله. لا يعمل في الدفع. */
  var AJRAK_ON = true;
  /* فترة التجربة: القسم يظهر فقط لمن فتح رابطاً فيه hm_ajrak=1 (يُحفظ 7 أيام)، و hm_ajrak=0 يلغيه.
     بعد نجاح التجارب: AJRAK_GATE=false فيظهر للجميع. */
  var AJRAK_GATE = false, AJRAK_KEY = 'hm_ajrak', AJRAK_TTL = 7 * 24 * 3600e3;
  function ajrakAllowed() {
    if (!AJRAK_GATE) return true;
    var s = location.search || '';
    if (/[?&]hm_ajrak=0(&|$)/.test(s)) { lsDel(AJRAK_KEY); return false; }
    if (/[?&]hm_ajrak=1(&|$)/.test(s)) { lsSet(AJRAK_KEY, {ts: Date.now()}); return true; }
    return !!lsGet(AJRAK_KEY, AJRAK_TTL);
  }
  var AJ_IMG = 'https://img.zid.store/img/fit=scale-down,width=120,height=120/https://media.zid.store/a2fcf162-43b5-476a-bdf9-09216baee072/';
  var AJ_LIST = [
    {slug: 'water-pilgrims', id: '5fe539cf-adaa-4ccc-bec1-9ca744e6bede', img: 'a030d0d0-112b-4fc0-8972-1fe53be1dfd7.jpg', name: 'اسقِ ضيوف الرحمن', line: 'كل ريال يسقي حاجاً'},
    {slug: 'iftar-haram', id: '62678171-3eb3-4e05-a6cc-d8a3c3b77168', img: '474118b2-0309-4c5a-8135-c588e19de66f.jpg', name: 'فطّر صائماً بالحرم', line: 'كل 10 ريال تفطّر صائماً'},
    {slug: 'mushaf', id: '998953ed-47d4-4bb6-b80b-c9708510c09d', img: 'f3ba5b4c-dbb0-4e22-b4d6-b1428a0df1e5.jpg', name: 'ورِّث مصحفاً باسمك', line: 'كل 40 ريالاً تُهدي ضيف الرحمن مصحفاً'},
    {slug: 'wheelchair', id: 'ee1406d3-6af2-4295-9517-b44bf21d0cb9', img: '1681c57d-f538-432e-b6df-ff9e84ad4eaf.webp', name: 'توفير عربة لضيوف الرحمن', line: 'كل 250 ريالاً توفّر عربة لحاج'},
    {slug: 'three-goods', id: 'a14be9ee-2fec-4421-a429-e1e25f7a979b', img: 'd66d4ae0-6682-4e78-89fa-e8579c2f8be8.webp', name: 'ثلاثية الإحسان لضيوف الرحمن', line: 'كل 45 ريالاً تُهدي حاجاً ماءً وطعاماً ومصحفاً'},
    {slug: 'water-cooler', id: '0eeb6759-0720-423a-b050-f510667945da', img: 'bf83d744-109b-46be-94ff-aef97e1c0778.jpg', name: 'برّادة الجمعة', line: 'كل 56 ريالاً سهم في برّادة الجمعة'}
  ];
  var AJ_AMTS = [40, 20, 10];
  var AJ_MSG_KEY = 'hm_ajrak_msg';

  function ajNoDash(s) { return String(s || '').replace(/-/g, ''); }
  function ajStyle() {
    if (document.getElementById('hm-ajrak-css')) return;
    var s = document.createElement('style'); s.id = 'hm-ajrak-css';
    s.textContent = '#hm-ajrak{font-family:' + FONT + ';direction:rtl;text-align:right}' +
      '#hm-ajrak button{font-family:inherit;cursor:pointer;margin:0;box-shadow:none}' +
      '#hm-ajrak .hm-aj-b{height:44px;border-radius:10px!important;background:#fff!important;border:1px solid #116661!important;color:#116661!important;font-size:13px!important;font-weight:700!important;padding:0 4px!important;line-height:1.2;min-width:0;text-transform:none!important}' +
      '#hm-ajrak .hm-aj-b.hm-aj-on{background:#116661!important;color:#fff!important}' +
      '#hm-ajrak .hm-aj-b:disabled{opacity:.55;cursor:default}' +
      '#hm-ajrak .hm-aj-go{height:44px;border-radius:10px!important;background:#116661!important;border:1px solid #116661!important;color:#fff!important;font-size:13px!important;font-weight:700!important;padding:0 18px!important;text-transform:none!important}' +
      '#hm-ajrak .hm-aj-go:disabled{opacity:.55;cursor:default}' +
      '.cart__footer.hm-aj-in #hm-ajrak{margin:0 0 16px!important;max-width:none!important}' +
      '@media (min-width:768px){.cart__footer.hm-aj-in>.row{align-items:flex-end}' +
      '.cart__footer.hm-aj-in #hm-ajrak{margin:0!important}' +
      '.cart__footer.hm-aj-in>.row>div>a.btn_checkout{margin-bottom:0!important}' +
      '.cart__footer.hm-aj-in>.row>div>div:last-child{margin-top:0!important}}' +
      /* HM-AJRAK-CLOSED: الصندوق مغلق في الجوال (أقل من 768) ويُفتح بالضغط؛ على الكمبيوتر مفتوح دائماً */
      '#hm-ajrak .hm-aj-head{display:flex!important;align-items:center;gap:10px;width:100%!important;min-height:48px;height:auto!important;background:none!important;border:0!important;border-radius:8px!important;padding:0!important;text-align:right!important;color:#116661!important;text-transform:none!important;letter-spacing:normal!important;white-space:normal!important;line-height:1.5!important}' +
      '#hm-ajrak .hm-aj-head:focus-visible{outline:2px solid #116661!important;outline-offset:4px}' +
      '#hm-ajrak .hm-aj-tx{flex:1;min-width:0;display:block}' +
      '#hm-ajrak .hm-aj-t{display:block;font-size:16px;font-weight:700;color:#116661;margin-bottom:2px}' +
      '#hm-ajrak .hm-aj-s{display:block;font-size:13px;font-weight:400;color:#5F6B66}' +
      '#hm-ajrak .hm-aj-s.hm-aj-done{color:#116661;font-weight:700}' +
      '#hm-ajrak .hm-aj-pics{display:flex;flex:0 0 auto}' +
      '#hm-ajrak .hm-aj-pics img{width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #fff;box-shadow:0 0 0 1px #D5E6DF;box-sizing:border-box}' +
      '#hm-ajrak .hm-aj-pics img+img{margin-right:-10px}' +
      '#hm-ajrak .hm-aj-chev{flex:0 0 32px;width:32px;height:32px;border-radius:50%;background:#fff;border:1px solid #D5E6DF;display:flex;align-items:center;justify-content:center;box-sizing:border-box}' +
      '#hm-ajrak.hm-aj-open .hm-aj-chev svg{transform:rotate(180deg)}' +
      '#hm-ajrak.hm-aj-open .hm-aj-pics{display:none}' +
      '#hm-ajrak .hm-aj-body{display:none}#hm-ajrak.hm-aj-open .hm-aj-body{display:block;padding-top:6px}' +
      '@media (prefers-reduced-motion:no-preference){#hm-ajrak .hm-aj-chev svg{transition:transform .2s}}' +
      '@media (max-width:359.9px){#hm-ajrak .hm-aj-head{gap:6px}#hm-ajrak .hm-aj-pics img{width:24px;height:24px}#hm-ajrak .hm-aj-pics img+img{margin-right:-8px}#hm-ajrak .hm-aj-chev{flex-basis:28px;width:28px;height:28px}#hm-ajrak.hm-aj-has .hm-aj-pics{display:none}}' +
      '@media (min-width:768px){#hm-ajrak .hm-aj-head{min-height:0;cursor:default;pointer-events:none;margin-bottom:10px!important}#hm-ajrak .hm-aj-pics,#hm-ajrak .hm-aj-chev{display:none!important}#hm-ajrak .hm-aj-body{display:block!important;padding-top:0!important}}' +
      '#hm-ajrak .hm-aj-link{background:none!important;border:0!important;padding:0 4px!important;color:#116661!important;text-decoration:underline;font-size:13px!important;text-transform:none!important;height:auto}';
    (document.head || document.documentElement).appendChild(s);
  }

  /* السلة من زد: {products:[{id,product_id,quantity}], total} أو null */
  function ajCart() {
    return zid.store.cart.fetch().then(function (r) {
      var c = r && r.data && r.data.cart;
      if (!c) return null;
      var t = c.total && c.total.value !== undefined ? c.total.value : c.total_value;
      return {products: c.products || [], total: Number(t) || 0, reserved: !!c.is_reserved};
    }).catch(function () { return null; });
  }
  /* يعيد رسم صفوف السلة والمجموع بنفس طريقة القالب (cartProductsHtmlChanged) */
  function ajRefresh() {
    return fetch('/api/v1/cart/html-view?template=template_for_cart_products_list', {headers: {'custom-theme': '1'}, credentials: 'same-origin'})
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.html !== undefined && j.html !== null && typeof window.cartProductsHtmlChanged === 'function') {
          /* مثل القالب: تحديث cartObj ونموذج Apple Pay بالمجموع الجديد */
          try { if (j.cart && typeof window.cartLoadEmbeddedForm === 'function') { window.cartObj = j.cart; window.cartLoadEmbeddedForm(); } } catch (e) { /* لا شيء */ }
          window.cartProductsHtmlChanged(j.html, j.cart);
          try { if (window.__hmAjPlace) window.__hmAjPlace(); } catch (e) { /* لا شيء */ }
          try { if (typeof window.fetchCart === 'function') window.fetchCart(); } catch (e) { /* شارة السلة فقط */ }
          return true;
        }
        return false;
      }).catch(function () { return false; });
  }
  function ajMin(p) {
    return fetch('/api/v1/products/' + p.id, {credentials: 'same-origin'}).then(function (r) { return r.text(); })
      .then(function (t) { var m = t.match(/"min_quantity_per_cart"\s*:\s*(\d+)/); return m ? Math.max(1, parseInt(m[1], 10)) : 10; })
      .catch(function () { return 10; });
  }
  function ajIsReserved(x) {
    var s = '';
    try { s = typeof x === 'string' ? x : JSON.stringify(x) + ' ' + (x && x.message || ''); } catch (e) { s = String(x); }
    return /ERROR_CART_IS_RESERVED/.test(s);
  }
  /* نموذج مخفي وقت الضغط فقط؛ أي عناصر أخرى بنفس المعرفات يعاد تسميتها مؤقتاً */
  function ajAddProduct(pid, amt) {
    var ids = ['product-id', 'product-quantity', 'auth'], held = [], fid = 'product-form-' + pid, old = document.getElementById(fid);
    if (old && old.parentNode) old.parentNode.removeChild(old);
    ids.forEach(function (id) {
      var els = document.querySelectorAll('[id="' + id + '"]');
      for (var i = 0; i < els.length; i++) { held.push([els[i], id]); els[i].id = id + '-hm-hold'; }
    });
    var f = document.createElement('form');
    f.id = fid; f.style.display = 'none';
    f.innerHTML = '<input type="hidden" id="product-id" name="product_id" value="' + pid + '">' +
      '<input type="hidden" id="auth" value="">' +
      '<input name="quantity" id="product-quantity" value="' + amt + '">';
    document.body.appendChild(f);
    function done() {
      if (f.parentNode) f.parentNode.removeChild(f);
      held.forEach(function (x) { x[0].id = x[1]; });
    }
    var pr;
    try { pr = Promise.resolve(zid.store.cart.addProduct({formId: fid})); } catch (e) { pr = Promise.reject(e); }
    return pr.then(function (r) { done(); return r; }, function (e) { done(); throw e; });
  }

  /* HM-CART-TEXT: نصوص سلة أوضح للمتبرع (قرار عبدالله 14 ديسمبر): بلا «المجموع الفرعي ( منتج N )»،
     بلا عنوان «قيمة التبرع» الفارغ، و«المجموع:» تصير «إجمالي تبرعك:». لكل الزوار في /cart/view فقط. */
  var CART_TEXT_ON = true;
  function cartText() {
    if (!CART_TEXT_ON || window.__hmCartText) return;
    if (!/^\/cart\/view\/?$/.test(location.pathname)) return;
    window.__hmCartText = 1;
    var st = document.createElement('style'); st.id = 'hm-cart-text';
    st.textContent = '.cart_total_sub_totals,.cart_total_sub_totals+br{display:none!important}' +
      '.cart_header .col-3.tc.tr_md{visibility:hidden!important}';
    (document.head || document.documentElement).appendChild(st);
    var busyT = false;
    function relabel() {
      if (busyT) return; busyT = true;
      try {
        var els = document.querySelectorAll('.cart_total_total .col-auto, .cart_total_total strong');
        for (var i = 0; i < els.length; i++) {
          var ns = els[i].childNodes;
          for (var j = 0; j < ns.length; j++) {
            if (ns[j].nodeType === 3 && /المجموع\s*:/.test(ns[j].nodeValue)) ns[j].nodeValue = ns[j].nodeValue.replace(/المجموع\s*:/, 'إجمالي تبرعك:');
          }
        }
      } catch (e) { /* لا شيء */ }
      busyT = false;
    }
    relabel();
    var t = 0;
    if (window.MutationObserver) new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; relabel(); }, 60); })
      .observe(document.body || document.documentElement, {childList: true, subtree: true});
  }
  function ajrak() {
    if (!AJRAK_ON || window.__hmAjrak || !ajrakAllowed()) return;
    if (!/^\/cart\/view\/?$/.test(location.pathname)) return;
    window.__hmAjrak = 1;
    var saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(AJ_MSG_KEY) || 'null'); sessionStorage.removeItem(AJ_MSG_KEY); } catch (e) { saved = null; }
    var tries = 0;
    (function wait() {
      var foot = document.querySelector('.cart__footer');
      if (foot && window.zid && zid.store && zid.store.cart) return ajInit(foot, saved);
      if (++tries < 40) setTimeout(wait, 250);
    })();
  }

  function ajInit(foot, saved) {
    ajCart().then(function (cart) {
      if (!cart || !cart.products.length) return;
      if (document.getElementById('hm-ajrak')) return;
      var inCart = {};
      cart.products.forEach(function (p) { inCart[ajNoDash(p.product_id)] = 1; });
      var list = [];
      if (saved && saved.slugs) {
        saved.slugs.forEach(function (sl) { AJ_LIST.forEach(function (p) { if (p.slug === sl) list.push(p); }); });
      } else {
        if (snapOn() && cart.total < 40) return;
        AJ_LIST.forEach(function (p) { if (list.length < 2 && !inCart[ajNoDash(p.id)]) list.push(p); });
      }
      if (!list.length) return;
      Promise.all(list.map(ajMin)).then(function (mins) { ajBuild(foot, list, mins, saved); });
    });
  }

  function ajBuild(foot, list, mins, saved) {
    ajStyle();
    var box = h('div'); box.id = 'hm-ajrak';
    box.style.cssText = 'background:#F6FAF8;border:1px solid #D5E6DF;border-radius:12px;padding:12px 14px;margin:16px auto;max-width:720px;box-sizing:border-box;font-family:' + FONT + ';direction:rtl';
    var AJ_LINE = 'أضف مشروعاً آخر إلى تبرعك.';
    var head = btn('hm-aj-head', '', function () { if (!wide()) setOpen(!isOpen); });
    head.setAttribute('aria-controls', 'hm-aj-body');
    var tx0 = h('span', 'hm-aj-tx'), st = h('span', 'hm-aj-s', AJ_LINE), pics = h('span', 'hm-aj-pics'), chev = h('span', 'hm-aj-chev');
    add(tx0, h('span', 'hm-aj-t', 'زِد أجرك 🤍'), st);
    pics.setAttribute('aria-hidden', 'true'); chev.setAttribute('aria-hidden', 'true');
    list.forEach(function (p) { var i = h('img'); i.src = AJ_IMG + p.img; i.alt = ''; i.width = 40; i.height = 40; pics.appendChild(i); });
    chev.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#116661" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    add(head, tx0, pics, chev);
    var body = h('div', 'hm-aj-body'); body.id = 'hm-aj-body';
    add(box, head, body);
    var isOpen = false, mq = window.matchMedia ? window.matchMedia('(min-width:768px)') : null;
    function wide() { return !!(mq && mq.matches); }
    /* السطر المغلق: العبارة، أو مجموع ما أضافه المتبرع من هذا الصندوق */
    function sync() {
      var sum = 0, w = wide();
      rows.forEach(function (R) { if (R.added) sum += Number(R.added.amt) || 0; });
      var done = sum > 0 && !isOpen && !w;
      st.textContent = done ? '✓ تمت إضافة ' + sum + ' ريال إلى تبرعك' : AJ_LINE;
      st.classList.toggle('hm-aj-done', done);
      box.classList.toggle('hm-aj-has', done);
      if (w) { head.removeAttribute('aria-expanded'); head.setAttribute('role', 'presentation'); }
      else { head.setAttribute('aria-expanded', String(isOpen)); head.removeAttribute('role'); }
      head.tabIndex = w ? -1 : 0;
    }
    function setOpen(v) { isOpen = v; box.classList.toggle('hm-aj-open', v); sync(); }
    var busy = false, rows = [];
    function lock(v) {
      busy = v;
      body.querySelectorAll('button').forEach(function (b) { b.disabled = v; });
    }

    list.forEach(function (p, idx) {
      var min = mins[idx], R = {p: p, min: min, added: null, btns: {}};
      var wrap = h('div'); wrap.style.cssText = 'padding:10px 0;' + (idx ? 'border-top:1px solid #D5E6DF;' : '');
      var top = h('div'); top.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:10px';
      var im = h('img'); im.src = AJ_IMG + p.img; im.alt = p.name; im.width = 48; im.height = 48;
      im.style.cssText = 'width:48px;height:48px;border-radius:8px;object-fit:cover;flex:0 0 48px';
      var tx = h('div'); tx.style.cssText = 'min-width:0';
      var nm = h('div', '', p.name); nm.style.cssText = 'font-size:14px;font-weight:700;color:#1f2a27';
      var ln = h('div', '', p.line); ln.style.cssText = 'font-size:12px;color:#5F6B66';
      add(tx, nm, ln); add(top, im, tx);
      var grid = h('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:8px';
      AJ_AMTS.forEach(function (a) {
        if (a < min) return;
        var b = btn('hm-aj-b', a + ' ريال', function () { choose(R, a, b); });
        R.btns[a] = b; grid.appendChild(b);
      });
      var other = btn('hm-aj-b', 'تبرع بما تجود به نفسك', function () {
        R.inputRow.style.display = R.inputRow.style.display === 'none' ? 'flex' : 'none';
        if (R.inputRow.style.display === 'flex') R.input.focus();
      });
      /* العبارة أطول من ربع السطر: المبالغ في سطر، وزر المبلغ الحر تحتها بعرض الصندوق */
      grid.style.gridTemplateColumns = 'repeat(' + (Object.keys(R.btns).length || 1) + ',1fr)';
      other.style.gridColumn = '1 / -1';
      grid.appendChild(other);
      /* خانة المبلغ */
      var ir = h('div'); ir.style.cssText = 'display:none;gap:8px;margin-top:8px;align-items:stretch';
      var inp = h('input'); inp.type = 'text'; inp.setAttribute('inputmode', 'numeric'); inp.setAttribute('autocomplete', 'off');
      inp.placeholder = 'اكتب المبلغ (' + min + ' ريال أو أكثر)';
      inp.style.cssText = 'flex:1;min-width:0;height:44px;border:1px solid #D5E6DF;border-radius:10px;padding:0 12px;font-size:16px;font-family:inherit;background:#fff;direction:rtl;box-sizing:border-box';
      var go = btn('hm-aj-go', 'أضف', function () {
        var v = parseInt(toEn(inp.value).replace(/[^0-9]/g, ''), 10);
        if (!v || v < min) { msg(R, 'أقل مبلغ لهذا المشروع ' + min + ' ريال', '#C0392B'); return; }
        choose(R, v, other);
      });
      add(ir, inp, go);
      var m = h('div'); m.style.cssText = 'font-size:13px;margin-top:8px;display:none';
      R.inputRow = ir; R.input = inp; R.msg = m; R.other = other;
      add(wrap, top, grid, ir, m); body.appendChild(wrap); rows.push(R);
    });

    function msg(R, text, color, extra) {
      R.msg.innerHTML = ''; R.msg.style.display = 'block'; R.msg.style.color = color || '#5F6B66';
      R.msg.appendChild(document.createTextNode(text));
      if (extra) { R.msg.appendChild(document.createTextNode(' ')); R.msg.appendChild(extra); }
    }
    function clearOn(R) {
      Object.keys(R.btns).forEach(function (k) { R.btns[k].classList.remove('hm-aj-on'); R.btns[k].textContent = k + ' ريال'; });
      R.other.classList.remove('hm-aj-on'); R.other.textContent = 'تبرع بما تجود به نفسك';
    }
    function showAdded(R, amt, srcBtn) {
      clearOn(R);
      var b = srcBtn || R.btns[amt] || R.other;
      b.classList.add('hm-aj-on'); b.textContent = '✓ ' + amt + ' ريال';
      var undo = btn('hm-aj-link', 'تراجع', function () { undoAdd(R); });
      msg(R, '✓ تمت إضافة ' + amt + ' ريال إلى تبرعك، تقبّل الله منك', '#116661', undo);
      sync();
    }
    function findItem(cart, p) {
      var key = ajNoDash(p.id), hit = null;
      cart.products.forEach(function (x) { if (ajNoDash(x.product_id) === key) hit = x; });
      return hit;
    }
    function reserved(R) {
      var go = btn('hm-aj-link', 'إكمال التبرع', function () {
        var as = document.querySelectorAll('a.btn_checkout'), a = null;
        for (var i = 0; i < as.length; i++) if (as[i].offsetParent) { a = as[i]; break; }
        if (!a) a = as[0] || null;
        if (a && a.href) location.href = a.href;
      });
      go.style.color = '#8A6D0B'; go.style.setProperty('color', '#8A6D0B', 'important');
      msg(R, 'لا يمكن الإضافة الآن لوجود تبرع لم يكتمل.', '#8A6D0B', go);
    }
    function removeAdded(R) {
      if (!R.added) return Promise.resolve(true);
      var it = R.added;
      /* لا نعرف رقم السطر في السلة: نبحث عنه أولاً، ولا نقول «تم» والمبلغ باقٍ */
      if (!it.id) return ajCart().then(function (c) {
        if (!c) return false;
        var x = findItem(c, R.p);
        if (!x) return true;
        R.added = {id: x.id, pid: x.product_id, amt: it.amt};
        return removeAdded(R);
      });
      return Promise.resolve(zid.store.cart.removeProduct(it.id, it.pid)).catch(function () {})
        .then(function () { return ajCart(); })
        .then(function (c) {
          if (!c) return false;
          var still = false;
          c.products.forEach(function (x) { if (String(x.id) === String(it.id)) still = true; });
          return !still;
        });
    }
    function choose(R, amt, srcBtn) {
      if (busy) return;
      lock(true); R.msg.style.display = 'none';
      var p = R.p;
      /* زد نفسها تعيد تحميل الصفحة عند رفض الإضافة لسلة محجوزة، فنفحص الحجز قبل الطلب حتى تبقى الرسالة ظاهرة */
      ajCart().then(function (c0) {
        if (c0 && c0.reserved) return {status: 'error', data: {code: 'ERROR_CART_IS_RESERVED'}};
        return removeAdded(R).then(function (ok) {
          if (!ok) throw {hmQuiet: 1};
          R.added = null;
          return ajAddProduct(p.id, amt);
        });
      }).then(function (res) {
        if (res && res.status === 'success') return ajCart().then(function (c) {
          var it = c && findItem(c, p);
          R.added = {id: it ? it.id : null, pid: it ? it.product_id : ajNoDash(p.id), amt: amt};
          showAdded(R, amt, srcBtn);
          return ajRefresh().then(function (okR) {
            var present = it && document.querySelector('[data-cart-product-id="' + it.id + '"]');
            if (!okR || !present) {
              try {
                if (!sessionStorage.getItem(AJ_MSG_KEY)) {
                  sessionStorage.setItem(AJ_MSG_KEY, JSON.stringify({slugs: list.map(function (x) { return x.slug; }), slug: p.slug, amt: amt, id: it ? it.id : null}));
                  location.reload();
                }
              } catch (e) { /* يبقى السطر ظاهراً بدون إعادة تحميل */ }
            }
          });
        });
        if (ajIsReserved(res)) reserved(R); else msg(R, 'تعذّرت الإضافة، حاول مرة أخرى', '#5F6B66');
      }).catch(function (e) {
        if (ajIsReserved(e)) reserved(R); else msg(R, 'تعذّرت الإضافة، حاول مرة أخرى', '#5F6B66');
      }).then(function () {
        /* تبديل فشل بعد حذف القديم: لا زر مظلل، والمجموع من زد */
        if (!R.added) { clearOn(R); ajRefresh(); }
        lock(false); sync(); recheck();
      });
    }
    function undoAdd(R) {
      if (busy) return;
      lock(true);
      ajCart().then(function (c0) {
        if (c0 && c0.reserved) { reserved(R); return null; }
        return removeAdded(R);
      }).then(function (ok) {
        if (ok === null) return;
        if (ok) { R.added = null; clearOn(R); R.msg.style.display = 'none'; return ajRefresh(); }
        msg(R, 'تعذّر التراجع، حاول مرة أخرى', '#5F6B66');
      }).catch(function () { msg(R, 'تعذّر التراجع، حاول مرة أخرى', '#5F6B66'); })
        .then(function () { lock(false); sync(); recheck(); });
    }
    /* لو غيّر المتبرع المبلغ أو حذف المشروع من صف السلة نفسه: نحدّث الصندوق حتى لا يذكر مبلغاً غير صحيح */
    var seq = 0;
    function recheck() {
      if (busy || !rows.some(function (R) { return R.added; })) return;
      var my = ++seq;
      ajCart().then(function (c) {
        if (!c || busy || my !== seq) return;
        rows.forEach(function (R) {
          if (!R.added) return;
          var x = findItem(c, R.p), q = x ? Number(x.quantity) : 0;
          if (!x) { R.added = null; clearOn(R); R.msg.style.display = 'none'; }
          else if (q && q !== Number(R.added.amt)) { R.added = {id: x.id, pid: x.product_id, amt: q}; showAdded(R, q); }
        });
        sync();
      });
    }
    /* للاختبار اليدوي: يعرض حالة النجاح دون طلب حقيقي */
    window.__hmAjrakApi = {rows: rows, showAdded: showAdded, reserved: reserved, setAdded: function (i, amt, id) { rows[i].added = {id: id, pid: ajNoDash(rows[i].p.id), amt: amt}; showAdded(rows[i], amt); }};

    /* المكان: العمود الفارغ في أسفل السلة (يمين المجموع على الكمبيوتر، فوقه في الجوال). وإلا قبل أسفل السلة كما كان */
    function place() {
      var f = document.querySelector('.cart__footer') || foot;
      var slot = null, cols = f.querySelectorAll('.row > div');
      for (var i = 0; i < cols.length; i++) {
        if (cols[i].parentNode.parentNode !== f) continue;
        if (!cols[i].querySelector('.cart-totals-wrapper, a.btn_checkout') && !cols[i].textContent.trim()) { slot = cols[i]; break; }
        if (cols[i].contains(box)) { slot = cols[i]; break; }
      }
      if (slot) {
        if (box.parentNode !== slot) slot.appendChild(box);
        f.classList.add('hm-aj-in');
      } else if (!box.parentNode || !document.body.contains(box)) {
        f.parentNode.insertBefore(box, f);
      }
    }
    window.__hmAjPlace = place;
    /* القالب يعيد رسم أسفل السلة عند تغيير الكمية أو الحذف: نعيد الصندوق لمكانه بعدها */
    try {
      if (typeof window.cartProductsHtmlChanged === 'function' && !window.cartProductsHtmlChanged.__hmAj) {
        var orig = window.cartProductsHtmlChanged;
        var wrapped = function () { var r = orig.apply(this, arguments); try { place(); recheck(); } catch (e) { /* لا شيء */ } return r; };
        wrapped.__hmAj = 1;
        window.cartProductsHtmlChanged = wrapped;
      }
    } catch (e) { /* لا شيء */ }
    place();
    if (saved && saved.slug) {
      rows.forEach(function (R) {
        if (R.p.slug === saved.slug) { R.added = {id: saved.id, pid: ajNoDash(R.p.id), amt: saved.amt}; showAdded(R, saved.amt); }
      });
      setOpen(true);
    }
    sync();
    try { if (mq && mq.addEventListener) mq.addEventListener('change', sync); else if (mq && mq.addListener) mq.addListener(sync); } catch (e) { /* لا شيء */ }
  }

  function start() {
    try {
      css();
      metaOn(); /* يحفظ علامة ميتا/واتساب (أو يلغيها بـ hm_meta=0) عند فتح أي صفحة، لا عند الضغط فقط */
      var path = location.pathname;
      var tm = path.match(THANK_PATH_RX);
      var handled = onHash();
      if (tm) { if (!handled) thankPage(tm[1]); return; }
      if (!/^\/(checkout|payment|auth)(\/|$)/.test(path)) {
        normalMin(); toastWording();
        try { ajrak(); } catch (xa) { /* السلة تبقى كما هي */ }
        try { cartText(); } catch (xc) { /* لا شيء */ }
        if (snapOn()) {
          try { watch(snapShares); } catch (x) { snapUnhide(); }
        } else if (NORM_LOOK) {
          try { watch(normShares); } catch (x2) { /* تبقى الأزرار بشكلها القديم */ }
        }
      }
      if (!snapOn()) snapUnhide();
      if (pageSlug()) watch(productButton);
      watch(cardLinks);
      window.addEventListener('hashchange', onHash);
    } catch (e) {
      if (window.console) console.warn('hmg', e);
    }
  }

  window.HMGift = {complete: function () { complete(); }};   /* HM-RECEIPT: يفتح «أكمل هديتك» من بطاقة الإيصال */

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* HM-CARD-NO-GAP 2026-12-13 (الملف 266، خطة فابل، موافقة عبدالله 18:39):
   بطاقات الفرص بطول واحد بلا فراغ أبيض: الأسهم تحت الوصف مباشرة، صف التبرع أسفل البطاقة،
   واسم كل سهم في سطر واحد بخط يصغر تلقائياً عند الحاجة (16px حتى 12px). للزائر العادي (hm-sh-b) وسناب (hm-snap-b).
   الإيقاف: احذف هذه الكتلة. */
(function () {
  if (window.__hmShareFit) return; window.__hmShareFit = 1;
  try {
    if (!document.getElementById('hm-card-no-gap')) {
      var B = 'html body .nt_pr .product-inner.pr ';
      var L = function (t) { return 'html body .nt_pr .product-shares.card-share.hm-sh-b label.custom-checkbox-label' + t + ',html body .nt_pr .product-shares.card-share.hm-snap-b label.custom-checkbox-label' + t; };
      var css = B + '.product-info .product-info-footer{margin-top:12px!important;padding-top:0!important;flex:1 1 auto!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:stretch!important;min-height:0!important}' +
        B + '.product-info-footer .product-shares.card-share{flex:0 0 auto!important}' +
        B + '.product-info .product-info-footer::before{content:""!important;display:block!important;order:2!important;flex:1 1 0!important;min-height:0!important}' +
        B + '.product-info-footer .product-card-donation-form-container{order:3!important;flex:0 0 auto!important}' +
        L('') + '{padding-left:4px!important;padding-right:4px!important}' +
        L('>span') + '{width:100%!important;min-width:0!important;max-width:100%!important}' +
        L(' .hm-sn') + ',' + L(' .hm-sa') + '{max-width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}';
      var s = document.createElement('style'); s.id = 'hm-card-no-gap'; s.textContent = css;
      (document.head || document.documentElement).appendChild(s);
    }
  } catch (e) {}
  /* HM-SHARE-FIT: يصغّر خط أسماء أسهم البطاقة معاً حتى تدخل كلها في سطر واحد */
  var MAX = 16, MIN = 12, STEP = 0.5, timer = 0;
  function setF(els, f) { for (var i = 0; i < els.length; i++) els[i].style.setProperty('font-size', f + 'px', 'important'); }
  function over(els) { for (var i = 0; i < els.length; i++) if (els[i].scrollWidth > els[i].clientWidth + 1) return true; return false; }
  function fit() {
    timer = 0;
    try {
      var boxes = document.querySelectorAll('.nt_pr .product-shares.card-share.hm-sh-b, .nt_pr .product-shares.card-share.hm-snap-b');
      for (var b = 0; b < boxes.length; b++) {
        var box = boxes[b], els = box.querySelectorAll('.hm-sn');
        if (!els.length || !box.clientWidth) continue;
        var key = box.clientWidth + '|' + els.length + '|' + box.textContent;
        if (box.getAttribute('data-hm-fit') === key) continue;
        var f = MAX; setF(els, f);
        while (f > MIN && over(els)) { f -= STEP; setF(els, f); }
        box.setAttribute('data-hm-fit', key);
      }
    } catch (e) {}
  }
  function later() { if (!timer) timer = setTimeout(fit, 80); }
  function redo() { var d = document.querySelectorAll('[data-hm-fit]'); for (var i = 0; i < d.length; i++) d[i].removeAttribute('data-hm-fit'); later(); }
  later();
  document.addEventListener('DOMContentLoaded', later);
  window.addEventListener('load', redo);
  window.addEventListener('resize', later);
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(redo); } catch (e) {}
  if (window.MutationObserver) new MutationObserver(later).observe(document.documentElement, {childList: true, subtree: true});
})();
