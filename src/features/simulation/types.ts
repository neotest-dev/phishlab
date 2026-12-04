export type IncidentState =
  | 'IDLE'
  | 'PREPARED'
  | 'EMAIL_SENT'
  | 'EMAIL_OPENED'
  | 'LINK_VISITED'
  | 'ACCOUNT_COMPROMISED'
  | 'THREAT_DETECTED'
  | 'INCIDENT_ESCALATED'
  | 'CONTAINED'
  | 'RECOVERED'

export type Severity = 'info' | 'low' | 'medium' | 'high' | 'critical'
export type Actor = 'Sistema' | 'Red Team' | 'Usuario' | 'Analista SOC' | 'Incident Response'

export interface SimulationEvent {
  id: string
  timestamp: string
  actor: Actor
  description: string
  severity: Severity
}

export interface SimulationData {
  state: IncidentState
  events: SimulationEvent[]
  scenario: string
  campaignRecipient: string
  campaignSubject: string
  campaignBody: string
  selectedEmail: boolean
  mfaEnabled: boolean
  reportGenerated: boolean
}

export const STATE_LABELS: Record<IncidentState, string> = {
  IDLE: 'En espera', PREPARED: 'Escenario preparado', EMAIL_SENT: 'Notificación entregada',
  EMAIL_OPENED: 'Notificación abierta', LINK_VISITED: 'Enlace visitado',
  ACCOUNT_COMPROMISED: 'Compromiso simulado', THREAT_DETECTED: 'Amenaza detectada',
  INCIDENT_ESCALATED: 'Incidente escalado', CONTAINED: 'Amenaza contenida', RECOVERED: 'Entorno recuperado',
}

export const STATE_ORDER: IncidentState[] = [
  'IDLE', 'PREPARED', 'EMAIL_SENT', 'EMAIL_OPENED', 'LINK_VISITED',
  'ACCOUNT_COMPROMISED', 'THREAT_DETECTED', 'INCIDENT_ESCALATED', 'CONTAINED', 'RECOVERED',
]
