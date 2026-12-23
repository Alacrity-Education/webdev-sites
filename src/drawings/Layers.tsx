import React from 'react'

const WIDTH = 260
const LINER = 5
/** Height and half length of a wave, only as proportions of the drawing. */
const WAVES = { tall: [30, 28], middle: [22, 21], low: [13, 12] } as const
type Wave = keyof typeof WAVES
const BOARDS: Record<number, Wave[]> = { 2: ['tall'], 3: ['tall'], 5: ['middle', 'tall'], 7: ['low', 'middle', 'tall'] }

/** Section through board of 2, 3, 5 or 7 layers: flat papers in navy, waves in red. */
export const Layers: React.FC<{ count: number }> = ({ count }) => {
  let y = LINER / 2 + 1
  const flat = [y]
  const waves = BOARDS[count]!.map((k) => {
    const [h, step] = WAVES[k]
    const [top, bottom] = [y + LINER, y + h]
    let d = `M${-step} ${bottom}`
    for (let x = -step, up = true; x < WIDTH + step; x += step, up = !up)
      d += `C${x + step * 0.45} ${up ? bottom : top} ${x + step * 0.55} ${up ? top : bottom} ${x + step} ${up ? top : bottom}`
    y += h + LINER
    flat.push(y)
    return d
  })
  if (count === 2) flat.shift()
  return (
    <svg aria-hidden="true" className="layers-drawing" viewBox={`0 0 ${WIDTH} ${y + LINER / 2 + 1}`}>
      {waves.map((d) => (
        <path className="layers-wave" d={d} key={d} />
      ))}
      {flat.map((v) => (
        <path className="layers-flat" d={`M0 ${v}H${WIDTH}`} key={v} />
      ))}
    </svg>
  )
}
