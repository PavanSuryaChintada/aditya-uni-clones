import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './overrides.css'
import App from './App.jsx'
import { PhishingAwareness } from './components/PhishingAwareness.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PhishingAwareness
      officialUrl="https://adityatekkali.edu.in"
      siteLabel="AITAM Tekkali"
      theme="navy-gold"
    />
  </StrictMode>,
)
