/* =====================================================================
   Vantorly — shared site script (every page)
   theme palettes · header · mega menus · mobile menu · Lenis · GSAP
   ===================================================================== */
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (q, c = document) => c.querySelector(q);
  const $$ = (q, c = document) => [...c.querySelectorAll(q)];

  /* ---------- 1. global colour themes (one set of CSS variables for all pages) ---------- */
  const PALS = [
    { id:'light',   name:'Light',      light:true, p:['#2A2A3C','#22222F','#14142B'], a:['#FFD76A','#FFE395','#F5C542'], g:['#A9C9F2','#FFD76A'] },
    { id:'dark',    name:'Dark Glass', dark:true,  p:['#15151F','#0F0F17','#07070C'], a:['#FFD76A','#FFE395','#F5C542'], g:['#A9C9F2','#FFD76A'] },
    { id:'ocean',   name:'Ocean',    p:['#1E4FD8','#2A5BE0','#132F9A'], a:['#B6FF00','#D4FF4D','#8CF000'], g:['#67E8F9','#6366F1'] },
    { id:'violet',  name:'Violet',   p:['#6D3DF0','#7C4DFF','#3B1A9E'], a:['#C6FF3D','#DCFF7A','#9BE000'], g:['#E879F9','#4F46E5'] },
    { id:'night',   name:'Midnight', p:['#1F2A44','#2E3D61','#0E1626'], a:['#FFC93C','#FFDB6E','#F5A800'], g:['#60A5FA','#334155'] },
    { id:'emerald', name:'Emerald',  p:['#0F8A6A','#14A37F','#075A45'], a:['#FFB38A','#FFCBAD','#FF9466'], g:['#5EEAD4','#065F46'] },
    { id:'crimson', name:'Crimson',  p:['#C81E3A','#E0334F','#7F1224'], a:['#7AF5FF','#A8FAFF','#3BE8F5'], g:['#FB7185','#4C0519'] },
    { id:'royal',   name:'Royal',    p:['#2B2D9E','#3B3FC4','#17186A'], a:['#FF7A6B','#FF9C90','#FF5A48'], g:['#A5B4FC','#312E81'] }
  ];
  // custom palette: the visitor picks a primary and an accent colour; shades are derived from them
  const mixHex = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const CKEY = 'vantorlyCustom';
  let custom = { p: '#7C3AED', a: '#FFD166' };
  try { const c = JSON.parse(localStorage.getItem(CKEY) || 'null'); if (c && /^#[0-9a-f]{6}$/i.test(c.p) && /^#[0-9a-f]{6}$/i.test(c.a)) custom = c; } catch (e) {}
  const buildCustom = () => ({ id: 'custom', name: 'Custom', custom: true,
    p: [custom.p, mixHex(custom.p, '#ffffff', .12), mixHex(custom.p, '#000000', .35)],
    a: [custom.a, mixHex(custom.a, '#ffffff', .3), mixHex(custom.a, '#000000', .12)],
    g: [mixHex(custom.p, '#ffffff', .55), mixHex(custom.p, custom.a, .5)] });
  PALS.push(buildCustom());
  const KEY = 'vantorlyTheme';
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(',');
  const swEl = $('#thmSw'), thm = $('#thm'), thmBtn = $('#thmBtn');
  const applyPal = (P, save = true) => {
    const R = document.documentElement.style;
    ['p1', 'p2', 'p3'].forEach((k, i) => R.setProperty('--' + k, P.p[i]));
    ['a1', 'a2', 'a3'].forEach((k, i) => R.setProperty('--' + k, P.a[i]));
    R.setProperty('--g1', P.g[0]); R.setProperty('--g2', P.g[1]);
    R.setProperty('--g1rgb', rgb(P.g[0])); R.setProperty('--p1rgb', rgb(P.p[0]));
    window.__pal = P;
    document.documentElement.classList.toggle('light', !!P.light);
    document.documentElement.classList.toggle('dark', !!P.dark);
    if (swEl) [...swEl.children].forEach(b => b.classList.toggle('on', b.dataset.id === P.id));
    if (save) { try { localStorage.setItem(KEY, P.id); } catch (e) {} }
    document.dispatchEvent(new CustomEvent('palette', { detail: P }));
  };
  window.applyPal = applyPal;
  if (swEl) {
    PALS.forEach(P => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.id = P.id;
      b.innerHTML = P.light ? `<i class="lt"></i>${P.name}` : P.dark ? `<i class="dk"></i>${P.name}` :
        `<i style="background:linear-gradient(135deg,${P.p[0]} 0 50%,${P.a[0]} 50% 100%)"></i>${P.name}`;
      b.addEventListener('click', () => applyPal(P.custom ? PALS.find(x => x.custom) : P));
      swEl.appendChild(b);
    });
    // custom colour pickers
    const cw = document.createElement('div'); cw.className = 'thm-custom';
    cw.innerHTML = `<label>Primary<input type="color" id="thmCp" value="${custom.p}"></label><label>Accent<input type="color" id="thmCa" value="${custom.a}"></label>`;
    swEl.after(cw);
    const onPick = () => {
      custom = { p: $('#thmCp').value, a: $('#thmCa').value };
      try { localStorage.setItem(CKEY, JSON.stringify(custom)); } catch (e) {}
      const i = PALS.findIndex(x => x.custom); PALS[i] = buildCustom();
      const sw = $('[data-id="custom"] i', swEl); if (sw) sw.style.background = `linear-gradient(135deg,${custom.p} 0 50%,${custom.a} 50% 100%)`;
      applyPal(PALS[i]);
    };
    $('#thmCp').addEventListener('input', onPick); $('#thmCa').addEventListener('input', onPick);
    const close = () => { thm.classList.remove('open'); thmBtn.setAttribute('aria-expanded', 'false'); };
    thmBtn.addEventListener('click', () => { const o = thm.classList.toggle('open'); thmBtn.setAttribute('aria-expanded', o); });
    document.addEventListener('click', e => { if (!thm.contains(e.target)) close(); });
    addEventListener('keydown', e => e.key === 'Escape' && close());
  }
  // default theme: this browser's choice ("Set as default") > site setting in assets/theme-config.js > light
  const DEF_KEY = 'vantorlyDefault';
  const byId = id => PALS.find(P => P.id === id);
  const getDefault = () => { let d = null; try { d = localStorage.getItem(DEF_KEY); } catch (e) {} return byId(d) || byId(window.VANTORLY_DEFAULT_THEME) || PALS[0]; };
  const showDefault = () => {
    const D = getDefault(), txt = $('#thmDefTxt');
    if (txt) txt.textContent = 'Default: ' + D.name;
    if (swEl) [...swEl.children].forEach(b => b.classList.toggle('def', b.dataset.id === D.id));
  };
  if (swEl) {
    $('#thmReset').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) {} applyPal(getDefault(), false); });
    $('#thmDef').addEventListener('click', () => {
      const P = window.__pal; try { localStorage.setItem(DEF_KEY, P.id); localStorage.removeItem(KEY); } catch (e) {}
      showDefault();
      const b = $('#thmDef'); b.textContent = '✓ ' + P.name + ' is now default'; setTimeout(() => { b.textContent = '★ Set as default'; }, 1800);
    });
  }
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  applyPal(byId(saved) || getDefault(), false);
  showDefault();

  /* ---------- 2. header ---------- */
  const header = $('#siteHeader');
  const onScroll = () => header && header.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- 3. mega menus (GSAP open/close, hover + click + keyboard) ---------- */
  const hasGsap = !!window.gsap;
  const megaItems = $$('.has-mega');
  let openItem = null, closeT = 0;
  const animIn = panel => {
    if (!hasGsap || reduceMotion) return;
    gsap.killTweensOf(panel); gsap.killTweensOf($$('[data-mi]', panel));
    gsap.fromTo(panel, { clipPath: 'inset(0% 0% 100% 0% round 28px)', y: -8 }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', y: 0, duration: .55, ease: 'expo.out' });
    gsap.fromTo($$('[data-mi]', panel), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .03, ease: 'power3.out', delay: .08, clearProps: 'transform,opacity' });
  };
  const animOut = (panel, done) => {
    if (!hasGsap || reduceMotion) return done();
    gsap.killTweensOf(panel);
    gsap.to(panel, { clipPath: 'inset(0% 0% 100% 0% round 28px)', y: -6, duration: .3, ease: 'power3.in', onComplete: done });
  };
  const openMega = item => {
    clearTimeout(closeT);
    if (openItem === item) return;
    if (openItem) closeMega(openItem, true);
    openItem = item; item.classList.add('open');
    $('.nav-link', item).setAttribute('aria-expanded', 'true');
    animIn($('.mega', item));
  };
  const closeMega = (item, instant) => {
    if (!item) return;
    const panel = $('.mega', item);
    $('.nav-link', item).setAttribute('aria-expanded', 'false');
    if (openItem === item) openItem = null;
    const fin = () => { if (openItem !== item) item.classList.remove('open'); if (hasGsap) gsap.set(panel, { clearProps: 'clipPath,transform' }); };
    instant ? fin() : animOut(panel, fin);
  };
  megaItems.forEach(item => {
    const link = $('.nav-link', item);
    item.addEventListener('mouseenter', () => matchMedia('(hover:hover)').matches && openMega(item));
    item.addEventListener('mouseleave', () => { closeT = setTimeout(() => closeMega(item), 180); });
    link.addEventListener('click', e => { e.preventDefault(); openItem === item ? closeMega(item) : openMega(item); });
    item.addEventListener('focusout', e => { if (!item.contains(e.relatedTarget)) closeMega(item); });
    link.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); openMega(item); const f = $('.mega a', item); f && f.focus(); } });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && openItem) { const l = $('.nav-link', openItem); closeMega(openItem); l.focus(); } });
  document.addEventListener('click', e => { if (openItem && !openItem.contains(e.target)) closeMega(openItem); });

  // industries mega: hovering a row swaps the preview panel
  $$('.mega-ind').forEach(m => {
    const rows = $$('.mi-row', m), views = $$('.mi-view', m);
    const show = id => {
      rows.forEach(r => r.classList.toggle('on', r.dataset.k === id));
      views.forEach(v => {
        const on = v.dataset.k === id;
        if (on && !v.classList.contains('on') && hasGsap && !reduceMotion)
          gsap.fromTo(v, { opacity: 0, y: 14, clipPath: 'inset(0 0 100% 0 round 22px)' }, { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 22px)', duration: .55, ease: 'expo.out', clearProps: 'clipPath' });
        v.classList.toggle('on', on);
      });
    };
    rows.forEach(r => { r.addEventListener('mouseenter', () => show(r.dataset.k)); r.addEventListener('focus', () => show(r.dataset.k)); });
  });

  /* ---------- 4. mobile menu with accordion sub-menus ---------- */
  const toggle = $('#menuToggle'), panel = $('#mobilePanel');
  if (toggle && panel) {
    const setMenu = open => {
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      panel.setAttribute('aria-hidden', !open);
      if (open && hasGsap && !reduceMotion) gsap.fromTo($$('.mp-item', panel), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .6, ease: 'expo.out', delay: .2, clearProps: 'transform,opacity' });
      if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
    };
    toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
    $$('a', panel).forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
    $$('.mp-acc', panel).forEach(btn => btn.addEventListener('click', () => {
      const sub = btn.nextElementSibling, open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      if (hasGsap && !reduceMotion) {
        if (open) { sub.hidden = false; gsap.fromTo(sub, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: .5, ease: 'expo.out' }); }
        else gsap.to(sub, { height: 0, opacity: 0, duration: .35, ease: 'power3.in', onComplete: () => { sub.hidden = true; } });
      } else sub.hidden = !open;
    }));
  }

  /* ---------- 4b. wave logo slider: pills slide left and ride a sine wave ---------- */
  $$('.ribbon').forEach(rb => {
    const track = $('.rb-track', rb), items = $$('.rw-i', rb), path = $('.rw-line path', rb), svg = $('.rw-line', rb);
    let W = 0, H = 0, half = 0, lefts = [], widths = [], off = 0, t = 0, vis = true, last = 0;
    const amp = () => Math.min(26, H * .18), k = () => (Math.PI * 2) / Math.max(700, W * .55);
    const measure = () => {
      W = rb.clientWidth; H = rb.clientHeight; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      lefts = items.map(i => i.offsetLeft); widths = items.map(i => i.offsetWidth);
      half = track.scrollWidth / 2;
    };
    const draw = () => {
      const A = amp(), K = k(), mid = H / 2;
      track.style.transform = `translateX(${off}px)`;
      items.forEach((it, i) => {
        const cx = lefts[i] + widths[i] / 2 + off;
        const y = Math.sin(cx * K + t) * A, slope = Math.cos(cx * K + t) * A * K;
        it.style.transform = `translateY(${y.toFixed(1)}px) rotate(${(Math.atan(slope) * 57.3).toFixed(2)}deg)`;
      });
      let d = '';
      for (let x = 0; x <= W; x += 16) d += (x ? 'L' : 'M') + x + ' ' + (mid + Math.sin(x * K + t) * A).toFixed(1);
      path.setAttribute('d', d);
    };
    const loop = now => {
      const dt = Math.min(48, now - (last || now)); last = now;
      if (vis) { off -= dt * .05; if (-off >= half) off += half; t += dt * .0012; draw(); }
      requestAnimationFrame(loop);
    };
    measure(); draw();
    new ResizeObserver(() => { measure(); draw(); }).observe(rb);
    document.fonts && document.fonts.ready.then(() => { measure(); draw(); });
    new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(rb);
    if (!reduceMotion) requestAnimationFrame(loop);
  });

  /* ---------- 4c. footer word: letters light up one after another, on a loop ---------- */
  const fw = $('.f-word');
  if (fw && !reduceMotion) {
    const L = $$('span', fw); let i = 0, vis = false;
    new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(fw);
    setInterval(() => {
      if (!vis) return;
      const el = L[i % (L.length + 2)];          // one letter at a time; 2 empty beats = pause between rounds
      L.forEach(x => x !== el && x.classList.remove('lit'));
      if (el) el.classList.add('lit');
      i++;
    }, 900);
  }

  /* ---------- 4d. footer wave marquee: 3 waves across the screen, scroll changes speed and direction ---------- */
  const fband = $('.f-band');
  if (fband) {
    const tr = $('.fbt', fband), its = $$('.fbi', fband), path = $('.fb-line path', fband), svg = $('.fb-line', fband);
    let W = 0, H = 0, half = 0, lefts = [], wids = [], x = 0, dir = -1, vel = 0, lastY = scrollY, vis = false, prev = 0, ph = 0;
    const meas = () => { W = fband.clientWidth; H = fband.clientHeight; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); half = tr.scrollWidth / 2; lefts = its.map(i => i.offsetLeft); wids = its.map(i => i.offsetWidth); };
    const draw = () => {
      const waves = W < 700 ? 1.2 : 3, K = (Math.PI * 2 * waves) / W, A = Math.min(W < 700 ? 26 : 42, H * .2), mid = H / 2;   // 3 waves across desktop, a gentler wave on phones
      tr.style.transform = `translateX(${x}px)`;
      its.forEach((it, i) => {
        const cx = lefts[i] + x + wids[i] / 2, a = cx * K + ph;
        const on = Math.abs(cx - W / 2) < wids[i] / 2 + 25;
        it.style.transform = `translateY(${(Math.sin(a) * A).toFixed(1)}px) rotate(${(Math.atan(Math.cos(a) * A * K) * 57.3 * .45).toFixed(2)}deg) scale(${on ? 1.1 : 1})`;
        it.classList.toggle('mid', on);
      });
      let d = ''; for (let px = 0; px <= W; px += 12) d += (px ? 'L' : 'M') + px + ' ' + (mid + Math.sin(px * K + ph) * A).toFixed(1);
      path.setAttribute('d', d);
    };
    meas(); draw(); new ResizeObserver(() => { meas(); draw(); }).observe(fband); document.fonts && document.fonts.ready.then(() => { meas(); draw(); });
    new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(fband);
    addEventListener('scroll', () => { const d = scrollY - lastY; lastY = scrollY; if (Math.abs(d) > 1) dir = d > 0 ? -1 : 1; vel = Math.min(30, vel + Math.abs(d) * .2); }, { passive: true });
    const tick = now => {
      const dt = Math.min(48, now - (prev || now)); prev = now;
      if (vis) { vel *= .93; x += dir * (0.05 + vel * .018) * dt; if (x <= -half) x += half; if (x > 0) x -= half; ph += dt * .0009; draw(); }
      requestAnimationFrame(tick);
    };
    if (!reduceMotion) requestAnimationFrame(tick);
  }

  /* ---------- 5. small shared widgets ---------- */
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  // newsletter (demo)
  const nf = $('#newsForm');
  if (nf) nf.addEventListener('submit', e => {
    e.preventDefault();
    const em = $('#newsEmail'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim());
    em.setAttribute('aria-invalid', !ok);
    const msg = $('#newsOk');
    msg.textContent = ok ? 'Thanks for subscribing! (Demo form, not connected yet.)' : 'Please enter a valid email address.';
    msg.style.display = 'block'; if (ok) nf.reset();
  });
  // accordions
  $$('.acc').forEach(acc => $$('.acc-q', acc).forEach(q => q.addEventListener('click', () => {
    const item = q.parentElement, open = !item.classList.contains('open');
    if (acc.dataset.single !== undefined) $$('.acc-i.open', acc).forEach(i => { if (i !== item) { i.classList.remove('open'); $('.acc-q', i).setAttribute('aria-expanded', 'false'); } });
    item.classList.toggle('open', open); q.setAttribute('aria-expanded', open);
  })));
  // tabs / filters: [data-filter-group] buttons filter [data-cat] items
  $$('[data-filter-group]').forEach(g => {
    const target = $(g.dataset.filterGroup), btns = $$('button', g);
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.setAttribute('aria-pressed', x === b));
      const f = b.dataset.f;
      $$('[data-cat]', target).forEach(it => {
        const show = f === 'all' || it.dataset.cat.split(' ').includes(f);
        if (show && it.hidden) { it.hidden = false; hasGsap && !reduceMotion && gsap.fromTo(it, { opacity: 0, y: 30, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'expo.out', clearProps: 'all' }); }
        else if (!show) it.hidden = true;
      });
      window.ScrollTrigger && ScrollTrigger.refresh();
    }));
  });
  // pricing toggle (inner pricing page)
  $$('[data-bill]').forEach(wrap => {
    const btns = $$('button', wrap), scope = $(wrap.dataset.bill);
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('[data-m]', scope).forEach(el => { el.textContent = b.dataset.v === 'y' ? el.dataset.y : el.dataset.m; });
      $$('[data-per]', scope).forEach(el => { el.textContent = b.dataset.v === 'y' ? 'Billed yearly, sample price' : 'Billed monthly, sample price'; });
    }));
  });
  // generic demo forms with validation
  $$('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', f).forEach(inp => {
      const good = inp.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim()) : inp.value.trim().length > 1;
      inp.closest('.fld2').classList.toggle('bad', !good); inp.setAttribute('aria-invalid', !good); if (!good) ok = false;
    });
    const st = $('.form-status', f);
    st.textContent = ok ? 'Thanks! Your message is ready to send. (Demo form: connect it to your email or CRM to receive submissions.)' : 'Please fill in the highlighted fields.';
    st.classList.toggle('ok', ok);
    if (ok) f.reset();
  }));

  /* ---------- 6. Lenis smooth scroll + GSAP scroll animations ---------- */
  if (window.Lenis && !reduceMotion && !matchMedia('(pointer:coarse)').matches) {
    const lenis = new Lenis({ lerp: .1 });
    window.__lenis = lenis;
    if (window.ScrollTrigger) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const t = document.querySelector(id); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, { offset: -90 });
    }));
  }
  if (!hasGsap || !window.ScrollTrigger || reduceMotion) { $$('.tl-item').forEach(i => i.classList.add('on')); $$('[data-count]').forEach(el => el.textContent = (el.dataset.prefix || '') + el.dataset.count + (el.dataset.suffix || '')); return; }
  gsap.registerPlugin(ScrollTrigger); if (window.SplitText) gsap.registerPlugin(SplitText);
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });
  const once = (trigger, start = 'top 85%') => ({ trigger, start, once: true });
  const noTrans = els => els.forEach(e => e.style.transition = 'none');

  document.fonts.ready.then(() => {
    // split headings: data-split="chars" | "words" | "lines"
    $$('[data-split]').forEach(el => {
      const type = el.dataset.split;
      if (!window.SplitText) return gsap.from(el, { y: 40, opacity: 0, scrollTrigger: once(el) });
      SplitText.create(el, {
        type: type === 'chars' ? 'words,chars' : type === 'words' ? 'words' : 'lines', mask: type === 'lines' ? 'lines' : type === 'words' ? 'words' : undefined, autoSplit: true,
        onSplit: self => {
          const parts = type === 'chars' ? self.chars : type === 'words' ? self.words : self.lines;
          const hero = el.closest('.phero');
          return gsap.from(parts, type === 'chars'
            ? { yPercent: 120, rotate: 8, opacity: 0, duration: 1, stagger: .018, delay: hero ? .15 : 0, scrollTrigger: hero ? undefined : once(el) }
            : { yPercent: 110, duration: 1.15, stagger: type === 'words' ? .05 : .12, delay: hero ? .15 : 0, scrollTrigger: hero ? undefined : once(el) });
        }
      });
    });
    ScrollTrigger.refresh();
  });
  // simple reveals
  $$('[data-reveal]').forEach(el => {
    noTrans([el]);
    const d = el.dataset.reveal, v = d === 'left' ? { x: -70 } : d === 'right' ? { x: 70 } : d === 'scale' ? { scale: .9 } : { y: 60 };
    gsap.from(el, { ...v, opacity: 0, duration: 1.2, clearProps: 'transform,opacity,transition', scrollTrigger: once(el) });
  });
  $$('[data-stagger]').forEach(g => {
    const kids = [...g.children]; noTrans(kids);
    gsap.from(kids, { y: 70, opacity: 0, scale: .96, duration: 1.1, stagger: { each: .08, from: g.dataset.stagger || 'start' }, clearProps: 'transform,opacity,transition', scrollTrigger: once(g, 'top 88%') });
  });
  // image / visual clip reveal + zoom
  $$('[data-clip]').forEach(el => {
    gsap.fromTo(el, { clipPath: 'inset(18% 18% 18% 18% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.5, ease: 'power3.inOut', scrollTrigger: once(el, 'top 85%') });
    const inner = el.firstElementChild; if (inner) gsap.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'power3.out', scrollTrigger: once(el, 'top 85%') });
  });
  $$('[data-zoom]').forEach(el => gsap.fromTo(el, { scale: .82, borderRadius: '60px' }, { scale: 1, borderRadius: '28px', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: true } }));
  $$('[data-parallax]').forEach(el => gsap.to(el, { yPercent: -100 * (+el.dataset.parallax || .2), ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  // section transitions: dark/accent bands open like a curtain
  $$('[data-curtain]').forEach(el => gsap.fromTo(el, { clipPath: 'inset(6% 4% 0% 4% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true } }));
  // counters
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, o = { v: 0 }, dec = (el.dataset.count.split('.')[1] || '').length;
    gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: once(el, 'top 90%'),
      onUpdate: () => { el.textContent = (el.dataset.prefix || '') + o.v.toFixed(dec) + (el.dataset.suffix || ''); } });
  });
  // pinned horizontal scroll (desktop only)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    $$('.hs').forEach(sec => {
      const track = $('.hs-track', sec); if (!track) return;
      const dist = () => track.scrollWidth - sec.clientWidth + 40;
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: s => { const bar = $('.hs-bar i', sec); if (bar) bar.style.transform = `scaleX(${s.progress})`; } } });
      $$('.hs-card', track).forEach(c => gsap.from(c, { rotate: 4, y: 60, opacity: .3, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left 95%', end: 'left 55%', scrub: true } }));
    });
  });
  // pricing comparison: header cards rise, rows slide in, ticks pop, highlighted column grows
  $$('[data-cmp]').forEach(t => {
    gsap.from($$('thead th', t), { y: 50, opacity: 0, duration: 1, stagger: .1, scrollTrigger: once(t, 'top 80%'), clearProps: 'transform,opacity' });
    gsap.from($$('tbody tr', t), { x: -40, opacity: 0, duration: .9, stagger: .07, delay: .3, scrollTrigger: once(t, 'top 80%'), clearProps: 'transform,opacity' });
    gsap.from($$('.ck, .cchip', t), { scale: 0, duration: .6, stagger: .03, delay: .6, ease: 'back.out(2)', scrollTrigger: once(t, 'top 80%'), clearProps: 'transform' });
  });
  // stats bars fill
  $$('.st-bar i').forEach(b => gsap.from(b, { scaleX: 0, duration: 1.6, ease: 'power3.out', scrollTrigger: once(b, 'top 92%') }));
  // process timeline: line draws with scroll, steps light up as it reaches them
  $$('[data-tl]').forEach(tl => {
    const line = $('.tl-line i', tl), items = $$('.tl-item', tl), vertical = () => innerWidth <= 900;
    const cards = items.map(i => $('.tl-card', i)), dots = items.map(i => $('.tl-dot', i));
    noTrans(dots);
    gsap.from(dots, { scale: 0, duration: .8, stagger: .12, ease: 'back.out(1.8)', clearProps: 'transform,transition', scrollTrigger: once(tl, 'top 85%') });
    gsap.from(cards, { y: 60, opacity: 0, duration: 1.1, stagger: .12, clearProps: 'transform,opacity', scrollTrigger: once(tl, 'top 85%') });
    ScrollTrigger.create({ trigger: tl, start: 'top 70%', end: 'bottom 55%', scrub: true,
      onUpdate: s => {
        const p = s.progress;
        line.style.transform = vertical() ? `scaleY(${p})` : `scaleX(${p})`;
        items.forEach((it, i) => it.classList.toggle('on', p >= (items.length > 1 ? i / (items.length - 1) : 0) - .02));
      } });
  });
  // stacking cards
  mm.add('(min-width: 901px)', () => {   // cards only stack (sticky) on larger screens
    $$('.stack-card').forEach((c, i, all) => {
      if (i === all.length - 1) return;
      gsap.to(c, { scale: .92, opacity: .55, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top 85%', end: 'top 25%', scrub: true } });
    });
  });
  // page hero: background shapes drift
  $$('.phero .ph-shapes').forEach(s => gsap.to(s, { yPercent: 25, ease: 'none', scrollTrigger: { trigger: s.parentElement, start: 'top top', end: 'bottom top', scrub: true } }));
  // footer
  if ($('.foot')) {
    gsap.fromTo('.foot', { clipPath: 'inset(6% 4% 0% 4% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'top 35%', scrub: true } });
    const fb = $$('.f-brand, .f-col, .f-news'); noTrans(fb);
    gsap.from(fb, { y: 50, opacity: 0, stagger: .08, clearProps: 'transform,opacity,transition', scrollTrigger: once('.f-main') });
    const fw = $$('.f-word span'); noTrans(fw);
    gsap.from(fw, { yPercent: 70, opacity: 0, stagger: .05, duration: 1.2, clearProps: 'transform,opacity,transition', scrollTrigger: once('.f-word', 'top 95%') });
    const big = $('.f-big'); if (big) { noTrans([big]); gsap.from(big, { scale: 0, rotate: -120, duration: 1.4, ease: 'back.out(1.6)', clearProps: 'transform,transition', scrollTrigger: once('.f-cta') }); }
    if (window.SplitText && $('.f-cta h2')) document.fonts.ready.then(() => SplitText.create('.f-cta h2', { type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: self => gsap.from(self.lines, { yPercent: 110, duration: 1.2, stagger: .12, scrollTrigger: once('.f-cta h2') }) }));
  }
  addEventListener('load', () => ScrollTrigger.refresh());
})();
