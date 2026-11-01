/* LearnSuite code lab widgets (needs kit.js and minipy.js loaded first):
   CodeLab.terminal({fs, home, cmds, onCommand, welcome}) -> {el, run(line), print(text, cls)}  a simulated Linux shell on a fake file system
   CodeLab.editor({tasks, prelude, onPass, onRun}) -> {el}   a Python editor with tasks that check your output (MiniPy, offline) */
const CodeLab = (() => {
  const h = GameKit.h

  /* ---------- fake shell ---------- */
  function terminal(o) {
    const root = o.fs, home = (o.home || ['home', 'rookie']).slice(), user = o.user || 'rookie'
    let cwd = home.slice(); const hist = []; let hi = 0
    const get = parts => { let n = root; for (const p of parts) { if (n && typeof n === 'object' && p in n) n = n[p]; else return undefined } return n }
    const resolve = p => { const parts = p.startsWith('/') ? [] : cwd.slice(); for (const s of p.split('/')) { if (!s || s === '.') continue; if (s === '..') parts.pop(); else if (s === '~') { parts.length = 0; parts.push(...home) } else parts.push(s) } return parts }
    const pretty = () => (cwd.join('/') === home.join('/') ? '~' : '/' + cwd.join('/'))
    const prompt = () => `${user}@lab:${pretty()}$`
    const out = h('div', { class: 'gk-term-out', 'data-testid': 'term-out', role: 'log' })
    const input = h('input', { class: 'gk-term-in', 'data-testid': 'term-input', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'terminal input' })
    const pr = h('span', { class: 'gk-term-prompt' })
    const el = h('div', { class: 'gk-term' }, out, h('div', { class: 'gk-term-line' }, pr, input))
    const print = (t, cls) => { String(t).split('\n').forEach(l => out.append(h('div', { class: 'gk-term-row ' + (cls || '') }, l || ' '))); out.scrollTop = out.scrollHeight }
    const split = line => { const stages = [[]]; let cur = '', q = null, has = false
      const push = () => { if (has) { stages[stages.length - 1].push(cur); cur = ''; has = false } }
      for (const c of line) { if (q) { if (c === q) q = null; else cur += c } else if (c === '"' || c === "'") { q = c; has = true } else if (c === ' ') push(); else if (c === '|') { push(); stages.push([]) } else { cur += c; has = true } }
      push(); return stages }
    const lines = s => (s === '' ? [] : s.replace(/\n$/, '').split('\n'))
    const builtins = {
      pwd: () => '/' + cwd.join('/'), whoami: () => user, clear: () => { out.replaceChildren(); return '' }, echo: a => a.join(' '),
      help: () => 'Commands: pwd, ls [-a] [-l], cd, cat, echo, grep [-i] [-c] [-v] [-n], head, tail, wc [-l], sort, uniq [-c], whoami, clear, help\nTip: use | to pipe, like  cat file | grep word | wc -l',
      ls: a => { const flags = a.filter(x => x.startsWith('-')).join(''), t = a.find(x => !x.startsWith('-')); const n = get(t ? resolve(t) : cwd); if (n === undefined) return { err: `ls: cannot access '${t}': No such file or directory` }
        if (typeof n === 'string') return t
        let names = Object.keys(n).sort(); if (!flags.includes('a')) names = names.filter(x => !x.startsWith('.')); else names = ['.', '..', ...names]
        if (flags.includes('l')) return names.map(x => { const c = n[x]; const isD = c === undefined || typeof c === 'object'; return `${isD ? 'drwxr-xr-x' : '-rw-r--r--'} 1 ${user} ${user} ${String(typeof c === 'string' ? c.length : 4096).padStart(5)} ${x}${isD ? '/' : ''}` }).join('\n')
        return names.map(x => (typeof n[x] === 'object' || x === '.' || x === '..' ? x + '/' : x)).join('  ') },
      cd: a => { const t = a[0] || '~'; const parts = resolve(t), n = get(parts); if (n === undefined) return { err: `bash: cd: ${t}: No such file or directory` }; if (typeof n === 'string') return { err: `bash: cd: ${t}: Not a directory` }; cwd = parts; return '' },
      cat: (a, ctx) => { if (!a.length) return ctx.stdin; const res = []; for (const f of a) { const n = get(resolve(f)); if (n === undefined) return { err: `cat: ${f}: No such file or directory` }; if (typeof n === 'object') return { err: `cat: ${f}: Is a directory` }; res.push(n.replace(/\n$/, '')) } return res.join('\n') },
      grep: (a, ctx) => { const fl = a.filter(x => /^-[icvn]+$/.test(x)).join(''), rest = a.filter(x => !/^-[icvn]+$/.test(x)); if (!rest.length) return { err: 'usage: grep [-i] [-c] [-v] [-n] pattern [file]' }
        let rx; try { rx = new RegExp(rest[0].replace(/\\\|/g, '|'), fl.includes('i') ? 'i' : '') } catch (e) { rx = new RegExp(rest[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), fl.includes('i') ? 'i' : '') }
        let src = ctx.stdin; if (rest[1]) { const n = get(resolve(rest[1])); if (n === undefined) return { err: `grep: ${rest[1]}: No such file or directory` }; if (typeof n === 'object') return { err: `grep: ${rest[1]}: Is a directory` }; src = n }
        let ls = lines(src).map((l, i) => [l, i + 1]).filter(([l]) => rx.test(l) !== fl.includes('v')); if (fl.includes('c')) return String(ls.length); return ls.map(([l, i]) => (fl.includes('n') ? i + ':' : '') + l).join('\n') },
      wc: (a, ctx) => { let src = ctx.stdin; const f = a.find(x => !x.startsWith('-')); if (f) { const n = get(resolve(f)); if (typeof n !== 'string') return { err: `wc: ${f}: No such file or directory` }; src = n } const L = lines(src).length, W = src.split(/\s+/).filter(Boolean).length, C = src.length
        if (a.includes('-l')) return String(L); if (a.includes('-w')) return String(W); if (a.includes('-c')) return String(C); return `${L} ${W} ${C}` },
      head: (a, ctx) => { let n = 10; const i = a.indexOf('-n'); if (i >= 0) n = +a[i + 1]; else { const m = a.find(x => /^-\d+$/.test(x)); if (m) n = -m } const f = a.find(x => !x.startsWith('-') && x !== String(n)); let src = ctx.stdin; if (f) { const v = get(resolve(f)); if (typeof v !== 'string') return { err: `head: ${f}: No such file or directory` }; src = v } return lines(src).slice(0, n).join('\n') },
      tail: (a, ctx) => { let n = 10; const i = a.indexOf('-n'); if (i >= 0) n = +a[i + 1]; else { const m = a.find(x => /^-\d+$/.test(x)); if (m) n = -m } const f = a.find(x => !x.startsWith('-') && x !== String(n)); let src = ctx.stdin; if (f) { const v = get(resolve(f)); if (typeof v !== 'string') return { err: `tail: ${f}: No such file or directory` }; src = v } return lines(src).slice(-n).join('\n') },
      sort: (a, ctx) => lines(ctx.stdin).sort().join('\n'),
      uniq: (a, ctx) => { const r = []; for (const l of lines(ctx.stdin)) { if (r.length && r[r.length - 1][0] === l) r[r.length - 1][1]++; else r.push([l, 1]) } return r.map(([l, c]) => (a.includes('-c') ? String(c).padStart(4) + ' ' + l : l)).join('\n') },
    }
    const cmds = Object.assign({}, builtins, o.cmds || {})
    function execLine(line) {
      let stdin = '', res = null; const stages = split(line)
      for (const st of stages) {
        if (!st.length) continue; const [name, ...args] = st, f = cmds[name]
        if (!f) return { err: `bash: ${name}: command not found. Type help to see what is available.` }
        res = f(args, { stdin, shell: api, cwd: '/' + cwd.join('/') }); if (res && res.err) return res; stdin = res == null ? '' : String(res)
      }
      return { out: stdin }
    }
    function run(line) {
      print(prompt() + ' ' + line, 'gk-term-cmd'); if (!line.trim()) return
      hist.push(line); hi = hist.length
      let r; try { r = execLine(line) } catch (e) { r = { err: 'bash: something went wrong: ' + e.message } }
      if (r.err) print(r.err, 'gk-term-err'); else if (r.out) print(r.out)
      pr.textContent = prompt(); if (o.onCommand) o.onCommand(line.trim(), r.err || r.out || '', !!r.err, { cwd: '/' + cwd.join('/') })
    }
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const v = input.value; input.value = ''; run(v) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) { hi--; input.value = hist[hi] } } else if (e.key === 'ArrowDown') { e.preventDefault(); if (hi < hist.length - 1) { hi++; input.value = hist[hi] } else { hi = hist.length; input.value = '' } }
    })
    el.addEventListener('click', () => input.focus())
    const api = { el, run, print, focus: () => input.focus(), cwd: () => '/' + cwd.join('/') }
    pr.textContent = prompt(); if (o.welcome) print(o.welcome, 'gk-term-dim')
    return api
  }

  /* ---------- python editor ---------- */
  const HINTS = {
    NameError: 'Python does not know that name. Typo? Or did you forget to create the variable before using it? Names are case sensitive.',
    SyntaxError: 'Python could not read that line. Check quotes, brackets, and that if/for/def/while lines end with a colon.',
    IndentationError: 'Python cares about spaces at the start of a line. Everything inside a loop or function must be indented by 4 spaces.',
    TypeError: 'You mixed things that do not mix, like text plus a number. str() turns a number into text, int() turns text into a number.',
    IndexError: 'You asked for a position that does not exist. Lists start at 0, so a list of 3 things has positions 0, 1 and 2.',
    KeyError: 'That key is not in the dictionary. Check the spelling, or use .get(key, 0) to get a default.',
    ZeroDivisionError: 'You divided by zero, which is not allowed anywhere in math.',
    ValueError: 'The value has the wrong shape, like int("abc"). Check what you are converting.',
    RuntimeError: 'Your program ran for too long. Check that a while loop has a way to stop.',
  }
  function editor(o) {
    const tasks = o.tasks, done = new Set(), code = {}; tasks.forEach(t => { code[t.id] = t.starter || '' }); let cur = 0
    const prelude = o.prelude || '', preLines = prelude ? prelude.split('\n').length : 0
    const tabs = h('div', { class: 'gk-ed-tabs' }), desc = h('div', { class: 'gk-ed-desc' }), exp = h('pre', { class: 'gk-ed-exp' })
    const ta = h('textarea', { class: 'gk-ed-code', 'data-testid': 'code-input', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', rows: 10, 'aria-label': 'Python code' })
    const outEl = h('pre', { class: 'gk-ed-out', 'data-testid': 'code-out' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'code-msg' }), hintEl = h('div', { class: 'gk-ed-hint' })
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4 }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runIt() }
    })
    ta.addEventListener('input', () => { code[tasks[cur].id] = ta.value })
    function drawTabs() { tabs.replaceChildren(...tasks.map((t, i) => h('button', { class: 'gk-ed-tab ' + (i === cur ? 'on ' : '') + (done.has(t.id) ? 'ok' : ''), 'data-testid': 'code-task-' + t.id, onclick: () => pick(i) }, (done.has(t.id) ? '✓ ' : '') + (i + 1) + '. ' + t.title))) }
    function pick(i) { cur = i; const t = tasks[i]; ta.value = code[t.id]; desc.textContent = t.desc; exp.textContent = t.expect ? 'Your output should look like:\n' + t.expect : ''; exp.style.display = t.expect ? '' : 'none'; outEl.textContent = ''; msg.textContent = ''; msg.className = 'gk-ed-msg'; hintEl.textContent = ''; drawTabs() }
    function runIt() {
      const t = tasks[cur], src = ta.value, res = o.runner ? o.runner(src, t) : MiniPy.run((prelude ? prelude + '\n' : '') + src, { inputs: t.inputs })
      let err = res.err; if (err && err.line) err = { ...err, line: Math.max(1, err.line - preLines) }
      outEl.textContent = (res.out || '') + (err ? (res.out && !res.out.endsWith('\n') ? '\n' : '') + MiniPy.fmtErr(err) : '')
      if (o.onRun) o.onRun(t, res, src)
      if (err) { msg.className = 'gk-ed-msg bad'; msg.textContent = (HINTS[err.kind] || 'Something went wrong. Read the error message above, it tells you the line.'); return }
      const verdict = t.check(res.out, src, res)
      if (verdict === true) { done.add(t.id); drawTabs(); msg.className = 'gk-ed-msg good'; msg.textContent = t.win || 'Correct! Task complete.'; if (o.onPass) o.onPass(t) }
      else { msg.className = 'gk-ed-msg bad'; msg.textContent = 'Good news: Python ran your code with no errors. But the result is not what the task asks for yet.\n' + (typeof verdict === 'string' ? verdict : 'Compare your output with the expected output.') + (t.expect ? '\nThe task wants:\n' + t.expect : ''); if (o.onFail) o.onFail(t, typeof verdict === 'string' ? verdict : 'wrong-output') }
    }
    const el = h('div', { class: 'gk-ed' }, tabs, desc, exp, ta,
      h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'code-run', onclick: runIt }, '▶ Run (Ctrl+Enter)'), h('button', { class: 'gk-btn ghost', onclick: () => { code[tasks[cur].id] = tasks[cur].starter || ''; ta.value = code[tasks[cur].id] } }, 'Reset code'), h('button', { class: 'gk-link', 'data-testid': 'code-hint', onclick: () => { hintEl.textContent = '💡 ' + (tasks[cur].hint || 'Read the task again, then try the smallest piece first.') } }, 'Need a hint?')),
      hintEl, h('div', { class: 'gk-tag' }, 'Output'), outEl, msg)
    pick(0); return { el, done, pick }
  }
  return { terminal, editor }
})()
