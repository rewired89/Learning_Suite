/** Pure rules for the Orientation Bench missions. No React, no Phaser, so they are easy to test. */

export interface LW { a: string; b: string; color?: string }
export type Tone = 'idle' | 'info' | 'fault' | 'success'
export interface Verdict { lit: boolean; popped?: boolean; tone: Tone; title: string; text: string }

class UF {
  private p = new Map<string, string>()
  find(x: string): string {
    if (!this.p.has(x)) this.p.set(x, x)
    const v = this.p.get(x)!
    if (v !== x) this.p.set(x, this.find(v))
    return this.p.get(x)!
  }
  union(a: string, b: string) { const ra = this.find(a), rb = this.find(b); if (ra !== rb) this.p.set(ra, rb) }
}
function nets(wires: LW[], terms: string[]) {
  const uf = new UF()
  terms.forEach(t => uf.find(t))
  wires.forEach(w => uf.union(w.a, w.b))
  return (a: string, b: string) => uf.find(a) === uf.find(b)
}

const idle = (text: string): Verdict => ({ lit: false, tone: 'idle', title: 'Nothing wired yet', text })

/* ---------- Mission 1: the lamp loop ---------- */
export const LOOP_TERMS = ['BAT+', 'BAT-', 'LAMP_A', 'LAMP_B']
export function evalLoop(wires: LW[]): Verdict {
  if (!wires.length) return idle('Click a terminal, then click a second one to lay a wire between them. Your goal: one closed loop from the battery to the lamp and back.')
  const s = nets(wires, LOOP_TERMS)
  if (s('BAT+', 'BAT-')) return { lit: false, tone: 'fault', title: 'SHORT CIRCUIT', text: 'Plot twist: you connected + straight to − with no lamp in the way. That is a shortcut, and electricity LOVES shortcuts. All the current rushes through the wire, the wire and battery heat up, and in real life something gets hot or burns. Put the lamp between the two sides instead.' }
  if (s('LAMP_A', 'LAMP_B')) {
    if (s('LAMP_A', 'BAT+')) return { lit: false, tone: 'fault', title: 'Both lamp ends are on the + side', text: 'Both ends of the lamp touch the + side, so there is no pressure difference across it. No difference means no push, and no push means no light. The lamp needs + on one end and − on the other, like a bridge between two cliffs at different heights.' }
    if (s('LAMP_A', 'BAT-')) return { lit: false, tone: 'fault', title: 'Both lamp ends are on the − side', text: 'Both ends sit at the − side, same height, so nothing pushes electrons through the lamp. Move one lamp wire to BAT+.' }
    return { lit: false, tone: 'fault', title: 'Wire jumping over the lamp', text: 'A wire across the lamp gives electricity a free bypass. Electrons take the easy road, so nothing goes through the lamp. Remove that wire.' }
  }
  const fwd = s('BAT+', 'LAMP_A') && s('LAMP_B', 'BAT-')
  const rev = s('BAT+', 'LAMP_B') && s('LAMP_A', 'BAT-')
  if (fwd || rev) return { lit: true, tone: 'success', title: 'LOOP CLOSED, LAMP ON', text: 'There it is: + side → lamp → − side, one unbroken loop. A lamp has no front or back, so either way round works. Pro tip: break any wire and it dies, which is exactly how a light switch works.' }
  const plus = s('BAT+', 'LAMP_A') || s('BAT+', 'LAMP_B')
  const minus = s('BAT-', 'LAMP_A') || s('BAT-', 'LAMP_B')
  if (plus && !minus) return { lit: false, tone: 'info', title: 'Half a loop', text: 'The + side reaches the lamp, but nothing brings the electrons home. A circuit needs the return trip. Wire the other lamp terminal to BAT−.' }
  if (minus && !plus) return { lit: false, tone: 'info', title: 'Half a loop', text: 'The − side reaches the lamp, but the + side is not connected to it. Wire the other lamp terminal to BAT+.' }
  return { lit: false, tone: 'info', title: 'Those wires do not reach the lamp', text: 'Nothing here connects the battery to the lamp yet. Start from BAT+ and go to a lamp terminal.' }
}

/* ---------- Mission 3: LED + resistor ---------- */
export const LED_TERMS = ['BAT+', 'BAT-', 'R_1', 'R_2', 'LED_A', 'LED_K']
const LED_LABEL: Record<string, string> = { 'BAT+': 'BAT +', 'BAT-': 'BAT −', R_1: 'resistor end 1', R_2: 'resistor end 2', LED_A: 'LED A', LED_K: 'LED K' }
export function evalLed(wires: LW[]): Verdict {
  if (!wires.length) return idle('Build one loop: battery + → resistor → LED A, then LED K → battery −. Click two terminals to lay each wire.')
  const s = nets(wires, LED_TERMS)
  if (s('BAT+', 'BAT-')) return { lit: false, tone: 'fault', title: 'SHORT CIRCUIT', text: 'The + and − sides are connected with nothing to slow the current. That is a dead short: heat, smoke, a very sad battery. Remove the wire that joins them.' }
  if (s('R_1', 'R_2')) return { lit: false, popped: s('BAT+', 'LED_A') || s('BAT+', 'R_1'), tone: 'fault', title: 'Resistor bypassed', text: 'A wire is jumping across the resistor, so the bouncer is gone. Current takes the free path and the LED sees the full 5 V. Remove the wire that joins the two resistor ends.' }
  const ok = [['R_1', 'R_2'], ['R_2', 'R_1']].some(([x, y]) =>
    (s('BAT+', x) && s(y, 'LED_A') && s('LED_K', 'BAT-')) || (s('BAT+', 'LED_A') && s('LED_K', x) && s(y, 'BAT-')))
  if (ok) return { lit: true, tone: 'success', title: 'LED ON, SAFELY', text: 'Beautiful. Math check: 5 V supply minus 2 V for the LED leaves 3 V across the resistor. 3 V ÷ 220 Ω ≈ 0.014 A, about 14 mA, a happy LED current. Fun fact: the resistor works the same on either side of the LED. Only the LED cares about direction.' }
  if (s('BAT+', 'LED_A') && s('LED_K', 'BAT-')) return { lit: false, popped: true, tone: 'fault', title: 'OVERCURRENT, LED POPPED', text: 'You wired the LED straight across the battery. An LED has almost no resistance on its own, so it grabs a huge current, flashes once and dies. In real life this is a burnt-out LED. Put the 220 Ω resistor in the loop, it is the bouncer that keeps the LED to a polite 14 mA.' }
  if (s('LED_A', 'BAT-') && (s('LED_K', 'BAT+') || s('LED_K', 'R_1') || s('LED_K', 'R_2'))) return { lit: false, tone: 'fault', title: 'LED BACKWARDS', text: 'The LED is a one-way door. Current has to enter at A (anode) and leave at K (cathode). Yours goes the other way, so it blocks and stays dark. Swap the LED wires so the + side reaches A.' }
  const loose = LED_TERMS.filter(t => !wires.some(w => w.a === t || w.b === t)).map(t => LED_LABEL[t])
  return { lit: false, tone: 'info', title: 'The loop is not closed yet', text: `Follow the chain: BAT + → resistor → LED A, then LED K → BAT −. Every arrow is one wire.${loose.length ? ` Still untouched: ${loose.join(', ')}.` : ' Everything is touched, but the order is off. Check each arrow.'}` }
}

/* ---------- Mission 4: the multimeter lab ---------- */
export type MeterNode = 'P' | 'A' | 'M' | 'K' | 'N'
export type MeterTag = 'none' | 'same' | 'off' | 'bat' | 'res' | 'led' | 'swap' | 'zero' | 'live' | 'wire' | 'resist' | 'diode' | 'other'
export const METER_ORDER: MeterNode[] = ['P', 'A', 'M', 'K', 'N']
export const METER_INFO: Record<MeterNode, { label: string; sub: string }> = {
  P: { label: 'P', sub: 'Battery +' }, A: { label: 'A', sub: 'Wire end, before resistor' },
  M: { label: 'M', sub: 'Between resistor and LED' }, K: { label: 'K', sub: 'LED cathode end' }, N: { label: 'N', sub: 'Battery −' },
}
const LEVEL: Record<MeterNode, number> = { P: 5, A: 5, M: 2, K: 0, N: 0 }
const EDGES: Array<number | 'D'> = [0.1, 220, 'D', 0.1] // P-A wire, A-M resistor, M-K LED, K-N wire

export interface MeterResult { reading: string; title: string; text: string; tag: MeterTag }
export function measureLab(mode: 'voltage' | 'continuity', red: MeterNode | null, black: MeterNode | null, powerOn: boolean): MeterResult {
  if (!red || !black) return { reading: '-- --', title: 'Pick two test points', text: 'A meter always compares TWO places. Choose where the red probe goes, then where the black one goes.', tag: 'none' }
  if (red === black) return { reading: mode === 'voltage' ? '0.00 V' : '0.0 Ω', title: 'Same point twice', text: 'Both probes are on the same spot, so there is nothing to compare. Always zero. Move one probe somewhere else.', tag: 'same' }
  if (mode === 'voltage') {
    if (!powerOn) return { reading: '0.00 V', title: 'Power is OFF', text: 'No power, no pressure. Voltage can only be measured while the circuit is alive. Flip the power switch ON and measure again.', tag: 'off' }
    const v = LEVEL[red] - LEVEL[black]
    const reading = `${v < 0 ? '-' : ''}${Math.abs(v).toFixed(2)} V`
    if (v < 0) return { reading, title: 'Negative sign, probes swapped', text: 'The minus sign only means red is on the LOWER point and black on the higher one. Nothing is broken. Swap the probes and the sign disappears. Red goes on the higher point, black on the lower.', tag: 'swap' }
    if (v === 0) return { reading, title: 'Zero volts across plain wire', text: 'These two points are joined by ordinary wire, so they share the same level. No difference, no voltage. This is how you can tell two points are the same node.', tag: 'zero' }
    if ((red === 'P' || red === 'A') && (black === 'N' || black === 'K') && v === 5) {
      return red === 'P' && black === 'N'
        ? { reading, title: 'Battery voltage: 5 V', text: 'Red on +, black on −: the full 5 volts of push the battery provides. This is your budget. Every part in the loop will spend some of it.', tag: 'bat' }
        : { reading, title: 'The whole circuit: 5 V', text: 'Across the whole loop you see the battery voltage. Nice, but try the individual parts to see how it gets spent.', tag: 'other' }
    }
    if (v === 3 && (black === 'M')) return { reading, title: 'The resistor spends 3 V', text: 'Measured across the resistor (before and after it). It takes 3 of the 5 volts, that is the bouncer doing its job. Keep that number in mind.', tag: 'res' }
    if (v === 2 && (red === 'M')) return { reading, title: 'The LED spends 2 V', text: 'Across the LED you see about 2 V, the typical drop for a red LED. 3 V on the resistor plus 2 V on the LED equals the 5 V from the battery. The budget always adds up.', tag: 'led' }
    return { reading, title: 'A voltage difference', text: 'Pressure exists between these two points. Compare it with the battery voltage to see how much of the budget was spent so far.', tag: 'other' }
  }
  if (powerOn) return { reading: 'POWER OFF!', title: 'Never test continuity on a live circuit', text: 'Continuity mode sends its OWN tiny test current, so the circuit must be dead. On a powered circuit the reading is garbage and you can fry the meter. Flip the power switch OFF first.', tag: 'live' }
  const i = METER_ORDER.indexOf(red), j = METER_ORDER.indexOf(black)
  const lo = Math.min(i, j), hi = Math.max(i, j)
  const seg = EDGES.slice(lo, hi)
  if (seg.includes('D')) return { reading: 'OL', title: 'OL: the LED blocks the meter', text: 'OL means over limit, the meter sees no easy path. An LED is a one-way door and the meter\'s test current is too weak to open it. So OL here is normal, not a broken wire.', tag: 'diode' }
  const ohms = seg.reduce<number>((sum, e) => sum + (e as number), 0)
  if (ohms < 1) return { reading: `${ohms.toFixed(1)} Ω  BEEP`, title: 'Beep: continuous path', text: 'Almost zero ohms and a beep: this is solid metal, a good wire from end to end. If it said OL you would have found a break.', tag: 'wire' }
  return { reading: `${(ohms).toFixed(0)} Ω`, title: 'A path, but with resistance', text: 'No beep, because 220 Ω is a real part, not a plain wire. The meter reports how hard the path is. Continuity says the road exists, resistance says how bumpy it is.', tag: 'resist' }
}

/* ---------- Mission 6: blink code ---------- */
export interface BlinkCode { modePin: string; mode: string; writePin: string; state: string }
export const emptyBlink: BlinkCode = { modePin: '', mode: '', writePin: '', state: '' }
export function evalBlink(c: BlinkCode): Verdict {
  if (Object.values(c).some(v => !v)) return { lit: false, tone: 'info', title: 'Fill every blank first', text: 'Four choices are still showing a question mark. Pick one for each, then upload.' }
  if (c.modePin !== c.writePin) return { lit: false, tone: 'fault', title: 'Two different pins', text: `You prepared pin ${c.modePin} with pinMode but then wrote to pin ${c.writePin}. A pin you never set up stays a quiet INPUT, and an INPUT cannot push voltage out. Use the same pin number in both lines.` }
  if (c.writePin !== '8') return { lit: false, tone: 'fault', title: `Pin ${c.writePin} goes nowhere`, text: `Your program drives pin ${c.writePin}, but the LED wire plugs into D8. The program is shouting into an empty socket. Trace the LED wire on the board: it starts at D8.` }
  if (c.mode === 'INPUT') return { lit: false, tone: 'fault', title: 'Pin set to INPUT', text: 'INPUT means the pin LISTENS. It is not allowed to push 5 V out, so digitalWrite has no effect and the LED stays dark. To drive an LED the pin must speak: OUTPUT.' }
  if (c.mode === 'INPUT_PULLUP') return { lit: false, tone: 'fault', title: 'INPUT_PULLUP is also listening', text: 'INPUT_PULLUP is an input with a tiny built-in pull-up. It is great for buttons, but it still listens, so it cannot power the LED. Use OUTPUT.' }
  if (c.state === 'LOW') return { lit: false, tone: 'fault', title: 'LOW means 0 V', text: 'LOW puts 0 V on the pin. Both ends of the LED path are at the same level, so nothing flows. The pin is correctly set up, you just told it to stay silent. Use HIGH to push 5 V.' }
  return { lit: true, tone: 'success', title: 'BLINKING', text: 'pinMode(8, OUTPUT) made D8 a speaker, then digitalWrite(8, HIGH) pushed 5 V through resistor and LED. The loop then waits half a second, sets LOW and repeats, which is why it blinks. You just programmed hardware.' }
}

/* ---------- Mission 7: reading a button ---------- */
export function readPin(mode: 'INPUT' | 'INPUT_PULLUP', pressed: boolean, noise: boolean): { value: 'HIGH' | 'LOW'; stable: boolean; text: string } {
  if (pressed) return { value: 'LOW', stable: true, text: 'Pressed: the button joins D2 to GND, so the pin is pulled to 0 V and reads LOW. Remember it: LOW means pressed.' }
  if (mode === 'INPUT_PULLUP') return { value: 'HIGH', stable: true, text: 'Released: the internal pull-up gently holds D2 at 5 V, so it reads a steady HIGH. Nothing is floating.' }
  return { value: noise ? 'HIGH' : 'LOW', stable: false, text: 'Released with plain INPUT: the pin is connected to nothing, so it floats and picks up random noise. It flickers between HIGH and LOW. You cannot trust it. That is exactly what INPUT_PULLUP fixes.' }
}

/* ---------- Workbench wiring tips (final mission) ---------- */
export function wireTip(a: string, b: string): { tone: 'success' | 'fault' | 'info'; text: string } {
  const k = [a, b].sort().join(':')
  const good: Record<string, string> = {
    'D8:R1': 'Good wire. D8 is the output pin, it will push the 5 V that powers the light path.',
    'D8:R2': 'Good wire. D8 is the output pin, it will push the 5 V that powers the light path.',
    'LED_A:R1': 'Nice: the resistor leads into the LED anode (A), the correct way in.',
    'LED_A:R2': 'Nice: the resistor leads into the LED anode (A), the correct way in.',
    'GND:LED_K': 'The LED cathode (K) goes back to GND. That closes the light loop.',
    'B1:D2': 'D2 will listen to this button leg.', 'B2:D2': 'D2 will listen to this button leg.',
    'B1:GND': 'The other button leg goes to GND, so a press connects D2 to 0 V (LOW).',
    'B2:GND': 'The other button leg goes to GND, so a press connects D2 to 0 V (LOW).',
  }
  if (good[k]) return { tone: 'success', text: good[k] }
  const bad: Record<string, string> = {
    'D8:GND': 'SHORT: D8 straight to GND with nothing in between. Electricity takes the shortcut. Undo this wire.',
    '5V:GND': 'SHORT: the power pin straight to ground. Instant shortcut. Undo this wire.',
    'D2:D8': 'Pin to pin: two pins fighting each other. Pins talk to parts, not to each other. Undo this wire.',
    'D8:LED_A': 'No resistor in this path. The LED would grab too much current. Go through the resistor first.',
    'D8:LED_K': 'D8 into the LED cathode (K) is backwards. Current must enter at A.',
    'GND:LED_A': 'The LED anode (A) to GND is backwards. A must face the power side.',
    'R1:R2': 'A wire across the resistor bypasses it, and the LED loses its bouncer. Undo this wire.',
    'B1:B2': 'A wire across the button makes it permanently pressed. Undo this wire.',
    '5V:D2': 'D2 already has its own internal pull-up. Wiring it to 5V is not needed and can create a shortcut when the button is pressed.',
    '5V:R1': 'It would light the LED, but then code on D8 could not control it. We want D8 to be the boss.',
    '5V:R2': 'It would light the LED, but then code on D8 could not control it. We want D8 to be the boss.',
    '5V:LED_A': 'No resistor and no control from D8. Use D8 → resistor → LED A instead.',
  }
  if (bad[k]) return { tone: 'fault', text: bad[k] }
  return { tone: 'info', text: 'That wire is not part of the plan. Check the guide on the right and follow the next unchecked step.' }
}

/* ---------- Current flow (for the animated electricity) ---------- */
export interface FlowStep { i: number; rev: boolean }
/** Walks from BAT+ to BAT- through wires and parts. Returns the wires used, in order, with direction. */
export function flowPath(wires: LW[], mode: 'lamp' | 'led'): FlowStep[] {
  const adj = new Map<string, Array<{ to: string; step?: FlowStep }>>()
  const add = (a: string, b: string, step?: FlowStep) => { if (!adj.has(a)) adj.set(a, []); adj.get(a)!.push({ to: b, step }) }
  wires.forEach((w, i) => { add(w.a, w.b, { i, rev: false }); add(w.b, w.a, { i, rev: true }) })
  if (mode === 'lamp') { add('LAMP_A', 'LAMP_B'); add('LAMP_B', 'LAMP_A') }
  else { add('R_1', 'R_2'); add('R_2', 'R_1'); add('LED_A', 'LED_K') }
  const seen = new Set<string>()
  const dfs = (node: string): FlowStep[] | null => {
    if (node === 'BAT-') return []
    seen.add(node)
    for (const e of adj.get(node) ?? []) {
      if (seen.has(e.to)) continue
      const rest = dfs(e.to)
      if (rest) return e.step ? [e.step, ...rest] : rest
    }
    return null
  }
  return dfs('BAT+') ?? []
}

/* ---------- The Signal reacts ---------- */
export type Mood = 'sass' | 'proud' | 'help'
const pools: Record<string, string[]> = {
  short: ['Plus straight into minus. Bold. The battery has filed a formal complaint.', 'You gave electricity a shortcut and it took it. In real life that wire would be warm by now.', 'Congratulations, you invented a very small heater. Now undo it.'],
  half: ['Half a loop is half a plan. Electrons do not do one-way trips.', 'The + side is working hard and nobody is bringing the electrons home. Add the return wire.', 'Loop not closed. Trace it with your finger, I will wait.'],
  bypass: ['A wire jumping over a part? Electrons love a free road. They skip right past it.', 'That wire is a bypass. The part is now just decoration.'],
  pop: ['Pop. That was the sound of a very expensive LED giving up. Use the bouncer next time.', 'RIP little LED. It never stood a chance without a resistor.', 'Smoke is the LED saying "too much current". Put the 220 Ω in the loop.'],
  back: ['Right parts, wrong direction. LEDs are picky: A in, K out.', 'The LED is backwards and offended. Flip it.'],
  live: ['Continuity on a powered circuit? The meter just cried a little. Power OFF first.'],
  swap: ['Negative number? Relax. It just means the probes are swapped. Nothing broke.'],
  fault: ['Not quite. Read the box, then try again. Mistakes are the whole point of this room.', 'Wrong move, great lesson. Read why, then fix it.', 'That did not work, and now you know why. Try again.'],
  winLoop: ['Loop closed, lamp on. You just built a circuit. Say it out loud, it sounds cool.', 'There it is. A real closed loop. Now go break it on purpose, that is how you learn.'],
  winLed: ['LED on, nobody got hurt. 14 mA of pure polite current.', 'Safe, bright, and correct. The bouncer approves.'],
  win: ['Nailed it. Tea saved to your Field Guide.', 'Clean. I would say I am impressed, but I am a mysterious radio voice.', 'Look at you. Do not let it go to your head.'],
}
export function banterFor(v: Verdict, n: number, mode: 'lamp' | 'led' | 'other' = 'other'): { text: string; mood: Mood } {
  const pick = (k: string) => pools[k][n % pools[k].length]
  if (v.tone === 'success') return { text: pick(mode === 'lamp' ? 'winLoop' : mode === 'led' ? 'winLed' : 'win'), mood: 'proud' }
  const t = v.title
  if (t.includes('SHORT')) return { text: pick('short'), mood: 'sass' }
  if (t.includes('Half a loop') || t.includes('not closed')) return { text: pick('half'), mood: 'help' }
  if (t.includes('bypass') || t.includes('Bypassed') || t.includes('jumping') || t.includes('Both lamp')) return { text: pick('bypass'), mood: 'sass' }
  if (t.includes('POPPED') || t.includes('OVERCURRENT')) return { text: pick('pop'), mood: 'sass' }
  if (t.includes('BACKWARDS')) return { text: pick('back'), mood: 'sass' }
  return { text: pick('fault'), mood: 'help' }
}
export const banterLines = {
  live: (n: number) => pools.live[n % pools.live.length],
  swap: (n: number) => pools.swap[n % pools.swap.length],
  win: (n: number) => pools.win[n % pools.win.length],
  fault: (n: number) => pools.fault[n % pools.fault.length],
}
