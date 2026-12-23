import React from 'react'
import type { Crane } from '@/types'

const f = (n: number) => +n.toFixed(2)
const ro = (n: number) => String(n).replace('.', ',')
/** Side of the drawn load: its area grows with the published weight. */
const side = (t: number) => 0.62 * Math.sqrt(t)

/**
 * The published working limits of a crane, drawn to scale: 1 unit = 1 m, radius measured from the slewing axis
 * (x = 0), boom at its published length. The same `span` gives several drawings the same scale. The truck itself is only a sketch.
 */
export const Reach: React.FC<{ crane: Crane; title: string; span?: number }> = ({ crane, title, span = crane.far.radius }) => {
  const { boom, near, far, axles } = crane
  const pivot = { x: -0.9, y: 2.75 }
  const tip = (r: number) => ({ x: r, y: pivot.y + Math.sqrt(boom ** 2 - (r - pivot.x) ** 2) })
  const front = axles === 3 ? -7.9 : -7.1
  const top = tip(near.radius).y + 1
  const right = span + 1.6
  const left = -8.4
  const pose = (r: number) => {
    const t = tip(r)
    const angle = (Math.atan2(t.y - pivot.y, t.x - pivot.x) * 180) / Math.PI
    return { t, angle }
  }

  const Boom: React.FC<{ r: number; load: number; ghost?: boolean }> = ({ r, load, ghost }) => {
    const { t, angle } = pose(r)
    const s = side(load)
    const foot = ghost ? 1.6 : 3.4
    const parts: [number, number, number][] = ghost ? [[0, boom, 0.4]] : [
      [boom * 0.66, boom, 0.34],
      [boom * 0.4, boom * 0.7, 0.52],
      [-0.9, boom * 0.44, 0.72],
    ]
    return (
      <g className={ghost ? 'reach-far' : 'reach-near'}>
        <path className="reach-rope" d={`M${f(t.x)} ${f(-t.y)}V${f(-(foot + s))}`} />
        <rect className="reach-load" height={f(s)} width={f(s)} x={f(t.x - s / 2)} y={f(-(foot + s))} />
        <g transform={`translate(${pivot.x} ${-pivot.y}) rotate(${f(-angle)})`}>
          {parts.map(([a, b, w]) => (
            <rect className="reach-body" height={w} key={a} width={f(b - a)} x={f(a)} y={-w / 2} />
          ))}
        </g>
        <circle className="reach-ink" cx={f(t.x)} cy={f(-t.y)} r={0.26} />
      </g>
    )
  }

  const n = pose(near.radius)
  // The boom's length is written along the lower position, clear of the truck.
  const l = pose(far.radius)
  const nearSide = side(near.load)
  const midX = (near.radius + nearSide / 2 + far.radius) / 2
  const mid = { x: midX, y: pivot.y + ((midX - pivot.x) * (l.t.y - pivot.y)) / (l.t.x - pivot.x) }

  return (
    <svg aria-label={title} className="reach" role="img" viewBox={`${f(left)} ${f(-top)} ${f(right - left)} ${f(top + 4.2)}`}>
      <Boom ghost load={far.load} r={far.radius} />
      <text className="reach-text" textAnchor="middle" transform={`translate(${f(mid.x)} ${f(-mid.y)}) rotate(${f(-l.angle)}) translate(0 -.6)`}>
        braț {boom} m
      </text>

      {/* the truck */}
      <path className="reach-ink" d={`M${front + 0.3} -1.05H1.9V-1.6H${front + 0.3}Z`} />
      <path className="reach-ink" d="M-3.3 -1.5H-2.9V-.15H-2.5V0H-3.7V-.15H-3.3ZM1.5 -1.5H1.9V-.15H2.3V0H1.1V-.15H1.5Z" />
      <path className="reach-body" d={`M${front} -.8V-2.1L${front + 0.35} -3.2H${front + 2.1}V-.8Z`} />
      <path className="reach-glass" d={`M${front + 0.32} -2.05L${front + 0.6} -2.9H${front + 1.75}V-2.05Z`} />
      {(axles === 3 ? [front + 1.4, -1.55, -0.1] : [front + 1.4, -0.9]).map((x) => (
        <g key={x}>
          <circle className="reach-ink" cx={f(x)} cy={-0.62} r={0.62} />
          <circle className="reach-hub" cx={f(x)} cy={-0.62} r={0.24} />
        </g>
      ))}
      <path className="reach-ink" d="M-1.1 -1.6H1.1V-1.95H-1.1Z" />
      <path className="reach-body" d="M-1.7 -1.95V-3.05H-.4L.1 -1.95Z" />
      <Boom load={near.load} r={near.radius} />
      <circle className="reach-ink" cx={pivot.x} cy={-pivot.y} r={0.2} />

      {/* loads */}
      <text className="reach-text reach-strong" x={f(n.t.x + nearSide / 2 + 0.45)} y={f(-(3.4 + nearSide / 2) + 0.35)}>
        {ro(near.load)} t
      </text>
      <text className="reach-text reach-strong" textAnchor="end" x={f(l.t.x - side(far.load) / 2 - 0.45)} y={-1.35}>
        {ro(far.load)} t
      </text>

      {/* ground and radii */}
      <path className="reach-ground" d="M-90 .06H90" />
      <path className="reach-axis" d={`M0 .1V2.95M${near.radius} -3.2V1.45M${far.radius} -2.4V2.95`} />
      <path className="reach-dim" d={`M0 1.2H${near.radius}M0 2.7H${far.radius}`} />
      {[0, near.radius].map((x) => (
        <circle className="reach-ink" cx={x} cy={1.2} key={x} r={0.15} />
      ))}
      {[0, far.radius].map((x) => (
        <circle className="reach-ink" cx={x} cy={2.7} key={x} r={0.15} />
      ))}
      <text className="reach-text" x={near.radius + 0.45} y={1.55}>
        rază {near.radius} m
      </text>
      <text className="reach-text" textAnchor="middle" x={f(far.radius / 2)} y={3.85}>
        rază {far.radius} m
      </text>
    </svg>
  )
}
