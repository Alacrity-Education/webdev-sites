import React from 'react'

type P = [number, number]

/** The upper sheet of each panel in section, left to right. The roof panel has trapezoidal ribs, the wall panel fine grooves. */
const TOPS: Record<'perete' | 'acoperis', P[]> = {
  acoperis: [[20, 150], ...[20, 100, 180, 260].flatMap((x): P[] => [[x + 14, 150], [x + 24, 128], [x + 42, 128], [x + 52, 150]]), [340, 150]],
  perete: [[20, 146], ...[50, 90, 130, 170, 210, 250, 290].flatMap((x): P[] => [[x, 146], [x + 3, 150], [x + 7, 150], [x + 10, 146]]), [340, 146]],
}
const BOTTOM = 206
const DEPTH: P = [130, -92]

/** A thermal insulation panel, cut at the front: core between two sheets. */
export const Panel: React.FC<{ kind: 'perete' | 'acoperis' }> = ({ kind }) => {
  const top = TOPS[kind]
  const back = ([x, y]: P): P => [x + DEPTH[0], y + DEPTH[1]]
  const line = (ps: P[]) => ps.map((p) => p.join(' ')).join('L')
  const last = top[top.length - 1]!
  return (
    <svg aria-hidden="true" className="panel" viewBox="18 30 456 180">
      {/* Upper sheet, one strip for each fold */}
      {top.slice(1).map((p, i) => {
        const q = top[i]!
        const fill = p[1] === q[1] ? 'var(--green)' : p[1] < q[1] ? 'var(--green-light)' : 'var(--green-deep)'
        return <path d={`M${line([q, p, back(p), back(q)])}Z`} fill={fill} key={p[0]} stroke={fill} strokeWidth=".75" />
      })}
      <path d={`M${line([last, back(last), back([340, BOTTOM]), [340, BOTTOM]])}Z`} fill="#dbe3cf" />
      <path d={`M${line([...top, [340, BOTTOM], [20, BOTTOM]])}Z`} fill="var(--tint)" />
      <path d={`M${line(top)}M20 ${BOTTOM}H340L${back([340, BOTTOM]).join(' ')}`} fill="none" stroke="var(--navy)" strokeLinejoin="round" strokeWidth="4" />
    </svg>
  )
}
