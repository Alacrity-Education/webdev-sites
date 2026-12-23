import Link from 'next/link'
import React from 'react'
import { ROUTES } from '@/routes'
import type { CatalogKey, Lang, T } from '@/types'

/*
 * Front views of six pieces, all at one scale: one unit is one unit of the published dimensions.
 * Shapes follow the photos of the same products. Pine silhouettes; inner lines take the wall colour.
 */
type Piece = { name: T; size: string; to: CatalogKey; hash?: string; w: number; h: number; from: 's' | 'm' | 'l'; art: React.ReactNode }

/** A turned leg: square block at the top, rings and a tapering foot. */
const leg = (x: number, y: number, w: number, h: number) => {
  const c = x + w / 2
  const at = (t: number) => y + h * t
  const half = (f: number) => (w / 2) * f
  const pts: [number, number][] = [[0, 1], [0.27, 1], [0.28, 1], [0.3, 0.5], [0.34, 0.95], [0.38, 0.55], [0.42, 0.9], [0.62, 0.78], [0.76, 0.42], [0.8, 0.85], [0.84, 0.5], [0.93, 0.62], [1, 0.4]]
  const side = (d: 1 | -1) => pts.map(([t, f]) => [c + d * half(f), at(t)] as const)
  // Corners stay square on the block; below it the curve passes through the midpoints.
  const run = (p: (readonly [number, number])[]) => p.map(([px, py], i) => (i && i < p.length - 1 ? `Q${px} ${py} ${(px + p[i + 1]![0]) / 2} ${(py + p[i + 1]![1]) / 2}` : `L${px} ${py}`)).join('')
  return `M${c} ${y}${run(side(-1))}${run(side(1).reverse())}Z`
}
/** A rail with hollows for bottles along its top edge. */
const rail = (x: number, y: number, w: number, n: number) => {
  const step = w / n
  return `M${x} ${y + 62}V${y}${Array.from({ length: n }, () => `h${step * 0.16}a${step * 0.34} ${step * 0.34} 0 0 0 ${step * 0.68} 0h${step * 0.16}`).join('')}V${y + 62}Z`
}
/** The board with wavy edges, from the firm's fence and balcony pieces. */
export const wavyBoard = (x: number, y: number, w: number, h: number) => {
  const a = w * 0.13
  const n = 5
  const s = (h - 60) / n
  const down = Array.from({ length: n }, (_, i) => `q${i % 2 ? a : -a} ${s / 2} 0 ${s}`).join('')
  const up = Array.from({ length: n }, (_, i) => `q${i % 2 ? a : -a} ${-s / 2} 0 ${-s}`).join('')
  return `M${x + w - 22} ${y}L${x + w} ${y + 30}v30${down}H${x}${up}v-30L${x + 22} ${y}Z`
}
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`

/** Height of each shelf and how far its underside or top shows. */
const SHELVES: [number, number][] = [[60, 80], [455, 50], [850, -30], [1245, -65], [1610, -95]]

const PIECES: Piece[] = [
  {
    name: { ro: 'Raft cu 5 polițe', en: '5-shelf unit' }, size: 'L 800, H 1700', to: 'other', hash: 'rafturi', w: 800, h: 1700, from: 's',
    art: (
      <>
        {/* Seen from the middle: the slats show from above on the low shelves, from below on the high ones. */}
        <path className="back" d={box(130, 40, 44, 1560) + box(626, 40, 44, 1560)} />
        <path className="back" d={SHELVES.map(([y, d]) => `M62 ${d < 0 ? y : y + 46}H738L670 ${d < 0 ? y + d : y + 46 + d}H130Z`).join('')} />
        <path d={SHELVES.map(([y]) => box(40, y, 720, 46)).join('')} />
        <path d={box(0, 0, 62, 1700) + box(738, 0, 62, 1700)} />
        <path className="cut" d={SHELVES.map(([y]) => `M62 ${y}v46M738 ${y}v46`).join('')} />
      </>
    ),
  },
  {
    name: { ro: 'Alexbank', en: 'Alexbank' }, size: 'L 1250, H 800', to: 'tables', w: 1250, h: 800, from: 'm',
    art: (
      <>
        <path d="M70 110Q625-105 1180 110V330H70ZM150 135H345V270H150ZM415 95H565V270H415ZM685 95H835V270H685ZM905 135H1100V270H905Z" fillRule="evenodd" />
        <path d={box(0, 215, 84, 585) + box(1166, 215, 84, 585)} />
        <path d={box(84, 430, 1082, 60) + box(84, 505, 1082, 80)} />
        <path className="cut" d="M0 285H84M1166 285h84M84 330V585M1166 330V585" />
      </>
    ),
  },
  {
    name: { ro: 'Șemineu mic', en: 'Small fireplace' }, size: 'L 1430, H 1170', to: 'fireplaces', w: 1430, h: 1170, from: 's',
    art: (
      <>
        <path d="M20 0H1410Q1430 0 1430 25V45Q1430 70 1410 70H20Q0 70 0 45V25Q0 0 20 0Z" />
        <path d="M60 84H1370V1170H1130V690A415 415 0 0 0 300 690V1170H60Z" />
        <path className="cut" d="M300 84V690M1130 84V690M300 275H1130M60 300H300M1130 300H1370M60 1010H300M1130 1010H1370" />
        <path className="cut" d={leg(120, 320, 120, 680) + leg(1190, 320, 120, 680)} />
      </>
    ),
  },
  {
    name: { ro: 'Masă', en: 'Table' }, size: 'L 1100, H 700', to: 'tables', w: 1100, h: 700, from: 'l',
    art: (
      <>
        <path d="M12 0H1088L1100 20 1080 42H20L0 20Z" />
        <path d={box(60, 52, 980, 120)} />
        <path d={leg(50, 52, 100, 648) + leg(950, 52, 100, 648)} />
        <path className="cut" d="M150 52V172M950 52V172" />
      </>
    ),
  },
  {
    name: { ro: 'Raft pentru sticle', en: 'Bottle rack' }, size: 'L 750, H 1200', to: 'other', hash: 'rafturi', w: 750, h: 1200, from: 'm',
    art: (
      <>
        <path d={Array.from({ length: 8 }, (_, i) => rail(50, 40 + i * 145, 650, 7)).join('')} />
        <path d={box(0, 0, 56, 1200) + box(694, 0, 56, 1200)} />
        <path className="cut" d="M56 0V1200M694 0V1200" />
      </>
    ),
  },
  {
    name: { ro: 'Elemente de gard', en: 'Fence pieces' }, size: 'L 950', to: 'other', hash: 'garduri', w: 540, h: 950, from: 'l',
    art: <path d={`${wavyBoard(0, 0, 110, 950)}M230 950V40Q230 0 275 0T320 40V950ZM440 950V50A50 50 0 0 1 540 50V950Z`} />,
  },
]

export const Lineup: React.FC<{ lang: Lang; caption: string }> = ({ lang, caption }) => (
  <figure className="lineup">
    <ul>
      {PIECES.map((p) => (
        <li data-from={p.from} key={p.name.ro} style={{ '--w': p.w } as React.CSSProperties}>
          <Link href={ROUTES[p.to][lang] + (p.hash ? `#${p.hash}` : '')}>
            <svg aria-hidden="true" viewBox={`0 0 ${p.w} ${p.h}`}>
              {p.art}
            </svg>
            <span className="lineup-label">
              <strong>{p.name[lang]}</strong> <span>{p.size}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
    <figcaption>{caption}</figcaption>
  </figure>
)
