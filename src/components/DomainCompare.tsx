import { AlertTriangle, CheckCircle2 } from 'lucide-react'

/** Side-by-side comparison of the legitimate fictional domain and its look-alike. */
export function DomainCompare() {
  return <div className="domain-compare">
    <div className="domain-card is-good">
      <small>DOMINIO REAL (ficticio)</small>
      <b>microsoft.test</b>
      <span><CheckCircle2 size={16} /> Escrito con «m»</span>
    </div>
    <div className="domain-card is-bad">
      <small>DOMINIO FALSO (ficticio)</small>
      <b><mark>rn</mark>icrosoft.test</b>
      <span><AlertTriangle size={16} /> «r» + «n» imitan una «m»</span>
    </div>
  </div>
}
