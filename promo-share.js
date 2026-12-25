/* หน้าโปรสำหรับส่งต่อ: ใช้ร่วมกันระหว่างบอร์ด (ไฟล์ดาวน์โหลด) และ promo-view.html (ลิงก์แชร์)
   model = {title, live, set, its:[{set,n,f,p,start,end,cover,parts:[{name,qty,img}]}]} */
window.PromoShare=(()=>{
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=v=>v>0?v.toLocaleString('th-TH'):'—';
  const dmy=s=>s?s.split('-').reverse().join('.'):'';
  const span=(a,b)=>a&&b?(a===b?'เฉพาะวันที่ '+dmy(b):dmy(a)+' – '+dmy(b)):(b?'ถึงวันที่ '+dmy(b):(a?'เริ่มวันที่ '+dmy(a):''));
  // same dates on every item -> one line at the top; otherwise the top shows the overall span and every card its own dates
  function dates(its){ const mixed=its.some(x=>x.start!==its[0].start||x.end!==its[0].end),
      S0=mixed?(its.every(x=>x.start)?its.map(x=>x.start).sort()[0]:''):its[0].start, E0=mixed?(its.every(x=>x.end)?its.map(x=>x.end).sort().pop():''):its[0].end;
    return { mixed, S0, E0, range:mixed&&!(S0&&E0)?'':span(S0,E0) }; }
  const useCombo=x=>!x.cover&&x.parts.some(p=>p.img);
  const images=its=>{ const want=new Set(); its.forEach(x=>{ if(x.cover)want.add(x.cover); else x.parts.slice(0,4).forEach(p=>p.img&&want.add(p.img)); }); return [...want]; };
  /* Cards are written as finished markup, so previews that do not run scripts still show everything. src(url) = picture to use */
  function render(m,tpl,src=u=>u){
    const {title,its}=m, {mixed,S0,E0,range}=dates(its);
    const pct=x=>x.f>x.p&&x.p>0?Math.round((1-x.p/x.f)*100):0;
    const off=x=>pct(x)?`<span class="off">-${pct(x)}%</span>`:'';
    const pic=x=>{ if(useCombo(x)){ const ps=x.parts.slice(0,4); return `<div class="ph combo">${ps.map((p,i)=>`<div class="cell${ps.length%2&&i===ps.length-1?' wide':''}">${p.img?`<img src="${esc(src(p.img))}" alt="${esc(p.name)}">`:esc(p.name)}<em>×${p.qty||1}</em></div>`).join('')}${off(x)}</div>`; }
      return `<div class="ph">${x.cover?`<img src="${esc(src(x.cover))}" alt="${esc(x.n)}">`:'<div class="noimg">terry</div>'}${off(x)}</div>`; };
    const card=x=>`<article class="card">${pic(x)}<div class="bd"><h3>${esc(x.n)}</h3>${x.parts.length>1&&!m.set?`<p class="in-set">ในเซ็ต: ${x.parts.map(p=>esc(p.name)+' ×'+(p.qty||1)).join(', ')}</p>`:''}<div class="pr"><b>${fmt(x.p)}<small>บาท</small></b>${x.f>x.p?`<s aria-label="ราคาเต็ม">${fmt(x.f)}</s>`:''}</div>${x.f>x.p?`<p class="save">ประหยัด ${fmt(x.f-x.p)} บาท</p>`:''}${mixed?`<p class="dt" data-s="${esc(x.start)}" data-e="${esc(x.end)}"><b>${esc(span(x.start,x.end)||'ไม่ได้ระบุวันที่')}</b><span hidden></span></p>`:''}</div></article>`;
    const cols=n=>n<=5?n:n===6||n===9?3:n===10?5:4;   // avoid leaving one card alone on the last row
    const byPrice=(a,b)=>((+a.p||0)-(+b.p||0))||((+a.f||0)-(+b.f||0))||String(a.n).localeCompare(String(b.n),'th');  // ถูก→แพง ในแต่ละกลุ่ม
    const secs=[{t:'สินค้าเดี่ยว',l:its.filter(x=>!x.set).sort(byPrice)},{t:'สินค้าเซ็ต / คู่',l:its.filter(x=>x.set).sort(byPrice)}].filter(s=>s.l.length);
    const map={ TITLE:esc(title),
      WHEN:(!mixed&&(S0||E0)?'<span class="chip" id="left" hidden></span>':'')+(m.live?'<span class="chip live">เฉพาะในไลฟ์</span>':'')+(range?`<span>ราคาพิเศษ ${esc(range)}</span>`:'')+(mixed?'<span>แต่ละรายการใช้ได้คนละช่วง ดูวันที่ใต้ราคา</span>':''),
      SHELF:secs.map(s=>`<section><h2>${s.t}</h2><div class="grid c${cols(s.l.length)}">${s.l.map(card).join('')}</div></section>`).join(''),
      NOTE:esc(title+(range?' · '+range:'')+(mixed?' · วันที่ใช้ได้ตามที่ระบุในแต่ละรายการ':'')+(m.live?' · เฉพาะในไลฟ์':'')+' · ราคาที่ขีดฆ่าคือราคาปกติ'),
      DATA:JSON.stringify({start:S0,end:E0}).replace(/</g,'\\u003c') };
    return tpl.replace(/\{\{(\w+)\}\}/g,(a,k)=>k in map?map[k]:a); }

  // ---- ลิงก์แชร์: ข้อมูลทั้งหมดอยู่หลัง # ในลิงก์ (ย่อแล้ว) รูปใช้ลิงก์จากชีต ไม่ฝังไฟล์ ----
  const web=u=>/^https:\/\//.test(u||'')?u:'';
  const pipe=async(bytes,s)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(s)).arrayBuffer());
  async function encode(m){ const a=[m.title,m.live?1:0,m.set?1:0,m.its.map(x=>[x.n,x.f,x.p,x.set?1:0,x.start||'',x.end||'',web(x.cover),x.parts.map(p=>[p.name,p.qty||1,x.cover?'':web(p.img)])])];
    const b=await pipe(new TextEncoder().encode(JSON.stringify(a)),new CompressionStream('deflate-raw'));
    let s=''; b.forEach(c=>s+=String.fromCharCode(c)); return '1'+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
  async function decode(h){ if(h[0]!=='1') throw new Error('version');
    const raw=atob(h.slice(1).replace(/-/g,'+').replace(/_/g,'/')), b=await pipe(Uint8Array.from(raw,c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'));
    const day=s=>/^\d{4}-\d\d-\d\d$/.test(s)?s:'', [title,live,set,its]=JSON.parse(new TextDecoder().decode(b));
    if(!its.length) throw new Error('empty');
    return { title:String(title), live:!!live, set:!!set, its:its.map(x=>({n:String(x[0]),f:+x[1]||0,p:+x[2]||0,set:!!x[3],start:day(x[4]),end:day(x[5]),cover:web(x[6]),parts:x[7].map(p=>({name:String(p[0]),qty:+p[1]||1,img:web(p[2])}))})) }; }
  return { render, images, dates, encode, decode };
})();
