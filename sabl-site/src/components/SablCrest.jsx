export function HeroOrbitalCrest() {
  const wavyRays = Array.from({ length: 11 }, (_, i) => i * (360 / 11))
  return (
    <div className="sabl-hero-crest-wrap" aria-label="Aditya University Official Crest">
      <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="sabl-crest-svg">
        {/* Outer orbital ring */}
        <circle cx="180" cy="180" r="146" stroke="#085499" strokeWidth="3.5" />
        {/* Middle orbital ring */}
        <circle cx="180" cy="180" r="118" stroke="#085499" strokeWidth="3" />
        {/* Inner orbital ring */}
        <circle cx="180" cy="180" r="90" stroke="#085499" strokeWidth="2.4" />

        {/* Orbital planets / nodes */}
        <circle cx="122" cy="46" r="10.5" fill="#085499" />
        <circle cx="286" cy="128" r="6.5" fill="#085499" />
        <circle cx="62" cy="240" r="5.5" fill="#085499" />
        <circle cx="152" cy="68" r="4" fill="#085499" />

        {/* Stars along orbits */}
        <path d="M225 46 l2.2 6.5 l6.8 .2 l-5.3 4 l2 6.5 l-5.7-3.9 l-5.7 3.9 l2-6.5 l-5.3-4 l6.8-.2 z" fill="#085499" />
        <path d="M244 52 l1.6 4.8 l5 .1 l-3.9 3 l1.4 4.8 l-4.1-2.8 l-4.1 2.8 l1.4-4.8 l-3.9-3 l5-.1 z" fill="#085499" />
        <path d="M52 162 l2.2 6 l6.4 .2 l-5 3.8 l1.8 6 l-5.4-3.6 l-5.4 3.6 l1.8-6 l-5-3.8 l6.4-.2 z" fill="#085499" />
        <path d="M312 192 l2.4 6.6 l6.8 .2 l-5.3 4 l1.9 6.6 l-5.8-4 l-5.8 4 l1.9-6.6 l-5.3-4 l6.8-.2 z" fill="#085499" />
        <path d="M98 118 l1.8 5 l5.2 .2 l-4 3 l1.5 5 l-4.5-3 l-4.5 3 l1.5-5 l-4-3 l5.2-.2 z" fill="#085499" />

        {/* 3 stylized figures rising at bottom arc */}
        <g fill="#085499">
          <path d="M132 318 C148 292, 165 288, 180 296 C195 288, 212 292, 228 318 C202 325, 158 325, 132 318 Z" />
          <path d="M168 296 L152 262 L159 258 L178 292 Z" />
          <path d="M192 296 L208 262 L201 258 L182 292 Z" />
          <circle cx="180" cy="278" r="7.5" />
          <circle cx="148" cy="285" r="6" />
          <circle cx="212" cy="285" r="6" />
        </g>

        {/* Orange wavy solar emblem in center */}
        <g transform="translate(180,174)">
          {wavyRays.map((deg) => (
            <path
              key={deg}
              d="M -6 -28 C -2 -44, 6 -48, 2 -68 C 12 -52, 8 -40, 8 -26 Z"
              fill="#DF642C"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="29" fill="#DF642C" />
          <circle cx="0" cy="0" r="21" fill="#FFFFFF" />
          {/* Stylized A / Delta mark */}
          <path d="M0 -13 L12 10 L6.5 10 L0 -3 L-6.5 10 L-12 10 Z" fill="#085499" />
          <circle cx="0" cy="6" r="2.2" fill="#DF642C" />
        </g>
      </svg>

      <div className="sabl-hero-wordmark">
        <span className="hw-aditya">ADITYA</span>
        <span className="hw-university">UNIVERSITY</span>
      </div>
    </div>
  )
}
