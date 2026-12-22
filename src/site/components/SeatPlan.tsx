import React from 'react'

type Block = { x: number; n: number }
type Row = { y: number; blocks: Block[]; label?: string }
const W = 30

const centred = (n: number, y: number, label: string): Row => ({ y, label, blocks: [{ x: (W - n) / 2, n }] })

/** Rows and seats counted on the official seating plan (schema_sala_mare.jpg), stage at the bottom. */
const LARGE: Row[] = [
  { y: 0, blocks: [{ x: 13, n: 4 }] },
  { y: 1, blocks: [{ x: 2, n: 5 }, { x: 11.5, n: 7 }, { x: 23, n: 5 }] },
  { y: 2, blocks: [{ x: 1.5, n: 6 }, { x: 11, n: 8 }, { x: 22.5, n: 6 }] },
  { y: 4, label: '22', blocks: [{ x: 0, n: 7 }, { x: 23, n: 7 }] },
  { y: 5, label: '21', blocks: [{ x: 0.5, n: 7 }, { x: 22.5, n: 7 }] },
  ...[30, 29, 28, 23, 24, 23, 24, 23, 24].map((n, i) => centred(n, 6 + i, String(20 - i))),
  ...[25, 26, 26, 26, 26, 26, 26, 26, 25, 24, 23].map((n, i) => centred(n, 16.4 + i, String(11 - i))),
]
const SMALL: Row[] = [12, 11, 12, 11, 12, 11, 12, 11, 12, 11].map((n, i) => ({
  y: i,
  label: String(10 - i),
  blocks: [{ x: (12 - n) / 2, n }],
}))

export function SeatPlan({ hall }: { hall: 'mare' | 'mica' }) {
  const rows = hall === 'mare' ? LARGE : SMALL
  const w = hall === 'mare' ? W : 12
  const h = rows[rows.length - 1]!.y + 1
  const stage = hall === 'mare' ? 1.6 : 1.1
  const pad = hall === 'mare' ? 1.6 : 1
  return (
    <svg
      aria-label={
        hall === 'mare'
          ? 'Planul Sălii mari: scena, rândurile 1–11, un culoar, rândurile 12–22 și lojele în spate'
          : 'Planul Sălii mici: scena și 10 rânduri de câte 11 sau 12 locuri'
      }
      className={hall === 'mare' ? 'seats' : 'seats seats-small'}
      role="img"
      viewBox={`${-pad} -0.3 ${w + 2 * pad} ${h + stage + 1.5}`}
    >
      {rows.map((r) => (
        <g key={r.y}>
          {r.label && (
            <text x={r.blocks[0]!.x - 0.25} y={r.y + 0.68}>
              {r.label}
            </text>
          )}
          {r.blocks.map((b) =>
            Array.from({ length: b.n }, (_, i) => (
              <rect
                className={r.label ? undefined : 'loge'}
                height={0.76}
                key={b.x + i}
                rx={0.18}
                width={0.8}
                x={b.x + i + 0.1}
                y={r.y + 0.1}
              />
            )),
          )}
        </g>
      ))}
      <rect className="stage" height={stage} rx={0.15} width={w * 0.62} x={w * 0.19} y={h + 0.9} />
      <text className="stage-text" x={w / 2} y={h + 0.9 + stage * 0.71}>
        Scena
      </text>
    </svg>
  )
}
