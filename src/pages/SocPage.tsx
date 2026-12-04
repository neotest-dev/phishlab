import { Activity, AlertTriangle, ArrowDownRight, CheckCircle2, Search, ShieldCheck } from 'lucide-react'
import { DomainCompare } from '../components/DomainCompare'
import { EventTimeline } from '../components/EventTimeline'
import { PageHeader, Tip, WaitNotice } from '../components/PageParts'
import { useSimulation } from '../features/simulation/store'
import { reached } from '../features/presenter/script'

export function SocPage() {
  const state = useSimulation((s) => s.state)
  const events = useSimulation((s) => s.events)
  const advance = useSimulation((s) => s.advance)

  const hasAlert = reached(state, 'ACCOUNT_COMPROMISED')
  const detected = reached(state, 'THREAT_DETECTED')
  const escalated = reached(state, 'INCIDENT_ESCALATED')

  const detect = () => advance('THREAT_DETECTED', 'Analista SOC', 'El SOC comparó los dominios y clasificó la actividad como phishing.', 'high')
  const escalate = () => advance('INCIDENT_ESCALATED', 'Analista SOC', 'Incidente PL-EDU-042 escalado al equipo de Incident Response.', 'critical')

  return <div className="stack">
    <PageHeader roleId="soc" title="Analista SOC: detecta y escala" goal="Tu objetivo: confirmar que la alerta es phishing y avisar al equipo de respuesta." />
    <WaitNotice roleId="soc" />

    <aside className="soc-explainer"><span><Activity size={23}/></span><div><b>¿Qué es un SOC?</b><p>SOC significa <strong>Centro de Operaciones de Seguridad</strong>. Es el equipo que vigila alertas, reúne evidencias, identifica amenazas y coordina la respuesta. En este ejercicio, tú comparas el dominio, confirmas el phishing y escalas el caso.</p></div></aside>

    <div className="two-col">
      <div className="stack">
        <section className="panel">
          <h2 className="panel-title"><span className="step-num">1</span> Alerta recibida</h2>
          {hasAlert
            ? <div className="alert-box"><AlertTriangle size={26} /><div><b>Inicio de sesión sospechoso</b><span>Cuenta usuario.demo@ugel04tse.test · evento asociado a <code>rnicrosoft.test</code></span></div><em className="sev">{escalated ? 'CRÍTICA' : detected ? 'ALTA' : 'MEDIA'}</em></div>
            : <div className="empty-note"><ShieldCheck size={22} /> Sin alertas por ahora. Aparecerá cuando la víctima inicie sesión en el portal falso.</div>}
        </section>

        <section className="panel">
          <h2 className="panel-title"><span className="step-num">2</span> Compara los dominios</h2>
          <DomainCompare />
          <Tip>El analista busca dominios que imitan a uno real. Aquí «rn» sustituye a «m»: es la prueba de que es phishing.</Tip>
        </section>

        <section className="panel">
          <h2 className="panel-title"><span className="step-num">3</span> Decide</h2>
          <div className="action-row">
            <button type="button" className={`btn btn-primary btn-xl ${detected ? 'btn-done' : ''}`} disabled={state !== 'ACCOUNT_COMPROMISED'} onClick={detect}>
              {detected ? <><CheckCircle2 size={22} /> Confirmado: es phishing</> : <><Search size={22} /> Confirmar: es phishing</>}
            </button>
            <button type="button" className={`btn btn-primary btn-xl ${escalated ? 'btn-done' : ''}`} disabled={state !== 'THREAT_DETECTED'} onClick={escalate}>
              {escalated ? <><CheckCircle2 size={22} /> Escalado a respuesta</> : <><ArrowDownRight size={22} /> Escalar al equipo de respuesta</>}
            </button>
          </div>
          {!hasAlert && <p className="hint">Los botones se activan cuando hay una alerta.</p>}
          {escalated && <p className="hint">Listo. Ahora el turno es del Expositor 4 (Respuesta).</p>}
        </section>
      </div>

      <section className="panel">
        <h2 className="panel-title">Registro de eventos</h2>
        <EventTimeline events={events} limit={8} />
      </section>
    </div>
  </div>
}
