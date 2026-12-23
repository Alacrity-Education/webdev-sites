import type { Kind } from '@content/company'

/** Side views of the five kinds of vehicle, all at the same scale: 20 units to a metre. */
const HEIGHT = 86
export const lengths: Record<Kind, number> = { tarp: 332, garment: 332, twelve: 196, seven: 168, van: 122 }

const DARK = '#04293d'
const GLASS = '#0a4566'
const TARP = '#bfe2f8'

const Wheel = ({ x, r = 10 }: { x: number; r?: number }) => (
  <><circle cx={x} cy={HEIGHT - r} r={r} fill={DARK} /><circle cx={x} cy={HEIGHT - r} r={r * 0.45} fill="#fff" /></>
)

const Tractor = () => (
  <>
    <path fill={DARK} d="M4 62h300v8H4z" />
    <path fill="#fff" d="M284 72V16q0-5 5-5h27q4 0 5.500 4L329 39q1 2 1 5v28z" />
    <path fill={GLASS} d="M303 20h13q2 0 3 2l7 18h-23z" />
    <path fill={DARK} d="M322 60h8v4h-8zM288 50h9v3h-9z" />
    {[34, 60, 86, 258, 311].map((x) => <Wheel key={x} x={x} />)}
  </>
)

const drawings: Record<Kind, React.ReactNode> = {
  tarp: (
    <>
      <Tractor />
      <rect x="2" y="5" width="274" height="56" rx="2" fill={TARP} />
      <path fill="#fff" d="M2 5h274v5H2zM2 57h274v5H2z" />
      <path stroke="#7fbfe6" strokeWidth="1.500" d={Array.from({ length: 12 }, (_, i) => `M${23 + i * 21} 10v47`).join('')} />
    </>
  ),
  garment: (
    <>
      <Tractor />
      <rect x="2" y="5" width="274" height="57" rx="2" fill="#fff" />
      {/* the clothes hanger stands for the garment body */}
      <path fill="none" stroke="#0070c0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M134 22a5 5 0 1 1 7 4.600q-2 1-2 4.400l23 13q3 3-1 3h-44q-4 0-1-3l23-13" />
    </>
  ),
  twelve: (
    <>
      <path fill={DARK} d="M4 64h180v7H4z" />
      <rect x="2" y="5" width="148" height="60" rx="2" fill="#fff" />
      <path stroke="#a9cfe6" strokeWidth="1.500" d="M2 14h148M2 56h148" />
      <path fill="#fff" d="M154 73V31q0-4 4-4h22q4 0 5.500 4L193 50q1 2 1 5v18z" />
      <path fill={GLASS} d="M168 34h12q2 0 3 2l6 15h-21z" />
      <Wheel x={36} /><Wheel x={174} />
    </>
  ),
  seven: (
    <>
      <path fill={DARK} d="M4 66h154v6H4z" />
      <rect x="2" y="19" width="120" height="48" rx="2" fill={TARP} />
      <path fill="#fff" d="M2 19h120v4H2zM2 63h120v4H2z" />
      <path stroke="#7fbfe6" strokeWidth="1.500" d="M26 23v40M50 23v40M74 23v40M98 23v40" />
      <path fill="#fff" d="M126 75V40q0-4 4-4h20q4 0 5.500 4l8 14q1.500 2 1.500 5v16z" />
      <path fill={GLASS} d="M138 43h11q2 0 3 2l6 11h-20z" />
      <Wheel x={30} r={9} /><Wheel x={147} r={9} />
    </>
  ),
  van: (
    <>
      <path fill="#fff" d="M2 78V37q0-5 5-5h70q6 0 9 4l12 17 17 6q5 2 5 7v12z" />
      <path fill={GLASS} d="M72 38h5q4 0 6 3l8 12H72z" />
      <path stroke="#a9cfe6" strokeWidth="1.500" d="M66 32v46M36 32v46" />
      <Wheel x={25} r={8} /><Wheel x={98} r={8} />
    </>
  ),
}

export const Vehicle = ({ kind }: { kind: Kind }) => (
  <svg viewBox={`0 0 ${lengths[kind]} ${HEIGHT}`} aria-hidden="true" focusable="false">{drawings[kind]}</svg>
)
