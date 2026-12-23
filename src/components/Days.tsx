import React from 'react'
import type { Stage } from '@/types'
import { joined } from './Md'

export const inDays = (n: number) => `${n} ${n === 1 ? 'zi' : 'zile'}`

const Cells: React.FC<{ n: number }> = ({ n }) => (
  <span aria-hidden="true" className="cells">
    {Array.from({ length: n }, (_, i) => (
      <i key={i} />
    ))}
  </span>
)

/** One work whose phases follow each other: a cell for every working day. */
export const Bar: React.FC<{ label: string; parts: Stage[] }> = ({ label, parts }) => (
  <div className="bar">
    <p className="bar-head">
      <span>{joined(label)}</span> <b>{joined(inDays(parts.reduce((sum, p) => sum + p.days, 0)))}</b>
    </p>
    <ul>
      {parts.map((p) => (
        <li key={p.label} style={{ flexGrow: p.days }}>
          <Cells n={p.days} />
          {joined(inDays(p.days))} {p.label}
        </li>
      ))}
    </ul>
  </div>
)

/** Stages with a term each; the source gives no total, so none is shown. */
export const Stages: React.FC<{ stages: Stage[] }> = ({ stages }) => (
  <ol className="stages">
    {stages.map((s) => (
      <li key={s.label}>
        <span>{s.label}</span>
        <Cells n={s.days} />
        <b>{joined(inDays(s.days))}</b>
      </li>
    ))}
  </ol>
)
