/* FAQ ของบอร์ดโปรโมชัน อยู่ในเมนูซ้าย กดแล้วเปิดเป็นหน้าต่าง (promo-board.html = Terry · promo-catalog.html = Benutra, Gala)
   หน้าตาและหัวข้อเหมือน FAQ ของเครื่องมืออื่น (src/faq) · แก้สูตรในบอร์ดแล้วต้องแก้ที่นี่ด้วย */
(()=>{
const at=document.getElementById('planNav')||document.getElementById('stageNav'); if(!at)return;
const terry=!/promo-catalog/.test(location.pathname), gala=/brand=gala/i.test(location.search), name=terry?'Terry':gala?'Gala':'Benutra';
const F={
  idea:'รวมราคาโปรของทุกแคมเปญไว้หน้าเดียว ให้ทีมเปิดดูได้ว่าสินค้าไหนขายเท่าไรในช่วงไหน แล้วสร้างโปรใหม่ต่อจากตรงนั้นได้เลย',
  how:terry?['ราคาโปรอ่านจากชีต ถ้าสินค้าเดียวกันมีหลายแถว ใช้แถวล่างสุดซึ่งเป็นรอบล่าสุด','แคมเปญมี AWO (ราคาปกติ), Double Day, Mid Month, Pay Day และ Flash Sale ในไลฟ์','ส่วนลด = ราคาเต็ม − ราคาโปร และ % = ส่วนลด ÷ ราคาเต็ม ถ้าไม่มีราคาเต็มจะเทียบกับราคา AWO','ราคารวมในตะกร้า = ราคาโปร × จำนวน ถ้าขายเป็นเซ็ตจะตั้งราคาเซ็ตเองได้','แผนโปร 2027 เตรียมชุดสินค้าของแต่ละเดือนไว้ให้หยิบใส่ตะกร้าได้ทันที']
    :['AWO คือราคาขายปลีกจากชีต','ราคาแคมเปญอื่นต้องตั้งเอง โดยเพิ่มสินค้าไปที่แคมเปญแล้วใส่ราคา เพราะชีตยังไม่มีราคาโปรของแบรนด์นี้','ส่วนลด = ราคาเต็ม − ราคาโปร และ % = ส่วนลด ÷ ราคาเต็ม','สินค้าชื่อเดียวกันที่มีหลายตัวเลือก รวมเป็นการ์ดเดียวให้อัตโนมัติ'],
  data:terry?[['ราคาโปรและของในเซ็ต','แท็บ Master Promotion Plan ในชีตโปรโมชันและงบของ Terry'],['รายการสินค้าและรูป','แท็บ Terry tiktok และ Terry Shopee สินค้าต้องมีในแท็บ Terry tiktok ถึงจะขึ้นบนบอร์ด'],['โปรที่ทีมสร้างเอง','เครื่องหลักส่งขึ้นชีตกลาง ทุกเครื่องจึงเห็นชุดเดียวกัน']]
    :[['สินค้าและราคาขายปลีก',`แท็บ Sku ${name} ในชีตของทีม`],['รูปสินค้า',`แท็บรูปของ ${name} ทั้ง TikTok และ Shopee จับคู่ด้วยชื่อสินค้า`],['โปรและราคาที่ทีมตั้งเอง','เครื่องหลักส่งขึ้นชีตกลาง ทุกเครื่องจึงเห็นชุดเดียวกัน']],
  fresh:terry?'ดึงจากชีตทุกครั้งที่เปิดหน้า หรือกดซิงก์จากชีต':'ดึงจากชีตทุกครั้งที่เปิดหน้า',
  care:[terry?'ราคาในชีตไม่ได้ระบุเดือน บอร์ดจึงแสดงเป็นของเดือนปัจจุบันเสมอ':'แคมเปญที่ยังว่าง แปลว่ายังไม่มีใครตั้งราคา ไม่ได้แปลว่าไม่มีโปร',
    'โปรที่สร้างจากเครื่องอื่นที่ไม่ใช่เครื่องหลัก เห็นเฉพาะเครื่องนั้น',
    ...(terry?['ตะกร้าและรายการที่ดาวน์โหลดไปแล้ว จำไว้เฉพาะเครื่องนี้']:[]),
    'สร้างโปรที่นี่ไม่ได้ไปเปลี่ยนราคาในร้านจริง ต้องตั้งใน Seller Center ด้วย',
    'ยังไม่หักค่าธรรมเนียมและต้นทุน จึงบอกไม่ได้ว่าโปรนั้นเหลือกำไรเท่าไร'],
};
const css=document.createElement('style'); css.textContent=`
dialog.faq *{box-sizing:border-box}dialog.faq>header button{border:0;color:inherit;font:inherit;font-size:20px;cursor:pointer}
dialog.faq{box-sizing:border-box;--l:color-mix(in srgb,currentColor 14%,transparent);width:min(680px,calc(100vw - 24px));max-width:none;max-height:min(84dvh,860px);margin:auto;padding:0;border:0;border-radius:24px;overflow:hidden;background:var(--surface);color:var(--ink);font-size:16px;line-height:1.6;text-align:left;box-shadow:0 30px 80px -20px #0008}
dialog.faq::backdrop{background:#0b0d1080}
dialog.faq>header{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 18px 12px 28px}
dialog.faq>header button{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:color-mix(in srgb,currentColor 7%,transparent)}dialog.faq>header button:hover{background:color-mix(in srgb,currentColor 14%,transparent)}
dialog.faq h2{margin:0;font-size:22px;line-height:1.3;font-weight:700}dialog.faq h3{margin:0 0 6px;font-size:17px;font-weight:600}dialog.faq p{margin:0}dialog.faq :is(p,li,dd){text-wrap:pretty}
dialog.faq[open]{display:flex;flex-direction:column}.faq-g{min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:0 28px 28px}.faq-g>div{padding:16px 0;border-top:1px solid var(--l)}.faq-g>div:last-child{padding-bottom:0}
dialog.faq :is(ol,ul){display:grid;gap:6px;margin:0;padding-left:22px}dialog.faq ol{list-style:decimal}dialog.faq ul{list-style:disc}dialog.faq li::marker{color:color-mix(in srgb,currentColor 65%,transparent)}
dialog.faq dl{display:grid;gap:10px;margin:0}dialog.faq dt{font-weight:600}dialog.faq dd{margin:0;opacity:.82}
@media(max-width:640px){dialog.faq{border-radius:20px;max-height:88dvh}.faq-g{padding:0 18px 22px}dialog.faq>header{padding:14px 12px 10px 18px}dialog.faq h2{font-size:20px}}
@media(prefers-reduced-motion:no-preference){dialog.faq{animation:faq-in .24s cubic-bezier(.2,.8,.2,1)}@keyframes faq-in{from{opacity:0;transform:translateY(12px)}}}
`; document.head.append(css);
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
const d=document.createElement('dialog'); d.className='faq'; d.setAttribute('aria-labelledby','faq-t');
d.innerHTML=`<header><h2 id="faq-t">FAQ เครื่องมือนี้คิดอย่างไร</h2><button type="button" aria-label="ปิด">✕</button></header><div class="faq-g">
<div><h3>แนวคิดคืออะไร</h3><p>${F.idea}</p></div>
<div><h3>คิดจากอะไร อย่างไร</h3><ol>${li(F.how)}</ol></div>
<div><h3>ใช้ข้อมูลส่วนไหนบ้าง</h3><dl>${F.data.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
<div><h3>ข้อมูลอัปเดตเมื่อไร</h3><p>${F.fresh}</p></div>
<div><h3>ตรงไหนที่ต้องระวัง</h3><ul>${li(F.care)}</ul></div></div>`;
d.onclick=e=>{ if(e.target===d||e.target.closest('header button'))d.close(); }; document.body.append(d);
at.insertAdjacentHTML('afterend','<button type="button" class="sitem" id="faqNav" aria-haspopup="dialog"><span class="semoji" style="font-weight:800">?</span>FAQ</button>');
document.getElementById('faqNav').onclick=()=>d.showModal();
})();
