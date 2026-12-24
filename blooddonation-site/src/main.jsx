import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/style.css'
import './css/header.css'
import './css/footer.css'
import './css/scrollbar.css'
import './css/BloodShare.css'
import './css/teamPage.css'
import './css/overrides.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
