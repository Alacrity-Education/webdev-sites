import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Part = { title: string; text: string; href: string }

const RIDGE = { x: 320, y: 52 }
const SLOPE = 0.86
/** Height of the rafters' underside at x. */
const roof = (x: number) => RIDGE.y + 26 + Math.abs(x - RIDGE.x) * SLOPE
const Wood: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => <rect height={h} width={w} x={x} y={y} />
const Mark: React.FC<{ n: number; x: number; y: number }> = ({ n, x, y }) => (
  <g className="mark">
    <circle cx={x} cy={y} r={21} />
    <text textAnchor="middle" x={x} y={y + 8.5}>
      {n}
    </text>
  </g>
)

/** The frame of a timber house, drawn from the company's own description of how it builds. */
const Drawing = () => {
  const studs = [112, 160, 208, 256, 304, 352, 400, 448, 496]
  const attic = [208, 256, 304, 352, 400]
  const door = (x: number) => x === 304
  const win = (x: number) => x === 160 || x === 448
  return (
    <svg aria-label="Desenul structurii unei case de lemn: 1 fundația, 2 pereții, 3 planșeul, 4 acoperișul" className="drawing" role="img" viewBox="20 24 600 476">
      <rect className="ground" height="50" width="600" x="20" y="448" />
      <g className="concrete">
        <rect height="62" width="36" x="104" y="428" />
        <rect height="62" width="36" x="500" y="428" />
        <rect height="16" width="360" x="140" y="428" />
      </g>
      <rect className="foam" height="10" width="360" x="140" y="444" />
      <g className="wood">
        <Wood h={9} w={432} x={104} y={419} />
        {studs.map((x) => (door(x) ? <Wood h={18} key={x} w={16} x={x + 8} y={299} /> : win(x) ? null : <Wood h={120} key={x} w={16} x={x + 8} y={299} />))}
        {[160, 448].map((x) => (
          <React.Fragment key={x}>
            <Wood h={22} w={16} x={x + 8} y={299} />
            <Wood h={36} w={16} x={x + 8} y={383} />
            <Wood h={9} w={80} x={x - 24} y={321} />
            <Wood h={9} w={80} x={x - 24} y={374} />
          </React.Fragment>
        ))}
        <Wood h={9} w={80} x={280} y={317} />
        <Wood h={10} w={432} x={104} y={289} />
        {Array.from({ length: 14 }, (_, i) => (
          <Wood h={24} key={i} w={12} x={108 + i * 31.6} y={265} />
        ))}
        <Wood h={8} w={432} x={104} y={257} />
        {attic.map((x) => (
          <Wood h={257 - roof(x + 16)} key={x} w={16} x={x} y={roof(x + 16)} />
        ))}
        <Wood h={10} w={186} x={227} y={150} />
        <path d={`M${RIDGE.x} ${RIDGE.y}L604 ${RIDGE.y + 284 * SLOPE}L590 ${RIDGE.y + 284 * SLOPE + 16}L${RIDGE.x} ${RIDGE.y + 28}L50 ${RIDGE.y + 284 * SLOPE + 16}L36 ${RIDGE.y + 284 * SLOPE}Z`} />
      </g>
      <path className="cover" d={`M28 ${RIDGE.y + 284 * SLOPE - 3}L${RIDGE.x} ${RIDGE.y - 13}L612 ${RIDGE.y + 284 * SLOPE - 3}`} />
      <Mark n={1} x={320} y={468} />
      <Mark n={2} x={120} y={352} />
      <Mark n={3} x={504} y={277} />
      <Mark n={4} x={448} y={160} />
    </svg>
  )
}

export const Structure: React.FC<SectionProps & { parts: Part[]; actions?: Action[] }> = ({ parts, actions, ...section }) => (
  <Section {...section}>
    <div className="structure">
      <Drawing />
      <ol>
        {parts.map((p, n) => (
          <li key={p.href}>
            <span aria-hidden="true" className="num">
              {n + 1}
            </span>
            <h3>
              <a href={p.href}>{p.title}</a>
            </h3>
            <p>{joined(p.text)}</p>
          </li>
        ))}
      </ol>
    </div>
    <Buttons actions={actions} />
  </Section>
)
