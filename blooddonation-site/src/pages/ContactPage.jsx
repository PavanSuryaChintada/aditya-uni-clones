import { useState } from 'react'
import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [toast, setToast] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setToast('Your message has been sent successfully!')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    setTimeout(() => setToast(''), 3500)
  }

  return (
    <>
      <Header solid />
      {toast && <div className="bd-toast">{toast}</div>}
      <main className="bd-form-scope">
        <PageTitle pageTitle="Contact Us" pagesub="Contact" />
        <div className="container">
          <div className="headForContact">
            <span className="sectionTitle__small">
              <i className="fa-solid fa-heart btn__icon" />
              Contact Us Here
            </span>
            <h2>Leave A Message Here</h2>
          </div>

          <div className="form-container">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="c-name">Name</label>
                <input
                  id="c-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="c-email">Email</label>
                <input
                  id="c-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="c-phone">Phone</label>
                <input
                  id="c-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="c-subject">Subject</label>
                <input
                  id="c-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="bd-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
      <Scrollbar />
    </>
  )
}

export default ContactPage
