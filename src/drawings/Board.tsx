import React from 'react'

export type Flute = 'B' | 'C' | 'E'
/** Thickness in mm as published on picoral.ro; the wave length is only drawn, the firm gives none. */
const HEIGHT: Record<Flute, number> = { B: 2.45, C: 3.5, E: 1.14 }
const LENGTH: Record<Flute, number> = { B: 6.4, C: 8, E: 3.2 }
const SCALE = 11
const WIDTH = 480
const LINER = 5

/** Section through a board: flat papers and waves, at the proportions of the flutes. */
export const Board: React.FC<{ flutes: Flute[]; single?: boolean }> = ({ flutes, single }) => {
  let y = LINER / 2 + 1
  const flat: number[] = [y]
  const waves = flutes.map((f) => {
    const h = HEIGHT[f] * SCALE
    const step = (LENGTH[f] * SCALE) / 2
    const [top, bottom] = [y + LINER / 2 + 1.5, y + h - LINER / 2 - 1.5]
    let d = `M${-step} ${bottom}`
    for (let x = -step, up = true; x < WIDTH + step; x += step, up = !up) {
      const to = up ? top : bottom
      const from = up ? bottom : top
      d += `C${x + step * 0.42} ${from} ${x + step * 0.58} ${to} ${x + step} ${to}`
    }
    y += h
    if (!single) flat.push(y)
    return d
  })
  return (
    <svg aria-hidden="true" className="board" viewBox={`0 0 ${WIDTH} ${Math.ceil(y + LINER / 2 + 1)}`}>
      {waves.map((d) => (
        <path className="board-wave" d={d} key={d} />
      ))}
      {flat.map((v) => (
        <line className="board-flat" key={v} x1="0" x2={WIDTH} y1={v} y2={v} />
      ))}
    </svg>
  )
}
