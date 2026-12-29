/* แผนโปร 2027 (Terry): baskets per month that go straight into the cart. This file is PUBLIC: no targets, no sheet link, no unlaunched products.
   Those live in promo-plan-private.js, which only a local copy loads and which must never be pushed.
   Price of a basket: 'Double Day' etc. = today's price of that SKU on the board · [n,'plan'] stated in the plan · [n,'web'] on the promo page already sent out · [n,'ok'] approved */
(()=>{
const root=document.getElementById('plan'), nav=document.getElementById('planNav'), boardNav=document.getElementById('boardNav');
const YEAR=2027;
const MS=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const DD='Double Day', PD='Pay Day', LIVE='flash sale CEO live';
const TONE=['#f6c65f','#f79ab0','#e9ab66','#62c4d6','#ff9d4a','#fb8d75','#84b6f7','#f0a8c0','#f6c65f','#8fc7d8','#f08a6a','#e3b77a'];
const SHORT={WT001:'หนมปัง 20ml',NBWT01:'หนมปัง 50ml',TUS01:'โทนอัพ',UV001:'แรปผิว',NSR01:'เซรั่มดาหลา',NMZ01:'มอยส์เชื่อมผิว',SM001:'สลีปปิ้งมาสก์',LB02:'ลิปบาล์ม 02'};
const TALL={WT001:.8,NBWT01:1,TUS01:.78,UV001:.78,NSR01:.8,NMZ01:.94,SM001:.55,LB02:.88};
const NEW999={n:'เซตแพ็กเกจใหม่',c:'NBWT01 WT001 TUS01',p:[999,'plan']};
/* waves: [name, first day, last day, baskets]. basket: {n name, c contents (SKU or SKU*qty), k board SKU to take the price from, p price} */
const SETS=[
 {w:[['ปีใหม่ ผิวใหม่',4,24,[{c:'WT001',p:[229,'web']},{c:'TUS01',p:[299,'web']},{c:'UV001',p:[299,'web']},{c:'SM001',p:[299,'web']}]],
     [PD,25,31,[{c:'WT001 TUS01',k:'WTU01',p:PD},{c:'WT001 UV001',k:'WTS01',p:PD}]]],web:'promo/terry-2027-01-04.html'},
 {w:[['1 แถม 1 วาเลนไทน์',1,24,[{n:'หนมปัง 1 แถม 1 แพ็กเกจเก่า',c:'NBWT01*2',p:[499,'plan']},{n:'คู่วาเลนไทน์',c:'WT001 TUS01',p:[578,'web']}]],
     ['แพ็กเกจใหม่ + Payday',25,28,[NEW999]]],web:'promo/terry-2027-02-01.html'},
 {w:[['3.3',1,4,[{n:'หนมปัง 1 แถม 1',c:'WT001*2',k:'WTT02',p:DD},{c:'NBWT01*2',k:'NBWT02',p:DD}]],
     ['กลางเดือน',14,16,[{c:'WT001 UV001',k:'WTS01',p:'Mid Month (14-16)'}]],
     [PD,25,31,[NEW999,{c:'WT001 TUS01',k:'WTU01',p:PD}]]]},
 {w:[['4.4 + สงกรานต์',2,15,[{n:'ชุดซัมเมอร์',c:'NBWT01 UV001',p:[799,'ok']},{c:'UV001*2',k:'UV002',p:DD},{c:'UV001 TUS01',k:'UVT01',p:DD}]],
     [PD,25,30,[{c:'WT001 UV001',k:'WTS01',p:PD}]]]},
 {w:[['5.5',3,6,[{c:'WT001*2',k:'WTT02',p:DD},{c:'WT001 NMZ01',k:'NMZ1WT1',p:DD},{c:'WT001 SM001',k:'WM001',p:DD}]],
     [PD,25,31,[{n:'หนมปังตุน 3 หลอด',c:'WT001*3',k:'WTT03',p:'AWO'}]]]},
 {w:[['6.6 เมก้าเซล',4,7,[{n:'Terry Full Set 4 ชิ้น',c:'NBWT01*2 UV001 TUS01',k:'BWT2TU1UV1',p:LIVE},{c:'NBWT01*2',k:'NBWT02',p:DD},{c:'WT001 TUS01',k:'WTU01',p:DD}]],
     [PD,25,30,[{c:'UV001 TUS01',k:'UVT01',p:PD}]]]},
 {w:[['7.7 หน้าฝน',5,8,[{n:'ดาหลาหน้าฝน',c:'NSR01 NMZ01',k:'NSR1NMZ1',p:DD},{c:'NSR01*2',k:'NSR02',p:DD},{n:'ชุดดูแลผิวเป็นสิวง่าย',c:'NSR01 NMZ01 WT001',p:[799,'ok']}]],
     [PD,25,31,[{c:'WT001 SM001',k:'WM001',p:PD}]]]},
 {w:[['8.8 + วันแม่',6,12,[{n:'เซ็ตของขวัญวันแม่',c:'SM001 NMZ01 TUS01',p:[899,'ok']},{c:'SM001*2',k:'SM002',p:DD},{c:'NMZ01 SM001',k:'NMZ1SM1',p:DD}]],
     [PD,25,31,[{c:'WT001 TUS01',k:'WTU01',p:PD}]]]},
 {w:[['9.9 วันกันแดดหนมปัง',7,10,[{n:'หนมปังครบบ้าน',c:'NBWT01 WT001*2',p:[799,'ok']},{c:'WT001*2',k:'WTT02',p:DD},{c:'NBWT01*2',k:'NBWT02',p:DD}]],
     [PD,25,30,[{c:'WT001 UV001',k:'WTS01',p:PD}]]]},
 {w:[['10.10 ไลฟ์ CEO',8,11,[{n:'ชุดดูแลผิวก่อนนอน',c:'NSR01 NMZ01 SM001',p:[899,'ok']},{c:'NSR01 SM001',k:'NSR1SM1',p:DD},{c:'WT001 TUS01',k:'WTU01',p:LIVE}]],
     [PD,25,31,[{c:'TUS01*2',k:'TUS02',p:PD}]]]},
 {w:[['11.11 Festive Set',9,12,[{n:'Terry Full Festive Set',c:'NBWT01*2 UV001 TUS01',k:'BWT2TU1UV1',p:LIVE},{n:'ตุนทั้งปี 10 ชิ้น',c:'NSR01*2 NMZ01*2 WT001*2 SM001*2 LB02*2',k:'S2M2W2M2B2',p:DD},{c:'NBWT01*2',k:'NBWT02',p:DD}]],
     ['Black Friday',26,29,[{c:'UV001 TUS01',k:'UVT01',p:PD},{c:'WT001 TUS01',k:'WTU01',p:PD}]]]},
 {w:[['12.12 เซ็ตของขวัญ',10,13,[{n:'Best of Terry',c:'WT001 TUS01 NSR01 NMZ01',p:[999,'ok']},{c:'NSR01 SM001',k:'NSR1SM1',p:DD},{c:'NBWT01*2',k:'NBWT02',p:DD}]],
     [PD,25,31,[{c:'WT001 SM001',k:'WM001',p:PD}]]]},
];
const TEXT={
  sale:['ต้นปี','วาเลนไทน์ + Payday','3.3','4.4 + สงกรานต์','5.5','6.6 เมก้าเซลกลางปี','7.7','8.8 + วันแม่','9.9 วันกันแดดหนมปัง','10.10','11.11 + Black Friday (26 พ.ย.)','12.12 + Payday'],
  key:['ปีใหม่ ผิวใหม่','กันแดดหนมปัง + โทนอัพ + ของแถม','แพ็กเกจใหม่','ซัมเมอร์นี้ กันแดดหนมปังเอาอยู่','สินค้าฮีโร่','MEGA CAMP 6.6','หน้าฝน','ดูแลตัวเอง','9.9 วันกันแดดหนมปัง','','ดีลใหญ่ที่สุดแห่งปี Festive Set','Festive Terry 2027'],
  promo:['','1 แถม 1 (แพ็กเกจเก่า) 1–24 ก.พ. (499 บาท) + ของแถมวาเลนไทน์','บันเดิลซื้อ 1 แถม 1','4.4 + ของแถม','5.5 + ของแถม','6.6 + ของแถมกลางปี','7.7 + ของแถม','8.8 + ของแถม + เซตของขวัญวันแม่','9.9 + ของแถม','10.10 + ของแถม','11.11 + ของแถม','12.12 ไลฟ์ + เซตของขวัญปลายปี'],
  gift:['','กระเป๋าเครื่องสำอาง','กระเป๋าโท้ทซัมเมอร์','','','','','','','','',''] };
const FROM={plan:'ราคาจากแผน',web:'ราคาในหน้าโปรที่ขึ้นเว็บแล้ว',ok:'ราคาที่เคาะแล้ว'};
let P=TEXT, X=null, err='', at=0, on=false, sayT=0;
const pad=n=>String(n).padStart(2,'0'), iso=(m,d)=>`${YEAR}-${pad(m+1)}-${pad(d)}`;
const sku=s=>ITEMS.find(x=>!x.custom&&x.sku===s);

function basket(b,m,w,i){ const parts=b.c.split(' ').map(t=>{ const [s,q]=t.split('*'); return {s,q:+q||1,it:sku(s)}; }), ok=parts.every(p=>p.it), ref=b.k&&sku(b.k);
  const sum=ok?parts.reduce((a,p)=>a+p.it.full*p.q,0):0, full=ref&&ref.full?Math.min(sum,ref.full):sum,   // never strike through more than the pieces really cost
     camp=typeof b.p==='string'?b.p:'', price=camp?(ref&&(ref.prices[camp]||ref.prices.AWO))||0:b.p[0];
  const name=b.n||parts.map(p=>SHORT[p.s]+(p.q>1?' x'+p.q:'')).join(' + ');
  // the lowest price this basket already sells for on the board, piece by piece or as a ready-made set
  const same=ITEMS.filter(x=>!x.custom&&x.parts&&x.parts.length===parts.length&&parts.every(p=>p.it&&x.parts.some(y=>y.name===p.it.name&&y.qty===p.q)));
  const lows=same.flatMap(x=>Object.values(x.prices).filter(v=>v>0)), low=lows.length?Math.min(...lows):0;
  return { id:`plan-${iso(m,1).slice(0,7)}-${w}-${i}`, name, parts, ok, full, price, low, src:camp?'ราคา '+(camp===LIVE?'ไลฟ์':camp==='AWO'?'ปกติ':camp==='Mid Month (14-16)'?'กลางเดือน':camp)+' ในบอร์ด':FROM[b.p[1]] }; }
const month=m=>SETS[m].w.map(([n,a,z,l],w)=>({n,a,z,l:l.map((b,i)=>basket(b,m,w,i))}));

function put(m,w,b){ if(CART.some(c=>c.uid===b.id)) return false;
  if(!CART.length){ CARTMODE='each'; CARTNAME=`Terry ${w.n===PD?'Payday '+MS[m]:w.n}`; CARTSTART=iso(m,w.a); CARTEND=iso(m,w.z); CARTLIVE=false; CARTTYPE='AWO'; }
  CART.push({ uid:b.id, name:b.name, sku:'', img:b.parts.length===1&&b.parts[0].q===1?displayImg(b.parts[0].it):'', isSet:b.parts.length>1||b.parts[0].q>1, checked:true, parts:b.parts.map(p=>({name:p.it.name,qty:p.q,img:displayImg(p.it)})), full:b.full, awo:0, qty:1, start:iso(m,w.a), end:iso(m,w.z), price:b.price });
  return true; }
function add(m,list){ const got=list.filter(([w,b])=>b.ok&&b.price>0&&put(m,w,b)).length; saveCart(); updateCartFab(); if(cartOpen) renderCart(); paint(); say(got?`ใส่ตะกร้าแล้ว ${got} รายการ`:'อยู่ในตะกร้าครบแล้ว'); }
function say(t){ const e=root.querySelector('.pl-say'); e.textContent=t; clearTimeout(sayT); sayT=setTimeout(()=>e.textContent='',2600); }

const packs=(ps,cls)=>`<div class="${cls}">${ps.flatMap(p=>Array(Math.min(p.q,3)).fill(p)).slice(0,6).map(p=>`<img src="product-cut/${p.s}.webp" alt="" style="--h:${TALL[p.s]}">`).join('')}</div>`;
const card=(b,w,i,j)=>{ const has=CART.some(c=>c.uid===b.id), off=b.full>b.price&&b.price?Math.round((1-b.price/b.full)*100):0, aov=X?P.aov[at]:0;
  return `<article class="pl-card">${packs(b.parts,'pl-pk')}<div class="pl-bd"><h4>${esc(b.name)}</h4><p class="pl-in">${b.parts.map(p=>esc(SHORT[p.s])+' ×'+p.q).join(', ')}</p>
  <p class="pl-pr"><b>${b.price?fmt(b.price):'—'}</b> บาท${off?` <s>${fmt(b.full)}</s> <span>ลด ${off}%</span>`:''}</p>
  <p class="pl-src">${esc(b.src)}</p>
  ${b.low&&b.price<b.low?`<p class="pl-warn">ต่ำกว่าราคาต่ำสุดในบอร์ดตอนนี้ (${fmt(b.low)})</p>`:''}${aov&&b.price&&b.price<aov?`<p class="pl-warn soft">ต่ำกว่า AOV เป้า ${fmt(aov)}</p>`:''}
  <button type="button" data-set="${i}-${j}"${has||!b.ok||!b.price?' disabled':''}>${has?'อยู่ในตะกร้า':!b.ok||!b.price?'ไม่มีราคาในชีต':'ใส่ตะกร้า'}</button></div></article>`; };
function paint(){
  if(err){ root.innerHTML=`<div class="pl-none"><h2>เปิดแผนไม่ได้</h2><p>${esc(err)}</p><button type="button" data-retry>ลองใหม่</button></div>`; return; }
  if(!P){ root.innerHTML='<div class="pl-none"><p>กำลังอ่านแผนจากชีต…</p></div>'; return; }
  const fact=(t,v)=>v?`<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`:'';
  const m=at, S=SETS[m], ws=month(m), days=new Date(YEAR,m+1,0).getDate(), inside=X?X.view(P,m,days,fact):{top:'',num:'',facts:''}, max=X?Math.max(...P.rev):0;
  const hero=[...new Map(ws.flatMap(w=>w.l).flatMap(b=>b.parts).map(p=>[p.s,{s:p.s,q:1}])).values()].slice(0,5);
  const keep=root.querySelector('.pl-year')?.scrollLeft||0;
  root.style.setProperty('--tone',TONE[m]);
  root.innerHTML=`<header class="pl-top"><h1>แผนโปร ${YEAR}</h1><p>${inside.top}วันที่เป็นข้อเสนอ แก้ได้ในตะกร้า</p></header>
  <nav class="pl-year${X?'':' flat'}" aria-label="เลือกเดือน">${MS.map((t,i)=>`<button type="button" data-m="${i}"${i===m?' aria-current="true"':''}><i style="height:${X?Math.round(P.rev[i]/max*44):14}px;--c:${TONE[i]}"></i><b>${t}</b>${X?`<small>${(P.rev[i]/1e6).toFixed(1)} ล.</small>`:''}</button>`).join('')}</nav>
  <section class="pl-hero"><div class="pl-tx"><h2>${esc(P.sale[m]||MTH_TH[m+1])}</h2><p class="pl-key">${esc(P.key[m]||(P.theme||[])[m]||'')}</p>${P.promo[m]?`<p class="pl-offer">${esc(P.promo[m])}</p>`:''}</div>${packs(hero,'pl-line')}</section>
  ${inside.num}
  <div class="pl-h"><h3>โปรในเดือนนี้</h3><button type="button" class="pl-all" data-all>ใส่ตะกร้าทั้งเดือน</button></div>
  <div class="pl-cal" style="--n:${days}" aria-hidden="true"><div class="pl-days">${Array.from({length:days},(_,d)=>`<span>${d+1}</span>`).join('')}</div>${ws.map(w=>`<div class="pl-bar" style="grid-column:${w.a}/${w.z+1}"></div>`).join('')}</div>
  <div class="pl-waves">${ws.map((w,i)=>`<section class="pl-wave"><h4 class="pl-wn">${esc(w.n===PD?'Payday':w.n)} <span>${w.a}–${w.z} ${MS[m]}</span></h4><div class="pl-cards">${w.l.map((b,j)=>card(b,w,i,j)).join('')}</div></section>`).join('')}</div>
  ${inside.npd||''}
  ${inside.q||''}
  ${inside.facts||P.gift[m]||S.web?`<section class="pl-more"><dl>${inside.facts||fact('ของแถม',P.gift[m])}</dl>${S.web?`<a class="pl-web" href="${S.web}" target="_blank" rel="noopener">เปิดหน้าโปร ${MS[m]} ที่ขึ้นเว็บแล้ว</a>`:''}</section>`:''}
  <div class="pl-say" role="status"></div>`;
  const y=root.querySelector('.pl-year'), c=y.querySelector('[aria-current]'); y.scrollLeft=keep; if(c.offsetLeft<y.scrollLeft||c.offsetLeft+c.offsetWidth>y.scrollLeft+y.clientWidth) y.scrollLeft=c.offsetLeft-y.clientWidth/2+c.offsetWidth/2; }

root.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b)return;
  if(b.dataset.m!=null){ at=+b.dataset.m; paint(); history.replaceState(null,'','#plan-'+(at+1)); root.querySelector('[aria-current]').focus({preventScroll:true}); }
  else if('retry' in b.dataset){ err=''; paint(); load(); }
  else if('all' in b.dataset) add(at,month(at).flatMap(w=>w.l.map(x=>[w,x])));
  else if(b.dataset.set){ const [i,j]=b.dataset.set.split('-').map(Number), w=month(at)[i]; add(at,[[w,w.l[j]]]); } });
async function load(){ if(!X) return; try{ P=null; paint(); P=await X.read(); }catch(x){ err=(x&&x.message)||String(x); } if(on) paint(); }
const ready=()=>!document.getElementById('result').hidden;
function show(){ const h=/^#plan(?:-(\d+))?$/.exec(location.hash); on=!!h; document.body.classList.toggle('plan-on',on); nav.classList.toggle('on',on); root.hidden=!on;
  on?nav.setAttribute('aria-current','page'):nav.removeAttribute('aria-current'); if(!on)return; boardNav.classList.remove('on');
  if(!ready()){ if(!document.querySelector('#msg.err')) setTimeout(show,150); else root.hidden=true; return; }
  if(h[1]>=1&&h[1]<=12) at=h[1]-1; paint(); scrollTo(0,0); }
boardNav.addEventListener('click',e=>{ if(on){ e.preventDefault(); history.pushState(null,'',location.pathname+location.search); dispatchEvent(new PopStateEvent('popstate')); scrollTo(0,0); } });
new MutationObserver(()=>{ if(on&&P) paint(); }).observe(document.querySelector('#cartFab .cfab-n'),{childList:true,characterData:true,subtree:true});
addEventListener('hashchange',show); addEventListener('popstate',show); show();
if(location.hostname==='localhost'){ const s=document.createElement('script'); s.src='promo-plan-private.js?v='+Date.now(); s.onload=()=>{ X=window.PLAN_INSIDE||null; const go=()=>ready()?load():setTimeout(go,150); go(); }; document.head.append(s); }
})();
