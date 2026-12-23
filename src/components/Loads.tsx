import type { LoadId } from '@content/company'

/** Our own drawings. Every load stands on y = 400, between x = 90 and x = 880. */
const DARK = '#1d1916'
const LIGHT = '#fff'
const SHADE = '#dcd6d0'

const Box = ({ x, w, h, y = 384 }: { x: number; w: number; h: number; y?: number }) => (
  <g>
    <path fill={LIGHT} d={`M${x} ${y - h}h${w}v${h}h-${w}z`} />
    <path fill={SHADE} d={`M${x + w * 0.72} ${y - h}h${w * 0.28}v${h}h-${w * 0.28}z`} />
    <path stroke={DARK} strokeWidth="5" fill="none" d={`M${x} ${y - 2.5}h${w}M${x + w * 0.2} ${y - h}v${h}M${x + w * 0.52} ${y - h}v${h}`} />
  </g>
)
const Pallet = ({ x }: { x: number }) => (
  <path fill={DARK} d={`M${x} 384h176v6h-176zM${x + 4} 390h26v10h-26zM${x + 75} 390h26v10h-26zM${x + 146} 390h26v10h-26z`} />
)
const Goods = () => (
  <g>
    {[100, 294, 488, 682].map((x) => <Pallet key={x} x={x} />)}
    <Box x={106} w={164} h={132} />
    <Box x={106} w={164} h={92} y={252} />
    <Box x={300} w={164} h={176} />
    <Box x={494} w={78} h={210} />
    <Box x={580} w={78} h={210} />
    <Box x={688} w={164} h={118} />
    <Box x={688} w={100} h={72} y={266} />
  </g>
)

const Wheel = ({ x, y, r, hub }: { x: number; y: number; r: number; hub: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={DARK} />
    <circle cx={x} cy={y} r={hub} fill={LIGHT} />
    <circle cx={x} cy={y} r={hub * 0.36} fill={DARK} />
  </g>
)
const Tractor = () => (
  <g>
    {/* exhaust, chassis, bonnet */}
    <path fill={DARK} d="M556 92h16v96h-16zM549 122h30v52h-30z" />
    <path fill={DARK} d="M330 270h362v52H330z" />
    <path fill={LIGHT} d="M452 178h196c36 0 62 16 66 46l8 62H452z" />
    <path fill={SHADE} d="M452 254h266l4 32H452z" />
    <path stroke={DARK} strokeWidth="6" fill="none" d="M610 200h66M610 216h76M610 232h82" />
    {/* cab */}
    <path fill={DARK} d="M262 62h206a10 10 0 0 1 10 10v14H252V72a10 10 0 0 1 10-10z" />
    <path fill={DARK} d="M268 80h192l1 6l26 200H250z" />
    <path fill={SHADE} d="M282 100h76v92h-83zM372 100h76l18 128h-94z" />
    {/* mudguard */}
    <path fill={LIGHT} d="M176 268c10-66 62-108 128-108s122 40 134 108l-28 6c-14-48-54-80-104-80s-90 30-102 78z" />
    <Wheel x={304} y={294} r={106} hub={54} />
    <Wheel x={648} y={334} r={66} hub={33} />
  </g>
)

const Car = () => (
  <g>
    <path fill={DARK} d="M78 226 118 160c6-10 14-14 26-14h92c12 0 20 4 28 12l62 68z" />
    <path fill={SHADE} d="M100 222l32-52c3-5 7-7 13-7h38v59zM196 163h38c8 0 13 2 19 8l46 51H196z" />
    <path fill={LIGHT} d="M20 246c0-16 8-24 24-26l54-4h214c44 6 74 16 84 30 6 10 8 26 6 46-1 8-6 12-14 12H34c-9 0-14-5-14-14z" />
    <path fill={DARK} d="M20 270h22v14H20zM378 256h22l2 16h-24zM206 236h28v7h-28z" />
    <Wheel x={98} y={300} r={40} hub={21} />
    <Wheel x={322} y={300} r={40} hub={21} />
  </g>
)
const Cars = () => (
  <g>
    <g transform="translate(76 81.6) scale(.936)"><Car /></g>
    <g transform="translate(474 81.6) scale(.936)"><Car /></g>
  </g>
)

const Digger = () => (
  <g>
    {/* arm */}
    <path fill={LIGHT} d="M418 262 520 74c6-11 16-16 28-14l28 5c10 2 18 7 24 16l134 180-32 24L562 116l-76 156z" />
    <path stroke={DARK} strokeWidth="11" fill="none" d="M470 250 536 128" />
    <path fill={LIGHT} d="M712 226l40 18-22 98-40-8z" />
    <circle cx="560" cy="88" r="10" fill={DARK} />
    <circle cx="718" cy="262" r="10" fill={DARK} />
    <path fill={DARK} d="M676 318l74 18c6 28-4 50-28 64h-96l10-20c30-4 42-24 40-62z" />
    {/* body and cab */}
    <path fill={LIGHT} d="M168 206c0-12 6-18 18-18h150v-60c0-10 6-16 16-16h70c10 0 16 4 20 13l34 85v92H190c-14 0-22-8-22-22z" />
    <path fill={SHADE} d="M168 262h308v40H190c-14 0-22-8-22-22z" />
    <path fill={DARK} d="M352 128h66l30 76h-96zM192 208h76v8h-76zM192 224h76v8h-76z" />
    <path fill={DARK} d="M262 302h120v20H262z" />
    {/* tracks */}
    <path fill={DARK} d="M168 318h330a41 41 0 0 1 0 82H168a41 41 0 0 1 0-82z" />
    <g fill={SHADE}>
      <circle cx="170" cy="359" r="22" /><circle cx="496" cy="359" r="22" />
      <circle cx="240" cy="372" r="11" /><circle cx="291" cy="372" r="11" /><circle cx="342" cy="372" r="11" /><circle cx="393" cy="372" r="11" /><circle cx="440" cy="372" r="11" />
    </g>
  </g>
)

const loads: Record<LoadId, () => React.JSX.Element> = {
  'marfuri-generale': Goods, 'utilaje-agricole': Tractor, autovehicule: Cars, constructii: Digger,
}

export function Load({ id }: { id: LoadId }) {
  const Drawing = loads[id]
  return <Drawing />
}

/** One load on its own, standing on the bottom edge. */
export const LoadPicture = ({ id }: { id: LoadId }) => (
  <svg className="load" viewBox="60 40 860 360" aria-hidden="true">
    <Load id={id} />
  </svg>
)

/** A low trailer that leaves the picture on the right, with one load on it. */
export const Trailer = ({ id }: { id: LoadId }) => (
  <svg className="trailer" viewBox="0 40 1120 470" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
    <g key={id} className="on-deck"><Load id={id} /></g>
    <path fill={DARK} d="M64 400h846l58-96h152v30h-134l-58 96H64z" />
    <path fill={DARK} d="M66 400v30h-2L22 442V412l42-12z" />
    <path fill={LIGHT} d="M76 410h34v10H76z" />
    {[172, 276, 380].map((x) => <Wheel key={x} x={x} y={464} r={46} hub={23} />)}
    <path fill={DARK} d="M700 430h22v66h-22zM686 496h50v14h-50z" />
  </svg>
)
