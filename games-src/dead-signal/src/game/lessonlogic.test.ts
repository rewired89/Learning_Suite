import { describe, expect, it } from 'vitest'
import { evalBlink, evalLed, evalLoop, measureLab, readPin, wireTip } from './lessonlogic'

const w = (a: string, b: string) => ({ a, b })
describe('loop', () => {
  it('lights with a closed loop in either direction', () => {
    expect(evalLoop([w('BAT+', 'LAMP_A'), w('LAMP_B', 'BAT-')]).lit).toBe(true)
    expect(evalLoop([w('BAT+', 'LAMP_B'), w('LAMP_A', 'BAT-')]).lit).toBe(true)
  })
  it('explains short, half loop and bypass', () => {
    expect(evalLoop([w('BAT+', 'BAT-')]).title).toBe('SHORT CIRCUIT')
    expect(evalLoop([w('BAT+', 'LAMP_A')]).title).toBe('Half a loop')
    expect(evalLoop([w('BAT+', 'LAMP_A'), w('LAMP_A', 'LAMP_B')]).tone).toBe('fault')
  })
})
describe('led', () => {
  const good = [w('BAT+', 'R_1'), w('R_2', 'LED_A'), w('LED_K', 'BAT-')]
  it('accepts resistor before or after the LED', () => {
    expect(evalLed(good).lit).toBe(true)
    expect(evalLed([w('BAT+', 'LED_A'), w('LED_K', 'R_1'), w('R_2', 'BAT-')]).lit).toBe(true)
  })
  it('detects overcurrent, polarity and bypass', () => {
    expect(evalLed([w('BAT+', 'LED_A'), w('LED_K', 'BAT-')]).title).toContain('OVERCURRENT')
    expect(evalLed([w('BAT+', 'R_1'), w('R_2', 'LED_K'), w('LED_A', 'BAT-')]).title).toBe('LED BACKWARDS')
    expect(evalLed([...good, w('R_1', 'R_2')]).tone).toBe('fault')
  })
})
describe('meter lab', () => {
  it('reads the voltage budget', () => {
    expect(measureLab('voltage', 'P', 'N', true).reading).toBe('5.00 V')
    expect(measureLab('voltage', 'A', 'M', true).reading).toBe('3.00 V')
    expect(measureLab('voltage', 'M', 'K', true).reading).toBe('2.00 V')
    expect(measureLab('voltage', 'N', 'P', true).tag).toBe('swap')
  })
  it('enforces continuity rules', () => {
    expect(measureLab('continuity', 'P', 'A', true).tag).toBe('live')
    expect(measureLab('continuity', 'P', 'A', false).tag).toBe('wire')
    expect(measureLab('continuity', 'A', 'M', false).tag).toBe('resist')
    expect(measureLab('continuity', 'M', 'K', false).tag).toBe('diode')
  })
})
describe('blink and button', () => {
  it('accepts only the right program', () => {
    expect(evalBlink({ modePin: '8', mode: 'OUTPUT', writePin: '8', state: 'HIGH' }).lit).toBe(true)
    expect(evalBlink({ modePin: '8', mode: 'INPUT', writePin: '8', state: 'HIGH' }).lit).toBe(false)
    expect(evalBlink({ modePin: '2', mode: 'OUTPUT', writePin: '8', state: 'HIGH' }).title).toBe('Two different pins')
  })
  it('reads the button', () => {
    expect(readPin('INPUT_PULLUP', false, false).value).toBe('HIGH')
    expect(readPin('INPUT_PULLUP', true, false).value).toBe('LOW')
    expect(readPin('INPUT', false, true).stable).toBe(false)
  })
  it('gives wire tips', () => {
    expect(wireTip('GND', 'D8').tone).toBe('fault')
    expect(wireTip('R1', 'D8').tone).toBe('success')
  })
})

import { banterFor, flowPath } from './lessonlogic'
describe('flow and banter', () => {
  it('finds the current path in order', () => {
    const wires = [w('BAT+', 'R_1'), w('LED_K', 'BAT-'), w('R_2', 'LED_A')]
    const p = flowPath(wires, 'led')
    expect(p.map(s => s.i)).toEqual([0, 2, 1])
    expect(flowPath([w('LAMP_B', 'BAT+'), w('LAMP_A', 'BAT-')], 'lamp').length).toBe(2)
    expect(flowPath([w('BAT+', 'LAMP_A')], 'lamp')).toEqual([])
  })
  it('reverses direction when a wire is drawn backwards', () => {
    expect(flowPath([w('LAMP_A', 'BAT+'), w('BAT-', 'LAMP_B')], 'lamp')[0].rev).toBe(true)
  })
  it('picks a line for every verdict', () => {
    expect(banterFor({ lit: false, tone: 'fault', title: 'SHORT CIRCUIT', text: '' }, 0).text.length).toBeGreaterThan(5)
    expect(banterFor({ lit: true, tone: 'success', title: 'x', text: '' }, 1, 'lamp').mood).toBe('proud')
  })
})
