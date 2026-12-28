/* สินค้าเดี่ยว: every single product from the sheet on a turning stage, for all three brands.
   Loaded by promo-board.html (Terry) and promo-catalog.html (Benutra, Gala).
   Uses the page's own data (ITEMS, ASSIGN, CART…) so prices always match the board. */
(()=>{
const $s=s=>stage.querySelector(s), stage=document.getElementById('stage'), nav=document.getElementById('stageNav'), boardNav=document.getElementById('boardNav');
/* look of each product: ghost word, line printed on the pack, stage colour, height against the tallest pack.
   Pictures are product-cut/<SKU>.webp, cut from the team's own pack shots. A new SKU works without an entry:
   it shows its cover picture from the sheet until a cut-out is added here. */
const B=typeof BRAND==='string'?BRAND:'terry', hasCart=typeof addToCart==='function';
const TERRY={
  WT001:{p:'orb drop',word:'หนมปัง',en:'Watery Bomb · 20 ml',tone:'#f6c65f',h:.8},
  NBWT01:{p:'orb drop',word:'หนมปัง',en:'Watery Bomb · 50 ml',tone:'#e9ab66',h:1},
  TUS01:{p:'orb',word:'โทนอัพ',en:'Tone Up Routine · 20 ml',tone:'#62c4d6',h:.78},
  UV001:{p:'orb',word:'แรปผิว',en:'UV Defense Double Shield',tone:'#ff9d4a',h:.78},
  NSR01:{p:'petal petal drop',word:'ดาหลา',en:'Dalah Acne Care Serum · 15 ml',tone:'#f08aa4',h:.8},
  NMZ01:{p:'drop orb',word:'มอยส์',en:'Duran Dura · 17 g',tone:'#84b6f7',h:.94},
  SM001:{p:'puff orb',word:'มาสก์',en:'Recovery Cloud Sleeping Mask · 15 g',tone:'#f5df52',h:.55},
  LB01:{p:'smear orb',word:'ลิปบาล์ม',en:'Moisture Blend · 01 Mauve Mention',tone:'#fb9fd0',h:.88,opt:'01 Mauve Mention',dot:'#eeb1cb'},
  LB02:{p:'smear orb',word:'ลิปบาล์ม',en:'Moisture Blend · 02 Salmon Says',tone:'#fb8d75',h:.88,opt:'02 Salmon Says',dot:'#d9897a'},
  LB03:{p:'smear orb',word:'ลิปบาล์ม',en:'Moisture Blend · 03 Choco Chew',tone:'#d58277',h:.88,opt:'03 Choco Chew',dot:'#5b2a2b'},
};
/* Benutra: only what is printed on the pack. Floating shapes are plain glass, not a picture of the real capsule. */
const BENUTRA={
  PBE01:{p:'caps orb',name:'Tetra SOD Pro',word:'TETRA',en:'with Asta + CoQ10 · 30 capsules',tone:'#cfe56a',h:.76},
  NPY001:{p:'tab orb',name:'Pycnogenol',word:'PYCNO',en:'with Ceramide From Rice Extract + Grape Skin · 30 tablets',tone:'#ff94bf',h:.76},
  NDB01:{p:'caps orb',name:'Double G',word:'DOUBLE G',en:'SelectSIEVE Glitter · 30 capsules',tone:'#86c8f3',h:.76},
  AN001:{p:'caps leaf',name:'Acno Pro',word:'ACNO',en:'AcnObuster · 30 capsules',tone:'#6fc5a0',h:.76},
  GM001:{p:'flake tab',name:'Gluta Melty Snow+',word:'GLUTA',en:'Melt in mouth · 30 tablets',tone:'#b4d6fa',h:.84},
  ZN001:{p:'caps orb',name:'Z-NITE',word:'Z-NITE',en:'AlphaWave L-Theanine · 10 capsules',tone:'#7fd3dc',h:.84},
  DK001:{p:'caps orb',name:'D3K2+',word:'D3K2',en:'mediQ7 · 30 capsules',tone:'#8ccdaa',h:.76},
  FO001:{p:'caps drop',name:'Fish Oil',word:'FISH OIL',en:'30 capsules',tone:'#fbd563',h:.76},
  VB001:{p:'caps orb',name:'Vita B Complex+',word:'VITA B',en:'30 capsules',tone:'#93bff5',h:.76},
  VC001:{p:'tab orb',name:'Vita C Complex+',word:'VITA C',en:'30 tablets',tone:'#ffa07a',h:.76},
};
/* Gala: one entry per product line, shades are its options. Dots are sampled from the team's labelled swatch pictures. */
const GALA={
  GL07:{p:'puff puff orb',name:'Rolly Pop',word:'ROLLY',en:'Soft Matte Foundation Powder SPF35 PA+++',tone:'#fbb6cb',h:.72},
  GL03:{p:'smear leaf',name:'Melty Crème Balm',word:'MELTY',en:'Melty Crème Balm',tone:'#6fd09b',h:.92,tilt:11,dots:['#8f3b32','#d5767c','#9d333a','#ae3d2f','#7c241f','#cb4369','#b44845','#d55f59','#7b1113','#d14c45','#8e4751','#8e364c']},
  GL06:{p:'smear orb',name:'Spinning Lubric Lip',word:'SPINNING',en:'Spinning Lubric Lip',tone:'#f6a3b3',h:.92,tilt:-11,dots:['#d35661','#87494e','#9c2b47','#6d1b20','#aa1e21','#931a1f','#7a3b4a','#882337','#7d4f50','#893d44','#763837','#77393a']},
  GL11:{p:'smear orb',name:'Tiny Silvie Mousse Lip',word:'TINY',en:'Oil to Matte',tone:'#ffb061',h:.78,dots:['#9b4c4f','#be6662','#af636f','#ae4858','#872f2d']},
  GL16:{p:'drop smear',name:'Desire Light Lip Serum',word:'DESIRE',en:'Desire Light Lip Serum',tone:'#e3a3a6',h:.84,dots:['#aa534c','#8a4341','#7c4446','#793a42','#7c2e37','#591d27','#c5676c','#955249','#9d4954','#8d5558']},
  GL09:{p:'drop drop orb',name:'Painting Plump Lip Oil',word:'PLUMP',en:'Glossy Attitude',tone:'#93d2f2',h:.92,tilt:11,dots:['#fa799c','#f2054b','#f00007']},
  GL10:{p:'smear orb',name:'Blandy Tracie Lip',word:'BLANDY',en:'Blandy Tracie Lip',tone:'#f9948d',h:.92,tilt:-11,dots:['#b56a65','#d1605b','#c16674','#af4e60','#a84f56','#803e42','#e0a1aa','#c46e72','#ac5b61','#963d44']},
};
const LOOK={terry:TERRY,benutra:BENUTRA,gala:GALA}[B];
const SAME={AWT01:'WT001'};                       // same product, separate listing → an option of the main one
const ORDER=B==='terry'?['WT001','TUS01','UV001','NBWT01','NSR01','NMZ01','SM001','LB01']:Object.keys(LOOK);
/* catalog SKUs read "GL0301.2 · 01 Dress Drip": keep the code, and for Gala the line (GL03) and shade number (01) */
const code=it=>String(it.sku).split(' · ')[0].trim(), shade=it=>+(/^GL\d\d(\d\d)/.exec(code(it))||[])[1]||0;
const keyOf=it=>{ const c=code(it), k=B==='gala'?(/^GL\d{4}(\.\d)?$/.test(c)?c.slice(0,4):''):c; return LOOK[k]?k:SAME[c]||''; };
const look=it=>LOOK[keyOf(it)]||null;
const pic=it=>{ const k=keyOf(it); return k?`product-cut/${k}.webp`:displayImg(it); };
const nameOf=it=>(look(it)||{}).name||it.name;
const dotOf=it=>{ const l=look(it); return l?l.dot||(l.dots&&l.dots[shade(it)-1])||'':''; };
const optOf=(o,s)=>B!=='terry'?(o.variant||nameOf(o)):(look(o)||{}).opt||(SAME[o.sku]?'โปรพิเศษ':o===s.main?'ปกติ':o.variant||o.name);
const twins=new Map();                            // the shop lists one SKU twice: a price set on either listing counts
const setPrice=(it,k)=>{ const m=ASSIGN[it.uid]; return m&&+m[k]>0?+m[k]:0; };
const priceOf=(it,k)=>{ for(const t of twins.get(it.uid)||[it]){ const c=setPrice(t,k); if(c) return c; } return it.prices[k]||0; };
const isBuiltin=k=>typeof isBuiltinCamp==='function'?isBuiltinCamp(k):CAMP.some(c=>c.k===k);
const ready=()=>typeof READY!=='undefined'?READY:!document.getElementById('result').hidden;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let slots=[], pos=0, goal=0, raf=0, at=-1, camp='AWO', on=false, built=false, down=null, sayT=0, G={H:0,rx:0,floor:0};

function collect(){ const rank=s=>{ const i=ORDER.indexOf(B==='terry'?s.main.sku:keyOf(s.main)); return i<0?99:i; };
  if(B!=='terry'){                                // the catalog also holds packs of 2, 3, 5…: take only the single-piece SKUs above
    const seen=new Map(), out=new Map(); twins.clear();
    for(const it of ITEMS){ if(it.custom||!look(it)||(!showHidden&&isHidden(it))) continue; const c=B==='gala'?keyOf(it)+shade(it):code(it), f=seen.get(c);
      if(f){ twins.get(f.uid).push(it); continue; } seen.set(c,it); twins.set(it.uid,[it]);
      const k=keyOf(it); if(!out.has(k)) out.set(k,{main:it,list:[],i:0}); out.get(k).list.push(it); }
    out.forEach(s=>{ s.list.sort((a,b)=>shade(a)-shade(b)); s.main=s.list[0]; });
    return [...out.values()].sort((a,b)=>rank(a)-rank(b)); }
  const L=ITEMS.filter(it=>!it.custom&&!it.isSet&&(showHidden||!isHidden(it))), by=new Map(L.map(it=>[it.sku,it])), out=new Map();
  buildAutoG();
  for(const it of L){ const main=(SAME[it.sku]&&by.get(SAME[it.sku]))||L.find(x=>x.uid===effParent(it.uid))||it;
    if(!out.has(main.uid)) out.set(main.uid,{main,list:[],i:0}); const s=out.get(main.uid); it===main?s.list.unshift(it):s.list.push(it); }
  return [...out.values()].sort((a,b)=>rank(a)-rank(b));
}
const cur=()=>slots[at], item=s=>s.list[s.i];
const mod=(a,n)=>((a%n)+n)%n;

function build(){
  const keep=cur()&&cur().main.uid; slots=collect(); at=-1; built=true;
  if(!slots.length){ stage.innerHTML='<p class="st-none">ยังไม่มีสินค้าเดี่ยวในชีต</p>'; return; }
  stage.innerHTML=`<header class="st-top"><div><h1>สินค้าเดี่ยว</h1><p>${slots.length} สินค้า · ${B==='terry'?'ราคาจากชีตเดือน'+esc(monthLabel(SHEET_MONTH)):'ราคาปลีกจากชีตแคตตาล็อก'}</p></div><nav class="st-brands" aria-label="แบรนด์">${[['terry','Terry'],['benutra','Benutra'],['gala','Gala']].map(([k,n])=>`<a href="${k==='terry'?'promo-board.html':'promo-catalog.html?brand='+k}#single"${k===B?' aria-current="page"':''}>${n}</a>`).join('')}</nav>${hasCart?'<button type="button" class="st-bag">ตะกร้าโปร<b></b></button>':''}</header>
  <div class="st-scene" role="group" aria-label="เลือกสินค้า ใช้ปุ่มลูกศรซ้ายขวาได้"><div class="st-glow" aria-hidden="true"></div><div class="st-floor" aria-hidden="true"><i></i><i></i><i></i></div><div class="st-word" aria-hidden="true"><span></span></div><div class="st-props far" aria-hidden="true"></div><div class="st-props near" aria-hidden="true"></div>
    ${slots.map((s,i)=>`<div class="st-it" data-i="${i}"><img alt="" draggable="false"><img class="rf" alt="" draggable="false"></div>`).join('')}
    <button type="button" class="st-ar p" aria-label="สินค้าก่อนหน้า"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button>
    <button type="button" class="st-ar n" aria-label="สินค้าถัดไป"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></button></div>
  <nav class="st-rail" aria-label="สินค้าทั้งหมด">${slots.map((s,i)=>`<button type="button" data-go="${i}" aria-label="${esc(nameOf(s.main))}" title="${esc(nameOf(s.main))}"><img src="${esc(thumbUrl(pic(s.main)))}" alt=""></button>`).join('')}</nav>
  <div class="st-info"><div class="st-say" role="status"></div><div class="st-main"><div class="st-name" aria-live="polite"></div><div class="st-price"></div><button type="button" class="st-add">${hasCart?'ใส่ตะกร้า':'ตั้งราคาในบอร์ด'}</button></div><div class="st-camps" role="group" aria-label="ราคาแต่ละแคมเปญ"></div></div>`;
  slots.forEach((s,i)=>paintPic(i)); bag();
  const k=Math.max(0,slots.findIndex(s=>s.main.uid===keep)); pos=goal=k; measure(); wire();
}
function paintPic(i){ const s=slots[i], it=item(s), el=stage.querySelector(`.st-it[data-i="${i}"]`), im=el.firstElementChild; s.el=el; s.img=im; l=look(it)||{h:.72}; el.classList.toggle('pic',!look(it)); el.classList.toggle('tilt',!!l.tilt); el.style.setProperty('--tilt',(l.tilt||0)+'deg'); im.src=el.lastElementChild.src=pic(it); s.h=l.h; }

function measure(){ const sc=$s('.st-scene'); if(!sc)return; const w=sc.clientWidth,h=sc.clientHeight; if(!w)return;
  G={w,h,H:Math.min(h*.84,620),rx:w<700?w*.62:Math.min(w*.4,640),floor:h*.9};
  slots.forEach(s=>{ s.el.style.height=G.H*s.h+'px'; }); fitWord(); draw(); }
function fitWord(){ const w=$s('.st-word'), sp=w.firstElementChild; w.style.fontSize='100px'; const r=sp.offsetWidth/100||1; w.style.fontSize=Math.min(G.w*.88/r,G.h*.62)+'px'; }

/* depth: the pointer moves the camera, near things shift more than far ones; a turn of the ring drags the floating shapes along */
const cam={x:0,y:0,tx:0,ty:0}; let sweep=0;
function draw(){ const n=slots.length, sc=$s('.st-scene').style; sc.setProperty('--cx',cam.x.toFixed(3)); sc.setProperty('--cy',cam.y.toFixed(3)); sc.setProperty('--sw',sweep.toFixed(3));
  slots.forEach((s,i)=>{ const a=(i-pos)*2*Math.PI/n, z=Math.cos(a), d=(1-z)/2;   // d: 0 front → 1 back
    const x=Math.sin(a)*G.rx+cam.x*(10-34*d), y=G.floor-G.H*s.h-d*G.h*(.2+cam.y*.035), k=1-.64*Math.pow(d,.56), e=s.el.style;
    e.transform=`translate(-50%,0) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(3)})`;
    e.zIndex=Math.round((z+1)*100); e.opacity=(1-.75*Math.max(0,d-.2)).toFixed(2); const b=Math.round(Math.min(1,d*2.4)*4); if(s.b!==b){ s.b=b; e.filter=b?`blur(${b}px)`:'none'; } });
  const f=mod(Math.round(pos),n); if(f!==at) front(f); }
let last=0;
function tick(now){ const g=goal-pos, dt=Math.min(80,now-last), e=1-Math.exp(-dt/115), c=1-Math.exp(-dt/260); last=now;
  if(calm.matches){ pos=goal; cam.x=cam.y=sweep=0; raf=0; draw(); return; }
  const sw=Math.max(-1,Math.min(1,down&&down.moved?0:g)), rest=Math.abs(g)<.002&&Math.abs(cam.tx-cam.x)+Math.abs(cam.ty-cam.y)+Math.abs(sweep)<.004;
  if(rest){ pos=goal; cam.x=cam.tx; cam.y=cam.ty; sweep=0; raf=0; draw(); return; }
  pos+=g*e; cam.x+=(cam.tx-cam.x)*c; cam.y+=(cam.ty-cam.y)*c; sweep+=(sw-sweep)*c; draw(); raf=requestAnimationFrame(tick); }
const run=()=>{ if(!raf){ last=performance.now(); raf=requestAnimationFrame(tick); } };
function go(i){ const n=slots.length; let d=mod(i-goal,n); if(d>n/2)d-=n; goal=Math.round(goal+d); pop(-1); run(); }
const step=n=>{ goal=Math.round(goal)+n; pop(-1); run(); };

function front(i){ at=i; stage.querySelectorAll('[data-go]').forEach((b,j)=>{ j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'); if(j===i&&stage.clientWidth<700){ const r=b.parentElement; r.scrollLeft=b.offsetLeft-r.clientWidth/2+24; } }); pop(popI); info(); float(); }
let wordT=0;

/* floating shapes, drawn here as clear glass in the colour of the product: [x%, y%, size, depth, turn]. depth<0 behind the product, >0 in front */
const SPOT=[[12,25,84,-.9,-18],[30,60,52,-.7,24],[36,12,40,-1,8],[64,15,58,-.95,-30],[71,50,64,-.65,15],[89,21,66,-.85,35],[50,30,30,-1,0],
  [5,76,150,.9,-24],[22,87,66,.5,30],[79,85,78,.55,-14],[96,62,176,1,20]];
const SHAPE={
  orb:u=>`<circle cx="50" cy="50" r="45" fill="url(#${u}b)"/><circle cx="50" cy="50" r="44" fill="none" stroke="url(#${u}r)" stroke-width="2"/><ellipse cx="35" cy="28" rx="13" ry="7.5" transform="rotate(-34 35 28)" fill="#fff" opacity=".9"/><circle cx="68" cy="75" r="4" fill="#fff" opacity=".55"/>`,
  drop:u=>`<path d="M50 5C61 29 82 43 82 65a32 32 0 0 1-64 0C18 43 39 29 50 5Z" fill="url(#${u}b)" stroke="url(#${u}r)" stroke-width="1.6"/><path d="M31 57c-3 9-1 18 6 24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/><circle cx="64" cy="80" r="3.5" fill="#fff" opacity=".6"/>`,
  caps:u=>`<rect x="6" y="32" width="88" height="36" rx="18" fill="url(#${u}l)" stroke="url(#${u}r)" stroke-width="1.4"/><path d="M50 32h26a18 18 0 0 1 0 36H50Z" fill="url(#${u}d)" opacity=".55"/><path d="M22 40h52" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>`,
  tab:u=>`<ellipse cx="50" cy="54" rx="44" ry="28" fill="url(#${u}d)"/><ellipse cx="50" cy="48" rx="44" ry="27" fill="url(#${u}l)" stroke="url(#${u}r)" stroke-width="1.4"/><path d="M20 41c10-10 27-14 41-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
  petal:u=>`<path d="M52 97C16 74 8 34 36 5c7 11 17 13 27 5 27 27 22 65-11 87Z" fill="url(#${u}l)"/><path d="M50 90C42 62 42 38 48 20" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/><path d="M52 97C16 74 8 34 36 5c-10 34-4 66 16 92Z" fill="#fff" opacity=".2"/>`,
  leaf:u=>`<path d="M50 97C12 72 14 30 50 4c36 26 38 68 0 93Z" fill="url(#${u}l)"/><path d="M50 97C12 72 14 30 50 4Z" fill="#fff" opacity=".22"/><path d="M50 92V16" stroke="#fff" stroke-width="1.8" opacity=".6"/>`,
  smear:u=>`<path d="M8 62C6 40 28 30 46 34c12 3 20-14 34-12 16 3 17 24 6 34-9 8-20 8-30 14-14 9-45 14-48-8Z" fill="url(#${u}d)"/><path d="M19 55c6-11 20-14 31-11 11 2 19-9 29-11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`,
  puff:u=>`<circle cx="50" cy="50" r="48" fill="url(#${u}p)"/>`,
  flake:u=>`<g stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".92">${[0,60,120].map(r=>`<path transform="rotate(${r} 50 50)" d="M50 8v84M38 18l12 11 12-11M38 82l12-11 12 11"/>`).join('')}</g>`,
};
const defs=u=>`<defs><radialGradient id="${u}b" cx=".36" cy=".3" r=".78"><stop offset="0" class="g0"/><stop offset=".45" class="g1"/><stop offset=".86" class="g2"/><stop offset="1" class="g0"/></radialGradient><linearGradient id="${u}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient><linearGradient id="${u}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g0"/><stop offset=".55" class="g1"/><stop offset="1" class="g2"/></linearGradient><linearGradient id="${u}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g1"/><stop offset="1" class="g3"/></linearGradient><radialGradient id="${u}p"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
let floated='';
function float(){ const l=look(item(cur()))||{}, kinds=(l.p||'orb').split(' '), id=at+(l.p||''); if(id===floated&&$s('.st-pr')) return; floated=id;
  const html=back=>SPOT.map(([x,y,z,d,r],i)=>(d<0)!==back?'':`<div class="st-pr" style="left:${x}%;top:${y}%;--z:${z}px;--d:${d};--r:${r}deg;--i:${i};--bl:${(d<0?Math.max(0,-d-.62)*7:Math.max(0,d-.5)*9).toFixed(1)}px"><div><svg viewBox="0 0 100 100">${defs('p'+i)}${SHAPE[kinds[i%kinds.length]]('p'+i)}</svg></div></div>`).join('');
  $s('.st-props.far').innerHTML=html(true); $s('.st-props.near').innerHTML=html(false);
  const f=$s('.st-floor'); f.classList.remove('hit'); void f.offsetWidth; f.classList.add('hit'); }

function info(){ const s=cur(), it=item(s), l=look(it);
  stage.style.setProperty('--tone',l?l.tone:'#e4e0d8');
  const w=$s('.st-word'), sp=w.firstElementChild, txt=l?l.word:it.name.slice(0,12);
  if(sp.textContent!==txt){ clearTimeout(wordT); if(!sp.textContent||calm.matches){ sp.textContent=txt; w.classList.remove('out'); fitWord(); } else { w.classList.add('out'); wordT=setTimeout(()=>{ sp.textContent=txt; fitWord(); w.classList.remove('out'); },220); } } else { clearTimeout(wordT); w.classList.remove('out'); }
  $s('.st-name').innerHTML=`<h2>${esc(nameOf(it))}</h2><p class="st-meta">${l&&l.en!==l.name?esc(l.en)+' · ':''}${esc(it.sku)}</p>`+(s.list.length>1?`<div class="st-opts${s.list.length>4&&s.list.every(dotOf)?' dots':''}" role="group" aria-label="ตัวเลือก">${s.list.map((o,j)=>{ const c=dotOf(o), t=esc(optOf(o,s)); return `<button type="button" data-opt="${j}" aria-pressed="${j===s.i}" title="${t}" class="${c?'':'t'}">${c?`<i style="background:${c}"></i>`:''}<span>${t}</span></button>`; }).join('')}</div>`:'');
  prices(); }
function shown(it){ const v=priceOf(it,camp); return v>0?{v,k:camp}:{v:priceOf(it,'AWO')||it.full||0,k:'AWO',miss:true}; }
function prices(){ const it=item(cur()), p=shown(it), full=it.full||0, save=full>p.v&&p.v>0?full-p.v:0;
  $s('.st-price').innerHTML=`<strong>${fmt(p.v)}<small>บาท</small></strong><span>${save?`<s>${fmt(full)}</s>ลด ${fmt(save)} บาท (${Math.round(save/full*100)}%)`:'ราคาเต็ม'}${p.miss?`<br>ไม่มีราคา ${esc(camp)} ใช้ราคา AWO`:''}</span>`;
  const list=allCamps().filter(c=>isBuiltin(c.k)||priceOf(it,c.k)>0), vs=list.map(c=>priceOf(it,c.k)).filter(v=>v>0), min=Math.min(...vs), varied=new Set(vs).size>1;
  $s('.st-camps').innerHTML=list.map(c=>{ const v=priceOf(it,c.k); return `<button type="button" data-camp="${esc(c.k)}" aria-pressed="${c.k===p.k}" ${v>0?'':'disabled'}><span>${esc(c.k)}${varied&&v===min?'<em>ถูกสุด</em>':''}</span><b>${v>0?fmt(v):hasCart?'ไม่มีโปร':'ยังไม่ตั้งราคา'}</b></button>`; }).join('');
  $s('.st-add').disabled=hasCart&&!(p.v>0); }

function add(){ if(!hasCart){ leave(); return; } const s=cur(), it=item(s), p=shown(it); if(!(p.v>0))return;
  addToCart({...it,prices:{...it.prices,[CARTTYPE]:p.v}});                // the cart takes the price shown here
  const c=CART.find(x=>x.uid===it.uid); say(c.qty>1?`${it.name} ในตะกร้า ${c.qty} ชิ้น ราคา ${fmt(+c.price)} บาท/ชิ้น`:`ใส่ตะกร้าแล้ว ราคา ${fmt(+c.price)} บาท`);
  const b=$s('.st-bag'), r=s.img.getBoundingClientRect(), t=b.getBoundingClientRect(), bump=()=>{ b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
  if(calm.matches||!s.img.animate) return;
  const f=s.img.cloneNode(); f.className='st-fly'; f.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(f);
  const dx=t.left+t.width/2-r.left-r.width/2, dy=t.top+t.height/2-r.top-r.height/2;
  const done=()=>{ if(f.isConnected){ f.remove(); bump(); } };
  f.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.55}px,${dy*.8}px) scale(.45)`,opacity:1,offset:.6},{transform:`translate(${dx}px,${dy}px) scale(.05)`,opacity:.3}],{duration:620,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=done; setTimeout(done,900); }
function say(t){ const e=$s('.st-say'); e.textContent=t; e.classList.add('on'); clearTimeout(sayT); sayT=setTimeout(()=>e.classList.remove('on'),2400); }
function bag(){ if(!hasCart) return; const b=$s('.st-bag b'); if(b) b.textContent=CART.reduce((n,c)=>n+(c.qty||1),0)||''; }

/* click a product: it pops up a little from its normal size; click again, or elsewhere, to put it back */
let popI=-1;
function pop(i){ popI=i; slots.forEach((s,k)=>s.el.classList.toggle('pop',k===popI&&k===at)); }

function wire(){ const sc=$s(".st-scene"); ro.disconnect(); ro.observe(sc);
  sc.addEventListener('pointerdown',e=>{ if(e.button||e.target.closest('.st-ar'))return; const h=e.target.closest('.st-it'); down={x:e.clientX,p:pos,t:e.timeStamp,lx:e.clientX,v:0,hit:h?+h.dataset.i:-1,moved:false}; });
  sc.addEventListener('pointermove',e=>{ if(e.pointerType==='mouse'&&!calm.matches){ const r=sc.getBoundingClientRect(); cam.tx=((e.clientX-r.left)/r.width-.5)*2; cam.ty=((e.clientY-r.top)/r.height-.5)*2; if(!(down&&down.moved)) run(); }
    if(!down) return;
    const dx=e.clientX-down.x; if(!down.moved&&Math.abs(dx)>6){ down.moved=true; sc.setPointerCapture(e.pointerId); sc.classList.add('drag'); pop(-1); cancelAnimationFrame(raf); raf=0; }
    if(down.moved){ const w=G.rx*Math.sin(Math.min(Math.PI/2,2*Math.PI/slots.length)); const dt=Math.max(1,e.timeStamp-down.t); down.v=.6*down.v+.4*(e.clientX-down.lx)/dt; down.lx=e.clientX; down.t=e.timeStamp; down.w=w; pos=goal=down.p-dx/w; draw(); } });
  const up=e=>{ if(!down)return; const d=down; down=null; sc.classList.remove('drag'); if(d.moved){ goal=Math.round(pos-Math.max(-.7,Math.min(.7,d.v*140/d.w))); run(); } else if(e.type==='pointerup'){ if(d.hit>=0&&d.hit!==at){ go(d.hit); popI=d.hit; } else pop(d.hit===popI?-1:d.hit); } };
  sc.addEventListener('pointerup',up); sc.addEventListener('pointercancel',up);
  sc.addEventListener('pointerleave',()=>{ cam.tx=cam.ty=0; run(); });
  let wheelAt=0; sc.addEventListener('wheel',e=>{ if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return; e.preventDefault(); if(e.timeStamp-wheelAt<320||Math.abs(e.deltaX)<8)return; wheelAt=e.timeStamp; step(e.deltaX>0?1:-1); },{passive:false}); }
stage.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b)return;
  if(b.matches('.st-ar')) step(b.classList.contains('n')?1:-1);
  else if(b.dataset.go!=null) go(+b.dataset.go);
  else if(b.dataset.opt!=null){ cur().i=+b.dataset.opt; paintPic(at); measure(); info(); $s(`[data-opt="${b.dataset.opt}"]`).focus({preventScroll:true}); }
  else if(b.dataset.camp!=null){ const k=camp=b.dataset.camp; prices(); [...stage.querySelectorAll('[data-camp]')].find(x=>x.dataset.camp===k).focus({preventScroll:true}); }
  else if(b.matches('.st-add')) add();
  else if(b.matches('.st-bag')) openCart(); });
document.addEventListener('keydown',e=>{ if(!on||!slots.length||(hasCart&&cartOpen)||e.altKey||e.ctrlKey||e.metaKey||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')||e.target.closest('input,select,textarea,[contenteditable],.modal')||document.querySelector('.modal:not(.hidden)'))return; e.preventDefault(); step(e.key==='ArrowRight'?1:-1); });
const ro=new ResizeObserver(()=>{ if(on&&slots.length) measure(); });
if(hasCart) new MutationObserver(bag).observe(document.querySelector('#cartFab .cfab-n'),{childList:true,characterData:true,subtree:true});
document.fonts&&document.fonts.addEventListener('loadingdone',()=>{ if(on&&slots.length) fitWord(); });

function show(){ on=location.hash==='#single'; document.body.classList.toggle('stage-on',on); nav.classList.toggle('on',on); boardNav.classList.toggle('on',!on);
  on?nav.setAttribute('aria-current','page'):nav.removeAttribute('aria-current');
  document.querySelectorAll('.side a[href*="promo-board.html"]:not(#boardNav),.side a[href*="promo-catalog.html"]:not(#boardNav)').forEach(a=>{ a.hash=on?'#single':''; });   // changing brand keeps you on this page
  if(!on){ stage.hidden=true; if(ready()) rerender(); return; }
  if(!ready()){ if(!document.querySelector('#msg.err')) setTimeout(show,150); return; }   // the board is still reading the sheet
  stage.hidden=false; floated=''; build(); scrollTo(0,0); }
function leave(){ history.pushState(null,'',location.pathname+location.search); show(); scrollTo(0,0); }
boardNav.addEventListener('click',e=>{ if(on){ e.preventDefault(); leave(); } });
addEventListener('hashchange',show); addEventListener('popstate',show);
if(B!=='terry') boardNav.href=location.pathname+location.search;
if(location.hash==='#single') show();
})();
