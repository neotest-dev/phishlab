import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Activity, ArrowRight, CheckCircle2, Clock3, Send, ShieldAlert } from 'lucide-react'
import { DomainCompare } from '../components/DomainCompare'
import { PageHeader, Tip, WaitNotice } from '../components/PageParts'
import { useSimulation } from '../features/simulation/store'
import { PRACTICE_PASSWORD } from '../features/simulation/training'
import { reached } from '../features/presenter/script'

const SYNTHETIC_ADDRESS = /^[a-z0-9._%+-]+@(?:ugel04|ugel04tse)\.test$/

const parseRecipients = (value: string) => value.split(',').map((item) => item.trim().toLowerCase()).filter(Boolean)

export function AttackerPage() {
  const state = useSimulation((s) => s.state)
  const recipient = useSimulation((s) => s.campaignRecipient)
  const subject = useSimulation((s) => s.campaignSubject)
  const body = useSimulation((s) => s.campaignBody)
  const setField = useSimulation((s) => s.setCampaignField)
  const advance = useSimulation((s) => s.advance)
  const events = useSimulation((s) => s.events)
  const [showSession, setShowSession] = useState(false)

  const recipients = parseRecipients(recipient)
  const recipientsValid = recipients.length > 0 && recipients.every((address) => SYNTHETIC_ADDRESS.test(address))
  const canSend = state === 'PREPARED' && recipientsValid && subject.trim() !== '' && body.trim() !== ''
  const sent = reached(state, 'EMAIL_SENT')
  const compromised = reached(state, 'ACCOUNT_COMPROMISED')
  const accessEvent = events.find((event) => event.description.includes('inicio de sesión sintético'))

  const handleSend = (event: FormEvent) => {
    event.preventDefault()
    if (!canSend) return
    advance('EMAIL_SENT', 'Red Team', `Correo “${subject}” entregado a ${recipients.length} destinatario(s) en la bandeja del simulador.`, 'medium')
  }

  return <div className="stack">
    <PageHeader roleId="attacker" title="Atacante: prepara y envía el correo falso" goal="Tu objetivo: que la víctima crea que el correo es legítimo y haga clic." />
    <WaitNotice roleId="attacker" />

    <div className="two-col">
      <form className="panel" onSubmit={handleSend}>
        <h2 className="panel-title"><span className="step-num">1</span> Redacta el correo</h2>
        <div className="from-box">
          <small>REMITENTE (lo que verá la víctima)</small>
          <b>Soporte de cuenta &lt;soporte@<mark>rn</mark>icrosoft.test&gt;</b>
        </div>
        <label className="field">
          <span>Para (cuenta de prueba)</span>
          <input value={recipient} onChange={(e) => setField('campaignRecipient', e.target.value)} disabled={sent} placeholder="usuario.demo@ugel04tse.test" />
          {!recipientsValid && !sent && <em className="field-error">Usa direcciones de prueba terminadas en @ugel04.test o @ugel04tse.test.</em>}
        </label>
        <label className="field">
          <span>Asunto</span>
          <input value={subject} onChange={(e) => setField('campaignSubject', e.target.value)} disabled={sent} maxLength={120} />
        </label>
        <label className="field">
          <span>Mensaje</span>
          <textarea value={body} onChange={(e) => setField('campaignBody', e.target.value)} disabled={sent} rows={5} maxLength={1000} />
        </label>
        <p className="hint">Es una simulación: el correo solo llega a la bandeja falsa de PhishLab, nunca sale a internet.</p>
        {sent
          ? <div className="success-box"><CheckCircle2 size={22} /><div><b>Correo enviado</b><span>Ahora el turno pasa al Expositor 2 (Víctima).</span></div><Link to="/victim" className="btn btn-primary">Ir a Víctima <ArrowRight size={16} /></Link></div>
          : <button type="submit" className="btn btn-danger btn-xl" disabled={!canSend}><Send size={22} /> Enviar correo de prueba</button>}
        {!sent && state === 'IDLE' && <p className="hint">Primero inicien el laboratorio desde «Inicio».</p>}
      </form>

      <div className="stack">
        <section className="panel">
          <h2 className="panel-title"><span className="step-num">2</span> El truco del dominio</h2>
          <DomainCompare />
          <Tip>Mira el dominio con calma: «rn» (r + n) se parece mucho a «m». Esa pequeña diferencia es la que engaña a la víctima.</Tip>
        </section>

        {compromised && <section className="panel result-panel access-result">
          <h2 className="panel-title"><span className="step-num">3</span> Registro recibido por Red Team</h2>
          <div className="access-receipt"><span className="access-receipt-icon"><ShieldAlert size={23}/></span><div><b>Acceso de demostración observado</b><small>El portal activó un evento de prueba. No se transmitió ni almacenó ninguna contraseña.</small></div></div>
          <button type="button" className="btn btn-ghost" onClick={() => setShowSession(!showSession)}><Activity size={17} /> {showSession ? 'Ocultar registro' : 'Ver registro de acceso'}</button>
          {showSession && <div className="access-log"><div><small>CUENTA SINTÉTICA</small><b>usuario.demo@ugel04tse.test</b></div><div><small>ORIGEN DE PRUEBA</small><b>rnicrosoft.test · entorno PhishLab</b></div><div><small>RESULTADO</small><b className="access-log-ok"><CheckCircle2 size={15}/> Evento de sesión simulado</b></div><div><small>HORA DEL EVENTO</small><b><Clock3 size={14}/> {accessEvent ? new Date(accessEvent.timestamp).toLocaleTimeString('es-PE') : 'Ahora'}</b></div><div className="training-secret"><small>CLAVE PÚBLICA DE LA PRÁCTICA</small><b>{PRACTICE_PASSWORD}</b><span>Clave fija, conocida por el equipo y exclusiva del ejercicio; el campo no se guarda.</span></div><p>Registro didáctico: representa la alerta que el SOC puede investigar. La clave mostrada está predefinida para la demostración y no se obtiene del campo.</p></div>}
        </section>}
      </div>
    </div>
  </div>
}
