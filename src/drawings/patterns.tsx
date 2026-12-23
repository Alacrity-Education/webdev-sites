import React from 'react'

/** Colours of all drawings; the same values as in globals.css. */
export const C = {
  green: '#14523f',
  deep: '#0d3a2c',
  mid: '#3f7d66',
  light: '#6b9f8a',
  sky: '#dfeae6',
  zinc: '#b7c4c0',
  steel: '#8b9b96',
  wall: '#fbfcfa',
  yellow: '#f6c445',
  ink: '#1c2925',
}

/** Metal tile seen from the front: a wave across, one step for every row. `s` is the scale. */
export const TilePattern: React.FC<{ id: string; s?: number }> = ({ id, s = 1 }) => (
  <pattern height={30} id={id} patternTransform={`scale(${s})`} patternUnits="userSpaceOnUse" width={24}>
    <rect fill={C.green} height={30} width={24} />
    <path d="M6 0v22" stroke="#22694f" strokeWidth={5} />
    <path d="M0 24q6 7 12 0t12 0v3.5q-6-7-12 0t-12 0z" fill={C.deep} />
  </pattern>
)

const hex = (cx: number, cy: number, r: number) =>
  `M${[0, 1, 2, 3, 4, 5]
    .map((i) => {
      const a = Math.PI / 6 + (i * Math.PI) / 3
      return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`
    })
    .join('L')}z`

/** Hexagonal bitumen shingles in three close tones. */
export const HexPattern: React.FC<{ id: string; s?: number }> = ({ id, s = 1 }) => {
  const r = 12
  const w = r * Math.sqrt(3)
  const tones = [C.mid, '#4f8a74', '#356b57']
  const cells: React.ReactNode[] = []
  for (let row = -1; row <= 4; row++)
    for (let col = -1; col <= 3; col++) {
      const tone = tones[(((col + 3) % 3) + ((row + 4) % 4) * 2) % 3]
      cells.push(<path d={hex(col * w + (row % 2 ? w / 2 : 0), row * r * 1.5, r - 0.7)} fill={tone} key={`${row}/${col}`} />)
    }
  return (
    <pattern height={r * 6} id={id} patternTransform={`scale(${s})`} patternUnits="userSpaceOnUse" width={w * 3}>
      <rect fill={C.deep} height={r * 6} width={w * 3} />
      {cells}
    </pattern>
  )
}

/** A window lying in the roof slope: frame, lit glass, one reflection. */
export const RoofWindow: React.FC<{ x: number; y: number; w: number; h: number; f: number }> = ({ x, y, w, h, f }) => (
  <g>
    <rect fill={C.deep} height={h + f * 2.4} width={w + f * 2.4} x={x - f * 1.2} y={y - f * 1.2} />
    <rect fill={C.zinc} height={h + f} width={w + f} x={x - f / 2} y={y - f / 2} />
    <rect fill={C.yellow} height={h - f} width={w - f} x={x + f / 2} y={y + f / 2} />
    <path d={`M${x + w * 0.62} ${y + f / 2}H${x + w * 0.86}L${x + w * 0.4} ${y + h - f / 2}H${x + w * 0.16}z`} fill="#fbe09a" />
  </g>
)
