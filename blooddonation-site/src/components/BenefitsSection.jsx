import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Stays healthy',
    des: 'Donating boosts heart health, gives you sense of purpose, and lowers risks.',
    icon: '/media/icon1.svg',
  },
  {
    title: 'Being young',
    des: 'Donating boosts well-being, gives you a sense of purpose and energy.',
    icon: '/media/icon2.svg',
  },
  {
    title: 'Saves lives',
    des: 'Each donation can save up to three lives, making a real difference.',
    icon: '/media/icon3.svg',
  },
]

const BenefitsSection = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className="featureArea">
      <span className="sectionTitle__small">
        <i className="fa-solid fa-heart btn__icon" />
        What happens if you donate blood
      </span>
      <h2 className="sectionTitle__big">Benefits</h2>

      <div className="featureArea__map">
        <img src="/media/map.png" alt="" aria-hidden="true" />
      </div>

      <div className="keyFeatureBox mb-3">
        <div className="row g-4">
          {features.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.title}>
              <div className="keyFeatureBlock mb-4">
                <div className="keyFeatureBlock__left">
                  <span className="keyFeatureBlock__icon">
                    <img src={item.icon} alt={item.title} />
                  </span>
                </div>
                <div className="keyFeatureBlock__content">
                  <h3 className="keyFeatureBlock__heading">
                    <Link
                      onClick={scrollTop}
                      className="keyFeatureBlock__heading__link"
                      to="/blooddonation/about"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="keyFeatureBlock__text">{item.des}</p>
                </div>
                <div className="keyFeatureBlock__skill skill-bar" style={{ width: '100%' }}>
                  <span className="keyFeatureBlock__skill__bar" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BenefitsSection
