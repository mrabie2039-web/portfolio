(function () {
'use strict';
var CFG = window.CFG || {}, SITE = window.SITE;
var L = 'ar'; try { L = localStorage.getItem('adm_lang') || 'ar'; } catch (e) {}
var SES = null; try { SES = JSON.parse(sessionStorage.getItem('adm_ses') || 'null'); } catch (e) {}
var DB = {}, VIEW = 'overview';
var W = {
  ar: { title: 'لوحة التحكم', signin: 'دخول', email: 'الإيميل', pass: 'كلمة المرور', out: 'خروج', site: 'فتح الموقع', lang: 'English', notcfg: 'قاعدة البيانات لسه مش متوصلة. الموقع شغال بالمحتوى الجاهز، ولوحة التحكم هتشتغل أول ما الربط يتعمل.',
    overview: 'نظرة عامة', projects: 'المشاريع', profile: 'البيانات والتواصل', services: 'الخدمات', faqs: 'الأسئلة', booking: 'المواعيد', bookings: 'الحجوزات', messages: 'الرسائل', account: 'الحساب',
    add: 'إضافة', edit: 'تعديل', del: 'حذف', save: 'حفظ', saved: 'اتحفظ', deleted: 'اتحذف', close: 'إغلاق', confirm_del: 'متأكد من الحذف؟', published: 'منشور', hidden: 'مخفي', featured: 'يظهر في "جرّب بنفسك"',
    views30: 'زيارات آخر ٣٠ يوم', upcoming: 'مكالمات جاية', newmsg: 'رسائل جديدة', projviews: 'أكتر مشاريع اتفتحت', none: 'لسه مفيش حاجة.',
    basics: 'أساسي', texts: 'النصوص', lists: 'قوائم (عنصر في كل سطر)', demo: 'بيانات التجربة', videos: 'الفيديوهات', shots: 'صور من جوه النظام', upload: 'رفع', addvideo: 'إضافة فيديو', addshot: 'إضافة صورة',
    import: 'استيراد المحتوى الجاهز', imported: 'المحتوى اتنقل لقاعدة البيانات', newpass: 'كلمة مرور جديدة', changepw: 'تغيير كلمة المرور', ar: 'عربي', en: 'إنجليزي',
    st: 'الحالة', when: 'الميعاد', who: 'العميل', handled: 'تم الرد', mark: 'تم الرد', tz: 'المنطقة الزمنية', days: 'عدد الأيام المتاحة', minutes: 'مدة المكالمة (دقيقة)', notice: 'أقل وقت قبل الميعاد (ساعات)', off: 'أيام إجازة (تاريخ في كل سطر)', hours: 'ساعات كل يوم (مثال 11-18، وفاضي يعني إجازة)',
    wd: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] },
  en: { title: 'Admin', signin: 'Sign in', email: 'Email', pass: 'Password', out: 'Sign out', site: 'Open site', lang: 'العربية', notcfg: 'The database is not connected yet. The site runs on its built-in content; this panel works once it is connected.',
    overview: 'Overview', projects: 'Projects', profile: 'Profile and contact', services: 'Services', faqs: 'FAQ', booking: 'Availability', bookings: 'Bookings', messages: 'Messages', account: 'Account',
    add: 'Add', edit: 'Edit', del: 'Delete', save: 'Save', saved: 'Saved', deleted: 'Deleted', close: 'Close', confirm_del: 'Delete this?', published: 'Published', hidden: 'Hidden', featured: 'Show in "Try them"',
    views30: 'Visits, last 30 days', upcoming: 'Upcoming calls', newmsg: 'New messages', projviews: 'Most opened projects', none: 'Nothing yet.',
    basics: 'Basics', texts: 'Texts', lists: 'Lists (one item per line)', demo: 'Trial details', videos: 'Videos', shots: 'Screens', upload: 'Upload', addvideo: 'Add video', addshot: 'Add screen',
    import: 'Import built-in content', imported: 'Content moved to the database', newpass: 'New password', changepw: 'Change password', ar: 'Arabic', en: 'English',
    st: 'Status', when: 'When', who: 'Who', handled: 'Handled', mark: 'Mark handled', tz: 'Time zone', days: 'Days open for booking', minutes: 'Call length (minutes)', notice: 'Minimum notice (hours)', off: 'Days off (one date per line)', hours: 'Hours per day (e.g. 11-18; empty means off)',
    wd: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] }
};
function t(k) { return W[L][k] != null ? W[L][k] : k; }
function h(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
function f(o) { return o == null ? '' : typeof o === 'string' ? o : (o[L] || o.ar || o.en || ''); }
function toast(m) { var e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 2200); }
var BASE = (CFG.url || '').replace(/\/$/, '');
function api(path, opt) {
  opt = opt || {};
  var hd = Object.assign({ apikey: CFG.key, Authorization: 'Bearer ' + (SES ? SES.access_token : CFG.key) }, opt.json !== false ? { 'Content-Type': 'application/json' } : {}, opt.headers || {});
  return fetch(BASE + path, { method: opt.method || 'GET', headers: hd, body: opt.body == null ? undefined : (opt.json === false ? opt.body : JSON.stringify(opt.body)) }).then(function (r) {
    return r.text().then(function (x) { var j = null; try { j = x ? JSON.parse(x) : null; } catch (e) {} if (r.status === 401 && SES) { return refresh().then(function () { return api(path, opt); }); } if (!r.ok) throw new Error((j && (j.message || j.msg || j.error_description || j.error)) || ('HTTP ' + r.status)); return j; });
  });
}
function refresh() {
  if (!SES || !SES.refresh_token || refresh.busy) { logout(); return Promise.reject(new Error('signed out')); }
  refresh.busy = true;
  return fetch(BASE + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: SES.refresh_token }) })
    .then(function (r) { return r.json().then(function (j) { refresh.busy = false; if (!r.ok) throw new Error('signed out'); setSes(j); }); })
    .catch(function (e) { refresh.busy = false; logout(); throw e; });
}
function setSes(j) { SES = j; try { sessionStorage.setItem('adm_ses', JSON.stringify(j)); } catch (e) {} }
function logout() { SES = null; try { sessionStorage.removeItem('adm_ses'); } catch (e) {} login(); }
function dir() { document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr'; }

/* ------------------------------------------------------------------ sign in */
function login(msg) {
  dir();
  if (!BASE) { $('#root').innerHTML = '<div class="login"><div class="card" style="max-width:520px"><h1>' + h(t('title')) + '</h1><p class="muted" style="margin-top:10px">' + h(t('notcfg')) + '</p><p style="margin-top:16px"><a class="btn btn-ink" href="/">' + h(t('site')) + '</a></p></div></div>'; return; }
  $('#root').innerHTML = '<div class="login"><form id="lf"><h1>' + h(t('title')) + '</h1><p class="muted" style="margin-bottom:18px">' + h(f(SITE.profile.name)) + '</p>' +
    '<label class="fl"><span>' + h(t('email')) + '</span><input class="inp" name="e" type="email" dir="ltr" autocomplete="username" required></label>' +
    '<label class="fl"><span>' + h(t('pass')) + '</span><input class="inp" name="p" type="password" autocomplete="current-password" required></label>' +
    (msg ? '<p class="err">' + h(msg) + '</p>' : '') + '<div class="ctas" style="margin-top:12px"><button class="btn btn-gold" type="submit">' + h(t('signin')) + '</button><button class="btn btn-ghost" type="button" id="ll">' + h(t('lang')) + '</button></div></form></div>';
  $('#ll').onclick = function () { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('adm_lang', L); } catch (e) {} login(); };
  $('#lf').onsubmit = function (e) {
    e.preventDefault(); var b = $('button[type=submit]', this); b.disabled = true;
    fetch(BASE + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: this.e.value.trim(), password: this.p.value }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error_description || j.msg || 'Wrong email or password'); setSes(j); return api('/rest/v1/rpc/is_admin', { method: 'POST', body: {} }); }); })
      .then(function (ok) { if (!ok) throw new Error(L === 'ar' ? 'الحساب ده مش أدمن.' : 'This account is not an admin.'); load(); })
      .catch(function (x) { SES = null; login(x.message); });
  };
}

/* ------------------------------------------------------------------ data */
function load() {
  return Promise.all([
    api('/rest/v1/settings?select=key,value'), api('/rest/v1/projects?select=*&order=sort.asc'), api('/rest/v1/services?select=*&order=sort.asc'), api('/rest/v1/faqs?select=*&order=sort.asc'),
    api('/rest/v1/bookings?select=*&order=starts_at.desc&limit=300'), api('/rest/v1/messages?select=*&order=created_at.desc&limit=300'),
    api('/rest/v1/views?select=kind,ref,created_at&created_at=gte.' + new Date(Date.now() - 30 * 864e5).toISOString() + '&limit=20000')
  ]).then(function (a) {
    DB = { settings: {}, projects: a[1], services: a[2], faqs: a[3], bookings: a[4], messages: a[5], views: a[6] };
    a[0].forEach(function (s) { DB.settings[s.key] = s.value; });
    shell();
  }).catch(function (e) { login(e.message); });
}
var NAV = ['overview', 'projects', 'profile', 'services', 'faqs', 'booking', 'bookings', 'messages', 'account'];
function shell() {
  dir();
  $('#root').innerHTML = '<header class="a-top"><div class="wrap"><b>' + h(t('title')) + '</b><nav class="a-tabs">' + NAV.map(function (n) { return '<button data-nav="' + n + '" aria-current="' + (VIEW === n) + '">' + h(t(n)) + '</button>'; }).join('') +
    '</nav><a class="pill-btn" href="/" target="_blank" rel="noopener" style="text-decoration:none">' + h(t('site')) + '</a><button class="pill-btn" id="lg">' + h(t('lang')) + '</button><button class="pill-btn" id="lo">' + h(t('out')) + '</button></div></header><main class="a-main"><div class="wrap" id="view"></div></main>';
  $('#lg').onclick = function () { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('adm_lang', L); } catch (e) {} shell(); };
  $('#lo').onclick = logout;
  $$('[data-nav]').forEach(function (b) { b.onclick = function () { VIEW = b.getAttribute('data-nav'); shell(); }; });
  (V[VIEW] || V.overview)($('#view'));
}
function reload() { return load(); }

/* ------------------------------------------------------------------ form helpers */
function inp(name, label, val, o) {
  o = o || {};
  var dirA = /_ar$/.test(name) ? ' dir="rtl"' : /_en$/.test(name) || o.ltr ? ' dir="ltr"' : '';
  if (o.type === 'bool') return '<label class="chk"><input type="checkbox" name="' + name + '"' + (val ? ' checked' : '') + '> ' + h(label) + '</label>';
  var c = o.area ? '<textarea class="inp" name="' + name + '"' + dirA + ' rows="' + (o.rows || 4) + '">' + h(val) + '</textarea>'
    : o.opts ? '<select class="inp" name="' + name + '">' + o.opts.map(function (x) { return '<option value="' + h(x[0]) + '"' + (x[0] === val ? ' selected' : '') + '>' + h(x[1]) + '</option>'; }).join('') + '</select>'
    : '<input class="inp" name="' + name + '" value="' + h(val) + '"' + dirA + (o.num ? ' type="number"' : '') + '>';
  if (o.upload) c = '<div class="up">' + c + '<button class="btn btn-ghost btn-sm" type="button" data-up="' + name + '" data-acc="' + (o.upload === 'video' ? 'video/*' : 'image/*') + '">' + h(t('upload')) + '</button></div><div class="prog" hidden><i></i></div>';
  return '<label class="fl' + (o.full ? ' full' : '') + '"><span>' + h(label) + (o.hint ? '<small>' + h(o.hint) + '</small>' : '') + '</span>' + c + '</label>';
}
function pair(name, label, obj, o) { obj = obj || {}; return inp(name + '_ar', label + ' (' + t('ar') + ')', Array.isArray(obj.ar) ? obj.ar.join('\n') : obj.ar, o) + inp(name + '_en', label + ' (' + t('en') + ')', Array.isArray(obj.en) ? obj.en.join('\n') : obj.en, o); }
function rd(form, name) { var e = form.elements[name]; if (!e) return undefined; return e.type === 'checkbox' ? e.checked : e.value; }
function rp(form, name, list) { var a = rd(form, name + '_ar') || '', e = rd(form, name + '_en') || ''; if (list) return { ar: lines(a), en: lines(e) }; return { ar: a.trim(), en: e.trim() }; }
function lines(s) { return String(s || '').split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
function drawer(title, body, onSave) {
  var d = document.createElement('div'); d.className = 'drawer';
  d.innerHTML = '<div class="drawer-in"><form id="df" novalidate><div class="drawer-h"><b>' + h(title) + '</b><div class="acts"><button class="btn btn-ghost btn-sm" type="button" data-x>' + h(t('close')) + '</button><button class="btn btn-gold btn-sm" type="submit">' + h(t('save')) + '</button></div></div><div class="drawer-b">' + body + '</div></form></div>';
  document.body.appendChild(d); document.body.classList.add('lock');
  var close = function () { d.remove(); document.body.classList.remove('lock'); };
  $('[data-x]', d).onclick = close; d.addEventListener('click', function (e) { if (e.target === d) close(); });
  bindUploads(d);
  $('#df', d).onsubmit = function (e) { e.preventDefault(); var b = $('button[type=submit]', d); b.disabled = true; Promise.resolve(onSave(this, d)).then(function () { toast(t('saved')); close(); reload(); }).catch(function (x) { b.disabled = false; toast(x.message); }); };
  return d;
}
function bindUploads(root) {
  $$('[data-up]', root).forEach(function (b) {
    b.onclick = function () {
      var name = b.getAttribute('data-up'), input = root.querySelector('[name="' + name + '"]'), bar = b.closest('label').querySelector('.prog'), fill = bar.querySelector('i');
      var pick = document.createElement('input'); pick.type = 'file'; pick.accept = b.getAttribute('data-acc');
      pick.onchange = function () {
        var file = pick.files[0]; if (!file) return;
        if (file.size > 50 * 1048576) { toast(L === 'ar' ? 'الملف أكبر من ٥٠ ميجا. ارفعه على يوتيوب وحط الرابط.' : 'File over 50 MB. Upload it to YouTube and paste the link.'); return; }
        var path = new Date().toISOString().slice(0, 7) + '/' + Math.random().toString(36).slice(2, 8) + '-' + file.name.toLowerCase().replace(/[^a-z0-9.\-_]+/g, '-');
        var x = new XMLHttpRequest(); x.open('POST', BASE + '/storage/v1/object/media/' + path);
        x.setRequestHeader('apikey', CFG.key); x.setRequestHeader('Authorization', 'Bearer ' + SES.access_token); x.setRequestHeader('x-upsert', 'true'); x.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
        bar.hidden = false; b.disabled = true;
        x.upload.onprogress = function (ev) { if (ev.lengthComputable) fill.style.width = Math.round(ev.loaded / ev.total * 100) + '%'; };
        x.onload = function () { b.disabled = false; if (x.status < 300) { input.value = BASE + '/storage/v1/object/public/media/' + path; toast(t('saved')); } else toast('Upload failed ' + x.status); setTimeout(function () { bar.hidden = true; }, 600); };
        x.onerror = function () { b.disabled = false; toast('Upload failed'); };
        x.send(file);
      };
      pick.click();
    };
  });
}

/* ------------------------------------------------------------------ views */
var V = {};
V.overview = function (el) {
  var days = [], max = 1, by = {}, pv = {};
  (DB.views || []).forEach(function (v) { var d = v.created_at.slice(0, 10); if (v.kind === 'page') by[d] = (by[d] || 0) + 1; if (v.kind === 'project') pv[v.ref] = (pv[v.ref] || 0) + 1; });
  for (var i = 29; i >= 0; i--) { var d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); days.push(by[d] || 0); max = Math.max(max, by[d] || 0); }
  var up = (DB.bookings || []).filter(function (b) { return b.status === 'confirmed' && new Date(b.starts_at) > new Date(); });
  var nm = (DB.messages || []).filter(function (m) { return !m.handled; }).length;
  var top = Object.keys(pv).sort(function (a, b) { return pv[b] - pv[a]; }).slice(0, 8);
  el.innerHTML = '<div class="a-head"><h1>' + h(t('overview')) + '</h1>' + (!(DB.projects || []).length ? '<button class="btn btn-gold" id="imp">' + h(t('import')) + '</button>' : '') + '</div>' +
    '<div class="kpis"><div class="kpi"><b>' + days.reduce(function (a, b) { return a + b; }, 0) + '</b><span>' + h(t('views30')) + '</span></div><div class="kpi"><b>' + up.length + '</b><span>' + h(t('upcoming')) + '</span></div><div class="kpi"><b>' + nm + '</b><span>' + h(t('newmsg')) + '</span></div><div class="kpi"><b>' + (DB.projects || []).length + '</b><span>' + h(t('projects')) + '</span></div></div>' +
    '<div class="card"><h3>' + h(t('views30')) + '</h3><div class="bars">' + days.map(function (n) { return '<i style="height:' + Math.max(2, n / max * 100) + '%" title="' + n + '"></i>'; }).join('') + '</div></div>' +
    '<div class="card"><h3>' + h(t('projviews')) + '</h3>' + (top.length ? top.map(function (s) { return '<div class="r" style="grid-template-columns:1fr auto"><span>' + h(s) + '</span><b>' + pv[s] + '</b></div>'; }).join('') : '<p class="muted">' + h(t('none')) + '</p>') + '</div>';
  var ib = $('#imp'); if (ib) ib.onclick = function () { ib.disabled = true; importBuiltIn().then(function () { toast(t('imported')); reload(); }).catch(function (x) { ib.disabled = false; toast(x.message); }); };
};
function importBuiltIn() {
  var P = SITE.projects.map(function (p) { var d = JSON.parse(JSON.stringify(p)); var s = d.slug, so = d.sort, pu = d.published; delete d.slug; delete d.sort; delete d.published; return { slug: s, data: d, sort: so, published: pu !== false }; });
  var S = SITE.services.map(function (s, i) { var d = JSON.parse(JSON.stringify(s)); var id = d.id; delete d.id; return { id: id, data: d, sort: (i + 1) * 10 }; });
  var F = SITE.faqs.map(function (x, i) { return { data: x, sort: (i + 1) * 10 }; });
  var st = ['profile', 'contact', 'booking', 'cats', 'steps'].map(function (k) { return { key: k, value: SITE[k] }; });
  var up = { 'Prefer': 'resolution=merge-duplicates' };
  return api('/rest/v1/projects', { method: 'POST', body: P, headers: up }).then(function () { return api('/rest/v1/services', { method: 'POST', body: S, headers: up }); })
    .then(function () { return api('/rest/v1/faqs', { method: 'POST', body: F }); }).then(function () { return api('/rest/v1/settings', { method: 'POST', body: st, headers: up }); });
}
V.projects = function (el) {
  var P = DB.projects || [];
  el.innerHTML = '<div class="a-head"><h1>' + h(t('projects')) + '</h1><button class="btn btn-gold" id="add">' + h(t('add')) + '</button></div><div class="card rows">' +
    (P.length ? P.map(function (p) { var d = p.data || {}; return '<div class="r" style="--acc:' + h(d.accent || '#1F5A63') + '"><span class="bar"></span><div><b>' + h(f(d.name) || p.slug) + '</b><small>' + h(p.slug) + ' · ' + h(p.published ? t('published') : t('hidden')) + (d.featured ? ' · ★' : '') + '</small></div><div class="acts"><button class="btn btn-ghost btn-sm" data-e="' + h(p.slug) + '">' + h(t('edit')) + '</button><button class="btn btn-ghost btn-sm" data-d="' + h(p.slug) + '">' + h(t('del')) + '</button></div></div>'; }).join('') : '<p class="muted">' + h(t('none')) + '</p>') + '</div>';
  $('#add').onclick = function () { editProject(null); };
  $$('[data-e]', el).forEach(function (b) { b.onclick = function () { editProject(P.filter(function (p) { return p.slug === b.getAttribute('data-e'); })[0]); }; });
  $$('[data-d]', el).forEach(function (b) { b.onclick = function () { if (!confirm(t('confirm_del'))) return; api('/rest/v1/projects?slug=eq.' + encodeURIComponent(b.getAttribute('data-d')), { method: 'DELETE' }).then(function () { toast(t('deleted')); reload(); }); }; });
};
function videoItem(v, i) {
  v = v || { lang: L, title: {}, src: '', poster: '' };
  return '<div class="item g2" data-vi>' + inp('v_lang_' + i, L === 'ar' ? 'اللغة' : 'Language', v.lang, { opts: [['ar', 'عربي'], ['en', 'English'], ['both', 'AR + EN']] }) + inp('v_title_ar_' + i, (L === 'ar' ? 'العنوان' : 'Title') + ' (' + t('ar') + ')', (v.title || {}).ar) + inp('v_title_en_' + i, (L === 'ar' ? 'العنوان' : 'Title') + ' (' + t('en') + ')', (v.title || {}).en) +
    inp('v_src_' + i, L === 'ar' ? 'الفيديو (ملف أو رابط يوتيوب/درايف)' : 'Video (file or YouTube/Drive link)', v.src, { upload: 'video', full: true, ltr: true }) + inp('v_poster_' + i, L === 'ar' ? 'صورة الغلاف' : 'Poster', v.poster, { upload: 'image', full: true, ltr: true }) +
    '<div class="full"><button class="btn btn-ghost btn-sm" type="button" data-rm>' + h(t('del')) + '</button></div></div>';
}
function shotItem(s, i) {
  s = s || { kind: 'desktop', cap: {}, src: '' };
  return '<div class="item g2" data-si>' + inp('s_kind_' + i, L === 'ar' ? 'النوع' : 'Type', s.kind, { opts: [['desktop', L === 'ar' ? 'كمبيوتر' : 'Desktop'], ['phone', L === 'ar' ? 'موبايل' : 'Phone']] }) + '<span></span>' +
    inp('s_cap_ar_' + i, (L === 'ar' ? 'الوصف' : 'Caption') + ' (' + t('ar') + ')', (s.cap || {}).ar) + inp('s_cap_en_' + i, (L === 'ar' ? 'الوصف' : 'Caption') + ' (' + t('en') + ')', (s.cap || {}).en) +
    inp('s_src_' + i, L === 'ar' ? 'الصورة' : 'Image', s.src, { upload: 'image', full: true, ltr: true }) + '<div class="full"><button class="btn btn-ghost btn-sm" type="button" data-rm>' + h(t('del')) + '</button></div></div>';
}
function editProject(row) {
  var d = row ? row.data || {} : { name: {}, client: {}, summary: {}, accent: '#1F5A63', platform: 'web', status: 'delivered', cat: 'build', year: String(new Date().getFullYear()), demo: {}, videos: [], shots: [] };
  var dm = d.demo || {}, cats = (DB.settings.cats || SITE.cats).map(function (c) { return [c.id, f(c.name)]; });
  var body = '<div class="card"><h3>' + h(t('basics')) + '</h3><div class="g2">' +
    inp('slug', L === 'ar' ? 'اسم الرابط (إنجليزي)' : 'Link name (english)', row ? row.slug : '', { ltr: true, hint: '/p/…' }) + inp('sort', L === 'ar' ? 'الترتيب' : 'Order', row ? row.sort : 100, { num: true }) +
    inp('cat', L === 'ar' ? 'المجال' : 'Field', d.cat, { opts: cats }) + inp('status', t('st'), d.status, { opts: [['live', L === 'ar' ? 'تجربة متاحة' : 'Trial open'], ['inuse', L === 'ar' ? 'شغال يوميًا' : 'In daily use'], ['delivered', L === 'ar' ? 'اتسلم للعميل' : 'Delivered'], ['product', L === 'ar' ? 'منتج' : 'Product']] }) +
    inp('platform', L === 'ar' ? 'المنصة' : 'Platform', d.platform, { opts: [['web', 'Web'], ['mobile-web', 'Web + mobile'], ['desktop', 'Desktop']] }) + inp('year', L === 'ar' ? 'السنة' : 'Year', d.year) +
    inp('accent', L === 'ar' ? 'لون المشروع' : 'Colour', d.accent, { ltr: true }) + '<span></span>' +
    inp('published', t('published'), row ? row.published : true, { type: 'bool' }) + inp('featured', t('featured'), d.featured, { type: 'bool' }) + '</div></div>' +
    '<div class="card"><h3>' + h(t('texts')) + '</h3><div class="g2">' + pair('name', L === 'ar' ? 'الاسم' : 'Name', d.name) + pair('client', L === 'ar' ? 'العميل / المجال' : 'Client / field', d.client) +
    pair('summary', L === 'ar' ? 'الملخص' : 'Summary', d.summary, { area: true }) + pair('problem', L === 'ar' ? 'المشكلة' : 'Problem', d.problem, { area: true }) + pair('solution', L === 'ar' ? 'الحل' : 'Solution', d.solution, { area: true }) + '</div></div>' +
    '<div class="card"><h3>' + h(t('lists')) + '</h3><div class="g2">' + pair('outcomes', L === 'ar' ? 'النتائج' : 'Outcomes', d.outcomes, { area: true }) + pair('modules', L === 'ar' ? 'جوه النظام' : 'Modules', d.modules, { area: true, rows: 8 }) + '</div></div>' +
    '<div class="card"><h3>' + h(t('demo')) + '</h3><div class="g2">' + inp('demo_url', L === 'ar' ? 'الرابط' : 'Link', dm.url, { full: true, ltr: true }) +
    pair('demo_user', L === 'ar' ? 'اسم المستخدم' : 'Username', typeof dm.user === 'string' ? { ar: dm.user, en: dm.user } : dm.user, { ltr: true }) + pair('demo_pass', L === 'ar' ? 'كلمة المرور' : 'Password', typeof dm.pass === 'string' ? { ar: dm.pass, en: dm.pass } : dm.pass, { ltr: true }) +
    pair('demo_note', L === 'ar' ? 'ملاحظة' : 'Note', dm.note) + '</div></div>' +
    '<div class="card"><h3>' + h(t('videos')) + '</h3><div id="vl">' + (d.videos || []).map(videoItem).join('') + '</div><button class="btn btn-ghost btn-sm" type="button" id="av">' + h(t('addvideo')) + '</button></div>' +
    '<div class="card"><h3>' + h(t('shots')) + '</h3><div id="sl">' + (d.shots || []).map(shotItem).join('') + '</div><button class="btn btn-ghost btn-sm" type="button" id="as">' + h(t('addshot')) + '</button></div>';
  var dr = drawer(row ? f(d.name) : t('add'), body, function (fm) {
    var slug = String(rd(fm, 'slug') || '').toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
    if (!slug) throw new Error(L === 'ar' ? 'اكتب اسم الرابط' : 'Enter a link name');
    var nd = Object.assign({}, d, {
      cat: rd(fm, 'cat'), status: rd(fm, 'status'), platform: rd(fm, 'platform'), year: rd(fm, 'year'), accent: rd(fm, 'accent'), featured: rd(fm, 'featured'),
      name: rp(fm, 'name'), client: rp(fm, 'client'), summary: rp(fm, 'summary'), problem: rp(fm, 'problem'), solution: rp(fm, 'solution'), outcomes: rp(fm, 'outcomes', true), modules: rp(fm, 'modules', true),
      demo: { url: (rd(fm, 'demo_url') || '').trim(), user: rp(fm, 'demo_user'), pass: rp(fm, 'demo_pass'), note: rp(fm, 'demo_note') },
      videos: $$('[data-vi]', fm).map(function (it) { var g = function (k) { return it.querySelector('[name^="' + k + '"]').value.trim(); }; return { lang: g('v_lang_'), title: { ar: g('v_title_ar_'), en: g('v_title_en_') }, src: g('v_src_'), poster: g('v_poster_') }; }).filter(function (v) { return v.src; }),
      shots: $$('[data-si]', fm).map(function (it) { var g = function (k) { return it.querySelector('[name^="' + k + '"]').value.trim(); }; return { kind: g('s_kind_'), cap: { ar: g('s_cap_ar_'), en: g('s_cap_en_') }, src: g('s_src_') }; }).filter(function (s) { return s.src; })
    });
    if (!nd.demo.user.ar && !nd.demo.user.en) { nd.demo.user = ''; nd.demo.pass = ''; }
    var rec = { slug: slug, data: nd, sort: +rd(fm, 'sort') || 100, published: rd(fm, 'published') };
    var p = row && row.slug !== slug ? api('/rest/v1/projects?slug=eq.' + encodeURIComponent(row.slug), { method: 'DELETE' }) : Promise.resolve();
    return p.then(function () { return api('/rest/v1/projects', { method: 'POST', body: rec, headers: { Prefer: 'resolution=merge-duplicates' } }); });
  });
  var n = 100;
  $('#av', dr).onclick = function () { $('#vl', dr).insertAdjacentHTML('beforeend', videoItem(null, n++)); bindUploads(dr); };
  $('#as', dr).onclick = function () { $('#sl', dr).insertAdjacentHTML('beforeend', shotItem(null, n++)); bindUploads(dr); };
  dr.addEventListener('click', function (e) { var b = e.target.closest('[data-rm]'); if (b) b.closest('.item').remove(); });
}
V.profile = function (el) {
  var p = DB.settings.profile || SITE.profile, c = DB.settings.contact || SITE.contact;
  el.innerHTML = '<div class="a-head"><h1>' + h(t('profile')) + '</h1></div><form id="pf" class="card"><div class="g2">' + pair('name', L === 'ar' ? 'الاسم' : 'Name', p.name) + pair('role', L === 'ar' ? 'الوصف في سطر' : 'One-line role', p.role) +
    pair('headline', L === 'ar' ? 'العنوان الكبير' : 'Headline', p.headline) + pair('intro', L === 'ar' ? 'فقرة التعريف' : 'Intro', p.intro, { area: true, rows: 6 }) + pair('available', L === 'ar' ? 'سطر الإتاحة' : 'Availability line', p.available) + pair('location', L === 'ar' ? 'المكان' : 'Location', p.location) +
    inp('since', L === 'ar' ? 'بداية الشغل الحر' : 'Freelancing since', p.since, { num: true }) + inp('cv_url', L === 'ar' ? 'رابط السيرة الذاتية' : 'CV link', p.cv_url, { upload: 'image', ltr: true }) +
    inp('email', 'Email', c.email, { ltr: true }) + inp('whatsapp', 'WhatsApp', c.whatsapp, { ltr: true, hint: L === 'ar' ? 'بكود الدولة من غير +' : 'With country code, no +' }) + inp('phone', L === 'ar' ? 'التليفون' : 'Phone', c.phone, { ltr: true }) + inp('linkedin', 'LinkedIn', c.linkedin, { ltr: true }) +
    '</div><button class="btn btn-gold" type="submit">' + h(t('save')) + '</button></form>';
  bindUploads(el);
  $('#pf').onsubmit = function (e) {
    e.preventDefault(); var fm = this;
    var np = Object.assign({}, p, { name: rp(fm, 'name'), role: rp(fm, 'role'), headline: rp(fm, 'headline'), intro: rp(fm, 'intro'), available: rp(fm, 'available'), location: rp(fm, 'location'), since: +rd(fm, 'since') || p.since, cv_url: rd(fm, 'cv_url') });
    var nc = { email: rd(fm, 'email').trim(), whatsapp: rd(fm, 'whatsapp').replace(/\D/g, ''), phone: rd(fm, 'phone').trim(), linkedin: rd(fm, 'linkedin').trim() };
    api('/rest/v1/settings', { method: 'POST', body: [{ key: 'profile', value: np }, { key: 'contact', value: nc }], headers: { Prefer: 'resolution=merge-duplicates' } }).then(function () { toast(t('saved')); reload(); }).catch(function (x) { toast(x.message); });
  };
};
function simpleList(el, table, title, fields) {
  var R = DB[table] || [];
  el.innerHTML = '<div class="a-head"><h1>' + h(title) + '</h1><button class="btn btn-gold" id="add">' + h(t('add')) + '</button></div><div class="card rows">' +
    (R.length ? R.map(function (r, i) { var d = r.data || {}; return '<div class="r" style="grid-template-columns:minmax(0,1fr) auto"><div><b>' + h(f(d.title || d.q)) + '</b><small>' + h(r.published === false ? t('hidden') : t('published')) + '</small></div><div class="acts"><button class="btn btn-ghost btn-sm" data-e="' + i + '">' + h(t('edit')) + '</button><button class="btn btn-ghost btn-sm" data-d="' + i + '">' + h(t('del')) + '</button></div></div>'; }).join('') : '<p class="muted">' + h(t('none')) + '</p>') + '</div>';
  var edit = function (r) {
    var d = r ? r.data || {} : {};
    drawer(r ? f(d.title || d.q) : t('add'), '<div class="card g2">' + fields.map(function (x) { return x[2] === 'id' ? inp('id', 'ID', r ? r.id : '', { ltr: true }) : x[2] === 'num' ? inp(x[0], x[1], r ? r[x[0]] : 100, { num: true }) : pair(x[0], x[1], d[x[0]], { area: x[2] === 'area' || x[2] === 'list' }); }).join('') + inp('published', t('published'), r ? r.published !== false : true, { type: 'bool' }) + '</div>', function (fm) {
      var nd = Object.assign({}, d); fields.forEach(function (x) { if (x[2] !== 'id' && x[2] !== 'num') nd[x[0]] = rp(fm, x[0], x[2] === 'list'); });
      var rec = { data: nd, sort: +rd(fm, 'sort') || 100, published: rd(fm, 'published') };
      if (table === 'services') { rec.id = (rd(fm, 'id') || (r && r.id) || ('s' + Date.now())).trim(); return api('/rest/v1/services', { method: 'POST', body: rec, headers: { Prefer: 'resolution=merge-duplicates' } }); }
      return r ? api('/rest/v1/faqs?id=eq.' + r.id, { method: 'PATCH', body: rec }) : api('/rest/v1/faqs', { method: 'POST', body: rec });
    });
  };
  $('#add').onclick = function () { edit(null); };
  $$('[data-e]', el).forEach(function (b) { b.onclick = function () { edit(R[+b.getAttribute('data-e')]); }; });
  $$('[data-d]', el).forEach(function (b) { b.onclick = function () { if (!confirm(t('confirm_del'))) return; var r = R[+b.getAttribute('data-d')]; api('/rest/v1/' + table + '?id=eq.' + encodeURIComponent(r.id), { method: 'DELETE' }).then(function () { toast(t('deleted')); reload(); }); }; });
}
V.services = function (el) { simpleList(el, 'services', t('services'), [['id', 'ID', 'id'], ['sort', L === 'ar' ? 'الترتيب' : 'Order', 'num'], ['title', L === 'ar' ? 'العنوان' : 'Title'], ['summary', L === 'ar' ? 'الوصف' : 'Summary', 'area'], ['items', L === 'ar' ? 'البنود (سطر لكل بند)' : 'Items (one per line)', 'list'], ['duration', L === 'ar' ? 'المدة' : 'Timeline']]); };
V.faqs = function (el) { simpleList(el, 'faqs', t('faqs'), [['sort', L === 'ar' ? 'الترتيب' : 'Order', 'num'], ['q', L === 'ar' ? 'السؤال' : 'Question'], ['a', L === 'ar' ? 'الإجابة' : 'Answer', 'area']]); };
V.booking = function (el) {
  var b = DB.settings.booking || SITE.booking;
  el.innerHTML = '<div class="a-head"><h1>' + h(t('booking')) + '</h1></div><form id="bf" class="card"><div class="g2">' + inp('timezone', t('tz'), b.timezone, { ltr: true }) + inp('days', t('days'), b.days, { num: true }) + inp('minutes', t('minutes'), b.minutes, { num: true }) + inp('notice_hours', t('notice'), b.notice_hours || 12, { num: true }) +
    '<div class="full"><span class="lab">' + h(t('hours')) + '</span></div>' + t('wd').map(function (d, i) { var r = (b.hours || {})[i] || []; return inp('h' + i, d, r.map(function (x) { return x[0] + '-' + x[1]; }).join(', '), { ltr: true }); }).join('') +
    inp('off', t('off'), (b.off || []).join('\n'), { area: true, full: true, ltr: true }) + '</div><button class="btn btn-gold" type="submit">' + h(t('save')) + '</button></form>';
  $('#bf').onsubmit = function (e) {
    e.preventDefault(); var fm = this, hrs = {};
    for (var i = 0; i < 7; i++) hrs[i] = String(rd(fm, 'h' + i) || '').split(',').map(function (s) { var m = s.trim().match(/^(\d{1,2})\s*-\s*(\d{1,2})$/); return m ? [+m[1], +m[2]] : null; }).filter(Boolean);
    var nb = { timezone: rd(fm, 'timezone').trim() || 'Asia/Dubai', days: +rd(fm, 'days') || 14, minutes: +rd(fm, 'minutes') || 30, notice_hours: +rd(fm, 'notice_hours') || 12, hours: hrs, off: lines(rd(fm, 'off')) };
    api('/rest/v1/settings', { method: 'POST', body: [{ key: 'booking', value: nb }], headers: { Prefer: 'resolution=merge-duplicates' } }).then(function () { toast(t('saved')); reload(); }).catch(function (x) { toast(x.message); });
  };
};
V.bookings = function (el) {
  var R = (DB.bookings || []).slice().sort(function (a, b) { var n = Date.now(), fa = new Date(a.starts_at) > n, fb = new Date(b.starts_at) > n; return fa !== fb ? (fa ? -1 : 1) : (fa ? (a.starts_at < b.starts_at ? -1 : 1) : (a.starts_at < b.starts_at ? 1 : -1)); });
  var fm = function (s) { return new Intl.DateTimeFormat(L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: (DB.settings.booking || SITE.booking).timezone }).format(new Date(s)); };
  el.innerHTML = '<div class="a-head"><h1>' + h(t('bookings')) + '</h1></div><div class="card" style="overflow:auto">' + (R.length ? '<table><tr><th>' + h(t('when')) + '</th><th>' + h(t('who')) + '</th><th></th><th>' + h(t('st')) + '</th></tr>' + R.map(function (r) {
    var w = r.phone ? 'https://wa.me/' + String(r.phone).replace(/\D/g, '') : '';
    return '<tr><td><b>' + h(fm(r.starts_at)) + '</b></td><td><b>' + h(r.name) + '</b><br><span class="muted">' + h(r.company || '') + '</span><br>' + (w ? '<a href="' + h(w) + '" target="_blank" rel="noopener">' + h(r.phone) + '</a> ' : '') + (r.email ? '<a href="mailto:' + h(r.email) + '">' + h(r.email) + '</a>' : '') + '</td><td>' + h(r.topic || '') + '<br><span class="muted" style="white-space:pre-wrap">' + h(r.notes || '') + '</span></td>' +
      '<td><select class="inp" data-bk="' + r.id + '">' + ['confirmed', 'done', 'no_show', 'cancelled'].map(function (s) { return '<option' + (s === r.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></td></tr>';
  }).join('') + '</table>' : '<p class="muted">' + h(t('none')) + '</p>') + '</div>';
  $$('[data-bk]', el).forEach(function (s) { s.onchange = function () { api('/rest/v1/bookings?id=eq.' + s.getAttribute('data-bk'), { method: 'PATCH', body: { status: s.value } }).then(function () { toast(t('saved')); }); }; });
};
V.messages = function (el) {
  var R = DB.messages || [];
  el.innerHTML = '<div class="a-head"><h1>' + h(t('messages')) + '</h1></div>' + (R.length ? R.map(function (m) { return '<div class="card" style="' + (m.handled ? 'opacity:.6' : '') + '"><b>' + h(m.name) + '</b> <span class="muted">' + h(m.email || '') + ' ' + h(m.phone || '') + '</span><p style="white-space:pre-wrap;margin:10px 0">' + h(m.body) + '</p>' + (m.handled ? '<span class="tag live">' + h(t('handled')) + '</span>' : '<button class="btn btn-ghost btn-sm" data-h="' + m.id + '">' + h(t('mark')) + '</button>') + '</div>'; }).join('') : '<div class="card muted">' + h(t('none')) + '</div>');
  $$('[data-h]', el).forEach(function (b) { b.onclick = function () { api('/rest/v1/messages?id=eq.' + b.getAttribute('data-h'), { method: 'PATCH', body: { handled: true } }).then(reload); }; });
};
V.account = function (el) {
  el.innerHTML = '<div class="a-head"><h1>' + h(t('account')) + '</h1></div><form id="pw" class="card" style="max-width:440px"><p class="muted" style="margin-bottom:12px" dir="ltr">' + h((SES.user || {}).email || '') + '</p>' + inp('np', t('newpass'), '', {}) + '<button class="btn btn-gold" type="submit">' + h(t('changepw')) + '</button></form>';
  $('[name=np]').type = 'password';
  $('#pw').onsubmit = function (e) { e.preventDefault(); var v = this.np.value; if (v.length < 10) { toast(L === 'ar' ? '١٠ حروف على الأقل' : 'At least 10 characters'); return; } api('/auth/v1/user', { method: 'PUT', body: { password: v } }).then(function () { toast(t('saved')); }).catch(function (x) { toast(x.message); }); };
};

if (SES && BASE) load(); else login();
})();
