export function AdityaEmblem({ size = 46 }) {
  const outerRays = Array.from({ length: 16 }, (_, i) => i * 22.5)
  const innerRays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" stroke="#184C82" strokeWidth="2.4" fill="#FFFFFF" />
      <circle cx="50" cy="50" r="40" stroke="#184C82" strokeWidth="1.2" strokeDasharray="3 2.2" />
      <circle cx="50" cy="50" r="32" stroke="#184C82" strokeWidth="1.5" />
      {outerRays.map((deg) => (
        <line
          key={`o-${deg}`}
          x1="50"
          y1="10"
          x2="50"
          y2="16"
          stroke="#184C82"
          strokeWidth={deg % 45 === 0 ? '2' : '1.2'}
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="22" fill="#FFF3EC" stroke="#D95E2C" strokeWidth="1.6" />
      {innerRays.map((deg) => (
        <line
          key={`i-${deg}`}
          x1="50"
          y1="28"
          x2="50"
          y2="35"
          stroke="#D95E2C"
          strokeWidth="2.2"
          strokeLinecap="round"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="11" fill="#D95E2C" />
      <path d="M50 39 L53.5 46.5 L61 50 L53.5 53.5 L50 61 L46.5 53.5 L39 50 L46.5 46.5 Z" fill="#FFFFFF" />
    </svg>
  )
}

export function AdityaWordmark({ compact = false }) {
  return (
    <div className={`au-logo-lockup ${compact ? 'is-compact' : ''}`}>
      <AdityaEmblem size={compact ? 38 : 48} />
      <div className="au-logo-text">
        <span className="au-logo-aditya">ADITYA</span>
        <span className="au-logo-university">UNIVERSITY</span>
      </div>
    </div>
  )
}

export function AccreditationBadges({ compact = false }) {
  return (
    <div className={`acc-badges-row ${compact ? 'is-compact' : ''}`} aria-label="Accreditations and Rankings">
      {/* NIRF */}
      <div className="acc-badge acc-nirf" title="NIRF Rank Band 151–200">
        <span className="nirf-top">nirf</span>
        <span className="nirf-swoosh" />
        <span className="nirf-sub">Rank Band</span>
        <span className="nirf-num">151-200</span>
      </div>

      {/* NAAC A++ */}
      <div className="acc-badge acc-naac" title="NAAC A++ Grade Accredited">
        <span className="naac-lbl">ACCREDITED BY</span>
        <span className="naac-main">NAAC</span>
        <span className="naac-pill">
          <strong>A++</strong> GRADE
        </span>
      </div>

      {/* NBA Tier 1 */}
      <div className="acc-badge acc-nba" title="NBA Tier 1 Accredited">
        <span className="nba-main">NBA</span>
        <span className="nba-tier">TIER 1</span>
        <span className="nba-sub">ACCREDITED</span>
      </div>

      {/* THE Impact Rank */}
      <div className="acc-badge acc-the" title="Times Higher Education Impact Rank">
        <div className="the-ring">
          <span className="the-dot-ring" />
          <span className="the-top">TIMES</span>
          <span className="the-mid">IMPACT</span>
        </div>
        <span className="the-sub">
          TIMES HIGHER
          <br />
          EDUCATION
          <br />
          IMPACT RANK
        </span>
      </div>

      {/* QS I-GAUGE Diamond */}
      <div className="acc-badge acc-qs" title="QS I-GAUGE Diamond Rating">
        <span className="qs-top">DIAMOND</span>
        <div className="qs-box">
          <span className="qs-mark">QS</span>
          <span className="qs-ig">I-GAUGE</span>
        </div>
        <span className="qs-foot">INDIAN UNIVERSITY RATING</span>
      </div>

      {/* AACSB Member */}
      <div className="acc-badge acc-aacsb" title="AACSB Business Education Alliance Member">
        <div className="aacsb-left">AACSB</div>
        <div className="aacsb-right">
          <span>Business</span>
          <span>Education</span>
          <span>Alliance</span>
          <em>Member</em>
        </div>
      </div>

      {/* AIMA */}
      <div className="acc-badge acc-aima" title="All India Management Association">
        <span className="aima-main">AIMA</span>
        <span className="aima-sub">ALL INDIA MANAGEMENT ASSOCIATION</span>
      </div>

      {/* CII */}
      <div className="acc-badge acc-cii" title="Confederation of Indian Industry">
        <span className="cii-main">CII</span>
        <span className="cii-sub">
          Confederation of
          <br />
          Indian Industry
        </span>
      </div>
    </div>
  )
}
