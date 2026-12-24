export function AdityaCornerLogo() {
  const outerRays = Array.from({ length: 16 }, (_, i) => i * 22.5)
  const innerRays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <div className="aura-corner-brand" aria-label="Aditya University">
      <svg width="52" height="52" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="46" stroke="#0E6BB8" strokeWidth="2.4" fill="rgba(12, 24, 42, 0.35)" />
        <circle cx="50" cy="50" r="40" stroke="#0E6BB8" strokeWidth="1.2" strokeDasharray="3 2.2" />
        <circle cx="50" cy="50" r="32" stroke="#0E6BB8" strokeWidth="1.6" />
        {outerRays.map((deg) => (
          <line
            key={`o-${deg}`}
            x1="50"
            y1="10"
            x2="50"
            y2="16"
            stroke="#0E6BB8"
            strokeWidth={deg % 45 === 0 ? '2' : '1.2'}
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="22" stroke="#F06A24" strokeWidth="1.6" fill="rgba(240, 106, 36, 0.14)" />
        {innerRays.map((deg) => (
          <line
            key={`i-${deg}`}
            x1="50"
            y1="28"
            x2="50"
            y2="35"
            stroke="#F06A24"
            strokeWidth="2.2"
            strokeLinecap="round"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="10.5" fill="#F06A24" />
        <path d="M50 39 L53 46.5 L60.5 50 L53 53.5 L50 61 L47 53.5 L39.5 50 L47 46.5 Z" fill="#FFFFFF" />
      </svg>
      <div className="aura-corner-text">
        <span className="aura-corner-aditya">ADITYA</span>
        <span className="aura-corner-uni">UNIVERSITY</span>
      </div>
    </div>
  )
}

export function AuraKnotLogo() {
  return (
    <div className="aura-knot-wrap" aria-label="Aura">
      <img
        src="/images/aura.png"
        alt="Aura emblem"
        className="aura-logo-emblem"
        width="68"
        height="68"
      />
      <img
        src="/images/aura%20txt.png"
        alt="aura"
        className="aura-logo-wordmark-img"
      />
    </div>
  )
}
