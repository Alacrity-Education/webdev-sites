import React from 'react'

/** The site's one motif: hose wound on an irrigation reel, seen from the side. Only on inner title bars. */
export const Reel: React.FC = () => (
  <svg aria-hidden="true" className="reel" viewBox="0 0 400 400">
    <g fill="none" stroke="currentColor" strokeWidth="9">
      {[190, 172, 154, 136, 118, 100].map((r) => (
        <circle cx="200" cy="200" key={r} r={r} />
      ))}
    </g>
    <circle cx="200" cy="200" fill="currentColor" r="30" />
  </svg>
)
