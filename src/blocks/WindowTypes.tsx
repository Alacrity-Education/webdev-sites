import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** One letter per leaf: "f" fixed, "r" and "l" opening, with the handle on the right or left. "door" has a rail across. */
type Type = { title: string; leaves: string; door?: boolean }

const H = 118
const LEAF = [0, 86, 78, 66]

/** An elevation with the same letters for the dimensions as the company's own form. */
const Elevation: React.FC<Type> = ({ leaves, door }) => {
  const n = leaves.length
  const w = door ? 70 : LEAF[n]!
  const h = door ? 150 : H
  const total = w * n
  const x0 = (260 - total - 26) / 2
  const y0 = door ? 6 : 22
  const rail = y0 + 88
  const [below, right] = [y0 + h + 14, x0 + total + 14]
  const letters = 'ABCDE'
  return (
    <svg aria-hidden="true" className="elevation" viewBox="0 0 260 206">
      <rect className="el-frame" height={h} width={total} x={x0} y={y0} />
      {[...leaves].map((leaf, i) => {
        const [a, b, c, d] = [x0 + i * w + 8, x0 + (i + 1) * w - 8, y0 + 8, y0 + h - 8]
        const line = (t: number, u: number) => (leaf === 'r' ? `M${a} ${t}L${b} ${(t + u) / 2}L${a} ${u}` : `M${b} ${t}L${a} ${(t + u) / 2}L${b} ${u}`)
        return (
          <React.Fragment key={i}>
            <rect className="el-leaf" height={h - 6} width={w - 6} x={x0 + i * w + 3} y={y0 + 3} />
            <rect className="el-glass" height={d - c} width={b - a} x={a} y={c} />
            {leaf !== 'f' && <path className="el-open" d={line(c, d)} />}
            {door && <rect className="el-leaf" height="7" width={b - a} x={a} y={rail - 3.5} />}
          </React.Fragment>
        )
      })}
      {/* Widths below, one per leaf and then the total; heights on the right. */}
      {[...leaves].map((_, i) => (
        <React.Fragment key={i}>
          <path className="el-dim" d={`M${x0 + i * w} ${below - 4}v8M${x0 + (i + 1) * w} ${below - 4}v8M${x0 + i * w} ${below}h${w}`} />
          <text textAnchor="middle" x={x0 + (i + 0.5) * w} y={below + 17}>
            {letters[i]}
          </text>
        </React.Fragment>
      ))}
      {n > 1 && (
        <>
          <path className="el-dim" d={`M${x0} ${below + 22}v8M${x0 + total} ${below + 22}v8M${x0} ${below + 26}h${total}`} />
          <text textAnchor="middle" x={x0 + total / 2} y={below + 43}>
            {letters[n]}
          </text>
        </>
      )}
      <path className="el-dim" d={`M${right - 4} ${y0}h8M${right - 4} ${y0 + h}h8M${right} ${y0}v${h}`} />
      {door ? (
        <>
          <path className="el-dim" d={`M${right - 4} ${rail}h8M${right + 26} ${y0}h8M${right + 26} ${y0 + h}h8M${right + 30} ${y0}v${h}`} />
          <text x={right + 7} y={(y0 + rail) / 2 + 5}>
            B
          </text>
          <text x={right + 7} y={(y0 + h + rail) / 2 + 5}>
            C
          </text>
          <text x={right + 37} y={y0 + h / 2 + 5}>
            D
          </text>
        </>
      ) : (
        <text x={right + 7} y={y0 + h / 2 + 5}>
          {letters[n > 1 ? n + 1 : 1]}
        </text>
      )}
    </svg>
  )
}

export const WindowTypes: React.FC<SectionProps & { items: Type[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="types">
      {items.map((t) => (
        <li key={t.title}>
          <Elevation {...t} />
          <h3>{joined(t.title)}</h3>
        </li>
      ))}
    </ul>
  </Section>
)
