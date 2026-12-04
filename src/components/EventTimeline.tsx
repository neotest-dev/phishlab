import { Radio } from 'lucide-react'
import type { Actor, SimulationEvent } from '../features/simulation/types'

const ACTOR_TONE: Record<Actor, string> = {
  Sistema: 'system', 'Red Team': 'attacker', Usuario: 'victim', 'Analista SOC': 'soc', 'Incident Response': 'response',
}

const formatTime = (value: string) =>
  new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date(value))

export function EventTimeline({ events, limit }: { events: SimulationEvent[]; limit?: number }) {
  if (!events.length) {
    return <div className="timeline-empty"><Radio size={22} /><b>Aún no hay eventos</b><span>Cada acción de la demostración aparecerá aquí.</span></div>
  }
  const visible = limit ? events.slice(0, limit) : events
  return <ol className="timeline">
    {visible.map((event) => <li key={event.id} className={`timeline-item tone-${ACTOR_TONE[event.actor]}`}>
      <span className="timeline-dot" />
      <div>
        <span className="timeline-meta"><b>{event.actor}</b> · {formatTime(event.timestamp)}</span>
        <p>{event.description}</p>
      </div>
    </li>)}
  </ol>
}
