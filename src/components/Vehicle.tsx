import React from 'react'

export type VehicleKind = 'direct-drive' | 'camion' | 'semiremorca' | 'multitemperatura' | 'inregistrator'

/** One metre is 20 units in every drawing, so the vehicles keep their proportions beside each other. */
export const WIDTH: Record<VehicleKind, number> = { 'direct-drive': 130, camion: 180, semiremorca: 340, multitemperatura: 340, inregistrator: 130 }

const TONES = ['#3669a0', '#4b87c5', '#9bdaee', '#bfe7f3', '#d7f0f7', '#e6f6fa']
const f = (n: number) => n.toFixed(1)

/** The tiles of the logo's fan, spreading from the unit through the load space. */
const Air: React.FC<{ id: string; x: number; y: number; w: number; h: number; skip?: number }> = ({ id, x, y, w, h, skip = 0 }) => {
  const cx = x + w
  const cy = y - 4
  const tiles: React.ReactNode[] = []
  let r = 9
  for (let ring = 0; r < Math.hypot(w, h); ring++) {
    const t = 7 + ring * 1.7
    // Far rings leave the box at the bottom: only the angles still inside are drawn.
    const end = r > h ? Math.asin(Math.min(1, (h + 6) / r)) : Math.PI / 2
    const n = Math.max(3, Math.round((r * end) / 13))
    for (let i = 0; i < n; i++) {
      const gap = 1.5 / r
      const a = (end * i) / n + gap
      const b = (end * (i + 1)) / n - gap
      const p = (rad: number, ang: number) => `${f(cx - rad * Math.cos(ang))} ${f(cy + rad * Math.sin(ang))}`
      const o = r + t
      tiles.push(
        <path
          d={`M${p(r, a)}L${p(o, a)}A${f(o)} ${f(o)} 0 0 0 ${p(o, b)}L${p(r, b)}A${f(r)} ${f(r)} 0 0 1 ${p(r, a)}Z`}
          fill={TONES[Math.min(ring + skip, TONES.length - 1)]}
          key={`${ring}-${i}`}
        />,
      )
    }
    r += t + 3
  }
  return (
    <>
      <clipPath id={id}>
        <rect height={h} rx="1.5" width={w} x={x} y={y} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{tiles}</g>
    </>
  )
}

const Box: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <rect className="v-box" height={h} rx="3" width={w} x={x} y={y} />
)
const Wheel: React.FC<{ x: number; r?: number }> = ({ x, r = 9.5 }) => (
  <>
    <circle className="v-dark" cx={x} cy={84 - r} r={r} />
    <circle className="v-hub" cx={x} cy={84 - r} r={r * 0.42} />
  </>
)

const DRAWINGS: Record<VehicleKind, (id: string) => React.ReactNode> = {
  'direct-drive': (id) => (
    <>
      <path className="v-cab" d="M83 72V34h15q5 0 8 5l9 14 8 3q3 1 3 5v11z" />
      <path className="v-glass" d="M90 39h8q3 0 5 3l7 11H90z" />
      <Box h={46} w={78} x={5} y={26} />
      <Air h={38} id={id} w={70} x={9} y={30} />
      <rect className="v-unit" height="8" rx="2" width="15" x="80" y="24" />
      <Wheel r={8.5} x={27} />
      <Wheel r={8.5} x={105} />
    </>
  ),
  camion: (id) => (
    <>
      <path className="v-dark" d="M10 66h162v7H10z" />
      <path className="v-cab" d="M134 74V33q0-4 4-4h23q4 0 5 4l6 21v20z" />
      <path className="v-glass" d="M144 36h15q2 0 3 3l4 15h-22z" />
      <Box h={58} w={124} x={5} y={9} />
      <Air h={50} id={id} w={116} x={9} y={13} />
      <rect className="v-unit" height="17" rx="2.5" width="14" x="129" y="9" />
      <Wheel x={34} />
      <Wheel x={153} />
    </>
  ),
  semiremorca: (id) => <Semi>{<Air h={50} id={id} w={260} x={9} y={9} />}</Semi>,
  multitemperatura: (id) => (
    <Semi>
      <Air h={50} id={`${id}-a`} w={148} x={121} y={9} />
      <Air h={50} id={`${id}-b`} skip={2} w={104} x={9} y={9} />
      <path className="v-unit" d="M115 7h4v54h-4z" />
      <path className="v-unit" d="M100 9h13v6h-13z" />
    </Semi>
  ),
  inregistrator: () => (
    <>
      <rect className="v-box" height="56" rx="5" width="88" x="21" y="16" />
      <rect fill="#d7f0f7" height="30" rx="2" width="72" x="29" y="23" />
      <path d="M33 34l9 4 8-6 9 9 8-3 9 4 8-7 10 4" fill="none" stroke="#3669a0" strokeLinejoin="round" strokeWidth="2.5" />
      <circle className="v-dark" cx="36" cy="62" r="3.5" />
      <circle className="v-dark" cx="48" cy="62" r="3.5" />
      <path className="v-unit" d="M74 59h27v6H74z" />
      <path className="v-dark" d="M30 72h10v12H30zM90 72h10v12H90z" />
    </>
  ),
}

function Semi({ children }: { children: React.ReactNode }) {
  return (
    <>
      <path className="v-dark" d="M20 61h212v6H20zM222 67h108v7H222zM206 67h5v14h-5z" />
      <path className="v-cab" d="M291 75V24q0-5 5-5h24q4 0 5 4l8 29v23z" />
      <path className="v-glass" d="M302 27h15q3 0 4 3l5 21h-24z" />
      <Box h={58} w={268} x={5} y={5} />
      {children}
      <rect className="v-unit" height="30" rx="2.5" width="13" x="273" y="7" />
      <Wheel x={42} />
      <Wheel x={66} />
      <Wheel x={90} />
      <Wheel x={244} />
      <Wheel x={313} />
    </>
  )
}

/** A schematic drawing, not a picture of a model. */
export const Vehicle: React.FC<{ kind: VehicleKind; id: string }> = ({ kind, id }) => (
  <svg aria-hidden="true" className="vehicle" preserveAspectRatio="xMinYMax meet" viewBox={`0 0 ${WIDTH[kind]} 86`}>
    {DRAWINGS[kind](id)}
  </svg>
)
