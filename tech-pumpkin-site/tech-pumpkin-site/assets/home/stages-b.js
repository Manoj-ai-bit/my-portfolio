/* ---------- Fun-fact section: three stages, scroll-driven ---------- */
(function(){
  const sec = document.getElementById('project');
  if (!sec) return;
  const pinEl = document.createElement('div');
  pinEl.className = 'fact-pin';
  const stick = document.createElement('div');
  stick.className = 'fact-stick';
  sec.parentNode.insertBefore(pinEl, sec);
  stick.appendChild(sec);
  pinEl.appendChild(stick);

  const STAGES = window.PAGE_STAGES || [
    {eb: '01 · who we are', h: 'Who we are', p: 'Tech Pumpkin is a web development, software and digital growth agency headquartered in Toronto, Canada. We work remote-first with clients wherever they are. Strategists, designers, engineers and marketers sit on one team, so the people who plan your product are the same people who build it, launch it, market it and keep it running.'},
    {eb: '02 · build', h: 'Build', p: 'We build what your business runs on: custom websites, SaaS platforms, ecommerce stores, web and mobile apps, client portals and dashboards. Every build starts with clear scope and a fixed plan, then ships in two-week sprints on modern, maintainable stacks such as React, Next.js, Node, WordPress and Shopify.'},
    {eb: '03 · automate', h: 'Automate', p: 'We automate the work your team repeats every day. That means workflow automation between the tools you already use, API integrations with your CRM, ERP and payments, and AI agents that triage support, qualify leads and handle back-office tasks — securely, and with people kept in the loop.'},
    {eb: '04 · get found', h: 'Get found', p: 'We help you get found wherever people search. Technical SEO and content strategy grow your rankings on Google, while GEO and AEO (generative and answer engine optimization) make your business easier for AI assistants to understand, cite and recommend. Local SEO and city pages put you on the map.'},
    {eb: '05 · grow', h: 'Grow', p: 'We grow revenue from the traffic you earn and buy. Performance marketing on Google, Meta and LinkedIn, conversion-focused landing pages, funnels, CRO testing and clean analytics show you exactly which channels bring customers — and where the next dollar should go.'},
    {eb: '06 · protect', h: 'Protect', p: 'We protect everything we launch. Cloud hosting on AWS, Azure or Google Cloud, DevOps and CI/CD pipelines, security hardening, backups, monitoring and ongoing maintenance keep your website and apps fast, secure and online — with a team that answers when something needs attention.'}
  ];
  const _UNUSED_STAGES = [
    {
      eb: '01 · The problem',
      h: 'Your data is <span class="hl hl1">being used by others</span> every day.',
      p: 'Songs you play, shows you watch and products you browse all become training material for AI. Most of the time, you see none of the value.'
    },
    {
      eb: '02 · The shift',
      h: 'Navigate gives the value back to you.',
      p: '<span class="ln">Contribute data on your terms.</span><span class="ln hl2">Keep personal details private.</span><span class="ln">Earn points for every contribution.</span>'
    },
    {
      eb: '03 · The reward',
      h: 'Contribute once, <span class="hl hl3">earn points every time</span>.',
      p: 'Every label, review and rating adds to your balance. Spend points on gear for your Navigator.'
    }
  ];

  const TABICO0 = [
    '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 13h.01M15 13h.01"/>',
    '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'
  ];
  const TABCOL0 = ['#C7FF69', '#FF6D38', '#FFC21A', '#3D7BFF', '#8B6CFF', '#18A957'];
  const TABCOL = STAGES.map((_, i) => TABCOL0[i % 6]);
  const TABICO = window.PAGE_ICONS || STAGES.map((_, i) => TABICO0[i % 6]);
  const TABNAME = window.PAGE_TABS || ['who we are', 'build', 'automate', 'get found', 'grow', 'protect'];
  sec.innerHTML = '<div class="wrap"><div class="fs-main">' +
    STAGES.map((s, i) => '<div class="stage"><p class="eyebrow">' + s.eb + '</p><h2 class="fact">' + s.h + '</h2><p class="fact-note">' + s.p + '</p><a class="fs-cta" href="contact.html" style="display:inline-flex;align-items:center;gap:14px;margin-top:34px;padding:14px 14px 14px 28px;border-radius:999px;background:linear-gradient(145deg,rgba(255,255,255,.6),rgba(255,255,255,0) 45%,rgba(0,0,0,.25)),' + TABCOL[i] + ';color:#141414;font-family:Archivo,sans-serif;font-weight:800;font-size:18px;text-decoration:none;box-shadow:0 7px 0 rgba(0,0,0,.5),0 18px 30px -8px rgba(0,0,0,.7),inset 0 -3px 0 rgba(0,0,0,.18)"><span>Get started</span><span style="width:40px;height:40px;border-radius:50%;background:#141414;display:grid;place-items:center;flex:none"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="' + TABCOL[i] + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></div>').join('') +
    '</div><nav class="fs-index">' +
    STAGES.map((s, i) => '<button type="button" class="fs-tab" style="--c:' + TABCOL[i] + '"><span class="fs-ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + TABICO[i] + '</svg></span><span class="fs-lbl">' + TABNAME[i] + '</span></button>').join('') +
    '</nav></div>';

  const stages = [...sec.querySelectorAll('.stage')];
  const tabsEl = [...sec.querySelectorAll('.fs-tab')];
  const dots = tabsEl;
  /* Inline styles so the section layout, colours and boxed icon tabs cannot be overridden by older page rules */
  const wrapEl = sec.querySelector('.wrap');
  const mainEl = sec.querySelector('.fs-main');
  const navEl = sec.querySelector('.fs-index');
  if (wrapEl) Object.assign(wrapEl.style, {display:'grid',gridTemplateColumns:'minmax(0,1fr) 700px',gap:'clamp(32px,6vw,96px)',alignItems:'center',maxWidth:'1480px',width:'100%',height:'100%',margin:'0 auto',padding:'0 var(--pad,24px)',boxSizing:'border-box',color:'#141414'});
  if (mainEl) Object.assign(mainEl.style, {position:'relative',height:'460px'});
  if (navEl) Object.assign(navEl.style, {display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:'14px',alignSelf:'center',width:'100%'});
  stick.style.transition = 'background-color .8s ease';
  stages.forEach(s => {
    Object.assign(s.style, {position:'absolute',left:'0',right:'0',top:'50%',transition:'opacity .6s ease, transform .7s cubic-bezier(.2,.8,.2,1)',color:'#141414'});
    const e = s.querySelector('.eyebrow'), h = s.querySelector('.fact'), p = s.querySelector('.fact-note');
    if (e) Object.assign(e.style, {color:'#141414',opacity:'.7',fontFamily:'ui-monospace,Menlo,Consolas,monospace',fontSize:'14px',letterSpacing:'.1em',margin:'0 0 18px'});
    if (h) Object.assign(h.style, {color:'#141414',fontFamily:'Archivo, sans-serif',fontSize:'clamp(44px,6vw,96px)',fontWeight:'900',lineHeight:'.98',letterSpacing:'-.02em',margin:'0 0 22px'});
    if (p) Object.assign(p.style, {color:'rgba(20,20,20,.82)',fontFamily:'Archivo, sans-serif',fontSize:'clamp(18px,1.7vw,24px)',lineHeight:'1.5',maxWidth:'640px',margin:'0'});
    s.querySelectorAll('.hl').forEach(x => Object.assign(x.style, {color:'#FDF9F0',background:'#141414',padding:'0 .14em',borderRadius:'12px',boxDecorationBreak:'clone',WebkitBoxDecorationBreak:'clone'}));
  });
  tabsEl.forEach((b, i) => {
    Object.assign(b.style, {display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'12px',width:'100%',minHeight:'200px',padding:'26px 14px 22px',textAlign:'center',borderRadius:'22px',border:'2px solid #18A957',fontFamily:'Archivo, sans-serif',fontWeight:'800',fontSize:'20px',color:'#FDF9F0',background:'rgba(255,255,255,.06)',backdropFilter:'blur(14px) saturate(140%)',WebkitBackdropFilter:'blur(14px) saturate(140%)',boxShadow:'0 18px 40px -18px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.12)',cursor:'pointer',transition:'background .5s, color .5s, transform .5s, box-shadow .5s, border-color .5s'});
    const n = b.querySelector('.n');
    if (n) Object.assign(n.style, {fontFamily:'ui-monospace,Menlo,Consolas,monospace',fontSize:'12px',opacity:'.7'});
    const badge = b.querySelector('.fs-ic');
    if (badge) Object.assign(badge.style, {width:'84px',height:'84px',borderRadius:'22px',flex:'none',display:'grid',placeItems:'center',background:'linear-gradient(145deg,rgba(255,255,255,.7),rgba(255,255,255,0) 45%,rgba(0,0,0,.25)),' + TABCOL[i],boxShadow:'0 10px 16px -6px rgba(0,0,0,.6), inset 0 -4px 0 rgba(0,0,0,.14)'});
    const svg = b.querySelector('.fs-ic svg');
    if (svg) Object.assign(svg.style, {width:'34px',height:'34px',fill:'none',stroke:'#141414',strokeWidth:'2.2',strokeLinecap:'round',strokeLinejoin:'round'});
  });
  // responsive layout for the stage section (inline styles are set above for desktop)
  function layoutFact(){
    const W = innerWidth, H = innerHeight, phone = W <= 640, tab = W <= 1100;
    if (wrapEl) Object.assign(wrapEl.style, tab
      ? {gridTemplateColumns:'minmax(0,1fr)', gridTemplateRows:'auto auto', alignContent:'center', gap: phone ? '18px' : '28px', padding: phone ? '0 18px' : '0 40px'}
      : {gridTemplateColumns:'minmax(0,1fr) ' + (W < 1320 ? '560px' : '700px'), gridTemplateRows:'', alignContent:'', gap:'clamp(32px,6vw,96px)', padding:'0 var(--pad,24px)'});
    if (mainEl) mainEl.style.height = tab ? (phone ? (H < 760 ? '330px' : '390px') : '360px') : '460px';
    if (navEl) Object.assign(navEl.style, {gap: phone ? '8px' : '14px', maxWidth: tab && !phone ? '720px' : '', justifySelf: tab && !phone ? 'center' : ''});
    stages.forEach(st => {
      const h = st.querySelector('.fact'), p = st.querySelector('.fact-note'), e = st.querySelector('.eyebrow');
      if (h) Object.assign(h.style, {fontSize: phone ? 'clamp(34px,10vw,46px)' : tab ? 'clamp(44px,7vw,64px)' : 'clamp(44px,6vw,96px)', margin: phone ? '0 0 12px' : '0 0 22px'});
      if (p) Object.assign(p.style, {fontSize: phone ? (H < 760 ? '13.5px' : '14.5px') : tab ? '17px' : 'clamp(18px,1.7vw,24px)', lineHeight: phone ? '1.5' : '1.5'});
      if (e) e.style.margin = phone ? '0 0 10px' : '0 0 18px';
      const cta = st.querySelector('.fs-cta'); if (cta) cta.style.marginTop = phone ? '14px' : '';
    });
    tabsEl.forEach(b => {
      Object.assign(b.style, {minHeight: phone ? '92px' : tab ? '130px' : '200px', padding: phone ? '12px 6px 10px' : tab ? '18px 10px 14px' : '26px 14px 22px', gap: phone ? '6px' : '12px', fontSize: phone ? '12.5px' : tab ? '16px' : '20px', borderRadius: phone ? '16px' : '22px'});
      const bd = b.querySelector('.fs-ic'); if (bd) Object.assign(bd.style, {width: phone ? '42px' : tab ? '60px' : '84px', height: phone ? '42px' : tab ? '60px' : '84px', borderRadius: phone ? '13px' : '22px'});
      const sv = b.querySelector('.fs-ic svg'); if (sv) Object.assign(sv.style, {width: phone ? '20px' : tab ? '26px' : '34px', height: phone ? '20px' : tab ? '26px' : '34px'});
    });
  }
  layoutFact();
  addEventListener('resize', layoutFact);
  function styleFact(){
    const a = Math.max(0, stages.findIndex(s => s.classList.contains('on')));
    // first and last stage stay black; the stages in between take their tab colour
    const dark = false; // every stage takes its tab colour
    const ink = dark ? '#FDF9F0' : '#141414';
    if (wrapEl) wrapEl.style.color = ink;
    stages.forEach((s, i) => {
      const on = i === a;
      s.style.opacity = on ? '1' : '0';
      s.style.transform = 'translateY(-50%) translateY(' + (on ? 0 : (i < a ? -48 : 48)) + 'px)';
      s.style.pointerEvents = on ? 'auto' : 'none';
      s.style.color = ink;
      const e = s.querySelector('.eyebrow'), h = s.querySelector('.fact'), p = s.querySelector('.fact-note');
      if (e) e.style.color = ink;
      if (h) h.style.color = dark ? TABCOL[a] : '#141414';
      if (p) p.style.color = dark ? 'rgba(253,249,240,.82)' : 'rgba(20,20,20,.82)';
      // the button turns black on a coloured background so it never blends in
      const btn = s.querySelector('.fs-cta');
      if (btn && btn.classList.contains('b3')){
        if (!btn.dataset.bg0) btn.dataset.bg0 = btn.style.getPropertyValue('--b3bg') || TABCOL[i];
        const bg = dark ? btn.dataset.bg0 : '#141414';
        btn.style.setProperty('--b3bg', bg);
        btn.style.setProperty('--b3edge', dark ? 'color-mix(in srgb,' + bg + ' 55%,#000)' : 'rgba(0,0,0,.55)');
        btn.style.setProperty('--b3edge2', dark ? 'color-mix(in srgb,' + bg + ' 45%,#000)' : 'rgba(0,0,0,.6)');
        btn.classList.toggle('b3-light', dark); btn.classList.toggle('b3-dark', !dark);
        btn.style.setProperty('--b3ic', dark ? '#111' : TABCOL[i]);
        btn.style.setProperty('--b3icfg', dark ? bg : '#111');
      }
    });
    tabsEl.forEach((b, i) => {
      const on = i === a;
      if (dark){
        b.style.background = on ? TABCOL[a] : '#FFFFFF';
        b.style.color = '#141414';
        b.style.borderColor = on ? '#18A957' : 'rgba(255,255,255,.9)';
      } else {
        b.style.background = on ? '#141414' : '#FFFFFF';
        b.style.color = on ? TABCOL[a] : '#141414';
        b.style.borderColor = on ? '#141414' : 'rgba(255,255,255,.9)';
      }
    });
    stick.style.backgroundColor = dark ? '#141414' : TABCOL[a];
  }
  if (!document.getElementById('fsTabHover')) {
    const st = document.createElement('style');
    st.id = 'fsTabHover';
    st.textContent = '.fs-tab.on{transform:none!important}.fs-tab.on:hover{transform:translateY(-10px) scale(1.02)!important}.fs-tab:hover{transform:translateY(-10px) scale(1.02);box-shadow:0 26px 44px -16px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.35)!important}.fs-tab:hover .fs-ic{transform:rotate(-8deg) scale(1.08)}.fs-ic{transition:transform .6s cubic-bezier(.2,.8,.2,1)}';
    document.head.appendChild(st);
  }
  tabsEl.forEach((b, i) => b.addEventListener('click', () => {
    const range = pinEl.offsetHeight - innerHeight;
    window.scrollTo({top: pinEl.offsetTop + range * ((i + .5) / STAGES.length), behavior: 'smooth'});
  }));

  function paint(){
    const total = pinEl.offsetHeight - innerHeight;
    const p = clamp(-pinEl.getBoundingClientRect().top / total);
    const a = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));
    stages.forEach((el, i) => {
      el.classList.toggle('on', i === a);
      el.classList.toggle('up', i < a);
      el.classList.toggle('down', i > a);
    });
    dots.forEach((d, i) => d.classList.toggle('on', i === a));
  }
  addEventListener('scroll', () => requestAnimationFrame(paint), {passive:true});
  addEventListener('resize', paint);
  paint();
  addEventListener('scroll', () => requestAnimationFrame(styleFact), {passive:true});
  addEventListener('resize', styleFact);
  styleFact();
})();
