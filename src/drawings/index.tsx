import React from 'react'
import { C, HexPattern, RoofWindow, TilePattern } from './patterns'

/** Our own drawings, one for each product, 480 × 320. They show the kind of element, not a certain model. */
const wave = (y: number) => `M-40 ${y}${'q15 -18 30 0t30 0'.repeat(10)}`

const DRAWINGS: Record<string, React.ReactNode> = {
  sindrila: (
    <>
      <defs>
        <HexPattern id="d-hex" s={2.9} />
      </defs>
      <path d="M0 0h480v262H0z" fill="url(#d-hex)" />
      <path d="M0 258h480v12H0z" fill={C.deep} />
      <path d="M0 270h480v50H0z" fill="#f2f6f4" />
      <path d="M0 270h480v14H0z" fill={C.zinc} />
    </>
  ),
  hale: (
    <>
      {/* sandwich panel, cut across: ribbed sheet, core, flat sheet */}
      <path d="M30 128h40l14-34h36l14 34h64l14-34h36l14 34h64l14-34h36l14 34h60v104H30z" fill={C.yellow} />
      <path d="M50 160l20 26M96 130l24 32M120 190l22 26M170 150l22 28M214 192l20 24M246 126l22 30M292 176l24 28M340 140l20 26M372 196l20 20M404 150l22 28M76 206l14 16M330 112l16 22" stroke="#dba61d" strokeLinecap="round" strokeWidth={4} />
      <path d="M26 128h44l14-34h36l14 34h64l14-34h36l14 34h64l14-34h36l14 34h64" fill="none" stroke={C.green} strokeLinejoin="round" strokeWidth={10} />
      <path d="M26 232h428" stroke={C.green} strokeWidth={10} />
    </>
  ),
  tigla: (
    <>
      <defs>
        <TilePattern id="d-tile" s={2.5} />
      </defs>
      <path d="M0 0h480v254H0z" fill="url(#d-tile)" />
      <path d="M0 262h480v58H0z" fill="#f2f6f4" />
      <path d="M0 254h480v10a16 16 0 0 1-16 16H0z" fill={C.steel} />
      <path d="M0 254h480v6H0z" fill={C.zinc} />
    </>
  ),
  tinichigerie: (
    <>
      {/* three bent sheets: ridge, eaves, wall connection */}
      <g fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth={11}>
        <path d="M58 140l12-14 88-62 88 62 12 14" stroke={C.green} />
        <path d="M58 262h122v38l16 8" stroke={C.steel} />
        <path d="M326 62l12 12v128l96 44v18" stroke={C.mid} />
      </g>
    </>
  ),
  ferestre: (
    <>
      <defs>
        <TilePattern id="d-tile-w" s={1.7} />
      </defs>
      <path d="M0 0h480v320H0z" fill="url(#d-tile-w)" />
      <RoofWindow f={16} h={214} w={158} x={66} y={52} />
      <RoofWindow f={16} h={214} w={158} x={258} y={52} />
    </>
  ),
  jgheaburi: (
    <>
      <path d="M0 0h480v96H0z" fill={C.green} />
      <path d={`${wave(84)}V0H-40z`} fill="none" />
      <path d="M0 96h480v224H0z" fill="#f2f6f4" />
      <path d="M318 150h48v30l-18 26v114h-28V206l-2-20z" fill={C.steel} />
      <path d="M0 96h452v22a40 40 0 0 1-40 40H0z" fill={C.zinc} />
      <path d="M0 92h460v12H0z" fill={C.steel} />
      <path d="M70 92v60M200 92v60M330 92v60" stroke={C.deep} strokeWidth={9} />
      <path d="M310 246h46" stroke={C.deep} strokeWidth={9} />
    </>
  ),
}

export type DrawingName = keyof typeof DRAWINGS

export const Drawing: React.FC<{ name: string }> = ({ name }) => {
  if (!DRAWINGS[name]) throw new Error(`content/pages: unknown drawing "${name}"`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 480 320">
      <path d="M0 0h480v320H0z" fill={C.sky} />
      {DRAWINGS[name]}
    </svg>
  )
}
