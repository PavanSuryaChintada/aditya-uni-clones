export function AdityaBrandLogo({ size = 46 }) {
  const outerRays = Array.from({ length: 16 }, (_, i) => i * 22.5)
  const innerRays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <div className="maya-logo-lockup">
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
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
        <circle cx="50" cy="50" r="22" fill="#FFF3EC" stroke="#E86524" strokeWidth="1.6" />
        {innerRays.map((deg) => (
          <line
            key={`i-${deg}`}
            x1="50"
            y1="28"
            x2="50"
            y2="35"
            stroke="#E86524"
            strokeWidth="2.2"
            strokeLinecap="round"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="10.5" fill="#E86524" />
        <path d="M50 39 L53 46.5 L60.5 50 L53 53.5 L50 61 L47 53.5 L39.5 50 L47 46.5 Z" fill="#FFFFFF" />
      </svg>
      <div className="maya-logo-text">
        <span className="maya-logo-top">ADITYA</span>
        <span className="maya-logo-sub">UNIVERSITY</span>
      </div>
    </div>
  )
}
