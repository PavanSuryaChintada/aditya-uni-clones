import { useState, useEffect } from 'react'
import {
  Briefcase,
  GraduationCap,
  Building2,
  Handshake,
  PhoneCall,
  Mail,
} from 'lucide-react'
import admissionsOpenImg from '../assets/admissions-open-student.jpg'
import whyStudyImg from '../assets/why-study-student.jpg'
import campusAerialImg from '../assets/campus-aerial.jpg'
import lifeAbhinayaImg from '../assets/life-abhinaya.jpg'
import lifeSportsImg from '../assets/life-sports.jpg'
import lifeNccImg from '../assets/life-ncc.jpg'
import lifeSpiritualImg from '../assets/life-spiritual.jpg'
import avatarSarathImg from '../assets/avatar-sarath.jpg'
import avatarDurgaImg from '../assets/avatar-durga.jpg'
import avatarKalyanImg from '../assets/avatar-kalyan.jpg'

const FALLBACK_PROGRAM_TABS = [
  {
    tab_key: 'btech',
    tab_label: 'B.Tech',
    heading: 'B.Tech Programs',
    program_name_match: 'B.Tech',
    items: [
      { text: 'B.Tech. – Agricultural Engineering' },
      { text: 'B.Tech. – Civil Engineering' },
      { text: 'B.Tech. – Computer Science and Engineering' },
      { text: 'B.Tech. – Artificial Intelligence & Machine Learning' },
      { text: 'B.Tech. – Computer Science and Engineering (Data Science)' },
      { text: 'B.Tech. – Electronics and Communication Engineering' },
      { text: 'B.Tech. – Electrical and Electronics Engineering' },
      { text: 'B.Tech. – Mechanical Engineering' },
      { text: 'B.Tech. – Mining Engineering' },
      { text: 'B.Tech. – Petroleum Technology' },
      { text: 'B.Tech. – Computer Science and Engineering in Association with ', partner: 'SAP' },
      { text: 'B.Tech. – Computer Science and Engineering in Association with ', partner: 'Google Cloud' },
      { text: 'B.Tech. – Artificial Intelligence & Machine Learning in Association with ', partner: 'Microsoft' },
      { text: 'B.Tech. – Artificial Intelligence & Machine Learning in Association with ', partner: 'Google' },
      { text: 'B.Tech. – Computer Science and Engineering (Data Science) in Association with ', partner: 'Google Cloud' },
    ],
  },
  {
    tab_key: 'bba',
    tab_label: 'BBA',
    heading: 'BBA Programs',
    program_name_match: 'BBA',
    items: [
      { text: 'BBA – General Management' },
      { text: 'BBA – Business Analytics' },
      { text: 'BBA – Digital Marketing' },
      { text: 'BBA – Finance & Banking' },
      { text: 'BBA – Entrepreneurship & Family Business' },
      { text: 'BBA – International Business' },
    ],
  },
  {
    tab_key: 'bsc',
    tab_label: 'B.Sc',
    heading: 'B.Sc Programs',
    program_name_match: 'B.Sc',
    items: [
      { text: 'B.Sc. (Hons.) – Agriculture' },
      { text: 'B.Sc. – Artificial Intelligence & Data Science' },
      { text: 'B.Sc. – Computer Science' },
      { text: 'B.Sc. – Forensic Science' },
      { text: 'B.Sc. – Biotechnology' },
      { text: 'B.Sc. – Food Technology' },
    ],
  },
  {
    tab_key: 'bca',
    tab_label: 'BCA',
    heading: 'BCA Programs',
    program_name_match: 'BCA',
    items: [
      { text: 'BCA – Computer Applications' },
      { text: 'BCA – Artificial Intelligence & Cloud Computing' },
      { text: 'BCA – Data Analytics' },
      { text: 'BCA – Cyber Security & Full Stack Development' },
    ],
  },
  {
    tab_key: 'pharmacy',
    tab_label: 'Pharmacy',
    heading: 'Pharmacy Programs',
    program_name_match: 'B.Pharm',
    items: [
      { text: 'B.Pharm – Bachelor of Pharmacy' },
      { text: 'M.Pharm – Pharmaceutics' },
      { text: 'M.Pharm – Pharmacology' },
      { text: 'M.Pharm – Pharmaceutical Analysis' },
      { text: 'Pharm.D – Doctor of Pharmacy (6 Years Integrated)' },
      { text: 'Pharm.D – Post Baccalaureate (3 Years)' },
    ],
  },
  {
    tab_key: 'mtech',
    tab_label: 'M.Tech',
    heading: 'M.Tech Programs',
    program_name_match: 'M.Tech',
    items: [
      { text: 'M.Tech. – Computer Science & Engineering' },
      { text: 'M.Tech. – Artificial Intelligence & Machine Learning' },
      { text: 'M.Tech. – VLSI Design & Embedded Systems' },
      { text: 'M.Tech. – Power Electronics & Drives' },
      { text: 'M.Tech. – Structural Engineering' },
      { text: 'M.Tech. – Thermal Engineering' },
    ],
  },
  {
    tab_key: 'mba',
    tab_label: 'MBA',
    heading: 'MBA Programs',
    program_name_match: 'MBA',
    items: [
      { text: 'MBA – Finance' },
      { text: 'MBA – Marketing' },
      { text: 'MBA – Human Resource Management' },
      { text: 'MBA – Business Analytics' },
      { text: 'MBA – Operations & Supply Chain Management' },
      { text: 'MBA – Agribusiness Management' },
    ],
  },
  {
    tab_key: 'mca',
    tab_label: 'MCA',
    heading: 'MCA Programs',
    program_name_match: 'MCA',
    items: [
      { text: 'MCA – Master of Computer Applications' },
      { text: 'MCA – Cloud Computing & DevOps' },
      { text: 'MCA – Artificial Intelligence & Data Science' },
    ],
  },
  {
    tab_key: 'msc',
    tab_label: 'M.Sc',
    heading: 'M.Sc Programs',
    program_name_match: 'M.Sc',
    items: [
      { text: 'M.Sc. – Computer Science' },
      { text: 'M.Sc. – Data Science' },
      { text: 'M.Sc. – Organic Chemistry' },
      { text: 'M.Sc. – Analytical Chemistry' },
      { text: 'M.Sc. – Microbiology' },
    ],
  },
  {
    tab_key: 'phd',
    tab_label: 'Ph.D',
    heading: 'Ph.D Programs',
    program_name_match: 'Ph.D',
    items: [
      { text: 'Ph.D. – Computer Science & Engineering' },
      { text: 'Ph.D. – Electronics & Communication Engineering' },
      { text: 'Ph.D. – Electrical & Electronics Engineering' },
      { text: 'Ph.D. – Mechanical & Civil Engineering' },
      { text: 'Ph.D. – Management Studies' },
      { text: 'Ph.D. – Pharmaceutical Sciences' },
      { text: 'Ph.D. – Basic Sciences & Humanities' },
    ],
  },
]

const FALLBACK_RANKINGS = [
  { brand_key: 'academic-insights', brand_label: 'THE ACADEMIC INSIGHTS', subtitle: "INDIA'S TOP 50 ENGINEERING COLLEGES SURVEY", rank_text: '27th Rank' },
  { brand_key: 'times-engineering', brand_label: 'TIMES ENGINEERING', subtitle: 'TIMES ENGINEERING', rank_text: '14th Rank' },
  { brand_key: 'the-week', brand_label: 'THE WEEK', subtitle: 'TECHNICAL UNIVERSITIES IN INDIA', rank_text: '36th Rank' },
  { brand_key: 'r-world', brand_label: 'R World Institutional Ranking', subtitle: 'GREEN RANKING', rank_text: 'PLATINUM BAND' },
  { brand_key: 'dataquest', brand_label: 'DATAQUEST', subtitle: 'TOP ENGINEERING COLLEGES SOUTH ZONE', rank_text: 'Top 25' },
  { brand_key: 'nirf', brand_label: 'NIRF', subtitle: 'MINISTRY OF EDUCATION, INDIA', rank_text: '151-200 Band' },
]

const FALLBACK_PLACEMENTS = [
  { stat_key: 'highest', icon_name: 'briefcase', value_text: '39.6 LPA', label_line1: 'Highest Package', label_line2: null },
  { stat_key: 'placed-2025', icon_name: 'grad', value_text: '3024+', label_line1: 'Students Placed in 2025', label_line2: null },
  { stat_key: 'placed-2026', icon_name: 'grad', value_text: '1900+', label_line1: 'Students Placed in 2026*', label_line2: 'Still Counting...' },
  { stat_key: 'average', icon_name: 'briefcase', value_text: '4.11 LPA', label_line1: 'Average Package', label_line2: null },
  { stat_key: 'companies', icon_name: 'building', value_text: '260+', label_line1: 'Companies', label_line2: '(100+ International) in 2025' },
  { stat_key: 'assistance', icon_name: 'handshake', value_text: '100%', label_line1: 'Placement Assistance', label_line2: null },
]

const FALLBACK_TESTIMONIALS = [
  {
    student_name: 'M Sarath Chandra',
    department: 'Computer Science and Engineering',
    headline: 'My Gateway to a Successful Career',
    quote:
      "The greatest success for an engineering student would be to get an opportunity to kick start their career in a reputed organization with a good package. This I was able to find in Aditya which has given me the best by driving out the best from me. Aditya made me to take life seriously and challengingly in the campus. It trained me to be always in win-win situation and helped me get a job in MNC, CONTROL's with a huge package. The vast hands-on experience and enriching helped me bag this.",
    avatar_key: 'sarath',
  },
  {
    student_name: 'M Durga Prasanna',
    department: 'Electronics and Communication Engineering',
    headline: 'A Supportive Community That Nurtured My Growth',
    quote:
      "Life in Aditya is cozy and the warmth of the management, faculty and other staff makes me and my parents to be a part of this good college. The superiors take utmost care to hone the skills of students in all aspects. Administration is great because we have all the activities for the students. It was my immense luck and fortune to be the part of this abode of learning. It helped me to grow. The entire faculty and department leaves no stone unturned to shape one's future.",
    avatar_key: 'durga',
  },
  {
    student_name: 'M Sri Durga Kalyan',
    department: 'Petroleum Technology',
    headline: 'From Classroom to Real-World Impact',
    quote:
      'A conducive environment marked my learning at Aditya college. A fine balance of academics and co-curricular activities made me to rethink about my future fostering my ideas to reality. A great support rendered by the teaching fraternity leveraged my skills to prove my talent researching fossil fuels to bio fuels.',
    avatar_key: 'kalyan',
  },
]

const AVATAR_MAP = {
  sarath: avatarSarathImg,
  durga: avatarDurgaImg,
  kalyan: avatarKalyanImg,
}

const RECRUITER_PAGES = [
  ['hp', 'ibm', 'pwc'],
  ['tcs', 'infosys', 'microsoft'],
  ['accenture', 'deloitte', 'amazon'],
  ['wipro', 'cognizant', 'capgemini'],
]

const LIFE_CARDS = [
  { key: 'abhinaya', title: 'ABHINAYA CLUB', image: lifeAbhinayaImg },
  { key: 'sports', title: 'SPORTS IN ACTION', image: lifeSportsImg },
  { key: 'ncc', title: 'INCLUSIVE ECOSYSTEM', image: lifeNccImg },
  { key: 'spiritual', title: 'SPIRITUAL HARMONY', image: lifeSpiritualImg },
]

function DotGrid() {
  return (
    <div className="au-dot-grid" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  )
}

function RankingLogo({ brandKey, label }) {
  if (brandKey === 'academic-insights') {
    return (
      <div className="rk-logo rk-insights">
        <span>THE ACADEMIC</span>
        <strong>INSIGHTS</strong>
      </div>
    )
  }
  if (brandKey === 'times-engineering') {
    return (
      <div className="rk-logo rk-times">
        <span>TIMES</span>
        <strong>ENGINEERING</strong>
      </div>
    )
  }
  if (brandKey === 'the-week') {
    return <div className="rk-logo rk-week">THEWEEK</div>
  }
  if (brandKey === 'r-world') {
    return (
      <div className="rk-logo rk-rworld">
        <span className="rk-rw-r">R</span>
        <span className="rk-rw-text">World Institutional<br />RANKING</span>
        <span className="rk-rw-bars">
          <i style={{ background: '#0077B6' }} />
          <i style={{ background: '#E53935' }} />
          <i style={{ background: '#FDD835' }} />
          <i style={{ background: '#43A047' }} />
        </span>
      </div>
    )
  }
  if (brandKey === 'dataquest') {
    return <div className="rk-logo rk-dataquest">{label}</div>
  }
  return <div className="rk-logo rk-nirf">{label}</div>
}

function RecruiterLogo({ name }) {
  if (name === 'hp') {
    return (
      <svg viewBox="0 0 120 120" className="rec-svg-hp" aria-label="HP">
        <circle cx="60" cy="60" r="54" fill="#0096D6" />
        <text x="58" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="68" fontStyle="italic" fontWeight="800" fontFamily="Arial, sans-serif">
          hp
        </text>
      </svg>
    )
  }
  if (name === 'ibm') {
    return (
      <svg viewBox="0 0 220 90" className="rec-svg-ibm" aria-label="IBM">
        <defs>
          <pattern id="ibmStripes" width="220" height="10" patternUnits="userSpaceOnUse">
            <rect width="220" height="5.5" fill="#054ADA" />
          </pattern>
        </defs>
        <text x="110" y="72" textAnchor="middle" fontSize="82" fontWeight="900" fontFamily="Georgia, serif" letterSpacing="4" fill="url(#ibmStripes)">
          IBM
        </text>
      </svg>
    )
  }
  if (name === 'pwc') {
    return (
      <svg viewBox="0 0 190 100" className="rec-svg-pwc" aria-label="PwC">
        <g transform="translate(86, 8)">
          <rect x="18" y="0" width="24" height="16" fill="#E0301E" />
          <rect x="10" y="16" width="26" height="16" fill="#EB8C00" />
          <rect x="30" y="14" width="18" height="22" fill="#D04A02" />
          <rect x="2" y="28" width="22" height="14" fill="#FFB600" />
          <rect x="22" y="30" width="16" height="12" fill="#DB536A" />
        </g>
        <text x="86" y="82" textAnchor="middle" fontSize="50" fontWeight="700" fontFamily="Georgia, serif" fill="#111111">
          pwc
        </text>
      </svg>
    )
  }
  const labels = {
    tcs: { text: 'TCS', sub: 'Tata Consultancy Services', color: '#0B4B90' },
    infosys: { text: 'Infosys', sub: 'Navigate your next', color: '#007CC3' },
    microsoft: { text: 'Microsoft', sub: 'Global Tech Partner', color: '#2F2F2F' },
    accenture: { text: 'accenture', sub: 'High performance. Delivered.', color: '#A100FF' },
    deloitte: { text: 'Deloitte.', sub: 'Audit · Consulting · Advisory', color: '#222222' },
    amazon: { text: 'amazon', sub: 'Work hard. Have fun.', color: '#232F3E' },
    wipro: { text: 'wipro', sub: 'Ambitions Realized', color: '#341C53' },
    cognizant: { text: 'cognizant', sub: 'Engineering Modern Business', color: '#0033A0' },
    capgemini: { text: 'Capgemini', sub: 'Get the future you want', color: '#0070AD' },
  }
  const item = labels[name] || { text: name.toUpperCase(), sub: '', color: '#0B4B90' }
  return (
    <div className="rec-word-logo">
      <strong style={{ color: item.color }}>{item.text}</strong>
      {item.sub && <span>{item.sub}</span>}
    </div>
  )
}

function PlacementIcon({ name }) {
  if (name === 'grad') return <GraduationCap size={32} strokeWidth={2} />
  if (name === 'building') return <Building2 size={32} strokeWidth={2} />
  if (name === 'handshake') return <Handshake size={32} strokeWidth={2} />
  return <Briefcase size={32} strokeWidth={2} />
}

export function LandingSections({
  programTabs,
  rankings,
  placementStats,
  testimonials,
  programs,
  onSelectProgram,
  onOpenBrochure,
}) {
  const tabsData = programTabs && programTabs.length > 0 ? programTabs : FALLBACK_PROGRAM_TABS
  const rankingsData = rankings && rankings.length > 0 ? rankings : FALLBACK_RANKINGS
  const statsData = placementStats && placementStats.length > 0 ? placementStats : FALLBACK_PLACEMENTS
  const testimonialsData = testimonials && testimonials.length > 0 ? testimonials : FALLBACK_TESTIMONIALS

  const [activeTabKey, setActiveTabKey] = useState('btech')
  const [rankingOffset, setRankingOffset] = useState(0)
  const [recruiterPage, setRecruiterPage] = useState(0)

  const activeTab = tabsData.find((t) => t.tab_key === activeTabKey) || tabsData[0]
  const items = Array.isArray(activeTab?.items) ? activeTab.items : []
  const mid = Math.ceil(items.length / 2)
  const colLeft = items.slice(0, mid)
  const colRight = items.slice(mid)

  useEffect(() => {
    const timer = setInterval(() => {
      setRankingOffset((prev) => (prev + 1) % rankingsData.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [rankingsData.length])

  useEffect(() => {
    const timer = setInterval(() => {
      setRecruiterPage((prev) => (prev + 1) % RECRUITER_PAGES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const visibleRankings = Array.from({ length: 3 }).map(
    (_, idx) => rankingsData[(rankingOffset + idx) % rankingsData.length]
  )

  const handleProgramItemClick = (matchName) => {
    const found = programs.find((p) => p.name.toLowerCase() === (matchName || '').toLowerCase())
    if (found) {
      onSelectProgram(found.id)
    } else {
      const el = document.getElementById('apply-form')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <div className="replica-sections">
      {/* ===== 2. Admissions Open (2026-27) ===== */}
      <section className="admissions-open-section">
        <DotGrid />
        <div className="container admissions-open-grid">
          <div className="admissions-open-copy">
            <h2>Admissions Open (2026-27)</h2>
            <p>
              Our university has become a leader in engineering education, research and
              technology. Aditya offers a dynamic learning environment that fosters intellectual
              growth, creativity and the drive to address real-world challenges.
            </p>
          </div>
          <div className="admissions-open-media">
            <div className="beveled-photo-frame">
              <img src={admissionsOpenImg} alt="Aditya University student at laptop giving thumbs up" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. Programs Offered ===== */}
      <section className="programs-offered-band" id="programs">
        {/* Giant white sun flame watermark on left edge */}
        <svg className="sun-watermark-left" viewBox="0 0 220 340" fill="none" aria-hidden="true">
          <g transform="translate(0, 170)">
            <circle cx="0" cy="0" r="56" stroke="#FFFFFF" strokeWidth="14" fill="none" />
            {[-78, -52, -26, 0, 26, 52, 78].map((deg) => (
              <path
                key={deg}
                d="M66 0 C88 -12, 108 6, 134 -6 C114 14, 92 10, 66 8 Z"
                fill="#FFFFFF"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="88" cy="-86" r="8" fill="#FFFFFF" />
            <circle cx="104" cy="0" r="8" fill="#FFFFFF" />
            <circle cx="84" cy="88" r="8" fill="#FFFFFF" />
          </g>
        </svg>

        <div className="container programs-offered-inner">
          <h2 className="band-heading">
            Programs <span>Offered</span>
          </h2>

          <div className="programs-tab-bar" role="tablist" aria-label="Program categories">
            {tabsData.map((tab) => (
              <button
                key={tab.tab_key}
                type="button"
                role="tab"
                aria-selected={tab.tab_key === activeTab.tab_key}
                className={`programs-tab-btn ${tab.tab_key === activeTab.tab_key ? 'active' : ''}`}
                onClick={() => setActiveTabKey(tab.tab_key)}
              >
                {tab.tab_label}
              </button>
            ))}
          </div>

          <div className="programs-double-frame">
            <div className="programs-white-card">
              <h3>{activeTab.heading}</h3>
              <div className="programs-bullets-grid">
                <ul>
                  {colLeft.map((item, idx) => (
                    <li key={idx}>
                      <button
                        type="button"
                        className="prog-bullet-link"
                        onClick={() => handleProgramItemClick(activeTab.program_name_match)}
                      >
                        {item.text}
                        {item.partner && <strong>{item.partner}</strong>}
                      </button>
                    </li>
                  ))}
                </ul>
                <ul>
                  {colRight.map((item, idx) => (
                    <li key={idx}>
                      <button
                        type="button"
                        className="prog-bullet-link"
                        onClick={() => handleProgramItemClick(activeTab.program_name_match)}
                      >
                        {item.text}
                        {item.partner && <strong>{item.partner}</strong>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. Why Study at Aditya University ===== */}
      <section className="why-study-section" id="why-study">
        <DotGrid />
        <div className="container why-study-grid">
          <div className="why-study-copy">
            <h2>
              Why Study at <span>Aditya University</span>
            </h2>
            <ul className="why-study-list">
              <li>100% Placements for all registered and eligible students.</li>
              <li>3000+ Placement offers from 260+ Industry-connect Companies.</li>
              <li>250+ Doctoral faculty in varied research domains.</li>
              <li>3000+ Paper Publications in SCI/SCOPUS indexed Journals.</li>
              <li>Govt.-funded Sponsored projects worth Rs 16.3 Crores.</li>
              <li>800+ Patents by faculty &amp; students.</li>
              <li>500+ Faculty with rich industry, academia and research experience.</li>
              <li>42 Functional MoUs with various MNCs.</li>
              <li>
                Internships in globally acclaimed MNCs to hone futuristic technical skills in
                students.
              </li>
            </ul>
            <p className="why-study-closing">
              Foreign Language Learning via the Centre for Foreign Languages to improve
              International Placements.
            </p>
          </div>
          <div className="why-study-media">
            <div className="orange-offset-frame">
              <img src={whyStudyImg} alt="Smiling Aditya University engineering student with books" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. About Aditya University (Full-bleed split) ===== */}
      <section className="about-split-section" id="about">
        <div className="about-aerial-col">
          <img src={campusAerialImg} alt="Aerial view of Aditya University campus" />
        </div>
        <div className="about-copy-col">
          <div className="about-copy-inner">
            <h2>
              About <span>Aditya University</span>
            </h2>
            <p>
              Aditya University is a leading institution of higher education dedicated to
              nurturing knowledge, innovation and excellence with a strong academic foundation
              and a student-centric approach, our University strives to prepare learners for
              global challenges. University offers a wide spectrum of undergraduate,
              postgraduate and doctoral programs across diverse disciplines, designed to blend
              theoretical learning with practical application. Supported by experienced faculty,
              modern infrastructure and a vibrant campus environment, Aditya University fosters
              holistic development, critical thinking and research-driven learning, empowering
              students to achieve academic success and professional growth.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 6. Ranking and Accreditations ===== */}
      <section className="rankings-carousel-section">
        <div className="container">
          <h2 className="section-dual-title">
            Ranking and <span>Accreditations</span>
          </h2>

          <div className="rankings-track">
            {visibleRankings.map((rk) => (
              <div key={rk.brand_key} className="ranking-pill-card">
                <div className="ranking-pill-logo">
                  <RankingLogo brandKey={rk.brand_key} label={rk.brand_label} />
                </div>
                <div className="ranking-pill-divider" />
                <div className="ranking-pill-info">
                  <div className="ranking-pill-sub">{rk.subtitle}</div>
                  <div className="ranking-pill-rank">{rk.rank_text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="carousel-dots" role="tablist" aria-label="Ranking slides">
            {rankingsData.map((rk, i) => (
              <button
                key={rk.brand_key}
                type="button"
                aria-label={`Show ranking slide ${i + 1}`}
                className={`c-dot ${i === rankingOffset ? 'active' : ''}`}
                onClick={() => setRankingOffset(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 7. Placements Banner ===== */}
      <section className="placements-navy-section" id="placements">
        <div className="container placements-inner">
          {/* Flat vector illustration matching Screenshot 5 */}
          <svg className="placements-hero-svg" viewBox="0 0 280 120" fill="none" aria-hidden="true">
            {/* Desk */}
            <rect x="28" y="96" width="224" height="7" rx="3" fill="#4BA3C7" />
            <rect x="40" y="103" width="200" height="5" fill="#175C8D" />
            {/* Books left */}
            <rect x="46" y="84" width="38" height="12" rx="2" fill="#E84B3C" />
            <rect x="49" y="74" width="32" height="10" rx="2" fill="#F6B93B" />
            <rect x="52" y="65" width="26" height="9" rx="2" fill="#FFFFFF" />
            {/* Trophy right */}
            <path d="M214 58 h22 v10 c0 7 -5 11 -11 11 s-11 -4 -11 -11 Z" fill="#F05819" />
            <rect x="223" y="79" width="4" height="9" fill="#F05819" />
            <rect x="216" y="88" width="18" height="8" rx="1" fill="#F6B93B" />
            {/* Checklist card right */}
            <rect x="190" y="56" width="22" height="40" rx="2" fill="#EAF2F8" />
            <line x1="194" y1="64" x2="208" y2="64" stroke="#0B4B90" strokeWidth="2" />
            <line x1="194" y1="72" x2="208" y2="72" stroke="#0B4B90" strokeWidth="2" />
            <line x1="194" y1="80" x2="208" y2="80" stroke="#F05819" strokeWidth="2" />
            {/* Coffee cup */}
            <rect x="92" y="80" width="14" height="16" rx="2" fill="#F05819" />
            {/* Person torso */}
            <path d="M126 52 Q142 46 158 52 L166 96 H118 Z" fill="#FFFFFF" />
            <path d="M126 52 L142 74 L158 52 L166 96 H118 Z" fill="#F2992E" opacity="0.92" />
            {/* Head + hair */}
            <circle cx="142" cy="34" r="14" fill="#F2B896" />
            <path d="M127 33 C126 16, 158 14, 157 34 C154 24, 134 22, 127 33Z" fill="#1F2937" />
            <circle cx="155" cy="24" r="5" fill="#1F2937" />
            {/* Laptop */}
            <path d="M112 72 H174 L168 96 H118 Z" fill="#2C3E50" />
            <circle cx="143" cy="84" r="3" fill="#CBD5E1" />
          </svg>

          <h2 className="placements-heading">Placements</h2>

          <div className="placements-stats-grid">
            {statsData.slice(0, 6).map((stat, idx) => (
              <div
                key={stat.stat_key}
                className={`placement-stat-cell ${idx % 3 !== 2 ? 'with-divider' : ''}`}
              >
                <div className="placement-icon-box">
                  <PlacementIcon name={stat.icon_name} />
                </div>
                <div className="placement-value">{stat.value_text}</div>
                <div className="placement-label">{stat.label_line1}</div>
                {stat.label_line2 && (
                  <div className="placement-label-sub">{stat.label_line2}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 8. Our Top Recruiters ===== */}
      <section className="recruiters-section">
        <div className="container">
          <h2 className="section-dual-title">
            Our <span>Top Recruiters</span>
          </h2>

          <div className="recruiters-grid">
            {RECRUITER_PAGES[recruiterPage].map((name) => (
              <div key={name} className="recruiter-logo-box">
                <RecruiterLogo name={name} />
              </div>
            ))}
          </div>

          <div className="recruiter-dots">
            {RECRUITER_PAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Recruiter page ${idx + 1}`}
                className={`r-dot ${idx === recruiterPage ? 'active' : ''}`}
                onClick={() => setRecruiterPage(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. Students Testimonials ===== */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-dual-title">
            Students <span>Testimonials</span>
          </h2>

          <div className="testimonials-grid">
            {testimonialsData.slice(0, 3).map((item, idx) => (
              <article
                key={item.student_name}
                className={`testimonial-card ${idx === 2 ? 'centered-card' : ''}`}
              >
                <span className="testimonial-quote-mark" aria-hidden="true">
                  ”
                </span>
                <div className="testimonial-header">
                  <img
                    src={AVATAR_MAP[item.avatar_key] || avatarSarathImg}
                    alt={item.student_name}
                    className="testimonial-avatar"
                  />
                  <div className="testimonial-student-meta">
                    <strong>{item.student_name}</strong>
                    <div className="testimonial-meta-line" />
                    <span>{item.department}</span>
                  </div>
                </div>
                <div className="testimonial-body">
                  <h3>{item.headline}</h3>
                  <p>{item.quote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 10. Life at Aditya University ===== */}
      <section className="campus-life-section">
        <div className="container">
          <h2 className="section-dual-title">
            Life at <span>Aditya University</span>
          </h2>

          <div className="campus-life-grid">
            {LIFE_CARDS.map((card, idx) => (
              <article
                key={card.key}
                className={`campus-life-card ${idx === 3 ? 'centered-life-card' : ''}`}
              >
                <div className="life-photo-wrap">
                  <img src={card.image} alt={card.title} />
                  <div className="life-social-rail" aria-label={`Share ${card.title}`}>
                    <a href="#top" aria-label="Facebook" className="soc-pill fb">f</a>
                    <a href="#top" aria-label="Twitter" className="soc-pill tw">𝕏</a>
                    <a href="#top" aria-label="Instagram" className="soc-pill ig">
                      <span className="ig-ring" />
                    </a>
                  </div>
                </div>
                <h3>{card.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 11. Dark Navy Footer (exact replica of Screenshot 9) ===== */}
      <footer className="replica-footer">
        <div className="container replica-footer-inner">
          <div className="help-desk-panel">
            <h3>Admissions Help Desk</h3>
            <div className="footer-orange-rule center" />
            <div className="help-desk-contacts">
              <a href="tel:+917095076664" className="help-desk-item">
                <span className="help-icon-square">
                  <PhoneCall size={20} strokeWidth={2.2} />
                </span>
                <div>
                  <small>Contact Us</small>
                  <strong>+91 70950 76664</strong>
                </div>
              </a>
              <a href="mailto:info@adityauniversity.in" className="help-desk-item">
                <span className="help-icon-square">
                  <Mail size={20} strokeWidth={2.2} />
                </span>
                <div>
                  <small>E - Mail Us</small>
                  <strong>info@adityauniversity.in</strong>
                </div>
              </a>
            </div>
          </div>

          <div className="quick-links-col">
            <h3>Quick Links</h3>
            <div className="footer-orange-rule" />
            <ul>
              <li><a href="#about">About Aditya University</a></li>
              <li><a href="#why-study">Why Join Aditya University</a></li>
              <li>
                <button type="button" className="footer-link-btn" onClick={onOpenBrochure}>
                  Fee Structure &amp; Scholarships
                </button>
              </li>
              <li><a href="#programs">Programs</a></li>
            </ul>
          </div>
        </div>

        <div className="replica-copyright-bar">
          <div className="container copyright-inner">
            <span className="copyright-spacer" aria-hidden="true" />
            <p>© CopyRight All rights reserved by Aditya University</p>
            <div className="footer-social-icons" aria-label="Follow Aditya University">
              <a href="#top" className="fs-icon ig" aria-label="Instagram">
                <span className="ig-mini" />
              </a>
              <a href="#top" className="fs-icon x" aria-label="X">𝕏</a>
              <a href="#top" className="fs-icon li" aria-label="LinkedIn">in</a>
              <a href="#top" className="fs-icon fb" aria-label="Facebook">f</a>
              <a href="#top" className="fs-icon yt" aria-label="YouTube">▶</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
