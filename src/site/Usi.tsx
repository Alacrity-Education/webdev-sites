import React from 'react'

/** The three arched doors from the emblem: the one motif of the site. */
export const TreiUsi: React.FC = () => (
  <svg className="trei-usi" viewBox="0 0 170 74" aria-hidden="true">
    {['#e42744', '#ffd500', '#fff'].map((c, i) => (
      <path key={c} fill={c} transform={`translate(${i * 60} 0)`} d="M0 74V25a25 25 0 0 1 50 0v49z" />
    ))}
  </svg>
)

/* One simple object for each area, drawn on a 100 x 100 grid. `c` is the drawing, `f` the colour of the door. */
const desene: Record<string, (c: string, f: string) => React.ReactNode> = {
  // clay jug
  arta: (c, f) => (
    <>
      <path fill={c} d="M36 14h28v8l-5 6c0 9 21 16 21 37 0 12-8 21-14 25H34c-6-4-14-13-14-25 0-21 21-28 21-37l-5-6z" />
      <path fill="none" stroke={f} strokeWidth="5" d="M23 58l9 8 9-8 9 8 9-8 9 8 9-8" />
    </>
  ),
  // two joined notes
  muzica: (c) => (
    <path fill={c} d="M34 20l48-9v54a14 12 0 1 1-8-10.500V31l-32 6v38a14 12 0 1 1-8-10.500z" />
  ),
  // robot
  tehnica: (c, f) => (
    <>
      <path stroke={c} strokeWidth="6" d="M50 26V12" />
      <circle cx="50" cy="11" r="6" fill={c} />
      <rect x="18" y="26" width="64" height="52" rx="8" fill={c} />
      <rect x="8" y="42" width="7" height="20" rx="3" fill={c} />
      <rect x="85" y="42" width="7" height="20" rx="3" fill={c} />
      <circle cx="37" cy="47" r="7" fill={f} />
      <circle cx="63" cy="47" r="7" fill={f} />
      <path stroke={f} strokeWidth="5" d="M35 65h30" />
    </>
  ),
  // compass
  sport: (c, f) => (
    <>
      <circle cx="50" cy="50" r="40" fill={c} />
      <path fill={f} d="M69 25L57 57 31 75l12-32z" />
      <circle cx="50" cy="50" r="5" fill={c} />
    </>
  ),
  // open book
  cuvant: (c, f) => (
    <>
      <path fill={c} d="M50 28C38 18 22 17 8 19v56c14-2 30-1 42 9 12-10 28-11 42-9V19c-14-2-30-1-42 9z" />
      <path stroke={f} strokeWidth="4" d="M50 29v53M18 36c8-1 15 0 22 4M18 52c8-1 15 0 22 4M82 36c-8-1-15 0-22 4M82 52c-8-1-15 0-22 4" fill="none" />
    </>
  ),
  // first aid cross
  ajutor: (c) => <path fill={c} d="M36 12h28v24h24v28H64v24H36V64H12V36h24z" />,
}
const culori: [string, string][] = [
  ['#e42744', '#fff'],
  ['#ffd500', '#26282c'],
  ['#1669bb', '#fff'],
]

export const Usa: React.FC<{ domeniu: string; nr: number }> = ({ domeniu, nr }) => {
  const [fond, desen] = culori[nr % 3]!
  return (
    <svg className="usa" viewBox="0 0 140 180" aria-hidden="true">
      <path fill={fond} d="M0 180V70a70 70 0 0 1 140 0v110z" />
      <g transform="translate(29 58) scale(.82)">{desene[domeniu]!(desen, fond)}</g>
    </svg>
  )
}
