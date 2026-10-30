import { describe, expect, it } from 'vitest'
import { analyzeCircuit, emptyCode, isProgramCorrect, measureDiagnostic, simulatePressedCircuit } from './electronics'
import type { Wire } from './electronics'

const goodWires: Wire[] = [
  { a: 'D8', b: 'R1', color: '#000' },
  { a: 'R2', b: 'LED_A', color: '#000' },
  { a: 'LED_K', b: 'GND', color: '#000' },
  { a: 'D2', b: 'B1', color: '#000' },
  { a: 'B2', b: 'GND', color: '#000' },
]
const goodCode = { inputMode: 'INPUT_PULLUP', condition: 'LOW', outputPin: '8', outputState: 'HIGH' }

describe('diagnostic instrument', () => {
  it('measures supply and the open terminal feed consistently', () => {
    expect(measureDiagnostic('voltage', 'VCC', 'GND', false)).toBe('5.02 V')
    expect(measureDiagnostic('voltage', 'TERM', 'GND', false)).toBe('0.00 V')
    expect(measureDiagnostic('continuity', 'FUSE', 'TERM', false)).toBe('OL')
    expect(measureDiagnostic('continuity', 'FUSE', 'TERM', true)).toBe('0.4 Ω')
  })
})

describe('circuit graph', () => {
  it('accepts a series resistor, forward LED, and pull-to-ground button', () => {
    expect(analyzeCircuit(goodWires).wiringValid).toBe(true)
  })
  it('detects excessive current when the series resistor is absent', () => {
    const wires: Wire[] = [
      { a: 'D8', b: 'LED_A', color: '#000' }, { a: 'LED_K', b: 'GND', color: '#000' },
      { a: 'D2', b: 'B1', color: '#000' }, { a: 'B2', b: 'GND', color: '#000' },
    ]
    const result = analyzeCircuit(wires)
    expect(result.wiringValid).toBe(false)
    expect(result.issues.some(issue => issue.startsWith('OVERCURRENT'))).toBe(true)
  })
  it('detects reversed LED polarity', () => {
    const wires: Wire[] = [
      { a: 'D8', b: 'R1', color: '#000' }, { a: 'R2', b: 'LED_K', color: '#000' },
      { a: 'LED_A', b: 'GND', color: '#000' }, { a: 'D2', b: 'B1', color: '#000' }, { a: 'B2', b: 'GND', color: '#000' },
    ]
    expect(analyzeCircuit(wires).issues.some(issue => issue.startsWith('POLARITY'))).toBe(true)
  })
  it('detects a shorted digital output', () => {
    const wires: Wire[] = [...goodWires, { a: 'D8', b: 'GND', color: '#000' }]
    expect(analyzeCircuit(wires).issues.some(issue => issue.startsWith('SHORT'))).toBe(true)
  })
  it('rejects a floating button input', () => {
    expect(analyzeCircuit(goodWires.slice(0, 3)).issues.some(issue => issue.startsWith('FLOATING INPUT'))).toBe(true)
  })
})

describe('guided controller simulation', () => {
  it('requires upload and correct logic before lighting the LED', () => {
    expect(simulatePressedCircuit(goodWires, goodCode, false).ledOn).toBe(false)
    expect(simulatePressedCircuit(goodWires, goodCode, true).success).toBe(true)
    expect(simulatePressedCircuit(goodWires, { ...goodCode, condition: 'HIGH' }, true).success).toBe(false)
    expect(isProgramCorrect(emptyCode)).toBe(false)
  })
})
