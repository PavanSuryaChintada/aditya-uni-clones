import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PhishingAwareness } from './components/PhishingAwareness.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PhishingAwareness
      officialUrl="https://roborace.adityatekkali.edu.in"
      siteLabel="AITAM Tech Robot Race 2025"
      theme="navy-gold"
    />
  </StrictMode>,
)
