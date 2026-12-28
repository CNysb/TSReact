import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { Day4App } from './day-04/Day4App'
import './index.css'
import './day-04/day-04.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Day4App />
    </HashRouter>

  </StrictMode>,
)
