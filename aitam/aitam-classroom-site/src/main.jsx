import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PhishingAwareness } from './components/PhishingAwareness.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PhishingAwareness
      officialUrl="https://classroom.adityatekkali.edu.in"
      siteLabel="AITAM Digital Room Management Portal"
      theme="navy-gold"
    />
  </StrictMode>,
)
