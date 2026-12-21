import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { FleetDashboard } from './pages/FleetDashboard.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FleetDashboard />
  </StrictMode>,
)
