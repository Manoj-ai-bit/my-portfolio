/* ---------- Fun-fact section: scroll-driven highlight (superseded by the three-stage block below) ---------- */
(function(){ return;
  const sec = document.getElementById('project');
  const pinEl = document.createElement('div');
  pinEl.className = 'fact-pin';
  const stick = document.createElement('div');
  stick.className = 'fact-stick';
  sec.parentNode.insertBefore(pinEl, sec);
  stick.appendChild(sec);
  pinEl.appendChild(stick);

  const h2 = sec.querySelector('h2.fact');
  const note = sec.querySelector('.fact-note');
  const PHRASES = ['favorite songs', 'watch history', 'shopping habits', 'search queries'];
  const H2 = ['Every', 'day,', 'your', '__SWAP__', 'power', 'someone', "else's", 'products.'];
  h2.innerHTML = H2.map(t => t === '__SWAP__'
    ? '<span class="w swap-w" data-swap>' + PHRASES[0] + '</span>'
    : '<span class="w">' + t + '</span>').join(' ');
  const noteText = 'That value is usually collected, sold and used to train AI without anyone sharing the upside with you. Navigate flips that model: you contribute, you get paid.';
  note.innerHTML = noteText.split(' ').map(t => '<span class="w">' + t + '</span>').join(' ');

  const swapEl = h2.querySelector('[data-swap]');
  const words = [...sec.querySelectorAll('.w')];
  const T = words.length;
  function paint(){
    const total = pinEl.offsetHeight - innerHeight;
    const p = clamp(-pinEl.getBoundingClientRect().top / total);
    // highlight travels through every word; words already read turn cream, the current one lime
    const cur = Math.min(T - 1, Math.floor(clamp(p / .9) * T));
    words.forEach((w, i) => {
      w.classList.toggle('read', i < cur);
      w.classList.toggle('cur', i === cur);
    });
    // the swapping phrase changes with scroll
    const si = Math.min(PHRASES.length - 1, Math.floor(p * PHRASES.length));
    if (swapEl.textContent !== PHRASES[si]) swapEl.textContent = PHRASES[si];
  }
  addEventListener('scroll', () => requestAnimationFrame(paint), {passive:true});
  addEventListener('resize', paint);
  paint();
})();
