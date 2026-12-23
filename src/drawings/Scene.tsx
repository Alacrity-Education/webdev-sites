import Link from 'next/link'
import React from 'react'
import { C, HexPattern, RoofWindow, TilePattern } from './patterns'

/** First screen: a house and a hall on one ground line. Every product is named where it sits on the building.
 *  Wide screens print the names over the drawing, at the end of the lines; narrow ones list them under it.
 *  `x` and `y` are the lower left corner of a name, in the units of its drawing. */
type Label = { name: string; href: string; x: number; y: number }

const HOUSE: Label[] = [
  { name: 'Șindrilă bituminoasă', href: '/produse/sindrila-bituminoasa', x: 2, y: 172 },
  { name: 'Țiglă metalică', href: '/produse/tigla-metalica', x: 184, y: 66 },
  { name: 'Ferestre de mansardă', href: '/produse/ferestre-de-mansarda', x: 356, y: 24 },
  { name: 'Tinichigerie', href: '/produse/tinichigerie', x: 590, y: 66 },
  { name: 'Jgheaburi și burlane', href: '/produse/jgheaburi-si-burlane', x: 690, y: 196 },
]
const HALL: Label[] = [{ name: 'Hale: tablă cutată și panouri sandwich', href: '/produse/hale', x: 92, y: 126 }]

const W = { house: 860, hall: 580 }
const H = 440

const Labels: React.FC<{ items: Label[]; width: number }> = ({ items, width }) => (
  <ul className="scene-labels">
    {items.map((l) => (
      <li key={l.href} style={{ left: `${(l.x / width) * 100}%`, bottom: `${((H - l.y) / H) * 100}%` }}>
        <Link href={l.href}>{l.name}</Link>
      </li>
    ))}
  </ul>
)

/** Leader line from a name down to a dot on the building. */
const Lead: React.FC<{ d: string; x: number; y: number }> = ({ d, x, y }) => (
  <g className="scene-lead">
    <path d={d} fill="none" stroke={C.sky} strokeWidth={4.5} />
    <path d={d} fill="none" stroke={C.ink} strokeWidth={1.5} />
    <circle cx={x} cy={y} fill="#fff" r={5} stroke={C.ink} strokeWidth={2} />
  </g>
)

const House = () => (
  <svg aria-hidden="true" preserveAspectRatio="xMidYMax slice" viewBox={`0 0 ${W.house} ${H}`}>
    <defs>
      <TilePattern id="scene-tile" s={0.8} />
      <HexPattern id="scene-hex" s={0.72} />
    </defs>
    {/* annex with shingles */}
    <path d="M36 356h176v84H36z" fill="#eef2ef" />
    <path d="M60 384h92v56H60z" fill={C.zinc} />
    <path d="M60 398h92M60 412h92M60 426h92" stroke={C.steel} strokeWidth={2} />
    <path d="M58 262h170v98H14z" fill="url(#scene-hex)" />
    <path d="M14 357h200v7H14z" fill={C.deep} />
    {/* chimney */}
    <path d="M556 108h44v80h-44z" fill={C.steel} />
    <path d="M548 98h60v13h-60z" fill={C.zinc} />
    {/* house */}
    <path d="M204 290h440v150H204z" fill={C.wall} />
    <path d="M268 142h312l104 150H164z" fill="url(#scene-tile)" />
    <path d="M264 136h320v9H264z" fill={C.deep} />
    <path d="M550 176h56v14h-56z" fill={C.zinc} />
    <path d="M544 188h68l4 7h-76z" fill={C.steel} />
    <RoofWindow f={6} h={68} w={52} x={344} y={182} />
    <RoofWindow f={6} h={68} w={52} x={432} y={182} />
    {/* walls */}
    <path d="M272 338h68v58h-68zM366 338h68v58h-68z" fill={C.zinc} />
    <path d="M277 343h27v48h-27zM308 343h27v48h-27zM371 343h27v48h-27zM402 343h27v48h-27z" fill="#e9efec" />
    <path d="M490 334h54v106h-54z" fill={C.green} />
    <circle cx={536} cy={390} fill={C.yellow} r={3} />
    {/* gutter and downpipe */}
    <path d="M622 304v12l-6 10v114" fill="none" stroke={C.steel} strokeWidth={9} />
    <path d="M611 352h11M611 404h11" stroke={C.ink} strokeWidth={3} />
    <path d="M156 290h536v4a10 10 0 0 1-10 10H166a10 10 0 0 1-10-10z" fill={C.steel} />
    <path d="M156 290h536v3H156z" fill={C.zinc} />
    <Lead d="M84 178v118" x={84} y={300} />
    <Lead d="M274 72v126" x={274} y={202} />
    <Lead d="M370 30v174" x={370} y={208} />
    <Lead d="M640 72v112h-28" x={608} y={184} />
    <Lead d="M740 202v95h-50" x={686} y={297} />
  </svg>
)

const ribs = (from: number, to: number, step: number, y1: number, y2: number) => {
  let d = ''
  for (let x = from; x <= to; x += step) d += `M${x} ${y1}V${y2}`
  return d
}

const Hall = () => (
  <svg aria-hidden="true" preserveAspectRatio="xMidYMax slice" viewBox={`0 0 ${W.hall} ${H}`}>
    <path d="M40 262h504v178H40z" fill={C.zinc} />
    <path d={ribs(50, 540, 14, 262, 440)} stroke="#a3b2ad" strokeWidth={4} />
    <path d="M40 420h504v20H40z" fill={C.steel} />
    {/* roof with translucent strips and smoke hatches */}
    <path d="M74 208h436l54 56H20z" fill={C.mid} />
    <path d="M20 262h544v10H20z" fill={C.deep} />
    <path d="M168 208h26l-7 54h-34zM280 208h24l4 54h-32zM390 208h26l15 54h-34z" fill={C.yellow} />
    <path d="M222 196h36v12h-36zM330 196h36v12h-36z" fill={C.steel} />
    <path d="M220 192l38-11v7l-36 10zM328 192l38-11v7l-36 10z" fill={C.deep} />
    {/* openings */}
    <path d="M86 322h120v118H86z" fill={C.green} />
    <path d="M86 345h120M86 369h120M86 393h120M86 417h120" stroke={C.deep} strokeWidth={2.5} />
    <path d="M262 316h232v34H262z" fill="#e9efec" />
    <path d="M320 316v34M378 316v34M436 316v34" stroke={C.steel} strokeWidth={4} />
    <Lead d="M120 132v98" x={120} y={234} />
  </svg>
)

export const Scene: React.FC = () => (
  <div className="scene">
    <div className="wrap scene-row">
      <div className="scene-part scene-house">
        <House />
        <Labels items={HOUSE} width={W.house} />
      </div>
      <div className="scene-part scene-hall">
        <Hall />
        <Labels items={HALL} width={W.hall} />
      </div>
    </div>
  </div>
)
