const Scrollbar = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <ul className="smothscroll">
      <li>
        <button type="button" onClick={scrollToTop} aria-label="Scroll to top">
          <i className="fa-solid fa-arrow-up" />
        </button>
      </li>
    </ul>
  )
}

export default Scrollbar
