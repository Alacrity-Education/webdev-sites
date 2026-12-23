import React from 'react'
import rollers from './ring.json'

type Tone = 'steel' | 'flat' | 'white'

const steel = ['#a3adb6', '#5d666f', '#2f353b']
const red = ['#dd4157', '#c9243c', '#821226']

/** The company's own mark, a ring of eight bearing rollers, redrawn from its logo.
 *  "steel" is the large drawing with one red roller; "flat" and "white" are the small mark. */
export const Ring: React.FC<{ tone?: Tone; className?: string }> = ({ tone = 'steel', className }) => (
  <svg aria-hidden="true" className={className} viewBox="38 20 660 600">
    {tone === 'steel' && (
      <defs>
        {rollers.map((r, i) => (
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id={`rola-${i}`}
            key={i}
            x1={r.light[0]![0]}
            x2={r.light[1]![0]}
            y1={r.light[0]![1]}
            y2={r.light[1]![1]}
          >
            {(r.accent ? red : steel).map((c, k) => (
              <stop key={c} offset={[0, 0.45, 1][k]} stopColor={c} />
            ))}
          </linearGradient>
        ))}
      </defs>
    )}
    {rollers.map((r, i) => {
      const [cx, cy, rx, ry, turn] = r.top as [number, number, number, number, number]
      const body = tone === 'steel' ? `url(#rola-${i})` : tone === 'white' ? '#8b949d' : r.accent ? '#c9243c' : '#3c434a'
      const top = tone === 'white' ? '#fff' : r.accent ? '#ee7f8d' : tone === 'flat' ? '#c3cad0' : '#fbfcfd'
      return (
        <g key={i}>
          <path d={r.body} fill={body} />
          <ellipse cx={cx} cy={cy} fill={top} rx={rx} ry={ry} transform={`rotate(${turn} ${cx} ${cy})`} />
        </g>
      )
    })}
  </svg>
)
