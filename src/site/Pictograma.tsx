import React from 'react'

/** One drawing for each circle, on the blue disc of the club's badge. Yellow is the badge's star colour. */
const G = 'var(--galben)'
const desene: Record<string, React.ReactNode> = {
  // a paper crane-like star with scissors
  'atelierul-fanteziei': (
    <>
      <path d="M36 62 66 32M36 38 66 68" />
      <circle cx="31" cy="67" r="6.5" />
      <circle cx="31" cy="33" r="6.5" />
      <path d="m70 42 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.3 2.8 1-5.9-4.2-4.1 5.9-.8z" fill={G} stroke="none" />
    </>
  ),
  'informatica-programare': (
    <>
      <path d="M36 36 22 50l14 14M64 36l14 14-14 14" />
      <path d="M55 31 45 69" stroke={G} />
    </>
  ),
  'pictura-desen': (
    <>
      <path d="M50 27c-14 0-25 10-25 23s10 23 22 23c5 0 6-4 4-8-2-5 1-8 6-8h8c6 0 10-4 10-9 0-12-11-21-25-21z" />
      <circle cx="38" cy="47" r="4" fill={G} stroke="none" />
      <circle cx="48" cy="38" r="4" fill={G} stroke="none" />
      <circle cx="61" cy="41" r="4" fill={G} stroke="none" />
    </>
  ),
  // Big Ben
  'cultura-si-civilizatie-engleza': (
    <>
      <path d="M39 76V38h22v38M35 76h30M39 38l11-16 11 16M39 60h22" />
      <circle cx="50" cy="49" r="6" stroke={G} />
    </>
  ),
  'meteorologie-ecoturism': (
    <>
      <circle cx="42" cy="42" r="9" fill={G} stroke="none" />
      <path d="M42 25v-3M30 30l-2-2M25 42h-3M54 30l2-2" stroke={G} />
      <path d="M38 70h26a10 10 0 0 0 1-20 15 15 0 0 0-28 3 9 9 0 0 0 1 17z" fill="var(--albastru)" />
    </>
  ),
  'dans-modern': (
    <>
      <circle cx="54" cy="28" r="6" fill={G} stroke="none" />
      <path d="M32 32c5 8 11 9 18 9s14-3 20-12M50 41l-2 15 13 8-3 13M48 56 37 64l-10-3" />
    </>
  ),
  informatica: (
    <>
      <path d="M31 33h38v26H31zM24 68h52" />
      <path d="m46 41 9 5-9 5z" fill={G} stroke={G} />
    </>
  ),
  teatru: (
    <>
      <path d="M27 31h30v17c0 11-7 18-15 18s-15-7-15-18z" />
      <path d="M36 42h1M47 42h1M36 51c3 5 9 5 12 0" />
      <path d="M63 40h11v16c0 11-7 17-14 17-3 0-6-1-9-3" stroke={G} />
    </>
  ),
  karting: (
    <>
      <circle cx="50" cy="50" r="24" />
      <circle cx="50" cy="50" r="5" fill={G} stroke={G} />
      <path d="M27 45c14-4 32-4 46 0M50 55v19" />
    </>
  ),
  'muzica-vocal-instrumentala': (
    <>
      <rect x="42" y="24" width="16" height="30" rx="8" fill={G} stroke={G} />
      <path d="M33 45v3a17 17 0 0 0 34 0v-3M50 65v11M41 76h18" />
    </>
  ),
  'muzica-folk': (
    <>
      <path d="M52 42c-5-4-12-2-14 4-1 3-3 4-6 5-8 3-10 12-4 19s16 6 20-1c2-3 3-5 6-6 6-2 8-9 4-14z" />
      <circle cx="42" cy="58" r="4.5" fill={G} stroke="none" />
      <path d="m53 47 20-20M69 23l8 8" />
    </>
  ),
}

export const Pictograma: React.FC<{ id: string }> = ({ id }) => {
  if (!desene[id]) throw new Error(`Pictograma: no drawing for "${id}"`)
  return (
    <svg className="pictograma" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="50" cy="50" r="50" fill="var(--albastru)" stroke="none" />
      {desene[id]}
    </svg>
  )
}
