/* LearnSuite engine. Shared by every course. Content lives in data.js (COURSE, TAGS, SECTIONS, ALL_CONCEPTS). */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function el(tag, attrs, text) {
    const n = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v === false || v == null) continue;
        if (k === 'class') n.className = v;
        else if (k === 'html') n.innerHTML = v;
        else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v);
      }
    }
    if (text != null) n.textContent = text;
    return n;
  }
  const add = (p, ...kids) => { kids.forEach(k => k && p.appendChild(k)); return p; };
  const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  /* ---------- state ---------- */
  const byId = {};
  const sectionOf = {};
  SECTIONS.forEach(s => s.concepts.forEach(c => { byId[c.id] = c; sectionOf[c.id] = s; }));

  let learned = new Set();
  function loadState() {
    try {
      const raw = localStorage.getItem(COURSE.key);
      if (raw) learned = new Set(JSON.parse(raw).filter(id => byId[id]));
    } catch (e) { learned = new Set(); }
  }
  function saveState() {
    try { localStorage.setItem(COURSE.key, JSON.stringify(Array.from(learned))); } catch (e) { /* storage blocked */ }
  }

  let cleanup = null;
  let searching = false;
  const main = () => $('#main');

  /* ---------- helpers ---------- */
  function tagColor(t) { return (TAGS[t] && TAGS[t].color) || '#8aa592'; }
  function tagLabel(t) { return (TAGS[t] && TAGS[t].label) || t; }
  function tagChips(c) {
    const w = el('span', { class: 'tags' });
    (c.tags || []).forEach(t => {
      const chip = el('span', { class: 'tag' }, tagLabel(t));
      chip.style.color = tagColor(t);
      w.appendChild(chip);
      w.appendChild(document.createTextNode(' '));
    });
    return w;
  }
  function highlight(text, q) {
    const frag = document.createDocumentFragment();
    if (!q) { frag.appendChild(document.createTextNode(text)); return frag; }
    const re = new RegExp('(' + esc(q) + ')', 'ig');
    text.split(re).forEach((part, i) => {
      frag.appendChild(i % 2 ? el('mark', null, part) : document.createTextNode(part));
    });
    return frag;
  }
  function setMain(...kids) {
    if (cleanup) { cleanup(); cleanup = null; }
    const m = main();
    m.textContent = '';
    kids.forEach(k => k && m.appendChild(k));
    window.scrollTo(0, 0);
  }
  function siteFooter() {
    return el('footer', { class: 'site' }, COURSE.footer);
  }

  /* ---------- progress ---------- */
  function refreshProgress() {
    const total = ALL_CONCEPTS.length;
    $('#pill').textContent = learned.size + '/' + total + ' learned';
    SECTIONS.forEach(s => {
      const d = s.concepts.filter(c => learned.has(c.id)).length;
      const cnt = $('[data-sec-cnt="' + s.id + '"]');
      if (cnt) cnt.textContent = d + '/' + s.concepts.length;
      const sc = $('[data-scard-bar="' + s.id + '"]');
      if (sc) sc.style.width = (s.concepts.length ? d / s.concepts.length * 100 : 0) + '%';
      const sm = $('[data-scard-meta="' + s.id + '"]');
      if (sm) sm.textContent = d + '/' + s.concepts.length + ' learned';
    });
    $$('.item[data-id]').forEach(i => i.classList.toggle('done', learned.has(i.dataset.id)));
    $$('.card[data-id]').forEach(c => {
      const on = learned.has(c.dataset.id);
      c.classList.toggle('learned', on);
      const b = $('.learn', c);
      if (b) { b.classList.toggle('on', on); b.textContent = on ? '✓ Marked as learned' : '○ Mark as learned'; }
    });
    const ob = $('#overall-bar'), ol = $('#overall-lbl');
    if (ob) ob.style.width = (total ? learned.size / total * 100 : 0) + '%';
    if (ol) ol.textContent = learned.size + ' of ' + total + ' concepts learned';
  }
  function toggleLearned(id) {
    if (learned.has(id)) learned.delete(id); else learned.add(id);
    saveState();
    refreshProgress();
  }

  /* ---------- sidebar ---------- */
  function buildSidebar() {
    const sb = $('#sidebar');
    sb.textContent = '';
    add(sb,
      el('button', { class: 'nav-link', 'data-nav': 'home', onclick: () => go('') }, '🏠 Home'),
      el('button', { class: 'nav-link', 'data-nav': 'today', onclick: () => go('today') }, '📅 Today'),
      el('button', { class: 'nav-link', 'data-nav': 'graph', onclick: () => go('graph') }, '🕸️ Connections'));
    SECTIONS.forEach(s => {
      const sec = el('div', { class: 'sec', 'data-sec': s.id });
      const head = el('div', { class: 'sec-head', onclick: () => sec.classList.toggle('open') });
      add(head, el('span', { class: 'chev' }, '▶'), el('span', { class: 'name' }, s.icon + ' ' + s.title),
        el('span', { class: 'cnt', 'data-sec-cnt': s.id }, '0/' + s.concepts.length));
      const list = el('div', { class: 'sec-list' });
      s.concepts.forEach(c => {
        list.appendChild(add(el('div', { class: 'item', 'data-id': c.id, onclick: () => go('c/' + c.id) }),
          el('span', { class: 'dot' }), el('span', null, c.title)));
      });
      add(sec, head, list);
      sb.appendChild(sec);
    });
  }
  function markActive(kind, id) {
    $$('.nav-link').forEach(n => n.classList.toggle('active', n.dataset.nav === kind));
    $$('.item').forEach(i => i.classList.toggle('active', i.dataset.id === id));
    if (id && sectionOf[id]) { const s = $('[data-sec="' + sectionOf[id].id + '"]'); if (s) s.classList.add('open'); }
    if (kind === 'section' && id) { const s = $('[data-sec="' + id + '"]'); if (s) s.classList.add('open'); }
  }
  function closeNav() { document.body.classList.remove('nav-open'); }

  /* ---------- concept card ---------- */
  function block(label, node) {
    return add(el('div'), el('div', { class: 'lbl-h' }, label), node);
  }
  function detailNode(text) {
    const d = el('div', { class: 'detail' });
    String(text).split('\n').forEach(line => {
      const t = line.trim();
      if (!t) d.appendChild(el('div', { class: 'sp' }));
      else if (t[0] === '•') d.appendChild(el('div', { class: 'bul', html: t.slice(1).trim() }));
      else d.appendChild(el('p', { html: t }));
    });
    return d;
  }
  function buildBody(c) {
    const body = el('div', { class: 'card-body' });
    body.appendChild(block('How it works', detailNode(c.detail)));
    if (c.memory) body.appendChild(block('Remember it as', el('div', { class: 'tip mem', html: '💡 ' + c.memory })));
    if (c.examTip) body.appendChild(block(COURSE.insightLabel || 'Key insight', el('div', { class: 'tip key', html: '🎯 ' + c.examTip })));
    if (c.tryTip) body.appendChild(block('Try it', el('div', { class: 'tip try', html: '🔧 ' + c.tryTip })));
    if (c.shortcut) body.appendChild(block('The shortcut', el('div', { class: 'tip try', html: '⚡ ' + c.shortcut })));
    if (c.facts && c.facts.length) {
      const f = el('div', { class: 'facts' });
      c.facts.forEach(x => f.appendChild(el('span', { class: 'fact' }, x)));
      body.appendChild(block('Quick facts', f));
    }
    const acts = el('div', { class: 'actions' });
    add(acts,
      el('a', { class: 'btn yt', target: '_blank', rel: 'noopener',
        href: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(c.title + ' ' + (COURSE.ytSuffix || '')) }, '▶ Watch on YouTube'),
      el('button', { class: 'btn learn' + (learned.has(c.id) ? ' on' : ''), onclick: () => toggleLearned(c.id) },
        learned.has(c.id) ? '✓ Marked as learned' : '○ Mark as learned'));
    body.appendChild(acts);
    return body;
  }
  function makeCard(c, i, q, startOpen) {
    const card = el('article', { class: 'card' + (learned.has(c.id) ? ' learned' : ''), 'data-id': c.id,
      style: 'animation-delay:' + Math.min(i * 0.04, 0.3) + 's' });
    const head = el('div', { class: 'card-head', role: 'button', tabindex: '0', 'aria-expanded': 'false' });
    const title = el('h3');
    title.appendChild(highlight(c.title, q));
    const chain = el('div', { class: 'chain' });
    (c.chain || []).forEach((n, k) => {
      if (k) chain.appendChild(el('span', { class: 'arr' }, '→'));
      chain.appendChild(el('span', { class: 'node' }, n));
    });
    const blurb = el('p', { class: 'blurb' });
    blurb.appendChild(highlight(c.blurb, q));
    add(head, el('div', { class: 'check' }, '✓'),
      add(el('div'), add(el('div', { class: 'title-row' }, null), title, tagChips(c)), chain, blurb),
      el('div', { class: 'expand' }, '▼'));
    card.appendChild(head);
    let built = false;
    function toggle(force) {
      const open = force != null ? force : !card.classList.contains('open');
      if (open && !built) { card.appendChild(buildBody(c)); built = true; }
      card.classList.toggle('open', open);
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    head.addEventListener('click', () => toggle());
    head.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    card._toggle = toggle;
    if (startOpen) toggle(true);
    return card;
  }

  /* ---------- views ---------- */
  function renderHome() {
    markActive('home');
    const hero = add(el('div', { class: 'hero' }),
      el('h1', { html: COURSE.heroTitle }),
      el('p', { html: COURSE.heroText }),
      add(el('div', { class: 'btns' }),
        el('button', { class: 'btn solid', onclick: () => go('s/' + SECTIONS[0].id) }, 'Start from zero'),
        el('button', { class: 'btn', onclick: () => go('today') }, '📅 Today\'s concept'),
        el('button', { class: 'btn', onclick: () => go('graph') }, '🕸️ See connections')));
    const overall = add(el('div', { class: 'overall' }),
      add(el('div', { class: 'lbl' }), el('span', null, 'Your progress'), el('span', { id: 'overall-lbl' })),
      add(el('div', { class: 'bar' }), el('i', { id: 'overall-bar' })));
    const grid = el('div', { class: 'grid' });
    SECTIONS.forEach((s, i) => {
      const sc = el('div', { class: 'scard', style: 'animation-delay:' + Math.min(i * 0.04, 0.3) + 's', onclick: () => go('s/' + s.id) });
      add(sc, el('div', { class: 'ic' }, s.icon), el('h3', null, s.title), el('p', null, s.subtitle),
        add(el('div', { class: 'bar' }), el('i', { 'data-scard-bar': s.id })),
        el('div', { class: 'meta', 'data-scard-meta': s.id }));
      grid.appendChild(sc);
    });
    setMain(hero, overall, grid, siteFooter());
    refreshProgress();
  }

  function renderSection(id, focusId) {
    const s = SECTIONS.find(x => x.id === id) || SECTIONS[0];
    markActive('section', focusId || s.id);
    const wrap = el('div');
    s.concepts.forEach((c, i) => wrap.appendChild(makeCard(c, i)));
    setMain(el('h2', null, s.icon + ' ' + s.title), el('p', { class: 'sub' }, s.subtitle), wrap, siteFooter());
    if (focusId) {
      const card = $('.card[data-id="' + focusId + '"]');
      if (card) {
        card._toggle(true);
        card.classList.add('flash');
        setTimeout(() => card.classList.remove('flash'), 1800);
        setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }

  function renderSearch(q) {
    searching = true;
    const needle = q.toLowerCase();
    const hits = ALL_CONCEPTS.filter(c => {
      const hay = [c.title, (c.tags || []).map(tagLabel).join(' '), (c.tags || []).join(' '), c.blurb, c.detail, (c.facts || []).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(needle) !== -1;
    });
    hits.sort((a, b) => (b.title.toLowerCase().indexOf(needle) !== -1) - (a.title.toLowerCase().indexOf(needle) !== -1));
    const wrap = el('div');
    hits.slice(0, 40).forEach((c, i) => wrap.appendChild(makeCard(c, i, q)));
    if (!hits.length) wrap.appendChild(el('p', { class: 'notice' }, 'Nothing on "' + q + '". Try a shorter word.'));
    setMain(el('h2', null, '🔍 ' + hits.length + ' result' + (hits.length === 1 ? '' : 's')), el('p', { class: 'sub' }, 'Matches on "' + q + '"'), wrap);
  }

  /* ---------- today + quiz ---------- */
  function todaySeed() { return Math.floor(Date.now() / 86400000); }
  function seededRandom(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function findRelatedConcept(c, rnd, exclude) {
    const mine = new Set(c.tags || []);
    const scored = ALL_CONCEPTS.filter(o => o.id !== c.id && !exclude.has(o.id) && o.facts && o.facts.length).map(o => ({
      o, s: (o.tags || []).filter(t => mine.has(t)).length * 2 + (sectionOf[o.id] === sectionOf[c.id] ? 1 : 0)
    }));
    scored.sort((x, y) => y.s - x.s);
    const pool = scored.slice(0, 10).map(x => x.o);
    return shuffle(pool, rnd)[0];
  }
  function buildQuiz(c) {
    const rnd = seededRandom(todaySeed());
    const facts = (c.facts && c.facts.length) ? c.facts : [c.blurb];
    const correct = facts[Math.floor(rnd() * facts.length)];
    const used = new Set(), opts = [{ text: correct, ok: true }];
    const own = new Set(facts);
    for (let guard = 0; opts.length < 4 && guard < 20; guard++) {
      const r = findRelatedConcept(c, rnd, used);
      if (!r) break;
      used.add(r.id);
      const f = r.facts[Math.floor(rnd() * r.facts.length)];
      if (!own.has(f) && !opts.some(o => o.text === f)) opts.push({ text: f, ok: false });
    }
    return { q: 'Which of these facts belongs to "' + c.title + '"?', opts: shuffle(opts, rnd) };
  }
  function renderToday() {
    markActive('today');
    const c = ALL_CONCEPTS[todaySeed() % ALL_CONCEPTS.length];
    const quiz = buildQuiz(c);
    const box = el('div', { class: 'quiz' });
    const fb = el('p', { class: 'fb' });
    const prompt = el('div');
    box.appendChild(el('h3', null, '🧠 Daily quiz: ' + quiz.q));
    quiz.opts.forEach(o => {
      const b = el('button', { class: 'opt' }, o.text);
      b.addEventListener('click', () => {
        $$('.opt', box).forEach(x => { x.disabled = true; });
        const all = $$('.opt', box);
        quiz.opts.forEach((oo, i) => { if (oo.ok) all[i].classList.add('right'); });
        if (!o.ok) b.classList.add('wrong');
        fb.textContent = o.ok ? '✅ Nailed it.' : '❌ Not quite. The green one is right.';
        if (!learned.has(c.id)) {
          prompt.appendChild(el('button', { class: 'btn solid', onclick: () => { toggleLearned(c.id); prompt.textContent = 'Locked in. ✓'; } },
            'Mark "' + c.title + '" as learned'));
        }
      });
      box.appendChild(b);
    });
    add(box, fb, prompt);
    setMain(el('h2', null, '📅 Today'), el('p', { class: 'sub' }, 'Same concept and same quiz for everyone today. Come back tomorrow for a new one.'),
      makeCard(c, 0, '', true), box);
  }

  /* ---------- connections graph ---------- */
  let edgeCache = null;
  const STOP = new Set(['repair', 'growth', 'cells', 'energy', 'water', 'sugars', 'noise', 'bonds', 'shapes', 'numbers', 'sheet', 'cheat sheet', 'enzyme', 'biology', 'dna', 'rna', 'molecules', 'acids', 'bases', 'carbon', 'eeg', 'current', 'voltage', 'resistance', 'impedance', 'electrodes', 'signal', 'brain', 'tools', 'method', 'passwords', 'agents', 'frameworks', 'mfa', 'security', 'network', 'attacks', 'design', 'models', 'concepts', 'basics', 'risk', 'data']);
  function matchPhrases(title) {
    const base = title.replace(/\s*\(.*?\)\s*/g, ' ');
    const out = [base.toLowerCase().trim()];
    base.split(/\s+and\s+|,|:|\s+vs\s+/i).forEach(seg => {
      const t = seg.trim().replace(/^the\s+/i, '');
      const low = t.toLowerCase();
      if (/^[A-Z]{3,}$/.test(t) || (low.length >= 5 && !STOP.has(low))) out.push(low);
    });
    return Array.from(new Set(out.filter(p => p.length >= 3 && !STOP.has(p))));
  }
  function matchRegex(title) {
    const ph = matchPhrases(title);
    if (!ph.length) return null;
    return new RegExp('(^|[^a-z0-9])(' + ph.map(esc).join('|') + ')(s|es)?([^a-z0-9]|$)', 'i');
  }
  function buildEdges() {
    if (edgeCache) return edgeCache;
    const res = ALL_CONCEPTS.map(c => ((c.tags || []).indexOf('ref') !== -1 ? null : matchRegex(c.title)));
    const edges = [];
    ALL_CONCEPTS.forEach((a, i) => {
      const text = [a.blurb, a.detail, a.memory, a.examTip, (a.chain || []).join(' ')].join(' ').replace(/<[^>]+>/g, '');
      ALL_CONCEPTS.forEach((b, j) => { if (i !== j && res[j] && res[j].test(text)) edges.push([i, j]); });
    });
    edgeCache = edges;
    return edges;
  }
  function renderGraph() {
    markActive('graph');
    const nodes = ALL_CONCEPTS.map((c, i) => ({ i, c, x: 0, y: 0, vx: 0, vy: 0, deg: 0, color: tagColor((c.tags || [])[0]) }));
    const edges = buildEdges();
    edges.forEach(e => { nodes[e[0]].deg++; nodes[e[1]].deg++; });
    nodes.forEach(n => { n.r = 4 + Math.sqrt(n.deg) * 1.8; });

    const hidden = new Set();
    let query = '', selected = null, hover = null, drag = null, alpha = 1, raf = 0, W = 0, H = 0, dirty = true;

    const canvas = el('canvas');
    const wrap = add(el('div', { class: 'graph-wrap' }), canvas);
    const info = el('div', { class: 'info' });
    const search = el('input', { type: 'search', placeholder: 'Highlight a concept…' });
    const legend = el('div', { class: 'legend' });
    const used = Array.from(new Set(ALL_CONCEPTS.map(c => (c.tags || [])[0]).filter(Boolean)));
    used.forEach(t => {
      const b = el('button', { class: 'lg', title: 'Toggle ' + tagLabel(t) }, tagLabel(t));
      const dot = el('i'); dot.style.background = tagColor(t); b.prepend(dot);
      b.addEventListener('click', () => { if (hidden.has(t)) hidden.delete(t); else hidden.add(t); b.classList.toggle('off', hidden.has(t)); dirty = true; alpha = Math.max(alpha, .2); });
      legend.appendChild(b);
    });
    search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); dirty = true; });
    setMain(el('h2', null, '🕸️ Connections'),
      el('p', { class: 'sub' }, 'Every dot is a concept. A line means one mentions the other. Bigger dot = more connections. Tap a dot, then open it.'),
      add(el('div', { class: 'graph-bar' }), search, legend), wrap, info);
    info.appendChild(el('p', { class: 'sub' }, 'Tap a dot to see what it is.'));

    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#39ff6a';
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      const r = wrap.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true; alpha = Math.max(alpha, .3);
    }
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    nodes.forEach((n, k) => {
      const a = k / nodes.length * Math.PI * 2, rad = Math.min(W, H) * (0.15 + 0.3 * ((k * 37) % 10) / 10);
      n.x = W / 2 + Math.cos(a) * rad; n.y = H / 2 + Math.sin(a) * rad;
    });

    const isOn = n => !hidden.has((n.c.tags || [])[0]);
    const isMatch = n => query && (n.c.title.toLowerCase().indexOf(query) !== -1 || (n.c.tags || []).some(t => t.indexOf(query) !== -1));
    const neigh = i => edges.filter(e => e[0] === i || e[1] === i).map(e => e[0] === i ? e[1] : e[0]);

    function step() {
      const L = Math.max(34, Math.min(W, H) / 9);
      for (let a = 0; a < nodes.length; a++) {
        const A = nodes[a];
        for (let b = a + 1; b < nodes.length; b++) {
          const B = nodes[b];
          let dx = A.x - B.x, dy = A.y - B.y, d2 = dx * dx + dy * dy + 0.01;
          if (d2 > 40000) continue;
          const f = 900 / d2, d = Math.sqrt(d2);
          dx = dx / d * f; dy = dy / d * f;
          A.vx += dx; A.vy += dy; B.vx -= dx; B.vy -= dy;
        }
      }
      edges.forEach(e => {
        const A = nodes[e[0]], B = nodes[e[1]];
        const dx = B.x - A.x, dy = B.y - A.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        const f = (d - L) * 0.012;
        A.vx += dx / d * f; A.vy += dy / d * f; B.vx -= dx / d * f; B.vy -= dy / d * f;
      });
      nodes.forEach(n => {
        n.vx += (W / 2 - n.x) * 0.0016; n.vy += (H / 2 - n.y) * 0.0016;
        if (n === drag) { n.vx = n.vy = 0; return; }
        n.x += n.vx * alpha; n.y += n.vy * alpha;
        n.vx *= 0.82; n.vy *= 0.82;
        n.x = Math.max(8, Math.min(W - 8, n.x)); n.y = Math.max(8, Math.min(H - 8, n.y));
      });
      alpha *= 0.992;
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const sel = selected != null ? new Set(neigh(selected)) : null;
      ctx.lineWidth = 1;
      edges.forEach(e => {
        const A = nodes[e[0]], B = nodes[e[1]];
        if (!isOn(A) || !isOn(B)) return;
        const hot = selected != null && (e[0] === selected || e[1] === selected);
        ctx.strokeStyle = hot ? accent : 'rgba(138,165,146,.16)';
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      });
      nodes.forEach(n => {
        if (!isOn(n)) return;
        const m = isMatch(n), dim = (query && !m) || (sel && n.i !== selected && !sel.has(n.i));
        ctx.globalAlpha = dim ? 0.22 : 1;
        ctx.fillStyle = n.color;
        ctx.shadowColor = n.color; ctx.shadowBlur = (m || n.i === selected) ? 16 : 6;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + (m ? 2 : 0), 0, 6.2832); ctx.fill();
        ctx.shadowBlur = 0;
        if (n.i === selected) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1; }
        if (m || n.i === selected || n.i === hover || (sel && sel.has(n.i))) {
          ctx.globalAlpha = 1; ctx.fillStyle = '#dff5e4'; ctx.font = '12px ' + getComputedStyle(document.body).fontFamily;
          ctx.textAlign = 'center'; ctx.fillText(n.c.title, n.x, n.y - n.r - 6);
        }
      });
      ctx.globalAlpha = 1;
    }
    function loop() {
      if (alpha > 0.004) { step(); dirty = true; }
      if (dirty) { draw(); dirty = false; }
      raf = requestAnimationFrame(loop);
    }
    loop();

    function pick(ev) {
      const r = canvas.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      let best = null, bd = 1e9;
      nodes.forEach(n => {
        if (!isOn(n)) return;
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < n.r + 9 && d < bd) { bd = d; best = n; }
      });
      return { n: best, x, y };
    }
    function showInfo(n) {
      selected = n.i; dirty = true;
      info.textContent = '';
      const nb = el('div', { class: 'nb' });
      neigh(n.i).forEach(j => {
        const b = el('button', { class: 'lg' }, nodes[j].c.title);
        b.addEventListener('click', () => showInfo(nodes[j]));
        nb.appendChild(b);
      });
      add(info, add(el('h3'), document.createTextNode(n.c.title + ' '), tagChips(n.c)), el('p', { class: 'blurb' }, n.c.blurb),
        nb.childNodes.length ? el('div', { class: 'lbl-h' }, 'Connected to') : null, nb.childNodes.length ? nb : null,
        el('button', { class: 'btn solid', onclick: () => go('c/' + n.c.id) }, 'Open concept'));
    }
    let downAt = null;
    const onDown = ev => { const p = pick(ev); if (p.n) { drag = p.n; downAt = { x: p.x, y: p.y, moved: false }; canvas.setPointerCapture(ev.pointerId); } };
    const onMove = ev => {
      const p = pick(ev);
      if (drag) {
        if (Math.hypot(p.x - downAt.x, p.y - downAt.y) > 5) downAt.moved = true;
        drag.x = p.x; drag.y = p.y; alpha = Math.max(alpha, .15); dirty = true;
      } else if ((p.n ? p.n.i : null) !== hover) { hover = p.n ? p.n.i : null; canvas.style.cursor = p.n ? 'pointer' : 'default'; dirty = true; }
    };
    const onUp = () => { if (drag && downAt && !downAt.moved) showInfo(drag); drag = null; downAt = null; };
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    cleanup = function () {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }

  /* ---------- routing ---------- */
  function go(path) { if (('#' + path) === location.hash || (!path && !location.hash)) route(); else location.hash = path; }
  function route() {
    searching = false;
    const parts = location.hash.slice(1).split('/');
    const kind = parts[0], id = parts[1];
    closeNav();
    if (kind === 'today') renderToday();
    else if (kind === 'graph') renderGraph();
    else if (kind === 's' && SECTIONS.some(s => s.id === id)) renderSection(id);
    else if (kind === 'c' && byId[id]) renderSection(sectionOf[id].id, id);
    else renderHome();
  }

  /* ---------- animated background (courses with <canvas id="bgCanvas">) ---------- */
  function startBackground() {
    const cv = $('#bgCanvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const cs = getComputedStyle(document.documentElement);
    const c1 = cs.getPropertyValue('--accent').trim(), c2 = cs.getPropertyValue('--accent2').trim();
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, t = 0, raf = 0, nodes = [];
    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(46, Math.round(W * H / 24000));
      nodes = [];
      for (let i = 0; i < n; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 8) {
          const y = H * (0.2 + k * 0.2) + Math.sin(x * 0.006 + t * (1 + k * .35) + k) * 26 + Math.sin(x * 0.017 - t * 1.7) * 9 + Math.sin(x * 0.041 + t * 3) * 3;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = k % 2 ? c2 : c1;
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) { ctx.globalAlpha = (1 - d / 140) * 0.18; ctx.strokeStyle = c1; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      }
      ctx.globalAlpha = 0.5; ctx.fillStyle = c2;
      nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x, n.y, 1.8, 0, 6.2832); ctx.fill(); });
      ctx.globalAlpha = 1;
    }
    const rain = cv.dataset && cv.dataset.mode === 'rain';
    let cols = [];
    function initRain() {
      const n = Math.ceil(W / 18);
      cols = [];
      for (let i = 0; i < n; i++) cols.push({ y: Math.random() * H, v: 0.6 + Math.random() * 1.6 });
    }
    function drawRain() {
      ctx.clearRect(0, 0, W, H);
      ctx.font = '14px monospace';
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        for (let k = 0; k < 14; k++) {
          ctx.globalAlpha = 0.05 + (1 - k / 14) * 0.2;
          ctx.fillStyle = k === 0 ? c2 : c1;
          ctx.fillText(((i * 7 + k * 13 + Math.floor(c.y / 18)) % 3 === 0) ? '1' : '0', i * 18, c.y - k * 18);
        }
        c.y += c.v;
        if (c.y - 14 * 18 > H) { c.y = 0; c.v = 0.6 + Math.random() * 1.6; }
      }
      ctx.globalAlpha = 1;
    }
    function frame() {
      t += 0.012;
      if (rain) drawRain();
      else {
        nodes.forEach(n => { n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > H) n.vy *= -1; });
        draw();
      }
      raf = requestAnimationFrame(frame);
    }
    size();
    if (rain) initRain();
    window.addEventListener('resize', () => { size(); if (rain) initRain(); if (reduce) (rain ? drawRain : draw)(); });
    if (reduce) { (rain ? drawRain : draw)(); return; }
    document.addEventListener('visibilitychange', () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    });
    raf = requestAnimationFrame(frame);
  }

  /* ---------- init ---------- */
  function init() {
    document.title = COURSE.name + 'Guide';
    loadState();
    startBackground();
    buildSidebar();
    $('#search').placeholder = COURSE.searchHint;
    $('#search').addEventListener('input', e => {
      const q = e.target.value.trim();
      if (q.length >= 2) renderSearch(q);
      else if (searching) route();
    });
    $('#menu').addEventListener('click', () => document.body.classList.toggle('nav-open'));
    $('#main').addEventListener('click', closeNav);
    window.addEventListener('hashchange', () => { $('#search').value = ''; route(); });
    route();
    refreshProgress();
  }
  init();
})();
