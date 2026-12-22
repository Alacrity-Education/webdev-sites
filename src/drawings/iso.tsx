import React from 'react'

/**
 * A small isometric drawing kit. x runs down to the right, y down to the left, z up; units are
 * centimetres. Every shape is a plain function that returns SVG elements and records its corners,
 * so scene() can work out the viewBox. Draw from back to front: there is no depth sorting.
 */
type P = [number, number, number]
type Tone = { top: string; left: string; right: string; line: string; in: string }
type El = React.ReactNode

export const KRAFT: Tone = { top: '#e9c793', left: '#d2a66c', right: '#b98850', line: '#8e6233', in: '#a47541' }
export const WHITE: Tone = { top: '#ffffff', left: '#eceee9', right: '#d3d8d0', line: '#a7aea5', in: '#c2a06f' }
export const WOOD: Tone = { top: '#f1dfbb', left: '#d9bd8c', right: '#bd9b67', line: '#8f7143', in: '#8f7143' }
export const ORANGE: Tone = { top: '#fbb04d', left: '#f08a06', right: '#c86f00', line: '#8a4c00', in: '#c86f00' }

const COS = Math.cos(Math.PI / 6)
let bounds = [0, 0, 0, 0] as [number, number, number, number]
const n = (v: number) => Math.round(v * 10) / 10
const seen = (X: number, Y: number): [number, number] => {
  bounds = [Math.min(bounds[0], X), Math.min(bounds[1], Y), Math.max(bounds[2], X), Math.max(bounds[3], Y)]
  return [n(X), n(Y)]
}
const at = ([x, y, z]: P) => seen((x - y) * COS, (x + y) / 2 - z)

export function scene(draw: () => El[], label: string, pad = 4) {
  bounds = [Infinity, Infinity, -Infinity, -Infinity]
  const shapes = draw()
  const [a, b, c, d] = bounds
  return (
    <svg aria-label={label} className="drawing" role="img" viewBox={`${n(a - pad)} ${n(b - pad)} ${n(c - a + 2 * pad)} ${n(d - b + 2 * pad)}`}>
      {shapes.map((s, i) => (
        <g key={i}>{s}</g>
      ))}
    </svg>
  )
}

/** A thin stroke in the fill colour closes the hairlines between neighbouring faces. */
const face = (fill: string, ...p: P[]) => (
  <polygon fill={fill} points={p.map((q) => at(q).join()).join(' ')} stroke={fill} strokeLinejoin="round" strokeWidth=".5" />
)
const line = (stroke: string, width: number, ...p: P[]) => (
  <polyline fill="none" points={p.map((q) => at(q).join()).join(' ')} stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth={width} />
)
const group = (...e: El[]) => <>{e.map((x, i) => <React.Fragment key={i}>{x}</React.Fragment>)}</>

export const block = (x: number, y: number, z: number, w: number, d: number, h: number, t: Tone) =>
  group(
    face(t.top, [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]),
    face(t.left, [x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]),
    face(t.right, [x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]),
  )

/** A closed box: flaps meet along its length, under a strip of tape. */
export const box = (x: number, y: number, z: number, w: number, d: number, h: number, t: Tone = KRAFT) => {
  const m = y + d / 2
  return group(
    block(x, y, z, w, d, h, t),
    face(t.left, [x, m - 2.4, z + h], [x + w, m - 2.4, z + h], [x + w, m + 2.4, z + h], [x, m + 2.4, z + h]),
    face(t.line, [x + w, m - 2.4, z + h], [x + w, m + 2.4, z + h], [x + w, m + 2.4, z + h - 7], [x + w, m - 2.4, z + h - 7]),
    line(t.line, 0.5, [x, y + d, z + h], [x + w, y + d, z + h], [x + w, y, z + h]),
    line(t.line, 0.5, [x + w, y + d, z + h], [x + w, y + d, z]),
  )
}

/** An open box. `inside` is drawn after the far walls and before the near ones. */
export const openBox = (x: number, y: number, z: number, w: number, d: number, h: number, flap: number, t: Tone = KRAFT, inside?: El) => {
  const [X, Y, Z] = [x + w, y + d, z + h]
  const out = flap * 0.62
  const up = flap * 0.62
  const down = flap * 0.3
  return group(
    face(t.top, [x, y, Z], [x, Y, Z], [x - out, Y, Z + up], [x - out, y, Z + up]),
    face(t.left, [x, y, Z], [X, y, Z], [X, y - out, Z + up], [x, y - out, Z + up]),
    face(t.in, [x, y, Z], [x, Y, Z], [x, Y, z], [x, y, z]),
    face(t.line, [x, y, Z], [X, y, Z], [X, y, z], [x, y, z]),
    face(t.right, [x, y, z], [X, y, z], [X, Y, z], [x, Y, z]),
    inside,
    face(t.left, [x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z]),
    face(t.right, [X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z]),
    line(t.line, 0.5, [X, Y, Z], [X, Y, z]),
    face(t.top, [x, Y, Z], [X, Y, Z], [X, Y + out, Z - down], [x, Y + out, Z - down]),
    face(t.top, [X, y, Z], [X, Y, Z], [X + out, Y, Z - down], [X + out, y, Z - down]),
    line(t.line, 0.5, [x, Y, Z], [X, Y, Z], [X, y, Z]),
  )
}

/** Dividers standing in a box: `nx` boards across its length, `ny` along it, split where they cross. */
export const dividers = (x: number, y: number, z: number, w: number, d: number, h: number, nx: number, ny: number, t: Tone = ORANGE) => {
  const parts: { depth: number; el: El }[] = []
  const [cw, cd] = [w / (nx + 1), d / (ny + 1)]
  for (let i = 1; i <= nx; i++)
    for (let j = 0; j <= ny; j++) {
      const X = x + i * cw
      const a = y + j * cd
      parts.push({ depth: X + a + cd / 2, el: group(face(t.right, [X, a, z], [X, a + cd, z], [X, a + cd, z + h], [X, a, z + h]), line(t.top, 1.2, [X, a, z + h], [X, a + cd, z + h])) })
    }
  for (let j = 1; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const Y = y + j * cd
      const a = x + i * cw
      parts.push({ depth: Y + a + cw / 2, el: group(face(t.left, [a, Y, z], [a + cw, Y, z], [a + cw, Y, z + h], [a, Y, z + h]), line(t.top, 1.2, [a, Y, z + h], [a + cw, Y, z + h])) })
    }
  return group(...parts.sort((a, b) => a.depth - b.depth).map((p) => p.el))
}

/** A cardboard crate: low walls, higher at the corners, a hand hole on the short side. */
export const crate = (x: number, y: number, z: number, w: number, d: number, h: number, t: Tone = KRAFT) => {
  const [X, Y, Z, dip] = [x + w, y + d, z + h, h * 0.36]
  const alongX = (yy: number): P[] => [[x, yy, z], [X, yy, z], [X, yy, Z], [X - w * 0.17, yy, Z], [X - w * 0.25, yy, Z - dip], [x + w * 0.25, yy, Z - dip], [x + w * 0.17, yy, Z], [x, yy, Z]]
  const alongY = (xx: number): P[] => [[xx, y, z], [xx, Y, z], [xx, Y, Z], [xx, y, Z]]
  const m = y + d / 2
  return group(
    face(t.in, ...alongY(x)),
    face(t.line, ...alongX(y)),
    face(t.left, [x, y, z + 1], [X, y, z + 1], [X, Y, z + 1], [x, Y, z + 1]),
    face(t.left, ...alongX(Y)),
    face(t.right, ...alongY(X)),
    face(t.line, [X, m - 5, Z - 6], [X, m + 5, Z - 6], [X, m + 5, Z - 9.5], [X, m - 5, Z - 9.5]),
    line(t.top, 1.1, [x, Y, Z], [x + w * 0.17, Y, Z], [x + w * 0.25, Y, Z - dip], [X - w * 0.25, Y, Z - dip], [X - w * 0.17, Y, Z], [X, Y, Z], [X, y, Z]),
    line(t.top, 1.1, [x, Y, Z], [x, y, Z], [x + w * 0.17, y, Z], [x + w * 0.25, y, Z - dip], [X - w * 0.25, y, Z - dip], [X - w * 0.17, y, Z], [X, y, Z]),
  )
}

/** One sheet of corrugated board, thicker than life so that its wave can be seen. */
export const sheet = (x: number, y: number, z: number, w: number, d: number, h: number, t: Tone = KRAFT) => {
  const [X, Y] = [x + w, y + d]
  const liner = h * 0.16
  const wave: P[] = []
  const turns = Math.round(w / (h * 1.5))
  for (let i = 0; i <= turns * 12; i++) {
    const s = i / (turns * 12)
    wave.push([x + s * w, Y, z + h / 2 + Math.cos(s * turns * 2 * Math.PI) * (h / 2 - liner * 1.2)])
  }
  return group(
    block(x, y, z, w, d, h, t),
    face(t.line, [x, Y, z + h - liner], [X, Y, z + h - liner], [X, Y, z + liner], [x, Y, z + liner]),
    line(t.top, h * 0.15, ...wave),
    line(t.line, h * 0.1, [X, Y, z + h - liner], [X, y, z + h - liner]),
    line(t.line, h * 0.1, [X, Y, z + liner], [X, y, z + liner]),
  )
}

/** A Euro pallet, 120 by 80, 14.4 high. */
export const PALLET = 14.4
export const pallet = (x: number, y: number, z: number) => {
  const out: El[] = []
  const rows = [[0, 10], [33, 14.5], [70, 10]] as const
  const blocks = [[0, 14.5], [52.5, 14.5], [105.5, 14.5]] as const
  for (const [b, w] of rows) out.push(block(x, y + b, z, 120, w, 2.2, WOOD))
  const feet = rows.flatMap(([b, w]) => blocks.map(([a, l]) => ({ a, b, w, l }))).sort((p, q) => p.a + p.b - q.a - q.b)
  for (const f of feet) out.push(block(x + f.a, y + f.b, z + 2.2, f.l, f.w, 7.8, WOOD))
  for (const [a, l] of blocks) out.push(block(x + a, y, z + 10, l, 80, 2.2, WOOD))
  for (const [b, w] of [[0, 14.5], [19, 10], [33, 14.5], [51.5, 10], [65.5, 14.5]] as const) out.push(block(x, y + b, z + 12.2, 120, w, 2.2, WOOD))
  return group(...out)
}

/** A dimension line with end ticks and its name. `side` places the text left or right of the line. */
export const dimension = (from: P, to: P, name: string, side: 'left' | 'right') => {
  const [a, b] = [at(from), at(to)]
  const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const right = side === 'right'
  const tx = mx + (right ? 4 : -4)
  const vertical = Math.abs(a[0] - b[0]) < 1
  const ty = my + (vertical ? 2.5 : 8)
  seen(tx + (right ? 1 : -1) * name.length * 4.5, ty + 3)
  return (
    <g className="dim">
      <line x1={a[0]} x2={b[0]} y1={a[1]} y2={b[1]} />
      <circle cx={a[0]} cy={a[1]} r="1.3" />
      <circle cx={b[0]} cy={b[1]} r="1.3" />
      <text textAnchor={right ? 'start' : 'end'} x={n(tx)} y={n(ty)}>
        {name}
      </text>
    </g>
  )
}
