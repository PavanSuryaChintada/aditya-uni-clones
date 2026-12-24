import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PhishingAwareness } from './components/PhishingAwareness.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PhishingAwareness
      officialUrl="https://digitalservices.adityauniversity.in"
      siteLabel="Digital Services Portal"
      theme="navy-gold"
    />
  </StrictMode>,
)
