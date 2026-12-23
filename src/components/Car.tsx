import React from 'react'

/** Our own drawing: a car seen from the front, headlights on. */
export const Car = () => (
  <svg aria-label="Desen: o mașină văzută din față, cu farurile aprinse" className="car" role="img" viewBox="0 0 340 236">
    <g fill="#14201b">
      <rect height="62" rx="10" width="46" x="42" y="174" />
      <rect height="62" rx="10" width="46" x="252" y="174" />
    </g>
    <g fill="#dfe9e4">
      <rect height="24" rx="10" width="34" x="16" y="78" />
      <rect height="24" rx="10" width="34" x="290" y="78" />
      <path d="M112 10h116c14 0 22 6 27 18l27 66H58l27-66c5-12 13-18 27-18Z" />
    </g>
    <path d="M114 24h112c8 0 13 3 16 10l22 58H76l22-58c3-7 8-10 16-10Z" fill="#1f3a30" />
    <path d="M150 24h34l-26 68h-34Z" fill="#2f5446" />
    <path d="M62 88h216c22 0 34 16 34 40v52c0 12-8 20-20 20H48c-12 0-20-8-20-20v-52c0-24 12-40 34-40Z" fill="#fff" />
    <path d="M28 158h284v22c0 12-8 20-20 20H48c-12 0-20-8-20-20Z" fill="#dfe9e4" />
    <g fill="#ffc93c">
      <rect height="28" rx="14" width="54" x="42" y="116" />
      <rect height="28" rx="14" width="54" x="244" y="116" />
    </g>
    <g fill="#14201b">
      <rect height="6" rx="3" width="112" x="114" y="117" />
      <rect height="6" rx="3" width="112" x="114" y="127" />
      <rect height="6" rx="3" width="112" x="114" y="137" />
    </g>
    <rect fill="#fff" height="20" rx="3" stroke="#14201b" strokeWidth="3" width="84" x="128" y="166" />
  </svg>
)
