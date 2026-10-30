/* LearnSuite mission kit. Vanilla JS, no build, works from file://.
   Usage: GameKit.start({ root, title, narrator:{name,icon}, saveKey, intro, missions:[...], course:{href,home}, concepts }) */
const GameKit = (() => {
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
        why.textContent = (ok ? '✅ ' : '❌ ') + o.why
        if (!ok) opt.onWrong && opt.onWrong(q.q)
        check()
      } }, o.text))
      box.append(h('p', {}, (qi + 1) + '. ' + q.q), h('div', { class: 'gk-opts' }, btns), why)
      wrap.append(box)
    })
    el.append(wrap, score); check()
  }

  function start(cfg) {
    const root = cfg.root; root.classList.add('gk-app')
    let S = { lessonsDone: [], stars: {}, blunders: 0 }
    try { const x = JSON.parse(localStorage.getItem(cfg.saveKey) || 'null'); if (x && x.lessonsDone) S = { ...S, ...x } } catch (e) { /* fresh */ }
    const save = () => { try { localStorage.setItem(cfg.saveKey, JSON.stringify(S)) } catch (e) { /* ignore */ } }
    const mistakeLog = {}, hintUsed = {}
    let current = null, view = { name: 'home' }
    const missions = cfg.missions
    const unlocked = i => i === 0 || S.lessonsDone.includes(missions[i - 1].id)
    const nextMission = () => missions.find(m => !S.lessonsDone.includes(m.id))
    const Stars = n => h('span', { class: 'gk-stars' }, [1, 2, 3].map(i => h('span', { class: i <= n ? 'on' : '' }, '★')))
    const toast = t => { const e = h('div', { class: 'gk-toast' }, t); document.body.append(e); setTimeout(() => e.remove(), 2600) }

    const top = h('div', { class: 'gk-top' })
    const main = h('div', { class: 'gk-main' })
    const modal = h('div')
    root.append(top, main, modal)

    function renderTop() {
      top.replaceChildren(
        h('a', { href: cfg.home, title: 'Back to the course' }, '⌂'),
        h('button', { class: 'gk-title', onclick: () => go({ name: 'home' }) }, ...cfg.title),
        h('span', { class: 'gk-sp' }),
        h('span', { class: 'gk-chip', title: 'Every mistake teaches you something' }, 'Blunders: ' + S.blunders),
        h('button', { onclick: () => go({ name: 'home' }) }, 'Missions'),
        h('button', { onclick: openGuide }, 'Field Guide'),
        h('button', { onclick: openHelp, 'data-testid': 'help-btn' }, '? Help'),
        h('button', { onclick: () => { muted = !muted; try { localStorage.setItem('gk-muted', muted ? '1' : '0') } catch (e) { /* ignore */ } renderTop() }, title: 'Sound' }, muted ? '🔇' : '🔊'))
    }
    function go(v) { view = v; current = null; modal.replaceChildren(); renderTop(); main.replaceChildren(); v.name === 'home' ? home() : mission(v.id, v.stage); window.scrollTo(0, 0) }

    function home() {
      const nm = nextMission()
      const hero = h('div', { class: 'gk-card gk-hero' }, h('h1', {}, ...cfg.title), h('p', {}, cfg.intro),
        nm ? h('button', { class: 'gk-btn', 'data-testid': 'continue', onclick: () => go({ name: 'mission', id: nm.id, stage: 'learn' }) }, `Continue: Mission ${nm.no}, ${nm.title} →`)
          : h('div', { class: 'gk-result success' }, h('b', {}, 'All missions done.'), cfg.ending || 'Nice work.'))
      const list = h('div', { class: 'gk-missions' }, missions.map((m, i) => {
        const done = S.lessonsDone.includes(m.id), un = unlocked(i)
        return h('button', { class: 'gk-mission ' + (done ? 'done' : ''), disabled: !un, 'data-testid': 'mission-' + m.id, onclick: () => go({ name: 'mission', id: m.id, stage: 'learn' }) },
          h('span', { class: 'gk-no' }, done ? '✓' : un ? m.no : '🔒'),
          h('span', {}, h('strong', {}, m.title), h('small', {}, m.goal), h('em', {}, 'To pass: ' + m.pass), !un ? h('em', { class: 'lock' }, `Locked: finish Mission ${i} first.`) : null),
          h('span', { class: 'right' }, done ? Stars(S.stars[m.id] || 1) : un ? 'Start' : ''))
      }))
      main.append(hero, list)
    }

    function mission(id, stage) {
      const m = missions.find(x => x.id === id), idx = missions.indexOf(m)
      main.append(
        h('div', { class: 'gk-brief' }, h('div', {}, h('span', {}, 'GOAL'), h('p', {}, m.goal)), h('div', {}, h('span', {}, 'HOW YOU PASS'), h('p', {}, m.pass)), h('div', {}, h('span', {}, 'YOU WILL LEARN'), h('p', {}, m.teaches))),
        m.intro ? h('p', { class: 'gk-intro' }, cfg.narrator.name + ': ' + m.intro) : null)
      stage === 'do' ? doStage(m, idx) : learnStage(m)
    }

    function learnStage(m) {
      let c = 0
      const box = h('div')
      const draw = () => {
        const k = m.cards[c]
        box.replaceChildren(
          h('div', { class: 'gk-tea' }, h('div', { class: 'no' }, `THE TEA ${c + 1} / ${m.cards.length}, about a minute total`), h('h3', {}, k.title), h('p', {}, k.text)),
          h('div', { class: 'gk-nav' }, h('div', { class: 'gk-dots' }, m.cards.map((_, i) => h('i', { class: i === c ? 'on' : i < c ? 'seen' : '' }))),
            c > 0 ? h('button', { class: 'gk-btn ghost', onclick: () => { c--; draw() } }, 'Back') : null,
            c < m.cards.length - 1 ? h('button', { class: 'gk-btn', 'data-testid': 'card-next', onclick: () => { c++; draw() } }, 'Next →')
              : h('button', { class: 'gk-btn', 'data-testid': 'start-mission', onclick: () => go({ name: 'mission', id: m.id, stage: 'do' }) }, 'Start the mission →'),
            h('button', { class: 'gk-link', onclick: () => go({ name: 'mission', id: m.id, stage: 'do' }) }, 'Skip to the mission')))
      }
      draw(); main.append(box)
    }

    function doStage(m, idx) {
      const done = new Set()
      const signalEl = h('div'), activity = h('div'), resultEl = h('div'), stepsEl = h('div', { class: 'gk-steps' }), completeEl = h('div'), hintEl = h('div', { class: 'gk-hints' })
      const required = m.steps.filter(s => !s.optional)
      const ctx = { el: activity, h, ns, quiz, sfx,
        has: id => done.has(id),
        mark(id) { if (done.has(id)) return; done.add(id); sfx('pickup'); drawSteps(); if (required.every(s => done.has(s.id))) finish() },
        say(text, mood = 'sass') { signalEl.replaceChildren(h('div', { class: 'gk-signal ' + mood, role: 'status' }, h('div', { class: 'ic' }, cfg.narrator.icon), h('div', {}, h('strong', {}, cfg.narrator.name), h('p', {}, text)))) },
        result(tone, title, text) { resultEl.className = 'gk-result ' + (tone === 'idle' ? '' : tone); resultEl.replaceChildren(h('b', {}, title), text) },
        mistake(kind, text, mood = 'help') {
          S.blunders++; const log = mistakeLog[m.id] = mistakeLog[m.id] || []
          if (!log.includes(kind)) log.push(kind)
          sfx('lose'); ctx.say(text || pick('fault', S.blunders), mood); save(); renderTop()
        },
        cheer(text) { ctx.say(text || pick('win', S.blunders), 'proud') } }
      function drawSteps() {
        const next = m.steps.findIndex(s => !done.has(s.id) && !s.optional)
        current = { m, how: next >= 0 ? m.steps[next].how : '', step: next >= 0 ? m.steps[next].text : '' }
        stepsEl.replaceChildren(h('strong', {}, 'YOUR STEPS, IN ORDER'), ...m.steps.map((s, i) => h('div', { class: 'gk-step ' + (done.has(s.id) ? 'done ' : '') + (i === next ? 'next ' : '') + (s.optional ? 'opt' : '') },
          h('b', {}, done.has(s.id) ? '✓' : i + 1), h('p', {}, s.text + (s.optional ? ' (bonus)' : ''), i === next && s.how ? h('em', {}, s.how) : null))))
      }
      function drawComplete() {
        if (!S.lessonsDone.includes(m.id)) { completeEl.replaceChildren(); return }
        const n = S.stars[m.id] || 1, nx = missions[idx + 1]
        completeEl.replaceChildren(h('div', { class: 'gk-complete', 'data-testid': 'mission-complete' },
          h('div', { class: 'head' }, h('strong', {}, `Mission ${m.no} complete`), Stars(n)),
          h('p', { class: 'sub' }, n === 3 ? 'Perfect run: no hints, and you broke things on purpose to learn from them.' : 'Stars: 1 for finishing, 1 for no hints, 1 for making at least two different mistakes on purpose.'),
          h('b', {}, 'You can now:'), h('ul', {}, m.learned.map(x => h('li', {}, x))),
          m.concepts && cfg.concepts ? h('div', { class: 'gk-chips' }, m.concepts.map(id => h('a', { href: cfg.concepts + '#c/' + id }, 'Read: ' + id.replace(/-/g, ' ')))) : null,
          h('p', {}, h('button', { class: 'gk-btn', 'data-testid': 'next-mission', onclick: () => nx ? go({ name: 'mission', id: nx.id, stage: 'learn' }) : go({ name: 'home' }) }, nx ? `Next: Mission ${nx.no}, ${nx.title} →` : 'Back to the missions →'))))
      }
      function finish() {
        if (S.lessonsDone.includes(m.id)) { drawComplete(); return }
        const stars = 1 + ((hintUsed[m.id] || 0) === 0 ? 1 : 0) + ((mistakeLog[m.id] || []).length >= 2 ? 1 : 0)
        S.lessonsDone.push(m.id); S.stars[m.id] = stars; save(); sfx('win'); toast(`Mission ${m.no} complete. Saved to your Field Guide.`); renderTop(); drawComplete()
        if (m.onComplete) m.onComplete(ctx)
      }
      function drawHints() {
        const lvl = hintUsed[m.id] || 0
        hintEl.replaceChildren(h('button', { class: 'gk-link', 'data-testid': 'hint', onclick: () => { hintUsed[m.id] = Math.min(3, lvl + 1); drawHints() } }, `💡 Stuck? Hint ${lvl}/3`),
          lvl ? h('span', {}, m.hints[lvl - 1]) : null, h('span', { class: 'gk-sp' }), h('button', { class: 'gk-link', onclick: () => go({ name: 'mission', id: m.id, stage: 'learn' }) }, '↺ Re-read the tea'))
      }
      drawSteps(); drawComplete(); drawHints()
      main.append(signalEl, h('div', { class: 'gk-grid' }, h('div', {}, activity, resultEl), h('div', { class: 'gk-side' }, stepsEl, h('p', { class: 'gk-chip', style: 'margin-top:10px' }, m.pass))), completeEl, hintEl)
      m.build(ctx)
    }

    function openGuide() {
      const body = missions.map(m => S.lessonsDone.includes(m.id)
        ? h('section', {}, h('h3', {}, `Mission ${m.no}: ${m.title}`), m.cards.map(c => h('details', {}, h('summary', {}, c.title), h('p', {}, c.text))))
        : h('section', {}, h('h3', {}, `Mission ${m.no}: ${m.title}`), h('p', { style: 'color:var(--text-muted)' }, `🔒 Finish Mission ${m.no} to unlock this.`)))
      modal.replaceChildren(h('div', { class: 'gk-modal' }, h('div', {}, h('h2', {}, 'Field Guide'), body, h('p', {}, h('button', { class: 'gk-btn', onclick: () => modal.replaceChildren() }, 'Close')))))
    }
    function openHelp() {
      const nm = nextMission()
      const now = current ? h('div', { class: 'gk-help-now' }, h('span', { class: 'gk-chip' }, 'YOU ARE IN MISSION ' + current.m.no), h('h3', {}, current.step || 'All steps done'), h('p', {}, current.how || 'Press the Next mission button under the list.'))
        : h('div', { class: 'gk-help-now' }, h('span', { class: 'gk-chip' }, 'YOUR NEXT STOP'), h('h3', {}, nm ? `Mission ${nm.no}: ${nm.title}` : 'You finished everything'), h('p', {}, nm ? 'Go to the Missions page and press Continue. Read the cards first (about a minute), then do the mission.' : 'Replay any mission, or read the matching concept cards in the course.'))
      modal.replaceChildren(h('div', { class: 'gk-modal' }, h('div', {}, h('h2', {}, 'What do I do now?'), now,
        h('p', {}, h('b', {}, 'How every mission works: '), '1) Read the quick gossip cards. 2) Do the steps in the list, the glowing one is your current step and it says exactly what to click. 3) Break things on purpose, that is how it sticks. 4) Hints are free, but a mission with no hints earns a star.'),
        h('p', {}, h('button', { class: 'gk-btn', onclick: () => modal.replaceChildren() }, 'Got it')))))
    }
    window.addEventListener('keydown', e => { if (e.key === 'Escape') modal.replaceChildren(); if (e.key === 'h' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) openHelp() })
    renderTop(); go({ name: 'home' })
    return { go }
  }
  return { start, h, ns, quiz, sfx }
})()
