import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BookMarked, Check, ChevronRight, FileWarning, GraduationCap, Lightbulb, Lock, Play, RotateCcw, Zap } from 'lucide-react'
import { hints, useMission } from '@/game/mission'
import type { MissionStore } from '@/game/mission'
import { buttonQuiz, conductorQuiz, lessonById, lessons, pinQuiz } from '@/game/lessons'
import type { QuizQuestion } from '@/game/lessons'
import { emptyBlink, evalBlink, evalLed, evalLoop, measureLab, METER_INFO, METER_ORDER, readPin } from '@/game/lessonlogic'
import type { BlinkCode, LW, MeterNode, MeterTag, Verdict } from '@/game/lessonlogic'
import { ModalShell } from './ui'

const wireColors = ['#e76f51', '#3985d7', '#f0b84c', '#373735', '#55a98d']

/* ---------- small shared pieces ---------- */
function Goals({ items }: { items: Array<{ text: string; done: boolean }> }) {
  const next = items.findIndex(i => !i.done)
  return <div className="goal-list"><strong>MISSION GOALS</strong>{items.map((g, i) => <div key={g.text} className={`${g.done ? 'done' : ''} ${i === next ? 'next' : ''}`}><span>{g.done ? <Check size={12} /> : i + 1}</span><p>{g.text}</p></div>)}</div>
}

function ResultBox({ v }: { v: Verdict }) {
  const cls = v.tone === 'fault' ? 'fault' : v.tone === 'success' ? 'success' : ''
  return <div className={`workbench-result lesson-result ${cls}`}><div className="result-icon">{v.tone === 'success' ? <Check /> : v.tone === 'fault' ? <FileWarning /> : <Lightbulb />}</div><p><b>{v.title}</b><br />{v.text}</p></div>
}

function Quiz({ questions, onSolved }: { questions: QuizQuestion[]; onSolved: () => void }) {
  const [picked, setPicked] = useState<Array<number | null>>(() => questions.map(() => null))
  const solved = picked.every((p, i) => p === questions[i].correct)
  useEffect(() => { if (solved) onSolved() }, [solved]) // eslint-disable-line react-hooks/exhaustive-deps
  return <div className="quiz">
    {questions.map((q, qi) => {
      const p = picked[qi]
      const ok = p === q.correct
      return <div key={q.q} className={`quiz-q ${p === null ? '' : ok ? 'ok' : 'bad'}`}>
        <p className="quiz-title"><b>{qi + 1}.</b> {q.q}</p>
        <div className="quiz-options">{q.options.map((o, oi) => <button key={o.text} disabled={ok} className={p === oi ? (ok ? 'right' : 'wrong') : ''} onClick={() => setPicked(prev => prev.map((v, i) => i === qi ? oi : v))} data-testid={`quiz-${qi}-${oi}`}>{o.text}</button>)}</div>
        {p !== null && <p className="quiz-why">{ok ? '✅ ' : '❌ '}{q.options[p].why}</p>}
      </div>
    })}
    <div className="quiz-score">{picked.filter((p, i) => p === questions[i].correct).length} / {questions.length} correct</div>
  </div>
}

/* ---------- Missions 1 and 3: wire a loop ---------- */
interface Pt { x: number; y: number; label: string }
const LAMP_PORTS: Record<string, Pt> = { 'BAT+': { x: 80, y: 90, label: 'BAT +' }, 'BAT-': { x: 80, y: 230, label: 'BAT −' }, LAMP_A: { x: 480, y: 90, label: 'LAMP A' }, LAMP_B: { x: 480, y: 230, label: 'LAMP B' } }
const LED_PORTS: Record<string, Pt> = { 'BAT+': { x: 80, y: 90, label: 'BAT +' }, 'BAT-': { x: 80, y: 230, label: 'BAT −' }, R_1: { x: 230, y: 60, label: 'R end 1' }, R_2: { x: 370, y: 60, label: 'R end 2' }, LED_A: { x: 480, y: 90, label: 'LED A' }, LED_K: { x: 480, y: 230, label: 'LED K' } }

function wirePath(p1: Pt, p2: Pt) {
  if (Math.abs(p1.x - p2.x) < 30) { const off = p1.x < 300 ? 70 : -70; return `M${p1.x},${p1.y} C${p1.x + off},${p1.y} ${p2.x + off},${p2.y} ${p2.x},${p2.y}` }
  const mx = (p1.x + p2.x) / 2
  return `M${p1.x},${p1.y} C${mx},${p1.y} ${mx},${p2.y} ${p2.x},${p2.y}`
}

function LoopBench({ mode, onSolved }: { mode: 'lamp' | 'led'; onSolved: () => void }) {
  const ports = mode === 'lamp' ? LAMP_PORTS : LED_PORTS
  const evalFn = mode === 'lamp' ? evalLoop : evalLed
  const [wires, setWires] = useState<LW[]>([])
  const [sel, setSel] = useState<string | null>(null)
  const [color, setColor] = useState(wireColors[0])
  const [result, setResult] = useState<Verdict | null>(null)
  const [solved, setSolved] = useState(false)
  const touched = (t: string) => wires.some(w => w.a === t || w.b === t)
  const lit = !!result?.lit
  const popped = !!result?.popped
  const goals = mode === 'lamp'
    ? [{ text: 'Lay a wire from BAT + to the lamp', done: touched('BAT+') && (touched('LAMP_A') || touched('LAMP_B')) }, { text: 'Bring a wire back from the lamp to BAT −', done: touched('BAT-') }, { text: 'Press TEST and light the lamp', done: solved }]
    : [{ text: 'Put the resistor in the loop', done: touched('R_1') || touched('R_2') }, { text: 'Connect the LED the right way round (A on the + side)', done: touched('LED_A') && touched('LED_K') }, { text: 'Press TEST and light the LED safely', done: solved }]
  const choose = (id: string) => {
    if (!sel) { setSel(id); return }
    if (sel !== id && !wires.some(w => (w.a === sel && w.b === id) || (w.a === id && w.b === sel))) { setWires([...wires, { a: sel, b: id, color }]); setResult(null) }
    setSel(null)
  }
  const test = () => {
    const v = evalFn(wires)
    setResult(v)
    if (v.tone === 'success') { setSolved(true); onSolved() }
  }
  const P = (id: string) => ports[id]
  const shown: Verdict = result ?? (wires.length ? { lit: false, tone: 'idle', title: 'Wires placed', text: 'When you think the loop is ready, press TEST to see what happens. Breaking things here is free, that is the point.' } : evalFn([]))
  return <div className="circuit-layout">
    <div>
      <svg className="circuit-svg" viewBox="0 0 580 300" role="group" aria-label="Wiring practice">
        <defs><pattern id="lbench-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#d9d3c6" /></pattern></defs>
        <rect width="580" height="300" rx="18" fill="#f7f3e9" /><rect width="580" height="300" rx="18" fill="url(#lbench-grid)" />
        <rect x="34" y="62" width="92" height="196" rx="14" fill="#bb704e" stroke="#252724" strokeWidth="3" />
        <text x="80" y="284" textAnchor="middle" className="component-title">5 V BATTERY</text>
        <text x="80" y="160" textAnchor="middle" fontSize="34" fill="#f8f4e9" fontWeight="700">+</text>
        <text x="80" y="206" textAnchor="middle" fontSize="34" fill="#f8f4e9" fontWeight="700">−</text>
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
        </>}
        {wires.map((w, i) => <path key={`s${i}`} d={wirePath(P(w.a), P(w.b))} fill="none" stroke="#242624" strokeOpacity=".15" strokeWidth="9" strokeLinecap="round" />)}
        {wires.map((w, i) => <path key={`c${i}`} d={wirePath(P(w.a), P(w.b))} fill="none" stroke={w.color} strokeWidth="5" strokeLinecap="round" />)}
        {Object.entries(ports).map(([id, p]) => {
          const s = sel === id
          return <g key={id} className={`circuit-port ${s ? 'selected' : ''}`} onClick={() => choose(id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') choose(id) }} role="button" tabIndex={0} aria-label={`${p.label} terminal`} data-testid={`lport-${id}`}>
            <circle cx={p.x} cy={p.y} r="16" fill={s ? '#f2bf50' : '#fffaf0'} stroke={s ? '#b96d4c' : '#282a28'} strokeWidth={s ? 4 : 2} />
            <circle cx={p.x} cy={p.y} r="4.5" fill="#282a28" />
            <text x={p.x} y={p.y + (p.y < 150 ? -24 : 36)} textAnchor="middle" className="port-label">{p.label}</text>
          </g>
        })}
      </svg>
      <div className="wire-tools"><span>WIRE</span>{wireColors.map(c => <button key={c} aria-label={`Select ${c} wire`} className={color === c ? 'active' : ''} style={{ background: c }} onClick={() => setColor(c)} />)}
        <button className="text-button" onClick={() => { setWires(wires.slice(0, -1)); setResult(null) }} disabled={!wires.length}>Undo</button>
        <button className="text-button" onClick={() => { setWires([]); setResult(null); setSel(null) }} disabled={!wires.length}>Clear</button></div>
      <ResultBox v={shown} />
      <button className="primary-button full" style={{ marginTop: 10 }} onClick={test} data-testid="loop-test"><Play size={16} fill="currentColor" /> TEST: flip the switch</button>
    </div>
    <aside className="bench-sidebar learning-sidebar">
      <Goals items={goals} />
      <details className="concept-details" open><summary>How to wire</summary><p>Click one terminal (it turns yellow), then click a second one. That lays one wire. Each wire is one arrow in the loop.</p></details>
      {mode === 'led' && <details className="concept-details"><summary>Which leg is which?</summary><p><b>A</b> (anode): current goes in here.<br /><b>K</b> (cathode): current goes out here.<br />Resistor ends have no front or back.</p></details>}
    </aside>
  </div>
}

/* ---------- Mission 4: the multimeter lab ---------- */
function MeterLab({ onSolved }: { onSolved: () => void }) {
  const [powerOn, setPowerOn] = useState(true)
  const [mode, setMode] = useState<'voltage' | 'continuity'>('voltage')
  const [red, setRed] = useState<MeterNode | null>(null)
  const [black, setBlack] = useState<MeterNode | null>(null)
  const [seen, setSeen] = useState<MeterTag[]>([])
  const r = useMemo(() => measureLab(mode, red, black, powerOn), [mode, red, black, powerOn])
  useEffect(() => { if (r.tag !== 'none' && !seen.includes(r.tag)) setSeen(s => [...s, r.tag]) }, [r.tag]) // eslint-disable-line react-hooks/exhaustive-deps
  const goals = [
    { text: 'Battery voltage: red on P, black on N (5 V)', done: seen.includes('bat') },
    { text: 'Voltage across the resistor: A and M (3 V)', done: seen.includes('res') },
    { text: 'Voltage across the LED: M and K (2 V)', done: seen.includes('led') },
    { text: 'Power OFF, CONTINUITY, test the wire P to A (beep)', done: seen.includes('wire') },
  ]
  const solved = goals.every(g => g.done)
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
          <path d="M150 60 l12 -16 22 32 22 -32 22 32 22 -32 22 32 12 -16" fill="none" stroke="#b96d4c" strokeWidth="5" strokeLinejoin="round" transform="translate(0 0)" />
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
      <Goals items={goals} />
    </div>
    <div className="meter-area">
      <div className="section-label">02 / YOUR MULTIMETER</div>
      <div className="power-row"><span>CIRCUIT POWER</span><button className={`power-switch ${powerOn ? 'on' : ''}`} onClick={() => setPowerOn(!powerOn)} data-testid="power-switch">{powerOn ? 'ON' : 'OFF'}</button></div>
      <div className="meter-mode"><button className={mode === 'voltage' ? 'active' : ''} onClick={() => setMode('voltage')} data-testid="mode-voltage">DC VOLTAGE</button><button className={mode === 'continuity' ? 'active' : ''} onClick={() => setMode('continuity')} data-testid="mode-continuity">CONTINUITY</button></div>
      <p className="meter-mode-help">{mode === 'voltage' ? 'Ask: "How much pressure is between these two points?"' : 'Ask: "Is there an unbroken metal road?" (power OFF!)'}</p>
      <div className="meter-display"><small>{mode === 'voltage' ? 'V ⎓' : 'Ω / CONTINUITY'}</small><strong data-testid="meter-reading">{r.reading}</strong><span>{red ?? '-'} <i>to</i> {black ?? '-'}</span></div>
      <Chooser who="RED" value={red} set={setRed} />
      <Chooser who="BLACK" value={black} set={setBlack} />
      <div className={`meter-reading-note ${r.tag === 'bat' || r.tag === 'res' || r.tag === 'led' || r.tag === 'wire' ? 'success' : ''}`}><strong>{r.title}</strong><span>{r.text}</span></div>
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
function PinFinder({ onSolved }: { onSolved: () => void }) {
  const [step, setStep] = useState(0)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const done = step >= pinSteps.length
  useEffect(() => { if (done) onSolved() }, [done]) // eslint-disable-line react-hooks/exhaustive-deps
  const click = (id: string) => {
    if (done) return
    if (id === pinSteps[step].pin) { setMsg({ ok: true, text: `✅ ${BOARD_PINS[id].what}` }); setStep(step + 1) }
    else setMsg({ ok: false, text: `❌ Not quite. That one is ${BOARD_PINS[id].label}: ${BOARD_PINS[id].what}` })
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
      <div className={`workbench-result lesson-result ${msg ? (msg.ok ? 'success' : 'fault') : ''}`}><div className="result-icon">{msg?.ok ? <Check /> : msg ? <FileWarning /> : <Lightbulb />}</div><p>{msg?.text ?? 'Read the question on the right, then click the matching pin on the board.'}</p></div>
    </div>
    <aside className="bench-sidebar learning-sidebar">
      <Goals items={pinSteps.map((s, i) => ({ text: s.ask, done: i < step }))} />
    </aside>
  </div>
}

/* ---------- Mission 6: blink code ---------- */
function Sel({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return <select aria-label={label} className={value ? '' : 'empty'} value={value} onChange={e => onChange(e.target.value)} data-testid={`sel-${label.replace(/\s+/g, '-')}`}><option value="">?</option>{options.map(o => <option key={o} value={o}>{o}</option>)}</select>
}
function BlinkLab({ onSolved }: { onSolved: () => void }) {
  const [code, setCode] = useState<BlinkCode>({ ...emptyBlink })
  const [result, setResult] = useState<Verdict | null>(null)
  const set = (k: keyof BlinkCode) => (v: string) => { setCode({ ...code, [k]: v }); setResult(null) }
  const upload = () => { const v = evalBlink(code); setResult(v); if (v.lit) onSolved() }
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
      <div className="board-look-note"><Lightbulb size={15} /><span>The wiring is already done for you: D8 → resistor → LED → GND. Your job is the program.</span></div>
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
function ButtonLab({ onSolved }: { onSolved: () => void }) {
  const [mode, setMode] = useState<'INPUT' | 'INPUT_PULLUP' | null>(null)
  const [pressed, setPressed] = useState(false)
  const [noise, setNoise] = useState(false)
  const [seen, setSeen] = useState<string[]>([])
  const [quizDone, setQuizDone] = useState(false)
  useEffect(() => { const id = setInterval(() => setNoise(Math.random() > 0.5), 350); return () => clearInterval(id) }, [])
  const r = mode ? readPin(mode, pressed, noise) : { value: 'LOW' as const, stable: true, text: 'Pick a pin mode first. The mode decides how the pin behaves when nothing is pressing the button.' }
  const key = `${mode}:${pressed ? 'press' : 'free'}`
  useEffect(() => { if (mode && !seen.includes(key)) setSeen(s => [...s, key]) }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
  const goals = [
    { text: 'Plain INPUT, button released: watch the pin float', done: seen.includes('INPUT:free') },
    { text: 'INPUT_PULLUP, button released: a steady HIGH', done: seen.includes('INPUT_PULLUP:free') },
    { text: 'INPUT_PULLUP, button pressed: it reads LOW', done: seen.includes('INPUT_PULLUP:press') },
    { text: 'Answer the two quick questions below', done: quizDone },
  ]
  const labDone = goals.slice(0, 3).every(g => g.done)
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
      <Goals items={goals} />
      {labDone && <Quiz questions={buttonQuiz} onSolved={() => setQuizDone(true)} />}
    </div>
  </div>
}

/* ---------- the lesson wrapper ---------- */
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
  return <ModalShell title={lesson.title} kicker={lesson.kicker} icon={<GraduationCap />} onClose={store.closeModal} wide>
    <div className="learning-guide"><span>YOUR GOAL</span><p>{lesson.goal}</p></div>
    {stage === 'learn' ? <div className="lesson-cards">
      <div className="lesson-card" key={card}><span className="lesson-card-no">THE TEA {card + 1} / {lesson.cards.length}</span><h3>{c.title}</h3><p>{c.text}</p></div>
      <div className="card-nav">
        <div className="card-dots">{lesson.cards.map((_, i) => <i key={i} className={i === card ? 'on' : i < card ? 'seen' : ''} />)}</div>
        {card > 0 && <button className="secondary-button" onClick={() => setCard(card - 1)}>Back</button>}
        {card < lesson.cards.length - 1
          ? <button className="primary-button" onClick={() => setCard(card + 1)} data-testid="card-next">Next <ChevronRight size={16} /></button>
          : <button className="primary-button" onClick={() => setStage('do')} data-testid="start-mission">Start the mission <ArrowRight size={16} /></button>}
        <button className="text-button" onClick={() => setStage('do')}>Skip to the mission</button>
      </div>
    </div> : <>
      {lesson.id === 'circuit' && <LoopBench mode="lamp" onSolved={solve} />}
      {lesson.id === 'conductors' && <Quiz questions={conductorQuiz} onSolved={solve} />}
      {lesson.id === 'led' && <LoopBench mode="led" onSolved={solve} />}
      {lesson.id === 'meter' && <MeterLab onSolved={solve} />}
      {lesson.id === 'pins' && <>
        <PinFinder onSolved={() => setPinsLabDone(true)} />
        {pinsLabDone && <div className="quiz-wrap"><div className="section-label">NOW TWO QUICK QUESTIONS</div><Quiz questions={pinQuiz} onSolved={solve} /></div>}
      </>}
      {lesson.id === 'blink' && <BlinkLab onSolved={solve} />}
      {lesson.id === 'button' && <ButtonLab onSolved={solve} />}
      {done && <div className="door-ready-banner"><Check size={20} /><strong>Mission complete.</strong><span>{next ? `Next up: ${next.title}.` : 'You know the basics. The room is waiting.'}</span>
        <button onClick={() => next ? store.openLesson(next.id) : store.openTrainer()} data-testid="next-mission">{next ? 'Next mission' : 'Back to the bench'} <ArrowRight size={16} /></button></div>}
      <div className="hint-tray"><button onClick={() => store.requestHint(lesson.id)}><Lightbulb size={16} /> Stuck? Hint {hintLevel}/3</button>{hintLevel > 0 && <p>{hints[lesson.id]?.[hintLevel - 1]}</p>}
        <button style={{ marginLeft: 'auto' }} onClick={() => setStage('learn')}><RotateCcw size={14} /> Re-read the tea</button></div>
    </>}
  </ModalShell>
}

export function TrainerModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  const total = lessons.length, count = state.lessonsDone.length
  return <ModalShell title="Orientation Bench" kicker={`TRAINING / ${count} OF ${total} MISSIONS DONE`} icon={<GraduationCap />} onClose={store.closeModal} wide>
    <div className="learning-guide"><span>HOW THIS WORKS</span><p>Okay, so: every mission is a few quick gossip cards, then you DO the thing. Mess up and I explain exactly why. Nothing on this bench can break, so be brave.</p></div>
    <div className="mission-list">
      {lessons.map((l, i) => {
        const isDone = state.lessonsDone.includes(l.id)
        const unlocked = i === 0 || state.lessonsDone.includes(lessons[i - 1].id)
        return <button key={l.id} className={`mission-card ${isDone ? 'done' : ''} ${!unlocked ? 'locked' : ''}`} disabled={!unlocked} onClick={() => store.openLesson(l.id)} data-testid={`mission-${l.id}`}>
          <span className="mission-no">{isDone ? <Check size={16} /> : unlocked ? l.no : <Lock size={14} />}</span>
          <span className="mission-body"><strong>{l.title}</strong><small>{l.goal}</small><em>You will learn: {l.teaches}</em></span>
          <span className="mission-go">{isDone ? 'Replay' : unlocked ? 'Start' : 'Locked'}</span>
        </button>
      })}
    </div>
    <p className="modal-footnote">Missions 1 to 4 unlock the maintenance panel. Missions 5 to 7 unlock the controller workbench. Finished missions stay in your Field Guide (press G).</p>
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
