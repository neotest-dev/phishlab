import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock3 } from 'lucide-react'
import { getRole } from '../features/presenter/script'
import type { RoleId } from '../features/presenter/script'
import { useTurn } from '../hooks/useTurn'

export function PageHeader({ roleId, title, goal }: { roleId: RoleId; title: string; goal: string }) {
  const role = getRole(roleId)
  return <header className={`page-header tone-${roleId}`}>
    <span className="role-badge">EXPOSITOR {role.presenter} · {role.team.toUpperCase()}</span>
    <h1>{title}</h1>
    <p>{goal}</p>
  </header>
}

/** Shown when the user is on a role screen but the turn belongs to someone else. */
export function WaitNotice({ roleId }: { roleId: RoleId }) {
  const { step, finished, state, isMyTurn } = useTurn()
  if (isMyTurn(roleId) || finished) return null
  const owner = getRole(step.roleId)
  const mine = getRole(roleId)
  const alreadyPlayed = state !== 'IDLE' && mine.presenter < owner.presenter
  return <div className="wait-notice" role="status">
    <Clock3 size={22} />
    <div>
      <b>{alreadyPlayed ? 'Tu parte ya terminó.' : 'Todavía no es tu turno.'}</b>
      <span>{state === 'IDLE' ? 'Primero inicien el laboratorio desde «Inicio».' : `Ahora actúa el Expositor ${owner.presenter} (${owner.name}).`}</span>
    </div>
    <Link to={state === 'IDLE' ? '/' : owner.path} className="btn btn-ghost">Ir a esa pantalla <ArrowRight size={16} /></Link>
  </div>
}

export function Tip({ title = 'Punto clave para explicar', children }: { title?: string; children: ReactNode }) {
  return <aside className="tip"><b>{title}</b><p>{children}</p></aside>
}
