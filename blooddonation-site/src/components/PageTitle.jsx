import { Link } from 'react-router-dom'

const PageTitle = ({ pageTitle, pagesub }) => {
  return (
    <section
      className="pageBreadcumb pageBreadcumb--style1 position-relative"
      style={{ backgroundImage: `url('/media/home_page_new.jpg')` }}
    >
      <div className="container">
        <h1 className="pageBreadcumb__title">{pageTitle}</h1>
        <div className="pageBreadcumb__list">
          <Link to="/blooddonation/home">Home</Link>
          <span>/</span>
          <span>{pagesub}</span>
        </div>
      </div>
    </section>
  )
}

export default PageTitle
