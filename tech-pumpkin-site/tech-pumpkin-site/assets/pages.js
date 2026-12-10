(()=>{
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine)document.querySelectorAll('.scene[data-tilt]').forEach(s=>{
  const b=s.closest('.hz,.res2,.bc,.sw4,.pp-panel,.pg-feature-post')||s;
  b.addEventListener('mousemove',e=>{const r=s.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    s.style.setProperty('--rx',(56-y*14).toFixed(1)+'deg');s.style.setProperty('--rz',(-36+x*22).toFixed(1)+'deg')});
  b.addEventListener('mouseleave',()=>{s.style.removeProperty('--rx');s.style.removeProperty('--rz')});
});
document.querySelectorAll('.bc').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-r.left)+'px');c.style.setProperty('--gy',(e.clientY-r.top)+'px')}));
document.querySelectorAll('.pick').forEach(p=>{const ks=p.querySelectorAll('.pk'),ps=p.querySelectorAll('.pp-panel');
  ks.forEach(k=>k.addEventListener('click',()=>{ks.forEach(x=>x.classList.toggle('on',x===k));ps.forEach(x=>x.classList.toggle('on',x.dataset.i===k.dataset.i))}))});
document.querySelectorAll('.res-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const s=f.querySelector('.pg-sent');if(s)s.style.display='block';f.querySelector('button').disabled=true}));
})();
