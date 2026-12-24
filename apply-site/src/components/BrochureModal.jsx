import { useState } from 'react'
import { X, Download, CheckCircle2, FileDown } from 'lucide-react'
import { supabase, triggerBrochureDownload } from '../lib/supabase'

export function BrochureModal({ programs, onClose }) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [program, setProgram] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const handleDownload = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (supabase) {
        await supabase.from('apply_brochure_downloads').insert({
          full_name: fullName.trim().toUpperCase() || null,
          email: email.trim().toLowerCase() || null,
          mobile_number: mobile.replace(/\D/g, '') || null,
          program_interest: program || 'All Programs',
        })
      }
      triggerBrochureDownload(program || 'All Programs')
      setDone(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="brochure-title">
      <div className="modal-card">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close brochure modal">
          <X size={18} />
        </button>

        <div className="modal-icon-badge orange">
          <FileDown size={22} />
        </div>
        <h3 id="brochure-title">Download Admissions Brochure</h3>
        <p className="modal-desc">
          Get complete details on programs, eligibility, scholarships, placements, and campus life for 2026–27.
        </p>

        {done ? (
          <div className="modal-success-box">
            <CheckCircle2 size={28} />
            <p>Your brochure download has started! Check your browser downloads.</p>
            <button type="button" className="au-submit-btn" onClick={onClose}>
              DONE
            </button>
          </div>
        ) : (
          <form onSubmit={handleDownload} className="modal-form">
            <input
              type="text"
              className="au-input uppercase-input"
              placeholder="Your Name (optional)"
              value={fullName}
              onChange={(e) => setFullName(e.target.value.toUpperCase())}
            />
            <input
              type="email"
              className="au-input"
              placeholder="Email Address (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="tel"
              className="au-input"
              placeholder="Mobile Number (optional)"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 12))}
            />
            <select
              className="au-input au-select"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
            >
              <option value="">Interested Program (All Programs)</option>
              {programs.map((pg) => (
                <option key={pg.id} value={pg.name}>
                  {pg.name} ({pg.degree_level})
                </option>
              ))}
            </select>
            <button type="submit" className="btn-orange-full" disabled={loading}>
              <Download size={16} />
              <span>{loading ? 'PREPARING...' : 'DOWNLOAD BROCHURE NOW'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
