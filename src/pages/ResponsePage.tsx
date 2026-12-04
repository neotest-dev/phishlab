import { ArrowRight, Check, FileText, Fingerprint, LockKeyhole, RefreshCw, Shield, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader, Tip, WaitNotice } from '../components/PageParts'
import { useSimulation } from '../features/simulation/store'
import { reached } from '../features/presenter/script'

export function ResponsePage() {
  const state = useSimulation((s) => s.state)
  const events = useSimulation((s) => s.events)
  const mfa = useSimulation((s) => s.mfaEnabled)
  const setMfa = useSimulation((s) => s.setMfaEnabled)
  const reportGenerated = useSimulation((s) => s.reportGenerated)
  const setReportGenerated = useSimulation((s) => s.setReportGenerated)
  const advance = useSimulation((s) => s.advance)

  const escalated = reached(state, 'INCIDENT_ESCALATED')
  const contained = reached(state, 'CONTAINED')
  const recovered = state === 'RECOVERED'

  const contain = () => advance('CONTAINED', 'Incident Response', 'Dominio falso bloqueado y sesiones de demostración cerradas.', 'high')
  const recover = () => {
    setMfa(true)
    advance('RECOVERED', 'Incident Response', 'Cuenta de prueba restablecida y MFA activado.', 'info')
  }

  const actions = [
    { label: 'Bloquear el dominio falso', detail: 'rnicrosoft.test queda bloqueado', icon: LockKeyhole, done: contained },
    { label: 'Cerrar las sesiones abiertas', detail: 'El atacante pierde el acceso', icon: RefreshCw, done: contained },
    { label: 'Restablecer la cuenta', detail: 'Se crea una clave nueva para el usuario', icon: UserRound, done: recovered },
    { label: 'Activar MFA', detail: 'Un segundo paso protege la cuenta', icon: Fingerprint, done: mfa },
  ]

  return <div className="stack">
    <PageHeader roleId="response" title="Respuesta: contén y recupera" goal="Tu objetivo: detener el ataque, devolver la cuenta a su dueño y dejar todo documentado." />
    <WaitNotice roleId="response" />

    <div className="two-col">
      <section className="panel">
        <h2 className="panel-title"><Shield size={22} /> Plan de respuesta</h2>
        {!escalated && <p className="empty-note">Aún no hay incidente. El SOC lo enviará cuando termine su análisis.</p>}
        <ul className="checklist-big">
          {actions.map((action) => <li key={action.label} className={action.done ? 'is-done' : ''}>
            <span className="check">{action.done ? <Check size={18} /> : <action.icon size={18} />}</span>
            <div><b>{action.label}</b><span>{action.detail}</span></div>
            <em>{action.done ? 'LISTO' : 'PENDIENTE'}</em>
          </li>)}
        </ul>
      </section>

      <section className="panel">
        <h2 className="panel-title">Acciones</h2>
        <div className="action-col">
          <button type="button" className={`btn btn-primary btn-xl ${contained ? 'btn-done' : ''}`} disabled={state !== 'INCIDENT_ESCALATED'} onClick={contain}>
            <span className="step-num inverse">1</span> {contained ? 'Amenaza contenida' : 'Contener la amenaza'}
          </button>
          <button type="button" className={`btn btn-primary btn-xl ${recovered ? 'btn-done' : ''}`} disabled={state !== 'CONTAINED'} onClick={recover}>
            <span className="step-num inverse">2</span> {recovered ? 'Cuenta recuperada' : 'Recuperar la cuenta'}
          </button>
          <button type="button" className={`btn btn-primary btn-xl ${reportGenerated ? 'btn-done' : ''}`} disabled={!recovered || reportGenerated} onClick={() => setReportGenerated(true)}>
            <span className="step-num inverse">3</span> <FileText size={20} /> {reportGenerated ? 'Informe generado' : 'Generar informe'}
          </button>
        </div>
        <Tip>Orden clave: primero contener (frenar el daño), después recuperar (volver a la normalidad).</Tip>
      </section>
    </div>

    {reportGenerated && <section className="panel report">
      <h2 className="panel-title"><FileText size={22} /> Informe del incidente PL-EDU-042</h2>
      <p>Un correo de prueba con un dominio de apariencia similar llevó a un evento de acceso sintético. No se recopilaron credenciales. El SOC detectó y escaló la alerta; Incident Response bloqueó el dominio de demostración, cerró sesiones de prueba, restableció la cuenta y activó MFA.</p>
      <div className="report-stats"><span><b>{events.length}</b> eventos</span><span><b>Alta</b> severidad</span><span><b>Resuelto</b> estado final</span></div>
      <Link to="/cierre" className="btn btn-primary btn-xl">Ir al cierre <ArrowRight size={22} /></Link>
    </section>}
  </div>
}
