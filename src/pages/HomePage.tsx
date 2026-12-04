import { Link } from 'react-router-dom'
import { ArrowRight, Crosshair, Inbox, Play, ShieldCheck, Activity } from 'lucide-react'
import { useSimulation } from '../features/simulation/store'
import { ROLES } from '../features/presenter/script'
import { useTurn } from '../hooks/useTurn'

const ROLE_ICONS = { attacker: Crosshair, victim: Inbox, soc: Activity, response: ShieldCheck }

export function HomePage() {
  const advance = useSimulation((s) => s.advance)
  const { state, step } = useTurn()
  const started = state !== 'IDLE'

  return <div className="stack">
    <section className="hero">
      <span className="eyebrow">LABORATORIO INTERACTIVO · ENTORNO SIMULADO</span>
      <h1>Cómo funciona un ataque de phishing<br /><em>y cómo se detiene</em></h1>
      <p>Cuatro personas, cuatro roles. Seguimos un solo correo falso desde que el atacante lo envía hasta que el equipo de respuesta recupera la cuenta.</p>
      {started
        ? <div className="hero-actions">
          <Link to={step.path} className="btn btn-primary btn-xl">Continuar la demostración <ArrowRight size={22} /></Link>
        </div>
        : <div className="hero-actions">
          <button type="button" className="btn btn-primary btn-xl" onClick={() => advance('PREPARED', 'Sistema', 'Laboratorio iniciado. Escenario educativo listo para preparar.', 'info')}>
            <Play size={22} fill="currentColor" /> Iniciar laboratorio
          </button>
          <span className="hint">Al pulsar, el turno pasa al Expositor 1 (Atacante).</span>
        </div>}
    </section>

    <section>
      <h2 className="section-title">¿Quién hace qué?</h2>
      <div className="role-grid">
        {ROLES.map((role) => {
          const Icon = ROLE_ICONS[role.id]
          return <Link to={role.path} key={role.id} className={`role-card tone-${role.id}`}>
            <span className="role-card-icon"><Icon size={26} /></span>
            <small>EXPOSITOR {role.presenter} · {role.team.toUpperCase()}</small>
            <h3>{role.name}</h3>
            <p>{role.goal}</p>
          </Link>
        })}
      </div>
    </section>

    <section className="panel checklist">
      <h2 className="section-title">Antes de exponer</h2>
      <ul>
        <li>Abran PhishLab en <b>una sola laptop conectada al proyector</b> (pantalla completa con F11).</li>
        <li>Cada expositor se turna para usar esa laptop cuando le toque, guiándose por la barra de turno de arriba.</li>
        <li>Si usan varias pestañas, que sean del <b>mismo navegador</b>: así se mantienen sincronizadas.</li>
        <li>¿Se equivocaron? Pulsen <b>«Reiniciar»</b> arriba a la derecha y empiecen de nuevo.</li>
        <li>Practiquen una vez leyendo el <Link to="/guion">guion completo</Link>.</li>
      </ul>
    </section>
  </div>
}
