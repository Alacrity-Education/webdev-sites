import React from 'react'

/** `valley`: rough height of the low point after this peak; only the two river gorges need one. */
export type Peak = { name: string; alt: number; valley?: number }

const LOW = 550
const HIGH = 1885.2

/**
 * The ridge as one mountain, coloured like the one in the association's logo:
 * a lit slope with a shaded face under each summit. Summit heights are to
 * scale; distances and saddles are not, and the caption says so.
 */
const Drawing: React.FC<{ peaks: Peak[]; labels: string[]; width: number; height: number; top: number; wrap?: boolean; className: string; title: string }> = ({
  peaks,
  labels,
  width,
  height,
  top,
  wrap,
  className,
  title,
}) => {
  const y = (alt: number) => top + ((HIGH - alt) / (HIGH - LOW)) * (height - top)
  const step = width / peaks.length
  const s = peaks.map((p, i) => ({ ...p, x: step * (i + 0.5), y: y(p.alt) }))
  const dips = s.slice(0, -1).map((p, i) => {
    const next = s[i + 1]!
    const alt = p.valley ?? Math.min(p.alt, next.alt) - 95 - (i % 3) * 25
    // The low point sits nearer the lower summit
    return { x: p.x + step * (p.alt < next.alt ? 0.38 : 0.6), y: y(alt) }
  })
  const line = s.flatMap((p, i) => {
    const dip = dips[i]
    return dip ? [[p.x, p.y], [p.x + (dip.x - p.x) * 0.45, p.y + (dip.y - p.y) * 0.32], [dip.x, dip.y]] : [[p.x, p.y]]
  })
  const outline = `M0 ${y(620)}L${line.map((c) => c.map((n) => n!.toFixed(1)).join(' ')).join('L')}L${width} ${y(610)}V${height}H0Z`
  const fmt = (n: number) => n.toLocaleString('ro-RO', { useGrouping: false, maximumFractionDigits: wrap ? 0 : 1 })
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} role="img" aria-label={title}>
      <path d={outline} className="ridge-lit" />
      {s.map((p, i) => {
        const dip = dips[i] ?? { x: width, y: y(610) }
        const w = dip.x - p.x
        // From the summit along the crest to the low point, down to a tip near the foot, and back up a broken spur
        const at = (dx: number, dy: number) => `${(p.x + dx * w).toFixed(1)} ${(p.y + dy * (height - p.y)).toFixed(1)}`
        const low = (dip.y - p.y) / (height - p.y)
        const crest = `${at(0.45, 0.32 * low)}L${dip.x.toFixed(1)} ${dip.y.toFixed(1)}`
        const k = [0, 0.07, -0.05, 0.03][i % 4]!
        return (
          <path
            key={p.name}
            d={`M${p.x} ${p.y}L${crest}L${at(0.98, Math.min(low + 0.16, 0.94))}L${at(0.5 + k, 0.97)}L${at(0.24 + k, 0.62)}L${at(0.42, 0.42 + k)}L${at(-0.1, 0.2 + k)}Z`}
            className={i % 2 ? 'ridge-shade' : 'ridge-shade-2'}
          />
        )
      })}
      {s
        .filter((p) => labels.includes(p.name))
        .map((p) => {
          const x = Math.min(Math.max(p.x, 36), width - 36)
          const words = wrap ? p.name.split(' ') : [p.name]
          // On the narrow drawing the outermost names stand above their taller neighbour, with a line down to the summit
          const i = s.indexOf(p)
          const beside = wrap ? (i === 0 ? s[1] : i === s.length - 1 ? s[i - 1] : undefined) : undefined
          const base = beside ? Math.min(p.y, beside.y - 2) : p.y
          return (
            <g key={p.name}>
              {base < p.y && <path d={`M${p.x} ${base - 6}V${p.y - 3}`} className="ridge-lead" />}
              <text textAnchor="middle" className="ridge-name">
                {words.map((w, n) => (
                  <tspan key={w} x={x} y={base - 32 - (words.length - 1 - n) * 20}>
                    {w}
                  </tspan>
                ))}
                <tspan x={x} y={base - 12} className="ridge-alt">
                  {fmt(p.alt)} m
                </tspan>
              </text>
            </g>
          )
        })}
    </svg>
  )
}

export const Ridge: React.FC<{ peaks: Peak[]; short: string[]; label: string }> = ({ peaks, short, label }) => (
  <>
    <Drawing peaks={peaks} labels={peaks.map((p) => p.name)} width={1240} height={330} top={74} className="ridge ridge-wide" title={label} />
    <Drawing peaks={peaks} labels={short} width={375} height={230} top={86} wrap className="ridge ridge-narrow" title={label} />
  </>
)
