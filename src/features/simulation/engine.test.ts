import { describe, expect, it } from 'vitest'
import { initialSimulation, transition } from './engine'
import { STATE_ORDER } from './types'

describe('motor de simulación PhishLab', () => {
  it('rechaza saltos y transiciones fuera de orden', () => {
    const initial = initialSimulation()
    expect(transition(initial, 'EMAIL_SENT', 'Red Team', 'intento')).toBe(initial)
    const prepared = transition(initial, 'PREPARED', 'Sistema', 'preparado')
    expect(transition(prepared, 'LINK_VISITED', 'Usuario', 'salto')).toBe(prepared)
    expect(prepared.events).toHaveLength(1)
  })

  it('acepta el ciclo completo y registra todos los eventos con metadatos', () => {
    const actors = ['Sistema', 'Red Team', 'Red Team', 'Usuario', 'Usuario', 'Sistema', 'Analista SOC', 'Analista SOC', 'Incident Response', 'Incident Response'] as const
    const descriptions = STATE_ORDER.slice(1).map((state) => `Evento ${state}`)
    const result = STATE_ORDER.slice(1).reduce((current, state, index) =>
      transition(current, state, actors[index], descriptions[index], index > 5 ? 'high' : 'info', new Date('2026-12-03T12:00:00Z')),
    initialSimulation())
    expect(result.state).toBe('RECOVERED')
    expect(result.events).toHaveLength(9)
    expect(result.events[0]).toMatchObject({ actor: 'Incident Response', description: 'Evento RECOVERED', severity: 'high' })
    expect(result.events[0].id).toBeTruthy()
    expect(result.events[0].timestamp).toBe('2026-12-03T12:00:00.000Z')
  })

  it('solo permite reiniciar creando un estado inicial limpio', () => {
    expect(initialSimulation()).toMatchObject({ state: 'IDLE', events: [], mfaEnabled: false, reportGenerated: false })
  })
})
