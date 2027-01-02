// 첫 화면 「다른 게임도 해 보기」. 웹 게임이 모두 이 파일 하나를 불러 쓴다. 새 게임을 공개하면 GAMES 에 한 줄, more/<id>.jpg(320×160) 한 장.
// 게임 쪽: <script async src="https://nekarose.github.io/madgames/more.js" data-game="shorttrack" data-into="#title"></script>
//   data-game 은 지금 게임의 id(목록에서 뺀다), data-into 는 첫 화면 요소(position 이 static 이 아니어야 한다). 자리는 게임 CSS 의 #more-games 로 옮긴다.
//   CrazyGames 같은 포털판에는 넣지 않는다(교차 홍보 금지).
(() => {
  const ROOT = 'https://nekarose.github.io/', GAMES = [ // 보여 줄 순서. ko: 한국어만 되는 게임(영어 화면에서는 뺀다)
    { id: 'dreamtram', name: '꿈길 전차', en: 'Dream Tram' },
    { id: 'yuja', name: '바퀴 달린 유자', en: 'Yuja on Wheels' },
    { id: 'wondercats', name: '아자! 원더캣츠', ko: 1 },
    { id: 'raftrush', name: 'Raft Rush', en: 'Raft Rush', at: 'gyeokryu-site/play/' },
    { id: 'lasttrain', name: '막차', ko: 1 },
    { id: 'shorttrack', name: '쇼트트랙', en: 'Short Track' },
  ];
  const me = document.currentScript, into = document.querySelector(me.dataset.into); if (!into || document.querySelector('#more-games')) return;
  const en = !document.documentElement.lang.startsWith('ko'), url = g => ROOT + (g.at || g.id + '/'), cur = me.dataset.game;
  const list = GAMES.filter(g => g.id !== cur && !(en && g.ko)).slice(0, 3); if (!list.length) return;
  const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' }); host.id = 'more-games'; host.style.setProperty('--n', list.length); // 그림자 DOM: 게임의 CSS 와 서로 섞이지 않는다
  root.innerHTML = `<style>
    :host{position:absolute;z-index:2;top:calc(12px + env(safe-area-inset-top));right:calc(16px + env(safe-area-inset-right));width:calc(min(384px,100% - 32px)*var(--n)/3);color:#fff;font:600 13px/1.3 "Apple SD Gothic Neo",system-ui,sans-serif;word-break:keep-all}
    p{margin:0 0 6px;text-shadow:0 1px 3px #000c}nav{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:8px}
    a{position:relative;display:block;aspect-ratio:2;border-radius:8px;overflow:hidden;color:#fff;text-decoration:none;background:#1b2430;box-shadow:0 0 0 1px #ffffff38}
    img{display:block;width:100%;height:100%;object-fit:cover}span{position:absolute;inset:auto 0 0;padding:14px 7px 5px;background:linear-gradient(#0000,#000000d9);font-size:12px}
    @media(max-height:420px){:host{width:calc(min(270px,42vw)*var(--n)/3)}span{padding:10px 5px 3px;font-size:11px}nav{gap:6px}}
    a:focus-visible{outline:3px solid #fff;outline-offset:2px}@media(hover:hover){a:hover{box-shadow:0 0 0 2px #fff}}
  </style><p></p><nav></nav>`;
  const p = root.querySelector('p'), nav = root.querySelector('nav'); p.textContent = en ? 'More games' : '다른 게임도 해 보기'; nav.setAttribute('aria-label', p.textContent);
  for (const g of list) {
    const a = document.createElement('a'), i = new Image(), s = document.createElement('span'); a.href = url(g); i.src = ROOT + `madgames/more/${g.id}.jpg`; i.alt = ''; s.textContent = en ? g.en : g.name; a.append(i, s); nav.append(a);
    a.addEventListener('click', () => { try { const path = `more/${cur}-${g.id}`; window.goatcounter?.count?.({ path, title: path, event: true }); } catch { } });
  }
  into.append(host);
})();
