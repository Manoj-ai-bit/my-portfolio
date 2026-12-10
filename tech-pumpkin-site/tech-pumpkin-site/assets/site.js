/* Tech Pumpkin — shared page script */

/* ---------- nav: sticky, hide on scroll, mega menu, burger ---------- */
(function(){
  const nav = document.getElementById('nav'); if (!nav) return;
  let last = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    if (!nav.classList.contains('open')) nav.classList.toggle('hidden', y > last && y > 300);
    last = y;
  }, {passive: true});
  const burger = document.getElementById('burger');
  if (burger) burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  document.querySelectorAll('.dd').forEach(dd => {
    const b = dd.querySelector('.dd-btn');
    b && b.addEventListener('click', e => { e.stopPropagation(); const o = dd.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  });
  document.addEventListener('click', e => { document.querySelectorAll('.dd.open').forEach(dd => { if (!dd.contains(e.target)) dd.classList.remove('open'); }); });
})();

/* ---------- page hero: code wall revealed by a cursor spotlight ---------- */
(function(){
  const SNIPS = [
`<!-- landing.html -->
<section class="hero" data-theme="dark">
  <h1>Your data works for you</h1>
  <a class="btn" href="/extension">Get the extension</a>
</section>`,
`/* tokens.css */
:root {
  --lime: #C7FF69;
  --orange: #FF6D38;
  --radius: 24px;
}
.card { border-radius: var(--radius); }`,
`// api/rewards.ts
export async function getRewards(user: User) {
  const res = await fetch(\`/api/rewards/\${user.id}\`);
  if (!res.ok) throw new Error("Request failed");
  return res.json();
}`,
`// components/Card.jsx
export default function Card({ title, icon }) {
  const [open, setOpen] = useState(false);
  return <div className="card" onClick={() => setOpen(!open)}>{title}</div>;
}`,
`# deploy.yml
on: push
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: npm ci && npm run build`,
`// lighthouse
performance: 100
accessibility: 100
seo: 100  // ship it`,
`const app = express();
app.get("/health", (req, res) => res.json({ ok: true }));
app.listen(3000, () => console.log("ready on :3000"));`,
`@media (max-width: 820px) {
  .grid { grid-template-columns: 1fr; }
  .nav  { display: none; }
}`
  ];
  const esc = t => t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const RX = /(^\s*#[^\n]*|\/\/[^\n]*|\/\*[\s\S]*?\*\/|&lt;!--[\s\S]*?--&gt;)|("[^"\n]*"|`[^`\n]*`)|\b(export|default|async|function|const|return|if|throw|new|await|on|jobs|steps)\b|(&lt;\/?)([a-zA-Z][a-zA-Z0-9]*)|(--[a-z-]+|#[0-9A-Fa-f]{6}\b|\b\d+(?:px|fr)?\b)|\b([a-zA-Z_]+)(?=\()/gm;
  function hl(src){
    return esc(src).replace(RX, (m, c, str, k, lt, tag, n, f) =>
      c ? '<i class="c">' + c + '</i>' : str ? '<i class="s">' + str + '</i>' : k ? '<i class="k">' + k + '</i>' :
      lt ? lt + '<i class="t">' + tag + '</i>' : n ? '<i class="n">' + n + '</i>' : '<i class="f">' + f + '</i>');
  }

  document.querySelectorAll('.pg-hero').forEach((hero, hi) => {
    const bg = hero.querySelector('.hero-bg'); if (!bg) return;
    const dim = bg.querySelector('.code-dim'), lit = bg.querySelector('.code-lit');
    function build(){
      const cols = innerWidth < 700 ? 1 : innerWidth < 1200 ? 2 : 3;
      let html = '';
      for (let c = 0; c < cols; c++){
        let block = '';
        for (let k = 0; k < 6; k++) block += hl(SNIPS[(c * 3 + k + hi) % SNIPS.length]) + '\n\n';
        html += '<pre class="code-col" style="--d:' + (70 + c * 18) + 's;--o:' + (c % 2 ? -18 : 0) + '%">' + block + block + '</pre>';
      }
      dim.innerHTML = lit.innerHTML = html;
    }
    build(); let rw; addEventListener('resize', () => { clearTimeout(rw); rw = setTimeout(build, 200); });
    let tx = 0, ty = 0, x = 0, y = 0, lastMove = 0;
    hero.addEventListener('pointermove', e => { const r = bg.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; lastMove = performance.now(); }, {passive: true});
    (function step(t){
      requestAnimationFrame(step);
      const r = bg.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (t - lastMove > 2500){ tx = r.width * (.5 + .34 * Math.sin(t / 5200)); ty = r.height * (.42 + .22 * Math.sin(t / 2600)); }
      x += (tx - x) * .08; y += (ty - y) * .08;
      bg.style.setProperty('--mx', x.toFixed(1) + 'px'); bg.style.setProperty('--my', y.toFixed(1) + 'px'); bg.style.setProperty('--mr', '260px');
      bg.style.setProperty('--px', ((x / (r.width || 1) - .5) * 2).toFixed(3)); bg.style.setProperty('--py', ((y / (r.height || 1) - .5) * 2).toFixed(3));
    })(0);
  });
})();

/* ---------- reveal, count-up, funnel bars ---------- */
(function(){
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add('in'); io.unobserve(el);
    el.querySelectorAll('[data-count]').forEach(n => {
      const end = parseFloat(n.dataset.count), dec = (n.dataset.count.split('.')[1] || '').length, suf = n.dataset.suf || '';
      const t0 = performance.now();
      (function tick(t){ const k = Math.min(1, (t - t0) / 1400), v = end * (1 - Math.pow(1 - k, 3)); n.textContent = v.toFixed(dec) + suf; if (k < 1) requestAnimationFrame(tick); })(t0);
    });
  }), {threshold: .15});
  document.querySelectorAll('.rv,.pg-fs,[data-countwrap]').forEach(el => io.observe(el));
})();

/* ---------- process timeline lights up as you scroll ---------- */
(function(){
  const steps = [...document.querySelectorAll('.pg-step')]; if (!steps.length) return;
  function paint(){ steps.forEach(s => { const r = s.getBoundingClientRect(); s.classList.toggle('on', r.top < innerHeight * .62); }); }
  addEventListener('scroll', () => requestAnimationFrame(paint), {passive: true}); paint();
})();

/* ---------- FAQ / roles accordion ---------- */
document.querySelectorAll('.pq button').forEach(b => b.addEventListener('click', () => {
  const q = b.closest('.pq'), o = !q.classList.contains('open');
  q.parentElement.querySelectorAll('.pq.open').forEach(x => x.classList.remove('open'));
  q.classList.toggle('open', o); b.setAttribute('aria-expanded', o);
}));

/* ---------- 3D tilt cards ---------- */
(function(){
  if (!matchMedia('(hover:hover)').matches) return;
  document.querySelectorAll('.pg-rc').forEach(card => {
    card.addEventListener('pointerenter', () => card.classList.add('tilting'));
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.transform = 'rotateX(' + ((.5 - y) * 10).toFixed(2) + 'deg) rotateY(' + ((x - .5) * 10).toFixed(2) + 'deg)';
      card.style.setProperty('--gx', (x * 100) + '%'); card.style.setProperty('--gy', (y * 100) + '%');
    });
    card.addEventListener('pointerleave', () => { card.classList.remove('tilting'); card.style.transform = ''; });
  });
})();

/* ---------- insights filter ---------- */
document.querySelectorAll('.pg-filter').forEach(f => f.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  f.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  const cat = b.dataset.f;
  document.querySelectorAll('.pg-post').forEach(p => p.classList.toggle('hide', cat !== 'all' && p.dataset.cat !== cat));
}));

/* ---------- demo forms ---------- */
document.querySelectorAll('form.pg-form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); const s = f.querySelector('.pg-sent'); if (s){ s.style.display = 'block'; } f.querySelectorAll('input,textarea').forEach(i => { if (i.type !== 'radio' && i.type !== 'checkbox') i.value = ''; });
}));

/* ---------- legal table of contents ---------- */
(function(){
  const links = [...document.querySelectorAll('.pg-toc a')]; if (!links.length) return;
  const secs = links.map(a => document.querySelector(a.getAttribute('href')));
  addEventListener('scroll', () => { let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 160) cur = i; }); links.forEach((a, i) => a.classList.toggle('on', i === cur)); }, {passive: true});
})();

/* ---------- 3D wave buttons (shared with home) ---------- */

/* Turns every call-to-action on the page into a 3D wave button:
   arrow icon on the left; on hover the icon travels to the right, the text slides left,
   and three coloured wave layers flood the button. */
(function(){
  const SEL = ['.pg-btn','.btn-lime','.btn-dark','.cta','.mini-cta','.fs-cta','.t-btn','.submit','.cta-p','.cta-s','.fq-cta','.f2-cta',
    '.in-all','.i3-all','.ib-all','.cx-p','.cx-sec','.in-form button','.i3-form button','.ib-form button','footer .row button','.row button[type="submit"]'].join(',');
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function lum(c){
    const m = c.match(/[\d.]+/g); if (!m) return 0;
    const a = m.length > 3 ? +m[3] : 1;
    const [r,g,b] = m.slice(0,3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return a < .3 ? 0 : .2126 * r + .7152 * g + .0722 * b;
  }
  function enhance(el){
    if (el.dataset.b3) return;
    el.dataset.b3 = '1';
    const cs = getComputedStyle(el);
    let bg = cs.backgroundColor;
    const transparent = /rgba\(.*,\s*0(\.0+)?\)$/.test(bg) || bg === 'transparent';
    const text = el.textContent.replace(/[→➜›»]/g, '').replace(/\s+/g, ' ').trim();
    el.innerHTML = '<span class="b3-w" aria-hidden="true"><i></i><i></i></span><span class="b3-i" aria-hidden="true">' + ARROW + '</span><span class="b3-t">' + text + '</span>';
    el.classList.add('b3');
    if (transparent){ el.classList.add('b3-dark', 'b3-ghost'); bg = 'rgba(255,255,255,.07)'; el.style.setProperty('--b3edge', 'rgba(0,0,0,.55)'); el.style.setProperty('--b3edge2', 'rgba(0,0,0,.6)'); }
    else {
      el.classList.add(lum(bg) > .35 ? 'b3-light' : 'b3-dark');
      el.style.setProperty('--b3edge', 'color-mix(in srgb,' + bg + ' 55%,#000)');
      el.style.setProperty('--b3edge2', 'color-mix(in srgb,' + bg + ' 45%,#000)');
    }
    el.style.setProperty('--b3bg', bg);
    if (el.matches('.mini-cta,.btn-lime')) el.classList.add('b3-sm');
    if (el.matches('.fs-cta,.cx-p,.cx-sec')) el.classList.add('b3-lg');
    if (el.matches('.submit') || parseFloat(cs.width) > el.parentElement.clientWidth * .9) el.classList.add('b3-full');
  }
  function run(){ document.querySelectorAll(SEL).forEach(enhance); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  addEventListener('load', run);
  new MutationObserver(() => run()).observe(document.body, {childList: true, subtree: true});
})();


/* ---------- animated section backgrounds (shared with home) ---------- */

/* ---------- Section backgrounds: one canvas per section, a different animated
   tech motif in each, all reacting to the cursor like the hero ---------- */
(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const MAP = [
    ['.fact-stick', 'circuit'], ['.nav-stick', 'network'], ['.tabs-stick', 'dots'], ['.how-stick', 'rain'],
    ['.tp-sec', 'blueprint'], ['.cta-band:not(#protect)', 'tunnel'], ['#why', 'orbits'], ['#industries', 'hex'],
    ['#working', 'flow'], ['#protect', 'radar'], ['#faq', 'glyphs'], ['#insightsB', 'charts'], ['#cta-idea', 'scale'], ['footer.ft', 'waves']
  ];
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  let MX = -9999, MY = -9999;
  addEventListener('pointermove', e => { MX = e.clientX; MY = e.clientY; }, {passive: true});
  const LIME = '199,255,105', ORANGE = '255,109,56', VIOLET = '139,108,255', BLUE = '61,123,255', YELLOW = '255,194,26';
  const rnd = (a, b) => a + Math.random() * (b - a);

  function lumOf(el){
    for (let e = el; e && e !== document.documentElement; e = e.parentElement){
      const c = getComputedStyle(e).backgroundColor, m = c.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > .5)){
        const [r, g, b] = m.slice(0, 3).map(v => v / 255);
        return .2126 * r + .7152 * g + .0722 * b;
      }
    }
    return 0;
  }

  /* each motif: init(fx) once, draw(fx, t, dt) every frame. fx.ink = 'r,g,b' base colour for the current background */
  const MOTIF = {
    circuit: {
      init(f){
        f.paths = []; const G = 48;
        for (let i = 0; i < 26; i++){
          let x = Math.round(rnd(0, f.w) / G) * G, y = Math.round(rnd(0, f.h) / G) * G; const pts = [[x, y]];
          for (let k = 0; k < 6; k++){ if (Math.random() < .5) x += (Math.random() < .5 ? -1 : 1) * G * Math.ceil(rnd(1, 4)); else y += (Math.random() < .5 ? -1 : 1) * G * Math.ceil(rnd(1, 3)); pts.push([x, y]); }
          let len = 0; for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k-1][0], pts[k][1] - pts[k-1][1]);
          f.paths.push({pts, len, p: Math.random(), sp: rnd(.05, .14), c: [LIME, ORANGE, VIOLET, BLUE][i % 4]});
        }
      },
      draw(f, t, dt){
        const c = f.ctx;
        f.paths.forEach(P => {
          c.strokeStyle = 'rgba(' + f.ink + ',' + (f.light ? .2 : .15) + ')'; c.lineWidth = 1.6; c.beginPath();
          P.pts.forEach((q, k) => k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke();
          [P.pts[0], P.pts[P.pts.length - 1]].forEach(q => { c.beginPath(); c.arc(q[0], q[1], 3.5, 0, 7); c.fillStyle = 'rgba(' + f.ink + ',.22)'; c.fill(); });
          P.p = (P.p + P.sp * dt) % 1;
          let d = P.p * P.len;
          for (let k = 1; k < P.pts.length; k++){
            const a = P.pts[k-1], b = P.pts[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
            if (d <= L){ const x = a[0] + (b[0] - a[0]) * d / L, y = a[1] + (b[1] - a[1]) * d / L;
              const near = Math.max(0, 1 - Math.hypot(x - f.mx, y - f.my) / 260);
              const col = f.light ? f.ink : P.c;
              c.shadowColor = 'rgba(' + col + ',.9)'; c.shadowBlur = 14; c.fillStyle = 'rgba(' + col + ',' + (.6 + near * .4) + ')';
              c.beginPath(); c.arc(x, y, 3 + near * 3, 0, 7); c.fill(); c.shadowBlur = 0; break; }
            d -= L;
          }
        });
      }
    },
    network: {
      init(f){ f.n = Array.from({length: Math.round(f.w * f.h / 15000)}, () => ({x: rnd(0, f.w), y: rnd(0, f.h), vx: rnd(-12, 12), vy: rnd(-12, 12)})); },
      draw(f, t, dt){
        const c = f.ctx, N = f.n;
        N.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < 0 || p.x > f.w) p.vx *= -1; if (p.y < 0 || p.y > f.h) p.vy *= -1;
          const dx = f.mx - p.x, dy = f.my - p.y, d = Math.hypot(dx, dy); if (d < 220){ p.x += dx / d * 18 * dt; p.y += dy / d * 18 * dt; } });
        for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++){
          const d = Math.hypot(N[i].x - N[j].x, N[i].y - N[j].y); if (d > 130) continue;
          const near = Math.max(0, 1 - Math.hypot((N[i].x + N[j].x) / 2 - f.mx, (N[i].y + N[j].y) / 2 - f.my) / 240);
          c.strokeStyle = 'rgba(' + (near > .05 && !f.light ? VIOLET : f.ink) + ',' + ((1 - d / 130) * (.2 + near * .55)) + ')'; c.lineWidth = 1;
          c.beginPath(); c.moveTo(N[i].x, N[i].y); c.lineTo(N[j].x, N[j].y); c.stroke();
        }
        N.forEach(p => { const near = Math.max(0, 1 - Math.hypot(p.x - f.mx, p.y - f.my) / 220);
          c.fillStyle = 'rgba(' + (near > .05 && !f.light ? LIME : f.ink) + ',' + (.42 + near * .5) + ')'; c.beginPath(); c.arc(p.x, p.y, 2 + near * 2.2, 0, 7); c.fill(); });
      }
    },
    dots: {
      init(f){},
      draw(f, t){
        const c = f.ctx, G = 26;
        for (let y = G / 2; y < f.h; y += G) for (let x = G / 2; x < f.w; x += G){
          const d = Math.hypot(x - f.mx, y - f.my);
          const wave = Math.sin(x * .012 + y * .008 - t * 1.4) * .5 + .5;
          const ring = Math.max(0, 1 - Math.abs(d - ((t * 260) % 520)) / 40) * Math.max(0, 1 - d / 520);
          const near = Math.max(0, 1 - d / 180);
          const a = .1 + wave * .18 + ring * .5 + near * .45;
          c.fillStyle = 'rgba(' + (near + ring > .15 && !f.light ? LIME : f.ink) + ',' + a + ')';
          const r = 1 + wave * .8 + near * 2.2 + ring * 1.6; c.fillRect(x - r / 2, y - r / 2, r, r);
        }
      }
    },
    rain: {
      init(f){ f.cols = []; const TOK = ['git','push','{}','=>','01','fn','</>','0x1f','npm','let','++','&&','[]','ok','200','merge']; const W = 90;
        for (let x = 20; x < f.w; x += W) f.cols.push({x: x + rnd(-20, 20), y: rnd(-f.h, f.h), sp: rnd(30, 80), toks: Array.from({length: 8}, () => TOK[(Math.random() * TOK.length) | 0])}); },
      draw(f, t, dt){
        const c = f.ctx; c.font = '600 13px ui-monospace,Menlo,Consolas,monospace'; c.textAlign = 'center';
        f.cols.forEach(C => { C.y += C.sp * dt; if (C.y - 8 * 26 > f.h) C.y = -20;
          C.toks.forEach((tk, k) => { const y = C.y - k * 26; if (y < -20 || y > f.h + 20) return;
            const near = Math.max(0, 1 - Math.hypot(C.x - f.mx, y - f.my) / 200);
            c.fillStyle = 'rgba(' + (k === 0 && !f.light ? LIME : f.ink) + ',' + ((k === 0 ? .6 : .28 * (1 - k / 9)) + near * .45) + ')'; c.fillText(tk, C.x, y); }); });
      }
    },
    blueprint: {
      init(f){},
      draw(f, t){
        const c = f.ctx, G = 32, off = (t * 8) % G;
        for (let x = -G + off; x < f.w; x += G){ c.fillStyle = 'rgba(' + f.ink + ',' + (Math.round((x - off) / G) % 4 === 0 ? .13 : .055) + ')'; c.fillRect(x, 0, 1, f.h); }
        for (let y = -G + off; y < f.h; y += G){ c.fillStyle = 'rgba(' + f.ink + ',' + (Math.round((y - off) / G) % 4 === 0 ? .13 : .055) + ')'; c.fillRect(0, y, f.w, 1); }
        if (f.mx > -999 && f.my > -50 && f.my < f.h + 50){
          const col = f.light ? f.ink : LIME;
          c.setLineDash([4, 6]); c.strokeStyle = 'rgba(' + col + ',.35)'; c.beginPath(); c.moveTo(f.mx, 0); c.lineTo(f.mx, f.h); c.moveTo(0, f.my); c.lineTo(f.w, f.my); c.stroke(); c.setLineDash([]);
          c.strokeStyle = 'rgba(' + col + ',.7)'; c.strokeRect(f.mx - 10, f.my - 10, 20, 20);
          c.font = '600 11px ui-monospace,Menlo,Consolas,monospace'; c.fillStyle = 'rgba(' + col + ',.75)'; c.textAlign = 'left';
          c.fillText('x:' + Math.round(f.mx) + '  y:' + Math.round(f.my), f.mx + 16, f.my - 14);
        }
      }
    },
    tunnel: {
      init(f){},
      draw(f, t){
        const c = f.ctx, cx = f.w / 2 + (f.mx > -999 ? (f.mx - f.w / 2) * .08 : 0), cy = f.h / 2 + (f.my > -999 ? (f.my - f.h / 2) * .08 : 0);
        const col = f.light ? f.ink : VIOLET;
        for (let i = 0; i < 14; i++){
          const z = ((i / 14) + t * .08) % 1, s = z * z;
          c.strokeStyle = 'rgba(' + col + ',' + (s * .55) + ')'; c.lineWidth = 1.2;
          c.strokeRect(cx - f.w * s * .9, cy - f.h * s * .9, f.w * s * 1.8, f.h * s * 1.8);
        }
        c.strokeStyle = 'rgba(' + (f.light ? f.ink : LIME) + ',.08)';
        for (let k = 0; k < 16; k++){ const a = k / 16 * Math.PI * 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * f.w, cy + Math.sin(a) * f.w); c.stroke(); }
      }
    },
    orbits: {
      init(f){ f.o = [0, 1, 2, 3].map(i => ({r: 120 + i * 90, sp: (i % 2 ? -1 : 1) * rnd(.08, .2), a: rnd(0, 6), c: [LIME, ORANGE, BLUE, VIOLET][i]})); },
      draw(f, t){
        const c = f.ctx, cx = f.w * .82 + (f.mx > -999 ? (f.mx - f.w / 2) * .03 : 0), cy = f.h * .3 + (f.my > -999 ? (f.my - f.h / 2) * .03 : 0);
        f.o.forEach(O => {
          c.setLineDash([3, 9]); c.strokeStyle = 'rgba(' + f.ink + ',.2)'; c.beginPath(); c.arc(cx, cy, O.r, 0, 7); c.stroke(); c.setLineDash([]);
          for (let k = 0; k < 3; k++){ const a = O.a + t * O.sp + k * 2.1, x = cx + Math.cos(a) * O.r, y = cy + Math.sin(a) * O.r;
            const col = f.light ? f.ink : O.c; c.shadowColor = 'rgba(' + col + ',.8)'; c.shadowBlur = 16;
            c.fillStyle = 'rgba(' + col + ',' + (k ? .45 : .85) + ')'; c.beginPath(); c.arc(x, y, k ? 3 : 5.5, 0, 7); c.fill(); c.shadowBlur = 0; }
        });
      }
    },
    hex: {
      init(f){},
      draw(f, t){
        const c = f.ctx, R = 26, H = R * Math.sqrt(3);
        for (let row = -1, y = 0; y < f.h + H; row++, y = row * H * .5 + H * .5)
          for (let x = (row % 2 ? R * 1.5 : 0); x < f.w + R * 2; x += R * 3){
            const d = Math.hypot(x - f.mx, y - f.my), near = Math.max(0, 1 - d / 200);
            const pulse = Math.max(0, Math.sin(t * 1.2 - (x + y) * .006)) ** 8;
            c.beginPath(); for (let k = 0; k < 6; k++){ const a = k * Math.PI / 3; c.lineTo(x + Math.cos(a) * (R - 3), y + Math.sin(a) * (R - 3)); } c.closePath();
            c.strokeStyle = 'rgba(' + f.ink + ',' + (.09 + pulse * .16) + ')'; c.stroke();
            if (near > 0){ c.fillStyle = 'rgba(' + (f.light ? f.ink : ORANGE) + ',' + near * .28 + ')'; c.fill(); }
          }
      }
    },
    flow: {
      init(f){ f.ps = Array.from({length: 160}, () => ({x: rnd(0, f.w), y: rnd(0, f.h), l: rnd(.4, 1)})); },
      draw(f, t, dt){
        const c = f.ctx; c.lineWidth = 1.6;
        f.ps.forEach((p, i) => {
          const ang = Math.sin(p.y * .006 + t * .3) * .6 + Math.cos(p.x * .004) * .4;
          let vx = Math.cos(ang) * 70 * p.l, vy = Math.sin(ang) * 30 * p.l;
          const dx = p.x - f.mx, dy = p.y - f.my, d = Math.hypot(dx, dy); if (d < 160){ vx += dx / d * 160 * (1 - d / 160); vy += dy / d * 160 * (1 - d / 160); }
          const x0 = p.x, y0 = p.y; p.x += vx * dt; p.y += vy * dt;
          if (p.x > f.w + 10){ p.x = -10; p.y = rnd(0, f.h); } if (p.y < -10) p.y = f.h + 10; if (p.y > f.h + 10) p.y = -10;
          c.strokeStyle = 'rgba(' + (f.light ? f.ink : [LIME, BLUE, VIOLET][i % 3]) + ',' + (.28 + p.l * .3) + ')';
          c.beginPath(); c.moveTo(x0 - vx * .15, y0 - vy * .15); c.lineTo(p.x, p.y); c.stroke();
        });
      }
    },
    radar: {
      init(f){ f.blips = []; },
      draw(f, t){
        const c = f.ctx, cx = f.w * .85, cy = f.h * .5, R = Math.max(f.w, f.h) * .55, a = t * 1.1;
        for (let k = 1; k <= 5; k++){ c.strokeStyle = 'rgba(' + f.ink + ',.12)'; c.beginPath(); c.arc(cx, cy, R * k / 5, 0, 7); c.stroke(); }
        const col = f.light ? f.ink : LIME;
        const g = c.createConicGradient ? c.createConicGradient(a - .6, cx, cy) : null;
        if (g){ g.addColorStop(0, 'rgba(' + col + ',0)'); g.addColorStop(.095, 'rgba(' + col + ',.18)'); g.addColorStop(.1, 'rgba(' + col + ',0)');
          c.fillStyle = g; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, a - .6, a); c.closePath(); c.fill(); }
        c.strokeStyle = 'rgba(' + col + ',.45)'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.stroke();
        if (Math.random() < .03) f.blips.push({x: cx + Math.cos(a) * rnd(40, R), y: cy + Math.sin(a) * rnd(40, R), b: t});
        f.blips = f.blips.filter(b => t - b.b < 3);
        f.blips.forEach(b => { const k = 1 - (t - b.b) / 3; c.fillStyle = 'rgba(' + (f.light ? f.ink : ORANGE) + ',' + k * .8 + ')'; c.beginPath(); c.arc(b.x, b.y, 3 + (1 - k) * 6, 0, 7); c.fill(); });
      }
    },
    glyphs: {
      init(f){ const G = ['{', '}', '<', '>', ';', '/', '()', '[]', '=', '#', '*', '$']; f.g = Array.from({length: 46}, () => ({x: rnd(0, f.w), y: rnd(0, f.h), s: rnd(14, 34), ch: G[(Math.random() * G.length) | 0], v: rnd(8, 22), r: rnd(-.5, .5), vr: rnd(-.3, .3)})); },
      draw(f, t, dt){
        const c = f.ctx; c.textAlign = 'center'; c.textBaseline = 'middle';
        f.g.forEach(g => { g.y -= g.v * dt; g.r += g.vr * dt; if (g.y < -40){ g.y = f.h + 40; g.x = rnd(0, f.w); }
          const dx = g.x - f.mx, dy = g.y - f.my, d = Math.hypot(dx, dy); if (d < 150){ g.x += dx / d * 60 * dt; g.y += dy / d * 60 * dt; }
          const near = Math.max(0, 1 - d / 220);
          c.save(); c.translate(g.x, g.y); c.rotate(g.r); c.font = '700 ' + g.s + 'px ui-monospace,Menlo,Consolas,monospace';
          c.fillStyle = 'rgba(' + (near > .1 && !f.light ? YELLOW : f.ink) + ',' + (.13 + near * .5) + ')'; c.fillText(g.ch, 0, 0); c.restore(); });
      }
    },
    charts: {
      init(f){},
      draw(f, t){
        const c = f.ctx;
        [[LIME, .28, 1.3, .7], [ORANGE, .45, .9, .55], [BLUE, .62, 1.7, .4]].forEach(([col, base, fr, sp], k) => {
          c.beginPath();
          for (let x = 0; x <= f.w; x += 12){
            const y = f.h * base + Math.sin(x * .006 * fr + t * sp + k) * 40 + Math.sin(x * .017 + t * sp * 1.7) * 14 - Math.max(0, 1 - Math.abs(x - f.mx) / 200) * 40;
            x ? c.lineTo(x, y) : c.moveTo(x, y);
          }
          c.strokeStyle = 'rgba(' + (f.light ? f.ink : col) + ',.38)'; c.lineWidth = 2; c.stroke();
          c.lineTo(f.w, f.h); c.lineTo(0, f.h); c.closePath(); c.fillStyle = 'rgba(' + (f.light ? f.ink : col) + ',.025)'; c.fill();
        });
        for (let x = 40; x < f.w; x += 80){ const h = (Math.sin(x * .05 + t * 1.2) * .5 + .5) * 70 + 10;
          c.fillStyle = 'rgba(' + f.ink + ',.08)'; c.fillRect(x, f.h - h, 26, h); }
      }
    },
    pixels: {
      init(f){ f.px = []; },
      draw(f, t, dt){
        const c = f.ctx, G = 18;
        for (let i = 0; i < 6; i++) f.px.push({x: Math.floor(rnd(0, f.w) / G) * G, y: Math.floor(rnd(0, f.h) / G) * G, b: t, life: rnd(1.2, 3), c: [LIME, ORANGE, VIOLET, BLUE, YELLOW][(Math.random() * 5) | 0]});
        if (f.mx > -999 && Math.random() < .7) f.px.push({x: Math.floor((f.mx + rnd(-60, 60)) / G) * G, y: Math.floor((f.my + rnd(-60, 60)) / G) * G, b: t, life: 1.2, c: LIME});
        f.px = f.px.filter(p => t - p.b < p.life);
        f.px.forEach(p => { const k = (t - p.b) / p.life, a = Math.sin(k * Math.PI);
          c.fillStyle = 'rgba(' + (f.light ? f.ink : p.c) + ',' + a * .5 + ')'; c.fillRect(p.x + 2, p.y + 2, G - 4, G - 4); });
      }
    },
    scale: {
      init(f){},
      draw(f, t){
        // one point → rings expanding outward forever: "one idea, infinite scalability"
        const c = f.ctx, cx = f.w / 2 + (f.mx > -999 ? (f.mx - f.w / 2) * .04 : 0), cy = f.h * .5 + (f.my > -999 ? (f.my - f.h / 2) * .04 : 0);
        const maxR = Math.hypot(f.w, f.h) * .6, N = 7;
        for (let i = 0; i < N; i++){
          const k = ((t * .06) + i / N) % 1, r = 40 + k * maxR;
          const fade = Math.sin(k * Math.PI);
          c.lineWidth = 1.2;
          c.strokeStyle = 'rgba(' + (f.light ? f.ink : [LIME, ORANGE, VIOLET][i % 3]) + ',' + (fade * .16) + ')';
          c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
          // the part of a ring nearest the cursor glows a little
          if (f.mx > -999){
            const a = Math.atan2(f.my - cy, f.mx - cx), dr = Math.abs(Math.hypot(f.mx - cx, f.my - cy) - r);
            if (dr < 120){ c.strokeStyle = 'rgba(' + (f.light ? f.ink : LIME) + ',' + ((1 - dr / 120) * fade * .5) + ')'; c.lineWidth = 2;
              c.beginPath(); c.arc(cx, cy, r, a - .35, a + .35); c.stroke(); }
          }
        }
        c.fillStyle = 'rgba(' + (f.light ? f.ink : LIME) + ',.5)'; c.beginPath(); c.arc(cx, cy, 3 + Math.sin(t * 2) * 1, 0, 7); c.fill();
      }
    },
    waves: {
      init(f){},
      draw(f, t){
        const c = f.ctx;
        for (let k = 0; k < 6; k++){
          c.beginPath();
          for (let x = 0; x <= f.w; x += 10){
            const y = f.h * (.35 + k * .1) + Math.sin(x * .004 + t * (.4 + k * .08) + k) * (26 + k * 6) + Math.max(0, 1 - Math.abs(x - f.mx) / 260) * Math.sin(t * 3 + k) * 18;
            x ? c.lineTo(x, y) : c.moveTo(x, y);
          }
          c.strokeStyle = 'rgba(' + (f.light ? f.ink : [LIME, ORANGE, VIOLET][k % 3]) + ',' + (.12 + k * .03) + ')'; c.lineWidth = 1.6; c.stroke();
        }
      }
    }
  };

  const fxs = [];
  function mount(host, type){
    if (!host || host.querySelector(':scope > canvas.sec-fx')) return;
    const cs = getComputedStyle(host);
    if (cs.position === 'static') host.style.position = 'relative';
    host.style.isolation = 'isolate';
    const cv = document.createElement('canvas');
    cv.className = 'sec-fx';
    const tall = host.offsetHeight > innerHeight * 2 && !/flex|grid/.test(cs.display);
    cv.style.cssText = tall
      ? 'position:sticky;top:0;display:block;width:100%;height:100vh;margin-bottom:-100vh;z-index:-1;pointer-events:none'
      : 'position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
    host.prepend(cv);
    const f = {host, cv, ctx: cv.getContext('2d'), type, m: MOTIF[type], vis: false, w: 0, h: 0, ink: '253,249,240', light: false, lt: 0, inited: false};
    new IntersectionObserver(es => es.forEach(e => f.vis = e.isIntersecting), {rootMargin: '100px'}).observe(host);
    fxs.push(f);
  }
  function size(f){
    const r = f.cv.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (w !== f.w || h !== f.h){
      f.w = w; f.h = h; f.cv.width = w * DPR; f.cv.height = h * DPR;
      f.ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      f.m.init(f); f.inited = true;
    }
  }
  function setup(){ MAP.forEach(([sel, type]) => document.querySelectorAll(sel).forEach(h => mount(h, type))); document.querySelectorAll('[data-fx]').forEach(h => mount(h, h.dataset.fx)); }

  let last = 0;
  function frame(ts){
    requestAnimationFrame(frame);
    const t = ts / 1000, dt = Math.min(.05, last ? t - last : .016); last = t;
    fxs.forEach(f => {
      if (!f.vis) return;
      size(f);
      if (t - f.lt > .4){ f.lt = t; const L = lumOf(f.host); f.light = L > .35; f.ink = f.light ? '20,20,20' : '253,249,240'; }
      const r = f.cv.getBoundingClientRect();
      f.mx = MX - r.left; f.my = MY - r.top;
      const c = f.ctx; c.clearRect(0, 0, f.w, f.h);
      // soft spotlight under the cursor, shared by every motif
      if (f.mx > -200 && f.mx < f.w + 200 && f.my > -200 && f.my < f.h + 200){
        const g = c.createRadialGradient(f.mx, f.my, 0, f.mx, f.my, 280);
        g.addColorStop(0, f.light ? 'rgba(255,255,255,.22)' : 'rgba(' + VIOLET + ',.16)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g; c.fillRect(0, 0, f.w, f.h);
      }
      f.m.draw(f, t, dt);
    });
  }
  if (document.readyState === 'complete') { setup(); requestAnimationFrame(frame); }
  else addEventListener('load', () => { setTimeout(() => { setup(); requestAnimationFrame(frame); }, 300); });
})();
