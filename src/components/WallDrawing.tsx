import React from 'react'
import { Flames } from './Logo'

const INK = '#14120f'
const SEAL = '#f6b803'
const WALL = '#c4beb3'

/** An opening in the wall, closed with yellow wool between two white boards. */
const Seal: React.FC<{ y: number; h: number }> = ({ y, h }) => (
  <>
    <path d={`M250 ${y}H400V${y + h}H250Z`} fill="#fff" />
    <path d={`M272 ${y}H378V${y + h}H272Z`} fill={SEAL} />
  </>
)

/** First screen: a wall in section. Cables, a duct and a pipe pass through sealed openings; the fire stays on the right. */
export const WallDrawing: React.FC<{ label: string }> = ({ label }) => (
  <svg aria-label={label} className="wall" preserveAspectRatio="xMidYMid meet" role="img" viewBox="100 0 760 640">
    <path d="M400 -400H2400V1040H400Z" fill="#f38f03" />
    <g fill={SEAL} transform="translate(336 26) scale(.8)">
      <Flames />
      <path d="M270 636H580C540 690 310 690 270 636Z" />
    </g>
    <path d="M250 -400H400V1040H250Z" fill={WALL} />
    <Seal h={136} y={62} />
    <Seal h={150} y={262} />
    <Seal h={112} y={476} />
    {/* Cables on a tray */}
    <g fill="none" stroke={INK} strokeWidth="13">
      <path d="M150 92H478" />
      <path d="M126 114H500" stroke="#8d867a" />
      <path d="M160 136H486" />
    </g>
    <path d="M110 150H456V160H110Z" fill={INK} />
    {/* Ventilation duct */}
    <path d="M124 290H480V384H124Z" fill="#fff" stroke={INK} strokeWidth="8" />
    <path d="M204 290V384M446 290V384" stroke={INK} strokeWidth="6" />
    {/* Plastic pipe: the collar on the fire side squeezes it shut */}
    <path d="M140 508H262C322 508 340 530 400 530V534C340 534 322 556 262 556H140Z" fill="#8d867a" />
    <path d="M400 494H434V570H400Z" fill={INK} />
    <path d="M250 -400V1040M400 -400V1040" stroke={INK} strokeWidth="5" />
  </svg>
)
