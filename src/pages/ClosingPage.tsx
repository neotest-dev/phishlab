import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, CheckCircle2, CircleDashed, Eye, KeyRound, ShieldCheck, Siren, Timer } from 'lucide-react'
import { EventTimeline } from '../components/EventTimeline'
import { useSimulation } from '../features/simulation/store'
import { reached, ROLES } from '../features/presenter/script'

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
  const resultRows = [
    { title: 'Reconocer el engaño', evidence: 'Señales en remitente, dominio, urgencia y enlace.', learning: 'Revisar el dominio completo antes de confiar o hacer clic.', done: reached(state, 'EMAIL_OPENED') },
    { title: 'Evitar enlaces sospechosos', evidence: 'La víctima llegó al portal desde el correo.', learning: 'Acceder a los servicios desde una dirección conocida y reportar mensajes dudosos.', done: reached(state, 'LINK_VISITED') },
    { title: 'Proteger las credenciales', evidence: 'Se usó la clave fija de práctica; la entrada se descarta.', learning: 'No reutilizar contraseñas ni escribirlas en páginas abiertas desde un correo.', done: reached(state, 'ACCOUNT_COMPROMISED') },
    { title: 'Detectar y escalar', evidence: 'El SOC comparó dominios y clasificó la alerta.', learning: 'Correlacionar eventos y escalar evidencia al equipo responsable.', done: reached(state, 'INCIDENT_ESCALATED') },
    { title: 'Contener y recuperar', evidence: 'Dominio bloqueado, sesiones cerradas y cuenta de prueba recuperada.', learning: 'Contener primero, restablecer la cuenta y activar MFA.', done: recovered },
  ]
  const completedResults = resultRows.filter((row) => row.done).length

  return <div className="stack">
    <section className="hero compact">
      <span className="eyebrow">CIERRE · TODOS LOS EXPOSITORES</span>
      <h1>5 claves para no caer en phishing</h1>
      <p>{recovered ? 'La simulación terminó con la cuenta recuperada. Repasen estas ideas con el público.' : 'Pueden repasar estas ideas en cualquier momento de la exposición.'}</p>
    </section>

    <section className="panel results-panel" aria-labelledby="results-title">
      <div className="results-heading"><div><span className="eyebrow">EVALUACIÓN DEL EJERCICIO · NO CALIFICATIVA</span><h2 id="results-title">Resultados y aprendizajes</h2><p>Qué ocurrió en la simulación y qué práctica de seguridad demuestra cada etapa.</p></div><div className="results-progress"><b>{completedResults}/{resultRows.length}</b><span>hitos completados</span></div></div>
      <div className="results-table-wrap"><table className="results-table"><thead><tr><th>Etapa</th><th>Evidencia observada</th><th>Aprendizaje de ciberseguridad</th><th>Resultado</th></tr></thead><tbody>{resultRows.map((row) => <tr key={row.title}><th scope="row">{row.title}</th><td>{row.evidence}</td><td>{row.learning}</td><td><span className={`result-status ${row.done ? 'is-done' : ''}`}>{row.done ? <CheckCircle2 size={15}/> : <CircleDashed size={15}/>} {row.done ? 'Completado' : 'Pendiente'}</span></td></tr>)}</tbody></table></div>
      <div className="results-takeaway"><ShieldCheck size={18}/><p><b>Conclusión:</b> la defensa funciona en equipo. El usuario verifica y reporta; el SOC identifica y escala; Respuesta contiene, recupera y documenta.</p></div>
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
