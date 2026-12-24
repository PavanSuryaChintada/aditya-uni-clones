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
      <svg width="76" height="76" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="auraWarm" x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="55%" stopColor="#F06A24" />
            <stop offset="100%" stopColor="#E14F43" />
          </linearGradient>
          <linearGradient id="auraCool" x1="85" y1="15" x2="15" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        {/* Top-left to bottom-right intertwined loop */}
        <path
          d="M50 14 C62 14, 62 36, 50 50 C38 64, 38 86, 50 86 C62 86, 62 64, 50 50 C38 36, 38 14, 50 14 Z"
          stroke="url(#auraWarm)"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="rotate(-40 50 50)"
        />
        {/* Top-right to bottom-left intertwined loop */}
        <path
          d="M50 14 C62 14, 62 36, 50 50 C38 64, 38 86, 50 86 C62 86, 62 64, 50 50 C38 36, 38 14, 50 14 Z"
          stroke="url(#auraCool)"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="rotate(40 50 50)"
        />
        {/* Warm foreground weave arc */}
        <path
          d="M30 33 C42 20, 64 25, 68 42"
          stroke="url(#auraWarm)"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        {/* Cool highlight spark */}
        <circle cx="50" cy="50" r="6" fill="#38BDF8" fillOpacity="0.85" />
      </svg>

      <span className="aura-wordmark">aura</span>
    </div>
  )
}
