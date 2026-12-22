import React from 'react'
import type { Drawing } from '@/types'

/* Plan views of the blocks, to scale. Outer sizes come from the company's tables. The walls, webs and
   chambers follow the proportions of its own drawings, where their thickness is not written. */

const rect = (x: number, y: number, w: number, h: number, r = 6) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`

const shape = (d: Drawing): { solid: string; lines?: string } => {
  const { width: w, length: l } = d
  if (d.kind === 'formwork') {
    const t = w < 150 ? 31 : 36 // side walls
    const end = 54 // the webs stand back from both ends
    return { solid: `M0 0h${t}v${end}h${w - 2 * t}v${-end}h${t}v${l}h${-t}v${-end}h${-(w - 2 * t)}v${end}h${-t}z${rect(t, end + 36, w - 2 * t, l - 2 * (end + 36), 8)}` }
  }
  if (d.kind === 'pillar') {
    const t = 28
    const y = [0.29 * l, 0.71 * l]
    return {
      solid: `M0 0h${w}v${l}h${-w}z${rect(t, t, w - 2 * t, l - 2 * t, 9)}`,
      lines: y.map((v) => `M0 ${v - 5}h${t}M0 ${v + 5}h${t}M${w - t} ${v - 5}h${t}M${w - t} ${v + 5}h${t}`).join(''),
    }
  }
  if (d.kind === 'chimney') {
    const r = d.inner / 2
    return { solid: `M0 0h${w}v${l}h${-w}zM${w / 2 - r} ${l / 2}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z` }
  }
  if (d.cells === 2)
    return {
      solid: `M0 0h${w}v${l}h${-w}z${rect(28, 29, w - 56, 149, 12)}${rect(28, 211, w - 56, 149, 12)}`,
      lines: [0, 178, 360].map((y) => `M44 ${y}v${y === 178 ? 33 : 29}M56 ${y}v${y === 178 ? 33 : 29}M${w - 44} ${y}v${y === 178 ? 33 : 29}M${w - 56} ${y}v${y === 178 ? 33 : 29}`).join(''),
    }
  // The two patterns of the 244 x 296 block, drawn with the length across.
  const outer = `M0 0h57l3 6h${l - 120}l3 -6h57v56l-7 6v${w - 124}l7 6v56h-57l-3 -6h${-(l - 120)}l-3 6h-57v-56l7 -6v${-(w - 124)}l-7 -6z`
  const rows = [35, 137]
  const six = d.cells === 6
  const cols = six ? [32, 115, 198] : [32, 170]
  const cw = six ? 66 : 94
  const joints = six ? [[7, 32], [98, 115], [181, 198], [264, l - 7]] : [[7, 32], [126, 142], [154, 170], [264, l - 7]]
  return {
    solid: outer + rows.flatMap((y) => cols.map((x) => rect(x, y, cw, 73, 7))).join('') + (six ? '' : rect(142, 35, 12, 175, 3)),
    lines: rows.flatMap((y) => joints.map(([a, b]) => `M${a} ${y + 32}H${b}M${a} ${y + 42}H${b}`)).join(''),
  }
}

/** The bare drawing. Its viewBox is in millimetres, so drawings given equal units per pixel compare truly. */
export const Plan: React.FC<{ d: Drawing }> = ({ d }) => {
  const across = d.kind === 'wall' && d.cells !== 2
  const [vw, vh] = across ? [d.length, d.width] : [d.width, d.length]
  const { solid, lines } = shape(d)
  return (
    <svg aria-hidden="true" className="plan" viewBox={`0 0 ${vw} ${vh}`}>
      <path className="plan-solid" d={solid} fillRule="evenodd" />
      <path className="plan-grain" d={solid} fill="url(#beton)" fillRule="evenodd" />
      <path className="plan-edge" d={solid + (lines ?? '')} />
    </svg>
  )
}

/** Grain of the concrete, used by every drawing. Once per document. */
export const Grain: React.FC = () => (
  <svg aria-hidden="true" height="0" style={{ position: 'absolute' }} width="0">
    <defs>
      <pattern height="37" id="beton" patternUnits="userSpaceOnUse" width="37">
        <path
          d="M4 5h3v2h-3zM15 2h2v3h-2zM27 7h4v2h-4zM9 14h2v2h-2zM21 13h3v3h-3zM33 17h2v3h-2zM3 23h3v2h-3zM14 25h4v2h-4zM26 24h2v2h-2zM8 32h2v3h-2zM20 33h3v2h-3zM31 31h3v3h-3z"
          fill="#1c232b"
          opacity=".34"
        />
      </pattern>
    </defs>
  </svg>
)

/** A drawing with its dimension lines. `scale` is the share of one millimetre in a rem, the same for a whole group. */
export const Measured: React.FC<{ d: Drawing; scale: number; label: string }> = ({ d, scale, label }) => {
  const across = d.kind === 'wall' && d.cells !== 2
  const [vw, vh] = across ? [d.length, d.width] : [d.width, d.length]
  return (
    <figure className="measured" style={{ '--w': `${vw * scale}rem` } as React.CSSProperties}>
      <div className="measured-box">
        <span aria-hidden="true" className="dim dim-top">
          {vw}
        </span>
        <span aria-hidden="true" className="dim dim-side">
          <span>{vh}</span>
        </span>
        <Plan d={d} />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  )
}
