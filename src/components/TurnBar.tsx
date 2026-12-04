import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Check, CheckCircle2, Eye, EyeOff, Hand, Mic } from 'lucide-react'
import { getRole, ROLES } from '../features/presenter/script'
import { usePresenterUi } from '../features/presenter/ui-store'
import { useTurn } from '../hooks/useTurn'

interface Stop {
  key: string
  label: string
  sub: string
  path: string
  done: boolean
  active: boolean
}

export function TurnBar() {
  const { state, step, stepNumber, totalSteps, finished, isDone, isMyTurn } = useTurn()
  const notesVisible = usePresenterUi((s) => s.notesVisible)
  const toggleNotes = usePresenterUi((s) => s.toggleNotes)
  const { pathname } = useLocation()
  const started = state !== 'IDLE'
  const role = getRole(step.roleId)

  const stops: Stop[] = [
    { key: 'home', label: 'Inicio', sub: 'Intro', path: '/', done: started, active: !started },
    ...ROLES.map((r) => ({
      key: r.id, label: r.name, sub: `Expositor ${r.presenter}`, path: r.path,
      done: isDone(r.id), active: isMyTurn(r.id),
    })),
    { key: 'closing', label: 'Cierre', sub: 'Todos', path: '/cierre', done: false, active: finished },
  ]

  const target = finished ? '/cierre' : step.path
  const onTarget = pathname === target

  return <section className="turnbar" aria-label="Guía del expositor">
    <ol className="stops">
      {stops.map((stop, index) => <li key={stop.key}>
        <Link to={stop.path} className={`stop ${stop.done ? 'is-done' : ''} ${stop.active ? 'is-active' : ''} ${pathname === stop.path ? 'is-here' : ''}`}>
          <span className="stop-dot">{stop.done ? <Check size={16} /> : index + 1}</span>
          <span className="stop-text"><b>{stop.label}</b><small>{stop.sub}</small></span>
        </Link>
      </li>)}
    </ol>

    <div className="turn-card">
      <div className="turn-main">
        <span className="turn-eyebrow">
          {finished ? 'DEMOSTRACIÓN COMPLETA' : `PASO ${stepNumber} DE ${totalSteps} · ${started ? `EXPOSITOR ${role.presenter} · ${role.name.toUpperCase()}` : 'ANTES DE EMPEZAR'}`}
        </span>
        <h2>{finished ? '¡Lo lograron! Pasen al cierre' : step.title}</h2>
        <p className="turn-action"><Hand size={20} /> <span><b>Qué hacer:</b> {finished ? 'Entren a «Cierre» y repasen las 5 claves para protegerse.' : step.action}</span></p>
        {notesVisible && !finished && <div className="turn-say">
          <span className="turn-say-title"><Mic size={16} /> Qué decir</span>
          <ul>{step.say.map((line) => <li key={line}>{line}</li>)}</ul>
        </div>}
      </div>
      <div className="turn-side">
        {onTarget
          ? <span className="here-badge"><CheckCircle2 size={18} /> Estás en la pantalla correcta</span>
          : <Link to={target} className="btn btn-primary btn-lg">{finished ? 'Ir al cierre' : `Ir a la pantalla de ${started ? role.name : 'inicio'}`} <ArrowRight size={18} /></Link>}
        <button type="button" className="btn btn-ghost" onClick={toggleNotes}>
          {notesVisible ? <EyeOff size={16} /> : <Eye size={16} />} {notesVisible ? 'Ocultar «Qué decir»' : 'Mostrar «Qué decir»'}
        </button>
      </div>
    </div>
  </section>
}
