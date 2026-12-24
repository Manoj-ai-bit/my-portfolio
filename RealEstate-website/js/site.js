window.REVIEWS=[
 ['RealEstate introduced us to an off-market travertine courtyard home in Montecito before it ever hit public listings. Their architectural eye is unmatched.','Elena Lindqvist','Homeowner, Montecito CA',0,0],
 ['They positioned our custom coastal residence like a gallery piece—bringing qualified architectural buyers and closing 12% above ask.','Marcus Vance, AIA','Principal Architect, Vance Studio',1,0],
 ['From golden-hour private viewings to turnkey landscape and interior styling, every step felt effortless and deeply personal.','Sora Takahashi','Art Collector, Lisbon &amp; Tokyo',2,0],
 ['The team understood exactly how we wanted to live. Every shortlisted home had the light, privacy and outdoor space we asked for.','Priya Shah','Relocating family, Malibu CA',3,1],
 ['Clear advice on pricing, a calm negotiation and a handover that was ready on day one. Selling felt organised from start to finish.','Robert Bennett','Seller, Santa Barbara CA',4,1],
 ['Their design partners turned a dated 1970s house into a warm, modern home without losing any of its original character.','Daniel Reyes','Renovation client, Ojai CA',5,1],
 ['Weekly updates, honest answers and viewings arranged around our schedule abroad. We bought with complete confidence.','Lucas Martin','International buyer, London',6,1]];
window.FAQ=[
 ['buying','How do I access your off-market architectural residences?','Register your acquisition criteria with our private client desk. Once verified, you receive confidential dossiers and private golden-hour viewing invitations prior to public release.'],
 ['buying','Which coastal and architectural regions do you cover?','Our primary advisory desks operate in Santa Barbara & Montecito, Palm Springs, Big Sur, Lisbon & Comporta, and Mallorca—with partner architects worldwide.'],
 ['design','Do you assist with post-purchase renovation and interior styling?','Yes. Our in-house interior architecture team collaborates with leading artisans to deliver turnkey furniture, lighting, and drought-tolerant courtyard landscaping.'],
 ['viewings','Can I schedule a virtual live walkthrough from abroad?','Absolutely. We host live 4K architectural walkthroughs with floorplan overlays and natural sunlight simulations tailored to your timezone.'],
 ['viewings','How do I book a private golden-hour viewing?','Use “Book a Viewing” at the top of the page and share the residence or area you are interested in. An advisor confirms a time that suits the light and your schedule.'],
 ['buying','What does a private buyer search include?','Off-market and pocket listing access, solar, structural and zoning review, private golden-hour showings, and full closing and escrow management.'],
 ['selling','How do you present a residence to market?','Through an editorial listing: architectural photography and short film, curated warm-modern interior staging, global private client syndication and a dedicated senior partner.'],
 ['selling','Can I request a valuation before listing?','Yes. Request a valuation and a senior advisor will review the residence, its architecture and comparable sales before recommending a strategy.'],
 ['design','Can you help me find land and an architect for a new build?','Our design and build advisory covers coastal and hillside parcel sourcing, architect and landscape team selection, material and floorplan guidance, and pre-completion buyer placement.'],
 ['design','What makes a home “sunlit” in your portfolio?','We look at natural solar orientation, deep overhangs, travertine thermal mass and cross-ventilated courtyards designed around golden-hour light.'],
 ['buying','How does your four-step process work?','Architectural brief, private previews, diligence and valuation, then a turnkey handover with optional interior styling and property stewardship.'],
 ['viewings','What happens after a viewing?','If you wish to proceed, we move into diligence: structural review, material inspection and negotiation backed by market comparables.']
];

/* fill repeated icon markup */
{const A='<span class="btn-ic"><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',C='<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const walk=n=>{for(const c of [...n.childNodes]){if(c.nodeType===3&&/%(ARROW|CHEV)%/.test(c.nodeValue)){const t=document.createElement('template');t.innerHTML=c.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace('%ARROW%',A).replace('%CHEV%',C);c.replaceWith(t.content)}else if(c.nodeType===1)walk(c)}};walk(document.body)}


/* ===== Illustrated property renders (preview stand-ins; swap for real photography) ===== */
{
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const PAL={
 gold:{sky:['#FFF3E2','#F3D2B9','#DDA77E'],sun:'#FFF8EC',far:'#D9A47D',mid:'#C48D66',wa:['#EDC9AF','#8A5A3C'],lit:.35,tree:['#5E7A4E','#4D6640'],gr:['#EEDDC6','#D7BFA0']},
 dusk:{sky:['#2B1C15','#9C7069','#EDC9AF'],sun:'#FFEFD5',far:'#5D5A63',mid:'#3E4B55',wa:['#C9967A','#2B1C15'],lit:1,tree:['#33473F','#27382F'],gr:['#C9A98E','#8E7262']},
 day:{sky:['#C6DFE6','#EEF1EC','#FFEFD5'],sun:'#FFFDF6',far:'#A9C3C6',mid:'#8EA99E',wa:['#9ACFD8','#2B1C15'],lit:0,tree:['#5C7E50','#4A6A41'],gr:['#F0E4D2','#DCC7AB']},
 desert:{sky:['#FFEFD5','#F1CBA6','#D99A68'],sun:'#FFF8EC',far:'#D7A07A',mid:'#BE8059',wa:['#EDC9AF','#8A5A3C'],lit:.2,tree:['#7A8A5A','#66764B'],gr:['#F2DFC5','#DDBE97']}
};
function villa(o){
 const W=o.w||1200,H=o.h||900,R=rng(o.seed*9973+7),p=PAL[o.t],r=(a,b)=>a+(b-a)*R(),id='g'+o.seed+'_'+W;
 const hz=H*.6,gy=H*.8;let s='';
 const d=`<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset=".62" stop-color="${p.sky[1]}"/><stop offset="1" stop-color="${p.sky[2]}"/></linearGradient><radialGradient id="${id}g"><stop offset="0" stop-color="${p.sun}" stop-opacity=".95"/><stop offset=".25" stop-color="${p.sun}" stop-opacity=".45"/><stop offset="1" stop-color="${p.sun}" stop-opacity="0"/></radialGradient><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.wa[0]}"/><stop offset="1" stop-color="${p.wa[1]}"/></linearGradient><linearGradient id="${id}gl" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${p.sky[2]}" stop-opacity=".9"/><stop offset=".45" stop-color="#2E3E45"/><stop offset="1" stop-color="#16242A"/></linearGradient><linearGradient id="${id}gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.gr[0]}"/><stop offset="1" stop-color="${p.gr[1]}"/></linearGradient><linearGradient id="${id}sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#180F0B" stop-opacity=".35"/><stop offset="1" stop-color="#180F0B" stop-opacity="0"/></linearGradient><radialGradient id="${id}v" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#180F0B" stop-opacity="0"/><stop offset="1" stop-color="#180F0B" stop-opacity=".3"/></radialGradient></defs>`;
 s+=`<rect width="${W}" height="${H}" fill="url(#${id}s)"/>`;
 const sx=W*r(.15,.85),sy=hz-H*r(.06,.26);
 s+=`<circle cx="${sx}" cy="${sy}" r="${H*.5}" fill="url(#${id}g)"/><circle cx="${sx}" cy="${sy}" r="${H*.045}" fill="${p.sun}"/>`;
 for(let i=0;i<3;i++){const cx=W*r(0,1),cy=H*r(.08,.3),cw=W*r(.12,.26);s+=`<ellipse cx="${cx}" cy="${cy}" rx="${cw}" ry="${cw*.12}" fill="#fff" opacity="${r(.18,.38).toFixed(2)}"/><ellipse cx="${cx+cw*.3}" cy="${cy-cw*.06}" rx="${cw*.5}" ry="${cw*.1}" fill="#fff" opacity=".22"/>`}
 if(o.set==='ocean'){s+=`<rect y="${hz}" width="${W}" height="${gy-hz+4}" fill="url(#${id}w)"/>`;for(let i=0;i<22;i++){const y=hz+(gy-hz)*r(.03,.9),w=W*r(.02,.09),x=sx+W*r(-.18,.18);s+=`<rect x="${x-w/2}" y="${y}" width="${w}" height="${H*.004}" rx="2" fill="#FFF8EC" opacity="${r(.25,.7).toFixed(2)}"/>`}}
 else{const hill=(base,amp,col,op)=>{let d=`M0 ${H}L0 ${base}`;const n=6;for(let i=0;i<=n;i++){const x=W*i/n,y=base-amp*(o.set==='desert'?Math.abs(Math.sin(i*1.7+o.seed)):(.5+.5*Math.sin(i*1.3+o.seed)));d+=` Q${x-W/n/2} ${y-amp*.4} ${x} ${y}`}return `<path d="${d} L${W} ${H}Z" fill="${col}" opacity="${op}"/>`};s+=hill(hz+H*.02,H*.14,p.far,.75)+hill(hz+H*.09,H*.08,p.mid,.85);
  if(o.set==='city'){for(let i=0;i<14;i++){const bw=W*r(.03,.07),bh=H*r(.1,.34),bx=W*r(-.02,1);s+=`<rect x="${bx}" y="${hz+H*.1-bh}" width="${bw}" height="${bh+H*.12}" fill="${p.far}" opacity=".9"/>`;if(p.lit>.3)for(let k=0;k<6;k++)s+=`<rect x="${bx+bw*r(.15,.7)}" y="${hz+H*.1-bh*r(.1,.95)}" width="${bw*.14}" height="${H*.008}" fill="#FFE2B5" opacity=".8"/>`}}}
 s+=`<rect y="${gy}" width="${W}" height="${H-gy}" fill="url(#${id}gr)"/>`;
 const facade=(x,y,w,h,k)=>{let q=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${k.mat}"/>`;
  const gx=x+w*k.g0,gw=w*k.gw,gyy=y+h*.16,gh=h*.84;
  q+=`<rect x="${gx}" y="${gyy}" width="${gw}" height="${gh}" fill="url(#${id}gl)"/>`;
  if(p.lit>0)q+=`<rect x="${gx}" y="${gyy}" width="${gw}" height="${gh}" fill="#F2C48A" opacity="${(p.lit*.55).toFixed(2)}"/>`;
  const n=Math.max(2,Math.round(gw/(W*.06)));for(let i=1;i<n;i++)q+=`<rect x="${gx+gw*i/n-1}" y="${gyy}" width="2.5" height="${gh}" fill="#13201F" opacity=".75"/>`;
  if(p.lit>0)for(let i=0;i<n;i++)if(R()<.6)q+=`<rect x="${gx+gw*i/n+3}" y="${gyy+gh*.15}" width="${gw/n-6}" height="${gh*.85}" fill="#FFE0AE" opacity="${(p.lit*r(.3,.7)).toFixed(2)}"/>`;
  q+=`<rect x="${gx}" y="${gyy}" width="${gw}" height="${gh*.35}" fill="#fff" opacity=".08"/>`;
  if(k.cedar){const cx=k.cedar>0?gx+gw+w*.02:x+w*.03,cw=w*.18;q+=`<rect x="${cx}" y="${gyy}" width="${cw}" height="${gh}" fill="#B98457"/>`;for(let i=0;i<cw/7;i++)q+=`<rect x="${cx+i*7}" y="${gyy}" width="2" height="${gh}" fill="#8A5A36" opacity=".55"/>`}
  q+=`<rect x="${x}" y="${y}" width="${w}" height="${h*.22}" fill="url(#${id}sh)"/>`;
  q+=`<rect x="${x-w*.04}" y="${y-h*.1}" width="${w*1.08}" height="${h*.1}" fill="${k.slab}"/><rect x="${x-w*.04}" y="${y-h*.012}" width="${w*1.08}" height="${h*.012}" fill="#000" opacity=".15"/>`;return q};
 let bx,bw;
 if(o.sty==='tower'){
  bx=W*r(.34,.44);bw=W*r(.26,.32);const top=H*.14,fl=(gy-top)/9;
  s+=`<rect x="${bx-W*.18}" y="${gy-H*.32}" width="${W*.14}" height="${H*.32}" fill="${p.far}" opacity=".7"/><rect x="${bx+bw+W*.05}" y="${gy-H*.4}" width="${W*.12}" height="${H*.4}" fill="${p.mid}" opacity=".6"/>`;
  for(let i=2;i<9;i++)s+=facade(bx,top+fl*i+fl*.1,bw,fl*.9,{mat:'#EFE6DA',g0:.05,gw:.9,slab:'#F8F3EC'});
  s+=facade(bx-bw*.08,top+fl*.2,bw*1.16,fl*1.75,{mat:'#E5D6C0',g0:.04,gw:.72,cedar:1,slab:'#FBF7F2'});
  for(let i=0;i<7;i++)s+=`<circle cx="${bx-bw*.06+bw*1.12*i/6}" cy="${top+fl*1.98}" r="${fl*r(.14,.22)}" fill="${p.tree[i%2]}"/>`;
 }else{
  bx=W*r(.12,.22);bw=W*r(.56,.68);const h1=H*r(.15,.18),y1=gy-h1;
  s+=facade(bx,y1,bw,h1,{mat:o.sty==='stone'?'#E8D9C2':'#F5EFE7',g0:R()<.5?.05:.25,gw:.62,cedar:R()<.5?1:-1,slab:'#FBF7F2'});
  const w2=bw*r(.5,.66),x2=R()<.5?bx+bw*r(.0,.12):bx+bw-w2+W*r(0,.07),h2=H*r(.12,.14),y2=y1-h1*.1-h2;
  s+=facade(x2,y2,w2,h2,{mat:o.sty==='stone'?'#F2E8DA':'#EADCC6',g0:.08,gw:.84,slab:'#2B1C15'});
  if(R()<.6){const cw=bw*.14,cx=R()<.5?bx-cw*.6:bx+bw-cw*.4;s+=`<rect x="${cx}" y="${y1-h1*.55}" width="${cw}" height="${h1*1.55}" fill="#D9C4A6"/><rect x="${cx}" y="${y1-h1*.55}" width="${cw}" height="${h1*.2}" fill="url(#${id}sh)"/>`}
 }
 const px=bx-W*.06,pw=bw*r(.7,.95),py=gy+H*.035,ph=H*.065;
 s+=`<rect x="0" y="${gy}" width="${W}" height="${H*.012}" fill="#fff" opacity=".35"/>`;
 if(o.pool!==false){s+=`<rect x="${px-6}" y="${py-6}" width="${pw+12}" height="${ph+12}" rx="4" fill="#F7EFE4"/><rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="url(#${id}w)"/>`;for(let i=0;i<9;i++)s+=`<rect x="${px+pw*r(.05,.85)}" y="${py+ph*r(.15,.85)}" width="${pw*r(.04,.12)}" height="2" fill="#fff" opacity="${r(.35,.8).toFixed(2)}"/>`}
 const palm=(x,sc)=>{const h=H*.3*sc,c=p.tree;let q=`<path d="M${x} ${gy+H*.02} Q${x+h*.12} ${gy-h*.5} ${x+h*.05} ${gy-h}" stroke="#6E4E38" stroke-width="${8*sc}" fill="none" stroke-linecap="round"/>`;const tx=x+h*.05,ty=gy-h;for(let i=0;i<8;i++){const a=-Math.PI*.95+i*Math.PI*1.9/7,l=h*.32;q+=`<path d="M${tx} ${ty} Q${tx+Math.cos(a)*l*.6} ${ty+Math.sin(a)*l*.6-l*.25} ${tx+Math.cos(a)*l} ${ty+Math.sin(a)*l*.5+l*.15}" stroke="${c[i%2]}" stroke-width="${11*sc}" fill="none" stroke-linecap="round"/>`}return q};
 const olive=(x,sc)=>{const h=H*.17*sc;let q=`<path d="M${x} ${gy+H*.02} L${x} ${gy-h*.5}" stroke="#6E5A48" stroke-width="${7*sc}"/>`;for(let i=0;i<7;i++)q+=`<circle cx="${x+h*r(-.45,.45)}" cy="${gy-h*r(.45,.95)}" r="${h*r(.2,.32)}" fill="${p.tree[i%2]}" opacity=".95"/>`;return q};
 const cyp=(x,sc)=>{const h=H*.32*sc;return `<ellipse cx="${x}" cy="${gy-h*.45}" rx="${h*.1}" ry="${h*.5}" fill="${p.tree[1]}"/>`};
 const fn=o.tr==='olive'?olive:o.tr==='cyp'?cyp:palm;
 s+=fn(W*r(.03,.1),r(.8,1.1))+fn(W*r(.86,.96),r(.9,1.2));if(R()<.6)s+=fn(W*r(.8,.88),r(.6,.8));
 s+=`<rect y="${H*.93}" width="${W}" height="${H*.07}" fill="#180F0B" opacity=".1"/><rect width="${W}" height="${H}" fill="url(#${id}v)"/>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${d}${s}</svg>`);
}
window.PROPS=[
 {g:{seed:11,t:'gold',set:'ocean',sty:'villa',tr:'palm'},cat:'villa',tag:'Coastal Villa',price:'$6.4M',title:'Casa Solis Pavilion',loc:'Montecito, California',sub:'5 Bed · 6 Bath · 5,800 sq.ft',specs:['5 Beds','6 Baths','5,800 sq.ft','Infinity Pool'],desc:'Sun-drenched contemporary villa wrapped in warm limestone, floor-to-ceiling bronze glass walls, and cantilevered coastal terraces.'},
 {g:{seed:23,t:'desert',set:'desert',sty:'stone',tr:'cyp'},cat:'modern',tag:'Modernist Estate',price:'$5.2M',title:'The Travertine House',loc:'Palm Springs, California',sub:'4 Bed · 5 Bath · 4,900 sq.ft',specs:['4 Beds','5 Baths','4,900 sq.ft','Desert Courtyard'],desc:'Low-slung desert modernism crafted with travertine stone, warm cedar soffits, and seamless indoor-outdoor reflection pools.'},
 {g:{seed:37,t:'dusk',set:'city',sty:'tower',tr:'cyp',pool:false},cat:'penthouse',tag:'Sky Penthouse',price:'$7.9M',title:'Aurelia Terrace Loft',loc:'Lisbon, Portugal',sub:'3 Bed · 4 Bath · 4,100 sq.ft',specs:['3 Beds','4 Baths','4,100 sq.ft','360° Sun Deck'],desc:'Top-floor architectural sanctuary overlooking terracotta rooftops and the Tagus river with private limestone plunge terrace.'},
 {g:{seed:41,t:'dusk',set:'ocean',sty:'villa',tr:'palm'},cat:'villa',tag:'Coastal Villa',price:'$8.5M',title:'Villa Mariposa Cliff',loc:'Big Sur, California',sub:'6 Bed · 7 Bath · 6,900 sq.ft',specs:['6 Beds','7 Baths','6,900 sq.ft','Ocean Panorama'],desc:'Sculptural cliffside residence anchored into coastal granite with sunlit double-height living gallery and private cedar spa.'},
 {g:{seed:52,t:'day',set:'hills',sty:'stone',tr:'olive'},cat:'modern',tag:'Modernist Estate',price:'$4.6M',title:'Atrium Courtyard Villa',loc:'Austin, Texas',sub:'4 Bed · 4.5 Bath · 4,400 sq.ft',specs:['4 Beds','4.5 Baths','4,400 sq.ft','Olive Atrium'],desc:'Centered around a sunlit open-air olive courtyard, blending warm plaster walls, white oak millwork, and passive solar shading.'},
 {g:{seed:64,t:'gold',set:'city',sty:'tower',tr:'palm',pool:false},cat:'penthouse',tag:'Sky Penthouse',price:'$6.1M',title:'Saffron Horizon Residence',loc:'Miami Beach, Florida',sub:'4 Bed · 4 Bath · 3,850 sq.ft',specs:['4 Beds','4 Baths','3,850 sq.ft','Sunset Loggia'],desc:'Expansive sunset loggia with travertine flooring, custom fluted oak cabinetry, and unobstructed golden-hour bay views.'},
 {g:{seed:75,t:'day',set:'ocean',sty:'villa',tr:'palm'},cat:'villa',tag:'Architectural Villa',price:'$7.2M',title:'Miramar Glass House',loc:'Malibu, California',sub:'5 Bed · 5 Bath · 5,200 sq.ft',specs:['5 Beds','5 Baths','5,200 sq.ft','Private Cove'],desc:'Minimalist glass-and-limestone pavilion suspended above the Pacific tide with retractable acoustic glass walls.'},
 {g:{seed:86,t:'gold',set:'hills',sty:'stone',tr:'olive'},cat:'villa',tag:'Sunlit Sanctuary',price:'$4.9M',title:'Casa Terracotta',loc:'Mallorca, Spain',sub:'4 Bed · 4 Bath · 4,600 sq.ft',specs:['4 Beds','4 Baths','4,600 sq.ft','Citrus Grove'],desc:'Restored Mediterranean finca reimagined with warm lime plaster, vaulted timber beams, and a lap pool framed by citrus trees.'},
 {g:{seed:97,t:'desert',set:'hills',sty:'villa',tr:'cyp'},cat:'modern',tag:'Warm Minimalist',price:'$5.8M',title:'Solstice Ridge Residence',loc:'Santa Barbara, California',sub:'4 Bed · 5 Bath · 5,100 sq.ft',specs:['4 Beds','5 Baths','5,100 sq.ft','Mountain View'],desc:'Elevated foothill sanctuary capturing sunrise over the Santa Ynez mountains and sunset across the Channel Islands.'},
 {g:{seed:108,t:'day',set:'ocean',sty:'stone',tr:'olive'},cat:'modern',tag:'Interior Gallery',price:'$4.3M',title:'Ochre Light Townhouse',loc:'Comporta, Portugal',sub:'3 Bed · 3.5 Bath · 3,400 sq.ft',specs:['3 Beds','3.5 Baths','3,400 sq.ft','Dune Terrace'],desc:'Sun-bleached timber and sandy travertine interiors crafted for barefoot coastal living minutes from Atlantic dunes.'},
 {g:{seed:119,t:'dusk',set:'hills',sty:'villa',tr:'palm'},cat:'villa',tag:'Pool Pavilion',price:'$6.9M',title:'Villa Alabaster',loc:'Beverly Hills, California',sub:'5 Bed · 6 Bath · 6,100 sq.ft',specs:['5 Beds','6 Baths','6,100 sq.ft','Cabana Lounge'],desc:'Resort-caliber architectural compound featuring sunken fire-pit lounge, travertine pool deck, and wellness spa.'},
 {g:{seed:131,t:'gold',set:'hills',sty:'stone',tr:'olive'},cat:'modern',tag:'Bespoke Kitchen',price:'$5.5M',title:'Canyon Sun House',loc:'Topanga, California',sub:'4 Bed · 4 Bath · 4,300 sq.ft',specs:['4 Beds','4 Baths','4,300 sq.ft','Oak Canopy'],desc:'Tucked beneath ancient coastal oaks with monolithic stone kitchen island, skylights, and wraparound cedar decks.'},
 {g:{seed:143,t:'dusk',set:'desert',sty:'stone',tr:'palm'}},
 {g:{seed:157,t:'day',set:'ocean',sty:'villa',tr:'palm'}}
];
/* real Unsplash photography (from the original site's image set) */
window.IMG=i=>({14:'img/v0.jpg',15:'img/v1.jpg',16:'img/v2.jpg'})[i]||'img/p'+({12:3,13:6}[i]??i)+'.jpg';
document.querySelectorAll('img[data-p]').forEach(im=>{im.src=IMG(+im.dataset.p,!!im.dataset.wide)});
}


/* Welcome popup: shows once per visit (session) */
(function(){var wp=document.getElementById('wp');if(!wp)return;var KEY='re_welcome_seen',last=null;
 function open(){last=document.activeElement;wp.classList.add('open');wp.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';if(window.__lenis)window.__lenis.stop();setTimeout(function(){var x=wp.querySelector('.wpx');x&&x.focus()},80)}
 function close(){if(!wp.classList.contains('open'))return;wp.classList.remove('open');wp.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';if(window.__lenis)window.__lenis.start();try{sessionStorage.setItem(KEY,'1')}catch(e){}last&&last.focus&&last.focus()}
 wp.addEventListener('click',function(e){if(e.target===wp||e.target.closest('[data-wp-close]'))close()});
 wp.querySelector('[data-wp-go]').addEventListener('click',function(){try{sessionStorage.setItem(KEY,'1')}catch(e){}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
 var seen=false;try{seen=sessionStorage.getItem(KEY)==='1'}catch(e){}
 if(!seen)setTimeout(open,window.__welcomeDelay||1400);
 window.openWelcome=open;
})();

/* ===== Shared behaviour for inner pages ===== */
(function(){
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const P=window.PROPS,IMG=window.IMG,root=document.documentElement;root.classList.add('ready');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ARR=s=>s.replace(/%ARROW%/g,'<span class="btn-ic"><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>');
/* header */
const hdr=$('#hdr');const onS=()=>hdr.classList.toggle('scrolled',scrollY>30);addEventListener('scroll',onS,{passive:true});onS();
const veil=$('#veil');let megaT;
function closeMegas(){$$('.mega.open').forEach(m=>m.classList.remove('open'));$$('.hm>.nl').forEach(b=>b.setAttribute('aria-expanded','false'));veil.classList.remove('on')}
function openMega(li){clearTimeout(megaT);const b=$('.nl',li),m=$('.mega',li);if(m.classList.contains('open'))return;closeMegas();m.classList.add('open');b.setAttribute('aria-expanded','true');veil.classList.add('on')}
$$('.hm').forEach(li=>{const b=$('.nl',li);
 li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(megaT);megaT=setTimeout(()=>openMega(li),90)}});
 li.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){clearTimeout(megaT);megaT=setTimeout(closeMegas,220)}});
 b.addEventListener('click',()=>{b.getAttribute('aria-expanded')==='true'?closeMegas():openMega(li)});
 li.addEventListener('focusout',e=>{if(!li.contains(e.relatedTarget))setTimeout(()=>{if(!li.contains(document.activeElement))closeMegas()},10)})});
veil.addEventListener('click',closeMegas);
const dr=$('#drawer'),bg=$('#burger');
function closeDrawer(){if(!dr.classList.contains('open'))return;dr.classList.remove('open');bg.setAttribute('aria-expanded','false')}
bg.onclick=()=>{dr.classList.add('open');bg.setAttribute('aria-expanded','true');setTimeout(()=>$('#dclose').focus(),60)};
$('#dclose').onclick=closeDrawer;
$$('[data-top]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}));
/* dialogs + booking */
let lastFocus=null;
function openDlg(d,f){lastFocus=document.activeElement;d.classList.add('open');d.setAttribute('aria-hidden','false');setTimeout(()=>($(f,d)||$('[data-close]',d)).focus(),60)}
function closeDlg(d){if(!d.classList.contains('open'))return;d.classList.remove('open');d.setAttribute('aria-hidden','true');lastFocus&&lastFocus.focus&&lastFocus.focus()}
$$('.md').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))closeDlg(d)}));
const bk=$('#bk'),sel=$('#bR');
sel.innerHTML='<option value="">Any residence / not sure yet</option>'+P.slice(0,12).map(p=>`<option>${p.title} — ${p.loc}</option>`).join('')+['Private Buyer Search','Editorial Listing — valuation','Design & Build Advisory','Interior & Art Curation','Off-Market Listings'].map(t=>`<option>${t}</option>`).join('');
function openBook(pref){if(pref){const o=[...sel.options].find(o=>o.text.startsWith(pref));if(o)sel.value=o.value||o.text}$('#bks').textContent='';closeMegas();closeDrawer();openDlg(bk,'#bN')}
window.openBook=openBook;
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(b){e.preventDefault();openBook(b.dataset.book)}});
$('#bkf').addEventListener('submit',e=>{e.preventDefault();const n=$('#bN').value.trim();$('#bks').textContent=`Thank you, ${n||'friend'} — this preview form isn't connected yet; on the live site an advisor would reply within 24 hours.`;e.target.reset()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.md.open').forEach(closeDlg);closeMegas();closeDrawer()}});
/* card markup */
const card=(p,i)=>`<article class="rcard rev"><a class="im" href="property.html?id=${i}" aria-label="${esc(p.title)} details"><img src="${IMG(i)}" alt="${esc(p.title)}" loading="lazy"><span class="tg">${p.tag}</span><span class="pr">${p.price}</span></a><div class="bx"><h3><a href="property.html?id=${i}">${p.title}</a></h3><p class="lc">${p.loc}</p><p class="sb">${p.sub}</p><div class="ra"><a class="btn btn--sm" href="property.html?id=${i}">%ARROW%<span class="btn-tx">View Details</span></a><button type="button" class="btn btn--ghost btn--sm" data-book="${esc(p.title)}">%ARROW%<span class="btn-tx">Book Viewing</span></button></div></div></article>`;
const PG=document.body.dataset.page;
/* residences page */
if(PG==='residences'){const g=$('#rgrid'),qs=new URLSearchParams(location.search);let cat=qs.get('cat')||'all',q='',sort='feat';
 const CATS=[['all','All Residences'],['villa','Coastal Villas'],['modern','Modernist Estates'],['penthouse','Sky Penthouses'],['offmarket','Off-Market']];
 const TT={all:['All <span>residences</span>','Twelve sunlit homes across California, Lisbon, Comporta and Mallorca — each chosen for its light, materials and the way it lives.'],villa:['Coastal <span>villas</span>','Cliffside and oceanfront homes built around light, horizon and indoor-outdoor living.'],modern:['Modernist <span>estates</span>','Low-slung desert modernism, courtyards, travertine and reflection pools.'],penthouse:['Sky <span>penthouses</span>','Top-floor sanctuaries with sun decks and golden-hour views over the city.'],offmarket:['Off-market <span>listings</span>','Private pocket listings shared with verified buyers before they ever reach public portals.']};
 const priceN=p=>parseFloat(p.price.replace(/[^\d.]/g,''));
 function render(){$('#fchips').innerHTML=CATS.map(([k,l])=>`<button type="button" class="fchip ${k===cat?'on':''}" data-c="${k}">${l}${k!=='offmarket'?`<small>${P.slice(0,12).filter(p=>k==='all'||p.cat===k).length}</small>`:''}</button>`).join('');
  $('#ptitle').innerHTML=TT[cat][0];$('#plead').textContent=TT[cat][1];document.title=$('#ptitle').textContent.replace(/\s+/g,' ')+' — RealEstate';
  if(cat==='offmarket'){$('.ftools').style.visibility='hidden';g.innerHTML=ARR(`<div class="offm rev"><div><h3>Homes that never reach <span>public portals</span>.</h3><p>Many of our most private residences are sold quietly. Register your criteria and our private client desk shares confidential dossiers and viewing invitations before release.</p><div class="acts2" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px"><button type="button" class="btn btn--cu" data-book="Off-Market Listings">%ARROW%<span class="btn-tx">Register Your Criteria</span></button><a class="btn btn--light" href="advisory.html#buyer">%ARROW%<span class="btn-tx">Private Buyer Search</span></a></div></div><ul><li>Verified buyer access to pocket listings</li><li>Confidential dossiers with floor plans and solar studies</li><li>Private golden-hour viewings before public release</li><li>Discreet negotiation on your behalf</li></ul></div>`);reveal();return}
  $('.ftools').style.visibility='';const ql=q.toLowerCase();let list=P.slice(0,12).map((p,i)=>({p,i})).filter(({p})=>(cat==='all'||p.cat===cat)&&(!ql||(p.title+' '+p.loc+' '+p.tag).toLowerCase().includes(ql)));
  if(sort==='hi')list.sort((a,b)=>priceN(b.p)-priceN(a.p));if(sort==='lo')list.sort((a,b)=>priceN(a.p)-priceN(b.p));
  $('#rcount').textContent=list.length+' residence'+(list.length===1?'':'s');
  g.innerHTML=ARR(list.length?list.map(({p,i})=>card(p,i)).join(''):`<div class="rempty">No residences match “${esc(q)}”. <button type="button" class="fchip" data-reset style="margin-left:8px">Clear search</button></div>`);reveal()}
 $('#fchips').addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;cat=b.dataset.c;const u=new URL(location);cat==='all'?u.searchParams.delete('cat'):u.searchParams.set('cat',cat);history.replaceState(null,'',u);render()});
 g.addEventListener('click',e=>{if(e.target.closest('[data-reset]')){q='';$('#rq').value='';render()}});
 $('#rq').addEventListener('input',e=>{q=e.target.value.trim();render()});$('#rs').addEventListener('change',e=>{sort=e.target.value;render()});
 if(!TT[cat])cat='all';render()}
/* property page */
if(PG==='property'){const id=parseInt(new URLSearchParams(location.search).get('id'),10),p=P[id];
 if(!p||!p.title||id>11){$('#pd').innerHTML=ARR(`<div class="notfound"><h1 class="h2">Residence <span>not found</span></h1><p class="lead" style="margin:16px auto 28px">This listing may have been sold or moved to our private collection.</p><a class="btn" href="residences.html">%ARROW%<span class="btn-tx">Browse All Residences</span></a></div>`);$('#sim').closest('section').style.display='none'}
 else{document.title=p.title+' — '+p.loc+' | RealEstate';$('#crumbT').textContent=p.title;
  const sp=p.specs.map(s=>{const m=s.match(/^([\d.,+]+\s*)(.*)$/);return m?`<div><small>${esc(m[2])}</small>${esc(m[1].trim())}</div>`:`<div><small>Feature</small>${esc(s)}</div>`}).join('');
  $('#pd').innerHTML=ARR(`<div class="pdg"><div><div class="pdi rev"><img src="${IMG(id)}" alt="${esc(p.title)}, ${esc(p.loc)}"><span class="tg">${p.tag}</span></div><div class="pspec rev">${sp}</div><h2 class="h2 rev" style="font-size:clamp(24px,2.4vw,32px);margin-bottom:12px">About this <span>residence</span></h2><p class="pdesc rev">${esc(p.desc)}</p></div>
   <aside class="paside rev"><span class="tg">${p.tag}</span><h1>${p.title}</h1><p class="lc">${p.loc} · ${p.sub}</p><div class="pp">${p.price}</div><button type="button" class="btn btn--cu" data-book="${esc(p.title)}">%ARROW%<span class="btn-tx">Schedule a Private Tour</span></button><button type="button" class="btn btn--ghost" data-book="${esc(p.title)}">%ARROW%<span class="btn-tx">Request the Dossier</span></button><a class="btn btn--ghost" href="index.html#playground">%ARROW%<span class="btn-tx">Estimate Similar Value</span></a><p class="note">A senior advisor replies within 24 hours.</p></aside></div>`);
  const sim=P.slice(0,12).map((q,i)=>({q,i})).filter(o=>o.i!==id&&o.q.cat===p.cat).slice(0,3);
  $('#sim').innerHTML=ARR(sim.map(({q,i})=>card(q,i)).join(''))}
 reveal()}
/* stories */
if(PG==='stories'){const star='<svg viewBox="0 0 20 20"><path d="m10 1.8 2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" fill="currentColor"/></svg>';
 const Q=window.REVIEWS||[];$('#qgrid').innerHTML=Q.map(q=>`<figure class="qc rev"><span class="qsh a" aria-hidden="true"></span><span class="qsh b" aria-hidden="true"></span><div class="qtop"><span class="qbadge" aria-hidden="true"><svg viewBox="0 0 40 32"><path d="M0 32V18C0 8 6 1 16 0v6c-5 1-8 5-8 10h8v16zm24 0V18c0-10 6-17 16-18v6c-5 1-8 5-8 10h8v16z" fill="currentColor"/></svg></span><div class="qs" aria-label="5 out of 5 stars">${star.repeat(5)}</div></div><blockquote class="qt">“${q[0]}”</blockquote><figcaption class="qa"><span class="qim"><img src="img/c${q[3]}.jpg" alt="${q[1].replace(/&amp;/g,'&')}" loading="lazy"></span><span class="qwho"><span class="qn">${q[1]}</span><span class="qr">${q[2]}</span>${q[4]?'<em class="qsm">Sample review</em>':''}</span></figcaption></figure>`).join('');reveal()}
/* faq */
if(PG==='faq'&&window.FAQ){const FAQ=window.FAQ,CATS=[['all','All'],['buying','Buying'],['selling','Selling'],['viewings','Viewings'],['design','Design & Build']];let fCat='all',fQ='',fOpen=0;
 const hl=t=>{const e=t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));if(!fQ)return e;const q=fQ.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return e.replace(new RegExp('('+q+')','gi'),'<mark>$1</mark>')};
 function rf(){const q=fQ.toLowerCase(),list=FAQ.map((f,i)=>({f,i})).filter(({f})=>(fCat==='all'||f[0]===fCat)&&(!q||(f[1]+' '+f[2]).toLowerCase().includes(q)));
  $('#ftabs').innerHTML=CATS.map(([k,l])=>`<button type="button" role="tab" aria-selected="${k===fCat}" class="ftab ${k===fCat?'on':''}" data-c="${k}">${l}<small>${FAQ.filter(f=>k==='all'||f[0]===k).length}</small></button>`).join('');
  $('#fgrid').innerHTML=list.length?list.map(({f,i})=>`<div class="fi ${i===fOpen?'open':''}" data-i="${i}"><button type="button" class="fqb" aria-expanded="${i===fOpen}"><span class="fqn">${String(i+1).padStart(2,'0')}</span><span>${hl(f[1])}</span><span class="fic" aria-hidden="true">+</span></button><div class="fa"><div><p>${hl(f[2])}</p></div></div></div>`).join(''):`<div class="fempty">No questions match “${hl(fQ)}”.</div>`}
 $('#ftabs').addEventListener('click',e=>{const t=e.target.closest('.ftab');if(t){fCat=t.dataset.c;rf()}});
 $('#fgrid').addEventListener('click',e=>{const b=e.target.closest('.fqb');if(!b)return;const it=b.parentElement,i=+it.dataset.i,op=it.classList.contains('open');$$('.fi').forEach(o=>{o.classList.remove('open');$('.fqb',o).setAttribute('aria-expanded','false')});fOpen=op?-1:i;if(!op){it.classList.add('open');b.setAttribute('aria-expanded','true')}});
 $('#fsearch').addEventListener('input',e=>{fQ=e.target.value.trim();rf()});rf()}
/* contact */
if(PG==='contact'){const f=$('#cf');f.addEventListener('submit',e=>{e.preventDefault();const n=$('#cN').value.trim();$('#cS').textContent=`Thank you, ${n||'friend'} — this preview form isn't connected yet; on the live site an advisor would reply within 24 hours.`;f.reset()});
 const cs=$('#cI');cs.innerHTML=['Buying a residence','Selling my home','Off-market listings','Design & build advisory','Interior & art curation','Press or partnership','Something else'].map(t=>`<option>${t}</option>`).join('');
 if(location.hash==='#viewing')setTimeout(()=>openBook(),400)}
/* fill images + icons for injected markup, then reveal on scroll */
$$('img[data-p]').forEach(im=>{if(!im.src)im.src=IMG(+im.dataset.p)});
var io=null;function reveal(){const els=$$('.rev:not(.in)');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}io=io||new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach((e,k)=>{e.style.transitionDelay=(k%3)*.08+'s';io.observe(e)})}
reveal();
if(location.hash&&location.hash!=='#viewing'){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>t.scrollIntoView({behavior:'smooth',block:'start'}),250)}
})();
