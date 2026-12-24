import Header from '../components/Header'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const HomePage = () => {
  return (
    <div>
      <Header />
      <main className="main main--wrapper4">
        <Hero />
        <AboutSection />
      </main>
      <Footer />
      <Scrollbar />
    </div>
  )
}

export default HomePage
