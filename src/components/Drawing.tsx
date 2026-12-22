import React from 'react'

const WALL = '#a5e6c8'
const TRIM = '#f3c795'
const WOOD = '#5a3b2e'

/** A barred window with its frame, sill and lintel. */
const Window: React.FC<{ x: number }> = ({ x }) => (
  <>
    <rect fill={TRIM} height="12" width="128" x={x - 26} y="252" />
    <path d={`M${x - 16} 280h108v156h-108z`} fill={TRIM} />
    <path d={`M${x - 8} 288h92v148h-92z`} fill="#fff" />
    <rect fill="var(--deep)" height="136" width="76" x={x} y="300" />
    <path d={`M${x + 6} 306h29v56h-29zM${x + 41} 306h29v56h-29zM${x + 6} 370h29v60h-29zM${x + 41} 370h29v60h-29z`} fill="#d9ecfd" />
    <rect fill="#fff" height="12" width="124" x={x - 24} y="436" />
  </>
)

/** The centre's own building on Strada I.G. Duca: curved gable, two windows, arched wooden gate with the sign. */
export const Facade: React.FC = () => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 660 560">
    <circle cx="330" cy="300" fill="var(--line)" r="290" />
    <path d="M0 330h60v220H0zM600 300h60v250h-60z" fill="#fff" />
    <path d="M0 318h60v14H0zM600 288h60v14h-60z" fill="var(--mid)" />
    <path d="M78 190C122 178 146 148 150 116h38C218 80 268 58 330 58s112 22 142 58h38c4 32 28 62 72 74z" fill={WALL} stroke="#fff" strokeLinejoin="round" strokeWidth="16" />
    <rect fill={WALL} height="350" width="560" x="50" y="190" />
    <rect fill="#fff" height="16" width="580" x="40" y="182" />
    <path d="M50 236h560v8H50z" fill={TRIM} />
    <path d="M110 212h90v12h-90zM236 212h90v12h-90zM448 212h100v12h-100z" fill={TRIM} />
    <path d="M50 198h36v322H50zM364 198h36v322h-36zM574 198h36v322h-36z" fill="#fff" />
    <path d="M58 268a10 10 0 0 1 20 0v226a10 10 0 0 1-20 0zM372 268a10 10 0 0 1 20 0v226a10 10 0 0 1-20 0zM582 268a10 10 0 0 1 20 0v226a10 10 0 0 1-20 0z" fill={TRIM} />
    <Window x={118} />
    <Window x={248} />
    <path d="M408 540V348c0-46 36-74 79-74s79 28 79 74v192z" fill="#fff" />
    <path d="M418 540V350c0-40 31-65 69-65s69 25 69 65v190z" fill={WOOD} />
    <path d="M418 372h138v7H418zM484 379h6v161h-6z" fill="#3d271e" />
    <path d="M430 394h42v54h-42zM430 460h42v64h-42zM502 394h42v54h-42zM502 460h42v64h-42z" fill="#724d3c" />
    <path d="M433 360v-26c14-14 32-22 54-22s40 8 54 22v26z" fill="#f7d774" />
    <text fill={WOOD} fontSize="12" fontWeight="800" textAnchor="middle" x="487" y="338">
      Centrul Medical
    </text>
    <text fill={WOOD} fontSize="13" fontWeight="800" textAnchor="middle" x="487" y="354">
      Dr. Vlăduțiu
    </text>
    <path d="M50 520h358v20H50zM566 520h44v20h-44z" fill="#8a4a3c" />
    <rect fill="var(--deep)" height="20" width="660" x="0" y="540" />
  </svg>
)

const ICONS = {
  tube: 'M17 6h14M20 6v30a6 6 0 0 0 12 0V6M20 24h12M10 42h30',
  stethoscope: 'M12 6H8v12a10 10 0 0 0 20 0V6h-4M18 28v5a9 9 0 0 0 18 0v-6M36 27a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  xray: 'M8 6h32v36H8zM24 12v24M16 17c5-2 11-2 16 0M15 24c6-2 12-2 18 0M16 31c5-2 11-2 16 0',
}

/** Line icons for the three departments. */
export const Icon: React.FC<{ name: keyof typeof ICONS }> = ({ name }) => (
  <svg aria-hidden="true" height="56" viewBox="0 0 48 48" width="56">
    <path d={ICONS[name]} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
  </svg>
)
