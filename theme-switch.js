/* สวิตช์ธีมมืด/สว่าง — ใช้ร่วมกันทุกหน้า (แอป React + หน้า HTML เดี่ยว)
   - โหลดใน <head> แบบ sync → ตั้งธีมก่อนวาดหน้าจอ ไม่กะพริบ
   - ค่าเริ่มต้น = ตามเครื่อง · เมื่อกดสวิตช์แล้วจำไว้ใน localStorage.dash_theme
   - หน้าใน iframe / แท็บอื่นเปลี่ยนตามผ่าน storage event
   ใช้: <theme-switch></theme-switch>  (ปรับขนาดด้วย style="--h:44px") */
(function () {
  if (window.dashTheme) return
  var KEY = 'dash_theme', root = document.documentElement
  var mq = window.matchMedia('(prefers-color-scheme: dark)')
  var still = window.matchMedia('(prefers-reduced-motion: reduce)')
  var choice = null, cur = null, fadeT = 0
  function read() { try { var v = localStorage.getItem(KEY); return v === 'dark' || v === 'light' ? v : null } catch (e) { return choice } }
  function apply(fade) {
    var next = choice || (mq.matches ? 'dark' : 'light'), changed = next !== cur
    cur = next
    if (changed && fade && !still.matches && document.getElementsByTagName('*').length < 4000) {
      root.classList.add('theme-fade'); clearTimeout(fadeT)
      fadeT = setTimeout(function () { root.classList.remove('theme-fade') }, 480)
    }
    root.classList.toggle('dark', cur === 'dark')
    root.setAttribute('data-theme', cur)
    root.style.colorScheme = cur
    document.dispatchEvent(new CustomEvent('dashtheme', { detail: { theme: cur, choice: choice } }))
  }
  window.dashTheme = {
    get: function () { return cur },
    choice: function () { return choice },   // null = ยังไม่เคยเลือกเอง (ตามเครื่อง)
    set: function (t) { choice = t; try { localStorage.setItem(KEY, t) } catch (e) { } apply(true) }
  }
  choice = read(); apply(false)
  mq.addEventListener('change', function () { apply(true) })
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) { choice = read(); apply(true) } })
  var st = document.createElement('style')
  st.textContent = 'html.theme-fade body,html.theme-fade body *{transition:background-color .42s ease,border-color .42s ease!important}theme-switch{display:inline-block;flex:none;vertical-align:middle}'
  document.head.appendChild(st)

  /* ---------- ไอคอนจุดพิกเซล: พระจันทร์ ↔ พระอาทิตย์ ---------- */
  // 13×13 ช่อง · # = จุดเต็ม · + = จุดจาง
  var MOON = [
    '...........+.',
    '.............',
    '....#....+...',
    '..###...+#+..',
    '.####....+...',
    '.####.......+',
    '#####........',
    '######.......',
    '########..#..',
    '.#########...',
    '.#########...',
    '..#######....',
    '....###......']
  var SUN = [
    '......#......',
    '.+....#....+.',
    '..#.......#..',
    '....#####....',
    '...#######...',
    '...#######...',
    '##.#######.##',
    '...#######...',
    '...#######...',
    '....#####....',
    '..#.......#..',
    '.+....#....+.',
    '......#......']
  function cells(m) {
    var o = []
    m.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (r[x] !== '.') o.push([x - 6, y - 6, r[x] === '#' ? 1 : .5]) })
    return o
  }
  var SHAPE = { dark: cells(MOON), light: cells(SUN) }, INK = { dark: [255, 255, 255], light: [38, 38, 42] }
  var N = Math.max(SHAPE.dark.length, SHAPE.light.length)
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 }

  try { CSS.registerProperty({ name: '--tsw-a', syntax: '<angle>', inherits: true, initialValue: '225deg' }) } catch (e) { }

  var CSS_TXT = ':host{--h:36px}' +
    'button{all:unset;box-sizing:border-box;position:relative;display:block;width:calc(var(--h)*1.9);height:var(--h);border-radius:calc(var(--h)*.34);cursor:pointer;-webkit-tap-highlight-color:transparent;' +
      'transition:--tsw-a .7s cubic-bezier(.5,0,.2,1)}' +
    'button:focus-visible{outline:2px solid #7c8cff;outline-offset:3px}' +
    '.tr{position:absolute;inset:0;border-radius:inherit;overflow:hidden;background:linear-gradient(#dcdcde,#f4f4f5);box-shadow:inset 0 1px 3px rgba(0,0,0,.24),inset 0 0 0 1px rgba(0,0,0,.09)}' +
    '.tr::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(#020204,#0d0d12);box-shadow:inset 0 1px 4px #000,inset 0 0 0 1px rgba(255,255,255,.09);opacity:0;transition:opacity .5s}' +
    '.dk .tr::after{opacity:1}' +
    '.th{--s:calc(var(--h)*.88);position:absolute;top:calc(var(--h)*.06);left:calc(var(--h)*.06);width:var(--s);height:var(--s);border-radius:calc(var(--h)*.29);transform:translateX(calc(var(--h)*.9));transition:transform .6s cubic-bezier(.6,0,.2,1)}' +
    '.dk .th{transform:none}' +
    '.gl,.rg{position:absolute;border-radius:calc(var(--h)*.32);background:conic-gradient(from calc(var(--tsw-a) - 105deg),transparent 0,var(--c) 80deg,var(--c2) 105deg,var(--c) 130deg,transparent 210deg);--c:#ffa726;--c2:#ffd27a}' +
    '.dk .gl,.dk .rg{--c:#6f7dff;--c2:#dfe4ff}' +
    '.gl{inset:calc(var(--h)*-.07);filter:blur(calc(var(--h)*.15));opacity:.75}' +
    '.rg{inset:calc(var(--h)*-.045)}' +
    '.fc{position:absolute;inset:0;border-radius:inherit;overflow:hidden;background:linear-gradient(145deg,#fff,#ebebed);box-shadow:0 1px 4px rgba(0,0,0,.28)}' +
    '.fc::before{content:"";position:absolute;inset:0;background:linear-gradient(145deg,#3a3a44,#202027);opacity:0;transition:opacity .45s}' +
    '.dk .fc::before{opacity:1}' +
    '.fc::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(var(--tsw-a),transparent 52%,rgba(255,167,38,.8));transition:opacity .4s}' +
    '.dk .fc::after{background:linear-gradient(var(--tsw-a),transparent 58%,rgba(111,125,255,.5))}' +
    'canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1}' +
    'button:active .fc{transform:scale(.95)}.fc{transition:transform .15s}' +
    '@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important}}'

  class ThemeSwitch extends HTMLElement {
    connectedCallback() {
      if (!this.shadowRoot) {
        this.attachShadow({ mode: 'open' }).innerHTML = '<style>' + CSS_TXT + '</style><button type="button" role="switch" aria-label="โหมดมืด"><span class="tr"></span><span class="th"><span class="gl"></span><span class="rg"></span><span class="fc"><canvas></canvas></span></span></button>'
        this.b = this.shadowRoot.querySelector('button'); this.cv = this.shadowRoot.querySelector('canvas')
        this.b.addEventListener('click', function () { window.dashTheme.set(cur === 'dark' ? 'light' : 'dark') })
      }
      var me = this
      this.t = cur; this.ang = cur === 'dark' ? 225 : 100
      this.on = function () { me.sync() }
      document.addEventListener('dashtheme', this.on)
      // วาดใหม่เมื่อขนาดเปลี่ยน (หรือเพิ่งถูกแสดงครั้งแรก)
      this.ro = new ResizeObserver(function () { if (!me.raf) me.draw(1) }); this.ro.observe(this.b)
      this.paint()
    }
    disconnectedCallback() { document.removeEventListener('dashtheme', this.on); this.ro.disconnect(); cancelAnimationFrame(this.raf); this.raf = 0 }
    paint() {
      var dk = this.t === 'dark'
      this.b.classList.toggle('dk', dk)
      this.b.style.setProperty('--tsw-a', this.ang + 'deg')
      this.b.setAttribute('aria-checked', dk)
      this.b.title = dk ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด'
    }
    sync() {
      if (this.t === cur) return
      this.from = this.t; this.t = cur
      // แสงวิ่งรอบขอบทางเดียวเสมอ: ซ้ายล่าง → ล่าง → ขวา → บน → ซ้ายล่าง
      this.ang -= cur === 'dark' ? 235 : 125
      this.paint()
      cancelAnimationFrame(this.raf); this.raf = 0
      if (still.matches) return this.draw(1)
      // จุดกระจายแบบสุ่มในวงกลม
      this.mid = Array.from({ length: N }, function () { var a = Math.random() * 6.283, r = 1.5 + Math.sqrt(Math.random()) * 7; return [Math.cos(a) * r, Math.sin(a) * r, .35 + Math.random() * .65] })
      var me = this, t0 = performance.now()
      ;(function step(now) {
        var k = Math.min(1, Math.max(0, now - t0) / 820)
        me.draw(k); me.raf = k < 1 ? requestAnimationFrame(step) : 0
      })(t0)
    }
    draw(k) {
      var w = this.cv.clientWidth; if (!w) return
      var px = Math.round(w * Math.max(2, window.devicePixelRatio || 1))
      if (this.cv.width !== px) this.cv.width = this.cv.height = px
      var g = this.cv.getContext('2d'), u = px * .6 / 13, d = u * .84
      var B = SHAPE[this.t], cb = INK[this.t], i, p
      g.clearRect(0, 0, px, px); g.save(); g.translate(px / 2, px / 2)
      if (k >= 1) {
        for (i = 0; i < B.length; i++) { p = B[i]; g.fillStyle = 'rgba(' + cb + ',' + p[2] + ')'; g.fillRect(p[0] * u - d / 2, p[1] * u - d / 2, d, d) }
      } else {
        var A = SHAPE[this.from], ca = INK[this.from], out = k < .4, e = ease(out ? k / .4 : (k - .4) / .6)
        var c = ca.map(function (v, j) { return Math.round(v + (cb[j] - v) * Math.min(1, k * 1.8)) })
        for (i = 0; i < N; i++) {
          var a = out ? A[i % A.length] : this.mid[i], b = out ? this.mid[i] : B[i % B.length]
          g.fillStyle = 'rgba(' + c + ',' + (a[2] + (b[2] - a[2]) * e) + ')'
          g.fillRect((a[0] + (b[0] - a[0]) * e) * u - d / 2, (a[1] + (b[1] - a[1]) * e) * u - d / 2, d, d)
        }
      }
      g.restore()
    }
  }
  customElements.define('theme-switch', ThemeSwitch)
})()
