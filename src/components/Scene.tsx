import React from 'react'
import { DrillHead } from './DrillHead'

/* The first screen: a cross-section of the ground, with a directional bore passing under what the company
   drills under. A sketch, not to scale. Every object stands on y = 0; `at` places it on the surface. */
type At = { x: number; y: number; s: number }
const at = ({ x, y, s }: At) => `translate(${x} ${y}) scale(${s})`

const Rig: React.FC<At> = (p) => (
  <g transform={at(p)}>
    <path className="ink" d="M36-66 44-78 170-12 164 0h-12z" />
    <path className="rods" d="m52-68 100 53M46-60 146-7" />
    <path className="red" d="M2-50h44v34H2z" />
    <path className="ink" d="M8-60h6v10H8zM46-72h34v5H46zM49-67h3v51h-3zM76-46h3v30h-3z" />
    <path className="red" d="M46-30h40v14H46z" />
    <rect className="ink" height="18" rx="9" width="88" x="0" y="-18" />
    <path className="hub" d="M10-9h.01M27-9h.01M44-9h.01M61-9h.01M78-9h.01" />
  </g>
)

const windows = [0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => `M${11 + c * 25}-${108 - r * 25}h13v14h-13z`)).join('')
const Building: React.FC<At> = (p) => (
  <g transform={at(p)}>
    <path className="mid" d="M0 0v-118l4-6h104l4 6V0z" />
    <path className="glass" d={windows} />
  </g>
)

const Road: React.FC<At> = (p) => (
  <g transform={at(p)}>
    <path className="mid" d="M36-14c0-10 6-14 16-15l12-14c2-2 4-3 7-3h26c4 0 6 1 9 4l11 13 13 3c6 1 8 5 8 12v2h-8a10 10 0 0 0-20 0H68a10 10 0 0 0-20 0H36z" />
    <path className="glass" d="M62-30 71-39h10v9zM86-39h10l8 9H86z" />
    <circle className="ink" cx="58" cy="-9" r="7" />
    <circle className="ink" cx="120" cy="-9" r="7" />
    <path className="slab" d="M0-2h170l8 9H-8z" />
  </g>
)

const Rail: React.FC<At> = (p) => (
  <g transform={at(p)}>
    <path className="mid" d="M4-66c0-4 3-7 7-7h122c16 0 27 22 27 40v14H4z" />
    <path className="glass" d="M16-62h20v17H16zM44-62h20v17H44zM72-62h20v17H72zM100-62h20v17h-20zM128-62h8c7 3 11 10 13 17h-21z" />
    <path className="ink" d="M12-19h34v8H12zM112-19h34v8h-34z" />
    <path className="wheels" d="M20-11h.01M38-11h.01M120-11h.01M138-11h.01" />
    <path className="slab" d="M-2-5h168v3H-2zM-2-2h168l10 9H-12z" />
  </g>
)

const River: React.FC<At> = (p) => (
  <g transform={at(p)}>
    <path className="sky" d="M0-1h130L112 26c-4 6-8 8-14 8H32c-6 0-10-2-14-8z" />
    <path className="water" d="M5 7h120l-13 19c-4 6-8 8-14 8H32c-6 0-10-2-14-8z" />
    <path className="wave" d="M28 16q6-5 12 0t12 0 12 0M66 24q6-5 12 0t12 0 12 0" />
  </g>
)

const LABEL = 'Desen: un foraj dirijat trece pe sub clădiri, un drum, o cale ferată și un râu'

export const Scene: React.FC = () => (
  <div className="scene">
    <svg aria-label={LABEL} className="scene-wide" role="img" viewBox="0 0 1200 300">
      <clipPath id="under-wide">
        <path d="M0 150h1200v200H0z" />
      </clipPath>
      <path className="ground" d="M-3000 150h7200v400h-7200z" />
      <Building s={1} x={296} y={150} />
      <Road s={0.95} x={476} y={150} />
      <Rail s={0.95} x={706} y={150} />
      <River s={1} x={930} y={150} />
      <Rig s={0.95} x={45} y={150} />
      <path className="plan" d="M1106 185 1150 148" />
      <g clipPath="url(#under-wide)">
        <path className="bore" d="M181 141C271 190 330 268 450 268H900C990 268 1030 246 1066 217" />
      </g>
      <DrillHead transform="translate(1118 174) rotate(-39.500) scale(1.150)" />
      <g className="labels">
        <text x="352" y="196">Clădiri</text>
        <text x="557" y="196">Drumuri naționale</text>
        <text x="784" y="196">Căi ferate</text>
        <text x="995" y="212">Râuri</text>
      </g>
    </svg>
    <svg aria-label={LABEL} className="scene-narrow" role="img" viewBox="0 0 390 200">
      <clipPath id="under-narrow">
        <path d="M0 84h390v200H0z" />
      </clipPath>
      <path className="ground" d="M-1000 84h2400v300H-1000z" />
      <Building s={0.44} x={122} y={84} />
      <Road s={0.36} x={187} y={84} />
      <Rail s={0.36} x={257} y={84} />
      <River s={0.42} x={326} y={84} />
      <Rig s={0.42} x={6} y={84} />
      <g clipPath="url(#under-narrow)">
        <path className="bore" d="M66 78C104 98 112 160 196 160H290C320 160 332 154 344 146" />
      </g>
      <DrillHead transform="translate(374 124) rotate(-36) scale(.62)" />
      <g className="labels">
        <text x="149" y="109">Clădiri</text>
        <text x="217" y="109">Drumuri</text>
        <text x="286" y="109">Căi ferate</text>
        <text x="353" y="118">Râuri</text>
      </g>
    </svg>
  </div>
)
