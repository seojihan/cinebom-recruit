/* 씨네봄 회사 사이트 동작: 언어 4개, 화면 이동, 작품 검색·필터, 작품 상세, 메일 보내기 창, 상영관 안내 창 */
(function () {
  'use strict';
  var T = window.CB_T, D = window.CB_D;
  Object.keys(D.t).forEach(function (k) { T[k] = D.t[k]; });

  var EMAIL = 'cinebom.official@gmail.com';
  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hant' };
  /* 화면(view)마다 그 안에 있는 앵커. 주소 #앵커 로 오면 그 화면을 열고 그곳으로 내려갑니다 */
  var ANCHORS = {
    home: [],
    about: ['about-co', 'people', 'principles', 'status', 'sites'],
    business: ['biz-areas', 'flow', 'halls', 'scope', 'revenue', 'partners'],
    works: ['agreement', 'catalogue'],
    support: ['notices', 'faq', 'contact']
  };
  var L = 0, lang = 'ko';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 홍보 링크 기록 (모집 페이지 app.js 와 같은 방식) ---------- */
  try {
    var q0 = new URLSearchParams(location.search);
    var tag = (q0.get('from') || q0.get('utm_source') || '').replace(/[^0-9A-Za-z가-힣._-]/g, '').slice(0, 40);
    if (tag) localStorage.setItem('cinebom-from', JSON.stringify({ tag: tag, at: Date.now() }));
  } catch (e) {}

  /* ---------- 문구 ---------- */
  function pick(a) { return Array.isArray(a) ? (a[L] != null && a[L] !== '' ? a[L] : a[0]) : a; }
  function t(k, vars) {
    var v = T[k];
    if (!v) { if (window.console) console.warn('missing text', k); return k; }
    var s = pick(v);
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, n) { return vars[n] != null ? vars[n] : m; });
    return s;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function o(group, key) { var g = D.opt[group]; var v = g && g[key]; if (!v) return key; return pick(v.k ? v.k : v); }
  function oShort(key) { var v = D.opt.right[key]; return v ? pick(v.s) : key; }
  function fmtNum(n) { try { return new Intl.NumberFormat(HTML_LANG[lang]).format(n); } catch (e) { return String(n); } }

  /* ---------- 언어 ---------- */
  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem('cb-lang'); if (s && LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var n = ((navigator.languages && navigator.languages[0]) || navigator.language || 'ko').toLowerCase();
    if (n.indexOf('ko') === 0) return 'ko';
    if (n.indexOf('ja') === 0) return 'ja';
    if (n.indexOf('zh') === 0) return 'zh';
    return 'en';
  }
  function setLang(l, save) {
    lang = l; L = LANGS.indexOf(l);
    document.documentElement.lang = HTML_LANG[l];
    $$('[data-t]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-t')); });
    $$('[data-tp]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-tp'))); });
    $$('[data-ta]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-ta'))); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l)); });
    if (save) {
      try { localStorage.setItem('cb-lang', l); } catch (e) {}
      try {
        var u = new URL(location.href);
        if (l === 'ko') u.searchParams.delete('lang'); else u.searchParams.set('lang', l);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e) {}
    }
    renderStatic();
    route(true);
  }

  /* ---------- 홈과 공통 목록 ---------- */
  function renderStatic() {
    $('#info').innerHTML = D.info.map(function (r) {
      var v = pick(r[1]);
      if (v.indexOf('@') > 0) v = '<a href="mailto:' + EMAIL + '" data-mail="general">' + esc(v) + '</a>';
      else v = esc(v);
      return '<tr><th scope="row">' + esc(pick(r[0])) + '</th><td>' + v + '</td></tr>';
    }).join('');
    $('#values').innerHTML = D.values.map(function (v) { return '<li><div><b>' + esc(pick(v.t)) + '</b><p>' + esc(pick(v.d)) + '</p></div></li>'; }).join('');
    $('#biz').innerHTML = D.biz.map(function (b, i) {
      return '<div><p class="num">0' + (i + 1) + '</p><h3>' + esc(pick(b.t)) + '</h3><p>' + esc(pick(b.d)) + '</p><p class="rv"><span>' + esc(t('biz.rev')) + '</span>' + esc(pick(b.r)) + '</p></div>';
    }).join('');
    $('#scopeList').innerHTML = D.scope.map(function (g) {
      return '<div><dt>' + esc(pick(g.k)) + '</dt><dd>' + g.v.map(function (v) { return '<span>' + esc(pick(v)) + '</span>'; }).join('') + '</dd></div>';
    }).join('');
    $('#hallsGrid').innerHTML = D.halls.map(function (h) {
      return '<div class="hall"><span class="htag">' + esc(pick(h.tag)) + '</span><h3>' + esc(pick(h.t)) + '</h3><p>' + esc(pick(h.d)) + '</p><ul>' + h.p.map(function (p) { return '<li>' + esc(pick(p)) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    var h3 = t('people.h3');
    $('#peopleBody').innerHTML = D.people.map(function (r) { return '<tr><td>' + esc(pick(r[0])) + '</td><td>' + esc(pick(r[1])) + '</td><td data-h="' + esc(h3) + '">' + esc(pick(r[2])) + '</td></tr>'; }).join('');
    var r3 = t('rev.h3');
    $('#revBody').innerHTML = D.revenue.map(function (r) { return '<tr><td>' + esc(pick(r[0])) + '</td><td>' + esc(pick(r[1])) + '</td><td data-h="' + esc(r3) + '">' + esc(pick(r[2])) + '</td></tr>'; }).join('');
    $('#revNote2').textContent = pick(D.revNote2);
    $('#openList').innerHTML = D.openList.map(function (x) { return '<li>' + esc(pick(x)) + '</li>'; }).join('');
    $('#saleList').innerHTML = D.saleList.map(function (x) { return '<li>' + esc(pick(x)) + '</li>'; }).join('');
    $('#prGrid').innerHTML = D.principles.map(function (p) { return '<div><h3>' + esc(pick(p.t)) + '</h3><p>' + esc(pick(p.d)) + '</p></div>'; }).join('');
    $('#stNow').innerHTML = D.statusNow.map(function (r) { return '<div><dt>' + esc(pick(r[0])) + '</dt><dd>' + esc(pick(r[1])) + '</dd></div>'; }).join('');
    $('#stPlan').innerHTML = D.statusPlan.map(function (r) { return '<li><b>' + esc(pick(r[0])) + '</b><span>' + esc(pick(r[1])) + '</span></li>'; }).join('');
    $('#ptGrid').innerHTML = D.partners.map(function (p) { return '<div><h3>' + esc(pick(p.t)) + '</h3><p>' + esc(pick(p.d)) + '</p><a href="#contact" data-type="' + p.type + '">' + esc(t('pt.go')) + '</a></div>'; }).join('');
    var buyHtml = D.buy.map(function (b) { return '<li><b>' + esc(pick(b.t)) + '</b><p>' + esc(pick(b.d)) + '</p></li>'; }).join('');
    $('#buySteps').innerHTML = buyHtml;
    $('#buySteps2').innerHTML = buyHtml;
    $('#byRights').innerHTML = Object.keys(D.opt.right).map(function (k) { return '<span>' + esc(o('right', k)) + '</span>'; }).join('');
    $('#byTerr').innerHTML = Object.keys(D.opt.terr).map(function (k) { return '<span>' + esc(o('terr', k)) + '</span>'; }).join('');
    // 공지사항 (최신순)
    var notes = D.notices.slice().sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; });
    function nDate(d) { return d.replace(/-/g, '.'); }
    $('#homeNotices').innerHTML = notes.slice(0, 4).map(function (n) {
      return '<li><a href="' + n.go + '"><time datetime="' + n.d + '">' + nDate(n.d) + '</time><span>' + esc(pick(n.t)) + '</span></a></li>';
    }).join('');
    $('#noticeBody').innerHTML = notes.map(function (n) {
      return '<tr><td><span class="ncat">' + esc(t('nc.' + n.c)) + '</span></td><td><a href="' + n.go + '">' + esc(pick(n.t)) + '</a></td><td><time datetime="' + n.d + '">' + nDate(n.d) + '</time></td></tr>';
    }).join('');
    renderFaq();

    // 문의 종류 (선택을 유지)
    var cur = ($('input[name="type"]:checked') || {}).value || 'rights';
    $('#types').innerHTML = D.ctypes.map(function (c) {
      return '<label class="rc"><input type="radio" name="type" value="' + c.v + '"' + (c.v === cur ? ' checked' : '') + '><span>' + esc(pick(c.t)) + '</span></label>';
    }).join('');
    // 관심 작품 (선택을 유지)
    var ws = $('#f-work'), wv = ws.value;
    ws.innerHTML = '<option value="">' + esc(t('c.nowork')) + '</option>' + D.works.map(function (w) {
      return '<option value="' + w.id + '">' + esc(pick(w.title)) + ' (' + esc(t('card.ex')) + ')</option>';
    }).join('');
    ws.value = wv;
    // 필터 선택지
    fillSelect('#fLine', [['', t('f.anyline')]].concat(Object.keys(D.opt.line).map(function (k) { return [k, o('line', k)]; })), S.line);
    fillSelect('#fRight', [['', t('f.anyright')]].concat(Object.keys(D.opt.right).map(function (k) { return [k, o('right', k)]; })), S.right);
    fillSelect('#fTerr', [['', t('f.anyterr')]].concat(Object.keys(D.opt.terr).filter(function (k) { return k !== 'world'; }).map(function (k) { return [k, o('terr', k)]; })), S.terr);
    fillSelect('#fSort', Object.keys(D.opt.sort).map(function (k) { return [k, o('sort', k)]; }), S.sort);
  }
  function fillSelect(sel, opts, val) {
    var el = $(sel);
    el.innerHTML = opts.map(function (p) { return '<option value="' + esc(p[0]) + '">' + esc(p[1]) + '</option>'; }).join('');
    el.value = val;
  }

  /* ---------- 자주 묻는 질문 ---------- */
  var FQ = 'all';
  function renderFaq() {
    $('#faqChips').innerHTML = ['all', 'rights', 'buyers', 'creators'].map(function (k) {
      return '<button type="button" class="chip" data-fq="' + k + '" aria-pressed="' + (FQ === k) + '">' + esc(t('fq.' + k)) + '</button>';
    }).join('');
    $('#faqList').innerHTML = D.faq.filter(function (f) { return FQ === 'all' || f.c === FQ; }).map(function (f) {
      return '<details class="fq"><summary><span class="fqc">' + esc(t('fq.' + f.c)) + '</span>' + esc(pick(f.q)) + '</summary><p>' + esc(pick(f.a)) + '</p></details>';
    }).join('');
  }

  /* ---------- 작품 목록 ---------- */
  var S = { q: '', status: 'all', line: '', form: '', right: '', terr: '', sort: 'newest' };
  var newest = D.works.reduce(function (m, w) { return w.added > m ? w.added : m; }, '');
  function isNew(w) { return (Date.parse(newest) - Date.parse(w.added)) / 864e5 <= 5; }
  function rstatus(w, right, terr) {
    for (var i = 0; i < w.rights.length; i++) {
      var r = w.rights[i];
      if (r.r !== right) continue;
      if (terr) return r.t[terr] || r.t.world || null;
      return Object.keys(r.t).some(function (k) { return r.t[k] === 'ok' || r.t[k] === 'talk'; }) ? 'ok' : r.t.world || 'no';
    }
    return null;
  }
  function availableIn(w, right, terr) {
    var rights = right ? [right] : w.rights.map(function (r) { return r.r; });
    return rights.some(function (k) { var s = rstatus(w, k, terr); return s === 'ok' || s === 'talk'; });
  }
  function hay(w) {
    var parts = [];
    ['title', 'dir', 'genre', 'log', 'syn'].forEach(function (f) { parts = parts.concat(w[f]); });
    parts = parts.concat(D.opt.form[w.form], D.opt.line[w.line], D.opt.ai[w.ai]);
    w.awards.forEach(function (a) { parts = parts.concat(a.name); });
    return parts.join(' ').toLowerCase();
  }
  var HAY = {};
  D.works.forEach(function (w) { HAY[w.id] = hay(w); });
  function match(w, skip) {
    if (skip !== 'status' && S.status !== 'all') {
      if (S.status === 'new') { if (!isNew(w)) return false; } else if (w.status !== S.status) return false;
    }
    if (S.line && w.line !== S.line) return false;
    if (skip !== 'form' && S.form && w.form !== S.form) return false;
    if ((S.right || S.terr) && !availableIn(w, S.right, S.terr)) return false;
    if (S.q) {
      var terms = S.q.toLowerCase().split(/\s+/).filter(Boolean);
      var h = HAY[w.id];
      for (var i = 0; i < terms.length; i++) if (h.indexOf(terms[i]) < 0) return false;
    }
    return true;
  }
  function runtimeTotal(w) { return w.eps ? w.eps * w.runtime : w.runtime; }
  function runtimeText(w) { return w.eps ? t('u.series', { e: w.eps, n: w.runtime }) : t('u.min', { n: w.runtime }); }
  function sorted(list) {
    var col; try { col = new Intl.Collator(HTML_LANG[lang]); } catch (e) { col = { compare: function (a, b) { return a < b ? -1 : a > b ? 1 : 0; } }; }
    return list.slice().sort(function (a, b) {
      if (S.sort === 'rating') return b.critic.avg - a.critic.avg;
      if (S.sort === 'title') return col.compare(pick(a.title), pick(b.title));
      if (S.sort === 'short') return runtimeTotal(a) - runtimeTotal(b);
      return a.added < b.added ? 1 : a.added > b.added ? -1 : 0;
    });
  }
  function statusBadge(w) { return '<span class="sb s-' + w.status + '">' + esc(o('status', w.status)) + '</span>'; }
  function renderWorks() {
    var base = D.works.filter(function (w) { return match(w, 'status'); });
    var counts = { all: base.length, 'new': base.filter(isNew).length };
    ['open', 'talks', 'festival', 'done'].forEach(function (k) { counts[k] = base.filter(function (w) { return w.status === k; }).length; });
    var fbase = D.works.filter(function (w) { return match(w, 'form'); });
    $('#formChips').innerHTML = [''].concat(Object.keys(D.opt.form)).map(function (k) {
      var n = k ? fbase.filter(function (w) { return w.form === k; }).length : fbase.length;
      return '<button type="button" class="chip" data-form="' + k + '" aria-pressed="' + (S.form === k) + '">' + esc(k ? o('form', k) : t('fq.all')) + '<span class="n">' + n + '</span></button>';
    }).join('');
    $('#chips').innerHTML = Object.keys(D.opt.status).map(function (k) {
      return '<button type="button" class="chip" data-status="' + k + '" aria-pressed="' + (S.status === k) + '">' + esc(o('status', k)) + '<span class="n">' + counts[k] + '</span></button>';
    }).join('');
    var list = sorted(D.works.filter(function (w) { return match(w); }));
    $('#count').textContent = t('f.count', { n: list.length });
    $('#grid').innerHTML = list.map(function (w) {
      var langs = w.langs.map(function (x) { return o('lang', x); }).join(', ');
      return '<a class="work" href="#work-' + w.id + '">' +
        '<span class="poster"><img src="assets/posters/' + w.id + '.jpg" alt="" loading="lazy" width="360" height="540">' +
        '<span class="pt"><span class="ex">' + esc(t('card.ex')) + '</span>' + (isNew(w) ? '<span class="nw">' + esc(t('card.new')) + '</span>' : '') + '</span>' + statusBadge(w) + '</span>' +
        '<span class="wbody"><span class="wt">' + esc(pick(w.title)) + (w.critic.n >= 3 ? '<span class="ok" role="img" aria-label="' + esc(t('card.ok')) + '" title="' + esc(t('card.ok')) + '">✓</span>' : '') + '</span>' +
        '<span class="ws">' + esc(langs) + '</span>' +
        '<span class="ws">' + esc(o('form', w.form)) + ' · ' + esc(runtimeText(w)) + '</span>' +
        '<span class="wm"><span class="star">★ ' + w.critic.avg.toFixed(1) + '</span> ' + esc(t('card.critic')) + '</span></span>' +
        '</a>';
    }).join('');
    $('#empty').hidden = list.length > 0;
    $('#grid').hidden = list.length === 0;
    $('#qClear').hidden = !$('#q').value;
  }

  /* ---------- 작품 상세 ---------- */
  var gallery = { w: null, i: 0 };
  function stars(v) {
    var h = '<span class="stars" aria-hidden="true">';
    for (var i = 1; i <= 5; i++) { var f = Math.max(0, Math.min(1, v - (i - 1))); h += '<i style="--f:' + Math.round(f * 100) + '%"></i>'; }
    return h + '</span>';
  }
  function laurel() { return '<span class="laurel"><svg viewBox="0 0 24 24"><path d="M8 21c-3-2-5-5.5-5-9.5M16 21c3-2 5-5.5 5-9.5M5 8c1 .2 2 1 2.4 2M4 12.5c1.2 0 2.4.6 3 1.6M6 16.5c1 0 2.2.4 2.8 1.3M19 8c-1 .2-2 1-2.4 2M20 12.5c-1.2 0-2.4.6-3 1.6M18 16.5c-1 0-2.2.4-2.8 1.3M12 4l1.2 2.4 2.6.4-1.9 1.8.5 2.6L12 10l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z"/></svg></span>'; }
  function renderDetail(id) {
    var w = D.works.filter(function (x) { return x.id === id; })[0];
    var box = $('#detail');
    if (!w) {
      box.innerHTML = '<section class="page-head"><div class="wrap"><a class="back" href="#works">' + esc(t('d.back')) + '</a><h1>' + esc(t('d.notfound')) + '</h1></div></section>';
      document.title = t('d.notfound') + ' | ' + t('brand');
      return;
    }
    gallery.w = w;
    var other = lang === 'ko' ? w.title[1] : lang === 'en' ? w.title[0] : w.title[0] + ' · ' + w.title[1];
    var c = w.critic;
    var kpis = '<div class="kpi"><span class="k">' + esc(t('d.critic')) + '</span><span class="v">' + c.avg.toFixed(1) + '<small>/ 5</small>' + stars(c.avg) + '</span><span class="s">' + esc(t('d.criticn', { n: c.n })) + (c.priv ? ' · ' + esc(t('d.private')) : '') + '</span></div>';
    if (w.aud) {
      kpis += '<div class="kpi"><span class="k">' + esc(t('d.audience')) + '</span><span class="v">' + w.aud.avg.toFixed(1) + '<small>/ 5</small>' + stars(w.aud.avg) + '</span><span class="s">' + esc(t('d.audn', { n: fmtNum(w.aud.n) })) + '</span></div>';
      kpis += '<div class="kpi"><span class="k">' + esc(t('d.score')) + '</span><span class="v">' + w.score + '<small>/ 100</small></span><span class="s">' + esc(t('d.scoret')) + '</span></div>';
    } else {
      kpis += '<div class="kpi off"><span class="k">' + esc(t('d.audience')) + '</span><span class="v">' + esc(t('d.noaud')) + '</span></div>';
    }
    var quotes = c.q.map(function (q, i) { return '<li><q>' + esc(pick(q)) + '</q><small>' + esc(t('card.critic')) + ' ' + String.fromCharCode(65 + i) + ' · ' + esc(t('card.ex')) + '</small></li>'; }).join('');
    var awards = w.awards.length ? '<ul class="awards">' + w.awards.map(function (a) {
      return '<li>' + laurel() + '<div><b>' + esc(t(a.type === 'award' ? 'd.award' : 'd.official')) + ' · ' + a.year + '</b><span>' + esc(pick(a.name)) + '</span><small>' + esc(t('d.awsample')) + '</small></div></li>';
    }).join('') + '</ul>' : '<p class="muted">' + esc(t('d.noawards')) + '</p>';
    var stills = [1, 2, 3].map(function (n, i) {
      return '<button type="button" data-still="' + i + '" aria-label="' + esc(t('d.zoom') + ' ' + (i + 1) + ' / 3') + '"><img src="assets/stills/' + w.id + '-' + n + '.jpg" alt="' + esc(pick(w.title) + ' ' + t('d.stills') + ' ' + n) + '" loading="lazy" width="720" height="405"></button>';
    }).join('');
    var rrows = [];
    w.rights.forEach(function (r) {
      Object.keys(r.t).forEach(function (k) {
        var s = r.t[k];
        rrows.push('<tr class="r-' + s + '"><td>' + esc(o('right', r.r)) + '</td><td>' + esc(o('terr', k)) + '</td><td data-h="' + esc(t('d.rh3')) + '"><span class="dotc"></span>' + esc(o('rstat', s)) + '</td></tr>');
      });
    });
    var subs = w.subs.length ? w.subs.map(function (s) { return o('lang', s); }).join(', ') : t('u.nosub');
    var specs = [
      ['sp.form', o('form', w.form)], ['sp.genre', pick(w.genre)], ['sp.runtime', runtimeText(w)], ['sp.year', String(w.year)], ['sp.country', t('sp.countryv')],
      ['sp.lang', w.langs.map(function (s) { return o('lang', s); }).join(', ')], ['sp.subs', subs], ['sp.aspect', w.aspect], ['sp.res', w.res], ['sp.sound', pick(w.sound)],
      ['sp.ai', o('ai', w.ai)], ['sp.age', o('age', w.age)], ['sp.release', t(w.line === 'sale' ? 'rel.sale' : 'rel.open')]
    ].map(function (p) { return '<tr><th scope="row">' + esc(t(p[0])) + '</th><td>' + esc(p[1]) + '</td></tr>'; }).join('');
    var mats = Object.keys(D.opt.mat).map(function (k) { var s = w.mat[k] || 'na'; return '<li>' + esc(o('mat', k)) + '<span class="m-' + s + '">' + esc(o('mstat', s)) + '</span></li>'; }).join('');
    var ctBtns = '<button class="btn brand" type="button" data-mail="work" data-kind="d.mail" data-id="' + w.id + '">' + esc(t('d.mail')) + '</button>' +
      '<button class="btn line" type="button" data-mail="work" data-kind="d.screener" data-id="' + w.id + '">' + esc(t('d.screener')) + '</button>' +
      '<button class="btn line" type="button" data-mail="work" data-kind="d.sheet" data-id="' + w.id + '">' + esc(t('d.sheet')) + '</button>';

    // 권리 요약: 허락한(또는 협의 중인) 지역과 매체
    var terrs = {}, okR = [], talkR = [];
    w.rights.forEach(function (r) {
      var any = false, talk = false;
      Object.keys(r.t).forEach(function (k) { if (r.t[k] === 'ok' || r.t[k] === 'talk') { terrs[k] = 1; any = any || r.t[k] === 'ok'; talk = talk || r.t[k] === 'talk'; } });
      if (any) okR.push(r.r); else if (talk) talkR.push(r.r);
    });
    var terrText = terrs.world ? o('terr', 'world') : Object.keys(terrs).map(function (k) { return o('terr', k); }).join(', ');
    var rinfo = [
      ['dd.terr', terrText || '-'],
      ['dd.formats', okR.map(oShort).join(', ') || '-'],
      ['dd.type', t('dd.typev')],
      ['sp.release', t(w.line === 'sale' ? 'rel.sale' : 'rel.open')],
      ['sp.runtime', runtimeText(w)]
    ].map(function (r) { return '<div><dt>' + esc(t(r[0])) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    var avail = okR.map(function (k) { return '<li class="y">' + esc(o('right', k)) + '</li>'; }).join('') +
      talkR.map(function (k) { return '<li class="t">' + esc(o('right', k)) + ' · ' + esc(o('rstat', 'talk')) + '</li>'; }).join('');
    var specs2 = '<tr><th scope="row">' + esc(t('d.director')) + '</th><td>' + esc(pick(w.dir)) + '</td></tr>' + specs;
    var tabs = [['d-ov', 'dd.tab1'], ['d-info', 'dd.tab2'], ['d-rights', 'dd.tab3']].map(function (x, i) {
      return '<button type="button" data-jump="' + x[0] + '" aria-current="' + (i === 0) + '">' + esc(t(x[1])) + '</button>';
    }).join('');

    box.innerHTML =
      '<section class="dhero"><span class="bgi" style="background-image:url(assets/stills/' + w.id + '-1.jpg)" aria-hidden="true"></span>' +
        '<div class="wrap">' +
          '<a class="back" href="#works">' + esc(t('d.back')) + '</a>' +
          '<div class="dh-grid">' +
            '<span class="poster"><img src="assets/posters/' + w.id + '.jpg" alt="' + esc(pick(w.title)) + '" width="360" height="540"><span class="pt"><span class="ex">' + esc(t('card.ex')) + '</span></span>' + statusBadge(w) + '</span>' +
            '<div class="dh-info">' +
              '<div class="dtags"><span class="ln hi">' + esc(o('form', w.form)) + '</span><span class="ln">' + esc(o('line', w.line)) + '</span><span class="ln">' + esc(o('ai', w.ai)) + '</span>' + (isNew(w) ? '<span class="nw">' + esc(t('card.new')) + '</span>' : '') + '</div>' +
              '<h1>' + esc(pick(w.title)) + '</h1>' +
              '<p class="dsub">' + esc(other) + '</p>' +
              '<p class="dmeta"><span>' + w.year + '</span><span>' + esc(pick(w.genre)) + '</span><span>' + esc(runtimeText(w)) + '</span><span>' + esc(o('age', w.age)) + '</span></p>' +
              '<p class="dlog">' + esc(pick(w.log)) + '</p>' +
              '<div class="cta">' +
                '<button class="btn brand" type="button" data-mail="work" data-kind="d.trailerreq" data-id="' + w.id + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>' + esc(t('d.trailerreq')) + '</button>' +
                '<button class="btn line" type="button" data-mail="work" data-kind="d.sheet" data-id="' + w.id + '">' + esc(t('d.sheet')) + '</button>' +
              '</div>' +
              '<p class="notice">' + esc(t('d.sample')) + '</p>' +
            '</div>' +
            '<aside class="rinfo"><h2>' + esc(t('dd.rinfo')) + '</h2><dl>' + rinfo + '</dl>' +
              '<button class="btn brand" type="button" data-mail="work" data-kind="d.mail" data-id="' + w.id + '">' + esc(t('dd.inq')) + '</button>' +
              '<button class="btn line" type="button" data-mail="work" data-kind="d.screener" data-id="' + w.id + '">' + esc(t('d.screener')) + '</button></aside>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<nav class="dtabs" aria-label="' + esc(pick(w.title)) + '"><div class="wrap">' + tabs + '</div></nav>' +
      '<div class="wrap dbody">' +
        '<section class="dsec ov" id="d-ov">' +
          '<div><h2>' + esc(t('d.synopsis')) + '</h2><p class="syn">' + esc(pick(w.syn)) + '</p></div>' +
          '<button type="button" class="ovimg" data-still="1" aria-label="' + esc(t('d.zoom') + ' 2 / 3') + '"><img src="assets/stills/' + w.id + '-2.jpg" alt="" width="720" height="405"></button>' +
        '</section>' +
        '<div class="d3" id="d-info">' +
          '<section class="dsec"><h2>' + esc(t('dd.tab2')) + '</h2><table class="specs"><tbody>' + specs2 + '</tbody></table></section>' +
          '<section class="dsec"><h2>' + esc(t('dd.about')) + '</h2>' +
            '<p class="ddir"><b>' + esc(t('d.director')) + '</b>' + esc(pick(w.dir)) + ' · ' + esc(pick(w.bio)) + '</p>' +
            '<div class="kpis">' + kpis + '</div>' +
            '<h3 class="h3s">' + esc(t('d.awards')) + '</h3>' + awards +
            '<h3 class="h3s">' + esc(t('d.quotes')) + '</h3><ul class="quotes">' + quotes + '</ul>' +
          '</section>' +
          '<aside class="dsec"><div class="availbox"><h2>' + esc(t('dd.avail')) + '</h2><ul class="avail">' + avail + '</ul>' +
            '<button class="btn brand" type="button" data-mail="work" data-kind="d.mail" data-id="' + w.id + '">' + esc(t('dd.inq')) + ' →</button>' +
            '<p class="to">' + esc(t('m.to')) + ': <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></p></div></aside>' +
        '</div>' +
        '<section class="dsec"><h2>' + esc(t('d.stills')) + '</h2><div class="gal"><div class="gal-track" id="galTrack">' + stills + '</div>' +
          '<div class="gal-nav"><button type="button" data-gal="-1" aria-label="' + esc(t('d.prev')) + '">‹</button><button type="button" data-gal="1" aria-label="' + esc(t('d.next')) + '">›</button></div></div></section>' +
        '<div class="dgrid" id="d-rights">' +
          '<section class="dsec"><h2>' + esc(t('d.rights')) + '</h2><div class="tbl"><table class="stack rtable"><thead><tr><th scope="col">' + esc(t('d.rh1')) + '</th><th scope="col">' + esc(t('d.rh2')) + '</th><th scope="col">' + esc(t('d.rh3')) + '</th></tr></thead><tbody>' + rrows.join('') + '</tbody></table></div>' +
            '<p class="note">' + esc(t('d.excl')) + ' ' + esc(t('d.rnote')) + '</p></section>' +
          '<section class="dsec"><h2>' + esc(t('d.materials')) + '</h2><ul class="mat">' + mats + '</ul></section>' +
        '</div>' +
      '</div>' +
      '<section class="dband"><div class="wrap"><div><h2>' + esc(t('dd.band')) + '</h2><p>' + esc(t('dd.bandt')) + '</p></div>' +
        '<div class="cta"><button class="btn brand" type="button" data-mail="work" data-kind="d.mail" data-id="' + w.id + '">' + esc(t('dd.inq')) + '</button><a class="btn line" href="#contact" data-type="rights">' + esc(t('buy.form')) + '</a></div></div></section>';
    document.title = pick(w.title) + ' | ' + t('brand');
  }

  /* ---------- 스틸 크게 보기 ---------- */
  var lb = $('#lb');
  function openDialog(d) { if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', ''); }
  function closeDialog(d) { if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); }
  function showStill(i) {
    var w = gallery.w; if (!w) return;
    gallery.i = (i + 3) % 3;
    $('#lbImg').src = 'assets/stills/' + w.id + '-' + (gallery.i + 1) + '.jpg';
    $('#lbImg').alt = pick(w.title) + ' ' + t('d.stills') + ' ' + (gallery.i + 1);
    $('#lbCap').textContent = pick(w.title) + ' · ' + t('d.stills') + ' ' + (gallery.i + 1) + ' / 3 · ' + t('card.ex');
  }
  $('#lbPrev').addEventListener('click', function () { showStill(gallery.i - 1); });
  $('#lbNext').addEventListener('click', function () { showStill(gallery.i + 1); });
  $('#lbClose').addEventListener('click', function () { closeDialog(lb); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); showStill(gallery.i - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); showStill(gallery.i + 1); }
  });
  [lb, $('#mailDlg'), $('#ottDlg')].forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) closeDialog(d); }); // 바깥을 누르면 닫기
  });

  /* ---------- 메일 보내기 창 ---------- */
  var mailDlg = $('#mailDlg'), mSubj = $('#mSubj'), mBody = $('#mBody');
  function mailLinks() {
    var s = mSubj.value, b = mBody.value;
    $('#mApp').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b);
    $('#mGmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(EMAIL) + '&su=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b);
  }
  function openMail(subject, body) {
    mSubj.value = subject; mBody.value = body;
    $('#mHint').textContent = t('m.hint');
    mailLinks();
    openDialog(mailDlg);
    setTimeout(function () { mBody.focus(); try { var p = body.indexOf(t('m.write')); if (p >= 0) mBody.setSelectionRange(p, p + t('m.write').length); } catch (e) {} }, 30);
  }
  mSubj.addEventListener('input', mailLinks);
  mBody.addEventListener('input', mailLinks);
  function copyText(txt) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt);
    return new Promise(function (res, rej) {
      var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      mailDlg.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      mailDlg.removeChild(ta); ok ? res() : rej();
    });
  }
  $('#mCopy').addEventListener('click', function () {
    var txt = t('m.to') + ': ' + EMAIL + '\n' + t('m.subject') + ': ' + mSubj.value + '\n\n' + mBody.value;
    copyText(txt).then(function () { $('#mHint').textContent = t('m.copied'); }, function () { $('#mHint').textContent = t('m.copyfail'); mBody.focus(); mBody.select(); });
  });
  function sig() { return '\n\n' + t('m.from') + '\n'; }
  function mailFor(kind, id) {
    if (kind === 'general') return openMail(t('m.subj') + ' ' + t('m.general'), t('m.hello') + '\n\n' + t('m.write') + sig());
    var w = D.works.filter(function (x) { return x.id === id; })[0]; if (!w) return;
    var title = pick(w.title) + (lang === 'ko' ? '' : ' (' + w.title[0] + ')');
    var what = t(kind);
    openMail(t('m.subj') + ' ' + pick(w.title) + ' · ' + what,
      t('m.hello') + '\n\n' + t('m.work') + ': ' + title + '\n' + t('m.kind') + ': ' + what + '\n\n' + t('m.write') + sig());
  }

  /* ---------- 문의 양식 ---------- */
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#f-name').value.trim(), email = $('#f-email').value.trim(), msg = $('#f-msg').value.trim();
    var err = '', focus = null;
    if (!name) { err = t('c.errname'); focus = '#f-name'; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err = t('c.erremail'); focus = '#f-email'; }
    else if (!msg) { err = t('c.errmsg'); focus = '#f-msg'; }
    var box = $('#err');
    if (err) { box.textContent = err; box.hidden = false; $(focus).focus(); return; }
    box.hidden = true;
    var typeEl = $('input[name="type"]:checked');
    var typeV = typeEl ? typeEl.value : 'etc';
    var typeT = pick(D.ctypes.filter(function (c) { return c.v === typeV; })[0].t);
    var org = $('#f-org').value.trim(), country = $('#f-country').value.trim(), use = $('#f-use').value.trim();
    var wid = $('#f-work').value, w = D.works.filter(function (x) { return x.id === wid; })[0];
    var lines = [t('m.hello'), '', t('c.type') + ': ' + typeT];
    if (w) lines.push(t('c.work') + ': ' + pick(w.title) + (lang === 'ko' ? '' : ' (' + w.title[0] + ')'));
    if (use) lines.push(t('c.use') + ': ' + use);
    lines.push('', msg, '', t('c.name') + ': ' + name);
    if (org) lines.push(t('c.org') + ': ' + org);
    if (country) lines.push(t('c.country') + ': ' + country);
    lines.push(t('c.email') + ': ' + email);
    openMail(t('m.subj') + ' ' + typeT + ' · ' + (org || name), lines.join('\n'));
  });

  /* ---------- 상영관 안내 창 ---------- */
  var ottDlg = $('#ottDlg');

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-ott]'))) { e.preventDefault(); openDialog(ottDlg); return; }
    if ((el = e.target.closest('[data-lang]'))) { setLang(el.getAttribute('data-lang'), true); return; }
    if ((el = e.target.closest('[data-mail]'))) {
      e.preventDefault();
      var kind = el.getAttribute('data-mail');
      if (kind === 'work') mailFor(el.getAttribute('data-kind'), el.getAttribute('data-id')); else mailFor('general');
      return;
    }
    if ((el = e.target.closest('[data-type]'))) {
      var v = el.getAttribute('data-type');
      var r = $('input[name="type"][value="' + v + '"]'); if (r) r.checked = true;
      if (location.hash === '#contact') { e.preventDefault(); var c = $('#contact'); if (c) c.scrollIntoView(); $('#f-name').focus(); }
      return;
    }
    if ((el = e.target.closest('[data-status]'))) { S.status = el.getAttribute('data-status'); renderWorks(); return; }
    if ((el = e.target.closest('[data-form]'))) { S.form = el.getAttribute('data-form'); renderWorks(); return; }
    if ((el = e.target.closest('[data-fq]'))) { FQ = el.getAttribute('data-fq'); renderFaq(); return; }
    if ((el = e.target.closest('[data-jump]'))) {
      var tg = document.getElementById(el.getAttribute('data-jump')); if (tg) tg.scrollIntoView({ behavior: 'smooth' });
      $$('[data-jump]').forEach(function (b) { b.setAttribute('aria-current', String(b === el)); });
      return;
    }
    if ((el = e.target.closest('[data-reset]')) || e.target.closest('#fReset')) { resetFilters(); return; }
    if ((el = e.target.closest('[data-still]'))) { showStill(+el.getAttribute('data-still')); openDialog(lb); return; }
    if ((el = e.target.closest('[data-gal]'))) {
      var tr = $('#galTrack'); if (tr) tr.scrollBy({ left: (+el.getAttribute('data-gal')) * tr.clientWidth * 0.8, behavior: 'smooth' }); return;
    }
    if ((el = e.target.closest('[data-top]'))) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); return; }
  });
  function resetFilters() {
    S.q = ''; S.status = 'all'; S.line = ''; S.form = ''; S.right = ''; S.terr = ''; S.sort = 'newest';
    $('#q').value = ''; $('#fLine').value = ''; $('#fRight').value = ''; $('#fTerr').value = ''; $('#fSort').value = 'newest';
    renderWorks();
  }
  [['#fLine', 'line'], ['#fRight', 'right'], ['#fTerr', 'terr'], ['#fSort', 'sort']].forEach(function (p) {
    $(p[0]).addEventListener('change', function () { S[p[1]] = this.value; renderWorks(); });
  });
  $('#q').addEventListener('input', function () { S.q = this.value.trim(); renderWorks(); });
  $('#searchForm').addEventListener('submit', function (e) {
    e.preventDefault(); S.q = $('#q').value.trim(); renderWorks();
    var g = $('#count'); if (g) g.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
  $('#qClear').addEventListener('click', function () { $('#q').value = ''; S.q = ''; renderWorks(); $('#q').focus(); });

  /* ---------- 화면 이동 ---------- */
  var curView = null, worksY = 0;
  var TITLES = { about: 'nav.about', business: 'nav.biz', works: 'nav.works', buyers: 'nav.buyers', support: 'nav.support' };
  function route(fromLang) {
    var h = decodeURIComponent(location.hash.slice(1));
    var view = 'home', anchor = null, wid = null;
    if (!h || h === 'home' || h === 'top') view = 'home';
    else if (h.indexOf('work-') === 0) { view = 'work'; wid = h.slice(5); }
    else if (ANCHORS[h] || h === 'buyers') view = h;
    else {
      Object.keys(ANCHORS).forEach(function (v) { if (ANCHORS[v].indexOf(h) >= 0) { view = v; anchor = h; } });
    }
    if (curView === 'works' && view !== 'works' && !fromLang) worksY = scrollY;
    var changed = view !== curView;
    $$('[data-view]').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== view; });
    $$('.nav a[data-v]').forEach(function (a) {
      var on = a.getAttribute('data-v') === view || (view === 'work' && a.getAttribute('data-v') === 'works');
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (view === 'works') renderWorks();
    if (view === 'work') renderDetail(wid);
    else if (TITLES[view]) document.title = t(TITLES[view]) + ' | ' + t('brand');
    else document.title = t('doc.title');
    curView = view;
    onScroll();
    if (fromLang) return;
    if (anchor) {
      requestAnimationFrame(function () { var el = document.getElementById(anchor); if (el) el.scrollIntoView(); });
    } else if (changed || view === 'home') {
      if (view === 'works' && worksY) { var y = worksY; requestAnimationFrame(function () { scrollTo(0, y); }); }
      else scrollTo(0, 0);
      if (view !== 'home') { var m = $('#main'); try { m.focus({ preventScroll: true }); } catch (e) {} }
    }
  }
  window.addEventListener('hashchange', function () { route(false); });

  /* ---------- 머리글, 목차 표시 ---------- */
  var top = $('#top');
  function onScroll() {
    top.classList.toggle('solid', !(curView === 'home' || curView === 'work') || scrollY > 20);
    var box = $('[data-view="' + curView + '"] .subnav');
    if (!box) return;
    var links = $$('a', box), y = scrollY + 200, cur = null;
    links.forEach(function (a) { var el = document.getElementById(a.getAttribute('href').slice(1)); if (el && el.offsetTop <= y) cur = a; });
    links.forEach(function (a) { a.classList.toggle('on', a === cur); });
    if (cur) {
      var par = cur.parentNode; var l = cur.offsetLeft - par.clientWidth / 2 + cur.clientWidth / 2;
      if (Math.abs(par.scrollLeft - l) > 40) par.scrollLeft = l;
    }
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 먼지 ---------- */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var dust = $('.dust'), html = '';
    for (var i = 0; i < 26; i++) {
      var s = (Math.random() * 2.4 + 1).toFixed(1);
      html += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (35 + Math.random() * 60).toFixed(1) + '%;width:' + s + 'px;height:' + s + 'px;--o:' + (Math.random() * .5 + .2).toFixed(2) + ';--dx:' + (Math.random() * 60 - 30).toFixed(0) + 'px;animation-duration:' + (8 + Math.random() * 10).toFixed(1) + 's;animation-delay:-' + (Math.random() * 12).toFixed(1) + 's"></i>';
    }
    dust.innerHTML = html;
  }

  setLang(initialLang(), false);
})();
