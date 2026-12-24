export function HackHexLogo() {
  return (
    <div className="hwa-nav-brand">
      <svg width="26" height="28" viewBox="0 0 28 30" fill="none" aria-hidden="true">
        <path
          d="M14 2L25.5 8.5V21.5L14 28L2.5 21.5V8.5L14 2Z"
          stroke="#111827"
          strokeWidth="2.2"
          fill="#FFFFFF"
        />
        <path d="M9.5 10V20M18.5 10V20M9.5 15H18.5" stroke="#EE7428" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
      <span className="hwa-nav-wordmark">
        <strong>Hack</strong>With<span>Aditya</span>
      </span>
    </div>
  )
}

export function AdityaDottLockup() {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <div className="hwa-dual-lockup">
      {/* Aditya University Emblem */}
      <div className="hwa-au-mark">
        <svg width="48" height="48" viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <circle cx="50" cy="50" r="46" stroke="#184C82" strokeWidth="2.6" fill="#FFFFFF" />
          <circle cx="50" cy="50" r="39" stroke="#184C82" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="50" cy="50" r="31" stroke="#184C82" strokeWidth="1.6" />
          <circle cx="50" cy="50" r="20" stroke="#EE7428" strokeWidth="1.6" fill="#FFF4EC" />
          {rays.map((deg) => (
            <line
              key={deg}
              x1="50" y1="26" x2="50" y2="33"
              stroke="#EE7428" strokeWidth="2.6" strokeLinecap="round"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="10" fill="#EE7428" />
          <path d="M50 41L53 47L59 50L53 53L50 59L47 53L41 50L47 47Z" fill="#FFFFFF" />
        </svg>
        <div className="hwa-au-text">
          <span className="t-top">ADITYA</span>
          <span className="t-sub">UNIVERSITY</span>
        </div>
      </div>

      <div className="hwa-dual-sep" aria-hidden="true" />

      {/* DOTT Logo with sun as O */}
      <div className="hwa-dott-mark" aria-label="DOTT - Department of Technical Training">
        <span className="dott-letter">D</span>
        <svg width="36" height="36" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="dott-sun">
          {rays.map((deg) => (
            <polygon
              key={deg}
              points="32,2 36,15 28,15"
              fill="#EE7428"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
          <circle cx="32" cy="32" r="16" fill="#FDE68A" stroke="#EE7428" strokeWidth="2" />
          <path d="M32 23L39 40H35.5L34 36H30L28.5 40H25L32 23ZM32 29L30.7 33H33.3L32 29Z" fill="#0B5299" />
        </svg>
        <span className="dott-letter">TT</span>
      </div>
    </div>
  )
}

export function Orbit48Seal() {
  return (
    <div className="hwa-seal-wrap" aria-hidden="true">
      <svg width="160" height="170" viewBox="0 0 180 190" fill="none">
        <defs>
          <path id="orbitTextPath" d="M 90, 95 m -54, 0 a 54,54 0 1,1 108,0 a 54,54 0 1,1 -108,0" />
        </defs>
        {/* Outer wireframe hexagon */}
        <polygon points="90,14 156,52 156,138 90,176 24,138 24,52" stroke="rgba(17,24,39,0.14)" strokeWidth="1" fill="none" />
        {/* Orange angled corner ticks */}
        <polyline points="24,62 24,52 90,14" stroke="#EE7428" strokeWidth="1.4" fill="none" />
        <circle cx="90" cy="14" r="3.2" fill="#EE7428" />
        <rect x="21" y="122" width="6" height="6" fill="#111827" />
        {/* Orbiting circular text */}
        <text fill="#111827" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" letterSpacing="2.2">
          <textPath href="#orbitTextPath" startOffset="4%">
            CODE · CREATE · COMPETE · CONQUER ·
          </textPath>
        </text>
        {/* Inner filled orange circle */}
        <circle cx="90" cy="95" r="36" fill="#EE7428" />
        <text x="90" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="800" fontFamily="Chakra Petch, sans-serif">
          48
        </text>
        <text x="90" y="112" textAnchor="middle" fill="rgba(255,255,255,0.92)" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
          HOURS
        </text>
      </svg>
    </div>
  )
}

export function OpenAiCollectiveIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="oaiGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="35%" stopColor="#3B82F6" />
          <stop offset="70%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="7" fill="url(#oaiGrad)" />
      <circle cx="16" cy="16" r="4.2" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M16 7.5a4.5 4.5 0 0 1 4.2 6M23.4 12a4.5 4.5 0 0 1-1.9 7.2M21.5 22.8a4.5 4.5 0 0 1-7.4-1.2M12.2 24a4.5 4.5 0 0 1-3.1-6.9M8.5 14a4.5 4.5 0 0 1 6.3-4.6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
