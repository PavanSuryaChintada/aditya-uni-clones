import { useState, useMemo } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
  Award,
  Building2,
  GraduationCap,
  Calendar,
  ArrowRight,
  Search,
  Sparkles,
  FileText,
  MessageSquare,
  FlaskConical,
  Users,
} from 'lucide-react'
import { FALLBACK_OVERVIEW, FALLBACK_IMAGES, ACADEMIC_CALENDAR_ITEMS } from '../data/fallbackData'
import {
  AdmissionApplicationForm,
  ContactInquiryForm,
  CampusVisitForm,
  CallbackRequestForm,
  GrievanceFeedbackForm,
  ScholarshipCalculatorForm,
  ResearchCollabForm,
} from './FormsLibrary'

function PageHeading({ title, subtitle }) {
  return (
    <div className="page-heading">
      <h1>{title}</h1>
      <span className="heading-accent-line" aria-hidden="true" />
      {subtitle && <p className="page-heading-sub">{subtitle}</p>}
    </div>
  )
}

function TriColorCard({ children, className = '' }) {
  return (
    <div className={`tricolor-card ${className}`}>
      <div className="tricolor-bar" aria-hidden="true">
        <span className="tc-navy" />
        <span className="tc-orange" />
        <span className="tc-gold" />
      </div>
      <div className="tricolor-card-body">{children}</div>
    </div>
  )
}

/* =====================================================================
   EXACT SCREENSHOT REPLICA: ABOUT US -> OVERVIEW
   ===================================================================== */
function OverviewView({ data, onNavigate, onOpenApply, onSelectEvent }) {
  const page = data.pages?.find((p) => p.slug === 'about-overview') || FALLBACK_OVERVIEW
  const images = data.images?.length ? data.images : FALLBACK_IMAGES
  const getImg = (slot) =>
    images.find((i) => i.slot_key === slot) ||
    FALLBACK_IMAGES.find((i) => i.slot_key === slot) ||
    FALLBACK_IMAGES[0]

  const leftImg = getImg('overview_left')
  const rightImg = getImg('overview_right')
  const walkImg = getImg('campus_walk')
  const businessImg = getImg('business_collab')
  const pharmacyImg = getImg('pharmacy_lab')

  return (
    <div className="overview-page">
      {/* Above-the-fold EXACT replica matching uploaded screenshot 1 */}
      <section className="page-shell overview-hero-shell">
        <PageHeading title={page.title || 'Overview'} />

        <TriColorCard className="overview-lead-card">
          <p className="overview-lead-text">{page.lead_text}</p>
          <p className="overview-body-text">{page.body_text}</p>
        </TriColorCard>

        <div className="overview-photo-grid">
          <figure className="overview-photo-frame">
            <img src={leftImg.image_url} alt={leftImg.title} loading="eager" />
          </figure>
          <figure className="overview-photo-frame">
            <img src={rightImg.image_url} alt={rightImg.title} loading="eager" />
          </figure>
        </div>
      </section>

      {/* Infrastructure & Programs Intro (exact replica of screenshot 2) */}
      <section className="page-shell overview-infra-shell">
        <div className="split-feature">
          <figure className="split-photo-frame">
            <img src={walkImg.image_url} alt={walkImg.title} loading="lazy" />
          </figure>
          <div className="split-copy">
            <p className="split-lead">
              The infrastructure includes modern academic blocks, smart classrooms, advanced
              laboratories, a central library with extensive digital and print resources, and
              high-speed Wi-Fi connectivity across the campus.
            </p>
            <p className="split-body">
              Separate hostels for boys and girls, sports facilities, health care services, food
              courts, and recreational spaces ensure a comfortable and vibrant campus life.
            </p>
          </div>
        </div>

        <p className="overview-centered-copy">
          Aditya University offers a wide range of Undergraduate, Postgraduate, and Doctoral
          programs across multiple disciplines. The academic structure is organized into various
          schools such as the School of Engineering, School of Business and Management, School of
          Sciences, and School of Pharmacy. These schools are designed to deliver industry-relevant
          education supported by practical exposure, research orientation, and skill-based learning.
        </p>
      </section>

      {/* School of Engineering & Postgraduate Split Band (white background, vertical divider) */}
      <section className="overview-white-band">
        <div className="page-shell">
          <div className="programs-split-band">
            <div className="programs-split-col">
              <h2>The School of Engineering is one of the flagship divisions of the university, offering</h2>
              <ul className="gold-bullet-list">
                <li>Artificial Intelligence and Machine Learning</li>
                <li>Data Science</li>
                <li>Electronics and Communication Engineering</li>
                <li>Computer Science and Engineering</li>
                <li>Mechanical Engineering</li>
                <li>Civil Engineering</li>
                <li>Electrical and Electronics Engineering</li>
              </ul>
            </div>
            <div className="programs-split-divider" aria-hidden="true" />
            <div className="programs-split-col">
              <h2>Postgraduate programs include M.Tech specializations such as</h2>
              <ul className="gold-bullet-list">
                <li>Structural Engineering</li>
                <li>Power Electronics and Drives</li>
                <li>VLSI Design</li>
                <li>Embedded Systems</li>
                <li>Computer Science &amp; Engineering</li>
                <li>Thermal Engineering</li>
              </ul>
            </div>
          </div>

          {/* School of Business Feature (exact replica of screenshot 3 top) */}
          <div className="split-feature business-feature">
            <figure className="split-photo-frame">
              <img src={businessImg.image_url} alt={businessImg.title} loading="lazy" />
            </figure>
            <div className="split-copy">
              <p className="split-lead">
                The School of Business provides programs such as BBA and MBA with specializations in
                areas like Business Analytics, Global Finance, FinTech, Health Care Management.
              </p>
              <p className="split-body">
                These programs focus on leadership development, entrepreneurial skills, case-based
                learning, and real-world business applications through industry interaction and
                internships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* School of Pharmacy & Research Split (exact replica of screenshot 3 bottom) */}
      <section className="overview-pharmacy-band">
        <div className="page-shell">
          <div className="split-feature pharmacy-feature">
            <div className="pharmacy-copy-wrap">
              <div className="tricolor-bar pharmacy-bar" aria-hidden="true">
                <span className="tc-navy" />
                <span className="tc-orange" />
                <span className="tc-gold" />
              </div>
              <div className="pharmacy-copy-text">
                <p>
                  The School of Pharmacy offers B.Pharmacy, Pharm.D, and M.Pharmacy programs,
                  preparing students for careers in pharmaceuticals, clinical research, healthcare,
                  and regulatory sectors.
                </p>
                <p>
                  Aditya University places strong emphasis on research and innovation. Faculty
                  members and students actively engage in research projects, publications in
                  reputed journals, patents, and consultancy services.
                </p>
                <p>
                  The university has established innovation and incubation centers to promote
                  entrepreneurship, start-ups, and product development. Collaborations with national
                  and international institutions further enhance research exposure and global
                  learning opportunities.
                </p>
              </div>
            </div>
            <figure className="split-photo-frame">
              <img src={pharmacyImg.image_url} alt={pharmacyImg.title} loading="lazy" />
            </figure>
          </div>
        </div>
      </section>

      {/* Below-the-fold rich institutional content hydrated from Supabase */}
      <section className="page-shell section-spacer">
        <div className="stats-strip">
          {(data.stats || []).map((st) => (
            <div key={st.id || st.label} className="metric-card">
              <strong>{st.value_text}</strong>
              <span className="metric-label">{st.label}</span>
              <small>{st.sub_label}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell section-spacer">
        <div className="section-row-head">
          <div>
            <h2>Student & Visitor Services</h2>
            <span className="heading-accent-line" aria-hidden="true" />
          </div>
          <p>Every form below is live-connected to Supabase tables and file storage.</p>
        </div>
        <div className="quick-actions-grid">
          <button type="button" className="qa-card" onClick={onOpenApply}>
            <FileText size={22} />
            <strong>Online Admission Application</strong>
            <span>Multi-step form with file upload, toggles, checkboxes & sliders</span>
            <ArrowRight size={15} className="qa-arrow" />
          </button>
          <button type="button" className="qa-card" onClick={() => onNavigate('admissions', 'scholarship')}>
            <Sparkles size={22} />
            <strong>Scholarship Eligibility Check</strong>
            <span>Instant waiver estimator synced directly to database</span>
            <ArrowRight size={15} className="qa-arrow" />
          </button>
          <button type="button" className="qa-card" onClick={() => onNavigate('facilities', 'visit')}>
            <Calendar size={22} />
            <strong>Book a Campus Tour</strong>
            <span>Schedule date, time, shuttle pickup & lab areas</span>
            <ArrowRight size={15} className="qa-arrow" />
          </button>
          <button type="button" className="qa-card" onClick={() => onNavigate('admissions', 'callback')}>
            <Phone size={22} />
            <strong>Request a Callback</strong>
            <span>Choose preferred language, date & counseling slot</span>
            <ArrowRight size={15} className="qa-arrow" />
          </button>
          <button type="button" className="qa-card" onClick={() => onNavigate('research', 'collaborate')}>
            <FlaskConical size={22} />
            <strong>Research Collaboration</strong>
            <span>Submit R&D proposals and concept notes (PDF)</span>
            <ArrowRight size={15} className="qa-arrow" />
          </button>
          <button type="button" className="qa-card" onClick={() => onNavigate('admissions', 'feedback')}>
            <MessageSquare size={22} />
            <strong>Grievance & 360 Feedback</strong>
            <span>Star ratings, NPS slider, color tag & anonymous toggle</span>
            <ArrowRight size={15} className="qa-arrow" />
          </button>
        </div>
      </section>

      {(data.placements || []).length > 0 && (
        <section className="placements-band">
          <div className="page-shell">
            <div className="section-row-head is-light">
              <div>
                <h2>Top Placements · 2025-2026</h2>
                <span className="heading-accent-line" aria-hidden="true" />
              </div>
              <button type="button" className="btn-outline-light" onClick={() => onNavigate('programs', 'all')}>
                Explore Programs
              </button>
            </div>
            <div className="placement-cards">
              {data.placements.map((pl) => (
                <div key={pl.id} className="placement-item">
                  <span className="pl-branch">{pl.branch}</span>
                  <h3>{pl.student_name}</h3>
                  <p>{pl.company}</p>
                  <div className="pl-pkg">₹{Number(pl.package_lpa).toFixed(2)} LPA</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(data.events || []).length > 0 && (
        <section className="page-shell section-spacer">
          <div className="section-row-head">
            <div>
              <h2>Happenings & Announcements</h2>
              <span className="heading-accent-line" aria-hidden="true" />
            </div>
          </div>
          <div className="events-grid">
            {data.events.map((ev) => (
              <article key={ev.id} className="event-card">
                <div className="ev-meta">
                  <span className="ev-badge">{ev.category}</span>
                  <span className="ev-date">{ev.event_date}</span>
                </div>
                <h3>{ev.title}</h3>
                <p>{ev.summary}</p>
                <div className="ev-foot">
                  <span className="ev-loc"><MapPin size={13} /> {ev.location}</span>
                  <button type="button" className="btn-link-gold" onClick={() => onSelectEvent(ev)}>
                    Register <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

/* =====================================================================
   ABOUT SUB-TABS
   ===================================================================== */
function LeadershipView({ leadership = [] }) {
  const [filter, setFilter] = useState('All')
  const categories = ['All', 'Executive', 'Academic', 'Administration']
  const items = leadership.filter((l) => filter === 'All' || l.category === filter)

  return (
    <section className="page-shell section-pad">
      <PageHeading
        title="Leadership"
        subtitle="Visionary leaders guiding Aditya University's academic rigor, governance, and global partnerships."
      />
      <div className="filter-row">
        {categories.map((c) => (
          <button key={c} type="button" className={`cat-chip ${filter === c ? 'is-active' : ''}`} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="cards-grid-3">
        {items.map((person) => (
          <article key={person.id} className="leader-card">
            <div className="leader-avatar" style={{ background: person.accent_color || '#0B233B' }}>
              {person.initials || person.full_name.slice(0, 2).toUpperCase()}
            </div>
            <span className="card-kicker">{person.category}</span>
            <h3>{person.full_name}</h3>
            <p className="leader-role">{person.designation}</p>
            <small className="leader-qual">{person.qualification}</small>
            <p className="leader-bio">{person.bio}</p>
            <div className="card-meta-lines">
              <span><Mail size={13} /> {person.email}</span>
              <span><Phone size={13} /> {person.phone}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function OfficesView({ offices = [], onNavigate }) {
  return (
    <section className="page-shell section-pad">
      <PageHeading
        title="Administrative Offices"
        subtitle="Connect with statutory, academic, admissions, and student support offices across campus."
      />
      <div className="cards-grid-2">
        {offices.map((o) => (
          <article key={o.id} className="info-card">
            <span className="card-kicker">{o.category}</span>
            <h3>{o.office_name}</h3>
            <p className="info-head">Head: {o.head_name}</p>
            <p className="info-desc">{o.description}</p>
            <div className="card-meta-lines">
              <span><MapPin size={13} /> {o.location}</span>
              <span><Clock size={13} /> {o.office_hours}</span>
              <span><Mail size={13} /> {o.email}</span>
              <span><Phone size={13} /> {o.phone}</span>
            </div>
            <button type="button" className="btn-link-gold" onClick={() => onNavigate('admissions', 'contact')}>
              Send an enquiry <ArrowRight size={14} />
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

function AccreditationsView({ accreditations = [] }) {
  return (
    <section className="page-shell section-pad">
      <PageHeading
        title="Accreditations, Rankings & Recognitions"
        subtitle="National and international benchmarks validating Aditya University's institutional quality."
      />
      <div className="cards-grid-3">
        {accreditations.map((a) => (
          <article key={a.id} className="accred-card" style={{ borderTopColor: a.accent_color || '#BE9337' }}>
            <div className="accred-top">
              <Award size={22} color={a.accent_color || '#BE9337'} />
              <span className="ev-badge">{a.category}</span>
            </div>
            <div className="accred-grade">{a.grade_or_rank}</div>
            <h3>{a.title}</h3>
            <p className="accred-auth">{a.authority}</p>
            <p className="info-desc">{a.description}</p>
            <small className="accred-valid">{a.valid_period}</small>
          </article>
        ))}
      </div>
    </section>
  )
}

function GovernanceView({ governance = [] }) {
  const grouped = useMemo(() => {
    const map = {}
    governance.forEach((g) => {
      if (!map[g.body_name]) map[g.body_name] = []
      map[g.body_name].push(g)
    })
    return map
  }, [governance])

  return (
    <section className="page-shell section-pad">
      <PageHeading
        title="Governance"
        subtitle="Statutory bodies ensuring transparent, ethical, and accountable university administration."
      />
      <div className="gov-stack">
        {Object.entries(grouped).map(([bodyName, members]) => (
          <div key={bodyName} className="table-card">
            <div className="table-card-head">
              <Users size={18} />
              <h3>{bodyName}</h3>
            </div>
            <div className="table-scroll">
              <table className="au-table">
                <thead>
                  <tr>
                    <th>Member Name</th>
                    <th>Designation</th>
                    <th>Committee Role</th>
                    <th>Tenure</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id}>
                      <td><strong>{m.member_name}</strong></td>
                      <td>{m.designation}</td>
                      <td><span className="status-pill">{m.committee_role}</span></td>
                      <td>{m.tenure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ApprovalsView({ approvals = [] }) {
  return (
    <section className="page-shell section-pad">
      <PageHeading
        title="Approvals"
        subtitle="Government recognitions, statutory notifications, and regulatory body approvals."
      />
      <div className="table-card">
        <div className="table-scroll">
          <table className="au-table">
            <thead>
              <tr>
                <th>Authority</th>
                <th>Approval / Act No.</th>
                <th>Title & Scope</th>
                <th>Status</th>
                <th>Link</th>
              </tr>
            </thead>
            <tbody>
              {approvals.map((ap) => (
                <tr key={ap.id}>
                  <td><strong>{ap.authority}</strong></td>
                  <td className="mono-cell">{ap.approval_number}</td>
                  <td>
                    <div className="tbl-title">{ap.title}</div>
                    <small className="tbl-sub">{ap.summary}</small>
                  </td>
                  <td><span className="status-pill is-green">{ap.status}</span></td>
                  <td>
                    <a href={ap.reference_url} target="_blank" rel="noreferrer" className="tbl-ext">
                      View <ExternalLink size={13} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* =====================================================================
   ACADEMICS / PROGRAMS / RESEARCH / FACILITIES / ADMISSIONS VIEWS
   ===================================================================== */
function AcademicsView({ subTab, schools = [] }) {
  if (subTab === 'calendar') {
    return (
      <section className="page-shell section-pad">
        <PageHeading title="Academic Calendar" subtitle="Key academic, examination, and admission milestones for 2026-27." />
        <div className="table-card">
          <div className="table-scroll">
            <table className="au-table">
              <thead>
                <tr><th>Term</th><th>Milestone</th><th>Date</th><th>Category</th></tr>
              </thead>
              <tbody>
                {ACADEMIC_CALENDAR_ITEMS.map((item) => (
                  <tr key={item.milestone}>
                    <td>{item.term}</td>
                    <td><strong>{item.milestone}</strong></td>
                    <td>{item.date}</td>
                    <td><span className="status-pill">{item.type}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    )
  }

  if (subTab === 'curriculum' || subTab === 'examinations') {
    return (
      <section className="page-shell section-pad">
        <PageHeading
          title={subTab === 'curriculum' ? 'Regulations & Curriculum' : 'Examinations'}
          subtitle="Choice-Based Credit System (CBCS), outcome-based education, and continuous evaluation."
        />
        <TriColorCard>
          <p className="overview-lead-text">
            {subTab === 'curriculum'
              ? 'Aditya University implements a flexible, industry-integrated Choice-Based Credit System (CBCS) aligned with NEP 2020 guidelines.'
              : 'The Office of the Controller of Examinations manages transparent continuous internal evaluation, semester-end assessments, and digital transcripts.'}
          </p>
          <p className="overview-body-text">
            Students benefit from minors, honor specializations, global MOOC credit transfers, mandatory industrial internships, and capstone research projects co-mentored by industry leaders.
          </p>
        </TriColorCard>
      </section>
    )
  }

  return (
    <section className="page-shell section-pad">
      <PageHeading title="Schools & Departments" subtitle="Five multidisciplinary schools fostering academic depth and applied innovation." />
      <div className="cards-grid-2">
        {schools.map((s) => (
          <article key={s.id} className="info-card" style={{ borderLeft: `4px solid ${s.accent_color || '#0B5299'}` }}>
            <div className="school-head">
              <Building2 size={20} color={s.accent_color || '#0B5299'} />
              <h3>{s.name}</h3>
            </div>
            <p className="info-head">Dean: {s.dean_name}</p>
            <p className="info-desc">{s.description}</p>
            <div className="tag-list">
              {(s.departments || []).map((d) => <span key={d} className="soft-tag">{d}</span>)}
            </div>
            <div className="school-stats">
              <span><strong>{s.student_count.toLocaleString()}+</strong> Students</span>
              <span><strong>{s.faculty_count}</strong> Faculty</span>
              <span><strong>{s.labs_count}</strong> Labs</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ProgramsView({ subTab, programs = [], onSelectProgram, onOpenApply }) {
  const [search, setSearch] = useState('')
  const filtered = programs.filter((p) => {
    const levelMatch = subTab === 'all' || p.level === subTab
    const q = search.trim().toLowerCase()
    const textMatch = !q || p.title.toLowerCase().includes(q) || p.discipline.toLowerCase().includes(q) || p.code.toLowerCase().includes(q)
    return levelMatch && textMatch
  })

  return (
    <section className="page-shell section-pad">
      <PageHeading
        title={subTab === 'all' ? 'All Programs' : `${subTab} Programs`}
        subtitle="Browse multidisciplinary degrees pulled live from Supabase and enquire or apply directly."
      />
      <div className="filter-search-bar">
        <Search size={17} />
        <input
          type="search"
          placeholder="Filter by program name, discipline, or code (e.g. CSE, MBA, Forensic)…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="result-count">{filtered.length} programs</span>
      </div>
      <div className="cards-grid-3">
        {filtered.map((p) => (
          <article key={p.id} className="program-item-card">
            <div className="prog-top">
              <span className="ev-badge">{p.level}</span>
              <span className="mono-code">{p.code}</span>
            </div>
            <h3>{p.title}</h3>
            <p className="prog-meta">
              <GraduationCap size={14} /> {p.duration} · Intake {p.intake} · ₹{Number(p.tuition_per_year).toLocaleString()}/yr
            </p>
            <p className="info-desc">{p.eligibility}</p>
            <div className="tag-list">
              {(p.highlights || []).map((h) => <span key={h} className="soft-tag">{h}</span>)}
            </div>
            <div className="prog-actions">
              <button type="button" className="btn-outline btn-sm" onClick={() => onSelectProgram(p)}>
                Enquire
              </button>
              <button type="button" className="btn-navy btn-sm" onClick={() => onOpenApply(p.title)}>
                Apply
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ResearchView({ subTab, data, user, onNotify, onNavigate }) {
  if (subTab === 'collaborate') {
    return (
      <section className="page-shell section-pad">
        <PageHeading
          title="Submit Research Collaboration"
          subtitle="Partner with Aditya University on joint R&D, Centers of Excellence, consultancy, or patent development."
        />
        <TriColorCard>
          <ResearchCollabForm user={user} onNotify={onNotify} />
        </TriColorCard>
      </section>
    )
  }

  const page = data.pages?.find((p) => p.slug === 'research-overview')
  return (
    <section className="page-shell section-pad">
      <PageHeading title={page?.title || 'Research & Innovation'} />
      <TriColorCard>
        <p className="overview-lead-text">
          {page?.lead_text || 'Aditya University fosters a vibrant research ecosystem connecting faculty, scholars, and global industry partners.'}
        </p>
        <p className="overview-body-text">
          {page?.body_text || 'State-of-the-art laboratories accelerate translational research in AI, Renewable Energy, Smart Manufacturing, and Drug Discovery.'}
        </p>
        <div className="highlights-inline">
          {(page?.highlights || []).map((h) => (
            <div key={h.title} className="hl-box">
              <strong>{h.title}</strong>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
        <button type="button" className="btn-navy" onClick={() => onNavigate('research', 'collaborate')}>
          Propose a Collaboration
        </button>
      </TriColorCard>
    </section>
  )
}

function FacilitiesView({ subTab, facilities = [], user, onNotify, onNavigate }) {
  if (subTab === 'visit') {
    return (
      <section className="page-shell section-pad">
        <PageHeading
          title="Book a Campus Visit"
          subtitle="Pick your preferred date, time slot, group size, and campus tour areas — saved directly to Supabase."
        />
        <TriColorCard>
          <CampusVisitForm user={user} onNotify={onNotify} />
        </TriColorCard>
      </section>
    )
  }

  return (
    <section className="page-shell section-pad">
      <PageHeading
        title="Campus & Infrastructure"
        subtitle="Explore our 180+ acre green residential campus in Surampalem, Kakinada District."
      />
      <div className="cards-grid-2">
        {facilities.map((f) => (
          <article key={f.id} className="facility-card">
            {f.image_url && <img src={f.image_url} alt={f.name} className="fac-img" />}
            <div className="fac-body">
              <div className="ev-meta">
                <span className="ev-badge">{f.category}</span>
                <span className="ev-date">{f.capacity}</span>
              </div>
              <h3>{f.name}</h3>
              <p className="info-desc">{f.summary}</p>
              <div className="tag-list">
                {(f.features || []).map((ft) => <span key={ft} className="soft-tag">{ft}</span>)}
              </div>
              <small className="fac-time"><Clock size={13} /> {f.timings}</small>
            </div>
          </article>
        ))}
      </div>
      <div className="center-cta">
        <button type="button" className="btn-gold" onClick={() => onNavigate('facilities', 'visit')}>
          Schedule a Guided Campus Tour
        </button>
      </div>
    </section>
  )
}

function AdmissionsHubView({ subTab, data, user, grievanceCategory, onNotify }) {
  const configs = {
    apply: {
      title: 'Online Admission Application',
      subtitle: 'Complete multi-step form covering every input type integrated directly with Supabase PostgreSQL & Storage.',
      content: <AdmissionApplicationForm programs={data.programs} user={user} onNotify={onNotify} />,
    },
    scholarship: {
      title: 'Scholarship Eligibility Check',
      subtitle: 'Estimate your merit tuition fee waiver using interactive sliders and save your result to the database.',
      content: <ScholarshipCalculatorForm user={user} onNotify={onNotify} />,
    },
    callback: {
      title: 'Request a Callback',
      subtitle: 'Schedule a counseling call in your preferred language, date, and time slot.',
      content: <CallbackRequestForm programs={data.programs} user={user} onNotify={onNotify} />,
    },
    contact: {
      title: 'Contact & General Enquiry',
      subtitle: 'Send inquiries with urgency level, department routing, and file attachments to our team.',
      content: <ContactInquiryForm user={user} onNotify={onNotify} />,
    },
    feedback: {
      title: grievanceCategory && grievanceCategory.includes('Grievance') ? grievanceCategory : 'Grievance & 360° Feedback',
      subtitle: 'Student, Faculty, Gender & Ombudsman grievances, plus campus feedback with ratings, anonymous toggle & attachments.',
      content: (
        <GrievanceFeedbackForm
          key={grievanceCategory || 'default'}
          user={user}
          initialCategory={grievanceCategory || 'Academics & Teaching'}
          onNotify={onNotify}
        />
      ),
    },
  }
  const active = configs[subTab] || configs.apply
  return (
    <section className="page-shell section-pad">
      <PageHeading title={active.title} subtitle={active.subtitle} />
      <TriColorCard>{active.content}</TriColorCard>
    </section>
  )
}

export function PagesRouter(props) {
  const { activeSection, activeSubTab, data, user, grievanceCategory, onNavigate, onOpenApply, onSelectProgram, onSelectEvent, onNotify } = props

  if (activeSection === 'about') {
    if (activeSubTab === 'leadership') return <LeadershipView leadership={data.leadership} />
    if (activeSubTab === 'offices') return <OfficesView offices={data.offices} onNavigate={onNavigate} />
    if (activeSubTab === 'accreditations') return <AccreditationsView accreditations={data.accreditations} />
    if (activeSubTab === 'governance') return <GovernanceView governance={data.governance} />
    if (activeSubTab === 'approvals') return <ApprovalsView approvals={data.approvals} />
    return <OverviewView data={data} onNavigate={onNavigate} onOpenApply={() => onOpenApply('')} onSelectEvent={onSelectEvent} />
  }
  if (activeSection === 'academics') {
    return <AcademicsView subTab={activeSubTab} schools={data.schools} />
  }
  if (activeSection === 'programs') {
    return <ProgramsView subTab={activeSubTab} programs={data.programs} onSelectProgram={onSelectProgram} onOpenApply={onOpenApply} />
  }
  if (activeSection === 'research') {
    return <ResearchView subTab={activeSubTab} data={data} user={user} onNotify={onNotify} onNavigate={onNavigate} />
  }
  if (activeSection === 'facilities') {
    return <FacilitiesView subTab={activeSubTab} facilities={data.facilities} user={user} onNotify={onNotify} onNavigate={onNavigate} />
  }
  if (activeSection === 'admissions') {
    return <AdmissionsHubView subTab={activeSubTab} data={data} user={user} grievanceCategory={grievanceCategory} onNotify={onNotify} />
  }
  return <OverviewView data={data} onNavigate={onNavigate} onOpenApply={() => onOpenApply('')} onSelectEvent={onSelectEvent} />
}
