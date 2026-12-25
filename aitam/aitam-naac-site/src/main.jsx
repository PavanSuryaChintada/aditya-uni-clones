import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PhishingAwareness } from './components/PhishingAwareness.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PhishingAwareness
      officialUrl="https://naac.adityatekkali.edu.in"
      siteLabel="AITAM NAAC 3rd Cycle Portal"
      theme="navy-gold"
    />
  </StrictMode>,
)
