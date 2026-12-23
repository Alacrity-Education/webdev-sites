import React from 'react'

/** Flat drawings in the logo's grey and orange. Every measurement in them is one the company publishes. */

/** The pump trailer of the logo, 165 × 68 units; its outlet is at (165, 57). */
const TRAILER =
  'M3.5 43H33V40H35.4V6Q35.4 0 41 0H110Q116 0 116 7V13H159V16L145.7 52H165V62H120L116 56H87.4A16.5 17 0 1 0 54.6 56H27.5L3.5 44.5ZM116 22.5V34H121.7L118 22.5ZM71 38a14 15 0 1 0 .01 0Z'
const Trailer: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => (
  <path className="d-grey" d={TRAILER} fillRule="evenodd" transform={`translate(${x} ${y}) scale(${scale})`} />
)

const Svg: React.FC<{ label: string; box: string; children: React.ReactNode }> = ({ label, box, children }) => (
  <svg aria-label={label} className="drawing" role="img" viewBox={box}>
    {children}
  </svg>
)

const Pump = () => (
  <Svg box="0 0 600 400" label="Desen: pompă staționară pe remorcă, din care pornește conducta de beton spre etajele unei clădiri">
    <path className="d-mid" d="M452 40h148v18H470v68h130v18H470v68h130v18H470v68h130v18H452z" />
    <path className="d-ground" d="M0 316h600v84H0z" />
    <Trailer scale={2} x={18} y={180} />
    <path className="d-pipe" d="M346 294h50q26 0 26 -26V52q0-26 26-26h152" />
  </Svg>
)

/** Distances to scale, 8 units to the metre: the outlet is at x = 168 and the ground at y = 350. */
const Reach = () => (
  <Svg
    box="0 0 1000 400"
    label="Desen la scară: de la pompa P 715, betonul ajunge la 30-40 m pe verticală și la 80-100 m pe orizontală"
  >
    <path className="d-mid" d={`M262 30h150v320h-12V38H274v312h-12z${Array.from({ length: 12 }, (_, i) => `M262 ${54 + i * 24}h150v5H262z`).join('')}`} />
    <path className="d-ground" d="M-3000 350h7000v50H-3000z" />
    <Trailer scale={0.9} x={19} y={289} />
    <path className="d-line" d="M166 341h642" />
    <path className="d-line d-dash" d="M808 341h160" />
    <path className="d-line" d="M224 341q22 0 22 -22V110" />
    <path className="d-line d-dash" d="M246 110V30" />
    <path className="d-tick" d="M232 110h-14M232 30h-14" />
    <path className="d-tick d-tick-ground" d="M808 352v14M968 352v14" />
    <g className="d-text">
      <text textAnchor="middle" x="808" y="388">80 m</text>
      <text textAnchor="end" x="994" y="388">100 m</text>
      <text textAnchor="end" x="208" y="118">30 m</text>
      <text textAnchor="end" x="208" y="38">40 m</text>
    </g>
  </Svg>
)

const Vibrator = () => (
  <Svg box="0 0 600 400" label="Desen: vibrator de beton imersibil, cu motor de 2300 W, lance de 4 m și cap cu diametrul de 38 mm, introdus în betonul proaspăt">
    <path className="d-mid" d="M0 236h600v164H0z" />
    <path className="d-ground" d="M0 372h600v28H0z" />
    <g className="d-wave" transform="translate(-40)">
      <path d="M383 268a62 62 0 0 0 0 84M457 268a62 62 0 0 1 0 84M359 254a90 90 0 0 0 0 112M481 254a90 90 0 0 1 0 112" />
    </g>
    <path className="d-grey" d="M46 118q0-12 12-12h112q12 0 12 12v74q0 12-12 12H58q-12 0-12-12zM74 106V84q0-12 12-12h56q12 0 12 12v22h-14V86H88v20zM58 204h20v14H58zM150 204h20v14h-20z" />
    <path className="d-hose" d="M182 156h50q148 0 148 100" />
    <rect className="d-orange" height="96" rx="12" width="26" x="367" y="252" />
    <g className="d-text">
      <text x="46" y="50">2300 W</text>
      <text x="290" y="130">4 m</text>
      <text x="476" y="321">38 mm</text>
    </g>
  </Svg>
)

/** The largest and the smallest published diameters, to the same scale: 450 mm and 30 mm. */
const Core = () => (
  <Svg box="0 0 600 400" label="Desen la scară: cel mai mare diametru de carotare, 450 mm, lângă cel mai mic, 30 mm">
    <path className="d-mid" d="M0 0h600v400H0z" />
    <circle className="d-hole" cx="220" cy="200" r="150" />
    <circle className="d-ring" cx="220" cy="200" pathLength="24" r="158" />
    <circle className="d-hole" cx="482" cy="200" r="10" />
    <circle className="d-ring d-ring-small" cx="482" cy="200" r="12" />
    <g className="d-text">
      <text textAnchor="middle" x="220" y="210">450 mm</text>
      <text textAnchor="middle" x="482" y="258">30 mm</text>
    </g>
  </Svg>
)

const DRAWINGS: Record<string, React.FC> = { pump: Pump, reach: Reach, vibrator: Vibrator, core: Core }

export const Drawing: React.FC<{ name: string }> = ({ name }) => {
  const D = DRAWINGS[name]
  if (!D) throw new Error(`content/pages: unknown drawing "${name}"`)
  return <D />
}
