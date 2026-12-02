// 🔒 진행 화면 · 정답지 암호 (참가자가 주소를 보고 들어와 조작하거나 정답을 보지 못하게)
// 한 번 맞히면 그 브라우저에 기억함. 🎤 사회자 폰(QR로 키를 받은 폰)은 정답지를 바로 볼 수 있음.
// 암호를 바꾸려면 아래 H 값을 node로 다시 계산: h('workshop-party:새암호')
(function () {
  'use strict';
  var H = 'gux5ph';
  function h(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  if (get('gate') === H) return;
  if (/answers\.html/.test(location.pathname) && get('host-rk')) return; // 사회자 폰의 📋 정답지 탭
  var root = document.documentElement;
  root.classList.add('locked');
  var css = document.createElement('style');
  css.textContent = 'html.locked body>*:not(#gate){visibility:hidden!important}' +
    '#gate{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;background:#0b0a1a;color:#fff;font-family:Pretendard,system-ui,sans-serif}' +
    '#gate form{width:min(340px,100%);display:flex;flex-direction:column;gap:14px;text-align:center}' +
    '#gate h1{margin:0;font-size:28px}#gate p{margin:0;color:#aaa;font-size:14px}' +
    '#gate input{font-size:32px;letter-spacing:12px;text-align:center;padding:12px;border-radius:14px;border:2px solid #555;background:#16132e;color:#fff}' +
    '#gate button{font-size:18px;font-weight:800;padding:14px;border:0;border-radius:14px;background:#7b5cff;color:#fff}' +
    '#gate .err{color:#ff6b6b;font-weight:800;min-height:1.2em}' +
    '@keyframes gshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}#gate .shake{animation:gshake .25s 2}';
  document.head.appendChild(css);
  function show() {
    var g = document.createElement('div');
    g.id = 'gate';
    g.innerHTML = '<form autocomplete="off"><h1>🔒 진행자 전용</h1><p>암호를 입력해 주세요</p>' +
      '<input type="password" inputmode="numeric" maxlength="12" aria-label="암호">' +
      '<div class="err"></div><button type="submit">들어가기</button></form>';
    document.body.appendChild(g);
    var f = g.querySelector('form'), inp = g.querySelector('input'), err = g.querySelector('.err');
    inp.focus();
    f.onsubmit = function (e) {
      e.preventDefault();
      if (h('workshop-party:' + inp.value.trim()) === H) {
        try { localStorage.setItem('gate', H); } catch (x) { /* 저장 불가 → 다음에 다시 물음 */ }
        g.remove(); root.classList.remove('locked');
      } else {
        err.textContent = '암호가 틀렸어요'; inp.value = '';
        f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); inp.focus();
      }
    };
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
