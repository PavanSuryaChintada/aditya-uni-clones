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

export function CampusConnectBrandTop() {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <div className="cc-top-brand">
      <svg width="62" height="62" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="46" stroke="#135595" strokeWidth="2" />
        <circle cx="50" cy="50" r="39" stroke="#135595" strokeWidth="1.2" strokeDasharray="3 2" />
        <circle cx="50" cy="50" r="32" stroke="#135595" strokeWidth="1.6" />
        <circle cx="50" cy="50" r="17" fill="#E86F33" fillOpacity="0.14" stroke="#E86F33" strokeWidth="2" />
        {rays.map((deg) => (
          <line
            key={deg}
            x1="50"
            y1="22"
            x2="50"
            y2="31"
            stroke="#E86F33"
            strokeWidth={deg % 60 === 0 ? '3' : '2'}
            strokeLinecap="round"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        <path d="M50 38 L53.5 46.5 L62 50 L53.5 53.5 L50 62 L46.5 53.5 L38 50 L46.5 46.5 Z" fill="#E86F33" />
        <text x="50" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
          A
        </text>
        <circle cx="14" cy="70" r="3.5" fill="#135595" />
        <circle cx="86" cy="30" r="3.5" fill="#135595" />
      </svg>
      <div className="cc-top-wordmark">
        <span className="cc-wm-aditya">ADITYA</span>
        <span className="cc-wm-univ">UNIVERSITY</span>
      </div>
    </div>
  )
}

export function CampusConnectCircuitLogo() {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <div className="cc-circuit-wrap">
      <svg width="215" height="215" viewBox="0 0 240 240" fill="none" aria-hidden="true">
        {/* Outer navy C-arc */}
        <path
          d="M 168 48 A 88 88 0 1 0 168 192"
          stroke="#0E3B63"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Outer secondary top/bottom circuit nodes */}
        <circle cx="171" cy="49" r="6" fill="#0E3B63" />
        <circle cx="171" cy="191" r="6" fill="#0E3B63" />
        {/* Gold outer node accents */}
        <circle cx="52" cy="63" r="14" fill="#0E3B63" />
        <circle cx="52" cy="63" r="8" fill="#BE9337" />
        <circle cx="187" cy="177" r="14" fill="#0E3B63" />
        <circle cx="187" cy="177" r="8" fill="#BE9337" />
        {/* Inner orange C-arc */}
        <path
          d="M 155 79 A 56 56 0 1 0 155 161"
          stroke="#E86F33"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <circle cx="157" cy="79" r="5" fill="#0E3B63" />
        <circle cx="80" cy="154" r="12" fill="#E86F33" />
        <circle cx="80" cy="154" r="6" fill="#0E3B63" />
        {/* Center golden sunburst emblem */}
        <g transform="translate(120 120)">
          {rays.map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-28"
              x2="0"
              y2="-17"
              stroke="#B88B36"
              strokeWidth={deg % 60 === 0 ? '3.4' : '2.2'}
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="14" fill="#FDF8EC" stroke="#B88B36" strokeWidth="2.4" />
          <path d="M-6 6 L0 -8 L6 6 M-3.5 1.5 L3.5 1.5" stroke="#B88B36" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <div className="cc-circuit-title">
        <span className="cc-t-campus">CAMPUS</span>
        <span className="cc-t-connect">CONNECT</span>
      </div>
    </div>
  )
}

export function CampusConnectWaves() {
  return (
    <svg
      className="cc-wave-svg"
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,120 C240,190 420,40 760,90 C1080,140 1240,40 1440,85 L1440,240 L0,240 Z"
        fill="#6BA0D1"
        fillOpacity="0.45"
      />
      <path
        d="M0,155 C280,100 540,215 880,130 C1160,60 1320,130 1440,115 L1440,240 L0,240 Z"
        fill="#2E71B2"
        fillOpacity="0.65"
      />
      <path
        d="M0,190 C320,235 640,125 980,175 C1200,208 1340,150 1440,155 L1440,240 L0,240 Z"
        fill="#155696"
        fillOpacity="0.88"
      />
      <path
        d="M0,210 C380,155 760,240 1160,185 C1300,165 1380,190 1440,192 L1440,240 L0,240 Z"
        fill="#0E4A84"
      />
      {/* Crisp sweeping white highlights matching screenshot */}
      <path
        d="M0,168 C310,120 620,220 960,125 C1180,62 1330,110 1440,95"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M0,202 C360,230 680,105 1040,160 C1240,190 1350,150 1440,158"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.3"
        fill="none"
      />
      <path
        d="M120,240 C480,165 880,150 1440,220"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  )
}
