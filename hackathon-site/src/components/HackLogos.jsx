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
  return (
    <div className="hwa-dual-lockup">
      <img
        src="/logos/university.png"
        alt="Aditya University"
        style={{ height: 48, width: 'auto', objectFit: 'contain' }}
      />
      <div className="hwa-dual-sep" aria-hidden="true" />
      <img
        src="/logos/dott.png"
        alt="DOTT - Department of Technical Training"
        style={{ height: 42, width: 'auto', objectFit: 'contain' }}
      />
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
