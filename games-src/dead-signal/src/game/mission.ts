import { useSyncExternalStore } from 'react'
import { analyzeCircuit, diagnosticKey, emptyCode, measureDiagnostic, simulatePressedCircuit } from './electronics'
import { lessonHints, lessons } from './lessons'
import { wireTip } from './lessonlogic'
import type { Mood } from './lessonlogic'
import type { SfxId } from './audio'
import type { CodeAnswers, DiagnosticNode, MeterMode, Port, Wire } from './electronics'

export type GameMode = 'title' | 'playing' | 'paused' | 'victory'
export type ModalId = 'panel' | 'terminal' | 'workbench' | 'journal' | 'note' | 'trainer' | 'lesson' | 'guide' | 'help' | null
export type ItemId = 'screwdriver' | 'multimeter' | 'board' | 'components'

export interface Flags {
  screwdriver: boolean
  panelOpen: boolean
  diagramSeen: boolean
  diagnosed: boolean
  powerRestored: boolean
  controllerFound: boolean
  partsCollected: boolean
  wiringTested: boolean
  codeUploaded: boolean
  doorReady: boolean
  noteRead: boolean
  trainerVisited: boolean
  basicsDone: boolean
  pinsDone: boolean
}

export interface DialogueLine { speaker: string; text: string }
interface Toast { id: number; text: string; tone: 'info' | 'success' | 'fault' }
interface SaveData { version: 1; flags: Flags; inventory: ItemId[]; wires: Wire[]; code: CodeAnswers; elapsed: number; tested?: string[]; lessonsDone?: string[]; stars?: Record<string, number>; blunders?: number }

export interface MissionState {
  mode: GameMode
  modal: ModalId
  flags: Flags
  inventory: ItemId[]
  dialogue: DialogueLine | null
  queue: DialogueLine[]
  toast: Toast | null
  muted: boolean
  hasSave: boolean
  elapsed: number
  meterMode: MeterMode
  probes: [DiagnosticNode | null, DiagnosticNode | null]
  tested: string[]
  wires: Wire[]
  code: CodeAnswers
  workbenchMessage: string
  workbenchTone: 'info' | 'success' | 'fault'
  ledOn: boolean
  hints: Record<string, number>
  lessonsDone: string[]
  lessonId: string | null
  signal: { text: string; mood: Mood; id: number } | null
  blunders: number
  stars: Record<string, number>
  mistakeLog: Record<string, string[]>
}

const SAVE_KEY = 'dead-signal-save-v1'
const MUTE_KEY = 'dead-signal-muted-v1'
const initialFlags = (): Flags => ({
  screwdriver: false, panelOpen: false, diagramSeen: false, diagnosed: false,
  powerRestored: false, controllerFound: false, partsCollected: false,
  wiringTested: false, codeUploaded: false, doorReady: false, noteRead: false,
  trainerVisited: false, basicsDone: false, pinsDone: false,
})

function safeRead<T>(key: string): T | null {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : null } catch { return null }
}
function safeWrite(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* browser-local degradation */ }
}
function validSave(data: SaveData | null): data is SaveData {
  return !!data && data.version === 1 && !!data.flags && Array.isArray(data.inventory) && Array.isArray(data.wires) && !!data.code
}

const intro: DialogueLine[] = [
  { speaker: 'UNKNOWN SIGNAL', text: 'Mara? If you just heard that, the loop held. You have nine minutes before the room forgets you again.' },
  { speaker: 'MARA', text: 'Nine minutes? Who is this?' },
  { speaker: 'UNKNOWN SIGNAL', text: 'Someone with the same voice you have. Restore the exit. And when the terminal wakes, read the dates.' },
  { speaker: 'MARA', text: 'I fix lights, not mysteries. I do not remember how any of this electricity stuff works.' },
  { speaker: 'UNKNOWN SIGNAL', text: 'Okay, so here is the tea: nobody is born knowing circuits. Walk to the ORIENTATION BENCH, the glowing desk near you, and press E. Seven tiny missions. You mess up, I explain why, you try again. Deal?' },
]

export class MissionStore {
  private state: MissionState
  private listeners = new Set<() => void>()
  private toastTimer: ReturnType<typeof setTimeout> | null = null
  /** Set by boot.ts so React screens can play sounds. */
  sfxHandler: ((id: SfxId) => void) | null = null
  sfx = (id: SfxId) => { this.sfxHandler?.(id) }

  constructor() {
    const save = safeRead<SaveData>(SAVE_KEY)
    const muted = safeRead<boolean>(MUTE_KEY) ?? false
    this.state = {
      mode: 'title', modal: null, flags: initialFlags(), inventory: [], dialogue: null, queue: [],
      toast: null, muted, hasSave: validSave(save), elapsed: 0, meterMode: 'voltage', probes: [null, null],
      tested: [], wires: [], code: { ...emptyCode }, workbenchMessage: 'Start with Path A on the right: connect D8 to the resistor. The next two terminals you need are highlighted.',
      workbenchTone: 'info', ledOn: false, hints: {}, lessonsDone: [], lessonId: null,
      signal: null, blunders: 0, stars: {}, mistakeLog: {},
    }
  }

  getSnapshot = () => this.state
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => this.listeners.delete(listener) }
  private emit() { this.listeners.forEach(listener => listener()) }
  private patch(next: Partial<MissionState>, persist = true) {
    this.state = { ...this.state, ...next }
    this.emit()
    if (persist) this.save()
  }

  private save() {
    if (this.state.mode === 'title') return
    const data: SaveData = {
      version: 1, flags: this.state.flags, inventory: this.state.inventory,
      wires: this.state.wires, code: this.state.code, elapsed: this.state.elapsed, tested: this.state.tested, lessonsDone: this.state.lessonsDone, stars: this.state.stars, blunders: this.state.blunders,
    }
    safeWrite(SAVE_KEY, data)
    if (!this.state.hasSave) this.state = { ...this.state, hasSave: true }
  }

  startNew = () => {
    try { localStorage.removeItem(SAVE_KEY) } catch { /* no-op */ }
    this.patch({
      mode: 'playing', modal: null, flags: initialFlags(), inventory: [], wires: [], code: { ...emptyCode },
      elapsed: 0, tested: [], probes: [null, null], lessonsDone: [], lessonId: null, hints: {}, signal: null, blunders: 0, stars: {}, mistakeLog: {}, workbenchMessage: 'Start with Path A on the right: connect D8 to the resistor. The next two terminals you need are highlighted.',
      workbenchTone: 'info', ledOn: false, dialogue: intro[0], queue: intro.slice(1), hasSave: true,
    })
  }

  continueGame = () => {
    const save = safeRead<SaveData>(SAVE_KEY)
    if (!validSave(save)) { this.startNew(); return }
    this.patch({
      mode: save.flags.doorReady ? 'playing' : 'playing', modal: null,
      flags: { ...initialFlags(), ...save.flags }, inventory: save.inventory,
      wires: save.wires, code: { ...emptyCode, ...save.code }, elapsed: save.elapsed || 0,
      dialogue: null, queue: [], hasSave: true, tested: save.tested ?? [], lessonsDone: save.lessonsDone ?? [], lessonId: null, stars: save.stars ?? {}, blunders: save.blunders ?? 0, signal: null, mistakeLog: {},
      workbenchMessage: 'Progress restored. The room remembers what you repaired.',
    })
    if (save.flags.doorReady) this.notify('Door relay ready. Return to the exit.', 'success')
  }

  restart = () => this.startNew()
  pause = () => { if (this.state.mode === 'playing' && !this.state.modal) this.patch({ mode: 'paused' }, false) }
  resume = () => { if (this.state.mode === 'paused') this.patch({ mode: 'playing' }, false) }
  closeModal = () => this.patch({ modal: null, ledOn: false, lessonId: null, signal: null }, false)
  openGuide = () => { if (this.state.mode === 'playing') this.patch({ modal: 'guide' }, false) }
  openTrainer = () => this.patch({ modal: 'trainer', lessonId: null, signal: null }, false)
  openLesson = (id: string) => this.patch({ modal: 'lesson', lessonId: id, signal: null }, false)
  openHelp = () => { if (this.state.mode === 'playing') this.patch({ modal: 'help' }, false) }
  signalSays = (text: string, mood: Mood = 'sass') => this.patch({ signal: { text, mood, id: Date.now() } }, false)
  clearSignal = () => { if (this.state.signal) this.patch({ signal: null }, false) }
  /** A mistake inside a mission: counted once per distinct kind, so exploring different failures earns a star. */
  noteMistake = (lessonId: string, kind: string, sound: SfxId = 'lose') => {
    const seen = this.state.mistakeLog[lessonId] ?? []
    const fresh = !seen.includes(kind)
    this.patch({ blunders: this.state.blunders + 1, mistakeLog: fresh ? { ...this.state.mistakeLog, [lessonId]: [...seen, kind] } : this.state.mistakeLog }, false)
    this.sfx(sound)
  }
  completeLesson = (id: string) => {
    if (this.state.lessonsDone.includes(id)) return
    const stars = 1 + ((this.state.hints[id] ?? 0) === 0 ? 1 : 0) + ((this.state.mistakeLog[id]?.length ?? 0) >= 2 ? 1 : 0)
    const lessonsDone = [...this.state.lessonsDone, id]
    const flags = { ...this.state.flags, basicsDone: ['circuit', 'conductors', 'led', 'meter'].every(x => lessonsDone.includes(x)), pinsDone: lessons.every(l => lessonsDone.includes(l.id)) }
    this.patch({ lessonsDone, flags, stars: { ...this.state.stars, [id]: stars } })
    this.sfx('win')
    this.notify(`Mission ${lessons.find(l => l.id === id)?.no} complete. Concepts saved to your Field Guide.`, 'success')
  }
  openJournal = () => { if (this.state.mode === 'playing') this.patch({ modal: 'journal' }, false) }

  toggleMute = () => {
    const muted = !this.state.muted
    safeWrite(MUTE_KEY, muted)
    this.patch({ muted }, false)
  }

  nextDialogue = () => {
    const [next, ...rest] = this.state.queue
    this.patch({ dialogue: next ?? null, queue: rest }, false)
  }

  private say(lines: DialogueLine[]) {
    if (!lines.length) return
    this.patch({ dialogue: lines[0], queue: lines.slice(1) }, false)
  }

  notify(text: string, tone: Toast['tone'] = 'info') {
    if (this.toastTimer) clearTimeout(this.toastTimer)
    this.patch({ toast: { id: Date.now(), text, tone } }, false)
    this.toastTimer = setTimeout(() => { this.patch({ toast: null }, false); this.toastTimer = null }, 3600)
  }

  addElapsed(seconds: number) {
    if (this.state.mode !== 'playing') return
    this.state = { ...this.state, elapsed: this.state.elapsed + seconds }
  }

  interact = (id: string) => {
    if (this.state.mode !== 'playing' || this.state.modal || this.state.dialogue) return
    const f = this.state.flags
    switch (id) {
      case 'screwdriver':
        if (!f.screwdriver) {
          this.patch({ flags: { ...f, screwdriver: true }, inventory: [...this.state.inventory, 'screwdriver'] })
          this.notify('Screwdriver added to inventory.', 'success')
          this.say([{ speaker: 'MARA', text: 'Still warm. Someone dropped this in a hurry.' }])
        }
        break
      case 'trainer':
        if (!f.trainerVisited) this.patch({ flags: { ...f, trainerVisited: true }, modal: 'trainer', lessonId: null })
        else this.patch({ modal: 'trainer', lessonId: null }, false)
        break
      case 'note':
        this.patch({ flags: { ...f, noteRead: true }, modal: 'note' })
        break
      case 'terminal':
        if (!f.powerRestored) {
          this.say([
            { speaker: 'MARA', text: 'Dead. No standby light, no fan. The fault is upstream.' },
            { speaker: 'UNKNOWN SIGNAL', text: 'The wall panel. You’ll need something with a flat head.' },
          ])
        } else if (!f.controllerFound) {
          this.patch({ flags: { ...f, controllerFound: true }, modal: 'terminal' })
          this.notify('New objective: build a replacement controller.', 'success')
        } else this.patch({ modal: 'terminal' }, false)
        break
      case 'panel':
        if (!f.basicsDone) {
          this.say([{ speaker: 'MARA', text: 'A panel full of wires and I do not know how to read any of it. I should finish Missions 1 to 4 at the Orientation Bench first.' }])
        } else if (!f.screwdriver) {
          this.say([{ speaker: 'MARA', text: 'Four captive screws. My fingers are not going to manage this.' }])
        } else {
          const inventory: ItemId[] = f.panelOpen ? this.state.inventory : [...this.state.inventory, 'multimeter']
          this.patch({ flags: { ...f, panelOpen: true }, inventory, modal: 'panel' })
          if (!f.panelOpen) this.notify('Maintenance panel open • multimeter recovered.', 'success')
        }
        break
      case 'crate':
        if (!f.controllerFound) {
          this.say([{ speaker: 'MARA', text: 'A robotics spares case. The magnetic latch needs a release signal from the terminal.' }])
        } else if (!f.partsCollected) {
          this.patch({
            flags: { ...f, partsCollected: true },
            inventory: [...this.state.inventory, 'board', 'components'],
          })
          this.notify('Controller board + components acquired.', 'success')
          this.say([{ speaker: 'UNKNOWN SIGNAL', text: 'One board. One LED. One resistor. One button. Exactly what we need, or exactly what someone left for us.' }])
        } else this.notify('The spares case is empty. Use the workbench.')
        break
      case 'workbench':
        if (!f.partsCollected) this.say([{ speaker: 'MARA', text: 'A fine bench with nothing to build with. There should be spares nearby.' }])
        else if (!f.pinsDone) this.say([{ speaker: 'MARA', text: 'I have a board full of pins and zero idea what they do. Finish Missions 5 to 8 at the Orientation Bench first.' }])
        else this.patch({ modal: 'workbench', workbenchMessage: 'Start with Path A on the right: connect D8 to the resistor. The next two terminals you need are highlighted.', workbenchTone: 'info' }, false)
        break
      case 'door':
        if (!f.doorReady) {
          this.say([{ speaker: 'ACCESS DOOR', text: f.powerRestored ? 'RELAY: NO CONTROL SIGNAL' : 'POWER FAULT // MANUAL RELEASE DISABLED' }])
        } else {
          this.patch({ mode: 'victory', modal: null, dialogue: null, queue: [], toast: null })
        }
        break
    }
  }

  setMeterMode = (meterMode: MeterMode) => this.patch({ meterMode, probes: [null, null] }, false)
  probe = (node: DiagnosticNode) => {
    const [a, b] = this.state.probes
    const probes: [DiagnosticNode | null, DiagnosticNode | null] = !a || b ? [node, null] : [a, node]
    let tested = this.state.tested
    let flags = this.state.flags
    if (probes[0] && probes[1]) {
      const key = diagnosticKey(probes[0], probes[1])
      tested = tested.includes(key) ? tested : [...tested, key]
      if (this.state.meterMode === 'continuity' && key === 'FUSE:TERM' && !flags.powerRestored && !flags.diagnosed) {
        flags = { ...flags, diagnosed: true }
        this.notify('Fault isolated: open circuit between F2 and T1.', 'success')
      }
    }
    this.patch({ probes, tested, flags })
  }

  markDiagramSeen = () => { if (!this.state.flags.diagramSeen) this.patch({ flags: { ...this.state.flags, diagramSeen: true } }) }
  repairConnection = () => {
    if (!this.state.flags.diagnosed) {
      this.notify('Measure continuity across the suspected line first.', 'info')
      return
    }
    this.patch({ flags: { ...this.state.flags, powerRestored: true }, modal: null, probes: [null, null] })
    this.notify('Terminal power restored.', 'success')
    this.say([
      { speaker: 'TERMINAL', text: '…MARA VENN. BIOMETRIC ECHO ACCEPTED. WELCOME BACK.' },
      { speaker: 'UNKNOWN SIGNAL', text: 'Don’t answer it. The access controller is corrupted. We can bypass it with the spares case.' },
    ])
  }

  addWire = (a: Port, b: Port, color: string) => {
    if (a === b) return
    const duplicate = this.state.wires.some(w => (w.a === a && w.b === b) || (w.a === b && w.b === a))
    if (duplicate) { this.notify('Those terminals are already connected.'); return }
    const wires = [...this.state.wires, { a, b, color }]
    const tip = wireTip(a, b)
    this.patch({ wires, ledOn: false, workbenchMessage: tip.text, workbenchTone: tip.tone === 'success' ? 'info' : tip.tone })
    this.notify(tip.text, tip.tone)
  }
  undoWire = () => {
    const wires = this.state.wires.slice(0, -1)
    this.patch({ wires, ledOn: false, workbenchMessage: 'Last wire removed.', workbenchTone: 'info' })
  }
  clearWires = () => this.patch({ wires: [], ledOn: false, workbenchMessage: 'Bench cleared. Nothing is damaged.', workbenchTone: 'info' })

  setCode = (key: keyof CodeAnswers, value: string) => {
    this.patch({ code: { ...this.state.code, [key]: value }, ledOn: false })
  }
  uploadCode = () => {
    if (Object.values(this.state.code).some(v => !v)) {
      this.patch({ workbenchMessage: 'Complete all four highlighted choices before uploading.', workbenchTone: 'fault' }, false)
      return
    }
    this.patch({ flags: { ...this.state.flags, codeUploaded: true }, workbenchMessage: 'Program uploaded. Now test the idea: a press makes D2 LOW, so your program should make D8 HIGH and light the LED.', workbenchTone: 'info' })
    this.notify('Guided program uploaded. No arbitrary C++ was executed.')
  }

  testCircuit = () => {
    const result = simulatePressedCircuit(this.state.wires, this.state.code, this.state.flags.codeUploaded)
    const circuit = analyzeCircuit(this.state.wires)
    const flags = { ...this.state.flags, wiringTested: this.state.flags.wiringTested || circuit.wiringValid, doorReady: this.state.flags.doorReady || result.success }
    this.patch({ flags, ledOn: result.ledOn, workbenchMessage: result.message, workbenchTone: result.tone })
    if (result.success) this.notify('Controller working • door relay ready.', 'success')
  }

  requestHint = (topic: string) => {
    const level = Math.min(3, (this.state.hints[topic] || 0) + 1)
    this.patch({ hints: { ...this.state.hints, [topic]: level } }, false)
  }

  dispose() { if (this.toastTimer) clearTimeout(this.toastTimer); this.listeners.clear() }
}

export function useMission(store: MissionStore): MissionState {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
}

export function objectiveFor(state: MissionState): string {
  const f = state.flags
  if (!f.trainerVisited) return 'Press E at the glowing Orientation Bench to start Mission 1'
  if (!f.basicsDone) return 'Finish Missions 1 to 4 at the Orientation Bench'
  if (!f.screwdriver) return 'Find a way to open the maintenance panel'
  if (!f.panelOpen) return 'Open the wall maintenance panel'
  if (!f.diagramSeen) return 'Examine the electrical diagram'
  if (!f.diagnosed) return 'Use the multimeter to locate the break'
  if (!f.powerRestored) return 'Repair the broken connection'
  if (!f.controllerFound) return 'Inspect the awakened terminal'
  if (!f.partsCollected) return 'Retrieve the robotics spares'
  if (!f.pinsDone) return 'Finish Missions 5 to 8 (pins, code, bug hunt) at the Orientation Bench'
  if (!f.wiringTested) return 'Assemble the LED + button circuit'
  if (!f.codeUploaded) return 'Complete and upload the controller program'
  if (!f.doorReady) return 'Test the circuit with the button pressed'
  return 'Reach the exit door'
}

export const missionSteps: Array<{ label: string; done: (f: Flags) => boolean }> = [
  { label: 'Learn the basics: loops, wires, LEDs, meter', done: f => f.basicsDone },
  { label: 'Inspect the dead terminal', done: f => f.diagramSeen || f.powerRestored },
  { label: 'Open the maintenance panel', done: f => f.panelOpen },
  { label: 'Read the power diagram', done: f => f.diagramSeen },
  { label: 'Isolate the open connection', done: f => f.diagnosed },
  { label: 'Restore terminal power', done: f => f.powerRestored },
  { label: 'Investigate the corrupted controller', done: f => f.controllerFound },
  { label: 'Collect the Arduino-compatible parts', done: f => f.partsCollected },
  { label: 'Learn pins, code, buttons and bug hunting', done: f => f.pinsDone },
  { label: 'Build the LED + button circuit', done: f => f.wiringTested },
  { label: 'Upload and test the guided program', done: f => f.doorReady },
  { label: 'Open the exit', done: f => false },
]

export const hints: Record<string, string[]> = {
  ...lessonHints,
  panel: [
    'Tea: the supply can be perfectly healthy while the terminal still gets nothing. Healthy source, broken road.',
    'Test continuity right after the fuse (F2) toward the terminal (T1). OL means the meter found no complete road.',
    'Set CONTINUITY, then probe F2 and T1. After seeing OL, repair that connection.',
  ],
  circuit: [
    'Remember Mission 1: current needs a complete loop. Trace from D8, through the parts, to GND.',
    'An LED conducts from anode (A) to cathode (K). Put the resistor in that path.',
    'Connect D8→R1, R2→LED A, LED K→GND. Connect D2 through the button to GND.',
  ],
  code: [
    'Remember Mission 7: the button joins D2 to ground when pressed. So what will D2 read?',
    'INPUT_PULLUP keeps a released button HIGH. A pressed button reads LOW.',
    'Use INPUT_PULLUP, condition LOW, output pin 8, and output state HIGH.',
  ],
}

export interface NextStop { id: string | null; label: string; where: string; how: string }
/** Plain-words answer to "what do I do now?". Used by the HUD, the Help screen and the room arrow. */
export function nextStop(state: MissionState): NextStop {
  const f = state.flags
  const left = lessons.filter(l => !state.lessonsDone.includes(l.id))
  const nextMission = left[0]
  if (!f.basicsDone) return { id: 'trainer', label: 'ORIENTATION BENCH', where: 'the glowing desk just right of where you start', how: `Walk up to it and press E. Next mission to do: Mission ${nextMission?.no}, ${nextMission?.title}.` }
  if (!f.screwdriver) return { id: 'screwdriver', label: 'FLATHEAD SCREWDRIVER', where: 'bottom left of the room', how: 'Walk onto the screwdriver and press E to pick it up. You need it to open the wall panel.' }
  if (!f.powerRestored) return { id: 'panel', label: 'MAINTENANCE PANEL', where: 'top left wall', how: 'Press E at the panel. Inside, follow the 3 steps shown: measure the supply, test continuity to find the break, then repair it.' }
  if (!f.controllerFound) return { id: 'terminal', label: 'ACCESS TERMINAL', where: 'top right of the room', how: 'The terminal has power now. Walk up and press E to read it.' }
  if (!f.partsCollected) return { id: 'crate', label: 'ROBOTICS SPARES', where: 'bottom middle of the room', how: 'Press E at the yellow case to get the board, LED, resistor and button.' }
  if (!f.pinsDone) return { id: 'trainer', label: 'ORIENTATION BENCH', where: 'the glowing desk near where you started', how: `Press E and finish Mission ${nextMission?.no}, ${nextMission?.title}. You need to understand pins before you wire the real board.` }
  if (!f.doorReady) return { id: 'workbench', label: 'CIRCUIT WORKBENCH', where: 'right side of the room', how: 'Press E. Tab 1: wire both paths (the checklist tells you each wire). Tab 2: fill the code blanks and press Upload. Then press Test.' }
  return { id: 'door', label: 'EXIT E-07', where: 'far right wall', how: 'The relay is ready. Walk to the door and press E.' }
}
