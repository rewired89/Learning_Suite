/* LearnSuite mission kit. Vanilla JS, no build, works from file://.
   Usage: GameKit.start({ root, title, narrator:{name,icon}, saveKey, intro, missions:[...], course:{href,home}, concepts }) */
const GameKit = (() => {
  // Skip null/false children everywhere, so conditional UI never prints the word "null".
  for (const fn of ['replaceChildren', 'append']) { const orig = Element.prototype[fn]; Element.prototype[fn] = function (...k) { return orig.apply(this, k.flat(Infinity).filter(x => x != null && x !== false)) } }
  const h = (tag, attrs, ...kids) => {
    const e = document.createElement(tag)
    for (const k in (attrs || {})) {
      const v = attrs[k]
      if (v == null || v === false) continue
      if (k === 'class') e.className = v
      else if (k === 'html') e.innerHTML = v
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v)
      else e.setAttribute(k, v === true ? '' : v)
    }
    kids.flat(Infinity).forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c))) })
    return e
  }
  const ns = (tag, attrs) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); return e }

  /* ---- sound ---- */
  let actx = null, muted = false
  try { muted = localStorage.getItem('gk-muted') === '1' } catch (e) { /* ignore */ }
  const SFX = { ui: ['sine', 440, 520, .05, .12], pickup: ['sine', 660, 990, .12, .2], win: ['sine', 523, 1046, .5, .25], lose: ['sawtooth', 220, 70, .35, .2], hit: ['square', 160, 60, .15, .22], pop: ['sawtooth', 120, 30, .4, .3] }
  function sfx(id) {
    if (muted || !SFX[id]) return
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)()
      if (actx.state === 'suspended') actx.resume()
      const [type, f0, f1, dur, g] = SFX[id], t = actx.currentTime, o = actx.createOscillator(), e = actx.createGain()
      o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur)
      e.gain.setValueAtTime(g, t); e.gain.exponentialRampToValueAtTime(.001, t + dur)
      o.connect(e).connect(actx.destination); o.start(t); o.stop(t + dur)
    } catch (e) { /* audio is optional */ }
  }

  /* ---- atmosphere: starfield, rings, DNA helix title art, quiet drone ---- */
  function startBackdrop(theme) {
    if (document.querySelector('.gk-bg')) return
    document.body.classList.add('gk-body'); if (theme) document.body.classList.add(theme)
    const cs = getComputedStyle(document.body), V = k => cs.getPropertyValue(k).trim()
    const cv = h('canvas', { class: 'gk-bg', 'aria-hidden': 'true' })
    document.body.append(cv, h('div', { class: 'gk-vig' }), h('div', { class: 'gk-scan' }))
    const c = cv.getContext('2d'); if (!c) return
    let w = 0, ht = 0, t = 0, seed = 17041
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const stars = Array.from({ length: 170 }, () => ({ x: rnd(), y: rnd(), z: .25 + rnd() * .75, p: rnd() * 6 }))
    const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 2); w = cv.width = Math.round(innerWidth * d); ht = cv.height = Math.round(innerHeight * d) }
    fit(); window.addEventListener('resize', fit)
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      t += .016; c.clearRect(0, 0, w, ht)
      c.strokeStyle = `rgba(${V('--ring-rgb')},.55)`; c.lineWidth = 1
      for (let r = 4; r <= 24; r += 4) { c.beginPath(); c.ellipse(w / 2, ht / 2, r / 24 * w * .62, r / 24 * w * .62 * .62, 0, 0, 7); c.stroke() }
      const k = w / Math.max(1, innerWidth)
      for (const s of stars) { c.fillStyle = `rgba(${V('--star-rgb')},${(.35 + .25 * Math.sin(t * s.z * 2 + s.p)) * s.z})`; const x = (s.x * w + t * 7 * s.z * k) % w; c.fillRect(x, s.y * ht, 1.6 * s.z * k, 1.6 * s.z * k) }
    }
    const loop = () => { if (!document.hidden) draw(); if (!calm) requestAnimationFrame(loop) }
    draw(); if (!calm) requestAnimationFrame(loop)
  }
  function helix(cv) {
    const c = cv.getContext('2d'); if (!c) return
    const cs = getComputedStyle(document.body), A1 = cs.getPropertyValue('--art1').trim(), A2 = cs.getPropertyValue('--art2').trim(), RG = cs.getPropertyValue('--rung-rgb').trim()
    let a = 0
    const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d) }
    fit(); window.addEventListener('resize', fit)
    const loop = () => {
      if (!cv.isConnected) { window.removeEventListener('resize', fit); return }
      a += .008
      const W = cv.width, H = cv.height, sc = Math.min(H / 10, W / 15), narrow = W < 760 * (W / innerWidth)
      c.clearRect(0, 0, W, H); c.save(); c.translate(W * (narrow ? .5 : .72), H * .5 + Math.sin(a * 3) * 8); c.rotate(-.34)
      const N = 34, P1 = [], P2 = []
      for (let i = 0; i < N; i++) { const t = i / (N - 1), g = t * Math.PI * 5.5 + a * 7, y = (t - .5) * 9 * sc; P1.push([Math.cos(g) * 1.45 * sc, y, Math.sin(g)]); P2.push([-Math.cos(g) * 1.45 * sc, y, -Math.sin(g)]) }
      const strand = (P, col) => { c.strokeStyle = col; c.globalAlpha = .6; c.lineWidth = 1.5; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke() }
      c.globalAlpha = .4; c.strokeStyle = `rgb(${RG})`; for (let i = 0; i < N; i += 2) { c.beginPath(); c.moveTo(P1[i][0], P1[i][1]); c.lineTo(P2[i][0], P2[i][1]); c.stroke() }
      strand(P1, A1); strand(P2, A2)
      for (let i = 0; i < N; i++) for (const [P, col] of [[P1, A1], [P2, A2]]) { const p = P[i]; c.globalAlpha = .55 + .4 * p[2]; c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], sc * .075 * (1 + p[2] * .35), 0, 7); c.fill() }
      c.restore(); requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }
  /* title art for brain courses: a neuron with a travelling spike */
  function neuronArt(cv) {
    const c = cv.getContext('2d'); if (!c) return
    const cs = getComputedStyle(document.body), A1 = cs.getPropertyValue('--art1').trim(), A2 = cs.getPropertyValue('--art2').trim()
    let seed = 11, t = 0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d) }
    fit(); window.addEventListener('resize', fit)
    const br = []; const grow = (x, y, a, l, w, d) => { if (d > 4) return; const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l; br.push([x, y, x1, y1, w, d]); for (let i = 0; i < 2; i++) grow(x1, y1, a + (rnd() - .5) * .9 + (i ? .45 : -.45), l * .74, w * .68, d + 1) }
    for (let i = 0; i < 6; i++) grow(0, 0, -Math.PI / 2 + (i - 2.5) * .62, 110, 6, 0)
    const ax = []; for (let i = 0; i <= 60; i++) { const u = i / 60; ax.push([u * 330 + Math.sin(u * 5) * 20, 20 + u * 520 + Math.sin(u * 3) * 14]) }
    const loop = () => {
      if (!cv.isConnected) { window.removeEventListener('resize', fit); return }
      t += .012; const W = cv.width, H = cv.height, sc = Math.min(H / 900, W / 1100) * .85, narrow = W < 760 * (W / innerWidth)
      c.clearRect(0, 0, W, H); c.save(); c.translate(W * (narrow ? .5 : .7), H * .3); c.scale(sc, sc); c.lineCap = 'round'
      c.strokeStyle = A1; for (const b of br) { c.globalAlpha = .75 - b[5] * .1; c.lineWidth = b[4]; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[2], b[3]); c.stroke() }
      c.globalAlpha = .9; c.strokeStyle = A2; c.lineWidth = 4; c.beginPath(); ax.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke()
      c.globalAlpha = .5; c.strokeStyle = A1; c.lineWidth = 13; for (let i = 6; i < 56; i += 9) { c.beginPath(); c.moveTo(ax[i][0], ax[i][1]); c.lineTo(ax[i + 6][0], ax[i + 6][1]); c.stroke() }
      c.globalAlpha = .9; c.fillStyle = A1; c.beginPath(); c.arc(0, 0, 34 + Math.sin(t * 3) * 2, 0, 7); c.fill()
      const k = Math.floor(((t * .8) % 1) * 60), p = ax[k]; c.globalAlpha = 1; c.fillStyle = '#fff'; c.shadowColor = A1; c.shadowBlur = 24; c.beginPath(); c.arc(p[0], p[1], 7, 0, 7); c.fill(); c.shadowBlur = 0
      const e = ax[60]; for (let i = -1; i <= 1; i++) { c.globalAlpha = .8; c.fillStyle = A2; c.beginPath(); c.arc(e[0] + i * 34, e[1] + 24 + Math.abs(i) * 8, 9, 0, 7); c.fill() }
      c.restore(); requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }
  /* title art for physics courses: a planet with satellites on tilted orbits */
  function orbitArt(cv) {
    const c = cv.getContext('2d'); if (!c) return
    const cs = getComputedStyle(document.body), A1 = cs.getPropertyValue('--art1').trim(), A2 = cs.getPropertyValue('--art2').trim()
    const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d) }
    fit(); window.addEventListener('resize', fit); let t = 0
    const orbits = [[1.0, .38, -.5, .9, A1], [1.55, .55, .35, .55, A2], [2.1, .7, -.15, .35, A1]]
    const loop = () => {
      if (!cv.isConnected) { window.removeEventListener('resize', fit); return }
      t += .012; const W = cv.width, H = cv.height, sc = Math.min(H / 700, W / 1100) * 170, narrow = W < 760 * (W / innerWidth)
      c.clearRect(0, 0, W, H); c.save(); c.translate(W * (narrow ? .5 : .72), H * .48)
      const g = c.createRadialGradient(-10, -10, 5, 0, 0, sc * .5); g.addColorStop(0, A1); g.addColorStop(1, '#0b2b44'); c.fillStyle = g; c.shadowColor = A1; c.shadowBlur = 40; c.beginPath(); c.arc(0, 0, sc * .5, 0, 7); c.fill(); c.shadowBlur = 0
      orbits.forEach(([r, e, rot, sp, col], k) => {
        c.save(); c.rotate(rot); c.strokeStyle = col; c.globalAlpha = .35; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 0, sc * r * 1.4, sc * r * 1.4 * e, 0, 0, 7); c.stroke()
        const a = t * sp * 3 + k * 2, x = Math.cos(a) * sc * r * 1.4, y = Math.sin(a) * sc * r * 1.4 * e
        for (let i = 1; i < 14; i++) { const b = a - i * .06 * sp * 3; c.globalAlpha = .5 - i * .035; c.fillStyle = col; c.beginPath(); c.arc(Math.cos(b) * sc * r * 1.4, Math.sin(b) * sc * r * 1.4 * e, 3.5 - i * .18, 0, 7); c.fill() }
        c.globalAlpha = 1; c.fillStyle = '#fff'; c.shadowColor = col; c.shadowBlur = 16; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); c.restore()
      })
      c.restore(); requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }
  /* title art for math courses: a sunflower spiral (golden angle) with a drifting sine wave */
  function mathArt(cv) {
    const c = cv.getContext('2d'); if (!c) return
    const cs = getComputedStyle(document.body), A1 = cs.getPropertyValue('--art1').trim(), A2 = cs.getPropertyValue('--art2').trim()
    const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d) }
    fit(); window.addEventListener('resize', fit); let t = 0
    const loop = () => {
      if (!cv.isConnected) { window.removeEventListener('resize', fit); return }
      t += .01; const W = cv.width, H = cv.height, sc = Math.min(H / 800, W / 1100), narrow = W < 760 * (W / innerWidth)
      c.clearRect(0, 0, W, H); c.save(); c.translate(W * (narrow ? .5 : .72), H * .48); c.rotate(t * .15)
      for (let n = 1; n < 360; n++) { const r = 14 * Math.sqrt(n) * sc * 1.15, a = n * 2.399963 + t * .3; c.globalAlpha = .35 + .5 * Math.abs(Math.sin(n * .05 + t * 2)); c.fillStyle = n % 5 === 0 ? A2 : A1; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r, (1.8 + n / 140) * sc * 1.2, 0, 7); c.fill() }
      c.restore(); c.save(); c.translate(0, H * .5); c.strokeStyle = A2; c.globalAlpha = .22; c.lineWidth = 2; c.beginPath()
      for (let x = 0; x <= W; x += 6) { const y = Math.sin(x / (110 * sc + 1) + t * 2) * 50 * sc; x ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke(); c.restore(); requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }
  /* title art for the cyber course: binary rain with a glowing prompt */
  function rainArt(cv) {
    const c = cv.getContext('2d'); if (!c) return
    const cs = getComputedStyle(document.body), A1 = cs.getPropertyValue('--art1').trim(), A2 = cs.getPropertyValue('--art2').trim()
    const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d) }
    fit(); window.addEventListener('resize', fit); let t = 0, cols = []
    const loop = () => {
      if (!cv.isConnected) { window.removeEventListener('resize', fit); return }
      t += 1; const W = cv.width, H = cv.height, fs = Math.max(14, Math.round(W / 70)), n = Math.ceil(W / fs)
      while (cols.length < n) cols.push({ y: Math.random() * H, s: .4 + Math.random() * 1.1, len: 8 + Math.floor(Math.random() * 16), seed: Math.random() * 1000 })
      c.clearRect(0, 0, W, H); c.font = fs + 'px monospace'
      cols.forEach((col, i) => { col.y += col.s * fs * .35; if (col.y - col.len * fs > H) { col.y = 0; col.len = 8 + Math.floor(Math.random() * 16) }
        for (let k = 0; k < col.len; k++) { const y = col.y - k * fs; if (y < -fs || y > H + fs) continue; const bit = ((Math.floor(t / 12 + i * 7 + k * 3 + col.seed) * 2654435761) >>> 0) % 2
          const fade = Math.min(1, Math.max(0, (i * fs / W - .38) / .25)); c.globalAlpha = (k === 0 ? .9 : Math.max(0, .45 - k / col.len * .45)) * fade; c.fillStyle = k === 0 ? A2 : A1; c.fillText(String(bit), i * fs, y) } })
      c.globalAlpha = 1; requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }
  /* title art for trading courses: scrolling candlesticks with a moving average line */
  function candleArt(cv) {
    const c = cv.getContext('2d'); if (!c) return
    const cs = getComputedStyle(document.body), A1 = cs.getPropertyValue('--art1').trim(), A2 = cs.getPropertyValue('--art2').trim()
    const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d) }
    fit(); window.addEventListener('resize', fit)
    let seed = 99; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const cd = []; let px = 100; for (let i = 0; i < 200; i++) { const o = px, cl = o + (rnd() - .47) * 5, hi = Math.max(o, cl) + rnd() * 2.5, lo = Math.min(o, cl) - rnd() * 2.5; cd.push([o, hi, lo, cl]); px = cl }
    let off = 0
    const loop = () => {
      if (!cv.isConnected) { window.removeEventListener('resize', fit); return }
      off += .035; const W = cv.width, H = cv.height, n = 34, w = W * .46 / n, x0 = W * .52, base = Math.floor(off)
      c.clearRect(0, 0, W, H); const win = cd.slice(base % 150, base % 150 + n); const mn = Math.min(...win.map(k => k[2])), mx = Math.max(...win.map(k => k[1])), Y = v => H * .78 - (v - mn) / (mx - mn || 1) * H * .5
      const fr = off - base
      win.forEach((k, i) => { const x = x0 + (i - fr) * w, up = k[3] >= k[0], col = up ? A1 : A2; c.globalAlpha = .55 * Math.min(1, (x - x0 + w) / (w * 5)); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = Math.max(1, w * .08); c.beginPath(); c.moveTo(x + w * .4, Y(k[1])); c.lineTo(x + w * .4, Y(k[2])); c.stroke(); const yt = Y(Math.max(k[0], k[3])), yb = Y(Math.min(k[0], k[3])); c.fillRect(x + w * .12, yt, w * .56, Math.max(2, yb - yt)) })
      c.globalAlpha = .9; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); win.forEach((k, i) => { const m = win.slice(Math.max(0, i - 5), i + 1).reduce((a, b) => a + b[3], 0) / Math.min(i + 1, 6), x = x0 + (i - fr) * w + w * .4; i ? c.lineTo(x, Y(m)) : c.moveTo(x, Y(m)) }); c.stroke()
      c.globalAlpha = 1; requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }
  let drone = null
  function music(on, depth) {
    try {
      if (!actx) { if (!on || muted) return; actx = new (window.AudioContext || window.webkitAudioContext)() }
      if (actx.state === 'suspended') actx.resume()
      const t = actx.currentTime
      if (!on || muted) { if (drone) drone.g.gain.setTargetAtTime(0, t, .25); return }
      if (!drone) {
        const g = actx.createGain(), f = actx.createBiquadFilter(), o1 = actx.createOscillator(), o2 = actx.createOscillator(), g2 = actx.createGain()
        g.gain.value = 0; f.type = 'lowpass'; f.frequency.value = 420; g2.gain.value = .22
        o1.type = 'sine'; o1.frequency.value = 55; o2.type = 'triangle'; o2.frequency.value = 82.5
        o1.connect(g); o2.connect(g2).connect(g); g.connect(f).connect(actx.destination); o1.start(); o2.start()
        drone = { g, o1, o2 }
      }
      const d = Math.max(0, Math.min(3, depth || 0))
      drone.o1.frequency.setTargetAtTime(55 + d * 2.75, t, .8); drone.o2.frequency.setTargetAtTime(82.5 + d * 5.5, t, .8); drone.g.gain.setTargetAtTime(.04 + d * .006, t, .8)
    } catch (e) { /* music is optional */ }
  }

  const POOLS = {
    fault: ['Not quite. Read the box, then try again. Mistakes are the whole point of this lab.', 'Wrong move, great lesson. Read why, then fix it.', 'That did not work, and now you know why. Try again.', 'Ooh, spicy mistake. Good news: nothing here can actually die.'],
    win: ['Nailed it. Tea saved to your Field Guide.', 'Clean. Do not let it go to your head.', 'Look at you, a real lab intern now.']
  }
  const pick = (k, n) => POOLS[k][n % POOLS[k].length]

  function quiz(el, questions, opt = {}) {
    const picked = questions.map(() => null)
    const score = h('div', { class: 'gk-chip' })
    const check = () => {
      score.textContent = picked.filter((p, i) => p === questions[i].correct).length + ' / ' + questions.length + ' correct. Pass mark: all green.'
      if (picked.every((p, i) => p === questions[i].correct)) opt.onSolved && opt.onSolved()
    }
    const wrap = h('div', { class: 'gk-quiz' })
    questions.forEach((q, qi) => {
      const why = h('p', { class: 'why' }), box = h('div', { class: 'gk-q' })
      const btns = q.options.map((o, oi) => h('button', { 'data-testid': `quiz-${qi}-${oi}`, onclick: () => {
        picked[qi] = oi
        const ok = oi === q.correct
        box.className = 'gk-q ' + (ok ? 'ok' : 'bad')
        btns.forEach((b, j) => { b.className = j === oi ? (ok ? 'right' : 'wrong') : ''; b.disabled = ok })
        why.textContent = (ok ? '✅ ' : '❌ ') + o.why + (ok ? '' : '  📌 Remember that: ' + questions[qi].options[questions[qi].correct].text + '. ' + questions[qi].options[questions[qi].correct].why)
        if (!ok) opt.onWrong && opt.onWrong(q.q)
        check()
      } }, o.text))
      box.append(h('p', {}, (qi + 1) + '. ' + q.q), h('div', { class: 'gk-opts' }, btns), why)
      wrap.append(box)
    })
    el.append(wrap, score); check()
  }

  function start(cfg) {
    const root = cfg.root; root.classList.add('gk-app'); startBackdrop(cfg.theme)
    let S = { lessonsDone: [], stars: {}, blunders: 0, seenChapters: [], quizzes: {}, exams: {}, vault: [] }
    try { const x = JSON.parse(localStorage.getItem(cfg.saveKey) || 'null'); if (x && x.lessonsDone) { S = { ...S, ...x }; if (!x.seenChapters) S.seenChapters = [...new Set(cfg.missions.filter(m => x.lessonsDone.includes(m.id)).map(m => m.chapter))] } } catch (e) { /* fresh */ }
    S.quizzes = S.quizzes || {}; S.exams = S.exams || {}; S.vault = S.vault || []
    const save = () => { try { localStorage.setItem(cfg.saveKey, JSON.stringify(S)) } catch (e) { /* ignore */ } }
    const mistakeLog = {}, hintUsed = {}
    let current = null, view = { name: 'home' }
    const missions = cfg.missions, NAR = cfg.narrator.name.charAt(0) + cfg.narrator.name.slice(1).toLowerCase()
    const CK = cfg.checks || null
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
    const lessonQs = id => ((CK && CK.bank[id]) || []).filter(q => q.t !== 'py' || typeof MiniPy !== 'undefined').map(q => ({ ...q, mid: id }))
    const examOpen = n => S.lessonsDone.length >= n * CK.every
    const unlocked = i => i === 0 || S.lessonsDone.includes(missions[i - 1].id)
    const nextMission = () => missions.find(m => !S.lessonsDone.includes(m.id))
    const Stars = n => h('span', { class: 'gk-stars' }, [1, 2, 3].map(i => h('span', { class: i <= n ? 'on' : '' }, '★')))
    const toast = t => { const e = h('div', { class: 'gk-toast' }, t); document.body.append(e); setTimeout(() => e.remove(), 2600) }

    const top = h('div', { class: 'gk-top' })
    const main = h('div', { class: 'gk-main' })
    const modal = h('div')
    root.append(top, main, cfg.disclaimer ? h('div', { class: 'gk-disc' }, cfg.disclaimer) : null, modal)

    const mTxt = h('b', {}, ''), mBar = h('u'), mLbl = h('span', {}, 'PROGRESS')
    const meterEl = h('div', { class: 'gk-meter', title: 'Your progress' }, h('div', {}, mLbl, mTxt), h('i', {}, mBar))
    let meter = null
    function setMeter(n, t, label) { meter = n == null ? null : { n, t, label }; updMeter() }
    function updMeter() {
      const m = meter || { n: S.lessonsDone.length, t: missions.length, label: 'MISSIONS' }
      mLbl.textContent = m.label; mTxt.textContent = m.n + ' / ' + m.t; mBar.style.width = (m.t ? m.n / m.t * 100 : 0) + '%'
    }
    function renderTop() {
      const cm = view.name === 'mission' ? missions.find(x => x.id === view.id) : null
      updMeter()
      top.replaceChildren(
        h('a', { href: cfg.home, title: 'Back to the course' }, '⌂'),
        h('button', { class: 'gk-title', onclick: () => go({ name: 'home' }) }, h('span', { class: 'gk-sigil' }, h('i'), h('i'), h('i'), h('i'), h('b'), h('b')), h('span', {}, ...cfg.title)),
        h('div', { class: 'gk-chap' }, h('span', {}, cm ? (cm.chapter || 'Mission') : view.name === 'quiz' ? 'Lesson quiz' : view.name === 'exam' ? 'Checkpoint exam' : 'Mission board'), h('strong', {}, cm ? `Mission ${cm.no}: ${cm.title}` : view.name === 'quiz' ? (missions.find(x => x.id === view.id) || {}).title : view.name === 'exam' ? `Exam ${view.n}` : 'Pick your next stop')),
        h('span', { class: 'gk-sp' }),
        meterEl,
        h('span', { class: 'gk-chip', title: 'Every mistake teaches you something' }, 'Blunders: ' + S.blunders),
        h('button', { onclick: () => go({ name: 'home' }) }, 'Missions'),
        h('button', { onclick: openGuide }, 'Field Guide'),
        cfg.glossary ? h('button', { onclick: openWords, 'data-testid': 'words-btn' }, 'Words') : null,
        h('button', { onclick: openHelp, 'data-testid': 'help-btn' }, '? Help'),
        h('button', { onclick: () => { muted = !muted; try { localStorage.setItem('gk-muted', muted ? '1' : '0') } catch (e) { /* ignore */ } music(!muted, depth()); renderTop() }, title: 'Sound' }, muted ? '🔇' : '🔊'))
    }
    const depth = () => (view.name === 'mission' ? Math.floor(missions.findIndex(x => x.id === view.id) / Math.max(1, missions.length / 4)) : 0)
    function chapterCard(m) {
      const c = cfg.chapters && cfg.chapters[m.chapter]
      if (!c || S.seenChapters.includes(m.chapter)) return
      S.seenChapters.push(m.chapter); save()
      modal.replaceChildren(h('div', { class: 'gk-layer' }, h('div', { class: 'gk-story', role: 'dialog', 'aria-modal': 'true' }, h('div', { class: 'gk-glyph' }, c.icon || '🧬'), h('span', { class: 'gk-eyebrow' }, c.eyebrow), h('h2', {}, c.title), h('div', { class: 'gk-sbody' }, c.paragraphs.map(p => h('p', {}, p))), h('button', { class: 'gk-btn', 'data-testid': 'story-go', onclick: () => modal.replaceChildren() }, (c.button || 'Start') + ' →'))))
    }
    function go(v) {
      view = v; current = null; meter = null; modal.replaceChildren(); renderTop(); main.replaceChildren(); v.name === 'home' ? home() : v.name === 'quiz' ? quizView(v.id) : v.name === 'exam' ? examView(v.n) : mission(v.id, v.stage); window.scrollTo(0, 0)
      music(true, depth()); if (v.name === 'mission' && v.stage === 'do') chapterCard(missions.find(x => x.id === v.id))
    }

    const EMO = { proud: '😎', sass: '😏', help: '🤔' }
    function burst(n) {
      const set = cfg.fx || ['🧬', '⚛️', '🧪', '✨', '🦠', '🔬']
      for (let i = 0; i < n; i++) {
        const s = h('span', { class: 'gk-fx', style: `left:${20 + Math.random() * 60}%;--dx:${Math.round((Math.random() - .5) * 260)}px;animation-delay:${Math.round(Math.random() * 250)}ms` }, set[i % set.length])
        document.body.append(s); setTimeout(() => s.remove(), 1700)
      }
    }
    const rememberBox = m => ((hintUsed[m.id] || 0) > 0 || (mistakeLog[m.id] || []).length) ? h('div', { class: 'gk-remember', 'data-testid': 'remember' }, h('b', {}, '📌 Remember that...'), h('ul', {}, m.learned.map(x => h('li', {}, x))), h('p', { class: 'sub' }, 'You used a hint or made a mistake here, so lock these in. Try this mission again later without hints.')) : null
    const renderComplete = (m, idx) => {
      const n = S.stars[m.id] || 1, nx = missions[idx + 1]
      return h('div', { class: 'gk-complete', 'data-testid': 'mission-complete' },
        h('div', { class: 'head' }, h('strong', {}, `Mission ${m.no} complete`), Stars(n)),
        h('p', { class: 'sub' }, n === 3 ? 'Perfect run: no hints, and you broke things on purpose to learn from them.' : 'Stars: 1 for finishing, 1 for no hints or tea peeks, 1 for making at least two different mistakes on purpose.'),
        rememberBox(m),
        h('b', {}, 'You can now:'), h('ul', {}, m.learned.map(x => h('li', {}, x))),
        m.concepts && cfg.concepts ? h('div', { class: 'gk-chips' }, m.concepts.map(id => h('a', { href: cfg.concepts + '#c/' + id }, 'Read more: ' + id.replace(/-/g, ' ')))) : null,
        CK && lessonQs(m.id).length ? h('p', {}, h('button', { class: 'gk-btn', 'data-testid': 'lesson-quiz', onclick: () => go({ name: 'quiz', id: m.id }) }, S.quizzes[m.id] ? `Retake the 3-question quiz (best ${S.quizzes[m.id].best}/3)` : 'Take the 3-question quiz →')) : null,
        h('p', {}, h('button', { class: 'gk-btn' + (CK && lessonQs(m.id).length ? ' ghost' : ''), 'data-testid': 'next-mission', onclick: () => nx ? go({ name: 'mission', id: nx.id, stage: 'do' }) : go({ name: 'home' }) }, nx ? `Next: Mission ${nx.no}, ${nx.title} →` : 'Back to the missions →')))
    }

    function home() {
      const nm = nextMission()
      const hero = h('div', { class: 'gk-card gk-hero' }, h('h1', {}, ...cfg.title), h('p', {}, cfg.intro),
        nm ? h('button', { class: 'gk-btn', 'data-testid': 'continue', onclick: () => go({ name: 'mission', id: nm.id, stage: 'do' }) }, `Continue: Mission ${nm.no}, ${nm.title} →`)
          : h('div', { class: 'gk-result success' }, h('b', {}, 'All missions done.'), cfg.ending || 'Nice work.'))
      let lastChapter = ''
      const list = h('div', { class: 'gk-missions' }, missions.map((m, i) => {
        const done = S.lessonsDone.includes(m.id), un = unlocked(i)
        const head = m.chapter && m.chapter !== lastChapter ? (lastChapter = m.chapter, h('h3', { class: 'gk-chapter' }, m.chapter)) : null
        const qz = CK && done && lessonQs(m.id).length ? h('button', { class: 'gk-link', style: 'margin:0 0 6px 56px', 'data-testid': 'quiz-' + m.id, onclick: () => go({ name: 'quiz', id: m.id }) }, S.quizzes[m.id] ? `📝 Retake quiz (best ${S.quizzes[m.id].best}/3)` : '📝 Take the 3-question quiz') : null
        const exn = CK && (i + 1) % CK.every === 0 ? (i + 1) / CK.every : 0
        const ex = exn ? (() => { const open = examOpen(exn), ee = S.exams[exn]; return h('button', { class: 'gk-mission gk-exam ' + (ee && ee.pass ? 'done' : ''), disabled: !open, 'data-testid': 'exam-' + exn, onclick: () => go({ name: 'exam', n: exn }) },
          h('span', { class: 'gk-no' }, open ? '📝' : '🔒'), h('span', {}, h('strong', {}, `Checkpoint exam ${exn}`), h('small', {}, `${CK.size} random questions from every lesson you passed so far.`), !open ? h('em', { class: 'lock' }, `Locked: pass ${exn * CK.every} lessons first.`) : null),
          h('span', { class: 'right' }, ee ? `best ${ee.best}/${ee.total}` : open ? 'Take it' : '')) })() : null
        return h('div', {}, head, h('button', { class: 'gk-mission ' + (done ? 'done' : ''), disabled: !un, 'data-testid': 'mission-' + m.id, onclick: () => go({ name: 'mission', id: m.id, stage: 'do' }) },
          h('span', { class: 'gk-no' }, done ? '✓' : un ? m.no : '🔒'),
          h('span', {}, h('strong', {}, m.title), h('small', {}, m.goal), !un ? h('em', { class: 'lock' }, `Locked: finish Mission ${i} first.`) : null),
          h('span', { class: 'right' }, done ? Stars(S.stars[m.id] || 1) : un ? 'Play' : '')), qz, ex)
      }))
      const rm = cfg.readMore && cfg.readMore.length ? (() => { let lastSec = ''
        return h('div', { class: 'gk-card', style: 'margin-top:16px', 'data-testid': 'readmore' }, h('h3', { style: 'margin:0 0 6px' }, '📖 Read and watch'),
          h('p', { style: 'color:var(--text-muted);margin:0 0 10px' }, `These ${cfg.readMore.length} topics have no playable lesson yet. Read the card in the course, then watch a video if you want it explained another way. The video buttons open a YouTube search, so they never go out of date.`),
          ...cfg.readMore.map(it => { const sec = it.section !== lastSec ? (lastSec = it.section, h('div', { class: 'gk-tag', style: 'margin:10px 0 4px' }, it.section)) : null
            return h('div', {}, sec, h('div', { class: 'gk-row', style: 'align-items:center;gap:8px' }, h('span', { style: 'flex:1;min-width:200px' }, it.title), h('a', { class: 'gk-chip', href: cfg.concepts + '#c/' + it.id, 'data-testid': 'rm-read-' + it.id }, 'Read the card'), h('a', { class: 'gk-chip', href: it.yt, target: '_blank', rel: 'noopener', 'data-testid': 'rm-yt-' + it.id }, '▶ YouTube (needs internet)'))) })) })() : null
      main.append(hero, list, rm, vaultCard())
    }

    function mission(id, stage) {
      const m = missions.find(x => x.id === id), idx = missions.indexOf(m)
      const prog = h('div', { class: 'gk-progress' }, h('i'))
      main.append(h('div', { class: 'gk-mhead' }, h('span', { class: 'gk-no' }, m.no), h('div', { style: 'flex:1' }, h('h2', {}, m.title), h('p', {}, stage === 'tea' ? 'Now the juicy part: why all of that worked.' : m.job)), stage === 'tea' ? null : prog))
      stage === 'tea' ? teaStage(m, idx) : doStage(m, idx, prog)
    }


    /* Science Gossip Professor format (opt-in per mission): gossip story, picture, think-first question, tagged tea cards, curiosity vault */
    const KIND = { mechanism: 'THE MECHANISM', science: 'THE SCIENCE', connections: 'THE CONNECTIONS', mysteries: 'THE UNSOLVED MYSTERIES', vault: 'THE CURIOSITY VAULT', turn: 'YOUR TURN' }
    const paras = t => String(t || '').split('\n\n').map(x => h('p', {}, x))
    const thinkBits = (answer, label = 'Lock in my guess and reveal') => {
      const out = h('div'), ta = h('textarea', { class: 'gk-guess', rows: 2, placeholder: 'Type your guess first. Nobody grades this, it just makes the answer stick.', 'data-testid': 'guess' })
      const btn = h('button', { class: 'gk-btn ghost', 'data-testid': 'reveal', onclick: () => { btn.remove(); ta.readOnly = true; out.replaceChildren(h('div', { class: 'gk-reveal' }, h('b', {}, 'Here is the reasoning'), ...paras(answer))) } }, label)
      return h('div', { class: 'gk-think' }, ta, btn, out)
    }
    const vaultBits = (m, k) => {
      const have = () => S.vault.some(v => v.id === m.id + ':' + k.title)
      const box = h('div', { class: 'gk-vaultcard' }), draw = () => box.replaceChildren(h('p', {}, h('b', {}, 'Research question: '), k.q || ''),
        h('button', { class: 'gk-btn ghost', 'data-testid': 'vault-save', disabled: have(), onclick: () => { S.vault.push({ id: m.id + ':' + k.title, title: k.title, text: k.text, q: k.q, from: m.title }); save(); toast('Saved to your Curiosity Vault'); draw() } }, have() ? 'In your vault' : 'Save to my Curiosity Vault'))
      draw(); return box
    }
    const storyCard = m => {
      if (!m.gossip && !m.picture && !m.think) return null
      const body = h('div', {}, m.gossip ? h('div', { class: 'gk-gossip-in' }, h('div', { class: 'no' }, 'THE GOSSIP'), ...paras(m.gossip)) : null,
        m.picture ? h('div', { class: 'gk-gossip-in' }, h('div', { class: 'no' }, 'THE BIG PICTURE'), h('pre', { class: 'gk-pic' }, m.picture)) : null,
        m.think ? h('div', { class: 'gk-gossip-in' }, h('div', { class: 'no' }, 'THINK FIRST, THEN PLAY'), h('p', {}, m.think.q), thinkBits(m.think.a)) : null)
      const tog = h('button', { class: 'gk-link', 'data-testid': 'story-toggle', onclick: () => { body.hidden = !body.hidden; tog.textContent = body.hidden ? 'THE GOSSIP and the big picture (tap to open)' : 'THE GOSSIP and the big picture (tap to fold)' } }, 'THE GOSSIP and the big picture (tap to fold)')
      return h('div', { class: 'gk-gossip', 'data-testid': 'story' }, tog, body)
    }
    const vaultCard = () => S.vault.length ? h('div', { class: 'gk-card', style: 'margin-top:16px', 'data-testid': 'vault' }, h('h3', { style: 'margin:0 0 6px' }, '🗝️ Your Curiosity Vault'),
      h('p', { style: 'color:var(--text-muted);margin:0 0 10px' }, 'Ideas worth exploring later. An interesting idea is allowed to just be an interesting idea. Pick one only after you finish what you are studying.'),
      ...S.vault.map(v => h('details', {}, h('summary', {}, v.title + ' (from ' + v.from + ')'), h('p', {}, v.text), h('p', {}, h('b', {}, 'Research question: '), v.q || ''), h('button', { class: 'gk-link', onclick: () => { S.vault = S.vault.filter(x => x.id !== v.id); save(); go({ name: 'home' }) } }, 'Remove from vault')))) : null

    function teaStage(m, idx) {
      let c = 0
      const box = h('div'), cards = m.tea || m.cards
      const draw = () => {
        const k = cards[c], last = c === cards.length - 1
        box.replaceChildren(
          h('div', { class: 'gk-tea' + (k.kind ? ' k-' + k.kind : '') }, h('div', { class: 'no' }, `${KIND[k.kind] || 'SPILLING THE TEA'} ${c + 1} / ${cards.length}`, k.tag ? h('span', { class: 'gk-ctag t-' + k.tag.split(' ')[0] }, k.tag) : null), h('h3', {}, k.title), ...paras(k.text), k.kind === 'vault' ? vaultBits(m, k) : null, k.kind === 'turn' ? thinkBits(k.a) : null),
          h('div', { class: 'gk-nav' }, h('div', { class: 'gk-dots' }, cards.map((_, i) => h('i', { class: i === c ? 'on' : i < c ? 'seen' : '' }))),
            c > 0 ? h('button', { class: 'gk-btn ghost', onclick: () => { c--; draw() } }, 'Back') : null,
            !last ? h('button', { class: 'gk-btn', 'data-testid': 'card-next', onclick: () => { c++; sfx('ui'); draw() } }, 'Next →') : null,
            h('button', { class: 'gk-link', onclick: () => go({ name: 'mission', id: m.id, stage: 'do' }) }, '↺ Back to the lab')),
          last && S.lessonsDone.includes(m.id) ? renderComplete(m, idx) : null)
        if (last) burst(10)
      }
      draw(); main.append(box)
    }

    function doStage(m, idx, prog) {
      const done = new Set()
      const signalEl = h('div'), activity = h('div'), resultEl = h('div'), stepsEl = h('div', { class: 'gk-steps' }), doneEl = h('div'), hintEl = h('div', { class: 'gk-hints' })
      const required = m.steps.filter(s => !s.optional)
      const shake = () => { activity.classList.remove('gk-shake'); void activity.offsetWidth; activity.classList.add('gk-shake') }
      const ctx = { el: activity, h, ns, quiz, sfx,
        has: id => done.has(id),
        mark(id) { if (done.has(id)) return; done.add(id); sfx('pickup'); burst(5); drawSteps(); if (required.every(s => done.has(s.id))) finish() },
        say(text, mood = 'sass') { signalEl.replaceChildren(h('div', { class: 'gk-signal ' + mood, role: 'status' }, h('div', { class: 'ic' }, EMO[mood] || cfg.narrator.icon), h('div', {}, h('strong', {}, cfg.narrator.name), h('p', {}, text)))) },
        result(tone, title, text) { resultEl.className = 'gk-result ' + (tone === 'idle' ? '' : tone) + (tone === 'success' ? ' gk-pop' : ''); resultEl.replaceChildren(h('b', {}, title), text) },
        mistake(kind, text, mood = 'help') {
          S.blunders++; const log = mistakeLog[m.id] = mistakeLog[m.id] || []
          if (!log.includes(kind)) log.push(kind)
          sfx('lose'); shake(); ctx.say(text || pick('fault', S.blunders), mood); save(); renderTop()
        },
        cheer(text) { ctx.say(text || pick('win', S.blunders), 'proud') },
        refresh() { drawSteps() } }
      function drawSteps() {
        const next = m.steps.findIndex(s => !done.has(s.id) && !s.optional)
        const howOf = s => (typeof s.how === 'function' ? s.how() : s.how)
        current = { m, how: next >= 0 ? howOf(m.steps[next]) : '', step: next >= 0 ? m.steps[next].text : '' }
        const doneCount = required.filter(s => done.has(s.id)).length
        prog.firstChild.style.width = (doneCount / required.length * 100) + '%'; setMeter(doneCount, required.length, 'STEPS')
        stepsEl.replaceChildren(h('strong', {}, `CURRENT OBJECTIVE ${doneCount} / ${required.length}`), ...m.steps.map((s, i) => h('div', { class: 'gk-step ' + (done.has(s.id) ? 'done ' : '') + (i === next ? 'next ' : '') + (s.optional ? 'opt' : '') },
          h('b', {}, done.has(s.id) ? '✓' : i + 1), h('p', {}, s.text + (s.optional ? ' (bonus)' : ''), i === next && s.how ? h('em', {}, howOf(s)) : null))))
      }
      function drawDone(fresh) {
        if (!S.lessonsDone.includes(m.id)) { doneEl.replaceChildren(); return }
        const nx = missions[idx + 1]
        doneEl.replaceChildren(h('div', { class: 'gk-done' }, h('div', {}, h('strong', {}, fresh ? '🎉 You did it!' : '✓ Already done.'), h('p', {}, fresh ? 'Now the juicy part: ' + NAR + ' explains why all of that worked.' : 'Want the tea again, or move on?'), fresh ? rememberBox(m) : null),
          h('button', { class: 'gk-btn', 'data-testid': 'spill', onclick: () => go({ name: 'mission', id: m.id, stage: 'tea' }) }, 'Spill the tea →'),
          CK && lessonQs(m.id).length ? h('button', { class: 'gk-btn ghost', 'data-testid': 'quiz-now', onclick: () => go({ name: 'quiz', id: m.id }) }, '3-question quiz') : null,
          h('button', { class: 'gk-link', onclick: () => nx ? go({ name: 'mission', id: nx.id, stage: 'do' }) : go({ name: 'home' }) }, nx ? 'Skip to the next mission' : 'Back to the missions')))
      }
      function finish() {
        if (S.lessonsDone.includes(m.id)) { drawDone(false); return }
        const stars = 1 + ((hintUsed[m.id] || 0) === 0 ? 1 : 0) + ((mistakeLog[m.id] || []).length >= 2 ? 1 : 0)
        S.lessonsDone.push(m.id); S.stars[m.id] = stars; save(); sfx('win'); burst(26); toast(`Mission ${m.no} complete!`); renderTop(); drawDone(true)
        doneEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      function drawHints() {
        const lvl = hintUsed[m.id] || 0
        hintEl.replaceChildren(h('button', { class: 'gk-link', 'data-testid': 'hint', onclick: () => { hintUsed[m.id] = Math.min(3, lvl + 1); drawHints() } }, `💡 Stuck? Hint ${lvl}/3`),
          lvl ? h('span', {}, m.hints[lvl - 1]) : null, h('span', { class: 'gk-sp' }), h('button', { class: 'gk-link', onclick: () => { hintUsed[m.id] = Math.max(1, lvl); drawHints(); openTea(m) } }, '👀 Peek at the tea'))
      }
      drawSteps(); drawDone(false); drawHints()
      main.append(doneEl, storyCard(m), signalEl, h('div', { class: 'gk-grid' }, h('div', {}, activity, resultEl), h('div', { class: 'gk-side' }, stepsEl)), hintEl)
      ctx.say(m.intro, 'help')
      m.build(ctx)
    }

    function openTea(m) {
      modal.replaceChildren(h('div', { class: 'gk-modal' }, h('div', {}, h('h2', {}, 'Peek at the tea'), h('p', { style: 'color:var(--text-muted)' }, 'Spoilers ahead, but a mission peeked at still counts. You just lose the no-hints star.'), (m.tea || m.cards).map(c => h('details', {}, h('summary', {}, c.title), h('p', {}, c.text))), h('p', {}, h('button', { class: 'gk-btn', onclick: () => modal.replaceChildren() }, 'Back to the lab')))))
    }

    function openGuide() {
      const body = missions.map(m => S.lessonsDone.includes(m.id)
        ? h('section', {}, h('h3', {}, `Mission ${m.no}: ${m.title}`), (m.tea || m.cards).map(c => h('details', {}, h('summary', {}, c.title), h('p', {}, c.text))))
        : h('section', {}, h('h3', {}, `Mission ${m.no}: ${m.title}`), h('p', { style: 'color:var(--text-muted)' }, `🔒 Finish Mission ${m.no} to unlock this.`)))
      modal.replaceChildren(h('div', { class: 'gk-modal' }, h('div', {}, h('h2', {}, 'Field Guide'), body, h('p', {}, h('button', { class: 'gk-btn', onclick: () => modal.replaceChildren() }, 'Close')))))
    }
    function openWords() {
      modal.replaceChildren(h('div', { class: 'gk-modal' }, h('div', {}, h('h2', {}, 'Words you will meet'), h('p', { style: 'color:var(--text-muted)' }, 'Plain-English meanings. Keep this open in another tab if you like.'),
        cfg.glossary.map(([t, d]) => h('details', {}, h('summary', {}, t), h('p', {}, d))), h('p', {}, h('button', { class: 'gk-btn', onclick: () => modal.replaceChildren() }, 'Close')))))
    }
    /* ---- quizzes: 3 questions after a lesson, a big exam every N lessons ---- */
    function runSet(title, qs, passPct, onDone, again) {
      let i = 0, right = 0; const wrong = []
      const box = h('div', { class: 'gk-qz' }); main.append(box)
      const finish = () => {
        const pct = Math.round(right / qs.length * 100), pass = pct >= passPct
        onDone(right, qs.length, pass); sfx(pass ? 'win' : 'lose'); if (pass) burst(16)
        const nm = nextMission()
        box.replaceChildren(h('div', { class: 'gk-card gk-hero', 'data-testid': 'qz-score' }, h('h2', {}, pass ? `Passed: ${right} / ${qs.length}` : `Not yet: ${right} / ${qs.length}`), h('p', {}, pass ? 'Nice. That knowledge is sticking.' : `You need ${passPct}% to pass. Read the tea again and retry, the questions change every time.`),
          wrong.length ? h('div', {}, h('b', {}, 'Review these:'), ...wrong.map(q => h('div', { class: 'gk-q bad', style: 'margin-top:8px' }, h('p', {}, q.q), h('p', { class: 'why' }, '📌 Remember that: ' + (q.t ? q.ex : q.o[q.a]) + '. ' + q.w), h('span', { class: 'gk-chip' }, 'Lesson: ' + ((missions.find(x => x.id === q.mid) || {}).title || '')))), h('p', { class: 'gk-ed-msg' }, 'Weak spots: ' + [...new Set(wrong.map(q => (missions.find(x => x.id === q.mid) || {}).title))].join(', '))) : null,
          h('p', {}, h('button', { class: 'gk-btn', 'data-testid': 'qz-again', onclick: again }, 'Try again with new questions'), nm ? h('button', { class: 'gk-btn ghost', 'data-testid': 'qz-next-mission', onclick: () => go({ name: 'mission', id: nm.id, stage: 'do' }) }, `Next: Mission ${nm.no} →`) : null, h('button', { class: 'gk-link', 'data-testid': 'qz-board', onclick: () => go({ name: 'home' }) }, 'Back to the board'))))
        renderTop()
      }
      const draw = () => {
        if (i >= qs.length) return finish()
        const q = qs[i]; let answered = false
        const fb = h('div', { class: 'gk-ed-msg', 'data-testid': 'qz-fb' }), nb = h('button', { class: 'gk-btn', 'data-testid': 'qz-next', style: 'display:none', onclick: () => { i++; draw() } }, i === qs.length - 1 ? 'See my score →' : 'Next question →')
        const settle = (ok, text) => { if (answered) return; answered = true; if (ok) right++; else wrong.push(q); fb.className = 'gk-ed-msg ' + (ok ? 'good' : 'bad'); fb.textContent = (ok ? '✅ Right. ' : '❌ Not quite. ') + text; nb.style.display = ''; sfx(ok ? 'pickup' : 'lose'); if (!ok) { S.blunders++; save(); renderTop() } }
        let body
        if (q.t === 'cmd') {
          const inp = h('input', { class: 'gk-cmd-in', 'data-testid': 'qz-cmd', autocomplete: 'off', spellcheck: 'false', placeholder: 'type the command' })
          const chk = () => { if (answered) return; const v = inp.value.trim().replace(/\s+/g, ' '), ok = q.ok.some(r => new RegExp(r, q.ci ? 'i' : '').test(v)); inp.disabled = true; settle(ok, ok ? q.w : `You typed: ${v || '(nothing)'}. 📌 Remember that: ${q.ex}. ${q.w}`) }
          inp.addEventListener('keydown', e => { if (e.key === 'Enter') chk() })
          body = h('div', {}, h('div', { class: 'gk-cmd' }, h('span', {}, '$'), inp), h('button', { class: 'gk-btn', 'data-testid': 'qz-check', onclick: chk }, 'Check'))
        } else if (q.t === 'py') {
          const ta = h('textarea', { class: 'gk-ed-code', 'data-testid': 'qz-py', rows: 3, spellcheck: 'false', placeholder: 'write Python here' })
          const chk = () => { if (answered) return; const r = MiniPy.run(ta.value), out = (r.out || '').trim(), ok = !r.err && out === q.out.trim(); ta.disabled = true; settle(ok, ok ? q.w : (r.err ? MiniPy.fmtErr(r.err) : `Your output was: ${out || '(nothing)'}`) + `. 📌 Remember that: ${q.ex}. ${q.w}`) }
          body = h('div', {}, ta, h('button', { class: 'gk-btn', 'data-testid': 'qz-check', onclick: chk }, 'Run and check'))
        } else {
          const order = shuffle(q.o.map((_, k) => k)), btns = order.map((k, pos) => h('button', { 'data-testid': 'qz-opt-' + pos, onclick: () => { if (answered) return; const ok = k === q.a; btns.forEach((b, j) => { b.disabled = true; if (order[j] === q.a) b.className = 'right'; else if (j === pos) b.className = 'wrong' }); settle(ok, ok ? q.w : '📌 Remember that: ' + q.o[q.a] + '. ' + q.w) } }, q.o[k]))
          body = h('div', { class: 'gk-opts' }, btns)
        }
        box.replaceChildren(h('div', { class: 'gk-qz-bar' }, h('b', {}, title), h('span', { class: 'gk-chip' }, `Question ${i + 1} / ${qs.length}`), h('i', {}, h('u', { style: `width:${i / qs.length * 100}%` }))),
          h('div', { class: 'gk-q' }, q.t === 'cmd' ? h('span', { class: 'gk-chip' }, 'TERMINAL QUESTION') : q.t === 'py' ? h('span', { class: 'gk-chip' }, 'CODE QUESTION') : null, h('p', { 'data-testid': 'qz-q' }, q.q), body, fb), nb)
      }
      draw()
    }
    function quizView(id) {
      const m = missions.find(x => x.id === id), qs = shuffle(lessonQs(id)).slice(0, 3)
      main.append(h('div', { class: 'gk-mhead' }, h('span', { class: 'gk-no' }, m.no), h('div', { style: 'flex:1' }, h('h2', {}, `Quiz: ${m.title}`), h('p', {}, '3 questions. Pass mark: 2 right. The questions change every time.'))))
      if (!qs.length) { main.append(h('p', {}, 'No questions for this lesson yet.')); return }
      runSet(`Lesson ${m.no} quiz`, qs, 66, (r, t, pass) => { const o = S.quizzes[id] || {}; S.quizzes[id] = { best: Math.max(o.best || 0, r), last: r, pass: pass || !!o.pass }; save() }, () => go({ name: 'quiz', id }))
    }
    function examView(n) {
      const pool = S.lessonsDone.flatMap(lessonQs), qs = shuffle(pool).slice(0, CK.size)
      main.append(h('div', { class: 'gk-mhead' }, h('span', { class: 'gk-no' }, '📝'), h('div', { style: 'flex:1' }, h('h2', {}, `Checkpoint exam ${n}`), h('p', {}, `${qs.length} random questions from the ${S.lessonsDone.length} lessons you passed. Pass mark: 70%.${pool.some(q => q.t) ? ' Terminal and code questions are in the mix.' : ''}`))))
      runSet(`Exam ${n}`, qs, 70, (r, t, pass) => { const o = S.exams[n] || {}; S.exams[n] = { best: Math.max(o.best || 0, r), total: t, last: r, pass: pass || !!o.pass }; save() }, () => go({ name: 'exam', n }))
    }
    function openHelp() {
      const nm = nextMission()
      const now = current ? h('div', { class: 'gk-help-now' }, h('span', { class: 'gk-chip' }, 'YOU ARE IN MISSION ' + current.m.no), h('h3', {}, current.step || 'All steps done'), h('p', {}, current.how || 'Press the Next mission button under the list.'))
        : h('div', { class: 'gk-help-now' }, h('span', { class: 'gk-chip' }, 'YOUR NEXT STOP'), h('h3', {}, nm ? `Mission ${nm.no}: ${nm.title}` : 'You finished everything'), h('p', {}, nm ? 'Go to the Missions page and press Continue. You play first, the explanation comes after.' : 'Replay any mission, or read the matching concept cards in the course.'))
      modal.replaceChildren(h('div', { class: 'gk-modal' }, h('div', {}, h('h2', {}, 'What do I do now?'), now,
        h('p', {}, h('b', {}, 'How every mission works: '), '1) Jump straight into the mission. The glowing step says exactly what to click. 2) Break things on purpose, that is how it sticks. 3) When you finish, ' + NAR + ' spills the juicy explanation of why it all worked. 4) A mission with no hints earns a star.'),
        h('p', {}, h('button', { class: 'gk-btn', onclick: () => modal.replaceChildren() }, 'Got it')))))
    }
    window.addEventListener('keydown', e => { if (e.key === 'Escape') modal.replaceChildren(); if (e.key === 'h' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) openHelp() })
    function titleScreen() {
      const nm = nextMission(), cv = h('canvas', { class: 'gk-helix', 'aria-hidden': 'true' })
      const close = to => { el.remove(); root.style.visibility = ''; window.removeEventListener('keydown', key); to ? go(to) : music(true, 0) }
      const key = e => { if ((e.code === 'Space' || e.code === 'Enter') && !/BUTTON|A/.test(document.activeElement.tagName)) { e.preventDefault(); close() } }
      const el = h('div', { class: 'gk-titlescr', 'data-testid': 'title-screen' }, cv,
        h('div', { class: 'gk-tt' }, h('span', {}, cfg.kicker || 'LEARNSUITE / MISSION LAB'), h('button', { class: 'gk-link', onclick: () => { muted = !muted; try { localStorage.setItem('gk-muted', muted ? '1' : '0') } catch (e) { /* ignore */ } music(!muted, 0); renderTop(); e2.textContent = muted ? '🔇' : '🔊' } }, '')),
        h('div', { class: 'gk-tc' }, h('div', { class: 'gk-te' }, h('u'), (cfg.eyebrow || 'AN INTERACTIVE SCIENCE ADVENTURE')),
          h('h1', {}, ...(cfg.titleLines || cfg.title).flatMap((l, i) => i ? [h('br'), l] : [l])),
          cfg.tagline ? h('div', { class: 'gk-ts' }, cfg.tagline) : null, h('p', { class: 'gk-tcopy' }, cfg.hook || cfg.intro),
          h('div', { class: 'gk-tact' }, h('button', { class: 'gk-btn', 'data-testid': 'enter', onclick: () => close() }, 'Enter the lab →'),
            S.lessonsDone.length && nm ? h('button', { class: 'gk-btn ghost', 'data-testid': 'continue-title', onclick: () => close({ name: 'mission', id: nm.id, stage: 'do' }) }, `Continue: Mission ${nm.no}`) : null),
          h('div', { class: 'gk-tf' }, (cfg.features || []).map(f => h('span', {}, '◆ ' + f)))),
        h('div', { class: 'gk-tfoot' }, ...(cfg.footer || ['HEADPHONES RECOMMENDED', 'CLICK TO PLAY · H FOR HELP · ESC CLOSES POP-UPS', 'AUTOSAVES IN THIS BROWSER']).map(t => h('span', {}, t))))
      const e2 = el.querySelector('.gk-tt button'); e2.textContent = muted ? '🔇' : '🔊'
      root.style.visibility = 'hidden'; document.body.append(el); (cfg.art === 'neuron' ? neuronArt : cfg.art === 'orbit' ? orbitArt : cfg.art === 'math' ? mathArt : cfg.art === 'rain' ? rainArt : cfg.art === 'candles' ? candleArt : helix)(cv); window.addEventListener('keydown', key)
      const first = () => { music(true, 0); window.removeEventListener('pointerdown', first) }; window.addEventListener('pointerdown', first)
    }
    renderTop(); go({ name: 'home' })
    /* Deep link from other pages (Builder Lab): game index.html#m/<missionId> opens that lesson directly, even if it is still locked. */
    const dl = (location.hash.match(/^#m\/([\w-]+)/) || [])[1], dm = dl && missions.find(x => x.id === dl)
    if (dm) { go({ name: 'mission', id: dm.id, stage: 'do' }); const di = missions.indexOf(dm); if (!unlocked(di)) toast(`Opened out of order. Normally Mission ${di} comes first.`) }
    else if (cfg.titleScreen !== false) titleScreen()
    return { go }
  }
  return { start, h, ns, quiz, sfx }
})()
