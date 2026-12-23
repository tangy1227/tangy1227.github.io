import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MusicSoftware from './pages/MusicSoftware.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MusicSoftware />
  </StrictMode>,
)
