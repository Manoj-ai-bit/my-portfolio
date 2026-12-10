/* Fit pinned (100vh) sections to short viewports: scale their content with CSS zoom so nothing is cut off */
(function(){
  const SETS = [
    ['.fact-stick', '#project > .wrap'],
    ['.nav-stick', '#navigators > .wrap > .eyebrow, #navigators > .wrap > .h2, #navigators > .wrap > .lead, #navigators .track'],
    ['.tabs-stick', '#tabs > .wrap'],
    ['.how-stick', '.how-grid'],
    ['.hw-sticky', '.hw-head, .hw-track']
  ];
  const zoomOK = 'zoom' in document.documentElement.style;
  function fitOne(stick, sel){
    const targets = [...stick.querySelectorAll(sel)];
    if (!targets.length) return;
    targets.forEach(t => { t.style.zoom = ''; t.style.maxWidth = t.dataset.mw0 || ''; });
    if (innerWidth < 821) return;            /* mobile layouts are not pinned to one screen */
    const avail = stick.clientHeight - 16;
    let need = stick.scrollHeight;
    if (need <= avail + 2) return;
    let f = Math.max(.55, avail / need);
    const mws = targets.map(t => parseFloat(getComputedStyle(t).maxWidth));
    for (let k = 0; k < 3; k++){
      targets.forEach((t, n) => {
        if (t.dataset.mw0 === undefined) t.dataset.mw0 = t.style.maxWidth || '';
        const mw = mws[n];
        t.style.zoom = f.toFixed(3);
        if (mw && isFinite(mw)) t.style.maxWidth = Math.round(mw / f) + 'px';
      });
      need = stick.scrollHeight;
      if (need <= avail + 2) break;
      f = Math.max(.55, f * avail / need);
    }
  }
  function hero(){
    const top = document.querySelector('.hero-top'), zone = document.querySelector('.hang-zone');
    if (!top || !zone) return;
    top.style.zoom = ''; 
    if (innerWidth < 821) return;
    /* keep the headline block clear of the hanging cards */
    const h = innerHeight;
    const f = Math.min(1, Math.max(.62, (h - 40) / 860));
    if (f < 1) top.style.zoom = f.toFixed(3);
    document.documentElement.style.setProperty('--hero-fit', f.toFixed(3));
  }
  function run(){
    if (!zoomOK) return;
    hero();
    SETS.forEach(([s, t]) => document.querySelectorAll(s).forEach(st => fitOne(st, t)));
  }
  let to, self = false;
  function runAndNotify(){
    run();
    /* let scroll-driven sections re-measure after zoom changes */
    self = true; dispatchEvent(new Event('resize')); self = false;
  }
  addEventListener('resize', () => { if (self) return; clearTimeout(to); to = setTimeout(runAndNotify, 120); });
  addEventListener('load', () => setTimeout(runAndNotify, 300));
  setTimeout(runAndNotify, 1200);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(runAndNotify, 200));
})();
