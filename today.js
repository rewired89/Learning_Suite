/* LearnSuite "Today" picker: greets you, offers subjects or a mood path, and hands you ONE small start.
   Plain JS, offline. Reads GAMES (index.html) for progress. Remembers the last pick in localStorage 'learnsuite_today'. */
(function () {
  const NAME = 'Rewired'
  const SUBJECTS = {
    builder: { icon: '🧭', name: 'Builder Lab (the main program)', color: '#5eead4', game: 'BuilderLab/index.html', course: 'BuilderLab/index.html#/roadmap', start: 'Open Builder Lab and continue your current lesson. Just the first three sections (objective, picture, architecture) count as a start.', links: ['math', 'python', 'physics', 'neuro'], why: { happy: 'Good energy for the main program.', focused: 'This is the deep-work subject.', study: 'Your main program, do a full lesson.', nervous: 'Redo a quiz here, familiar ground first.' } },
    math: { icon: '➗', name: 'Math', color: '#ff6b3d', game: 'MathGuide/games/plot-twist/index.html', course: 'MathGuide/index.html', start: 'Play one Plot Twist lesson. Short, with a clear right answer.', links: ['physics', 'trade', 'bio'], why: { sad: 'Clear right answers give you a quick win.', tired: 'Small lessons you can do half asleep.', anxious: 'Everything has one correct answer, so nothing is vague.', nervous: 'Easy confidence builder.', happy: 'Good energy goes well with numbers.' } },
    physics: { icon: '⚛️', name: 'Physics', color: '#22d3ee', game: 'PhysicsGuide/games/escape-velocity/index.html', course: 'PhysicsGuide/index.html', start: 'Play one Escape Velocity lesson. You drag sliders and watch things move.', links: ['math', 'neuro', 'circuit'], why: { sad: 'Playing with sliders needs no energy.', tired: 'Mostly playing, hardly any reading.', happy: 'Fun to explore when you feel good.' } },
    bio: { icon: '🧬', name: 'Biology and Chemistry', color: '#39ff6a', game: 'BioChemGuide/games/bit-in-a-bug/index.html', course: 'BioChemGuide/index.html', start: 'Play one Bit in a Bug mission. A lab rat guides you.', links: ['neuro', 'math'], why: { happy: 'Great for curious, open energy.', focused: 'Good for a longer, deep session.' } },
    neuro: { icon: '🧠', name: 'Neuroscience', color: '#4d9bff', game: 'NeuroGuide/games/mind-the-gap/index.html', course: 'NeuroGuide/index.html', start: 'Play one Mind the Gap lesson. It is about how your own brain works.', links: ['physics', 'circuit', 'bio'], why: { sad: 'You are studying how feelings actually work. Kind of comforting.', happy: 'Curious mood, curious subject.' } },
    circuit: { icon: '⚡', name: 'Electronics', color: '#ffb454', game: 'CircuitGuide/games/live-wire/index.html', course: 'CircuitGuide/index.html', start: 'Play one Live Wire lesson. Everything is a simulation, nothing can burn.', links: ['physics', 'neuro', 'python'], why: { tired: 'Hands-on and visual, little reading.', anxious: 'Concrete cause and effect, like a puzzle.', study: 'Solid material for a full session.' } },
    cyber: { icon: '🛡️', name: 'Cybersecurity', color: '#00e5ff', game: 'CyberGuide/games/white-hat/index.html', course: 'CyberGuide/index.html', start: 'Open White Hat and press Continue. Type real commands in a simulated terminal.', links: ['linux', 'python', 'circuit'], why: { focused: 'Needs concentration, and it pays you back.', study: 'Best for a proper study block.' } },
    python: { icon: '🐍', name: 'Python', color: '#7dd3fc', game: 'CyberGuide/games/white-hat/index.html', course: 'CyberGuide/index.html', start: 'Open White Hat, level 2 (Python from zero), and write a few lines.', links: ['linux', 'cyber', 'math'], why: { anxious: 'Small programs with instant feedback.', nervous: 'Writing code is a confidence builder.', focused: 'Great deep-work subject.', study: 'Hands-on and builds skills.' } },
    linux: { icon: '🐧', name: 'Linux and the terminal', color: '#a3e635', game: 'CyberGuide/games/white-hat/index.html', course: 'CyberGuide/index.html', start: 'Open White Hat, level 1 (The terminal), and run a few commands.', links: ['cyber', 'python'], why: { focused: 'Practice that sticks if you type the commands.', study: 'Foundation for everything in security.' } },
    trade: { icon: '📈', name: 'Trading (paper money)', color: '#ffc233', game: 'TradeGuide/games/paper-trader/index.html', course: 'TradeGuide/index.html', start: 'Play one Paper Trader lesson. Pretend money only, not financial advice.', links: ['math', 'cyber'], why: {} }
  }
  const TOP = ['builder', 'math', 'physics', 'bio', 'neuro', 'circuit', 'cyber', 'python', 'linux', 'trade']
  const MOODS = {
    sad: { icon: '🌧️', label: 'Sad', line: 'Okay so no hero mode today. Pick something where you win fast. Ten minutes counts, I promise.', mins: 10, picks: ['math', 'physics', 'neuro'] },
    tired: { icon: '😴', label: 'Tired', line: 'Low battery day. Play, do not read. Ten minutes, then you are allowed to stop.', mins: 10, picks: ['physics', 'circuit', 'math'] },
    anxious: { icon: '😰', label: 'Anxious', line: 'Pick something concrete with clear answers. Hands busy, mind calmer.', mins: 10, picks: ['math', 'circuit', 'python'] },
    nervous: { icon: '😬', label: 'Nervous', line: 'Confidence first. Redo something you already finished, then try one new thing.', mins: 15, picks: ['review', 'python', 'math'] },
    happy: { icon: '😄', label: 'Happy', line: 'Good energy, spend it on something curious.', mins: 20, picks: ['builder', 'math', 'physics', 'bio', 'neuro'] },
    focused: { icon: '🎯', label: 'Focused', line: 'Deep work mode. Pick one thing and stay with it.', mins: 25, picks: ['builder', 'cyber', 'bio', 'python', 'linux'] },
    study: { icon: '📚', label: 'Study mode', line: 'Full session. One subject, a few lessons, then the quiz at the end.', mins: 45, picks: ['builder', 'cyber', 'python', 'linux', 'bio', 'circuit'] },
    overwhelmed: { icon: '🌀', label: 'Overwhelmed', line: 'Everything looks like too much. So we shrink it: ONE lesson, ten minutes, no decisions.', mins: 10, picks: ['next'] }
  }
  const KEY = 'learnsuite_today'
  const el = (t, a, x) => { const n = document.createElement(t); if (a) for (const k in a) { if (k === 'class') n.className = a[k]; else n.setAttribute(k, a[k]) } if (x != null) n.textContent = x; return n }
  const games = () => (typeof GAMES !== 'undefined' ? GAMES : [])
  const progress = s => { const g = games().find(x => x.href === s.game); if (!g) return { done: 0, total: 0 }; let d = 0; try { const r = JSON.parse(localStorage.getItem(g.save) || 'null'); d = r && r.lessonsDone ? r.lessonsDone.length : 0 } catch (e) {} return { done: d, total: g.total } }
  const mostProgress = (onlyOpen) => { let best = null, bd = -1; TOP.forEach(id => { const s = SUBJECTS[id], p = progress(s); if ((!onlyOpen || p.done < p.total) && p.done > bd) { best = id; bd = p.done } }); return { id: best, done: bd } }
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {} } catch (e) { return {} } }
  const save = o => { try { localStorage.setItem(KEY, JSON.stringify(Object.assign(load(), o))) } catch (e) {} }

  const css = el('style'); css.textContent = `
  #today{margin:0 0 34px;background:linear-gradient(160deg,#0f1620,#0a0f15);border:1px solid var(--border);border-radius:18px;padding:22px}
  #today h2{margin:0 0 4px;font-size:24px}#today h2 span{color:#39ff6a}
  #today .tsub{color:var(--muted);margin:0 0 16px;font-size:14px}
  #today .row{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 12px}
  #today button,#today a.tb{font:inherit;cursor:pointer;text-decoration:none;color:var(--text);background:#111a24;border:1px solid var(--border);border-radius:12px;padding:10px 14px;transition:.15s}
  #today button:hover,#today a.tb:hover{border-color:var(--c,#39ff6a);box-shadow:0 0 16px color-mix(in srgb,var(--c,#39ff6a) 30%,transparent)}
  #today .main{background:var(--c,#39ff6a);color:#06100a;border-color:transparent;font-weight:700}
  #today .ghost{background:transparent;color:var(--muted)}
  #today .mood{font-size:15px}
  #today .res{border:1px solid var(--c);border-radius:14px;padding:16px;background:#0c131b;margin:6px 0 12px}
  #today .res h3{margin:0 0 4px;font-size:20px}#today .res p{margin:0 0 10px;color:var(--muted)}
  #today .why{color:var(--text);font-size:13.5px}
  #today .chips{font-size:13px;color:var(--muted);display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0 0}
  #today .chips button{padding:4px 10px;font-size:12.5px;border-radius:999px}
  #today .timer{font-family:var(--mono);font-size:22px;margin:0 8px 0 0}
  #today .prog{font-family:var(--mono);font-size:11.5px;color:var(--muted)}
  `
  document.head.appendChild(css)
  const root = document.getElementById('today'); if (!root) return
  let timerId = null
  const stopTimer = () => { if (timerId) { clearInterval(timerId); timerId = null } }
  const clear = () => { stopTimer(); root.replaceChildren() }
  const head = (title, sub) => { const h = el('h2'); h.innerHTML = title; root.append(h, el('p', { class: 'tsub' }, sub)) }

  function home() {
    clear(); const last = load()
    head(`Hey <span>${NAME}</span>, what do you want to study today?`, last.pick && SUBJECTS[last.pick] ? `Last time: ${SUBJECTS[last.pick].name}${last.mood ? ' (' + MOODS[last.mood].label.toLowerCase() + ')' : ''}. Any amount counts.` : 'Pick one thing. You do not have to finish it, you only have to start.')
    const r = el('div', { class: 'row' })
    TOP.forEach(id => { const s = SUBJECTS[id], b = el('button', null, s.icon + ' ' + s.name); b.style.setProperty('--c', s.color); b.onclick = () => result(id, null); r.appendChild(b) })
    root.appendChild(r)
    const m = el('div', { class: 'row' }), mb = el('button', { class: 'main' }, "I'm not in the mood but I want to study something"); mb.onclick = moods; m.appendChild(mb)
    const skip = el('button', { class: 'ghost' }, 'Skip, show me everything'); skip.onclick = () => { clear(); root.style.display = 'none' }; m.appendChild(skip)
    root.appendChild(m)
  }
  function moods() {
    clear(); head('How are you feeling?', 'No wrong answer. This only decides what we suggest.')
    const r = el('div', { class: 'row' })
    Object.keys(MOODS).forEach(k => { const b = el('button', { class: 'mood' }, MOODS[k].icon + ' ' + MOODS[k].label); b.onclick = () => moodPicks(k); r.appendChild(b) })
    root.appendChild(r); const back = el('button', { class: 'ghost' }, 'Back'); back.onclick = home; root.appendChild(back)
  }
  function nextUp() { const o = mostProgress(true); return o.done > 0 ? o.id : 'math' }
  function moodPicks(k) {
    const M = MOODS[k]; clear(); head(M.icon + ' ' + M.label, M.line)
    if (M.picks.length === 1 && M.picks[0] === 'next') { return result(nextUp(), k) }
    const r = el('div', { class: 'row' })
    M.picks.forEach(id => {
      if (id === 'review') { const o = mostProgress(false), s = SUBJECTS[o.id]; if (o.done <= 0) return; const b = el('button', null, '🔁 Quick review: ' + s.name); b.style.setProperty('--c', s.color); b.onclick = () => result(o.id, k, true); r.appendChild(b); return }
      const s = SUBJECTS[id], b = el('button', null, s.icon + ' ' + s.name); b.style.setProperty('--c', s.color); b.onclick = () => result(id, k); r.appendChild(b)
    })
    const pf = el('button', { class: 'main' }, '🎲 Pick for me'); pf.onclick = () => { const ids = M.picks.filter(x => x !== 'review'); result(ids[Math.floor(Math.random() * ids.length)], k) }; r.appendChild(pf)
    root.appendChild(r); const back = el('button', { class: 'ghost' }, 'Back'); back.onclick = moods; root.appendChild(back)
  }
  function result(id, mood, review) {
    const s = SUBJECTS[id]; clear(); save({ pick: id, mood: mood || null, date: new Date().toISOString().slice(0, 10) })
    const M = mood ? MOODS[mood] : null, mins = M ? M.mins : 10, p = progress(s)
    head(M ? M.icon + ' ' + M.label + ', so here is your start' : 'Good pick', M ? M.line : 'One small start. Ten minutes is a real session.')
    const box = el('div', { class: 'res' }); box.style.setProperty('--c', s.color)
    box.append(el('h3', null, s.icon + ' ' + s.name), el('p', null, review ? 'Open it, find a lesson you already finished and tap its Quiz button. Three questions, that is it. Remembering beats re-reading.' : s.start))
    if (mood && s.why[mood]) box.append(el('p', { class: 'why' }, 'Why this: ' + s.why[mood]))
    if (p.total) box.append(el('p', { class: 'prog' }, p.done + ' of ' + p.total + ' lessons done in this game'))
    const row = el('div', { class: 'row' })
    const play = el('a', { class: 'tb main', href: './' + s.game }, '▶ Play'); play.style.setProperty('--c', s.color)
    const read = el('a', { class: 'tb', href: './' + s.course }, '📖 Read the cards')
    const tm = el('span', { class: 'timer' }, String(mins).padStart(2, '0') + ':00'), tb = el('button', null, '⏱ Start ' + mins + ' min timer')
    tb.onclick = () => { stopTimer(); let left = mins * 60; tb.textContent = 'Restart timer'; timerId = setInterval(() => { left--; tm.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'); if (left <= 0) { stopTimer(); tm.textContent = 'Time. That counts. Keep going or stop, both are wins.' } }, 1000) }
    row.append(play, read, tb, tm); box.appendChild(row)
    if (s.links.length) { const c = el('div', { class: 'chips' }, 'Connects to:'); s.links.forEach(l => { const b = el('button', null, SUBJECTS[l].icon + ' ' + SUBJECTS[l].name); b.onclick = () => result(l, mood); c.appendChild(b) }); box.appendChild(c) }
    root.appendChild(box)
    const back = el('button', { class: 'ghost' }, M ? 'Pick differently' : 'Back'); back.onclick = () => (M && mood !== 'overwhelmed' ? moodPicks(mood) : home()); root.appendChild(back)
  }
  home()
})()
