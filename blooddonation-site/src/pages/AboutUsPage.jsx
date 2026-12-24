import { useState } from 'react'
import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const tabs = [
  {
    id: 'about',
    label: 'about foundation',
    title: 'Our Foundation',
    text: 'Founded at Aditya University with the goal of connecting compassionate student and staff donors with those in critical need, our Blood Donation portal organizes campus-wide drives and builds a reliable donor network.',
  },
  {
    id: 'mission',
    label: 'our mission',
    title: 'Our Mission',
    text: 'To ensure timely access to safe blood through regular voluntary donation camps, awareness campaigns, and a seamless digital platform uniting donors, volunteers, and healthcare partners.',
  },
  {
    id: 'vision',
    label: 'our vision',
    title: 'Our Vision',
    text: 'A world where no life is lost due to a shortage of blood, empowered by a generation of socially responsible students who believe every drop counts.',
  },
]

const AboutUsPage = () => {
  const [activeTab, setActiveTab] = useState('about')
  const current = tabs.find((t) => t.id === activeTab) || tabs[0]

  return (
    <>
      <Header solid />
      <main className="main about-page">
        <PageTitle pageTitle="About Us" pagesub="About" />

        <section className="py-5">
          <div className="container py-4">
            <div className="row">
              <div className="col-12 text-center mb-4">
                <span className="sectionTitle__small justify-content-center">
                  <i className="fa-solid fa-heart btn__icon" />
                  about our foundation
                </span>
                <h2 className="sectionTitle__big">We are always there others need help</h2>
              </div>
              <div className="col-lg-10 mx-auto text-center">
                <p className="mb-4" style={{ color: '#222', fontSize: 17, lineHeight: 1.75 }}>
                  From a deep-rooted desire to help humanity and make a positive difference, this
                  foundation was created to inspire and spread acts of kindness while fostering a
                  compassionate and caring community. In our eyes, there is no gift more powerful
                  or selfless than the act of blood donation. It represents hope, healing, and the
                  possibility of saving lives. Our entire organization is passionately committed to
                  this cause, as we understand that the health and well-being of others depend on
                  it.
                </p>
                <p className="mb-4" style={{ color: '#222', fontSize: 17, lineHeight: 1.75 }}>
                  Our foundation is driven by the vision of a world where everyone, regardless of
                  circumstance, has access to life-saving blood donations when they need it most.
                  Through our work, we aim to create a network of dedicated donors and
                  compassionate volunteers who are bound together by a common goal: to save lives
                  and enhance the quality of healthcare for all. With unwavering dedication, our
                  team upholds the belief that every life is precious and deserves a chance to
                  thrive. We are determined to support and amplify this life-saving effort across
                  communities, ensuring that no one faces a crisis alone.
                </p>
              </div>
            </div>

            <div className="row mt-5 justify-content-center">
              <div className="col-lg-10">
                <div className="d-flex justify-content-center gap-3 flex-wrap mb-4">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className="btn px-4 py-2 text-uppercase fw-bold"
                      style={{
                        backgroundColor: activeTab === tab.id ? '#ff0000' : '#f1f1f1',
                        color: activeTab === tab.id ? '#ffffff' : '#222222',
                        borderRadius: 4,
                        border: 'none',
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="p-4 p-md-5 bg-light rounded shadow-sm text-center">
                  <h3 className="mb-3 text-uppercase">{current.title}</h3>
                  <p className="mb-0" style={{ fontSize: 17, lineHeight: 1.7, color: '#444' }}>
                    {current.text}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-5 text-white text-center"
          style={{
            background:
              "linear-gradient(rgba(13,13,13,0.72), rgba(13,13,13,0.72)), url('/media/map-fact.png') center/cover",
          }}
        >
          <div className="container py-4">
            <h2 className="text-white text-uppercase mb-4">
              we are always there when others need help
            </h2>
            <div className="row g-4 justify-content-center">
              {[
                { label: 'Lives Saved', value: '16K+' },
                { label: 'Active Volunteers', value: '200+' },
                { label: 'Campuses Covered', value: '4' },
                { label: 'Blood Groups', value: '8' },
              ].map((stat) => (
                <div className="col-6 col-md-3" key={stat.label}>
                  <div className="p-3">
                    <div
                      style={{
                        fontFamily: 'Oswald, sans-serif',
                        fontSize: 44,
                        fontWeight: 700,
                        color: '#ff0000',
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-uppercase fw-semibold">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Scrollbar />
    </>
  )
}

export default AboutUsPage
