/** Geometry of a hexagon bolt seen from the side, lying on the x axis. All in the unit of `d`, the diameter. */
const r = (n: number) => Math.round(n * 100) / 100

/** Head, shank and thread. The head ends at x = 0 and the shank runs to x = l. */
export const bolt = (d: number, l: number, thread: number, pitch = d * 0.14) => {
  const R = d / 2
  const k = d * 0.64 // head height
  const e = d * 0.9 // half the width across corners
  const from = l - Math.min(thread, l)
  const n = Math.max(3, Math.round((l - from - R * 0.12) / pitch))
  const p = (l - from - R * 0.12) / n
  const depth = pitch * 0.45
  const edge = (side: 1 | -1) =>
    Array.from({ length: n }, (_, i) => `L${r(from + p * i + (side > 0 ? p / 2 : 0) + p * 0.25)} ${r(side * R)}L${r(from + p * i + (side > 0 ? p / 2 : 0) + p * 0.75)} ${r(side * (R - depth))}`)
  const top = edge(-1).join('')
  const back = edge(1).reverse().map((s) => s.slice(1).split('L').reverse().map((q) => `L${q}`).join('')).join('')
  const c = k * 0.14
  return {
    k: r(k),
    e: r(e),
    head: `M0 ${r(-e)}L${r(-k + c)} ${r(-e)}Q${r(-k - c * 0.2)} ${r(-e * 0.75)} ${r(-k + c * 0.6)} ${r(-e / 2)}Q${r(-k - c * 0.8)} 0 ${r(-k + c * 0.6)} ${r(e / 2)}Q${r(-k - c * 0.2)} ${r(e * 0.75)} ${r(-k + c)} ${r(e)}L0 ${r(e)}Z`,
    faces: `M0 ${r(-e / 2)}H${r(-k + c * 0.6)}M0 ${r(e / 2)}H${r(-k + c * 0.6)}`,
    shank: `M0 ${r(-R)}L${r(from)} ${r(-R)}${top}L${r(l)} ${r(-R + depth)}L${r(l)} ${r(R - depth)}${back}L${r(from)} ${r(R)}L0 ${r(R)}Z`,
    lines: Array.from({ length: n }, (_, i) => `M${r(from + p * i + p * 0.75)} ${r(-(R - depth))}L${r(from + p * i + p * 1.25)} ${r(R - depth)}`)
      .filter((_, i) => i < n - 1)
      .join(''),
  }
}

/** Thread length of a partly threaded bolt, by the usual rule of the standard. */
export const threadLength = (d: number, l: number) => 2 * d + (l <= 125 ? 6 : l <= 200 ? 12 : 25)
