/* หน้าโปรสำหรับส่งต่อ: ใช้ร่วมกันระหว่างบอร์ด (ไฟล์ดาวน์โหลด) และ promo-view.html (ลิงก์แชร์)
   model = {title, camp, month:'2027-01' (ใช้เมื่อไม่ได้ใส่วันที่), live, set, its:[{set,n,f,p,start,end,cover,parts:[{name,qty,img}]}]} */
window.PromoShare=(()=>{
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=v=>v>0?v.toLocaleString('th-TH'):'—';
  const MS=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'], ML=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
  const day=(s,part=3)=>{ const [y,m,d]=s.split('-').map(Number); return [d,MS[m-1],y].slice(0,part).join(' '); };   // 4 ม.ค. 2027
  const span=(a,b)=>a&&b?(a===b?'เฉพาะ '+day(b):day(a,a.slice(0,7)===b.slice(0,7)?1:a.slice(0,4)===b.slice(0,4)?2:3)+' – '+day(b)):(b?'ถึง '+day(b):(a?'เริ่ม '+day(a):''));
  const mon=k=>{ const [y,m]=k.split('-').map(Number); return ML[m-1]+' '+y; };
  // เดือนของโปร: จากวันแรกถึงวันสุดท้ายที่มี ถ้าไม่ได้ใส่วันที่เลยใช้เดือนที่เปิดอยู่บนบอร์ด
  function months(m){ const all=m.its.flatMap(x=>[x.start,x.end]).filter(Boolean).map(x=>x.slice(0,7)).sort(); if(!all.length) return m.month?mon(m.month):'';
    const a=all[0], b=all[all.length-1]; return a===b?mon(a):a.slice(0,4)===b.slice(0,4)?mon(a).replace(/ \d+$/,'')+' – '+mon(b):mon(a)+' – '+mon(b); }
  // same dates on every item -> one line at the top; otherwise the top shows the overall span and every card its own dates
  function dates(its){ const mixed=its.some(x=>x.start!==its[0].start||x.end!==its[0].end),
      S0=mixed?(its.every(x=>x.start)?its.map(x=>x.start).sort()[0]:''):its[0].start, E0=mixed?(its.every(x=>x.end)?its.map(x=>x.end).sort().pop():''):its[0].end;
    return { mixed, S0, E0, range:mixed&&!(S0&&E0)?'':span(S0,E0) }; }
  const useCombo=x=>!x.cover&&x.parts.some(p=>p.img);
  const images=its=>{ const want=new Set(); its.forEach(x=>{ if(x.cover)want.add(x.cover); else x.parts.slice(0,4).forEach(p=>p.img&&want.add(p.img)); }); return [...want]; };
  /* Cards are written as finished markup, so previews that do not run scripts still show everything. src(url) = picture to use */
  const pct=x=>x.f>x.p&&x.p>0?Math.round((1-x.p/x.f)*100):0;
  const byPrice=(a,b)=>((+a.p||0)-(+b.p||0))||((+a.f||0)-(+b.f||0))||String(a.n).localeCompare(String(b.n),'th');  // ถูก→แพง ในแต่ละกลุ่ม
  const groups=its=>[{t:'สินค้าเดี่ยว',l:its.filter(x=>!x.set).sort(byPrice)},{t:'สินค้าเซ็ต / คู่',l:its.filter(x=>x.set).sort(byPrice)}].filter(s=>s.l.length);
  // different dates: how many items run in each period -> [[text, count]]
  function periods(its){ const per=new Map(); its.forEach(x=>{ const k=span(x.start,x.end)||'ไม่ได้ระบุวันที่', o=per.get(k)||{n:0,s:x.start||'9'}; o.n++; per.set(k,o); });
    return per.size>1&&per.size<=6?[...per].sort((a,b)=>a[1].s<b[1].s?-1:1).map(([k,o])=>[k,o.n]):[]; }
  function render(m,tpl,src=u=>u){
    const {title,its}=m, {mixed,S0,E0,range}=dates(its);
    const off=x=>pct(x)?`<span class="off">-${pct(x)}%</span>`:'';
    const pic=x=>{ if(useCombo(x)){ const ps=x.parts.slice(0,4); return `<div class="ph combo">${ps.map((p,i)=>`<div class="cell${ps.length%2&&i===ps.length-1?' wide':''}">${p.img?`<img src="${esc(src(p.img))}" alt="${esc(p.name)}">`:esc(p.name)}<em>×${p.qty||1}</em></div>`).join('')}${off(x)}</div>`; }
      return `<div class="ph">${x.cover?`<img src="${esc(src(x.cover))}" alt="${esc(x.n)}">`:'<div class="noimg">terry</div>'}${off(x)}</div>`; };
    const card=x=>`<article class="card">${pic(x)}<div class="bd"><h3>${esc(x.n)}</h3>${x.parts.length>1&&!m.set?`<p class="in-set">ในเซ็ต: ${x.parts.map(p=>esc(p.name)+' ×'+(p.qty||1)).join(', ')}</p>`:''}<div class="pr"><b>${fmt(x.p)}<small>บาท</small></b>${x.f>x.p?`<s aria-label="ราคาเต็ม">${fmt(x.f)}</s>`:''}</div>${x.f>x.p?`<p class="save">ประหยัด ${fmt(x.f-x.p)} บาท</p>`:''}${mixed?`<p class="dt" data-s="${esc(x.start)}" data-e="${esc(x.end)}"><b>${esc(span(x.start,x.end)||'ไม่ได้ระบุวันที่')}</b><span hidden></span></p>`:''}</div></article>`;
    const cols=n=>n<=5?n:n%5===1?6:5;   // avoid leaving one card alone on the last row
    const cell=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'';
    const per=mixed?periods(its):[];
    const secs=groups(its);
    const map={ TITLE:esc(title),
      WHEN:'<dl class="bar">'+cell('โปร',(m.camp?esc(m.camp):'')+(m.live?' <span class="chip live">เฉพาะในไลฟ์</span>':''))+cell('เดือน',esc(months(m)))+cell('ช่วงเวลา',(range?esc(range):mixed?'ดูวันที่ใต้ราคา':'')+(!mixed&&(S0||E0)?' <span class="chip" id="left" hidden></span>':''))+'</dl>'
        +(per.length?`<p class="per">${per.map(([k,n])=>`<span><b>${esc(k)}</b> ${n} รายการ</span>`).join('')}</p>`:''),
      SHELF:secs.map(s=>`<section><h2>${s.t}</h2><div class="grid c${cols(s.l.length)}">${s.l.map(card).join('')}</div></section>`).join(''),
      NOTE:esc(title+(range?' · '+range:'')+(mixed?' · วันที่ใช้ได้ตามที่ระบุในแต่ละรายการ':'')+(m.live?' · เฉพาะในไลฟ์':'')+' · ราคาที่ขีดฆ่าคือราคาปกติ'),
      DATA:JSON.stringify({start:S0,end:E0}).replace(/</g,'\\u003c') };
    return tpl.replace(/\{\{(\w+)\}\}/g,(a,k)=>k in map?map[k]:a); }

  // ---- รูปภาพสำหรับส่งในแชท: วาดลง canvas กว้าง 1080 · เกิน 12 รายการแบ่งเป็นหลายรูป · pic(url) = รูปที่โหลดแล้ว หรือ null ----
  const FONT='Montserrat,Anuphan,Sarabun,sans-serif', C={bg:'#ffffff',paper:'#F7F3EC',ink:'#222222',mute:'#58595B',soft:'#747472',line:'#e7e0d4',acc:'#AA694D'};
  function picture(m,logo,pic){
    const W=1080,P=48,G=20,{mixed,range}=dates(m.its),N=m.its.length,cols=N===1?1:N===2||N===4?2:3,cw=(W-P*2-G*(cols-1))/cols,z=cols===3?1:cols===2?1.25:1.7,pad=18*z;
    const size=Math.ceil(Math.ceil(N/Math.ceil(N/12))/3)*3, pages=[]; let cur=[],n=0;
    groups(m.its).forEach(s=>{ let l=s.l; while(l.length){ const k=Math.min(l.length,size-n); cur.push({t:s.t,l:l.slice(0,k)}); l=l.slice(k); n+=k; if(n===size){ pages.push(cur); cur=[]; n=0; } } }); if(cur.length) pages.push(cur);
    const seg=typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter('th',{granularity:'word'}):null, words=t=>seg?[...seg.segment(t)].map(x=>x.segment):t.split(/(?<= )/);
    const bar=[['โปร',m.camp||'',m.live],['เดือน',months(m)],['ช่วงเวลา',range||(mixed?'ดูวันที่ใต้ราคา':'')]].filter(b=>b[1]||b[2]), per=mixed?periods(m.its):[];
    // draw(x) runs twice: first to measure the height, then for real
    const paint=(secs,i,H)=>{ const cv=document.createElement('canvas'); cv.width=W; cv.height=H||10; const x=cv.getContext('2d'); let y=0;
      const f=(w,s)=>x.font=`${w} ${s}px ${FONT}`, wide=t=>x.measureText(t).width;
      const text=(t,l,b,c,al='left')=>{ x.fillStyle=c; x.textAlign=al; x.fillText(t,l,b); };
      const box=(l,t,w,h,r,fill,line)=>{ x.beginPath(); x.roundRect(l,t,w,h,r); if(fill){ x.fillStyle=fill; x.fill(); } if(line){ x.strokeStyle=line; x.lineWidth=2; x.stroke(); } };
      const wrap=(t,w,max)=>{ const out=['']; for(const k of words(t)){ const q=out[out.length-1]+k; if(wide(q.trimEnd())<=w||!out[out.length-1]) out[out.length-1]=q; else out.push(k.trimStart()); }
        if(out.length>max){ out.length=max; let e=out[max-1]; while(e&&wide(e+'…')>w) e=e.slice(0,-1); out[max-1]=e+'…'; } return out.map(s=>s.trimEnd()); };
      const cover=(im,l,t,w,h)=>{ const k=Math.max(w/im.width,h/im.height), sw=w/k, sh=h/k; x.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,l,t,w,h); };
      x.fillStyle=C.bg; x.fillRect(0,0,W,cv.height);
      // หัวหน้า: วัดก่อนแล้วค่อยลงพื้นครีม
      f(700,60); const tl=wrap(m.title,W-P*2,2); let hh=P+44+tl.length*70+18+(bar.length?96:0); let px=P, rows=per.length?1:0; f(600,22); per.forEach(([k,c])=>{ const w=wide(k+'  '+c+' รายการ')+36; if(px+w>W-P&&px>P){ rows++; px=P; } px+=w+10; }); hh+=rows*54+(rows?8:0)+34;
      x.fillStyle=C.paper; x.fillRect(0,0,W,hh); y=P;
      if(logo){ x.globalCompositeOperation='multiply'; x.drawImage(logo,P,y,44*logo.width/logo.height,44); x.globalCompositeOperation='source-over'; } y+=44;
      f(700,60); tl.forEach(t=>{ y+=70; text(t,P,y-8,C.ink); }); y+=18;
      if(bar.length){ const live='เฉพาะในไลฟ์'; let fs=30; const ws=()=>bar.map(b=>{ f(700,fs); let w=wide(b[1]); if(b[2]){ f(600,20); w+=(b[1]?14:0)+wide(live)+26; } f(400,20); return Math.max(w,wide(b[0]))+48; }); let w=ws(); while(w.reduce((a,b)=>a+b,0)>W-P*2&&fs>20){ fs--; w=ws(); }
        let l=P; box(P,y,w.reduce((a,b)=>a+b,0),96,18,C.bg,C.line);
        bar.forEach((b,j)=>{ if(j){ x.fillStyle=C.line; x.fillRect(l-1,y,2,96); } f(400,20); text(b[0],l+24,y+34,C.mute); f(700,fs); text(b[1],l+24,y+72,C.ink); if(b[2]){ const q=l+24+(b[1]?wide(b[1])+14:0); f(600,20); box(q,y+48,wide(live)+26,32,16,'#c62828'); text(live,q+13,y+71,'#fff'); } l+=w[j]; }); y+=96; }
      if(rows){ y+=16; let l=P; per.forEach(([k,c])=>{ f(600,22); const w=wide(k+'  '+c+' รายการ')+36; if(l+w>W-P&&l>P){ l=P; y+=54; } box(l,y,w,42,21,null,C.line); text(k,l+18,y+29,C.ink); const kw=wide(k+'  '); f(400,22); text(c+' รายการ',l+18+kw,y+29,C.mute); l+=w+10; }); }
      y=hh;
      // การ์ดสินค้า
      const card=(it,l,t,h,real)=>{ const inn=cw-pad*2; let b=t+cw+pad;
        if(real){ box(l,t,cw,h,20,C.bg); x.save(); x.beginPath(); x.roundRect(l,t,cw,h,20); x.clip();
          if(useCombo(it)){ const ps=it.parts.slice(0,4), q=ps.length>1?cw/2:cw; ps.forEach((p,j)=>{ const last=ps.length%2&&j===ps.length-1&&ps.length>1, r=Math.floor(j/2), hh2=ps.length>2||ps.length===1?q:cw, ww=last?cw:q, L=l+(last?0:(j%2)*q), T=t+r*q, im=p.img&&pic(p.img); if(im) cover(im,L,T,ww,hh2); else { x.fillStyle=C.paper; x.fillRect(L,T,ww,hh2); } const e='×'+(p.qty||1); f(700,18*z); const ew=wide(e)+18*z; box(L+ww-ew-8,T+hh2-36*z,ew,28*z,14*z,C.ink); text(e,L+ww-ew/2-8,T+hh2-16*z,'#fff','center'); }); }
          else { const im=it.cover&&pic(it.cover); if(im) cover(im,l,t,cw,cw); else { x.fillStyle=C.paper; x.fillRect(l,t,cw,cw); f(600,30*z); text('terry',l+cw/2,t+cw/2,C.soft,'center'); } }
          if(pct(it)){ const o='-'+pct(it)+'%'; f(700,24*z); const ow=wide(o)+28*z; box(l,t+cw-44*z,ow,44*z,[0,16,0,0],C.acc); text(o,l+14*z,t+cw-14*z,'#fff'); } x.restore(); box(l,t,cw,h,20,null,C.line); }
        f(600,25*z); wrap(it.n,inn,3).forEach(s=>{ b+=33*z; if(real) text(s,l+pad,b-7*z,C.ink); });
        if(it.parts.length>1&&!m.set){ f(400,19*z); wrap('ในเซ็ต: '+it.parts.map(p=>p.name+' ×'+(p.qty||1)).join(', '),inn,3).forEach(s=>{ b+=26*z; if(real) text(s,l+pad,b-5*z,C.mute); }); }
        const tail=(62+(it.f>it.p?30:0)+(mixed?52:0))*z+pad*.7, end=b+tail; if(!real) return end-t;
        b=t+h-tail; b+=52*z; f(700,48*z); let q=l+pad, s=fmt(it.p); text(s,q,b,C.acc); q+=wide(s)+7*z; f(600,20*z); text('บาท',q,b,C.acc); q+=wide('บาท')+12*z;
        if(it.f>it.p){ f(400,24*z); s=fmt(it.f); if(q+wide(s)<=l+cw-8){ text(s,q,b,C.soft); x.fillStyle=C.soft; x.fillRect(q-1,b-9*z,wide(s)+2,2*z); } b+=34*z; f(400,20*z); text('ประหยัด '+fmt(it.f-it.p)+' บาท',l+pad,b,C.mute); }
        if(mixed){ b+=20*z; x.fillStyle=C.line; x.fillRect(l+pad,b,inn,2); b+=30*z; let fs=21*z; s=span(it.start,it.end)||'ไม่ได้ระบุวันที่'; do f(600,fs--); while(wide(s)>inn&&fs>12); text(s,l+pad,b,C.ink); } };
      secs.forEach(s=>{ y+=66; f(700,34); text(s.t,P,y,C.ink); y+=22; for(let r=0;r<s.l.length;r+=cols){ const row=s.l.slice(r,r+cols), h=Math.max(...row.map(it=>card(it,0,0,0,false))); if(H) row.forEach((it,j)=>card(it,P+j*(cw+G),y,h,true)); y+=h+G; } });
      f(400,20); wrap('ราคาที่ขีดฆ่าคือราคาปกติ'+(pages.length>1?` · รูปที่ ${i+1} จาก ${pages.length}`:''),W-P*2,2).forEach(s=>{ y+=34; text(s,P,y,C.soft); }); y+=P*.8;
      return H?cv:Math.ceil(y); };
    return pages.map((p,i)=>paint(p,i,paint(p,i,0))); }

  // ---- ลิงก์แชร์: ข้อมูลทั้งหมดอยู่หลัง # ในลิงก์ (ย่อแล้ว) รูปใช้ลิงก์จากชีต ไม่ฝังไฟล์ ----
  const web=u=>/^https:\/\//.test(u||'')?u:'';
  const pipe=async(bytes,s)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(s)).arrayBuffer());
  async function encodeLong(m){ const a=[m.title,m.live?1:0,m.set?1:0,m.its.map(x=>[x.n,x.f,x.p,x.set?1:0,x.start||'',x.end||'',web(x.cover),x.parts.map(p=>[p.name,p.qty||1,x.cover?'':web(p.img)])]),m.camp||'',m.month||''];
    const b=await pipe(new TextEncoder().encode(JSON.stringify(a)),new CompressionStream('deflate-raw'));
    let s=''; b.forEach(c=>s+=String.fromCharCode(c)); return '1'+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
  /* ลิงก์สั้น (ขึ้นต้นด้วย 2): สินค้าที่อยู่ใน promo-dict.json ใช้แค่เลขรหัส + ราคา + วันที่ · สินค้าใหม่ที่ยังไม่มีในสมุดจะเขียนเต็ม ลิงก์ยาวขึ้นแต่ยังใช้ได้
     promo-dict.json = {s:[ข้อความ/ลิงก์รูป], r:[[ชื่อ,ราคาเต็ม,เป็นเซ็ต,รูป,[[ชื่อ,จำนวน,รูป]]]]} เพิ่มต่อท้ายได้อย่างเดียว ห้ามลบหรือสลับลำดับ ไม่งั้นลิงก์เก่าจะชี้ผิดตัว */
  const dict=async()=>{ const r=await fetch('promo-dict.json',{cache:'no-cache'}); if(!r.ok) throw new Error('dict'); return r.json(); };
  const slim=x=>[x.n,+x.f||0,x.set?1:0,web(x.cover),x.parts.map(p=>[p.name,+p.qty||1,x.cover?'':web(p.img)])];
  const D0=Date.UTC(2026,0,1), toDay=s=>s?Math.round((Date.parse(s+'T00:00:00Z')-D0)/864e5)+1:0, fromDay=n=>n?new Date(D0+(n-1)*864e5).toISOString().slice(0,10):'';
  const sum=b=>{ let a=1,c=0; for(const x of b){ a=(a+x)%251; c=(c+a)%251; } return [a,c]; };
  const cut=u=>{ const k=/^(.*\/)([0-9a-f]{32})(~.*)$/.exec(u); return k&&k.slice(1); }, times=s=>{ const k=/^(.*) ×(\d+)$/.exec(s); return k&&[k[1],+k[2]]; };
  function pack(m,d){ const o=[], S=new Map(d.s.map((x,i)=>[x,i])), R=new Map(d.r.map((r,i)=>[JSON.stringify([d.s[r[0]],r[1],r[2],d.s[r[3]],r[4].map(p=>[d.s[p[0]],p[1],d.s[p[2]]])]),i]));
    const num=n=>{ do{ o.push(n%128+(n>127?128:0)); n=Math.floor(n/128); }while(n); }, money=v=>num(Number.isInteger(v)?v*2:Math.round(v*100)*2+1);
    const str=s=>{ s=String(s||''); if(S.has(s)) return num(S.get(s)+4); const u=cut(s), t=times(s);
      if(u&&S.has(u[0])&&S.has(u[2])){ num(1); num(S.get(u[0])); num(S.get(u[2])); for(let i=0;i<32;i+=2) o.push(parseInt(u[1].substr(i,2),16)); return; }
      if(t&&S.has(t[0])){ num(2); num(S.get(t[0])); num(t[1]); return; }
      const j=s.split(' + '); if(j.length>1){ num(3); num(j.length); j.forEach(str); return; }
      const b=new TextEncoder().encode(s); num(0); num(b.length); b.forEach(c=>o.push(c)); };
    const by=new Map(); m.its.forEach(x=>{ const k=(x.start||'')+'|'+(x.end||''); by.has(k)?by.get(k).push(x):by.set(k,[x]); });
    num((m.live?1:0)+(m.set?2:0)); str(m.title); str(m.camp); num(m.month?(+m.month.slice(0,4)-2026)*12+ +m.month.slice(5):0); num(by.size);
    by.forEach((l,k)=>{ const [a,b]=k.split('|'); num(toDay(a)); num(toDay(b)); num(l.length); l.forEach(x=>{ const q=slim(x), i=R.get(JSON.stringify(q));
      if(i!==undefined) num(i+1); else { num(0); str(q[0]); money(q[1]); num(q[2]); str(q[3]); num(q[4].length); q[4].forEach(p=>{ str(p[0]); num(p[1]); str(p[2]); }); } money(+x.p||0); }); });
    return Uint8Array.from([...sum(o),...o]); }
  function unpack(b,d){ const c=sum(b.subarray(2)); if(b.length<8||c[0]!==b[0]||c[1]!==b[1]) throw new Error('cut'); let i=2;
    const num=()=>{ let n=0,k=1,v; do{ if(i>=b.length) throw new Error('end'); v=b[i++]; n+=(v&127)*k; k*=128; }while(v>127); return n; }, money=()=>{ const n=num(); return n%2?(n-1)/200:n/2; };
    const at=n=>{ if(typeof d.s[n]!=='string') throw new Error('dict'); return d.s[n]; };
    const str=()=>{ const k=num(); if(k>3) return at(k-4); if(k===3) return Array.from({length:Math.min(num(),99)},str).join(' + '); if(k===2){ const t=at(num()); return t+' ×'+num(); }
      if(k===1){ const a=at(num()), z=at(num()), h=[...b.subarray(i,i+=16)].map(x=>x.toString(16).padStart(2,'0')).join(''); return a+h+z; } const n=num(); return new TextDecoder().decode(b.subarray(i,i+=n)); };
    const f=num(), title=str(), camp=str(), mo=num(), its=[]; for(let g=num();g>0;g--){ const start=fromDay(num()), end=fromDay(num()); for(let n=num();n>0;n--){ const k=num(); let q;
      if(k){ const r=d.r[k-1]; if(!r) throw new Error('dict'); q=[at(r[0]),r[1],r[2],at(r[3]),r[4].map(p=>[at(p[0]),p[1],at(p[2])])]; } else { q=[str(),money(),num(),str(),[]]; for(let j=num();j>0;j--) q[4].push([str(),num(),str()]); }
      its.push({ n:q[0], f:q[1], p:money(), set:!!q[2], start, end, cover:web(q[3]), parts:q[4].map(p=>({name:p[0],qty:p[1],img:web(p[2])})) }); } }
    if(!its.length) throw new Error('empty'); return { title, camp, month:mo?(2026+Math.floor((mo-1)/12))+'-'+String((mo-1)%12+1).padStart(2,'0'):'', live:!!(f&1), set:!!(f&2), its }; }
  const b64=b=>{ let s=''; b.forEach(c=>s+=String.fromCharCode(c)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
  async function encode(m){ try{ return '2'+b64(pack(m,await dict())); }catch(e){ console.warn('short link',e); return encodeLong(m); } }
  async function decode(h){ h=h.replace(/\s+/g,''); if(h[0]==='2') return unpack(Uint8Array.from(atob(h.slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),await dict());
    if(h[0]!=='1') throw new Error('version');
    const raw=atob(h.slice(1).replace(/-/g,'+').replace(/_/g,'/')), b=await pipe(Uint8Array.from(raw,c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'));
    const okDay=s=>/^\d{4}-\d\d-\d\d$/.test(s)?s:'', [title,live,set,its,camp,month]=JSON.parse(new TextDecoder().decode(b));
    if(!its.length) throw new Error('empty');
    return { title:String(title), camp:String(camp||''), month:/^\d{4}-\d\d$/.test(month)?month:'', live:!!live, set:!!set, its:its.map(x=>({n:String(x[0]),f:+x[1]||0,p:+x[2]||0,set:!!x[3],start:okDay(x[4]),end:okDay(x[5]),cover:web(x[6]),parts:x[7].map(p=>({name:String(p[0]),qty:+p[1]||1,img:web(p[2])}))})) }; }
  return { slim, render, picture, FONT, images, dates, encode, decode };
})();
