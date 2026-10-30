export type MeterMode = 'voltage' | 'continuity'
export type DiagnosticNode = 'VCC' | 'FUSE' | 'TERM' | 'GND'
export type Port = 'D8' | 'D2' | '5V' | 'GND' | 'R1' | 'R2' | 'LED_A' | 'LED_K' | 'B1' | 'B2'

export interface Wire {
  a: Port
  b: Port
  color: string
}

export interface CodeAnswers {
  inputMode: string
  condition: string
  outputPin: string
  outputState: string
}

export const emptyCode: CodeAnswers = { inputMode: '', condition: '', outputPin: '', outputState: '' }

export function measureDiagnostic(mode: MeterMode, a: DiagnosticNode | null, b: DiagnosticNode | null, repaired: boolean): string {
  if (!a || !b) return '-- --'
  if (a === b) return mode === 'voltage' ? '0.00 V' : '0.0 Ω'
  const pair = [a, b].sort().join(':')
  if (mode === 'voltage') {
    if (pair === 'GND:VCC' || pair === 'FUSE:GND') return '5.02 V'
    if (pair === 'GND:TERM') return repaired ? '5.01 V' : '0.00 V'
    return '0.00 V'
  }
  if (pair === 'FUSE:VCC') return '0.2 Ω'
  if (pair === 'FUSE:TERM') return repaired ? '0.4 Ω' : 'OL'
  return 'OL'
}

export function diagnosticKey(a: DiagnosticNode, b: DiagnosticNode): string {
  return [a, b].sort().join(':')
}

class UnionFind {
  private parent = new Map<string, string>()
  find(x: string): string {
    if (!this.parent.has(x)) this.parent.set(x, x)
    const p = this.parent.get(x)!
    if (p !== x) this.parent.set(x, this.find(p))
    return this.parent.get(x)!
  }
  union(a: string, b: string) {
    const ra = this.find(a)
    const rb = this.find(b)
    if (ra !== rb) this.parent.set(ra, rb)
  }
}

function conductivePath(uf: UnionFind, start: Port, end: Port, includeLed: boolean, includeResistor: boolean): boolean {
  const seen = new Set<string>()
  const queue: Array<{ node: Port; resistor: boolean }> = [{ node: start, resistor: false }]
  while (queue.length) {
    const current = queue.shift()!
    const root = uf.find(current.node)
    const key = `${root}:${current.resistor}`
    if (seen.has(key)) continue
    seen.add(key)
    if (root === uf.find(end) && (!includeResistor || current.resistor)) return true
    const neighbours: Array<{ node: Port; resistor: boolean }> = []
    if (root === uf.find('R1') || root === uf.find('R2')) {
      const other = uf.find('R1') === root ? uf.find('R2') : uf.find('R1')
      if (other !== root) neighbours.push({ node: (other === uf.find('R1') ? 'R1' : 'R2') as Port, resistor: true })
    }
    if (includeLed && root === uf.find('LED_A')) neighbours.push({ node: 'LED_K', resistor: current.resistor })
    for (const n of neighbours) queue.push(n)
  }
  return false
}

/** A constrained, graph-based electrical model. It checks actual nets and component direction. */
export function analyzeCircuit(wires: Wire[]) {
  const uf = new UnionFind()
  const ports: Port[] = ['D8', 'D2', '5V', 'GND', 'R1', 'R2', 'LED_A', 'LED_K', 'B1', 'B2']
  ports.forEach(p => uf.find(p))
  wires.forEach(w => uf.union(w.a, w.b))

  const same = (a: Port, b: Port) => uf.find(a) === uf.find(b)
  const issues: string[] = []
  if (same('D8', 'GND')) issues.push('SHORT: D8 is connected straight to GND. Electricity can rush through with no component limiting it. Remove this direct connection.')
  if (same('5V', 'GND')) issues.push('SHORT: the 5 V and GND rails are connected. Remove this direct connection.')
  if (same('D2', '5V') && (same('B1', 'D2') || same('B2', 'D2')) && (same('B1', 'GND') || same('B2', 'GND'))) {
    issues.push('SHORT: pressing the button would connect 5 V straight to GND. Separate these two rails.')
  }

  const outputNet = same('D8', 'R1') || same('D8', 'R2')
  const resistorToAnode = (same('R1', 'LED_A') || same('R2', 'LED_A')) && !same('R1', 'R2')
  const cathodeGround = same('LED_K', 'GND')
  const reversed = (same('R1', 'LED_K') || same('R2', 'LED_K')) && same('LED_A', 'GND')
  const directLed = same('D8', 'LED_A') && cathodeGround && !outputNet
  const inputOneSide = (same('D2', 'B1') && same('B2', 'GND')) || (same('D2', 'B2') && same('B1', 'GND'))

  if (directLed) issues.push('OVERCURRENT: the LED has no 220 Ω resistor in its path. The resistor works like a narrow gate that keeps the current at a safe level.')
  if (reversed) issues.push('POLARITY: the LED is backwards. An LED is a one-way door for current; swap the A and K connections.')
  const wiringValid = issues.length === 0 && outputNet && resistorToAnode && cathodeGround && inputOneSide

  if (!issues.length && !wiringValid) {
    if (!outputNet || !resistorToAnode || !cathodeGround) issues.push('OPEN OUTPUT: the light path is incomplete. Trace D8 → resistor → LED A → LED K → GND. Every arrow is one connection in the loop.')
    if (!inputOneSide) issues.push('FLOATING INPUT: the button path is incomplete. Connect D2 through the button to GND, so pressing it has a clear electrical effect.')
  }

  return {
    wiringValid,
    issues,
    ledForward: outputNet && resistorToAnode && cathodeGround && !directLed,
    buttonPullsLow: inputOneSide && !same('D2', '5V'),
  }
}

export function isProgramCorrect(code: CodeAnswers): boolean {
  return code.inputMode === 'INPUT_PULLUP' && code.condition === 'LOW' && code.outputPin === '8' && code.outputState === 'HIGH'
}

export function simulatePressedCircuit(wires: Wire[], code: CodeAnswers, uploaded: boolean) {
  const circuit = analyzeCircuit(wires)
  if (circuit.issues.some(i => i.startsWith('SHORT') || i.startsWith('OVERCURRENT'))) {
    return { ledOn: false, success: false, message: circuit.issues[0], tone: 'fault' as const }
  }
  if (!circuit.wiringValid) {
    return { ledOn: false, success: false, message: circuit.issues[0] ?? 'The circuit is incomplete.', tone: 'fault' as const }
  }
  if (!uploaded) {
    return { ledOn: false, success: false, message: 'Electrical path is sound. The controller is blank, upload your guided program.', tone: 'info' as const }
  }
  if (!isProgramCorrect(code)) {
    let observation = 'Button pressed. The LED stays dark; the output logic is not responding.'
    if (code.condition === 'HIGH') observation = 'With the button pressed, D2 reads LOW. Your HIGH branch never runs.'
    else if (code.inputMode === 'OUTPUT') observation = 'D2 is configured as an output, so reading the button is invalid.'
    else if (code.inputMode === 'INPUT') observation = 'The input floats when released. Use the internal pull-up for a stable HIGH.'
    else if (code.outputPin === '2') observation = 'The program drives D2, but the LED is connected to D8.'
    else if (code.outputState === 'LOW') observation = 'D8 goes LOW on a press; both LED ends are effectively near ground.'
    return { ledOn: false, success: false, message: observation, tone: 'fault' as const }
  }
  return { ledOn: true, success: true, message: 'Success: pressing the button connects D2 to GND, so D2 reads LOW. Your code responds by making D8 HIGH. Current now flows through the resistor and LED, and the door relay turns on.', tone: 'success' as const }
}
