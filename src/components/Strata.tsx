import React from 'react'

/** The motif of the site: layers of coloured sand. */

// Grains at fixed places, so that every build draws the same picture.
const grains = Array.from({ length: 70 }, (_, i) => {
  const at = (n: number) => ((Math.sin((i + 1) * n) + 1) * 4999) % 1
  return { x: at(12.9898) * 48, y: at(78.233) * 48, r: 0.5 + at(37.719) * 0.6, light: i % 2 === 0 }
})

export const Grains: React.FC<{ id: string }> = ({ id }) => (
  <pattern height="48" id={id} patternUnits="userSpaceOnUse" width="48">
    {grains.map((g, i) => (
      <circle
        cx={g.x.toFixed(1)}
        cy={g.y.toFixed(1)}
        fill={g.light ? '#fff' : '#000'}
        fillOpacity={g.light ? 0.4 : 0.22}
        key={i}
        r={g.r.toFixed(1)}
      />
    ))}
  </pattern>
)

/** One wavy upper edge, closed down to `bottom`. */
export const layer = (x0: number, x1: number, y: number, bottom: number, seed: number, n = 4) => {
  const w = (x1 - x0) / n
  const up = (i: number) => y + Math.sin(seed * 2.1 + i * 1.7) * 7
  let d = `M${x0} ${up(0).toFixed(1)}`
  for (let i = 0; i < n; i++) {
    const a = x0 + i * w
    d += `C${(a + w / 2).toFixed(1)} ${up(i).toFixed(1)} ${(a + w / 2).toFixed(1)} ${up(i + 1).toFixed(1)} ${(a + w).toFixed(1)} ${up(i + 1).toFixed(1)}`
  }
  return `${d}V${bottom}H${x0}Z`
}

/** A flat strip of layers, used at the top of cards and pages. */
export const Strata: React.FC<{ colours: string[]; id: string; wide?: boolean }> = ({
  colours,
  id,
  wide,
}) => {
  const w = wide ? 1920 : 400
  const h = wide ? 72 : 120
  return (
    <svg
      aria-hidden="true"
      className="strata"
      preserveAspectRatio="xMidYMid slice"
      viewBox={`0 0 ${w} ${h}`}
    >
      <defs>
        <Grains id={`g-${id}`} />
      </defs>
      <rect fill={colours[0]} height={h} width={w} />
      {colours.slice(1).map((c, i) => (
        <path
          d={layer(0, w, (h / colours.length) * (i + 1), h, i + id.length, wide ? 9 : 4)}
          fill={c}
          key={i}
        />
      ))}
      <rect fill={`url(#g-${id})`} height={h} width={w} />
    </svg>
  )
}
