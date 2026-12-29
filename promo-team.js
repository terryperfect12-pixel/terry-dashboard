// โปรที่สร้างเองให้ทั้งทีมเห็นชุดเดียวกัน (promo-board.html / promo-catalog.html)
//  เครื่องที่เชื่อม Google ไว้ใน Coupon Plan = เครื่องหลัก: เซฟแล้วส่งขึ้นชีตเอง
//  เครื่องอื่น: เปิดหน้าแล้วเห็นโปรของเครื่องหลัก + โปรที่สร้างเองในเครื่องนั้น (เก็บแยก ไม่ทับกัน ไม่ส่งขึ้น)
//  ที่อยู่ด้านล่างอ่านได้อย่างเดียว การส่งขึ้นต้องใช้รหัสลับที่อยู่ในเครื่องหลัก ห้ามใส่รหัสในไฟล์นี้
window.PromoTeam=(()=>{
  const VIEW='https://script.google.com/macros/s/AKfycbyiTxyuloIFu12QgjBBP8ZsmFWzfIm6tgm2annlWuF-uTn8PhlWl6pMJ6EuA-27YDGn/exec';
  const q=(new URLSearchParams(location.search).get('brand')||'').toLowerCase();
  const SUF=/promo-catalog/.test(location.pathname)?(q==='gala'?'_gala':'_benutra'):'', DOC='promo'+SUF, SUM='promoTeamSum';
  const LISTS={promoCustom:'uid',promoCamps:'k'}, KEYS=['promoCustom','promoCamps','promoImgTerry','promoGroups','promoAssign','promoHidden','promoPickStatus'];
  const base=k=>KEYS.find(b=>b+SUF===k), get0=Storage.prototype.getItem, set0=Storage.prototype.setItem;
  const raw=k=>get0.call(localStorage,k), J=(s,d)=>{ try{ const v=JSON.parse(s); return v&&typeof v==='object'?v:d; }catch{ return d; } };
  const conf=J(raw('couponPlan:mail'),{}), owner=!!(conf.url&&conf.key);
  const call=async(url,b)=>{ const r=await (await fetch(url,{method:'POST',body:JSON.stringify(b)})).json(); if(!r.ok)throw new Error(r.error||'x'); return r; };
  const hm=t=>{ const d=new Date(t); return isNaN(d)?'':d.toLocaleString('th-TH',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}); };
  const note=()=>{ const e=document.getElementById('ptNote'); if(e)e.textContent=text(); };
  let T=null, AT='', state='', booted=false;   // T = ชุดของทีมที่หน้านี้ใช้อยู่ { key: ค่า }

  // ---- เครื่องหลัก: ส่งขึ้นเมื่อมีการเปลี่ยน ----
  let timer=0, busy=false;
  const pack=sf=>{ const o={}; for(const k of KEYS){ const v=J(raw(k+sf),null); if(v)o[k]=v; } return JSON.stringify(o); };
  const sum=s=>{ let h=5381; for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0; return s.length+'.'+h; };
  async function push(){ if(busy)return later(3000); busy=true; let bad=false, again=false;   // ส่งครบทุกแบรนด์ เฉพาะที่เปลี่ยน
    for(const sf of [SUF,...['','_benutra','_gala'].filter(x=>x!==SUF)]){ const s=pack(sf), h=sum(s), old=J(raw(SUM+sf),{});
      if(s==='{}'&&!old.h)continue;
      if(old.h===h){ if(sf===SUF){ AT=old.at; state='ok'; } continue; }
      if(sf===SUF){ state='busy'; note(); }
      try{ const r=await call(conf.url,{k:conf.key,a:'put',doc:'promo'+sf,data:s}); try{ set0.call(localStorage,SUM+sf,JSON.stringify({h,at:r.at})); }catch{} if(sf===SUF){ AT=r.at; state='ok'; } if(sum(pack(sf))!==h)again=true; }
      catch{ if(sf===SUF)state='bad'; bad=true; } }
    busy=false; note(); if(bad)later(30000); else if(again)later(3000); }
  const later=ms=>{ clearTimeout(timer); timer=setTimeout(push,ms); };

  // ---- เครื่องอื่น: รวมชุดของทีมกับของเครื่องนี้ ----
  const merge=(b,local)=>{ const t=T[b];
    if(LISTS[b]){ const id=LISTS[b], a=Array.isArray(t)?t:[], has=new Set(a.map(x=>x[id])); return [...a,...(Array.isArray(local)?local:[]).filter(x=>x&&!has.has(x[id]))]; }
    const o={...(t||{}),...(local&&!Array.isArray(local)?local:{})}; for(const k in o)if(o[k]===null)delete o[k]; return o; };
  const diff=(b,now)=>{ const t=T[b];
    if(LISTS[b]){ const id=LISTS[b], has=new Set((Array.isArray(t)?t:[]).map(x=>x[id])); return now.filter(x=>!has.has(x[id])); }
    const o={}; for(const k in now)if(JSON.stringify(now[k])!==JSON.stringify(t&&t[k]))o[k]=now[k]; for(const k in t||{})if(!(k in now))o[k]=null; return o; };
  if(owner) Storage.prototype.setItem=function(k,v){ set0.call(this,k,v); if(this===localStorage&&base(k))later(3000); };
  else{
    Storage.prototype.getItem=function(k){ const b=T&&this===localStorage&&base(k); return b?JSON.stringify(merge(b,J(raw(k),null))):get0.call(this,k); };
    Storage.prototype.setItem=function(k,v){ const b=T&&this===localStorage&&base(k); set0.call(this,k,b?JSON.stringify(diff(b,J(v,LISTS[b]?[]:{}))):v); };
  }
  const CK='promo-team/'+DOC, box=async()=>{ try{ return await caches.open('promo-team'); }catch{ return null; } };
  async function pull(){ const r=await call(VIEW,{a:'get',doc:DOC,at:AT}); if(r.same)return null; const d=JSON.parse(r.data);
    const c=await box(); if(c)c.put(CK,new Response(JSON.stringify({at:r.at,d}))).catch(()=>{}); return {at:r.at,d}; }
  const use=x=>{ T=x.d; AT=x.at; state='ok'; };
  // แผนใหม่มาระหว่างเปิดหน้าอยู่: วาดใหม่เฉพาะตอนที่ไม่ได้กำลังกรอกอะไรค้าง
  let wait=null;
  const idle=()=>!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'')&&![...document.querySelectorAll('#composer,#picker')].some(e=>e.offsetParent||e.getClientRects().length)&&!PENDING;
  function apply(){ if(!wait||!booted||!idle())return; use(wait); wait=null;
    loadImg(); loadPST(); loadPHID(); loadCustom(); loadGroups(); loadAssign(); loadCamps();
    CUSTOM.forEach(c=>{ if(!c.month)c.month=SHEET_MONTH; }); if(typeof refreshSavedImgs==='function')refreshSavedImgs();
    ITEMS=ITEMS.filter(i=>!i.custom).concat(CUSTOM); if(!allCamps().some(c=>c.k===SEL))SEL='AWO';
    renderMonthSel(); renderChips(); rerender(); updateCount(); updateHiddenBtn(); }
  async function refresh(){ if(document.hidden)return; try{ const x=await pull(); if(x)wait=x; if(state==='bad')state='ok'; }catch(e){ if(!T)state=e.message==='doc'?'':'bad'; note(); } apply(); }

  // เรียกก่อนอ่านของในเครื่อง: มีของที่จำไว้ใช้ก่อนเลย ไม่มีก็รอไม่เกิน 12 วินาที
  async function ready(){
    if(owner){ later(500); return; }
    try{ const c=await box(), m=c&&await c.match(CK); if(m)use(await m.json()); }catch{}
    const first=pull().then(x=>{ if(x){ if(booted)wait=x; else use(x); } },e=>{ if(!T)state=e.message==='doc'?'':'bad'; });
    if(!T)await Promise.race([first,new Promise(r=>setTimeout(r,12000))]);
    first.then(()=>{ note(); apply(); });
    setInterval(refresh,60000); setInterval(apply,3000); document.addEventListener('visibilitychange',refresh);
  }
  const mine=uid=>!(T&&Array.isArray(T.promoCustom)&&T.promoCustom.some(x=>x.uid===uid));
  const text=()=>owner?(state==='ok'?'ทีมเห็นชุดนี้แล้ว · ส่งล่าสุด '+hm(AT):state==='bad'?'เก็บในเครื่องนี้แล้ว ยังส่งให้ทีมไม่ได้ ระบบลองใหม่ให้':'กำลังส่งให้ทีม…')
    :T?'โปรของทีม · อัปเดต '+hm(AT)+(CUSTOM.some(c=>mine(c.uid))?' · โปรที่คุณสร้างเองเห็นเฉพาะเครื่องนี้':''):state==='bad'?'เก็บเฉพาะเครื่องนี้ · ดึงโปรของทีมไม่ได้ ลองรีเฟรช':'เก็บเฉพาะเครื่องนี้';
  return { ready, text, mine, booted(){ booted=true; note(); apply(); } };
})();
