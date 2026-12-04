import type { IncidentState } from '../simulation/types'
import { STATE_ORDER } from '../simulation/types'

export type RoleId = 'attacker' | 'victim' | 'soc' | 'response'

export interface RoleInfo {
  id: RoleId
  presenter: number
  name: string
  team: string
  path: string
  goal: string
}

export interface ScriptStep {
  state: IncidentState
  roleId: RoleId
  path: string
  title: string
  action: string
  say: string[]
  lesson?: string
}

export const ROLES: RoleInfo[] = [
  { id: 'attacker', presenter: 1, name: 'Atacante', team: 'Red Team', path: '/attacker', goal: 'Envía el correo falso a la víctima.' },
  { id: 'victim', presenter: 2, name: 'Víctima', team: 'Usuario', path: '/victim', goal: 'Abre el correo, hace clic y cae en la trampa.' },
  { id: 'soc', presenter: 3, name: 'Analista SOC', team: 'Blue Team', path: '/soc', goal: 'Detecta que es phishing y avisa al equipo.' },
  { id: 'response', presenter: 4, name: 'Respuesta', team: 'Incident Response', path: '/response', goal: 'Contiene el ataque y recupera la cuenta.' },
]

export const getRole = (id: RoleId): RoleInfo => ROLES.find((role) => role.id === id) ?? ROLES[0]

/** One entry per state: describes what must happen NEXT while the simulation sits in that state. */
export const SCRIPT: ScriptStep[] = [
  {
    state: 'IDLE', roleId: 'attacker', path: '/',
    title: 'Presenten el laboratorio',
    action: 'Pulsa el botón «Iniciar laboratorio».',
    say: [
      'Somos cuatro expositores y cada uno interpreta un rol dentro de un ataque de phishing.',
      'Todo es una simulación: correos, dominios y cuentas son ficticios y nada sale de este navegador.',
      'Veremos el ciclo completo: el ataque, la detección y la recuperación.',
    ],
  },
  {
    state: 'PREPARED', roleId: 'attacker', path: '/attacker',
    title: 'Atacante: envía el correo falso',
    action: 'Revisa el mensaje y pulsa «Enviar correo de prueba».',
    say: [
      'En esta práctica observamos un dominio de ejemplo parecido al de Microsoft.',
      'Fíjense en «rnicrosoft»: una «r» y una «n» juntas parecen una «m».',
      'Preparo un mensaje urgente para mostrar cómo la presión puede llevar a hacer clic.',
    ],
    lesson: 'El atacante copia nombres conocidos y juega con la urgencia.',
  },
  {
    state: 'EMAIL_SENT', roleId: 'victim', path: '/victim',
    title: 'Víctima: abre el correo nuevo',
    action: 'Haz clic en el correo resaltado de la bandeja de entrada.',
    say: [
      'Soy un usuario normal revisando mi bandeja de entrada.',
      'Llegó un aviso de seguridad. Parece oficial y pide actuar rápido.',
    ],
  },
  {
    state: 'EMAIL_OPENED', roleId: 'victim', path: '/victim',
    title: 'Víctima: observa y hace clic en el enlace',
    action: 'Señala las alertas marcadas y luego pulsa «Abrir portal de seguridad».',
    say: [
      'Antes de hacer clic hay tres señales: el remitente, la urgencia y el enlace.',
      'Una persona atenta se detendría aquí. Yo tengo prisa y haré clic.',
    ],
    lesson: 'Revisar el dominio del remitente evita la mayoría de los ataques.',
  },
  {
    state: 'LINK_VISITED', roleId: 'victim', path: '/victim',
    title: 'Víctima: inicia sesión en el portal falso',
    action: 'Pulsa «Iniciar sesión». Los datos de prueba ya están cargados.',
    say: [
      'El portal imita una página de acceso, pero está identificado como demostración.',
      'Uso los datos de prueba precargados. La página muestra un error simulado y el laboratorio registra un evento, no mis credenciales.',
    ],
    lesson: 'Nunca escribas tu clave si llegaste desde un enlace de un correo.',
  },
  {
    state: 'ACCOUNT_COMPROMISED', roleId: 'soc', path: '/soc',
    title: 'Analista SOC: detecta la amenaza',
    action: 'Compara los dominios y pulsa «Confirmar: es phishing».',
    say: [
      'Soy el analista SOC: vigilo alertas y eventos de seguridad.',
      'Veo un evento de acceso sintético asociado a un dominio de apariencia similar.',
      'Comparo ambos dominios y confirmo que es phishing.',
    ],
    lesson: 'Detectar rápido reduce el daño.',
  },
  {
    state: 'THREAT_DETECTED', roleId: 'soc', path: '/soc',
    title: 'Analista SOC: avisa al equipo de respuesta',
    action: 'Pulsa «Escalar al equipo de respuesta».',
    say: [
      'Clasifico la severidad como alta.',
      'Paso el caso, con toda la evidencia, al equipo de Incident Response.',
    ],
  },
  {
    state: 'INCIDENT_ESCALATED', roleId: 'response', path: '/response',
    title: 'Respuesta: detén el ataque',
    action: 'Pulsa «Contener la amenaza».',
    say: [
      'Recibimos el caso. Primero hay que detener el daño.',
      'Bloqueamos el dominio falso y cerramos todas las sesiones abiertas.',
    ],
  },
  {
    state: 'CONTAINED', roleId: 'response', path: '/response',
    title: 'Respuesta: recupera la cuenta',
    action: 'Pulsa «Recuperar la cuenta».',
    say: [
      'La amenaza está contenida. Ahora restablecemos la cuenta afectada.',
      'Activamos MFA: un segundo paso que protege aunque roben la clave.',
    ],
    lesson: 'La verificación en dos pasos (MFA) es la mejor defensa extra.',
  },
  {
    state: 'RECOVERED', roleId: 'response', path: '/response',
    title: 'Cierre: genera el informe',
    action: 'Pulsa «Generar informe» y después «Ir al cierre».',
    say: [
      'El incidente quedó resuelto y documentado: documentar permite aprender.',
      'Pasamos al cierre para repasar cómo protegerse.',
    ],
  },
]

export const TOTAL_STEPS = SCRIPT.length

export const getStep = (state: IncidentState): ScriptStep =>
  SCRIPT[STATE_ORDER.indexOf(state)] ?? SCRIPT[0]

export const getStepNumber = (state: IncidentState): number => STATE_ORDER.indexOf(state) + 1

/**
 * Roles that already finished their part. Before the lab starts nobody is done;
 * after the report is generated everybody is.
 */
export function getDoneRoles(state: IncidentState, reportGenerated: boolean): RoleId[] {
  if (reportGenerated) return ROLES.map((role) => role.id)
  if (state === 'IDLE') return []
  const activeIndex = ROLES.findIndex((role) => role.id === getStep(state).roleId)
  return ROLES.slice(0, Math.max(activeIndex, 0)).map((role) => role.id)
}

export const STATE_RANK = (state: IncidentState): number => STATE_ORDER.indexOf(state)
export const reached = (current: IncidentState, target: IncidentState): boolean =>
  STATE_RANK(current) >= STATE_RANK(target)
