import React from 'react'

/** Culture dish seen from above: rim, medium, then what grows in it. */
const Dish: React.FC<{ x: number; y: number; r: number; medium: string; children: React.ReactNode }> = ({ x, y, r, medium, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle fill="#fff" r={r} />
    <circle fill={medium} r={r - 14} />
    <circle fill="none" r={r - 5} stroke="var(--brand)" strokeWidth="10" />
    {children}
    <path d={`M${-(r - 34)} -14A${r - 34} ${r - 34} 0 0 1 ${-(r - 34) * 0.55} ${-(r - 34) * 0.84}`} fill="none" stroke="#fff" strokeLinecap="round" strokeOpacity=".75" strokeWidth="9" />
  </g>
)

/** Discs of an antibiogram: x, y, radius of the clear zone. */
const DISCS = [[-84, -72, 54], [70, -92, 38], [112, 34, 58], [6, 118, 44], [-112, 58, 30], [4, 6, 34]] as const
const COLONIES = [[-34, -38, 13], [8, -52, 8], [38, -20, 16], [-8, 2, 9], [-50, 18, 10], [22, 34, 12], [-18, 50, 14], [56, 24, 7]] as const

/** Three culture dishes: an antibiogram, a streaked plate and separate colonies. */
const Dishes: React.FC = () => (
  <>
    <Dish medium="var(--liquid)" r={218} x={262} y={236}>
      {DISCS.map(([x, y, r]) => (
        <g key={`${x} ${y}`}>
          <circle cx={x} cy={y} fill="var(--glass)" r={r} />
          <circle cx={x} cy={y} fill="var(--deep)" r="13" />
        </g>
      ))}
    </Dish>
    <Dish medium="var(--surface)" r={132} x={518} y={428}>
      <path d="M-82-44 62-86-90-14 86-62-72 14" fill="none" stroke="var(--brand)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="9" />
      <path d="M-58 42 80-18M-38 66 86 14M-8 84 78 48" fill="none" stroke="var(--brand)" strokeDasharray="1 17" strokeLinecap="round" strokeLinejoin="round" strokeWidth="10" />
    </Dish>
    <Dish medium="var(--deep)" r={92} x={174} y={480}>
      {COLONIES.map(([x, y, r]) => (
        <circle cx={x} cy={y} fill={r > 12 ? 'var(--accent)' : 'var(--surface)'} key={`${x} ${y}`} r={r} />
      ))}
    </Dish>
  </>
)

const DRAWINGS = { dishes: Dishes }

/** The drawing named in home.json, in the colours from lab.json. */
export const Drawing: React.FC<{ name: keyof typeof DRAWINGS }> = ({ name }) => {
  const Picture = DRAWINGS[name]
  if (!Picture) throw new Error(`content/pages: unknown drawing "${name}"; there are ${Object.keys(DRAWINGS).join(', ')}`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 660 580">
      <Picture />
    </svg>
  )
}
