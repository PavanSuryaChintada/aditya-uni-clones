export function AitamLogo() {
  return (
    <div className="agkc-aitam-brand" aria-label="AITAM Tekkali">
      <div className="aitam-text-col">
        <span className="aitam-word">aitam</span>
        <span className="aitam-sub">ADITYA INSTITUTE OF<br />TECHNOLOGY AND MANAGEMENT</span>
      </div>
      <svg width="36" height="36" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="aitam-crest">
        <circle cx="32" cy="32" r="28" fill="#FFF7ED" stroke="#991B1B" strokeWidth="2.5" />
        <path d="M18 16 C12 28, 12 42, 24 52" stroke="#B45309" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M46 16 C52 28, 52 42, 40 52" stroke="#B45309" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M32 14 L44 20 V34 C44 43 32 50 32 50 C32 50 20 43 20 34 V20 L32 14 Z" fill="#991B1B" />
        <path d="M32 22 L38 36 H34.5 L33.2 32.5 H30.8 L29.5 36 H26 L32 22 Z" fill="#FDE047" />
        <rect x="26" y="40" width="12" height="3" fill="#FFFFFF" rx="1" />
      </svg>
    </div>
  )
}

export function AgkcSealEmblem() {
  return (
    <div className="agkc-seal-card" aria-label="AITAM Go-Karting Championship AGKC Emblem">
      <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="agkc-seal-svg">
        <circle cx="180" cy="180" r="160" fill="#FFFFFF" stroke="#DC2626" strokeWidth="4" />
        {/* Bottom red crescent */}
        <path d="M 35 248 A 160 160 0 0 0 325 248 Z" fill="#DC2626" />
        {/* Text top */}
        <text x="115" y="106" textAnchor="middle" fill="#DC2626" fontSize="29" fontWeight="800" fontFamily="League Spartan, sans-serif">
          AITAM&apos;s
        </text>
        <text x="116" y="144" textAnchor="middle" fill="#DC2626" fontSize="30" fontWeight="800" fontFamily="League Spartan, sans-serif">
          GO-KARTING
        </text>
        {/* Checkered flag + driver silhouette */}
        <g transform="translate(185, 58)">
          <path d="M84 10 L58 84" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M82 14 L126 24 L114 66 L70 54 Z" fill="#FFFFFF" stroke="#111827" strokeWidth="2.5" />
          <rect x="78" y="19" width="11" height="10" fill="#111827" />
          <rect x="100" y="24" width="11" height="10" fill="#111827" />
          <rect x="86" y="31" width="11" height="10" fill="#111827" />
          <rect x="108" y="36" width="11" height="10" fill="#111827" />
          <rect x="75" y="42" width="11" height="10" fill="#111827" />
          <rect x="97" y="47" width="11" height="10" fill="#111827" />
          {/* Driver helmet & kart */}
          <circle cx="48" cy="54" r="14" fill="#FFFFFF" stroke="#111827" strokeWidth="4" />
          <path d="M40 50 H60 V57 H40 Z" fill="#111827" />
          <path d="M26 74 Q48 64 72 78 L86 106 H10 Z" fill="#111827" />
          <path d="M6 104 L96 100 L108 118 L-2 118 Z" fill="#111827" />
          <circle cx="16" cy="116" r="17" fill="#111827" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="16" cy="116" r="7" fill="#FFFFFF" />
          <circle cx="88" cy="116" r="18" fill="#111827" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="88" cy="116" r="7" fill="#FFFFFF" />
        </g>
        {/* Championship banner */}
        <text x="180" y="232" textAnchor="middle" fill="#DC2626" fontSize="34" fontWeight="800" fontFamily="League Spartan, sans-serif" letterSpacing="1.5">
          CHAMPIONSHIP
        </text>
        {/* AGKC Yellow */}
        <text x="180" y="294" textAnchor="middle" fill="#FACC15" fontSize="52" fontWeight="900" fontFamily="League Spartan, sans-serif" letterSpacing="4">
          AGKC
        </text>
      </svg>
    </div>
  )
}

export function TealSwoosh() {
  return (
    <svg width="116" height="14" viewBox="0 0 116 14" fill="none" aria-hidden="true" className="agkc-swoosh">
      <path d="M3 11 C 30 2, 82 2, 113 9" stroke="#1AB69D" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M12 12 C 42 5, 76 5, 102 10" stroke="#1AB69D" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
    </svg>
  )
}

export function MiniKartArt({ flipped = false }) {
  return (
    <svg
      width={flipped ? 160 : 126}
      height={flipped ? 88 : 66}
      viewBox="0 0 180 96"
      fill="none"
      aria-hidden="true"
      className="agkc-mini-kart"
      style={flipped ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Helmet */}
      <circle cx="86" cy="24" r="15" fill="#F97316" stroke="#1E293B" strokeWidth="3" />
      <path d="M88 18 H101 V27 H88 Z" fill="#0EA5E9" stroke="#1E293B" strokeWidth="2" />
      {/* Suit */}
      <path d="M62 56 Q80 34 102 44 L108 62 H56 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
      {/* Chassis */}
      <path d="M22 64 L54 44 H122 L158 62 L150 76 H24 Z" fill="#DC2626" stroke="#1E293B" strokeWidth="3" />
      <path d="M40 60 H136 L144 68 H36 Z" fill="#FFFFFF" opacity="0.88" />
      <rect x="142" y="54" width="22" height="10" rx="4" fill="#1AB69D" stroke="#1E293B" strokeWidth="2.5" />
      {/* Wheels */}
      <circle cx="48" cy="76" r="15" fill="#111827" stroke="#334155" strokeWidth="3" />
      <circle cx="48" cy="76" r="6" fill="#CBD5E1" />
      <circle cx="134" cy="76" r="15" fill="#111827" stroke="#334155" strokeWidth="3" />
      <circle cx="134" cy="76" r="6" fill="#CBD5E1" />
    </svg>
  )
}
