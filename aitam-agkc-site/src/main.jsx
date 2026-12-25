import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PhishingAwareness } from './components/PhishingAwareness.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PhishingAwareness
      officialUrl="https://agkc.adityatekkali.edu.in"
      siteLabel="AGKC Go Karting Championship"
      theme="navy-gold"
    />
  </StrictMode>,
)
