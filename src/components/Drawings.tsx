/** Our own flat drawings. Everything stands on one thick line: the road, or the shelf of the shop. */
const C = { petrol: 'var(--petrol)', cab: 'var(--cab)', ink: 'var(--ink)', pale: '#fff', mid: 'var(--mid)' }

const Wheel = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={C.ink} />
    <circle cx={x} cy={y} r={r * 0.52} fill={C.mid} />
    <circle cx={x} cy={y} r={r * 0.18} fill={C.ink} />
  </>
)

/** Cab in a 250 x 400 box, facing right, wheels on the bottom edge. */
const CabShape = () => (
  <>
    <path d="M10 88V34q0-14 14-14h84q44 2 78 68z" fill={C.cab} />
    <path d="M10 96h188q14 0 17 14l19 104v118H10z" fill={C.cab} />
    <path d="M104 128h86q6 0 7 6l13 70h-106z" fill={C.pale} />
    <path d="M96 128v190M96 222h122" stroke={C.ink} strokeOpacity=".35" strokeWidth="3" fill="none" />
    <path d="M108 240h26" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
    <path d="M216 122h16v52h-9z" fill={C.ink} />
    <path d="M212 262h22v24h-22z" fill={C.pale} />
    <path d="M10 318h232v34q0 8-8 8H10z" fill={C.ink} />
    <path d="M112 330a50 50 0 0 1 100 0z" fill={C.ink} />
    <Wheel x={162} y={362} r={38} />
  </>
)

export const Cab = () => (
  <svg className="rig-cab" viewBox="0 0 250 400" aria-hidden="true"><CabShape /></svg>
)
export const Axles = ({ n, className }: { n: number; className: string }) => (
  <svg className={className} viewBox={`0 0 ${n * 84 - 8} 76`} aria-hidden="true">
    {Array.from({ length: n }, (_, i) => <Wheel key={i} x={38 + i * 84} y={38} r={38} />)}
  </svg>
)

/** The two volumes the company offers. The mega trailer has a lower floor. */
export const Truck = ({ mega }: { mega?: boolean }) => {
  const r = mega ? 13 : 16
  const floor = mega ? 138 : 128
  return (
    <svg viewBox="0 0 620 168" aria-hidden="true">
      <path d={`M8 ${floor}h486v10H8z`} fill={C.ink} />
      <rect x="4" y="8" width="494" height={floor - 6} rx="3" fill={C.petrol} />
      {[70, 118, 166].map((x) => <Wheel key={x} x={x} y={168 - r} r={r} />)}
      <Wheel x={452} y={168 - r} r={r} />
      <g transform="translate(504 0) scale(.42)"><CabShape /></g>
    </svg>
  )
}

export const Cargo = () => (
  <svg viewBox="0 0 520 170" aria-hidden="true">
    <g fill={C.petrol}><rect x="6" y="50" width="132" height="106" /><rect x="300" y="92" width="96" height="64" /></g>
    <g fill={C.cab}><rect x="152" y="84" width="134" height="72" /><rect x="410" y="28" width="104" height="128" /></g>
    <g fill={C.mid}><rect x="176" y="24" width="86" height="60" /><rect x="314" y="46" width="68" height="46" /></g>
    <g stroke={C.pale} strokeWidth="5" fill="none"><path d="M72 50v106M219 84v72M6 84h132M410 70h104M462 28v128" /></g>
    <path d="M6 156h132v14h-14v-6H79v6H65v-6H20v6H6zM152 156h134v14h-14v-6h-46v6h-14v-6h-46v6h-14zM300 156h96v14h-12v-6h-30v6h-12v-6h-30v6h-12zM410 156h104v14h-12v-6h-34v6h-12v-6h-34v6h-12z" fill={C.ink} />
  </svg>
)

export const Parts = () => (
  <svg viewBox="0 0 520 170" aria-hidden="true">
    {/* brake disc */}
    <circle cx="78" cy="94" r="76" fill={C.petrol} />
    <circle cx="78" cy="94" r="42" fill={C.mid} />
    <circle cx="78" cy="94" r="16" fill={C.ink} />
    {Array.from({ length: 5 }, (_, i) => {
      const a = (i * 72 - 90) * (Math.PI / 180)
      return <circle key={i} cx={(78 + 29 * Math.cos(a)).toFixed(1)} cy={(94 + 29 * Math.sin(a)).toFixed(1)} r="5" fill={C.ink} />
    })}
    {/* oil filter */}
    <path d="M176 62q0-10 10-10h76q10 0 10 10v98q0 10-10 10h-76q-10 0-10-10z" fill={C.cab} />
    <path d="M182 36h84v16h-84z" fill={C.ink} />
    <path d="M194 74v74M212 74v74M230 74v74M248 74v74" stroke={C.pale} strokeWidth="5" strokeLinecap="round" />
    {/* spring */}
    <path d="M300 26h76M300 164h76" stroke={C.ink} strokeWidth="12" strokeLinecap="round" />
    <path d="M306 42l64 16-64 16 64 16-64 16 64 16-64 16 64 14" stroke={C.petrol} strokeWidth="11" strokeLinejoin="round" strokeLinecap="round" fill="none" />
    {/* spark plug */}
    <path d="M432 6h16v18h-16z" fill={C.ink} />
    <path d="M427 24h26l5 58h-36z" fill={C.mid} />
    <path d="M410 82h60v28h-60z" fill={C.cab} />
    <path d="M420 110h40v44h-40z" fill={C.petrol} />
    <path d="M420 120h40M420 131h40M420 142h40" stroke={C.pale} strokeWidth="3" />
    <path d="M436 154h8v8h-8zM456 154h7v16h-27v-5h20z" fill={C.ink} />
  </svg>
)
