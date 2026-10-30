import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BookMarked, Check, ChevronRight, Compass, FileWarning, GraduationCap, Lightbulb, Lock, Play, Radio, RotateCcw, Star, Zap } from 'lucide-react'
import { hints, nextStop, useMission } from '@/game/mission'
import type { MissionStore } from '@/game/mission'
import { bugRounds, buttonQuiz, conductorQuiz, lessonById, lessons, pinQuiz } from '@/game/lessons'
import type { QuizQuestion } from '@/game/lessons'
import { banterFor, banterLines, emptyBlink, evalBlink, evalLed, evalLoop, flowPath, measureLab, METER_INFO, METER_ORDER, readPin } from '@/game/lessonlogic'
import type { BlinkCode, LW, MeterNode, MeterTag, Verdict } from '@/game/lessonlogic'
import { ModalShell } from './ui'

const wireColors = ['#e76f51', '#3985d7', '#f0b84c', '#373735', '#55a98d']

/* ---------- small shared pieces ---------- */
interface Step { text: string; done: boolean; how?: string; optional?: boolean }
/** The checklist. The first unfinished step glows and spells out exactly what to click. */
function Steps({ items, title = 'YOUR STEPS, IN ORDER' }: { items: Step[]; title?: string }) {
  const next = items.findIndex(i => !i.done && !i.optional)
  return <div className="goal-list"><strong>{title}</strong>{items.map((g, i) => <div key={g.text} className={`${g.done ? 'done' : ''} ${i === next ? 'next' : ''} ${g.optional ? 'optional' : ''}`}>
    <span>{g.done ? <Check size={12} /> : i + 1}</span>
    <p>{g.text}{g.optional ? ' (bonus)' : ''}{i === next && g.how ? <em className="how">{g.how}</em> : null}</p></div>)}</div>
}

function SignalBubble({ store }: { store: MissionStore }) {
  const { signal } = useMission(store)
  if (!signal) return null
  return <div className={`signal-bubble ${signal.mood}`} key={signal.id} role="status"><div className="speaker-icon signal"><Radio size={20} /></div><div><strong>UNKNOWN SIGNAL</strong><p>{signal.text}</p></div></div>
}

function ResultBox({ v }: { v: Verdict }) {
  const cls = v.tone === 'fault' ? 'fault' : v.tone === 'success' ? 'success' : ''
  return <div className={`workbench-result lesson-result ${cls}`}><div className="result-icon">{v.tone === 'success' ? <Check /> : v.tone === 'fault' ? <FileWarning /> : <Lightbulb />}</div><p><b>{v.title}</b><br />{v.text}</p></div>
}

function Quiz({ questions, onSolved, onWrong }: { questions: QuizQuestion[]; onSolved: () => void; onWrong?: (q: string) => void }) {
  const [picked, setPicked] = useState<Array<number | null>>(() => questions.map(() => null))
  const solved = picked.every((p, i) => p === questions[i].correct)
  useEffect(() => { if (solved) onSolved() }, [solved]) // eslint-disable-line react-hooks/exhaustive-deps
  return <div className="quiz">
    {questions.map((q, qi) => {
      const p = picked[qi]
      const ok = p === q.correct
      return <div key={q.q} className={`quiz-q ${p === null ? '' : ok ? 'ok' : 'bad'}`}>
        <p className="quiz-title"><b>{qi + 1}.</b> {q.q}</p>
        <div className="quiz-options">{q.options.map((o, oi) => <button key={o.text} disabled={ok} className={p === oi ? (ok ? 'right' : 'wrong') : ''} onClick={() => { setPicked(prev => prev.map((v, i) => i === qi ? oi : v)); if (oi !== q.correct) onWrong?.(q.q) }} data-testid={`quiz-${qi}-${oi}`}>{o.text}</button>)}</div>
        {p !== null && <p className="quiz-why">{ok ? '✅ ' : '❌ '}{q.options[p].why}</p>}
      </div>
    })}
    <div className="quiz-score">{picked.filter((p, i) => p === questions[i].correct).length} / {questions.length} correct. Pass mark: all green.</div>
  </div>
}

/* ---------- Missions 1, 3 and 8: wire a loop ---------- */
interface Pt { x: number; y: number; label: string }
const LAMP_PORTS: Record<string, Pt> = { 'BAT+': { x: 80, y: 90, label: 'BAT +' }, 'BAT-': { x: 80, y: 230, label: 'BAT −' }, LAMP_A: { x: 480, y: 90, label: 'LAMP A' }, LAMP_B: { x: 480, y: 230, label: 'LAMP B' } }
const LED_PORTS: Record<string, Pt> = { 'BAT+': { x: 80, y: 90, label: 'BAT +' }, 'BAT-': { x: 80, y: 230, label: 'BAT −' }, R_1: { x: 230, y: 60, label: 'R end 1' }, R_2: { x: 370, y: 60, label: 'R end 2' }, LED_A: { x: 480, y: 90, label: 'LED A' }, LED_K: { x: 480, y: 230, label: 'LED K' } }

function wirePath(p1: Pt, p2: Pt) {
  if (Math.abs(p1.x - p2.x) < 30) { const off = p1.x < 300 ? 70 : -70; return `M${p1.x},${p1.y} C${p1.x + off},${p1.y} ${p2.x + off},${p2.y} ${p2.x},${p2.y}` }
  const mx = (p1.x + p2.x) / 2
  return `M${p1.x},${p1.y} C${mx},${p1.y} ${mx},${p2.y} ${p2.x},${p2.y}`
}

type Variant = 'lamp' | 'led' | 'bug'
function LoopBench({ store, lid, variant, initial, report, bugHow, onSolved }: { store: MissionStore; lid: string; variant: Variant; initial?: LW[]; report?: string; bugHow?: string; onSolved: () => void }) {
  const state = useMission(store)
  const mode = variant === 'lamp' ? 'lamp' : 'led'
  const ports = mode === 'lamp' ? LAMP_PORTS : LED_PORTS
  const evalFn = mode === 'lamp' ? evalLoop : evalLed
  const [wires, setWires] = useState<LW[]>(() => (initial ?? []).map(w => ({ ...w, color: '#373735' })))
  const [sel, setSel] = useState<string | null>(null)
  const [color, setColor] = useState(wireColors[0])
  const [result, setResult] = useState<Verdict | null>(null)
  const [marks, setMarks] = useState<string[]>([])
  const [testN, setTestN] = useState(0)
  const mark = (m: string) => setMarks(x => (x.includes(m) ? x : [...x, m]))
  const has = (as: string[], bs: string[]) => wires.some(w => (as.includes(w.a) && bs.includes(w.b)) || (as.includes(w.b) && bs.includes(w.a)))
  useEffect(() => {
    if (mode === 'lamp') { if (has(['BAT+'], ['LAMP_A', 'LAMP_B'])) mark('w1'); if (has(['BAT-'], ['LAMP_A', 'LAMP_B'])) mark('w2') }
    else { if (has(['BAT+'], ['R_1', 'R_2'])) mark('w1'); if (has(['R_1', 'R_2'], ['LED_A'])) mark('w2'); if (has(['LED_K'], ['BAT-'])) mark('w3') }
  }, [wires]) // eslint-disable-line react-hooks/exhaustive-deps
  const changed = JSON.stringify(wires.map(w => [w.a, w.b])) !== JSON.stringify((initial ?? []).map(w => [w.a, w.b]))
  const solved = !!result?.lit
  const tested = marks.includes('tested')

  const steps: Step[] = variant === 'lamp' ? [
    { text: 'Lay wire 1: BAT + to LAMP A', how: 'Click BAT + (it turns yellow), then click LAMP A. That lays one wire.', done: marks.includes('w1') },
    { text: 'Lay wire 2: LAMP B back to BAT −', how: 'Click LAMP B, then click BAT −. Now the loop is closed.', done: marks.includes('w2') },
    { text: 'Press TEST and watch the lamp light', how: 'Press the big yellow TEST button under the board.', done: marks.includes('LOOP CLOSED, LAMP ON') },
    { text: 'Break it on purpose #1: open the loop', how: 'Press Undo once (it removes your last wire), then press TEST. See what an open loop does.', done: marks.includes('Half a loop') },
    { text: 'Break it on purpose #2: make a short circuit', how: 'Press Clear, then wire BAT + straight to BAT − and press TEST. Safe here, dangerous in real life.', done: marks.includes('SHORT CIRCUIT') },
  ] : variant === 'led' ? [
    { text: 'Wire 1: BAT + to the resistor (R end 1)', how: 'Click BAT +, then click R end 1.', done: marks.includes('w1') },
    { text: 'Wire 2: R end 2 to LED A', how: 'Click R end 2, then click LED A.', done: marks.includes('w2') },
    { text: 'Wire 3: LED K back to BAT −', how: 'Click LED K, then click BAT −.', done: marks.includes('w3') },
    { text: 'Press TEST: the LED lights safely', how: 'Press the big yellow TEST button.', done: marks.includes('LED ON, SAFELY') },
    { text: 'Break it on purpose #1: no resistor', how: 'Press Clear. Wire BAT + straight to LED A and LED K to BAT −. Press TEST and watch it pop.', done: marks.includes('OVERCURRENT, LED POPPED') },
    { text: 'Break it on purpose #2: LED backwards', how: 'Press Clear. Wire BAT + to R end 1, R end 2 to LED K, and LED A to BAT −. Press TEST.', done: marks.includes('LED BACKWARDS') },
  ] : [
    { text: `Read the report: "${report}"`, done: true },
    { text: 'Press TEST and see the symptom', how: 'Press the big yellow TEST button and read the red box.', done: tested },
    { text: 'Find the fault and fix it', how: (state.hints[lid] || 0) >= 1 || testN >= 3 ? (bugHow ?? '') : 'Trace the loop: + → resistor → LED A, LED K → −. Which arrow is wrong? Remove a wire with its ✕ in the list, or add one. Stuck? Press the hint button.', done: tested && changed },
    { text: 'Press TEST again: the LED lights safely', how: 'Press the big yellow TEST button.', done: solved },
  ]
  const nextIdx = steps.findIndex(s => !s.done)
  const nextPorts: string[] = variant === 'lamp'
    ? [['BAT+', 'LAMP_A'], ['LAMP_B', 'BAT-']][nextIdx] ?? []
    : variant === 'led' ? [['BAT+', 'R_1'], ['R_2', 'LED_A'], ['LED_K', 'BAT-']][nextIdx] ?? [] : []

  useEffect(() => {
    if (steps.every(s => s.done)) onSolved()
  }, [marks, wires, result]) // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (id: string) => {
    if (!sel) { setSel(id); store.sfx('ui'); return }
    if (sel !== id && !wires.some(w => (w.a === sel && w.b === id) || (w.a === id && w.b === sel))) { setWires([...wires, { a: sel, b: id, color }]); setResult(null); store.sfx('move') }
    setSel(null)
  }
  const test = () => {
    const v = evalFn(wires)
    setResult(v); setTestN(n => n + 1); mark('tested'); mark(v.title)
    const n = state.blunders
    if (v.tone === 'success') { store.sfx('pickup') }
    else if (v.tone !== 'idle') store.noteMistake(lid, v.title, v.title.includes('SHORT') ? 'hit' : v.popped || v.title.includes('OVERCURRENT') ? 'explosion' : 'lose')
    const b = banterFor(v, n, mode)
    if (v.tone !== 'idle') store.signalSays(b.text, b.mood)
  }
  const P = (id: string) => ports[id]
  const shorted = result?.title === 'SHORT CIRCUIT'
  const lit = !!result?.lit
  const popped = !!result?.popped
  const deadEnds = result?.title === 'Half a loop' || result?.title.includes('not closed') ? Object.keys(ports).filter(id => !id.startsWith('BAT') && !wires.some(w => w.a === id || w.b === id)) : []
  const flow = lit ? flowPath(wires, mode) : []
  const shown: Verdict = result ?? (wires.length ? { lit: false, tone: 'idle', title: variant === 'bug' ? 'Circuit loaded' : 'Wires placed', text: 'When you think the loop is ready, press TEST to see what happens. Breaking things here is free, that is the point.' } : evalFn([]))
  const name = (id: string) => ports[id]?.label ?? id

  return <div className="circuit-layout">
    <div>
      <svg className="circuit-svg" viewBox="0 0 580 300" role="group" aria-label="Wiring practice">
        <defs><pattern id="lbench-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#d9d3c6" /></pattern></defs>
        <rect width="580" height="300" rx="18" fill="#f7f3e9" /><rect width="580" height="300" rx="18" fill="url(#lbench-grid)" />
        <g className={shorted ? 'shake' : ''}>
          <rect x="34" y="62" width="92" height="196" rx="14" fill={shorted ? '#d2493a' : '#bb704e'} stroke="#252724" strokeWidth="3" />
          <text x="80" y="160" textAnchor="middle" fontSize="34" fill="#f8f4e9" fontWeight="700">+</text>
          <text x="80" y="206" textAnchor="middle" fontSize="34" fill="#f8f4e9" fontWeight="700">−</text>
        </g>
        <text x="80" y="284" textAnchor="middle" className="component-title">5 V BATTERY</text>
        {shorted && <g><rect x="34" y="272" width="92" height="8" rx="4" fill="#e8dcc4" /><rect className="heat" x="34" y="272" width="92" height="8" rx="4" fill="#c75b4d" /><text x="140" y="280" className="tiny-label" fill="#c75b4d">HEAT</text>
          <g className="sparks"><path d="M138 150 l10 -9 M142 168 l14 4 M136 184 l9 10 M150 156 l8 -12" stroke="#f2bf50" strokeWidth="3" strokeLinecap="round" /></g></g>}
        {mode === 'lamp' ? <>
          <path d="M480 90 L480 124 M480 196 L480 230" stroke="#c6c0b5" strokeWidth="3" />
          <circle cx="480" cy="160" r="38" fill={lit ? '#ffd55c' : '#e4ebea'} stroke="#272927" strokeWidth="3" className={lit ? 'led-lit' : ''} />
          <path d="M462 172 l9 -22 9 22 9 -22 9 22" fill="none" stroke={lit ? '#d98a1b' : '#8c9594'} strokeWidth="3" strokeLinejoin="round" />
          <text x="528" y="164" className="component-title">LAMP</text>
        </> : <>
          <path d="M230 60 L370 60" stroke="#c6c0b5" strokeWidth="3" />
          <path d="M240 60 l10 -14 20 28 20 -28 20 28 20 -28 20 28 10 -14" fill="none" stroke="#b96d4c" strokeWidth="5" strokeLinejoin="round" />
          <text x="300" y="30" textAnchor="middle" className="component-title">RESISTOR 220 Ω</text>
          <path d="M480 90 L480 126 M480 196 L480 230" stroke="#c6c0b5" strokeWidth="3" />
          <circle cx="480" cy="160" r="30" fill={popped ? '#c75b4d' : lit ? '#ffd55c' : '#d9e0df'} stroke="#272927" strokeWidth="3" className={lit ? 'led-lit' : ''} />
          <path d="M466 150 L494 150 L480 174 Z" fill={popped ? '#7b2e26' : lit ? '#f2a93b' : '#7b898b'} />
          <path d="M466 178 L494 178" stroke="#272927" strokeWidth="3" />
          <text x="518" y="164" className="component-title">{popped ? 'POPPED' : 'LED'}</text>
          <text x="502" y="94" className="tiny-label">A (anode)</text><text x="502" y="236" className="tiny-label">K (cathode)</text>
          {popped && <g><circle className="smoke s1" cx="480" cy="128" r="9" fill="#8a8579" /><circle className="smoke s2" cx="492" cy="128" r="7" fill="#a39d90" /><circle className="smoke s3" cx="470" cy="128" r="8" fill="#797468" /></g>}
        </>}
        {wires.map((w, i) => <path key={`s${i}`} d={wirePath(P(w.a), P(w.b))} fill="none" stroke="#242624" strokeOpacity=".15" strokeWidth="9" strokeLinecap="round" />)}
        {wires.map((w, i) => <path key={`c${i}`} d={wirePath(P(w.a), P(w.b))} fill="none" stroke={w.color} strokeWidth="5" strokeLinecap="round" />)}
        {flow.map(s => { const w = wires[s.i]; const d = s.rev ? wirePath(P(w.b), P(w.a)) : wirePath(P(w.a), P(w.b)); return [0, 1, 2].map(k => <circle key={`${s.i}-${k}`} r="4.5" fill="#ffe08a" stroke="#c98a1b" strokeWidth="1.5"><animateMotion dur="1.5s" begin={`-${k * 0.5}s`} repeatCount="indefinite" path={d} /></circle>) })}
        {Object.entries(ports).map(([id, p]) => {
          const s = sel === id
          const g = nextPorts.includes(id) && !s
          return <g key={id} className={`circuit-port ${s ? 'selected' : ''} ${g ? 'guided' : ''}`} onClick={() => choose(id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') choose(id) }} role="button" tabIndex={0} aria-label={`${p.label} terminal`} data-testid={`lport-${id}`}>
            <circle cx={p.x} cy={p.y} r="16" fill={s ? '#f2bf50' : '#fffaf0'} stroke={s ? '#b96d4c' : '#282a28'} strokeWidth={s ? 4 : 2} />
            <circle cx={p.x} cy={p.y} r="4.5" fill="#282a28" />
            <text x={p.x} y={p.y + (p.y < 150 ? -24 : 36)} textAnchor="middle" className="port-label">{p.label}</text>
          </g>
        })}
        {deadEnds.map(id => <text key={`x${id}`} x={ports[id].x + 22} y={ports[id].y + 7} fontSize="22" fontWeight="800" fill="#c75b4d">✕</text>)}
        {lit && <text x="290" y="290" textAnchor="middle" className="tiny-label">Dots show current flowing from the + side around the loop and back to the − side.</text>}
      </svg>
      <div className="wire-tools"><span>WIRE</span>{wireColors.map(c => <button key={c} aria-label={`Select ${c} wire`} className={color === c ? 'active' : ''} style={{ background: c }} onClick={() => setColor(c)} />)}
        <button className="text-button" onClick={() => { setWires(wires.slice(0, -1)); setResult(null) }} disabled={!wires.length}>Undo</button>
        <button className="text-button" onClick={() => { setWires([]); setResult(null); setSel(null) }} disabled={!wires.length}>Clear</button></div>
      <div className="wire-list">{wires.length === 0 ? <span className="muted">No wires yet.</span> : wires.map((w, i) => <span key={`${w.a}${w.b}${i}`} className="wire-chip"><i style={{ background: w.color }} /> {name(w.a)} → {name(w.b)} <button aria-label={`Remove wire ${i + 1}`} onClick={() => { setWires(wires.filter((_, j) => j !== i)); setResult(null) }}>✕</button></span>)}</div>
      <ResultBox v={shown} />
      <button className="primary-button full" style={{ marginTop: 10 }} onClick={test} data-testid="loop-test"><Play size={16} fill="currentColor" /> TEST: flip the switch</button>
    </div>
    <aside className="bench-sidebar learning-sidebar">
      <Steps items={steps} />
      <details className="concept-details"><summary>How wiring works here</summary><p>Click one terminal (it turns yellow), then click a second one. That lays one wire. Made a bad one? Undo removes the last wire, ✕ in the list removes any wire, Clear wipes everything.</p></details>
      {mode === 'led' && <details className="concept-details"><summary>Which leg is which?</summary><p><b>A</b> (anode): current goes in here.<br /><b>K</b> (cathode): current goes out here.<br />Resistor ends have no front or back.</p></details>}
    </aside>
  </div>
}

function BugHunt({ store, lid, onSolved }: { store: MissionStore; lid: string; onSolved: () => void }) {
  const [round, setRound] = useState(0)
  const [roundDone, setRoundDone] = useState(false)
  const r = bugRounds[round]
  return <div>
    <div className="bug-report"><span>{r.title.toUpperCase()} OF {bugRounds.length}</span><p><b>Signal's report:</b> "{r.report}"</p></div>
    <LoopBench key={round} store={store} lid={lid} variant="bug" initial={r.start} report={r.report} bugHow={r.how} onSolved={() => setRoundDone(true)} />
    {roundDone && <div className="door-ready-banner"><Check size={20} /><strong>{r.title} solved.</strong><span>{round < bugRounds.length - 1 ? 'Nice detective work.' : 'All four circuits fixed.'}</span>
      <button data-testid="next-case" onClick={() => { if (round < bugRounds.length - 1) { setRound(round + 1); setRoundDone(false) } else onSolved() }}>{round < bugRounds.length - 1 ? 'Next case' : 'Finish the hunt'} <ArrowRight size={16} /></button></div>}
  </div>
}

/* ---------- Mission 4: the multimeter lab ---------- */
function MeterLab({ store, lid, onSolved }: { store: MissionStore; lid: string; onSolved: () => void }) {
  const state = useMission(store)
  const [powerOn, setPowerOn] = useState(true)
  const [mode, setMode] = useState<'voltage' | 'continuity'>('voltage')
  const [red, setRed] = useState<MeterNode | null>(null)
  const [black, setBlack] = useState<MeterNode | null>(null)
  const [seen, setSeen] = useState<MeterTag[]>([])
  const r = useMemo(() => measureLab(mode, red, black, powerOn), [mode, red, black, powerOn])
  useEffect(() => {
    if (r.tag === 'none' || seen.includes(r.tag)) return
    setSeen(s => [...s, r.tag])
    if (['swap', 'live', 'off', 'same'].includes(r.tag)) {
      store.noteMistake(lid, r.tag)
      store.signalSays(r.tag === 'live' ? banterLines.live(state.blunders) : r.tag === 'swap' ? banterLines.swap(state.blunders) : banterLines.fault(state.blunders), r.tag === 'swap' ? 'help' : 'sass')
    } else if (['bat', 'res', 'led', 'wire'].includes(r.tag)) store.sfx('pickup')
  }, [r.tag]) // eslint-disable-line react-hooks/exhaustive-deps
  const steps: Step[] = [
    { text: 'Battery voltage: red probe P, black probe N', how: 'Check CIRCUIT POWER says ON and DC VOLTAGE is selected. Click P in the RED row and N in the BLACK row. You should read 5.00 V.', done: seen.includes('bat') },
    { text: 'Voltage across the resistor: A and M', how: 'Red probe A, black probe M. You should read 3.00 V.', done: seen.includes('res') },
    { text: 'Voltage across the LED: M and K', how: 'Red probe M, black probe K. You should read 2.00 V. Notice 3 + 2 = 5?', done: seen.includes('led') },
    { text: 'Continuity: power OFF, then test the wire P to A', how: 'Click the power switch to turn it OFF, choose CONTINUITY, red probe P, black probe A. A good wire beeps.', done: seen.includes('wire') },
    { text: 'Make one mistake on purpose: swap the probes, or test continuity with power ON', how: 'Optional, but you earn a star for it. Seeing the failure once means you will recognize it forever.', done: seen.includes('swap') || seen.includes('live'), optional: true },
  ]
  const solved = steps.filter(s => !s.optional).every(g => g.done)
  useEffect(() => { if (solved) onSolved() }, [solved]) // eslint-disable-line react-hooks/exhaustive-deps
  const pos: Record<MeterNode, { x: number; y: number }> = { P: { x: 60, y: 60 }, A: { x: 150, y: 60 }, M: { x: 340, y: 60 }, K: { x: 340, y: 180 }, N: { x: 60, y: 180 } }
  const lit = powerOn
  const Chooser = ({ who, value, set }: { who: 'RED' | 'BLACK'; value: MeterNode | null; set: (n: MeterNode) => void }) => <div className="probe-row"><span className={`probe-tag ${who.toLowerCase()}`}>{who} PROBE</span>{METER_ORDER.map(n => <button key={n} className={`probe-pick ${value === n ? 'selected' : ''}`} onClick={() => set(n)} data-testid={`${who.toLowerCase()}-${n}`} title={METER_INFO[n].sub}>{n}</button>)}</div>
  return <div className="panel-layout">
    <div className="diagram-area">
      <div className="section-label">01 / THE PRACTICE CIRCUIT</div>
      <div className="schematic lab-schematic">
        <svg viewBox="0 0 420 240" className="lab-svg" role="img" aria-label="Practice circuit with test points P A M K N">
          <path d="M60 60 L150 60 M340 60 L340 180 M340 180 L60 180 M60 180 L60 60" fill="none" stroke="#3985d7" strokeWidth="5" strokeLinecap="round" />
          <path d="M150 60 l12 -16 22 32 22 -32 22 32 22 -32 22 32 12 -16" fill="none" stroke="#b96d4c" strokeWidth="5" strokeLinejoin="round" />
          <rect x="32" y="102" width="56" height="34" rx="6" fill="#bb704e" stroke="#252724" strokeWidth="3" />
          <text x="60" y="124" textAnchor="middle" fontSize="14" fill="#f8f4e9" fontWeight="700">5 V</text>
          <circle cx="340" cy="120" r="22" fill={lit ? '#ffd55c' : '#d9e0df'} stroke="#272927" strokeWidth="3" className={lit ? 'led-lit' : ''} />
          <text x="250" y="34" textAnchor="middle" className="component-title">220 Ω</text>
          <text x="372" y="124" className="component-title">LED</text>
          {METER_ORDER.map(n => {
            const isR = red === n, isB = black === n
            return <g key={n}><circle cx={pos[n].x} cy={pos[n].y} r="15" fill="#fffaf0" stroke={isR ? '#c75b4d' : isB ? '#242624' : '#282a28'} strokeWidth={isR || isB ? 5 : 2} /><text x={pos[n].x} y={pos[n].y + 5} textAnchor="middle" className="port-label" fontWeight="700">{n}</text></g>
          })}
        </svg>
        <div className="lab-legend">{METER_ORDER.map(n => <span key={n}><b>{n}</b> {METER_INFO[n].sub}</span>)}</div>
      </div>
      <Steps items={steps} />
    </div>
    <div className="meter-area">
      <div className="section-label">02 / YOUR MULTIMETER</div>
      <div className="power-row"><span>CIRCUIT POWER</span><button className={`power-switch ${powerOn ? 'on' : ''}`} onClick={() => { setPowerOn(!powerOn); store.sfx('ui') }} data-testid="power-switch">{powerOn ? 'ON' : 'OFF'}</button></div>
      <div className="meter-mode"><button className={mode === 'voltage' ? 'active' : ''} onClick={() => setMode('voltage')} data-testid="mode-voltage">DC VOLTAGE</button><button className={mode === 'continuity' ? 'active' : ''} onClick={() => setMode('continuity')} data-testid="mode-continuity">CONTINUITY</button></div>
      <p className="meter-mode-help">{mode === 'voltage' ? 'Ask: "How much pressure is between these two points?" (power ON)' : 'Ask: "Is there an unbroken metal road?" (power OFF!)'}</p>
      <div className="meter-display"><small>{mode === 'voltage' ? 'V ⎓' : 'Ω / CONTINUITY'}</small><strong data-testid="meter-reading">{r.reading}</strong><span>{red ?? '-'} <i>to</i> {black ?? '-'}</span></div>
      <Chooser who="RED" value={red} set={setRed} />
      <Chooser who="BLACK" value={black} set={setBlack} />
      <div className={`meter-reading-note ${['bat', 'res', 'led', 'wire'].includes(r.tag) ? 'success' : ''}`}><strong>{r.title}</strong><span>{r.text}</span></div>
    </div>
  </div>
}

/* ---------- Mission 5: find the pins ---------- */
const BOARD_PINS: Record<string, { x: number; y: number; label: string; what: string }> = {
  D13: { x: 170, y: 108, label: 'D13', what: 'D13 is a digital pin, but nothing is wired to it in our build. Look for the one with the number you need.' },
  D8: { x: 240, y: 108, label: 'D8', what: 'Digital pin 8, the pin our LED is wired to.' },
  D2: { x: 310, y: 108, label: 'D2', what: 'Digital pin 2, the pin our button talks to.' },
  A0: { x: 380, y: 108, label: 'A0', what: 'A0 is an ANALOG pin. It reads in-between voltages. Great for sensors, not what we need here.' },
  '5V': { x: 170, y: 190, label: '5V', what: 'The 5V pin, a steady 5 volt power supply.' },
  '3V3': { x: 240, y: 190, label: '3.3V', what: '3.3V is also a power pin, but it is a lower voltage. We want the 5 volt one.' },
  GND: { x: 310, y: 190, label: 'GND', what: 'GND, ground, the 0 V return road that completes every loop.' },
}
const pinSteps = [
  { ask: 'Click the pin that gives a steady 5 volts of power.', pin: '5V' },
  { ask: 'Click the pin that is the return road (0 V).', pin: 'GND' },
  { ask: 'Click digital pin 8, our LED pin.', pin: 'D8' },
  { ask: 'Click digital pin 2, our button pin.', pin: 'D2' },
]
function PinFinder({ store, lid, onSolved }: { store: MissionStore; lid: string; onSolved: () => void }) {
  const [step, setStep] = useState(0)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const done = step >= pinSteps.length
  useEffect(() => { if (done) onSolved() }, [done]) // eslint-disable-line react-hooks/exhaustive-deps
  const click = (id: string) => {
    if (done) return
    if (id === pinSteps[step].pin) { setMsg({ ok: true, text: `✅ ${BOARD_PINS[id].what}` }); setStep(step + 1); store.sfx('pickup') }
    else {
      setMsg({ ok: false, text: `❌ Not quite. That one is ${BOARD_PINS[id].label}: ${BOARD_PINS[id].what}` })
      store.noteMistake(lid, `pin-${id}`)
      store.signalSays('Wrong pin, great lesson though. Read the labels printed under each circle and try again.', 'help')
    }
  }
  return <div className="circuit-layout">
    <div>
      <svg className="circuit-svg" viewBox="0 0 450 260" role="group" aria-label="Controller board pins">
        <rect width="450" height="260" rx="18" fill="#f7f3e9" />
        <rect x="40" y="22" width="380" height="216" rx="14" fill="#527f70" stroke="#252724" strokeWidth="3" />
        <text x="220" y="48" textAnchor="middle" className="board-title">HELIX / UNO</text>
        <text x="60" y="84" className="board-title">DIGITAL + ANALOG PINS</text>
        <text x="60" y="166" className="board-title">POWER PINS</text>
        {Object.entries(BOARD_PINS).map(([id, p]) => {
          const target = !done && pinSteps[step].pin === id
          return <g key={id} className={`circuit-port ${target ? 'guided' : ''}`} onClick={() => click(id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') click(id) }} role="button" tabIndex={0} aria-label={`${p.label} pin`} data-testid={`pin-${id}`}>
            <circle cx={p.x} cy={p.y} r="17" fill="#fffaf0" stroke="#282a28" strokeWidth="2" /><circle cx={p.x} cy={p.y} r="4.5" fill="#282a28" />
            <text x={p.x} y={p.y + 34} textAnchor="middle" className="board-title">{p.label}</text>
          </g>
        })}
      </svg>
      <div className={`workbench-result lesson-result ${msg ? (msg.ok ? 'success' : 'fault') : ''}`}><div className="result-icon">{msg?.ok ? <Check /> : msg ? <FileWarning /> : <Lightbulb />}</div><p>{msg?.text ?? 'Read the first step on the right, then click the matching pin on the board. The pin names are printed under each circle.'}</p></div>
    </div>
    <aside className="bench-sidebar learning-sidebar">
      <Steps items={pinSteps.map((s, i) => ({ text: s.ask, done: i < step, how: 'Click the circle whose label matches. Wrong guess? I will tell you what that pin really is.' }))} />
    </aside>
  </div>
}

/* ---------- Mission 6: blink code ---------- */
function Sel({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return <select aria-label={label} className={value ? '' : 'empty'} value={value} onChange={e => onChange(e.target.value)} data-testid={`sel-${label.replace(/\s+/g, '-')}`}><option value="">?</option>{options.map(o => <option key={o} value={o}>{o}</option>)}</select>
}
function BlinkLab({ store, lid, onSolved }: { store: MissionStore; lid: string; onSolved: () => void }) {
  const state = useMission(store)
  const [code, setCode] = useState<BlinkCode>({ ...emptyBlink })
  const [result, setResult] = useState<Verdict | null>(null)
  const [tried, setTried] = useState(false)
  const set = (k: keyof BlinkCode) => (v: string) => { setCode({ ...code, [k]: v }); setResult(null) }
  const filled = Object.values(code).every(Boolean)
  const upload = () => {
    const v = evalBlink(code); setResult(v); setTried(true)
    if (v.lit) { store.sfx('pickup'); store.signalSays(banterLines.win(state.blunders), 'proud'); onSolved() }
    else if (v.tone === 'fault') { store.noteMistake(lid, v.title); store.signalSays(banterLines.fault(state.blunders), 'help') }
  }
  const steps: Step[] = [
    { text: 'Fill the four blanks in the code', how: 'Click each ? in the code and pick a value. The yellow TASK box tells you what the LED needs: pin 8, speaking, HIGH.', done: filled },
    { text: 'Press Upload and read the answer', how: 'Press the yellow Upload button in the code panel. If it fails, the box tells you exactly why.', done: tried },
    { text: 'Make the LED blink', how: 'Fix whatever the box complained about, change the blank, and Upload again.', done: !!result?.lit },
  ]
  return <div className="code-layout guided-code-layout">
    <div className="code-board-pane">
      <svg className="circuit-svg" viewBox="0 0 460 250" role="img" aria-label="Board wired to an LED on D8">
        <rect width="460" height="250" rx="18" fill="#f7f3e9" />
        <rect x="26" y="30" width="110" height="190" rx="14" fill="#527f70" stroke="#252724" strokeWidth="3" />
        <text x="81" y="52" textAnchor="middle" className="board-title">BOARD</text>
        <circle cx="136" cy="100" r="13" fill="#fffaf0" stroke="#282a28" strokeWidth="2" /><text x="100" y="104" textAnchor="middle" className="board-title">D8</text>
        <circle cx="136" cy="180" r="13" fill="#fffaf0" stroke="#282a28" strokeWidth="2" /><text x="100" y="184" textAnchor="middle" className="board-title">GND</text>
        <path d="M149 100 L220 100" stroke="#e76f51" strokeWidth="5" strokeLinecap="round" />
        <path d="M220 100 l10 -14 20 28 20 -28 20 28 10 -14" fill="none" stroke="#b96d4c" strokeWidth="5" strokeLinejoin="round" />
        <text x="270" y="72" textAnchor="middle" className="component-title">220 Ω</text>
        <path d="M320 100 L392 100 L392 125" stroke="#3985d7" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="392" cy="150" r="26" fill={result?.lit ? '#ffd55c' : '#d9e0df'} stroke="#272927" strokeWidth="3" className={result?.lit ? 'led-lit blink-led' : ''} />
        <path d="M380 142 L404 142 L392 164 Z" fill={result?.lit ? '#f2a93b' : '#7b898b'} /><path d="M380 168 L404 168" stroke="#272927" strokeWidth="3" />
        <path d="M392 176 L392 180 L149 180" stroke="#242624" strokeWidth="5" fill="none" strokeLinecap="round" />
        <text x="392" y="214" textAnchor="middle" className="component-title">LED</text>
      </svg>
      <div className="board-look-note"><Lightbulb size={15} /><span>The wiring is already done for you: D8 → resistor → LED → GND. Your job is only the program.</span></div>
      <Steps items={steps} />
      <ResultBox v={result ?? { lit: false, tone: 'idle', title: 'Waiting for your program', text: 'Pick the four blanks in the code, then press Upload and I will tell you exactly what the board does.' }} />
    </div>
    <div className="code-editor">
      <div className="code-top"><span>blink.ino</span><small>GUIDED TEMPLATE</small></div>
      <div className="code-step-guide"><span>YOUR TASK</span><p>The LED is on pin 8. Make pin 8 speak (OUTPUT), then push 5 V (HIGH) out of it.</p></div>
      <pre><span className="code-comment">// Blink the LED on pin 8</span>{'\n'}<span className="code-keyword">void</span> setup() {'{'}{'\n'}  pinMode(<Sel label="pinMode pin number" value={code.modePin} onChange={set('modePin')} options={['2', '8', '13']} />, <Sel label="pinMode mode" value={code.mode} onChange={set('mode')} options={['INPUT', 'INPUT_PULLUP', 'OUTPUT']} />);{'\n'}{'}'}{'\n\n'}<span className="code-keyword">void</span> loop() {'{'}{'\n'}  digitalWrite(<Sel label="digitalWrite pin number" value={code.writePin} onChange={set('writePin')} options={['2', '8', '13']} />, <Sel label="digitalWrite state" value={code.state} onChange={set('state')} options={['HIGH', 'LOW']} />);{'\n'}  <span className="code-keyword">delay</span>(<span className="code-number">500</span>);{'\n'}  digitalWrite(<span className="code-number">8</span>, <span className="code-constant">LOW</span>);{'\n'}  <span className="code-keyword">delay</span>(<span className="code-number">500</span>);{'\n'}{'}'}</pre>
      <div className="code-actions"><span /><button className="primary-button" onClick={upload} data-testid="blink-upload"><Zap size={16} /> Upload</button></div>
    </div>
  </div>
}

/* ---------- Mission 7: read a button ---------- */
function ButtonLab({ store, onSolved }: { store: MissionStore; onSolved: () => void }) {
  const [mode, setMode] = useState<'INPUT' | 'INPUT_PULLUP' | null>(null)
  const [pressed, setPressed] = useState(false)
  const [noise, setNoise] = useState(false)
  const [seen, setSeen] = useState<string[]>([])
  const [quizDone, setQuizDone] = useState(false)
  useEffect(() => { const id = setInterval(() => setNoise(Math.random() > 0.5), 350); return () => clearInterval(id) }, [])
  const r = mode ? readPin(mode, pressed, noise) : { value: 'LOW' as const, stable: true, text: 'Pick a pin mode first. The mode decides how the pin behaves when nothing is pressing the button.' }
  const key = `${mode}:${pressed ? 'press' : 'free'}`
  useEffect(() => {
    if (!mode || seen.includes(key)) return
    setSeen(s => [...s, key]); store.sfx('pickup')
    if (key === 'INPUT:free') store.signalSays('See that flicker? Nothing is holding the pin, so it picks up noise. That is a floating pin. Now try INPUT_PULLUP.', 'help')
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
  const steps: Step[] = [
    { text: 'Plain INPUT, button released: watch the pin float', how: 'Click pinMode(2, INPUT). Leave the button released and watch the reading flicker.', done: seen.includes('INPUT:free') },
    { text: 'INPUT_PULLUP, button released: a steady HIGH', how: 'Click pinMode(2, INPUT_PULLUP). The reading should hold still at HIGH.', done: seen.includes('INPUT_PULLUP:free') },
    { text: 'INPUT_PULLUP, button pressed: it reads LOW', how: 'Keep INPUT_PULLUP and click Press the button. The reading drops to LOW.', done: seen.includes('INPUT_PULLUP:press') },
    { text: 'Answer the two questions that appear', how: 'They appear after the three readings above.', done: quizDone },
  ]
  const labDone = steps.slice(0, 3).every(g => g.done)
  useEffect(() => { if (labDone && quizDone) onSolved() }, [labDone, quizDone]) // eslint-disable-line react-hooks/exhaustive-deps
  return <div className="panel-layout">
    <div className="diagram-area">
      <div className="section-label">01 / THE PIN READER</div>
      <svg className="circuit-svg" viewBox="0 0 420 220" role="img" aria-label="Button wired between D2 and GND">
        <rect width="420" height="220" rx="18" fill="#f7f3e9" />
        <rect x="24" y="30" width="104" height="160" rx="14" fill="#527f70" stroke="#252724" strokeWidth="3" />
        <text x="76" y="52" textAnchor="middle" className="board-title">BOARD</text>
        <circle cx="128" cy="90" r="13" fill="#fffaf0" stroke="#282a28" strokeWidth="2" /><text x="92" y="94" textAnchor="middle" className="board-title">D2</text>
        <circle cx="128" cy="160" r="13" fill="#fffaf0" stroke="#282a28" strokeWidth="2" /><text x="92" y="164" textAnchor="middle" className="board-title">GND</text>
        <path d="M141 90 L250 90" stroke="#3985d7" strokeWidth="5" strokeLinecap="round" />
        <path d="M141 160 L250 160" stroke="#242624" strokeWidth="5" strokeLinecap="round" />
        <rect x="250" y="70" width="66" height="110" rx="10" fill="#aab6be" stroke="#282a28" strokeWidth="3" />
        <circle cx="283" cy={pressed ? 120 : 112} r="14" fill={pressed ? '#bd704c' : '#e0a34a'} />
        <path d="M283 90 L283 98 M283 140 L283 160" stroke="#282a28" strokeWidth="4" />
        <text x="283" y="200" textAnchor="middle" className="component-title">{pressed ? 'PRESSED' : 'RELEASED'}</text>
        {mode === 'INPUT_PULLUP' && <text x="196" y="76" textAnchor="middle" className="tiny-label">internal pull-up to 5 V</text>}
      </svg>
      <div className="meter-mode" style={{ marginTop: 12 }}><button className={mode === 'INPUT' ? 'active' : ''} onClick={() => setMode('INPUT')} data-testid="mode-input">pinMode(2, INPUT)</button><button className={mode === 'INPUT_PULLUP' ? 'active' : ''} onClick={() => setMode('INPUT_PULLUP')} data-testid="mode-pullup">pinMode(2, INPUT_PULLUP)</button></div>
      <button className={`primary-button full ${pressed ? 'is-held' : ''}`} onClick={() => setPressed(!pressed)} data-testid="press-toggle">{pressed ? 'Release the button' : 'Press the button'}</button>
      <div className="meter-display" style={{ marginTop: 12 }}><small>digitalRead(2)</small><strong data-testid="pin-reading">{!mode ? '-- --' : r.stable ? r.value : `${r.value}?`}</strong><span>{!mode ? 'no mode chosen' : r.stable ? 'steady' : 'FLOATING: flickering'}</span></div>
      <div className="meter-reading-note"><strong>{!mode ? 'Choose a mode' : r.stable ? 'Stable reading' : 'Unreliable reading'}</strong><span>{r.text}</span></div>
    </div>
    <div className="meter-area">
      <Steps items={steps} />
      {labDone && <Quiz questions={buttonQuiz} onSolved={() => setQuizDone(true)} onWrong={q => store.noteMistake('button', q)} />}
    </div>
  </div>
}

/* ---------- the lesson wrapper ---------- */
function Stars({ n }: { n: number }) {
  return <span className="stars" aria-label={`${n} of 3 stars`}>{[1, 2, 3].map(i => <Star key={i} size={15} className={i <= n ? 'on' : ''} fill={i <= n ? 'currentColor' : 'none'} />)}</span>
}

export function LessonModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  const lesson = lessonById(state.lessonId ?? '')
  const [stage, setStage] = useState<'learn' | 'do'>('learn')
  const [card, setCard] = useState(0)
  const [pinsLabDone, setPinsLabDone] = useState(false)
  useEffect(() => { setStage('learn'); setCard(0); setPinsLabDone(false) }, [lesson?.id])
  if (!lesson) return null
  const done = state.lessonsDone.includes(lesson.id)
  const next = lessons[lessons.findIndex(l => l.id === lesson.id) + 1]
  const solve = () => store.completeLesson(lesson.id)
  const hintLevel = state.hints[lesson.id] || 0
  const c = lesson.cards[card]
  const lid = lesson.id
  const stars = state.stars[lid] ?? 0
  const wrong = (q: string) => { store.noteMistake(lid, q); store.signalSays(banterLines.fault(state.blunders), 'help') }
  return <ModalShell title={lesson.title} kicker={lesson.kicker} icon={<GraduationCap />} onClose={store.closeModal} wide>
    <div className="brief">
      <div><span>GOAL</span><p>{lesson.goal}</p></div>
      <div><span>HOW YOU PASS</span><p>{lesson.pass}</p></div>
      <div><span>YOU WILL LEARN</span><p>{lesson.teaches}</p></div>
    </div>
    {stage === 'learn' ? <div className="lesson-cards">
      <div className="lesson-card" key={card}><span className="lesson-card-no">THE TEA {card + 1} / {lesson.cards.length}, about a minute total</span><h3>{c.title}</h3><p>{c.text}</p></div>
      <div className="card-nav">
        <div className="card-dots">{lesson.cards.map((_, i) => <i key={i} className={i === card ? 'on' : i < card ? 'seen' : ''} />)}</div>
        {card > 0 && <button className="secondary-button" onClick={() => setCard(card - 1)}>Back</button>}
        {card < lesson.cards.length - 1
          ? <button className="primary-button" onClick={() => setCard(card + 1)} data-testid="card-next">Next <ChevronRight size={16} /></button>
          : <button className="primary-button" onClick={() => setStage('do')} data-testid="start-mission">Start the mission <ArrowRight size={16} /></button>}
        <button className="text-button" onClick={() => setStage('do')}>Skip to the mission</button>
      </div>
    </div> : <>
      <SignalBubble store={store} />
      {lesson.id === 'circuit' && <LoopBench store={store} lid={lid} variant="lamp" onSolved={solve} />}
      {lesson.id === 'conductors' && <Quiz questions={conductorQuiz} onSolved={solve} onWrong={wrong} />}
      {lesson.id === 'led' && <LoopBench store={store} lid={lid} variant="led" onSolved={solve} />}
      {lesson.id === 'meter' && <MeterLab store={store} lid={lid} onSolved={solve} />}
      {lesson.id === 'pins' && <>
        <PinFinder store={store} lid={lid} onSolved={() => setPinsLabDone(true)} />
        {pinsLabDone && <div className="quiz-wrap"><div className="section-label">NOW TWO QUICK QUESTIONS</div><Quiz questions={pinQuiz} onSolved={solve} onWrong={wrong} /></div>}
      </>}
      {lesson.id === 'blink' && <BlinkLab store={store} lid={lid} onSolved={solve} />}
      {lesson.id === 'button' && <ButtonLab store={store} onSolved={solve} />}
      {lesson.id === 'bugs' && <BugHunt store={store} lid={lid} onSolved={solve} />}
      {done && <div className="complete-card" data-testid="mission-complete">
        <div className="complete-head"><Check size={20} /><strong>Mission {lesson.no} complete</strong><Stars n={stars} /></div>
        <p className="complete-sub">{stars === 3 ? 'Perfect run: no hints, and you broke things to learn from them.' : 'Stars: 1 for finishing, 1 for no hints, 1 for making at least two different mistakes on purpose.'}</p>
        <div className="complete-list"><b>You can now:</b><ul>{lesson.learned.map(x => <li key={x}>{x}</li>)}</ul></div>
        <button className="primary-button" onClick={() => next ? store.openLesson(next.id) : store.openTrainer()} data-testid="next-mission">{next ? `Next: Mission ${next.no}, ${next.title}` : 'Back to the bench'} <ArrowRight size={16} /></button>
      </div>}
      <div className="hint-tray"><button onClick={() => store.requestHint(lesson.id)}><Lightbulb size={16} /> Stuck? Hint {hintLevel}/3</button>{hintLevel > 0 && <p>{hints[lesson.id]?.[hintLevel - 1]}</p>}
        <button style={{ marginLeft: 'auto' }} onClick={() => setStage('learn')}><RotateCcw size={14} /> Re-read the tea</button></div>
    </>}
  </ModalShell>
}

export function TrainerModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  const total = lessons.length, count = state.lessonsDone.length
  const nextL = lessons.find(l => !state.lessonsDone.includes(l.id))
  return <ModalShell title="Orientation Bench" kicker={`TRAINING / ${count} OF ${total} MISSIONS DONE / ${state.blunders} BLUNDERS SO FAR`} icon={<GraduationCap />} onClose={store.closeModal} wide>
    <div className="learning-guide"><span>HOW THIS WORKS</span><p>Okay, so: every mission starts with a few quick gossip cards, then you DO the thing. Each mission tells you how to pass it. Mess up and I explain exactly why. Nothing on this bench can break, so be brave.</p></div>
    {nextL ? <button className="primary-button full continue-btn" onClick={() => store.openLesson(nextL.id)} data-testid="continue-training">Continue: Mission {nextL.no}, {nextL.title} <ArrowRight size={17} /></button> : <div className="door-ready-banner"><Check size={20} /><strong>All 8 missions done.</strong><span>Time to put it to work in the room.</span></div>}
    <div className="mission-list">
      {lessons.map((l, i) => {
        const isDone = state.lessonsDone.includes(l.id)
        const unlocked = i === 0 || state.lessonsDone.includes(lessons[i - 1].id)
        return <button key={l.id} className={`mission-card ${isDone ? 'done' : ''} ${!unlocked ? 'locked' : ''}`} disabled={!unlocked} onClick={() => store.openLesson(l.id)} data-testid={`mission-${l.id}`}>
          <span className="mission-no">{isDone ? <Check size={16} /> : unlocked ? l.no : <Lock size={14} />}</span>
          <span className="mission-body"><strong>{l.title}</strong><small>{l.goal}</small><em>To pass: {l.pass}</em>{!unlocked && <em className="lock-why">Locked: finish Mission {i} first.</em>}</span>
          <span className="mission-go">{isDone ? <Stars n={state.stars[l.id] ?? 1} /> : unlocked ? 'Start' : 'Locked'}</span>
        </button>
      })}
    </div>
    <p className="modal-footnote">Missions 1 to 4 unlock the maintenance panel. Missions 5 to 8 unlock the controller workbench. Finished missions stay in your Field Guide (press G). Press H any time for "what do I do now?".</p>
  </ModalShell>
}

export function FieldGuideModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  return <ModalShell title="Field Guide" kicker="EVERY CONCEPT YOU HAVE UNLOCKED" icon={<BookMarked />} onClose={store.closeModal} wide>
    <div className="guide-grid">
      {lessons.map(l => {
        const open = state.lessonsDone.includes(l.id)
        return <section key={l.id} className={`guide-block ${open ? '' : 'locked'}`}>
          <header><span>MISSION {l.no}</span><h3>{l.title}</h3></header>
          {open ? l.cards.map(c => <details key={c.title} className="concept-details"><summary>{c.title}</summary><p>{c.text}</p></details>) : <p className="guide-locked"><Lock size={14} /> Finish Mission {l.no} at the Orientation Bench to unlock this.</p>}
        </section>
      })}
    </div>
  </ModalShell>
}

export function HelpModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  const stop = nextStop(state)
  return <ModalShell title="What do I do now?" kicker="PRESS H ANY TIME" icon={<Compass />} onClose={store.closeModal}>
    <div className="help-now"><span>YOUR NEXT STOP</span><h3>{stop.label}</h3><p><b>Where:</b> {stop.where}. Follow the bouncing arrow in the room.</p><p><b>What to do:</b> {stop.how}</p></div>
    <div className="concept-notes"><strong>THE BIG PICTURE</strong>
      <p>1. Orientation Bench: missions 1 to 4 (circuits, wires, LED, meter). 2. Fix the panel with your new skills. 3. Terminal, then the spares case. 4. Orientation Bench: missions 5 to 8 (pins, code, buttons, bug hunt). 5. Build and program the controller at the workbench. 6. Open the door.</p></div>
    <div className="concept-notes"><strong>IF YOU FEEL LOST</strong>
      <p>Open the Orientation Bench and press "Continue", it always picks the right mission. Inside a mission the first glowing step in the list tells you exactly what to click. The hint button gives 3 levels of help. Finished missions are saved in your Field Guide (G).</p></div>
    <div className="concept-notes"><strong>CONTROLS</strong><p>WASD or arrows: move. E: interact. J: journal. G: Field Guide. H: this help. Esc: close or pause. M: mute.</p></div>
  </ModalShell>
}
