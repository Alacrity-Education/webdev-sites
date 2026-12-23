import React from 'react'

/** One open ring with its leaf, as in the company's logo: one for each group of goods. */
export const Ring: React.FC<{ colour: string; turn: number }> = ({ colour, turn }) => (
  <svg aria-hidden="true" className="ring" height="88" viewBox="0 0 100 100" width="88">
    <g transform={`rotate(${turn} 50 54)`}>
      <path className="ring-edge" d="M36 27.5a30 30 0 1 0 28 0" />
      <path d="M37 28.8a30 30 0 1 0 26 0" fill="none" stroke={colour} strokeWidth="9" />
      <path className="ring-leaf" d="M34 27C27 14 37 5 53 3c3 13-4 23-19 24z" />
    </g>
  </svg>
)
