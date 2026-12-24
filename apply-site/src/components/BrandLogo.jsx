export function BrandLogo() {
  return (
    <a href="#top" className="brand-lockup" aria-label="Aditya University Home">
      <svg
        className="brand-emblem"
        viewBox="0 0 110 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer orbit ring */}
        <circle cx="55" cy="55" r="49" stroke="#184C8F" strokeWidth="1.8" />
        <circle cx="55" cy="55" r="42" stroke="#184C8F" strokeWidth="1.1" strokeDasharray="3 2" />
        {/* Middle orbit */}
        <ellipse cx="55" cy="55" rx="34" ry="22" stroke="#184C8F" strokeWidth="1.2" transform="rotate(-32 55 55)" />
        <ellipse cx="55" cy="55" rx="34" ry="22" stroke="#184C8F" strokeWidth="1.2" transform="rotate(32 55 55)" />
        {/* Orbital node dots */}
        <circle cx="55" cy="6" r="3" fill="#184C8F" />
        <circle cx="97" cy="31" r="2.6" fill="#184C8F" />
        <circle cx="97" cy="79" r="2.6" fill="#184C8F" />
        <circle cx="55" cy="104" r="3" fill="#184C8F" />
        <circle cx="13" cy="79" r="2.6" fill="#184C8F" />
        <circle cx="13" cy="31" r="2.6" fill="#184C8F" />
        <circle cx="29" cy="24" r="2.2" fill="#EB6424" />
        <circle cx="81" cy="86" r="2.2" fill="#EB6424" />
        {/* Inner blue ring */}
        <circle cx="55" cy="55" r="25" stroke="#184C8F" strokeWidth="1.5" fill="#FFFFFF" />
        {/* Sun flame rays */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30
          return (
            <path
              key={angle}
              d="M55 31 C57.5 36, 58.5 39, 55 43 C51.5 39, 52.5 36, 55 31Z"
              fill={i % 2 === 0 ? '#EB6424' : '#F38B2C'}
              transform={`rotate(${angle} 55 55)`}
            />
          )
        })}
        {/* Inner sunburst circle + stylized A */}
        <circle cx="55" cy="55" r="13" fill="#EB6424" />
        <path
          d="M55 46 L62.5 62.5 H58.7 L57.2 58.9 H52.8 L51.3 62.5 H47.5 L55 46Z M55 51.3 L53.6 55.8 H56.4 L55 51.3Z"
          fill="#FFFFFF"
        />
      </svg>
      <div className="brand-wordmark">
        <span className="brand-aditya">ADITYA</span>
        <span className="brand-university">UNIVERSITY</span>
      </div>
    </a>
  )
}

export function AccreditationBadges() {
  return (
    <div className="accreditation-strip" aria-label="University Accreditations and Rankings">
      {/* NIRF */}
      <div className="acc-badge acc-nirf">
        <div className="nirf-top">
          <span className="nirf-icon" aria-hidden="true"></span>
          <span className="nirf-label">nirf</span>
        </div>
        <div className="acc-divider" />
        <div className="nirf-sub">Rank Band</div>
        <div className="nirf-val">151-200</div>
      </div>

      {/* NAAC */}
      <div className="acc-badge acc-naac">
        <div className="naac-header">ACCREDITED BY</div>
        <div className="naac-title">NAAC</div>
        <div className="naac-pill">
          <strong>A++</strong> <span>GRADE</span>
        </div>
      </div>

      {/* NBA */}
      <div className="acc-badge acc-nba">
        <div className="nba-mark">
          <span className="nba-n">N</span>
          <span className="nba-b">B</span>
          <span className="nba-a">A</span>
        </div>
        <div className="nba-tier">TIER 1</div>
        <div className="nba-sub">ACCREDITED</div>
      </div>

      {/* THE Impact Rank */}
      <div className="acc-badge acc-the">
        <svg viewBox="0 0 36 36" className="the-icon" aria-hidden="true">
          <polygon points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5" fill="none" stroke="#E5243B" strokeWidth="3.2" />
          <polygon points="18,8 27,13 27,23 18,28 9,23 9,13" fill="none" stroke="#DDA63A" strokeWidth="2.4" />
          <polygon points="18,12 23,15 23,21 18,24 13,21 13,15" fill="none" stroke="#19486A" strokeWidth="2" />
          <circle cx="18" cy="18" r="3" fill="#4C9F38" />
        </svg>
        <div className="the-text">
          <span>TIMES HIGHER</span>
          <span>EDUCATION</span>
          <strong>IMPACT RANK</strong>
        </div>
      </div>

      {/* QS I-Gauge Diamond */}
      <div className="acc-badge acc-qs">
        <div className="qs-top">DIAMOND</div>
        <div className="qs-bar">
          <span className="qs-logo">QS</span>
          <span className="qs-gauge">I-GAUGE</span>
        </div>
        <div className="qs-sub">INDIAN UNIVERSITY RATING</div>
      </div>
    </div>
  )
}
