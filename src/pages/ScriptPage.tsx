import { Link } from 'react-router-dom'
import { Printer } from 'lucide-react'
import { getRole, SCRIPT } from '../features/presenter/script'

export function ScriptPage() {
  return <div className="stack">
    <section className="hero compact">
      <span className="eyebrow">PARA ENSAYAR · TODOS LOS EXPOSITORES</span>
      <h1>Guion completo de la exposición</h1>
      <p>Cada fila es un paso: quién actúa, en qué pantalla, qué clic dar y qué decir. Duración aproximada: 5 a 7 minutos.</p>
      <div className="hero-actions"><button type="button" className="btn btn-ghost" onClick={() => window.print()}><Printer size={16} /> Imprimir / guardar PDF</button></div>
    </section>

    <ol className="script-list">
      {SCRIPT.map((step, index) => {
        const role = getRole(step.roleId)
        return <li key={step.state} className={`script-step tone-${step.roleId}`}>
          <span className="script-num">{index + 1}</span>
          <div className="script-body">
            <small>EXPOSITOR {role.presenter} · {role.name.toUpperCase()} · pantalla <Link to={step.path}>{step.path === '/' ? 'Inicio' : role.name}</Link></small>
            <h3>{step.title}</h3>
            <p className="script-action"><b>Clic:</b> {step.action}</p>
            <ul>{step.say.map((line) => <li key={line}>{line}</li>)}</ul>
            {step.lesson && <p className="script-lesson">💡 Idea para el público: {step.lesson}</p>}
          </div>
        </li>
      })}
    </ol>
  </div>
}
