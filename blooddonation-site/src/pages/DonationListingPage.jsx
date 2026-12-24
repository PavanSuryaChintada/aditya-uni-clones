import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const steps = [
  {
    heading: '1. Registration',
    matter:
      'Provide personal information and complete a questionnaire about your medical history, recent travel, and lifestyle. This ensures you are eligible and safe to donate blood, both for you and the recipient.',
  },
  {
    heading: '2. Health Screening',
    matter:
      'A health professional will check your blood pressure, pulse, temperature, and perform a hemoglobin test via a quick finger prick. This ensures you are fit to donate and have healthy red blood cell levels.',
  },
  {
    heading: '3. Donation Preparation',
    matter:
      "You'll be seated comfortably, and your arm will be cleaned with antiseptic. A sterile needle is prepared, and the medical staff will explain the process before starting the donation.",
  },
  {
    heading: '4. Blood Donation',
    matter:
      'The donation process takes about 8-10 minutes. A needle is inserted into your vein, and around 1 pint (470 ml) of blood is collected while you relax.',
  },
  {
    heading: '5. Post-Donation Recovery',
    matter:
      'Once the needle is removed, a bandage is applied, and you will rest with light refreshments to help replenish your energy. This allows your body to begin the recovery process.',
  },
  {
    heading: '6. Rest and Recovery',
    matter:
      'You will rest for 10-15 minutes under observation. Afterward, you are advised to avoid strenuous activities for the day and to stay hydrated for a smooth recovery.',
  },
]

const DonationListingPage = () => {
  return (
    <>
      <Header solid />
      <main>
        <PageTitle pageTitle="Donation Process" pagesub="Donations" />
        <section className="py-5">
          <div className="container py-3">
            <div className="text-center mb-5">
              <span className="sectionTitle__small justify-content-center">
                <i className="fa-solid fa-heart btn__icon" />
                Step by Step Guide
              </span>
              <h2 className="sectionTitle__big">How Blood Donation Works</h2>
            </div>

            <div className="row g-4">
              {steps.map((step) => (
                <div className="col-md-6" key={step.heading}>
                  <div
                    className="h-100 p-4 rounded position-relative"
                    style={{
                      backgroundColor: '#f9f3f3',
                      border: '1px solid #f28b82',
                      borderLeft: '5px solid #ff0000',
                    }}
                  >
                    <h3
                      className="mb-2"
                      style={{
                        color: '#ff0000',
                        fontFamily: 'Oswald, sans-serif',
                        fontSize: 24,
                      }}
                    >
                      {step.heading}
                    </h3>
                    <p className="mb-0" style={{ color: '#333', lineHeight: 1.65 }}>
                      {step.matter}
                    </p>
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

export default DonationListingPage
