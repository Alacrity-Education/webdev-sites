import React from 'react'

/**
 * The building drawn from the company's own elevation: S+P+12E, a wider base up to
 * the third floor, balconies above. Each use has its own tone; `.zone-*` in
 * globals.css colours it and lights it up with its row in the list.
 */
const H = 44
const TOP = 24
const zoneOf = (f: number) => (f > 8 ? 'apartamente' : f > 0 ? 'birouri' : 'parter')
const windows = [8, 42, 90, 124, 162, 212, 246, 294, 328, 376]
const widths = [24, 38, 24, 28, 40, 24, 38, 24, 38, 20]

const Floor: React.FC<{ f: number }> = ({ f }) => {
  const y = TOP + (12 - f) * H
  const wide = f < 4
  return (
    <g>
      <rect className="slab" height="9" rx="4.500" width={wide ? 516 : 412} x="56" y={y} />
      {wide ? (
        <>
          <rect className="glass" height={H - 9} width="392" x="66" y={y + 9} />
          <rect className="glass" height={H - 9} width="98" x="462" y={y + 9} />
          <path className="mullion" d={Array.from({ length: 20 }, (_, i) => `M${66 + (i + 1) * 24.5} ${y + 9}v${H - 9}`).filter((_, i) => i !== 15).join('')} />
        </>
      ) : (
        <>
          {windows.map((x, i) => (
            <rect className="glass" height="20" key={x} width={widths[i]} x={60 + x} y={y + 11} />
          ))}
          <rect className="rail" height="12" width="404" x="60" y={y + 32} />
        </>
      )}
      <text x="40" y={y + 31}>
        {f || 'P'}
      </text>
    </g>
  )
}

export const Elevation: React.FC = () => {
  const ground = TOP + 13 * H
  return (
    <svg aria-hidden="true" className="elevation" viewBox={`0 0 600 ${ground + 62}`}>
      <rect className="lift" height="18" rx="3" width="84" x="180" y={TOP - 18} />
      {['apartamente', 'birouri', 'parter'].map((zone) => (
        <g className={`zone zone-${zone}`} key={zone}>
          {Array.from({ length: 13 }, (_, i) => 12 - i)
            .filter((f) => zoneOf(f) === zone)
            .map((f) => (
              <Floor f={f} key={f} />
            ))}
        </g>
      ))}
      <g className="zone zone-subsol">
        <rect className="glass" height="44" width="516" x="56" y={ground + 6} />
        <path className="bay" d={Array.from({ length: 12 }, (_, i) => `M${96 + i * 40} ${ground + 26}v24`).join('')} />
        <text x="40" y={ground + 36}>
          S
        </text>
      </g>
      <path className="ground" d={`M52 ${ground + 3}h540`} />
    </svg>
  )
}
