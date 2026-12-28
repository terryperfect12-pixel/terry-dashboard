/* สินค้าเดี่ยว: every single product from the sheet on a turning stage.
   Uses the board's own data (ITEMS, ASSIGN, CART…) so prices always match the board. */
(()=>{
const $s=s=>stage.querySelector(s), stage=document.getElementById('stage'), nav=document.getElementById('stageNav'), boardNav=document.getElementById('boardNav');
/* look of each product: ghost word, line printed on the pack, stage colour, height against the tallest pack.
   Pictures are product-cut/<SKU>.webp, cut from the team's own pack shots. A new SKU works without an entry:
   it shows its cover picture from the sheet until a cut-out is added here. */
const LOOK={
  WT001:{word:'หนมปัง',en:'Watery Bomb · 20 ml',tone:'#f6c65f',h:.8},
  NBWT01:{word:'หนมปัง',en:'Watery Bomb · 50 ml',tone:'#e9ab66',h:1},
  TUS01:{word:'โทนอัพ',en:'Tone Up Routine · 20 ml',tone:'#62c4d6',h:.78},
  UV001:{word:'แรปผิว',en:'UV Defense Double Shield',tone:'#ff9d4a',h:.78},
  NSR01:{word:'ดาหลา',en:'Dalah Acne Care Serum · 15 ml',tone:'#f08aa4',h:.8},
  NMZ01:{word:'มอยส์',en:'Duran Dura · 17 g',tone:'#84b6f7',h:.94},
  SM001:{word:'มาสก์',en:'Recovery Cloud Sleeping Mask · 15 g',tone:'#f5df52',h:.55},
  LB01:{word:'ลิปบาล์ม',en:'Moisture Blend · 01 Mauve Mention',tone:'#fb9fd0',h:.88,opt:'01 Mauve Mention',dot:'#eeb1cb'},
  LB02:{word:'ลิปบาล์ม',en:'Moisture Blend · 02 Salmon Says',tone:'#fb8d75',h:.88,opt:'02 Salmon Says',dot:'#d9897a'},
  LB03:{word:'ลิปบาล์ม',en:'Moisture Blend · 03 Choco Chew',tone:'#d58277',h:.88,opt:'03 Choco Chew',dot:'#5b2a2b'},
};
const SAME={AWT01:'WT001'};                       // same product, separate listing → an option of the main one
const ORDER=['WT001','TUS01','UV001','NBWT01','NSR01','NMZ01','SM001','LB01'];
const look=it=>LOOK[it.sku]||LOOK[SAME[it.sku]]||null;
const pic=it=>{ const k=LOOK[it.sku]?it.sku:SAME[it.sku]; return k?`product-cut/${k}.webp`:displayImg(it); };
const priceOf=(it,k)=>{ const m=ASSIGN[it.uid], c=m&&+m[k]; return c>0?c:(it.prices[k]||0); };
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let slots=[], pos=0, goal=0, raf=0, at=-1, camp='AWO', on=false, built=false, down=null, sayT=0, G={H:0,rx:0,floor:0};

function collect(){
  const L=ITEMS.filter(it=>!it.custom&&!it.isSet&&(showHidden||!isHidden(it))), by=new Map(L.map(it=>[it.sku,it])), out=new Map();
  buildAutoG();
  for(const it of L){ const main=(SAME[it.sku]&&by.get(SAME[it.sku]))||L.find(x=>x.uid===effParent(it.uid))||it;
    if(!out.has(main.uid)) out.set(main.uid,{main,list:[],i:0}); const s=out.get(main.uid); it===main?s.list.unshift(it):s.list.push(it); }
  const rank=s=>{ const i=ORDER.indexOf(s.main.sku); return i<0?99:i; };
  return [...out.values()].sort((a,b)=>rank(a)-rank(b));
}
const cur=()=>slots[at], item=s=>s.list[s.i];
const mod=(a,n)=>((a%n)+n)%n;

function build(){
  const keep=cur()&&cur().main.uid; slots=collect(); at=-1; built=true;
  if(!slots.length){ stage.innerHTML='<p class="st-none">ยังไม่มีสินค้าเดี่ยวในชีต</p>'; return; }
  stage.innerHTML=`<header class="st-top"><div><h1>สินค้าเดี่ยว</h1><p>${slots.length} สินค้า · ราคาจากชีตเดือน${esc(monthLabel(SHEET_MONTH))}</p></div><button type="button" class="st-bag">ตะกร้าโปร<b></b></button></header>
  <div class="st-scene" role="group" aria-label="เลือกสินค้า ใช้ปุ่มลูกศรซ้ายขวาได้"><div class="st-word" aria-hidden="true"><span></span></div>
    ${slots.map((s,i)=>`<div class="st-it" data-i="${i}"><img alt="" draggable="false"></div>`).join('')}
    <button type="button" class="st-ar p" aria-label="สินค้าก่อนหน้า"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button>
    <button type="button" class="st-ar n" aria-label="สินค้าถัดไป"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></button></div>
  <nav class="st-rail" aria-label="สินค้าทั้งหมด">${slots.map((s,i)=>`<button type="button" data-go="${i}" aria-label="${esc(s.main.name)}" title="${esc(s.main.name)}"><img src="${esc(thumbUrl(pic(s.main)))}" alt=""></button>`).join('')}</nav>
  <div class="st-info"><div class="st-say" role="status"></div><div class="st-main"><div class="st-name" aria-live="polite"></div><div class="st-price"></div><button type="button" class="st-add">ใส่ตะกร้า</button></div><div class="st-camps" role="group" aria-label="ราคาแต่ละแคมเปญ"></div></div>`;
  slots.forEach((s,i)=>paintPic(i)); bag();
  const k=Math.max(0,slots.findIndex(s=>s.main.uid===keep)); pos=goal=k; measure(); wire();
}
function paintPic(i){ const s=slots[i], it=item(s), el=stage.querySelector(`.st-it[data-i="${i}"]`), im=el.firstElementChild; s.el=el; s.img=im; el.classList.toggle('pic',!look(it)); im.src=pic(it); s.h=(look(it)||{h:.72}).h; }

function measure(){ const sc=$s('.st-scene'); if(!sc)return; const w=sc.clientWidth,h=sc.clientHeight; if(!w)return;
  G={w,h,H:Math.min(h*.86,620),rx:w<700?w*.62:Math.min(w*.4,640),floor:h*.95};
  slots.forEach(s=>{ s.el.style.height=G.H*s.h+'px'; }); fitWord(); draw(); }
function fitWord(){ const w=$s('.st-word'), sp=w.firstElementChild; w.style.fontSize='100px'; const r=sp.offsetWidth/100||1; w.style.fontSize=Math.min(G.w*.88/r,G.h*.62)+'px'; }

function draw(){ const n=slots.length; slots.forEach((s,i)=>{ const a=(i-pos)*2*Math.PI/n, z=Math.cos(a), d=(1-z)/2;   // d: 0 front → 1 back
    const x=Math.sin(a)*G.rx, y=G.floor-G.H*s.h-d*G.h*.2, k=1-.62*Math.pow(d,.7), e=s.el.style;
    e.transform=`translate(-50%,0) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(3)})`;
    e.zIndex=Math.round((z+1)*100); e.opacity=(1-.75*Math.max(0,d-.2)).toFixed(2); const b=Math.round(Math.min(1,d*2.4)*4); if(s.b!==b){ s.b=b; e.filter=b?`blur(${b}px)`:'none'; } });
  const f=mod(Math.round(pos),n); if(f!==at) front(f); }
let last=0;
function tick(now){ const g=goal-pos, dt=Math.min(80,now-last); last=now; if(Math.abs(g)<.002||calm.matches){ pos=goal; raf=0; draw(); return; } pos+=g*(1-Math.exp(-dt/115)); draw(); raf=requestAnimationFrame(tick); }
const run=()=>{ if(!raf){ last=performance.now(); raf=requestAnimationFrame(tick); } };
function go(i){ const n=slots.length; let d=mod(i-goal,n); if(d>n/2)d-=n; goal=Math.round(goal+d); pop(-1); run(); }
const step=n=>{ goal=Math.round(goal)+n; pop(-1); run(); };

function front(i){ at=i; stage.querySelectorAll('[data-go]').forEach((b,j)=>{ j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'); if(j===i&&stage.clientWidth<700){ const r=b.parentElement; r.scrollLeft=b.offsetLeft-r.clientWidth/2+24; } }); pop(popI); info(); }
let wordT=0;
function info(){ const s=cur(), it=item(s), l=look(it);
  stage.style.setProperty('--tone',l?l.tone:'#e4e0d8');
  const w=$s('.st-word'), sp=w.firstElementChild, txt=l?l.word:it.name.slice(0,12);
  if(sp.textContent!==txt){ clearTimeout(wordT); if(!sp.textContent||calm.matches){ sp.textContent=txt; w.classList.remove('out'); fitWord(); } else { w.classList.add('out'); wordT=setTimeout(()=>{ sp.textContent=txt; fitWord(); w.classList.remove('out'); },220); } } else { clearTimeout(wordT); w.classList.remove('out'); }
  $s('.st-name').innerHTML=`<h2>${esc(it.name)}</h2><p class="st-meta">${l?esc(l.en)+' · ':''}${esc(it.sku)}</p>`+(s.list.length>1?`<div class="st-opts" role="group" aria-label="ตัวเลือก">${s.list.map((o,j)=>{ const c=LOOK[o.sku]; return `<button type="button" data-opt="${j}" aria-pressed="${j===s.i}" class="${c&&c.dot?'':'t'}">${c&&c.dot?`<i style="background:${c.dot}"></i>`:''}${esc(c&&c.opt||(SAME[o.sku]?'โปรพิเศษ':o===s.main?'ปกติ':o.variant||o.name))}</button>`; }).join('')}</div>`:'');
  prices(); }
function shown(it){ const v=priceOf(it,camp); return v>0?{v,k:camp}:{v:priceOf(it,'AWO')||it.full||0,k:'AWO',miss:true}; }
function prices(){ const it=item(cur()), p=shown(it), full=it.full||0, save=full>p.v&&p.v>0?full-p.v:0;
  $s('.st-price').innerHTML=`<strong>${fmt(p.v)}<small>บาท</small></strong><span>${save?`<s>${fmt(full)}</s>ลด ${fmt(save)} บาท (${Math.round(save/full*100)}%)`:'ราคาเต็ม'}${p.miss?`<br>ไม่มีราคา ${esc(camp)} ใช้ราคา AWO`:''}</span>`;
  const list=allCamps().filter(c=>isBuiltinCamp(c.k)||priceOf(it,c.k)>0), vs=list.map(c=>priceOf(it,c.k)).filter(v=>v>0), min=Math.min(...vs), varied=new Set(vs).size>1;
  $s('.st-camps').innerHTML=list.map(c=>{ const v=priceOf(it,c.k); return `<button type="button" data-camp="${esc(c.k)}" aria-pressed="${c.k===p.k}" ${v>0?'':'disabled'}><span>${esc(c.k)}${varied&&v===min?'<em>ถูกสุด</em>':''}</span><b>${v>0?fmt(v):'ไม่มีโปร'}</b></button>`; }).join('');
  $s('.st-add').disabled=!(p.v>0); }

function add(){ const s=cur(), it=item(s), p=shown(it); if(!(p.v>0))return;
  addToCart({...it,prices:{...it.prices,[CARTTYPE]:p.v}});                // the cart takes the price shown here
  const c=CART.find(x=>x.uid===it.uid); say(c.qty>1?`${it.name} ในตะกร้า ${c.qty} ชิ้น ราคา ${fmt(+c.price)} บาท/ชิ้น`:`ใส่ตะกร้าแล้ว ราคา ${fmt(+c.price)} บาท`);
  const b=$s('.st-bag'), r=s.img.getBoundingClientRect(), t=b.getBoundingClientRect(), bump=()=>{ b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
  if(calm.matches||!s.img.animate) return;
  const f=s.img.cloneNode(); f.className='st-fly'; f.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(f);
  const dx=t.left+t.width/2-r.left-r.width/2, dy=t.top+t.height/2-r.top-r.height/2;
  const done=()=>{ if(f.isConnected){ f.remove(); bump(); } };
  f.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.55}px,${dy*.8}px) scale(.45)`,opacity:1,offset:.6},{transform:`translate(${dx}px,${dy}px) scale(.05)`,opacity:.3}],{duration:620,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=done; setTimeout(done,900); }
function say(t){ const e=$s('.st-say'); e.textContent=t; e.classList.add('on'); clearTimeout(sayT); sayT=setTimeout(()=>e.classList.remove('on'),2400); }
function bag(){ const b=$s('.st-bag b'); if(b) b.textContent=CART.reduce((n,c)=>n+(c.qty||1),0)||''; }

/* click a product: it pops up a little from its normal size; click again, or elsewhere, to put it back */
let popI=-1;
function pop(i){ popI=i; slots.forEach((s,k)=>s.el.classList.toggle('pop',k===popI&&k===at)); }

function wire(){ const sc=$s(".st-scene"); ro.disconnect(); ro.observe(sc);
  sc.addEventListener('pointerdown',e=>{ if(e.button||e.target.closest('.st-ar'))return; const h=e.target.closest('.st-it'); down={x:e.clientX,p:pos,t:e.timeStamp,lx:e.clientX,v:0,hit:h?+h.dataset.i:-1,moved:false}; });
  sc.addEventListener('pointermove',e=>{ if(!down) return;
    const dx=e.clientX-down.x; if(!down.moved&&Math.abs(dx)>6){ down.moved=true; sc.setPointerCapture(e.pointerId); sc.classList.add('drag'); pop(-1); cancelAnimationFrame(raf); raf=0; }
    if(down.moved){ const w=G.rx*Math.sin(Math.min(Math.PI/2,2*Math.PI/slots.length)); const dt=Math.max(1,e.timeStamp-down.t); down.v=.6*down.v+.4*(e.clientX-down.lx)/dt; down.lx=e.clientX; down.t=e.timeStamp; down.w=w; pos=goal=down.p-dx/w; draw(); } });
  const up=e=>{ if(!down)return; const d=down; down=null; sc.classList.remove('drag'); if(d.moved){ goal=Math.round(pos-Math.max(-.7,Math.min(.7,d.v*140/d.w))); run(); } else if(e.type==='pointerup'){ if(d.hit>=0&&d.hit!==at){ go(d.hit); popI=d.hit; } else pop(d.hit===popI?-1:d.hit); } };
  sc.addEventListener('pointerup',up); sc.addEventListener('pointercancel',up);
  let wheelAt=0; sc.addEventListener('wheel',e=>{ if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return; e.preventDefault(); if(e.timeStamp-wheelAt<320||Math.abs(e.deltaX)<8)return; wheelAt=e.timeStamp; step(e.deltaX>0?1:-1); },{passive:false}); }
stage.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b)return;
  if(b.matches('.st-ar')) step(b.classList.contains('n')?1:-1);
  else if(b.dataset.go!=null) go(+b.dataset.go);
  else if(b.dataset.opt!=null){ cur().i=+b.dataset.opt; paintPic(at); measure(); info(); $s(`[data-opt="${b.dataset.opt}"]`).focus({preventScroll:true}); }
  else if(b.dataset.camp!=null){ const k=camp=b.dataset.camp; prices(); [...stage.querySelectorAll('[data-camp]')].find(x=>x.dataset.camp===k).focus({preventScroll:true}); }
  else if(b.matches('.st-add')) add();
  else if(b.matches('.st-bag')) openCart(); });
document.addEventListener('keydown',e=>{ if(!on||!slots.length||cartOpen||e.altKey||e.ctrlKey||e.metaKey||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')||e.target.closest('input,select,textarea,[contenteditable],.modal')||document.querySelector('.modal:not(.hidden)'))return; e.preventDefault(); step(e.key==='ArrowRight'?1:-1); });
const ro=new ResizeObserver(()=>{ if(on&&slots.length) measure(); });
new MutationObserver(bag).observe(document.querySelector('#cartFab .cfab-n'),{childList:true,characterData:true,subtree:true});
document.fonts&&document.fonts.addEventListener('loadingdone',()=>{ if(on&&slots.length) fitWord(); });

function show(){ on=location.hash==='#single'; document.body.classList.toggle('stage-on',on); nav.classList.toggle('on',on); boardNav.classList.toggle('on',!on);
  on?nav.setAttribute('aria-current','page'):nav.removeAttribute('aria-current');
  if(!on){ stage.hidden=true; if(READY) rerender(); return; }
  if(!READY){ if(!document.querySelector('#msg.err')) setTimeout(show,150); return; }   // the board is still reading the sheet
  stage.hidden=false; build(); scrollTo(0,0); }
boardNav.addEventListener('click',e=>{ if(on){ e.preventDefault(); history.pushState(null,'',location.pathname+location.search); show(); } });
addEventListener('hashchange',show); addEventListener('popstate',show);
if(location.hash==='#single') show();
})();
