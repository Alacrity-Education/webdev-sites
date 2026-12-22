import React from 'react'

/** The drawing on the front page: an open hand with the zigzag a surgeon marks before a hand operation. */
export const Hand: React.FC = () => (
  <svg aria-hidden="true" className="hand" viewBox="150 84 490 476">
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(372 300) rotate(-38) scale(1.12)">
      <g className="hand-shape">
        <path
          d="M-88 0C-60 -22 46 -26 90 32C92 84 76 130 68 180C58 244 66 360 84 560L-84 560C-64 400 -56 300 -58 240C-59 200 -62 163 -91 141L-104 62C-92 50 -88 34 -88 0Z"
          fill="currentColor"
        />
        <g stroke="currentColor">
          <path d="M-66 14C-74 -50 -82 -100 -84 -152" strokeWidth="46" />
          <path d="M-19 14C-23 -70 -24 -130 -18 -190" strokeWidth="48" />
          <path d="M28 14C31 -60 37 -112 49 -164" strokeWidth="46" />
          <path d="M71 34C77 -20 91 -62 109 -100" strokeWidth="40" />
          <path d="M-76 121C-112 94 -138 58 -164 14" strokeWidth="50" />
        </g>
      </g>
      <path className="hand-line" d="M41 -134L25 -92L46 -52L14 -14L42 24L6 60L24 100" strokeDasharray="9 11" strokeWidth="5" />
    </g>
  </svg>
)
