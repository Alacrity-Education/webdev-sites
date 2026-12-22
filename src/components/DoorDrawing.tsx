import React from 'react'
import type { Draw } from '@/types'

/** A door seen from the front, as in the company's fitting sketch. It shows only what the name of the range says:
 *  number of locks, one or two leaves, glass, and the measure where one is published. */
export const DoorDrawing: React.FC<{ draw: Draw }> = ({ draw }) => {
  const { leaves = 1, locks, glass, low, wide, out, measure, side } = draw
  const w = leaves === 2 ? 92 : wide ? 72 : 58
  const [x, top, floor] = [70 - w / 2, low ? 26 : 16, 142]
  const main = leaves === 2 ? 56 : w - 10
  const lx = x + w - 5 - main
  const h = floor - top - 5
  const pane = (px: number, pw: number) =>
    glass && (
      <>
        <rect className="dd-glass" height={h - 44} width={pw} x={px} y={top + 17} />
        {glass === 'stained' && <path className="dd-line" d={`M${px} ${top + 17 + (h - 44) / 2}L${px + pw / 2} ${top + 17}L${px + pw} ${top + 17 + (h - 44) / 2}L${px + pw / 2} ${top + h - 27}Z`} />}
      </>
    )
  return (
    <svg aria-hidden="true" className="door" viewBox="0 -14 140 174">
      <path className="dd-ground" d="M12 142.5H128" />
      <path className="dd-frame" d={`M${x} ${floor}V${top}H${x + w}V${floor}Z`} />
      <rect className="dd-leaf" height={h} width={main} x={lx} y={top + 5} />
      {leaves === 2 && <rect className="dd-leaf" height={h} width={w - 10 - main} x={x + 5} y={top + 5} />}
      {pane(lx + 15, main - 26)}
      <path className="dd-handle" d={`M${lx + 5} ${floor - 58}h9`} />
      {locks && <circle className="dd-lock" cx={lx + 6} cy={floor - 49} r="2.4" />}
      {locks === 2 && <circle className="dd-lock" cx={lx + 6} cy={floor - 76} r="2.4" />}
      {out && <path className="dd-out" d={`M${lx} ${floor + 2}l-14 13M${lx - 14} ${floor + 15}l7.5 -1.5M${lx - 14} ${floor + 15}l1.5 -7.5M${lx - 14} ${floor + 15}`} />}
      {measure && side === 'height' && (
        <>
          <path className="dd-dim" d={`M${x + w + 9} ${top}V${floor}M${x + w + 5} ${top}h8M${x + w + 5} ${floor}h8`} />
          <text textAnchor="middle" transform={`rotate(-90 ${x + w + 21} ${(top + floor) / 2})`} x={x + w + 21} y={(top + floor) / 2}>
            {measure}
          </text>
        </>
      )}
      {measure && !side && (
        <>
          <path className="dd-dim" d={`M${x} 9H${x + w}M${x} 5v8M${x + w} 5v8`} />
          <text textAnchor="middle" x="70" y="0">
            {measure}
          </text>
        </>
      )}
    </svg>
  )
}
