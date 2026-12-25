import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { PhishingAwareness } from './components/PhishingAwareness.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PhishingAwareness
      officialUrl="https://techno.vision.adityatekkali.edu.in"
      siteLabel="Techno Vision 2K25"
      theme="navy-gold"
    />
  </StrictMode>,
)
