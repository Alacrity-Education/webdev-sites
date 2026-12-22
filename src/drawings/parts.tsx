import React from 'react'

/** Building parts shared by every drawing: log walls with crossed corners, roofs, openings. */
export const C = {
  log: '#dba869',
  joint: '#b87f45',
  dark: '#8a5a35',
  roof: '#493431',
  roofLine: '#6b5049',
  glass: '#fdf8f0',
  night: '#5b423b',
  tree: '#cdbcb3',
  hill: '#e2d7d0',
}
type Box = { x: number; y: number; w: number; h: number }
const r = (n: number) => Math.round(n * 10) / 10

/** Horizontal logs with the ends sticking out at the corners, every second one. */
export const Wall: React.FC<Box & { s?: number; ends?: 'both' | 'left' | 'right' | 'none' }> = ({ x, y, w, h, s = 9, ends = 'both' }) => {
  const n = Math.round(h / s)
  const step = h / n
  const e = s * 0.75
  const lines = Array.from({ length: n - 1 }, (_, i) => `M${x} ${r(y + (i + 1) * step)}h${w}`).join('')
  const stubs = (left: number) =>
    Array.from({ length: Math.ceil(n / 2) }, (_, i) => `M${r(left)} ${r(y + i * 2 * step + 0.6)}h${r(e)}v${r(step - 1.2)}h${r(-e)}z`).join('')
  return (
    <>
      <path d={`M${x} ${y}h${w}v${h}h${-w}z`} fill={C.log} />
      <path d={lines} fill="none" stroke={C.joint} strokeWidth={r(s / 7)} />
      {ends !== 'none' && <path d={(ends !== 'right' ? stubs(x - e) : '') + (ends !== 'left' ? stubs(x + w) : '')} fill={C.dark} />}
    </>
  )
}

/** The triangle under a pitched roof, seen from the front, with the roof edge over it. */
export const Gable: React.FC<{ x: number; y: number; w: number; rise: number; over?: number; s?: number; t?: number }> = ({ x, y, w, rise, over = 14, s = 9, t = 8 }) => {
  const half = w / 2
  const n = Math.floor(rise / s)
  const lines = Array.from({ length: n }, (_, i) => {
    const up = i * s
    const inset = (up / rise) * half
    return `M${r(x + inset)} ${r(y - up)}h${r(w - 2 * inset)}`
  }).join('')
  const drop = (over * rise) / half
  return (
    <>
      <path d={`M${x} ${y}h${w}l${-half} ${-rise}z`} fill={C.log} />
      <path d={lines} fill="none" stroke={C.joint} strokeWidth={r(s / 7)} />
      <path d={`M${x - over} ${r(y + drop - t / 2)}L${x + half} ${r(y - rise - t / 2)}L${x + w + over} ${r(y + drop - t / 2)}`} fill="none" stroke={C.roof} strokeWidth={t} />
    </>
  )
}

/** A roof seen from the long side. */
export const Roof: React.FC<Box & { s?: number }> = ({ x, y, w, h, s = 11 }) => {
  const n = Math.floor(h / s)
  return (
    <>
      <path d={`M${x} ${y + h}h${w}l-7 ${-h}h${-(w - 14)}z`} fill={C.roof} />
      <path d={Array.from({ length: n - 1 }, (_, i) => `M${x + 5} ${r(y + ((i + 1) * h) / n)}h${w - 10}`).join('')} fill="none" stroke={C.roofLine} strokeWidth="1.4" />
    </>
  )
}

export const Window: React.FC<Box & { shutters?: boolean }> = ({ x, y, w, h, shutters }) => {
  const f = Math.max(2.4, w * 0.09)
  const sw = r(w * 0.42)
  return (
    <>
      {shutters && <path d={`M${r(x - sw - 1)} ${y}h${sw}v${h}h${-sw}zM${x + w + 1} ${y}h${sw}v${h}h${-sw}z`} fill={C.dark} />}
      <path d={`M${x} ${y}h${w}v${h}h${-w}z`} fill={C.glass} stroke={C.roof} strokeWidth={f} />
      <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke={C.roof} strokeWidth={f * 0.6} />
    </>
  )
}

export const Door: React.FC<Box & { glass?: boolean }> = ({ x, y, w, h, glass }) => (
  <>
    <path d={`M${x} ${y}h${w}v${h}h${-w}z`} fill={C.dark} stroke={C.roof} strokeWidth={Math.max(2.4, w * 0.09)} />
    {glass && <path d={`M${r(x + w * 0.2)} ${r(y + w * 0.2)}h${r(w * 0.6)}v${r(h * 0.4)}h${r(-w * 0.6)}z`} fill={C.glass} />}
    <circle cx={r(x + w * 0.8)} cy={y + h * 0.58} fill={C.log} r={Math.max(1.6, w * 0.05)} />
  </>
)

export const Posts: React.FC<{ xs: number[]; y: number; h: number; t?: number; fill?: string }> = ({ xs, y, h, t = 6, fill = C.dark }) => (
  <path d={xs.map((x) => `M${x} ${y}h${t}v${h}h${-t}z`).join('')} fill={fill} />
)

/** A railing: two rails and thin bars. */
export const Rail: React.FC<Box & { gap?: number }> = ({ x, y, w, h, gap = 8 }) => (
  <path
    d={`M${x} ${y}h${w}M${x} ${y + h}h${w}` + Array.from({ length: Math.floor(w / gap) + 1 }, (_, i) => `M${r(x + i * gap)} ${y}v${h}`).join('')}
    fill="none"
    stroke={C.dark}
    strokeWidth="2.6"
  />
)

/** A spruce: four stacked triangles on a short trunk. */
export const Spruce: React.FC<{ x: number; y: number; h: number; fill?: string }> = ({ x, y, h, fill = C.tree }) => {
  const w = h * 0.36
  const tiers = [0.3, 0.52, 0.76, 1]
  return (
    <path
      d={
        `M${r(x - h * 0.02)} ${y}v${r(-h * 0.12)}h${r(h * 0.04)}v${r(h * 0.12)}z` +
        tiers
          .map((k, i) => {
            const base = y - h * (1 - k) * 0.88 - h * 0.08
            const top = y - h + (i === 0 ? 0 : h * 0.88 * (tiers[i - 1]! - 0.14))
            return `M${r(x)} ${r(top)}L${r(x + (w * k) / 2)} ${r(base)}H${r(x - (w * k) / 2)}z`
          })
          .join('')
      }
      fill={fill}
    />
  )
}
