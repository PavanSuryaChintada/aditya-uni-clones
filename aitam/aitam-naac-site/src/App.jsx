import { useState } from 'react'
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Lock,
  LogIn,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react'
import { supabase, uploadNaacDoc } from './lib/supabase'

const CRITERIA_DATA = [
  {
    id: 'C1',
    label: 'Criterion-I',
    banner: 'Criterion 1 - Teaching-learning and Evaluation',
    subs: ['1.1', '1.2', '1.3', '1.4'],
    subTitle: '1.1 - Curriculum Design and Development',
    metric: '1.1.1',
    text: 'Curricula developed and implemented have relevance to the local, national, regional and global developmental needs which is reflected in Programme outcomes (POs), Programme Specific outcomes (PSOs) and Course Outcomes (COs) of the Programmes offered by the Institution',
    docs: [
      { label: 'Link for Additional information', url: 'https://naac.adityatekkali.edu.in' },
      { label: 'Any Additional information', url: 'https://naac.adityatekkali.edu.in' },
    ],
  },
  {
    id: 'C2',
    label: 'Criterion-II',
    banner: 'Criterion 2 - Teaching-learning and Evaluation',
    subs: ['2.1', '2.2', '2.3', '2.4'],
    subTitle: '2.1 - Student Enrolment and Profile',
    metric: '2.1.1',
    text: 'Enrolment percentage across undergraduate and postgraduate programmes against sanctioned intake over the last five years.',
    docs: [
      { label: 'Enrollment Summary PDF', url: 'https://naac.adityatekkali.edu.in' },
      { label: 'Any Additional information', url: 'https://naac.adityatekkali.edu.in' },
    ],
  },
  {
    id: 'C3',
    label: 'Criterion-III',
    banner: 'Criterion 3 - Research, Innovations and Extension',
    subs: ['3.1', '3.2', '3.3', '3.4'],
    subTitle: '3.1 - Promotion of Research and Facilities',
    metric: '3.1.1',
    text: 'The institution has a well defined policy for promotion of research and the same is uploaded on the institutional website.',
    docs: [
      { label: 'Research Policy Document', url: 'https://naac.adityatekkali.edu.in' },
      { label: 'Seed Money & Grants Summary', url: 'https://naac.adityatekkali.edu.in' },
    ],
  },
  {
    id: 'C4',
    label: 'Criterion-IV',
    banner: 'Criterion 4 - Infrastructure and Learning Resources',
    subs: ['4.1', '4.2', '4.3', '4.4'],
    subTitle: '4.1 - Physical Facilities',
    metric: '4.1.1',
    text: 'The institution has adequate infrastructure and other facilities for teaching – learning, viz., classrooms, laboratories, computing equipment etc.',
    docs: [
      { label: 'Infrastructure Geo-Tagged Photos', url: 'https://naac.adityatekkali.edu.in' },
      { label: 'Any Additional information', url: 'https://naac.adityatekkali.edu.in' },
    ],
  },
  {
    id: 'C5',
    label: 'Criterion-V',
    banner: 'Criterion 5 - Student Support and Progression',
    subs: ['5.1', '5.2', '5.3', '5.4'],
    subTitle: '5.1 - Student Support',
    metric: '5.1.1',
    text: 'Percentage of students benefited by scholarships and freeships provided by the institution, government and non-government bodies.',
    docs: [
      { label: 'Scholarship Disbursement List', url: 'https://naac.adityatekkali.edu.in' },
      { label: 'Any Additional information', url: 'https://naac.adityatekkali.edu.in' },
    ],
  },
  {
    id: 'C6',
    label: 'Criterion-VI',
    banner: 'Criterion 6 - Governance, Leadership and Management',
    subs: ['6.1', '6.2', '6.3', '6.4'],
    subTitle: '6.1 - Institutional Vision and Leadership',
    metric: '6.1.1',
    text: 'The institutional governance and leadership are in accordance with the vision and mission of the Institution.',
    docs: [
      { label: 'Perspective Plan & Governance PDF', url: 'https://naac.adityatekkali.edu.in' },
      { label: 'Any Additional information', url: 'https://naac.adityatekkali.edu.in' },
    ],
  },
  {
    id: 'C7',
    label: 'Criterion-VII',
    banner: 'Criterion 7 - Institutional Values and Best Practices',
    subs: ['7.1', '7.2', '7.3'],
    subTitle: '7.1 - Institutional Values and Social Responsibilities',
    metric: '7.1.1',
    text: 'Measures initiated by the Institution for the promotion of gender equity and Institutional initiatives to celebrate national/international commemorative days.',
    docs: [
      { label: 'Annual Gender Sensitization Plan', url: 'https://naac.adityatekkali.edu.in' },
      { label: 'Best Practices Document', url: 'https://naac.adityatekkali.edu.in' },
    ],
  },
  {
    id: 'DVV',
    label: 'DVV',
    banner: 'DVV Clarifications - NAAC 3rd Cycle (2024)',
    subs: ['DVV-1', 'DVV-2'],
    subTitle: 'Data Validation and Verification (DVV) Responses',
    metric: 'DVV',
    text: 'Clarifications, HEI responses, and supporting certified PDFs submitted after Data Validation and Verification (DVV) review.',
    docs: [
      { label: 'SSR After DVV Summary PDF', url: 'https://naac.adityatekkali.edu.in' },
      { label: 'DVV Metrics Verification Sheet', url: 'https://naac.adityatekkali.edu.in' },
    ],
  },
]

function PdfBadge() {
  return (
    <svg width="28" height="32" viewBox="0 0 36 42" fill="none" aria-hidden="true">
      <path d="M4 2h20l10 10v28a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#dc2626" />
      <path d="M24 2v10h10" fill="#fca5a5" />
      <text x="18" y="29" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="Arial, sans-serif">
        PDF
      </text>
    </svg>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState('C1')
  const [activeSubIdx, setActiveSubIdx] = useState(0)
  // 'login' | 'submit' | 'inquiry' | 'ssr' | null
  const [modal, setModal] = useState(null)

  // Safe zero-credential demo login
  const [loginUser, setLoginUser] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginCleared, setLoginCleared] = useState(false)

  // Criterion document submission (Supabase naac_submissions + naac-uploads)
  const [subForm, setSubForm] = useState({
    criterion: 'Criterion-I',
    metric_code: '1.1.1',
    coordinator_name: '',
    department: 'IQAC',
    email: '',
    summary: '',
  })
  const [docFile, setDocFile] = useState(null)
  const [sBusy, setSBusy] = useState(false)
  const [sRef, setSRef] = useState('')
  const [sErr, setSErr] = useState('')

  const active = CRITERIA_DATA.find((c) => c.id === activeId) || CRITERIA_DATA[0]

  const handleSafeLogin = (e) => {
    e.preventDefault()
    setLoginUser('')
    setLoginPass('')
    setLoginCleared(true)
  }

  const handleSubSubmit = async (e) => {
    e.preventDefault()
    setSErr('')
    setSBusy(true)
    try {
      const up = docFile ? await uploadNaacDoc(docFile) : {}
      const ref = `NAAC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('naac_submissions').insert({
        ref_code: ref,
        criterion: subForm.criterion,
        metric_code: subForm.metric_code.trim(),
        coordinator_name: subForm.coordinator_name.trim(),
        department: subForm.department,
        email: subForm.email.trim(),
        summary: subForm.summary.trim(),
        doc_url: up.url || null,
        doc_name: up.name || null,
      })
      if (error) throw error
      setSRef(ref)
      setDocFile(null)
      setSubForm({ ...subForm, coordinator_name: '', email: '', summary: '' })
    } catch (err) {
      setSErr(err?.message || 'Run supabase/schema.sql in Supabase SQL Editor to enable writes.')
    } finally {
      setSBusy(false)
    }
  }

  return (
    <div className="na-page">
      <div className="na-shell">
        {/* 1. TOP WHITE HEADER CARD */}
        <header className="na-header-card">
          <img
            src="/images/aitam-logo.png"
            alt="AITAM — Aditya Institute of Technology and Management"
            className="na-aitam-logo"
          />
          <div className="na-header-right">
            <img
              src="/images/naac-nba-badges.png"
              alt="NAAC and NBA Accreditation"
              className="na-badges-img"
            />
          </div>
        </header>

        {/* 2. NAAC 3RD CYCLE BAR */}
        <section className="na-cycle-bar">
          <h1 className="na-cycle-title">
            NAAC 3<sup>rd</sup> Cycle (2024)
          </h1>
          <div className="na-cycle-btns">
            <button type="button" className="na-btn-red" onClick={() => setModal('ssr')}>
              Self - Study Report
            </button>
            <button type="button" className="na-btn-red" onClick={() => setModal('ssr')}>
              SSR After DVV
            </button>
            <button
              type="button"
              className="na-btn-teal-sm"
              onClick={() => {
                setLoginCleared(false)
                setModal('login')
              }}
            >
              <LogIn size={13} /> IQAC Login
            </button>
          </div>
        </section>

        {/* 3. TEAL CRITERION PILLS */}
        <nav className="na-criteria-row" aria-label="NAAC Criteria">
          {CRITERIA_DATA.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`na-crit-btn ${activeId === c.id ? 'is-active' : ''}`}
              onClick={() => {
                setActiveId(c.id)
                setActiveSubIdx(0)
              }}
            >
              {c.label}
            </button>
          ))}
        </nav>

        {/* 4. ACTIVE CRITERION PANEL */}
        <main className="na-panel">
          <div className="na-coral-banner">{active.banner}</div>

          <div className="na-subtabs">
            {active.subs.map((s, idx) => (
              <button
                key={s}
                type="button"
                className={`na-subtab ${activeSubIdx === idx ? 'is-active' : ''}`}
                onClick={() => setActiveSubIdx(idx)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="na-content-box">
            <div className="na-sub-head-row">
              <h2 className="na-sub-heading">{active.subTitle}</h2>
              <button
                type="button"
                className="na-upload-trigger"
                onClick={() => {
                  setSRef('')
                  setSErr('')
                  setSubForm((p) => ({ ...p, criterion: active.label, metric_code: active.metric }))
                  setModal('submit')
                }}
              >
                <Upload size={13} /> Submit Metric PDF
              </button>
            </div>

            <div className="na-metric-grid">
              <div className="na-metric-code-cell">
                <span className="na-metric-pill">{active.metric}</span>
              </div>

              <div className="na-metric-body-cell">
                <p className="na-metric-desc">{active.text}</p>

                <table className="na-doc-table">
                  <tbody>
                    {active.docs.map((d) => (
                      <tr key={d.label}>
                        <td>{d.label}</td>
                        <td className="na-pdf-cell">
                          <a href={d.url} target="_blank" rel="noreferrer" aria-label={d.label}>
                            <PdfBadge />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* IQAC SAFE DEMO LOGIN */}
      {modal === 'login' && (
        <div className="na-modal-backdrop" onClick={() => setModal(null)}>
          <div className="na-modal na-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="na-modal-head">
              <h3>IQAC Coordinator Login</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="na-modal-body">
              <div className="na-safe-note">
                <ShieldCheck size={17} />
                <span>
                  Phishing-awareness demo: credentials are cleared locally and{' '}
                  <strong>never stored or transmitted</strong>.
                </span>
              </div>
              {loginCleared ? (
                <div className="na-ok">
                  <Lock size={30} />
                  <p>Inputs cleared safely. Use <strong>Submit Metric PDF</strong> to test Supabase storage.</p>
                </div>
              ) : (
                <form onSubmit={handleSafeLogin} className="na-form">
                  <label><span>Faculty / IQAC ID</span><input type="text" placeholder="iqac@adityatekkali.edu.in" value={loginUser} onChange={(e) => setLoginUser(e.target.value)} /></label>
                  <label><span>Password</span><input type="password" placeholder="Not stored" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} /></label>
                  <button type="submit" className="na-btn-red na-full">Preview Safe Demo Login</button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUBMIT METRIC PDF (Supabase naac_submissions + naac-uploads) */}
      {modal === 'submit' && (
        <div className="na-modal-backdrop" onClick={() => setModal(null)}>
          <div className="na-modal" onClick={(e) => e.stopPropagation()}>
            <div className="na-modal-head">
              <h3>Submit Supporting Document (Supabase)</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="na-modal-body">
              {sRef ? (
                <div className="na-ok">
                  <CheckCircle2 size={36} />
                  <h4>Document Logged!</h4>
                  <p>Reference ID: <strong>{sRef}</strong></p>
                  <button type="button" className="na-btn-red" onClick={() => setModal(null)}>Close</button>
                </div>
              ) : (
                <form onSubmit={handleSubSubmit} className="na-form">
                  {sErr && <div className="na-err">{sErr}</div>}
                  <div className="na-r2">
                    <label><span>Criterion</span><input type="text" required value={subForm.criterion} onChange={(e) => setSubForm({ ...subForm, criterion: e.target.value })} /></label>
                    <label><span>Metric Code</span><input type="text" required value={subForm.metric_code} onChange={(e) => setSubForm({ ...subForm, metric_code: e.target.value })} /></label>
                  </div>
                  <div className="na-r2">
                    <label><span>Coordinator Name *</span><input type="text" required value={subForm.coordinator_name} onChange={(e) => setSubForm({ ...subForm, coordinator_name: e.target.value })} /></label>
                    <label><span>Email *</span><input type="email" required value={subForm.email} onChange={(e) => setSubForm({ ...subForm, email: e.target.value })} /></label>
                  </div>
                  <label><span>Summary *</span><textarea rows={3} required value={subForm.summary} onChange={(e) => setSubForm({ ...subForm, summary: e.target.value })} /></label>
                  <label className="na-file-box">
                    <Upload size={15} />
                    <span>{docFile ? docFile.name : 'Attach Supporting PDF / Image (max 5 MB)'}</span>
                    <input type="file" accept=".pdf,image/*" onChange={(e) => setDocFile(e.target.files?.[0] || null)} />
                  </label>
                  <button type="submit" className="na-btn-red na-full" disabled={sBusy}>
                    {sBusy ? <Loader2 size={15} className="spin" /> : 'Submit Document'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SSR MODAL */}
      {modal === 'ssr' && (
        <div className="na-modal-backdrop" onClick={() => setModal(null)}>
          <div className="na-modal na-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="na-modal-head">
              <h3>NAAC 3rd Cycle SSR</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="na-modal-body">
              <p className="na-ssr-note">
                Access the official Self-Study Report (SSR) and SSR After DVV PDFs hosted on AITAM Tekkali&apos;s verified NAAC portal.
              </p>
              <a href="https://naac.adityatekkali.edu.in" target="_blank" rel="noreferrer" className="na-btn-red na-full">
                Open Official NAAC Portal <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
