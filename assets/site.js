/* 씨네봄 공식 홈페이지 동작 (2026-12-13 개편)
   언어 4개, 화면 이동(홈·회사 소개·사업 안내·판권 마켓·작품 상세·해외 바이어·고객센터), 첫 화면 넘김,
   작품 검색·필터, 작품 상세, 자주 묻는 질문, 메일 보내기 창, 상영관 안내 창 */
(function () {
  'use strict';
  var T = window.CB_T, D = window.CB_D, N = window.CB_N, C = window.CB_C;
  Object.keys(D.t).forEach(function (k) { T[k] = D.t[k]; });
  Object.keys(N.t).forEach(function (k) { T[k] = N.t[k]; });
  Object.keys(C.t).forEach(function (k) { T[k] = C.t[k]; });

  var EMAIL = 'contact@example.com'; // 포트폴리오용 예시 주소
  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hant' };
  var VIEWS = ['home', 'company', 'business', 'market', 'collections', 'buyers', 'support'];
  /* 예전 주소(#works, #contact, #about …)도 새 화면으로 보냅니다 */
  var ALIAS = {
    works: ['market'], contact: ['support', 'ask'], ask: ['support', 'ask'], faq: ['support', 'faq'], notice: ['support', 'notice'],
    deal: ['market', 'deal'], titles: ['market', 'titles'], custom: ['collections', 'custom'], packages: ['collections'],
    about: ['company', 'c-about'], principles: ['company', 'c-pr'], status: ['company', 'c-st'], partners: ['company', 'c-pt'],
    flow: ['business', 'b-flow'], revenue: ['business', 'b-rev'], halls: ['business', 'b-ott'], people: ['business', 'b-ott'], scope: ['business', 'b-ott'],
    sites: ['home']
  };
  var VIEW_TITLE = { company: 'n.company', business: 'n.business', market: 'n.market', collections: 'cl.t', buyers: 'n.buyers', support: 'n.support' };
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
  function workById(id) { return D.works.filter(function (x) { return x.id === id; })[0]; }

  /* ---------- 글꼴: 일본어·중국어 제목 글꼴은 그 언어를 고를 때만 불러옵니다 ---------- */
  var FONT = { ja: 'Noto+Serif+JP', zh: 'Noto+Serif+TC' };
  function ensureFont(l) {
    if (!FONT[l] || document.getElementById('font-' + l)) return;
    var ln = document.createElement('link');
    ln.id = 'font-' + l; ln.rel = 'stylesheet';
    ln.href = 'https://fonts.googleapis.com/css2?family=' + FONT[l] + ':wght@500;600&display=swap';
    document.head.appendChild(ln);
  }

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
    ensureFont(l);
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

  /* ---------- 작품 정보 도우미 ---------- */
  var newest = D.works.reduce(function (m, w) { return w.added > m ? w.added : m; }, '');
  function isNew(w) { return (Date.parse(newest) - Date.parse(w.added)) / 864e5 <= 5; }
  function runtimeTotal(w) { return w.eps ? w.eps * w.runtime : w.runtime; }
  function runtimeText(w) { return w.eps ? t('u.series', { e: w.eps, n: w.runtime }) : t('u.min', { n: w.runtime }); }
  function langText(w) { return w.langs.map(function (s) { return o('lang', s); }).join(', '); }
  function subsText(w) { return w.subs.length ? w.subs.map(function (s) { return o('lang', s); }).join(', ') : ''; }
  function isOpen(s) { return s === 'ok' || s === 'talk'; }
  /* 문의 가능한 지역 (전 세계를 맨 앞에) */
  function openTerritories(w) {
    var seen = {};
    w.rights.forEach(function (r) { Object.keys(r.t).forEach(function (k) { if (isOpen(r.t[k])) seen[k] = 1; }); });
    var keys = Object.keys(D.opt.terr).filter(function (k) { return seen[k]; });
    return keys.map(function (k) { return o('terr', k); });
  }
  function openRights(w) { return w.rights.filter(function (r) { return Object.keys(r.t).some(function (k) { return isOpen(r.t[k]); }); }); }
  function statusBadge(w) { return '<span class="sb s-' + w.status + '">' + esc(o('status', w.status)) + '</span>'; }
  var CHECK = '<svg class="chk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7.5 12.3 3 3 6-6.3"/></svg>';

  /* 판권 마켓 작품 카드: 포스터, 제목, 형식·장르, 언어, 러닝타임 */
  function workCard(w) {
    var subs = subsText(w);
    return '<a class="mcard" href="#work-' + w.id + '">' +
      '<span class="mposter"><img src="assets/posters/' + w.id + '.jpg" alt="" loading="lazy" width="360" height="540">' +
        '<span class="ln ln-' + w.line + '">' + esc(o('line', w.line)) + '</span>' + statusBadge(w) +
        '<span class="ex">' + esc(t('card.ex')) + (isNew(w) ? ' · ' + esc(t('card.new')) : '') + '</span></span>' +
      '<span class="mbody">' +
        '<span class="mt"><b>' + esc(pick(w.title)) + '</b><span class="chkw" title="' + esc(t('mk.checked')) + '">' + CHECK + '<span class="sr">' + esc(t('mk.checked')) + '</span></span></span>' +
        '<span class="mline">' + esc(o('form', w.form)) + ' · ' + esc(pick(w.genre)) + '</span>' +
        '<span class="mline">' + esc(langText(w)) + (subs ? '<span class="dim"> · ' + esc(t('mk.subs')) + ' ' + esc(subs) + '</span>' : '') + '</span>' +
        '<span class="mline"><em>' + esc(t('sp.runtime')) + '</em> ' + esc(runtimeText(w)) + '</span>' +
        '<span class="mline rate"><span class="star">★ ' + w.critic.avg.toFixed(1) + '</span> ' + esc(t('card.critic')) + (w.awards.length ? ' · ' + esc(t('card.awards', { n: w.awards.length })) : '') + '</span>' +
      '</span></a>';
  }

  /* ---------- 테마별 기획전 ---------- */
  var PMEDIA = ['svod', 'avod', 'tvod', 'tv', 'theatrical', 'festival', 'airline', 'edu'];
  var TERRS = Object.keys(D.opt.terr).filter(function (k) { return k !== 'world'; });
  function collById(id) { return C.list.filter(function (c) { return c.id === id; })[0]; }
  function collWorks(c) { return c.works.map(workById).filter(Boolean); }
  function rs(w, m, k) { var x = w.rights.filter(function (r) { return r.r === m; })[0]; return x ? (x.t[k] || x.t.world || null) : null; }
  function openTerrs(w, m) { return TERRS.filter(function (k) { return isOpen(rs(w, m, k)); }); }
  function terrText(list) { if (!list.length) return t('cl.dash'); if (list.length === TERRS.length) return o('terr', 'world'); return list.map(function (k) { return o('terr', k); }).join(', '); }
  function pkg(c) {
    var ws = collWorks(c);
    return PMEDIA.map(function (m) {
      var all = TERRS.filter(function (k) { return ws.every(function (w) { return isOpen(rs(w, m, k)); }); });
      var some = TERRS.filter(function (k) { return all.indexOf(k) < 0 && ws.some(function (w) { return isOpen(rs(w, m, k)); }); });
      var n = ws.filter(function (w) { return openTerrs(w, m).length > 0; }).length;
      return { m: m, all: all, some: some, n: n, of: ws.length };
    }).filter(function (p) { return p.n > 0; });
  }
  function pkgTerrs(p) { return TERRS.filter(function (k) { return p.some(function (x) { return x.all.indexOf(k) >= 0; }); }); }
  function pkgMedia(p) { var l = p.filter(function (x) { return x.all.length; }).map(function (x) { return oShort(x.m); }); return l.length ? l.join(', ') : t('cl.dash'); }
  function totalMin(ws) { return ws.reduce(function (s, w) { return s + runtimeTotal(w); }, 0); }
  function formsText(ws) {
    var cnt = {}, order = [];
    ws.forEach(function (w) { if (!cnt[w.form]) { cnt[w.form] = 0; order.push(w.form); } cnt[w.form]++; });
    return order.map(function (f) { return o('form', f) + ' ' + cnt[f]; }).join(' · ');
  }
  function commonSubs(ws) {
    var talk = ws.filter(function (w) { return w.langs.indexOf('none') < 0; });
    var common = talk.length ? talk[0].subs.filter(function (s) { return talk.every(function (w) { return w.subs.indexOf(s) >= 0; }); }) : [];
    var txt = common.length ? common.map(function (s) { return o('lang', s); }).join(', ') : t('cl.dash');
    if (talk.length < ws.length) txt += ' (' + t('cl.nodlg') + ')';
    return txt;
  }
  function cellClass(w, m) {
    var x = w.rights.filter(function (r) { return r.r === m; })[0]; if (!x) return 'none';
    var st = TERRS.map(function (k) { return rs(w, m, k); });
    if (st.indexOf('ok') >= 0) return 'ok';
    if (st.indexOf('talk') >= 0) return 'talk';
    if (st.indexOf('sold') >= 0) return 'sold';
    return 'no';
  }
  function cposter(c) {
    var ws = collWorks(c);
    return '<span class="cposter" style="--ac:' + c.ac + '"><span class="cp-imgs">' + ws.slice(0, 3).map(function (w) {
      return '<img src="assets/posters/' + w.id + '.jpg" alt="" loading="lazy" width="360" height="540">';
    }).join('') + '</span><span class="cp-tx"><span class="cp-label">' + esc(t('cl.label')) + '</span><span class="cp-name">' + esc(c.name) + '</span><span class="cp-sub">' + esc(pick(c.sub)) + '</span><span class="cp-n">' + esc(t('cl.filmsen', { n: ws.length })) + '</span></span></span>';
  }
  function kwChips(c) { return c.kw.map(function (k) { return '<span class="chip">' + esc(pick(k)) + '</span>'; }).join(''); }
  function collCard(c) {
    var ws = collWorks(c), p = pkg(c);
    return '<article class="ccard" style="--ac:' + c.ac + '">' +
      '<a class="ccard-p" href="#collection-' + c.id + '" tabindex="-1" aria-hidden="true">' + cposter(c) + '</a>' +
      '<div class="ccard-b">' +
        '<p class="ccard-meta"><span class="badge">' + esc(t('cl.badge')) + '</span><span class="badge ghost">' + esc(t('card.ex')) + '</span><span>' + esc(t('cl.films', { n: ws.length })) + ' · ' + esc(t('cl.total', { n: totalMin(ws) })) + '</span></p>' +
        '<h3><a href="#collection-' + c.id + '">' + esc(c.name) + '</a></h3>' +
        '<p class="ccard-sub">' + esc(pick(c.sub)) + '</p>' +
        '<p class="ccard-tag">' + esc(pick(c.tag)) + '</p>' +
        '<p class="kwrow">' + kwChips(c) + '</p>' +
        '<dl class="ccard-dl"><div><dt>' + esc(t('cl.terr')) + '</dt><dd>' + esc(terrText(pkgTerrs(p))) + '</dd></div><div><dt>' + esc(t('cl.media')) + '</dt><dd>' + esc(pkgMedia(p)) + '</dd></div></dl>' +
        '<ul class="cthumbs">' + ws.map(function (w) {
          return '<li><a href="#work-' + w.id + '"><img src="assets/posters/' + w.id + '.jpg" alt="" loading="lazy" width="360" height="540"><span><b>' + esc(pick(w.title)) + '</b><small>' + esc(o('form', w.form)) + ' · ' + esc(runtimeText(w)) + '</small></span></a></li>';
        }).join('') + '</ul>' +
        '<div class="cta"><a class="btn line sm" href="#collection-' + c.id + '">' + esc(t('cl.view')) + ' →</a><button class="btn brand sm" type="button" data-mail="coll" data-kind="cl.inq" data-id="' + c.id + '">' + IC_MAIL + '<span>' + esc(t('cl.inq')) + '</span></button></div>' +
      '</div></article>';
  }
  function renderCollection(id) {
    var c = collById(id), box = $('#cdetail');
    if (!c) {
      box.innerHTML = '<section class="sec"><div class="wrap"><a class="link" href="#collections">' + esc(t('cl.back')) + '</a><h1 class="h-serif">' + esc(t('cl.notfound')) + '</h1></div></section>';
      document.title = t('cl.notfound') + ' | ' + t('brand');
      return;
    }
    var ws = collWorks(c), p = pkg(c), min = totalMin(ws);
    var info = [
      ['cl.comp', formsText(ws)], ['cl.runtime', t('cl.total', { n: min })], ['cl.terr', terrText(pkgTerrs(p))],
      ['cl.media', pkgMedia(p)], ['cl.subs', commonSubs(ws)], ['cl.deal', t('cl.dealv')], ['dt.status', o('status', 'open')]
    ].map(function (r) { return '<div><dt>' + esc(t(r[0])) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    var crit = [pick(c.focus), t('cl.cr2'), t('cl.cr3'), t('cl.cr4'), t('cl.cr5')].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var rows = ws.map(function (w, i) {
      var open = w.rights.filter(function (r) { return PMEDIA.indexOf(r.r) >= 0; }).map(function (r) {
        var cl = cellClass(w, r.r); return '<span class="rchip r-' + cl + '"><span class="dotc"></span>' + esc(oShort(r.r)) + '</span>';
      }).join('');
      var other = lang === 'ko' ? w.title[1] : w.title[0] === pick(w.title) ? w.title[1] : w.title[0];
      return '<li class="crow">' +
        '<span class="crow-n">0' + (i + 1) + '</span>' +
        '<a class="crow-p" href="#work-' + w.id + '" tabindex="-1" aria-hidden="true"><img src="assets/posters/' + w.id + '.jpg" alt="" loading="lazy" width="360" height="540"></a>' +
        '<div class="crow-b">' +
          '<p class="crow-t"><a href="#work-' + w.id + '">' + esc(pick(w.title)) + '</a><span class="chkw" title="' + esc(t('mk.checked')) + '">' + CHECK + '<span class="sr">' + esc(t('mk.checked')) + '</span></span><span class="dim">' + esc(other) + '</span></p>' +
          '<p class="mline">' + esc(o('form', w.form)) + ' · ' + esc(pick(w.genre)) + ' · ' + esc(runtimeText(w)) + ' · ' + esc(langText(w)) + (w.subs.length ? ' · ' + esc(t('mk.subs')) + ' ' + esc(subsText(w)) : '') + '</p>' +
          '<p class="crow-log">' + esc(pick(w.log)) + '</p>' +
          '<p class="crow-r">' + open + '</p>' +
        '</div>' +
        '<div class="crow-s"><span class="sb s-' + w.status + '">' + esc(o('status', w.status)) + '</span><span class="star">★ ' + w.critic.avg.toFixed(1) + '</span><a class="link" href="#work-' + w.id + '">' + esc(t('cl.open')) + ' →</a></div>' +
      '</li>';
    }).join('');
    var prow = p.map(function (x) {
      var some = x.some.length || x.n < x.of ? t('cl.nn', { n: x.n, m: x.of }) + (x.some.length ? ' · ' + terrText(x.some) : '') : t('cl.dash');
      return '<tr><td>' + esc(o('right', x.m)) + '</td><td class="' + (x.all.length ? 'r-ok' : 'r-no') + '"><span class="dotc"></span>' + esc(terrText(x.all)) + '</td><td data-h="' + esc(t('cl.h.some')) + '">' + esc(x.all.length && x.n === x.of && !x.some.length ? t('cl.dash') : some) + '</td></tr>';
    }).join('');
    var mhead = PMEDIA.map(function (m) { return '<th scope="col">' + esc(oShort(m)) + '</th>'; }).join('');
    var mrows = ws.map(function (w) {
      return '<tr><th scope="row"><a href="#work-' + w.id + '">' + esc(pick(w.title)) + '</a></th>' + PMEDIA.map(function (m) {
        var cl = cellClass(w, m), txt;
        if (cl === 'none') txt = t('cl.dash');
        else if (cl === 'ok' || cl === 'talk') txt = terrText(openTerrs(w, m));
        else txt = o('rstat', cl);
        return '<td class="r-' + cl + '"><span class="dotc"></span>' + esc(txt) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    var others = C.list.filter(function (x) { return x.id !== c.id; }).map(function (x) {
      return '<a class="cmini" href="#collection-' + x.id + '">' + cposter(x) + '<span class="cmini-t"><b>' + esc(x.name) + '</b><small>' + esc(t('cl.films', { n: collWorks(x).length })) + ' · ' + esc(t('cl.total', { n: totalMin(collWorks(x)) })) + '</small></span></a>';
    }).join('');
    box.innerHTML =
      '<section class="dhero chero" style="--ac:' + c.ac + '">' +
        '<div class="dhero-bg" style="background-image:url(assets/stills/' + ws[0].id + '-1.jpg)" aria-hidden="true"></div>' +
        '<div class="wrap">' +
          '<p class="crumb"><a href="#home">' + esc(t('n.home')) + '</a> › <a href="#market">' + esc(t('n.market')) + '</a> › <a href="#collections">' + esc(t('cl.t')) + '</a> › <span>' + esc(c.name) + '</span></p>' +
          '<div class="dhero-in">' +
            '<div class="dposter cwrap">' + cposter(c) + '</div>' +
            '<div class="dmain">' +
              '<div class="dtags"><span class="badge">' + esc(t('cl.badge')) + '</span><span class="badge ghost">' + esc(t('card.ex')) + '</span>' + '<span class="sb s-open">' + esc(o('status', 'open')) + '</span></div>' +
              '<h1>' + esc(c.name) + '</h1>' +
              '<p class="dsub">' + esc(pick(c.sub)) + '</p>' +
              '<p class="dmeta"><span>' + esc(t('cl.films', { n: ws.length })) + '</span><span>' + esc(t('cl.total', { n: min })) + '</span><span>' + esc(formsText(ws)) + '</span></p>' +
              '<p class="dlog">' + esc(pick(c.tag)) + '</p>' +
              '<p class="kwrow">' + kwChips(c) + '</p>' +
              '<div class="cta"><button class="btn brand" type="button" data-mail="coll" data-kind="cl.inq" data-id="' + c.id + '">' + IC_MAIL + '<span>' + esc(t('cl.inq')) + '</span></button><button class="btn line" type="button" data-mail="coll" data-kind="cl.sheet" data-id="' + c.id + '">' + IC_DOC + '<span>' + esc(t('cl.sheet')) + '</span></button></div>' +
            '</div>' +
            '<aside class="rinfo">' +
              '<h2>' + esc(t('cl.pi')) + '</h2><dl>' + info + '</dl>' +
              '<button class="btn brand wide" type="button" data-mail="coll" data-kind="cl.inq" data-id="' + c.id + '">' + IC_MAIL + '<span>' + esc(t('cl.inq')) + '</span></button>' +
              '<button class="btn line wide" type="button" data-mail="custom"><span>' + esc(t('cu.btn')) + '</span></button>' +
            '</aside>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<nav class="tabs" aria-label="' + esc(c.name) + '"><div class="wrap tabs-in">' +
        '<a href="#collection-' + c.id + '" data-jump="c-intent">' + esc(t('cl.tab1')) + '</a>' +
        '<a href="#collection-' + c.id + '" data-jump="c-works">' + esc(t('cl.tab2')) + '</a>' +
        '<a href="#collection-' + c.id + '" data-jump="c-rights">' + esc(t('cl.tab3')) + '</a>' +
        '<a href="#collection-' + c.id + '" data-jump="c-custom">' + esc(t('cl.tab4')) + '</a>' +
      '</div></nav>' +
      '<section class="sec" id="c-intent"><div class="wrap syn-row top">' +
        '<div><h2 class="h-serif">' + esc(t('cl.tab1')) + '</h2><p class="syn">' + esc(pick(c.intent)) + '</p><p class="notice"><b>' + esc(t('works.nb')) + '</b><span>' + esc(t('cl.sample')) + '</span></p></div>' +
        '<aside class="card crit"><h3>' + esc(t('cl.crit')) + '</h3><ul class="ticks">' + crit + '</ul><h3 class="h4">' + esc(t('cl.kw')) + '</h3><p class="kwrow">' + kwChips(c) + '</p></aside>' +
      '</div></section>' +
      '<section class="sec alt" id="c-works"><div class="wrap"><h2 class="h-serif sm">' + esc(t('cl.list')) + '</h2><ol class="clist">' + rows + '</ol></div></section>' +
      '<section class="sec" id="c-rights"><div class="wrap">' +
        '<h2 class="h-serif sm">' + esc(t('cl.avail')) + '</h2><p class="lead sm">' + esc(t('cl.availd')) + '</p>' +
        '<div class="tbl"><table class="t stack ptable"><thead><tr><th scope="col">' + esc(t('cl.media')) + '</th><th scope="col">' + esc(t('cl.h.all')) + '</th><th scope="col">' + esc(t('cl.h.some')) + '</th></tr></thead><tbody>' + prow + '</tbody></table></div>' +
        '<h2 class="h-serif sm mt2">' + esc(t('cl.matrix')) + '</h2><p class="lead sm">' + esc(t('cl.matrixd')) + '</p>' +
        '<div class="tbl mtx-wrap"><table class="t mtx"><thead><tr><th scope="col">' + esc(t('cl.title')) + '</th>' + mhead + '</tr></thead><tbody>' + mrows + '</tbody></table></div>' +
        '<p class="note">' + esc(t('d.excl')) + ' ' + esc(t('d.rnote')) + '</p>' +
      '</div></section>' +
      '<section class="sec alt" id="c-custom"><div class="wrap cu-box">' +
        '<div><p class="eyebrow">' + esc(t('cu.k')) + '</p><p class="cu-slogan big">' + esc(t('cu.slogan')) + '</p><p class="lead">' + esc(t('cu.mini')) + '</p><p class="cu-note">' + esc(t('cu.note')) + '</p></div>' +
        '<div class="cta"><button class="btn brand" type="button" data-mail="custom"><span>' + esc(t('cu.btn')) + '</span></button><a class="btn line" href="#collections" data-jump="custom">' + esc(t('cu.more')) + ' →</a></div>' +
      '</div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec-head"><p class="eyebrow">' + esc(t('cl.others')) + '</p><a class="link" href="#collections">' + esc(t('h.all')) + '</a></div><div class="cminis">' + others + '</div></div></section>' +
      '<section class="band"><div class="wrap band-in"><div><h2 class="h-serif">' + esc(t('dt.band.t')) + '</h2><p>' + esc(t('dt.band.d')) + '</p></div>' +
        '<a class="btn line" href="#ask" data-type="package" data-work="c:' + esc(c.id) + '">' + esc(t('n.ask')) + ' →</a></div></section>';
    document.title = c.name + ' | ' + t('cl.t') + ' | ' + t('brand');
  }

  /* ---------- 고정 내용 ---------- */
  var faqCat = 'all';
  function stepList(sel) {
    var el = $(sel); if (!el) return;
    el.innerHTML = D.buy.map(function (b, i) { return '<li><span class="num">0' + (i + 1) + '</span><b>' + esc(pick(b.t)) + '</b><p>' + esc(pick(b.d)) + '</p></li>'; }).join('');
  }
  function noticeItems(list) {
    return list.map(function (n) {
      var inner = '<time>' + esc(n.d) + '</time><span>' + esc(pick(n.t)) + '</span>';
      return '<li>' + (n.href ? '<a href="' + esc(n.href) + '">' + inner + '</a>' : '<div>' + inner + '</div>') + '</li>';
    }).join('');
  }
  function renderFaq() {
    $('#faqCats').innerHTML = [{ v: 'all', t: T['sp2.all'] }].concat(N.faqCats).map(function (c) {
      var n = c.v === 'all' ? N.faq.length : N.faq.filter(function (f) { return f.c === c.v; }).length;
      return '<button type="button" class="chip" data-faq="' + c.v + '" aria-pressed="' + (faqCat === c.v) + '">' + esc(pick(c.t)) + '<span class="n">' + n + '</span></button>';
    }).join('');
    $('#faqList').innerHTML = N.faq.filter(function (f) { return faqCat === 'all' || f.c === faqCat; }).map(function (f) {
      var cat = N.faqCats.filter(function (c) { return c.v === f.c; })[0];
      return '<details><summary><span class="qk">' + esc(pick(cat.t)) + '</span>' + esc(pick(f.q)) + '</summary><p>' + esc(pick(f.a)) + '</p></details>';
    }).join('');
  }
  function renderStatic() {
    $('#info').innerHTML = D.info.map(function (r) {
      var v = pick(r[1]);
      if (v.indexOf('@') > 0) v = '<a href="mailto:' + EMAIL + '" data-mail="general">' + esc(v) + '</a>';
      else v = esc(v);
      return '<tr><th scope="row">' + esc(pick(r[0])) + '</th><td>' + v + '</td></tr>';
    }).join('');
    $('#values').innerHTML = D.values.map(function (v, i) { return '<div class="card"><span class="num">0' + (i + 1) + '</span><h3>' + esc(pick(v.t)) + '</h3><p>' + esc(pick(v.d)) + '</p></div>'; }).join('');
    $('#biz').innerHTML = D.biz.map(function (b, i) {
      return '<div class="card"><span class="num">0' + (i + 1) + '</span><h3>' + esc(pick(b.t)) + '</h3><p>' + esc(pick(b.d)) + '</p><p class="rv"><span>' + esc(t('biz.rev')) + '</span>' + esc(pick(b.r)) + '</p></div>';
    }).join('');
    $('#scopeList').innerHTML = D.scope.map(function (g) {
      return '<div><dt>' + esc(pick(g.k)) + '</dt><dd>' + g.v.map(function (v) { return '<span class="chip">' + esc(pick(v)) + '</span>'; }).join('') + '</dd></div>';
    }).join('');
    $('#hallsGrid').innerHTML = D.halls.map(function (h) {
      return '<div class="card hall"><span class="chip">' + esc(pick(h.tag)) + '</span><h3>' + esc(pick(h.t)) + '</h3><p>' + esc(pick(h.d)) + '</p><ul class="ticks">' + h.p.map(function (p) { return '<li>' + esc(pick(p)) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    var h3 = t('people.h3');
    $('#peopleBody').innerHTML = D.people.map(function (r) { return '<tr><td>' + esc(pick(r[0])) + '</td><td>' + esc(pick(r[1])) + '</td><td data-h="' + esc(h3) + '">' + esc(pick(r[2])) + '</td></tr>'; }).join('');
    var r3 = t('rev.h3');
    $('#revBody').innerHTML = D.revenue.map(function (r) { return '<tr><td>' + esc(pick(r[0])) + '</td><td>' + esc(pick(r[1])) + '</td><td data-h="' + esc(r3) + '">' + esc(pick(r[2])) + '</td></tr>'; }).join('');
    $('#revNote2').textContent = pick(D.revNote2);
    $('#openList').innerHTML = D.openList.map(function (x) { return '<li>' + esc(pick(x)) + '</li>'; }).join('');
    $('#saleList').innerHTML = D.saleList.map(function (x) { return '<li>' + esc(pick(x)) + '</li>'; }).join('');
    $('#prGrid').innerHTML = D.principles.map(function (p) { return '<div class="card"><h3>' + esc(pick(p.t)) + '</h3><p>' + esc(pick(p.d)) + '</p></div>'; }).join('');
    $('#stNow').innerHTML = D.statusNow.map(function (r) { return '<tr><th scope="row">' + esc(pick(r[0])) + '</th><td>' + esc(pick(r[1])) + '</td></tr>'; }).join('');
    $('#stPlan').innerHTML = D.statusPlan.map(function (r) { return '<li><b>' + esc(pick(r[0])) + '</b><span>' + esc(pick(r[1])) + '</span></li>'; }).join('');
    $('#ptGrid').innerHTML = D.partners.map(function (p) { return '<div class="card"><h3>' + esc(pick(p.t)) + '</h3><p>' + esc(pick(p.d)) + '</p><a class="more" href="#ask" data-type="' + p.type + '">' + esc(t('pt.go')) + '</a></div>'; }).join('');
    stepList('#buySteps'); stepList('#buySteps2');
    $('#rightsAll').innerHTML = Object.keys(D.opt.right).map(function (k) { return '<span class="chip">' + esc(o('right', k)) + '</span>'; }).join('');
    $('#terrAll').innerHTML = Object.keys(D.opt.terr).map(function (k) { return '<span class="chip">' + esc(o('terr', k)) + '</span>'; }).join('');
    $('#numRights').textContent = Object.keys(D.opt.right).length;
    $('#homeNotices').innerHTML = noticeItems(N.notices.slice(0, 4));
    $('#allNotices').innerHTML = noticeItems(N.notices);
    renderFaq();
    var byNew = D.works.slice().sort(function (a, b) { return a.added < b.added ? 1 : a.added > b.added ? -1 : 0; });
    $('#homeStrip').innerHTML = byNew.slice(0, 6).map(workCard).join('');
    $('#buyFeat').innerHTML = byNew.filter(function (w) { return w.line === 'sale'; }).slice(0, 3).map(workCard).join('');

    // 문의 종류 (선택을 유지)
    var cur = ($('input[name="type"]:checked') || {}).value || 'rights';
    $('#types').innerHTML = D.ctypes.map(function (c) {
      return '<label class="rc"><input type="radio" name="type" value="' + c.v + '"' + (c.v === cur ? ' checked' : '') + '><span>' + esc(pick(c.t)) + '</span></label>';
    }).join('');
    // 관심 작품 (선택을 유지)
    var ws = $('#f-work'), wv = ws.value;
    ws.innerHTML = '<option value="">' + esc(t('c.nowork')) + '</option><optgroup label="' + esc(t('c.colls')) + '">' + C.list.map(function (c) {
      return '<option value="c:' + c.id + '">' + esc(c.name) + ' (' + esc(t('card.ex')) + ')</option>';
    }).join('') + '</optgroup><optgroup label="' + esc(t('c.titles')) + '">' + D.works.map(function (w) {
      return '<option value="' + w.id + '">' + esc(pick(w.title)) + ' (' + esc(t('card.ex')) + ')</option>';
    }).join('') + '</optgroup>';
    $('#collGrid').innerHTML = C.list.map(collCard).join('');
    $('#cuEx').innerHTML = C.examples.map(function (x) { return '<li><span class="chip">' + esc(pick(x.tag)) + '</span><b>' + esc(pick(x.t)) + '</b><p>' + esc(pick(x.d)) + '</p></li>'; }).join('');
    ws.value = wv;
    // 필터 선택지
    fillSelect('#fLine', [['', t('f.anyline')]].concat(Object.keys(D.opt.line).map(function (k) { return [k, o('line', k)]; })), S.line);
    fillSelect('#fForm', [['', t('f.anyform')]].concat(Object.keys(D.opt.form).map(function (k) { return [k, o('form', k)]; })), S.form);
    fillSelect('#fRight', [['', t('f.anyright')]].concat(Object.keys(D.opt.right).map(function (k) { return [k, o('right', k)]; })), S.right);
    fillSelect('#fTerr', [['', t('f.anyterr')]].concat(Object.keys(D.opt.terr).filter(function (k) { return k !== 'world'; }).map(function (k) { return [k, o('terr', k)]; })), S.terr);
    fillSelect('#fSort', Object.keys(D.opt.sort).map(function (k) { return [k, o('sort', k)]; }), S.sort);
  }
  function fillSelect(sel, opts, val) {
    var el = $(sel);
    el.innerHTML = opts.map(function (p) { return '<option value="' + esc(p[0]) + '">' + esc(p[1]) + '</option>'; }).join('');
    el.value = val;
  }

  /* ---------- 작품 목록 ---------- */
  var S = { q: '', status: 'all', line: '', form: '', right: '', terr: '', sort: 'newest' };
  function rstatus(w, right, terr) {
    for (var i = 0; i < w.rights.length; i++) {
      var r = w.rights[i];
      if (r.r !== right) continue;
      if (terr) return r.t[terr] || r.t.world || null;
      return Object.keys(r.t).some(function (k) { return isOpen(r.t[k]); }) ? 'ok' : r.t.world || 'no';
    }
    return null;
  }
  function availableIn(w, right, terr) {
    var rights = right ? [right] : w.rights.map(function (r) { return r.r; });
    return rights.some(function (k) { return isOpen(rstatus(w, k, terr)); });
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
    if (S.form && w.form !== S.form) return false;
    if ((S.right || S.terr) && !availableIn(w, S.right, S.terr)) return false;
    if (S.q) {
      var terms = S.q.toLowerCase().split(/\s+/).filter(Boolean);
      var h = HAY[w.id];
      for (var i = 0; i < terms.length; i++) if (h.indexOf(terms[i]) < 0) return false;
    }
    return true;
  }
  function sorted(list) {
    var col; try { col = new Intl.Collator(HTML_LANG[lang]); } catch (e) { col = { compare: function (a, b) { return a < b ? -1 : a > b ? 1 : 0; } }; }
    return list.slice().sort(function (a, b) {
      if (S.sort === 'rating') return b.critic.avg - a.critic.avg;
      if (S.sort === 'title') return col.compare(pick(a.title), pick(b.title));
      if (S.sort === 'short') return runtimeTotal(a) - runtimeTotal(b);
      return a.added < b.added ? 1 : a.added > b.added ? -1 : 0;
    });
  }
  function renderWorks() {
    var base = D.works.filter(function (w) { return match(w, 'status'); });
    var counts = { all: base.length, 'new': base.filter(isNew).length };
    ['open', 'talks', 'festival', 'done'].forEach(function (k) { counts[k] = base.filter(function (w) { return w.status === k; }).length; });
    $('#chips').innerHTML = Object.keys(D.opt.status).map(function (k) {
      return '<button type="button" class="chip" data-status="' + k + '" aria-pressed="' + (S.status === k) + '">' + esc(o('status', k)) + '<span class="n">' + counts[k] + '</span></button>';
    }).join('');
    var list = sorted(D.works.filter(function (w) { return match(w); }));
    $('#count').textContent = t('f.count', { n: list.length });
    $('#grid').innerHTML = list.map(workCard).join('');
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
  function mailBtn(w, kind, cls, icon) {
    return '<button class="btn ' + cls + '" type="button" data-mail="work" data-kind="' + kind + '" data-id="' + w.id + '">' + (icon || '') + '<span>' + esc(t(kind)) + '</span></button>';
  }
  var IC_PLAY = '<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>';
  var IC_DOC = '<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/></svg>';
  var IC_MAIL = '<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>';
  function renderDetail(id) {
    var w = workById(id);
    var box = $('#detail');
    if (!w) {
      box.innerHTML = '<section class="sec"><div class="wrap"><a class="link" href="#market">' + esc(t('d.back')) + '</a><h1 class="h-serif">' + esc(t('d.notfound')) + '</h1></div></section>';
      document.title = t('d.notfound') + ' | ' + t('brand');
      return;
    }
    gallery.w = w;
    var other = lang === 'ko' ? w.title[1] : lang === 'en' ? w.title[0] : w.title[0] + ' · ' + w.title[1];
    var c = w.critic;
    var terrs = openTerritories(w);
    var rightsOpen = openRights(w);
    var info = [
      ['dt.terr', terrs.join(', ') || '-'],
      ['dt.formats', rightsOpen.map(function (r) { return oShort(r.r); }).join(', ') || '-'],
      ['dt.type', t('dt.typev')],
      ['sp.release', t(w.line === 'sale' ? 'rel.sale' : 'rel.open')],
      ['dt.status', o('status', w.status)],
      ['sp.runtime', runtimeText(w)],
      ['sp.year', String(w.year)]
    ].map(function (p) { return '<div><dt>' + esc(t(p[0])) + '</dt><dd>' + esc(p[1]) + '</dd></div>'; }).join('');

    var kpis = '<div class="kpi"><span class="k">' + esc(t('d.critic')) + '</span><span class="v">' + c.avg.toFixed(1) + '<small>/ 5</small>' + stars(c.avg) + '</span><span class="s">' + esc(t('d.criticn', { n: c.n })) + (c.priv ? ' · ' + esc(t('d.private')) : '') + '</span></div>';
    if (w.aud) {
      kpis += '<div class="kpi"><span class="k">' + esc(t('d.audience')) + '</span><span class="v">' + w.aud.avg.toFixed(1) + '<small>/ 5</small>' + stars(w.aud.avg) + '</span><span class="s">' + esc(t('d.audn', { n: fmtNum(w.aud.n) })) + '</span></div>';
      kpis += '<div class="kpi"><span class="k">' + esc(t('d.score')) + '</span><span class="v">' + w.score + '<small>/ 100</small></span><span class="s">' + esc(t('d.scoret')) + '</span></div>';
    } else {
      kpis += '<div class="kpi off"><span class="k">' + esc(t('d.audience')) + '</span><span class="s">' + esc(t('d.noaud')) + '</span></div>';
    }
    var quotes = c.q.map(function (q, i) { return '<li><q>' + esc(pick(q)) + '</q><small>' + esc(t('card.critic')) + ' ' + String.fromCharCode(65 + i) + ' · ' + esc(t('card.ex')) + '</small></li>'; }).join('');
    var awards = w.awards.length ? '<ul class="awards">' + w.awards.map(function (a) {
      return '<li>' + laurel() + '<div><b>' + esc(t(a.type === 'award' ? 'd.award' : 'd.official')) + ' · ' + a.year + '</b><span>' + esc(pick(a.name)) + '</span><small>' + esc(t('d.awsample')) + '</small></div></li>';
    }).join('') + '</ul>' : '<p class="muted">' + esc(t('d.noawards')) + '</p>';
    var stills = [1, 2, 3].map(function (n, i) {
      return '<button type="button" class="still" data-still="' + i + '" aria-label="' + esc(t('d.zoom') + ' ' + (i + 1) + ' / 3') + '"><img src="assets/stills/' + w.id + '-' + n + '.jpg" alt="' + esc(pick(w.title) + ' ' + t('d.stills') + ' ' + n) + '" loading="lazy" width="720" height="405"></button>';
    }).join('');
    var rrows = [];
    w.rights.forEach(function (r) {
      Object.keys(r.t).forEach(function (k) {
        var s = r.t[k];
        rrows.push('<tr class="r-' + s + '"><td>' + esc(o('right', r.r)) + '</td><td>' + esc(o('terr', k)) + '</td><td data-h="' + esc(t('d.rh3')) + '"><span class="dotc"></span>' + esc(o('rstat', s)) + '</td></tr>');
      });
    });
    var subs = w.subs.length ? subsText(w) : t('u.nosub');
    var specs = [
      ['d.director', pick(w.dir)], ['sp.form', o('form', w.form)], ['sp.genre', pick(w.genre)], ['sp.runtime', runtimeText(w)], ['sp.year', String(w.year)], ['sp.country', t('sp.countryv')],
      ['sp.lang', langText(w)], ['sp.subs', subs], ['sp.aspect', w.aspect], ['sp.res', w.res], ['sp.sound', pick(w.sound)],
      ['sp.ai', o('ai', w.ai)], ['sp.age', o('age', w.age)]
    ].map(function (p) { return '<tr><th scope="row">' + esc(t(p[0])) + '</th><td>' + esc(p[1]) + '</td></tr>'; }).join('');
    var mats = Object.keys(D.opt.mat).map(function (k) { var s = w.mat[k] || 'na'; return '<li>' + esc(o('mat', k)) + '<span class="m-' + s + '">' + esc(o('mstat', s)) + '</span></li>'; }).join('');
    var raList = rightsOpen.map(function (r) {
      var ts = Object.keys(r.t).filter(function (k) { return isOpen(r.t[k]); }).map(function (k) { return o('terr', k) + (r.t[k] === 'talk' ? ' (' + o('rstat', 'talk') + ')' : ''); });
      return '<li><b>' + esc(o('right', r.r)) + '</b><span>' + esc(ts.join(', ')) + '</span></li>';
    }).join('');

    box.innerHTML =
      '<section class="dhero">' +
        '<div class="dhero-bg" style="background-image:url(assets/stills/' + w.id + '-1.jpg)" aria-hidden="true"></div>' +
        '<div class="wrap">' +
          '<p class="crumb"><a href="#home">' + esc(t('n.home')) + '</a> › <a href="#market">' + esc(t('n.market')) + '</a> › <span>' + esc(pick(w.title)) + '</span></p>' +
          '<div class="dhero-in">' +
            '<div class="dposter"><img src="assets/posters/' + w.id + '.jpg" alt="' + esc(pick(w.title)) + '" width="360" height="540"><span class="ex">' + esc(t('card.ex')) + '</span></div>' +
            '<div class="dmain">' +
              '<div class="dtags"><span class="badge">' + esc(o('form', w.form)) + '</span><span class="badge ghost">' + esc(o('line', w.line)) + '</span><span class="badge ghost">' + esc(o('ai', w.ai)) + '</span>' + statusBadge(w) + '</div>' +
              '<h1>' + esc(pick(w.title)) + '</h1>' +
              '<p class="dsub">' + esc(other) + '</p>' +
              '<p class="dmeta"><span>' + w.year + '</span><span>' + esc(pick(w.genre)) + '</span><span>' + esc(runtimeText(w)) + '</span><span>' + esc(o('age', w.age)) + '</span></p>' +
              '<p class="dlog">' + esc(pick(w.log)) + '</p>' +
              '<p class="ddir"><b>' + esc(t('d.director')) + '</b> ' + esc(pick(w.dir)) + '</p>' +
              '<div class="cta">' + mailBtn(w, 'd.trailerreq', 'brand', IC_PLAY) + mailBtn(w, 'd.sheet', 'line', IC_DOC) + '</div>' +
            '</div>' +
            '<aside class="rinfo">' +
              '<h2>' + esc(t('dt.ri')) + '</h2><dl>' + info + '</dl>' +
              '<button class="btn brand wide" type="button" data-mail="work" data-kind="d.mail" data-id="' + w.id + '">' + IC_MAIL + '<span>' + esc(t('dt.inq')) + '</span></button>' +
              '<button class="btn line wide" type="button" data-mail="work" data-kind="d.screener" data-id="' + w.id + '"><span>' + esc(t('d.screener')) + '</span></button>' +
            '</aside>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<nav class="tabs" aria-label="' + esc(pick(w.title)) + '"><div class="wrap tabs-in">' +
        '<a href="#work-' + w.id + '" data-jump="d-ov">' + esc(t('dt.tab1')) + '</a>' +
        '<a href="#work-' + w.id + '" data-jump="d-info">' + esc(t('dt.tab2')) + '</a>' +
        '<a href="#work-' + w.id + '" data-jump="d-rights">' + esc(t('dt.tab3')) + '</a>' +
        '<a href="#work-' + w.id + '" data-jump="d-gal">' + esc(t('dt.tab4')) + '</a>' +
      '</div></nav>' +
      '<section class="sec" id="d-ov"><div class="wrap syn-row">' +
        '<div><h2 class="h-serif">' + esc(t('d.synopsis')) + '</h2><p class="syn">' + esc(pick(w.syn)) + '</p><p class="notice"><b>' + esc(t('works.nb')) + '</b><span>' + esc(t('d.sample')) + '</span></p></div>' +
        '<button type="button" class="still big" data-still="1" aria-label="' + esc(t('d.zoom')) + '"><img src="assets/stills/' + w.id + '-2.jpg" alt="' + esc(pick(w.title) + ' ' + t('d.stills') + ' 2') + '" loading="lazy" width="720" height="405"></button>' +
      '</div></section>' +
      '<section class="sec alt" id="d-info"><div class="wrap dcols">' +
        '<div><h2 class="h-serif sm">' + esc(t('dt.tab2')) + '</h2><table class="kv"><tbody>' + specs + '</tbody></table></div>' +
        '<div><h2 class="h-serif sm">' + esc(t('dt.about')) + '</h2><p class="bio">' + esc(pick(w.bio)) + '</p>' +
          '<div class="kpis">' + kpis + '</div>' +
          '<h3 class="h4">' + esc(t('d.quotes')) + '</h3><ul class="quotes">' + quotes + '</ul>' +
          '<h3 class="h4">' + esc(t('d.awards')) + '</h3>' + awards + '</div>' +
        '<aside class="card ra"><h3>' + esc(t('dt.ra')) + '</h3><ul class="ra-list">' + raList + '</ul>' +
          '<button class="btn brand wide" type="button" data-mail="work" data-kind="d.mail" data-id="' + w.id + '">' + IC_MAIL + '<span>' + esc(t('dt.inq')) + '</span></button>' +
          '<a class="link" href="#work-' + w.id + '" data-jump="d-rights">' + esc(t('dt.more')) + ' →</a></aside>' +
      '</div></section>' +
      '<section class="sec" id="d-rights"><div class="wrap two-col top">' +
        '<div><h2 class="h-serif sm">' + esc(t('d.rights')) + '</h2><div class="tbl"><table class="t stack rtable"><thead><tr><th scope="col">' + esc(t('d.rh1')) + '</th><th scope="col">' + esc(t('d.rh2')) + '</th><th scope="col">' + esc(t('d.rh3')) + '</th></tr></thead><tbody>' + rrows.join('') + '</tbody></table></div>' +
          '<p class="note">' + esc(t('d.excl')) + ' ' + esc(t('d.rnote')) + '</p></div>' +
        '<div><h2 class="h-serif sm">' + esc(t('d.materials')) + '</h2><ul class="mat">' + mats + '</ul></div>' +
      '</div></section>' +
      '<section class="sec alt" id="d-gal"><div class="wrap">' +
        '<h2 class="h-serif sm">' + esc(t('d.stills')) + '</h2>' +
        '<div class="gallery">' + stills +
          '<div class="trailer"><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span><b>' + esc(t('d.trailer')) + '</b><p>' + esc(t('d.trailert')) + '</p>' + mailBtn(w, 'd.trailerreq', 'line sm') + '</div>' +
        '</div>' +
      '</div></section>' +
      '<section class="band"><div class="wrap band-in"><div><h2 class="h-serif">' + esc(t('dt.band.t')) + '</h2><p>' + esc(t('dt.band.d')) + '</p></div>' +
        '<a class="btn line" href="#ask" data-type="rights" data-work="' + esc(w.id) + '">' + esc(t('n.ask')) + ' →</a></div></section>';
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
    var w = workById(id); if (!w) return;
    var title = pick(w.title) + (lang === 'ko' ? '' : ' (' + w.title[0] + ')');
    var what = t(kind);
    openMail(t('m.subj') + ' ' + pick(w.title) + ' · ' + what,
      t('m.hello') + '\n\n' + t('m.work') + ': ' + title + '\n' + t('m.kind') + ': ' + what + '\n\n' + t('m.write') + sig());
  }

  function mailColl(kind, id) {
    var c = collById(id); if (!c) return;
    var what = t(kind);
    openMail(t('m.subj') + ' ' + c.name + ' · ' + what,
      t('m.hello') + '\n\n' + t('m.coll') + ': ' + c.name + (lang === 'en' ? '' : ' (' + pick(c.sub) + ')') + '\n' +
      t('m.titles') + ': ' + collWorks(c).map(function (w) { return pick(w.title); }).join(', ') + '\n' +
      t('m.kind') + ': ' + what + '\n' + t('m.need') + '\n\n' + t('m.write') + sig());
  }
  function mailCustom() {
    openMail(t('m.subj') + ' ' + t('cu.btn'),
      t('m.hello') + '\n\n' + t('m.kind') + ': ' + t('cu.btn') + '\n\n' + ['m.cu1', 'm.cu2', 'm.cu3', 'm.cu4', 'm.cu5'].map(function (k) { return t(k); }).join('\n') + '\n\n' + t('m.write') + sig());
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
    var fv = $('#f-work').value, fc = fv.indexOf('c:') === 0 ? collById(fv.slice(2)) : null;
    var w = fc ? null : workById(fv);
    var lines = [t('m.hello'), '', t('c.type') + ': ' + typeT];
    if (fc) lines.push(t('m.coll') + ': ' + fc.name + ' (' + collWorks(fc).map(function (x) { return pick(x.title); }).join(', ') + ')');
    if (w) lines.push(t('c.work') + ': ' + pick(w.title) + (lang === 'ko' ? '' : ' (' + w.title[0] + ')'));
    if (use) lines.push(t('c.use') + ': ' + use);
    lines.push('', msg, '', t('c.name') + ': ' + name);
    if (org) lines.push(t('c.org') + ': ' + org);
    if (country) lines.push(t('c.country') + ': ' + country);
    lines.push(t('c.email') + ': ' + email);
    openMail(t('m.subj') + ' ' + typeT + ' · ' + (org || name), lines.join('\n'));
  });

  /* ---------- 첫 화면 넘김 ---------- */
  var slides = $$('#slides .slide'), slIdx = 0, slTimer = null;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function showSlide(i) {
    slIdx = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.hidden = k !== slIdx; s.classList.toggle('on', k === slIdx); });
    $('#slCount').textContent = (slIdx + 1) + ' / ' + slides.length;
    $$('#slBars button').forEach(function (b, k) { b.classList.toggle('on', k === slIdx); b.setAttribute('aria-current', String(k === slIdx)); });
  }
  function startSlides() { stopSlides(); if (!reduce && curView === 'home') slTimer = setInterval(function () { showSlide(slIdx + 1); }, 7000); }
  function stopSlides() { if (slTimer) { clearInterval(slTimer); slTimer = null; } }
  var hero = $('.hero');
  hero.addEventListener('mouseenter', stopSlides);
  hero.addEventListener('mouseleave', startSlides);
  hero.addEventListener('focusin', stopSlides);
  hero.addEventListener('focusout', startSlides);

  /* ---------- 메뉴 (작은 화면) ---------- */
  var menuBtn = $('#menuBtn');
  function setMenu(open) { document.body.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', String(open)); }
  menuBtn.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });

  /* ---------- 클릭 ---------- */
  var pendingJump = null;
  function jumpTo(id) {
    var el = document.getElementById(id); if (!el) return;
    var y = el.getBoundingClientRect().top + scrollY - ($('#top').offsetHeight + 8);
    scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var el;
    if (e.target.closest('#nav a')) setMenu(false);
    if ((el = e.target.closest('[data-ott]'))) { e.preventDefault(); openDialog(ottDlg); return; }
    if ((el = e.target.closest('[data-lang]'))) { setLang(el.getAttribute('data-lang'), true); return; }
    if ((el = e.target.closest('[data-mail]'))) {
      e.preventDefault();
      var kind = el.getAttribute('data-mail');
      if (kind === 'work') mailFor(el.getAttribute('data-kind'), el.getAttribute('data-id'));
      else if (kind === 'coll') mailColl(el.getAttribute('data-kind'), el.getAttribute('data-id'));
      else if (kind === 'custom') mailCustom();
      else mailFor('general');
      return;
    }
    if ((el = e.target.closest('[data-type]'))) {
      var v = el.getAttribute('data-type');
      var r = $('input[name="type"][value="' + v + '"]'); if (r) r.checked = true;
      var fw = el.getAttribute('data-work'), sel = $('#f-work');
      if (fw && sel && sel.querySelector('option[value="' + fw + '"]')) sel.value = fw;
    }
    if ((el = e.target.closest('[data-jump]'))) {
      e.preventDefault();
      var id = el.getAttribute('data-jump'), href = el.getAttribute('href') || '';
      if (href && href !== location.hash) { pendingJump = id; location.hash = href; } else jumpTo(id);
      return;
    }
    if ((el = e.target.closest('a[href="#ask"]'))) {
      if (location.hash === '#ask') { e.preventDefault(); jumpTo('ask'); setTimeout(function () { $('#f-name').focus({ preventScroll: true }); }, 400); }
      return;
    }
    if ((el = e.target.closest('[data-search]'))) {
      e.preventDefault();
      if (location.hash !== '#market') { pendingJump = 'titles'; location.hash = '#market'; } else jumpTo('titles');
      setTimeout(function () { $('#q').focus({ preventScroll: true }); }, 450);
      return;
    }
    if ((el = e.target.closest('[data-slide]'))) { showSlide(slIdx + (+el.getAttribute('data-slide'))); return; }
    if ((el = e.target.closest('[data-go]'))) { showSlide(+el.getAttribute('data-go')); return; }
    if ((el = e.target.closest('[data-faq]'))) { faqCat = el.getAttribute('data-faq'); renderFaq(); return; }
    if ((el = e.target.closest('[data-status]'))) { S.status = el.getAttribute('data-status'); renderWorks(); return; }
    if ((el = e.target.closest('[data-reset]')) || e.target.closest('#fReset')) { resetFilters(); return; }
    if ((el = e.target.closest('[data-still]'))) { showStill(+el.getAttribute('data-still')); openDialog(lb); return; }
    if ((el = e.target.closest('[data-top]'))) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); return; }
  });
  var ottDlg = $('#ottDlg');
  function resetFilters() {
    S.q = ''; S.status = 'all'; S.line = ''; S.form = ''; S.right = ''; S.terr = ''; S.sort = 'newest';
    $('#q').value = ''; $('#fLine').value = ''; $('#fForm').value = ''; $('#fRight').value = ''; $('#fTerr').value = ''; $('#fSort').value = 'newest';
    renderWorks();
  }
  [['#fLine', 'line'], ['#fForm', 'form'], ['#fRight', 'right'], ['#fTerr', 'terr'], ['#fSort', 'sort']].forEach(function (p) {
    $(p[0]).addEventListener('change', function () { S[p[1]] = this.value; renderWorks(); });
  });
  $('#q').addEventListener('input', function () { S.q = this.value.trim(); renderWorks(); });
  $('#searchForm').addEventListener('submit', function (e) {
    e.preventDefault(); S.q = $('#q').value.trim(); renderWorks();
    var g = $('#count'); if (g) g.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
  $('#qClear').addEventListener('click', function () { $('#q').value = ''; S.q = ''; renderWorks(); $('#q').focus(); });

  /* ---------- 화면 이동 ---------- */
  var curView = null, marketY = 0;
  function route(fromLang) {
    var h = decodeURIComponent(location.hash.slice(1));
    var view = null, anchor = null, wid = null, cid = null;
    if (!h || h === 'home' || h === 'top') view = 'home';
    else if (VIEWS.indexOf(h) >= 0) view = h;
    else if (h.indexOf('work-') === 0) { view = 'work'; wid = h.slice(5); }
    else if (h.indexOf('collection-') === 0) { view = 'collection'; cid = h.slice(11); }
    else if (ALIAS[h]) { view = ALIAS[h][0]; anchor = ALIAS[h][1] || null; }
    else { view = curView || 'home'; if (document.getElementById(h)) anchor = h; }
    if (pendingJump) { anchor = pendingJump; pendingJump = null; }
    if (curView === 'market' && view !== 'market' && !fromLang) marketY = scrollY;
    var changed = view !== curView;
    $$('[data-view]').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== view; });
    $$('.nav a[data-v]').forEach(function (a) {
      var on = a.getAttribute('data-v') === view || ((view === 'work' || view === 'collections' || view === 'collection') && a.getAttribute('data-v') === 'market');
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    $$('[data-seg]').forEach(function (a) { if (a.getAttribute('data-seg') === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (view === 'market') renderWorks();
    if (view === 'work') renderDetail(wid);
    else if (view === 'collection') renderCollection(cid);
    else document.title = VIEW_TITLE[view] ? t(VIEW_TITLE[view]) + ' | ' + t('brand') : t('doc.title');
    curView = view;
    if (view === 'home') startSlides(); else stopSlides();
    setMenu(false);
    onScroll();
    if (fromLang) return;
    if (anchor) {
      requestAnimationFrame(function () { requestAnimationFrame(function () { jumpTo(anchor); }); });
    } else if (changed || view === 'work' || view === 'collection') {
      if (view === 'market' && marketY) { var y = marketY; requestAnimationFrame(function () { scrollTo(0, y); }); }
      else scrollTo(0, 0);
      if (view !== 'home') { var m = $('#main'); try { m.focus({ preventScroll: true }); } catch (e) {} }
    }
  }
  window.addEventListener('hashchange', function () { route(false); });

  /* ---------- 머리글 ---------- */
  var top = $('#top');
  function onScroll() { top.classList.toggle('scrolled', scrollY > 10); }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 먼지 ---------- */
  if (!reduce) {
    var dust = $('.dust'), html = '';
    for (var i = 0; i < 26; i++) {
      var s = (Math.random() * 2.4 + 1).toFixed(1);
      html += '<i style="left:' + (40 + Math.random() * 60).toFixed(1) + '%;top:' + (20 + Math.random() * 60).toFixed(1) + '%;width:' + s + 'px;height:' + s + 'px;--o:' + (Math.random() * .5 + .2).toFixed(2) + ';--dx:' + (Math.random() * 60 - 30).toFixed(0) + 'px;animation-duration:' + (8 + Math.random() * 10).toFixed(1) + 's;animation-delay:-' + (Math.random() * 12).toFixed(1) + 's"></i>';
    }
    dust.innerHTML = html;
  }

  setLang(initialLang(), false);
})();
