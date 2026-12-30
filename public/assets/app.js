(function () {
'use strict';
var CFG = window.CFG || {};
var D = window.SITE;
var L = 'ar';
try { L = localStorage.getItem('pf_lang') || (navigator.language && /^ar/i.test(navigator.language) ? 'ar' : (navigator.language ? 'en' : 'ar')); } catch (e) {}
var qs = new URLSearchParams(location.search);
if (qs.get('lang') === 'en' || qs.get('lang') === 'ar') L = qs.get('lang');

/* ------------------------------------------------------------------ words */
var T = {
  ar: {
    nav_work: 'الأعمال', nav_live: 'جرّب بنفسك', nav_videos: 'فيديوهات', nav_services: 'الخدمات', nav_calc: 'احسب وقتك', nav_contact: 'تواصل', menu: 'القائمة', lang: 'English',
    cta_book: 'احجز مكالمة', cta_book_free: 'احجز مكالمة تعارف مجانية', cta_try: 'جرّب الأنظمة بنفسك',
    board: 'أنظمة شغالة دلوقتي', clock: 'الساعة عندي', st_live: 'تجربة متاحة', st_req: 'تجربة عند الطلب', st_use: 'شغال يوميًا', st_del: 'اتسلم للعميل', st_prod: 'منتج',
    s_systems: 'نظام وبرنامج اتبنوا', s_live: 'أنظمة تقدر تجربها دلوقتي', s_countries: 'دول بشتغل معاها', s_since: 'بداية الشغل الحر',
    live_h: 'متجربش كلام، جرّب الأنظمة نفسها', live_lead: 'دي أنظمة شغالة على النت دلوقتي. افتح أي واحد وادخل ببيانات التجربة، أو اطلب نسخة تجربة باسم شركتك.',
    try_title: 'بيانات التجربة', try_link: 'الرابط', try_user: 'اسم المستخدم', try_pass: 'كلمة المرور', try_open: 'افتح التجربة', try_req: 'اطلب بيانات التجربة', copy: 'نسخ', copied: 'اتنسخ',
    details: 'تفاصيل المشروع', video: 'فيديو',
    work_h: 'كل المشاريع', work_lead: 'أنظمة اتعملت لشركات حقيقية في مجالات مختلفة. اختار المجال أو ابحث باسم النشاط.',
    all: 'الكل', search: 'ابحث: مقاولات، مخزن، مستشفى…', none: 'مفيش مشروع بالاسم ده. جرّب كلمة تانية.',
    pf_web: 'ويب', 'pf_mobile-web': 'ويب وموبايل', pf_desktop: 'برنامج كمبيوتر',
    vid_h: 'شوف الأنظمة وهي شغالة', vid_lead: 'جولات حقيقية جوه الأنظمة. اختار اللغة اللي تناسبك.', v_ar: 'عربي', v_en: 'English', v_all: 'الكل', play: 'تشغيل', no_vids: 'مفيش فيديوهات باللغة دي لسه.',
    svc_h: 'إزاي أقدر أساعد شركتك', svc_lead: 'ابدأ بالجزء اللي واجعك أكتر. كل خدمة ممكن تبدأ لوحدها وتكبر بعدين.', book_this: 'احجز مكالمة عن الخدمة دي',
    proc_h: 'من أول مكالمة لحد ما النظام يشتغل',
    calc_h: 'كام ساعة بتضيع على الشغل اليدوي؟', calc_lead: 'نقل أرقام بين الشيتات، تجميع تقارير، متابعة على واتساب. حط أرقام شركتك وشوف التكلفة.',
    calc_emp: 'عدد الموظفين اللي بيعملوا شغل يدوي', calc_hrs: 'ساعات يدوية لكل موظف في اليوم', calc_sal: 'متوسط المرتب الشهري',
    calc_out: 'ساعة شغل يدوي كل شهر', calc_m: 'تكلفتها في الشهر', calc_y: 'تكلفتها في السنة', calc_s: 'لو النظام شال نصها بس', calc_note: 'الحساب على ٢٢ يوم شغل و٨ ساعات في اليوم.', calc_cta: 'احسبها معايا على شركتك',
    calc_msg: 'من الحاسبة: {e} موظف، {h} ساعة يوميًا، حوالي {m} ساعة في الشهر.', u_emp: 'موظف', u_hrs: 'ساعة', per_year: 'في السنة',
    faq_h: 'أسئلة بتتسأل كتير',
    book_h: 'خلينا نتكلم عن شركتك', book_lead: 'اختار الميعاد اللي يناسبك. المكالمة مجانية ومن غير أي التزام.',
    bp1: 'بنتكلم عن طريقة شغلكم وفين الوقت بيضيع', bp2: 'بتطلع بفكرة واضحة عن الحل والمدة والتكلفة', bp3: 'ممكن أفتحلك نسخة تجربة باسم شركتك',
    pick: 'اختار اليوم والساعة', your_tz: 'المواعيد بتوقيتك', loading: 'بنجيب المواعيد…', no_slots: 'مفيش مواعيد فاضية في اليوم ده.', change: 'تغيير',
    f_name: 'اسمك', f_email: 'الإيميل', f_phone: 'رقم واتساب', f_company: 'اسم الشركة', f_topic: 'عايز نتكلم عن', f_notes: 'احكيلي باختصار عن شركتك واللي محتاجه', topic_other: 'لسه مش متأكد',
    confirm: 'أكّد الحجز', sending: 'بنأكد…', send_wa: 'ابعت الطلب على واتساب',
    done_h: 'تم الحجز', done_p: 'الميعاد اتسجل، وهبعتلك رابط الاجتماع قبلها. لو حابب تأكد أسرع ابعتلي على واتساب.', add_cal: 'أضفها لتقويم Google', wa_confirm: 'أكّد على واتساب', again: 'احجز ميعاد تاني',
    e_req: 'اكتب اسمك ورقم واتساب أو إيميل.', e_taken: 'الميعاد ده اتحجز حالًا. اختار غيره.', e_fail: 'الحجز ما تمّش. ابعتلي على واتساب.',
    wa_book: 'أهلًا مصطفى، عايز أحجز مكالمة يوم {d}.\nالاسم: {n}\nالشركة: {c}\nالموضوع: {t}\n{x}', wa_hello: 'أهلًا مصطفى، شفت البورتفوليو وعايز أتكلم معاك عن نظام لشركتي.', wa_demo: 'أهلًا مصطفى، عايز أجرب نظام: {p}',
    p_back: 'كل المشاريع', p_problem: 'المشكلة', p_solution: 'الحل', p_outcomes: 'النتيجة', p_modules: 'جوه النظام', p_video: 'فيديو توضيحي', p_shots: 'من جوه النظام', p_like: 'عايز نظام زي ده', p_prev: 'المشروع اللي قبله', p_next: 'المشروع اللي بعده', p_related: 'مشاريع في نفس المجال', p_platform: 'المنصة', p_year: 'السنة',
    rights: 'كل الحقوق محفوظة', close: 'إغلاق', cv: 'السيرة الذاتية', not_found: 'المشروع ده مش موجود.'
  },
  en: {
    nav_work: 'Work', nav_live: 'Try them', nav_videos: 'Videos', nav_services: 'Services', nav_calc: 'Time calculator', nav_contact: 'Contact', menu: 'Menu', lang: 'العربية',
    cta_book: 'Book a call', cta_book_free: 'Book a free intro call', cta_try: 'Try the systems yourself',
    board: 'Systems running now', clock: 'My time', st_live: 'Trial open', st_req: 'Trial on request', st_use: 'In daily use', st_del: 'Delivered', st_prod: 'Product',
    s_systems: 'Systems and programs built', s_live: 'Systems you can try right now', s_countries: 'Countries I work with', s_since: 'Freelancing since',
    live_h: 'Skip the pitch. Try the systems.', live_lead: 'These run online right now. Open any of them and sign in with the trial details, or ask for a trial under your company name.',
    try_title: 'Trial details', try_link: 'Link', try_user: 'Username', try_pass: 'Password', try_open: 'Open the trial', try_req: 'Ask for trial details', copy: 'Copy', copied: 'Copied',
    details: 'Project details', video: 'Video',
    work_h: 'All projects', work_lead: 'Systems built for real companies across many fields. Pick a field or search by type of business.',
    all: 'All', search: 'Search: contracting, warehouse, hospital…', none: 'No project matches that. Try another word.',
    pf_web: 'Web', 'pf_mobile-web': 'Web and mobile', pf_desktop: 'Desktop program',
    vid_h: 'See the systems running', vid_lead: 'Real walkthroughs inside the systems. Pick the language that suits you.', v_ar: 'عربي', v_en: 'English', v_all: 'All', play: 'Play', no_vids: 'No videos in this language yet.',
    svc_h: 'How I can help your company', svc_lead: 'Start with whatever hurts most. Each service can start alone and grow later.', book_this: 'Book a call about this',
    proc_h: 'From the first call to a system your team uses',
    calc_h: 'How many hours go into manual work?', calc_lead: 'Copying numbers between sheets, compiling reports, chasing updates on WhatsApp. Enter your numbers and see the cost.',
    calc_emp: 'Staff doing manual work', calc_hrs: 'Manual hours per person per day', calc_sal: 'Average monthly salary',
    calc_out: 'hours of manual work every month', calc_m: 'Cost per month', calc_y: 'Cost per year', calc_s: 'If a system removed only half', calc_note: 'Based on 22 working days and 8-hour days.', calc_cta: 'Work it out for my company',
    calc_msg: 'From the calculator: {e} staff, {h} hours a day, about {m} hours a month.', u_emp: 'staff', u_hrs: 'hrs', per_year: 'a year',
    faq_h: 'Common questions',
    book_h: 'Let’s talk about your company', book_lead: 'Pick a time that suits you. The call is free and comes with no commitment.',
    bp1: 'We go through how your team works and where time is lost', bp2: 'You leave with a clear idea of the solution, timeline and cost', bp3: 'I can open a trial copy under your company name',
    pick: 'Pick a day and time', your_tz: 'Times shown in your time zone', loading: 'Loading times…', no_slots: 'No free times on this day.', change: 'Change',
    f_name: 'Your name', f_email: 'Email', f_phone: 'WhatsApp number', f_company: 'Company', f_topic: 'I want to talk about', f_notes: 'Tell me briefly about your company and what you need', topic_other: 'Not sure yet',
    confirm: 'Confirm booking', sending: 'Confirming…', send_wa: 'Send the request on WhatsApp',
    done_h: 'You are booked', done_p: 'Your time is saved, and I will send the meeting link before the call. For a quicker confirmation, message me on WhatsApp.', add_cal: 'Add to Google Calendar', wa_confirm: 'Confirm on WhatsApp', again: 'Book another time',
    e_req: 'Enter your name and a WhatsApp number or email.', e_taken: 'That time was just taken. Pick another.', e_fail: 'The booking did not go through. Message me on WhatsApp.',
    wa_book: 'Hi Mostafa, I would like to book a call on {d}.\nName: {n}\nCompany: {c}\nTopic: {t}\n{x}', wa_hello: 'Hi Mostafa, I saw your portfolio and would like to talk about a system for my company.', wa_demo: 'Hi Mostafa, I would like to try: {p}',
    p_back: 'All projects', p_problem: 'The problem', p_solution: 'The solution', p_outcomes: 'The outcome', p_modules: 'Inside the system', p_video: 'Walkthrough video', p_shots: 'Inside the system', p_like: 'I want a system like this', p_prev: 'Previous project', p_next: 'Next project', p_related: 'In the same field', p_platform: 'Platform', p_year: 'Year',
    rights: 'All rights reserved', close: 'Close', cv: 'CV', not_found: 'This project does not exist.'
  }
};
function t(k) { return (T[L] && T[L][k] != null) ? T[L][k] : (T.ar[k] != null ? T.ar[k] : k); }
function f(o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[L] != null && o[L] !== '' ? o[L] : (o[L === 'ar' ? 'en' : 'ar'] || ''); }
function fl(o) { var v = f(o); return Array.isArray(v) ? v : []; }
function h(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function u(v) { v = String(v || '').trim(); return /^(https?:\/\/|\/|media\/)/i.test(v) ? h(HM ? v.replace(/^\/(media|demo)\//, '$1/').replace(/^(demo\/.*\/)$/, '$1index.html') : v.replace(/^media\//, '/media/')) : ''; }
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function nf(n, o) { return new Intl.NumberFormat(L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', o || { maximumFractionDigits: 0 }).format(n); }
function acc(p) { return /^#[0-9a-f]{3,8}$/i.test(p.accent || '') ? p.accent : '#1F5A63'; }
var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(m) { var e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 1800); }
function wa(text) { return 'https://wa.me/' + String(D.contact.whatsapp || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(text || t('wa_hello')); }
function projects() { return (D.projects || []).filter(function (p) { return p.published !== false; }).sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); }); }
function bySlug(s) { return projects().filter(function (p) { return p.slug === s; })[0]; }
function stTag(p) {
  if (p.status === 'live' && !hasCreds(p)) return '<span class="tag use"><i></i>' + h(t('st_req')) + '</span>';
  var m = { live: ['live', 'st_live'], inuse: ['use', 'st_use'], delivered: ['del', 'st_del'], product: ['prod', 'st_prod'] }[p.status] || ['', ''];
  return m[1] ? '<span class="tag ' + m[0] + '"><i></i>' + h(t(m[1])) + '</span>' : '';
}
function shotsOf(p) { var a = p.shots || [], m = a.filter(function (x) { return !x.lang || x.lang === L; }); return m.length ? m : a; }
function hasDemo(p) { return p.demo && p.demo.url; }
function hasCreds(p) { return hasDemo(p) && (f(p.demo.user) || p.demo.open); }
function cover(p) {
  var s = shotsOf(p).filter(function (x) { return x.kind !== 'phone'; })[0];
  if (s) return s.src;
  var v = (p.videos || [])[0];
  return v && v.poster ? v.poster : '';
}

/* ------------------------------------------------------------------ remote data (optional) */
function sbGet(path) {
  return fetch(CFG.url.replace(/\/$/, '') + '/rest/v1/' + path, { headers: { apikey: CFG.key, Authorization: 'Bearer ' + CFG.key } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
}
function sbRpc(fn, body) {
  return fetch(CFG.url.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: CFG.key, Authorization: 'Bearer ' + CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) })
    .then(function (r) { return r.text().then(function (x) { var j = null; try { j = x ? JSON.parse(x) : null; } catch (e) {} if (!r.ok) { var er = new Error((j && (j.message || j.hint)) || r.status); er.body = j; throw er; } return j; }); });
}
var online = !!(CFG.url && CFG.key);
function mergeRemote(r) {
  if (!r) return;
  if (r.settings) r.settings.forEach(function (s) { if (s.value != null) D[s.key] = s.value; });
  if (r.projects && r.projects.length) D.projects = r.projects.map(function (x) { var d = x.data || {}; d.slug = x.slug; d.sort = x.sort; d.published = x.published; return d; });
  if (r.services && r.services.length) D.services = r.services.map(function (x) { var d = x.data || {}; d.id = x.id; return d; });
  if (r.faqs && r.faqs.length) D.faqs = r.faqs.map(function (x) { return x.data; });
}
function loadRemote() {
  if (!online) return Promise.resolve(false);
  return Promise.all([
    sbGet('settings?select=key,value'),
    sbGet('projects?select=slug,data,sort,published&published=eq.true&order=sort.asc'),
    sbGet('services?select=id,data,sort&published=eq.true&order=sort.asc'),
    sbGet('faqs?select=data,sort&published=eq.true&order=sort.asc')
  ]).then(function (a) {
    var r = { settings: a[0], projects: a[1], services: a[2], faqs: a[3] };
    try { localStorage.setItem('pf_cache', JSON.stringify(r)); } catch (e) {}
    mergeRemote(r); return true;
  }).catch(function () { return false; });
}
try { var cached = JSON.parse(localStorage.getItem('pf_cache') || 'null'); if (online && cached) mergeRemote(cached); } catch (e) {}
function track(kind, ref) { if (!online) return; try { sbRpc('track', { p_kind: kind, p_ref: ref || '', p_lang: L, p_device: innerWidth < 760 ? 'mobile' : 'desktop' }).catch(function () {}); } catch (e) {} }

/* ------------------------------------------------------------------ shell */
function shell() {
  document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  $('#brandName').textContent = f(D.profile.name);
  $('#langBtn').textContent = t('lang');
  $('#menuBtn').textContent = t('menu');
  $$('[data-t]').forEach(function (e) { e.textContent = t(e.getAttribute('data-t')); });
  var vids = allVideos().length;
  $('#nav').innerHTML = [['/#live', 'nav_live'], ['/#work', 'nav_work'], vids ? ['/#videos', 'nav_videos'] : null, ['/#services', 'nav_services'], ['/#calc', 'nav_calc'], ['/#book', 'nav_contact']]
    .filter(Boolean).map(function (x) { return '<a href="' + x[0] + '" data-link>' + h(t(x[1])) + '</a>'; }).join('');
  var c = D.contact;
  $('#foot').innerHTML = '<div class="wrap"><div><strong>' + h(f(D.profile.name)) + '</strong><span>' + h(f(D.profile.role)) + '</span></div>' +
    '<nav>' + contactLinks() + '</nav><small>© ' + new Date().getFullYear() + ' ' + h(f(D.profile.name)) + '. ' + h(t('rights')) + '</small></div>';
  $('#mbar').innerHTML = '<a class="btn btn-gold" href="/#book" data-link>' + h(t('cta_book_free')) + '</a><a class="btn btn-ghost-l" target="_blank" rel="noopener" href="' + h(wa()) + '">WhatsApp</a>';
  $('#sheetClose').textContent = t('close');
  document.title = f(D.profile.name) + ' | ' + f(D.profile.role);
}
function contactLinks() {
  var c = D.contact, o = [];
  if (c.whatsapp) o.push('<a target="_blank" rel="noopener" href="' + h(wa()) + '">WhatsApp</a>');
  if (c.email) o.push('<a href="mailto:' + h(c.email) + '">' + h(c.email) + '</a>');
  if (c.phone) o.push('<a href="tel:' + h(String(c.phone).replace(/\s/g, '')) + '" class="num" dir="ltr">' + h(c.phone) + '</a>');
  if (c.linkedin) o.push('<a target="_blank" rel="noopener" href="' + u(c.linkedin) + '">LinkedIn</a>');
  if (D.profile.cv_url) o.push('<a target="_blank" rel="noopener" href="' + u(D.profile.cv_url) + '">' + h(t('cv')) + '</a>');
  return o.join('');
}

/* ------------------------------------------------------------------ home */
var S = { cat: 'all', q: '', vlang: null, topic: '', calcUsed: false, slots: null, day: null, slot: null, step: 'pick' };
function homeHTML() {
  var P = projects(), live = P.filter(function (p) { return p.featured; });
  var words = f(D.profile.headline).split(' ').map(function (w, i) { return '<span class="w" style="animation-delay:' + (0.05 + i * 0.07).toFixed(2) + 's">' + h(w) + '</span>'; }).join(' ');
  var countries = 3, since = D.profile.since || 2022;
  var boardRows = live.slice(0, 6).map(function (p, i) {
    var mods = fl(p.modules).slice(0, 6);
    var st = hasCreds(p) ? '<span class="brow-s live"><i></i>' + h(t('st_live')) + '</span>' : '<span class="brow-s use"><i></i>' + h(t(p.status === 'inuse' ? 'st_use' : p.status === 'live' ? 'st_req' : 'st_del')) + '</span>';
    return '<a class="brow" href="/p/' + h(p.slug) + '" data-link style="animation-delay:' + (0.5 + i * 0.09).toFixed(2) + 's"><span class="brow-t">' + h(f(p.name).split(':')[0]) + '</span>' + st +
      '<span class="brow-m"><span class="flap"><b data-mods="' + h(JSON.stringify(mods)) + '">' + h(mods[0] || '') + '</b></span><span>' + h(t('pf_' + p.platform)) + '</span></span></a>';
  }).join('');
  var mq = D.cats.map(function (c) { return f(c.name); }).concat(P.map(function (p) { return f(p.client); })).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).slice(0, 18);
  var mqh = mq.map(function (x) { return '<span>' + h(x) + '</span>'; }).join('');
  return '' +
  '<section class="hero" id="hero"><div class="wrap"><div class="hero-grid"><div>' +
    '<span class="avail"><span class="dot"></span>' + h(f(D.profile.available)) + '</span>' +
    '<p class="who"><b>' + h(f(D.profile.name)) + '</b>' + (L === 'ar' ? '، ' : ', ') + h(f(D.profile.role)) + '</p>' +
    '<h1>' + words + '</h1><p class="intro">' + h(f(D.profile.intro)) + '</p>' +
    '<div class="ctas"><a class="btn btn-gold" href="/#book" data-link>' + h(t('cta_book_free')) + '</a><a class="btn btn-ghost-l" href="/#live" data-link>' + h(t('cta_try')) + '</a></div>' +
    '<p class="place">' + h(f(D.profile.location)) + '</p></div>' +
    '<div class="board" aria-label="' + h(t('board')) + '"><div class="board-head"><b>' + h(t('board')) + '</b><span id="clock" class="num"></span></div>' + boardRows + '</div>' +
  '</div><div class="stats">' +
    stat(P.length, 's_systems') + stat(P.filter(hasCreds).length, 's_live') + stat(countries, 's_countries') + stat(since, 's_since', true) +
  '</div></div></section>' +
  '<div class="marquee" aria-hidden="true"><div class="mq-track">' + mqh + mqh + '</div></div>' +
  '<section class="sec" id="live"><div class="wrap"><div class="sec-head rv"><div><h2>' + h(t('live_h')) + '</h2><p class="lead">' + h(t('live_lead')) + '</p></div></div>' +
    '<div class="live-list">' + live.map(featHTML).join('') + '</div></div></section>' +
  '<section class="sec white" id="work"><div class="wrap"><div class="sec-head rv"><div><h2>' + h(t('work_h')) + '</h2><p class="lead">' + h(t('work_lead')) + '</p></div>' +
    '<div class="search"><input type="search" id="q" placeholder="' + h(t('search')) + '" aria-label="' + h(t('search')) + '" value="' + h(S.q) + '"></div></div>' +
    '<div class="chips scroll rv" id="cats" role="group"></div><div style="height:18px"></div><div class="plist" id="plist"></div></div></section>' +
  videosSection() +
  '<section class="sec" id="services"><div class="wrap"><div class="sec-head rv"><div><h2>' + h(t('svc_h')) + '</h2><p class="lead">' + h(t('svc_lead')) + '</p></div></div><div class="svc-list">' +
    (D.services || []).map(function (s) {
      return '<div class="svc rv" data-svc="' + h(s.id) + '"><button class="svc-btn" type="button" aria-expanded="false"><h3>' + h(f(s.title)) + '</h3><span class="dur">' + h(f(s.duration)) + '<span class="tog" aria-hidden="true">+</span></span><p class="sum">' + h(f(s.summary)) + '</p></button>' +
        '<div class="svc-body"><div><div class="in"><ul>' + fl(s.items).map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul><div><a class="btn btn-ink btn-sm" href="/#book" data-link data-topic="' + h(s.id) + '">' + h(t('book_this')) + '</a></div></div></div></div></div>';
    }).join('') + '</div></div></section>' +
  '<section class="sec white" id="process"><div class="wrap"><div class="sec-head rv"><div><h2>' + h(t('proc_h')) + '</h2></div></div><div class="steps">' +
    (D.steps || []).map(function (s, i) { return '<div class="step rv rv-d' + Math.min(i, 3) + '"><h3>' + h(f(s.t)) + '</h3><p>' + h(f(s.d)) + '</p></div>'; }).join('') + '</div></div></section>' +
  calcSection() +
  '<section class="sec" id="faq"><div class="wrap"><div class="sec-head rv"><div><h2>' + h(t('faq_h')) + '</h2></div></div><div class="faq">' +
    (D.faqs || []).map(function (x) { return '<details class="rv"><summary>' + h(f(x.q)) + '</summary><p>' + h(f(x.a)) + '</p></details>'; }).join('') + '</div></div></section>' +
  '<section class="sec book" id="book"><div class="wrap book-grid"><div class="rv"><h2>' + h(t('book_h')) + '</h2><p class="lead">' + h(t('book_lead')) + '</p>' +
    '<ul class="points"><li>' + h(t('bp1')) + '</li><li>' + h(t('bp2')) + '</li><li>' + h(t('bp3')) + '</li></ul><div class="clinks">' + contactLinks() + '</div></div>' +
    '<div class="booker rv rv-d1" id="booker"></div></div></section>';
}
function stat(n, k, raw) { return '<div class="stat"><b data-count="' + n + '"' + (raw ? ' data-raw="1"' : '') + '>' + (raw ? n : nf(n)) + '</b><span>' + h(t(k)) + '</span></div>'; }
function trybox(p, small) {
  var d = p.demo || {};
  if (!d.url) return '';
  var rows = '', du = f(d.user), dp = f(d.pass);
  if (du) rows += '<div class="tb-row"><span>' + h(t('try_user')) + '</span>' + cred(du) + '</div>';
  if (dp) rows += '<div class="tb-row"><span>' + h(t('try_pass')) + '</span>' + cred(dp) + '</div>';
  if (!rows) rows = '<div class="tb-row"><span>' + h(f(d.note) || '') + '</span><a class="linkbtn" target="_blank" rel="noopener" href="' + h(wa(t('wa_demo').replace('{p}', f(p.name)))) + '">' + h(t('try_req')) + '</a></div>';
  return '<div class="trybox"><div class="tb-h"><span class="dot"></span>' + h(t('try_title')) + '</div>' + rows + '</div>';
}
function cred(v) { return '<span class="cred"><span class="mono">' + h(v) + '</span><button type="button" data-copy="' + h(v) + '">' + h(t('copy')) + '</button></span>'; }
function mediaHTML(p) {
  var v = (p.videos || []).filter(function (x) { return x.src && !/youtu|drive\.google/.test(x.src); })[0];
  var c = cover(p);
  if (v) return '<video muted loop playsinline preload="metadata" data-auto ' + (v.poster ? 'poster="' + u(v.poster) + '"' : '') + ' src="' + u(v.src) + '#t=1"></video><span class="tag-play">' + h(t('video')) + '</span>';
  if (c) return '<img loading="lazy" alt="" src="' + u(c) + '">';
  return '<span class="typo"><ul>' + fl(p.modules).slice(0, 5).map(function (m) { return '<li>' + h(m) + '</li>'; }).join('') + '</ul><small>' + h(f(p.client)) + '</small></span>';
}
function featHTML(p) {
  return '<article class="feat rv" style="--acc:' + acc(p) + '"><a class="feat-media" href="/p/' + h(p.slug) + '" data-link aria-label="' + h(f(p.name)) + '">' + mediaHTML(p) + '</a>' +
    '<div><div class="client">' + h(f(p.client)) + '</div><h3>' + h(f(p.name)) + '</h3><p class="sum">' + h(f(p.summary)) + '</p>' +
    '<ul class="outs">' + fl(p.outcomes).slice(0, 3).map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul>' + trybox(p) +
    '<div class="ctas"><a class="btn btn-ink" href="/p/' + h(p.slug) + '" data-link>' + h(t('details')) + ' <span class="arw">←</span></a>' +
    (hasDemo(p) ? '<a class="btn btn-ghost" target="_blank" rel="noopener" href="' + u(p.demo.url) + '">' + h(t('try_open')) + '</a>' : '') + '</div></div></article>';
}
function renderIndex() {
  var P = projects();
  var counts = {}; P.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
  $('#cats').innerHTML = ['all'].concat(D.cats.map(function (c) { return c.id; }).filter(function (id) { return counts[id]; })).map(function (id) {
    var c = D.cats.filter(function (x) { return x.id === id; })[0];
    return '<button class="chip" type="button" data-cat="' + id + '" aria-pressed="' + (S.cat === id) + '">' + h(id === 'all' ? t('all') : f(c.name)) + '<span class="n num">' + nf(id === 'all' ? P.length : counts[id]) + '</span></button>';
  }).join('');
  var q = S.q.trim().toLowerCase();
  var list = P.filter(function (p) {
    if (S.cat !== 'all' && p.cat !== S.cat) return false;
    if (!q) return true;
    var hay = [f(p.name), f(p.client), f(p.summary), fl(p.modules).join(' '), p.name.ar, p.name.en, p.client.ar, p.client.en].join(' ').toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  });
  var box = $('#plist');
  var first = {}; $$('.prow', box).forEach(function (e) { first[e.getAttribute('data-slug')] = e.getBoundingClientRect(); });
  box.innerHTML = list.length ? list.map(function (p) {
    return '<a class="prow" href="/p/' + h(p.slug) + '" data-link data-slug="' + h(p.slug) + '" style="--acc:' + acc(p) + '"><span class="bar"></span><h4>' + h(f(p.name)) + '</h4><span class="go" aria-hidden="true">←</span>' +
      '<span class="meta">' + stTag(p) + '<span>' + h(f(p.client)) + '</span><span>' + h(t('pf_' + p.platform)) + '</span>' + ((p.videos || []).length ? '<span>' + h(t('video')) + '</span>' : '') + '</span></a>';
  }).join('') : '<p class="empty">' + h(t('none')) + '</p>';
  if (!RM) $$('.prow', box).forEach(function (e, i) {
    var r0 = first[e.getAttribute('data-slug')], r1 = e.getBoundingClientRect();
    if (r0) { var dx = r0.left - r1.left, dy = r0.top - r1.top; if (dx || dy) { e.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; e.style.transition = 'none'; requestAnimationFrame(function () { e.style.transition = 'transform .45s cubic-bezier(.2,.7,.2,1)'; e.style.transform = ''; }); } }
    else { e.style.opacity = '0'; e.style.transform = 'translateY(10px)'; setTimeout(function () { e.style.transition = 'opacity .4s, transform .4s'; e.style.opacity = '1'; e.style.transform = ''; }, 20 + i * 25); }
  });
}

/* ------------------------------------------------------------------ videos */
function allVideos() {
  var out = [];
  projects().forEach(function (p) { (p.videos || []).forEach(function (v, i) { if (v.src) out.push({ p: p, v: v, id: p.slug + ':' + i }); }); });
  return out;
}
function videosSection() {
  if (!allVideos().length) return '';
  return '<section class="sec dark" id="videos"><div class="wrap"><div class="sec-head rv"><div><h2>' + h(t('vid_h')) + '</h2><p class="lead">' + h(t('vid_lead')) + '</p></div><div class="chips" id="vlangs" role="group"></div></div><div class="vgrid" id="vgrid"></div></div></section>';
}
function ytId(s) { var m = String(s || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/); return m ? m[1] : ''; }
function renderVideos() {
  var g = $('#vgrid'); if (!g) return;
  var all = allVideos();
  var has = { ar: all.some(function (x) { return x.v.lang === 'ar' || x.v.lang === 'both'; }), en: all.some(function (x) { return x.v.lang === 'en' || x.v.lang === 'both'; }) };
  if (!S.vlang) S.vlang = has[L] ? L : 'all';
  $('#vlangs').innerHTML = ['ar', 'en', 'all'].filter(function (k) { return k === 'all' || has[k]; }).map(function (k) { return '<button class="chip" type="button" data-vlang="' + k + '" aria-pressed="' + (S.vlang === k) + '">' + h(t('v_' + k)) + '</button>'; }).join('');
  var list = all.filter(function (x) { return S.vlang === 'all' || x.v.lang === S.vlang || x.v.lang === 'both'; });
  g.classList.toggle('one', list.length === 1);
  g.innerHTML = list.length ? list.map(vtile).join('') : '<p class="empty">' + h(t('no_vids')) + '</p>';
  bindTiles(g);
}
function vtile(x) {
  var p = x.p, v = x.v, yt = ytId(v.src), th;
  if (v.poster) th = '<img loading="lazy" alt="" src="' + u(v.poster) + '">';
  else if (yt) th = '<img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + h(yt) + '/hqdefault.jpg">';
  else if (!/drive\.google/.test(v.src)) th = '<video data-tile muted loop playsinline preload="metadata" src="' + u(v.src) + '#t=1"></video>';
  else th = '';
  return '<button class="vtile" type="button" data-video="' + h(x.id) + '" style="--acc:' + acc(p) + '"><span class="vthumb">' + th + '<span class="vlang">' + h(v.lang === 'en' ? 'English' : v.lang === 'ar' ? 'عربي' : 'AR · EN') + '</span><span class="vdur num"></span><span class="vplay">' + h(t('play')) + '</span></span>' +
    '<span class="vmeta"><b>' + h(f(v.title) || f(p.name)) + '</b><span>' + h(f(p.name)) + '</span></span></button>';
}
var canHover = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
function bindTiles(root) {
  $$('video[data-tile]', root).forEach(function (vd) {
    vd.muted = true;
    vd.addEventListener('loadedmetadata', function () { var d = Math.round(vd.duration || 0); if (!d || !isFinite(d)) return; var b = vd.parentNode.querySelector('.vdur'); if (b) b.textContent = Math.floor(d / 60) + ':' + ('0' + d % 60).slice(-2); });
    if (canHover) { var tl = vd.closest('.vtile'); tl.addEventListener('mouseenter', function () { var pr = vd.play(); if (pr && pr.catch) pr.catch(function () {}); }); tl.addEventListener('mouseleave', function () { vd.pause(); }); }
    else if (vidObs) vidObs.observe(vd);
  });
}
function embed(src) {
  var yt = ytId(src); if (yt) return 'https://www.youtube-nocookie.com/embed/' + yt + '?rel=0&autoplay=1&playsinline=1';
  var dr = String(src).match(/drive\.google\.com\/file\/d\/([\w-]+)/); if (dr) return 'https://drive.google.com/file/d/' + dr[1] + '/preview';
  return '';
}
function playerHTML(v, auto) {
  var e = embed(v.src);
  if (e) return '<div class="player"><iframe src="' + h(e) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="' + h(f(v.title)) + '"></iframe></div>';
  return '<div class="player"><video controls playsinline ' + (auto ? 'autoplay ' : '') + 'preload="metadata" ' + (v.poster ? 'poster="' + u(v.poster) + '" ' : '') + 'src="' + u(v.src) + '"></video></div>';
}
function openVideo(id) {
  var x = allVideos().filter(function (y) { return y.id === id; })[0]; if (!x) return;
  openSheet(playerHTML(x.v, true) + '<div style="color:#fff;margin-top:12px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><b>' + h(f(x.v.title) || f(x.p.name)) + '</b><a class="btn btn-gold btn-sm" href="/p/' + h(x.p.slug) + '" data-link data-close>' + h(t('details')) + '</a></div>');
  track('video', id);
}

/* ------------------------------------------------------------------ calculator */
var SAL = { AED: 7000, EGP: 12000, SAR: 7000, USD: 1800 };
function calcSection() {
  return '<section class="sec calc" id="calc"><div class="wrap calc-grid"><div class="rv"><h2>' + h(t('calc_h')) + '</h2><p class="lead">' + h(t('calc_lead')) + '</p><div style="margin-top:30px">' +
    '<label class="field"><span><span>' + h(t('calc_emp')) + '</span><output id="oE" class="num"></output></span><input type="range" id="cE" min="1" max="60" value="6"></label>' +
    '<label class="field"><span><span>' + h(t('calc_hrs')) + '</span><output id="oH" class="num"></output></span><input type="range" id="cH" min="0.5" max="6" step="0.5" value="2"></label>' +
    '<div class="field"><span>' + h(t('calc_sal')) + '</span><div class="row2"><input class="inp num" id="cS" type="number" inputmode="numeric" min="0" step="500" aria-label="salary"><select class="inp" id="cC" aria-label="currency"><option>AED</option><option>EGP</option><option>SAR</option><option>USD</option></select></div></div></div></div>' +
    '<div class="calc-out rv rv-d1" aria-live="polite"><div class="big" id="rH"></div><div class="lbl">' + h(t('calc_out')) + '</div><dl><dt>' + h(t('calc_m')) + '</dt><dd id="rM"></dd><dt>' + h(t('calc_y')) + '</dt><dd id="rY"></dd><dt class="save">' + h(t('calc_s')) + '</dt><dd class="save" id="rS"></dd></dl>' +
    '<p class="note">' + h(t('calc_note')) + '</p><a class="btn btn-gold" href="/#book" data-link id="calcBook">' + h(t('calc_cta')) + '</a></div></div></section>';
}
function calc(first) {
  var cur = $('#cC').value; if (first || !$('#cS').value) $('#cS').value = SAL[cur];
  var e = +$('#cE').value, hr = +$('#cH').value, sal = Math.max(0, +$('#cS').value || 0);
  var mh = e * hr * 22, mc = mh * sal / 176;
  $('#oE').textContent = nf(e) + ' ' + t('u_emp'); $('#oH').textContent = nf(hr, { maximumFractionDigits: 1 }) + ' ' + t('u_hrs');
  $('#rH').textContent = nf(mh); $('#rM').textContent = nf(mc) + ' ' + cur; $('#rY').textContent = nf(mc * 12) + ' ' + cur; $('#rS').textContent = nf(mc * 6) + ' ' + cur + ' ' + t('per_year');
  S.calcNote = t('calc_msg').replace('{e}', e).replace('{h}', hr).replace('{m}', Math.round(mh));
}

/* ------------------------------------------------------------------ booking */
function zonedToUtc(y, m, d, hh, mm, tz) {
  var guess = Date.UTC(y, m - 1, d, hh, mm);
  var off = tzOff(guess, tz), utc = guess - off;
  var off2 = tzOff(utc, tz); if (off2 !== off) utc = guess - off2;
  return utc;
}
function tzOff(ms, tz) {
  var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(ms));
  var g = {}; p.forEach(function (x) { g[x.type] = x.value; });
  return Date.UTC(+g.year, +g.month - 1, +g.day, +g.hour % 24, +g.minute, +g.second) - Math.floor(ms / 1000) * 1000;
}
function buildSlots(taken) {
  var b = D.booking || {}, tz = b.timezone || 'Asia/Dubai', step = b.minutes || 30, days = b.days || 14;
  var now = Date.now(), earliest = now + (b.notice_hours || 12) * 36e5;
  var todayParts = new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(new Date()).split('-').map(Number);
  var tk = {}; (taken || []).forEach(function (x) { tk[new Date(x).getTime()] = 1; });
  var out = [];
  for (var i = 0; i < days; i++) {
    var dt = new Date(Date.UTC(todayParts[0], todayParts[1] - 1, todayParts[2] + i));
    var y = dt.getUTCFullYear(), m = dt.getUTCMonth() + 1, d = dt.getUTCDate(), wd = dt.getUTCDay();
    var key = y + '-' + ('0' + m).slice(-2) + '-' + ('0' + d).slice(-2);
    var ranges = (b.hours || {})[wd] || [], sl = [];
    if ((b.off || []).indexOf(key) === -1) ranges.forEach(function (r) {
      for (var mi = r[0] * 60; mi + step <= r[1] * 60; mi += step) {
        var at = zonedToUtc(y, m, d, Math.floor(mi / 60), mi % 60, tz);
        if (at >= earliest && !tk[at]) sl.push({ at: new Date(at).toISOString(), min: step });
      }
    });
    out.push({ date: key, slots: sl });
  }
  return out;
}
function loadSlots() {
  if (S.slots) return renderBooker();
  var from = new Date().toISOString(), to = new Date(Date.now() + 40 * 864e5).toISOString();
  (online ? sbRpc('taken_slots', { p_from: from, p_to: to }).catch(function () { return []; }) : Promise.resolve([])).then(function (r) {
    S.slots = buildSlots((r || []).map(function (x) { return typeof x === 'string' ? x : (x.taken_slots || x.starts_at); }));
    var firstDay = S.slots.filter(function (d) { return d.slots.length; })[0]; S.day = S.day || (firstDay && firstDay.date);
    renderBooker();
  });
}
function vTz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return ''; } }
function fT(iso) { return new Intl.DateTimeFormat(L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date(iso)); }
function fFull(iso) { return new Intl.DateTimeFormat(L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }).format(new Date(iso)); }
function renderBooker() {
  var el = $('#booker'); if (!el) return;
  if (S.step === 'done') return renderDone();
  if (!S.slots) { el.innerHTML = '<h3>' + h(t('pick')) + '</h3><p class="loading">' + h(t('loading')) + '</p>'; return; }
  if (S.step === 'form' && S.slot) return renderForm();
  var days = S.slots, cur = days.filter(function (d) { return d.date === S.day; })[0] || days[0];
  var lc = L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';
  var fw = new Intl.DateTimeFormat(lc, { weekday: 'short', timeZone: 'UTC' }), fd = new Intl.DateTimeFormat(lc, { day: 'numeric', timeZone: 'UTC' }), fm = new Intl.DateTimeFormat(lc, { month: 'short', timeZone: 'UTC' });
  el.innerHTML = '<h3>' + h(t('pick')) + '</h3><p class="tz">' + h(t('your_tz')) + ' (' + h(vTz()) + ')</p><div class="days" role="group">' + days.map(function (d) {
    var dt = new Date(d.date + 'T12:00:00Z');
    return '<button type="button" class="day" data-day="' + d.date + '" aria-pressed="' + (d.date === cur.date) + '"' + (d.slots.length ? '' : ' disabled') + '><span>' + h(fw.format(dt)) + '</span><b class="num">' + h(fd.format(dt)) + '</b><span>' + h(fm.format(dt)) + '</span></button>';
  }).join('') + '</div>' + (cur.slots.length ? '<div class="slots">' + cur.slots.map(function (s) { return '<button type="button" class="slot" data-slot="' + s.at + '" data-min="' + s.min + '">' + h(fT(s.at)) + '</button>'; }).join('') + '</div>' : '<p class="loading">' + h(t('no_slots')) + '</p>');
}
function renderForm() {
  var el = $('#booker');
  el.innerHTML = '<div class="picked"><span>' + h(fFull(S.slot.at)) + '</span><button class="linkbtn" type="button" data-back>' + h(t('change')) + '</button></div><form id="bf" novalidate><div class="fgrid">' +
    '<label><span class="lab">' + h(t('f_name')) + '</span><input class="inp" name="name" required autocomplete="name"></label>' +
    '<label><span class="lab">' + h(t('f_phone')) + '</span><input class="inp" name="phone" type="tel" dir="ltr" autocomplete="tel"></label>' +
    '<label><span class="lab">' + h(t('f_email')) + '</span><input class="inp" name="email" type="email" dir="ltr" autocomplete="email"></label>' +
    '<label><span class="lab">' + h(t('f_company')) + '</span><input class="inp" name="company" autocomplete="organization"></label>' +
    '<label class="full"><span class="lab">' + h(t('f_topic')) + '</span><select class="inp" name="topic">' + (D.services || []).map(function (s) { return '<option value="' + h(s.id) + '"' + (S.topic === s.id ? ' selected' : '') + '>' + h(f(s.title)) + '</option>'; }).join('') +
      '<option value=""' + (!S.topic ? ' selected' : '') + '>' + h(t('topic_other')) + '</option></select></label>' +
    '<label class="full"><span class="lab">' + h(t('f_notes')) + '</span><textarea class="inp" name="notes">' + h(S.calcUsed ? S.calcNote : (S.notePre || '')) + '</textarea></label>' +
    '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"></div><p class="err" id="be" hidden></p>' +
    '<button class="btn btn-gold" type="submit" style="width:100%;margin-top:16px">' + h(online ? t('confirm') : t('send_wa')) + '</button></form>';
  $('[name=name]', el).focus();
}
function renderDone() {
  var r = S.result || {}, st = new Date(r.at), en = new Date(st.getTime() + (r.min || 30) * 6e4);
  var z = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
  var g = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent((L === 'ar' ? 'مكالمة مع ' : 'Call with ') + f(D.profile.name)) + '&dates=' + z(st) + '/' + z(en);
  $('#booker').innerHTML = '<div class="done"><h3>' + h(t('done_h')) + '</h3><p style="font-weight:600;margin-bottom:10px">' + h(fFull(r.at)) + '</p><p>' + h(t('done_p')) + '</p><div class="ctas" style="margin-top:16px">' +
    '<a class="btn btn-ink" target="_blank" rel="noopener" href="' + h(r.wa) + '">' + h(t('wa_confirm')) + '</a><a class="btn btn-ghost" target="_blank" rel="noopener" href="' + h(g) + '">' + h(t('add_cal')) + '</a></div>' +
    '<p style="margin-top:18px"><button class="linkbtn" type="button" data-again>' + h(t('again')) + '</button></p></div>';
}
function submitBooking(fm) {
  var v = function (n) { return (fm.elements[n] && fm.elements[n].value || '').trim(); };
  var er = $('#be'), b = $('button[type=submit]', fm);
  if (v('website')) return;
  if (!v('name') || (!v('phone') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')))) { er.textContent = t('e_req'); er.hidden = false; return; }
  var sel = fm.elements.topic, topic = sel.options[sel.selectedIndex].text;
  var msg = t('wa_book').replace('{d}', fFull(S.slot.at)).replace('{n}', v('name')).replace('{c}', v('company') || '-').replace('{t}', topic).replace('{x}', v('notes'));
  var waUrl = wa(msg);
  if (!online) { window.open(waUrl, '_blank', 'noopener'); S.result = { at: S.slot.at, min: S.slot.min, wa: waUrl }; S.step = 'done'; renderBooker(); track('book', 'wa'); return; }
  b.disabled = true; b.textContent = t('sending'); er.hidden = true;
  sbRpc('book_call', { p: { name: v('name'), phone: v('phone'), email: v('email'), company: v('company'), topic: topic, service_id: v('topic'), notes: v('notes'), starts_at: S.slot.at, minutes: S.slot.min, visitor_tz: vTz(), lang: L } })
    .then(function () { S.result = { at: S.slot.at, min: S.slot.min, wa: waUrl }; S.step = 'done'; S.slots = null; renderBooker(); })
    .catch(function (x) {
      var m = String(x && x.message || x); b.disabled = false; b.textContent = t('confirm');
      er.innerHTML = h(/taken|duplicate|23505/i.test(m) ? t('e_taken') : t('e_fail')) + ' <a class="linkbtn" target="_blank" rel="noopener" href="' + h(waUrl) + '">WhatsApp</a>'; er.hidden = false;
      if (/taken|duplicate|23505/i.test(m)) { S.slots = null; setTimeout(function () { S.step = 'pick'; loadSlots(); }, 1400); }
    });
}

/* ------------------------------------------------------------------ project page */
function projectHTML(p) {
  var P = projects(), i = P.indexOf(p), prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
  var d = p.demo || {}, vids = (p.videos || []).filter(function (v) { return v.src; });
  var vl = vids.some(function (v) { return v.lang === L || v.lang === 'both'; }) ? L : (vids[0] && vids[0].lang);
  var shots = shotsOf(p);
  var demo = '';
  if (d.url) {
    demo = '<aside class="demo rv rv-d1"><h3><span class="dot"></span>' + h(t('try_title')) + '</h3><div class="row"><span>' + h(t('try_link')) + '</span><span class="cred"><span class="mono">' + h(d.url.replace(/^https?:\/\//, '')) + '</span></span>' +
      (f(d.user) ? '<span>' + h(t('try_user')) + '</span>' + cred(f(d.user)) : '') + (f(d.pass) ? '<span>' + h(t('try_pass')) + '</span>' + cred(f(d.pass)) : '') + '</div>' +
      '<a class="btn btn-gold" target="_blank" rel="noopener" href="' + u(d.url) + '">' + h(t('try_open')) + '</a>' +
      (!f(d.user) ? '<p class="hint">' + h(f(d.note) || '') + ' <a class="linkbtn" style="color:#fff" target="_blank" rel="noopener" href="' + h(wa(t('wa_demo').replace('{p}', f(p.name)))) + '">' + h(t('try_req')) + '</a></p>' : '') + '</aside>';
  } else {
    demo = '<aside class="demo rv rv-d1"><h3>' + h(t('p_like')) + '</h3><p style="opacity:.85;margin-bottom:14px">' + h(t('bp3')) + '</p><a class="btn btn-gold" href="/#book" data-link>' + h(t('cta_book')) + '</a></aside>';
  }
  var related = P.filter(function (x) { return x.cat === p.cat && x !== p; }).slice(0, 4);
  return '<article style="--acc:' + acc(p) + '"><header class="ph"><div class="wrap"><a class="crumb" href="/#work" data-link><span class="arw">→</span> ' + h(t('p_back')) + '</a>' +
    '<div class="ph-grid"><div class="rv"><h1>' + h(f(p.name)) + '</h1><p class="client">' + h(f(p.client)) + '</p><p class="sum">' + h(f(p.summary)) + '</p>' +
    '<div class="tags">' + stTag(p) + '<span class="tag">' + h(t('pf_' + p.platform)) + '</span>' + (p.year ? '<span class="tag num">' + h(p.year) + '</span>' : '') + '<span class="tag">' + h(f((D.cats.filter(function (c) { return c.id === p.cat; })[0] || {}).name)) + '</span></div>' +
    '<div class="ctas"><a class="btn btn-ghost-l" href="/#book" data-link>' + h(t('p_like')) + '</a></div></div>' + demo + '</div></div></header>' +
    '<div class="pbody"><div class="wrap">' +
    (vids.length ? '<section class="pblock rv"><h2>' + h(t('p_video')) + '</h2>' + (vids.length > 1 || vids[0].lang ? '<div class="chips vtabs">' + vids.map(function (v, k) { return '<button class="chip" type="button" data-pv="' + k + '" aria-pressed="' + (v.lang === vl && vids.indexOf(v) === vids.map(function (y) { return y.lang; }).indexOf(vl)) + '">' + h(v.lang === 'en' ? 'English' : v.lang === 'ar' ? 'عربي' : f(v.title)) + '</button>'; }).join('') + '</div>' : '') +
      '<div id="pplayer">' + playerHTML(vids.filter(function (v) { return v.lang === vl; })[0] || vids[0], false) + '</div></section>' : '') +
    (shots.length ? '<section class="pblock rv"><h2>' + h(t('p_shots')) + '</h2>' + ['desk', 'phone'].map(function (kd) { var row = shots.map(function (s, k) { return [s, k]; }).filter(function (x) { return (x[0].kind === 'phone' ? 'phone' : 'desk') === kd; }); return row.length ? '<div class="shots ' + kd + 's">' + row.map(function (x) { var s = x[0], k = x[1]; return '<button class="shot ' + kd + '" type="button" data-shot="' + k + '"><img loading="lazy" alt="' + h(f(s.cap)) + '" src="' + u(s.src) + '">' + (f(s.cap) ? '<span>' + h(f(s.cap)) + '</span>' : '') + '</button>'; }).join('') + '</div>' : ''; }).join('') + '</section>' : '') +
    '<section class="pblock story rv"><div><h3>' + h(t('p_problem')) + '</h3><p>' + h(f(p.problem)) + '</p></div><div><h3>' + h(t('p_solution')) + '</h3><p>' + h(f(p.solution)) + '</p></div></section>' +
    (fl(p.outcomes).length ? '<section class="pblock rv"><h2>' + h(t('p_outcomes')) + '</h2><ul class="outs">' + fl(p.outcomes).map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul></section>' : '') +
    '<section class="pblock rv"><h2>' + h(t('p_modules')) + '</h2><ul class="mods">' + fl(p.modules).map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul></section>' +
    (related.length ? '<section class="pblock rv"><h2>' + h(t('p_related')) + '</h2><div class="plist">' + related.map(function (x) { return '<a class="prow" href="/p/' + h(x.slug) + '" data-link style="--acc:' + acc(x) + '"><span class="bar"></span><h4>' + h(f(x.name)) + '</h4><span class="go" aria-hidden="true">←</span><span class="meta">' + stTag(x) + '<span>' + h(f(x.client)) + '</span></span></a>'; }).join('') + '</div></section>' : '') +
    '<nav class="pnav"><a href="/p/' + h(prev.slug) + '" data-link><small>' + h(t('p_prev')) + '</small><b>' + h(f(prev.name)) + '</b></a><a href="/p/' + h(next.slug) + '" data-link><small>' + h(t('p_next')) + '</small><b>' + h(f(next.name)) + '</b></a></nav>' +
    '</div></div></article>';
}

/* ------------------------------------------------------------------ router */
var vidObs = 'IntersectionObserver' in window ? new IntersectionObserver(function (en) {
  en.forEach(function (e) { var v = e.target; if (e.isIntersecting && e.intersectionRatio > .45) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); });
}, { threshold: [0, .45, .8] }) : null;
var revObs = 'IntersectionObserver' in window && !RM ? new IntersectionObserver(function (en, o) {
  en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px' }) : null;
function afterRender() {
  $$('.rv').forEach(function (e) { if (revObs) revObs.observe(e); else e.classList.add('in'); });
  $$('video[data-auto]').forEach(function (v) { v.muted = true; if (vidObs) vidObs.observe(v); });
  $$('[data-count]').forEach(countUp);
}
function countUp(el) {
  if (RM || el.getAttribute('data-raw')) return;
  var n = +el.getAttribute('data-count'), t0 = null; el.textContent = nf(0);
  var go = function (ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 1100); el.textContent = nf(Math.round(n * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(go); };
  setTimeout(function () { requestAnimationFrame(go); }, 600);
}
var route = '';
var HM = !!window.HASHMODE;
function curPath() {
  if (!HM) return location.pathname.replace(/\/+$/, '') || '/';
  var m = location.hash.match(/^#p-([\w-]+)$/); return m ? '/p/' + m[1] : '/';
}
function render(opts) {
  opts = opts || {};
  var path = curPath();
  var m = path.match(/^\/p\/([\w-]+)$/), main = $('#main');
  var doIt = function () {
    shell();
    if (m) {
      var p = bySlug(m[1]);
      main.innerHTML = p ? projectHTML(p) : '<section class="sec"><div class="wrap"><h2>' + h(t('not_found')) + '</h2><p style="margin-top:16px"><a class="btn btn-ink" href="/" data-link>' + h(t('p_back')) + '</a></p></div></section>';
      $('#top').classList.add('dark');
      if (p) { document.title = f(p.name) + ' | ' + f(D.profile.name); track('project', p.slug); }
    } else {
      main.innerHTML = homeHTML(); $('#top').classList.remove('dark');
      renderIndex(); renderVideos(); if ($('#cS')) calc(true); S.slots = S.slots || null; renderBooker();
      var bk = $('#book'); if (bk && 'IntersectionObserver' in window) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { loadSlots(); o.disconnect(); } }, { rootMargin: '500px 0px' }).observe(bk); else loadSlots();
    }
    afterRender(); clock(); onScroll();
    var hash = HM ? (opts.anchor || '') : location.hash.slice(1);
    if (hash && $('#' + hash)) setTimeout(function () { $('#' + hash).scrollIntoView({ behavior: opts.smooth && !RM ? 'smooth' : 'auto' }); }, opts.smooth ? 30 : 60);
    else if (!opts.keepScroll) window.scrollTo(0, 0);
    route = path;
  };
  if (opts.transition && document.startViewTransition && !RM) document.startViewTransition(doIt); else doIt();
}
function go(href, smooth) {
  if (HM) {
    var mm = href.match(/^\/p\/([\w-]+)/), an = (href.split('#')[1] || '');
    if (mm) { location.hash = 'p-' + mm[1]; return; }
    if (curPath() === '/') { var el0 = an && $('#' + an); if (el0) el0.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); else window.scrollTo(0, 0); return; }
    HM_ANCHOR = an; location.hash = ''; return;
  }
  var a = new URL(href, location.href);
  if (a.origin !== location.origin) { location.href = href; return; }
  var samePath = (a.pathname.replace(/\/+$/, '') || '/') === (location.pathname.replace(/\/+$/, '') || '/');
  if (samePath && a.hash) {
    history.pushState(null, '', a.pathname + a.search + a.hash);
    var el = $(a.hash); if (el) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    return;
  }
  history.pushState(null, '', a.pathname + a.search + a.hash);
  render({ transition: true, smooth: true });
}
var HM_ANCHOR = '';
addEventListener('popstate', function () { if (!HM) render({ keepScroll: false }); });
if (HM) addEventListener('hashchange', function () { if (/^#p-/.test(location.hash) || !location.hash) { var an = HM_ANCHOR; HM_ANCHOR = ''; render({ transition: true, smooth: !!an, anchor: an }); } });

/* ------------------------------------------------------------------ events */
document.addEventListener('click', function (e) {
  var a;
  if ((a = e.target.closest('[data-copy]'))) { var v = a.getAttribute('data-copy'); (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(function () { toast(t('copied')); }, function () { prompt('', v); }); return; }
  if ((a = e.target.closest('[data-video]'))) { openVideo(a.getAttribute('data-video')); return; }
  if ((a = e.target.closest('[data-cat]'))) { S.cat = a.getAttribute('data-cat'); renderIndex(); return; }
  if ((a = e.target.closest('[data-vlang]'))) { S.vlang = a.getAttribute('data-vlang'); renderVideos(); return; }
  if ((a = e.target.closest('[data-pv]'))) {
    var p = bySlug(curPath().split('/').pop()), vids = (p.videos || []).filter(function (x) { return x.src; }), k = +a.getAttribute('data-pv');
    $$('[data-pv]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === a)); }); $('#pplayer').innerHTML = playerHTML(vids[k], true); track('video', p.slug + ':' + k); return;
  }
  if ((a = e.target.closest('[data-shot]'))) { var p2 = bySlug(curPath().split('/').pop()), s = shotsOf(p2)[+a.getAttribute('data-shot')]; openSheet('<img alt="" src="' + u(s.src) + '">'); return; }
  if ((a = e.target.closest('.svc-btn'))) { var bx = a.parentNode, op = !bx.classList.contains('open'); bx.classList.toggle('open', op); a.setAttribute('aria-expanded', String(op)); if (op) track('service', bx.getAttribute('data-svc')); return; }
  if ((a = e.target.closest('[data-day]'))) { S.day = a.getAttribute('data-day'); renderBooker(); return; }
  if ((a = e.target.closest('[data-slot]'))) { S.slot = { at: a.getAttribute('data-slot'), min: +a.getAttribute('data-min') }; S.step = 'form'; renderBooker(); return; }
  if ((a = e.target.closest('[data-back]'))) { S.step = 'pick'; renderBooker(); return; }
  if ((a = e.target.closest('[data-again]'))) { S.step = 'pick'; S.slot = null; loadSlots(); return; }
  if ((a = e.target.closest('a[data-link]'))) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (a.hasAttribute('data-topic')) S.topic = a.getAttribute('data-topic');
    if (a.id === 'calcBook') S.calcUsed = true;
    if (a.hasAttribute('data-close')) closeSheet();
    $('#nav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
    go(a.getAttribute('href'), true);
  }
});
document.addEventListener('input', function (e) {
  if (e.target.id === 'q') { S.q = e.target.value; clearTimeout(S.qt); S.qt = setTimeout(renderIndex, 120); }
  if (['cE', 'cH', 'cS', 'cC'].indexOf(e.target.id) > -1) { if (e.target.id === 'cC') $('#cS').value = SAL[e.target.value]; calc(); if (!S.calcUsed) { S.calcUsed = true; track('calc'); } }
});
document.addEventListener('submit', function (e) { if (e.target.id === 'bf') { e.preventDefault(); submitBooking(e.target); } });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
$('#langBtn').addEventListener('click', function () { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('pf_lang', L); } catch (x) {} S.vlang = null; S.slots = S.slots; render({ keepScroll: true, transition: true }); });
$('#menuBtn').addEventListener('click', function () { var n = $('#nav'), o = !n.classList.contains('open'); n.classList.toggle('open', o); this.setAttribute('aria-expanded', String(o)); });
$('#sheetClose').addEventListener('click', closeSheet);
$('#sheet').addEventListener('click', function (e) { if (e.target === this) closeSheet(); });
var lastFocus = null;
function openSheet(html) { lastFocus = document.activeElement; $('#sheetBody').innerHTML = html; $('#sheet').hidden = false; document.body.classList.add('lock'); $('#sheetClose').focus(); }
function closeSheet() { var s = $('#sheet'); if (s.hidden) return; $$('video', s).forEach(function (v) { v.pause(); }); s.hidden = true; $('#sheetBody').innerHTML = ''; document.body.classList.remove('lock'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }

/* scroll state */
function onScroll() {
  var hero = $('#hero'), past = hero ? hero.getBoundingClientRect().bottom < 64 : true;
  if (hero) $('#top').classList.toggle('dark', past);
  var bk = $('#book'), mb = $('#mbar'); mb.classList.toggle('show', past && (!bk || bk.getBoundingClientRect().top > innerHeight * .6));
}
addEventListener('scroll', onScroll, { passive: true });

/* board flaps + clock */
var fi = 0;
setInterval(function () {
  if (document.hidden || RM) return; fi++;
  $$('.flap b').forEach(function (b, i) {
    var mods; try { mods = JSON.parse(b.getAttribute('data-mods')); } catch (e) { mods = []; }
    if (mods.length < 2) return;
    setTimeout(function () { b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); setTimeout(function () { b.textContent = mods[(fi + i) % mods.length]; }, 255); }, i * 130);
  });
}, 3200);
function clock() { var c = $('#clock'); if (!c) return; try { c.textContent = t('clock') + ' ' + new Intl.DateTimeFormat(L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: (D.booking || {}).timezone || 'Asia/Dubai' }).format(new Date()); } catch (e) {} }
setInterval(clock, 30000);

/* boot */
var oldRender = render; render = function (o) { oldRender(o); clock(); onScroll(); };
render();
loadRemote().then(function (changed) { if (changed) render({ keepScroll: true }); });
track('page', location.pathname);
})();
