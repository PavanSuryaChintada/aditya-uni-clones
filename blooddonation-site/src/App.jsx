import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import CustomCursor from './components/CustomCursor'
import HomePage from './pages/HomePage'
import AboutUsPage from './pages/AboutUsPage'
import DonationListingPage from './pages/DonationListingPage'
import ContactPage from './pages/ContactPage'
import MyTeamPage from './pages/MyTeamPage'
import RegistrationPage from './pages/RegistrationPage'
import EventsPage from './pages/EventsPage'
import GalleryPage from './pages/GalleryPage'
import VolunteersPage from './pages/VolunteersPage'
import LiveCountsPage from './pages/LiveCountsPage'
import StatisticsPage from './pages/StatisticsPage'

function ScrollToTopOnRoute() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <div className="App" id="scrool">
      <BrowserRouter>
        <ScrollToTopOnRoute />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blooddonation/home" element={<HomePage />} />
          <Route path="/blooddonation/events" element={<EventsPage />} />
          <Route path="/blooddonation/gallery" element={<GalleryPage />} />
          <Route path="/blooddonation/donation-listing" element={<DonationListingPage />} />
          <Route path="/blooddonation/volunteers" element={<VolunteersPage />} />
          <Route path="/blooddonation/live-counts" element={<LiveCountsPage />} />
          <Route path="/blooddonation/stats" element={<StatisticsPage />} />
          <Route path="/blooddonation/about" element={<AboutUsPage />} />
          <Route path="/blooddonation/contact" element={<ContactPage />} />
          <Route path="/blooddonation/myTeamPage" element={<MyTeamPage />} />
          <Route path="/blooddonation/register" element={<RegistrationPage />} />
          <Route path="/blooddonation/register-donor" element={<RegistrationPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
      <CustomCursor />
    </div>
  )
}

export default App
