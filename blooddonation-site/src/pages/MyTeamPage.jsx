import Header from '../components/Header'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const teamData = [
  {
    name: 'Siddhardha Reddy Dakkata',
    image: '/media/e5.png',
    linkedin: 'https://www.linkedin.com/in/siddardha-reddy-dakkata-713b13230/',
    email: 'mailto:siddardhareddy2005@gmail.com',
    github: 'https://github.com/siddardha-reddy-dakkata',
  },
  {
    name: 'Rajesh Yelisetti',
    image: '/media/j6.png',
    linkedin: 'https://www.linkedin.com/in/22a91a61j6',
    email: 'mailto:rajeshyelisetti98@gmail.com',
    github: 'https://github.com/22a91a61j6',
  },
  {
    name: 'Vivek Kumar',
    image: '/media/vivek_kumar.png',
    linkedin: 'https://in.linkedin.com/in/vivek-kumar-472592258',
    email: 'mailto:vks7633a@gmail.com',
    github: 'https://github.com/2004vivek',
  },
  {
    name: 'Sandya Durga',
    image: '/media/sandya.png',
    linkedin: 'https://www.linkedin.com/in/sandhya-geddada-157176258/',
    email: 'mailto:sandhyadurga881@gmail.com',
    github: 'https://github.com/sandhya-durga-geddada',
  },
  {
    name: 'Suma Latha',
    image: '/media/suma_latha.png',
    linkedin: 'https://www.linkedin.com/in/suma-latha-reddy-dwarampudi-b90399315/',
    email: 'mailto:kumarjitendra6839@gmail.com',
    github: 'https://github.com/Jitendrakumar99',
  },
  {
    name: 'Jitendra Kumar',
    image: '/media/jitendra_kumar.png',
    linkedin: 'https://www.linkedin.com/in/jitendra-kumar-530b78260/',
    email: 'mailto:kumarjitendra6839@gmail.com',
    github: 'https://github.com/Jitendrakumar99',
  },
  {
    name: 'Charan Raju',
    image: '/media/charan_raju.png',
    linkedin: 'https://www.linkedin.com/in/charan-raju-pakalapati-74416629b/',
    email: 'mailto:charanraju925@gmail.com',
    github: 'https://github.com/Charanraju18',
  },
]

const MyTeamPage = () => {
  return (
    <>
      <Header solid />
      <main style={{ paddingTop: 90 }}>
        <div className="teamPageContainer">
          <div className="TeamPageUp text-center">
            <span className="sectionTitle__small justify-content-center TeamPageTitle">
              <i className="fa-solid fa-heart btn__icon" />
              Meet Our Team
            </span>
            <h2 className="sectionTitle__big mb-4">We Are The Creators !</h2>
            <div className="forTeamIndividual mb-4">
              <div className="teamImageOut" style={{ maxWidth: 900, maxHeight: 460 }}>
                <img src="/media/BloodGroup2.jpg" alt="Blood Donation Developer Team" />
              </div>
            </div>
          </div>

          <div className="teamIndividualHeading text-center mb-3">
            <h3 className="teamIndividualHeadingText text-uppercase">Developer Community :</h3>
          </div>

          <div className="TeamPageDown pb-5">
            <div className="teamPageDownIn">
              {teamData.map((member) => (
                <div className="totalTealIndividual" key={member.name}>
                  <div className="teamCardOut">
                    <div className="memberNavOPtion">
                      <a
                        className="iconData"
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <i className="fab fa-linkedin-in" />
                      </a>
                      <a
                        className="iconData"
                        href={member.email}
                        aria-label={`${member.name} Email`}
                      >
                        <i className="fa-solid fa-envelope" />
                      </a>
                      <a
                        className="iconData"
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} GitHub`}
                      >
                        <i className="fab fa-github" />
                      </a>
                    </div>
                    <div className="teamCardIn">
                      <img src={member.image} alt={member.name} />
                    </div>
                  </div>
                  <div className="teamMemberGapOut">
                    <div className="teamMemberNameGap" />
                  </div>
                  <div className="teamMemberNameOut">
                    <span className="teamMemberName">{member.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <Scrollbar />
    </>
  )
}

export default MyTeamPage
