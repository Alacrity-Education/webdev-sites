import React from 'react'

/** Drawings made for this site: white joinery with navy outlines and one part in the green of the logo.
 *  They illustrate a kind of product, not a model of the company. */
export type Kind =
  | 'fereastra' | 'usa-dreapta' | 'usa-arcada' | 'usa-inclinata' | 'usa-colorata'
  | 'jaluzele' | 'rulou' | 'garaj' | 'plasa' | 'glaf' | 'condens' | 'lista' | 'colt'
export type ArtProps = { kind: Kind } | { kind: 'profil'; depth: number; chambers: number }

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const R: React.FC<{ c: string; x: number; y: number; w: number; h: number; r?: number }> = ({ c, x, y, w, h, r }) => <rect className={c} height={h} rx={r} width={w} x={x} y={y} />

const Sashes: React.FC<{ handle?: boolean }> = ({ handle = true }) => (
  <>
    <R c="a-frame" h={124} w={148} x={46} y={28} />
    <R c="a-line" h={110} w={67} x={53} y={35} />
    <R c="a-line" h={110} w={67} x={120} y={35} />
    <R c="a-glass" h={92} w={49} x={62} y={44} />
    <R c="a-glass" h={92} w={49} x={129} y={44} />
    {handle && <path className="a-handle" d="M124.500 88v14" />}
  </>
)
const Door: React.FC<{ leaf?: string; children: React.ReactNode }> = ({ leaf = 'a-line', children }) => (
  <>
    <path className="a-ground" d="M28 166h184" />
    <R c="a-frame" h={150} w={88} x={76} y={16} />
    <R c={leaf} h={142} w={74} x={83} y={23} />
    {children}
    <path className="a-handle" d="M150 92v18" />
  </>
)

const DRAWINGS: Record<Kind, React.ReactNode> = {
  fereastra: <Sashes />,
  'usa-dreapta': (
    <Door>
      <R c="a-glass" h={64} w={46} x={94} y={35} />
      <R c="a-panel" h={42} w={46} x={94} y={111} />
    </Door>
  ),
  'usa-arcada': (
    <Door>
      <path className="a-glass" d="M94 99V58a23 23 0 0 1 46 0v41z" />
      <path className="a-panel" d="M94 153v-42h46v42z" />
    </Door>
  ),
  'usa-inclinata': (
    <Door>
      <path className="a-glass" d="M94 35h46v28L94 90z" />
      <path className="a-panel" d="M94 102l46-27v78H94z" />
    </Door>
  ),
  'usa-colorata': (
    <Door leaf="a-green">
      <R c="a-glass" h={118} w={26} x={102} y={35} />
      <path className="a-frost" d="M102 59l26-20M102 81l26-20M102 103l26-20M102 125l26-20M102 147l26-20" />
    </Door>
  ),
  jaluzele: (
    <>
      <R c="a-glass" h={118} w={150} x={45} y={36} />
      {range(7).map((i) => (
        <R c={i % 2 ? 'a-green' : 'a-frame'} h={118} key={i} w={15} x={42 + i * 19} y={34} />
      ))}
      <R c="a-navy" h={10} r={2} w={168} x={36} y={24} />
      <path className="a-thin" d="M194 34v78" />
      <circle className="a-navy" cx="194" cy="116" r="4" />
    </>
  ),
  rulou: (
    <>
      <Sashes />
      {range(5).map((i) => (
        <R c="a-green" h={12} key={i} w={136} x={52} y={40 + i * 12} />
      ))}
      <R c="a-frame" h={124} w={8} x={44} y={34} />
      <R c="a-frame" h={124} w={8} x={188} y={34} />
      <R c="a-navy" h={24} r={2} w={164} x={38} y={16} />
    </>
  ),
  garaj: (
    <>
      <path className="a-ground" d="M14 164h212" />
      <path className="a-frame" d="M30 164V62L120 18l90 44v102z" />
      {range(4).map((r) => (
        <React.Fragment key={r}>
          <R c="a-green" h={24} w={128} x={56} y={68 + r * 24} />
          {range(4).map((c) => (
            <R c="a-inset" h={12} key={c} w={22} x={63 + c * 31} y={74 + r * 24} />
          ))}
        </React.Fragment>
      ))}
    </>
  ),
  plasa: (
    <>
      <Sashes handle={false} />
      <R c="a-frame" h={116} w={72} x={118} y={32} />
      <R c="a-mesh-bg" h={102} w={58} x={125} y={39} />
      <path className="a-mesh" d={range(9).map((i) => `M${130.800 + i * 5.800} 39v102`).join('') + range(17).map((i) => `M125 ${44.700 + i * 5.700}h58`).join('')} />
      <path className="a-handle" d="M121.500 86v12" />
    </>
  ),
  glaf: (
    <>
      <R c="a-frame" h={92} w={148} x={46} y={16} />
      <R c="a-glass" h={68} w={56} x={56} y={26} />
      <R c="a-glass" h={68} w={56} x={128} y={26} />
      <path className="a-green" d="M46 108h148l26 34H20z" />
      <path className="a-navy" d="M20 142h200v12H20z" />
    </>
  ),
  condens: (
    <>
      <Sashes />
      {[[70, 128, 4], [80, 118, 3], [90, 128, 5], [102, 122, 3.5], [74, 104, 2.5], [97, 106, 2.5], [138, 126, 5], [150, 118, 3], [161, 129, 4], [171, 121, 3], [144, 104, 2.5], [166, 102, 2.5]].map(([x, y, r]) => (
        <path className="a-drop" d={`M${x} ${y! - r! * 2.200}c${r! * 0.6} ${r! * 1} ${r} ${r! * 1.500} ${r} ${r! * 2.200}a${r} ${r} 0 0 1 ${-2 * r!} 0c0 ${-r! * 0.7} ${r! * 0.4} ${-r! * 1.200} ${r} ${-r! * 2.200}z`} key={`${x}-${y}`} />
      ))}
    </>
  ),
  lista: (
    <>
      <R c="a-frame" h={144} r={3} w={112} x={64} y={18} />
      {range(4).map((i) => (
        <React.Fragment key={i}>
          <R c="a-green" h={16} r={2} w={16} x={78} y={36 + i * 29} />
          <path className="a-tick" d={`M${81.500} ${44 + i * 29}l3.500 4 6-8`} />
          <path className="a-thin" d={`M104 ${44 + i * 29}h${i % 2 ? 44 : 58}`} />
        </React.Fragment>
      ))}
    </>
  ),
  colt: (
    <>
      <path className="a-frame" d="M60 28h40v84h84v40H60z" />
      <path className="a-line" d="M70 28v114h114M90 28v94h94M60 152l40-40" />
      <path className="a-glass" d="M100 28h84v84h-84z" />
      <path className="a-seal" d="M100 28v84h84" />
    </>
  ),
}

/** Cross-section of a frame profile, reduced to what the figures say: its depth, to scale, and the number of chambers across it. */
const Profile: React.FC<{ depth: number; chambers: number; left?: boolean }> = ({ depth, chambers, left }) => {
  const w = depth * 2.100
  const x = left ? 2 : (200 - w) / 2
  const cell = (w - 6 - (chambers - 1) * 3) / chambers
  return (
    <>
      <path className="a-frame" d={`M${x} 144V34q0-6 6-6h${w * 0.24}v46h${w * 0.76 - 12}q6 0 6 6v64z`} />
      <R c="a-cell" h={34} r={2} w={w * 0.24 - 4} x={x + 5} y={36} />
      {range(chambers).map((i) => (
        <R c="a-cell" h={60} key={i} r={2} w={cell} x={x + 3 + i * (cell + 3)} y={80} />
      ))}
      <path className="a-seal" d={`M${x + w * 0.24 + 9} 31v14`} />
      <path className="a-dim" d={`M${x} 162h${w}M${x} 155v14M${x + w} 155v14`} />
    </>
  )
}

export const Art: React.FC<ArtProps & { bare?: boolean }> = (p) => (
  <svg aria-hidden="true" className={p.bare ? 'art art-bare' : 'art'} viewBox={p.kind === 'profil' ? '0 14 200 164' : '0 0 240 180'}>
    {p.kind === 'profil' ? <Profile chambers={p.chambers} depth={p.depth} left={p.bare} /> : DRAWINGS[p.kind]}
  </svg>
)

/** The window of the logo, an arch over two sashes, drawn large with hills behind it. */
export const View: React.FC = () => (
  <svg aria-hidden="true" className="view" preserveAspectRatio="xMidYMid meet" viewBox="0 0 720 640">
    <clipPath id="geam">
      <path d="M216 214a145 145 0 0 1 288 0zM226 262h108v244H226zM386 262h108v244H386z" />
    </clipPath>
    <path className="v-frame" d="M186 536V228a174 174 0 0 1 348 0v308z" />
    <g clipPath="url(#geam)">
      <path className="v-sky" d="M180 40h360v500H180z" />
      <circle className="v-sun" cx="432" cy="150" r="30" />
      <path className="v-far" d="M180 360l64-58 30 22 56-44 40 34 44-40 62 52 64 40v160H180z" />
      <path className="v-mid" d="M180 380c50-46 96-44 150-10s110 30 210-34v200H180z" />
      <path className="v-near" d="M180 440c80-50 150-36 210-8s100 20 150-10v120H180z" />
      <path className="v-front" d="M180 492c70-26 140-20 200-4s110 10 160-8v60H180z" />
    </g>
    <path className="v-line" d="M216 214a145 145 0 0 1 288 0zM208 244h144v280H208zM368 244h144v280H368zM226 262h108v244H226zM386 262h108v244H386zM186 228h348" />
    <path className="v-handle" d="M360 366v44" />
    <path className="v-sill" d="M150 536h420v26H150z" />
    <path className="v-leaf" d="M470 486c-26-18-34-46-24-74 22 16 32 42 24 74zM474 486c-6-34 4-62 28-82 14 28 4 58-28 82zM478 488c12-26 32-38 58-36-6 24-28 38-58 36z" />
    <path className="v-pot" d="M444 484h64l-8 52h-48z" />
  </svg>
)
