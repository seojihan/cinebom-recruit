/* 포트폴리오용 예시 사이트 안내
   - 화면 아래에 "예시 사이트" 띠를 보여 줍니다 (닫으면 이 탭에서는 다시 안 보임)
   - 메일 · 전화 · Gmail 링크를 눌러도 아무 데도 연결하지 않고 안내만 띄웁니다
   config.js 의 demo 값과 관계없이, 이 파일을 넣은 페이지는 항상 예시로 동작합니다. */
(function () {
  'use strict';
  var MADE_BY = 'https://seojihan.github.io/postrix-website/portfolio/cinebom.html';
  var TXT = {
    ko: { bar: '포트폴리오용 예시 사이트입니다. 회사 정보와 연락처는 예시이며, 문의와 지원서는 어디에도 전송되지 않아요.', by: '만든 곳: 포스트릭스', close: '닫기', toast: '예시 사이트라 실제로 연결되거나 보내지지 않아요.' },
    en: { bar: 'This is a sample site for a portfolio. Company details and contacts are examples, and nothing you submit is sent anywhere.', by: 'Made by POSTRIX', close: 'Close', toast: 'This is a sample site, so nothing is actually sent or dialed.' },
    ja: { bar: 'ポートフォリオ用のサンプルサイトです。会社情報と連絡先は例で、お問い合わせや応募はどこにも送信されません。', by: '制作：POSTRIX', close: '閉じる', toast: 'サンプルサイトのため、実際には送信・発信されません。' },
    zh: { bar: '這是作品集用的範例網站。公司資訊與聯絡方式皆為範例，任何詢問或申請都不會送出。', by: '製作：POSTRIX', close: '關閉', toast: '這是範例網站，實際上不會寄出或撥號。' }
  };
  function L() {
    var l = (document.documentElement.lang || 'ko').slice(0, 2);
    return TXT[l] || TXT.ko;
  }

  var css = document.createElement('style');
  css.textContent =
    '.demo-bar{position:fixed;left:0;right:0;bottom:0;z-index:9000;display:flex;align-items:center;justify-content:center;gap:10px 16px;flex-wrap:wrap;' +
    'padding:10px 52px calc(10px + env(safe-area-inset-bottom)) 16px;background:rgba(14,10,26,.94);color:#f1edf9;font:500 13px/1.5 Pretendard,system-ui,sans-serif;' +
    'letter-spacing:-.01em;text-align:center;border-top:1px solid rgba(255,255,255,.14);backdrop-filter:blur(8px)}' +
    '.demo-bar b{display:inline-block;margin-right:6px;padding:1px 8px;border-radius:999px;background:#ff5fa2;color:#1a0f24;font-size:11.5px;font-weight:800;letter-spacing:.02em}' +
    '.demo-bar a{color:#ffd1e6;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}' +
    '.demo-bar button{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;border-radius:8px;background:transparent;color:#cfc6e4;font-size:20px;cursor:pointer}' +
    '.demo-bar button:hover{background:rgba(255,255,255,.08);color:#fff}' +
    '.demo-toast{position:fixed;left:50%;bottom:74px;z-index:9001;transform:translate(-50%,8px);opacity:0;max-width:calc(100% - 32px);padding:11px 16px;border-radius:12px;' +
    'background:#fff;color:#1a1424;font:600 14px/1.45 Pretendard,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);transition:opacity .2s,transform .2s;pointer-events:none;text-align:center}' +
    '.demo-toast.on{opacity:1;transform:translate(-50%,0)}' +
    '.demo-hint,.demo-done{margin:12px 0 0;padding:10px 14px;border-radius:10px;background:rgba(255,95,162,.1);border:1px dashed rgba(255,95,162,.55);font-size:14px;line-height:1.6}' +
    '.demo-done{margin-top:18px}' +
    '.demo-foot{margin:14px 0 0;font-size:12.5px;line-height:1.6;opacity:.85}';
  document.head.appendChild(css);

  var bar = null;
  function drawBar() {
    if (!bar) return;
    var t = L();
    bar.innerHTML = '<span><b>DEMO</b>' + t.bar + '</span><a href="' + MADE_BY + '" target="_blank" rel="noopener">' + t.by + '</a>' +
      '<button type="button" aria-label="' + t.close + '">×</button>';
    bar.querySelector('button').addEventListener('click', function () {
      try { sessionStorage.setItem('cinebom-demo-bar', 'off'); } catch (e) {}
      bar.remove(); bar = null; pad();
    });
    pad();
  }
  // 띠가 페이지 맨 아래 내용을 가리지 않도록 띠 높이만큼 아래 여백을 둡니다
  function pad() { document.body.style.paddingBottom = bar ? bar.offsetHeight + 'px' : ''; }
  var off = false;
  try { off = sessionStorage.getItem('cinebom-demo-bar') === 'off'; } catch (e) {}
  if (!off) {
    bar = document.createElement('div');
    bar.className = 'demo-bar';
    bar.setAttribute('role', 'note');
    document.body.appendChild(bar);
    drawBar();
    window.addEventListener('resize', pad);
    // 회사 홈은 언어를 바꾸면 <html lang>이 바뀝니다
    new MutationObserver(drawBar).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  var toastEl = null, toastTimer = 0;
  function toast() {
    var msg = L().toast;
    var dlg = document.querySelector('dialog[open]');
    var hint = dlg && dlg.querySelector('.hint');
    if (hint) hint.textContent = msg; // 열린 창 안에서는 창 안내 문구로 보여 줌
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'demo-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"], a[href^="tel:"], a[href*="mail.google.com"]');
    if (!a) return;
    e.preventDefault();
    // 회사 홈에서 [data-mail] 링크는 예시 메일 창을 여는 데 씁니다
    if (a.hasAttribute('data-mail') && a.getAttribute('data-mail') && window.CB_T) return;
    toast();
  }, true);
})();
