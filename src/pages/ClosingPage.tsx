import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Eye, KeyRound, ShieldCheck, Siren, Timer } from 'lucide-react'
import { EventTimeline } from '../components/EventTimeline'
import { useSimulation } from '../features/simulation/store'
import { ROLES } from '../features/presenter/script'

const TIPS = [
  { icon: Eye, title: 'Revisa el remitente', text: 'Compara letra por letra el dominio. «rn» no es «m».' },
  { icon: Timer, title: 'Desconfía de la urgencia', text: 'Quien te apura o amenaza quiere que no pienses.' },
  { icon: KeyRound, title: 'No escribas tu clave desde un correo', text: 'Entra siempre escribiendo la dirección oficial tú mismo.' },
  { icon: ShieldCheck, title: 'Activa MFA', text: 'Un segundo paso protege tu cuenta aunque roben tu clave.' },
  { icon: Siren, title: 'Reporta a tiempo', text: 'Avisar rápido al área de TI reduce el daño.' },
]

export function ClosingPage() {
  const events = useSimulation((s) => s.events)
  const state = useSimulation((s) => s.state)
  const recovered = state === 'RECOVERED'

  return <div className="stack">
    <section className="hero compact">
      <span className="eyebrow">CIERRE · TODOS LOS EXPOSITORES</span>
      <h1>5 claves para no caer en phishing</h1>
      <p>{recovered ? 'La simulación terminó con la cuenta recuperada. Repasen estas ideas con el público.' : 'Pueden repasar estas ideas en cualquier momento de la exposición.'}</p>
    </section>

    <div className="tips-grid">
      {TIPS.map(({ icon: Icon, title, text }, index) => <article key={title} className="tip-card">
        <span className="tip-num">{index + 1}</span><Icon size={28} /><h3>{title}</h3><p>{text}</p>
      </article>)}
    </div>

    <section className="panel">
      <h2 className="panel-title"><BadgeCheck size={22} /> Resumen de lo que vimos</h2>
      <ul className="recap">{ROLES.map((role) => <li key={role.id} className={`tone-${role.id}`}><b>{role.name}</b><span>{role.goal}</span></li>)}</ul>
      <h3 className="subtitle">Cronología completa</h3>
      <EventTimeline events={events} />
    </section>

    <div className="center"><Link to="/" className="btn btn-ghost btn-lg">Volver al inicio <ArrowRight size={18} /></Link></div>
  </div>
}
