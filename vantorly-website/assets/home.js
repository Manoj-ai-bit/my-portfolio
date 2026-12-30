
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mark = '<svg viewBox="0 0 40 40"><path d="M4 4h26L4 30z" fill="currentColor"/><path d="M36 14v22H14z" fill="currentColor" opacity=".9"/></svg>';

  const right = [
    ['SaaS', 'Marketing built for *pipeline*', 'Demand generation, SEO and lifecycle marketing for software companies.'],
    ['Healthcare', 'Patient growth built on *trust*', 'Compliant local SEO, helpful content and booking-focused campaigns for clinics.'],
    ['Real Estate', 'Fill your calendar with *viewings*', 'Listing promotion, local SEO and lead campaigns for agents and developers.'],
    ['Ecommerce', 'Grow *profitable* online sales', 'Shopping ads, email flows and conversion work for online stores.'],
    ['Analytics', 'Know exactly what *drives* growth', 'GA4, tracking and clear dashboards that connect marketing to leads and revenue.'],
    ['Automation', 'Marketing that runs *on autopilot*', 'CRM workflows, scoring and nurture journeys that never let a lead go cold.'],
    ['Lead Generation', 'A pipeline full of *qualified* leads', 'Offers, landing pages and nurture sequences working as one funnel for your sales team.']
  ];
  const left = [
    ['SEO Services', 'Rank for searches that bring *buyers*', 'Technical SEO, content and authority building that turn organic search into a steady source of leads.'],
    ['Social Media', 'Build an audience that *engages*', 'Content calendars, short-form video and community management on the platforms your customers use.'],
    ['PPC Advertising', 'Paid ads that pay *for themselves*', 'Google, Meta and LinkedIn campaigns optimised every week for cost per lead and return on ad spend.'],
    ['Content Marketing', 'Content that earns *trust*', 'Articles, guides and video that answer real buyer questions and keep ranking for months.'],
    ['Email Marketing', 'Turn subscribers into *repeat* customers', 'Welcome, cart and win-back flows plus newsletters people actually look forward to.'],
    ['Web Design', 'Websites built to *convert*', 'Fast, accessible, conversion-focused websites your team can update without a developer.'],
    ['Branding', 'Brands people *remember*', 'Positioning, identity and campaign creative that make every channel work harder.']
  ];

  const BADGE_ICONS = {'SEO Services':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2M8.5 11h5M11 8.5v5"/></svg>','Social Media':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="m8.3 10.8 7.4-3.6M8.3 13.2l7.4 3.6"/></svg>','PPC Advertising':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>','Content Marketing':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6M8 8h4"/></svg>','Email Marketing':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/></svg>','Web Design':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01M8 14l-2 1.5L8 17M16 14l2 1.5-2 1.5M13 13l-2 5"/></svg>','Branding':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7v6c0 4.4 3.4 7.7 8 8 4.6-.3 8-3.6 8-8V7z"/><path d="m9 12 2 2 4-4"/></svg>','Lead Generation':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z"/></svg>','Automation':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>','Analytics':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>','Ecommerce':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2.2 10.5h10l2-7.5H6.5"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>','Real Estate':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9H3z"/><path d="M9.5 20v-6h5v6"/></svg>','Healthcare':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M12 9v5M9.5 11.5h5"/></svg>','SaaS':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.6A3.8 3.8 0 0 1 17 18z"/></svg>'};
  const orbit = document.getElementById('orbit');
  let spin = 0, scrolling = false;
  const items = [];
  const add = ([label, title, text], side) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'badge';
    el.setAttribute('aria-pressed', 'false');
    el.innerHTML = `<span class="tile" aria-hidden="true">${BADGE_ICONS[label] || mark}</span><span class="label">${label}</span>`;
    orbit.appendChild(el);
    items.push({ el, side, title, text });
  };
  right.forEach(t => add(t, 'r'));
  left.forEach(t => add(t, 'l'));

  /* one circle line; badges stacked evenly down each side, inner edge resting on the circle */
  const ring = document.createElement('div');
  ring.className = 'ring';
  orbit.prepend(ring);
  const NS = 'http://www.w3.org/2000/svg';
  const links = document.createElementNS(NS, 'svg');
  links.setAttribute('class', 'links');
  links.setAttribute('aria-hidden', 'true');
  ring.after(links);
  items.forEach(it => {
    it.line = document.createElementNS(NS, 'line');
    it.dot = document.createElementNS(NS, 'circle');
    it.dot.setAttribute('r', 5);
    it.end = document.createElementNS(NS, 'circle');
    it.end.setAttribute('r', 3);
    it.end.setAttribute('class', 'end');
    links.append(it.line, it.dot, it.end);
  });
  const measure = () => {
    const heroBox = document.getElementById('hero');
    const lwEl = heroBox.querySelector('.logos-wave'), lwH = lwEl ? lwEl.offsetHeight : 0;   // marquee strip at the hero bottom is outside the circle area
    const w = heroBox.clientWidth, h = heroBox.offsetHeight - lwH;   // clientWidth excludes the scrollbar, so SVG lines and badges share one coordinate space
    const head = document.getElementById('siteHeader').offsetHeight;
    const topPad = 18, bottomPad = 34;          // breathing room under the header and at the bottom
    const area = h - head - topPad - bottomPad;
    const cx = w / 2, cy = head + topPad + area / 2;
    items.forEach(it => { it.w = it.el.offsetWidth; it.h = it.el.offsetHeight; });
    if (innerWidth < 1200) {
      // compact: icon-only tiles spread around one circle, a short connector from each tile to the ring
      const tile = items[0].w, th = tile / 2;
      const Rt = Math.min(cx - th - (innerWidth < 700 ? 4 : 30), area / 2 - th - 6);
      const Rr = Rt - th - (innerWidth < 700 ? 10 : 18), phi = (Math.PI / 180) * 24;
      let i = 0, j = 0;
      items.forEach(it => {
        const onRight = it.side === 'r', k = (onRight ? i++ : j++) - 3;
        const ang = onRight ? k * phi : Math.PI - k * phi, c = Math.cos(ang), sn = Math.sin(ang);
        const tx = cx + Rt * c, ty = cy + Rt * sn;
        it.el.classList.toggle('right', onRight);
        it.bx = tx - th; it.by = ty - it.h / 2; it.k = k;
        it.el.style.transform = `translate(${it.bx}px, ${it.by}px)`;
        it.ix = cx + (Rt - th - 2) * c; it.iy = cy + (Rt - th - 2) * sn;
        it.px = cx + Rr * c; it.py = cy + Rr * sn;
      });
      ring.style.cssText = `width:${Rr * 2}px;height:${Rr * 2}px;left:${cx - Rr}px;top:${cy - Rr}px`;
      const hc = document.getElementById('heroContent');
      hc.style.maxWidth = Math.round(Rr * (innerWidth < 700 ? 1.5 : 1.62)) + 'px';
      hc.style.paddingTop = '0px'; hc.style.transform = 'none';
      const hr = hc.getBoundingClientRect(), hb = heroBox.getBoundingClientRect();
      hc.style.transform = `translateY(${Math.round(cy - (hr.top - hb.top + hr.height / 2))}px)`;
      links.setAttribute('viewBox', `0 0 ${w} ${h}`);
      items.forEach(it => {
        it.line.setAttribute('x1', it.px); it.line.setAttribute('y1', it.py);
        it.line.setAttribute('x2', it.ix); it.line.setAttribute('y2', it.iy);
        it.len = Math.hypot(it.ix - it.px, it.iy - it.py); it.line.style.setProperty('--len', it.len);
        it.end.setAttribute('cx', it.ix); it.end.setAttribute('cy', it.iy);
        it.dot.setAttribute('cx', it.px); it.dot.setAttribute('cy', it.py);
      });
      return;
    }
    const step = area * 0.136;
    const half = items[0].el.querySelector('.tile').offsetWidth / 2;
    // icon tiles sit on one smooth arc (same as reference): widest at middle, curving in to top and bottom
    const Rt = Math.min(area * 0.93, (cx - half - 40) * 0.96);
    const sag = Rt * 0.206;
    let i = 0, j = 0;
    items.forEach(it => {
      const k = (it.side === 'r' ? i++ : j++) - 3;
      const dy = k * step;
      const dx = Rt - sag * Math.pow(Math.abs(k) / 3, 1.5);
      const onRight = it.side === 'r';
      it.el.classList.toggle('right', onRight);
      const x = onRight ? cx + dx + half - it.w : cx - dx - half;
      it.bx = x; it.by = cy + dy - it.h / 2; it.k = k;
      it.el.style.transform = `translate(${x}px, ${it.by}px)`;
      it.ix = onRight ? x : x + it.w;            // inner tip of the label
      it.iy = cy + dy;
      it.d = Math.hypot(it.ix - cx, dy);
    });
    // circle sits inside the badges; each badge is joined to it by a short horizontal connector and a dot
    // largest circle that still leaves every label tip outside it (so no dot hides under a label)
    const Rr = Math.max(3 * step + 12, Math.min(...items.map(it => Math.hypot(Math.abs(it.ix - cx) - 16, it.iy - cy))));
    ring.style.cssText = `width:${Rr * 2}px;height:${Rr * 2}px;left:${cx - Rr}px;top:${cy - Rr}px`;
    // keep the centre content inside the circle
    document.getElementById('heroContent').style.maxWidth = Math.round(Rr * 1.8) + 'px';
    // centre the content block exactly on the circle's centre
    const hc = document.getElementById('heroContent');
    hc.style.paddingTop = '0px'; hc.style.transform = 'none';
    const hr = hc.getBoundingClientRect(), hb = heroBox.getBoundingClientRect();
    hc.style.transform = `translateY(${Math.round(cy - (hr.top - hb.top + hr.height / 2))}px)`;
    links.setAttribute('viewBox', `0 0 ${w} ${h}`);
    items.forEach(it => {
      const dy = it.iy - cy, sign = it.side === 'r' ? 1 : -1;
      const px = cx + sign * Math.sqrt(Math.max(Rr * Rr - dy * dy, 0)), py = it.iy;
      it.line.setAttribute('x1', px); it.line.setAttribute('y1', py);
      it.line.setAttribute('x2', it.ix); it.line.setAttribute('y2', it.iy);   // touches the badge edge
      it.len = Math.abs(it.ix - px);
      it.line.style.setProperty('--len', it.len);
      it.end.setAttribute('cx', it.ix); it.end.setAttribute('cy', it.iy);
      it.dot.setAttribute('cx', px); it.dot.setAttribute('cy', py);
    });
  };
  const render = () => {};

  /* tile always faces outward: left half = tile then label, right half = label then tile */

  measure(); render();
  addEventListener('resize', () => { measure(); render(); });

  /* background themes: glow colours + shape positions change with each badge */
  /* [4 glow colours, 3 section base colours] — all in the blue family */
  const themes = [
    [['#67E8F9','#6366F1','#93C5FD','#A5B4FC'], ['#1E4FD8','#2A5BE0','#132F9A']],
    [['#5EEAD4','#2563EB','#7DD3FC','#818CF8'], ['#1A57D6','#2563EB','#0F2E8F']],
    [['#BAE6FD','#4F46E5','#A5F3FC','#C7D2FE'], ['#2B45D6','#3653E0','#1A2A9E']],
    [['#22D3EE','#1D4ED8','#67E8F9','#93C5FD'], ['#1366E0','#1D57D9','#0E2F96']],
    [['#A7F3D0','#3B82F6','#D9F99D','#7DD3FC'], ['#1D5FE0','#2E6FEA','#123A9F']],
    [['#E0F2FE','#4338CA','#BFDBFE','#A5F3FC'], ['#2F3FD9','#3D4FE3','#1E2799']],
    [['#99F6E4','#6366F1','#A5B4FC','#38BDF8'], ['#1B52CF','#2B62DC','#0F2C8C']]
  ];
  const heroEl = document.getElementById('hero');
  const blobs = ['.b1','.b2','.b4','.b5'].map(q => document.querySelector(q));
  const shapeEls = [...document.querySelectorAll('.shapes span:not(.blob)')];
  const baseT = shapeEls.map(el => getComputedStyle(el).transform === 'none' ? '' : getComputedStyle(el).transform);
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const applyTheme = idx => {
    let [t, base] = themes[idx % themes.length]; const r = rnd(idx * 977 + 13);
    if (window.__pal && window.__pal.light) { const L = ["#FFD76A","#A9C9F2","#FFF8D9","#FFE7A3","#C9DCF5"]; t = [L[idx % 5], L[(idx + 1) % 5], L[(idx + 2) % 5], L[(idx + 3) % 5]]; }
    else if (window.__pal && window.__pal.id !== 'ocean') { const P = window.__pal; base = [P.p[0], P.p[1], P.p[2]]; t = [P.g[0], P.g[1], P.g[(idx % 2) + 0], P.a[0]].map((c, k) => k === 3 ? c : c); }
    ['--c1','--c2','--c3'].forEach((v, k) => heroEl.style.setProperty(v, base[k]));
    blobs.forEach((b, k) => {
      b.style.backgroundColor = t[k];
      b.style.transform = `translate(${(r() - .5) * 320}px, ${(r() - .5) * 240}px) scale(${.85 + r() * .4})`;
    });
    shapeEls.forEach((el, k) => {
      el.style.transform = `translate(${(r() - .5) * 240}px, ${(r() - .5) * 160}px) ${baseT[k]} rotate(${(r() - .5) * 90}deg) scale(${.85 + r() * .35})`;
    });
  };

  /* active badge -> changes centre content; auto-plays around the circle */
  const titleEl = document.getElementById('heroTitle'), leadEl = document.getElementById('heroLead');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const order = [...items.filter(it => it.side === 'l'), ...items.filter(it => it.side === 'r').reverse()];
  const toHTML = t => t.replace(/\*(.+?)\*/g, '<em>$1</em>');
  let current = -1, timer;
  const setActive = (idx, animate = true) => {
    if (idx === current) return;
    current = idx;
    order.forEach((it, n) => { it.el.classList.toggle('active', n === idx); it.el.setAttribute('aria-pressed', n === idx); it.line.classList.toggle('on', n === idx); it.dot.classList.toggle('on', n === idx); it.end.classList.toggle('on', n === idx); });
    const it = order[idx];
    applyTheme(idx);
    const swap = () => { titleEl.innerHTML = toHTML(it.title); leadEl.textContent = it.text; };
    if (!animate || reduceMotion || !titleEl.animate) { swap(); return; }
    const out = { opacity: [1, 0], transform: ['translateY(0)', 'translateY(-14px)'] };
    const inn = { opacity: [0, 1], transform: ['translateY(14px)', 'translateY(0)'] };
    const o = { duration: 260, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' };
    titleEl.animate(out, o);
    leadEl.animate(out, { ...o, delay: 40 }).onfinish = () => {
      swap();
      titleEl.animate(inn, { ...o, duration: 420 });
      leadEl.animate(inn, { ...o, duration: 420, delay: 70 });
    };
  };
  const visible = () => getComputedStyle(orbit).display !== 'none';
  const start = () => {
    clearInterval(timer);
    if (reduceMotion) return;
    timer = setInterval(() => { if (visible() && !document.hidden) setActive((current + 1) % order.length); }, 3500);
  };
  order.forEach((it, n) => {
    it.el.addEventListener('click', () => { setActive(n); if (!scrolling) start(); });
    it.el.addEventListener('mouseenter', () => { [it.line, it.dot, it.end].forEach(e => e.classList.add('hov')); });
    it.el.addEventListener('mouseleave', () => { [it.line, it.dot, it.end].forEach(e => e.classList.remove('hov')); });
  });
  orbit.addEventListener('mouseenter', () => clearInterval(timer));
  orbit.addEventListener('mouseleave', () => { if (!scrolling) start(); });
  // intro text shows first (no badge active); auto-play then starts from the first badge
  start();

  /* background scroll animation: outlined words slide in opposite directions, icon chips scatter with depth */
  const wrapEl = document.getElementById('heroWrap');
  const cl = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
  const words1 = ['SEO','<b>BRANDING</b>','SOCIAL','<b>ADS</b>','CONTENT','<b>GROWTH</b>'];
  const words2 = ['<b>STRATEGY</b>','EMAIL','<b>ANALYTICS</b>','DESIGN','<b>LEADS</b>','VIDEO'];
  const row = w => (w.join(' · ') + ' · ').repeat(3);
  const row2 = document.getElementById('row2');
  row2.innerHTML = row([...words1, ...words2]);
  const ic = {
    heart:'<path d="M12 21s-7-4.6-9.3-9A5.3 5.3 0 0 1 12 6.3 5.3 5.3 0 0 1 21.3 12C19 16.4 12 21 12 21z" fill="currentColor"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    hash:'<path d="M9 3 7 21M17 3l-2 18M4 9h17M3 15h17" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    at:'<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    play:'<path d="M7 4.5v15l13-7.5z" fill="currentColor"/>',
    mega:'<path d="M3 10v4h3l7 5V5L6 10H3z" fill="currentColor"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    cursor:'<path d="M5 3l14 8-6 1.5L10 19z" fill="currentColor"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    up:'<path d="M3 17l6-6 4 4 8-8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 7h6v6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor"/>'
  };
  // [icon, left%, top%, size, rotation, dark?, depth]
  const chipData = [
    ['at', 4, 22, 62, -8, 0, 1.3], ['up', 96, 24, 74, 9, 1, 1.6], ['cursor', 4, 86, 58, 14, 0, 1.0], ['mail', 95, 88, 64, -12, 0, 1.2]
  ];
  const chipsEl = document.getElementById('chips');
  const chips = chipData.map(([k, x, y, sz, rot, dark, depth], n) => {
    const el = document.createElement('div');
    el.className = 'chip' + (dark ? ' dark' : '');
    el.style.cssText = `left:${x}%;top:${y}%;width:${sz}px;height:${sz}px;margin:${-sz / 2}px 0 0 ${-sz / 2}px`;
    el.innerHTML = `<svg viewBox="0 0 24 24">${ic[k]}</svg>`;
    el.style.setProperty('--d', (5 + (n % 4)) + 's');
    chipsEl.appendChild(el);
    return { el, x, y, rot, depth };
  });
  let drift = 0, lastT = performance.now(), prog = 0;
  const frame = now => {
    const dt = Math.min(now - lastT, 50); lastT = now;
    if (!reduceMotion && !document.hidden) drift += dt * 0.02;          // slow idle drift
    const w1 = row2.offsetWidth / 3 || 1;
    const shift = prog * 520;                                            // scroll adds a strong push
    row2.style.transform = `translateX(${-w1 + ((drift + shift) % w1)}px)`;
    chips.forEach(c => {
      const dx = (c.x - 50) / 50, dy = (c.y - 50) / 50;                   // push away from the centre
      const t = prog * c.depth;
      c.el.style.transform = `translate(${dx * t * 260}px, ${dy * t * 160 - t * 60}px) rotate(${c.rot + t * c.rot * 4}deg) scale(${1 + t * .25})`;
      c.el.style.opacity = 1 - cl(prog * 1.1 - .2);
    });
    requestAnimationFrame(frame);
  };
  const readScroll = () => {
    const range = wrapEl.offsetHeight - innerHeight;
    const pinned = range > 10 && getComputedStyle(document.getElementById('hero')).position === 'sticky';
    prog = reduceMotion || !pinned ? 0 : cl(scrollY / range);
    document.querySelector('.shapes').style.transform = `translateY(${-prog * 40}px) scale(${1 + prog * .08})`;
  };
  addEventListener('scroll', readScroll, { passive: true });
  readScroll();
  requestAnimationFrame(frame);

  /* AI section: reveal on view + draw the curve */
  const aiSec = document.getElementById('aiSection');
  const cv = document.getElementById('aiCurve');
  cv.style.setProperty('--l', cv.getTotalLength());
  if (reduceMotion || !('IntersectionObserver' in window)) aiSec.classList.add('in');
  else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { aiSec.classList.add('in'); o.disconnect(); } }), { threshold: .25 }).observe(aiSec);

  /* services: section pins, cards slide one step at a time on scroll; arrows jump a step either way */
  const svcTrack = document.getElementById('svcTrack'), svcSec2 = document.getElementById('services');
  const svcNow = document.getElementById('svcNow'), svcAll = document.getElementById('svcAll');
  const svcPrev = document.getElementById('svcPrev'), svcNext = document.getElementById('svcNext');
  const pinned = () => innerWidth > 900 && !reduceMotion;
  const svcSize = () => {
    const dist = Math.max(svcTrack.scrollWidth - document.documentElement.clientWidth, 0);
    svcSec2.style.height = pinned() ? (innerHeight + dist) + 'px' : '';
    return dist;
  };
  let svcDist = svcSize(), svcIdx = 0;
  const stepInfo = () => {
    const card = svcTrack.querySelector('.scard');
    const stepW = card.offsetWidth + parseFloat(getComputedStyle(svcTrack).gap || 22);
    const steps = pinned() ? Math.max(Math.ceil(svcDist / stepW), 1) : Math.max(Math.ceil((svcTrack.scrollWidth - svcTrack.clientWidth) / stepW), 1);
    return { stepW, steps };
  };
  const svcUi = (idx, steps) => {
    const total = svcTrack.querySelectorAll('.scard').length;
    svcNow.textContent = String(Math.min(idx + 1, total)).padStart(2, '0');
    svcAll.textContent = String(steps + 1).padStart(2, '0');
    svcPrev.disabled = idx <= 0; svcNext.disabled = idx >= steps;
  };
  const svcMove = () => {
    const { stepW, steps } = stepInfo();
    if (!pinned()) { svcIdx = Math.round(svcTrack.scrollLeft / stepW); svcUi(svcIdx, steps); return; }
    const range = svcSec2.offsetHeight - innerHeight;
    const p = range > 0 ? Math.min(Math.max((scrollY - svcSec2.offsetTop) / range, 0), 1) : 0;
    svcIdx = Math.round(p * steps);
    svcTrack.style.transform = `translateX(${-Math.min(svcIdx * stepW, svcDist)}px)`;
    svcUi(svcIdx, steps);
  };
  const svcGo = d => {
    const { stepW, steps } = stepInfo(), to = Math.min(Math.max(svcIdx + d, 0), steps);
    if (!pinned()) { svcTrack.scrollTo({ left: to * stepW, behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
    const range = svcSec2.offsetHeight - innerHeight, y = svcSec2.offsetTop + (to / steps) * range + 2;
    window.__lenis ? window.__lenis.scrollTo(y, { duration: .9 }) : scrollTo({ top: y, behavior: 'smooth' });
  };
  svcPrev.addEventListener('click', () => svcGo(-1)); svcNext.addEventListener('click', () => svcGo(1));
  svcTrack.addEventListener('scroll', () => requestAnimationFrame(svcMove), { passive: true });
  addEventListener('scroll', () => requestAnimationFrame(svcMove), { passive: true });
  addEventListener('resize', () => { svcDist = svcSize(); svcMove(); });
  document.fonts.ready.then(() => { svcDist = svcSize(); svcMove(); });
  svcMove();

  /* chat/dashboard section: animate in, then the bot "types" its answer */
  const chatSec = document.getElementById('chatSection');
  const answer = 'Pick a goal, choose your audience and budget, and our team sets up the ads, content and tracking for you.';
  const startChat = () => {
    chatSec.classList.add('in');
    const el = document.getElementById('botAnswer');
    if (reduceMotion) { el.textContent = answer; return; }
    setTimeout(() => { el.textContent = ''; let i = 0; const t = setInterval(() => { el.textContent = answer.slice(0, ++i); if (i >= answer.length) clearInterval(t); }, 22); }, 2400);
  };
  if (reduceMotion || !('IntersectionObserver' in window)) startChat();
  else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { startChat(); o.disconnect(); } }), { threshold: .3 }).observe(chatSec);
  document.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => {
    const q = document.querySelector('.bot .q'); q.textContent = b.textContent.replace(/^\S+\s/, '');
  }));

  /* bento: count up numbers, phone slides up, tags drop into the box */
  const bento = document.getElementById('bento');
  const tagEls = [...document.querySelectorAll('#tagbox span')];
  const tagSpots = [[8,30,-14],[48,14,8],[14,58,-10],[52,48,12],[6,80,0],[52,80,-4]];   // [left%, top%, rotate]
  tagEls.forEach((t, i) => { const [x, y] = tagSpots[i]; t.style.left = x + '%'; t.style.top = y + '%'; t.style.transitionDelay = (0.5 + i * 0.12) + 's'; });
  const runBento = () => {
    bento.classList.add('in');
    tagEls.forEach((t, i) => t.style.transform = `translateY(0) rotate(${tagSpots[i][2]}deg)`);
    document.querySelectorAll('#bento [data-count]').forEach(el => {
      const end = +el.dataset.count, suf = el.dataset.suffix || '';
      if (reduceMotion) { el.textContent = end + suf; return; }
      const t0 = performance.now();
      const tick = now => { const k = Math.min((now - t0) / 1600, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  };
  if (reduceMotion || !('IntersectionObserver' in window)) runBento();
  else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { runBento(); o.disconnect(); } }), { threshold: .25 }).observe(bento);
  // tags can be dragged around inside their box
  tagEls.forEach(t => {
    t.addEventListener('pointerdown', e => {
      const box = t.parentNode.getBoundingClientRect(), r = t.getBoundingClientRect();
      const ox = e.clientX - r.left, oy = e.clientY - r.top; t.setPointerCapture(e.pointerId); t.style.transition = 'none'; t.style.cursor = 'grabbing'; t.style.zIndex = 2;
      const mv = ev => { t.style.left = Math.min(Math.max(ev.clientX - box.left - ox, 0), box.width - r.width) + 'px'; t.style.top = Math.min(Math.max(ev.clientY - box.top - oy, 0), box.height - r.height) + 'px'; };
      const up = () => { t.removeEventListener('pointermove', mv); t.style.cursor = ''; t.style.zIndex = ''; };
      t.addEventListener('pointermove', mv); t.addEventListener('pointerup', up, { once: true });
    });
  });

  /* review slider: buttons, dots, arrow keys, drag, autoplay (pauses on hover) */
  const revTrack = document.getElementById('revTrack'), revDots = document.getElementById('revDots');
  const rcards = [...revTrack.querySelectorAll('.rcard')];
  rcards.forEach((c, i) => { const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Go to review ' + (i + 1)); d.onclick = () => revGo(i); revDots.appendChild(d); });
  let revIdx = 0;
  const revGo = i => { revIdx = (i + rcards.length) % rcards.length; revTrack.scrollTo({ left: rcards[revIdx].offsetLeft - rcards[0].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' }); };
  const revSync = () => {
    const x = revTrack.scrollLeft; let best = 0;
    rcards.forEach((c, i) => { if (Math.abs(c.offsetLeft - rcards[0].offsetLeft - x) < Math.abs(rcards[best].offsetLeft - rcards[0].offsetLeft - x)) best = i; });
    revIdx = best;
    rcards.forEach((c, i) => c.classList.toggle('cur', i === best));
    [...revDots.children].forEach((d, i) => d.classList.toggle('on', i === best));
  };
  revTrack.addEventListener('scroll', () => requestAnimationFrame(revSync), { passive: true });
  document.getElementById('revPrev').onclick = () => revGo(revIdx - 1);
  document.getElementById('revNext').onclick = () => revGo(revIdx + 1);
  revTrack.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); revGo(revIdx + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); revGo(revIdx - 1); } });
  // mouse drag
  let dragX = null, startL = 0;
  revTrack.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dragX = e.clientX; startL = revTrack.scrollLeft; revTrack.style.scrollSnapType = 'none'; revTrack.style.scrollBehavior = 'auto'; revTrack.style.cursor = 'grabbing'; });
  addEventListener('pointermove', e => { if (dragX !== null) revTrack.scrollLeft = startL - (e.clientX - dragX); });
  addEventListener('pointerup', () => { if (dragX === null) return; dragX = null; revTrack.style.scrollSnapType = ''; revTrack.style.scrollBehavior = ''; revTrack.style.cursor = ''; revSync(); revGo(revIdx); });
  // autoplay
  let revTimer;
  const revPlay = () => { clearInterval(revTimer); if (!reduceMotion) revTimer = setInterval(() => { if (!document.hidden) revGo(revIdx + 1 >= rcards.length ? 0 : revIdx + 1); }, 4500); };
  document.getElementById('reviews').addEventListener('mouseenter', () => clearInterval(revTimer));
  document.getElementById('reviews').addEventListener('mouseleave', revPlay);
  revSync(); revPlay();

  /* pricing toggle */
  const knob = document.getElementById('knob'), billBtns = [...document.querySelectorAll('.bill button')];
  const placeKnob = b => { knob.style.width = b.offsetWidth + 'px'; knob.style.transform = `translateX(${b.offsetLeft - 6}px)`; };
  const setBill = b => {
    billBtns.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    placeKnob(b);
    const k = b.dataset.p;
    document.querySelectorAll('.amt b').forEach(el => {
      el.classList.add('flip');
      setTimeout(() => { el.textContent = '$' + (+el.dataset[k]).toLocaleString('en-US'); el.classList.remove('flip'); }, reduceMotion ? 0 : 300);
    });
    document.querySelectorAll('.plan .note').forEach(el => el.textContent = el.dataset[k]);
  };
  billBtns.forEach(b => b.addEventListener('click', () => setBill(b)));
  document.fonts.ready.then(() => placeKnob(billBtns.find(b => b.classList.contains('on'))));
  addEventListener('resize', () => placeKnob(billBtns.find(b => b.classList.contains('on'))));
  placeKnob(billBtns[0]);

  /* FAQ chat: questions post into the chat, typing, answer; auto-plays through the questions */
  const faqData = JSON.parse(document.getElementById('faqData').textContent);
  const cwBody = document.getElementById('cwBody'), cwProg = document.getElementById('cwProg');
  const qlist = document.getElementById('qlist');
  const qbtns = [...document.querySelectorAll('.qbtn')];
  let faqBusy = false, faqCur = -1, faqTimer = null, faqInView = false, faqHover = false;
  const AUTO_MS = 6500;
  const addMsg = (cls, text) => {
    const m = document.createElement('div'); m.className = 'msg ' + cls; if (text) m.textContent = text; cwBody.appendChild(m);
    while (cwBody.children.length > 14) cwBody.firstElementChild.remove();      // keep the chat light
    cwBody.scrollTop = cwBody.scrollHeight; return m;
  };
  const visibleIdx = () => qbtns.filter(b => b.offsetParent !== null).map(b => +b.dataset.i);
  const progress = () => {
    cwProg.style.transition = 'none'; cwProg.style.transform = 'scaleX(0)';
    if (reduceMotion || !faqInView || faqHover) return;
    requestAnimationFrame(() => requestAnimationFrame(() => { cwProg.style.transition = `transform ${AUTO_MS}ms linear`; cwProg.style.transform = 'scaleX(1)'; }));
  };
  const schedule = () => {
    clearTimeout(faqTimer); progress();
    if (reduceMotion || !faqInView || faqHover) return;
    faqTimer = setTimeout(() => { const v = visibleIdx(); const pos = v.indexOf(faqCur); ask(v[(pos + 1) % v.length]); }, AUTO_MS);
  };
  const ask = i => {
    if (faqBusy) return; faqBusy = true; faqCur = i;
    qbtns.forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    const btn = qbtns.find(b => +b.dataset.i === i);
    if (qlist.classList.contains('all')) qlist.scrollTo({ top: btn.offsetTop - qlist.offsetTop - 40, behavior: 'smooth' });
    addMsg('me', faqData[i].q);
    const t = addMsg('them typing'); t.innerHTML = '<b></b><b></b><b></b>';
    setTimeout(() => { t.remove(); addMsg('them', faqData[i].a); faqBusy = false; schedule(); }, reduceMotion ? 0 : 1100);
  };
  qbtns.forEach(b => b.addEventListener('click', () => { clearTimeout(faqTimer); ask(+b.dataset.i); }));
  const showMore = document.getElementById('showMore');
  showMore.addEventListener('click', () => {
    const all = qlist.classList.toggle('all');
    showMore.setAttribute('aria-expanded', all);
    showMore.querySelector('span').textContent = all ? 'Show fewer questions' : 'Show more questions';
  });
  const faqSec = document.getElementById('faq');
  faqSec.addEventListener('mouseenter', () => { faqHover = true; clearTimeout(faqTimer); progress(); });
  faqSec.addEventListener('mouseleave', () => { faqHover = false; if (!faqBusy) schedule(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => {
    faqInView = e.isIntersecting;
    if (faqInView && faqCur < 0) setTimeout(() => ask(0), 500);
    else if (faqInView && !faqBusy) schedule();
    else { clearTimeout(faqTimer); progress(); }
  }), { threshold: .35 }).observe(faqSec);
  else ask(0);

  /* contact form: validate and show a confirmation (no backend connected) */
  const ctForm = document.getElementById('ctForm');
  const vf = (id, ok) => { document.getElementById(id).closest('.fld').classList.toggle('bad', !ok); return ok; };
  ctForm.addEventListener('submit', e => {
    e.preventDefault();
    const okName = vf('cName', ctForm.name.value.trim().length > 1);
    const okMail = vf('cEmail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ctForm.email.value.trim()));
    const okMsg = vf('cMsg', ctForm.message.value.trim().length > 4);
    const ok = okName && okMail && okMsg;
    document.getElementById('fOk').classList.toggle('show', ok);
    if (ok) { ctForm.reset(); document.getElementById('b2').checked = true; }
    else ctForm.querySelector('.bad input, .bad textarea').focus();
  });
  ['cName','cEmail','cMsg'].forEach(id => document.getElementById(id).addEventListener('input', e => e.target.closest('.fld').classList.remove('bad')));
  

  window.__heroPal = () => {
    const P = window.__pal; if (!P) return;
    ['--c1','--c2','--c3'].forEach((v, i) => heroEl.style.setProperty(v, P.p[i]));
    if (current >= 0) applyTheme(current);
  };
  window.__heroPal();

  /* services reveal */
  const svcSec = document.getElementById('services');
  if (reduceMotion || !('IntersectionObserver' in window)) svcSec.classList.add('in');
  else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { svcSec.classList.add('in'); o.disconnect(); } }), { threshold: .2 }).observe(svcSec);

  document.fonts.ready.then(() => { measure(); render(); });
  addEventListener('load', () => { measure(); render(); });
  // re-measure whenever a badge changes size (e.g. when the web font finishes loading) so lines always touch
  let rmq = 0;
  const ro = new ResizeObserver(() => { cancelAnimationFrame(rmq); rmq = requestAnimationFrame(() => { measure(); render(); }); });
  items.forEach(it => ro.observe(it.el.querySelector('.label')));
}

/* ================= GSAP SCROLL ANIMATIONS ================= */
(function initScrollFX () {
  if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger); if (window.SplitText) gsap.registerPlugin(SplitText);
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });
  const $$ = q => gsap.utils.toArray(q);
  // reveal helper: switches off CSS transitions while GSAP runs, then hands control back to CSS
  const reveal = (q, trigger, vars = {}, start = 'top 82%') => {
    const els = typeof q === 'string' ? $$(q) : [].concat(q); if (!els.length) return;
    els.forEach(e => e.style.transition = 'none');
    gsap.from(els, Object.assign({ y: 60, opacity: 0, stagger: .1, clearProps: 'transform,opacity,transition',
      scrollTrigger: { trigger: trigger || els[0], start, once: true } }, vars));
  };
  // headings: masked line-by-line rise
  document.fonts.ready.then(() => {
    ['#chatTitle', '#bentoTitle', '#revTitle', '#priceTitle', '#faqTitle', '#ctTitle'].forEach(sel => {
      const el = document.querySelector(sel); if (!el) return;
      if (window.SplitText) SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true,
        onSplit: self => gsap.from(self.lines, { yPercent: 110, duration: 1.2, stagger: .12, scrollTrigger: { trigger: el, start: 'top 85%', once: true } }) });
      else reveal(el);
    });
    ScrollTrigger.refresh();
  });
  // logo band opens from the centre
  gsap.from('.logos', { clipPath: 'inset(0% 50% 0% 50%)', duration: 1.4, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: '.logos', start: 'top 92%', once: true } });
  // hero background shapes drift as you leave the hero
  gsap.to('.hero .shapes', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  // chat section
  reveal('.chat-l > p, .chat-l > .btn, .chat-l > ul', '.chat-l');
  reveal('.chat-r', '.chat', { y: 90, scale: .94, rotate: 2, duration: 1.4 }, 'top 75%');
  // bento
  reveal('.bento-head p', '.bento-head');
  reveal('.bcard', '.bgrid', { y: 90, scale: .92, stagger: { each: .09, from: 'start' }, duration: 1.2 }, 'top 80%');
  // reviews: section opens like a curtain, cards slide in
  [['.rev-sec'], ['.faq']].forEach(([q]) => gsap.fromTo(q, { clipPath: 'inset(6% 4% 0% 4% round 48px)' },
    { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: q, start: 'top bottom', end: 'top 35%', scrub: true } }));
  reveal('.rev-nav button', '.rev-top', { x: 40, y: 0, scale: .6 });
  reveal('.rcard', '.rev-track', { x: 160, y: 0, opacity: 0, stagger: .12, duration: 1.3 });
  // pricing
  reveal('.price-head p, .price-head .bill', '.price-head');
  reveal('.plan', '.plans', { y: 120, rotateX: -18, transformPerspective: 900, stagger: .15, duration: 1.3 }, 'top 85%');
  // FAQ
  reveal('.faq .eyebrow3, .faq-lead', '.faq-wrap');
  reveal('.qbtn:not(.extra), .showmore', '.qlist', { x: -50, y: 0, stagger: .07 });
  reveal('.chatwin', '.faq-wrap', { y: 100, scale: .92, duration: 1.4 }, 'top 75%');
  // contact
  reveal('.ct-info', '.ct-wrap', { x: -90, y: 0, duration: 1.3 });
  reveal('.ct-form', '.ct-wrap', { x: 90, y: 0, duration: 1.3 });
  reveal('.ct-list > *', '.ct-list', { x: -30, y: 0, stagger: .08 });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
/* logo wave under the hero copies the hero's live background colours so the two read as one */
(() => {
  const hero = document.getElementById('hero'), lw = document.querySelector('.logos-wave');
  if (!hero || !lw) return;
  const sync = () => ['--c1', '--c2', '--c3'].forEach(v => { const val = hero.style.getPropertyValue(v); if (val) lw.style.setProperty(v, val); });
  new MutationObserver(sync).observe(hero, { attributes: true, attributeFilter: ['style'] }); sync();
})();
document.addEventListener('palette', () => window.__heroPal && window.__heroPal());
