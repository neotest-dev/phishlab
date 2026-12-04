import type { Actor, IncidentState, Severity, SimulationData, SimulationEvent } from './types'
import { STATE_ORDER } from './types'

export const initialSimulation = (): SimulationData => ({
  state: 'IDLE', events: [], scenario: 'Aviso de seguridad de cuenta',
  campaignRecipient: 'usuario.demo@ugel04tse.test',
  campaignSubject: 'Aviso de seguridad: actividad inusual detectada',
  campaignBody: 'Hola, usuario de demostración. Revisa el aviso en el portal educativo de prueba para continuar con el ejercicio de ciberseguridad.',
  selectedEmail: false,
  mfaEnabled: false, reportGenerated: false,
})

export function transition(
  data: SimulationData,
  next: IncidentState,
  actor: Actor,
  description: string,
  severity: Severity = 'info',
  now = new Date(),
): SimulationData {
  const currentIndex = STATE_ORDER.indexOf(data.state)
  const nextIndex = STATE_ORDER.indexOf(next)
  if (nextIndex !== currentIndex + 1) return data
  const event: SimulationEvent = {
    id: globalThis.crypto?.randomUUID?.() ?? `${now.getTime()}-${Math.random().toString(36).slice(2, 9)}`,
    timestamp: now.toISOString(), actor, description, severity,
  }
  return { ...data, state: next, events: [event, ...data.events] }
}
