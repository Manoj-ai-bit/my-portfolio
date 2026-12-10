/* CTA illustration: replay the whole sequence (wireframe → design → build → launch) every cycle */
(function(){
  const vis = document.querySelector('.cta-visual');
  if (!vis) return;
  setInterval(() => {
    const old = vis.querySelector('svg.cv');
    if (old) old.replaceWith(old.cloneNode(true));
  }, 12000);
})();