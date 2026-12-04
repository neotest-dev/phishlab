import { useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, Eye, EyeOff, Inbox, LockKeyhole, MousePointerClick, ShieldAlert, ShieldCheck } from 'lucide-react'
import { PageHeader, Tip, WaitNotice } from '../components/PageParts'
import { useSimulation } from '../features/simulation/store'
import { PRACTICE_PASSWORD } from '../features/simulation/training'
import { reached } from '../features/presenter/script'

const DECOY_MAILS = [
  { from: 'Mesa de ayuda', subject: 'Material de capacitación disponible', time: '08:32' },
  { from: 'Dirección académica', subject: 'Agenda de coordinación semanal', time: 'Ayer' },
]

export function VictimPage() {
  const [password, setPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const state = useSimulation((s) => s.state)
  const subject = useSimulation((s) => s.campaignSubject)
  const body = useSimulation((s) => s.campaignBody)
  const selected = useSimulation((s) => s.selectedEmail)
  const setSelected = useSimulation((s) => s.setSelectedEmail)
  const advance = useSimulation((s) => s.advance)

  const delivered = reached(state, 'EMAIL_SENT')
  const atPortal = reached(state, 'LINK_VISITED')
  const compromised = reached(state, 'ACCOUNT_COMPROMISED')
  const protectedAccount = reached(state, 'CONTAINED')

  const openEmail = () => {
    setSelected(true)
    if (state === 'EMAIL_SENT') advance('EMAIL_OPENED', 'Usuario', 'El usuario abrió el aviso de seguridad falso.', 'low')
  }
  const clickLink = () => advance('LINK_VISITED', 'Usuario', 'El usuario hizo clic en el enlace y llegó al portal falso.', 'medium')
  const submitLogin = () => {
    if (password !== PRACTICE_PASSWORD) return
    setPassword('')
    setPasswordVisible(false)
    advance('ACCOUNT_COMPROMISED', 'Sistema', 'Se registró el envío de la clave de práctica en la simulación; el valor fue descartado localmente.', 'high')
  }

  return <div className="stack">
    <PageHeader roleId="victim" title="Víctima: tu bandeja de entrada" goal="Tu objetivo: actuar como lo haría un usuario con prisa. Después, el público verá qué señales se pasaron por alto." />
    <WaitNotice roleId="victim" />

    {atPortal ? <div className="two-col">
      <section className="panel portal">
        <div className="portal-head"><span className="portal-logo">U04</span><div><b>Portal de seguridad UGEL 04</b><small>Página falsa · datos de prueba</small></div></div>
        <h2>Iniciar sesión</h2>
        <label className="field"><span>Usuario de prueba</span><input readOnly value="usuario.demo@ugel04tse.test" /></label>
        <label className="field"><span>Contraseña</span><div className="password-input-wrap"><input type={passwordVisible ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="off" spellCheck={false} disabled={compromised} aria-label="Clave de práctica"/><button type="button" className="password-visibility" onClick={() => setPasswordVisible(!passwordVisible)} disabled={compromised} aria-label={passwordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'} aria-pressed={passwordVisible}>{passwordVisible ? <EyeOff size={21}/> : <Eye size={21}/>}</button></div></label>
        {compromised && <div className="error-box"><AlertTriangle size={20} /><div><b>Error de acceso</b></div></div>}
        <button type="button" className="btn btn-primary btn-xl" disabled={compromised || password !== PRACTICE_PASSWORD} onClick={submitLogin}><LockKeyhole size={22} /> {compromised ? 'Acceso de prueba registrado' : 'Iniciar sesión'}</button>
        {!compromised && <p className="hint">Clave para la actuación: <code>phishlab-demo</code>. Se verifica localmente y se descarta; no uses una contraseña personal.</p>}
      </section>
      <div className="stack">
        <section className="panel">
          <h2 className="panel-title"><ShieldAlert size={22} /> ¿Qué pasó aquí?</h2>
          <ol className="plain-list">
            <li>Hiciste clic en un enlace de un correo falso.</li>
            <li>Llegaste a una página que imita al portal real.</li>
            <li>En un ataque real podrían robar la clave; esta simulación no la recopila.</li>
          </ol>
          <Tip>La página puede verse idéntica. Lo único confiable es la dirección real del sitio, no el diseño.</Tip>
        </section>
        {protectedAccount && <div className="success-box"><ShieldCheck size={22} /><div><b>Tu cuenta ya está protegida</b><span>El equipo de respuesta bloqueó el dominio falso y cerró las sesiones.</span></div></div>}
      </div>
    </div> : selected && delivered ? <div className="two-col">
      <article className="panel mail-open">
        <button type="button" className="btn btn-ghost" onClick={() => setSelected(false)}><ArrowLeft size={16} /> Volver a la bandeja</button>
        <h2>{subject}</h2>
        <div className="mail-from">
          <span className="avatar">S</span>
          <div><b>Soporte de cuenta</b><small>soporte@<mark>rn</mark>icrosoft.test <i className="flag">1</i></small></div>
        </div>
        <div className="mail-body">
          <p>{body}</p>
          <p><mark className="soft">Tu cuenta será suspendida hoy si no actúas.</mark> <i className="flag">2</i></p>
          <button type="button" className="btn btn-primary btn-xl" onClick={clickLink} disabled={state !== 'EMAIL_OPENED'}><MousePointerClick size={22} /> Abrir portal de seguridad</button>
          <small className="link-url">Destino del enlace: https://portal-<mark>rn</mark>icrosoft.test/login <i className="flag">3</i></small>
        </div>
      </article>
      <section className="panel">
        <h2 className="panel-title"><AlertTriangle size={22} /> Señales de alerta</h2>
        <ol className="flag-list">
          <li><i className="flag">1</i><div><b>Remitente falso</b><span>El dominio es «rnicrosoft», no «microsoft».</span></div></li>
          <li><i className="flag">2</i><div><b>Urgencia y amenaza</b><span>Te presionan para que no pienses.</span></div></li>
          <li><i className="flag">3</i><div><b>Enlace sospechoso</b><span>Apunta al mismo dominio falso.</span></div></li>
        </ol>
        <Tip>Pausa de 10 segundos: revisa el remitente y pasa el cursor sobre el enlace antes de hacer clic.</Tip>
      </section>
    </div> : <section className="panel inbox">
      <h2 className="panel-title"><Inbox size={22} /> Bandeja de entrada <small>usuario.demo@ugel04tse.test</small></h2>
      <ul className="mail-list">
        {delivered && <li><button type="button" className="mail-row is-new" onClick={openEmail}>
          <span className="avatar is-alert">S</span>
          <span className="mail-row-text"><b>Soporte de cuenta <i className="new-pill">NUEVO</i></b><span>{subject}</span></span>
          <small>Ahora</small>
        </button></li>}
        {DECOY_MAILS.map((mail) => <li key={mail.subject}><div className="mail-row">
          <span className="avatar">{mail.from[0]}</span>
          <span className="mail-row-text"><b>{mail.from}</b><span>{mail.subject}</span></span>
          <small>{mail.time}</small>
        </div></li>)}
      </ul>
      {!delivered && <p className="empty-note"><Inbox size={20} /> Aún no llega ningún correo sospechoso. Esperen a que el Atacante lo envíe.</p>}
      {delivered && <p className="hint pointing"><ArrowRight size={16} /> Haz clic en el correo marcado como NUEVO.</p>}
    </section>}
  </div>
}
