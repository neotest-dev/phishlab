import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './layouts/AppShell'
import { HomePage } from './pages/HomePage'
import { AttackerPage } from './pages/AttackerPage'
import { VictimPage } from './pages/VictimPage'
import { SocPage } from './pages/SocPage'
import { ResponsePage } from './pages/ResponsePage'
import { ClosingPage } from './pages/ClosingPage'
import { ScriptPage } from './pages/ScriptPage'
import './styles/lab.css'

function App() {
  return <BrowserRouter>
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="attacker" element={<AttackerPage />} />
        <Route path="victim" element={<VictimPage />} />
        <Route path="soc" element={<SocPage />} />
        <Route path="response" element={<ResponsePage />} />
        <Route path="cierre" element={<ClosingPage />} />
        <Route path="guion" element={<ScriptPage />} />
        <Route path="dashboard" element={<Navigate to="/cierre" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
}

export default App
