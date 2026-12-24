import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { EventPage } from './pages/EventPage'
import { RulesPage } from './pages/RulesPage'
import { AdvisoryPage } from './pages/AdvisoryPage'
import { VideosPage } from './pages/VideosPage'
import { ShortlistedPage } from './pages/ShortlistedPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { RoleLoginPage } from './pages/RoleLoginPage'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])
  return null
}

function PublicLayout({ children }) {
  return (
    <div className="min-h-screen bg-paper text-ink-950">
      <Navbar />
      {children}
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout>
              <HomePage />
            </PublicLayout>
          }
        />
        <Route
          path="/event"
          element={
            <PublicLayout>
              <EventPage />
            </PublicLayout>
          }
        />
        <Route
          path="/rules"
          element={
            <PublicLayout>
              <RulesPage />
            </PublicLayout>
          }
        />
        <Route
          path="/advisory"
          element={
            <PublicLayout>
              <AdvisoryPage />
            </PublicLayout>
          }
        />
        <Route
          path="/videos"
          element={
            <PublicLayout>
              <VideosPage />
            </PublicLayout>
          }
        />
        <Route
          path="/shortlisted"
          element={
            <PublicLayout>
              <ShortlistedPage />
            </PublicLayout>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/set-password"
          element={
            <RoleLoginPage
              eyebrow="Password setup"
              title="Set your"
              accent="password."
              subtitle="First time signing in or forgot your password? Verify via your official HackWithAditya email."
              officialPath="/set-password"
            />
          }
        />
        <Route
          path="/admin"
          element={
            <RoleLoginPage
              eyebrow="Admin panel"
              title="Organiser"
              accent="access."
              subtitle="Restricted to authorised HackWithAditya 2026 organisers."
              officialPath="/admin"
            />
          }
        />
        <Route
          path="/panel"
          element={
            <RoleLoginPage
              eyebrow="Review panel"
              title="Screening"
              accent="console."
              subtitle="For Level 1 screening reviewers evaluating submitted prototypes."
              officialPath="/panel"
            />
          }
        />
        <Route
          path="/evaluator"
          element={
            <RoleLoginPage
              eyebrow="Evaluator login"
              title="Jury"
              accent="scoring."
              subtitle="For on-site technical jury evaluators during Level 2."
              officialPath="/evaluator"
            />
          }
        />
        <Route
          path="*"
          element={
            <PublicLayout>
              <HomePage />
            </PublicLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
