/* BUILDER LAB app: dashboard, roadmap, lessons with mastery gating, adaptive tracking, project lab, notebook, library, knowledge graph.
   Plain JS, offline, progress in localStorage 'builderlab_v1'. Gossip voice, no em dashes. */
(() => {
  const KEY = 'builderlab_v1', NS = 'http://www.w3.org/2000/svg'
  const defaults = () => ({ lessons: {}, tags: {}, time: {}, timer: null, notebook: [], library: [], projects: {}, diag: null, gl: [], adv: {}, ask: 0 })
  let S; try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (e) { S = defaults() }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) {} }
  const uid = () => Math.random().toString(36).slice(2, 9)
  const today = () => new Date().toISOString().slice(0, 10)

  /* ---------- tiny DOM helpers ---------- */
  const h = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const k in attrs || {}) { const v = attrs[k]; if (k === 'class') e.className = v; else if (k.startsWith('on')) e[k] = v; else if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v) } kids.flat().forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)) }); return e }
  const svg = (tag, attrs, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); kids.flat().forEach(c => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)) }); return e }
  const toast = t => { const e = h('div', { class: 'toast' }, t); document.body.append(e); setTimeout(() => e.remove(), 2200) }
  const copy = async text => { try { await navigator.clipboard.writeText(text) } catch (e) { const t = h('textarea'); t.value = text; document.body.append(t); t.select(); try { document.execCommand('copy') } catch (e2) {} t.remove() } toast('Copied. Paste it into a Claude chat.') }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a }
  const pct = x => Math.round(x * 100)

  /* ---------- adaptive tracking ---------- */
  const record = (tag, score) => { if (!tag) return; const t = S.tags[tag] || (S.tags[tag] = { h: [], n: 0 }); t.h = t.h.concat(score).slice(-20); t.n++; save() }
  const mastery = tag => { const t = S.tags[tag]; if (!t || !t.h.length) return null; const r = t.h.slice(-8); return r.reduce((a, b) => a + b, 0) / r.length }
  const weakTags = () => Object.keys(S.tags).filter(t => TAGS[t] && S.tags[t].n >= 3 && mastery(t) < 0.6)
  const L = id => S.lessons[id] || (S.lessons[id] = { q: {}, check: null, mast: null, own: '', best: 0, tries: 0 })
  const mastered = id => !!(S.lessons[id] && S.lessons[id].mast && S.lessons[id].mast.passed)
  const lessonById = id => LESSONS.find(l => l.id === id)
  const unlocked = i => i === 0 || mastered(LESSONS[i - 1].id)
  const currentLesson = () => LESSONS.find(l => !mastered(l.id))
  const minutesOn = d => S.time[d] || 0
  const weekMinutes = () => { let m = 0; for (let i = 0; i < 7; i++) { const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); m += minutesOn(d) } return m }
  const TUTOR = 'You are my tutor in a mastery-based Scientific and AI Engineering program. Rules: explain like a friendly gossip but stay scientifically accurate. Be Socratic: ask me questions, give progressive hints (concept, then narrow, then partial solution) before any answer. Be honest: challenge my assumptions, point out logical errors and say why they are wrong, separate facts from speculation, never invent references, label speculation.\n\n'
  const GENS = { percent: ['percentOf', 'percentChange'], growth: ['compound'], ratio: ['ratioScale'], algebra: ['solve1', 'rearrange'], function: ['funcEval'], graph: ['slope'], systems: ['bathtub'] }


  /* ---------- links into the rest of the suite (reuse, never repeat) ---------- */
  const SUBJECT = { MathGuide: 'Math', PhysicsGuide: 'Physics', NeuroGuide: 'Neuroscience', BioChemGuide: 'Biology and Chemistry', CircuitGuide: 'Electronics', CyberGuide: 'Cybersecurity and Python', TradeGuide: 'Trading' }
  const gameDone = (k, id) => { try { const r = JSON.parse(localStorage.getItem(SUITE_GAMES[k].save) || 'null'); return !!(r && r.lessonsDone && r.lessonsDone.includes(id)) } catch (e) { return false } }
  const lessonLink = (k, id) => { const g = SUITE_GAMES[k], l = g.lessons[id], done = gameDone(k, id); return h('div', null, h('a', { href: '../' + g.href + '#m/' + id, target: '_blank', rel: 'noopener' }, `${SUBJECT[g.course]}, ${g.name} lesson ${l[0]}: ${l[1]}`), ' ', h('span', { class: 'chip ' + (done ? 'ok' : '') }, done ? 'done' : 'not done yet')) }
  const cardLink = (c, id) => h('div', null, h('a', { href: '../' + c + '/index.html#c/' + id, target: '_blank', rel: 'noopener' }, `${SUBJECT[c]} concept card: ${SUITE_CARDS[c][id]}`))
  const reuse = (lessons, cards, title) => { lessons = (lessons || []).filter(([k, i]) => SUITE_GAMES[k] && SUITE_GAMES[k].lessons[i]); cards = (cards || []).filter(([c, i]) => SUITE_CARDS[c] && SUITE_CARDS[c][i]); if (!lessons.length && !cards.length) return null; const dn = lessons.filter(([k, i]) => gameDone(k, i)).length; return h('div', { class: 'card', style: 'border-color:#fbbf24' }, h('h3', null, title || 'Already in your suite: reuse it, do not repeat it'), h('p', { class: 'muted' }, 'This is part of the big picture. Click to open the exact lesson (new tab). ' + (lessons.length ? `${dn} of ${lessons.length} lessons done.` : '')), lessons.map(([k, i]) => lessonLink(k, i)), cards.length ? h('div', { class: 'lbl', style: 'margin-top:8px' }, 'Read more:') : null, cards.map(([c, i]) => cardLink(c, i))) }


  /* ---------- in-page Python with a plot(xs, ys) helper ---------- */
  const PY_PRE = 'def plot(xs, ys):\n    print("__PLOT__", xs, "|", ys)\n', PY_PRE_LINES = 2
  const py = src => {
    const r = MiniPy.run(PY_PRE + src), plots = []; let err = r.err
    if (err && err.line) err = Object.assign(Object.create(Object.getPrototypeOf(err)), err, { line: Math.max(1, err.line - PY_PRE_LINES) })
    const out = (r.out || '').split('\n').filter(l => { if (!l.startsWith('__PLOT__ ')) return true; try { const [xs, ys] = l.slice(9).split(' | ').map(t => JSON.parse(t)); plots.push({ xs, ys }) } catch (e) {} return false }).join('\n')
    return { out, err, plots }
  }
  const showPlots = (outEl, plots) => { const old = outEl.nextSibling; if (old && old.className === 'plotbox') old.remove(); if (!plots || !plots.length) return; const cols = ['#5eead4', '#fbbf24', '#f472b6', '#60a5fa']; const box = h('div', { class: 'plotbox' }); box.append(chart(plots.map((p, i) => ({ pts: p.xs.map((x, k) => [x, p.ys[k]]), color: cols[i % 4] })), { xl: 'x', yl: 'y' })); outEl.after(box) }

  /* ---------- diagrams ---------- */
  const flow = spec => h('div', { class: 'flow' }, spec.cols.flatMap((col, i) => [i ? h('div', { class: 'arr' }, '→') : null, h('div', { class: 'col' }, col.map(t => h('div', { class: 'box' }, t)))]))
  const tree = spec => { const walk = kids => h('ul', null, kids.map(k => h('li', null, h('span', { class: 'n' }, k.t), k.kids ? walk(k.kids) : null))); return h('div', { class: 'tree' }, h('span', { class: 'root' }, spec.root), walk(spec.kids)) }
  const chart = (series, o) => {
    const W = 520, Ht = 240, m = { l: 44, r: 12, t: 12, b: 30 }, pts = series.flatMap(s => s.pts)
    const xmin = o.xmin ?? Math.min(...pts.map(p => p[0])), xmax = o.xmax ?? Math.max(...pts.map(p => p[0])), ymin = o.ymin ?? Math.min(0, ...pts.map(p => p[1])), ymax0 = o.ymax ?? Math.max(...pts.map(p => p[1])), ymax = ymax0 === ymin ? ymin + 1 : ymax0
    const X = x => m.l + (x - xmin) / (xmax - xmin || 1) * (W - m.l - m.r), Y = y => Ht - m.b - (y - ymin) / (ymax - ymin) * (Ht - m.t - m.b)
    const g = svg('svg', { class: 'chart', viewBox: `0 0 ${W} ${Ht}` })
    for (let i = 0; i <= 4; i++) { const yv = ymin + (ymax - ymin) * i / 4, xv = xmin + (xmax - xmin) * i / 4; g.append(svg('line', { x1: m.l, x2: W - m.r, y1: Y(yv), y2: Y(yv), stroke: '#18222d' }), svg('text', { x: 4, y: Y(yv) + 4, fill: '#8da1b3', 'font-size': 10 }, +yv.toFixed(1)), svg('text', { x: X(xv) - 8, y: Ht - 12, fill: '#8da1b3', 'font-size': 10 }, +xv.toFixed(1))) }
    if (xmin < 0 && xmax > 0) g.append(svg('line', { x1: X(0), x2: X(0), y1: m.t, y2: Ht - m.b, stroke: '#2a3b4c' }))
    series.forEach(s => g.append(svg('polyline', { points: s.pts.map(p => `${X(p[0])},${Y(p[1])}`).join(' '), fill: 'none', stroke: s.color || '#5eead4', 'stroke-width': 2.5 })))
    g.append(svg('text', { x: W / 2 - 20, y: Ht - 1, fill: '#8da1b3', 'font-size': 11 }, o.xl || ''), svg('text', { x: 4, y: 10, fill: '#8da1b3', 'font-size': 11 }, o.yl || ''))
    return g
  }
  const slide = (label, min, max, step, val, on) => { const out = h('span', { class: 'mono' }, val), inp = h('input', { type: 'range', min, max, step, value: val, oninput: () => { out.textContent = inp.value; on(+inp.value) } }); return h('div', null, h('div', { class: 'lbl' }, label + ': ', out), inp) }

  /* ---------- widgets inside lessons ---------- */
  const WIDGETS = {
    tank() { const st = { a: 8, b: 5, s: 50 }, box = h('div'), out = h('div', { class: 'muted' }); const draw = () => { const pts = []; let lv = st.s; for (let t = 0; t <= 20; t++) { pts.push([t, lv]); lv = Math.max(0, Math.min(100, lv + st.a - st.b)) } box.replaceChildren(chart([{ pts }], { xmin: 0, xmax: 20, ymin: 0, ymax: 100, xl: 'minutes', yl: 'level (L), the STATE' })); out.textContent = st.a === st.b ? 'Inflow equals outflow, so the state never changes. That is an equilibrium.' : `Net change per minute: ${st.a - st.b} L. ${st.a > st.b ? 'It fills until it overflows at 100 L (a limit your model has to know about).' : 'It drains until empty (the model cannot go below 0).'}` }; draw(); return h('div', { class: 'card' }, h('h3', null, 'Play: the bathtub'), h('div', { class: 'grid' }, slide('Tap in (L per minute)', 0, 15, 1, st.a, v => { st.a = v; draw() }), slide('Drain out (L per minute)', 0, 15, 1, st.b, v => { st.b = v; draw() }), slide('Starting level (L)', 0, 100, 5, st.s, v => { st.s = v; draw() })), box, out) },
    growth() { const st = { s: 100, r: 5, n: 20 }, box = h('div'), out = h('div', { class: 'muted' }); const draw = () => { const pts = []; let v = st.s; for (let t = 0; t <= st.n; t++) { pts.push([t, v]); v *= 1 + st.r / 100 } box.replaceChildren(chart([{ pts }], { ymin: 0, xl: 'steps (years)', yl: 'value' })); out.textContent = `After ${st.n} steps: ${pts[pts.length - 1][1].toFixed(1)}. Multiplier each step: ${(1 + st.r / 100).toFixed(2)}. Rule of 72 says it doubles in about ${st.r ? (72 / st.r).toFixed(1) : 'never'} steps.` }; draw(); return h('div', { class: 'card' }, h('h3', null, 'Play: growth by percent'), h('div', { class: 'grid' }, slide('Start', 10, 500, 10, st.s, v => { st.s = v; draw() }), slide('Rate (%)', 0, 20, 1, st.r, v => { st.r = v; draw() }), slide('Steps', 5, 40, 1, st.n, v => { st.n = v; draw() })), box, out) },
    func() { const st = { a: 2, b: 1, c: 0 }, box = h('div'), out = h('div', { class: 'muted' }); const draw = () => { const pts = []; for (let x = -5; x <= 5; x += 0.25) pts.push([x, st.c * x * x + st.a * x + st.b]); box.replaceChildren(chart([{ pts }], { xmin: -5, xmax: 5, ymin: -20, ymax: 20, xl: 'x (input)', yl: 'y (output)' })); out.textContent = `y = ${st.c ? st.c + ' x^2 + ' : ''}${st.a} x + ${st.b}. Slope ${st.a}, intercept ${st.b}. At x = 3: y = ${st.c * 9 + st.a * 3 + st.b}.` }; draw(); return h('div', { class: 'card' }, h('h3', null, 'Play: the function explorer'), h('div', { class: 'grid' }, slide('a (slope)', -5, 5, 0.5, st.a, v => { st.a = v; draw() }), slide('b (intercept)', -10, 10, 1, st.b, v => { st.b = v; draw() }), slide('c (curve, x squared)', -1, 1, 0.25, st.c, v => { st.c = v; draw() })), box, out) },
    sandbox(l) { const ta = h('textarea', { rows: 8, spellcheck: 'false' }), out = h('pre', { class: 'out' }); ta.value = l.sandbox || ''; const run = () => { const r = py(ta.value); out.textContent = (r.out || '') + (r.err ? '\n' + MiniPy.fmtErr(r.err) : ''); showPlots(out, r.plots) }; ta.onkeydown = e => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4 } if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run() }; return h('div', { class: 'card' }, h('h3', null, 'Play: practice box (small Python, Ctrl+Enter runs it)'), ta, h('div', { class: 'row' }, h('button', { class: 'main', onclick: run }, '▶ Run')), out) }
  }

  /* ---------- questions ---------- */
  const hintsFor = q => (q.hints && q.hints.length ? q.hints : [`This is a "${TAGS[q.tag] ? TAGS[q.tag].name : 'core'}" question. Find that idea in the lesson explanation.`, q.t === 'mcq' ? 'Cross out the options that clearly cannot be right, then compare the rest.' : 'Write down what you know and what you need, then connect them.', TAGS[q.tag] ? TAGS[q.tag].alts[0] : 'Try a small example by hand.'])
  const numOk = (q, v) => v !== '' && !isNaN(+v) && Math.abs(+v - q.ans) <= (q.tol || 0) + 1e-9
  const claudeReview = (q, text) => copy(TUTOR + `Question: ${q.q}\n\nMy answer:\n${text || '(empty)'}\n\nPlease do NOT give the answer. Tell me honestly whether my reasoning is right, point out any logic errors, and give me one hint.`)

  /* Practice question: hints ladder, solution on request, records the result once. */
  function practiceQ(q0, ctx) {
    let q = q0.t === 'gen' ? GEN[q0.g]() : q0
    const box = h('div', { class: 'q' }); let recorded = false, hintN = 0, solved = false
    const rec = s => { if (recorded) return; recorded = true; record(q.tag, s); if (ctx.key) { L(ctx.lesson).q[ctx.key] = s; save() } }
    const build = () => {
      recorded = false; hintN = 0; solved = false; box.replaceChildren()
      const fb = h('div', { class: 'fb' }), hintBox = h('div'), solBox = h('div'), hbtn = h('button', { class: 'ghost' }, '💡 Hint 1')
      const showSol = () => { if (!solved && !recorded) rec(0); solBox.replaceChildren(h('div', { class: 'sol' }, 'Solution: ' + (q.sol || q.why || (q.t === 'mcq' ? q.opts[q.a] : String(q.ans))))) }
      hbtn.onclick = () => { const hs = hintsFor(q); if (hintN < hs.length) { hintBox.append(h('div', { class: 'hint' }, `Hint ${hintN + 1}: ${hs[hintN]}`)); hintN++; hbtn.textContent = hintN < hs.length ? `💡 Hint ${hintN + 1}` : '📖 Show solution' } else showSol() }
      box.append(h('div', { class: 'row' }, h('span', { class: 'chip' }, TAGS[q.tag] ? TAGS[q.tag].name : ''), q0.t === 'gen' ? h('button', { class: 'ghost', onclick: () => { q = GEN[q0.g](); build() } }, '↻ New one') : null), h('div', { class: 'qt' }, q.q))
      const score = () => (hintN ? 0.5 : 1)
      if (q.t === 'mcq') {
        const order = shuffle(q.opts.map((_, i) => i)), opts = h('div', { class: 'opts' })
        order.forEach(i => { const b = h('button', { class: 'opt' }, q.opts[i]); b.onclick = () => { if (solved) return; if (i === q.a) { solved = true; b.classList.add('right'); fb.className = 'fb good'; fb.textContent = 'Yes. ' + (q.why || ''); rec(score()) } else { b.classList.add('wrong'); b.disabled = true; fb.className = 'fb bad'; fb.textContent = 'Not quite. Use a hint or try another option.'; rec(0) } }; opts.append(b) })
        box.append(opts, fb, h('div', { class: 'row' }, hbtn), hintBox, solBox)
      } else if (q.t === 'num') {
        const inp = h('input', { type: 'text', inputmode: 'decimal', placeholder: 'your answer', size: 12 }), go = () => { if (solved) return; if (numOk(q, inp.value.trim())) { solved = true; fb.className = 'fb good'; fb.textContent = 'Yes. ' + (q.why || q.sol || ''); rec(score()) } else { fb.className = 'fb bad'; fb.textContent = 'Not quite. Try again, or take a hint.'; rec(0) } }
        inp.onkeydown = e => { if (e.key === 'Enter') go() }
        box.append(h('div', { class: 'row' }, inp, h('button', { class: 'main', onclick: go }, 'Check')), fb, h('div', { class: 'row' }, hbtn), hintBox, solBox)
      } else if (q.t === 'text') {
        const ta = h('textarea', { rows: 4, placeholder: 'Write your reasoning or prediction here first...' }), rate = h('div', { class: 'row' }), ask = h('button', { class: 'ghost', onclick: () => claudeReview(q, ta.value) }, '🤖 Ask Claude to review my answer')
        const sol = () => { solBox.replaceChildren(h('div', { class: 'sol' }, 'Solution: ' + q.sol)); rate.replaceChildren(h('span', { class: 'muted' }, 'Be honest, how did you do?'), ...[['Got it', 1], ['Partly', 0.5], ['Missed it', 0]].map(([t, v]) => h('button', { onclick: () => { if (solved) return; solved = true; rec(hintN ? Math.min(v, 0.5) : v); fb.className = 'fb good'; fb.textContent = 'Logged. Missed ones come back as exercises.' } }, t))) }
        hbtn.onclick = () => { const hs = hintsFor(q); if (hintN < hs.length) { hintBox.append(h('div', { class: 'hint' }, `Hint ${hintN + 1}: ${hs[hintN]}`)); hintN++; hbtn.textContent = hintN < hs.length ? `💡 Hint ${hintN + 1}` : '📖 Show solution' } else sol() }
        box.append(ta, h('div', { class: 'row' }, hbtn, h('button', { class: 'ghost', onclick: sol }, 'Skip to solution'), ask), hintBox, solBox, rate, fb)
      } else if (q.t === 'code') {
        const ta = h('textarea', { rows: 7, spellcheck: 'false' }), out = h('pre', { class: 'out' }); ta.value = q.starter || ''
        ta.onkeydown = e => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4 } if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run() }
        const run = () => { const r = py(ta.value); out.textContent = (r.out || '') + (r.err ? '\n' + MiniPy.fmtErr(r.err) : ''); showPlots(out, r.plots); if (r.err) { fb.className = 'fb bad'; fb.textContent = 'Python hit an error. Read the message above: it names the line.'; return } const v = q.check(r.out || '', ta.value, r.plots); if (v === true) { fb.className = 'fb good'; fb.textContent = 'Correct. It runs and gives the right result.'; if (!solved) { solved = true; rec(score()) } } else { fb.className = 'fb bad'; fb.textContent = 'It runs, but not right yet: ' + v; rec(0) } }
        box.append(ta, h('div', { class: 'row' }, h('button', { class: 'main', onclick: run }, '▶ Run (Ctrl+Enter)'), hbtn, h('button', { class: 'ghost', onclick: () => claudeReview(q, ta.value) }, '🤖 Ask Claude to review my code')), out, fb, hintBox, solBox)
      }
    }
    build(); return box
  }

  /* Exam style set: no hints, one shot per question, graded on submit. Used by the knowledge check and the mastery assessment. */
  function examSet(qs0, onDone, label) {
    const qs = qs0.map(q => (q.t === 'gen' ? GEN[q.g]() : q)), wrap = h('div'), state = qs.map(() => ({ val: '', ok: false })), res = h('div')
    qs.forEach((q, i) => {
      const card = h('div', { class: 'q' }, h('div', { class: 'row' }, h('span', { class: 'chip' }, TAGS[q.tag] ? TAGS[q.tag].name : ''), h('span', { class: 'chip' }, `Question ${i + 1}`)), h('div', { class: 'qt' }, q.q))
      if (q.t === 'mcq') { const order = shuffle(q.opts.map((_, k) => k)), opts = h('div', { class: 'opts' }); order.forEach(k => { const b = h('button', { class: 'opt', 'data-k': k }, q.opts[k]); b.onclick = () => { opts.querySelectorAll('.opt').forEach(x => x.classList.remove('wrong', 'right')); b.classList.add('right'); state[i].val = k }; opts.append(b) }); card.append(opts) }
      else if (q.t === 'num') { const inp = h('input', { type: 'text', inputmode: 'decimal', placeholder: 'answer', size: 12 }); inp.oninput = () => { state[i].val = inp.value.trim() }; card.append(inp) }
      else if (q.t === 'code') { const ta = h('textarea', { rows: 6, spellcheck: 'false' }), out = h('pre', { class: 'out' }); ta.value = q.starter || ''; const run = () => { const r = py(ta.value); out.textContent = (r.out || '') + (r.err ? '\n' + MiniPy.fmtErr(r.err) : ''); showPlots(out, r.plots); state[i].ok = !r.err && q.check(r.out || '', ta.value, r.plots) === true; out.textContent += state[i].ok ? '\n(passes the check)' : '\n(does not pass yet)' }; ta.onkeydown = e => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4 } }; card.append(ta, h('div', { class: 'row' }, h('button', { onclick: run }, '▶ Run and test')), out) }
      wrap.append(card)
    })
    const submit = h('button', { class: 'main' }, 'Submit answers')
    submit.onclick = () => {
      submit.disabled = true; let right = 0; const missed = [], cards = wrap.querySelectorAll('.q')
      qs.forEach((q, i) => { let ok = false; if (q.t === 'mcq') ok = state[i].val === q.a; else if (q.t === 'num') ok = numOk(q, state[i].val); else if (q.t === 'code') ok = state[i].ok; record(q.tag, ok ? 1 : 0); if (ok) right++; else missed.push(q); cards[i].append(h('div', { class: 'fb ' + (ok ? 'good' : 'bad') }, ok ? 'Correct. ' + (q.why || '') : 'Missed. ' + (q.sol || q.why || (q.t === 'mcq' ? 'Answer: ' + q.opts[q.a] : 'Answer: ' + q.ans)))) })
      onDone({ right, total: qs.length, missed, score: right / qs.length }, res)
    }
    return h('div', null, wrap, h('div', { class: 'row' }, submit), res)
  }

  /* ---------- lesson view ---------- */
  function weakPanel(l) {
    const weak = l.tags.filter(t => weakTags().includes(t)); if (!weak.length) return null
    const t = weak[0], info = TAGS[t], st = S.tags[t], alt = info.alts[st.n % info.alts.length], extra = h('div')
    return h('div', { class: 'card weak' }, h('h3', null, `Weak spot: ${info.name} (${pct(mastery(t))}% recent)`), h('p', null, 'You keep missing this one, so here is a DIFFERENT way to see it, not the same explanation again:'), h('p', null, alt), h('div', { class: 'row' }, info.lesson !== l.id ? h('a', { class: 'btn', href: '#/lesson/' + info.lesson }, 'Prerequisite lesson: ' + lessonById(info.lesson).title) : null, GENS[t] ? h('button', { class: 'main', onclick: () => { extra.replaceChildren(...[0, 1, 2].map(() => practiceQ({ t: 'gen', g: GENS[t][Math.floor(Math.random() * GENS[t].length)] }, { lesson: l.id }))) } }, 'Generate new exercises') : null), extra)
  }
  function masterySection(l, isLocked) {
    const holder = h('div'), draw = () => {
      const pool = shuffle(l.mastery).slice(0, 5), ownTa = h('textarea', { rows: 5, placeholder: 'Explain it in your own words (at least 25 words)...' }); ownTa.value = L(l.id).own || ''
      const asked = h('button', { class: 'ghost', onclick: () => copy(TUTOR + `Lesson: ${l.title}\nPrompt: ${l.own}\n\nMy explanation:\n${ownTa.value || '(empty)'}\n\nPlease do not rewrite it for me. Tell me honestly what is right, what is wrong or missing, and ask me one follow-up question.`) }, '🤖 Ask Claude to review my explanation')
      const exam = examSet(pool, (r, resEl) => {
        const words = ownTa.value.trim().split(/\s+/).filter(Boolean).length, st = L(l.id); st.own = ownTa.value; st.tries++; st.best = Math.max(st.best, r.score)
        const pass = r.score >= 0.8 && words >= 25; st.mast = { passed: pass || (st.mast && st.mast.passed), score: r.score, date: today() }
        if (words >= 25) S.notebook.unshift({ id: uid(), type: 'note', title: 'In my own words: ' + l.title, body: ownTa.value, tags: [l.id], date: today() })
        save(); resEl.replaceChildren(h('div', { class: 'card ' + (pass ? 'hot' : 'weak') }, h('h3', null, pass ? `Mastered (${pct(r.score)}%)` : `Not yet (${pct(r.score)}%, need 80% and your own-words explanation)`), words < 25 ? h('p', { class: 'muted' }, `Your explanation has ${words} words. Write at least 25 so you actually process it.`) : null, !pass && r.missed.length ? h('div', null, h('p', null, 'What to fix:'), ...[...new Set(r.missed.map(m => m.tag))].map(t => TAGS[t] ? h('p', null, h('b', null, TAGS[t].name + ': '), TAGS[t].alts[S.tags[t].n % TAGS[t].alts.length]) : null)) : null, h('div', { class: 'row' }, pass ? (LESSONS[LESSONS.indexOf(l) + 1] ? h('a', { class: 'btn main', href: '#/lesson/' + LESSONS[LESSONS.indexOf(l) + 1].id }, 'Next lesson →') : h('a', { class: 'btn main', href: '#/' }, 'Back to the dashboard')) : h('button', { class: 'main', onclick: () => { holder.replaceChildren(); draw() } }, 'Retry with fresh questions'))))
      }); holder.append(h('div', { class: 'q' }, h('b', null, 'In your own words'), h('p', { class: 'muted' }, l.own), ownTa, h('div', { class: 'row' }, asked)), exam)
    }
    draw(); return holder
  }
  function lessonView(id) {
    const l = lessonById(id); if (!l) return h('div', null, 'Lesson not found.'); const i = LESSONS.indexOf(l), open = unlocked(i), st = L(id)
    const v = h('div'), sec = (n, title, body, openIt) => h('details', { class: 'sec', open: !!openIt }, h('summary', null, h('span', { class: 'no' }, n), title), h('div', { class: 'in' }, body))
    v.append(h('div', { class: 'row' }, h('a', { href: '#/phase/1' }, '← Phase 1'), h('span', { class: 'chip' }, `Week ${l.week}`), h('span', { class: 'chip' }, `about ${l.minutes} min`), mastered(id) ? h('span', { class: 'chip ok' }, 'Mastered') : null), h('h1', null, l.title))
    const wp = weakPanel(l); if (wp) v.append(wp)
    const ru = reuse(l.suite, l.cards); if (ru) v.append(ru)
    if (!open) {
      v.append(h('div', { class: 'card lock' }, h('h3', null, '🔒 Locked'), h('p', null, `Master "${LESSONS[i - 1].title}" first. Mastery means passing its assessment, not clicking done.`), h('p', null, 'Already know this stuff? Test out: pass the mastery assessment below and this lesson unlocks.'), h('a', { class: 'btn', href: '#/lesson/' + LESSONS[i - 1].id }, 'Go to the previous lesson')), sec(12, 'Mastery assessment (test out)', masterySection(l, true), true))
      return v
    }
    v.append(sec(1, 'Learning objective', h('p', null, l.objective), true), sec(2, 'Visual overview', flow(l.overview), true), sec(3, 'Concept architecture', h('div', null, tree(l.arch), h('p', { class: 'muted' }, 'How this connects to what you already know:'), h('ul', null, l.connects.map(c => h('li', null, c)))), true), sec(4, 'Explanation (the gossip version)', h('div', null, l.explain.map(p => h('p', null, p))), true), sec(5, 'Practical examples', h('div', null, l.examples.map(e => h('div', { class: 'card' }, h('b', null, e.t), h('pre', { class: 'out' }, e.b))), l.widget ? WIDGETS[l.widget](l) : null), true),
      sec(6, 'Socratic questions (predict first, hints only when stuck)', h('div', null, l.socratic.map((q, k) => practiceQ(q, { lesson: id, key: 's' + k }))), true), sec(7, 'Exercises (fresh numbers every time)', h('div', null, l.exercises.map((q, k) => practiceQ(q, { lesson: id, key: 'e' + k }))), true),
      sec('8 and 9', 'Progressive hints and solution explanations', h('p', null, 'Built into every question above. Hint 1 names the idea, hint 2 narrows it, hint 3 gives a partial solution, and the full solution only appears when you ask. Using hints lowers your score for that question on purpose.')),
      sec(10, 'Summary', h('ul', null, l.summary.map(s => h('li', null, s))), true), sec(11, 'Knowledge check (graded, feeds your weak-spot tracker)', examSet(l.check, (r, resEl) => { L(id).check = { score: r.score, date: today() }; save(); resEl.replaceChildren(h('div', { class: 'card' }, `Knowledge check: ${r.right} of ${r.total}. ${r.score >= 0.8 ? 'Solid. Go take the mastery assessment.' : 'Shaky spots show up in your dashboard. Redo the exercises above before the mastery assessment.'}`)) }), true), sec(12, 'Mastery assessment (this is the gate)', masterySection(l, false), mastered(id) ? false : true))
    return v
  }

  /* ---------- dashboard ---------- */
  function timerCard() {
    const c = h('div', { class: 'card' }), draw = () => {
      const wk = weekMinutes(), tdy = minutesOn(today()), running = S.timer
      c.replaceChildren(h('h3', null, '⏱ Study time'), h('div', { class: 'row' }, h('span', { class: 'chip' }, `Today ${tdy} min`), h('span', { class: 'chip ' + (wk >= 360 ? 'ok' : '') }, `Last 7 days ${(wk / 60).toFixed(1)} h of 6 to 8 h`)), h('div', { class: 'bar' }, h('i', { style: `width:${Math.min(100, wk / 480 * 100)}%` })), h('div', { class: 'row', style: 'margin-top:8px' }, running ? h('button', { class: 'main', onclick: () => { const m = Math.max(1, Math.round((Date.now() - running.start) / 60000)); S.time[today()] = minutesOn(today()) + m; S.timer = null; save(); draw(); toast(`Logged ${m} min`) } }, '■ Stop and log') : h('button', { class: 'main', onclick: () => { S.timer = { start: Date.now() }; save(); draw() } }, '▶ Start a session'), h('button', { class: 'ghost', onclick: () => { const m = parseInt(prompt('Minutes to add?') || '0', 10); if (m > 0) { S.time[today()] = minutesOn(today()) + m; save(); draw() } } }, '+ add minutes'), running ? h('span', { class: 'muted' }, 'Session running since ' + new Date(running.start).toLocaleTimeString()) : null))
    }; draw(); return c
  }
  function dashboard() {
    const v = h('div'), cur = currentLesson(), done = LESSONS.filter(l => mastered(l.id)).length
    v.append(h('h1', null, 'Builder Lab'), h('p', { class: 'muted' }, 'Scientific and AI Engineering program. Goal: become a computational systems builder. Mastery decides what is next, not the calendar.'))
    if (!S.diag) v.append(h('div', { class: 'card hot' }, h('h3', null, 'Start here: the 10 minute diagnostic'), h('p', null, '12 quick questions. No hints, no pressure. It shows where to start and which basics are shaky.'), h('a', { class: 'btn main', href: '#/assess' }, 'Take the diagnostic')))
    v.append(h('div', { class: 'grid' },
      h('div', { class: 'card hot' }, h('h3', null, 'Right now'), h('p', { class: 'muted' }, 'Phase 1, Foundations'), cur ? h('div', null, h('p', null, h('b', null, cur.title)), h('p', { class: 'muted' }, `Week ${cur.week}, about ${cur.minutes} min`), h('a', { class: 'btn main', href: '#/lesson/' + cur.id }, 'Continue lesson')) : h('p', null, 'All ready lessons mastered. Do the Phase 1 projects and the milestone next, then ask for Phase 2.')),
      h('div', { class: 'card' }, h('h3', null, 'Progress'), h('p', { class: 'muted' }, `${done} of ${LESSONS.length} ready lessons mastered`), h('div', { class: 'bar' }, h('i', { style: `width:${done / LESSONS.length * 100}%` })), h('p', { class: 'muted' }, 'Phase 1 lessons are built (weeks 1 to 5), then the projects and the milestone. Phases 2 to 7 are outlines on purpose.'), h('a', { href: '#/coverage' }, 'See what is reused, built or missing')),
      timerCard()))
    const proj = PROJECTS.filter(p => !p.idea), pdone = proj.filter(p => (S.projects[p.id] || {}).status === 'done')
    const weak = weakTags(), tags = Object.keys(TAGS)
    v.append(h('div', { class: 'grid' },
      h('div', { class: 'card' }, h('h3', null, 'Upcoming lessons'), LESSONS.filter(l => !mastered(l.id)).slice(0, 4).map(l => h('div', null, h('a', { href: '#/lesson/' + l.id }, (unlocked(LESSONS.indexOf(l)) ? '' : '🔒 ') + l.title)))),
      h('div', { class: 'card' }, h('h3', null, 'Weak areas'), weak.length ? weak.map(t => h('div', null, h('a', { href: '#/lesson/' + TAGS[t].lesson }, `${TAGS[t].name}: ${pct(mastery(t))}% recent`))) : h('p', { class: 'muted' }, 'No weak spots flagged yet. They appear after 3 or more tries below 60%.')),
      h('div', { class: 'card' }, h('h3', null, 'Projects'), h('p', { class: 'muted' }, `${pdone.length} of ${proj.length} phase 1 projects completed`), h('a', { href: '#/projects' }, 'Open the project lab')),
      h('div', { class: 'card' }, h('h3', null, 'Research questions'), (S.notebook.filter(n => n.type === 'question').slice(0, 4).map(n => h('div', null, '? ' + n.title))).length ? S.notebook.filter(n => n.type === 'question').slice(0, 4).map(n => h('div', null, '? ' + n.title)) : h('p', { class: 'muted' }, 'None yet. Questions you write in the notebook show up here.'), h('a', { href: '#/notebook' }, 'Open the notebook'))))
    v.append(h('div', { class: 'card' }, h('h3', null, 'Knowledge mastery (recent results per concept)'), h('div', { class: 'grid' }, tags.map(t => { const m = mastery(t); return h('div', null, h('div', { class: 'lbl' }, `${TAGS[t].name}: ${m == null ? 'not tested yet' : pct(m) + '%'}`), h('div', { class: 'bar' }, h('i', { style: `width:${m == null ? 0 : m * 100}%;background:${m != null && m < 0.6 ? '#fbbf24' : '#5eead4'}` }))) }))))
    return v
  }


  /* ---------- coverage map: reuse vs built vs gap ---------- */
  const ST = { both: ['Suite + built here', 'ok'], built: ['Built here', 'ok'], reuse: ['In your suite (link)', 'gold'], card: ['Cards only', 'gold'], gap: ['GAP: must be built', 'bad'] }
  function coverage() {
    const v = h('div', null, h('h1', null, 'Coverage map'), h('p', { class: 'muted' }, 'For every topic in the program: does a lesson already exist in your suite, did Builder Lab build one, or is it still missing? Gaps are what gets built next, never repeated content.')), n = {}
    COVERAGE.forEach(c => { n[c[2]] = (n[c[2]] || 0) + 1 })
    v.append(h('div', { class: 'card hot' }, h('div', { class: 'row' }, Object.keys(ST).map(k => h('span', { class: 'chip ' + ST[k][1] }, `${ST[k][0]}: ${n[k] || 0}`))), h('p', { class: 'muted' }, `${COVERAGE.length} topics. ${n.gap || 0} have nothing yet and ${n.card || 0} have only concept cards, so those ${(n.gap || 0) + (n.card || 0)} are the build list.`)))
    PHASES.forEach(p => { const rows = COVERAGE.filter(c => c[0] === p.n); v.append(h('h2', null, `Phase ${p.n}: ${p.short}`), h('table', { class: 't' }, rows.map(c => h('tr', null, h('td', null, c[1]), h('td', null, h('span', { class: 'chip ' + ST[c[2]][1] }, ST[c[2]][0])), h('td', { class: 'muted' }, c[3]))))) })
    const todo = COVERAGE.filter(c => c[2] === 'gap' || c[2] === 'card'); v.append(h('h2', null, 'Build list (in order)'), h('ol', null, todo.map(c => h('li', null, `Phase ${c[0]}: ${c[1]}`))))
    return v
  }

  /* ---------- roadmap and phases ---------- */
  function roadmap() {
    const v = h('div'), W = 1140, pos = PHASES.map((p, i) => [70 + i * 150, i % 2 ? 190 : 80]), g = svg('svg', { viewBox: `0 0 ${W} 300`, style: 'min-width:860px;width:100%' })
    g.append(svg('defs', null, svg('marker', { id: 'ar', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, svg('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#5eead4' }))))
    const edge = (a, b, dim) => { const [x1, y1] = pos[a - 1], [x2, y2] = pos[b - 1], my = Math.min(y1, y2) - (dim ? 70 : 0) + (dim ? 0 : 0); g.append(svg('path', { d: `M${x1 + 50} ${y1 + 22} Q ${(x1 + x2) / 2 + 50} ${dim ? 290 : (y1 + y2) / 2 + 20} ${x2 - 6} ${y2 + 22}`, fill: 'none', stroke: dim ? '#2c4a5a' : '#5eead4', 'stroke-width': dim ? 1.5 : 2, 'stroke-dasharray': dim ? '5 4' : '', 'marker-end': 'url(#ar)' })) }
    for (let i = 1; i < 7; i++) edge(i, i + 1, false); PHASE_DEPS.filter(([a, b]) => b - a > 1).forEach(([a, b]) => edge(a, b, true))
    PHASES.forEach((p, i) => { const [x, y] = pos[i], ready = p.n === 1, done = LESSONS.filter(l => mastered(l.id)).length; const a = svg('a', { href: '#/phase/' + p.n, style: 'cursor:pointer' }, svg('rect', { x, y, width: 128, height: 54, rx: 12, fill: '#0d141c', stroke: p.color, 'stroke-width': ready ? 2.5 : 1.5 }), svg('text', { x: x + 10, y: y + 20, fill: p.color, 'font-size': 13, 'font-weight': 700 }, `Phase ${p.n}`), svg('text', { x: x + 10, y: y + 37, fill: '#e8f0f7', 'font-size': 12 }, p.short), svg('text', { x: x + 10, y: y + 50, fill: '#8da1b3', 'font-size': 10 }, ready ? `${done}/${LESSONS.length} mastered` : 'outline'), svg('text', { x: x + 4, y: y - 6, fill: '#8da1b3', 'font-size': 10 }, 'months ' + p.months)); g.append(a) })
    v.append(h('h1', null, 'Visual roadmap'), h('p', { class: 'muted' }, 'Solid arrows are the main path. Dashed arrows are extra dependencies (for example statistics and programming both feed machine learning). Click a phase.'), h('div', { class: 'gscroll' }, g))
    v.append(h('div', { class: 'card' }, h('h3', null, 'The loop behind everything'), flow({ cols: [['UNSOLVED PROBLEM'], ['Math + science + computing + engineering'], ['Model / simulation / prototype'], ['Experiment + data + validation'], ['Revised model'], ['New knowledge or prototype']] })))
    return v
  }
  function phaseView(n) {
    const p = PHASES[n - 1]; if (!p) return h('div', null, 'No such phase.'); const v = h('div'), prereq = [n > 1 ? n - 1 : null, ...PHASE_DEPS.filter(d => d[1] === n).map(d => d[0])].filter(Boolean)
    v.append(h('div', { class: 'row' }, h('a', { href: '#/roadmap' }, '← Roadmap'), h('span', { class: 'chip', style: `color:${p.color};border-color:${p.color}` }, 'Months ' + p.months)), h('h1', null, `Phase ${n}: ${p.name}`), h('div', { class: 'card' }, h('b', null, 'Objective'), h('p', null, p.objective), prereq.length ? h('p', { class: 'muted' }, 'Depends on: ' + [...new Set(prereq)].map(x => 'phase ' + x).join(', ')) : null))
    v.append(h('div', { class: 'grid' }, h('div', { class: 'card' }, h('h3', null, 'Subjects'), h('ul', null, p.subjects.map(s => h('li', null, s)))), h('div', { class: 'card' }, h('h3', null, 'Tools'), h('ul', null, p.tools.map(s => h('li', null, s))), null)))
    const adv = S.adv[n] || (S.adv[n] = []); v.append(h('div', { class: 'card' }, h('h3', null, 'Advancement requirements (be honest, tick only what you can actually do)'), p.advance.map((a, i) => h('label', { style: 'display:block;margin:4px 0' }, h('input', { type: 'checkbox', checked: adv.includes(i), onchange: e => { if (e.target.checked) adv.push(i); else adv.splice(adv.indexOf(i), 1); save() } }), ' ' + a))))
    const rp = reuse(p.links, p.cards, 'Already in your suite for this phase: reuse it, do not repeat it'); if (rp) v.append(rp)
    if (n === 1) {
      v.append(h('h2', null, 'Weekly plan'), ...P1_WEEKS.map(w => h('div', { class: 'card' }, h('b', null, `Week ${w.w}: ${w.title}`), h('div', null, w.lessons ? w.lessons.map(id => { const l = lessonById(id), i = LESSONS.indexOf(l); return h('div', null, h('a', { href: '#/lesson/' + id }, `${mastered(id) ? '✅' : unlocked(i) ? '▶' : '🔒'} ${l.title}`)) }) : null, w.outline ? h('div', { class: 'muted' }, 'Outline: ' + w.outline.join(' | ')) : null, (w.projects || []).map(pid => h('div', null, h('a', { href: '#/project/' + pid }, '🛠 Project: ' + PROJECTS.find(x => x.id === pid).title)))))))
    }
    const pr = PROJECTS.filter(x => x.phase === n); if (pr.length) v.append(h('h2', null, 'Projects'), h('div', { class: 'grid' }, pr.map(x => h('a', { class: 'card', href: '#/project/' + x.id, style: 'color:inherit;text-decoration:none' }, h('b', null, x.title), h('p', { class: 'muted' }, x.objective), h('span', { class: 'chip' }, x.idea ? 'idea' : (S.projects[x.id] || {}).status || 'planned')))))
    return v
  }

  /* ---------- diagnostic ---------- */
  function assess() {
    const v = h('div'); v.append(h('h1', null, 'Starting diagnostic'))
    const showResult = d => { const keys = Object.keys(d.scores), weak = keys.filter(k => d.scores[k] < 0.6), strong = keys.filter(k => d.scores[k] >= 0.99); const start = LESSONS[0], skip = LESSONS.filter(l => l.tags.some(t => d.scores[t] !== undefined) && l.tags.every(t => d.scores[t] === undefined || d.scores[t] >= 0.99)); return h('div', { class: 'card hot' }, h('h3', null, `Score: ${d.right} of ${d.total}`), h('p', null, 'Shaky: ' + (weak.length ? weak.map(k => TAGS[k].name).join(', ') : 'nothing flagged')), h('p', null, 'Solid: ' + (strong.length ? strong.map(k => TAGS[k].name).join(', ') : 'none perfect yet')), h('p', null, `Start at: ${start.title}. You go in order and earn mastery. Shaky concepts get extra exercises automatically.`), skip.length ? h('p', null, 'You scored perfectly on the basics for: ' + skip.map(l => l.title).join('; ') + '. You can test out of those by passing their mastery assessment.') : null, h('div', { class: 'row' }, h('a', { class: 'btn main', href: '#/lesson/' + start.id }, 'Start there'), h('button', { class: 'ghost', onclick: () => copy(TUTOR + `My diagnostic result: ${d.right} of ${d.total}. Shaky: ${weak.join(', ') || 'none'}. Please quiz me Socratically on the shakiest concept, one question at a time.`) }, '🤖 Ask Claude to quiz me on weak spots'), h('button', { class: 'ghost', onclick: () => { S.diag = null; save(); route() } }, 'Retake'))) }
    if (S.diag) { v.append(showResult(S.diag)); return v }
    v.append(h('p', { class: 'muted' }, 'No hints, one shot each. Wrong answers are useful: they tell the lab what to teach you first.'), examSet(DIAG, (r, resEl) => { const per = {}; DIAG.forEach((q, i) => { per[q.tag] = per[q.tag] || [0, 0]; per[q.tag][1]++; if (!r.missed.includes(q)) per[q.tag][0]++ }); const scores = {}; Object.keys(per).forEach(k => { scores[k] = per[k][0] / per[k][1] }); S.diag = { date: today(), right: r.right, total: r.total, scores }; save(); resEl.replaceChildren(showResult(S.diag)) }))
    return v
  }

  /* ---------- project lab ---------- */
  const mdOf = (p, w) => `# ${p.title}\n\nStatus: ${w.status}\n\n## Objective\n${w.objective}\n\n## Architecture\n${w.arch}\n\n## Requirements\n${p.req.map(r => `- ${r}`).join('\n')}\n\n## Tasks\n${w.tasks.map(t => `- [${t.done ? 'x' : ' '}] ${t.t}`).join('\n')}\n\n## Code\n\`\`\`python\n${w.code}\n\`\`\`\n\n## Experiments\n${w.exp}\n\n## Results\n${w.res}\n\n## Documentation\n${w.doc}\n\n## Evaluation\n${p.eval.map(r => `- ${r}`).join('\n')}\n\n${w.evalNotes}\n\n## Lessons learned\n${w.learned}\n`
  const download = (name, text) => { const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/markdown' })), download: name }); document.body.append(a); a.click(); a.remove() }
  function projectList() {
    const v = h('div', null, h('h1', null, 'Project laboratory'), h('p', { class: 'muted' }, 'Each project is a workspace: objective, architecture, requirements, tasks, code, experiments, results, documentation, evaluation and lessons learned. Phase 1 projects are detailed, later ones are ideas.'))
    PHASES.forEach(ph => { const list = PROJECTS.filter(p => p.phase === ph.n); v.append(h('h2', null, `Phase ${ph.n}: ${ph.short}`), h('div', { class: 'grid' }, list.map(p => h('a', { class: 'card', href: '#/project/' + p.id, style: 'color:inherit;text-decoration:none' }, h('b', null, p.title), h('p', { class: 'muted' }, p.objective), h('span', { class: 'chip ' + ((S.projects[p.id] || {}).status === 'done' ? 'ok' : '') }, p.idea ? 'idea' : (S.projects[p.id] || {}).status || 'planned'))))) })
    return v
  }
  function projectView(id) {
    const p = PROJECTS.find(x => x.id === id); if (!p) return h('div', null, 'Project not found.')
    const w = S.projects[id] || (S.projects[id] = { status: 'planned', objective: p.objective, arch: p.arch || '', tasks: (p.tasks || []).map(t => ({ t, done: false })), code: p.starter || '', exp: '', res: '', doc: '', evalNotes: '', learned: '' })
    const v = h('div'), area = (label, key, rows) => { const ta = h('textarea', { rows: rows || 4 }); ta.value = w[key] || ''; ta.oninput = () => { w[key] = ta.value; save() }; return h('div', { class: 'card' }, h('h3', null, label), ta) }
    v.append(h('div', { class: 'row' }, h('a', { href: '#/projects' }, '← Projects'), h('span', { class: 'chip' }, 'Phase ' + p.phase)), h('h1', null, p.title))
    if (p.idea) { v.append(h('div', { class: 'card' }, h('p', null, p.objective), h('p', { class: 'muted' }, 'This is an idea card. The full workspace (requirements, tasks, starter code) will be generated when you reach phase ' + p.phase + '.'))); return v }
    const sel = h('select', { onchange: e => { w.status = e.target.value; save() } }, ['planned', 'in progress', 'done'].map(s => h('option', { value: s, selected: w.status === s }, s)))
    v.append(h('div', { class: 'card' }, h('div', { class: 'row' }, h('b', null, 'Status:'), sel, h('button', { onclick: () => download(p.id + '.md', mdOf(p, w)) }, '⬇ Export as Markdown'), h('button', { class: 'ghost', onclick: () => copy(TUTOR + `Review my project "${p.title}". Objective: ${w.objective}\nArchitecture: ${w.arch}\nCode:\n${w.code}\nMy results: ${w.res}\nPlease find failure modes, challenge my assumptions and suggest tests. Do not rewrite it for me.`) }, '🤖 Ask Claude to review'))), area('Objective', 'objective', 3), area('Architecture', 'arch', 3))
    v.append(h('div', { class: 'card' }, h('h3', null, 'Requirements'), h('ul', null, p.req.map(r => h('li', null, r)))), h('div', { class: 'card' }, h('h3', null, 'Tasks'), w.tasks.map(t => h('label', { style: 'display:block;margin:4px 0' }, h('input', { type: 'checkbox', checked: t.done, onchange: e => { t.done = e.target.checked; save() } }), ' ' + t.t))), area('Code (paste the real version you run with python3 here)', 'code', 10), area('Experiments (what did you try?)', 'exp'), area('Results (numbers, plots described)', 'res'), area('Documentation (README: what it does, how to run it)', 'doc'), h('div', { class: 'card' }, h('h3', null, 'Evaluation questions'), h('ul', null, p.eval.map(r => h('li', null, r)))), area('Evaluation notes', 'evalNotes'), area('Lessons learned', 'learned'))
    return v
  }

  /* ---------- scientific notebook ---------- */
  const NB_TYPES = ['hypothesis', 'observation', 'experiment', 'result', 'paper', 'question', 'idea', 'failed experiment', 'conclusion', 'note']
  function notebook() {
    const v = h('div', null, h('h1', null, 'Scientific notebook'), h('p', { class: 'muted' }, 'Hypotheses, observations, experiments, results, papers, questions, ideas, failed experiments and conclusions. Failed experiments count: write them down.')), list = h('div'); let filter = 'all'
    const type = h('select', null, NB_TYPES.map(t => h('option', { value: t }, t))), title = h('input', { type: 'text', placeholder: 'Title', style: 'width:100%' }), body = h('textarea', { rows: 4, placeholder: 'Details...' }), tg = h('input', { type: 'text', placeholder: 'tags, comma separated', style: 'width:100%' })
    const draw = () => { list.replaceChildren(h('div', { class: 'row' }, ['all', ...NB_TYPES].map(t => h('button', { class: t === filter ? 'main' : 'ghost', onclick: () => { filter = t; draw() } }, t))), ...S.notebook.filter(n => filter === 'all' || n.type === filter).map(n => h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', { class: 'chip gold' }, n.type), h('span', { class: 'chip' }, n.date), (n.tags || []).map(t => h('span', { class: 'chip' }, '#' + t)), h('span', { style: 'flex:1' }), h('button', { class: 'ghost', onclick: () => { S.notebook = S.notebook.filter(x => x.id !== n.id); save(); draw() } }, 'delete')), h('b', null, n.title), h('div', { style: 'white-space:pre-wrap' }, n.body)))) }
    v.append(h('div', { class: 'card' }, h('div', { class: 'row' }, type), title, body, tg, h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'main', onclick: () => { if (!title.value.trim()) return toast('Add a title'); S.notebook.unshift({ id: uid(), type: type.value, title: title.value.trim(), body: body.value, tags: tg.value.split(',').map(s => s.trim()).filter(Boolean), date: today() }); title.value = body.value = tg.value = ''; save(); draw() } }, 'Add entry'), h('button', { onclick: () => download('notebook.md', S.notebook.map(n => `## [${n.type}] ${n.title} (${n.date})\n${n.body}\n`).join('\n')) }, '⬇ Export'))), list); draw(); return v
  }

  /* ---------- research library ---------- */
  const LIB_KINDS = ['paper', 'concept', 'note', 'dataset', 'reference', 'question']
  function library() {
    const v = h('div', null, h('h1', null, 'Research library'), h('p', { class: 'muted' }, 'Papers, concepts, notes, datasets, references and questions, with links between them. Never trust a reference you did not open yourself.')), list = h('div')
    const kind = h('select', null, LIB_KINDS.map(k => h('option', { value: k }, k))), title = h('input', { type: 'text', placeholder: 'Title', style: 'width:100%' }), url = h('input', { type: 'text', placeholder: 'URL (optional)', style: 'width:100%' }), notes = h('textarea', { rows: 3, placeholder: 'Notes: what it says, what you doubt...' }), links = h('select', { multiple: true, size: 4, style: 'width:100%' }, S.library.map(i => h('option', { value: i.id }, `[${i.kind}] ${i.title}`)))
    const draw = () => list.replaceChildren(...S.library.map(i => h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', { class: 'chip gold' }, i.kind), i.url ? h('a', { href: i.url, target: '_blank', rel: 'noopener' }, 'open') : null, h('span', { style: 'flex:1' }), h('button', { class: 'ghost', onclick: () => { S.library = S.library.filter(x => x.id !== i.id); save(); route() } }, 'delete')), h('b', null, i.title), h('div', { style: 'white-space:pre-wrap' }, i.notes), (i.links || []).length ? h('div', { class: 'muted' }, 'Linked: ' + i.links.map(id => (S.library.find(x => x.id === id) || {}).title).filter(Boolean).join(', ')) : null)))
    v.append(h('div', { class: 'card' }, h('div', { class: 'row' }, kind), title, url, notes, h('div', { class: 'lbl' }, 'Link to existing items (ctrl or cmd click for several)'), links, h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'main', onclick: () => { if (!title.value.trim()) return toast('Add a title'); S.library.unshift({ id: uid(), kind: kind.value, title: title.value.trim(), url: url.value.trim(), notes: notes.value, links: [...links.selectedOptions].map(o => o.value) }); save(); route() } }, 'Add to library'))), list, h('h2', null, 'Suggested starting resources'), h('div', { class: 'grid' }, RESOURCES.map(([t, u, k]) => h('div', { class: 'card' }, h('b', null, t), h('div', { class: 'row' }, h('a', { href: u, target: '_blank', rel: 'noopener' }, 'open (needs internet)'), h('button', { class: 'ghost', onclick: () => { S.library.unshift({ id: uid(), kind: k === 'papers' ? 'reference' : k === 'dataset' ? 'dataset' : 'reference', title: t, url: u, notes: '', links: [] }); save(); route() } }, 'save to library'))))))
    draw(); return v
  }

  /* ---------- knowledge graph ---------- */
  function graph() {
    const v = h('div', null, h('h1', null, 'Knowledge graph'), h('p', { class: 'muted' }, 'Concepts across all seven phases. Color shows the phase, brightness shows your mastery where it is tracked. Click a concept, and connect concepts across domains yourself.')), panel = h('div', { class: 'card' }, 'Click a concept.')
    const cols = {}; GRAPH.nodes.forEach(n => { (cols[n.p] = cols[n.p] || []).push(n) }); const pos = {}; Object.keys(cols).forEach(p => cols[p].forEach((n, i) => { pos[n.id] = [60 + (p - 1) * 150, 50 + i * 62] })); const H = 60 + Math.max(...Object.values(cols).map(c => c.length)) * 62
    const g = svg('svg', { viewBox: `0 0 1100 ${H}`, style: 'min-width:980px;width:100%' })
    const line = (a, b, user) => { if (!pos[a] || !pos[b]) return; const [x1, y1] = pos[a], [x2, y2] = pos[b]; g.append(svg('path', { d: `M${x1 + 56} ${y1} C ${x1 + 100} ${y1} ${x2 - 44} ${y2} ${x2 - 56} ${y2}`, fill: 'none', stroke: user ? '#fbbf24' : '#2a4150', 'stroke-width': user ? 2 : 1.2 })) }
    GRAPH.edges.forEach(([a, b]) => line(a, b, false)); S.gl.forEach(([a, b]) => line(a, b, true))
    PHASES.forEach(p => g.append(svg('text', { x: 60 + (p.n - 1) * 150 - 40, y: 20, fill: p.color, 'font-size': 12, 'font-weight': 700 }, `Phase ${p.n}`)))
    const show = n => { const m = n.tag ? mastery(n.tag) : null, sel = h('select', null, GRAPH.nodes.filter(x => x.id !== n.id).map(x => h('option', { value: x.id }, x.t))), lab = h('input', { type: 'text', placeholder: 'why are they connected? (optional)' }); panel.replaceChildren(h('h3', null, n.t), h('p', { class: 'muted' }, `Phase ${n.p}. ` + (m == null ? 'Mastery not tracked yet.' : `Recent mastery ${pct(m)}%.`)), h('div', { class: 'row' }, n.suite && !n.sl ? h('a', { class: 'btn', href: '../' + n.suite, target: '_blank' }, 'Open in your suite') : null, n.tag ? h('a', { class: 'btn', href: '#/lesson/' + TAGS[n.tag].lesson }, 'Lesson') : null), n.sl ? reuse(n.sl, [], 'In your suite for this concept') : null, h('div', { class: 'row', style: 'margin-top:8px' }, h('span', null, 'Connect to:'), sel, lab, h('button', { class: 'main', onclick: () => { S.gl.push([n.id, sel.value, lab.value]); save(); route(); toast('Connection added') } }, 'Add connection')), S.gl.filter(l => l[0] === n.id || l[1] === n.id).map((l, i) => h('div', { class: 'muted' }, `${GRAPH.nodes.find(x => x.id === l[0]).t} → ${GRAPH.nodes.find(x => x.id === l[1]).t} ${l[2] ? '(' + l[2] + ')' : ''} `, h('button', { class: 'ghost', onclick: () => { S.gl.splice(S.gl.indexOf(l), 1); save(); route() } }, 'remove')))) }
    GRAPH.nodes.forEach(n => { const [x, y] = pos[n.id], m = n.tag ? mastery(n.tag) : null, c = PHASES[n.p - 1].color; const r = svg('g', { style: 'cursor:pointer' }, svg('rect', { x: x - 56, y: y - 18, width: 112, height: 36, rx: 9, fill: '#0d141c', stroke: c, 'stroke-width': m != null ? 2.5 : 1.2, opacity: m != null ? 0.55 + m * 0.45 : 0.9 }), svg('text', { x: x - 50, y: y + 4, fill: '#e8f0f7', 'font-size': 10.5 }, n.t.length > 20 ? n.t.slice(0, 19) + '…' : n.t)); r.onclick = () => show(n); g.append(r) })
    v.append(h('div', { class: 'gscroll' }, g), panel); return v
  }

  /* ---------- router ---------- */
  const NAV = [['#/', 'Dashboard'], ['#/roadmap', 'Roadmap'], ['#/coverage', 'Coverage'], ['#/phase/1', 'Phase 1'], ['#/projects', 'Projects'], ['#/notebook', 'Notebook'], ['#/library', 'Library'], ['#/graph', 'Graph'], ['#/assess', 'Diagnostic']]
  function route() {
    const hash = location.hash || '#/', nav = document.getElementById('nav'), view = document.getElementById('view'); const [, a, b] = hash.split('/')
    nav.replaceChildren(h('a', { class: 'logo nv', href: '../index.html' }, 'Learn', h('span', null, 'Suite')), ...NAV.map(([href, t]) => h('a', { class: 'nv' + (hash === href || (href.startsWith('#/phase') && hash.startsWith('#/phase')) ? ' on' : ''), href }, t)), h('span', { class: 'sp' }), h('button', { class: 'ghost', title: 'Copies a prompt. Pasting it into a chat needs internet.', onclick: () => copy(TUTOR + 'Here is where I am in the program: ' + (currentLesson() ? currentLesson().title : 'all ready lessons mastered') + '. Weak areas: ' + (weakTags().map(t => TAGS[t].name).join(', ') || 'none flagged') + '. Please continue as my Socratic tutor.') }, '🤖 Tutor prompt'))
    let el
    if (a === 'lesson') el = lessonView(b); else if (a === 'phase') el = phaseView(+b || 1); else if (a === 'roadmap') el = roadmap(); else if (a === 'coverage') el = coverage(); else if (a === 'assess') el = assess(); else if (a === 'projects') el = projectList(); else if (a === 'project') el = projectView(b); else if (a === 'notebook') el = notebook(); else if (a === 'library') el = library(); else if (a === 'graph') el = graph(); else el = dashboard()
    view.replaceChildren(el); window.scrollTo(0, 0)
  }
  window.addEventListener('hashchange', route); route()
})()
