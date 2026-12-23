import { drawnVehicle, type Group } from '@content/fleet'
import { T } from '@content/text'
import { metres, type Lang } from '@/lib/i18n'

/* Side views in metres. All share the width of the longest one, so they share one scale. */
const WIDTH = 18.7
const FLOOR = 1.05

const Wheel = ({ x, y }: { x: number; y: number }) => (
  <g><circle cx={x} cy={y} r={0.5} className="t-dark" /><circle cx={x} cy={y} r={0.2} className="t-hub" /></g>
)

/** One load space: a gold box with its length written on it. */
const Box = ({ x, l, top, bottom, label }: { x: number; l: number; top: number; bottom: number; label: string }) => (
  <g>
    <rect x={x} y={bottom} width={l} height={0.2} className="t-dark" />
    <rect x={x} y={top} width={l} height={bottom - top} className="t-box" />
    <text x={x + l / 2} y={(top + bottom) / 2 + 0.31} textAnchor="middle">{label}</text>
  </g>
)

/** `lengths`: the shortest and the longest load space of the group, where the drawing stands for all its vehicles. */
export function Truck({ group, lang, lengths }: { group: Group; lang: Lang; lengths?: string }) {
  const v = drawnVehicle(group)
  const { shape } = group
  const cabTop = shape === 'semi' || shape === 'tandem' ? 3.75 : shape === 'truck' ? 2.95 : 2.45
  const floor = shape === 'van' ? 0.85 : FLOOR
  const height = Math.max(floor + v.h, cabTop) + 0.15
  const ground = height
  const y = ground - 0.5 // wheel centres
  const bottom = ground - floor
  const top = bottom - v.h
  const x0 = shape === 'semi' ? 2.75 : shape === 'van' ? 2.05 : 2.25
  const [l, l2] = v.l
  const end = x0 + l
  const label = (n: number) => `${metres(lang, n)} m`
  const c = ground - cabTop
  const wheels =
    shape === 'semi' ? [1.35, 5, end - 4.4, end - 3.1, end - 1.8]
    : shape === 'van' ? [0.95, end - 1.3]
    : shape === 'tandem' ? [1.2, end - 1.5]
    : [1.2, end - 2.1]
  return (
    <svg className="truck" viewBox={`0 0 ${WIDTH} ${height.toFixed(2)}`} role="img" aria-label={T[lang].drawing(T[lang].groups[group.id].name, lengths ?? v.l.map((n) => metres(lang, n)).join(' + '))}>
      <rect x={0.3} y={bottom + 0.15} width={(shape === 'semi' ? 5.9 : end) - 0.3} height={0.22} className="t-dark" />
      <path className="t-cab" d={shape === 'van'
        ? `M0.1 ${ground - 0.35}V${ground - 1.15}L0.75 ${ground - 1.4}L1.3 ${c}H1.95V${ground - 0.35}Z`
        : `M0.1 ${ground - 0.35}V${ground - 1.6}L0.3 ${c + 0.35}Q0.36 ${c} 0.75 ${c}H2.1V${ground - 0.35}Z`} />
      <path className="t-glass" d={shape === 'van'
        ? `M0.98 ${ground - 1.45}L1.36 ${c + 0.2}H1.75V${ground - 1.45}Z`
        : `M0.62 ${ground - 1.65}L0.72 ${ground - 2.55}H1.6V${ground - 1.65}Z`} />
      <Box x={x0} l={l} top={top} bottom={bottom} label={lengths ? `${lengths} m` : label(l)} />
      {l2 && (
        <>
          <rect x={end} y={bottom + 0.15} width={0.8} height={0.14} className="t-dark" />
          <Box x={end + 0.75} l={l2} top={top} bottom={bottom} label={label(l2)} />
          <Wheel x={end + 0.75 + l2 / 2 - 0.3} y={y} /><Wheel x={end + 0.75 + l2 / 2 + 0.85} y={y} />
        </>
      )}
      {wheels.map((x) => <Wheel key={x} x={x} y={y} />)}
    </svg>
  )
}
