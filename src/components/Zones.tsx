import React from 'react'

/** The site's one motif: the zones around a lightning rod, as rings. */
export const Zones: React.FC = () => (
  <svg aria-hidden="true" className="zones" viewBox="-500 -500 1000 1000">
    {[500, 390, 280, 170].map((r) => (
      <circle key={r} r={r} />
    ))}
  </svg>
)
