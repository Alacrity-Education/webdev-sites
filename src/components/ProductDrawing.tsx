import React from 'react'
import type { ProductId } from '@/types'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const Frame: React.FC<{ x: number; y: number; w: number; h: number; t?: number; strong?: boolean }> = ({ x, y, w, h, t = 12, strong }) => (
  <>
    <rect className={strong ? 'd-accent' : 'd-frame'} height={h} width={w} x={x} y={y} />
    <rect className="d-glass" height={h - 2 * t} width={w - 2 * t} x={x + t} y={y + t} />
  </>
)

/** The same window or door parts as on the house, larger. The part the page is about is red. */
const PARTS: Record<ProductId, React.ReactNode> = {
  ferestre: (
    <>
      <rect className="d-accent" height="204" width="248" x="36" y="28" />
      <Frame h={184} w={112} x={46} y={38} />
      <Frame h={184} w={112} x={162} y={38} />
      <path className="d-handle" d="M152 116v30M168 116v30" />
    </>
  ),
  usi: (
    <>
      <rect className="d-frame" height="224" width="164" x="78" y="20" />
      <rect className="d-accent" height="212" width="104" x="86" y="28" />
      <rect className="d-glass" height="160" width="20" x="150" y="50" />
      <path className="d-handle-light" d="M100 118v36" />
      <rect className="d-glass" height="204" width="34" x="200" y="32" />
      <path className="d-ground" d="M30 245H290" />
    </>
  ),
  rulouri: (
    <>
      <Frame h={184} w={184} x={68} y={48} />
      <rect className="d-accent" height="26" width="204" x="58" y="26" />
      <rect className="d-accent" height="100" width="172" x="74" y="52" />
      <path className="d-seam" d={range(9).map((i) => `M74 ${62 + i * 10}H246`).join('')} />
      <path className="d-accent" d="M72 152H248V160H72z" />
    </>
  ),
  garaj: (
    <>
      <path className="d-wall" d="M24 40H296V244H24z" />
      <rect className="d-accent" height="164" width="216" x="52" y="80" />
      <path className="d-seam" d="M52 121H268M52 162H268M52 203H268" />
      <path className="d-seam d-faint" d={[80, 121, 162, 203].map((y) => `M66 ${y + 12}H254V${y + 29}H66z`).join('')} />
      <path className="d-ground" d="M10 245H310" />
    </>
  ),
  jaluzele: (
    <>
      <Frame h={204} t={10} w={232} x={44} y={30} />
      <path className="d-accent" d="M54 40H266V50H54z" />
      {range(12).map((i) => (
        <path className={i % 2 ? 'd-slat-dark' : 'd-slat'} d={`M${58 + i * 17.3} 50h13v166h-13z`} key={i} />
      ))}
    </>
  ),
  pervaze: (
    <>
      <Frame h={152} t={16} w={208} x={56} y={14} />
      <path className="d-wall" d="M20 178H300V250H20z" />
      <path className="d-accent" d="M56 166H264L288 190H32z" />
      <path className="d-accent-deep" d="M32 190H288V202H32z" />
      <path className="d-cap" d="M56 162H48L26 186V204H34V190L58 166zM264 162H272L294 186V204H286V190L262 166z" />
    </>
  ),
  plase: (
    <>
      <Frame h={204} w={232} x={44} y={30} />
      <path className="d-frame" d="M154 30h12v204h-12z" />
      <rect className="d-glass" height="176" width="100" x="170" y="44" />
      <path className="d-mesh" d={[...range(17).map((i) => `M${174 + i * 6} 46V218`), ...range(28).map((i) => `M168 ${50 + i * 6}H272`)].join('')} />
      <path className="d-accent" d="M162 36H278V228H162zM170 44V220H270V44z" fillRule="evenodd" />
    </>
  ),
  grile: (
    <>
      <Frame h={176} t={18} w={232} x={44} y={74} />
      <rect className="d-accent" height="28" width="152" x="84" y="54" />
      <path className="d-seam" d={range(11).map((i) => `M${98 + i * 12.4} 61v14`).join('')} />
      <path className="d-air" d="M110 42C110 26 126 30 126 14M160 42C160 26 176 30 176 14M210 42C210 26 226 30 226 14" />
    </>
  ),
  sticla: (
    <>
      <rect className="d-pane" height="206" width="92" x="40" y="36" />
      <rect className="d-pane" height="206" width="110" x="138" y="36" />
      <path className="d-shine" d="M58 120L112 66M58 146L112 92M160 120L214 66" />
      <path className="d-accent" d="M126 62h22v20h-22zM126 196h22v20h-22zM30 62h16v20H30zM30 196h16v20H30z" />
      <path className="d-handle" d="M232 118v48" />
      <path className="d-ground" d="M14 245H306" />
    </>
  ),
}

export const ProductDrawing: React.FC<{ id: ProductId }> = ({ id }) => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 320 264">
    {PARTS[id]}
  </svg>
)

/** Section through a profile: the depth of the frame and the thickest glass it takes, at the same scale for all profiles. */
export const ProfileDrawing: React.FC<{ depth: number; glass: number }> = ({ depth, glass }) => {
  const x = depth - glass - 12
  return (
    <svg aria-hidden="true" className="profile-drawing" viewBox="0 0 88 62">
      <path className="d-glass-cut" d={`M${x} 0h${glass}v36h-${glass}z`} />
      <path className="d-glass-edge" d={`M${x} 0h4v36h-4zM${x + glass - 4} 0h4v36h-4z`} />
      <path className="d-accent" d={`M0 40H${x - 2}V26H${x - 9 > 0 ? x - 9 : 0}V40zM${depth - 11} 26h8v14h-8z`} />
      <rect className="d-accent" height="22" width={depth} y="39" />
      <rect className="d-hollow" height="14" width={depth - 8} x="4" y="43" />
    </svg>
  )
}

/** Section through insulating glass: panes and spaces to scale, the low-e coating as a red line. */
export const GlassDrawing: React.FC<{ total: number; panes: boolean[]; argon: boolean }> = ({ total, panes, argon }) => {
  const gap = (total - 4 * panes.length) / (panes.length - 1)
  return (
    <svg aria-hidden="true" className="glass-drawing" viewBox="0 0 48 44">
      {argon && <rect className="d-argon" height="38" width={total} />}
      {panes.map((coated, i) => {
        const x = i * (4 + gap)
        // The coating faces the space between the panes.
        const at = i === 0 ? x + 4 : x
        return (
          <React.Fragment key={i}>
            <rect className="d-glass-edge" height="38" width="4" x={x} />
            {coated && <path className="d-coat" d={`M${at} 0v38`} />}
          </React.Fragment>
        )
      })}
      <path className="d-spacer" d={range(panes.length - 1).map((i) => `M${4 + i * (4 + gap)} 38h${gap}v5h-${gap}z`).join('')} />
    </svg>
  )
}
