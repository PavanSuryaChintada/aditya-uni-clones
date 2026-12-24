export function AdityaSunSeal({ size = 48, color = '#B9913B', bgFill = 'transparent' }) {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {bgFill !== 'transparent' && <circle cx="50" cy="50" r="49" fill={bgFill} />}
      <circle cx="50" cy="50" r="45" stroke={color} strokeWidth="2.4" />
      <circle cx="50" cy="50" r="39" stroke={color} strokeWidth="1.2" strokeDasharray="2.5 2" />
      <circle cx="50" cy="50" r="31" stroke={color} strokeWidth="1.6" />
      <circle cx="50" cy="50" r="19" stroke={color} strokeWidth="1.5" />
      {rays.map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="21"
          x2="50"
          y2="30"
          stroke={color}
          strokeWidth={deg % 45 === 0 ? '2.4' : '1.4'}
          strokeLinecap="round"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="10.5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.8" />
      <path
        d="M50 40 L53 47 L60 50 L53 53 L50 60 L47 53 L40 50 L47 47 Z"
        fill={color}
      />
    </svg>
  )
}

export function AdityaLogoMark() {
  return (
    <div className="brand-lockup">
      <AdityaSunSeal size={50} color="#B88E38" />
      <div className="brand-wordmark">
        <span className="brand-wordmark-top">ADITYA</span>
        <span className="brand-wordmark-sub">UNIVERSITY</span>
      </div>
    </div>
  )
}

export function NaacBadge() {
  return (
    <div className="naac-badge" aria-label="Accredited by NAAC A++ Grade">
      <div className="naac-top">ACCREDITED BY</div>
      <div className="naac-mid">
        <span className="naac-mark" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9.5" stroke="#B71C1C" strokeWidth="1.8" />
            <path d="M12 4.5 L14 10 L20 12 L14 14 L12 19.5 L10 14 L4 12 L10 10 Z" fill="#B71C1C" />
          </svg>
        </span>
        <span className="naac-letters">NAAC</span>
      </div>
      <div className="naac-grade">
        <span className="naac-plus">A++</span>
        <span className="naac-grade-text">GRADE</span>
      </div>
    </div>
  )
}

export function ChatbotIconMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="24" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
      <circle cx="32" cy="32" r="16" stroke="#FFFFFF" strokeWidth="2.2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="32"
          y1="10"
          x2="32"
          y2="16"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <path d="M32 21 L35.2 28.8 L43 32 L35.2 35.2 L32 43 L28.8 35.2 L21 32 L28.8 28.8 Z" fill="#FFFFFF" />
    </svg>
  )
}
