import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './live.css'
import './overrides.css'
import App from './App.jsx'
import { PhishingAwareness } from './components/PhishingAwareness.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PhishingAwareness
      officialUrl="https://hackathon.adityauniversity.in"
      siteLabel="HackWithAditya"
      theme="navy-gold"
    />
  </StrictMode>,
)
