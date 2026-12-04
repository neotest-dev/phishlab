import { Link, Outlet, useNavigate } from 'react-router-dom'
import { BookOpen, RefreshCw, Shield } from 'lucide-react'
import { TurnBar } from '../components/TurnBar'
import { useSimulation } from '../features/simulation/store'

export function AppShell() {
  const reset = useSimulation((s) => s.reset)
  const navigate = useNavigate()

  const handleReset = () => {
    if (!window.confirm('¿Reiniciar la demostración desde el principio?')) return
    reset()
    navigate('/')
  }

  return <div className="shell">
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-mark"><Shield size={22} /></span><b>phish<span>lab</span></b><small>Laboratorio de ciberseguridad · UGEL 04</small></Link>
      <nav className="topbar-actions">
        <Link to="/guion" className="btn btn-ghost"><BookOpen size={16} /> Guion completo</Link>
        <button type="button" className="btn btn-ghost" onClick={handleReset}><RefreshCw size={16} /> Reiniciar</button>
      </nav>
    </header>
    <TurnBar />
    <main className="page"><Outlet /></main>
    <footer className="footer">Simulación educativa · correos, dominios y cuentas ficticios · nada sale de este navegador</footer>
  </div>
}
