import React from 'react'

const at = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return [Math.round(Math.cos(a) * r * 10) / 10, Math.round(Math.sin(a) * r * 10) / 10] as const
}
/** 0 to 10 over the 270 degrees every round gauge uses. */
const angle = (v: number) => 135 + v * 27

const ticks = (from: number, to: number, keep: (i: number) => boolean) =>
  Array.from({ length: 101 }, (_, i) => i)
    .filter(keep)
    .map((i) => `M${at(angle(i / 10), from).join(' ')}L${at(angle(i / 10), to).join(' ')}`)
    .join('')

/** The first screen's drawing: a pressure gauge whose hub is the red dot of the logo. */
export const Dial: React.FC = () => (
  <svg aria-hidden="true" className="dial" viewBox="-300 -300 600 530">
    <circle className="dial-case" r="298" />
    <circle className="dial-face" r="272" />
    <path className="dial-fine" d={ticks(236, 252, (i) => i % 2 === 0 && i % 10 !== 0)} />
    <path className="dial-main" d={ticks(218, 252, (i) => i % 10 === 0)} />
    {Array.from({ length: 11 }, (_, v) => {
      const [x, y] = at(angle(v), 184)
      return (
        <text className="dial-number" key={v} x={x} y={y + 13}>
          {v}
        </text>
      )
    })}
    <text className="dial-unit" y="112">
      bar
    </text>
    <g className="dial-needle">
      <path d="M-58 -7L-58 7L0 9L212 1.5L212 -1.5L0 -9Z" />
    </g>
    <circle className="dial-hub" r="26" />
    <circle className="dial-ring" r="32" />
  </svg>
)
