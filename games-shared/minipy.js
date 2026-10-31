/* MiniPy: a tiny Python-subset interpreter for the LearnSuite code labs. Runs offline in the browser, no server.
   Supports: numbers, strings, f-strings, lists, dicts, tuples, sets, if/elif/else, while, for, def, return, break, continue, pass,
   list comprehensions, slicing, common string/list/dict methods and the usual beginner builtins. NOT the real Python: no classes, imports or files. */
const MiniPy = (() => {
  class Flt { constructor(v) { this.v = v } }
  class PyError extends Error { constructor(kind, msg, line) { super(msg); this.kind = kind; this.line = line } }
  class Tup extends Array {}
  class ReturnSig { constructor(v) { this.v = v } }
  const BRK = { b: 1 }, CNT = { c: 1 }
  const isNum = x => typeof x === 'number' || x instanceof Flt || typeof x === 'boolean'
  const nv = x => (x instanceof Flt ? x.v : typeof x === 'boolean' ? +x : x)
  const mk = (r, flt) => (flt ? new Flt(r) : r)
  const isStr = x => typeof x === 'string'

  /* ---------- tokenizer ---------- */
  function tokenize(src) {
    const toks = [], lines = src.replace(/\r/g, '').split('\n'), ind = [0]
    let paren = 0
    for (let ln = 0; ln < lines.length; ln++) {
      let L = lines[ln], i = 0
      if (!paren) {
        if (!L.trim() || L.trim().startsWith('#')) continue
        let sp = 0; while (L[sp] === ' ' || L[sp] === '\t') sp += L[sp] === '\t' ? 4 : 1
        if (sp > ind[ind.length - 1]) { ind.push(sp); toks.push({ t: 'INDENT', line: ln + 1 }) }
        else while (sp < ind[ind.length - 1]) { ind.pop(); toks.push({ t: 'DEDENT', line: ln + 1 }); if (sp > ind[ind.length - 1]) throw new PyError('IndentationError', 'unindent does not match any outer indentation level', ln + 1) }
        i = L.search(/\S/)
      }
      while (i < L.length) {
        const c = L[i]
        if (c === ' ' || c === '\t') { i++; continue }
        if (c === '#') break
        const two = L.substr(i, 2), three = L.substr(i, 3)
        if ((c === 'f' || c === 'F') && (L[i + 1] === '"' || L[i + 1] === "'")) {
          const q = L[i + 1]; let j = i + 2, s = ''
          while (j < L.length && L[j] !== q) { if (L[j] === '\\') { s += L[j] + L[j + 1]; j += 2 } else s += L[j++] }
          if (j >= L.length) throw new PyError('SyntaxError', 'unterminated f-string', ln + 1)
          toks.push({ t: 'FSTR', v: s, line: ln + 1 }); i = j + 1; continue
        }
        if (c === '"' || c === "'") {
          let q = c, trip = L.substr(i, 3) === q.repeat(3), j = i + (trip ? 3 : 1), s = ''
          if (trip) { throw new PyError('SyntaxError', 'triple-quoted strings are not supported in this mini lab', ln + 1) }
          while (j < L.length && L[j] !== q) { if (L[j] === '\\') { const n = L[j + 1]; s += n === 'n' ? '\n' : n === 't' ? '\t' : n === '\\' ? '\\' : n === "'" ? "'" : n === '"' ? '"' : '\\' + n; j += 2 } else s += L[j++] }
          if (j >= L.length) throw new PyError('SyntaxError', 'unterminated string (missing closing quote)', ln + 1)
          toks.push({ t: 'STR', v: s, line: ln + 1 }); i = j + 1; continue
        }
        if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(L[i + 1] || ''))) {
          const m = /^(\d+\.?\d*(e[+-]?\d+)?|\.\d+)/i.exec(L.slice(i)); const raw = m[0]
          toks.push({ t: 'NUM', v: /[.eE]/.test(raw) ? new Flt(parseFloat(raw)) : parseInt(raw, 10), line: ln + 1 }); i += raw.length; continue
        }
        if (/[A-Za-z_]/.test(c)) { const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(L.slice(i)); toks.push({ t: 'NAME', v: m[0], line: ln + 1 }); i += m[0].length; continue }
        if (['**=', '//=', '>>=', '<<='].includes(three)) { toks.push({ t: 'OP', v: three, line: ln + 1 }); i += 3; continue }
        if (['==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '**', '//', '->'].includes(two)) { toks.push({ t: 'OP', v: two, line: ln + 1 }); i += 2; continue }
        if ('+-*/%<>=()[]{},:.'.includes(c)) { if ('([{'.includes(c)) paren++; if (')]}'.includes(c)) paren = Math.max(0, paren - 1); toks.push({ t: 'OP', v: c, line: ln + 1 }); i++; continue }
        if (c === ';') { toks.push({ t: 'NL', line: ln + 1 }); i++; continue }
        throw new PyError('SyntaxError', `invalid character '${c}'`, ln + 1)
      }
      if (!paren) toks.push({ t: 'NL', line: ln + 1 })
    }
    while (ind.length > 1) { ind.pop(); toks.push({ t: 'DEDENT', line: lines.length }) }
    toks.push({ t: 'EOF', line: lines.length })
    return toks
  }

  /* ---------- parser ---------- */
  function parse(toks) {
    let p = 0
    const peek = () => toks[p], next = () => toks[p++], line = () => toks[p].line
    const isOp = v => toks[p].t === 'OP' && toks[p].v === v, isName = v => toks[p].t === 'NAME' && toks[p].v === v
    const err = (m, l) => new PyError('SyntaxError', m, l || line())
    const expectOp = v => { if (!isOp(v)) throw err(`expected '${v}'`); return next() }
    const KW = new Set(['if', 'elif', 'else', 'while', 'for', 'in', 'def', 'return', 'break', 'continue', 'pass', 'and', 'or', 'not', 'True', 'False', 'None', 'import', 'from', 'class', 'lambda', 'is', 'del', 'try', 'except', 'with', 'global'])
    function block() {
      expectOp(':')
      if (peek().t === 'NL') {
        next(); if (peek().t !== 'INDENT') throw err('expected an indented block')
        next(); const body = []
        while (peek().t !== 'DEDENT' && peek().t !== 'EOF') { if (peek().t === 'NL') { next(); continue } body.push(stmt()) }
        if (peek().t === 'DEDENT') next(); return body
      }
      return [simple()]
    }
    function stmt() {
      const t = peek(), ln = t.line
      if (t.t === 'NAME') {
        if (t.v === 'if') { next(); const cond = expr(); const body = block(); const node = { k: 'if', cond, body, orelse: [], ln }; let cur = node
          while (isName('elif')) { next(); const c = expr(); const b = block(); const n = { k: 'if', cond: c, body: b, orelse: [], ln }; cur.orelse = [n]; cur = n }
          if (isName('else')) { next(); cur.orelse = block() } return node }
        if (t.v === 'while') { next(); const cond = expr(); return { k: 'while', cond, body: block(), ln } }
        if (t.v === 'for') { next(); const targets = [next().v]; while (isOp(',')) { next(); targets.push(next().v) } if (!isName('in')) throw err("expected 'in'"); next(); const it = expr(); return { k: 'for', targets, it, body: block(), ln } }
        if (t.v === 'def') { next(); const name = next().v; expectOp('('); const params = []
          while (!isOp(')')) { const pn = next().v; let d = null; if (isOp('=')) { next(); d = expr() } params.push({ n: pn, d }); if (isOp(',')) next() }
          expectOp(')'); return { k: 'def', name, params, body: block(), ln } }
        if (['class', 'try', 'with', 'import', 'from', 'lambda', 'del', 'global'].includes(t.v)) throw new PyError('SyntaxError', `'${t.v}' is not supported in this mini lab (keep it to the basics: variables, loops, functions)`, ln)
      }
      const s = simple(); if (peek().t === 'NL') next(); else if (peek().t !== 'EOF' && peek().t !== 'DEDENT') throw err('invalid syntax'); return s
    }
    function simple() {
      const t = peek(), ln = t.line
      if (t.t === 'NAME') {
        if (t.v === 'return') { next(); let v = null; if (peek().t !== 'NL' && peek().t !== 'EOF') v = exprList(); return { k: 'ret', v, ln } }
        if (t.v === 'break') { next(); return { k: 'brk', ln } } if (t.v === 'continue') { next(); return { k: 'cnt', ln } } if (t.v === 'pass') { next(); return { k: 'pass', ln } }
      }
      const e = exprList()
      if (isOp('=')) { next(); const rhs = exprList(); if (!['name', 'idx', 'tup'].includes(e.k)) throw err("can't assign to this expression", ln); return { k: 'assign', target: e, v: rhs, ln } }
      for (const op of ['+=', '-=', '*=', '/=', '%=', '//=', '**=']) if (isOp(op)) { next(); const rhs = expr(); return { k: 'aug', op: op.slice(0, -1), target: e, v: rhs, ln } }
      return { k: 'expr', e, ln }
    }
    function exprList() { const first = expr(); if (!isOp(',')) return first; const items = [first]; while (isOp(',')) { next(); if (['NL', 'EOF'].includes(peek().t) || isOp('=') || isOp(')')) break; items.push(expr()) } return { k: 'tup', items } }
    function expr() { return orE() }
    function orE() { let l = andE(); while (isName('or')) { const ln = line(); next(); l = { k: 'or', l, r: andE(), ln } } return l }
    function andE() { let l = notE(); while (isName('and')) { next(); l = { k: 'and', l, r: notE() } } return l }
    function notE() { if (isName('not')) { next(); return { k: 'not', e: notE() } } return cmp() }
    function cmp() {
      let l = arith(); const ops = [], rs = []
      for (;;) {
        const ln = line(); let op = null
        if (peek().t === 'OP' && ['==', '!=', '<', '>', '<=', '>='].includes(peek().v)) op = next().v
        else if (isName('in')) { next(); op = 'in' } else if (isName('not') && toks[p + 1].t === 'NAME' && toks[p + 1].v === 'in') { next(); next(); op = 'not in' }
        else if (isName('is')) { next(); if (isName('not')) { next(); op = 'is not' } else op = 'is' }
        if (!op) break; ops.push({ op, ln }); rs.push(arith())
      }
      return ops.length ? { k: 'cmp', l, ops, rs } : l
    }
    function arith() { let l = term(); while (isOp('+') || isOp('-')) { const o = next(), ln = o.line; l = { k: 'bin', op: o.v, l, r: term(), ln } } return l }
    function term() { let l = unary(); while (isOp('*') || isOp('/') || isOp('//') || isOp('%')) { const o = next(); l = { k: 'bin', op: o.v, l, r: unary(), ln: o.line } } return l }
    function unary() { if (isOp('-')) { const ln = line(); next(); return { k: 'neg', e: unary(), ln } } if (isOp('+')) { next(); return unary() } return power() }
    function power() { const b = postfix(); if (isOp('**')) { const ln = line(); next(); return { k: 'bin', op: '**', l: b, r: unary(), ln } } return b }
    function postfix() {
      let e = atom()
      for (;;) {
        const ln = line()
        if (isOp('(')) { next(); const args = [], kw = {}; while (!isOp(')')) { if (peek().t === 'NAME' && toks[p + 1].t === 'OP' && toks[p + 1].v === '=') { const n = next().v; next(); kw[n] = expr() } else args.push(expr()); if (isOp(',')) next(); else break } expectOp(')'); e = { k: 'call', f: e, args, kw, ln } }
        else if (isOp('[')) { next(); let a = null, b = null, sl = false; if (!isOp(':')) a = expr(); if (isOp(':')) { sl = true; next(); if (!isOp(']')) b = expr() } expectOp(']'); e = sl ? { k: 'slice', e, a, b, ln } : { k: 'idx', e, i: a, ln } }
        else if (isOp('.')) { next(); const n = next(); if (n.t !== 'NAME') throw err('invalid syntax', ln); e = { k: 'attr', e, n: n.v, ln } }
        else break
      }
      return e
    }
    function atom() {
      const t = next(), ln = t.line
      if (t.t === 'NUM') return { k: 'lit', v: t.v }
      if (t.t === 'STR') { let s = t.v; while (peek().t === 'STR') s += next().v; return { k: 'lit', v: s } }
      if (t.t === 'FSTR') return { k: 'fstr', parts: fparts(t.v, ln), ln }
      if (t.t === 'NAME') {
        if (t.v === 'True') return { k: 'lit', v: true }; if (t.v === 'False') return { k: 'lit', v: false }; if (t.v === 'None') return { k: 'lit', v: null }
        if (KW.has(t.v)) throw new PyError('SyntaxError', `unexpected '${t.v}'`, ln)
        return { k: 'name', n: t.v, ln }
      }
      if (t.t === 'OP') {
        if (t.v === '(') { if (isOp(')')) { next(); return { k: 'tup', items: [] } } const e = expr(); if (isOp(',')) { const items = [e]; while (isOp(',')) { next(); if (isOp(')')) break; items.push(expr()) } expectOp(')'); return { k: 'tup', items } } expectOp(')'); return e }
        if (t.v === '[') {
          if (isOp(']')) { next(); return { k: 'list', items: [] } }
          const first = expr()
          if (isName('for')) { next(); const targets = [next().v]; while (isOp(',')) { next(); targets.push(next().v) } if (!isName('in')) throw err("expected 'in'"); next(); const it = orE(); let cond = null; if (isName('if')) { next(); cond = orE() } expectOp(']'); return { k: 'comp', e: first, targets, it, cond, ln } }
          const items = [first]; while (isOp(',')) { next(); if (isOp(']')) break; items.push(expr()) } expectOp(']'); return { k: 'list', items }
        }
        if (t.v === '{') {
          if (isOp('}')) { next(); return { k: 'dict', items: [] } }
          const first = expr()
          if (isOp(':')) { next(); const items = [[first, expr()]]; while (isOp(',')) { next(); if (isOp('}')) break; const k = expr(); expectOp(':'); items.push([k, expr()]) } expectOp('}'); return { k: 'dict', items } }
          const items = [first]; while (isOp(',')) { next(); if (isOp('}')) break; items.push(expr()) } expectOp('}'); return { k: 'set', items }
        }
      }
      throw new PyError('SyntaxError', 'invalid syntax', ln)
    }
    function fparts(s, ln) {
      const parts = []; let i = 0, lit = ''
      while (i < s.length) {
        if (s[i] === '{' && s[i + 1] === '{') { lit += '{'; i += 2; continue } if (s[i] === '}' && s[i + 1] === '}') { lit += '}'; i += 2; continue }
        if (s[i] === '{') {
          if (lit) { parts.push(lit); lit = '' } let d = 1, j = i + 1; while (j < s.length && d) { if (s[j] === '{') d++; if (s[j] === '}') d--; j++ }
          if (d) throw new PyError('SyntaxError', "f-string: expecting '}'", ln)
          let inner = s.slice(i + 1, j - 1), spec = null; const m = /^(.*?)(?::([^:'"\]\)]*))?$/.exec(inner); inner = m[1]; spec = m[2] || null
          parts.push({ e: parse(tokenize(inner.trim())).body[0].e, spec }); i = j; continue
        }
        lit += s[i] === '\\' ? (s[++i] === 'n' ? '\n' : s[i]) : s[i]; i++
      }
      if (lit) parts.push(lit); return parts
    }
    const body = []
    while (peek().t !== 'EOF') { if (peek().t === 'NL') { next(); continue } if (peek().t === 'INDENT') throw new PyError('IndentationError', 'unexpected indent', peek().line); body.push(stmt()) }
    return { body }
  }

  /* ---------- runtime helpers ---------- */
  const typeName = x => (x === null ? 'NoneType' : typeof x === 'boolean' ? 'bool' : typeof x === 'number' ? 'int' : x instanceof Flt ? 'float' : isStr(x) ? 'str' : x instanceof Tup ? 'tuple' : Array.isArray(x) ? 'list' : x instanceof Map ? 'dict' : x instanceof Set ? 'set' : (x && x.pyfn) ? 'function' : 'object')
  function fmtFloat(v) { if (Number.isInteger(v) && Math.abs(v) < 1e16) return v.toFixed(1); if (!isFinite(v)) return v > 0 ? 'inf' : v < 0 ? '-inf' : 'nan'; let s = String(v); if (/e/.test(s)) s = s.replace(/e([+-])(\d)$/, 'e$10$2'); return s }
  function repr(x) {
    if (isStr(x)) return "'" + x.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'"
    if (x === null) return 'None'; if (x === true) return 'True'; if (x === false) return 'False'
    if (x instanceof Flt) return fmtFloat(x.v); if (typeof x === 'number') return String(x)
    if (x instanceof Tup) return '(' + x.map(repr).join(', ') + (x.length === 1 ? ',' : '') + ')'
    if (Array.isArray(x)) return '[' + x.map(repr).join(', ') + ']'
    if (x instanceof Map) return '{' + [...x].map(([k, v]) => repr(k) + ': ' + repr(v)).join(', ') + '}'
    if (x instanceof Set) return x.size ? '{' + [...x].map(repr).join(', ') + '}' : 'set()'
    if (x && x.pyfn) return `<function ${x.name}>`; return String(x)
  }
  const str = x => (isStr(x) ? x : repr(x))
  const truthy = x => !(x === null || x === false || x === 0 || x === '' || (x instanceof Flt && x.v === 0) || (Array.isArray(x) && !x.length) || (x instanceof Map && !x.size) || (x instanceof Set && !x.size))
  const eq = (a, b) => { if (isNum(a) && isNum(b)) return nv(a) === nv(b); if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => eq(v, b[i])); if (a instanceof Map && b instanceof Map) return a.size === b.size && [...a].every(([k, v]) => b.has(k) && eq(v, b.get(k))); return a === b }
  const keyOf = x => (x instanceof Flt ? (Number.isInteger(x.v) ? x.v : x.v) : typeof x === 'boolean' ? +x : x instanceof Tup ? 'T' + JSON.stringify(x.map(repr)) : x)
  function compare(a, b, ln) { if (isNum(a) && isNum(b)) return nv(a) - nv(b); if (isStr(a) && isStr(b)) return a < b ? -1 : a > b ? 1 : 0; if (Array.isArray(a) && Array.isArray(b)) { for (let i = 0; i < Math.min(a.length, b.length); i++) { const c = compare(a[i], b[i], ln); if (c) return c } return a.length - b.length } throw new PyError('TypeError', `'<' not supported between instances of '${typeName(a)}' and '${typeName(b)}'`, ln) }
  function contains(c, x, ln) { if (isStr(c)) { if (!isStr(x)) throw new PyError('TypeError', "'in <string>' requires string as left operand", ln); return c.includes(x) } if (Array.isArray(c)) return c.some(v => eq(v, x)); if (c instanceof Map) return c.has(keyOf(x)); if (c instanceof Set) return c.has(keyOf(x)); throw new PyError('TypeError', `argument of type '${typeName(c)}' is not iterable`, ln) }
  function iter(x, ln) { if (isStr(x)) return [...x]; if (Array.isArray(x)) return x.slice(); if (x instanceof Map) return [...x.keys()]; if (x instanceof Set) return [...x]; throw new PyError('TypeError', `'${typeName(x)}' object is not iterable`, ln) }
  function binop(op, a, b, ln) {
    if (op === '+') { if (isStr(a) && isStr(b)) return a + b; if (Array.isArray(a) && Array.isArray(b)) return a.concat(b); if (isNum(a) && isNum(b)) return mk(nv(a) + nv(b), a instanceof Flt || b instanceof Flt) ; throw new PyError('TypeError', `unsupported operand type(s) for +: '${typeName(a)}' and '${typeName(b)}'` + (isStr(a) || isStr(b) ? ". Hint: use str() to turn numbers into text, or an f-string." : ''), ln) }
    if (op === '*') { if (isStr(a) && typeof b === 'number') return b > 0 ? a.repeat(b) : ''; if (typeof a === 'number' && isStr(b)) return a > 0 ? b.repeat(a) : ''; if (Array.isArray(a) && typeof b === 'number') { let r = []; for (let i = 0; i < b; i++) r = r.concat(a); return r } if (isNum(a) && isNum(b)) return mk(nv(a) * nv(b), a instanceof Flt || b instanceof Flt); throw new PyError('TypeError', `unsupported operand type(s) for *: '${typeName(a)}' and '${typeName(b)}'`, ln) }
    if (!isNum(a) || !isNum(b)) { if (op === '%' && isStr(a)) throw new PyError('TypeError', 'string % formatting is not supported here, use an f-string', ln); throw new PyError('TypeError', `unsupported operand type(s) for ${op}: '${typeName(a)}' and '${typeName(b)}'`, ln) }
    const x = nv(a), y = nv(b), fl = a instanceof Flt || b instanceof Flt
    if (op === '-') return mk(x - y, fl)
    if (op === '/') { if (y === 0) throw new PyError('ZeroDivisionError', 'division by zero', ln); return new Flt(x / y) }
    if (op === '//') { if (y === 0) throw new PyError('ZeroDivisionError', 'integer division or modulo by zero', ln); return mk(Math.floor(x / y), fl) }
    if (op === '%') { if (y === 0) throw new PyError('ZeroDivisionError', 'integer modulo by zero', ln); return mk(((x % y) + y) % y, fl) }
    if (op === '**') return mk(Math.pow(x, y), fl || y < 0)
    throw new PyError('SyntaxError', 'bad operator ' + op, ln)
  }
  const toInt = (x, ln) => { if (typeof x === 'number') return x; if (typeof x === 'boolean') return +x; if (x instanceof Flt) return Math.trunc(x.v); if (isStr(x)) { if (!/^\s*[+-]?\d+\s*$/.test(x)) throw new PyError('ValueError', `invalid literal for int() with base 10: ${repr(x)}`, ln); return parseInt(x, 10) } throw new PyError('TypeError', `int() argument must be a string or a number, not '${typeName(x)}'`, ln) }
  function formatSpec(v, spec) {
    if (!spec) return str(v); const m = /^([<>^]?)(\d*)(?:\.(\d+))?([df]?)$/.exec(spec); if (!m) return str(v)
    let s = m[3] != null && isNum(v) ? nv(v).toFixed(+m[3]) : m[4] === 'd' ? String(toInt(v)) : str(v); const w = +m[2] || 0
    if (s.length < w) { const pad = ' '.repeat(w - s.length); s = m[1] === '<' ? s + pad : m[1] === '^' ? pad.slice(0, pad.length >> 1) + s + pad.slice(pad.length >> 1) : (m[1] === '>' || isNum(v)) ? pad + s : s + pad } return s
  }

  /* ---------- interpreter ---------- */
  function run(code, opt = {}) {
    const out = []; let steps = 0; const MAX = opt.maxSteps || 400000, inputs = (opt.inputs || []).slice(); let depth = 0
    const emit = s => { out.push(s); if (out.join('').length > 20000) throw new PyError('RuntimeError', 'too much output', 0) }
    const globals = new Map(), builtins = {}
    const fn = (name, f) => { builtins[name] = { pyfn: true, name, native: f } }
    const num2 = (x, ln) => { if (!isNum(x)) throw new PyError('TypeError', `a number is required, got '${typeName(x)}'`, ln); return nv(x) }
    fn('print', (a, kw) => { const sep = kw.sep != null ? kw.sep : ' ', end = kw.end != null ? kw.end : '\n'; emit(a.map(str).join(sep) + end); return null })
    fn('len', (a, kw, ln) => { const x = a[0]; if (isStr(x) || Array.isArray(x)) return x.length; if (x instanceof Map || x instanceof Set) return x.size; throw new PyError('TypeError', `object of type '${typeName(x)}' has no len()`, ln) })
    fn('range', (a, kw, ln) => { let s = 0, e, st = 1; if (a.length === 1) e = toInt(a[0], ln); else { s = toInt(a[0], ln); e = toInt(a[1], ln); if (a[2] != null) st = toInt(a[2], ln) } if (st === 0) throw new PyError('ValueError', 'range() arg 3 must not be zero', ln); const r = []; for (let i = s; st > 0 ? i < e : i > e; i += st) { r.push(i); if (r.length > 200000) throw new PyError('RuntimeError', 'range too large for this mini lab', ln) } return r })
    fn('str', a => (a.length ? str(a[0]) : '')); fn('repr', a => repr(a[0]))
    fn('int', (a, kw, ln) => { if (a.length > 1 && isStr(a[0])) { const b = toInt(a[1], ln), t = a[0].trim().toLowerCase().replace(/^0x/, ''); if (!t || !/^[0-9a-z]+$/.test(t) || isNaN(parseInt(t, b)) || [...t].some(ch => parseInt(ch, 36) >= b)) throw new PyError('ValueError', `invalid literal for int() with base ${b}: ${repr(a[0])}`, ln); return parseInt(t, b) } return a.length ? toInt(a[0], ln) : 0 })
    fn('float', (a, kw, ln) => { const x = a[0]; if (isNum(x)) return new Flt(nv(x)); if (isStr(x)) { const v = parseFloat(x); if (isNaN(v) || !/^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(x)) throw new PyError('ValueError', `could not convert string to float: ${repr(x)}`, ln); return new Flt(v) } if (!a.length) return new Flt(0); throw new PyError('TypeError', "float() argument must be a string or a number", ln) })
    fn('bool', a => truthy(a[0]))
    fn('abs', (a, kw, ln) => { const x = num2(a[0], ln); return mk(Math.abs(x), a[0] instanceof Flt) })
    fn('round', (a, kw, ln) => { const x = num2(a[0], ln); if (a[1] == null) return Math.round(x) === x + .5 && Math.round(x) % 2 ? Math.round(x) - 1 : Math.round(x); const f = 10 ** a[1]; return new Flt(Math.round(x * f) / f) })
    fn('min', (a, kw, ln) => { const l = a.length === 1 ? iter(a[0], ln) : a; if (!l.length) throw new PyError('ValueError', 'min() arg is an empty sequence', ln); return l.reduce((m, x) => (compare(x, m, ln) < 0 ? x : m)) })
    fn('max', (a, kw, ln) => { const l = a.length === 1 ? iter(a[0], ln) : a; if (!l.length) throw new PyError('ValueError', 'max() arg is an empty sequence', ln); return l.reduce((m, x) => (compare(x, m, ln) > 0 ? x : m)) })
    fn('sum', (a, kw, ln) => iter(a[0], ln).reduce((s, x) => binop('+', s, x, ln), a[1] != null ? a[1] : 0))
    fn('sorted', (a, kw, ln) => { const l = iter(a[0], ln); l.sort((x, y) => compare(x, y, ln)); return kw.reverse && truthy(kw.reverse) ? l.reverse() : l })
    fn('reversed', (a, kw, ln) => iter(a[0], ln).reverse()); fn('list', (a, kw, ln) => (a.length ? iter(a[0], ln) : []))
    fn('tuple', (a, kw, ln) => Tup.from(a.length ? iter(a[0], ln) : []))
    fn('set', (a, kw, ln) => new Set((a.length ? iter(a[0], ln) : []).map(keyOf)))
    fn('dict', a => new Map())
    fn('enumerate', (a, kw, ln) => iter(a[0], ln).map((x, i) => Tup.from([i + (a[1] || 0), x])))
    fn('zip', (a, kw, ln) => { const ls = a.map(x => iter(x, ln)), n = Math.min(...ls.map(l => l.length)); return Array.from({ length: n }, (_, i) => Tup.from(ls.map(l => l[i]))) })
    fn('any', (a, kw, ln) => iter(a[0], ln).some(truthy)); fn('all', (a, kw, ln) => iter(a[0], ln).every(truthy))
    fn('ord', (a, kw, ln) => { if (!isStr(a[0]) || a[0].length !== 1) throw new PyError('TypeError', 'ord() expected a character', ln); return a[0].codePointAt(0) })
    fn('chr', (a, kw, ln) => String.fromCodePoint(toInt(a[0], ln))); fn('type', a => `<class '${typeName(a[0])}'>`)
    fn('input', a => { if (a[0] != null) emit(str(a[0])); const v = inputs.length ? inputs.shift() : ''; emit(v + '\n'); return v })
    fn('isinstance', (a, kw, ln) => true)
    for (const k in builtins) globals.set(k, builtins[k])

    function methodOf(o, name, ln) {
      const M = (f) => ({ pyfn: true, name, native: f })
      if (isStr(o)) { const m = {
        upper: () => o.toUpperCase(), lower: () => o.toLowerCase(), strip: a => (a[0] ? o.split(a[0]).join('').trim() : o.trim()), lstrip: () => o.trimStart(), rstrip: () => o.trimEnd(), title: () => o.replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase()), capitalize: () => o.charAt(0).toUpperCase() + o.slice(1).toLowerCase(),
        split: a => (a[0] == null ? o.split(/\s+/).filter(Boolean) : o.split(a[0])), join: a => iter(a[0], ln).map(x => { if (!isStr(x)) throw new PyError('TypeError', 'sequence item must be str, not ' + typeName(x), ln); return x }).join(o),
        replace: a => o.split(a[0]).join(a[1]), startswith: a => o.startsWith(a[0]), endswith: a => o.endsWith(a[0]), find: a => o.indexOf(a[0]), count: a => (a[0] ? o.split(a[0]).length - 1 : o.length + 1), index: a => { const i = o.indexOf(a[0]); if (i < 0) throw new PyError('ValueError', 'substring not found', ln); return i },
        isdigit: () => /^\d+$/.test(o), isalpha: () => /^[A-Za-z]+$/.test(o), isalnum: () => /^[A-Za-z0-9]+$/.test(o), isupper: () => o === o.toUpperCase() && /[A-Z]/.test(o), islower: () => o === o.toLowerCase() && /[a-z]/.test(o), isspace: () => /^\s+$/.test(o), zfill: a => o.padStart(a[0], '0'), splitlines: () => o.split('\n') }
        if (m[name]) return M(m[name]) }
      if (Array.isArray(o) && !(o instanceof Tup)) { const m = { append: a => { o.push(a[0]); return null }, pop: a => { if (!o.length) throw new PyError('IndexError', 'pop from empty list', ln); return a[0] != null ? o.splice(toInt(a[0]), 1)[0] : o.pop() }, sort: (a, kw) => { o.sort((x, y) => compare(x, y, ln)); if (kw.reverse && truthy(kw.reverse)) o.reverse(); return null }, reverse: () => { o.reverse(); return null }, extend: a => { o.push(...iter(a[0], ln)); return null }, insert: a => { o.splice(toInt(a[0]), 0, a[1]); return null }, remove: a => { const i = o.findIndex(v => eq(v, a[0])); if (i < 0) throw new PyError('ValueError', 'list.remove(x): x not in list', ln); o.splice(i, 1); return null }, index: a => { const i = o.findIndex(v => eq(v, a[0])); if (i < 0) throw new PyError('ValueError', `${repr(a[0])} is not in list`, ln); return i }, count: a => o.filter(v => eq(v, a[0])).length, copy: () => o.slice() }; if (m[name]) return M(m[name]) }
      if (Array.isArray(o)) { const m = { index: a => o.findIndex(v => eq(v, a[0])), count: a => o.filter(v => eq(v, a[0])).length }; if (m[name]) return M(m[name]) }
      if (o instanceof Map) { const m = { get: a => (o.has(keyOf(a[0])) ? o.get(keyOf(a[0])) : (a[1] != null ? a[1] : null)), keys: () => [...o.keys()], values: () => [...o.values()], items: () => [...o].map(([k, v]) => Tup.from([k, v])), update: a => { a[0].forEach((v, k) => o.set(k, v)); return null }, pop: a => { const k = keyOf(a[0]); if (!o.has(k)) { if (a[1] != null) return a[1]; throw new PyError('KeyError', repr(a[0]), ln) } const v = o.get(k); o.delete(k); return v }, setdefault: a => { const k = keyOf(a[0]); if (!o.has(k)) o.set(k, a[1] != null ? a[1] : null); return o.get(k) } }; if (m[name]) return M(m[name]) }
      if (o instanceof Set) { const m = { add: a => { o.add(keyOf(a[0])); return null }, remove: a => { o.delete(keyOf(a[0])); return null }, discard: a => { o.delete(keyOf(a[0])); return null } }; if (m[name]) return M(m[name]) }
      throw new PyError('AttributeError', `'${typeName(o)}' object has no attribute '${name}'`, ln)
    }
    const tick = ln => { if (++steps > MAX) throw new PyError('RuntimeError', 'your program ran too long (infinite loop?). Check that your while loop condition can become False.', ln) }
    function call(f, args, kw, ln) {
      if (!f || !f.pyfn) throw new PyError('TypeError', `'${typeName(f)}' object is not callable`, ln)
      if (f.native) return f.native(args, kw, ln)
      if (++depth > 120) { depth = 0; throw new PyError('RecursionError', 'maximum recursion depth exceeded', ln) }
      const sc = new Map(); f.params.forEach((p, i) => { if (i < args.length) sc.set(p.n, args[i]); else if (p.n in kw) sc.set(p.n, kw[p.n]); else if (p.d) sc.set(p.n, ev(p.d, f.closure)); else throw new PyError('TypeError', `${f.name}() missing 1 required positional argument: '${p.n}'`, ln) })
      if (args.length > f.params.length) throw new PyError('TypeError', `${f.name}() takes ${f.params.length} positional argument${f.params.length === 1 ? '' : 's'} but ${args.length} were given`, ln)
      sc.parent = f.closure; sc.local = true
      try { const r = exec(f.body, sc); return r instanceof ReturnSig ? r.v : null } finally { depth-- }
    }
    function lookup(sc, n, ln) { for (let s = sc; s; s = s.parent) if (s.has(n)) return s.get(n); throw new PyError('NameError', `name '${n}' is not defined`, ln) }
    function setVar(sc, n, v) { sc.set(n, v) }
    function assign(t, v, sc, ln) {
      if (t.k === 'name') { setVar(sc, t.n, v); return }
      if (t.k === 'tup') { const l = iter(v, ln); if (l.length !== t.items.length) throw new PyError('ValueError', `cannot unpack ${l.length} values into ${t.items.length} variables`, ln); t.items.forEach((x, i) => assign(x, l[i], sc, ln)); return }
      if (t.k === 'idx') { const o = ev(t.e, sc), i = ev(t.i, sc)
        if (o instanceof Tup) throw new PyError('TypeError', "'tuple' object does not support item assignment", ln)
        if (Array.isArray(o)) { let k = toInt(i, ln); if (k < 0) k += o.length; if (k < 0 || k >= o.length) throw new PyError('IndexError', 'list assignment index out of range', ln); o[k] = v; return }
        if (o instanceof Map) { o.set(keyOf(i), v); return } if (isStr(o)) throw new PyError('TypeError', "'str' object does not support item assignment", ln)
        throw new PyError('TypeError', `'${typeName(o)}' object does not support item assignment`, ln) }
    }
    function ev(n, sc) {
      switch (n.k) {
        case 'lit': return n.v
        case 'name': return lookup(sc, n.n, n.ln)
        case 'fstr': return n.parts.map(p => (isStr(p) ? p : formatSpec(ev(p.e, sc), p.spec))).join('')
        case 'tup': return Tup.from(n.items.map(x => ev(x, sc)))
        case 'list': return n.items.map(x => ev(x, sc))
        case 'set': return new Set(n.items.map(x => keyOf(ev(x, sc))))
        case 'dict': { const m = new Map(); n.items.forEach(([k, v]) => m.set(keyOf(ev(k, sc)), ev(v, sc))); return m }
        case 'comp': { const res = [], inner = new Map(); inner.parent = sc; for (const x of iter(ev(n.it, sc), n.ln)) { tick(n.ln); if (n.targets.length === 1) inner.set(n.targets[0], x); else iter(x, n.ln).forEach((y, i) => inner.set(n.targets[i], y)); if (!n.cond || truthy(ev(n.cond, inner))) res.push(ev(n.e, inner)) } return res }
        case 'neg': { const x = ev(n.e, sc); if (!isNum(x)) throw new PyError('TypeError', `bad operand type for unary -: '${typeName(x)}'`, n.ln); return mk(-nv(x), x instanceof Flt) }
        case 'not': return !truthy(ev(n.e, sc))
        case 'and': { const l = ev(n.l, sc); return truthy(l) ? ev(n.r, sc) : l }
        case 'or': { const l = ev(n.l, sc); return truthy(l) ? l : ev(n.r, sc) }
        case 'bin': return binop(n.op, ev(n.l, sc), ev(n.r, sc), n.ln)
        case 'cmp': { let l = ev(n.l, sc); for (let i = 0; i < n.ops.length; i++) { const r = ev(n.rs[i], sc), o = n.ops[i].op, ln = n.ops[i].ln; let ok
          if (o === '==') ok = eq(l, r); else if (o === '!=') ok = !eq(l, r); else if (o === 'in') ok = contains(r, l, ln); else if (o === 'not in') ok = !contains(r, l, ln); else if (o === 'is') ok = l === r || (l === null && r === null); else if (o === 'is not') ok = !(l === r)
          else { const c = compare(l, r, ln); ok = o === '<' ? c < 0 : o === '>' ? c > 0 : o === '<=' ? c <= 0 : c >= 0 }
          if (!ok) return false; l = r } return true }
        case 'idx': { const o = ev(n.e, sc), i = ev(n.i, sc)
          if (o instanceof Map) { const k = keyOf(i); if (!o.has(k)) throw new PyError('KeyError', repr(i), n.ln); return o.get(k) }
          if (isStr(o) || Array.isArray(o)) { if (!isNum(i) || i instanceof Flt) throw new PyError('TypeError', `${isStr(o) ? 'string' : 'list'} indices must be integers`, n.ln); let k = nv(i); if (k < 0) k += o.length; if (k < 0 || k >= o.length) throw new PyError('IndexError', `${isStr(o) ? 'string' : 'list'} index out of range`, n.ln); return o[k] }
          throw new PyError('TypeError', `'${typeName(o)}' object is not subscriptable`, n.ln) }
        case 'slice': { const o = ev(n.e, sc); if (!isStr(o) && !Array.isArray(o)) throw new PyError('TypeError', `'${typeName(o)}' object is not subscriptable`, n.ln); let a = n.a ? toInt(ev(n.a, sc)) : 0, b = n.b ? toInt(ev(n.b, sc)) : o.length; if (a < 0) a = Math.max(0, a + o.length); if (b < 0) b = Math.max(0, b + o.length); return o.slice(a, b) }
        case 'attr': return methodOf(ev(n.e, sc), n.n, n.ln)
        case 'call': { const f = ev(n.f, sc), args = n.args.map(x => ev(x, sc)), kw = {}; for (const k in n.kw) kw[k] = ev(n.kw[k], sc); return call(f, args, kw, n.ln) }
      }
      throw new PyError('SyntaxError', 'cannot evaluate ' + n.k, n.ln || 0)
    }
    function exec(body, sc) {
      for (const s of body) {
        tick(s.ln)
        switch (s.k) {
          case 'expr': { const v = ev(s.e, sc); if (opt.repl && v !== null && s.e.k !== 'call') emit(repr(v) + '\n'); break }
          case 'assign': assign(s.target, ev(s.v, sc), sc, s.ln); break
          case 'aug': { const cur = ev(s.target, sc); assign(s.target, (Array.isArray(cur) && s.op === '+') ? cur.concat(iter(ev(s.v, sc))) : binop(s.op, cur, ev(s.v, sc), s.ln), sc, s.ln); break }
          case 'if': { const r = truthy(ev(s.cond, sc)) ? exec(s.body, sc) : exec(s.orelse, sc); if (r) return r; break }
          case 'while': { while (truthy(ev(s.cond, sc))) { tick(s.ln); const r = exec(s.body, sc); if (r === BRK) break; if (r === CNT) continue; if (r) return r } break }
          case 'for': { for (const x of iter(ev(s.it, sc), s.ln)) { tick(s.ln); if (s.targets.length === 1) sc.set(s.targets[0], x); else { const l = iter(x, s.ln); if (l.length !== s.targets.length) throw new PyError('ValueError', 'cannot unpack ' + l.length + ' values', s.ln); s.targets.forEach((t, i) => sc.set(t, l[i])) } const r = exec(s.body, sc); if (r === BRK) break; if (r === CNT) continue; if (r) return r } break }
          case 'def': sc.set(s.name, { pyfn: true, name: s.name, params: s.params, body: s.body, closure: sc }); break
          case 'ret': return new ReturnSig(s.v ? ev(s.v, sc) : null)
          case 'brk': return BRK
          case 'cnt': return CNT
          case 'pass': break
        }
      }
      return null
    }
    let err = null
    let ast = null
    try { ast = parse(tokenize(code)) } catch (e) { err = e instanceof PyError ? { kind: e.kind, msg: e.message, line: e.line } : { kind: 'SyntaxError', msg: 'invalid syntax (check brackets, colons and quotes)', line: 0 } }
    if (err) return { out: '', err, globals }
    try { exec(ast.body, globals) }
    catch (e) { if (e instanceof PyError) err = { kind: e.kind, msg: e.message, line: e.line }; else if (e instanceof RangeError) err = { kind: 'RecursionError', msg: 'maximum recursion depth exceeded', line: 0 }; else throw e }
    return { out: out.join(''), err, globals }
  }
  const fmtErr = e => (e ? `Traceback (most recent call last):\n  line ${e.line || '?'}\n${e.kind}: ${e.msg}` : '')
  return { run, fmtErr, repr, str, Flt }
})()
if (typeof module !== 'undefined') module.exports = MiniPy
