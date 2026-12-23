import React from 'react'

/** Line drawings for the five kinds of equipment, white on the red circle. */
const PATHS: Record<string, string> = {
  sunet: 'M12 19v10h6l10 9V10L18 19zM34 17c3 4 3 10 0 14M39 12c6 7 6 17 0 24',
  lumini: 'M17 8h14v7l7 13H10l7-13zM17 15h14M16 34l-3 7M24 34v7M32 34l3 7',
  scenotehnica: 'M15 41V8M33 41V8M9 41h30M15 8l18 11L15 30l18 11M33 8L15 19l18 11L15 41',
  multimedia: 'M8 11h32v21H8zM18 40h12M24 32v8M21 17l7 4.5-7 4.5z',
  electrice: 'M17 8v9M31 8v9M12 17h24v6a12 12 0 0 1-24 0zM24 35v7',
}

export const CategoryIcon: React.FC<{ slug: string }> = ({ slug }) => (
  <span aria-hidden="true" className="dot">
    <svg fill="none" height="48" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 48 48" width="48">
      <path d={PATHS[slug]} />
    </svg>
  </span>
)
