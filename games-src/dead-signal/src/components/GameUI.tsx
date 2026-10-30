import { useEffect, useState } from 'react'
import {
  ArrowRight, BookMarked, BookOpen, Compass, Box, Check, ChevronRight, CircuitBoard, Clock3, Code2,
  FileWarning, Gauge, Lightbulb, LockKeyhole, Pause, Play, Radio, RotateCcw,
  Cable, Wrench, ShieldAlert, Sparkles, Volume2, VolumeX, X, Zap,
} from 'lucide-react'
import { hints, missionSteps, nextStop, objectiveFor, useMission } from '@/game/mission'
import type { MissionStore, MissionState } from '@/game/mission'
import { measureDiagnostic } from '@/game/electronics'
import type { CodeAnswers, DiagnosticNode, Port } from '@/game/electronics'
import { IconButton, ModalShell } from './ui'
import { FieldGuideModal, HelpModal, LessonModal, TrainerModal } from './Lessons'

const itemInfo = {
  screwdriver: { label: 'Screwdriver', icon: Wrench },
  multimeter: { label: 'Multimeter', icon: Gauge },
  board: { label: 'Controller', icon: CircuitBoard },
  components: { label: 'Components', icon: Box },
}

const portPositions: Record<Port, { x: number; y: number; label: string }> = {
  D8: { x: 90, y: 76, label: 'D8' }, D2: { x: 90, y: 166, label: 'D2' },
  '5V': { x: 90, y: 256, label: '5V' }, GND: { x: 90, y: 346, label: 'GND' },
  R1: { x: 300, y: 62, label: '1' }, R2: { x: 300, y: 126, label: '2' },
  LED_A: { x: 516, y: 62, label: 'A' }, LED_K: { x: 516, y: 142, label: 'K' },
  B1: { x: 322, y: 270, label: '1' }, B2: { x: 322, y: 350, label: '2' },
}
const ports = Object.keys(portPositions) as Port[]
const wireColors = ['#e76f51', '#3985d7', '#f0b84c', '#373735', '#55a98d']

type ConnectionOption = [Port, Port]
const guidedConnections: Array<{ path: 'LIGHT' | 'BUTTON'; label: string; why: string; options: ConnectionOption[] }> = [
  { path: 'LIGHT', label: 'D8 → resistor', why: 'D8 will supply the electrical pressure.', options: [['D8', 'R1'], ['D8', 'R2']] },
  { path: 'LIGHT', label: 'Resistor → LED A', why: 'Current passes through the safety resistor first.', options: [['R2', 'LED_A'], ['R1', 'LED_A']] },
  { path: 'LIGHT', label: 'LED K → GND', why: 'GND completes the loop back to the supply.', options: [['LED_K', 'GND']] },
  { path: 'BUTTON', label: 'D2 → button', why: 'D2 listens for the button’s signal.', options: [['D2', 'B1'], ['D2', 'B2']] },
  { path: 'BUTTON', label: 'Button → GND', why: 'A press will connect D2 to ground, making it LOW.', options: [['B2', 'GND'], ['B1', 'GND']] },
]
function connectionDone(state: MissionState, options: ConnectionOption[]) {
  return options.some(([a, b]) => state.wires.some(w => (w.a === a && w.b === b) || (w.a === b && w.b === a)))
}

function BrandMark() {
  return <div className="brand-mark" aria-hidden="true"><span className="brand-bracket">[</span><span className="brand-screen"><i /><i /></span><span className="brand-bracket">]</span></div>
}

function TitleScreen({ store, hasSave }: { store: MissionStore; hasSave: boolean }) {
  return <section className="title-screen">
    <div className="title-card">
      <div className="eyebrow"><Radio size={14} /> AN ENGINEERING ESCAPE STORY</div>
      <h1>DEAD<br /><span>SIGNAL</span></h1>
      <p className="title-copy">You wake in a room that remembers you.<br />The voice on the radio knows what you’ll do next.<br /><b>Zero electronics experience needed.</b> You learn by doing, mistakes included.</p>
      <div className="title-actions">
        {hasSave && <button className="primary-button" onClick={store.continueGame}><Play size={18} fill="currentColor" /> Continue memory <span className="keycap">SPACE</span></button>}
        <button className={hasSave ? 'secondary-button' : 'primary-button'} onClick={store.startNew}>
          {hasSave ? <RotateCcw size={17} /> : <Play size={18} fill="currentColor" />}{hasSave ? 'Start over' : 'Wake up'}{!hasSave && <span className="keycap">SPACE</span>}
        </button>
      </div>
      <div className="title-controls"><span>WASD / ARROWS <b>move</b></span><span>E <b>interact</b></span><span>J <b>journal</b></span><span>G <b>field guide</b></span></div>
    </div>
    <div className="title-aside">
      <BrandMark />
      <div className="transmission"><span className="live-dot" /> INCOMING TRANSMISSION</div>
      <p>“Don’t let the terminal hear you thinking.”</p>
      <small>SOURCE UNKNOWN</small>
    </div>
    <footer className="title-footer">MISSION 01 <span>•</span> MAINTENANCE MEMORY <span>•</span> AUTOSAVE ENABLED</footer>
  </section>
}

function Header({ store }: { store: MissionStore }) {
  const state = useMission(store)
  return <header className="game-header">
    <div className="mini-brand"><BrandMark /><div><strong>DEAD SIGNAL</strong><small>MAINTENANCE MEMORY / 07</small></div></div>
    <div className="objective-pill"><span>ACTIVE OBJECTIVE</span><strong>{objectiveFor(state)}</strong><small>Go to: {nextStop(state).label}, {nextStop(state).where}</small></div>
    <div className="header-actions">
      <IconButton label={state.muted ? 'Unmute audio' : 'Mute audio'} onClick={store.toggleMute}>{state.muted ? <VolumeX size={19} /> : <Volume2 size={19} />}</IconButton>
      <IconButton label="What do I do now? (H)" onClick={store.openHelp} active={state.modal === 'help'}><Compass size={19} /></IconButton>
      <IconButton label="Field Guide (G)" onClick={store.openGuide} active={state.modal === 'guide'}><BookMarked size={19} /></IconButton>
      <IconButton label="Mission journal (J)" onClick={store.openJournal} active={state.modal === 'journal'}><BookOpen size={19} /></IconButton>
      <IconButton label="Pause game" onClick={store.pause}><Pause size={19} /></IconButton>
    </div>
  </header>
}

function Inventory({ store }: { store: MissionStore }) {
  const state = useMission(store)
  return <div className="inventory-bar">
    <span className="inventory-label">FIELD KIT</span>
    {state.inventory.length === 0 ? <span className="empty-kit">Nothing but a ringing in your ears.</span> : state.inventory.map(id => {
      const item = itemInfo[id]
      const Icon = item.icon
      return <div className="inventory-item" key={id} title={item.label}><Icon size={19} /><span>{item.label}</span></div>
    })}
  </div>
}

function Dialogue({ store }: { store: MissionStore }) {
  const state = useMission(store)
  if (!state.dialogue) return null
  const unknown = state.dialogue.speaker.includes('UNKNOWN')
  return <div className="dialogue-wrap" role="dialog" aria-label="Dialogue">
    <div className={`speaker-icon ${unknown ? 'signal' : ''}`}>{unknown ? <Radio size={24} /> : <span>M</span>}</div>
    <div className="dialogue-content"><strong>{state.dialogue.speaker}</strong><p>{state.dialogue.text}</p></div>
    <button className="dialogue-next" onClick={store.nextDialogue}>Continue <ChevronRight size={17} /></button>
  </div>
}

function NoteModal({ store }: { store: MissionStore }) {
  return <ModalShell title="A note in your handwriting" kicker="EVIDENCE / UNFILED" icon={<FileWarning />} onClose={store.closeModal}>
    <div className="note-paper">
      <div className="note-date">17 APRIL // NO YEAR</div>
      <p>The voice only knows<br />what you’ve already<br /><strong>taught her.</strong></p>
      <span>M.</span>
      <div className="note-scribble">43 43 43 43 43</div>
    </div>
    <p className="modal-footnote">The ink is old. The crease in the paper matches the inside pocket of your jacket.</p>
  </ModalShell>
}

function TerminalModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  return <ModalShell title="Access terminal" kicker="LOCAL CONSOLE / E-07" icon={<LockKeyhole />} onClose={store.closeModal}>
    <div className="terminal-screen">
      <div className="terminal-top"><span>HELIX SYSTEMS // RECOVERY SHELL</span><span className="terminal-live">● ONLINE</span></div>
      <p>&gt; POWER BUS ............... 5.01 V</p>
      <p>&gt; ACCESS CONTROLLER ....... CORRUPTED</p>
      <p>&gt; BIOMETRIC ECHO .......... MARA VENN</p>
      <div className="terminal-warning"><ShieldAlert size={21} /><div><strong>IMPOSSIBLE RECORD</strong><p>Original subject pronounced dead 17 APR 2175.<br />Current instance date: 17 APR 2186.</p></div></div>
      <p className="glitch-line">&gt; ECHO INSTANCE ........... 0043</p>
      <p>&gt; PURGE POLICY ............ ON EXIT</p>
      <span className="terminal-cursor">_</span>
    </div>
    <div className="discovery-box"><Lightbulb size={20} /><p><strong>The door has power, but no trustworthy brain.</strong><br />A manual controller can bypass the corrupted access logic. The terminal has released the robotics spares case.</p></div>
    <button className="primary-button modal-primary" onClick={store.closeModal}>Find the spares case <ArrowRight size={17} /></button>
  </ModalShell>
}

const diagnosticNodes: Array<{ id: DiagnosticNode; label: string; sub: string }> = [
  { id: 'VCC', label: 'P1', sub: '+5 V supply' }, { id: 'FUSE', label: 'F2', sub: 'Fuse output' },
  { id: 'TERM', label: 'T1', sub: 'Terminal input' }, { id: 'GND', label: 'G', sub: 'Ground' },
]

function panelGuidance(state: MissionState) {
  if (state.flags.powerRestored) return { step: 'WHY IT WORKED', text: 'Plot twist solved: you restored an unbroken road from the supply to the terminal. Electricity can finally travel through the cable instead of stopping at the gap.' }
  if (state.flags.diagnosed) return { step: 'STEP 3 · REPAIR THE GAP', text: 'OL means the meter found no road at all, so electricity cannot cross this cable. That is the culprit. Bridge and insulate the connection to make the path continuous again.' }
  if (!state.tested.includes('GND:VCC')) return { step: 'STEP 1 · CHECK THE SOURCE', text: 'Okay, so first: is the supply even alive? Choose DC VOLTAGE, then select P1 and G (red on P1, black on G). Around 5 V means the supply is healthy, so stop blaming it.' }
  return { step: 'STEP 2 · FOLLOW THE PATH', text: 'The supply is fine, so the drama is somewhere after it. Choose CONTINUITY, then select F2 and T1. You are asking the cable: can electricity get through you?' }
}

function meterMeaning(state: MissionState): { title: string; text: string } {
  const [a, b] = state.probes
  if (!a) return { title: 'What does this tool do?', text: 'Voltage measures electrical pressure. Continuity checks whether electricity has an unbroken path. Select two points to ask the meter a question.' }
  if (!b) return { title: `${a} is your first probe`, text: 'Now choose one more point. The meter compares or tests the path between the two points you select.' }
  const key = [a, b].sort().join(':')
  if (state.meterMode === 'voltage') {
    if ((key === 'GND:VCC' || key === 'FUSE:GND') && !state.flags.powerRestored) return { title: 'About 5 V · supply present', text: 'Good: electrical pressure is reaching this point. The power supply is not the cause of the dead terminal.' }
    if (key === 'GND:TERM' && !state.flags.powerRestored) return { title: '0 V · nothing is arriving', text: 'The terminal has no electrical pressure at its input. Somewhere before T1, the path is broken.' }
    if (key === 'GND:TERM' && state.flags.powerRestored) return { title: 'About 5 V · power restored', text: 'Electrical pressure now reaches the terminal input. The repaired path can deliver power.' }
    return { title: 'No meaningful voltage difference', text: 'These points are at nearly the same electrical level. Try comparing a powered point with G (ground), the return reference.' }
  }
  if (key === 'FUSE:TERM' && !state.flags.powerRestored) return { title: 'OL · the path is broken', text: 'OL means “open loop.” Electricity cannot get from F2 to T1, so this is the broken connection you need to repair.' }
  if (key === 'FUSE:TERM' || key === 'FUSE:VCC') return { title: 'Continuous path · connection good', text: 'The meter found a very low-resistance path. Electricity can travel between these two points without a break.' }
  return { title: 'OL · no continuous path', text: 'There is no direct unbroken connection between these points. Test the next section of the diagram to locate the gap.' }
}

function PanelModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  useEffect(() => store.markDiagramSeen(), [state.modal])
  const [a, b] = state.probes
  const reading = measureDiagnostic(state.meterMode, a, b, state.flags.powerRestored)
  const hintLevel = state.hints.panel || 0
  const guidance = panelGuidance(state)
  const meaning = meterMeaning(state)
  const suggestedProbes: DiagnosticNode[] = state.flags.diagnosed ? [] : !state.tested.includes('GND:VCC') ? ['VCC', 'GND'] : ['FUSE', 'TERM']
  return <ModalShell title="Power distribution" kicker="MAINTENANCE PANEL / SCHEMATIC 5V-A" icon={<Zap />} onClose={store.closeModal} wide>
    <div className="learning-guide"><span>{guidance.step}</span><p>{guidance.text}</p></div>
    <div className="panel-layout">
      <div className="diagram-area">
        <div className="section-label">01 / EXAMINE THE DIAGRAM</div>
        <div className="schematic">
          <div className="supply-symbol"><Zap size={23} /><strong>5 VDC</strong><small>REGULATED SUPPLY</small></div>
          <div className="schematic-track">
            <div className="wire-segment good" />
            <div className="fuse-symbol">F1</div>
            <div className={`wire-segment ${state.flags.powerRestored ? 'good' : 'broken'}`}><span>{state.flags.powerRestored ? 'REPAIRED' : 'SUSPECT CABLE'}</span></div>
            <div className="terminal-symbol"><CircuitBoard size={29} /><small>TERMINAL</small></div>
          </div>
          <div className="ground-line">⏚ <span>COMMON GROUND</span></div>
        </div>
        <div className="diagram-legend"><span><i className="legend-blue" /> Measured supply</span><span><i className="legend-orange" /> Suspect path</span></div>
        <div className="test-history"><strong>OBSERVATIONS</strong>{state.tested.length === 0 ? <p>No measurements recorded yet.</p> : state.tested.slice(-4).map(key => <span key={key}>{key.replaceAll(':', ' ↔ ')}</span>)}</div>
      </div>
      <div className="meter-area">
        <div className="section-label">02 / TEST POINTS</div>
        <div className="meter-mode"><button className={state.meterMode === 'voltage' ? 'active' : ''} onClick={() => store.setMeterMode('voltage')}>DC VOLTAGE</button><button className={state.meterMode === 'continuity' ? 'active' : ''} onClick={() => store.setMeterMode('continuity')}>CONTINUITY</button></div>
        <p className="meter-mode-help">{state.meterMode === 'voltage' ? 'Ask: “Is electrical pressure present?”' : 'Ask: “Can electricity get through?”'}</p>
        <div className="meter-display"><small>{state.meterMode === 'voltage' ? 'V ⎓' : 'Ω / CONTINUITY'}</small><strong>{reading}</strong><span>{a ?? '-'} <i>to</i> {b ?? '-'}</span></div>
        <p className="meter-instruction">Select two points to place the probes.</p>
        <div className="probe-grid">{diagnosticNodes.map(node => {
          const selected = a === node.id || b === node.id
          return <button key={node.id} className={`probe-node ${selected ? 'selected' : ''} ${suggestedProbes.includes(node.id) && !selected ? 'suggested' : ''}`} onClick={() => store.probe(node.id)} data-testid={`probe-${node.id}`}><span>{node.label}</span><strong>{node.sub}</strong><i /></button>
        })}</div>
        <div className={`meter-reading-note ${state.flags.diagnosed || state.flags.powerRestored ? 'success' : ''}`}>
          <strong>{meaning.title}</strong><span>{meaning.text}</span>
        </div>
        {!state.flags.powerRestored && <button className="primary-button repair-button" onClick={store.repairConnection}><Cable size={18} /> Bridge & insulate connection</button>}
        {state.flags.powerRestored && <button className="primary-button repair-button" onClick={store.closeModal}>Return to the live terminal <ArrowRight size={18} /></button>}
      </div>
    </div>
    <div className="hint-tray"><button onClick={() => store.requestHint('panel')}><Lightbulb size={16} /> Need a hint? {hintLevel}/3</button>{hintLevel > 0 && <p>{hints.panel[hintLevel - 1]}</p>}</div>
  </ModalShell>
}

function CircuitBoardView({ store, selected, setSelected, color, guided, readOnly = false }: { store: MissionStore; selected: Port | null; setSelected: (p: Port | null) => void; color: string; guided: Port[]; readOnly?: boolean }) {
  const state = useMission(store)
  const choose = (port: Port) => {
    if (readOnly) return
    if (!selected) setSelected(port)
    else { store.addWire(selected, port, color); setSelected(null) }
  }
  return <svg className="circuit-svg" viewBox="0 0 650 430" role="group" aria-label="Interactive circuit workbench">
    <defs><pattern id="bench-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#d9d3c6" /></pattern></defs>
    <rect width="650" height="430" rx="18" fill="#f7f3e9" /><rect width="650" height="430" rx="18" fill="url(#bench-grid)" />
    <rect x="42" y="30" width="100" height="356" rx="14" fill="#527f70" stroke="#252724" strokeWidth="3" />
    <text x="92" y="49" textAnchor="middle" className="board-title">HELIX / UNO</text>
    <circle cx="92" cy="401" r="5" fill="#e9c25b" />
    <text x="114" y="405" className="tiny-label">USB / VIRTUAL</text>
    <path d="M240 62 L240 126" stroke="#c6c0b5" strokeWidth="3" />
    <path d="M240 68 l-12 8 24 10 -24 10 24 10 -24 10 24 10 -12 8" fill="none" stroke="#b96d4c" strokeWidth="5" strokeLinejoin="round" />
    <text x="244" y="48" className="component-title">R1 / 220 Ω</text>
    <path d="M456 62 L456 142" stroke="#c6c0b5" strokeWidth="3" />
    <circle cx="456" cy="101" r="27" fill={state.ledOn ? '#ffd55c' : '#d9e0df'} stroke="#272927" strokeWidth="3" className={state.ledOn ? 'led-lit' : ''} />
    <path d="M443 93 L469 93 L456 115 Z" fill={state.ledOn ? '#f2a93b' : '#7b898b'} />
    <path d="M443 117 L469 117" stroke="#272927" strokeWidth="3" />
    <path d="M474 74 l10 -10 M480 82 l12 -10" stroke={state.ledOn ? '#e5a929' : '#a9b0ad'} strokeWidth="3" />
    <text x="452" y="169" className="component-title">LED</text>
    <path d="M262 270 L262 350" stroke="#c6c0b5" strokeWidth="3" />
    <rect x="239" y="292" width="46" height="38" rx="7" fill="#aab6be" stroke="#282a28" strokeWidth="3" />
    <path d="M262 292 L262 276 L286 276" fill="none" stroke="#282a28" strokeWidth="4" />
    <circle cx="262" cy={state.workbenchTone === 'info' ? 309 : 313} r="8" fill={state.workbenchTone === 'info' ? '#bd704c' : '#e0a34a'} />
    <text x="226" y="382" className="component-title">{state.workbenchTone === 'info' ? 'PUSHBUTTON' : 'BUTTON PRESSED'}</text>
    <text x="165" y="260" className="board-note">D2 uses an internal pull-up.</text><text x="165" y="277" className="board-note">No extra resistor needed.</text>
    {state.wires.map((wire, index) => {
      const p1 = portPositions[wire.a], p2 = portPositions[wire.b]
      const midX = (p1.x + p2.x) / 2
      return <path key={`${wire.a}-${wire.b}-${index}`} d={`M${p1.x},${p1.y} C${midX},${p1.y} ${midX},${p2.y} ${p2.x},${p2.y}`} fill="none" stroke="#242624" strokeOpacity=".15" strokeWidth="9" strokeLinecap="round" />
    })}
    {state.wires.map((wire, index) => {
      const p1 = portPositions[wire.a], p2 = portPositions[wire.b]
      const midX = (p1.x + p2.x) / 2
      return <path key={`${wire.a}-${wire.b}-color-${index}`} d={`M${p1.x},${p1.y} C${midX},${p1.y} ${midX},${p2.y} ${p2.x},${p2.y}`} fill="none" stroke={wire.color} strokeWidth="5" strokeLinecap="round" />
    })}
    {ports.map(port => {
      const p = portPositions[port]
      const isSelected = selected === port
      return <g key={port} className={`circuit-port ${isSelected ? 'selected' : ''} ${guided.includes(port) && !isSelected ? 'guided' : ''} ${readOnly ? 'read-only' : ''}`} onClick={() => choose(port)} onKeyDown={e => { if (!readOnly && (e.key === 'Enter' || e.key === ' ')) choose(port) }} role={readOnly ? 'img' : 'button'} tabIndex={readOnly ? -1 : 0} data-testid={`port-${port}`} aria-label={readOnly ? `${port} connected pin` : `${port} terminal`}>
        <circle cx={p.x} cy={p.y} r="18" fill={isSelected ? '#f2bf50' : '#fffaf0'} stroke={isSelected ? '#b96d4c' : '#282a28'} strokeWidth={isSelected ? 4 : 2} />
        <circle cx={p.x} cy={p.y} r="5" fill="#282a28" />
        <text x={p.x + (p.x < 150 ? 0 : 25)} y={p.y - 23} textAnchor={p.x < 150 ? 'middle' : 'start'} className="port-label">{port === 'LED_A' ? 'LED A' : port === 'LED_K' ? 'LED K' : p.label === '1' || p.label === '2' ? `${port} / ${p.label}` : port}</text>
      </g>
    })}
  </svg>
}

function CodeSelect({ value, onChange, options, label, onFocus, active }: { value: string; onChange: (v: string) => void; options: string[]; label: string; onFocus: () => void; active: boolean }) {
  return <select aria-label={label} className={`${value ? '' : 'empty'} ${active ? 'active' : ''}`} value={value} onFocus={onFocus} onChange={e => onChange(e.target.value)}><option value="">?</option>{options.map(o => <option key={o} value={o}>{o}</option>)}</select>
}

const codeSteps: Array<{ key: keyof CodeAnswers; title: string; text: string; ports: Port[] }> = [
  { key: 'inputMode', title: '1 / 4 · FIND D2: THE BUTTON PIN', text: 'D2 is wired to the button. Choose INPUT_PULLUP to give that input a stable released state.', ports: ['D2', 'B1', 'B2'] },
  { key: 'condition', title: '2 / 4 · WHAT DOES “PRESSED” MEAN?', text: 'A press connects D2 to GND. Ground is 0 V, so the button reads LOW.', ports: ['D2', 'GND'] },
  { key: 'outputPin', title: '3 / 4 · FIND THE LED WIRE', text: 'Trace the light path on the board. It begins at D8, so that is the pin to control.', ports: ['D8', 'R1', 'LED_A'] },
  { key: 'outputState', title: '4 / 4 · TURN THE LED ON', text: 'HIGH sends 5 V into the LED path. Choose HIGH for your pressed-button response.', ports: ['D8', 'LED_A', 'LED_K'] },
]

function WorkbenchModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  const [tab, setTab] = useState<'circuit' | 'code'>('circuit')
  const [selected, setSelected] = useState<Port | null>(null)
  const [color, setColor] = useState(wireColors[0])
  const [showCode, setShowCode] = useState(false)
  const [codeFocus, setCodeFocus] = useState<keyof CodeAnswers>('inputMode')
  const hintTopic = tab === 'circuit' ? 'circuit' : 'code'
  const hintLevel = state.hints[hintTopic] || 0
  const nextConnection = guidedConnections.find(connection => !connectionDone(state, connection.options))
  const activeCodeStep = codeSteps.find(step => step.key === codeFocus) ?? codeSteps[0]
  const guidedPorts = tab === 'code' ? activeCodeStep.ports : nextConnection ? nextConnection.options[0] : []
  const openCodeTab = () => {
    const next = codeSteps.find(step => !state.code[step.key]) ?? codeSteps[0]
    setCodeFocus(next.key)
    setTab('code')
  }
  const setCode = (key: keyof CodeAnswers) => (value: string) => {
    store.setCode(key, value)
    const next = codeSteps.find(step => step.key !== key && !state.code[step.key])
    setCodeFocus(next?.key ?? key)
  }
  return <ModalShell title="Replacement controller" kicker="ROBOTICS WORKBENCH / VIRTUAL HARDWARE" icon={<CircuitBoard />} onClose={store.closeModal} wide>
    <div className="brief"><div><span>GOAL</span><p>Press the button, light the LED.</p></div><div><span>HOW YOU PASS</span><p>Wire both paths on tab 1, set the four code blanks and press Upload on tab 2, then press Test and see the LED turn ON.</p></div><div><span>IF YOU GET STUCK</span><p>Follow the glowing step in the checklist, or use the hint button. Every wrong wire is explained.</p></div></div>
    <div className="workbench-tabs"><button className={tab === 'circuit' ? 'active' : ''} onClick={() => setTab('circuit')}><CircuitBoard size={17} /> 1. Wire the circuit</button><button className={tab === 'code' ? 'active' : ''} onClick={openCodeTab}><Code2 size={17} /> 2. Program the logic</button><span className={`board-led ${state.ledOn ? 'on' : ''}`}><i /> LED {state.ledOn ? 'ON' : 'OFF'}</span></div>
    {tab === 'circuit' ? <div className="circuit-layout">
      <div><CircuitBoardView store={store} selected={selected} setSelected={setSelected} color={color} guided={guidedPorts} /><div className="wire-tools"><span>WIRE</span>{wireColors.map(c => <button key={c} aria-label={`Select ${c} wire`} className={color === c ? 'active' : ''} style={{ background: c }} onClick={() => setColor(c)} />)}<button className="text-button" onClick={store.undoWire} disabled={!state.wires.length}>Undo</button><button className="text-button" onClick={store.clearWires} disabled={!state.wires.length}>Clear</button></div></div>
      <aside className="bench-sidebar learning-sidebar"><div className="section-label">FOLLOW THE TWO PATHS</div><h3>Press button → light LED.</h3><p className="plain-intro">Electricity needs a complete loop. Build one loop for the light, then a second loop for the button.</p>{(['LIGHT', 'BUTTON'] as const).map(path => <div className={`path-checklist ${path.toLowerCase()}`} key={path}><strong>{path === 'LIGHT' ? 'PATH A · POWER THE LIGHT' : 'PATH B · READ THE BUTTON'}</strong>{guidedConnections.filter(c => c.path === path).map((connection, index) => { const done = connectionDone(state, connection.options); const isNext = nextConnection === connection; return <div className={`${done ? 'done' : ''} ${isNext ? 'next' : ''}`} key={connection.label}><span>{done ? <Check size={12} /> : index + 1}</span><p>{connection.label}</p></div>})}</div>)}<div className="next-step-explain"><Lightbulb size={16} /><p><strong>{nextConnection ? 'WHY THIS STEP?' : 'BOTH PATHS COMPLETE'}</strong>{nextConnection?.why ?? 'Run a test. If something is wrong, the result will explain what to inspect.'}</p></div><details className="concept-details"><summary>What do these parts do?</summary><p><b>Resistor:</b> limits current to protect the LED.<br /><b>LED A/K:</b> a one-way light; current enters A and leaves K.<br /><b>GND:</b> the return path that completes a loop.</p></details><button className="secondary-button full" onClick={openCodeTab}>Next: teach it the logic <Code2 size={17} /></button></aside>
    </div> : <div className="code-layout guided-code-layout">
      <div className="code-board-pane">
        <div className="board-pin-map"><span className={`pin-d2 ${guidedPorts.includes('D2') ? 'active' : ''}`}>D2 · BUTTON</span><span className={`pin-d8 ${guidedPorts.includes('D8') ? 'active' : ''}`}>D8 · LED</span><span className={`pin-gnd ${guidedPorts.includes('GND') ? 'active' : ''}`}>GND · RETURN</span></div>
        <CircuitBoardView store={store} selected={null} setSelected={() => {}} color={color} guided={guidedPorts} readOnly />
        <div className="board-look-note"><CircuitBoard size={15} /><span>Your actual wiring stays visible. Match each code choice to a pin on this board.</span></div>
      </div>
      <div className="code-editor">
        <div className="code-top"><span>door_controller.ino</span><small>GUIDED TEMPLATE</small></div>
        <div className="code-step-guide"><span>{activeCodeStep.title}</span><p>{activeCodeStep.text}</p></div>
        <pre><span className="code-comment">// Goal: pressed → LED on</span>{'\n'}<span className="code-keyword">void</span> setup() {'{'}{'\n'}  pinMode(<span className="code-number">2</span>, <CodeSelect label="D2 pin mode" value={state.code.inputMode} onChange={setCode('inputMode')} onFocus={() => setCodeFocus('inputMode')} active={codeFocus === 'inputMode'} options={['INPUT', 'INPUT_PULLUP', 'OUTPUT']} />);{'\n'}  pinMode(<span className="code-number">8</span>, <span className="code-constant">OUTPUT</span>);{'\n'}{'}'}{'\n\n'}<span className="code-keyword">void</span> loop() {'{'}{'\n'}  <span className="code-keyword">int</span> button = digitalRead(<span className="code-number">2</span>);{'\n'}  <span className="code-keyword">if</span> (button == <CodeSelect label="Button comparison" value={state.code.condition} onChange={setCode('condition')} onFocus={() => setCodeFocus('condition')} active={codeFocus === 'condition'} options={['LOW', 'HIGH']} />) {'{'}{'\n'}    digitalWrite(<CodeSelect label="LED output pin" value={state.code.outputPin} onChange={setCode('outputPin')} onFocus={() => setCodeFocus('outputPin')} active={codeFocus === 'outputPin'} options={['2', '8']} />, <CodeSelect label="LED output state" value={state.code.outputState} onChange={setCode('outputState')} onFocus={() => setCodeFocus('outputState')} active={codeFocus === 'outputState'} options={['HIGH', 'LOW']} />);{'\n'}  {'}'} <span className="code-keyword">else</span> {'{'}{'\n'}    digitalWrite(<span className="code-number">8</span>, <span className="code-constant">LOW</span>);{'\n'}  {'}'}{'\n'}{'}'}</pre>
        {showCode && <p className="code-explainer">INPUT_PULLUP keeps D2 HIGH when released. Pressing the button connects it to GND, making it LOW.</p>}
        <div className="code-actions"><button className="secondary-button show-code" onClick={() => setShowCode(!showCode)}>{showCode ? 'Hide note' : 'Why INPUT_PULLUP?'}</button><button className="primary-button" onClick={store.uploadCode}><Zap size={16} /> Upload</button></div>
      </div>
    </div>}
    <div className={`workbench-result ${state.workbenchTone}`}><div className="result-icon">{state.workbenchTone === 'success' ? <Check /> : state.workbenchTone === 'fault' ? <FileWarning /> : <Gauge />}</div><p>{state.workbenchMessage}</p><button className="primary-button" onClick={store.testCircuit} data-testid="test-circuit"><Play size={16} fill="currentColor" /> Test: button pressed</button></div>
    {state.flags.doorReady && <div className="door-ready-banner"><Check size={20} /><strong>Door relay is ready.</strong><span>Close the bench and walk to exit E-07.</span><button onClick={store.closeModal}>Return to room <ArrowRight size={16} /></button></div>}
    <div className="hint-tray"><button onClick={() => store.requestHint(hintTopic)}><Lightbulb size={16} /> Progressive hint {hintLevel}/3</button>{hintLevel > 0 && <p>{hints[hintTopic][hintLevel - 1]}</p>}</div>
  </ModalShell>
}

function JournalModal({ store }: { store: MissionStore }) {
  const state = useMission(store)
  const minutes = Math.floor(state.elapsed / 60)
  const seconds = Math.floor(state.elapsed % 60).toString().padStart(2, '0')
  return <ModalShell title="Mission journal" kicker="MARA VENN / FIELD LOG 43" icon={<BookOpen />} onClose={store.closeModal}>
    <div className="journal-current"><span>CURRENT THREAD</span><strong>{objectiveFor(state)}</strong></div>
    <div className="journal-steps">{missionSteps.map((step, index) => {
      const done = step.done(state.flags)
      const active = !done && objectiveFor(state).toLowerCase().includes(step.label.split(' ').slice(-2).join(' ').toLowerCase())
      return <div className={`${done ? 'done' : ''} ${active ? 'active' : ''}`} key={step.label}><span>{done ? <Check size={15} /> : String(index + 1).padStart(2, '0')}</span><p>{step.label}</p></div>
    })}</div>
    <div className="concept-notes"><strong>CONCEPTS YOU’VE UNLOCKED</strong>{!state.flags.panelOpen && <p>Your discoveries will appear here in plain language.</p>}{state.flags.panelOpen && <details><summary>Voltage & continuity</summary><p><b>Voltage</b> is electrical pressure. <b>Continuity</b> means electricity has an unbroken path. “OL” means that path is open, or broken.</p></details>}{state.flags.powerRestored && <details><summary>A complete circuit</summary><p>Current needs a loop: from the supply, through the components, and back through ground. Repairing the cable restored that loop.</p></details>}{state.flags.wiringTested && <details><summary>Resistors, LEDs & inputs</summary><p>A resistor limits current. An LED lets current pass in one direction. The button connects D2 to ground, giving the controller a clear LOW signal.</p></details>}{state.flags.doorReady && <details><summary>Reading the program</summary><p><code>if (button == LOW)</code> means “if the button is pressed.” <code>digitalWrite(8, HIGH)</code> supplies power to the LED path. The <code>else</code> branch turns it off.</p></details>}</div>
    <div className="journal-lore"><Radio size={20} /><p>“The voice only knows what you’ve already taught her.”</p><span><Clock3 size={14} /> Elapsed {minutes}:{seconds}</span></div>
    <p className="save-note">Progress autosaves in this browser. Clearing site data or using another device will not carry it over.</p>
  </ModalShell>
}

function PauseScreen({ store }: { store: MissionStore }) {
  return <div className="pause-screen"><div className="pause-card"><BrandMark /><span>SIGNAL SUSPENDED</span><h2>Paused</h2><p>The room will wait. It always does.</p><button className="primary-button" onClick={store.resume}><Play size={17} fill="currentColor" /> Resume</button><button className="secondary-button" onClick={store.restart}><RotateCcw size={17} /> Restart mission</button><small>ESC to resume</small></div></div>
}

function EndingScreen({ store }: { store: MissionStore }) {
  const state = useMission(store)
  return <div className="ending-screen"><div className="ending-transmission"><span className="live-dot" /> SIGNAL SOURCE TRIANGULATED</div><div className="ending-card"><div className="ending-kicker">MISSION 01 COMPLETE <Check size={17} /></div><h2>The door opens.<br /><span>The voice stops.</span></h2><p>Beyond the threshold, forty-two doors stand open. Every room is identical. In every room, a woman in your jacket is working at the same bench.</p><div className="reveal-log"><p>&gt; ECHO INSTANCE: <strong>0043</strong></p><p>&gt; UNKNOWN SIGNAL: <strong>MARA VENN</strong></p><p>&gt; TEMPORAL OFFSET: <strong>+09:00</strong></p></div><p className="ending-punch">The voice wasn’t guiding you from somewhere else.<br /><strong>She was you, nine minutes from now.</strong></p><p>You weren’t restoring power to escape the room.<br />You were teaching the next Mara how to try.</p><div className="next-threat"><ShieldAlert size={24} /><div><span>NEXT THREAT DETECTED</span><strong>PURGE SEQUENCE ARMED // 08:59</strong></div></div><button className="primary-button" onClick={store.restart}><RotateCcw size={17} /> Replay the memory</button><small>DEAD SIGNAL will return in “The Forty-Second Door”</small></div><div className="ending-stats"><span>CIRCUIT VERIFIED</span><span>{state.tested.length} MEASUREMENTS</span><span>{state.wires.length} WIRES</span></div></div>
}

export default function GameUI({ store }: { store: MissionStore }) {
  const state = useMission(store)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        if (state.modal) store.closeModal()
        else if (state.mode === 'paused') store.resume()
        else if (state.mode === 'playing' && !state.dialogue) store.pause()
      }
      if (event.code === 'KeyJ' && state.mode === 'playing' && !state.dialogue) {
        if (state.modal === 'journal') store.closeModal(); else if (!state.modal) store.openJournal()
      }
      if (event.code === 'KeyG' && state.mode === 'playing' && !state.dialogue) {
        if (state.modal === 'guide') store.closeModal(); else if (!state.modal) store.openGuide()
      }
      if (event.code === 'KeyH' && state.mode === 'playing' && !state.dialogue) {
        if (state.modal === 'help') store.closeModal(); else if (!state.modal) store.openHelp()
      }
      if (event.code === 'KeyM') store.toggleMute()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state.modal, state.mode, state.dialogue, store])

  return <div id="ui-overlay">
    {state.mode === 'title' && <TitleScreen store={store} hasSave={state.hasSave} />}
    {(state.mode === 'playing' || state.mode === 'paused') && <><Header store={store} /><Inventory store={store} /><div className="control-hint"><span>WASD</span> MOVE <span>E</span> INTERACT <span>J</span> JOURNAL <span>G</span> FIELD GUIDE <span>H</span> HELP</div></>}
    {state.dialogue && state.mode === 'playing' && <Dialogue store={store} />}
    {state.toast && <div className={`toast ${state.toast.tone}`} key={state.toast.id}>{state.toast.tone === 'success' ? <Check size={17} /> : <Sparkles size={17} />}{state.toast.text}</div>}
    {state.modal === 'note' && <NoteModal store={store} />}
    {state.modal === 'terminal' && <TerminalModal store={store} />}
    {state.modal === 'panel' && <PanelModal store={store} />}
    {state.modal === 'workbench' && <WorkbenchModal store={store} />}
    {state.modal === 'journal' && <JournalModal store={store} />}
    {state.modal === 'trainer' && <TrainerModal store={store} />}
    {state.modal === 'lesson' && <LessonModal store={store} />}
    {state.modal === 'guide' && <FieldGuideModal store={store} />}
    {state.modal === 'help' && <HelpModal store={store} />}
    {state.mode === 'paused' && <PauseScreen store={store} />}
    {state.mode === 'victory' && <EndingScreen store={store} />}
  </div>
}
